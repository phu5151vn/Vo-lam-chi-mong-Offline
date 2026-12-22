const test = require('node:test');
const assert = require('node:assert/strict');
const { boot } = require('./fixtures/game.cjs');
const inventory = require('../src/gameplay/inventory.cjs');
const forge = require('../src/gameplay/equip-forge.cjs');
const upgrade = require('../src/gameplay/equip-upgrade.cjs');

const GEAR = inventory.itemDefinitions.find(d => d.kind === 2 && d.limitGrade === 60 && upgrade.wearable({ id: d.id }));
const stars = n => Array(n).fill(1);
const opts = n => Array.from({ length: n }, (_, i) => ({ type: [1, 2, 3, 4, 5, 1][i], val: 1 }));
// The piece under test sits in slot 100; materials follow.
function setup(gear, materials = [], role = {}) {
  const g = boot({ role: { copper: 1000000, inventory: { pages: 1, originalCatalogVersion: 2, slots: [{ id: GEAR.id, slot: 100, count: 1, ...gear }, ...materials.map(([id, count], i) => ({ id, count, slot: 101 + i }))] }, ...role } });
  g.r = g.ws.role; g.piece = () => g.r.inventory.slots.find(it => it.slot === 100);
  g.count = id => g.r.inventory.slots.filter(it => it.id === id).reduce((n, it) => n + it.count, 0);
  g.clear();
  return g;
}
const body = (slot, material, lucky = 0) => w => w.i16(slot).i32(material).u8(lucky);
const withRandom = (value, fn) => { const old = Math.random; Math.random = () => value; try { return fn(); } finally { Math.random = old; } };

test('Tái tạo clears the stars for a natural level; a failure keeps the piece', () => {
  const g = setup({ stars: stars(9), innate: 2 }, [[1002, 2]]);
  withRandom(0.99, () => g.pkt(g.ws, 702, body(100, 1002)));
  assert.equal(upgrade.starLevel(g.piece()), 9); assert.equal(g.count(1002), 1);
  assert.deepEqual([...g.got(722)[0].subarray(0, 2)], [2, 0]);
  withRandom(0.49, () => g.pkt(g.ws, 702, body(100, 1002)));
  assert.equal(upgrade.starLevel(g.piece()), 0); assert.equal(g.piece().innate, 5); assert.equal(g.count(1002), 0);
  assert.equal(g.got(722)[1][1], 1);
});

test('Số dòng and Trị số wait for the confirmation', () => {
  const g = setup({ opts: opts(2) }, [[9109, 5]]);
  withRandom(0.1, () => g.pkt(g.ws, 705, body(100, 9109)));
  const offer = g.got(723)[0];
  assert.equal(offer[0], 12); assert.equal(offer[3], 2, 'two old lines'); assert.equal(offer[4 + 18], 3, 'three new lines');
  assert.equal(g.piece().opts.length, 2, 'nothing changes before the answer');
  g.pkt(g.ws, 708, w => w.u8(12).i16(100).u8(1));
  assert.equal(g.piece().opts.length, 3);
  g.pkt(g.ws, 708, w => w.u8(12).i16(100).u8(1));
  assert.equal(g.piece().opts.length, 3, 'an offer is used once');
  const before = JSON.stringify(g.piece().opts);
  withRandom(0.9, () => g.pkt(g.ws, 706, body(100, 9109)));
  g.pkt(g.ws, 708, w => w.u8(13).i16(100).u8(0));
  assert.equal(JSON.stringify(g.piece().opts), before, 'refused');
  withRandom(0.9, () => g.pkt(g.ws, 706, body(100, 9109)));
  g.pkt(g.ws, 708, w => w.u8(13).i16(100).u8(1));
  for (const o of g.piece().opts) { assert.ok(o.val > 1); assert.ok(o.val <= forge.maxOf(GEAR, o.type)); }
  assert.equal(g.count(9109), 2);
});

test('an offer dies when the piece in the slot changed', () => {
  const g = setup({ opts: opts(2) }, [[9109, 1]]);
  g.pkt(g.ws, 706, body(100, 9109));
  g.piece().opts = opts(1);
  g.pkt(g.ws, 708, w => w.u8(13).i16(100).u8(1));
  assert.deepEqual(g.piece().opts, opts(1));
});

test('six lines are the most, materials and copper are needed', () => {
  const g = setup({ opts: opts(6) }, [[9109, 1]]);
  withRandom(0, () => g.pkt(g.ws, 705, body(100, 9109)));
  g.pkt(g.ws, 708, w => w.u8(12).i16(100).u8(1));
  assert.equal(g.piece().opts.length, 5);
  g.clear(); g.pkt(g.ws, 705, body(100, 9109));
  assert.equal(g.got(723).length, 0); assert.match(g.notices().join(), /Không đủ/);
});

test('orange equipment: purple, full stars, level 60; one legendary attribute that counts', () => {
  const g = setup({ opts: opts(5), stars: stars(9) }, [[9168, 2], [9169, 1]]);
  g.pkt(g.ws, 1360, w => w.i16(100));
  assert.equal(g.piece().orange, undefined); assert.equal(g.count(9168), 2);
  g.piece().stars = stars(10); g.piece().opts = opts(4);
  g.pkt(g.ws, 1360, w => w.i16(100));
  assert.equal(g.piece().orange, undefined, 'four lines are not purple');
  g.piece().opts = opts(5);
  assert.equal(inventory.qualityOf(g.piece()), 4);
  withRandom(0, () => g.pkt(g.ws, 1360, w => w.i16(100)));
  assert.deepEqual(g.piece().orange, { type: 1, val: 100 }); assert.equal(g.count(9168), 1);
  assert.equal(inventory.qualityOf(g.piece()), 5);
  assert.ok(inventory.recordFlags(g.piece()) & 8);
  withRandom(0.99, () => g.pkt(g.ws, 1361, w => w.i16(100)));
  assert.equal(g.piece().orange.type, 7); assert.equal(g.count(9169), 0);
});

test('holes: one per stone, five at most, gems need a hole, old gems keep theirs', () => {
  const g = setup({ id: 119201 }, [[9606, 7], [6101, 3]]);
  const drill = () => g.pkt(g.ws, 2201, w => w.i16(100).i32(9606));
  g.pkt(g.ws, 2200, w => w.i16(100).i32(9606));
  assert.deepEqual([...g.got(2211)[0]], [0, 100, 1, 0, 0, 0, 0x25, 0x86]);
  g.pkt(g.ws, 2200, w => w.i16(100).i32(9231));
  assert.equal(g.got(2211)[1].readInt32BE(4), 0, 'the wrong stone');
  for (let i = 0; i < 6; i++) drill();
  assert.equal(g.piece().holes, 5); assert.equal(g.count(9606), 2);
  assert.equal(forge.holesOf({ id: 119201, gems: [{}, {}, {}] }), 3);
  assert.ok(inventory.recordFlags(g.piece()) & 32);
  assert.equal(inventory.recordFlags({ id: GEAR.id }) & 32, 0);
});

test('Thẻ Thuộc Tính lifts one line of a purple piece to its maximum', () => {
  const g = setup({ opts: opts(5) }, [[1228, 1]]);
  g.pkt(g.ws, 2205, w => w.i16(100).i32(1228));
  assert.equal(g.got(2215)[0][0], 1); assert.equal(g.got(2215)[0][3], 5);
  g.pkt(g.ws, 2206, w => w.i16(100).u8(2));
  assert.equal(g.piece().opts[1].val, forge.maxOf(GEAR, 2)); assert.equal(g.count(1228), 0);
  assert.deepEqual([...g.got(722)[0].subarray(0, 2)], [24, 1]);
  g.pkt(g.ws, 2206, w => w.i16(100).u8(9));
  assert.equal(g.got(722)[1][1], 0);
});

test('repair is free, double clicks open the panels, and the record matches its flags', () => {
  const g = setup({ opts: opts(5), orange: { type: 2, val: 77 } }, [[9606, 1], [9168, 1], [9604, 1]]);
  g.pkt(g.ws, 714, w => w.i32(1)); g.pkt(g.ws, 715, w => w.u8(0).i32(1));
  assert.equal(g.got(725)[0].length, 8); assert.equal(g.got(726)[0][0], 1);
  g.pkt(g.ws, 260, w => w.i32(9606).i16(101).i32(1)); g.pkt(g.ws, 260, w => w.i32(9168).i16(102).i32(1)); g.pkt(g.ws, 260, w => w.i32(9604).i16(103).i32(1));
  assert.equal(g.got(2210)[0].readInt32BE(0), 9606); assert.equal(g.got(1370)[0].readInt32BE(0), 9168);
  assert.match(g.notices().join(), /không có ô mặc/);
  assert.equal(g.r.inventory.slots.length, 4, 'nothing is spent');
  const { Writer } = require('../src/network/codec.cjs');
  const tail = it => { const w = new Writer(); inventory.writeInstanceTail(w, it); return w.bytes(); };
  const plain = tail({ id: GEAR.id }), orange = tail({ id: GEAR.id, orange: { type: 2, val: 77 } });
  assert.equal(orange.length, plain.length + 5); assert.equal(orange.readInt32BE(orange.length - 4), 77);
  assert.deepEqual([...tail({ id: 113601, holes: 2 }).subarray(-2)], [2, 5]);
});
