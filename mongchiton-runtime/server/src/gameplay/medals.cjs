// Hoàng Đạo, Bàn Quay and Vương Giả: three sheets of twelve worn pieces on one packet channel. Client build
// 29ee050459b0 only. Readers `cn`, `dn`, `K` in chunk-VHO53SYQ.js; `mY`, `pY` (Vương Giả) in main.js.
//   C 74275 Open: i32 -1, u8 kind (1 Hoàng Đạo, 2 Bàn Quay, 3 Vương Giả)
//   S 74277 Cfg: u8 kind, then
//     1, 2: u8 n x (i32 position, u8 body slot, i32 item, f64 attack, defence, crit, dodge, hp, mp, sp, attack speed,
//           kind 1: i32 võ công | kind 2: u8 special, i32 pct), u8 n x (u8 count, f64 value, i32 võ công), i32 võ công max
//     3:    u8 n x (i32 position, u8 body slot, str name, u8 k x i32 item by star), u8 n x (u8 star, f64 x 8, i32 võ
//           công), u8 n x (i32 item, str name, str text), i32 võ công max
//   S 74276 State: i32 unused, u8 kind, u8 n x (u8 worn, kind 3: i32 item)
// The pieces are ordinary gear worn through C 261 (inventory.cjs bodySlot), so their own stats need nothing here.
// The set rows are increments. docs/PROTOCOL-MEDALS.md; numbers: data/medals.json.
const rules = require('../../data/medals.json');

const C_OPEN = 74275, S_STATE = 74276, S_CFG = 74277;
const packets = { C_OPEN, S_STATE, S_CFG, sizes: { [C_OPEN]: 5 } };
const SIZE = 12;
const SHEETS = ['zodiac', 'wheel', 'king'].map(key => ({ key, ...rules[key],
  pieces: Array.from({ length: SIZE }, (_, i) => ({ position: rules[key].position + i, slot: rules[key].slot + i, id: rules[key].item + i * rules[key].step })) }));
const PIECES = SHEETS.flatMap(s => s.pieces);
const HIDDEN = new Map(rules.king.hidden.map(h => [h.id, h]));
const SPECIAL = { 1: 'attackPct', 2: 'reflectPct', 3: 'ignoreDefPct', 4: 'reducePct' };

// The body slot of a medal position, 0 for any other.
const slotOf = position => PIECES.find(p => p.position === position)?.slot || 0;
const wornIds = r => new Set((r?.inventory?.slots || []).filter(it => it.slot >= SHEETS[0].slot && it.slot < 100).map(it => it.id));
const wearing = (sheet, ids) => sheet.pieces.filter(p => ids.has(p.id));
const reached = (sheet, n) => sheet.sets.filter(s => n >= s.count);

// The set bonuses: defence for Hoàng Đạo, attack for Bàn Quay.
function add(r) {
  const ids = wornIds(r), sum = Array(7).fill(0);
  if (ids.size) for (const s of SHEETS) for (const set of reached(s, wearing(s, ids).length)) sum[s.key === 'zodiac' ? 1 : 0] += set.value;
  return sum;
}
// Levels added to every kungfu.
function skillBonus(r) {
  const ids = wornIds(r);
  return !ids.size ? 0 : SHEETS.reduce((n, s) => { const have = wearing(s, ids).length; return n + have * s.skillEach + reached(s, have).reduce((a, set) => a + set.skill, 0); }, 0);
}
function percent(r) {
  const out = { attackPct: 0, reflectPct: 0, ignoreDefPct: 0, reducePct: 0 }, ids = wornIds(r);
  for (const [id, line] of Object.entries(rules.wheel.special)) if (ids.has(+id)) out[SPECIAL[line.type]] += line.pct;
  return out;
}
// Factor on the damage dealt to monsters ("Lực Áp Quần Ma").
const monsterFactor = r => 1 + rules.king.hidden.reduce((n, h) => n + (h.monsterDamagePct && r?.itemUsed?.[h.id] ? h.monsterDamagePct : 0), 0) / 100;

// `used(ws)`: S 3150, the list of read books (luc-long.cjs), which lights Vương Giả's hidden lines.
module.exports = function createMedals({ send, save = () => {}, defs = new Map(), used = () => {}, onChange = () => {} }) {
  const notice = (ws, text) => send(ws, 112, w => w.u8(1).str(text));
  const stats = (w, d = {}) => { for (const key of ['attack', 'defence', 'crit', 'dodge', 'hp', 'mp', 'sp', 'attackSpeed']) w.f64(d[key] || 0); };
  function open(ws, sheet) {
    send(ws, S_CFG, w => {
      w.u8(sheet.kind).u8(SIZE);
      const all = sheet.skillEach * SIZE + sheet.sets.reduce((n, s) => n + s.skill, 0);
      if (sheet.key === 'king') {
        for (const p of sheet.pieces) w.i32(p.position).u8(p.slot).str(defs.get(p.id)?.name || '').u8(1).i32(p.id);
        w.u8(1).u8(1); stats(w, defs.get(sheet.item)); w.i32(0);
        w.u8(sheet.hidden.length); for (const h of sheet.hidden) w.i32(h.id).str(h.name).str(defs.get(h.id)?.desc || '');
        return w.i32(all);
      }
      for (const p of sheet.pieces) {
        w.i32(p.position).u8(p.slot).i32(p.id); stats(w, defs.get(p.id));
        if (sheet.key === 'wheel') { const line = sheet.special[p.id]; w.u8(line?.type || 0).i32(line?.pct || 0); } else w.i32(sheet.skillEach);
      }
      w.u8(sheet.sets.length); for (const s of sheet.sets) w.u8(s.count).f64(s.value).i32(s.skill);
      w.i32(all);
    });
    const ids = wornIds(ws.role);
    send(ws, S_STATE, w => {
      w.i32(-1).u8(sheet.kind).u8(SIZE);
      for (const p of sheet.pieces) { w.u8(ids.has(p.id) ? 1 : 0); if (sheet.key === 'king') w.i32(ids.has(p.id) ? p.id : 0); }
    });
  }
  // The "Dùng" button of a hidden line, or a double click on its item: once each.
  function use(ws, item) {
    const line = HIDDEN.get(item.id);
    if (!line) return false;
    const read = ws.role.itemUsed ||= {};
    if (read[item.id]) { notice(ws, 'Đã kích hoạt thuộc tính ẩn này rồi.'); return true; }
    read[item.id] = 1; item.count--; save(); used(ws); onChange(ws);
    notice(ws, `Đã kích hoạt «${line.name}»` + (line.monsterDamagePct ? `: sát thương lên quái +${line.monsterDamagePct}%.` : '. Hiệu ứng chiến đấu chưa mở.'));
    return true;
  }
  function handle(ws, id, b) {
    if (id !== C_OPEN) return false;
    if (b.length !== 5) throw Error('medals length');
    const sheet = SHEETS.find(s => s.kind === b[4]);
    if (ws.ready && sheet) open(ws, sheet);
    return true;
  }
  return { handle, login() {}, use, open, packets };
};
Object.assign(module.exports, { packets, rules, SHEETS, slotOf, add, skillBonus, percent, monsterFactor });
