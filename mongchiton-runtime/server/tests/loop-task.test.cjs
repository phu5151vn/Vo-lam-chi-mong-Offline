// Nhiệm Vụ Ngày / Tuần (3002, 3001): the looping quests of Trưởng Lão, read back with the client's own readers.
const test = require('node:test');
const assert = require('node:assert/strict');
const { boot } = require('./fixtures/game.cjs');
const { read } = require('./fixtures/client-readers.cjs');
const loopTask = require('../src/gameplay/loop-task.cjs');
const { rules, dayOf, weekOf, NPC } = loopTask;

const CHUNK = 'chunk-2VQ6R7QO.js', DAY = 3002, WEEK = 3001, TOKEN = rules.token, FIELD = [20001, 20002, 20003, 20004, 20005, 20006, 20007, 20030];
const last = (g, id) => g.got(id).at(-1);
const info = b => read(CHUNK, 'ce', b), state = b => read(CHUNK, 'k', b), result = b => read(CHUNK, 'ie', b), upd = b => read(CHUNK, 'ae', b);
const infoOf = (g, id) => g.got(321).map(info).filter(d => d.id === id).at(-1), stateOf = (g, id) => g.got(1960).map(state).filter(d => d.id === id).at(-1);
const updOf = (g, id) => g.got(322).map(upd).filter(d => d.id === id).at(-1);
const bag = (...items) => ({ pages: 5, cooldown: 0, originalCatalogVersion: 2, slots: items.map(([id, count], i) => ({ slot: 100 + i, id, count })) });
const have = (r, id) => r.inventory.slots.filter(it => it.slot >= 100 && it.id === id).reduce((n, it) => n + it.count, 0);
const start = (role = {}, items = []) => boot({ scene: 20002, x: 92, y: 70, maps: FIELD, role: { level: 30, inventory: bag(...items), ...role } });
const accept = (g, id = DAY) => { g.clear(); g.pkt(g.ws, 302, w => w.i32(NPC).i32(id)); return g.ws.role.tasks.active[id]; };
const finish = (g, id = DAY, { npc = NPC, slot = 0, mount = 0, quick = 0 } = {}) => { g.clear(); g.pkt(g.ws, 1940, w => w.i32(npc).i32(id).i16(slot).i32(mount).u8(quick)); return result(last(g, 324)); };
// A ring with a chosen target.
const force = (g, id, ring) => { const a = g.ws.role.tasks.active[id]; a.ring = { ...a.ring, difficulty: 1, bonus: 1, ...ring }; a.counts = [0]; return a.ring; };
const fill = (g, id) => { const a = g.ws.role.tasks.active[id]; a.counts = [999]; };
const at = (t, iso) => t.mock.timers.setTime(Date.parse(iso));

test('taking a ring shows a real target in reach, and the state comes before the result', () => {
  const g = start({ level: 30 });
  for (let i = 0; i < 40; i++) {
    accept(g);
    const d = infoOf(g, DAY), s = stateOf(g, DAY), o = d.objectives[0];
    assert.deepEqual(result(last(g, 324)), { act: 1, taskId: DAY, ok: true, npcId: NPC });
    assert.ok(g.packets.findIndex(p => p.id === 1960) < g.packets.findIndex(p => p.id === 324), 'the pop-up reads S1960');
    assert.equal(d.objectives.length, 1); assert.ok(d.exp > 0 && d.copper > 0); assert.ok(o.name && o.sceneId && o.sceneName && o.x > 0 && o.y > 0);
    assert.ok(s.active && s.loop === 0 && s.max === 20 && s.type === 3 && s.zhenqi > 0 && s.difficulty >= 1 && s.difficulty <= 5 && s.bonus >= 1);
    if (o.kind === 1) { const m = g.game.extra['loop-task'].field().find(m => m.id === o.id); assert.ok(m.level <= 32 && m.level >= 16, m.name + m.level); assert.equal(o.need, 5 * (s.difficulty + 1)); }
    else if (o.kind === 3) assert.equal(s.pickItem, o.id);
    else { assert.equal(o.kind, 8); assert.equal(s.pickMount, o.id); assert.ok(s.restOnly); }
    assert.equal(updOf(g, DAY).counts.length, 1);
    g.pkt(g.ws, 305, w => w.i32(DAY));
  }
});

test('kills count, C1940 hands in, pays once and offers the next ring', () => {
  const g = start(); accept(g); g.ws.role.tasks.active[DAY].ring = undefined; g.ws.role.tasks.active[DAY].counts = [];
  const r = g.ws.role, m = g.game.extra['loop-task'].field()[0];
  g.game.extra['loop-task'].view(r);
  force(g, DAY, { kind: 'kill', id: m.id, name: m.name, scene: m.scene, x: m.x, y: m.y });
  g.pkt(g.ws, 307);
  const d = infoOf(g, DAY), s = stateOf(g, DAY);
  assert.equal(finish(g).ok, false); assert.match(g.notices().join(), /Chưa hoàn thành/);
  for (let i = 0; i < 9; i++) g.game.tasks.event(g.ws, 1, m.id, m.scene);
  g.game.tasks.event(g.ws, 1, m.id, 20002);
  assert.equal(updOf(g, DAY).state, 1);
  g.game.tasks.event(g.ws, 1, m.id, m.scene);
  assert.deepEqual([updOf(g, DAY).state, updOf(g, DAY).counts], [2, [10]]);
  const before = { copper: r.copper || 0, qi: r.zhenqi.now, level: r.level, exp: r.exp };
  assert.equal(finish(g).ok, true);
  assert.equal(r.copper - before.copper, d.copper); assert.equal(r.zhenqi.now - before.qi, s.zhenqi);
  assert.ok(r.level > before.level || r.exp - before.exp === d.exp);
  assert.equal(stateOf(g, DAY).loop, 1); assert.equal(stateOf(g, DAY).active, false); assert.equal(updOf(g, DAY).state, 0, 'the next ring can be taken');
  const paid = r.copper;
  assert.equal(finish(g).ok, false, 'no second hand-in'); assert.equal(r.copper, paid);
  r.x = 20; r.y = 20; assert.equal(finish(g).ok, false);
});

test('a collect ring takes the goods, a catch ring takes the horse that was picked', () => {
  const g = start({}, [[30102, 30], [TOKEN, 1]]), r = g.ws.role;
  accept(g); force(g, DAY, { kind: 'collect', id: 30102, name: 'Thủy Đơn', scene: 20002, x: 123, y: 54, difficulty: 2 });
  assert.equal(finish(g, DAY, { slot: 101 }).ok, false, 'another item'); assert.equal(have(r, 30102), 30);
  assert.equal(finish(g, DAY, { slot: 100 }).ok, true); assert.equal(have(r, 30102), 20);
  r.mounts.list = [{ id: 1, horseId: 12111, grade: 1 }, { id: 2, horseId: 12111, grade: 1 }, { id: 3, horseId: 12101, grade: 1 }]; r.mounts.rideId = 1;
  accept(g); force(g, DAY, { kind: 'catch', id: 12111, name: 'Hắc Mã', scene: 20030, x: 5, y: 5 });
  for (const mount of [0, 1, 3, 99]) assert.equal(finish(g, DAY, { mount }).ok, false);
  assert.equal(finish(g, DAY, { mount: 2 }).ok, true);
  assert.deepEqual(r.mounts.list.map(m => m.id), [1, 3]);
  accept(g); force(g, DAY, { kind: 'catch', id: 12111, name: 'Hắc Mã', scene: 20030, x: 5, y: 5 }); g.clear(); g.pkt(g.ws, 307);
  assert.equal(updOf(g, DAY).state, 1, 'the ridden horse does not count');
});

test('Thưởng Phạt Lệnh: easier, richer and complete now', () => {
  const g = start({}, [[TOKEN, 8]]), r = g.ws.role, tune = (op, id = DAY) => { g.clear(); g.pkt(g.ws, op, w => w.i32(id)); };
  tune(1941); assert.match(g.notices().join(), /Chưa nhận/);
  accept(g); const a = r.tasks.active[DAY]; force(g, DAY, { kind: 'kill', id: 1110, name: 'Sói', scene: 20004, x: 9, y: 9, difficulty: 2, bonus: 9 }); a.counts = [10];
  tune(1941); assert.equal(have(r, TOKEN), 7); assert.deepEqual([stateOf(g, DAY).difficulty, infoOf(g, DAY).objectives[0].need, updOf(g, DAY).state], [1, 10, 2]);
  const exp = infoOf(g, DAY).exp;
  tune(1941); assert.equal(have(r, TOKEN), 7, 'already the lowest');
  tune(1942); assert.equal(stateOf(g, DAY).bonus, 10); assert.ok(infoOf(g, DAY).exp > exp); assert.equal(have(r, TOKEN), 6);
  tune(1942); assert.equal(have(r, TOKEN), 6); tune(1942, 2100); tune(1942, 4010); assert.equal(have(r, TOKEN), 6);
  a.counts = [0]; r.x = 5; r.y = 5;
  assert.deepEqual(finish(g, DAY, { npc: 0, quick: 1 }), { act: 3, taskId: DAY, ok: true, npcId: 0 }); assert.equal(have(r, TOKEN), 1);
  assert.equal(r.tasks.loops[DAY].done, 1);
  r.x = 92; r.y = 70; accept(g); r.tasks.active[DAY].counts = [0]; force(g, DAY, { kind: 'kill', id: 1110, name: 'Sói', scene: 20004, x: 9, y: 9 });
  assert.equal(finish(g, DAY, { npc: 0, quick: 1 }).ok, false, 'one token is not five'); assert.equal(have(r, TOKEN), 1); assert.ok(r.tasks.active[DAY]);
});

test('milestones, the daily limit, and the final reward lost with a ring given up', () => {
  const g = start(), r = g.ws.role, ring = done => { accept(g); r.tasks.loops[DAY].done = done; force(g, DAY, { kind: 'kill', id: 1110, name: 'Sói', scene: 20004, x: 9, y: 9 }); g.pkt(g.ws, 307); return stateOf(g, DAY); };
  assert.equal(ring(8).bonusExp, 0); g.pkt(g.ws, 305, w => w.i32(DAY)); assert.ok(r.tasks.loops[DAY].quit);
  const ten = ring(9); assert.ok(ten.bonusExp > 0 && ten.bonusZhenqi === 0);
  fill(g, DAY); assert.equal(finish(g).ok, true); assert.match(g.notices().join(), /thưởng mốc/);
  assert.equal(ring(19).bonusExp, 0, 'given up: no final reward'); r.tasks.loops[DAY].quit = false; g.clear(); g.pkt(g.ws, 307);
  assert.ok(stateOf(g, DAY).bonusZhenqi > 0);
  const qi = r.zhenqi.now, plain = stateOf(g, DAY).zhenqi; fill(g, DAY); assert.equal(finish(g).ok, true); assert.ok(r.zhenqi.now - qi > plain);
  assert.equal(updOf(g, DAY).state, 3, 'nothing left today');
  accept(g); assert.equal(result(last(g, 324)).ok, false); assert.equal(r.tasks.active[DAY], undefined);
  accept(g, WEEK); assert.equal(result(last(g, 324)).ok, true, 'the week has its own count'); assert.equal(stateOf(g, WEEK).max, 200);
});

test('days and weeks turn at Vietnam midnight, also for a player who stays online', t => {
  t.mock.timers.enable({ apis: ['Date'], now: Date.parse('2026-12-20T16:50:00Z') });   // Sunday 23:50 in Vietnam
  const g = start(), r = g.ws.role, m = g.game.extra['loop-task'];
  m.login(g.ws); m.view(r); r.tasks.loops[DAY].done = 20; r.tasks.loops[WEEK].done = 200;
  g.clear(); m.tick(g.ws); assert.equal(g.packets.length, 0);
  accept(g); assert.equal(result(last(g, 324)).ok, false);
  at(t, '2026-12-20T17:00:00Z'); g.clear(); m.tick(g.ws);
  assert.deepEqual([stateOf(g, DAY).loop, stateOf(g, WEEK).loop], [0, 0]); assert.equal(updOf(g, DAY).state, 0);
  g.clear(); m.tick(g.ws); assert.equal(g.packets.length, 0);
  r.tasks.loops[WEEK].done = 7; at(t, '2026-12-26T18:00:00Z'); assert.equal(m.view(r).find(v => v.id === WEEK).done, 7);
  assert.equal(weekOf(Date.parse('2026-12-27T17:00:00Z')) - weekOf(Date.parse('2026-12-27T16:59:59Z')), 1); assert.equal(dayOf(Date.parse('2026-12-20T17:00:00Z')) - dayOf(Date.parse('2026-12-20T16:59:59Z')), 1);
});

test('a relog keeps the ring; a record of the old empty quest gets a target', () => {
  const g = start(); accept(g); const before = infoOf(g, DAY), saved = JSON.parse(JSON.stringify(g.ws.role));
  const h = start(saved); h.clear(); h.pkt(h.ws, 307); assert.deepEqual(infoOf(h, DAY), before); assert.ok(stateOf(h, DAY).active);
  const old = start({ tasks: { active: { [DAY]: { counts: [] } }, completed: { [WEEK]: 1 } } }); old.clear(); old.pkt(old.ws, 307);
  assert.equal(infoOf(old, DAY).objectives.length, 1); assert.equal(updOf(old, DAY).state, 1); assert.equal(updOf(old, WEEK).state, 0);
  const low = start({ level: 19 }); accept(low); assert.equal(result(last(low, 324)).ok, false);
});

test('the level loops (type 6) are handed in by C1940 too', () => {
  const g = start({ level: 20 }), d = g.game.tasks.definitions.find(d => d.id === 2100), r = g.ws.role;
  r.tasks.active[2100] = { counts: [20] }; const npc = d.endNpc.id;
  assert.equal(finish(g, 2100, { npc }).ok, false, 'too far');
  Object.assign(r, { scene: d.endNpc.sceneId, x: d.endNpc.x, y: d.endNpc.y });
  assert.equal(finish(g, 2100, { npc: 0, quick: 1 }).ok, false, 'no quick finish');
  assert.equal(finish(g, 2100, { npc }).ok, true); assert.ok(r.tasks.completed[2100]);
  assert.equal(finish(g, 2100, { npc }).ok, false);
});

test('S1961 lists the loops, the dungeons and the next boss; hostile bodies are refused', () => {
  const g = start(); g.pkt(g.ws, 1943);
  const d = read(CHUNK, 'd', last(g, 1961));
  assert.deepEqual(d.tasks.map(v => [v.id, v.max]), [[DAY, 20], [WEEK, 200]]); assert.match(d.bossNext, /^\d\d:\d\d$/); assert.ok(d.boss.length);
  for (const [id, n] of [[1940, 14], [1940, 16], [1941, 3], [1942, 0], [1943, 1]]) assert.throws(() => g.game.handle(g.ws, id, Buffer.alloc(n)));
  accept(g); for (const v of [[0, -1, -5, -9, 1], [NPC, 2 ** 31 - 1, 0, 0, 0], [-1, DAY, -1, -1, 9]]) { g.pkt(g.ws, 1940, w => w.i32(v[0]).i32(v[1]).i16(v[2]).i32(v[3]).u8(v[4])); assert.equal(result(last(g, 324)).ok, false); }
  assert.ok(g.ws.role.tasks.active[DAY]);
  const auto = g.game.autoQuest.step(g.ws.role, DAY); assert.ok(auto.act !== undefined);
});
