// Bow arrows (tiễn thuật 57001-57006): nocking, procs and what they do to monsters and players.
const { test } = require('node:test'), assert = require('node:assert/strict');
const createWeapon = require('../src/gameplay/weapon.cjs');
const { boot } = require('./fixtures/game.cjs');
const { readAttack } = require('../src/combat/attack-packet.cjs');

function bow(skill, { rolls = [0], count = 5 } = {}) {
  let time = 1e6, i = 0; const sent = [];
  const role = { id: 1, name: 'A', level: 100, x: 0, y: 0, inventory: { slots: [] }, weapon: { bow: { id: 1, use: true, visible: true, books: [skill], slots: [{ item: 31100 + skill - 57000, count }] } } };
  const ws = { ready: true, role };
  const weapon = createWeapon({ send: (_, id) => sent.push(id), save() {}, world: null, now: () => time, random: () => rolls[i++ % rolls.length] });
  const foe = (id, x = 1) => ({ id, x, y: 0, hp: 100 });
  return { ws, role, weapon, sent, foe, pass: ms => { time += ms; }, slot: () => role.weapon.bow.slots[0] };
}

test('an arrow is spent when nocked, needs its book and waits for the cooldown', () => {
  const h = bow(57003), fire = () => h.weapon.arrows(h.ws, { atk: 100, primary: h.foe(9) });
  assert.equal(fire()[0].damage, 150); assert.equal(h.slot().count, 4); assert.ok(h.sent.includes(793));
  assert.equal(fire().length, 0); assert.equal(h.slot().count, 4, 'cooling: nothing spent');
  h.pass(30000); assert.equal(fire().length, 1);
  h.pass(30000); h.role.weapon.bow.books = []; assert.equal(fire().length, 0); assert.equal(h.slot().count, 3);
  h.role.weapon.bow.books = [57003]; h.role.weapon.bow.use = false; assert.equal(fire().length, 0);
});

test('the nock and the proc are separate rolls, and the last arrow empties the slot', () => {
  const miss = bow(57001, { rolls: [0.1] }); assert.equal(miss.weapon.arrows(miss.ws, { atk: 1, primary: miss.foe(9) }).length, 0); assert.equal(miss.slot().count, 5);
  const spent = bow(57001, { rolls: [0.05, 0.9], count: 1 });
  assert.equal(spent.weapon.arrows(spent.ws, { atk: 1, primary: spent.foe(9) }).length, 0); assert.deepEqual(spent.slot(), { item: 0, count: 0 });
});

test('target counts, attack speed and the lower chance against players', () => {
  const many = Array.from({ length: 15 }, (_, i) => ({ id: 20 + i, x: 1, y: 0, hp: 1 })), far = { id: 99, x: 9, y: 0, hp: 1 };
  for (const [skill, n] of [[57001, 10], [57002, 3], [57003, 1], [57005, 10]]) {
    const h = bow(skill), [shot] = h.weapon.arrows(h.ws, { atk: 100, primary: h.foe(9), others: [far, ...many] });
    assert.equal(shot.targets.length, n); assert.ok(!shot.targets.includes(far));
  }
  const h = bow(57001); h.weapon.arrows(h.ws, { atk: 1, attackSpeed: 200, primary: h.foe(9) }); h.pass(5000);
  assert.equal(h.weapon.arrows(h.ws, { atk: 1, attackSpeed: 200, primary: h.foe(9) }).length, 1);
  const p = bow(57004, { rolls: [0, 0.1] }); assert.equal(p.weapon.arrows(p.ws, { atk: 1, primary: { ...p.foe(9), player: {} } }).length, 0);
});

test('Hậu Nghệ shortens the status by 18% and the defence cut stacks three times', () => {
  const h = bow(57004), [shot] = h.weapon.arrows(h.ws, { atk: 1, primary: h.foe(9) });
  assert.equal(shot.buff(null).duration, 2000);
  assert.equal(shot.buff({ weapon: { bow: { id: 1, use: true, books: [57007] } } }).duration, 1640);
  const s = bow(57002), [cut] = s.weapon.arrows(s.ws, { atk: 1, primary: s.foe(9) });
  assert.equal(cut.buff({}).stacks, 1); assert.equal(cut.buff({}, { stacks: 3 }).stacks, 3); assert.equal(cut.buff(null), null);
});

// A real cast (C200) in the real gameplay module, landing at once.
function fight(skill) {
  const g = boot({ players: 2, opts: { trainingDummy: true }, role: { known: { 88001: { level: 11, slot: 0 } },
    weapon: { bow: { id: 1, use: true, visible: true, books: [skill], slots: [{ item: 31300 + skill - 57000, count: 5 }] } } } });
  const { ws, game } = g, dummy = g.world.instance(20001).entities.get(500001).actor;
  game.runtime.random = () => 0;
  const cast = id => { ws.role.combat.castUntil = 0; ws.role.combat.cooldowns = {}; g.clear(); g.pkt(ws, 200, w => w.i32(88001).u32(id)); return g.got(109).map(readAttack); };
  return { ...g, dummy, cast, done() { game.effects.close(); game.jump.close(); } };
}

test('in the game: an arrow follows the blow, spends itself and puts the target to sleep', () => {
  const h = fight(57006);
  try {
    const hits = h.cast(h.dummy.id);
    assert.ok(hits.some(a => a.skill === 57006), 'S109 with the arrow skill'); assert.equal(h.got(793).length, 1);
    assert.equal(h.ws.role.weapon.bow.slots[0].count, 4);
    assert.ok(h.game.effects.blocked(h.dummy.entity));
    const hp = h.dummy.hp; h.cast(h.dummy.id);
    assert.equal(h.dummy.hp, hp, 'the waking blow does no damage'); assert.ok(!h.game.effects.has(h.dummy.entity, 57006));
    assert.equal(h.ws.role.weapon.bow.slots[0].count, 4, 'no arrow rides a blow that did nothing');
    h.cast(h.dummy.id); assert.ok(h.dummy.hp < hp);
  } finally { h.done(); }
});

test('in the game: Xuyên Thích Tiễn cuts a player\'s defence, a sleeping player loses no HP to the waking blow', () => {
  const h = fight(57002), foe = h.wss[1];
  try {
    h.game.effects.apply(foe.entity, { id: 57006, icon: 1, name: 'x', desc: 'x', duration: 60000, status: 1 });
    foe.role.combat.hp = 500;
    h.game.duel.invite(h.ws, foe.role.id); h.game.duel.respond(foe, true); assert.ok(h.game.duel.inDuel(foe));
    h.cast(foe.role.id); assert.equal(foe.role.combat.hp, 500); assert.ok(!h.game.effects.has(foe.entity, 57006));
    const power = h.game.power(foe.role); foe.role.combat.hp = 1000;
    for (let i = 0; i < 20 && !h.game.effects.has(foe.entity, 57002); i++) h.cast(foe.role.id);
    assert.equal(h.game.effects.state(foe.entity)[57002].stacks, 1); assert.ok(h.game.power(foe.role) < power);
  } finally { h.done(); }
});
