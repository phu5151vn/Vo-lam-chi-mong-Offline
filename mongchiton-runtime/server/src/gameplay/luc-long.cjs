// Lục Long and Kim Phụng Điêu: twelve worn pieces, each 10-star one with its skill. Client build 29ee050459b0
// only. Panel and readers: chunk-RNZ24AE2.js; plugins `luclong` and `itemused` in main.js.
//   C 3154 Open: empty
//   S 3155 State: u8 long, u8 dieu (0 shows "Chức năng chưa mở"), i32, i32 unused
//   S 3156 Cfg:   u8 n x (i32 position, u8 body slot, i32 0-star piece, i32 10-star piece, i32 skill),
//                 u16 n x (i32 piece, u8 star, f64 attack, defence, crit, dodge, hp, i32 võ công), i32 võ công max
//   S 3150 ItemUsed: u16 n x (i32 item, i32 count): the books read; the panel shows a green line for each
// The pieces are ordinary gear worn through C 261 on body slots 26-37 (inventory.cjs bodySlot); their stats
// are the catalog's. docs/PROTOCOL-LUC-LONG.md; ids: data/luc-long.json.
const rules = require('../../data/luc-long.json');
const { NEWER } = require('../client-build.cjs');

const C_OPEN = 3154, S_STATE = 3155, S_CFG = 3156, S_USED = 3150;
const packets = { C_OPEN, S_STATE, S_CFG, S_USED, sizes: { [C_OPEN]: 0 } };
// { position, slot, piece, skill } of the twelve.
const PIECES = Object.values(rules.kinds).flatMap(k => k.skills.map((skill, i) => ({ position: k.position + i, slot: k.slot + i, piece: k.mon10[i], skill })));
const SKILLS = new Set(PIECES.map(p => p.skill));
// The body slot of a dragon position, 0 for any other.
const slotOf = position => PIECES.find(p => p.position === position)?.slot || 0;

// The skills' definitions in the shape of server/data/skills.json (the capture names the effects "eid<number>").
function skillDefs(captured = require('../../../resolved-data/captured/skill-defs.json')) {
  const eid = s => Number(String(s || '').replace(/\D/g, '')) || 0;
  const wanted = new Set([...SKILLS, ...require('../../data/hon-hoan.json').skills, ...require('./kungfu/combat.cjs').SKILLS]);
  return captured.filter(d => wanted.has(d.id)).map(({ e0File, e1File, e2File, ...d }) => ({ ...d, e0: eid(e0File), e1: eid(e1File), e2: eid(e2File) }));
}
function add(r) {
  const sum = Array(7).fill(0);
  for (const id of Object.keys(r?.itemUsed || {})) { const b = rules.books[id]; if (b) { sum[4] += b.hp; sum[5] += b.mp; } }
  return sum;
}

module.exports = function createLucLong({ send, save = () => {}, defs = new Map(), onSkills = () => {}, onChange = () => {}, newer = NEWER }) {
  const notice = (ws, text) => send(ws, 112, w => w.u8(1).str(text));
  function open(ws) {
    send(ws, S_STATE, w => w.u8(1).u8(1).i32(0).i32(0));
    const list = PIECES.map(p => defs.get(p.piece)).filter(Boolean);
    send(ws, S_CFG, w => {
      w.u8(PIECES.length);
      for (const p of PIECES) w.i32(p.position).u8(p.slot).i32(0).i32(p.piece).i32(p.skill);
      w.u16(list.length);
      for (const d of list) w.i32(d.id).u8(10).f64(d.attack || 0).f64(d.defence || 0).f64(d.crit || 0).f64(d.dodge || 0).f64(d.hp || 0).i32(0);
      w.i32(0);
    });
  }
  function used(ws) { const list = Object.entries(ws.role.itemUsed || {}); send(ws, S_USED, w => { w.u16(list.length); for (const [id, n] of list) w.i32(+id).i32(n); }); }
  // Keeps the learned skills equal to the worn 10-star pieces. The default build has no window for them.
  function sync(ws) {
    const r = ws.role, worn = new Set(newer ? (r.inventory?.slots || []).filter(it => it.slot < 100).map(it => it.id) : []);
    let changed = false;
    for (const p of PIECES) {
      if (worn.has(p.piece) === !!r.known?.[p.skill]) continue;
      if (worn.has(p.piece)) (r.known ||= {})[p.skill] = { level: 1, slot: 0 }; else delete r.known[p.skill];
      changed = true;
    }
    if (changed) { save(); if (ws.ready) onSkills(ws); }
  }
  // Double click on a book of the green lines: once each.
  function use(ws, item) {
    if (!newer || !rules.books[item.id]) return false;
    const read = ws.role.itemUsed ||= {};
    if (read[item.id]) { notice(ws, 'Đã đọc bí phổ này rồi.'); return true; }
    read[item.id] = 1; item.count--; save(); used(ws); onChange(ws);
    return true;
  }
  function handle(ws, id, b) {
    if (id !== C_OPEN) return false;
    if (b.length !== 0) throw Error('luc long length');
    if (ws.ready) open(ws);
    return true;
  }
  function login(ws) { sync(ws); if (newer && ws.role.itemUsed) used(ws); }
  return { handle, login, sync, use, open, used, packets };
};
Object.assign(module.exports, { packets, rules, PIECES, slotOf, skillDefs, add });
