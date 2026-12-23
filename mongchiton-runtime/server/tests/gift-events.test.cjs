// Nhận quà: the event window and its Giftcode tab, read back with the client's own readers.
const test = require('node:test');
const assert = require('node:assert/strict');
const { boot } = require('./fixtures/game.cjs');
const { read } = require('./fixtures/client-readers.cjs');
const { Writer } = require('../src/network/codec.cjs');
const create = require('../src/gameplay/gift-events.cjs');
const { rules, GIFTCODE } = create, TOKEN = rules.token;
const defs = new Map(require('../src/gameplay/inventory.cjs').itemDefinitions.map(d => [d.id, d]));

const CHUNK = 'chunk-L4MXJWED.js', DAY = 86400000, T0 = Date.parse('2026-12-23T03:00:00Z');   // a Wednesday
const have = (r, id) => r.inventory.slots.filter(it => it.slot >= 100 && it.id === id).reduce((n, it) => n + it.count, 0);
const bag = (...items) => ({ pages: 5, cooldown: 0, originalCatalogVersion: 2, slots: items.map(([id, count], i) => ({ slot: 100 + i, id, count })) });
// The module alone, over a real inventory, with a clock and dice of the test.
function start({ items = [], role = {}, dice = 0.99 } = {}) {
  const g = boot({ role: { level: 40, inventory: bag(...items), ...role } }), clock = { t: T0, dice }, sent = [], r = g.ws.role;
  const send = (ws, id, fn) => { const w = new Writer(); fn(w); sent.push({ id, b: w.bytes() }); };
  const m = create({ send, notice: (ws, text) => sent.push({ id: 112, text }), defs, inventory: g.game.inventory, roles: () => g.roles, now: () => clock.t, random: () => clock.dice });
  const pkt = (id, ...v) => { sent.length = 0; const b = Buffer.alloc(v.length * 4); v.forEach((n, i) => b.writeInt32BE(n, i * 4)); return m.handle(g.ws, id, b); };
  const last = id => sent.filter(p => p.id === id).at(-1)?.b;
  return { ...g, r, m, clock, sent, pkt, last, said: () => sent.filter(p => p.id === 112).map(p => p.text).join('|'),
    info: id => { pkt(1241, id); return read(CHUNK, 'Qt', last(1261)); }, kill: (n, level = 40) => { for (let i = 0; i < n; i++) m.killed(g.ws, { level, exp: 10 }); } };
}

test('every item exists, and the window is never empty', () => {
  for (const e of create.byId.values()) for (const [id, n] of [...(e.goals || []), ...(e.trades || []), ...(e.choose ? [e.choose] : [])].flatMap(v => v.items)) assert.ok(defs.has(id) && n <= defs.get(id).stack, `${e.id} ${id}`);
  const s = start(), seen = new Set();
  for (let week = 0; week < 6; week++) {
    s.clock.t = T0 + week * 7 * DAY; s.pkt(1240, 1);
    const list = read(CHUNK, 'zt', s.last(1260)); assert.equal(list.tab, 1); assert.equal(list.events.length, rules.always.length + 1); seen.add(list.events.at(-1).id);
    for (const e of list.events) { const d = s.info(e.id); assert.ok(d.contents.length > 1); assert.ok(d.span.start <= d.span.now && d.span.now < d.span.end); }
  }
  assert.equal(seen.size, rules.week.length);
  assert.deepEqual(s.info(5).contents, []);
});

test('kills reach the goals, light the dot, and pay once, also after a relog', () => {
  const s = start();
  s.kill(49); s.kill(20, 10);
  assert.deepEqual(s.info(101).contents.slice(1).map(c => c.npc.state), [0, 0, 0]);
  s.pkt(1242, 101, 3, 1); assert.match(s.said(), /Chưa hạ đủ/); assert.equal(have(s.r, TOKEN), 0);
  s.sent.length = 0; s.kill(1); assert.deepEqual([...read(CHUNK, 'ee', s.last(1265))], [101]);
  const d = s.info(101); assert.deepEqual([d.contents[1].npc.state, d.contents[1].order, d.contents[1].btn], [1, 1, 'Nhận']);
  s.pkt(1242, 101, 3, 1); assert.equal(have(s.r, TOKEN), 5); assert.ok(s.r.inventory.slots.find(it => it.id === TOKEN).bind);
  assert.deepEqual([...read(CHUNK, 'ee', s.last(1265))], []); assert.equal(read(CHUNK, 'Qt', s.last(1261)).contents[1].npc.state, 2);
  s.pkt(1242, 101, 3, 1); assert.match(s.said(), /Đã nhận/); assert.equal(have(s.r, TOKEN), 5);
  const again = start({ role: JSON.parse(JSON.stringify(s.r)) }); again.pkt(1242, 101, 3, 1); assert.match(again.said(), /Đã nhận/);
  s.clock.t += DAY; assert.equal(s.info(101).contents[1].npc.state, 0); s.pkt(1242, 101, 3, 1); assert.equal(have(s.r, TOKEN), 5);
  assert.match(s.info(102).contents[1].text, /50\/500/); s.clock.t += 7 * DAY; assert.match(s.info(102).contents[1].text, /0\/500/);
});

test('tokens drop up to the daily cap on one stack', () => {
  const s = start({ dice: 0 }); s.kill(rules.drop.perDay + 20);
  assert.equal(have(s.r, TOKEN), rules.drop.perDay); assert.equal(s.r.inventory.slots.filter(it => it.id === TOKEN).length, 1);
  s.clock.t += DAY; s.kill(1); assert.equal(have(s.r, TOKEN), rules.drop.perDay + 1);
});

test('exchange: cost, limit, a choice of one, and a full bag', () => {
  const s = start({ items: [[TOKEN, 100]] });
  s.pkt(1242, 103, 3, 1); assert.deepEqual([have(s.r, TOKEN), have(s.r, 7011)], [80, 1]);
  s.pkt(1242, 103, 3, 1); s.pkt(1242, 103, 3, 1); assert.match(s.said(), /hết lượt/); assert.deepEqual([have(s.r, TOKEN), have(s.r, 7011)], [60, 2]);
  const week = s.m.running().at(-1), order = week.trades.length + 1, [id, n] = week.choose.items[1];
  const box = s.info(week.id).contents[order]; assert.equal(box.view, 9); assert.equal(box.order, order); assert.equal(box.awards[1].id, id);
  s.pkt(1242, week.id, 9150, order); assert.equal(have(s.r, TOKEN), 60, 'not one of the choices');
  s.pkt(1242, week.id, id, order); assert.deepEqual([have(s.r, TOKEN), have(s.r, id)], [60 - week.choose.cost, n]);
  s.pkt(1242, rules.week.find(e => e.id !== week.id).id, 3, 1); assert.match(s.said(), /kết thúc/);
  s.r.inventory.slots = Array.from({ length: 150 }, (_, i) => ({ slot: 100 + i, id: TOKEN, count: 21 })); s.clock.t += DAY;
  s.pkt(1242, 103, 3, 1); assert.match(s.said(), /đầy/); assert.equal(have(s.r, TOKEN), 150 * 21);
  s.r.inventory.slots[0].count = 20; s.pkt(1242, 103, 3, 1); assert.equal(have(s.r, 7011), 1, 'the spent stack made room');
  s.r.inventory.slots = []; s.clock.t += DAY; s.pkt(1242, 103, 3, 1); assert.match(s.said(), /Không đủ/); assert.equal(have(s.r, 7011), 0);
});

test('the shop: quote, buy, limit, money', () => {
  const s = start({ role: { wallet: { gold: 200, locked: 5 } } });
  assert.deepEqual(s.info(104).contents.slice(1).map(c => [c.view, c.awards[0].id]), [[10, 7011], [10, 7012]]);
  s.pkt(1243, 104, 7011); const q = read(CHUNK, 'Jt', s.last(1262)); assert.deepEqual([q.price, q.money, q.name], [60, 1, 'Túi Như Ý (Nhỏ)']);
  s.pkt(1244, 104, 7011, 2); assert.deepEqual(read(CHUNK, 'Zt', s.last(1263)), { itemId: 7011, ok: true, kind: 1, count: 2 }); assert.deepEqual([s.r.wallet.gold, have(s.r, 7011)], [80, 2]);
  for (const v of [[7011, 2], [7011, 4], [7011, 0], [7011, -3], [7011, 2 ** 31 - 1], [9150, 1]]) { s.pkt(1244, 104, ...v); assert.equal(read(CHUNK, 'Zt', s.last(1263)).ok, false); }
  assert.deepEqual([s.r.wallet.gold, have(s.r, 7011)], [80, 2]);
  s.pkt(1243, 101, 7011); assert.match(s.said(), /không bán/);
});

test('the Giftcode tab lists the codes; C541 redeems one for the whole account', () => {
  const g = boot({ players: 2 }); g.wss[1].role.account = g.ws.role.account;
  const s = start({ role: g.ws.role }), d = s.info(GIFTCODE);
  assert.deepEqual(d.contents.map(c => c.code.showCode), rules.codes.map(c => c.code)); assert.ok(d.contents.every(c => c.view === 64 && !c.code.claimed && c.awards.length));
  g.pkt(g.ws, 541, w => w.str('PHUCLOI').i32(3)); assert.ok(g.got(556).length);
  s.roles.push(g.wss[1].role, g.ws.role); g.ws.role.account = s.r.account;
  const code = s.info(GIFTCODE).contents.find(c => c.code.showCode === 'PHUCLOI').code; assert.ok(code.claimed && code.claimedAt > 0);
});

test('hostile and unused requests are answered', () => {
  const s = start();
  for (const [id, n] of Object.entries(create.packets.sizes)) { assert.throws(() => s.m.handle(s.ws, +id, Buffer.alloc(n + 1))); assert.throws(() => s.m.handle(s.ws, +id, Buffer.alloc(n - 1))); }
  for (const v of [[-1, -1, -1], [101, 3, 0], [101, 3, 99], [2 ** 31 - 1, 0, 1], [104, 3, 1]]) { s.pkt(1242, ...v); assert.ok(s.said()); }
  s.pkt(1245, 1); assert.ok(s.said()); assert.equal(s.m.handle(s.ws, 1247, Buffer.alloc(0)), false);
  s.r.giftEvents = {}; assert.ok(s.info(101).contents.length);
});
