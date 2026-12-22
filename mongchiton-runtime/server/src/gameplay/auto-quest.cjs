// Tự làm nhiệm vụ (auto quest). LOCAL protocol, not original: docs/AUTO-QUEST.md.
//
// The original client ships a quest runner ("Tự chơi", main.js oK, chat /tuchoi) that accepts, walks,
// talks, fights and hands in by itself, but it only knows what S321 tells it. It has no idea where a
// quest without coordinates is done, that an item must be bought, or that a horse must be caught, so it
// stood still at 4061 Mua Thuốc. The patched client (src/client/auto-quest.js) asks here instead.
//
//   C 62001 Ask   i32 taskId, u8 op    op 0: what is the next step of this quest?   -> S 62002
//                                      op 1: buy the item of the current step from the seller nearby
//                                      op 2: the runner was switched off (taskId ignored)
//   S 62002 Step  i32 taskId, u8 act, i32 sceneId, i16 x, i16 y, i32 id
//                 act 0 cannot be done automatically (the client leaves the quest alone)
//                     1 kill: a real spawn tile of the wanted monster, id = its cfgId
//                     2 go: stand there
//                     3 buy: a tile near the seller, id = npcId
//                     4 catch: a wild horse, id = its entity id
//                     5 nothing to look up (talk, hand in, or an acceptable quest that can be finished)
//
// While the runner is on, auto-battle prefers the monsters the active quests need, and picks up their
// quest items even when "Nhặt vật phẩm nhiệm vụ" is not ticked (wanted/needs, used by gameplay.cjs).
const ASK = 62001, STEP = 62002;
const OP = { ask: 0, buy: 1, off: 2 };
const ACT = { none: 0, kill: 1, go: 2, buy: 3, catch: 4, ok: 5 };
const NONE = Object.freeze({ act: ACT.none });
const far = (a, b) => Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y));

module.exports = function autoQuest({ send, tasks, grid, spawns, questDrops = [], verify = () => null,
  seller, buy, horse }) {
  const byId = new Map(tasks.definitions.map((d) => [d.id, d]));

  // Monsters whose kill moves this objective: the target itself, or whatever drops the item on its scene.
  function sources(o) {
    if (o.kind === 1) return [o.id];
    if (o.kind !== 3) return [];
    return [...(o.drop?.monsters || []),
      ...questDrops.filter((q) => q.item === o.id && q.sceneId === o.sceneId).map((q) => q.cfgId)];
  }
  function nearestWalkable(g, x, y) {
    for (let r = 0; r <= 10; r++)
      for (let dy = -r; dy <= r; dy++)
        for (let dx = -r; dx <= r; dx++)
          if (Math.max(Math.abs(dx), Math.abs(dy)) === r && x + dx > 0 && y + dy > 0 && x + dx < g.w && y + dy < g.h && !g.solid(x + dx, y + dy))
            return { x: x + dx, y: y + dy };
    return null;
  }
  function hunt(r, o, cfgs) {
    const g = grid(o.sceneId);
    if (!g) return NONE;
    const placed = o.x > 0 && o.y > 0;
    const rows = spawns(o.sceneId, g).filter((m) => cfgs.includes(m.cfgId));
    if (rows.length) {
      const from = placed ? o : r.scene === o.sceneId ? r : rows[0];
      const at = rows.reduce((a, b) => (far(from, b) < far(from, a) ? b : a));
      return { act: ACT.kill, scene: o.sceneId, x: at.x, y: at.y, id: at.cfgId };
    }
    // Not placed in the field: quest-spawns.cjs puts it next to the player once on the scene, but only
    // for a kill or a `drop` objective, and only when the monster's model is known.
    const cfg = (o.kind === 1 ? [o.id] : o.drop?.monsters || []).find((id) => verify(id));
    const at = cfg && placed && nearestWalkable(g, o.x, o.y);
    return at ? { act: ACT.kill, scene: o.sceneId, ...at, id: cfg } : NONE;
  }
  function objective(r, o, missing) {
    if (o.kind === 2) return o.sceneId > 0 ? { act: ACT.ok } : NONE;
    if (o.reach) { // the point itself may be a wall (5018): any tile inside its radius counts
      const g = grid(o.reach.sceneId), at = g && nearestWalkable(g, o.reach.x, o.reach.y);
      return at && far(at, o.reach) <= (o.reach.radius ?? 1) ? { act: ACT.go, scene: o.reach.sceneId, ...at, id: 0 } : NONE;
    }
    if (o.kind === 8) {
      const h = horse(r, o.id);
      return h ? { act: ACT.catch, scene: h.scene, x: h.x, y: h.y, id: h.entityId } : NONE;
    }
    if (![1, 3, 9].includes(o.kind)) return NONE;
    const cfgs = sources(o);
    if (cfgs.length) return hunt(r, o, cfgs);
    const shop = o.kind !== 1 && o.sceneId > 0 && seller(o.sceneId, o.id);
    if (!shop || (r.copper || 0) < shop.price * missing) return NONE;
    const g = grid(o.sceneId), at = g && nearestWalkable(g, shop.npc.x, shop.npc.y);
    return at ? { act: ACT.buy, scene: o.sceneId, ...at, id: shop.npc.id } : NONE;
  }
  function open(r, d) {
    const counts = tasks.counts(r, d), i = d.objectives.findIndex((o, n) => counts[n] < o.need);
    return i < 0 ? null : { o: d.objectives[i], missing: d.objectives[i].need - counts[i] };
  }
  function step(r, id) {
    const d = byId.get(id);
    if (!d) return NONE;
    if (r.tasks?.active?.[id]) {
      const next = open(r, d);
      return next ? objective(r, next.o, next.missing) : { act: ACT.ok };
    }
    // Do not take a quest the runner could not finish: it would fill the quest log for nothing.
    if (!tasks.available(r, d)) return NONE;
    return d.objectives.every((o) => objective(r, o, o.need).act !== ACT.none) ? { act: ACT.ok } : NONE;
  }

  function handle(ws, id, b) {
    if (id !== ASK) return false;
    if (b.length !== 5) throw Error('auto quest length');
    const task = b.readInt32BE(0), op = b[4];
    if (op === OP.off) { ws.autoQuest = false; return true; }
    if (!ws.ready || !ws.role) return true;
    ws.autoQuest = true;
    const s = step(ws.role, task);
    if (op === OP.buy) {
      if (s.act === ACT.buy && ws.role.scene === s.scene) {
        const next = open(ws.role, byId.get(task));
        buy(ws, s.id, next.o.id, next.missing);
      }
      return true;
    }
    if (op === OP.ask) send(ws, STEP, (w) => w.i32(task).u8(s.act).i32(s.scene || 0).i16(s.x || 0).i16(s.y || 0).i32(s.id || 0));
    return true;
  }

  function unfinished(ws, fn) {
    if (!ws.autoQuest) return;
    const r = ws.role;
    for (const id of Object.keys(r.tasks?.active || {})) {
      const d = byId.get(+id);
      if (!d) continue;
      const counts = tasks.counts(r, d);
      d.objectives.forEach((o, i) => { if (counts[i] < o.need && (!o.sceneId || o.sceneId === r.scene)) fn(o); });
    }
  }
  // cfgIds auto-battle should go for first, on this scene.
  function wanted(ws) {
    const out = new Set();
    unfinished(ws, (o) => { for (const c of sources(o)) out.add(c); });
    return out;
  }
  const needs = (ws, item) => { let hit = false; unfinished(ws, (o) => { hit ||= o.kind === 3 && o.id === item; }); return hit; };

  return { handle, step, wanted, needs };
};
module.exports.ASK = ASK;
module.exports.STEP = STEP;
module.exports.ACT = ACT;
module.exports.OP = OP;
module.exports.sizes = { [ASK]: 5 };
