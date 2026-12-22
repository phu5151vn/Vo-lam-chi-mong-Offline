// Crit, dodge, blindness (LOCAL rates), meditation gains, Hộ Mệnh deflection and the auto-battle rules.
const { test } = require('node:test'), assert = require('node:assert/strict');
const { hitRoll, critChance, dodgeChance, rules } = require('../src/combat/hit-roll.cjs');
const { HIT, FLAG } = require('../src/combat/attack-packet.cjs');
const { createAuto, defaults } = require('../src/gameplay/auto.cjs');
const { Writer } = require('../src/network/codec.cjs');
const { boot } = require('./fixtures/game.cjs');

test('the rates rise with the rating, fall with the opponent level and stop at the cap', () => {
  assert.equal(critChance(0, 50), 0); assert.equal(dodgeChance(-5, 50), 0);
  assert.ok(critChance(500, 50) > critChance(100, 50)); assert.ok(critChance(500, 50) > critChance(500, 150));
  assert.equal(critChance(1e9, 1), rules.crit.max); assert.equal(dodgeChance(1e9, 1), rules.dodge.max);
});
test('no rating draws no random number; dodge comes before crit; blindness misses', () => {
  const never = () => assert.fail('random was drawn');
  assert.deepEqual(hitRoll({}, never), { miss: false, crit: false, multiplier: 1 });
  assert.equal(hitRoll({ crit: 1e6, dodge: 1e6 }, () => 0).miss, true);
  assert.deepEqual(hitRoll({ crit: 1e6 }, () => 0), { miss: false, crit: true, multiplier: rules.crit.multiplier });
  assert.equal(hitRoll({ blind: true }, () => 0).miss, true); assert.equal(hitRoll({ blind: true }, () => 0.99).miss, false);
});

test('Ngồi Thiền restores HP and earns EXP and chân khí while seated only', () => {
  const g = boot(), r = g.ws.role, max = (g.game.sheet(g.ws), r.combat.hp ?? 1000);
  r.combat.hp = 1; r.zhenqi = { now: 1000, max: 1000000 }; r.exp = 0;
  g.game.meditation.tick(g.ws);
  assert.equal(r.combat.hp, 1, 'standing');
  g.pkt(g.ws, 355); assert.equal(r.meditating, true);
  g.ws.meditatedAt -= 30000; g.game.meditation.tick(g.ws);
  assert.ok(r.combat.hp > 1 && r.zhenqi.now > 1000 && r.exp > 0, `${r.combat.hp} ${r.zhenqi.now} ${r.exp} ${max}`);
  const exp = r.exp;
  g.pkt(g.ws, 355); g.ws.meditatedAt = 0; g.game.meditation.tick(g.ws);
  assert.equal(r.exp, exp, 'stood up');
});

function autoSetup({ known, config = {}, targets, mana = 1e9, costOf, collision }) {
  let time = 1000; const casts = [], packets = [];
  const ws = { ready: true, readyState: 1, role: { scene: 20001, x: 50, y: 50, party: 1, known } };
  const a = createAuto({ send: (p, id, fn) => { const w = new Writer(); fn(w); packets.push(id); }, save() {}, collision,
    definitions: require('../data/skills.json'), targets: () => targets, cast: (p, _, b) => casts.push([b.readInt32BE()]), mana: () => mana, now: () => time, costOf });
  Object.assign(ws.role, { autoConfig: { ...defaults(), ...config } });
  return { a, ws, casts, packets, run(n) { a.handle(ws, 1121, Buffer.from([1])); for (let i = 0; i < n; i++) { time += 1000; a.tick(ws); } } };
}
test('auto-battle keeps player-only skills and unaffordable ones out of its rotation', () => {
  const targets = [{ id: 500001, x: 51, y: 50, hp: 1e9 }];
  const known = { 50000: { slot: 1, level: 1 }, 51011: { slot: 2, level: 1 }, 52002: { slot: 3, level: 1 }, 52005: { slot: 4, level: 1 } };
  const s = autoSetup({ known, targets, mana: 50, costOf: (r, id) => (id === 51011 ? 100 : 0) });
  s.run(12);
  const used = new Set(s.casts.map(c => c[0]));
  assert.ok(used.has(50000), 'the basic attack fills in'); assert.ok(![51011, 52002, 52005].some(id => used.has(id)), [...used].join());
});
test('the flags on the wire are the ones the client draws', () => {
  const f = HIT || FLAG; assert.equal(f.CRIT, 1); assert.equal(f.MISS, 2);
});
