const { test } = require('node:test'), assert = require('node:assert/strict');
const { Writer } = require('../src/network/codec.cjs'), { reader } = require('./fixtures/reader.cjs');
const make = require('../src/gameplay/bird-flight.cjs');

function setup(role) {
  const log = [], g = { log, stunned: false, ws: { entity: {}, role: { scene: 20002, level: 30, ...role } } };
  g.sys = make({ send: (ws, id, fn) => { const w = new Writer(); fn(w); const q = reader(w.bytes()); log.push([id, q.u8(), q.i32(), q.i32()]); q.end(); },
    transfer: (ws, scene) => { log.push(scene); return !g.stunned; }, effects: { blocked: () => g.stunned } });
  return g;
}

test('the bird is announced before the scene change, both ways', () => {
  const g = setup(); assert.equal(g.sys.transfer(g.ws, 20212), true); g.ws.role.scene = 20212; g.sys.transfer(g.ws, 20002);
  assert.deepEqual(g.log, [[2460, 1, 20002, 20212], 20212, [2460, 1, 20212, 20002], 20002]);
});
test('other trips and a stunned player have no bird', () => {
  const g = setup(); g.sys.transfer(g.ws, 20003); g.stunned = true; assert.equal(g.sys.transfer(g.ws, 20212), false); assert.deepEqual(g.log, [20003, 20212]);
});
test('the first entry of a new character, once', () => {
  const g = setup({ scene: 20001, level: 1, exp: 0 }); g.sys.first(g.ws); g.sys.first(g.ws); assert.deepEqual(g.log, [[2460, 2, 0, 20001]]);
  for (const role of [{ level: 1, exp: 0 }, { scene: 20001, level: 1, exp: 5 }, { scene: 20001, level: 2, exp: 0 }]) { const o = setup(role); o.sys.first(o.ws); assert.deepEqual(o.log, []); }
});
