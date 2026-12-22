// Trận pháp (docs/PROTOCOL-TRAN-PHAP.md).
const { test } = require('node:test'), assert = require('node:assert/strict');
const { boot } = require('./fixtures/game.cjs');
const { effect } = require('../src/gameplay/formation.cjs');

const near = { n: 7, team: 7, couple: false, sameParty: 1 };
test('each formation has the effect and the condition of its text', () => {
  assert.deepEqual(effect(1, { n: 2, team: 2, couple: true, sameParty: 1 }), { mp: 20, pp: 20 });
  assert.equal(effect(1, { n: 2, team: 2, couple: false, sameParty: 2 }), null);
  assert.equal(effect(2, { ...near, sameParty: 2 }), null); assert.deepEqual(effect(2, { ...near, sameParty: 3 }), { hp: 20 });
  assert.deepEqual(effect(3, { ...near, n: 4 }), { atk: 3 }); assert.deepEqual(effect(4, { ...near, n: 4 }), { def: 3 });
  assert.equal(effect(5, near).movePct, 10); assert.equal(effect(5, { ...near, n: 6 }).movePct, 0);
  assert.equal(effect(7, { ...near, n: 6 }), null); assert.deepEqual(effect(8, near), { def: 7, dodge: 7, attackSpeed: 10 });
});

// A team without the invite packets: the module only reads social.team().
function team(g, members) {
  const t = { id: 1, leader: members[0].role.id, members: members.map(p => p.role.id), declare: '' };
  const real = g.game.social; real.team = ws => (t.members.includes(ws.role.id) ? t : undefined); real.teams = () => [t];
  return t;
}
const step = (g, ws) => { ws.formationAt = 0; g.game.formation.tick(ws); };

test('a book teaches the formation once and the leader turns it on and off for the team', () => {
  const g = boot({ players: 3, role: { points: [200, 200, 200, 200], inventory: { pages: 1, originalCatalogVersion: 1, slots: [{ slot: 100, id: 56002, count: 2 }] } } });
  const [a, b, c] = g.wss; team(g, [a, b, c]);
  const use = ws => g.pkt(ws, 260, w => w.i32(56002).i16(100).i32(1));
  use(a); assert.deepEqual(a.role.formations, [2]); assert.equal(a.role.inventory.slots[0].count, 1);
  use(a); assert.equal(a.role.inventory.slots[0].count, 1, 'a known book is kept');
  const before = g.game.power(b.role);
  g.pkt(a, 2280); assert.equal(g.got(2290, a).at(-1)[0], 8); assert.equal(g.got(2290, a).at(-1)[4], 1);
  use(b); g.pkt(b, 2281, w => w.u8(2)); assert.match(g.notices(b).at(-1), /đội trưởng/);
  g.pkt(a, 2281, w => w.u8(3)); assert.match(g.notices(a).at(-1), /chưa học/);
  g.pkt(a, 2281, w => w.u8(2));
  for (const p of [a, b, c]) assert.equal(g.got(2291, p).at(-1)[0], 2);
  assert.ok(g.game.power(b.role) > before);
  g.pkt(a, 2281, w => w.u8(2));
  assert.equal(g.got(2291, b).at(-1)[0], 0); assert.equal(g.game.power(b.role), before);
});

test('a member in another area does not count, and a new leader ends the formation', () => {
  const g = boot({ players: 3, role: { formations: [2, 3] } }), [a, b, c] = g.wss, t = team(g, [a, b, c]);
  g.pkt(a, 2281, w => w.u8(2)); assert.equal(g.got(2291, a).at(-1)[0], 2);
  c.role.scene = 20002; step(g, a); assert.equal(g.got(2291, a).at(-1)[0], 0);
  c.role.scene = 20001; step(g, a); assert.equal(g.got(2291, a).at(-1)[0], 2);
  t.leader = b.role.id; step(g, a); assert.equal(g.got(2291, a).at(-1)[0], 0);
  t.leader = a.role.id; g.pkt(b, 431, w => w.u16(1)); assert.deepEqual([...g.got(2292, b).at(-1)], [1, 0, 0, 0, 1, 2], 'the near-team list names it');
  a.formationMpAt = 0; step(g, a); assert.equal(g.got(2293, a).at(-1)[0], 3);
});
