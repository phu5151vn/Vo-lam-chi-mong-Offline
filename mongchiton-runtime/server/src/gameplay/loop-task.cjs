// Nhiệm Vụ Ngày / Nhiệm Vụ Tuần: the looping quests 3002 and 3001 of Trưởng Lão (NPC 1724, Tương Dương). Client
// plugin `looptask` in main.js, opcodes and readers `k`, `d` in chunk-2VQ6R7QO.js; the same on both builds.
//   C1940 Complete  i32 npcId, i32 taskId, i16 slot, i32 mountId, u8 quick
//                   the hand-in of EVERY quest of type 3 (day), 5 (week) and 6 (level): the client never sends C304 for
//                   them. slot / mountId: what the player picked for a collect / catch ring. quick: hand in unfinished
//                   from anywhere for 5 Thưởng Phạt Lệnh (npcId 0).
//   C1941 Easier, C1942 Richer  i32 taskId     one Thưởng Phạt Lệnh each
//   C1943 Today (empty)                        -> S1961
//   S1960 State  i32 taskId, u8 type, u16 rings done, u16 max, u8 flags (1 taken, 2 not the mount in use),
//                u8 difficulty, u8 reward degree, i32 zhenqi, i32 milestone exp, i32 milestone zhenqi,
//                i32 item to pick, i32 horse to pick
//   S1961 Today  u8 n {i32 taskId, str name, u16 done, u16 max}, u8 n {str dungeon, u16 used, u16 max, i32 npcId},
//                str next boss time, u8 n {str boss}
// The ring itself (target, count, exp, copper) is an ordinary S321 definition: this module supplies it to tasks.cjs,
// which does accept, progress, hand-in and give-up as for any quest. docs/PROTOCOL-NHIEM-VU-VONG.md.
const rules = require('../../data/loop-task.json');
const world = new Map(require('../../../resolved-data/world.json').scenes.map(s => [s.id, s]));
const models = require('../../data/mount-models.json');
const monsters = require('./monsters.cjs');

const S_STATE = 1960, S_TODAY = 1961, NPC = 1724, HOUR = 3600000, DAY = 24 * HOUR;
const packets = { S_STATE, S_TODAY, sizes: { 1940: 15, 1941: 4, 1942: 4, 1943: 0 } };
const IDS = Object.keys(rules.tasks).map(Number), KIND = { kill: 1, collect: 3, catch: 8 };
// Vietnam days; weeks start on Monday (day 4 of the epoch was one).
const dayOf = t => Math.floor((t + 7 * HOUR) / DAY), weekOf = t => Math.floor((dayOf(t) + 3) / 7);
const periodOf = (rule, t) => (rule.period === 'week' ? weekOf(t) : dayOf(t));

module.exports = function createLoopTask({ send, save = () => {}, notice, tasks, inventory, mounts, instances, scenes, collision,
  refresh = () => {}, onZhenqi = () => {}, now = Date.now, random = Math.random }) {
  const names = new Map(tasks.definitions.map(d => [d.id, d])), shown = new WeakMap();
  const pick = list => list[Math.min(list.length - 1, Math.floor(random() * list.length))];

  // { key: day or week, done: rings handed in, quit: a ring was given up } of one quest.
  function book(r, id) {
    const all = tasks.init(r).loops ||= {}, key = periodOf(rules.tasks[id], now());
    if (all[id]?.key !== key) all[id] = { key, done: 0 };
    return all[id];
  }
  const ringOf = (r, id) => r.tasks?.active?.[id]?.ring;

  // ---- Targets ----------------------------------------------------------------------------------
  // Every monster pack on a field map that can be walked to from the giver.
  let fields = null;
  function field() {
    if (fields) return fields;
    const home = names.get(IDS[0])?.acceptNpc.sceneId, seen = new Set([home]), rule = rules.monster;
    for (const id of seen) for (const t of scenes.get(id)?.trans || []) if (scenes.has(t.target)) seen.add(t.target);
    fields = [];
    for (const scene of seen) {
      const grid = collision?.maps?.get(scene);
      if (!grid || world.get(scene)?.isFuben || instances?.floorScenes?.has(scene)) continue;
      const packs = new Map(), spawned = monsters.spawns(scene, grid);
      if (spawned.some(m => !m.level)) continue;   // a boss room beside the field (20160, 20164, 20166...): its boss has no level
      for (const m of spawned) packs.set(m.cfgId, [...(packs.get(m.cfgId) || []), m]);
      for (const [id, pack] of packs) {
        const { name, level, maxHp, exp, copper } = pack[0];
        if (!(level > 0 && exp > 0) || pack.length < rule.minCount || maxHp < rule.minHp || maxHp > rule.maxHp) continue;
        // The spawn tile with the most of its kind around it.
        const near = p => pack.filter(o => Math.max(Math.abs(o.x - p.x), Math.abs(o.y - p.y)) <= 12).length;
        const at = pack.reduce((a, b) => (near(b) > near(a) ? b : a));
        fields.push({ id, name, level, scene, x: at.x, y: at.y, exp, copper, entry: world.get(scene)?.levelLimit || 0 });
      }
    }
    return fields;
  }
  function prey(r) {
    const open = field().filter(m => m.level <= r.level + rules.monster.above && m.entry <= r.level), top = Math.max(0, ...open.map(m => m.level));
    return open.filter(m => m.level >= top - rules.monster.below);
  }
  function goods(pay) {
    const { scene, items } = rules.collect, most = rules.need.collect * rules.maxDifficulty;
    if (!scenes.has(scene)) return [];
    const list = items.map(id => ({ id, ...inventory.sellerOf?.(scene, id) })).filter(v => v.npc && v.price * most <= pay.copper * rules.tasks[IDS[0]].kills);
    const top = Math.max(0, ...list.map(v => v.price));
    return list.filter(v => v.price === top).map(v => ({ id: v.id, name: itemName(v.id), scene, x: v.npc.x, y: v.npc.y }));
  }
  const itemName = id => require('./inventory.cjs').itemDefinitions.find(d => d.id === id)?.name || String(id);
  // Only a breed the player does not own, so that no trained mount is asked for.
  function horses(r) {
    if (!scenes.has(rules.catch.scene)) return [];
    const own = new Set((r.mounts?.list || []).map(m => m.horseId));
    return rules.catch.horses.filter(id => !own.has(id) && models[id]).map(id => ({ id, at: mounts?.wildFor?.(r, id) })).filter(h => h.at)
      .map(({ id, at }) => ({ id, name: models[id][0], scene: at.scene, x: at.x, y: at.y }));
  }
  function roll(r, id) {
    const preys = prey(r);
    if (!preys.length) return null;
    const last = r.tasks.loops?.[id]?.last, fresh = preys.filter(m => m.id !== last), pay = pick(fresh.length ? fresh : preys);
    const pools = { kill: [pay], collect: goods(pay), catch: horses(r) }, kinds = Object.keys(pools).filter(k => pools[k].length);
    let t = random() * kinds.reduce((n, k) => n + rules.weights[k], 0);
    const kind = kinds.find(k => (t -= rules.weights[k]) < 0) || kinds[0], to = pick(pools[kind]);
    const difficulty = kind === 'catch' ? rules.minDifficulty : rules.minDifficulty + Math.floor(random() * (rules.maxDifficulty - rules.minDifficulty + 1));
    return { kind, id: to.id, name: to.name, scene: to.scene, x: to.x, y: to.y, level: pay.level, exp: pay.exp, copper: pay.copper, difficulty, bonus: pick(rules.bonusStart) };
  }

  // ---- The provider of tasks.cjs ------------------------------------------------------------------
  const degree = ring => 1 + (ring.bonus - 1) * rules.bonusStep;
  const busy = (r, m) => m.id === r.mounts?.rideId || m.id === r.mounts?.fightId;
  const free = (r, m) => !busy(r, m) && !m.gear?.length;
  const needOf = ring => (ring.kind === 'catch' ? 1 : rules.need[ring.kind] * (ring.difficulty + (ring.kind === 'kill' ? 1 : 0)));
  function def(r, base) {
    const rule = rules.tasks[base.id], active = r.tasks?.active?.[base.id];
    // Taken before this module existed, or by an admin edit: give it a target now.
    if (active && !active.ring) { active.ring = roll(r, base.id); active.counts = [0]; }
    const ring = active?.ring;
    if (!ring) return base;
    const key = `${ring.difficulty}:${ring.bonus}`, seen = shown.get(ring);
    if (seen?.key === key) return seen.def;
    const mult = rule.kills * degree(ring), scene = world.get(ring.scene)?.name || '';
    const d = { ...base, exp: Math.floor(ring.exp * mult), copper: Math.floor(ring.copper * mult),
      objectives: [{ kind: KIND[ring.kind], id: ring.id, need: needOf(ring), name: ring.name, sceneId: ring.scene, sceneName: scene, x: ring.x, y: ring.y, ...(ring.kind === 'catch' && { free }) }] };
    shown.set(ring, { key, def: d });
    return d;
  }
  const zhenqiOf = (id, ring) => Math.floor(ring.level * rules.tasks[id].zhenqi * degree(ring));
  // The milestone the current ring reaches; the final one is lost with a ring given up.
  function extra(r, id) {
    const ring = ringOf(r, id), b = book(r, id), m = rules.tasks[id].milestones[b.done + 1];
    return !ring || !m || (m.final && b.quit) ? { exp: 0, zhenqi: 0 } : { exp: Math.floor(ring.exp * m.kills), zhenqi: ring.level * (m.zhenqi || 0) };
  }
  function state(ws, id) {
    const r = ws.role, b = book(r, id), rule = rules.tasks[id], ring = ringOf(r, id), more = extra(r, id);
    send(ws, S_STATE, w => {
      w.i32(id).u8(names.get(id).type).u16(b.done).u16(rule.max).u8((ring ? 1 : 0) | (ring?.kind === 'catch' ? 2 : 0));
      w.u8(ring?.difficulty || rules.minDifficulty).u8(ring?.bonus || 1).i32(ring ? zhenqiOf(id, ring) : 0).i32(more.exp).i32(more.zhenqi);
      w.i32(ring?.kind === 'collect' ? ring.id : 0).i32(ring?.kind === 'catch' ? ring.id : 0);
    });
  }
  const held = (r, id) => (r.inventory?.slots || []).filter(it => it.slot >= 100 && it.id === id && it.count > 0);
  function spend(r, id, count) {
    const picks = [];
    for (const it of held(r, id)) { const n = Math.min(count, it.count); if (n > 0) { picks.push({ slot: it.slot, id, count: n }); count -= n; } }
    return count === 0 && !!inventory.take(r, picks);
  }
  function pay(staged, d, { quick = false, slot = 0, mount = 0 }) {
    if (quick) return spend(staged, rules.token, rules.quickCost) ? undefined : `Cần ${rules.quickCost} Thưởng Phạt Lệnh để trực tiếp hoàn thành.`;
    const { kind, id } = staged.tasks.active[d.id].ring;
    if (kind === 'collect' && slot && !held(staged, id).some(it => it.slot === slot)) return 'Vật phẩm đã chọn không đúng với nhiệm vụ.';
    if (kind !== 'catch') return;
    const m = staged.mounts?.list.find(m => m.id === mount && m.horseId === id);
    if (!m) return 'Hãy chọn đúng thú cưỡi để nộp.';
    if (!free(staged, m)) return 'Hãy cất thú cưỡi và tháo trang bị của nó trước khi nộp.';
  }
  function done(ws, d, { quick = false, mount = 0 }) {
    const r = ws.role, ring = ringOf(r, d.id), more = extra(r, d.id), b = book(r, d.id), zhenqi = zhenqiOf(d.id, ring) + more.zhenqi;
    if (ring.kind === 'catch' && !quick) { r.mounts.list = r.mounts.list.filter(m => m.id !== mount); mounts.list?.(ws); }
    r.zhenqi ||= { now: 0, max: 1000000 };
    r.zhenqi.now = Math.min(r.zhenqi.max, r.zhenqi.now + zhenqi);
    b.done++; b.last = ring.id;
    onZhenqi(ws);
    notice(ws, `${d.name} lần ${b.done}/${rules.tasks[d.id].max}: +${d.exp + more.exp} EXP, +${d.copper} đồng, +${zhenqi} chân khí.` + (more.exp ? ' Đã nhận thưởng mốc!' : ''));
  }
  for (const id of IDS) if (names.has(id)) tasks.loop(id, {
    def, state, pay, done, extra: r => extra(r, id), open: r => book(r, id).done < rules.tasks[id].max,
    accept(r) { const ring = roll(r, id); return ring ? { ring } : 'Hiện chưa có mục tiêu phù hợp với cấp của ngươi.'; },
    abandon(r) { book(r, id).quit = true; },
  });

  function tune(ws, id, richer) {
    const r = ws.role, ring = IDS.includes(id) && tasks.live(r, id) && ringOf(r, id);
    if (!ring) return notice(ws, 'Chưa nhận nhiệm vụ này.');
    if (richer ? ring.bonus >= rules.maxBonus : ring.difficulty <= rules.minDifficulty) return notice(ws, richer ? 'Phần thưởng đã ở mức cao nhất.' : 'Độ khó đã ở mức thấp nhất.');
    if (!spend(r, rules.token, 1)) return notice(ws, 'Không có Thưởng Phạt Lệnh.');
    if (richer) ring.bonus++; else ring.difficulty--;
    save(); tasks.update(ws, id); refresh(ws);
    notice(ws, richer ? `Mức thưởng tăng lên ${ring.bonus}/${rules.maxBonus}.` : `Độ khó giảm còn ${ring.difficulty}.`);
  }

  // ---- S1961, the "Phúc lợi hôm nay" list -----------------------------------------------------------
  const bosses = require('./activity.cjs')({ send: () => {}, clients: new Set() }).rows;
  const timeOf = t => { const d = new Date(t + 7 * HOUR); return `${String(d.getUTCHours()).padStart(2, '0')}:${String(d.getUTCMinutes()).padStart(2, '0')}`; };
  function today(ws) {
    const r = ws.role, dungeons = (instances?.catalog?.dungeons || []).filter(d => r.level >= (d.levelMin || 0));
    // instances.cjs counts by the server's own day; a stale record counts as unused there too.
    const d = new Date(now()), used = r.instanceDaily?.day === `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}` ? r.instanceDaily.counts : {};
    const times = [...new Set(bosses.flatMap(b => b.times))].sort(), next = times.find(t => t > timeOf(now())) || times[0] || '';
    const loops = IDS.map(id => ({ id, ...names.get(id) })).filter(t => t.name && r.level >= t.level).reverse();
    send(ws, S_TODAY, w => {
      w.u8(loops.length); for (const t of loops) w.i32(t.id).str(t.name).u16(book(r, t.id).done).u16(rules.tasks[t.id].max);
      w.u8(dungeons.length); for (const v of dungeons) w.str(v.name).u16(used[v.id] || 0).u16(v.daily).i32(instances.catalog.npc?.id || 0);
      const list = next ? bosses.filter(b => b.times.includes(next)) : [];
      w.str(next).u8(list.length); for (const v of list) w.str(v.name);
    });
  }

  // What Trợ Chiến's "Nhiệm vụ vòng" page shows of both quests.
  function view(r) {
    return IDS.map(id => {
      const ring = ringOf(r, id), d = tasks.live(r, id), o = ring && d.objectives[0];
      return { id, done: book(r, id).done, max: rules.tasks[id].max, level: d.level, taken: !!ring, exp: d.exp, copper: d.copper, target: o ? { kind: o.kind, name: o.name, need: o.need, count: tasks.counts(r, d)[0] } : null };
    });
  }
  const nextDay = t => (dayOf(t) + 1) * DAY - 7 * HOUR;
  return {
    view, today, field,
    login(ws) { ws.loopNext = nextDay(now()); },
    // Past midnight the next rings are open: tell a player who stays online.
    tick(ws) { const t = now(); if (t < (ws.loopNext ??= nextDay(t))) return; ws.loopNext = nextDay(t); tasks.sync(ws); },
    handle(ws, id, b) {
      const size = packets.sizes[id];
      if (size === undefined) return false;
      if (b.length !== size) throw Error('loop task length');
      if (!ws.ready) return true;
      if (id === 1943) today(ws);
      else if (id !== 1940) tune(ws, b.readInt32BE(0), id === 1942);
      else tasks.handIn(ws, b.readInt32BE(0), b.readInt32BE(4), { slot: b.readInt16BE(8), mount: b.readInt32BE(10), quick: b[14] === 1 });
      return true;
    },
  };
};
Object.assign(module.exports, { packets, rules, dayOf, weekOf, NPC });
