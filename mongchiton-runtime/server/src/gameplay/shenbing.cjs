// Thần Binh Hổ Dực (worn slot 14) and the washing of the Thần Long Phù. Both are opened from the item's own menu
// (chunk-YONW573M: KAI_GUANG, LING_HUA, XI_LIAN, ZHUANGBEI_JI_HUO, SHISHIKAIFENG, HUSHEN_XI_LIAN, CHUANSHUO_XI_LIAN);
// panels chunk-WPLZL73I and main.js `eq-wash`, docs/PROTOCOL-THAN-BINH.md.
//   C 1840 Info      u8 op, i16 slot   ops 29 Khai quang, 30 Linh hóa, 31 Tẩy luyện, 32 Sử thi, 33 Kích hoạt
//                    -> S 1850 u8 op, i16 slot, u8 n, n x (i32 id, i16 count), i32 itemId, u8 kind, i32 value
//   C 1841 Start     same body        -> S 1851 u8 op, u8 status (1 closes the panel), i16 slot
//   C 1842 WashInfo  i16 slot, u8 panel (0 võ công levels, 2 legendary)
//                    -> S 1852 u8 ok [, u8, i32 material, i16 count, i32 level], u8 panel
//   C 1843 Wash      i16 slot, u8 act (1 wash, 2 restore, 5 legendary)
//                    -> S 1853 u8 ok [, i16 slot, u8 result, i32 material], u8 panel
// Every upgrade lives on the item: `spirit` (its six lines are ordinary `opts`), `expand`, `legend`, and the
// amulet's washed level in `it.amulet.level`. The two flat attack bonuses travel as the record's "hidden
// attributes", which the tooltip greys out until they are active.
const cfg = require('../../data/shenbing.json');
const amulets = require('./amulet.cjs');

const SIZES = { 1840: 3, 1841: 3, 1842: 3, 1843: 3 };
const OPS = new Map(Object.entries(cfg.ops).map(([op, c]) => [Number(op), c]));
const OP = Object.fromEntries([...OPS].map(([op, c]) => [c.key, op]));
const ATTACK = 1, PANEL = { normal: 0, legend: 2 }, ACT = { wash: 1, restore: 2, legend: 5 };
const { spirit, amulet } = cfg;

const slotsOf = r => r?.inventory?.slots || [];
const isTiger = it => it?.id === cfg.base || it?.id === cfg.opened;
const worn = r => slotsOf(r).find(it => it.slot === cfg.slot && isTiger(it));
// The record block of flag 16: u8 skillAppend, u8 n, n x (u8 type, i32 value, u8 active); null without one.
function record(it) {
  if (!isTiger(it)) return null;
  return { skills: it.id === cfg.opened ? cfg.skillLevels : 0,
    lines: ['expand', 'legend'].map(key => ({ type: ATTACK, val: cfg.ops[OP[key]].attack, on: !!it[key] })) };
}
// [atk,def,crit,dodge,hp,mp,pp]. The piece's own attack/HP come from inventory.bonuses, its lines from equip-upgrade.
function add(r) {
  const it = worn(r), out = [0, 0, 0, 0, 0, 0, 0];
  if (it) for (const line of record(it).lines) if (line.on) out[0] += line.val;
  return out;
}
// Thần Long Kháng, the item text of 113701: when hit, 5% to be invulnerable for 5 s with all HP back, once in 90 s.
// 'new' on the blow that starts it, 'on' while it lasts, else null.
function dragonGuard(r, now = Date.now(), random = Math.random) {
  const c = r.combat ||= {}, { ids, chance, guardMs, coolMs } = cfg.dragon;
  if ((c.dragonUntil || 0) > now) return 'on';
  if ((c.dragonNext || 0) > now || !slotsOf(r).some(it => it.slot === 13 && ids.includes(it.id)) || random() >= chance) return null;
  c.dragonUntil = now + guardMs; c.dragonNext = now + coolMs;
  return 'new';
}
const skillBonus = r => (worn(r)?.id === cfg.opened ? cfg.skillLevels : 0);

module.exports = function createShenbing({ send, save, inventory, changed, defs, random = () => Math.random() }) {
  const notice = (ws, text) => send(ws, 112, w => w.u8(1).str(text));
  const nameOf = id => defs.get(id)?.name || 'nguyên liệu';
  const slots = slotsOf;
  const at = (r, slot) => slots(r).find(it => it.slot === slot);
  const count = (r, id) => slots(r).reduce((n, it) => (it.slot >= 100 && it.id === id ? n + it.count : n), 0);
  const lacking = (r, needs) => { const row = needs.find(([id, n]) => count(r, id) < n); return row ? `Không đủ ${nameOf(row[0])} (cần ${row[1]}).` : null; };
  function spend(r, needs) {
    for (let [id, n] of needs) for (const it of slots(r)) {
      if (it.slot < 100 || it.id !== id || n <= 0) continue;
      const used = Math.min(n, it.count); it.count -= used; n -= used;
    }
    r.inventory.slots = slots(r).filter(it => it.count > 0);
  }
  const done = ws => { save(); changed(ws); };

  // ---- Hổ Dực ---------------------------------------------------------------------------------
  function info(ws, op, slot) {
    const it = at(ws.role, slot), c = OPS.get(op);
    inventory.held?.(ws, c.cost.map(([id]) => ({ id })));
    send(ws, 1850, w => {
      w.u8(op).i16(slot).u8(c.cost.length);
      for (const [id, n] of c.cost) w.i32(id).i16(n);
      w.i32(it?.id || 0).u8(c.attack ? ATTACK : 0).i32(c.attack || 0);
    });
  }
  // Why this step cannot be taken on this piece, materials aside.
  function problem(it, key) {
    if (!isTiger(it)) return 'Hãy chọn thần binh Hổ Dực.';
    if (key === 'open') return it.id === cfg.opened ? 'Hổ Dực đã khai quang.' : null;
    if (key === 'spirit') return it.spirit ? 'Hổ Dực đã linh hóa.' : null;
    if (key === 'wash') return !it.spirit ? 'Hổ Dực phải linh hóa trước khi tẩy luyện.'
      : it.opts.every(o => o.val >= spirit.max) ? `Cả ${spirit.lines} dòng thuộc tính đã đạt tối đa ${spirit.max}.` : null;
    return it[key] ? `Hổ Dực đã ${cfg.ops[OP[key]].name.toLowerCase()} rồi.` : null;
  }
  function start(ws, op, slot) {
    const r = ws.role, it = at(r, slot), c = OPS.get(op), confirm = ws.shenbingConfirm;
    ws.shenbingConfirm = null;
    const refuse = text => { notice(ws, text); send(ws, 1851, w => w.u8(op).u8(0).i16(slot)); };
    const error = problem(it, c.key) || lacking(r, c.cost);
    if (error) return refuse(error);
    // Linh hóa writes six attack lines. Attack lines the piece already has are kept; any other kind is lost, so
    // that takes a second click.
    const lost = c.key === 'spirit' ? (it.opts || []).filter(o => o.type !== ATTACK).length : 0;
    if (lost && confirm !== it) {
      ws.shenbingConfirm = it;
      return refuse(`Linh hóa sẽ thay ${lost} dòng thuộc tính không phải tấn công. Bấm Linh hóa lần nữa để đồng ý.`);
    }
    spend(r, c.cost);
    let text = `${c.name} Hổ Dực thành công`;
    if (c.key === 'open') { it.id = cfg.opened; inventory.held?.(ws, [{ id: it.id }]); text += `: tất cả võ công +${cfg.skillLevels} tầng.`; }
    else if (c.key === 'spirit') {
      const kept = (it.opts || []).filter(o => o.type === ATTACK).slice(0, spirit.lines).map(o => ({ ...o }));
      while (kept.length < spirit.lines) kept.push({ type: ATTACK, val: spirit.start });
      it.opts = kept; it.spirit = true; text += `: nhận ${spirit.lines} dòng tấn công.`;
    } else if (c.key === 'wash') {
      let gain = 0;
      for (const o of it.opts) {
        const next = Math.min(spirit.max, o.val + spirit.stepMin + Math.floor(random() * (spirit.stepMax - spirit.stepMin + 1)));
        if (next > o.val) { gain += next - o.val; o.val = next; }
      }
      text += `: tấn công +${gain}.`;
    } else { it[c.key] = true; text += `: tấn công +${c.attack}.`; }
    done(ws); notice(ws, text);
    // A washed piece goes back into its panel: status 2 leaves it open and the fresh info updates the count.
    const again = c.key === 'wash';
    send(ws, 1851, w => w.u8(op).u8(again ? 2 : 1).i16(slot));
    if (again) info(ws, op, slot);
  }

  // ---- Thần Long Phù --------------------------------------------------------------------------
  const materialOf = panel => (panel === PANEL.legend ? amulet.legend : amulet.wash);
  function washInfo(ws, slot, panel, blank = false) {
    const it = at(ws.role, slot), ok = blank || it?.id === amulets.THAN_LONG, [material, need] = materialOf(panel);
    if (!ok) notice(ws, it?.id === amulet.legendId ? 'Truyền Thuyết - Thần Long Phù không tẩy luyện được nữa.' : 'Chỉ Thần Long Phù mới tẩy luyện được.');
    inventory.held?.(ws, [{ id: material }]);
    send(ws, 1852, w => { w.u8(ok ? 1 : 0); if (ok) w.u8(0).i32(material).i16(need).i32(blank ? 0 : amulets.washLevel(it)); w.u8(panel); });
  }
  function wash(ws, slot, act) {
    const r = ws.role, it = at(r, slot), panel = act === ACT.legend ? PANEL.legend : PANEL.normal;
    const refuse = text => { notice(ws, text); send(ws, 1853, w => w.u8(0).u8(panel)); };
    const need = act === ACT.legend ? amulet.legend : act === ACT.restore ? amulet.restore : amulet.wash;
    if (!Object.values(ACT).includes(act)) return refuse('Thao tác không hợp lệ.');
    if (it?.id !== amulets.THAN_LONG) return refuse('Chỉ Thần Long Phù mới tẩy luyện được.');
    const level = amulets.washLevel(it);
    const error = act === ACT.wash && level >= amulet.max ? `Thần Long Phù đã đạt tối đa ${amulet.max} tầng.`
      : act === ACT.restore && level >= amulet.start ? `Chỉ hoàn nguyên được khi võ công cộng thêm dưới ${amulet.start} tầng.`
      : lacking(r, [need]);
    if (error) return refuse(error);
    spend(r, [need]);
    const state = amulets.itemState(it);
    let up = true;
    if (act === ACT.legend) {
      it.id = amulet.legendId; amulets.itemState(it); inventory.held?.(ws, [{ id: it.id }]);
      notice(ws, 'Tẩy luyện thành công: Truyền Thuyết - Thần Long Phù.');
    } else if (act === ACT.restore) { state.level = amulet.start; notice(ws, `Võ công cộng thêm trở về ${amulet.start} tầng.`); }
    else {
      up = level <= amulet.min || random() < amulet.upRate;
      state.level = Math.max(amulet.min, Math.min(amulet.max, level + (up ? 1 : -1)));
      notice(ws, `Tất cả võ công ${up ? 'tăng' : 'giảm'} 1 tầng, hiện +${state.level}.`);
    }
    done(ws);
    // Material 0 hides the panel's congratulation, which has no wording for a lost level.
    send(ws, 1853, w => w.u8(1).i16(slot).u8(act === ACT.restore ? ACT.restore : 1).i32(up ? need[0] : 0).u8(panel));
  }

  function handle(ws, id, b) {
    if (SIZES[id] === undefined) return false;
    if (b.length !== SIZES[id]) throw Error('shenbing packet length');
    if (!ws.ready) return true;
    if (id === 1842) washInfo(ws, b.readInt16BE(0), b[2] === PANEL.legend ? PANEL.legend : PANEL.normal);
    else if (id === 1843) wash(ws, b.readInt16BE(0), b[2]);
    else if (OPS.has(b[0])) { if (id === 1840) info(ws, b[0], b.readInt16BE(1)); else start(ws, b[0], b.readInt16BE(1)); }
    return true;
  }
  // Double click: six different Mảnh Hổ Dực make a Hổ Dực; a stone opens the panel it belongs to.
  function use(ws, item) {
    const r = ws.role, { ids, reward } = cfg.pieces;
    if (ids.includes(item.id)) {
      const missing = ids.filter(id => count(r, id) < 1);
      if (missing.length) { notice(ws, `Còn thiếu: ${missing.map(nameOf).join(', ')}.`); return true; }
      const before = slots(r).map(it => ({ ...it }));
      spend(r, ids.map(id => [id, 1]));
      if (!inventory.grant(r, reward, 1)) { r.inventory.slots = before; notice(ws, 'Túi đồ đã đầy.'); return true; }
      inventory.held?.(ws, [{ id: reward }]); done(ws); notice(ws, 'Đã ghép 6 mảnh thành thần binh Hổ Dực.');
      return true;
    }
    const wash = [[amulet.wash, PANEL.normal], [amulet.restore, PANEL.normal], [amulet.legend, PANEL.legend]].find(([[id]]) => id === item.id);
    if (wash) { washInfo(ws, 0, wash[1], true); return true; }
    const op = [...OPS].find(([, c]) => c.cost.some(([id]) => id === item.id))?.[0];
    if (!op) return false;
    const it = worn(r) || slots(r).find(isTiger);
    if (!it) notice(ws, 'Cần có thần binh Hổ Dực: thu thập đủ 6 mảnh rồi nhấp đôi một mảnh để ghép.');
    else info(ws, op, it.slot);
    return true;
  }
  return { handle, use };
};
Object.assign(module.exports, { packets: { sizes: SIZES }, cfg, OP, isTiger, worn, record, add, skillBonus, dragonGuard });
