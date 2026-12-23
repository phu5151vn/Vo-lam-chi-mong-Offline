const test = require('node:test');
const assert = require('node:assert/strict');
const { boot } = require('./fixtures/game.cjs');
const { level } = require('../src/combat/skill-stats.cjs');
const { recordFlags } = require('../src/gameplay/inventory.cjs');
const shenbing = require('../src/gameplay/shenbing.cjs');
const amulet = require('../src/gameplay/amulet.cjs');
const { cfg, OP } = shenbing;

// The piece under test sits in `slot`; materials follow in the bag.
function setup(piece, materials = [], role = {}) {
  const g = boot({ role: { copper: 1000000, known: { 53001: { level: 10, slot: 0 } }, inventory: { pages: 2, originalCatalogVersion: 2,
    slots: [{ slot: 14, count: 1, ...piece }, ...materials.map(([id, count], i) => ({ id, count, slot: 110 + i }))] }, ...role } });
  g.r = g.ws.role; g.piece = () => g.r.inventory.slots.find(it => it.slot === (piece.slot || 14));
  g.count = id => g.r.inventory.slots.filter(it => it.id === id).reduce((n, it) => n + it.count, 0);
  g.stats = () => g.game.stats(g.r);
  g.step = (key, slot = piece.slot || 14) => { g.clear(); g.pkt(g.ws, 1841, w => w.u8(OP[key]).i16(slot)); return g.got(1851)[0]?.[1]; };
  g.clear();
  return g;
}
const withRandom = (value, fn) => { const old = Math.random; Math.random = () => value; try { return fn(); } finally { Math.random = old; } };

test('Info lists the materials of the step', () => {
  const g = setup({ id: 119201 });
  g.pkt(g.ws, 1840, w => w.u8(OP.open).i16(14));
  const b = g.got(1850)[0];
  assert.equal(b.length, 1 + 2 + 1 + 2 * 6 + 4 + 1 + 4);
  assert.deepEqual([b[0], b.readInt16BE(1), b[3], b.readInt32BE(4), b.readInt16BE(8), b.readInt32BE(10), b.readInt16BE(14), b.readInt32BE(16)],
    [29, 14, 2, 9247, 1, 9248, 100, 119201]);
  g.pkt(g.ws, 1840, w => w.u8(OP.legend).i16(14));
  const l = g.got(1850)[1];
  assert.equal(l.readInt32BE(4), 9657); assert.equal(l[14], 1); assert.equal(l.readInt32BE(15), 8888);
  assert.throws(() => g.pkt(g.ws, 1841, w => w.u8(29)), /length/);
});

test('Khai quang spends 1 + 100 and gives +2 levels, attack and HP', () => {
  const g = setup({ id: 119201, gems: [{ id: 6101, type: 1, val: 5 }] }, [[9247, 1], [9248, 99]]);
  assert.equal(g.step('open'), 0); assert.equal(g.count(9248), 99); assert.match(g.notices()[0], /Đá khai quang/);
  g.r.inventory.slots.find(it => it.id === 9248).count = 100;
  const before = g.stats(), lv = level(g.r, 53001);
  assert.equal(g.step('open'), 1);
  assert.equal(g.piece().id, 119401); assert.equal(g.piece().gems.length, 1);
  assert.equal(g.count(9247) + g.count(9248), 0);
  assert.equal(level(g.r, 53001), lv + 2);
  assert.ok(g.stats().atk >= before.atk + 1500); assert.ok(g.stats().hp >= before.hp + 50000);
  g.piece().slot = 105;
  assert.equal(level(g.r, 53001), lv, 'only while worn');
});

test('Linh hóa gives six lines of 1, Tẩy luyện raises them up to 2888', () => {
  const g = setup({ id: 119401 }, [[9304, 100], [9306, 20]]);
  assert.equal(g.step('wash'), 0);
  assert.equal(g.step('spirit'), 1);
  assert.deepEqual(g.piece().opts, Array(6).fill({ type: 1, val: 1 }));
  assert.equal(g.step('spirit'), 0);
  const atk = g.stats().atk;
  assert.equal(withRandom(0.99, () => g.step('wash')), 2, 'the panel stays open');
  assert.equal(g.got(1850).length, 1);
  assert.deepEqual(g.piece().opts.map(o => o.val), Array(6).fill(11)); assert.ok(g.stats().atk >= atk + 60);
  for (const o of g.piece().opts) o.val = 2886;
  withRandom(0.99, () => g.step('wash'));
  assert.deepEqual(g.piece().opts.map(o => o.val), Array(6).fill(2888));
  const left = g.count(9306);
  assert.equal(g.step('wash'), 0); assert.equal(g.count(9306), left);
});

test('Linh hóa asks again before it replaces other lines, and keeps attack lines', () => {
  const g = setup({ id: 119201, opts: [{ type: 1, val: 900 }, { type: 2, val: 50 }] }, [[9304, 100]]);
  assert.equal(g.step('spirit'), 0); assert.equal(g.count(9304), 100);
  assert.equal(g.step('spirit'), 1);
  assert.deepEqual(g.piece().opts.map(o => o.val), [900, 1, 1, 1, 1, 1]);
});

test('A spirited piece is closed to the other reroll panels, even with an offer pending', () => {
  const g = setup({ id: 119201, opts: [{ type: 1, val: 1 }] }, [[9304, 100], [1002, 50], [9109, 5], [1228, 1]]);
  g.pkt(g.ws, 703, w => w.i16(14).i32(1002).u8(0));
  assert.equal(g.step('spirit'), 1);
  const lines = JSON.stringify(g.piece().opts);
  g.pkt(g.ws, 708, w => w.u8(3).i16(14).u8(1));
  for (const id of [703, 705, 706]) g.pkt(g.ws, id, w => w.i16(14).i32(id === 703 ? 1002 : 9109).u8(0));
  g.pkt(g.ws, 2206, w => w.i16(14).u8(1));
  assert.equal(JSON.stringify(g.piece().opts), lines);
  assert.equal(g.count(9109), 5); assert.equal(g.count(1228), 1);
});

test('Kích hoạt +5000 and Sử thi +8888 once each, sent as hidden attributes', () => {
  const g = setup({ id: 119201 }, [[9580, 20], [9657, 20]]);
  assert.equal(recordFlags(g.piece()) & 16, 16);
  assert.deepEqual(shenbing.record(g.piece()).lines.map(l => l.on), [false, false]);
  const a = shenbing.add(g.r)[0];
  assert.equal(g.step('expand'), 1); assert.equal(shenbing.add(g.r)[0], a + 5000);
  assert.equal(g.step('legend'), 1); assert.equal(shenbing.add(g.r)[0], a + 13888);
  assert.equal(g.step('legend'), 0); assert.equal(g.count(9657), 10);
  assert.deepEqual(shenbing.record(g.piece()).lines, [{ type: 1, val: 5000, on: true }, { type: 1, val: 8888, on: true }]);
});

test('Six different pieces make a Hổ Dực by double click', () => {
  const g = setup({ id: 1001, slot: 100 }, cfg.pieces.ids.slice(0, 5).map(id => [id, 2]));
  const use = id => { const it = g.r.inventory.slots.find(v => v.id === id); g.clear(); g.pkt(g.ws, 260, w => w.i32(id).i16(it.slot).i32(1)); };
  use(9195);
  assert.match(g.notices()[0], /Mảnh Hổ Dực 6/); assert.equal(g.count(119201), 0); assert.equal(g.count(9195), 2);
  g.r.inventory.slots.push({ id: 9200, slot: 130, count: 1 });
  use(9200);
  assert.equal(g.count(119201), 1); assert.equal(g.count(9195), 1); assert.equal(g.count(9200), 0);
});

test('Thần Long Phù: washing moves one level inside 10-20, 9610 goes back to 15', () => {
  const g = setup({ id: 113601, slot: 13 }, [[9609, 9], [9610, 2]]);
  const act = (a, value) => { g.clear(); withRandom(value, () => g.pkt(g.ws, 1843, w => w.i16(13).u8(a))); return g.got(1853)[0]; };
  g.pkt(g.ws, 1842, w => w.i16(13).u8(0));
  const info = g.got(1852)[0];
  assert.deepEqual([info[0], info.readInt32BE(2), info.readInt16BE(6), info.readInt32BE(8), info[12]], [1, 9609, 1, 15, 0]);
  const base = level(g.r, 53001);
  let b = act(1, 0);
  assert.deepEqual([b[0], b.readInt16BE(1), b[3], b.readInt32BE(4), b[8]], [1, 13, 1, 9609, 0]);
  assert.equal(level(g.r, 53001), base + 1);
  assert.equal(act(2, 0)[0], 0, 'above 15 there is nothing to restore'); assert.equal(g.count(9610), 2);
  b = act(1, 0.99); act(1, 0.99);
  assert.equal(b.readInt32BE(4), 0); assert.equal(level(g.r, 53001), base - 1);
  assert.equal(act(2, 0)[3], 2); assert.equal(level(g.r, 53001), base);
  g.piece().amulet.level = 10; act(1, 0.99); assert.equal(g.piece().amulet.level, 11, 'never under 10');
  g.piece().amulet.level = 20; const left = g.count(9609);
  assert.equal(act(1, 0)[0], 0); assert.equal(g.count(9609), left);
});

test('Legendary washing takes 18 stones and keeps level, holes and gems', () => {
  const g = setup({ id: 113601, slot: 13, holes: 3, gems: [{ id: 6101, type: 1, val: 5 }], amulet: { grade: 6, was: 6, relics: [], level: 18 } }, [[40864, 18]]);
  g.pkt(g.ws, 1843, w => w.i16(13).u8(5));
  const it = g.piece();
  assert.equal(it.id, 113701); assert.equal(amulet.washLevel(it), 18); assert.equal(it.holes, 3); assert.equal(it.gems.length, 1);
  assert.equal(g.count(40864), 0); assert.equal(g.got(1853)[0][8], 2);
  g.clear(); g.pkt(g.ws, 1842, w => w.i16(13).u8(0));
  assert.equal(g.got(1852)[0][0], 0);
});

test('Thần Long Kháng: 5% a blow, 5 s, then 90 s of rest', () => {
  const r = { combat: {}, inventory: { slots: [{ slot: 13, id: 113701, count: 1 }] } }, g = shenbing.dragonGuard;
  assert.equal(g(r, 1000, () => 0.05), null);
  assert.equal(g(r, 1000, () => 0.049), 'new');
  assert.equal(g(r, 5999, () => 1), 'on');
  assert.equal(g(r, 6000, () => 0), null); assert.equal(g(r, 91000, () => 0), 'new');
  r.inventory.slots[0].id = 113601; r.combat = {};
  assert.equal(g(r, 1000, () => 0), null);
});
