// Túi Như Ý: the card flip, read back with the client's own readers.
const test = require('node:test');
const assert = require('node:assert/strict');
const { boot } = require('./fixtures/game.cjs');
const { read } = require('./fixtures/client-readers.cjs');
const { Writer } = require('../src/network/codec.cjs');
const create = require('../src/gameplay/tui-nhu-y.cjs');
const { rules } = create, STONE = rules.stone, SMALL = 7011, LARGE = 7012;
const defs = new Map(require('../src/gameplay/inventory.cjs').itemDefinitions.map(d => [d.id, d]));

const CHUNK = 'chunk-4T5OECR2.js', READ = { 1315: 'y', 1316: 'M', 1317: 'T', 1318: 'D', 1319: 'K', 1320: 'v' };
const have = (r, id) => r.inventory.slots.filter(it => it.slot >= 100 && it.id === id).reduce((n, it) => n + it.count, 0);
const bag = (...items) => ({ pages: 5, cooldown: 0, originalCatalogVersion: 2, slots: items.map(([id, count], i) => ({ slot: 100 + i, id, count })) });
const total = r => r.inventory.slots.filter(it => it.slot >= 100 && ![STONE, SMALL, LARGE].includes(it.id)).reduce((n, it) => n + it.count, 0);
// A seeded generator, so a failure repeats.
const dice = (seed = 7) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
function start(items = [[SMALL, 3], [STONE, 60]], { role = {}, random = dice() } = {}) {
  const g = boot({ role: { inventory: bag(...items), ...role } }), sent = [], clock = { t: 1000, random };
  const send = (ws, id, fn) => { const w = new Writer(); fn(w); sent.push({ id, b: w.bytes() }); };
  const m = create({ send, notice: (ws, text) => sent.push({ id: 112, text }), defs, inventory: g.game.inventory, now: () => clock.t, random: () => clock.random() });
  const pkt = (id, goods, ...bytes) => { sent.length = 0; const b = Buffer.alloc(4 + bytes.length); b.writeInt32BE(goods); bytes.forEach((v, i) => { b[4 + i] = v; }); return m.handle(g.ws, id, b); };
  const last = id => { const p = sent.filter(p => p.id === id).at(-1); return p && read(CHUNK, READ[id], p.b); };
  return { ...g, r: g.ws.role, m, sent, clock, pkt, last, said: () => sent.filter(p => p.id === 112).map(p => p.text).join('|'), use: id => { sent.length = 0; return m.use(g.ws, { id, count: 1 }); } };
}
const flips = (s, goods, mode, n = 4) => Array.from({ length: n }, (_, i) => { s.pkt(1144, goods, mode, i); return s.last(1316); });

test('the prizes are those of the bags\' own texts', () => {
  for (const [id, list] of Object.entries(rules.bags)) for (const [item, n] of list) assert.ok(defs.get(+id).desc.includes(`${defs.get(item).name}*${n}(khóa)`), defs.get(item).name);
});

test('Thường: costs 1, then 0/2/3/4, pays each card at once, then one free draw', () => {
  const s = start();
  assert.equal(s.m.use(s.ws, { id: STONE }), false); assert.ok(s.use(SMALL)); assert.equal(s.sent.at(-1).b.readInt32BE(0), SMALL); assert.equal(have(s.r, SMALL), 3);
  s.pkt(1143, SMALL, 3, 0); const b = s.last(1315);
  assert.deepEqual([b.goods, b.mode, b.list.length, b.refresh, b.started, b.hunDun], [SMALL, 3, 8, rules.refresh, false, 0]); assert.equal(b.hot, 'Liên Trảm Đơn*2;Phó Bản Lệnh*1');
  assert.deepEqual([have(s.r, SMALL), have(s.r, STONE)], [2, 59]);
  const got = {}, cards = b.list.map(c => c.id); let left = 59;
  flips(s, SMALL, 3).forEach((f, i) => { left -= [0, 2, 3, 4][i]; got[f.item.id] = (got[f.item.id] || 0) + f.item.count; assert.deepEqual([f.card, f.flips, f.next, f.super], [i, i + 1, [2, 3, 4, -1][i], false]); cards.splice(cards.indexOf(f.item.id), 1); });
  assert.equal(have(s.r, STONE), left); for (const id in got) assert.equal(have(s.r, +id), got[id]);
  assert.ok(s.r.inventory.slots.filter(it => got[it.id]).every(it => it.bind));
  s.pkt(1144, SMALL, 3, 5); assert.equal(s.last(1316), undefined, 'no fifth card');
  s.pkt(1145, SMALL, 3); assert.deepEqual(s.last(1317).list.map(c => c.id).sort(), cards.sort());
  s.pkt(1143, SMALL, 3, 0); assert.equal(s.last(1315), undefined, 'the free draw first'); assert.equal(s.last(1319).draw, -1);
  const before = total(s.r); s.pkt(1146, SMALL, 1); const d = s.last(1318);
  assert.equal(d.list.length, 23); assert.equal(total(s.r) - before, d.won.count);
  s.pkt(1146, SMALL, 1); assert.equal(s.last(1318), undefined, 'one draw only'); assert.equal(total(s.r) - before, d.won.count);
  s.pkt(1143, SMALL, 3, 0); assert.ok(s.last(1315));
});

test('Càn Khôn: a claim before the fourth card pays nothing and keeps the game', () => {
  const s = start([[LARGE, 2], [STONE, 40]]);
  s.pkt(1143, LARGE, 4, 0); assert.equal(have(s.r, STONE), 25);
  s.pkt(1147, LARGE, 4, 0); assert.equal(total(s.r), 0, 'nothing to claim yet');
  s.pkt(1144, LARGE, 4, 0); assert.equal(s.last(1316).flips, 1); s.pkt(1147, LARGE, 4, 1); assert.equal(have(s.r, STONE), 25);
});

test('Càn Khôn from start to end', () => {
  const s = start([[LARGE, 2], [STONE, 40]]);
  s.pkt(1143, LARGE, 4, 0); const won = flips(s, LARGE, 4); assert.deepEqual(won.map(f => f.next), [0, 0, 0, 0]); assert.equal(total(s.r), 0); assert.equal(have(s.r, STONE), 25);
  s.pkt(1145, LARGE, 4); assert.equal(s.last(1317).list.length, 4);
  s.pkt(1147, LARGE, 4, 0); assert.equal(total(s.r), won.reduce((n, f) => n + f.item.count, 0)); assert.deepEqual(s.last(1319), { goods: LARGE, mode: 4, draw: -2 });
  const n = total(s.r); s.pkt(1147, LARGE, 4, 0); assert.equal(total(s.r), n); assert.equal(s.last(1319).mode, 0);
  s.pkt(1146, LARGE, 2); assert.equal(total(s.r), n + s.last(1318).won.count);
  s.pkt(1143, LARGE, 4, 0); flips(s, LARGE, 4); const m = total(s.r); s.pkt(1147, LARGE, 4, 1);
  assert.deepEqual([total(s.r), have(s.r, STONE)], [m, 25 - 15 + 5]); assert.equal(s.last(1319).draw, -2);
});

test('free refreshes before the first card, and only then', () => {
  const s = start(); s.pkt(1143, SMALL, 3, 1); assert.ok(s.said()); assert.equal(have(s.r, STONE), 60);
  s.pkt(1143, SMALL, 3, 0);
  for (let i = rules.refresh - 1; i >= 0; i--) { s.pkt(1143, SMALL, 3, 1); assert.equal(s.last(1315).refresh, i); }
  s.pkt(1143, SMALL, 3, 1); assert.match(s.said(), /làm mới/); assert.deepEqual([have(s.r, SMALL), have(s.r, STONE)], [2, 59]);
});

test('Hỗn Độn Khí fills up and gives the super draw, only with the best prizes', () => {
  for (const [mode, goods] of [[3, SMALL], [4, LARGE]]) {
    const s = start([[goods, 1], [STONE, 60]], { role: { tuinhuy: { chaos: 95 } } });
    s.pkt(1143, goods, mode, 0); flips(s, goods, mode, 3); s.clock.random = () => 0; const f = flips(s, goods, mode, 1)[0];
    assert.equal(f.hunDun, 0); assert.equal(f.super, mode === 3);
    if (mode === 4) s.pkt(1147, goods, 4, 0);
    s.pkt(1146, goods, mode === 3 ? 1 : 2); if (mode === 4) assert.equal(s.last(1319).draw, -3);
    s.pkt(1146, goods, 3); const d = s.last(1318), best = rules.bags[goods].filter(p => p[3]);
    for (const c of [d.won, ...d.list]) assert.ok(best.some(p => p[0] === c.id && p[1] * rules.superTimes === c.count && c.hot));
    s.pkt(1146, goods, 3); assert.equal(s.last(1318), undefined);
  }
});

test('a relog goes on with the game, the unclaimed prizes and the free draw', () => {
  const back = (s, items) => { const n = start([], { role: JSON.parse(JSON.stringify(s.r)) }); n.m.login(n.ws); n.m.tick(n.ws); assert.equal(n.sent.length, 0); n.clock.t += 5000; n.m.tick(n.ws); return n; };
  let s = start(); s = back(s); assert.equal(s.sent.length, 0);
  s.pkt(1143, SMALL, 3, 0); flips(s, SMALL, 3, 2); s = back(s);
  const b = s.last(1315); assert.deepEqual([b.started, b.list.length], [true, 6]); assert.match(s.said(), /cần 3/);
  s.use(LARGE); assert.equal(s.last(1315).goods, SMALL, 'the open game first');
  flips(s, SMALL, 3, 2); s = back(s); assert.equal(s.last(1319).draw, -1); s.pkt(1146, SMALL, 1); assert.ok(s.last(1318));
  s.pkt(1143, SMALL, 4, 0); const won = flips(s, SMALL, 4); s = back(s);
  const u = s.last(1320); assert.equal(u.mode, 0); assert.deepEqual(u.list.map(c => c.id), won.map(f => f.item.id));
  const n = total(s.r); s.pkt(1147, SMALL, 0, 0); assert.equal(total(s.r), n + won.reduce((k, f) => k + f.item.count, 0));
});

test('a full bag costs nothing and loses nothing; too few stones are refused', () => {
  const s = start(); s.pkt(1143, SMALL, 3, 0); flips(s, SMALL, 3, 1);
  const kept = structuredClone(s.r.inventory.slots), full = () => Array.from({ length: 150 }, (_, i) => (i ? { slot: 100 + i, id: 30101, count: 1 } : { slot: 100, id: STONE, count: 50 }));
  s.r.inventory.slots = full(); s.pkt(1144, SMALL, 3, 1); assert.match(s.said(), /đầy/); assert.equal(have(s.r, STONE), 50);
  s.r.inventory.slots = kept; flips(s, SMALL, 3, 3);
  const rest = s.r.inventory.slots; s.r.inventory.slots = full(); s.pkt(1146, SMALL, 1); assert.equal(s.last(1318), undefined); assert.equal(s.last(1319).draw, -1, 'the window can be tried again');
  s.r.inventory.slots = rest; s.pkt(1146, SMALL, 1); assert.ok(s.last(1318));
  const p = start([[SMALL, 1], [STONE, 1]]); p.pkt(1143, SMALL, 4, 0); assert.match(p.said(), /Cần 15/); assert.equal(have(p.r, SMALL), 1);
  p.pkt(1143, SMALL, 3, 0); flips(p, SMALL, 3, 1); p.pkt(1144, SMALL, 3, 1); assert.match(p.said(), /Không đủ/); assert.equal(p.r.tuinhuy.game.flips, 1);
  p.pkt(1143, SMALL, 3, 0); assert.match(p.said(), /chưa kết thúc/);
});

test('hostile bodies', () => {
  const s = start();
  for (const [id, n] of Object.entries(create.packets.sizes)) { assert.throws(() => s.m.handle(s.ws, +id, Buffer.alloc(n + 1))); assert.throws(() => s.m.handle(s.ws, +id, Buffer.alloc(n - 1))); s.m.handle(s.ws, +id, Buffer.alloc(n, 255)); }
  for (const goods of [0, -1, 9256, 1014, 2 ** 31 - 1]) for (const mode of [0, 3, 4, 9]) s.pkt(1143, goods, mode, 0);
  assert.deepEqual([have(s.r, SMALL), have(s.r, STONE)], [3, 60]); assert.equal(s.m.handle(s.ws, 1148, Buffer.alloc(0)), false);
  s.pkt(1143, SMALL, 3, 0); s.pkt(1144, SMALL, 4, 0); s.pkt(1144, LARGE, 3, 0); s.pkt(1144, SMALL, 3, 200); assert.equal(s.r.tuinhuy.game.flips, 0);
});

test('in the game the bag is used through C260', () => {
  const g = boot({ role: { inventory: bag([SMALL, 1], [STONE, 9]) } });
  g.pkt(g.ws, 260, w => w.i32(SMALL).i16(100).i32(1)); assert.equal(g.got(1314).length, 1);
  g.pkt(g.ws, 1143, w => w.i32(SMALL).u8(3).u8(0)); assert.equal(read(CHUNK, 'y', g.got(1315)[0]).list.length, 8);
});
