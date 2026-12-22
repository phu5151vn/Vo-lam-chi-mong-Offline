// Tự làm nhiệm vụ: the server's answers to the client's quest runner (docs/AUTO-QUEST.md), the auto-battle
// and pick-up help, and the browser module that client-patches.cjs inserts into main.js.
const { test } = require('node:test'), assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const { boot } = require('./fixtures/game.cjs');
const { ACT, ASK, STEP, OP } = require('../src/gameplay/auto-quest.cjs');
const tasks = require('../src/gameplay/tasks.cjs').loadCatalog();
const byId = new Map(tasks.map((d) => [d.id, d]));
const DATA = path.join(__dirname, '../../resolved-data/');

const ask = (g, id, op = OP.ask) => {
  g.clear();
  g.pkt(g.ws, ASK, (w) => w.i32(id).u8(op));
  const b = g.got(STEP)[0];
  return b && { task: b.readInt32BE(0), act: b[4], scene: b.readInt32BE(5), x: b.readInt16BE(9), y: b.readInt16BE(11), id: b.readInt32BE(13), size: b.length };
};
const hold = (g, id, counts) => { g.ws.role.tasks = { active: { [id]: { counts: counts || byId.get(id).objectives.map(() => 0) } }, completed: {} }; };
const count = (r, id) => r.inventory.slots.filter((s) => s.id === id).reduce((n, s) => n + s.count, 0);
const far = (a, b) => Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y));

test('a kill step points at a live spawn of the wanted monster', () => {
  const g = boot();
  hold(g, 4050); // Xua Đuổi Cáo Trắng
  const o = byId.get(4050).objectives[0], s = ask(g, 4050);
  assert.deepEqual([s.task, s.act, s.scene, s.id, s.size], [4050, ACT.kill, 20001, o.id, 17]);
  const live = [...g.world.instances.get(20001).entities.values()].filter((e) => e.actor?.cfgId === o.id);
  assert.ok(live.some((e) => e.actor.spawnX === s.x && e.actor.spawnY === s.y));
});

test('a collect step without coordinates still finds the monster that drops the item', () => {
  const g = boot({ role: { level: 5 } });
  const d = byId.get(5004); // local quest: no x/y, drop from cfgId 1030
  assert.equal(d.objectives.find((o) => o.kind === 3).x, undefined);
  hold(g, 5004, d.objectives.map((o) => (o.kind === 3 ? 0 : o.need)));
  const s = ask(g, 5004);
  assert.deepEqual([s.act, s.scene, s.id], [ACT.kill, 20001, 1030]);
  assert.ok(s.x > 0 && s.y > 0);
});

test('4061 Mua Thuốc: walk to the seller, then buy exactly what is missing, once', () => {
  const g = boot({ role: { level: 5, copper: 1000 } }), r = g.ws.role;
  hold(g, 4061);
  const s = ask(g, 4061);
  assert.deepEqual([s.act, s.id], [ACT.buy, 1030]);
  ask(g, 4061, OP.buy);
  assert.equal(count(r, 30301), 0, 'out of range: the ordinary shop rule refuses');
  r.x = s.x; r.y = s.y;
  ask(g, 4061, OP.buy);
  assert.equal(count(r, 30301), 1);
  assert.equal(r.copper, 980);
  assert.equal(g.got(246).length, 0, 'the shop panel does not open');
  assert.equal(g.ws.itemShop, undefined);
  ask(g, 4061, OP.buy);
  assert.equal(count(r, 30301), 1, 'nothing missing, nothing bought');
  assert.equal(ask(g, 4061).act, ACT.ok);
});

test('steps that cannot be done are refused instead of looping', () => {
  const g = boot({ role: { level: 100, copper: 5 } });
  hold(g, 4061);
  assert.equal(ask(g, 4061).act, ACT.none, 'not enough đồng');
  assert.equal(ask(g, 601).act, ACT.none, '601 needs Chùy Lam, which no NPC sells: not accepted');
  assert.equal(ask(g, 424242).act, ACT.none, 'unknown quest');
  assert.equal(ask(g, 1002).act, ACT.none, 'premise missing: not acceptable');
  g.ws.role.tasks.completed[1001] = 1;
  assert.equal(ask(g, 1002).act, ACT.ok, 'an acceptable quest that can be finished');
});

test('4172 names a wild horse; a full stable is refused', () => {
  const g = boot({ maps: [20001, 20030], scene: 20030, x: 38, y: 48 });
  g.game.mounts.login(g.ws); // places the wild horses of this scene
  hold(g, 4172);
  const s = ask(g, 4172);
  assert.deepEqual([s.act, s.scene], [ACT.catch, 20030]);
  assert.ok(s.id > 0);
  // The client stops three tiles away (main.js y6) and sends C354 from there.
  const r = g.ws.role, near = (d) => { Object.assign(r, { scene: 20030, x: s.x + d, y: s.y }); g.pkt(g.ws, 354, (w) => w.u32(s.id)); };
  near(4);
  assert.equal(g.ws.mountCapture, undefined);
  near(3);
  assert.equal(g.ws.mountCapture?.entityId, s.id);
  const m = g.ws.role.mounts;
  m.list = Array.from({ length: m.maxSlot }, (_, i) => ({ id: i + 1, horseId: 12111, grade: 1 }));
  assert.equal(ask(g, 4172).act, ACT.none);
});

test('a place to reach is a step of its own', () => {
  const g = boot({ scene: 20003, x: 90, y: 30 });
  hold(g, 5011, [0, 0, 0].slice(0, byId.get(5011).objectives.length));
  const i = byId.get(5011).objectives.findIndex((o) => o.reach), o = byId.get(5011).objectives[i];
  g.ws.role.tasks.active[5011].counts = byId.get(5011).objectives.map((v, n) => (n < i ? v.need : 0));
  const s = ask(g, 5011);
  assert.deepEqual([s.act, s.scene, s.x, s.y], [ACT.go, o.reach.sceneId, o.reach.x, o.reach.y]);
});

// The whole main story: with every map loaded, no quest may leave the runner without a next step.
test('every main and side quest has a step for each objective, except the known two', () => {
  const ids = fs.readdirSync(DATA + 'scene').filter((f) => /^\d+\.json$/.test(f)).map((f) => +f.slice(0, -5));
  const g = boot({ maps: ids }), quest = g.game.autoQuest, maps = g.collision.maps;
  const stuck = new Set();
  for (const d of tasks) {
    if (d.type !== 1 && d.type !== 2) continue;
    d.objectives.forEach((o, i) => {
      const r = { level: 150, copper: 1e6, scene: 20002, x: 70, y: 70, inventory: { slots: [] }, mounts: g.game.mounts.init({}),
        tasks: { active: { [d.id]: { counts: d.objectives.map((v, n) => (n < i ? v.need : 0)) } }, completed: {} } };
      for (const v of d.objectives.slice(0, i)) if (v.kind === 3) r.inventory.slots.push({ slot: 100 + r.inventory.slots.length, id: v.id, count: v.need });
      const s = quest.step(r, d.id);
      if (s.act === ACT.none) stuck.add(d.id);
      else if (s.act !== ACT.ok) assert.equal(maps.get(s.scene).solid(s.x, s.y), false, `quest ${d.id}: ${s.x},${s.y} is a wall`);
    });
  }
  assert.deepEqual([...stuck].sort((a, b) => a - b), [601, 602]);
});

test('auto-battle prefers quest monsters only while the runner is on', () => {
  const g = boot();
  hold(g, 4050);
  assert.equal(g.game.autoQuest.wanted(g.ws).size, 0);
  ask(g, 4050);
  const id = byId.get(4050).objectives[0].id;
  assert.deepEqual([...g.game.autoQuest.wanted(g.ws)], [id]);
  g.pkt(g.ws, ASK, (w) => w.i32(0).u8(OP.off));
  assert.equal(g.game.autoQuest.wanted(g.ws).size, 0);

  const { createAuto } = require('../src/gameplay/auto.cjs');
  for (const [first, want] of [[null, 1], [new Set([77]), 2]]) {
    const hit = [], ws = { ready: true, readyState: 1, role: { id: 9, scene: 1, x: 10, y: 10, known: { 50000: { slot: 1 } } } };
    const auto = createAuto({ send() {}, save() {}, mana: () => 100, now: () => 1000, prefer: () => first,
      definitions: require('../data/skills.json'), cast: (w, id, b) => hit.push(b.readUInt32BE(4)),
      targets: () => [{ id: 1, cfgId: 5, hp: 9, x: 10, y: 10 }, { id: 2, cfgId: 77, hp: 9, x: 11, y: 10 }] });
    auto.handle(ws, 1121, Buffer.from([1]));
    auto.tick(ws);
    assert.deepEqual(hit, [want]);
  }
});

test('a needed quest item is picked up without the pick-up box ticked', () => {
  const g = boot({ role: { level: 5 } }), r = g.ws.role;
  hold(g, 4120); // Lộc Bì
  const cfg = require('../src/data/publisher.cjs').questDrops.find((q) => q.item === 20036 && q.sceneId === 20001).cfgId;
  const deer = [...g.world.instances.get(20001).entities.values()].find((e) => e.actor?.cfgId === cfg);
  r.x = deer.x; r.y = deer.y; g.world.move(g.ws.entity, r.x, r.y);
  g.game.drops.killed(g.ws, { ...deer.actor, x: r.x, y: r.y });
  const config = { afkRangeCount: 20, isAutoPickUpTask: 0 }, at = { x: r.x, y: r.y };
  g.game.drops.autoPick(g.ws, config, at);
  assert.equal(count(r, 20036), 0, 'off: the player\'s own setting decides');
  ask(g, 4120);
  for (let i = 0; i < 3; i++) g.game.drops.autoPick(g.ws, config, at);
  assert.equal(count(r, 20036), 1);
});

test('C 62001 has one size', () => {
  const { validate } = require('../src/network/codec.cjs');
  assert.throws(() => validate(ASK, Buffer.alloc(4)));
  validate(ASK, Buffer.alloc(5));
});

// --- The browser module, run as the client runs it ---
function runner() {
  const src = fs.readFileSync(path.join(__dirname, '../src/client/auto-quest.js'), 'utf8');
  const make = vm.runInNewContext(src + '\nvlcmAutoQuest');
  const on = {}, wire = {}, sent = [], notices = [], bus = { on: (n, f) => { (on[n] ||= []).push(f); }, emit: (n, e) => { (on[n] || []).forEach((f) => f(e)); sentBus.push([n, e]); } }, sentBus = [];
  const env = { now: 1000 };
  const game = { get nowMs() { return env.now; }, auto: { state: { isStart: false }, stop() { this.state.isStart = false; } }, went: [], tasks: { goTo: (p) => game.went.push(p) }, interact: (c) => game.caught.push(c), caught: [] };
  const scene = { info: { id: 1 }, main: { tx: 0, ty: 0, moving: false }, chars: new Map() };
  const state = { on: true, traveling: false, travelDeadline: 0, waitUntil: 0, goal: null };
  const skip = new Map();
  const socket = { on: (id, f) => { wire[id] = f; }, send: (id, fn) => { const m = []; const w = { i32: (v) => (m.push(v), w), u8: (v) => (m.push(v), w) }; fn(w); sent.push(m); } };
  const q = make({ bus, socket, game, scene, state, skip, notice: (t) => notices.push(t), isMain: (t) => t <= 2 });
  const answer = (id, act, sceneId = 1, x = 5, y = 5, ref = 0) => { const v = [id, act, sceneId, x, y, ref]; const rd = () => v.shift(); wire[STEP]({ i32: rd, u8: rd, i16: rd, bad: false }); };
  return { q, env, game, scene, state, skip, sent, notices, answer, bus };
}
const npc = (id) => ({ id, sceneId: 1, x: 3, y: 3 });
const quest = (id, o = {}, state = 1, counts = [0]) => ({ info: { id, type: 1, name: 'Q' + id, level: 1, upLevel: 0, endLevel: 0, acceptNpc: npc(10), endNpc: npc(11),
  objectives: [{ kind: 1, id: 7, need: 5, ...o }] }, task: { state, counts } });

test('client: waits for the answer, then follows it; quests refused by the server are not accepted', () => {
  const t = runner(), list = [quest(1, {}, 0), quest(2)];
  assert.equal(t.q.pick(list, 10, 1000).act, 'wait');
  t.answer(1, ACT.none);
  assert.equal(t.q.pick(list, 10, 1000).act, 'wait');
  t.answer(2, ACT.kill, 1, 40, 41, 7);
  const goal = t.q.pick(list, 10, 1000);
  assert.deepEqual([goal.kind, goal.taskId, goal.x, goal.y], ['kill', 2, 40, 41]);
  assert.deepEqual(t.sent, [[1, OP.ask], [2, OP.ask]]);
  t.answer(1, ACT.ok);
  assert.deepEqual([t.q.pick(list, 10, 1000).act, t.q.pick(list, 10, 1000).npcId], ['accept', 10]);
  assert.equal(t.q.pick([quest(3, {}, 2, [5])], 10, 1000).act, 'handin');
  assert.equal(t.q.pick([quest(4, {}, 0)], 0, 1000), null, 'level too low');
});

test('client: gives a kill quest up after three deaths, or when nothing moves for eight minutes', () => {
  const t = runner(), list = [quest(2)];
  t.q.pick(list, 10, 1000); t.answer(2, ACT.kill);
  t.state.goal = t.q.pick(list, 10, 1000);
  for (let i = 0; i < 3; i++) t.q.died();
  assert.equal(t.q.pick(list, 10, 2000), null);
  assert.equal(t.skip.get(2), 602000);
  assert.match(t.notices[0], /quái quá mạnh/);
  t.skip.clear();
  assert.equal(t.q.pick(list, 10, 3000).kind, 'kill');
  list[0].task.counts = [1];
  assert.equal(t.q.pick(list, 10, 400000).kind, 'kill', 'progress restarts the clock');
  assert.equal(t.q.pick(list, 10, 800000).kind, 'kill');
  assert.equal(t.q.pick(list, 10, 890000), null);
  assert.match(t.notices[1], /tiến triển/);
});

test('client: buys at the shop, catches the horse, and stops when it does not work', () => {
  const t = runner(), list = [quest(2, { kind: 3 })], say = () => {};
  t.q.pick(list, 10, 1000); t.answer(2, ACT.buy, 1, 30, 30, 1030);
  let goal = t.q.pick(list, 10, 1000);
  t.q.run(goal, 1000, say);
  assert.equal(t.game.went.length, 1, 'walks there first');
  t.scene.main.tx = 30; t.scene.main.ty = 28;
  let now = 5000;
  for (let i = 0; i < 6; i++, now += 3000) t.q.run(goal, now, say);
  assert.equal(t.sent.filter((m) => m[1] === OP.buy).length, 6);
  t.q.run(goal, now, say);
  assert.ok(t.skip.has(2));
  assert.match(t.notices[0], /không mua được/);

  t.skip.clear();
  const horse = [quest(5, { kind: 8 })];
  t.q.pick(horse, 10, now); t.answer(5, ACT.catch, 1, 30, 30, 900);
  t.scene.chars.set(900, { id: 900 });
  goal = t.q.pick(horse, 10, now);
  t.q.run(goal, now, say);
  assert.deepEqual(t.game.caught, [{ id: 900 }]);
  t.bus.emit('auto:selfplay', { on: false });
  assert.deepEqual(t.sent.at(-1), [0, OP.off]);
});
