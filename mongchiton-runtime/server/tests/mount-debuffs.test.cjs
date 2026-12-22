const test = require('node:test');
const assert = require('node:assert/strict');
const { boot } = require('./fixtures/game.cjs');
const createDebuffs = require('../src/gameplay/mount-debuffs.cjs');

const mounts = (skills, extra = {}) => ({ maxSlot: 3, rideId: 0, fightId: 1, list: [{ id: 1, horseId: 12511, grade: 100, skills, ...extra }] });
function bare(random = 0) {
  const log = [], ws = { role: { id: 1, mounts: { fightId: 1, list: [{ id: 1, grade: 100, skills: [] }] } } };
  let t = 1000;
  const d = createDebuffs({ effects: { apply: (e, x) => log.push(['apply', x.id, x]) }, stats: () => ({ atk: 100 }), random: () => random, now: () => t,
    drain: (p, what) => log.push([what]), knock: () => { log.push(['knock']); return true; } });
  return { d, ws, log, wait: ms => { t += ms; }, learn: s => { ws.role.mounts.list[0].skills = s; } };
}

test('each skill does its own thing, once per cooldown, and players-only ones skip monsters', () => {
  const g = bare(), all = Array.from({ length: 11 }, (_, i) => 54017 + i);
  g.learn(all);
  g.d.land(g.ws, { entity: {}, player: {} });
  assert.deepEqual(g.log.map(x => x[0] === 'apply' ? x[1] : x[0]), [54017, 54018, 54019, 54020, 54021, 54022, 54023, 'mp', 'pp', 54026, 'knock', 'knock']);
  assert.equal(g.log.find(x => x[1] === 54023)[2].dps, 15); assert.equal(g.log.find(x => x[1] === 54026)[2].status, 1);
  g.log.length = 0; g.d.land(g.ws, { entity: {}, player: {} }); assert.equal(g.log.length, 0);
  g.wait(8000); g.d.land(g.ws, { entity: {} });
  assert.deepEqual(g.log.map(x => x[1]).filter(Boolean), [54017, 54018, 54021, 54022, 54023]);
});

test('no roll, no mount out, no effect', () => {
  const g = bare(0.16); g.learn([54017]); g.d.land(g.ws, { entity: {} }); assert.equal(g.log.length, 0);
  const h = bare(); h.learn([54017]); h.ws.role.mounts.fightId = 0; h.d.land(h.ws, { entity: {} }); assert.equal(h.log.length, 0);
});

test('each debuff lowers the real power, walking speed or attack speed', () => {
  const g = boot({ role: { mounts: mounts([]) } }), { game, ws } = g;
  const speed = game.movementSpeed(ws);
  let power = game.power(ws.role);
  const put = id => game.effects.apply(ws.entity, { id, icon: 1, name: 'x', desc: '', duration: 5000, status: 0 });
  for (const id of [54017, 54018, 54019, 54020]) { put(id); const p = game.power(ws.role); assert.ok(p < power, `${id}: ${p} < ${power}`); power = p; }
  put(54021); assert.ok(game.movementSpeed(ws) < speed);
  const timing = require('../src/combat/timing.cjs'), before = timing.attackSpeed(ws.role); put(54022); assert.ok(timing.attackSpeed(ws.role) < before);
});

test('a skill book teaches the fighting mount once, up to nine skills', () => {
  const g = boot({ role: { mounts: mounts([]), inventory: { pages: 1, originalCatalogVersion: 2, slots: [{ id: 54020, slot: 100, count: 3 }] } } }), m = g.ws.role.mounts.list[0];
  const use = () => g.pkt(g.ws, 260, w => w.i32(54020).i16(100).i32(1)), left = () => g.ws.role.inventory.slots.find(it => it.id === 54020).count;
  m.skills = []; use(); assert.deepEqual(m.skills, [54020]); assert.equal(left(), 2);
  use(); assert.equal(left(), 2);
  m.skills = [54001, 54002, 54003, 54004, 54005, 54006, 54007, 54008, 54009]; use(); assert.equal(left(), 2); assert.equal(m.skills.length, 9);
});
