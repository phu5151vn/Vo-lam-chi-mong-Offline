// Hồn Hoàn (soul ring). Client build 29ee050459b0 only; the default build never sends these packets.
// Panel and reader `nt`: chunk-V25OWYHH.js; sends: plugin `honhoan` in main.js.
//   C 3160 Open, 3162 Up: empty        C 3163 Break: u8 guard        C 3164 Pick: i32 skill, u8 on
//   C 3165 Move: i16 bag slot, u8 9, i16 cell (put a medal in)  |  i16 cell, u8 2, i16 0 (take it out)
//   C 3166 Unlock: i16 cell
//   S 3161 State: i32 who (-1 for the player's own), u8 open, i32 lv, i32 needUp, i32 skillLv, i32 needBreak,
//                 i32 needGuard, f64 bạo kích, né tránh, tấn công, phòng thủ, u8 n x (i16 cell, u8 open, i32 unlock
//                 cost, i32 level that opens it, u8 has, [item record]), i32 picked skill
// Going from x9 to the next ten is a breakthrough; a failure takes 1-9 levels unless guarded.
// docs/PROTOCOL-HON-HOAN.md; numbers: data/hon-hoan.json.
const rules = require('../../data/hon-hoan.json');

const C_OPEN = 3160, C_UP = 3162, C_BREAK = 3163, C_PICK = 3164, C_MOVE = 3165, C_UNLOCK = 3166, S_STATE = 3161;
const PUT = 9, TAKE = 2;
const packets = { C_OPEN, C_UP, C_BREAK, C_PICK, C_MOVE, C_UNLOCK, S_STATE,
  sizes: { [C_OPEN]: 0, [C_UP]: 0, [C_BREAK]: 1, [C_PICK]: 5, [C_MOVE]: 5, [C_UNLOCK]: 2 } };
// The bad effects Hồn Vực Chi Uy may clear: the players' and the arrows' ones, and the fighting mount's.
const HARM = id => [52002, 52003, 52004, 52005, 53010, 53012, 53019, 53021, 53023, 53025, 58004, 58006].includes(id)
  || (id >= 57001 && id <= 57099) || (id >= 54017 && id <= 54027) || require('./kungfu/combat.cjs').HARM.has(id);

function init(r) {
  const h = r.honhoan ||= { lv: 0, skill: 0, cells: {} };
  h.lv = Math.max(0, Math.min(rules.maxLevel, h.lv | 0));
  if (!h.cells || typeof h.cells !== 'object') h.cells = {};
  if (!h.medals || typeof h.medals !== 'object') h.medals = {};
  if (!rules.skills.includes(h.skill)) h.skill = 0;
  return h;
}
const bag = r => (r.inventory?.slots || []).filter(it => it.slot >= 100);
const count = (r, id) => bag(r).reduce((n, it) => n + (it.id === id ? it.count || 0 : 0), 0);
function spend(r, id, n) {
  for (const it of bag(r)) if (it.id === id && n > 0) { const t = Math.min(n, it.count); it.count -= t; n -= t; }
  r.inventory.slots = r.inventory.slots.filter(it => it.count > 0);
}
const atGate = h => h.lv < rules.maxLevel && h.lv % rules.breakEvery === rules.breakEvery - 1;
const skillLevel = h => rules.skillMilestones.filter(m => h.lv >= m).length;
const tierOf = cell => rules.cellTiers[cell - 1] || 0;
const cellOpen = (h, cell) => (tierOf(cell) ? h.lv >= tierOf(cell) : !!h.cells[cell]);

// The panel's four numbers as [atk,def,crit,dodge,hp,mp,pp] for gameplay.stats().
function add(r) {
  const lv = r?.honhoan?.lv || 0, { bao, ne, wg, wf } = rules.stat;
  return [wg, wf, bao, ne, 0, 0, 0].map(v => Math.floor(lv * v));
}
// Percentage taken off the damage of a hit by the medals in open cells.
function reducePct(r) {
  const h = r?.honhoan;
  return h?.medals ? Object.keys(h.medals).filter(cell => cellOpen({ cells: {}, ...h }, +cell)).length * rules.medalReducePct : 0;
}

// `isMedal(item)`: a huân chương or ấn. `writeItem(w, item)`: a full item record. `receive(r, [item])`: back into the
// bag, false when full. `held(ws, items)`: definitions the client lacks. `dismount(peer)`: off the mount, no jumping.
module.exports = function createHonHoan({ send, save = () => {}, onChange = () => {}, isMedal = () => false, writeItem, receive = () => false,
  held = () => {}, effects, dismount = () => {}, random = () => Math.random(), now = Date.now }) {
  const notice = (ws, text) => send(ws, 112, w => w.u8(1).str(text));

  function state(ws) {
    const h = init(ws.role), gate = atGate(h), full = h.lv >= rules.maxLevel;
    held(ws, Object.values(h.medals));
    send(ws, S_STATE, w => {
      w.i32(-1).u8(1).i32(h.lv).i32(gate || full ? 0 : rules.upgradeCost).i32(skillLevel(h)).i32(gate ? rules.breakCost : 0).i32(gate ? rules.guardCost : 0);
      for (const key of ['bao', 'ne', 'wg', 'wf']) w.f64(h.lv * rules.stat[key]);
      w.u8(rules.cells);
      for (let cell = 1; cell <= rules.cells; cell++) {
        const open = cellOpen(h, cell), medal = h.medals[cell];
        w.i16(cell).u8(open ? 1 : 0).i32(open || tierOf(cell) ? 0 : rules.cellUnlockCost).i32(tierOf(cell)).u8(medal ? 1 : 0);
        if (medal) writeItem(w, { ...medal, slot: cell });
      }
      w.i32(h.skill);
    });
  }
  const changed = ws => { save(); onChange(ws); };

  function up(ws, r, h) {
    if (h.lv >= rules.maxLevel) return notice(ws, 'Hồn Hoàn đã đạt cấp tối đa.');
    if (atGate(h)) return notice(ws, 'Cần đột phá trước khi nâng tiếp.');
    if (count(r, rules.materials.upgrade) < rules.upgradeCost) return notice(ws, 'Không đủ Hồn Nguyên Đơn');
    spend(r, rules.materials.upgrade, rules.upgradeCost); h.lv++; changed(ws);
  }
  function breakthrough(ws, r, h, guard) {
    if (!atGate(h)) return notice(ws, 'Chưa tới mốc đột phá.');
    if (count(r, rules.materials.break) < rules.breakCost) return notice(ws, 'Không đủ Đột Phá Hồn Lực');
    if (guard && count(r, rules.materials.guard) < rules.guardCost) return notice(ws, 'Không đủ Linh Phách Hộ Thể');
    spend(r, rules.materials.break, rules.breakCost);
    if (guard) spend(r, rules.materials.guard, rules.guardCost);
    if (random() * 10000 < rules.breakRate) { h.lv++; notice(ws, `Đột phá thành công, Hồn Hoàn đạt cấp ${h.lv}.`); }
    else if (guard) notice(ws, 'Đột phá thất bại, Linh Phách Hộ Thể đã bảo vệ cấp hiện tại.');
    else { const lost = 1 + Math.floor(random() * 9); h.lv -= lost; notice(ws, `Đột phá thất bại, Hồn Hoàn giảm ${lost} cấp.`); }
    changed(ws);
  }
  function pick(ws, h, skill, on) {
    const i = rules.skills.indexOf(skill);
    if (i < 0 || h.lv < rules.skillMilestones[i]) return notice(ws, 'Kỹ năng Hồn Vực này chưa mở khóa.');
    h.skill = on ? skill : h.skill === skill ? 0 : h.skill;
    changed(ws);
  }
  function put(ws, r, h, slot, cell) {
    const it = bag(r).find(v => v.slot === slot);
    if (!it || cell < 1 || cell > rules.cells || !cellOpen(h, cell) || h.medals[cell]) return;
    if (!isMedal(it)) return notice(ws, 'Chỉ khảm được huân chương hoặc ấn vào Hồn Cốt.');
    r.inventory.slots.splice(r.inventory.slots.indexOf(it), 1);
    const { slot: _, ...medal } = it;
    h.medals[cell] = medal; changed(ws);
  }
  function takeOut(ws, r, h, cell) {
    if (!h.medals[cell]) return;
    if (count(r, rules.materials.unsocket) < 1) return notice(ws, 'Không đủ Hồn Cốt Tinh Phách');
    if (!receive(r, [{ ...h.medals[cell] }])) return notice(ws, 'Túi đồ đã đầy.');
    spend(r, rules.materials.unsocket, 1); delete h.medals[cell]; changed(ws);
  }
  function unlock(ws, r, h, cell) {
    if (cell < 1 || cell > rules.cells || tierOf(cell) || h.cells[cell]) return;
    if (count(r, rules.materials.cellUnlock) < rules.cellUnlockCost) return notice(ws, 'Không đủ Hồn Cốt Khải Giới');
    spend(r, rules.materials.cellUnlock, rules.cellUnlockCost); h.cells[cell] = true; changed(ws);
  }

  // Hồn Vực Chi Uy. The first three clear bad effects on a timer, the fourth rides a blow.
  function cleanse(entity, n) {
    const bad = Object.keys(effects.state(entity)).map(Number).filter(id => HARM(id) && effects.has(entity, id));
    for (; n > 0 && bad.length; n--) effects.remove(entity, bad.splice(Math.floor(random() * bad.length), 1)[0]);
  }
  const chosen = r => { const h = r?.honhoan, i = h ? rules.skills.indexOf(h.skill) : -1; return i >= 0 && h.lv >= rules.skillMilestones[i] ? h.skill : 0; };
  function tick(ws) {
    const rule = rules.cleanse[chosen(ws.role)];
    if (!rule || !ws.entity || now() < (ws.honHoanAt || 0)) return;
    ws.honHoanAt = now() + rule.everyMs;
    cleanse(ws.entity, rule.luckyPct && random() * 100 < rule.luckyPct ? rule.luckyCount : rule.count);
  }
  function onHit(ws, peer) {
    const rule = rules.strike;
    if (chosen(ws.role) !== rule.skill || now() < (ws.honHoanStrikeAt || 0)) return;
    ws.honHoanStrikeAt = now() + rule.cooldownMs;
    let dice = random() * 100;
    if ((dice -= rule.stripPct) < 0) {
      if (!peer?.entity) return;
      const buffs = peer.role.combat.buffs || {};
      for (const e of Object.values(effects.state(peer.entity))) if (!HARM(e.id)) effects.remove(peer.entity, e.id);
      for (const id of Object.keys(buffs)) delete buffs[id];
    } else if ((dice -= rule.fallPct) < 0) { if (peer?.entity) dismount(peer, rule.fallMs); }
    else if ((dice -= rule.cleansePct) < 0) cleanse(ws.entity, Infinity);
  }

  function handle(ws, id, b) {
    const size = packets.sizes[id];
    if (size === undefined) return false;
    if (b.length !== size) throw Error('hon hoan length');
    if (!ws.ready) return true;
    const r = ws.role, h = init(r);
    switch (id) {
      case C_UP: up(ws, r, h); break;
      case C_BREAK: breakthrough(ws, r, h, b[0] === 1); break;
      case C_PICK: pick(ws, h, b.readInt32BE(0), b[4] === 1); break;
      case C_MOVE:
        if (b[2] === PUT) put(ws, r, h, b.readInt16BE(0), b.readInt16BE(3));
        else if (b[2] === TAKE) takeOut(ws, r, h, b.readInt16BE(0));
        break;
      case C_UNLOCK: unlock(ws, r, h, b.readInt16BE(0)); break;
    }
    state(ws);
    return true;
  }
  // Silent for a role that has not started, so the default build hears nothing.
  function login(ws) { if (ws.role.honhoan && init(ws.role).lv > 0) state(ws); }

  return { init, handle, login, state, tick, onHit, cleanse, packets };
};
Object.assign(module.exports, { init, add, reducePct, packets, rules });
