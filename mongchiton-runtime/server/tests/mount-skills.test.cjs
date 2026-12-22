// Mount passives (54001-54016) and the admin page's skill editor for riding and fighting mounts.
const { test } = require('node:test'), assert = require('node:assert/strict');
const { boot } = require('./fixtures/game.cjs');
const { ACTIONS } = require('../src/admin/actions.cjs');
const { MOUNT_PRESETS } = require('../src/admin/vip.cjs');
const growth = require('../src/gameplay/mount-growth.cjs');
const run = (name, r, b) => ACTIONS[name].run(r, b);
const stable = () => {
  const g = boot({ role: { points: [0, 0, 0, 0], free: 0 } }), r = g.ws.role;
  run('mount-slots', r, { slots: 5 });
  run('mount-add', r, { horseId: 12662 });
  return { ...g, r, m: r.mounts.list[0] };
};

test('riding passives count only while ridden, fighting ones only while the mount is out to fight', () => {
  const { r, m } = stable(), s = r.mounts, mounts = require('../src/gameplay/mounts.cjs');
  const add = (skills, state) => { m.skills = skills; s.rideId = 0; s.fightId = 0; s[state] = m.id; return mounts.bonuses(r); };
  for (const [state, own, other, stat] of [['rideId', 54004, 54013, 3], ['fightId', 54013, 54004, 3], ['rideId', 54009, 54010, 7], ['fightId', 54016, 54007, 6]]) {
    const none = add([], state)[stat];
    assert.ok(add([own], state)[stat] > none, `${own} works`);
    assert.equal(add([other], state)[stat], none, `${other} does nothing here`);
  }
});

test('the fight preset buffs the owner: stats up at once, HP, nội lực and thể lực given back', () => {
  const { game, ws, r, m, got, clear } = stable();
  m.skills = []; r.mounts.fightId = m.id;
  growth.prepare(m);
  const message = run('mount-skills', r, { mountId: m.id, preset: 'fight' });
  assert.match(message, /thú chiến/);
  assert.deepEqual(m.skills, MOUNT_PRESETS.fight);
  assert.equal(r.mounts.fightId, m.id); assert.equal(r.mounts.rideId, 0); assert.equal(m.grade, growth.rules.maxGrade);
  const full = game.mounts.bonuses(r);
  m.skills = []; const bare = game.mounts.bonuses(r); m.skills = MOUNT_PRESETS.fight.slice();
  for (const i of [3, 4, 5, 6]) assert.ok(full[i] > bare[i], 'stat ' + i);
  const back = growth.regen(m);
  r.combat.hp = 1; r.combat.mp = 1; r.combat.pp = 1; clear();
  ws.petRegenAt = 0; game.mounts.tick(ws);
  assert.equal(r.combat.hp, 1 + back.hp); assert.equal(r.combat.mp, 1 + back.mp); assert.ok(r.combat.pp > 1);
  assert.ok(got(110).length, 'the HP bar moves');
  const hp = r.combat.hp; game.mounts.tick(ws); assert.equal(r.combat.hp, hp, 'once per interval');
  r.combat.hp = 0; ws.petRegenAt = 0; game.mounts.tick(ws); assert.equal(r.combat.hp, 0, 'never revives the dead');
});

test('the ride preset raises every stat while ridden and moves the mount out of the fight slot', () => {
  const { game, r, m } = stable();
  r.mounts.fightId = m.id;
  run('mount-skills', r, { mountId: m.id, preset: 'ride' });
  assert.equal(r.mounts.rideId, m.id); assert.equal(r.mounts.fightId, 0);
  assert.equal(m.skills.length, 9);
  const full = game.mounts.bonuses(r);
  m.skills = []; const bare = game.mounts.bonuses(r);
  for (let i = 0; i < 9; i++) assert.ok(full[i] > bare[i], 'stat ' + i);
});

test('single skills can be picked, bad picks are refused and Nuôi tối đa keeps the pick', () => {
  const { r, m } = stable();
  run('mount-skills', r, { mountId: m.id, skills: [54013, 55004] });
  assert.deepEqual(m.skills, [54013, 55004]);
  run('mount-max', r, { mountId: m.id });
  assert.deepEqual(m.skills, [54013, 55004]);
  for (const [skills, why] of [[[54013, 54013], /trùng/], [[54020], /chưa có tác dụng/], [[1], /#1/], [['x'], /./], [Array.from({ length: 10 }, (_, i) => 54001 + i), /tối đa 9/], [undefined, /tối đa/]])
    assert.throws(() => run('mount-skills', r, { mountId: m.id, skills }), why);
  assert.throws(() => run('mount-skills', r, { mountId: m.id, preset: 'constructor' }), /không hợp lệ/);
  assert.throws(() => run('mount-skills', r, { mountId: 99, preset: 'ride' }), /Không tìm thấy/);
  assert.deepEqual(m.skills, [54013, 55004], 'a refused edit changes nothing');
  run('mount-skills', r, { mountId: m.id, skills: [] });
  assert.deepEqual(m.skills, []); growth.prepare(m); assert.deepEqual(m.skills, [], 'stays empty');
});
