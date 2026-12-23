// Small requests of the client that no larger system owns (docs/PROTOCOL-SMALL-PANELS.md). Newer = build 29ee050459b0 only.
//   C 9 LeaveGame u8 (1 to character choice, 2 log out)      S 119 u8 ok, str reason
//   C 271 WeaponLook i32 item                                S 254 i32 item: which worn weapon the character shows
//   C 630 BuffTips u8 n x i32 effect                         S 617 i32 effect, u8 kind (1 control, 2 harmful), str name, effect, cure, source
//   C 806 PkTargets u16 marks, u8 level gap, 2 x (u8 n x (u32 id, str name, u16 level))   S 819 u8 1, the same (newer)
//   C 808 Snoop u32 role                                     S 809 u32 role, u8 ok, u16 level, str map, u16 x, u16 y / str reason
//   C 1192 Head u32 role                                     S 1191 u32 role, u8 head
//   C 1661 Peek u32 role, i16 slot, i32 item                 S 1662 the same, u8 found, str owner, item record, u8 copied, u16 0
//   C 3190 Rates                                             S 3191 str json (newer; rates.cjs)
//   S 1213 u32 role, 4 x (i32 warpaint %, i32 other %)       S 1215 u8 n x (u8 row, u8 source, u8 tier, u8 condition, i32 % x 100)
//   S 1216 Potential (newer): where the potential points come from
const { NEWER } = require('../client-build.cjs');
const rates = require('./rates.cjs');

const C = { leave: 9, weapon: 271, tips: 630, targets: 806, snoop: 808, head: 1192, peek: 1661, rates: 3190 };
const S = { leave: 119, weapon: 254, tip: 617, targets: 819, snoop: 809, head: 1191, peek: 1662, rates: 3191, fight: 1213, detail: 1215, potential: 1216 };
const packets = { C, S, sizes: { [C.leave]: 1, [C.weapon]: 4, [C.snoop]: 4, [C.head]: 4, [C.peek]: 10, [C.rates]: 0 } };
const WEAPON_SLOTS = [17, 18, 99, 14, 52],                       // the client's order (chunk-QMGGJAR7.js `G`)
  MAX_TARGETS = 50, ITEM_POINTS = 40000, POINT_ITEM = 9114, MAX_LEVEL = 200;
const plain = s => String(s || '').replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]*>/g, '').trim();

// The body of C806, or null. The marks are the client's own ten boxes; nothing but this client reads them.
function readTargets(b) {
  let at = 3;
  if (b.length < 5) return null;
  const out = { marks: b.readUInt16BE(0) & 1023, gap: b[2], lists: [] };
  for (let l = 0; l < 2; l++) {
    if (at >= b.length) return null;
    const list = [];
    for (let n = b[at++]; n > 0; n--) {
      if (at + 6 > b.length) return null;
      const id = b.readUInt32BE(at), size = b.readUInt16BE(at + 4);
      if (size > 64 || at + 8 + size > b.length) return null;
      list.push([id, b.toString('utf8', at + 6, at + 6 + size), b.readUInt16BE(at + 6 + size)]);
      at += 8 + size;
    }
    if (list.length > MAX_TARGETS) return null;
    out.lists.push(list);
  }
  return at === b.length ? out : null;
}
// Where the percentages come from: [row, source (1 warpaint, 2 bow, 3 body, 4 Độc Cô, 5 Chiến Hồn), percent].
// Rows: 0 attack, 1 reflect, 2 ignore defence, 3 damage taken, 4 crit damage taken, 5 dart damage taken, 6 resist darts, 7 resist arrows, 8 resist Đan Điền skills.
function details(r) {
  const paint = require('./tuteng.cjs').bonuses(r), body = require('./lianti.cjs').extra(r), bow = require('./weapon.cjs').bonuses(r), soul = require('./chien-hon.cjs').extra(r);
  const palm = r.books?.bq ? require('./kungfu/index.cjs').PAGES.bq.resist(r) : { dart: 0, bow: 0 };
  const more = [require('./newer-systems.cjs').percent(r), require('./extra-systems.cjs').percent(r)].reduce((s, p) => { for (const k in p) s[k] = (s[k] || 0) + p[k]; return s; }, {});
  const rows = [[0, 1, paint.attackPct], [1, 1, paint.reflectPct], [2, 1, paint.ignoreDefPct], [3, 1, paint.reducePct],
    [0, 2, bow.atkScale], [2, 2, bow.defScale], [0, 3, more.attackPct], [1, 3, body.reflectPct + more.reflectPct], [2, 3, more.ignoreDefPct],
    [3, 3, body.reducePct + more.reducePct + require('./hon-hoan.cjs').reducePct(r)],
    [6, 3, palm.dart * 100], [7, 3, palm.bow * 100],
    ...['critCut', 'anqiCut', 'anqiResist', 'bowResist', 'dantianResist'].map((key, i) => [4 + i, 5, soul[key] * 100])];
  return rows.filter(v => v[2] > 0);
}
// Points by source, in the client's order: items, Độc Cô, Cửu Dương, Cửu Âm, Bát Quái, antiques, levels.
function potential(r) {
  const sum = p => (Array.isArray(p) ? p.reduce((a, b) => a + b, 0) : 0), books = r.books || {}, d = r.dugu || {};
  const page = key => { const rules = require('./kungfu/index.cjs').PAGES[key]?.rules || {}, cap = typeof rules.hiddenPoints === 'number' ? rules.hiddenPoints : rules.hidden?.points || 0; return [sum(books[key]?.hidden), cap]; };
  const hidden = [[d.hidden ? sum(d.hiddenPoints) : 0, 999], page('jy'), page('ca'), page('bq')];
  const cap = v => 10 + 5 * (v - 1);
  return { sources: [[r.itemPotential || 0, ITEM_POINTS], ...hidden, [r.shouji?.points || 0, ANTIQUES()], [cap(r.level || 1), cap(MAX_LEVEL)]], hidden: hidden.map(([got]) => (got > 0 ? 1 : 0)) };
}
let antiques = 0;
const ANTIQUES = () => antiques ||= require('../../../resolved-data/client-data/shouji.json').sets.reduce((n, s) => n + require('./shouji.cjs').pointsOf(s), 0);

module.exports = function createSmallPanels({ send, save = () => {}, notice = () => {}, clients = new Set(), roles = () => [], online = () => undefined, scenes = new Map(), effects = null, inventory = {}, skills = new Map(), look = () => {}, defs = new Map(), now = Date.now }) {
  const role = id => online(id)?.role || roles().find(r => r.id === id);
  const worn = r => (r.inventory?.slots || []).filter(it => WEAPON_SLOTS.includes(it.slot) && it.count > 0);
  function leave(ws) {
    const r = ws.role, busy = (r.combat?.pvpUntil || 0) > now() && (r.combat?.hp ?? 1) > 0;
    send(ws, S.leave, w => w.u8(busy ? 0 : 1).str(busy ? 'Đang giao đấu với người chơi khác, hãy đợi ít giây rồi thoát.' : ''));
  }
  function weapon(ws, id) {
    if (!worn(ws.role).some(it => it.id === id)) return notice(ws, 'Vũ khí này không còn trên người.');
    ws.role.weaponLook = id; save();
    send(ws, S.weapon, w => w.i32(id)); look(ws);
  }
  function tips(ws, b) {
    const state = effects?.state(ws.entity) || {};
    for (let i = 0; i < b[0]; i++) {
      const id = b.readInt32BE(1 + i * 4), e = state[id];
      if (!e || !(e.until > now())) continue;
      const control = e.status === 1 || e.status === 4, by = e.sourceId && e.sourceId !== ws.role.id ? role(e.sourceId) : null;
      if (!control && !by && !e.perSecond && !e.dps) continue;                   // a blessing keeps its plain text
      send(ws, S.tip, w => w.i32(id).u8(control ? 1 : 2).str(e.name || skills.get(id)?.name || '').str(plain(e.desc))
        .str(control ? 'Hết thời gian thì tự giải.\nĐồng đội có thể giải hộ.' : 'Hết thời gian thì tự giải.\nLui ra khỏi giao tranh để hồi máu.').str(by?.name || ''));
    }
  }
  function writeTargets(ws) {
    const t = ws.role.pkTargets;
    send(ws, S.targets, w => {
      if (!t) return w.u8(0);
      w.u8(1).u16(t.marks).u8(t.gap);
      for (const list of t.lists) { w.u8(list.length); for (const [id, name, level] of list) w.u32(id).str(name).u16(level); }
    });
  }
  // "Dò thám": where an enemy of the list stands now.
  function snoop(ws, id) {
    const peer = online(id), r = peer?.role, known = ws.role.pkEnemies?.[id] !== undefined;
    const refuse = why => send(ws, S.snoop, w => w.u32(id).u8(0).str(why));
    if (!known) return refuse('người này không có trong danh sách thù địch');
    if (!r) return refuse('người này không trực tuyến');
    send(ws, S.snoop, w => w.u32(id).u8(1).u16(r.level || 1).str(scenes.get(r.scene)?.name || '').u16(Math.max(0, r.x | 0)).u16(Math.max(0, r.y | 0)));
  }
  // An item someone linked in the chat.
  function peek(ws, id, slot, item) {
    const r = role(id), it = (r?.inventory?.slots || []).find(v => v.slot === slot && v.id === item && v.count > 0);
    if (it) inventory.held?.(ws, [it]);
    send(ws, S.peek, w => {
      w.u32(id).i16(slot).i32(item).u8(it ? 1 : 0);
      if (it) { w.str(r.name); inventory.writeItem(w, it); w.u8(0).u16(0); }
    });
  }
  function sources(ws) {
    const r = ws.role, rows = details(r), of = (row, first) => rows.filter(v => v[0] === row && (v[1] === 1) === first).reduce((n, v) => n + v[2], 0);
    const p = NEWER ? potential(r) : null, inBag = (r.inventory?.slots || []).reduce((n, it) => n + (it.slot >= 100 && it.id === POINT_ITEM ? it.count : 0), 0);
    const sign = JSON.stringify([rows, p, inBag]);
    if (ws.panelSign === sign) return;
    ws.panelSign = sign;
    send(ws, S.fight, w => { w.u32(r.id); for (let row = 0; row < 4; row++) w.i32(Math.round(of(row, true))).i32(Math.round(of(row, false))); });
    send(ws, S.detail, w => { w.u8(rows.length); for (const [row, src, v] of rows) w.u8(row).u8(src).u8(0).u8(0).i32(Math.round(v * 100)); });
    if (!p) return;
    const each = defs.get(POINT_ITEM)?.drugValue || 10, got = p.sources[0][0];
    send(ws, S.potential, w => {
      w.u8(1).u8(p.sources.length); for (const [points, cap] of p.sources) w.i32(points).i32(cap);
      w.u8(1).i32(POINT_ITEM).i32(Math.floor(got / each)).i32(ITEM_POINTS / each).i32(got).i32(each).i32(each).i32(inBag).i32(Math.floor((ITEM_POINTS - got) / each)).i32(0);
      w.i32(0).u8(p.hidden.length); for (const on of p.hidden) w.u8(on).i32(0).i32(0).i32(0);
      w.i32(0).i32(0);
    });
  }
  return {
    handle(ws, id, b) {
      if (!Object.values(C).includes(id)) return false;
      if (id === C.tips && (b.length < 1 || b.length !== 1 + b[0] * 4)) throw Error('buff tips length');
      const targets = id === C.targets && NEWER ? readTargets(b) : null;
      if (id === C.targets && NEWER && !targets) throw Error('pk targets length');
      if (!ws.role) return true;
      if (id === C.leave) leave(ws);
      if (!ws.ready) return true;
      if (id === C.weapon) weapon(ws, b.readInt32BE());
      else if (id === C.tips) tips(ws, b);
      else if (id === C.targets && NEWER) { ws.role.pkTargets = targets; save(); }
      else if (id === C.snoop) snoop(ws, b.readUInt32BE());
      else if (id === C.head) { const r = role(b.readUInt32BE()); if (r) send(ws, S.head, w => w.u32(r.id).u8(r.head || 10)); }
      else if (id === C.peek) peek(ws, b.readUInt32BE(), b.readInt16BE(4), b.readInt32BE(6));
      else if (id === C.rates) send(ws, S.rates, w => w.str(rates.text()));
      return true;
    },
    login(ws) {
      ws.panelSign = undefined;
      if (ws.role.weaponLook) send(ws, S.weapon, w => w.i32(ws.role.weaponLook));
      if (NEWER) writeTargets(ws);
      sources(ws);
    },
    // Equipment, books and points change in many places: compare once in a while instead of hooking each.
    tick(ws) { const t = now(); if (t < (ws.panelAt || 0)) return; ws.panelAt = t + 2000; sources(ws); },
  };
};
Object.assign(module.exports, { packets, potential, details,
  // 3005 "Điểm danh" (welfare.cjs answers it). Newer: 9142 the odds page; 991220, 2089, 990329 guide entries of systems that exist.
  features: [3005], newerFeatures: [9142, 991220, 2089, 990329] });
