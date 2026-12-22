// Trò Quả Thông (Sóc Báu) and Thiên Chùy Bách Luyện (hammers): the client's "twitchgift" module
// (main.js `name: "twitchgift"`, panels chunk-2STCAOLI, decoders chunk-I7TJOWW2).
//
// Opening (C260 use on the item, answered here before inventory.cjs sees it):
//   Thông Lam/Lục/Tím 3100/3200/3300 -> S1308 i32 box   (squirrel panel)
//   Thông Vàng 3011-3015             -> S1305 i32 box   (gold panel)
//   Chùy 3003-3006                   -> S1308 i32 hammer (hammer panel)
// Squirrel / gold panel:
//   C1113 friend ()            -> S1304 i32 points, u8 5, i16 x5 gold nuts claimable per threshold
//   C1108 open (i32 box)       -> S1300 u8 panel, u8 flag (0 new, 1 unclaimed prize), u8 n, n x award,
//                                 award hit, i32 box. The server picks the hit; the client only spins.
//   C1110 take (i32 box, u8)   -> prize into the bag, S1302 i32 box (clear), S1303 i32 box (next round)
//   C1112 check ()             -> S1306 i32 box with an untaken prize (0: none)
//   C1114 claim ()             -> the gold nuts whose friendship threshold is reached go into the bag
//   award: i32 id, i32 pos, u8 quality, i16 count, u8 hot, u8 stars, u8 nOpt (u8 type, i32 val)*, u8 bind
// Hammer panel:
//   C1116 open (i32 hammer)                          -> S1310 u8 status (1 ready, 0 no hammer)
//   C1117 preview (i16 slot, i32 equip, u8 op, i32 hammer) -> S1311 i16 rate %, str text
//   C1118 forge (same body)                          -> S1312 u8 accepted [, u8 win, i16 slot]
//   op 0 raises the enhancement stars, op 1 raises every additional attribute.
//
// Sourced from the client: the nut and hammer ids, friendship per nut (1/2/3), the thresholds 100/300/
// 600/1000/1500 for the five gold nuts, the daily reset at 24:00, the item texts (Thông Lam: equipment up
// to 5 stars, book fragments, Thần Ngưu; Lục: 7 stars, Thần Lang; Tím: 10 stars, complete books, Thần Hổ;
// each gold nut's 16 pills / books / gems / full-star equipment), and the hammer rules text: success
// gives +1 star; a failure below 10 stars loses a star, from 10 stars it loses nothing; attributes only go
// up and a failure costs just the hammer.
// LOCAL (the original prize tables and rates were never captured): the prize pools and their weights
// below, the forge success rates, the +10% attribute step and its cap.
const { reader } = require('./economy-wire.cjs');
const equipUpgrade = require('./equip-upgrade.cjs');

const NUTS = { 3100: 1, 3200: 2, 3300: 3 };        // friendship per nut
const GOLD = [3011, 3012, 3013, 3014, 3015];
const THRESHOLDS = [100, 300, 600, 1000, 1500];
const HAMMERS = [3003, 3004, 3005, 3006];
const STAR_RATE = { 3003: 40, 3004: 55, 3005: 70, 3006: 85 }; // % at 0 stars, -5 per star, min 5
const OPT_RATE = { 3003: 30, 3004: 45, 3005: 60, 3006: 75 };
const OPT_CAP = 5;                                  // attributes stop at 5x the item's own maximum
const day = t => { const d = new Date(t); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };

module.exports = function twitchgift({ send, save, inventory, defs, now = Date.now, random = Math.random }) {
  const notice = (ws, text) => send(ws, 112, w => w.u8(1).str(text));
  const byId = new Map(defs.map(d => [d.id, d]));
  const bagSlots = r => (r.inventory?.slots || []).filter(it => it.slot >= 100);
  const bagCount = (r, id) => bagSlots(r).filter(it => it.id === id).reduce((n, it) => n + it.count, 0);
  function spend(r, id) {
    const it = bagSlots(r).find(it => it.id === id && it.count > 0);
    return !!it && !!inventory.take(r, [{ slot: it.slot, id, count: 1 }]);
  }
  const pickN = (list, n) => { const a = list.slice(), out = []; while (a.length && out.length < n) out.push(a.splice(Math.floor(random() * a.length), 1)[0]); return out; };
  const has = id => byId.has(id);

  // ---- Prize pools (LOCAL) ------------------------------------------------------------------------
  function equipment(r, n, minStars, maxStars, weapons = 0) {
    const lv = r.level || 1, party = r.party || 0;
    // Ordinary equipment only: special editions carry a parenthesised tag (VIP, local, Thần Khí, ...).
    // icon 0: two fashion pieces without art (7500141, 7500142) would be blank cells.
    const fits = d => d.kind === 2 && d.icon > 0 && equipUpgrade.wearable({ id: d.id }) && (!d.party || d.party === party) && !/[()]/.test(d.name) &&
      (d.limitGrade || 1) <= lv && (d.limitGrade || 1) >= Math.max(1, lv - 30) && d.stack === 1;
    let pool = defs.filter(fits);
    if (!pool.length) pool = defs.filter(d => d.kind === 2 && d.icon > 0 && equipUpgrade.wearable({ id: d.id }) && !/[()]/.test(d.name) && (d.limitGrade || 1) <= Math.max(lv, 10));
    const weapon = d => d.position <= 2 && (d.attack || 0) > 0;
    const weaponPool = pool.filter(weapon);
    const chosen = [...pickN(weaponPool, weapons), ...pickN(pool.filter(d => !weapon(d)), n - Math.min(weapons, weaponPool.length))];
    return chosen.map(d => ({ id: d.id, count: 1, stars: minStars + Math.floor(random() * (maxStars - minStars + 1)), weight: 1 }));
  }
  const items = (ids, count, weight) => ids.filter(has).map(id => ({ id, count, stars: 0, weight }));
  function books(r, n) {
    const party = r.party || 0, lv = r.level || 1;
    // The sect's own books, the common skill books (52xxx-53xxx) and the formation books (56xxx, "trận pháp").
    const book = d => d.kind === 5 && (d.party === party || (!d.party && ((d.id >= 52001 && d.id <= 53999) || (d.id >= 56001 && d.id <= 56999))));
    return pickN(defs.filter(d => book(d) && (d.limitGrade || 1) <= lv + 20), n).map(d => ({ id: d.id, count: 1, stars: 0, weight: 2 }));
  }
  function pool(r, box) {
    const max = equipUpgrade.cfg.strengthen.maxLevel;
    switch (box) {
      case 3100: return [...equipment(r, 4, 3, 5), ...items([2001, 2002], 2, 6), ...items([9227, 9228, 9260, 9261], 1, 5),
        ...items([2010], 2, 6), ...items([1011], 1, 4), ...items([12312], 1, 1)];
      case 3200: return [...equipment(r, 5, 3, 7), ...items([2002, 2003], 2, 6), ...items([9227, 9228, 9260, 9261], 2, 5),
        ...items([2013], 1, 4), ...items([12411], 1, 1)];
      case 3300: return [...equipment(r, 6, 5, 10), ...books(r, 3), ...items([2003, 2004], 2, 5), ...items([1011], 2, 4),
        ...items([12412], 1, 1)];
      case 3011: return [...items([2001, 2002, 2003, 2004, 2005], 2, 4), ...items([2006], 1, 1).flatMap(x => Array(8).fill(x))];
      case 3012: return [...items([2009, 2010, 2082], 2, 4), ...items([2013], 1, 1).flatMap(x => Array(8).fill(x))];
      case 3013: return books(r, 16);
      case 3014: return defs.filter(d => d.kind === 6 && d.id >= 6101 && d.id <= 6706).map(d => ({ id: d.id, count: 1, stars: 0, weight: 68 - Math.floor(d.id / 100) }));  // loại 1 weight 7 ... loại 7 weight 1
      case 3015: return equipment(r, 16, max, max, 4);
    }
    return [];
  }
  function roll(r, box) {
    let all = pool(r, box);
    if (!all.length) return null;
    if (all.length > 16) all = pickN(all, 16);
    const awards = [];
    while (awards.length < 16) awards.push(...all.slice(0, 16 - awards.length));
    awards.forEach((a, i) => { awards[i] = { ...a, pos: i + 1 }; });
    let t = random() * awards.reduce((s, a) => s + a.weight, 0), hit = awards[awards.length - 1];
    for (const a of awards) { t -= a.weight; if (t < 0) { hit = a; break; } }
    return { box, awards, hit };
  }
  function writeAward(w, a) {
    w.i32(a.id).i32(a.pos).u8(byId.get(a.id)?.quality || 0).i16(a.count).u8(0).u8(a.stars || 0).u8(0).u8(0);
  }

  // ---- Squirrel / gold ------------------------------------------------------------------------
  function state(r) {
    const s = r.squirrel ||= { day: day(now()), points: 0, claimed: [] };
    if (s.day !== day(now())) { s.day = day(now()); s.points = 0; s.claimed = []; }
    return s;
  }
  const claimable = s => THRESHOLDS.map((t, i) => (s.points >= t && !s.claimed.includes(i) ? 1 : 0));
  function friend(ws) {
    const s = state(ws.role), c = claimable(s);
    send(ws, 1304, w => { w.i32(s.points).u8(c.length); for (const n of c) w.i16(n); });
  }
  // Both skins draw a prize cell only from a definition (S240) the client already holds, and neither ever
  // asks for a missing one, so the definitions go out before every S1300 that shows prizes.
  const known = (ws, awards) => inventory.held?.(ws, awards);
  function open(ws, box) {
    const r = ws.role;
    if (!NUTS[box] && !GOLD.includes(box)) return;
    const pending = r.squirrelPrize;
    if (pending) {
      // An untaken prize is shown again (flag 1) before another nut can be spent.
      known(ws, [pending.hit]);
      send(ws, 1300, w => { w.u8(1).u8(1).u8(0); writeAward(w, pending.hit); w.i32(pending.box); });
      return;
    }
    if (!bagCount(r, box)) return notice(ws, `Trong túi không có ${byId.get(box)?.name || 'Thông'}.`);
    const round = roll(r, box);
    if (!round) return notice(ws, 'Hiện chưa có báu vật phù hợp.');
    if (!spend(r, box)) return;
    if (NUTS[box]) state(r).points = Math.min(9999, state(r).points + NUTS[box]);
    r.squirrelPrize = { box, hit: round.hit };
    save();
    inventory.snapshot(ws);
    known(ws, round.awards);
    send(ws, 1300, w => { w.u8(1).u8(0).u8(round.awards.length); for (const a of round.awards) writeAward(w, a); writeAward(w, round.hit); w.i32(box); });
    if (NUTS[box]) friend(ws);
  }
  function take(ws, box) {
    const r = ws.role, p = r.squirrelPrize;
    if (!p || p.box !== box) return;
    const it = { id: p.hit.id, count: p.hit.count };
    if (p.hit.stars) it.stars = Array(p.hit.stars).fill(1);
    if (!inventory.receive(r, [it])) return notice(ws, 'Túi đồ đã đầy, hãy chừa ít nhất 1 ô trống để nhận thưởng.');
    delete r.squirrelPrize;
    save();
    inventory.snapshot(ws);
    notice(ws, `Nhận được ${byId.get(it.id)?.name || 'vật phẩm'}${p.hit.stars ? ` (${p.hit.stars} sao)` : ''} x${it.count}.`);
    send(ws, 1302, w => w.i32(box));
    send(ws, 1303, w => w.i32(box));
  }
  function claimGold(ws) {
    const r = ws.role, s = state(r), c = claimable(s);
    const ids = GOLD.filter((_, i) => c[i]);
    if (!ids.length) return notice(ws, 'Độ hảo hữu chưa đủ để nhận Thông Vàng.');
    if (!inventory.receive(r, ids.map(id => ({ id, count: 1 })))) return notice(ws, 'Túi đồ đã đầy.');
    c.forEach((n, i) => { if (n) s.claimed.push(i); });
    save();
    inventory.snapshot(ws);
    notice(ws, `Nhận được ${ids.map(id => byId.get(id)?.name).join(', ')}.`);
    friend(ws);
  }

  // ---- Hammers ------------------------------------------------------------------------------
  function equipAt(r, slot, id) {
    const it = (r.inventory?.slots || []).find(it => it.slot === slot && it.id === id);
    return it && slot >= 100 && equipUpgrade.wearable(it) ? it : null;
  }
  function rate(it, op, hammer) {
    if (op === 0) {
      const stars = equipUpgrade.starLevel(it);
      if (stars >= equipUpgrade.cfg.strengthen.maxLevel) return { rate: 0, text: 'Trang bị đã đạt số sao tối đa.' };
      return { rate: Math.max(5, STAR_RATE[hammer] - stars * 5), text: '' };
    }
    if (!it.opts?.length) return { rate: 0, text: 'Trang bị không có thuộc tính cộng thêm.' };
    const d = byId.get(it.id);
    if (it.opts.every(o => o.val >= cap(d, o))) return { rate: 0, text: 'Thuộc tính cộng thêm đã đạt tối đa.' };
    return { rate: OPT_RATE[hammer], text: '' };
  }
  const cap = (d, o) => OPT_CAP * Math.max(o.base || 0, d?.optMax?.[equipUpgrade.TYPE_MAX_INDEX[o.type]] || 0, 1);
  function forgeBody(b) {
    const q = reader(b, 0, 'hammer');
    const body = { slot: q.i16(), id: q.i32(), op: q.u8(), hammer: q.i32() };
    q.end();
    return body;
  }
  function preview(ws, { slot, id, op, hammer }) {
    const r = ws.role, it = equipAt(r, slot, id);
    const res = !it || !HAMMERS.includes(hammer) || (op !== 0 && op !== 1) ? { rate: 0, text: '' } : rate(it, op, hammer);
    if (res.text) notice(ws, res.text);
    send(ws, 1311, w => w.i16(res.rate).str(res.text));
  }
  function forge(ws, { slot, id, op, hammer }) {
    const r = ws.role, it = equipAt(r, slot, id);
    const refuse = text => { if (text) notice(ws, text); send(ws, 1312, w => w.u8(0)); };
    if (!it || !HAMMERS.includes(hammer) || (op !== 0 && op !== 1)) return refuse('');
    const res = rate(it, op, hammer);
    if (res.rate <= 0) return refuse(res.text);
    if (!spend(r, hammer)) return refuse(`Trong túi không còn ${byId.get(hammer)?.name || 'Chùy'}.`);
    const win = random() * 100 < res.rate;
    if (op === 0) {
      const stars = equipUpgrade.starLevel(it);
      if (win) equipUpgrade.setStars(it, stars + 1);
      else if (stars > 0 && stars < 10) equipUpgrade.setStars(it, stars - 1);
    } else if (win) {
      const d = byId.get(it.id);
      for (const o of it.opts) { o.base ??= o.val; o.val = Math.min(cap(d, o), o.val + Math.max(1, Math.round(o.val * 0.1))); }
    }
    save();
    inventory.snapshot(ws);
    notice(ws, win ? (op === 0 ? `Rèn thành công, trang bị đạt ${equipUpgrade.starLevel(it)} sao.` : 'Rèn thành công, thuộc tính cộng thêm tăng lên.')
      : (op === 0 && equipUpgrade.starLevel(it) < 10 ? 'Rèn thất bại, trang bị bị giảm sao.' : 'Rèn thất bại.'));
    send(ws, 1312, w => { w.u8(1).u8(win ? 1 : 0); if (win) w.i16(slot); });
  }

  // ---- Dispatch ------------------------------------------------------------------------------
  function handle(ws, id, b) {
    const r = ws.role;
    if (id === 260) {
      if (b.length !== 10) return false;
      const item = b.readInt32BE(0), slot = b.readInt16BE(4);
      if (!NUTS[item] && !GOLD.includes(item) && !HAMMERS.includes(item)) return false;
      if (!ws.ready || !(r.inventory?.slots || []).some(it => it.slot === slot && it.id === item)) return true;
      if (GOLD.includes(item)) send(ws, 1305, w => w.i32(item));
      else send(ws, 1308, w => w.i32(item));
      return true;
    }
    if (![1108, 1110, 1112, 1113, 1114, 1116, 1117, 1118].includes(id)) return false;
    if (!ws.ready || !r) return true;
    if (id === 1112) { if (b.length) throw Error('1112 length'); send(ws, 1306, w => w.i32(r.squirrelPrize?.box || 0)); return true; }
    if (id === 1113) { if (b.length) throw Error('1113 length'); friend(ws); return true; }
    if (id === 1114) { if (b.length) throw Error('1114 length'); claimGold(ws); return true; }
    if (id === 1108 || id === 1116) {
      if (b.length !== 4) throw Error(id + ' length');
      const box = b.readInt32BE(0);
      if (id === 1108) open(ws, box);
      else {
        const ok = HAMMERS.includes(box) && bagCount(r, box) > 0;
        if (!ok) notice(ws, `Trong túi không có ${byId.get(box)?.name || 'Chùy'}.`);
        send(ws, 1310, w => w.u8(ok ? 1 : 0));
      }
      return true;
    }
    if (id === 1110) {
      if (b.length !== 5) throw Error('1110 length');
      take(ws, b.readInt32BE(0));
      return true;
    }
    const body = forgeBody(b);
    if (id === 1117) preview(ws, body); else forge(ws, body);
    return true;
  }
  return { handle };
};
module.exports.THRESHOLDS = THRESHOLDS;
