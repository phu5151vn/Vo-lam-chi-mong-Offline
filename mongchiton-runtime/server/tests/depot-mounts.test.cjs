const { test } = require('node:test'), assert = require('node:assert/strict');
const { Writer } = require('../src/network/codec.cjs'), { reader } = require('./fixtures/reader.cjs'), { boot } = require('./fixtures/game.cjs');
const depot = require('../src/gameplay/depot.cjs'), HORSE = +Object.keys(require('../data/mount-models.json'))[0];

// The client's readers: chunk-E7EFUOWM `P` and the S1474 / S1470 listeners of the depot store.
const mount = q => ({ id: q.i32(), horseId: q.i32(), name: q.str(), avatar: q.i32(), icon: q.i32(), quality: q.u8(), grade: q.u16(), useLevel: q.u16(), speed: q.i16(), stats: [q.i32(), q.i32(), q.i32(), q.i32(), q.i32()] });
const lists = b => { const q = reader(b), l = { stored: [], own: [] }; for (let n = q.u8(); n--;) l.stored.push(mount(q)); for (let n = q.u8(); n--;) l.own.push({ ...mount(q), state: q.u8() }); q.end(); return l; };

function setup() {
  const g = boot(), r = g.ws.role, sent = [];
  r.mounts = { maxSlot: 3, rideId: 1, list: [1, 2, 3].map(id => ({ id, horseId: HORSE, grade: 1 })) };
  const send = (ws, id, fn = () => {}) => { const w = new Writer(); fn(w); sent.push({ id, b: w.bytes() }); };
  const sys = depot({ send, save() {}, inventory: g.game.inventory, defs: new Map(), onChange() {}, mounts: g.game.mounts });
  r.mounts.list.forEach(m => require('../src/gameplay/mount-growth.cjs').prepare(m));
  const i32 = (id, mode) => { const b = Buffer.alloc(5); b.writeInt32BE(id); b[4] = mode; return b; }, last = id => sent.filter(p => p.id === id).at(-1)?.b;
  const move = (id, mode) => { sys.handle(g.ws, 1485, i32(id, mode)); return lists(last(1474)); };
  const places = () => { const q = reader(last(1470)); q.u8(); q.u8(); q.f64(); q.i32(); q.i32(); const v = [q.u8(), q.u8(), q.i32(), q.i32()]; q.end(); return v; };
  return { g, r, sys, sent, move, places, expand: () => sys.handle(g.ws, 1486, Buffer.alloc(0)), ids: l => l.map(m => m.id) };
}

test('store and take back, keeping growth and gear', () => {
  const t = setup(); t.r.mounts.list[1].savvy = 7; t.r.mounts.list[1].gear = [{ slot: 21, id: 1, count: 1 }];
  let l = t.move(2, 3); assert.deepEqual([t.ids(l.stored), t.ids(l.own)], [[2], [1, 3]]); assert.equal(l.own[0].state, 1); assert.ok(l.stored[0].name);
  t.r = t.g.ws.role = JSON.parse(JSON.stringify(t.r)); l = t.move(2, 2); assert.deepEqual([t.ids(l.stored), t.ids(l.own)], [[], [1, 3, 2]]);
  assert.equal(t.r.mounts.list[2].savvy, 7); assert.equal(t.r.mounts.list[2].gear.length, 1);
  l = t.move(2, 2); assert.equal(l.own.length, 3);
});
test('ridden and fighting mounts stay; a full depot, a full stable and strange numbers are refused', () => {
  const t = setup(); t.r.mounts.fightId = 3;
  for (const [id, mode] of [[1, 3], [3, 3], [9, 3], [-1, 3], [2, 2], [2, 1], [2, 255]]) assert.equal(t.move(id, mode).own.length, 3, `${id} ${mode}`);
  t.move(2, 3); t.r.mounts.fightId = 0; assert.equal(t.move(3, 3).own.length, 2);
  t.r.mounts.maxSlot = 2; assert.equal(t.move(2, 2).stored.length, 1);
});
test('an id given again while the mount was away gets a new one', () => {
  const t = setup(); t.move(3, 3); assert.ok(t.r.mounts.nextId > 3); t.r.mounts.list[1].id = 3; const l = t.move(3, 2); assert.equal(new Set(t.ids(l.own)).size, 3);
});
test('places grow from one to ten', () => {
  const t = setup(); t.sys.handle(t.g.ws, 1480, Buffer.alloc(0)); assert.deepEqual(t.places(), [1, 10, 900013, 0]);
  for (let i = 0; i < 12; i++) t.expand(); assert.equal(t.places()[0], 10); assert.equal(t.r.depot.mountSlots, 10);
  assert.throws(() => t.sys.handle(t.g.ws, 1486, Buffer.alloc(1)));
});
