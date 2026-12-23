// Thiên Phú, client build 29ee050459b0 (C 58251-58325, S 58252/58256/58302/58328; readers st, ot of chunk-ETJ6J24R.js).
process.env.CLIENT_BUILD = '29ee050459b0';
const test = require('node:test');
const assert = require('node:assert/strict');
const { validate } = require('../src/network/codec.cjs');
const { boot } = require('./fixtures/game.cjs');
const tp = require('../src/gameplay/thien-phu.cjs');
const { level } = require('../src/combat/skill-stats.cjs');
const { rules, talentId } = tp, U = rules.use;

function reader(b) { let o = 0; const r = { u8: () => b[o++], i32: () => (o += 4, b.readInt32BE(o - 4)), u32: () => (o += 4, b.readUInt32BE(o - 4)), i64: () => (o += 8, Number(b.readBigInt64BE(o - 8))), end: () => assert.equal(o, b.length, 'fully read') }; return r; }
function readInfo(b) {
  const r = reader(b), s = { flags: r.u8(), guess: r.i32(), scales: r.i32(), refresh: r.i32(), price: r.i32(), wait: r.i32(), cell: r.u8(), wheel: [] };
  for (let n = r.u8(); n > 0; n--) s.wheel.push([r.i32(), r.u8()]);
  for (const k of ['hp', 'mp', 'pp', 'atk', 'crit', 'def', 'dodge']) s[k] = r.i64();
  Object.assign(s, { pctMp: r.i32(), pctPp: r.i32(), best: r.i32(), tier: r.i64() }); r.end(); return s;
}
function readCells(b) {
  const r = reader(b), s = { item: r.i32(), held: r.i32(), cells: [] };
  for (let n = r.u8(); n > 0; n--) s.cells.push({ he: r.u8(), id: r.i32(), state: r.u8(), value: r.i64(), left: r.u32(), copper: r.i32(), zhenqi: r.i32(), tier: r.i32() });
  r.end(); return s;
}
function setup(bag = [], thienphu = { open: true }) {
  const g = boot({ role: { thienphu, copper: 1e6, wallet: { gold: 120, locked: 0 }, zhenqi: { now: 50000, max: 1000000 }, inventory: { pages: 4, cooldown: 0, originalCatalogVersion: 2, slots: bag.map(([id, count = 1], i) => ({ slot: 100 + i, id, count })) } } });
  g.info = () => readInfo(g.got(58252).at(-1)); g.cells = () => readCells(g.got(58302).at(-1)).cells;
  g.held = id => g.ws.role.inventory.slots.filter(it => it.id === id).reduce((n, it) => n + it.count, 0);
  g.inlay = (id, slot, cell) => g.pkt(g.ws, 58307, w => w.u8(0).i32(id).i16(slot).u8(cell));
  return g;
}

test('body sizes', () => {
  for (const id of [58251, 58253, 58255, 58259, 58301]) assert.throws(() => validate(id, Buffer.alloc(1)), /length/);
  assert.throws(() => validate(58303, Buffer.alloc(2)), /length/); assert.throws(() => validate(58305, Buffer.alloc(1)), /length/);
  const g = setup(); for (const bad of [[0, 1], [2, 0, 0], []]) assert.throws(() => g.game.handle(g.ws, 58307, Buffer.from(bad)), /length/);
});

test('shut until Ngưng Tụ Đơn is used', () => {
  const g = setup([[U.open]], null);
  g.game.thienPhu.login(g.ws); assert.equal(g.got(58252).length, 0);
  g.pkt(g.ws, 58255); assert.deepEqual([g.info().flags, g.info().wheel.length], [0, 0]); assert.equal(g.got(58256).length, 0);
  g.pkt(g.ws, 260, w => w.i32(U.open).i16(100).i32(1));
  assert.equal(g.info().flags, 1); assert.equal(g.info().wheel.length, 10); assert.equal(g.held(U.open), 0);
});

test('đoán mệnh: free once a day, then a Nghịch Lân; the talent waits until it is claimed into the bag', () => {
  const g = setup([[U.guess, 1]]);
  g.pkt(g.ws, 58255); let s = g.info();
  assert.equal(s.flags, 5); assert.equal(g.got(58256)[0][0], s.cell); assert.equal(s.wheel[s.cell][0], s.wait); assert.equal(s.guess, 0);
  assert.ok(g.packets.findIndex(p => p.id === 58256) < g.packets.findLastIndex(p => p.id === 58252), 'the state follows the spin');
  g.pkt(g.ws, 58255); assert.equal(g.got(58256).length, 1, 'one waits'); assert.equal(g.held(U.guess), 1);
  g.pkt(g.ws, 58259); assert.equal(g.held(s.wait), 1); assert.equal(g.info().flags, 1);
  g.pkt(g.ws, 58255); assert.equal(g.got(58256).length, 2); assert.equal(g.held(U.guess), 0);
  g.pkt(g.ws, 58259); g.pkt(g.ws, 58255); assert.equal(g.got(58256).length, 2, 'nothing left to pay with');
  g.ws.role.thienphu.free.day--; g.pkt(g.ws, 58255); assert.equal(g.got(58256).length, 3, 'a new day');
});

test('a full bag keeps the talent waiting', () => {
  const g = setup(Array.from({ length: 120 }, () => [2011])); g.pkt(g.ws, 58255); g.pkt(g.ws, 58259); assert.equal(g.info().flags, 5);
});

test('làm mới: free once, then TPoint', () => {
  const g = setup(); g.pkt(g.ws, 58253); assert.equal(g.info().refresh, 0); assert.equal(g.ws.role.wallet.gold, 120);
  for (let i = 0; i < 4; i++) g.pkt(g.ws, 58253); assert.equal(g.ws.role.wallet.gold, 20);
});

test('khảm: 40 cells, the hệ must match, a talent leaves the bag; dời, quên', () => {
  const atk = talentId(1, 3, true), g = setup([[atk], [talentId(2, 1, false)]]), was = g.game.stats(g.ws.role).atk;
  g.pkt(g.ws, 58301); assert.equal(g.cells().length, 40);
  g.inlay(atk, 100, 5); assert.equal(g.held(atk), 1, 'a defence cell'); g.inlay(atk, 101, 0); assert.equal(g.cells()[0].id, 0, 'another bag slot');
  g.inlay(atk, 100, 0); assert.deepEqual([g.cells()[0].id, g.cells()[0].state, g.held(atk)], [atk, 1, 0]);
  assert.equal(g.game.stats(g.ws.role).atk - was, 60); assert.equal(g.info().atk, 60);
  g.pkt(g.ws, 58307, w => w.u8(1).u8(0).u8(6)); assert.equal(g.cells()[0].id, atk, 'not across hệ');
  g.pkt(g.ws, 58307, w => w.u8(1).u8(0).u8(3)); assert.deepEqual([g.cells()[0].id, g.cells()[3].id], [0, atk]);
  g.pkt(g.ws, 58303, w => w.u8(3)); assert.equal(g.cells().length, 40); assert.equal(g.cells()[3].id, 0); assert.equal(g.game.stats(g.ws.role).atk, was);
});

test('hoán tỉnh: a limited talent sinks, and wakes for đồng and chân khí or a Hoán Tinh', () => {
  const id = talentId(2, 1, false), g = setup([[id], [U.wake, 1]]), r = g.ws.role, was = g.game.stats(r).def;
  g.inlay(id, 100, 5); assert.ok(g.cells()[5].left > 6 * 86400); g.pkt(g.ws, 58305, w => w.u8(5).u8(1)); assert.equal(g.held(U.wake), 1, 'not sunk');
  const sink = () => { r.thienphu.cells[5].until = 1; g.pkt(g.ws, 58301); };
  sink(); assert.equal(g.cells()[5].state, 2); assert.equal(g.game.stats(r).def, was);
  g.pkt(g.ws, 58305, w => w.u8(5).u8(0)); assert.equal(g.cells()[5].state, 1); assert.deepEqual([r.copper, r.zhenqi.now], [1e6 - rules.wake.copper, 50000 - rules.wake.zhenqi]); assert.equal(g.held(U.wake), 1);
  sink(); g.pkt(g.ws, 58305, w => w.u8(5).u8(1)); assert.equal(g.cells()[5].state, 1); assert.equal(g.held(U.wake), 0);
});

test('hợp mảnh: three alike become one of the next loại', () => {
  const a = talentId(1, 1, true), b = talentId(1, 1, false), g = setup([[a], [a], [a], [a], [b], [talentId(1, 10, true)], [talentId(1, 10, true)], [talentId(1, 10, true)]]);
  const fuse = (...ids) => { g.pkt(g.ws, 58325, w => { w.u8(ids.length); ids.forEach(id => w.i32(id)); }); return g.got(58328).at(-1)[0]; };
  assert.equal(fuse(a, a), 0); assert.equal(fuse(b, b, a), 0, 'only one held'); assert.equal(fuse(a, a, talentId(1, 10, true)), 0);
  assert.equal(fuse(...Array(3).fill(talentId(1, 10, true))), 0, 'the last loại');
  assert.equal(fuse(a, a, a), 1); assert.deepEqual([g.held(a), g.held(talentId(1, 2, true))], [1, 1]);
});

test('Võ Thần talents: their catalog values, percentages and võ công tiers', () => {
  const g = setup([[41458], [41463]]), r = g.ws.role, was = g.game.stats(r); r.known[51011] = { level: 3, slot: 1 }; const lv = level(r, 51011);
  g.inlay(41458, 100, 0); g.inlay(41463, 101, 25); const now = g.game.stats(r), s = g.info();
  assert.equal(now.atk - was.atk, 500000); assert.equal(now.mp, Math.floor(was.mp * 1.1)); assert.deepEqual([s.best, s.tier, s.pctMp], [2, 4, 10]); assert.equal(level(r, 51011), lv + 4);
});

test('talents of the first version move into the cells', () => {
  const t = tp.init({ thienphu: { talents: [{ id: talentId(1, 2, true) }], inlay: [], pending: 0 } });
  assert.equal(t.cells[0].id, talentId(1, 2, true)); assert.equal(t.open, true); assert.equal(t.talents, undefined);
});
