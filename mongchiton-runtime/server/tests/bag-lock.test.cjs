// Khóa rương (docs/PROTOCOL-KHOA-RUONG.md).
const { test } = require('node:test'), assert = require('node:assert/strict');
const create = require('../src/gameplay/bag-lock.cjs');
const { boot } = require('./fixtures/game.cjs');
const { Writer } = require('../src/network/codec.cjs');
const DAY = 86400000;

function setup() {
  let time = 1e12; const out = [], ws = { ready: true, readyState: 1, role: {} };
  const lock = create({ save() {}, now: () => time, hash: async t => 'h:' + t, verify: async (t, h) => h === 'h:' + t,
    send: (_, id, fn) => { const w = new Writer(); fn(w); out.push({ id, b: w.bytes() }); } });
  const go = async (id, ...args) => { const w = new Writer(); for (const a of args) typeof a === 'string' ? w.str(a) : w.u8(a); lock.handle(ws, id, w.bytes()); await new Promise(setImmediate); };
  return { ws, lock, go, state: () => [...out.filter(p => p.id === 2260).at(-1).b], forget: () => out.filter(p => p.id === 2261).at(-1).b.readInt32BE(0), pass: ms => { time += ms; } };
}

test('set, open, lock, change and remove', async () => {
  const { ws, lock, go, state } = setup(), sells = () => lock.stops(ws, 268, Buffer.alloc(4));
  await go(2240, 'abcd', 'abce'); assert.equal(ws.role.bagLock, undefined);
  await go(2240, 'abc', 'abc'); assert.equal(ws.role.bagLock, undefined, 'too short');
  await go(2240, 'abcd', 'abcd'); assert.deepEqual(state(), [1, 0, 1]); assert.ok(sells());
  assert.ok(!JSON.stringify(ws.role).includes('"abcd"'));
  await go(2242, 'nope'); assert.ok(sells());
  await go(2242, 'abcd'); assert.deepEqual(state(), [1, 1, 4]); assert.ok(!sells());
  await go(2243); assert.ok(sells());
  await go(2241, 'nope', 'efgh', 'efgh'); assert.equal(ws.role.bagLock.hash, 'h:abcd');
  await go(2241, 'abcd', 'efgh', 'efgh'); assert.equal(ws.role.bagLock.hash, 'h:efgh'); assert.equal(state()[2], 2);
  await go(2241, 'efgh', '', ''); assert.deepEqual(state(), [0, 0, 3]); assert.ok(!sells());
});

test('five wrong passwords block tries for ten minutes, even the right one', async () => {
  const { ws, go, pass } = setup(); await go(2240, 'abcd', 'abcd');
  for (let i = 0; i < 5; i++) await go(2242, 'nope');
  await go(2242, 'abcd'); assert.ok(!ws.bagOpen);
  pass(600001); await go(2242, 'abcd'); assert.ok(ws.bagOpen);
});

test('a forgotten password clears the lock after three days unless cancelled', async () => {
  const { ws, lock, go, forget, pass } = setup(); await go(2240, 'abcd', 'abcd');
  await go(2244, 0); assert.equal(forget(), -1);
  await go(2244, 1); await go(2244, 0); assert.equal(forget(), 3 * 86400);
  await go(2244, 2); pass(4 * DAY); assert.ok(lock.stops(ws, 262, Buffer.alloc(4)));
  await go(2244, 1); pass(3 * DAY); assert.ok(!lock.stops(ws, 262, Buffer.alloc(4))); assert.equal(ws.role.bagLock, undefined);
});

test('a locked bag keeps its items through the real dispatcher, and only offers in a trade are stopped', () => {
  const g = boot({ role: { inventory: { pages: 1, originalCatalogVersion: 1, slots: [{ slot: 100, id: 1004, count: 5 }] } } }), r = g.ws.role;
  r.bagLock = { hash: 'x' };
  for (const id of [262, 268, 353, 2120, 399, 467, 1804]) { g.clear(); assert.equal(g.game.handle(g.ws, id, Buffer.alloc(16)), true); assert.match(g.notices().at(-1), /Rương đang khóa/); }
  assert.ok(g.game.bagLock.stops(g.ws, 870, Buffer.from([4])));
  assert.ok(!g.game.bagLock.stops(g.ws, 870, Buffer.from([1])));
  assert.equal(r.inventory.slots[0].count, 5);
  assert.equal(g.pkt(g.ws, 2243), true);
});
