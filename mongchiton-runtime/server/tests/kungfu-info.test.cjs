// Công pháp pages of client build 29ee050459b0 that answer with one Info packet, read back by the client's own readers.
process.env.CLIENT_BUILD = '29ee050459b0';
const test = require('node:test');
const assert = require('node:assert/strict');
const { boot } = require('./fixtures/game.cjs');
const { read, KUNGFU } = require('./fixtures/client-readers.cjs');
const { PAGES } = require('../src/gameplay/kungfu/index.cjs');

const withBag = (...items) => ({ copper: 1e9, inventory: { pages: 5, cooldown: 0, originalCatalogVersion: 2, slots: items.map(([id, count = 1], i) => ({ slot: 100 + i, id, count })) } });
const have = (r, id) => r.inventory.slots.filter(it => it.id === id).reduce((n, it) => n + it.count, 0);
const always = (value, fn) => { const old = Math.random; Math.random = () => value; try { return fn(); } finally { Math.random = old; } };

test('Sinh Tử Phù: failure fills the blessing, a full one succeeds, the learned row is the total', () => {
  const { rules } = PAGES.stp, g = boot({ role: withBag([rules.item, 500]) }), r = g.ws.role, before = g.game.stats(r);
  g.pkt(g.ws, 73501, w => w.u8(0));
  const s = read(KUNGFU, 'ls', g.got(73502).at(-1));
  assert.deepEqual([s.open, s.learned, s.view, s.rows.length, s.item.have, s.skill, s.rows[11].attack], [true, 0, 1, 12, 500, false, 10000]);
  always(0.999, () => { for (let i = 0; i < 10; i++) g.pkt(g.ws, 73505, w => w.u8(1).u8(1)); });
  assert.deepEqual([r.books.stp.g, r.books.stp.l], [0, rules.rows[0].luckyMax]);
  always(0.999, () => g.pkt(g.ws, 73505, w => w.u8(1).u8(0)));
  assert.deepEqual([r.books.stp.g, r.books.stp.l, g.got(73506).at(-1)[0], !!r.known[80200301]], [1, 0, 1, true]);
  assert.equal(have(r, rules.item), 500 - 11 * rules.rows[0].itemCount);
  assert.equal(g.game.stats(r).atk - before.atk, rules.rows[0].attack);
  g.pkt(g.ws, 73505, w => w.u8(5).u8(0)); // a skipped row is refused, and answered
  assert.equal(g.got(73506).at(-1)[0], 2);
});
