const { test } = require('node:test'), assert = require('node:assert/strict');
const { Writer } = require('../src/network/codec.cjs'), { read, MAIN } = require('./fixtures/client-readers.cjs'), { boot } = require('./fixtures/game.cjs');
const make = require('../src/gameplay/name-colour.cjs'), CARD = 991402, WEEK = 7 * 86400;

function setup(cards = 2) {
  const clock = { t: 1e12 }, sent = [], r = { id: 1, inventory: { slots: cards ? [{ slot: 100, id: CARD, count: cards }] : [] } }, ws = { ready: true, role: r };
  const send = (ws, id, fn) => { const w = new Writer(); fn(w); sent.push({ id, b: w.bytes() }); };
  const sys = make({ send, save() {}, notice() {}, inventory: { snapshot() {} }, now: () => clock.t });
  const last = () => read(MAIN, 'cj', sent.filter(p => p.id === 2770).at(-1).b);
  return { clock, r, ws, sys, sent, last, cards: () => r.inventory.slots.reduce((n, it) => n + it.count, 0), pick: (c, card) => { sys.handle(ws, 2771, Buffer.from([c, card])); return last(); } };
}

test('a card opens the panel and is spent when a colour is chosen', () => {
  const g = setup(); assert.equal(g.sys.use(g.ws, { id: 1 }), false); assert.equal(g.sys.use(g.ws, { id: CARD }), true);
  assert.deepEqual(g.last(), { open: true, color: 0, left: 0, icon: 5591, cards: 2 });
  assert.deepEqual(g.pick(3, 1), { open: false, color: 3, left: WEEK, icon: 5591, cards: 1 });
  assert.equal(g.pick(8, 1).left, 2 * WEEK); assert.equal(g.cards(), 0); assert.equal(g.pick(1, 1).color, 8);
});

test('changing the colour is free while it lasts, and refused after', () => {
  const g = setup(1); assert.equal(g.pick(2, 0).left, 0); assert.equal(g.r.nameColour, undefined);
  g.pick(2, 1); assert.equal(g.pick(5, 0).color, 5); assert.equal(make.tint(g.r, g.clock.t), 5);
  for (const [c, k] of [[0, 0], [9, 0], [255, 1], [1, 2]]) assert.equal(g.pick(c, k).color, 5);
  g.clock.t += WEEK * 1000; const n = g.sent.length; g.sys.tick(g.ws); g.sys.tick(g.ws);
  assert.equal(g.sent.length, n + 1); assert.equal(g.last().left, 0); assert.equal(make.tint(g.r, g.clock.t), 0); assert.equal(g.pick(1, 0).left, 0);
});

test('the time goes on over a relog', () => {
  const g = setup(1); g.sys.login(g.ws); assert.equal(g.sent.length, 0); g.pick(4, 1);
  g.clock.t += 1000; g.ws.role = JSON.parse(JSON.stringify(g.r)); g.sys.login(g.ws); assert.deepEqual([g.last().color, g.last().left], [4, WEEK - 1]);
});

test('in the real game: the card is a real item, used from the bag', () => {
  const g = boot(), slots = g.ws.role.inventory.slots; assert.ok(g.game.inventory.grant(g.ws.role, CARD, 1));
  const it = g.ws.role.inventory.slots.find(i => i.id === CARD); assert.ok(slots);
  g.pkt(g.ws, 260, w => w.i32(CARD).i16(it.slot).i32(1)); assert.equal(read(MAIN, 'cj', g.got(2770)[0]).open, true); assert.equal(it.count, 1);
  g.pkt(g.ws, 2771, w => w.u8(1).u8(1)); assert.equal(read(MAIN, 'cj', g.got(2770)[1]).left, WEEK);
  assert.equal(g.ws.role.inventory.slots.some(i => i.id === CARD), false); assert.throws(() => g.pkt(g.ws, 2771, w => w.u8(1)));
});
