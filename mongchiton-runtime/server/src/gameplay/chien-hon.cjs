// Chiến Hồn: souls drawn from five NPCs, raised by devouring each other and set into the twelve worn pieces.
// Wire formats read out of the client (chunk-IK26TID3 / main.js "chienhon", chunk-2NOMAUSP in build
// 29ee050459b0); docs/PROTOCOL-CHIEN-HON.md. Numbers: data/chien-hon.json.
//   C 2790 DevourAll i16 620        C 2791 Lock i16 slot, u8 on     C 2792 InlayOpen i32 role (-1 self), u8 equip
//   C 2793 Inlay  u8 equip, u8 hole (255 any), i16 bag slot         C 2794 Move u8 equip, u8 from, u8 to
//   C 2795 Remove u8 equip, u8 hole, i16 bag slot (-1 any)          C 261  bag move with slots 600-620 (inventory's packet)
//   C 2810 PanelOpen   C 2811 Pick i32 tid (-1 all)   C 2812 Sell i32 tid (-1 all xám)   C 2813 Click u8 npc, u8 borrow
//   C 2814 Auto u8 borrow   C 2815 ExchangePoint   C 2816 ChieuHon   C 2817 OrangeCard   C 2818 ShopList i32 tab [, i32 page]
//   C 2819 GemToStone i32 id, i32 count   C 2820 StoneToGem i32 id   C 2821 PointBuy i32 row, i32 id
//   S 2780 Bag, 2781 BagItem, 2782 BagRemove, 2783 InlayInfo, 2784/2785/2786 results, 2800 Panel, 2801 Pick,
//   S 2802 Sell, 2803 NewGem, 2804 PointCopper, 2805 ShopList, 2806/2807 results, 2808 PointShop
// The set souls live on the equipment instance (`it.souls`), so they follow it through swaps, upgrades and the
// warehouse. Setting one binds the piece (`it.bind`), which trade.cjs and stall.cjs already refuse.
const cfg = require('../../data/chien-hon.json');

const SIZES = { 2790: 2, 2791: 3, 2792: 5, 2793: 4, 2794: 3, 2795: 4, 2810: 0, 2811: 4, 2812: 4, 2813: 2, 2814: 1,
  2815: 0, 2816: 0, 2817: 0, 2819: 8, 2820: 4, 2821: 8 }; // 2818 varies: 4 or 8, checked in handle()
const FIRST = cfg.bag.first, LAST = FIRST + cfg.bag.cells - 1, DEVOUR = cfg.bag.devour;
const XAM = 1, CAM = 6, EQUIPS = 12, ANY_HOLE = 255, SHOP_PAGE = 12;
const { maxLevel, first, share, step, base } = cfg.growth;
const attrs = new Map(cfg.attributes.map(a => [a.type, a])), TYPES = [...attrs.keys()];
const ORDER = [1, 2, 5, 7, 6, 3, 4, 25, 32, 31, 33, 34]; // the twelve totals of InlayInfo
const VECTOR = [1, 2, 3, 4, 5, 7, 6];                    // [atk, def, crit, dodge, hp, mp, pp]
const RESISTS = { critCut: 25, anqiResist: 31, anqiCut: 32, bowResist: 33, dantianResist: 34 };

// A soul is { a: attribute type (0 = Ách Vận), q: quality 1-6, exp, lock? }; its level follows from the EXP.
const need = (q, level) => step[q] * level * (level - 1) / 2;
function levelOf(g) { let lv = 1; while (lv < maxLevel && g.q > XAM && (g.exp || 0) >= need(g.q, lv + 1)) lv++; return lv; }
const isFull = g => levelOf(g) >= maxLevel;
const valueOf = g => (attrs.has(g.a) ? Math.max(1, Math.round(attrs.get(g.a).max * share[g.q] * (first + (1 - first) * (levelOf(g) - 1) / (maxLevel - 1)))) : 0);
const idOf = g => (g.q === XAM ? cfg.curse.id : attrs.get(g.a).id + g.q - 2);
const nameOf = g => (g.q === XAM ? cfg.curse.name : attrs.get(g.a).names[g.q - 2]);
const descOf = g => (g.q === XAM ? '' : `${g.a},${valueOf(g)}`);
const byId = new Map(TYPES.flatMap(a => [2, 3, 4, 5, 6].map(q => [idOf({ a, q }), { a, q }])));
const worth = g => base[g.q] + (g.exp || 0);
const feed = (g, exp) => { g.exp = Math.min(need(g.q, maxLevel), (g.exp || 0) + exp); };
// The client's own rule for who eats whom (`MJ`): the better soul, the dropped one on a tie.
const eats = (a, b) => a.q > b.q || (a.q === b.q && levelOf(a) >= levelOf(b));

const soulsOf = it => (Array.isArray(it?.souls) ? it.souls : []);
const marked = it => soulsOf(it).length > 0;              // bit 0x80 of the item record's cvFlags byte
const wornAt = (r, equip) => (equip >= 1 && equip <= EQUIPS ? (r?.inventory?.slots || []).find(it => it.slot === equip) : null);
function totals(pieces) {
  const sum = {};
  for (const it of pieces) for (const g of soulsOf(it)) sum[g.a] = (sum[g.a] || 0) + valueOf(g);
  for (const [type, cap] of Object.entries(cfg.caps)) if (sum[type] > cap) sum[type] = cap;
  return sum;
}
const worn = r => (r?.inventory?.slots || []).filter(it => it.slot >= 1 && it.slot <= EQUIPS);
// The seven plain attributes, in the vector gameplay.stats() adds up.
function add(r) { const sum = totals(worn(r)); return VECTOR.map(type => sum[type] || 0); }
// The five resists as shares of 1, capped.
function extra(r) { const sum = totals(worn(r)); return Object.fromEntries(Object.entries(RESISTS).map(([key, type]) => [key, (sum[type] || 0) / 10000])); }

const DAY_MS = 86400000, VN_MS = 7 * 3600000;
const dayOf = t => Math.floor((t + VN_MS) / DAY_MS), weekOf = t => Math.floor((dayOf(t) + 3) / 7); // weeks start on Monday

// `defs`: item definitions by id (the piece's tier). `changed(ws)`: bag, body and stats after a piece changed;
// `money(ws)`: đồng and tpoint. `pointWindow`: whether the served client has the Đổi tích điểm window.
module.exports = function createChienHon({ send, save, inventory, defs, roles = () => [], changed = () => {}, money = () => {},
  announce = () => {}, random = () => Math.random(), now = Date.now, pointWindow = hasPointWindow() }) {
  const notice = (ws, text) => send(ws, 112, w => w.u8(1).str(text));
  const no = (ws, text) => { notice(ws, text); return false; };
  const slots = r => r.inventory?.slots || [];

  function init(r) {
    const s = r.chienHon ||= {};
    s.bag ||= []; s.board ||= []; s.npc ||= cfg.npcs.map((_, i) => (i ? 0 : 1));
    s.stone ||= 0; s.point ||= 0; s.tid ||= 0; s.buys ||= {};
    return s;
  }
  const inBag = slot => slot >= FIRST && slot <= LAST, isCell = slot => inBag(slot) || slot === DEVOUR;
  const at = (s, slot) => s.bag.find(g => g.slot === slot);
  function freeCell(s) { for (let n = FIRST; n <= LAST; n++) if (!at(s, n)) return n; return null; }
  const holesOf = it => {
    const d = defs.get(it?.id);
    return d ? Math.min(cfg.holes, Math.max(1, d.grade || 0)) : 0;
  };

  const writeGem = (w, g) => w.str(nameOf(g)).u8(levelOf(g)).u8(g.q).i32(idOf(g)).i32(g.exp || 0)
    .i32(need(g.q, Math.min(maxLevel, levelOf(g) + 1))).i32(base[g.q]).u8(g.lock ? 1 : 0).u8(1).str(descOf(g));
  const writeCell = (w, g) => writeGem(w.i32(0).i16(g.slot).i16(0).i16(0), g);
  const writeBoard = (w, g) => w.i32(g.tid).i32(idOf(g)).i32(0).str(nameOf(g)).u8(1).u8(g.q).str(descOf(g)).i32(cfg.sell[g.q]);
  const writeOffer = (w, g, count, price) => w.i32(idOf(g)).str(nameOf(g)).i32(levelOf(g)).i32(count).u8(g.q).str(descOf(g)).i32(price);

  const bag = ws => { const s = init(ws.role); send(ws, 2780, w => { w.u16(s.bag.length); for (const g of s.bag) writeCell(w, g); }); };
  function cell(ws, slot) {
    const g = at(init(ws.role), slot);
    if (g) send(ws, 2781, w => writeCell(w, g)); else send(ws, 2782, w => w.i16(slot));
  }
  const drop = (s, g) => { s.bag.splice(s.bag.indexOf(g), 1); };
  // Puts a new soul into the bag; false when the bag is full.
  function store(ws, g) {
    const s = init(ws.role), slot = freeCell(s);
    if (slot === null) return no(ws, 'Túi của bạn đã đầy!');
    s.bag.push({ a: g.a, q: g.q, exp: g.exp || 0, slot });
    cell(ws, slot);
    return true;
  }

  function info(ws, target, equip) {
    const r = target === -1 || target === ws.role.id ? ws.role : roles().find(x => x.id === target);
    if (!r || equip < 1 || equip > EQUIPS) return;
    const it = wornAt(r, equip), holes = holesOf(it), list = soulsOf(it), sum = totals([it]);
    send(ws, 2783, w => {
      w.u8(0).i32(target).u8(equip).u8(holes);
      if (!holes) return;                                  // the reader stops here, and again on an empty piece
      w.u8(list.length);
      if (!list.length) return;
      for (const g of list) { writeGem(w, g); w.u8(g.hole); }
      w.i32(list.reduce((n, g) => n + g.q * levelOf(g) * 10, 0)); // LOCAL: the score over the picture
      for (const type of ORDER) w.i32(sum[type] || 0);
    });
  }
  const result = (ws, id, ok) => send(ws, id, w => w.u8(ok ? 1 : 0));

  // `mover` meets `rest`: returns the one that stays, fed with the other, or null after a notice.
  function devour(ws, mover, rest) {
    const [win, lose] = eats(mover, rest) ? [mover, rest] : [rest, mover];
    if (isFull(win)) { notice(ws, 'Chiến hồn này đã đạt cấp cao nhất, không thể thôn tính tiếp!'); return null; }
    if (lose.lock) { notice(ws, 'Chiến hồn đang khóa, hãy mở khóa trước.'); return null; }
    feed(win, worth(lose));
    return win;
  }
  const clash = (it, a, hole) => soulsOf(it).some(g => g.a === a && g.hole !== hole);

  function inlay(ws, equip, hole, slot) {
    const s = init(ws.role), it = wornAt(ws.role, equip), g = isCell(slot) ? at(s, slot) : null;
    if (!g) return false;
    if (!it) return no(ws, 'Chưa mặc trang bị ở vị trí này.');
    const open = holesOf(it);
    if (hole === ANY_HOLE) {
      hole = 0;
      for (let n = 1; n <= open && !hole; n++) if (!soulsOf(it).some(x => x.hole === n)) hole = n;
      if (!hole) return no(ws, 'Rất tiếc, trang bị hiện tại không có ô trống có thể khảm nạm!');
    }
    if (hole < 1 || hole > open) return no(ws, 'Vị trí khảm chưa mở, hãy tăng cấp trang bị!');
    const old = soulsOf(it).find(x => x.hole === hole);
    // On an occupied hole the winner keeps the hole, so it is the winner's attribute that must be unique.
    if (clash(it, (old && !eats(g, old) ? old : g).a, hole)) return no(ws, 'Chiến hồn có thuộc tính giống nhau không thể khảm trên cùng một trang bị!');
    const stay = old ? devour(ws, g, old) : g;
    if (!stay) return false;
    drop(s, g);
    if (stay !== old) {
      const { slot: _, ...soul } = stay;
      it.souls = [...soulsOf(it).filter(x => x !== old), { ...soul, hole }].sort((a, b) => a.hole - b.hole);
    }
    it.bind = true;
    save(); cell(ws, slot); changed(ws);
    return true;
  }
  function move(ws, equip, from, to) {
    const it = wornAt(ws.role, equip), g = soulsOf(it).find(x => x.hole === from);
    if (!g || from === to) return false;
    if (to < 1 || to > holesOf(it)) return no(ws, 'Vị trí khảm chưa mở, hãy tăng cấp trang bị!');
    if (soulsOf(it).some(x => x.hole === to)) return no(ws, 'Hai chiến hồn đã khảm không thể thôn tính lẫn nhau!');
    g.hole = to; it.souls.sort((a, b) => a.hole - b.hole);
    save();
    return true;
  }
  function remove(ws, equip, hole, slot) {
    const s = init(ws.role), it = wornAt(ws.role, equip), g = soulsOf(it).find(x => x.hole === hole);
    if (!g) return false;
    if (slot === -1) { slot = freeCell(s); if (slot === null) return no(ws, 'Túi của bạn đã đầy!'); }
    if (!isCell(slot) || at(s, slot)) return no(ws, 'Xin lỗi, chỉ có thể kéo đến vị trí trống của túi chiến hồn!');
    if (slot === DEVOUR && isFull(g)) return no(ws, 'Chiến hồn đầy cấp không thể đặt vào cột thôn tính!');
    it.souls = it.souls.filter(x => x !== g);
    if (!it.souls.length) delete it.souls;
    const { hole: _, ...soul } = g;
    s.bag.push({ ...soul, slot });
    save(); cell(ws, slot); changed(ws);
    return true;
  }
  // C261 i16 from, u8 kind, i16 to. Returns false when neither end is a soul cell: the packet is the item bag's.
  function bagMove(ws, b) {
    if (b.length !== 5) return false;
    const from = b.readInt16BE(0), to = b.readInt16BE(3);
    if (!isCell(from) && !isCell(to)) return false;
    if (!ws.ready) return true;
    if (!isCell(from)) { notice(ws, 'Không thể di chuyển vật phẩm này vào túi chiến hồn!'); return true; }
    const s = init(ws.role), g = at(s, from), other = at(s, to);
    if (!g || from === to) return true;
    if (!isCell(to)) { notice(ws, 'Không thể di chuyển chiến hồn!'); return true; }
    if ((to === DEVOUR && isFull(g)) || (from === DEVOUR && other && isFull(other))) {
      notice(ws, 'Chiến hồn đầy cấp không thể đặt vào cột thôn tính!'); return true;
    }
    if (other && inBag(from) && inBag(to)) {
      const stay = devour(ws, g, other);
      if (!stay) return true;
      drop(s, stay === g ? other : g);
      stay.slot = to;
    } else { if (other) other.slot = from; g.slot = to; }
    save(); cell(ws, from); cell(ws, to);
    return true;
  }
  function devourAll(ws) {
    const s = init(ws.role), g = at(s, DEVOUR);
    if (!g) return notice(ws, 'Hãy đặt chiến hồn vào cột thôn tính tiến hành thôn tính!');
    if (isFull(g)) return notice(ws, 'Chiến hồn này đã đạt cấp cao nhất, không thể thôn tính tiếp!');
    let eaten = 0;
    for (const x of s.bag.filter(x => inBag(x.slot)).sort((a, b) => a.slot - b.slot)) {
      if (isFull(g)) break;
      if (x.lock || x.q > g.q || levelOf(x) > levelOf(g)) continue;
      feed(g, worth(x)); drop(s, x); eaten++;
    }
    if (!eaten) return notice(ws, 'Trong túi chiến hồn không có chiến hồn có thể thôn tính!');
    save(); bag(ws);
  }

  // --- the board of the NPCs
  const pick = weights => { let x = random() * weights.reduce((a, b) => a + b, 0); for (let i = 0; i < weights.length; i++) if ((x -= weights[i]) < 0) return i + 1; return weights.findLastIndex(n => n > 0) + 1; };
  const draw = weights => { const q = pick(weights); return { a: q === XAM ? 0 : TYPES[Math.min(TYPES.length - 1, Math.floor(random() * TYPES.length))], q }; };
  const full = (ws, s) => s.board.length >= cfg.board && (notice(ws, `Trong giao diện có nhiều nhất ${cfg.board} chiến hồn!`), true);
  function put(ws, s, g, tell = true) {
    s.tid = s.tid >= 0x7ffffffe ? 1 : s.tid + 1;
    g.tid = s.tid; s.board.push(g);
    if (tell) send(ws, 2803, w => { w.u8(s.npc.length); s.npc.forEach((on, i) => w.u8(i + 1).u8(on)); writeBoard(w.u8(0).str(''), g); });
    if (g.q === CAM) announce(`[${ws.role.name}] rút được chiến hồn cực phẩm [${nameOf(g)}]`);
  }
  const purse = ws => { money(ws); send(ws, 2804, w => w.i32(init(ws.role).point).f64(ws.role.copper || 0)); };
  function panel(ws) {
    const s = init(ws.role);
    send(ws, 2800, w => {
      w.i32(s.point).u8(cfg.npcs.length);
      cfg.npcs.forEach((n, i) => w.u8(i + 1).str(n.name).str(`${n.copper} đồng`).u8(s.npc[i]));
      w.u8(s.board.length); for (const g of s.board) writeBoard(w, g);
      w.i32(s.stone);
    });
  }
  function takeItem(ws, id) {
    const it = slots(ws.role).find(x => x.id === id && x.slot >= 100);
    return !!it && !!inventory.take(ws.role, [{ slot: it.slot, id, count: 1 }]);
  }
  // One draw from a lit NPC, its price already paid.
  function roll(s, i) {
    if (i) s.npc[i] = 0;
    if (i + 1 < cfg.npcs.length && random() < cfg.npcs[i].next) s.npc[i + 1] = 1;
    return draw(cfg.npcs[i].weights);
  }
  function click(ws, npc, borrow) {
    const s = init(ws.role), i = npc - 1, n = cfg.npcs[i];
    if (!n || !s.npc[i] || full(ws, s)) return;
    if (borrow) {
      if (!takeItem(ws, cfg.use.borrow)) return notice(ws, `Không đủ ${itemName(cfg.use.borrow)}.`);
      inventory.snapshot(ws);
    } else {
      if ((ws.role.copper || 0) < n.copper) return notice(ws, 'Không đủ Đồng để trả chiến hồn lần này!');
      ws.role.copper -= n.copper;
    }
    put(ws, s, roll(s, i)); save(); purse(ws);
  }
  function auto(ws, borrow) {
    const s = init(ws.role), r = ws.role;
    if (borrow) return notice(ws, 'Khi [Mượn Lực], không hỗ trợ dùng [Chiến hồn hết]!');
    if (full(ws, s)) return;
    let draws = 0, sold = 0, spent = 0, earned = 0;
    while (draws < cfg.auto.draws && s.board.length < cfg.board) {
      const i = s.npc.lastIndexOf(1), price = cfg.npcs[i].copper;
      if ((r.copper || 0) < price) break;
      r.copper -= price; spent += price; draws++;
      const g = roll(s, i);
      if (g.q <= cfg.auto.sellUpTo) { r.copper += cfg.sell[g.q]; earned += cfg.sell[g.q]; sold++; } else put(ws, s, g, false);
    }
    if (!draws) return notice(ws, 'Không đủ Đồng để trả chiến hồn lần này!');
    save(); money(ws); panel(ws);
    notice(ws, `Tự động ${draws} lần: giữ ${draws - sold}, bán ${sold}, tốn ${spent} đồng, thu ${earned} đồng.`);
  }
  function pickUp(ws, tid) {
    const s = init(ws.role), list = s.board.filter(g => g.q > XAM && (tid === -1 || g.tid === tid)), got = [];
    if (!list.length) return notice(ws, 'Không có chiến hồn có thể nhặt!');
    for (const g of list) { if (!store(ws, g)) break; got.push(g); }
    if (!got.length) return;
    s.board = s.board.filter(g => !got.includes(g));
    save(); send(ws, 2801, w => { w.u8(got.length); for (const g of got) w.i32(g.tid); });
  }
  function sell(ws, tid) {
    const s = init(ws.role), r = ws.role, list = s.board.filter(g => (tid === -1 ? g.q === XAM : g.tid === tid));
    if (!list.length) return notice(ws, 'Không có chiến hồn có thể bán!');
    const copper = (r.copper || 0) + list.reduce((n, g) => n + cfg.sell[g.q], 0);
    if (!Number.isSafeInteger(copper)) return;
    r.copper = copper; s.board = s.board.filter(g => !list.includes(g));
    save(); send(ws, 2802, w => { w.u8(list.length); for (const g of list) w.i32(g.tid).i32(cfg.sell[g.q]); });
    purse(ws);
  }
  function chieuHon(ws) {
    const s = init(ws.role), { tpoint, weights, points } = cfg.chieuHon, wallet = ws.role.wallet;
    if (full(ws, s)) return;
    if (!((wallet?.gold || 0) >= tpoint)) return notice(ws, 'Vàng không đủ, không thể thu thập Chiến Hồn .');
    wallet.gold -= tpoint; s.point += points;
    put(ws, s, draw(weights)); save(); purse(ws);
  }
  const orange = () => ({ a: TYPES[Math.min(TYPES.length - 1, Math.floor(random() * TYPES.length))], q: CAM });
  function card(ws) {
    const s = init(ws.role);
    if (full(ws, s)) return;
    if (!takeItem(ws, cfg.use.card)) return notice(ws, `Không có ${itemName(cfg.use.card)}.`);
    put(ws, s, orange()); save(); inventory.snapshot(ws);
  }

  // --- the shops
  function shopList(ws, tab, page) {
    const s = init(ws.role);
    let offers, pages = 1;
    if (tab === 0) {
      // `count` comes back in GemToStone and is shown nowhere, so it carries the cell: two souls may share an id.
      const own = s.bag.filter(g => inBag(g.slot) && g.q === CAM && !g.lock).sort((a, b) => a.slot - b.slot);
      pages = Math.max(1, Math.ceil(own.length / SHOP_PAGE)); page = Math.min(pages, Math.max(1, page));
      offers = own.slice((page - 1) * SHOP_PAGE, page * SHOP_PAGE).map(g => [g, g.slot, cfg.stones.perSoul]);
    } else { page = 1; offers = cfg.stones.types.map(a => [{ a, q: CAM }, 1, cfg.stones.price]); }
    send(ws, 2805, w => { w.i32(tab).i32(pages).i32(page).i32(offers.length); for (const o of offers) writeOffer(w, ...o); w.i32(s.stone); });
  }
  function toStone(ws, id, slot) {
    const s = init(ws.role), g = inBag(slot) ? at(s, slot) : null;
    if (!g || g.q !== CAM || g.lock || idOf(g) !== id) return false;
    drop(s, g); s.stone += cfg.stones.perSoul;
    save(); cell(ws, slot);
    return true;
  }
  function toGem(ws, id) {
    const s = init(ws.role), g = byId.get(id);
    if (!g || g.q !== CAM || !cfg.stones.types.includes(g.a)) return false;
    if (s.stone < cfg.stones.price) return no(ws, 'Chiến Hồn thạch không đủ, không thể đổi !');
    if (!store(ws, g)) return false;
    s.stone -= cfg.stones.price; save();
    return true;
  }
  const used = (s, row) => {
    const u = s.buys[row.row] || {}, t = now();
    return { day: dayOf(t), week: weekOf(t), dayUsed: u.day === dayOf(t) ? u.dayUsed : 0, weekUsed: u.week === weekOf(t) ? u.weekUsed : 0 };
  };
  function pointShop(ws) {
    const s = init(ws.role), rows = cfg.pointShop.rows;
    send(ws, 2808, w => {
      w.i32(s.point).u8(rows.length);
      for (const row of rows) {
        const u = used(s, row), gems = row.types.map(a => ({ a, q: row.quality }));
        w.i32(row.row).i32(idOf(gems[0])).str(row.name).i32(0).i32(1).i32(row.cost).i32(row.day).i32(u.dayUsed).i32(row.week).i32(u.weekUsed)
          .u8(1).u8(row.quality).u8(gems.length);
        for (const g of gems) w.i32(idOf(g)).str(nameOf(g)).u8(g.q).str(descOf(g));
      }
    });
  }
  function pointBuy(ws, rowId, id) {
    const s = init(ws.role), row = cfg.pointShop.rows.find(x => x.row === rowId), g = byId.get(id);
    if (!row || !g || g.q !== row.quality || !row.types.includes(g.a)) return false;
    const u = used(s, row);
    if ((row.day && u.dayUsed >= row.day) || (row.week && u.weekUsed >= row.week)) return no(ws, 'Đã hết lượt đổi.');
    if (s.point < row.cost) return no(ws, `Không đủ tích điểm (cần ${row.cost}).`);
    if (!store(ws, g)) return false;
    s.point -= row.cost; u.dayUsed++; u.weekUsed++; s.buys[row.row] = u;
    save();
    return true;
  }
  function exchangePoint(ws) {
    if (pointWindow) return pointShop(ws);
    const row = cfg.pointShop.rows.find(x => x.row === cfg.pointShop.legacyRow);
    const g = { a: row.types[Math.min(row.types.length - 1, Math.floor(random() * row.types.length))], q: row.quality };
    if (pointBuy(ws, row.row, idOf(g))) { notice(ws, `Đổi ${row.cost} tích điểm, nhận được [${nameOf(g)}].`); purse(ws); }
  }

  // Double click on one of the three items in the bag (the caller drops an emptied stack and sends the bag).
  function use(ws, item) {
    const { card: cardId, borrow, stone } = cfg.use;
    if (![cardId, borrow, stone].includes(item.id)) return false;
    if (item.id === borrow) { panel(ws); return true; }
    if (item.id === cardId) {
      const g = orange();
      if (!store(ws, g)) return true;
      notice(ws, `Nhận được [${nameOf(g)}].`);
    } else { init(ws.role).stone++; notice(ws, `Nhận được 1 ${itemName(stone)}.`); }
    item.count--; save();
    return true;
  }

  function handle(ws, id, b) {
    if (id === 261) return bagMove(ws, b);
    if (id !== 2818 && SIZES[id] === undefined) return false;
    if (id === 2818 ? b.length !== 4 && b.length !== 8 : b.length !== SIZES[id]) throw Error('chien hon length');
    if (!ws.ready) return true;
    switch (id) {
      case 2790: devourAll(ws); break;
      case 2791: {
        const g = isCell(b.readInt16BE(0)) && at(init(ws.role), b.readInt16BE(0));
        if (g) { if (b[2]) g.lock = 1; else delete g.lock; save(); cell(ws, g.slot); }
        break;
      }
      case 2792: info(ws, b.readInt32BE(0), b[4]); break;
      case 2793: result(ws, 2784, inlay(ws, b[0], b[1], b.readInt16BE(2))); break;
      case 2794: result(ws, 2785, move(ws, b[0], b[1], b[2])); break;
      case 2795: result(ws, 2786, remove(ws, b[0], b[1], b.readInt16BE(2))); break;
      case 2810: panel(ws); break;
      case 2811: pickUp(ws, b.readInt32BE(0)); break;
      case 2812: sell(ws, b.readInt32BE(0)); break;
      case 2813: click(ws, b[0], b[1] === 1); break;
      case 2814: auto(ws, b[0] === 1); break;
      case 2815: exchangePoint(ws); break;
      case 2816: chieuHon(ws); break;
      case 2817: card(ws); break;
      case 2818: { const tab = b.readInt32BE(0); if (tab === 0 || tab === 1) shopList(ws, tab, b.length === 8 ? b.readInt32BE(4) : 1); break; }
      case 2819: result(ws, 2806, toStone(ws, b.readInt32BE(0), b.readInt32BE(4))); break;
      case 2820: result(ws, 2807, toGem(ws, b.readInt32BE(0))); break;
      case 2821: if (pointBuy(ws, b.readInt32BE(0), b.readInt32BE(4))) pointShop(ws); break;
    }
    return true;
  }
  return { init, login: bag, handle, use, holesOf, panel };
};
const itemName = id => cfg.items.find(d => d.id === id).name;
// Build 29ee050459b0 is the first with the Đổi tích điểm window (S2808 / C2821).
function hasPointWindow() { const build = require('../client-build.cjs'); return build.BUILD !== build.BASE_BUILD; }

Object.assign(module.exports, { packets: { sizes: SIZES }, cfg, items: cfg.items, add, extra, marked, levelOf, valueOf, idOf, need, eats, FIRST, DEVOUR });
