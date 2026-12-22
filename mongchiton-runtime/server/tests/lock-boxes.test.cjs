const test = require('node:test');
const assert = require('node:assert/strict');
const { boot } = require('./fixtures/game.cjs');
const pools = require('../data/lock-boxes.json');
const defs = new Map(require('../src/gameplay/inventory.cjs').itemDefinitions.map(d => [d.id, d]));

test('every prize is a real item', () => {
  for (const [box, rows] of Object.entries(pools)) if (box !== '_comment')
    for (const [id, n, weight] of rows) { assert.ok(defs.has(id), `${box}: ${id}`); assert.ok(n > 0 && weight > 0); }
});

for (const box of [7004, 9180, 9221, 9222]) test(`box ${box}: look, roll, take, next box`, () => {
  const g = boot({ role: { inventory: { pages: 1, originalCatalogVersion: 2, slots: [{ id: box, slot: 100, count: 2 }] } } }), r = g.ws.role; g.clear();
  g.pkt(g.ws, 260, w => w.i32(box).i16(100).i32(1));
  const first = g.got(1300)[0];
  assert.deepEqual([...first.subarray(0, 3)], [1, 0, 16]); assert.equal(first.length, 3 + 17 * 15 + 4);
  assert.equal(r.inventory.slots[0].count, 2, 'looking is free');
  g.pkt(g.ws, 1109, w => w.i32(box));
  const pos = g.got(1301)[0].readInt32BE(5);
  assert.ok(pos >= 1 && pos <= 16); assert.equal(r.inventory.slots.find(it => it.id === box).count, 1);
  g.pkt(g.ws, 1109, w => w.i32(box));
  assert.equal(g.got(1301)[1][0], 0, 'the prize must be taken first');
  g.pkt(g.ws, 1112); assert.equal(g.got(1306)[0].readInt32BE(0), box);
  g.pkt(g.ws, 1111, w => w.i32(box)); assert.equal(g.got(1300)[1][1], 1);
  const prize = r.lockPrize.hit;
  assert.equal(first.readInt32BE(3 + (pos - 1) * 15), prize.id);
  g.pkt(g.ws, 1110, w => w.i32(box).u8(0));
  assert.equal(r.lockPrize, undefined);
  assert.equal(r.inventory.slots.filter(it => it.id === prize.id).reduce((n, it) => n + it.count, 0), prize.count + (prize.id === box ? 1 : 0));
  assert.equal(g.got(1302).length, 1); assert.equal(g.got(1300).length, 3, 'the second box is shown');
  g.pkt(g.ws, 1110, w => w.i32(box).u8(0)); assert.equal(g.got(1302).length, 1, 'no second prize');
});
