// NPC function rows for the S320 menu (docs/NPC-FUNCTIONS.md).
// 1. resolved-data/captured/npc-menus.json: menus captured from the original server
//    (scripts/capture-npc-menus.browser.js + import-npc-menus.cjs). A captured NPC uses its real rows, even
//    when they are none. Function rows (kind 0) and transfer rows (kind 2, with their trans records) are
//    served; shop rows (kind 1) come from the merchant code in inventory.cjs.
// 2. server/data/npc-functions.json: the LOCAL fallback, used only for NPCs not captured yet.
// A missing or malformed capture file just leaves the local table in use.
const fs = require('node:fs');
const path = require('node:path');

const CAPTURED = path.join(__dirname, '..', '..', '..', 'resolved-data', 'captured', 'npc-menus.json');

// LOCAL: Lôi Đại Thiết opens the sect change of gear, a window only the newer client build has (function 62).
const { equip } = require('../../data/party-change.json');
// Sứ Giả Vạn Bảo Các opens the gem betting (45) and its rules (46), van-bao.cjs.
const NEWER_ROWS = { [equip.npc]: [{ id: equip.function, name: 'Đổi môn phái trang bị', kind: 0 }],
  1776: [{ id: 45, name: 'Giám định bảo thạch', kind: 0 }, { id: 46, name: 'Quy tắc giám định', kind: 0 }] };

function load(file = CAPTURED, local = require('../../data/npc-functions.json'), newer = require('../client-build.cjs').NEWER) {
  let captured = {};
  try {
    const json = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (json && typeof json.menus === 'object') captured = json.menus;
  } catch { /* no capture yet */ }
  // Transfer rows (kind 2) are served with their destinations (S320 trans records, C301 in tasks.cjs).
  // LOCAL_TRANS: NPCs the capture left without one. 1775 "Truyền Tống TD" in Viên Nguyệt (20212) has an
  // empty captured menu, but Viên Nguyệt's only portal leads deeper, so it gets the way back to Tương Dương.
  const LOCAL_TRANS = {
    1775: { funcs: [{ id: 900, name: 'Về Tương Dương', kind: 2 }],
      trans: [{ func: 900, sceneId: 20002, name: 'Tương Dương', des: '', lvMin: 0, lvMax: 0, cost: 0, open: true }] },
    // Vạn Bảo Các (20230) has a portal out and none in.
    ...(newer ? { 1656: { funcs: [{ id: 901, name: 'Vạn Bảo Các', kind: 2 }],
      trans: [{ func: 901, sceneId: 20230, name: 'Vạn Bảo Các', des: '', lvMin: 0, lvMax: 0, cost: 0, open: true }] } } : {}),
  };
  const trans = id => {
    const list = [...(Array.isArray(captured[id]?.trans) ? captured[id].trans : []), ...(LOCAL_TRANS[id]?.trans || [])];
    return list.filter(t => t && Number.isInteger(t.func) && Number.isInteger(t.sceneId));
  };
  const rows = id => {
    const m = captured[id], extra = [...(LOCAL_TRANS[id]?.funcs || []), ...(newer && NEWER_ROWS[id] || []), ...(require('../gameplay/extra-systems.cjs').npcRows[id] || []), ...require('../gameplay/extra-systems.cjs').liveRows(id)];
    const moves = trans(id);
    if (m && Array.isArray(m.funcs)) return [...m.funcs.filter(f => f && (f.kind === 0 || (f.kind === 2 && moves.some(t => t.func === f.id))) && Number.isInteger(f.id) && typeof f.name === 'string'), ...extra];
    if (LOCAL_TRANS[id]) return extra;
    return [...(local[id] || []).map(f => ({ id: f.id, name: f.name, kind: 0 })), ...extra];
  };
  // The original server gave this NPC a shop row (kind 1): it is a merchant, whatever its type.
  const shop = id => Boolean(captured[id]?.funcs?.some?.(f => f && f.kind === 1));
  // The shopType the original server sent with this NPC's menu (the client's shop tabs depend on it:
  // 2 splits clothing by gender), or undefined.
  const shopType = id => Number.isInteger(captured[id]?.shopType) ? captured[id].shopType : undefined;
  // S320 tail: u8 n x {i32 func, i32 sceneId, str name, str des, u16 lvMin, u16 lvMax, f64 cost, u8 open}.
  const writeTrans = (w, id) => { const list = trans(id); w.u8(list.length);
    for (const t of list) w.i32(t.func).i32(t.sceneId).str(t.name || '').str(t.des || '').u16(t.lvMin || 0).u16(t.lvMax || 0).f64(t.cost || 0).u8(t.open === false ? 0 : 1); };
  return { rows, shop, shopType, trans, writeTrans, captured: id => Boolean(captured[id]), count: Object.keys(captured).length };
}
module.exports = { load, CAPTURED };
