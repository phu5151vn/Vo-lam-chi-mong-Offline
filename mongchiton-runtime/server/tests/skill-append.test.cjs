// S1406, the "+N" the client shows on a võ công: it follows every change of the Công pháp, not only a new skill.
process.env.CLIENT_BUILD = '29ee050459b0';
const test = require('node:test'), assert = require('node:assert/strict');
const { boot } = require('./fixtures/game.cjs');

const bag = items => ({ pages: 5, cooldown: 0, originalCatalogVersion: 2, slots: items.map(([id, count = 1], i) => ({ slot: 100 + i, id, count })) });
const known = { 50000: { level: 10, slot: 0 }, 52006: { level: 10, slot: 0 }, 52007: { level: 10, slot: 0 }, 53001: { level: 10, slot: 0 } };
const lines = body => Object.fromEntries(Array.from({ length: body[0] }, (_, i) => [body.readInt32BE(1 + 6 * i), body.readUInt16BE(5 + 6 * i)]));

test('a learned thức of Dịch Cân Kinh shows its new +N at once', () => {
  const row = require('../../resolved-data/client-data/kungfu.json').dichCanKinh.find(v => v.id === 4);
  const g = boot({ role: { level: 100, copper: 1e9, known: structuredClone(known), dck: { grade: 3, lucky: row.luckyMax, jiyuan: 0, bless: false }, inventory: bag([[9408, 500]]) } });
  const count = g.got(1406).length;
  g.pkt(g.ws, 761, w => w.u8(4).u8(0)); // a full bar never fails
  assert.equal(g.ws.role.dck.grade, 4);
  assert.equal(g.got(1406).length, count + 1);
  assert.deepEqual(lines(g.got(1406).at(-1)), { 52006: row.skillCachKhong, 52007: row.skillTuHang });
});

test('a book that raises all võ công shows on each of them, and an unchanged sum is not sent again', () => {
  const g = boot({ role: { level: 100, copper: 1e9, known: structuredClone(known), books: { jy: { g: 9, l: 0, x: {} } }, inventory: bag([[41597]]) } });
  const count = g.got(1406).length, it = g.ws.role.inventory.slots[0];
  g.pkt(g.ws, 260, w => w.i32(it.id).i16(it.slot).i32(1));
  assert.equal(g.got(1406).length, count + 1);
  assert.deepEqual(lines(g.got(1406).at(-1)), Object.fromEntries(Object.keys(g.ws.role.known).filter(id => id !== '50000').map(id => [id, 3])));
  g.pkt(g.ws, 733, w => w.u8(1));
  assert.equal(g.got(1406).length, count + 1);
});
