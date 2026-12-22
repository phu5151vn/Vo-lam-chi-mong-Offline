// Ám khí in real combat: gameplay.cjs's anqiProc rides a landed attack, sends S792 and one S109 per
// target in the client's field order (u32 attacker, u32 target, i32 skill, i32 dmg, u8 flags, i32 hp).
const { test } = require('node:test'), assert = require('node:assert/strict');
const { World } = require('../src/world/world.cjs');
const { Writer } = require('../src/network/codec.cjs');
const { readAttack } = require('../src/combat/attack-packet.cjs');

function setup(hidden) {
  const packets = [], world = new World({ enter: () => {}, leave: () => {} });
  const ws = { ready: true, role: { id: 100001, party: 1, head: 10, level: 100, scene: 20001, x: 90, y: 94,
    known: { 88001: { level: 11, slot: 0 } }, weapon: { hidden } } };
  const game = require('../src/gameplay/gameplay.cjs')({ send: (peer, id, fn) => { const w = new Writer(); fn(w); packets.push({ id, b: w.bytes() }); },
    save: () => {}, world, clients: new Set([ws]) });
  game.init(ws.role);
  ws.entity = { id: 100001, scene: 20001, x: 90, y: 94, peer: ws };
  world.add(ws.entity);
  game.dummy(ws);
  const actor = world.instance(20001).entities.get(500001).actor;
  const cast = () => { ws.role.combat.castUntil = 0; ws.role.combat.cooldowns = {}; const b = Buffer.alloc(8); b.writeInt32BE(88001); b.writeUInt32BE(actor.id, 4); game.handle(ws, 200, b); };
  return { packets, ws, game, actor, cast };
}

test('an equipped ám khí fires with the attack: S792 then S109 with its skill id and the /10000 damage', () => {
  const { packets, ws, game, actor, cast } = setup({ id: 1, progress: 0, luck: 0, use: true, attr: false, unsealed: false });
  try {
    game.runtime.random = () => 0; // every proc lands, including the ám khí trigger (tribLv / 10000)
    cast();
    const shot = packets.find(p => p.id === 792);
    assert.ok(shot, 'S792 announces the throw');
    assert.deepEqual([shot.b.readInt32BE(0), shot.b.readUInt32BE(4), shot.b.readUInt8(8), shot.b.readUInt32BE(9)], [1, 100001, 1, actor.id]);
    const hit = packets.filter(p => p.id === 109).map(p => readAttack(p.b)).find(a => a.skill === 2001);
    assert.ok(hit, 'S109 carries the ám khí skill id (row 1: 2001)');
    assert.deepEqual([hit.attacker, hit.target], [100001, actor.id]);
    assert.ok(hit.dmg >= 1);
    assert.equal(hit.hp, actor.hp, 'hp field is the target hp after every hit of the cast');
    assert.equal(ws.role.weapon.hidden.progress, 1, 'each throw trains the ám khí by one point');
  } finally { game.effects.close(); game.jump.close(); }
});

test('a switched-off ám khí, or a failed trigger roll, never fires', () => {
  for (const [use, roll] of [[false, 0], [true, 0.9999]]) {
    const { packets, game, cast } = setup({ id: 1, progress: 0, luck: 0, use, attr: false, unsealed: false });
    try {
      game.runtime.random = () => roll;
      cast();
      assert.equal(packets.some(p => p.id === 792), false);
      assert.equal(packets.filter(p => p.id === 109).map(p => readAttack(p.b)).some(a => a.skill === 2001), false);
    } finally { game.effects.close(); game.jump.close(); }
  }
});

test('slowed monsters step and strike later, and the client is told the slower walk', () => {
  const run = slow => {
    const speeds = [], struck = [], entity = { id: 9, scene: 1, x: 1, y: 1 }, d = { id: 9, cfgId: 1, x: 1, y: 1, spawnX: 1, spawnY: 1, hp: 5, maxHp: 5, entity };
    const me = { id: 1, scene: 1, x: 7, y: 1 }, ws = { ready: true, role: { id: 1 } }; me.peer = ws;
    let now = 1000;
    const ai = require('../src/gameplay/monster-ai.cjs')({ collision: { canStep: () => true }, alive: () => true, hurt: () => struck.push(now),
      world: { observers: () => [ws], move() {}, instances: new Map([[1, { entities: new Map([[1, me]]) }]]) },
      effects: { has: (_, id) => slow.includes(id), blocked: () => false },
      send: (_, id, fn) => { if (id === 105) { const w = new Writer(); fn(w); speeds.push(w.bytes().readUInt16BE(4)); } } });
    ai.engage(d, ws);
    for (; now < 21000; now += 200) ai.tick(1, new Map([[9, d]]), now);
    return { speeds, struck };
  };
  const free = run([]), heavy = run([53021]), numb = run([5002]);
  assert.equal(free.speeds[0], 100); assert.equal(heavy.speeds[0], 70); assert.equal(free.speeds.length, 5);
  assert.ok(heavy.struck[0] > free.struck[0], 'arrives later'); assert.ok(numb.struck.length < free.struck.length, 'strikes less often');
});
