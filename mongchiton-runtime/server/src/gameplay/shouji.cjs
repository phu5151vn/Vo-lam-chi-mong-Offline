// Thu thập đồ cổ (curio collection): NPC function 17 opens the client's "shouji" panel (main.js
// `name: "shouji"`, decoders chunk-LCWLR67Y `q`/`Q`). The panel reads its 40 sets from the client's own
// data/shouji.json (resolved-data/client-data/shouji.json): goods, counts, the monster and place that
// carries each good, and the reward text.
//   C 1100 u8 1              open          -> S 1101
//   C 1100 u8 2, i32 setId   hand in goods -> S 1101
//   C 1100 u8 3, i32 setId   claim reward  -> S 1102, S 1101
//   S 1101 u8 n, n x {i32 setId, u8 state, u8 m, m x {i32 itemId, i32 got}}
//          state 1 collecting (also a set with no entry), 3 every good handed in, 2 reward claimed.
//   S 1102 i32 setId, i16 x4 points added to (attack, defence, agility, vitality)
// Sourced: the sets, goods, monsters, places and reward amounts ("Nhận được N điểm tiềm năng (hệ thống
// tự phân phối)"). LOCAL rules (the original drop table is not available):
//   - a good drops only while its set is unfinished and the player still needs more of it (handed in plus
//     carried), from a monster of the named kind in the named scene, with DROP_CHANCE per kill;
//   - the set's grade is the level needed to collect it;
//   - "tự phân phối" splits the points evenly over the four attributes (remainder to the first ones).
const { reader } = require('./economy-wire.cjs');
const DATA = require('../../../resolved-data/client-data/shouji.json');
const DROP_CHANCE = 0.25;
const SETS = new Map(DATA.sets.map(s => [s.id, s]));
const pointsOf = set => Number(/(\d+)\s*điểm tiềm năng/.exec(set.rewardDesc || '')?.[1] || 0);
// "scene:monster name" -> goods that monster carries.
const CARRIERS = new Map();
for (const set of DATA.sets) for (const g of set.goods) {
  const k = g.scene + ':' + g.monster;
  if (!CARRIERS.has(k)) CARRIERS.set(k, []);
  CARRIERS.get(k).push({ set, good: g });
}

module.exports = function shouji({ send, save, inventory, onPoints, random = Math.random }) {
  const notice = (ws, text) => send(ws, 112, w => w.u8(1).str(text));
  const book = r => (r.shouji ||= { sets: {} });
  const entry = (r, id) => book(r).sets[id];
  const stateOf = (r, id) => entry(r, id)?.state || 1;
  const bagCount = (r, id) => (r.inventory?.slots || []).filter(it => it.slot >= 100 && it.id === id).reduce((n, it) => n + it.count, 0);
  function list(ws) {
    const rows = Object.entries(book(ws.role).sets);
    // The album shows every collectible, owned or not, and never asks for a missing definition.
    inventory.held?.(ws, DATA.sets.flatMap(set => set.goods));
    send(ws, 1101, w => {
      w.u8(rows.length);
      for (const [id, e] of rows) {
        const got = Object.entries(e.got || {});
        w.i32(Number(id)).u8(e.state || 1).u8(got.length);
        for (const [item, n] of got) w.i32(Number(item)).i32(n);
      }
    });
  }
  function submit(ws, set) {
    const r = ws.role;
    if (stateOf(r, set.id) !== 1) return;
    if ((r.level || 1) < set.grade) return notice(ws, `Cần đạt cấp ${set.grade} để thu thập ${set.name}.`);
    const e = book(r).sets[set.id] ||= { state: 1, got: {} };
    let handed = 0;
    for (const g of set.goods) {
      const need = g.count - (e.got[g.id] || 0), have = bagCount(r, g.id), n = Math.min(need, have);
      if (n <= 0) continue;
      // Take from the bag stack by stack.
      let left = n;
      for (const it of r.inventory.slots.filter(it => it.slot >= 100 && it.id === g.id)) {
        const k = Math.min(left, it.count);
        if (k > 0 && inventory.take(r, [{ slot: it.slot, id: g.id, count: k }])) left -= k;
        if (!left) break;
      }
      e.got[g.id] = (e.got[g.id] || 0) + n - left;
      handed += n - left;
    }
    if (!handed) return notice(ws, 'Trong túi chưa có đồ cổ nào bộ này còn thiếu.');
    if (set.goods.every(g => (e.got[g.id] || 0) >= g.count)) e.state = 3;
    save();
    inventory.snapshot(ws);
    notice(ws, e.state === 3 ? `Đã nộp đủ ${set.name}, hãy nhận thưởng.` : `Đã nộp ${handed} món đồ cổ.`);
  }
  function claim(ws, set) {
    const r = ws.role, e = entry(r, set.id);
    if (!e || e.state !== 3) return;
    const total = pointsOf(set), add = [0, 1, 2, 3].map(i => Math.floor(total / 4) + (i < total % 4 ? 1 : 0));
    r.points ||= [0, 0, 0, 0];
    add.forEach((n, i) => { r.points[i] += n; });
    book(r).points = (book(r).points || 0) + total;
    e.state = 2;
    save();
    send(ws, 1102, w => { w.i32(set.id); for (const n of add) w.i16(n); });
    onPoints?.(ws);
  }
  function handle(ws, id, b) {
    if (id !== 1100) return false;
    const q = reader(b, 0, 'shouji'), op = q.u8();
    const setId = op === 1 ? 0 : q.i32();
    q.end();
    if (!ws.ready || !ws.role) return true;
    if (op === 2 || op === 3) {
      const set = SETS.get(setId);
      if (!set) return true;
      if (op === 2) submit(ws, set); else claim(ws, set);
    } else if (op !== 1) return true;
    list(ws);
    return true;
  }
  // A kill of a carrier monster may drop one good the player still needs.
  function kill(ws, monster, scene) {
    const r = ws.role, found = CARRIERS.get(scene + ':' + monster);
    if (!found) return;
    for (const { set, good } of found) {
      if ((r.level || 1) < set.grade || stateOf(r, set.id) !== 1) continue;
      if ((entry(r, set.id)?.got?.[good.id] || 0) + bagCount(r, good.id) >= good.count) continue;
      if (random() >= DROP_CHANCE) continue;
      if (!inventory.grant(r, good.id, 1)) { notice(ws, `Túi đầy, không nhặt được ${good.name}.`); return; }
      inventory.snapshot(ws);
      notice(ws, `Nhặt được đồ cổ ${good.name}.`);
      save();
      return;
    }
  }
  return { handle, kill };
};
module.exports.SETS = SETS;
module.exports.pointsOf = pointsOf;
