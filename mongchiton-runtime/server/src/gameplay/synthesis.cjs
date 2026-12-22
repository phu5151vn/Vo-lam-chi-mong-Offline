// Ghép (item synthesis): the "Ghép" panel of Lôi Đại Thiết (NPC function 5: equipment, materials and books,
// EXP boxes), the gem merging tab of "Đá Quý" (function 19) and the Ngọc Tỉ Thuần panel.
// Wire formats read out of the client (main.js stores around `mergeInfo` / `gemMerge`, chunk-XO7GRDPU,
// chunk-72SAHSJT); docs/PROTOCOL-GHEP.md.
//   C  700 Info       u8 op, i16 slot, i32 itemId       ops 5, 8, 16, 18 are answered here
//   S  720 Info       u8 op, i16 slot, i32 itemId, i32 rate %, i32 cost, i32 material, i32 count, i32 reward, i32 extra
//   C  709 GemMerge   i16 slot, i32 itemId, u8 all    -> S 724 u8 ok, i32 reward, i16 made, i32 itemId, i16 back, i16 remain, i16 slot
//   C  712 GemAdvance i16 slot                        -> S 722 u8 op, u8 ok, i16 slot
//   C  713 Synth      i16 slot, i32 itemId, u8 star charm, u8 soul charm -> S 722
//   C 2202 MergeInfo  u8 op (6 books, 17 arrows), i16 slot, i32 itemId   -> S 2213 u8 op, i16 slot, i32 itemId, i32 chân khí,
//                                                        i32 rate %, u8 merge, u8 failed, i32 reward
//   C 2203 Merge      i16 slot, i32 itemId, u8 lucky  -> S 722
//   C 2204 ExpBox     i16 slot                        -> S 2214 u8 ok [, 3 x (i32 id, i16 count), i16 slot]
//   S 1370 Panel      i32 itemId                         opens the panel of a double-clicked item
// Sourced from the item texts: how many fragments make a book, "3 tên thường có 100% ghép thành một tên bạc",
// three boxes make the next box, Tinh Phù keeps the stars, Hồn Phù keeps the additional attributes, a loại 6 gem
// and a Ngọc Tỉ Thuần make a loại 7 one. LOCAL: every other rate is 100% too (so no lucky stone is ever spent),
// the chân khí and đồng costs and the Đá Thăng Cấp count per tier.
const { itemDefinitions } = require('./inventory.cjs');
const { wearable } = require('./equip-upgrade.cjs');

const OP = { Synth: 5, Book: 6, Gem: 8, GemAll: 16, Arrow: 17, GemAdvance: 18 };
const SIZES = { 709: 7, 712: 2, 713: 8, 2202: 7, 2203: 7, 2204: 2 };
const UPGRADE = 1004, STAR_CHARM = 1005, SOUL_CHARM = 1006, JADE = 9119;
const TIERS = [1, 20, 40, 60, 80, 100];
const TIER_STONES = [1, 2, 3, 5, 8], TIER_COPPER = [5000, 20000, 60000, 150000, 400000];
const BOXES = [7339, 2035, 2036, 2037, 2038, 2039], BOX_COPPER = 1000;
const GEM_QI = 20, GEM_TOP_QI = 1000, BOOK_QI = 100, ARROW_QI = 5;
const MAX_BATCH = 9999;

const defs = new Map(itemDefinitions.map(d => [d.id, d]));
const gemLevel = id => (id >= 6101 && id <= 6706 && id % 100 >= 1 && id % 100 <= 6 ? Math.floor(id / 100) - 60 : 0);
// Fragments "Thu thập đủ N mảnh ..." become the book 100 ids below, arrows the next metal 100 ids above.
function recipe(id) {
  const d = defs.get(id);
  if (!d) return null;
  if (d.kind === 28 && defs.get(id + 100)?.kind === 28) return { op: OP.Arrow, need: 3, reward: id + 100, qi: ARROW_QI };
  const m = d.kind === 9 && /[Tt]hu thập đủ (\d+) mảnh/.exec(d.desc || '');
  return m && Number(m[1]) > 1 && defs.has(id - 100) ? { op: OP.Book, need: Number(m[1]), reward: id - 100, qi: BOOK_QI } : null;
}
// Equipment ids are 1PP T S x: the next tier of a piece is id + 100. Level 100 -> 120 is Tiến giới instead.
function nextTier(it) {
  const d = it && defs.get(it.id), up = d && defs.get(d.id + 100), tier = d ? TIERS.indexOf(d.limitGrade) : -1;
  if (tier < 0 || tier >= TIERS.length - 1 || !wearable(it) || d.position > 12) return null;
  return up?.kind === 2 && up.limitGrade === TIERS[tier + 1] && up.position === d.position && up.party === d.party
    ? { up, tier, stones: TIER_STONES[tier], copper: TIER_COPPER[tier] } : null;
}

module.exports = function createSynthesis({ send, save, inventory, changed = () => {}, onQi = () => {} }) {
  const notice = (ws, text) => send(ws, 112, w => w.u8(1).str(text));
  const at = (r, slot) => (slot >= 100 ? r.inventory.slots.find(it => it.slot === slot) : undefined);
  const count = (r, id) => r.inventory.slots.filter(it => it.slot >= 100 && it.id === id).reduce((n, it) => n + it.count, 0);
  const result = (ws, op, ok, slot) => send(ws, 722, w => w.u8(op).u8(ok ? 1 : 0).i16(slot));
  const info = (ws, op, slot, id, v) => send(ws, 720, w => w.u8(op).i16(slot).i32(id).i32(v.rate ?? 100).i32(v.cost).i32(v.material || 0)
    .i32(v.count).i32(v.reward).i32(0));

  // Takes `needs` ([id, count], the stack in `slot` first) and gives `gain`; a full bag undoes it all.
  function exchange(r, slot, needs, gain) {
    if (needs.some(([id, n]) => count(r, id) < n)) return 'Nguyên liệu không đủ.';
    const before = r.inventory.slots.map(it => ({ ...it }));
    for (let [id, n] of needs)
      for (const it of [...r.inventory.slots].sort((a, b) => (b.slot === slot) - (a.slot === slot) || a.slot - b.slot)) {
        if (it.slot < 100 || it.id !== id || n <= 0) continue;
        const used = Math.min(n, it.count); it.count -= used; n -= used;
      }
    r.inventory.slots = r.inventory.slots.filter(it => it.count > 0);
    if (gain && !inventory.grant(r, gain[0], gain[1])) { r.inventory.slots = before; return 'Túi đồ đã đầy.'; }
    return null;
  }
  function done(ws, reward) {
    if (reward) inventory.held?.(ws, [{ id: reward }]);
    save(); changed(ws); onQi(ws);
  }
  const lacksQi = (ws, qi) => (ws.role.zhenqi?.now || 0) < qi;

  // ---- Gems: 3 of one kind and loại make one of the next, up to loại 6 -------------------------------
  function gemPlan(r, slot, id, all) {
    const it = at(r, slot), lv = gemLevel(id);
    if (!it || it.id !== id || !lv || lv >= 6) return null;
    const total = all ? count(r, id) : it.count, made = Math.min(MAX_BATCH, Math.floor(total / 3));
    return { total, made, reward: id + 100, qi: GEM_QI * lv };
  }
  function gemMerge(ws, slot, id, all) {
    const r = ws.role, p = gemPlan(r, slot, id, all);
    const answer = (ok, made = 0, remain = 0) => send(ws, 724, w => w.u8(ok ? 1 : 0).i32(ok ? p.reward : 0).i16(made).i32(id).i16(0).i16(Math.min(32767, remain)).i16(slot));
    let error = !p ? 'Đá quý này không thể ghép.' : p.made < 1 ? 'Đá quý không đủ 3 viên.' : lacksQi(ws, p.qi * p.made) ? 'Chân khí không đủ.' : null;
    error ||= exchange(r, slot, [[id, p.made * 3]], [p.reward, p.made]);
    if (error) { notice(ws, error); return answer(false); }
    r.zhenqi.now -= p.qi * p.made;
    const made = r.synthesis ||= {};
    made.gem = Math.max(made.gem || 0, gemLevel(p.reward));
    done(ws, p.reward);
    answer(true, p.made, p.total - p.made * 3);
  }
  function gemAdvance(ws, slot) {
    const r = ws.role, it = at(r, slot), id = it?.id;
    let error = gemLevel(id) !== 6 ? 'Hãy đặt đá quý loại 6 vào.' : count(r, JADE) < 1 ? 'Không có Ngọc Tỉ Thuần.' : lacksQi(ws, GEM_TOP_QI) ? 'Chân khí không đủ.' : null;
    error ||= exchange(r, slot, [[id, 1], [JADE, 1]], [id + 100, 1]);
    if (error) { notice(ws, error); return result(ws, OP.GemAdvance, false, slot); }
    r.zhenqi.now -= GEM_TOP_QI;
    done(ws, id + 100);
    notice(ws, `Ghép thành công ${defs.get(id + 100).name}.`);
    result(ws, OP.GemAdvance, true, slot);
  }

  // ---- Equipment: a piece and Đá Thăng Cấp make the piece of the next tier ----------------------------
  function synth(ws, slot, id, keepStars, keepOpts) {
    const r = ws.role, it = at(r, slot), next = it?.id === id ? nextTier(it) : null;
    const refuse = text => { notice(ws, text); result(ws, OP.Synth, false, slot); };
    if (!next) return refuse('Trang bị này không thể ghép thành trang bị cao cấp hơn.');
    if (keepStars && count(r, STAR_CHARM) < 1) return refuse('Không có Tinh Phù.');
    if (keepOpts && count(r, SOUL_CHARM) < 1) return refuse('Không có Hồn Phù.');
    if (count(r, UPGRADE) < next.stones) return refuse(`Không đủ Đá Thăng Cấp (cần ${next.stones}).`);
    if ((r.copper || 0) < next.copper) return refuse(`Không đủ đồng (cần ${next.copper.toLocaleString('vi-VN')}).`);
    exchange(r, slot, [[UPGRADE, next.stones], ...(keepStars ? [[STAR_CHARM, 1]] : []), ...(keepOpts ? [[SOUL_CHARM, 1]] : [])]);
    r.copper -= next.copper;
    // The same instance goes on: gems, totem and thiên sinh stay; stars and attributes need their charm.
    const piece = at(r, slot);
    if (!keepStars) { delete piece.stars; delete piece.star11; }
    if (!keepOpts) delete piece.opts;
    delete piece.dur; delete piece.durMax;
    piece.id = next.up.id;
    const made = r.synthesis ||= {}, kind = next.up.position <= 2 ? 'weapon' : 'armor';
    made[kind] = Math.max(made[kind] || 0, next.tier + 2);
    done(ws, next.up.id);
    notice(ws, `Ghép thành công ${next.up.name}.`);
    result(ws, OP.Synth, true, slot);
  }

  // ---- Books, formation and arrow materials ----------------------------------------------------------
  function mergeInfo(ws, op, slot, id) {
    const p = at(ws.role, slot)?.id === id ? recipe(id) : null;
    if (!p || p.op !== op) return notice(ws, 'Vật phẩm này không phải nguyên liệu ghép.');
    inventory.held?.(ws, [{ id: p.reward }]);
    send(ws, 2213, w => w.u8(op).i16(slot).i32(id).i32(p.qi).i32(100).u8(p.need).u8(p.need - 1).i32(p.reward));
  }
  function merge(ws, slot, id) {
    const r = ws.role, p = at(r, slot)?.id === id ? recipe(id) : null;
    if (!p) { notice(ws, 'Vật phẩm này không phải nguyên liệu ghép.'); return result(ws, OP.Book, false, slot); }
    const error = lacksQi(ws, p.qi) ? 'Chân khí không đủ.' : exchange(r, slot, [[id, p.need]], [p.reward, 1]);
    if (error) { notice(ws, error); return result(ws, p.op, false, slot); }
    r.zhenqi.now -= p.qi;
    done(ws, p.reward);
    result(ws, p.op, true, slot);
  }

  // ---- EXP boxes: the whole stack at once --------------------------------------------------------------
  function expBox(ws, slot) {
    const r = ws.role, it = at(r, slot), step = BOXES.indexOf(it?.id), made = Math.floor((it?.count || 0) / 3);
    const refuse = text => { notice(ws, text); send(ws, 2214, w => w.u8(0)); };
    if (step < 0) return refuse('Vật phẩm này không phải Hộp Kinh Nghiệm.');
    const id = it.id, reward = BOXES[step + 1], cost = made * BOX_COPPER * (step + 1);
    if (!reward || !defs.has(reward)) return refuse('Hộp Kinh Nghiệm này đã là loại cao nhất.');
    if (!made) return refuse('Cần 3 Hộp Kinh Nghiệm cùng loại.');
    if ((r.copper || 0) < cost) return refuse(`Không đủ đồng (cần ${cost.toLocaleString('vi-VN')}).`);
    const left = it.count - made * 3, error = exchange(r, slot, [[id, made * 3]], [reward, made]);
    if (error) return refuse(error);
    r.copper -= cost;
    done(ws, reward);
    send(ws, 2214, w => w.u8(1).i32(reward).i16(made).i32(id).i16(0).i32(id).i16(left).i16(slot));
  }

  function askInfo(ws, op, slot, id) {
    const r = ws.role;
    if (op === OP.Synth) {
      const it = at(r, slot), next = it?.id === id ? nextTier(it) : null;
      if (!next) return notice(ws, 'Trang bị này không thể ghép thành trang bị cao cấp hơn.');
      inventory.held?.(ws, [{ id: next.up.id }]);
      return info(ws, op, slot, id, { cost: next.copper, material: UPGRADE, count: next.stones, reward: next.up.id });
    }
    if (op === OP.GemAdvance) {
      const ok = at(r, slot)?.id === id && gemLevel(id) === 6;
      if (ok) inventory.held?.(ws, [{ id: id + 100 }, { id: JADE }]);
      return info(ws, op, slot, id, { rate: ok ? 100 : 0, cost: GEM_TOP_QI, material: JADE, count: 1, reward: ok ? id + 100 : 0 });
    }
    const p = gemPlan(r, slot, id, op === OP.GemAll);
    if (!p) return notice(ws, gemLevel(id) === 6 ? 'Đá quý loại 6 cần Ngọc Tỉ Thuần để ghép lên loại 7.' : 'Đá quý này không thể ghép.');
    inventory.held?.(ws, [{ id: p.reward }]);
    // Always sent as op 8: the panel compares the answer with GemMerge even when it asked for the whole bag.
    info(ws, OP.Gem, slot, id, { cost: p.qi * Math.max(1, p.made), count: 3, reward: p.reward });
  }

  function handle(ws, id, b) {
    if (id === 700) {
      if (b.length !== 7) throw Error('equip info length');
      if (![OP.Synth, OP.Gem, OP.GemAll, OP.GemAdvance].includes(b[0])) return false;
      if (ws.ready) askInfo(ws, b[0], b.readInt16BE(1), b.readInt32BE(3));
      return true;
    }
    if (SIZES[id] === undefined) return false;
    if (b.length !== SIZES[id]) throw Error('synthesis packet length');
    if (!ws.ready) return true;
    if (id === 709) gemMerge(ws, b.readInt16BE(0), b.readInt32BE(2), b[6] === 1);
    else if (id === 712) gemAdvance(ws, b.readInt16BE(0));
    else if (id === 713) synth(ws, b.readInt16BE(0), b.readInt32BE(2), b[6] === 1, b[7] === 1);
    else if (id === 2202) mergeInfo(ws, b[0], b.readInt16BE(1), b.readInt32BE(3));
    else if (id === 2203) merge(ws, b.readInt16BE(0), b.readInt32BE(2));
    else expBox(ws, b.readInt16BE(0));
    return true;
  }
  // Double-clicking a Ngọc Tỉ Thuần opens its merging panel ("Nhấp đôi Ngọc Tỉ mở giao diện Ghép").
  function use(ws, item) {
    if (item.id !== JADE) return false;
    send(ws, 1370, w => w.i32(JADE));
    return true;
  }
  return { handle, use };
};
module.exports.recipe = recipe;
module.exports.nextTier = nextTier;
module.exports.packets = { sizes: SIZES, OP };
