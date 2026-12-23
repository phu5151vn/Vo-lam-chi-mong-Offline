const { test } = require('node:test'), assert = require('node:assert/strict');
const { boot } = require('./fixtures/game.cjs'), make = require('../src/gameplay/hints.cjs'), { schedule } = require('../src/gameplay/huashan.cjs');
const { Writer } = require('../src/network/codec.cjs');
const defs = new Map(require('../src/gameplay/inventory.cjs').itemDefinitions.map(d => [d.id, d]));
const WEAK = 101111, GOOD = 101211, TOO_HIGH = 101311, OTHER = 1012;   // weapons of sect 1 for level 1, 20 and 40

function setup(role = {}) {
  const sent = [], clock = { t: new Date(2027, 0, 5, 12).getTime() }, items = new Map(), ws = { ready: true, entity: { scene: 1 }, role: { id: 7, level: 20, party: 1, scene: 1, combat: { hp: 5 }, inventory: { slots: [] }, ...role } };
  const send = (to, id, fn = () => {}) => { const w = new Writer(); fn(w); sent.push([id, w.bytes()]); };
  const sys = make({ send, save() {}, world: { observers: () => [ws, ws] }, drops: { items }, defs, now: () => clock.t });
  const g = { sent, clock, items, ws, sys, slots: ws.role.inventory.slots, ids: () => sent.map(p => p[0]), step() { clock.t += 1000; sys.tick(ws); } };
  return g;
}

test('a better piece in the bag is announced once, not what was there at login', () => {
  const g = setup(); g.slots.push({ slot: 1, id: WEAK, count: 1 }, { slot: 100, id: GOOD, count: 1 }); g.sys.login(g.ws); g.step(); assert.deepEqual(g.sent, []);
  g.slots.push({ slot: 101, id: GOOD, count: 1, stars: Array(5).fill(1) }); g.step(); g.step();
  assert.deepEqual(g.ids(), [593]); assert.equal(g.sent[0][1].readInt16BE(0), 101);
  g.slots.splice(0, 3, ...g.slots.map(it => ({ ...it }))); g.step(); assert.equal(g.sent.length, 1);
});
test('worse, unwearable and other items are not announced; a taken off piece is not new', () => {
  const g = setup(); g.slots.push({ slot: 1, id: GOOD, count: 1 }); g.sys.login(g.ws);
  g.slots.push({ slot: 100, id: WEAK, count: 1 }, { slot: 101, id: TOO_HIGH, count: 1 }, { slot: 102, id: OTHER, count: 9 }, { slot: 103, id: 99, count: 1 }); g.step();
  g.slots[0].slot = 105; g.step(); assert.deepEqual(g.sent, []);
});
test('the pick-up tip: the first own drop of a new character', () => {
  const g = setup(); g.sys.killed(g.ws); g.items.set(1, { place: 1, owners: new Set([8]) }); g.sys.killed(g.ws); assert.deepEqual(g.sent, []);
  g.items.set(2, { place: 1, owners: new Set([7]) }); g.sys.killed(g.ws); g.sys.killed(g.ws); assert.deepEqual(g.ids(), [594]); assert.equal(g.sent[0][1].length, 0);
  const old = setup({ level: 21 }); old.items.set(2, { place: 1, owners: new Set([7]) }); old.sys.killed(old.ws); assert.deepEqual(old.sent, []);
});
test('arena rewards waiting, once per login', () => {
  const none = setup({ arena: { bag: [], pending: { exp: 0, prestige: 0, copper: 0, zhenqi: 0 } } }); none.sys.login(none.ws); assert.deepEqual(none.sent, []);
  const g = setup({ arena: { bag: [], pending: { exp: 5, prestige: 0, copper: 0, zhenqi: 0 } } }); g.sys.login(g.ws); g.sys.login(g.ws); assert.deepEqual(g.ids(), [601]);
});
test('the light of a revived character goes to all who see it, once', () => {
  const g = setup(); g.sys.tick(g.ws); g.ws.role.combat.hp = 0; g.sys.tick(g.ws); g.sys.tick(g.ws); g.ws.role.combat.hp = 5; g.sys.tick(g.ws); g.sys.tick(g.ws);
  assert.deepEqual(g.ids(), [815, 815]); assert.equal(g.sent[0][1].readUInt32BE(0), 7);
});
test('Hoa Sơn opening: a banner at its hour, for level 60 and up', () => {
  const day = new Date(2027, 0, 4); while (!schedule.days.includes(day.getDay())) day.setDate(day.getDate() + 1);
  const at = day.getTime() + schedule.from * 60000;
  for (const [level, n] of [[59, 0], [60, 1]]) {
    const g = setup({ level }); g.sys.login(g.ws); g.clock.t = at - 2000; g.step(); assert.equal(g.sent.length, 0); g.step(); g.step(); assert.equal(g.sent.length, n);
    if (n) { assert.equal(g.sent[0][1][0], 4); assert.equal(g.sent[0][1].toString('utf8', 3), 'Hoa Sơn Luận Kiếm'); }
  }
});
test('in the real game: login, tick and a kill run without an error', () => {
  const g = boot(), failed = console.error; let errors = 0; console.error = () => errors++;
  try { g.game.extra.login(g.ws); g.game.extra.tick(g.ws); g.game.extra.killed(g.ws, { exp: 1, level: 1 }); } finally { console.error = failed; }
  assert.equal(errors, 0); assert.ok(g.game.extra.hints);
});
