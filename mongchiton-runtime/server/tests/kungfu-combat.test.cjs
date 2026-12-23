// The fighting side of the Công pháp pages (gameplay/kungfu/combat.cjs), through the real gameplay factory.
process.env.CLIENT_BUILD = '29ee050459b0'; process.env.TRAINING_DUMMY = '1';
const test = require('node:test');
const assert = require('node:assert/strict');
const combat = require('../src/gameplay/kungfu/combat.cjs');
const { level } = require('../src/combat/skill-stats.cjs');
const { boot } = require('./fixtures/game.cjs');

function rig({ player = true, books = {}, random = 0.5 } = {}) {
  const on = new Map(), key = (e, id) => e.id + ':' + id, mp = new Map();
  const role = id => ({ id, combat: { mp: 100, procs: {} }, books: id === 1 ? books : undefined, known: {} });
  const ws = { role: role(1), entity: { id: 1 } }, foe = { role: role(2), entity: { id: 2 } };
  const said = [], puts = [];
  const c = combat.create({ effects: { has: (e, id) => on.has(key(e, id)), apply: (e, x) => { on.set(key(e, x.id), x); puts.push([e.id, x.id, x.status]); } },
    stats: () => ({ hp: 1000, mp: 1000 }), currentHp: () => 1000, mana: w => w.role.combat.mp, notice: (_, t) => said.push(t), define: id => ({ id, name: 'k' + id, icon: 1, cdOwn: 1000 }),
    random: () => random, now: () => 1e6 });
  return { c, ws, foe, on, puts, said, mp, d: player ? { entity: foe.entity, player: foe } : { entity: foe.entity } };
}
test('the six swords: their own effect on a player, a stun on a monster, one shared cooldown', () => {
  const statuses = combat.SWORDS.map(skill => { const g = rig(); g.c.landed(g.ws, g.d, skill); return g.puts[0]?.[2] ?? null; });
  assert.deepEqual(statuses, [5, 0, 0, null, 0, 0]);
  const m = rig({ player: false }); m.c.landed(m.ws, m.d, combat.SWORDS[2]);
  assert.deepEqual(m.puts, [[2, combat.SWORDS[2], 1]]);
  m.ws.role.known = { [combat.SWORDS[1]]: {}, [combat.SWORDS[4]]: {} };
  assert.deepEqual(m.c.shared(m.ws.role, combat.SWORDS[4]), [combat.SWORDS[1]]); assert.deepEqual(m.c.shared(m.ws.role, 50000), []);
  assert.equal(m.c.factor(m.ws, m.d, combat.SWORDS[3]) / m.c.factor(m.ws, m.d, combat.SWORDS[0]), 2);
});
test('Kiếm Thể Ấn: players only', () => {
  const g = rig(); assert.equal(g.c.refuses(combat.SEAL, g.d), ''); g.c.seal(g.ws, g.d); assert.deepEqual(g.puts, [[2, combat.SEAL, 1]]);
  assert.match(rig({ player: false }).c.refuses(combat.SEAL, { entity: {} }), /người chơi/);
});
test('a lost level never goes under one, and comes back', () => {
  const r = { known: { 53004: { level: 5 } }, combat: { effects: {} } }, now = Date.now();
  assert.equal(level(r, 53004), 5);
  r.combat.effects[combat.rules.hoaNguyen.effect] = { until: now + 5000, duration: 5000, cut: 3 };
  assert.equal(level(r, 53004), 2);
  r.combat.effects[combat.rules.thienTon.effect] = { until: now + 5000, duration: 10000, cutPerSec: 2, cutMax: 20 };
  assert.equal(combat.levelCut(r, now), 13); assert.equal(level(r, 53004), 1);
  r.combat.effects = {}; assert.equal(level(r, 53004), 5);
});
test('Phần Thiên Nộ Khí: a rage blinds, four guard', () => {
  const books = { ttk: { g: 1, l: 0, x: { 42340: 1 } } }, g = rig({ books, random: 0.1 });
  g.c.landed(g.ws, g.d, 50000);
  assert.deepEqual([books.ttk.no, g.puts], [0, [[2, 42340, 5]]]);
  for (let i = 0; i < 4; i++) g.c.landed(g.ws, g.d, 50000);   // the blind is on cooldown: the rage adds up
  assert.deepEqual([books.ttk.no, g.puts.at(-1)], [0, [1, 200257, 0]]); assert.equal(g.c.guarded(g.ws.entity), true);
});
test('Sinh Tử Phù frees a stunned caster, Phật Quang does not', () => {
  const g = boot({ role: { known: { 80200301: { level: 1, slot: 0 }, 200316: { level: 1, slot: 0 } } } }), e = g.ws.entity;
  g.game.effects.apply(e, { id: 53010, icon: 1, name: 'x', desc: 'x', duration: 60000, status: 1 });
  g.pkt(g.ws, 200, w => w.i32(200316).u32(0)); assert.equal(g.game.effects.blocked(e), true);
  g.pkt(g.ws, 200, w => w.i32(80200301).u32(0)); assert.equal(g.game.effects.blocked(e), false);
  g.game.effects.close();
});
test('a sword is cast at a monster through the ordinary cast packet', async () => {
  const g = boot({ role: { known: Object.fromEntries([97001, 97004].map(id => [id, { level: 1, slot: 0 }])) } }), mob = [...g.world.instances.get(20001).entities.values()].map(e => e.actor).find(a => a?.cfgId && a.hp > 0);
  assert.ok(mob, 'a monster stands'); g.ws.role.x = mob.x; g.ws.role.y = mob.y;
  g.pkt(g.ws, 200, w => w.i32(97004).u32(mob.id));
  assert.equal(g.got(214).length, 1); assert.deepEqual(g.got(213).map(b => b.readInt32BE(1)), [97004, 97001]);
  g.game.effects.close();
});
test('lực chiến: a row per page, the power of the Chân Nguyên items, and the rows still add up', () => {
  const { breakdown } = require('../src/gameplay/power-detail.cjs');
  const g = boot({ role: { level: 90 } }), r = g.ws.role, before = g.game.power(r);
  r.books = { jy: { g: 3, l: 0, x: { 725541: 2 } }, th: { g: 1, l: 0, x: {} } };
  const total = g.game.power(r), { divine, ...rows } = breakdown(r, total, g.game.stats(r));
  assert.ok(rows.jy > 600 && rows.th > 0 && rows.lm === 0); assert.ok(total >= before + 600);
  assert.equal(Object.values(rows).reduce((a, b) => a + b, 0) + divine.reduce((a, d) => a + d.value, 0), total);
  g.game.effects.close();
});
test('the admin action sets every page, within its own limits', () => {
  const { ACTIONS, kungfuSummary } = require('../src/admin/actions.cjs'), { PAGES } = require('../src/gameplay/kungfu/index.cjs');
  const g = boot({ role: { level: 90 } }), r = g.ws.role;
  for (const [key, page] of Object.entries(PAGES)) {
    const max = page.rules.rows.length;
    ACTIONS.kungfu.run(r, { system: key, grade: max, lucky: 5 });
    assert.equal(kungfuSummary(r).books.find(b => b.key === key).grade, max, key);
    assert.ok(page.add(r).some(v => v > 0), key + ' gives stats');
    assert.throws(() => ACTIONS.kungfu.run(r, { system: key, grade: max + 1 }), /tầng/i, key);
    ACTIONS.kungfu.run(r, { system: key, grade: 0 }); assert.equal(kungfuSummary(r).books.find(b => b.key === key).grade, 0, key);
  }
  assert.ok(Number.isFinite(g.game.power(r)));
  g.game.effects.close();
});
