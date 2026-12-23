// The rest of the client's equipment panels (docs/PROTOCOL-REN-TRANG-BI.md, readers in main.js around
// `repairInfo` / `holeInfo` / `cardInfo`, chunk-XO7GRDPU, chunk-72SAHSJT):
//   C  702 Restar      i16 slot, i32 material, u8 lucky   Tái tạo cường hóa: the stars go, a natural (thiên sinh) level comes
//   C  705 Rows        same body                          Số dòng thuộc tính: one line more, or the last one lost -> S 723
//   C  706 Values      same body                          Trị số thuộc tính: new values, same lines -> S 723
//   C  708 Agree       u8 op (12, 13), i16 slot, u8 yes   (op 3 is equip-upgrade.cjs, op 14 tuteng.cjs)
//   C  700 Info        ops 2, 12, 13 -> S 720
//   C 1360 / 1361      i16 slot                           make orange equipment / roll its legendary attribute again -> S 722
//   C 2200 HoleInfo    i16 slot, i32 stone  -> S 2211 i16 slot, u8 ok, u8 holes, i32 stone (0: the wrong piece)
//   C 2201 HoleDrill   i16 slot, i32 stone  -> S 2212 i16 slot, u8 ok, i32 stone
//   C 2205 CardInfo    i16 slot, i32 itemId -> S 2215 u8 ok, i16 slot, u8 n, n x (u8 type, i32 value, i32 max)
//   C 2206 Card        i16 slot, u8 line (from 1) -> S 722 op 24, S 2215
//   C  714 RepairInfo  i32 npcId            -> S 725 i32 normal, i32 special (prices)
//   C  715 Repair      u8 kind, i32 npcId   -> S 726 u8 1
//   S 1370 / S 2210    i32 itemId           opens the panel of a double-clicked stone or card
// Every number is in data/equip-forge.json, which says what is sourced and what is LOCAL. Nothing on this server
// wears equipment down, so a repair costs nothing and only tells the player so.
const cfg = require('../../data/equip-forge.json');
const { itemDefinitions, qualityOf } = require('./inventory.cjs');
const upgrade = require('./equip-upgrade.cjs');
const { wearable, starLevel, TYPE_MAX_INDEX } = upgrade;
const { reroll, innate } = upgrade.cfg;
const defs = new Map(itemDefinitions.map(d => [d.id, d]));

const SIZES = { 702: 7, 705: 7, 706: 7, 714: 4, 715: 5, 1360: 2, 1361: 2, 2200: 6, 2201: 6, 2205: 6, 2206: 3 };
const PURPLE = 4;
const LEVELLED = { 702: cfg.restar, 705: cfg.rows, 706: cfg.values };
const BY_OP = new Map(Object.values(LEVELLED).map(c => [c.op, c]));
const TARGETS = new Map(Object.entries(cfg.holes.stones).map(([stone, ids]) => [Number(stone), new Set(ids)]));
const HOLED = new Set(Object.values(cfg.holes.stones).flat());
const gradeOf = d => d?.limitGrade || d?.grade || 1;

// The most a line of this piece can hold: its own S240 optMax, which the tooltip prints as "Tối đa", or the
// LOCAL reroll range for a piece without one.
function maxOf(d, type) {
  const own = d?.optMax?.[TYPE_MAX_INDEX[type]] || 0, [, hi] = reroll.valueByType[type] || [1, 1];
  return own > 0 ? own : Math.round(hi * (1 + gradeOf(d) * reroll.gradeScale));
}
// Drilled holes of the pieces that need them. Gems set before holes existed keep their sockets.
const drills = it => HOLED.has(it?.id);
// The most a legendary attribute of this type can hold on this piece.
const orangeTop = (d, type) => cfg.orange.types[type] * (1 + (Math.max(cfg.orange.minLevel, d?.limitGrade || 0) - cfg.orange.minLevel) * cfg.orange.perLevel);
// The finished piece the admin page hands out: full stars, five lines (what makes it purple) and the legendary
// attribute, all at their top values. Lines, stars and an attribute it already has are kept, never lowered.
// The level-60 rule of the in-game panel is not applied: that is the player's road to it, not a limit of the item.
const LEGEND = { atk: 1, def: 2, hp: 5 };
function perfect(it) {
  if (!wearable(it)) return false;
  const d = defs.get(it.id);
  if (starLevel(it) < cfg.orange.stars) upgrade.setStars(it, cfg.orange.stars);
  const opts = (it.opts || []).map(o => ({ ...o }));
  for (const type of reroll.types) if (opts.length < reroll.lines.max && !opts.some(o => o.type === type)) opts.push({ type, val: maxOf(d, type) });
  it.opts = opts;
  if (!it.orange) {
    const type = d.position <= 2 ? LEGEND.atk : d.position <= 6 ? LEGEND.def : LEGEND.hp;
    it.orange = { type, val: Math.round(orangeTop(d, type)) };
  }
  if (it.quality < cfg.orange.quality) delete it.quality; // a colour set by hand would hide the orange
  return true;
}
// The six lines of a Hổ Dực that went through Linh hóa are washed by shenbing.cjs only.
const SPIRITED = 'Hổ Dực đã linh hóa chỉ tẩy luyện được bằng Đá Tẩy Luyện-Linh Hóa.';
const holesOf = it => Math.min(cfg.holes.max, Math.max(it?.holes || 0, it?.gems?.length || 0));

module.exports = function createEquipForge({ send, save, inventory, changed, random = () => Math.random() }) {
  const notice = (ws, text) => send(ws, 112, w => w.u8(1).str(text));
  const at = (r, slot) => (r.inventory?.slots || []).find(it => it.slot === slot);
  const count = (r, id) => (r.inventory?.slots || []).filter(it => it.slot >= 100 && it.id === id).reduce((n, it) => n + it.count, 0);
  const result = (ws, op, ok, slot) => send(ws, 722, w => w.u8(op).u8(ok ? 1 : 0).i16(slot));
  function spend(r, id, need) {
    for (const it of r.inventory.slots) {
      if (it.slot < 100 || it.id !== id || need <= 0) continue;
      const n = Math.min(it.count, need); it.count -= n; need -= n;
    }
    r.inventory.slots = r.inventory.slots.filter(it => it.count > 0);
  }
  const done = ws => { save(); changed(ws); };
  const value = (d, type, low) => { const max = maxOf(d, type); return Math.max(1, Math.round(max * (low + random() * (1 - low)))); };
  const luckyLow = lucky => Math.min(0.95, cfg.values.low + lucky * cfg.values.luckyLow);

  function info(ws, op, slot) {
    const c = BY_OP.get(op), it = at(ws.role, slot), ok = it && wearable(it);
    send(ws, 720, w => w.u8(op).i16(slot).i32(ok ? it.id : 0).i32(c.rate / 100).i32(c.copper).i32(c.material).i32(c.count).i32(0).i32((it?.opts || []).length));
  }
  // Why this piece cannot go through the panel, or null.
  function problem(r, id, it) {
    if (!it || !wearable(it)) return 'Hãy bỏ trang bị vào ô.';
    if (id === 702 && !starLevel(it)) return 'Trang bị chưa cường hóa, không có gì để tái tạo.';
    if (id !== 702 && it.spirit) return SPIRITED;
    if (id === 706 && !it.opts?.length) return 'Trang bị không có thuộc tính cộng thêm.';
    const c = LEVELLED[id];
    if (count(r, c.material) < c.count) return `Không đủ ${c.materialName} (cần ${c.count}).`;
    if ((r.copper || 0) < c.copper) return `Không đủ đồng (cần ${c.copper.toLocaleString('vi-VN')}).`;
    return null;
  }
  function forge(ws, id, slot, wanted) {
    const r = ws.role, c = LEVELLED[id], it = at(r, slot), error = problem(r, id, it);
    ws.equipOffer = null;
    if (error) { notice(ws, error); return result(ws, c.op, false, slot); }
    const lucky = Math.min(wanted, cfg.luckyMax, count(r, cfg.luckyItem));
    r.copper -= c.copper; spend(r, c.material, c.count);
    if (lucky) spend(r, cfg.luckyItem, lucky);
    const win = random() * 10000 < Math.min(10000, c.rate + lucky * c.luckyBoost), d = defs.get(it.id);
    if (id === 702) {
      if (win) {
        const old = it.innate || 0, level = Math.min(innate.maxLevel, c.innateMin + Math.floor(random() * (c.innateMax - c.innateMin + 1)));
        delete it.stars; delete it.star11;
        it.innate = Math.max(old, level);
        notice(ws, `Tái tạo thành công: cấp cường hóa về 0, thiên sinh ${old} → ${it.innate}.`);
      } else notice(ws, 'Tái tạo thất bại, trang bị giữ nguyên.');
      done(ws); return result(ws, c.op, win, slot);
    }
    const old = (it.opts || []).map(o => ({ ...o }));
    let fresh;
    if (id === 706) fresh = old.map(o => ({ type: o.type, val: value(d, o.type, luckyLow(lucky)) }));
    else if (old.length >= c.maxRows || (old.length && !win)) fresh = old.slice(0, -1);
    else { const type = reroll.types[Math.floor(random() * reroll.types.length)]; fresh = [...old, { type, val: value(d, type, cfg.values.low) }]; }
    ws.equipOffer = { op: c.op, slot, id: it.id, old: JSON.stringify(old), fresh };
    done(ws);
    const list = (w, rows) => { w.u8(rows.length); for (const o of rows) w.u8(o.type).i32(o.val).i32(maxOf(d, o.type)); };
    send(ws, 723, w => { w.u8(c.op).i16(slot); list(w, old); list(w, fresh); });
  }
  function agree(ws, op, slot, yes) {
    const offer = ws.equipOffer, it = at(ws.role, slot);
    ws.equipOffer = null;
    // The very piece, unchanged since the offer: another panel may have touched it, or a twin taken its slot.
    const same = offer && offer.op === op && offer.slot === slot && it?.id === offer.id && JSON.stringify(it.opts || []) === offer.old;
    if (same && yes) { it.opts = offer.fresh; notice(ws, 'Đã dùng thuộc tính mới.'); done(ws); }
    else if (same) notice(ws, 'Giữ lại thuộc tính cũ.');
    result(ws, op, !!(same && yes), slot);
  }

  // ---- Orange equipment -----------------------------------------------------------------------
  function orange(ws, slot, again) {
    const r = ws.role, it = at(r, slot), d = defs.get(it?.id), o = cfg.orange, c = again ? o.reset : o.make;
    const error = !it || !wearable(it) ? 'Hãy bỏ trang bị vào ô.'
      : again && !it.orange ? 'Chỉ trang bị cam mới có thể làm mới thuộc tính truyền thuyết.'
      : !again && it.orange ? 'Trang bị này đã là trang bị cam.'
      : !again && (d.limitGrade || 0) < o.minLevel ? `Chỉ trang bị từ cấp ${o.minLevel} mới chế tạo được trang bị cam.`
      : !again && qualityOf(it) < PURPLE ? 'Chỉ trang bị Tím mới chế tạo được trang bị cam (cần từ 5 dòng thuộc tính).'
      : !again && starLevel(it) < o.stars ? `Trang bị phải đầy ${o.stars} sao.`
      : count(r, c.material) < 1 ? `Không có ${c.materialName}.` : null;
    if (error) { notice(ws, error); return result(ws, c.op, false, slot); }
    const types = Object.keys(o.types), type = Number(types[Math.floor(random() * types.length)]);
    const top = orangeTop(d, type);
    spend(r, c.material, 1);
    it.orange = { type, val: Math.max(1, Math.round(top * (o.low + random() * (1 - o.low)))) };
    done(ws); result(ws, c.op, true, slot);
    notice(ws, again ? 'Đã làm mới thuộc tính truyền thuyết.' : 'Chế tạo trang bị cam thành công!');
  }

  // ---- Holes ------------------------------------------------------------------------------------
  const holeInfo = (ws, slot, stone, it) => send(ws, 2211, w => w.i16(slot).u8(1).u8(holesOf(it)).i32(stone));
  function hole(ws, slot, stone, drill) {
    const r = ws.role, it = at(r, slot);
    if (!it || !TARGETS.get(stone)?.has(it.id)) {
      // Stone 0: the panel itself says which piece it wants.
      if (drill) send(ws, 2212, w => w.i16(slot).u8(0).i32(stone));
      else if (it) holeInfo(ws, slot, 0, it);
      return;
    }
    if (!drill) return holeInfo(ws, slot, stone, it);
    const holes = holesOf(it), error = holes >= cfg.holes.max ? `Đã đục đủ ${cfg.holes.max} lỗ.` : count(r, stone) < 1 ? `Không có ${defs.get(stone).name}.` : null;
    if (error) { notice(ws, error); return send(ws, 2212, w => w.i16(slot).u8(0).i32(stone)); }
    spend(r, stone, 1); it.holes = holes + 1;
    done(ws);
    notice(ws, `Đục lỗ thành công (${it.holes}/${cfg.holes.max}).`);
    send(ws, 2212, w => w.i16(slot).u8(1).i32(stone));
  }

  // ---- Thẻ Thuộc Tính -------------------------------------------------------------------------
  function cardProblem(it) {
    if (!it || !wearable(it)) return 'Vật phẩm bỏ vào không phải trang bị.';
    if (it.spirit) return SPIRITED;
    if (qualityOf(it) < PURPLE) return 'Chỉ có trang bị Tím mới có thể dùng Thẻ Thuộc Tính.';
    return it.opts?.length ? null : 'Trang bị không có thuộc tính cộng thêm.';
  }
  function cardInfo(ws, slot) {
    const it = at(ws.role, slot), error = cardProblem(it), d = defs.get(it?.id);
    if (error) notice(ws, error);
    send(ws, 2215, w => { w.u8(error ? 0 : 1).i16(slot).u8(error ? 0 : it.opts.length);
      if (!error) for (const o of it.opts) w.u8(o.type).i32(o.val).i32(maxOf(d, o.type)); });
  }
  function card(ws, slot, line) {
    const r = ws.role, it = at(r, slot), o = it?.opts?.[line - 1], max = o ? maxOf(defs.get(it.id), o.type) : 0;
    const error = cardProblem(it) || (!o ? 'Hãy chọn dòng thuộc tính.' : o.val >= max ? 'Thuộc tính này đã đạt tối đa.' : count(r, cfg.card.item) < 1 ? 'Không có Thẻ Thuộc Tính.' : null);
    if (error) notice(ws, error);
    else { spend(r, cfg.card.item, 1); o.val = max; done(ws); notice(ws, 'Thuộc tính đã đạt [Tối đa].'); }
    result(ws, cfg.card.op, !error, slot);
    cardInfo(ws, slot);
  }

  function handle(ws, id, b) {
    if (id === 700) { if (b.length !== 7) throw Error('equip info length'); if (!BY_OP.has(b[0])) return false; if (ws.ready) info(ws, b[0], b.readInt16BE(1)); return true; }
    if (id === 708) { if (b.length !== 4) throw Error('equip agree length'); if (![cfg.rows.op, cfg.values.op].includes(b[0])) return false; if (ws.ready) agree(ws, b[0], b.readInt16BE(1), b[3] !== 0); return true; }
    if (SIZES[id] === undefined) return false;
    if (b.length !== SIZES[id]) throw Error('equip forge length');
    if (!ws.ready) return true;
    if (id === 714) { send(ws, 725, w => w.i32(0).i32(0)); return true; }
    if (id === 715) {
      for (const it of ws.role.inventory?.slots || []) if (it.durMax > 0) it.dur = it.durMax;
      done(ws); send(ws, 726, w => w.u8(1)); notice(ws, 'Trang bị còn nguyên độ bền, không tốn phí.'); return true;
    }
    const slot = b.readInt16BE(0);
    if (LEVELLED[id]) { if (b.readInt32BE(2) === LEVELLED[id].material) forge(ws, id, slot, b[6]); else result(ws, LEVELLED[id].op, false, slot); }
    else if (id === 1360 || id === 1361) orange(ws, slot, id === 1361);
    else if (id === 2205) cardInfo(ws, slot);
    else if (id === 2206) card(ws, slot, b[2]);
    else hole(ws, slot, b.readInt32BE(2), id === 2201);
    return true;
  }
  // Double click: open the panel, spend nothing yet.
  function use(ws, item) {
    if (cfg.holes.noTarget.includes(item.id)) { notice(ws, 'Bản game này không có ô mặc cho thần binh hoặc huân chương của viên đá này.'); return true; }
    const panel = TARGETS.has(item.id) || item.id === cfg.card.item ? 2210 : [cfg.orange.make.material, cfg.orange.reset.material].includes(item.id) ? 1370 : 0;
    if (!panel) return false;
    send(ws, panel, w => w.i32(item.id));
    return true;
  }
  return { handle, use };
};
Object.assign(module.exports, { packets: { sizes: SIZES }, cfg, maxOf, drills, holesOf, perfect, SPIRITED });
