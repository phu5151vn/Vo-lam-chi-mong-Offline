const test = require('node:test');
const assert = require('node:assert/strict');
const { boot } = require('./fixtures/game.cjs');

function setup(items, role = {}) {
  const g = boot({ role: { zhenqi: { now: 15000, max: 1000000 }, inventory: { pages: 1, originalCatalogVersion: 2,
    slots: items.map(([id, count], i) => ({ id, count, slot: 100 + i })) }, ...role } });
  g.r = g.ws.role;
  g.count = id => g.r.inventory.slots.filter(it => it.id === id).reduce((n, it) => n + it.count, 0);
  g.slot = id => g.r.inventory.slots.find(it => it.id === id)?.slot ?? -1;
  g.clear();
  return g;
}

test('Filling takes 10000 chân khí and an empty doll', () => {
  const g = setup([[9101, 2]]);
  g.pkt(g.ws, 746, w => w.u8(1));
  assert.equal(g.r.zhenqi.now, 5000); assert.equal(g.count(9101), 1); assert.equal(g.count(9102), 1);
  const qi = g.got(751).at(-1);
  assert.deepEqual([qi.readInt32BE(0), qi[8], qi.readUInt16BE(9), qi[11]], [5000, 1, 1, 1]);
  g.pkt(g.ws, 746, w => w.u8(1));
  assert.equal(g.count(9102), 1); assert.match(g.notices().at(-1), /10000 chân khí/);
});

test('A full bag keeps the chân khí', () => {
  const g = setup([[9101, 2], ...Array.from({ length: 29 }, () => [102301, 1])]);
  g.pkt(g.ws, 746, w => w.u8(1));
  assert.equal(g.r.zhenqi.now, 15000); assert.equal(g.count(9101), 2); assert.equal(g.count(9102), 0);
});

test('Drawing: once a day with Cổ Thụ Phách, any number of times with the Siêu one', () => {
  const g = setup([[9102, 5], [9103, 5], [9115, 2]], { zhenqi: { now: 0, max: 1000000 } });
  const draw = kind => g.pkt(g.ws, 746, w => w.u8(kind).i16(g.slot(9102)));
  draw(2); draw(2);
  assert.equal(g.r.zhenqi.now, 10000); assert.equal(g.count(9103), 4); assert.equal(g.count(9102), 4);
  assert.match(g.notices().at(-1), /1 lần/);
  draw(3); draw(3); draw(3);
  assert.equal(g.r.zhenqi.now, 30000); assert.equal(g.count(9115), 0); assert.equal(g.count(9102), 2);
  g.r.zhenqi.doll.day--; draw(2);
  assert.equal(g.r.zhenqi.now, 40000, 'a new day');
  g.r.zhenqi.now = g.r.zhenqi.max; g.r.zhenqi.doll.day--; draw(2);
  assert.equal(g.count(9102), 1, 'full chân khí wastes nothing');
});

test('C1003 and a double click open the window', () => {
  const g = setup([[9102, 1], [9115, 1]]);
  g.pkt(g.ws, 1003);
  g.pkt(g.ws, 260, w => w.i32(9102).i16(100).i32(1));
  g.pkt(g.ws, 260, w => w.i32(9115).i16(101).i32(1));
  const rows = g.got(1012).map(b => [b[0], b.readUInt16BE(1), b.readUInt16BE(3), b.readUInt16BE(5), b.readInt16BE(7), b.length]);
  assert.deepEqual(rows, [[1, 1, 1, 1, -1, 9], [2, 1, 1, 1, 100, 9], [3, 1, 1, 1, -1, 9]]);
  assert.throws(() => g.pkt(g.ws, 746, w => w.u8(2)), /length/);
});
