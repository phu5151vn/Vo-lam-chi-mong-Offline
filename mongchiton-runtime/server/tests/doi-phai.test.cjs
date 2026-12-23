// Đổi phái (change sect), newer build 29ee050459b0 (C 3021/3023/3025, S 3020/3022/3024/3026).
// Pure test: the factory is called directly with a stub send. The S bodies are parsed exactly as the
// client reads them (chunk-G3EORUUW.js readers A/M).
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { Writer, validate } = require('../src/network/codec.cjs');
const makeDoiPhai = require('../src/gameplay/doi-phai.cjs');
const rules = require('../data/party-change.json');
const defs = new Map(require('../src/gameplay/inventory.cjs').itemDefinitions.map(d => [d.id, d]));

function setup() {
  const sent = [];
  const send = (ws, id, fn) => { const w = new Writer(); fn(w); sent.push({ id, body: w.bytes() }); };
  let saves = 0, changes = 0;
  const dp = makeDoiPhai({ send, save: () => { saves++; }, onChange: () => { changes++; }, defs });
  const ws = { ready: true, role: { id: 7, party: 1, known: {}, inventory: { slots: [] } } };
  return { dp, ws, sent, saves: () => saves, changes: () => changes };
}
function give(ws, id, count) { ws.role.inventory.slots.push({ slot: 100 + ws.role.inventory.slots.length, id, count }); }

// S 3020 PartyChangeOpen: u8 current, u8 count, count*(u8 party, u8 open)
function parseOpen(b) {
  let o = 0; const current = b[o++]; const n = b[o++]; const list = [];
  for (let i = 0; i < n; i++) list.push({ party: b[o++], open: b[o++] === 1 });
  assert.equal(o, b.length);
  return { current, list };
}
// S 3022 PartyChangeResult: u8 ok, u8 party
function parseResult(b) { assert.equal(b.length, 2); return { ok: b[0] === 1, party: b[1] }; }
// S 3024 PartyEquipInfo: i16 slot, i32 id, u8 party, i32 next, i32 material, i32 count, u32 copper, u16 rate
function parseEquipInfo(b) {
  let o = 0; const slot = b.readInt16BE(o); o += 2; const id = b.readInt32BE(o); o += 4; const party = b[o++];
  const next = b.readInt32BE(o); o += 4; const material = b.readInt32BE(o); o += 4; const count = b.readInt32BE(o); o += 4;
  const copper = b.readUInt32BE(o); o += 4; const rate = b.readUInt16BE(o); o += 2;
  assert.equal(o, b.length);
  return { slot, id, party, next, material, count, copper, rate };
}

test('codec enforces the decoded C body sizes', () => {
  assert.throws(() => validate(0xbcd, Buffer.alloc(0)), /length/);
  assert.doesNotThrow(() => validate(0xbcd, Buffer.alloc(1)));
  assert.throws(() => validate(0xbcf, Buffer.alloc(6)), /length/);
  assert.doesNotThrow(() => validate(0xbcf, Buffer.alloc(7)));
  assert.doesNotThrow(() => validate(0xbd1, Buffer.alloc(7)));
});

test('login is dormant (the sect menu only appears on NPC interaction)', () => {
  const s = setup();
  s.dp.login(s.ws);
  assert.equal(s.sent.length, 0);
});

test('open() pushes the three open sects the player is not in', () => {
  const s = setup();
  s.dp.use(s.ws, { id: rules.token });
  const m = parseOpen(s.sent.at(-1).body);
  assert.equal(m.current, 1);
  assert.deepEqual(m.list, [2, 3, 4].map(party => ({ party, open: true })));
  assert.equal(s.dp.use(s.ws, { id: 1 }), false);
});

test('changing sect spends a token, converts skills by slot and replies ok', () => {
  const s = setup();
  // Learn party-1 skills, then convert to party 2 and check they remap to party-2 skills.
  s.ws.role.known = { 51011: { level: 3, slot: 1 }, 51013: { level: 1, slot: 2 }, 50000: { level: 1, slot: 0 } };
  give(s.ws, rules.token, 1);
  const b = Buffer.from([2]);
  assert.equal(s.dp.handle(s.ws, 0xbcd, b), true);
  const r = parseResult(s.sent.at(-1).body);
  assert.equal(r.ok, true); assert.equal(r.party, 2);
  assert.equal(s.ws.role.party, 2);
  assert.equal(s.ws.role.inventory.slots.length, 0, 'token consumed');
  assert.ok(!s.ws.role.known[51011], 'old party-1 skill removed');
  assert.equal(s.ws.role.known[50000].level, 1, 'shared (party 0) skill untouched');
  // party-2 skill in the needLevel-1/mode-1 slot gained the converted level.
  const skills = require('../data/skills.json');
  const p2 = skills.filter(x => x.party === 2).sort((a, c) => a.needLevel - c.needLevel || a.mode - c.mode);
  assert.equal(s.ws.role.known[p2[0].id].level, 3, 'level carried over, slot preserved');
  assert.ok(s.changes() >= 1);
});

test('a change without the token, to the same sect, or to a closed sect is refused (ok=0)', () => {
  const s = setup();
  // no token
  s.dp.handle(s.ws, 0xbcd, Buffer.from([2]));
  assert.equal(parseResult(s.sent.at(-1).body).ok, false);
  assert.equal(s.ws.role.party, 1);
  // same sect
  give(s.ws, rules.token, 1);
  s.dp.handle(s.ws, 0xbcd, Buffer.from([1]));
  assert.equal(parseResult(s.sent.at(-1).body).ok, false);
  // closed sect (party 5)
  s.dp.handle(s.ws, 0xbcd, Buffer.from([5]));
  assert.equal(parseResult(s.sent.at(-1).body).ok, false);
});

test('gear changes sect: quote, cost, and the piece keeps its state', () => {
  const s = setup(), E = rules.equip, r = s.ws.role, body = (slot, id, party) => { const b = Buffer.alloc(7); b.writeInt16BE(slot, 0); b.writeInt32BE(id, 2); b[6] = party; return b; };
  r.copper = E.copper; r.inventory.slots.push({ slot: 100, id: 101511, count: 1, stars: [5] }, { slot: 101, id: E.material, count: E.count });
  const quote = (id, party) => { s.dp.handle(s.ws, 0xbcf, body(100, id, party)); return parseEquipInfo(s.sent.at(-1).body); };
  assert.deepEqual(quote(101511, 2), { slot: 100, id: 101511, party: 2, next: 101521, material: E.material, count: E.count, copper: E.copper, rate: E.rate });
  assert.equal(quote(101511, 1).next, 0, 'its own sect'); assert.equal(quote(101511, 5).next, 0, 'a closed sect'); assert.equal(quote(2011, 2).next, 0, 'no sect at all');
  const change = (...a) => { s.dp.handle(s.ws, 0xbd1, body(...a)); return s.sent.at(-1).body[0]; };
  assert.equal(change(101, 101511, 2), 0, 'another bag slot');
  assert.equal(change(100, 101511, 2), 1);
  assert.deepEqual(r.inventory.slots, [{ slot: 100, id: 101521, count: 1, stars: [5] }]); assert.equal(r.copper, 0);
  assert.equal(change(100, 101521, 3), 0, 'nothing left to pay with');
});

test('handle leaves foreign packets alone', () => {
  const s = setup();
  assert.equal(s.dp.handle(s.ws, 0x6e, Buffer.alloc(4)), false);
});
