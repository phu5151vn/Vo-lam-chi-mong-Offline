// Ghép: equipment tiers, gems, book fragments, arrows and EXP boxes (docs/PROTOCOL-GHEP.md).
const { test } = require('node:test'), assert = require('node:assert/strict');
const { boot } = require('./fixtures/game.cjs');
const { recipe } = require('../src/gameplay/synthesis.cjs');
const { itemDefinitions } = require('../src/gameplay/inventory.cjs');

function start(items, more = {}) {
  const g = boot({ role: { copper: 10_000_000, inventory: { pages: 2, originalCatalogVersion: 1, slots: items.map((it, i) => ({ slot: 100 + i, count: 1, ...it })) }, ...more } });
  const r = g.ws.role; r.zhenqi = { now: 100000, max: 1000000 }; g.clear();
  const count = id => r.inventory.slots.filter(it => it.id === id).reduce((n, it) => n + it.count, 0);
  const last = id => g.got(id).at(-1);
  return { ...g, r, count, last };
}

test('three gems merge into the next loại, one stack or the whole bag, up to loại 6', () => {
  const { ws, r, pkt, last, count } = start([{ id: 6101, count: 7 }, { id: 6101, count: 5 }, { id: 6602 }]);
  pkt(ws, 700, w => w.u8(8).i16(100).i32(6101));
  let b = last(720); assert.equal(b[0], 8); assert.equal(b.readInt32BE(19), 3); assert.equal(b.readInt32BE(23), 6201);
  pkt(ws, 709, w => w.i16(100).i32(6101).u8(0));
  b = last(724); assert.equal(b[0], 1); assert.equal(b.readInt32BE(1), 6201); assert.equal(b.readInt16BE(5), 2); assert.equal(b.readInt16BE(13), 1);
  assert.equal(count(6201), 2); assert.equal(count(6101), 6); assert.equal(r.zhenqi.now, 100000 - 40);
  const slot = r.inventory.slots.find(it => it.id === 6101).slot;
  pkt(ws, 709, w => w.i16(slot).i32(6101).u8(1));
  assert.equal(count(6101), 0); assert.equal(count(6201), 4); assert.equal(r.synthesis.gem, 2);
  pkt(ws, 709, w => w.i16(102).i32(6602).u8(0));
  assert.equal(last(724)[0], 0, 'loại 6 does not merge by threes'); assert.equal(count(6602), 1);
});

test('loại 6 plus Ngọc Tỉ Thuần makes loại 7, and nothing is spent without the jade', () => {
  const { ws, r, pkt, last, count, notices } = start([{ id: 6602 }]);
  pkt(ws, 712, w => w.i16(100));
  assert.equal(last(722)[1], 0); assert.match(notices().at(-1), /Ngọc Tỉ Thuần/); assert.equal(count(6602), 1);
  r.inventory.slots.push({ slot: 101, id: 9119, count: 1 });
  pkt(ws, 712, w => w.i16(100));
  assert.equal(last(722)[1], 1); assert.equal(count(6702), 1); assert.equal(count(6602) + count(9119), 0);
});

test('equipment goes up one tier; the charms decide whether stars and attributes stay', () => {
  const gear = { id: 101111, stars: [1, 1], opts: [{ type: 1, val: 9 }], gems: [{ id: 6101, type: 1, val: 30 }] };
  const def = id => itemDefinitions.find(d => d.id === id);
  assert.equal(def(101211).limitGrade > def(101111).limitGrade, true);
  const { ws, r, pkt, last, count } = start([structuredClone(gear), structuredClone(gear), { id: 1004, count: 50 }, { id: 1005 }, { id: 1006 }]);
  pkt(ws, 713, w => w.i16(100).i32(101111).u8(0).u8(0));
  let it = r.inventory.slots.find(v => v.slot === 100);
  assert.equal(last(722)[1], 1); assert.equal(it.id, 101211); assert.equal(it.stars, undefined); assert.equal(it.opts, undefined); assert.deepEqual(it.gems, gear.gems);
  pkt(ws, 713, w => w.i16(101).i32(101111).u8(1).u8(1));
  it = r.inventory.slots.find(v => v.slot === 101);
  assert.deepEqual([it.id, it.stars, it.opts], [101211, gear.stars, gear.opts]);
  assert.equal(count(1005) + count(1006), 0); assert.equal(r.synthesis.weapon, 2);
  const stones = count(1004);
  pkt(ws, 713, w => w.i16(101).i32(101211).u8(1).u8(0));
  assert.equal(last(722)[1], 0, 'no charm left'); assert.equal(count(1004), stones);
});

test('fragments become the book their text names, arrows the next metal', () => {
  const frag = itemDefinitions.find(d => d.id === 56101), need = Number(/đủ (\d+)/.exec(frag.desc)[1]);
  assert.deepEqual([recipe(56101).need, recipe(56101).reward], [need, 56001]);
  const { ws, pkt, last, count } = start([{ id: 56101, count: need + 1 }, { id: 31101, count: 6 }]);
  pkt(ws, 2202, w => w.u8(6).i16(100).i32(56101));
  const b = last(2213); assert.equal(b.readInt32BE(7), recipe(56101).qi); assert.equal(b[15], need); assert.equal(b[16], need - 1); assert.equal(b.readInt32BE(17), 56001);
  pkt(ws, 2203, w => w.i16(100).i32(56101).u8(1)); assert.equal(count(56001), 1); assert.equal(count(56101), 1);
  pkt(ws, 2203, w => w.i16(100).i32(56101).u8(0)); assert.equal(last(722)[1], 0); assert.equal(count(56001), 1);
  pkt(ws, 2203, w => w.i16(101).i32(31101).u8(0)); assert.equal(count(31201), 1); assert.equal(count(31101), 3); assert.equal(last(722)[0], 17);
});

test('every fragment recipe yields a real item, and no arrow of gold goes further', () => {
  const all = itemDefinitions.filter(d => recipe(d.id));
  assert.ok(all.length > 50);
  for (const d of all) assert.ok(itemDefinitions.some(v => v.id === recipe(d.id).reward), d.name);
  assert.equal(recipe(31301), null); assert.equal(recipe(900001), null);
});

test('three EXP boxes make the next one; a full bag or an empty purse changes nothing', () => {
  const { ws, r, pkt, last, count } = start([{ id: 7339, count: 7 }]);
  pkt(ws, 2204, w => w.i16(100));
  assert.equal(last(2214)[0], 1); assert.equal(count(2035), 2); assert.equal(count(7339), 1);
  r.copper = 0; r.inventory.slots.find(it => it.id === 7339).count = 3;
  pkt(ws, 2204, w => w.i16(100)); assert.equal(last(2214)[0], 0); assert.equal(count(7339), 3);
  r.copper = 1e7; r.inventory.pages = 1; r.inventory.slots = Array.from({ length: 30 }, (_, i) => ({ slot: 100 + i, id: i ? 101111 : 7339, count: i ? 1 : 4 }));
  pkt(ws, 2204, w => w.i16(100)); assert.equal(count(7339), 4); assert.equal(count(2035), 0); assert.equal(r.copper, 1e7);
});

test('worn gear, wrong ids and empty slots are refused', () => {
  const { ws, r, pkt, last, count } = start([{ id: 1004, count: 50 }]);
  r.inventory.slots.push({ slot: 1, id: 101111, count: 1 });
  for (const [slot, id] of [[1, 101111], [100, 101111], [150, 101111], [-1, 101111]]) { pkt(ws, 713, w => w.i16(slot).i32(id).u8(0).u8(0)); assert.equal(last(722)[1], 0); }
  pkt(ws, 709, w => w.i16(100).i32(6101).u8(1)); assert.equal(last(724)[0], 0);
  assert.equal(count(1004), 50);
});
