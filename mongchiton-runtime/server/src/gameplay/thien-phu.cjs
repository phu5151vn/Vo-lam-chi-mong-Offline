// Thiên Phú (talents): đoán mệnh, khảm, quên, hoán tỉnh, hợp mảnh. Client build 29ee050459b0 only; the default
// build never sends these packets. Panel and readers: chunk-ETJ6J24R.js; sends: plugin `thienphu` in main.js.
//   C 58251 View, 58253 Refresh, 58255 Guess, 58259 Claim, 58301 InlayView: empty
//   C 58303 Forget: u8 cell            C 58305 Wake: u8 cell, u8 pay (1 Hoán Tinh, 0 đồng + chân khí)
//   C 58307 Inlay:  u8 0, i32 item, i16 bag slot, u8 cell   |   u8 1, u8 from, u8 to
//   C 58325 Fuse:   u8 n, n x i32 item
//   S 58252 Info:   u8 flags (1 open, 4 a talent waits), i32 free guesses, i32 Nghịch Lân, i32 free refreshes,
//                   i32 refresh price, i32 waiting talent, u8 its wheel cell, u8 n x (i32 id, u8 hot) the wheel,
//                   i64 hp, mp, pp, atk, crit, def, dodge, i32 mp %, i32 pp %, i32 Võ Thần count, i64 võ công tiers
//   S 58256 Guess:  u8 wheel cell, i32 unused
//   S 58302 Inlay:  i32 Hoán Tinh id, i32 held, u8 40 x (u8 hệ, i32 id, u8 state, i64 value, u32 seconds left,
//                   i32 wake đồng, i32 wake chân khí, i32 tiers); state 0 empty, 1 active, 2 sunk (needs a wake)
//   S 58328 Fuse:   u8 ok, i32 unused
// The client declares 58260 and 58304 without a handler; they are never sent. A talent is a bag item: Claim
// grants it, Inlay takes it out of the bag, Forget destroys it. docs/PROTOCOL-THIEN-PHU.md.
const rules = require('../../data/thien-phu.json');

const C_VIEW = 58251, C_REFRESH = 58253, C_GUESS = 58255, C_CLAIM = 58259, C_INLAYVIEW = 58301,
  C_FORGET = 58303, C_WAKE = 58305, C_INLAY = 58307, C_FUSE = 58325;
const S_INFO = 58252, S_GUESS = 58256, S_INLAY = 58302, S_FUSE = 58328;
const OPEN = 1, WAITING = 4, ACTIVE = 1, SUNK = 2, DAY = 86400000;
const KEY = { 1: 'atk', 2: 'def', 3: 'crit', 4: 'dodge', 5: 'hp', 6: 'pp', 7: 'mp' };
const packets = {
  C_VIEW, C_REFRESH, C_GUESS, C_CLAIM, C_INLAYVIEW, C_FORGET, C_WAKE, C_INLAY, C_FUSE, S_INFO, S_GUESS, S_INLAY, S_FUSE,
  sizes: { [C_VIEW]: 0, [C_REFRESH]: 0, [C_GUESS]: 0, [C_CLAIM]: 0, [C_INLAYVIEW]: 0, [C_FORGET]: 1, [C_WAKE]: 2 },
};

const { permBase, tempBase, heOrder, loaiPerHe } = rules;
function talentId(he, loai, perm) {
  const i = heOrder.indexOf(he);
  return i < 0 ? 0 : (perm ? permBase : tempBase) + i * loaiPerHe + loai - 1;
}
// { he, loai, perm, add, pct, tier } of a talent item, null for any other id. loai 0: a Võ Thần talent.
function talentInfo(id) {
  const best = rules.best[id];
  if (best) return { he: best.he, loai: 0, perm: true, add: best.add || 0, pct: best.pct || 0, tier: best.tier };
  const span = heOrder.length * loaiPerHe, perm = id >= permBase && id < permBase + span;
  if (!perm && !(id >= tempBase && id < tempBase + span)) return null;
  const off = id - (perm ? permBase : tempBase), he = heOrder[Math.floor(off / loaiPerHe)], loai = (off % loaiPerHe) + 1;
  return { he, loai, perm, add: rules.value[KEY[he]] * rules.loaiFactor[loai - 1], pct: 0, tier: 0 };
}
// Definitions of the 140 plain talents (the seven Võ Thần ones are in the item catalog).
const items = [true, false].flatMap(perm => heOrder.flatMap(he => rules.loaiFactor.map((_, i) => {
  const id = talentId(he, i + 1, perm), t = talentInfo(id), name = { atk: 'tấn công', def: 'phòng thủ', crit: 'bạo kích', dodge: 'né tránh', hp: 'sinh lực', pp: 'thể lực', mp: 'nội lực' }[KEY[he]];
  return { id, name: `${rules.short[he]}-Thiên Phú loại ${i + 1}${perm ? ' (Vĩnh Viễn)' : ''}`, kind: 6, stack: 1, flags: 9, limitGrade: 0,
    desc: `Khảm trong giao diện [Thiên phú], ${name} +${t.add}.${perm ? '' : ` Sau ${rules.limitedDays} ngày sẽ chìm lắng, cần hoán tỉnh.`}`,
    icon: rules.icons[he][0], iconBig: rules.icons[he][1], drugType: 0, value: 0, buyPrice: 0, salePrice: 0 };
})));

const today = () => Math.floor((Date.now() + 7 * 3600000) / DAY); // UTC+7
function init(r) {
  const t = r.thienphu ||= {};
  if (!Array.isArray(t.cells)) {
    // Up to the first playable version the talents were a plain list.
    const old = (Array.isArray(t.talents) ? t.talents : []).map(v => v.id).filter(talentInfo);
    t.cells = Array(rules.cells.length).fill(null);
    for (const id of old) { const at = t.cells.findIndex((c, i) => !c && rules.cells[i] === talentInfo(id).he); if (at >= 0) t.cells[at] = entry(id); }
    t.open = !!t.open || old.length > 0;
    for (const key of ['talents', 'inlay', 'curHe', 'pending']) delete t[key];
  }
  if (t.free?.day !== today()) t.free = { day: today(), guess: rules.free.guess, refresh: rules.free.refresh };
  return t;
}
function entry(id) { return talentInfo(id).perm ? { id } : { id, until: Date.now() + rules.limitedDays * DAY }; }
const sunk = c => !!c.until && c.until <= Date.now();

function totals(r) {
  const s = { atk: 0, def: 0, crit: 0, dodge: 0, hp: 0, pp: 0, mp: 0, pctMp: 0, pctPp: 0, best: 0, tier: 0 };
  for (const c of r?.thienphu?.cells || []) {
    const t = c && !sunk(c) && talentInfo(c.id);
    if (!t) continue;
    s[KEY[t.he]] += t.add; s.tier += t.tier;
    if (!t.loai) s.best++;
    if (t.pct) s[t.he === 7 ? 'pctMp' : 'pctPp'] += t.pct;
  }
  return s;
}
// [atk,def,crit,dodge,hp,mp,pp] for gameplay.stats(); the two percentages and the võ công tiers apart.
function add(r) { const s = totals(r); return [s.atk, s.def, s.crit, s.dodge, s.hp, s.mp, s.pp]; }
function percent(r) { const { pctMp, pctPp } = totals(r); return { mp: 1 + pctMp / 100, pp: 1 + pctPp / 100 }; }
function skillBonus(r) { return r?.thienphu?.cells ? totals(r).tier : 0; }

const inBag = r => (r.inventory?.slots || []).filter(it => it.slot >= 100 && it.count > 0);
const count = (r, id) => inBag(r).reduce((n, it) => n + (it.id === id ? it.count : 0), 0);
function take(r, id) {
  const it = inBag(r).find(v => v.id === id);
  if (!it) return false;
  if (--it.count <= 0) r.inventory.slots.splice(r.inventory.slots.indexOf(it), 1);
  return true;
}
const i64 = (w, v) => w.num('writeBigInt64BE', 8, BigInt(Math.trunc(v || 0)));

// `grant(r, id, n)` puts an item in the bag (false: no room); `onChange(ws)` re-sends bag, stats and money.
module.exports = function createThienPhu({ send, save = () => {}, grant = () => false, held = () => {}, onChange = () => {}, random = () => Math.random() }) {
  const notice = (ws, text) => send(ws, 112, w => w.u8(1).str(text));
  const changed = ws => { save(); onChange(ws); };

  function draw() {
    const { loaiWeights, permChance } = rules.wheel;
    let left = random() * loaiWeights.reduce((a, b) => a + b, 0), loai = 0;
    while (loai < loaiWeights.length - 1 && (left -= loaiWeights[loai]) >= 0) loai++;
    return talentId(heOrder[Math.floor(random() * heOrder.length)], loai + 1, random() * 10000 < permChance);
  }
  function wheel(t) { if (t.open && t.wheel?.length !== rules.wheel.size) t.wheel = Array.from({ length: rules.wheel.size }, draw); return t.wheel || []; }

  function info(ws) {
    const r = ws.role, t = init(r), s = totals(r), list = wheel(t);
    held(ws, [...list, t.wait?.id].filter(Boolean).map(id => ({ id })));
    send(ws, S_INFO, w => {
      w.u8((t.open ? OPEN : 0) | (t.wait ? WAITING : 0));
      w.i32(t.free.guess).i32(count(r, rules.use.guess)).i32(t.free.refresh).i32(rules.wheel.refreshTpoint).i32(t.wait?.id || 0).u8(t.wait?.cell || 0);
      w.u8(list.length); for (const id of list) w.i32(id).u8(talentInfo(id).perm ? 1 : 0);
      for (const key of ['hp', 'mp', 'pp', 'atk', 'crit', 'def', 'dodge']) i64(w, s[key]);
      w.i32(s.pctMp).i32(s.pctPp).i32(s.best); i64(w, s.tier);
    });
  }
  function wakePrice(id) { const loai = talentInfo(id).loai || loaiPerHe; return { copper: rules.wake.copper * loai, zhenqi: rules.wake.zhenqi * loai }; }
  function inlayState(ws) {
    const r = ws.role, t = init(r);
    held(ws, t.cells.filter(Boolean));
    send(ws, S_INLAY, w => {
      w.i32(rules.use.wake).i32(count(r, rules.use.wake)).u8(t.cells.length);
      t.cells.forEach((c, i) => {
        w.u8(rules.cells[i]).i32(c?.id || 0).u8(!c ? 0 : sunk(c) ? SUNK : ACTIVE);
        const d = c && talentInfo(c.id), price = c && wakePrice(c.id);
        i64(w, d?.add); w.u32(c?.until ? Math.max(0, Math.ceil((c.until - Date.now()) / 1000)) : 0).i32(price?.copper || 0).i32(price?.zhenqi || 0).i32(d?.tier || 0);
      });
    });
  }

  function refresh(ws, t) {
    if (t.free.refresh > 0) t.free.refresh--;
    else {
      const wallet = ws.role.wallet || {};
      if (!((wallet.gold || 0) >= rules.wheel.refreshTpoint)) return notice(ws, `Cần ${rules.wheel.refreshTpoint} TPoint để làm mới.`);
      wallet.gold -= rules.wheel.refreshTpoint;
    }
    t.wheel = null; wheel(t); changed(ws);
  }
  function guess(ws, t) {
    if (t.wait) return notice(ws, 'Hãy nhận thiên phú vừa đoán trước.');
    if (t.free.guess > 0) t.free.guess--;
    else if (!take(ws.role, rules.use.guess)) return notice(ws, 'Hết lượt miễn phí, cần 1 Nghịch Lân để đoán mệnh.');
    const cell = Math.floor(random() * wheel(t).length);
    t.wait = { id: t.wheel[cell], cell };
    changed(ws);
    send(ws, S_GUESS, w => w.u8(cell).i32(0));
  }
  function claim(ws, t) {
    if (!t.wait) return;
    if (!grant(ws.role, t.wait.id, 1)) return notice(ws, 'Túi đồ đã đầy.');
    if (t.wheel) t.wheel[t.wait.cell] = draw();
    delete t.wait; changed(ws);
  }
  function inlay(ws, t, id, slot, cell) {
    const d = talentInfo(id), it = inBag(ws.role).find(v => v.slot === slot && v.id === id);
    if (!d || !it || cell >= t.cells.length) return;
    if (t.cells[cell]) return notice(ws, 'Ô này đã khảm Thiên Phú.');
    if (d.he !== rules.cells[cell]) return notice(ws, `Ô này chỉ nhận Thiên Phú ${rules.short[rules.cells[cell]]}.`);
    ws.role.inventory.slots.splice(ws.role.inventory.slots.indexOf(it), 1);
    t.cells[cell] = entry(id); changed(ws);
  }
  function move(ws, t, from, to) {
    if (from === to || !t.cells[from] || to >= t.cells.length || rules.cells[from] !== rules.cells[to]) return;
    [t.cells[from], t.cells[to]] = [t.cells[to], t.cells[from]]; save();
  }
  function wake(ws, t, cell, byItem) {
    const c = t.cells[cell], r = ws.role;
    if (!c || !sunk(c)) return notice(ws, 'Thiên Phú này không cần hoán tỉnh.');
    if (byItem) { if (!take(r, rules.use.wake)) return notice(ws, 'Không có Hoán Tinh.'); }
    else {
      const price = wakePrice(c.id);
      if ((r.copper || 0) < price.copper || (r.zhenqi?.now || 0) < price.zhenqi) return notice(ws, 'Không đủ Đồng hoặc Chân khí.');
      r.copper -= price.copper; r.zhenqi.now -= price.zhenqi;
    }
    c.until = Date.now() + rules.limitedDays * DAY; changed(ws);
  }
  function fuse(ws, ids) {
    const r = ws.role, list = ids.map(talentInfo), [a] = list;
    const ok = ids.length === rules.fuse.need && list.every(d => d && d.loai && d.he === a.he && d.loai === a.loai) && a.loai < loaiPerHe
      && [...new Set(ids)].every(id => count(r, id) >= ids.filter(v => v === id).length);
    if (!ok) return false;
    for (const id of ids) take(r, id);
    grant(r, talentId(a.he, a.loai + 1, list.every(d => d.perm)), 1); // the three left room for it
    changed(ws);
    return true;
  }

  // Double click on Ngưng Tụ Đơn (the caller drops an emptied stack and sends the bag).
  function use(ws, item) {
    if (item.id !== rules.use.open) return false;
    const t = init(ws.role);
    if (t.open) { notice(ws, 'Thiên Phú đã mở.'); return true; }
    t.open = true; item.count--; save();
    notice(ws, 'Đã mở hệ thống Thiên Phú.'); info(ws);
    return true;
  }

  function handle(ws, id, b) {
    const size = packets.sizes[id];
    if (size === undefined && id !== C_INLAY && id !== C_FUSE) return false;
    if (size !== undefined ? b.length !== size : id === C_FUSE ? b.length !== 1 + b[0] * 4 : !(b[0] === 0 && b.length === 8 || b[0] === 1 && b.length === 3)) throw Error('thien phu length');
    if (!ws.ready) return true;
    const t = init(ws.role);
    if (id === C_VIEW) { info(ws); return true; }
    if (!t.open) { if (id !== C_INLAYVIEW) info(ws); return true; }
    switch (id) {
      case C_REFRESH: refresh(ws, t); info(ws); break;
      case C_GUESS: guess(ws, t); info(ws); break;
      case C_CLAIM: claim(ws, t); info(ws); break;
      case C_INLAYVIEW: inlayState(ws); break;
      case C_FORGET: if (t.cells[b[0]]) { t.cells[b[0]] = null; changed(ws); } inlayState(ws); info(ws); break;
      case C_WAKE: wake(ws, t, b[0], b[1] === 1); inlayState(ws); info(ws); break;
      case C_INLAY: if (b[0] === 0) inlay(ws, t, b.readInt32BE(1), b.readInt16BE(5), b[7]); else move(ws, t, b[1], b[2]); inlayState(ws); info(ws); break;
      case C_FUSE: { const ok = fuse(ws, Array.from({ length: b[0] }, (_, i) => b.readInt32BE(1 + i * 4))); send(ws, S_FUSE, w => w.u8(ok ? 1 : 0).i32(0)); break; }
    }
    return true;
  }
  // The guide of the panel needs to know at login whether it is open; silent for a role that never opened it.
  function login(ws) { if (ws.role.thienphu && init(ws.role).open) info(ws); }

  return { init, handle, login, use, info, inlayState, packets };
};
Object.assign(module.exports, { init, entry, add, percent, skillBonus, totals, talentInfo, talentId, packets, rules, items });
