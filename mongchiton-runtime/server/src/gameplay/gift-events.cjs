// Nhận quà: the event window with its exchange tab and Giftcode tab. Client plugin `gift` in main.js, readers and window
// in chunk-L4MXJWED.js (base build chunk-HGOYDMSI.js); the same packets on both builds.
//   C1240 List i32 tab                        -> S1260 i32 tab, str text, u16 n {i32 event, str name, u8 new},
//                                                u16 n {i32 event, i32 npc}
//   C1241 Info i32 event (9100000 Giftcode)   -> S1261, see info()
//   C1242 Claim i32 event, i32 choice, i32 order      choice: the item id for "choose one" entries, else the entry's kind
//   C1243 Quote i32 event, i32 item           -> S1262 i32 event, i32 item, i32 price, u8 money (1 TPoint), str name,
//                                                i32 big icon, str effect
//   C1244 Buy i32 event, i32 item, i32 count  -> S1263 i32 item, u8 ok, u8 money, i32 count
//   C1245 SkillPill i32 skill, C1246 NpcClaim i32 npc, i32 function      nothing offers them here: refused
//   S1265 Dots u16 n i32 event                the red dots: events with a goal to claim
// A code is redeemed by C541 (welfare.cjs); this tab lists them. docs/PROTOCOL-NHAN-QUA.md; events: data/gift-events.json.
const rules = require('../../data/gift-events.json');
const codes = require('../../data/giftcodes.json').codes;
const { count, take } = require('./kungfu-common.cjs');
const { dayOf, weekOf } = require('./loop-task.cjs');

const packets = { sizes: { 1240: 4, 1241: 4, 1242: 12, 1243: 8, 1244: 12, 1245: 4, 1246: 8 } };
const GIFTCODE = 9100000, VIEW = { PLAIN: 3, CHOOSE: 9, SHOP: 10, TEXT: 51, CODE: 64 }, WAIT = 0, READY = 1, DONE = 2;
const DAY = 86400000, ZONE = 7 * 3600000, MAX_BUY = 99;
const all = [...rules.always, ...rules.week], byId = new Map(all.map(e => [e.id, e]));
// The entries of an event in the order the window shows them; `order` is their place, from 1.
const entries = e => [...(e.goals || []).map(v => ({ ...v, kind: 'goal' })), ...(e.trades || []).map(v => ({ ...v, kind: 'trade' })), ...(e.choose ? [{ ...e.choose, kind: 'choose' }] : [])].map((v, i) => ({ ...v, order: i + 1 }));

// Bound items into the bag, on top of a plain bound stack when there is one. All or nothing.
function give(inventory, defs, r, items) {
  const before = r.inventory.slots.map(it => ({ ...it }));
  for (const [id, n] of items) {
    const stack = defs.get(id)?.stack || 1;
    const on = r.inventory.slots.find(it => it.slot >= 100 && it.id === id && it.bind === true && it.count + n <= stack && Object.keys(it).every(k => ['slot', 'id', 'count', 'bind'].includes(k)));
    if (on) on.count += n;
    else if (n > stack || !inventory.receive(r, [{ id, count: n, bind: true }])) { r.inventory.slots = before; return false; }
  }
  return true;
}

module.exports = function createGiftEvents({ send, save = () => {}, notice, defs, inventory, roles = () => [], refresh = () => {}, now = Date.now, random = Math.random }) {
  const nameOf = id => defs.get(id)?.name || String(id), refused = new WeakMap();
  const running = () => [...rules.always, rules.week[weekOf(now()) % rules.week.length]];
  const open = id => running().find(e => e.id === id);

  // { day, week: { key, kills, n: { "event:order": times } } }, `gold` the tokens found today.
  function book(r, period) {
    const g = r.giftEvents ||= {}, key = period === 'week' ? weekOf(now()) : dayOf(now());
    if (g[period]?.key !== key) g[period] = { key, kills: 0, n: {} };
    return g[period];
  }
  const used = (r, e, order) => book(r, e.period).n[`${e.id}:${order}`] || 0;
  const mark = (r, e, order, n = 1) => { book(r, e.period).n[`${e.id}:${order}`] = used(r, e, order) + n; };
  const stateOf = (r, e, v) => (used(r, e, v.order) >= (v.limit || 1) ? DONE : (v.kind === 'goal' ? book(r, e.period).kills >= v.kills : count(r, rules.token) >= v.cost) ? READY : WAIT);

  const awards = (w, items) => { w.u8(items.length); for (const [id, n] of items) w.i32(id).i32(n).str(nameOf(id)).i32(defs.get(id)?.icon || 0).u8(1); };
  function textOf(r, e, v) {
    if (v.kind === 'goal') return `Hạ ${v.kills} quái trong ${e.period === 'week' ? 'tuần' : 'ngày'}: <font color='#00ff00'>${Math.min(v.kills, book(r, e.period).kills)}/${v.kills}</font>`;
    const cost = `${v.kind === 'choose' ? 'Chọn một món, mỗi lần' : 'Đổi bằng'} <font color='#ffcc00'>${v.cost} ${nameOf(rules.token)}</font> (đang có ${count(r, rules.token)})`;
    return `${cost}. ${e.period === 'week' ? 'Tuần này' : 'Hôm nay'} đã đổi ${used(r, e, v.order)}/${v.limit}`;
  }
  const end = e => (e.period === 'week' ? (weekOf(now()) + 1) * 7 - 3 : dayOf(now()) + 1) * DAY - ZONE;

  function list(ws, tab) {
    const events = running();
    send(ws, 1260, w => {
      w.i32(tab).str(rules.desc).u16(events.length);
      for (const e of events) w.i32(e.id).str(e.name).u8(0);
      w.u16(0);
    });
    dots(ws);
  }
  function info(ws, id) {
    if (id === GIFTCODE) return codeInfo(ws);
    const r = ws.role, e = open(id);
    send(ws, 1261, w => {
      if (!e) return w.i32(id).u16(0);
      const list = entries(e), shop = e.shop || [], t = Math.floor(now() / 1000), till = Math.floor(end(e) / 1000);
      w.i32(id).u16(1 + list.length + shop.length).i32(id).u8(VIEW.TEXT).str(e.text);
      for (const v of list) { w.i32(id).u8(v.kind === 'choose' ? VIEW.CHOOSE : VIEW.PLAIN).str(textOf(r, e, v)); awards(w, v.items); w.i32(v.order).str(v.kind === 'goal' ? 'Nhận' : 'Đổi'); }
      shop.forEach((v, i) => w.i32(id).u8(VIEW.SHOP).str(`${nameOf(v.item)}<br>Giá ${v.price} TPoint. Hôm nay đã mua ${used(r, e, i + 1)}/${v.limit}`).i32(v.item).str(nameOf(v.item)).i32(defs.get(v.item)?.iconBig || 0).str('Mua'));
      w.u8(1).u32(till - (e.period === 'week' ? 7 : 1) * DAY / 1000).u32(till).u32(t);          // the countdown
      w.u16(0);                                                                                 // items with a time limit
      const plain = list.filter(v => v.kind !== 'choose');
      w.u16(plain.length); for (const v of plain) w.u16(v.order).i32(0).u8(stateOf(r, e, v)).i32(0).i32(0);   // which buttons work
    });
  }
  function codeInfo(ws) {
    const r = ws.role, t = Math.floor(now() / 1000), shown = rules.codes.filter(c => codes[c.code]);
    const seen = code => Math.max(0, r.welfare?.codes?.[code] || 0, ...roles().filter(x => x.account && x.account === r.account).map(x => x.welfare?.codes?.[code] || 0));
    send(ws, 1261, w => {
      w.i32(GIFTCODE).u16(shown.length);
      shown.forEach((c, i) => {
        const v = codes[c.code], money = [[-1, v.copper], [-2, v.gold]].filter(m => m[1] > 0);
        w.i32(GIFTCODE).u8(VIEW.CODE).str(c.name).i32(i + 1).str('').str('Bấm vào mã để điền, rồi bấm Nhận thưởng.\nMỗi tài khoản nhận một lần.').str('').u32(0).u32(0).u32(t).u8(seen(c.code) ? 1 : 0).str('');
        w.u8(money.length + v.items.length);
        for (const [id, n] of money) w.i32(id).i32(n).str(id === -1 ? 'Đồng' : 'TPoint').i32(0).u8(0);
        for (const it of v.items) w.i32(it.id).i32(it.count).str(nameOf(it.id)).i32(defs.get(it.id)?.icon || 0).u8(0);
      });
      w.u8(0).u16(0).u16(0).u16(0).u16(shown.length); shown.forEach((c, i) => w.u16(i).str(c.code));
      const got = shown.map((c, i) => [i, seen(c.code)]).filter(v => v[1]);
      w.u16(got.length); for (const [i, at] of got) w.u16(i).u32(Math.floor(at / 1000));
    });
  }
  const ready = r => running().filter(e => entries(e).some(v => v.kind === 'goal' && stateOf(r, e, v) === READY)).map(e => e.id);
  function dots(ws) {
    const ids = ready(ws.role); ws.giftDots = ids.join();
    send(ws, 1265, w => { w.u16(ids.length); for (const id of ids) w.i32(id); });
  }

  const items = list => list.map(([id, n]) => `${nameOf(id)} x${n}`).join(', ');
  function claim(ws, id, choice, order) {
    const r = ws.role, e = open(id), v = e && entries(e).find(v => v.order === order), prize = v?.kind === 'choose' ? v.items.filter(it => it[0] === choice) : v?.items;
    const no = text => { notice(ws, text); info(ws, id); };
    if (!v || !prize.length) return no(e ? 'Phần thưởng không hợp lệ.' : 'Hoạt động này đã kết thúc.');
    const state = stateOf(r, e, v);
    if (state === DONE) return no(v.kind === 'goal' ? 'Đã nhận phần thưởng này.' : 'Đã hết lượt đổi.');
    if (state === WAIT) return no(v.kind === 'goal' ? 'Chưa hạ đủ số quái.' : `Không đủ ${nameOf(rules.token)}.`);
    // The tokens go first, since that can free the slot the prize needs; a full bag puts them back.
    const before = r.inventory.slots.map(it => ({ ...it }));
    if (v.cost && take(r, [[rules.token, v.cost]]) || !give(inventory, defs, r, prize)) { r.inventory.slots = before; return no('Túi đồ đã đầy.'); }
    mark(r, e, order); save();
    inventory.held(ws, prize.map(([id]) => ({ id }))); refresh(ws);
    notice(ws, `Nhận được ${items(prize)}.`);
    info(ws, id); dots(ws);
  }
  const rowOf = (id, item) => { const e = open(id), i = (e?.shop || []).findIndex(v => v.item === item); return i < 0 ? {} : { e, v: e.shop[i], order: i + 1 }; };
  function quote(ws, id, item) {
    const { v } = rowOf(id, item), d = defs.get(item);
    if (!v || !d) return notice(ws, 'Vật phẩm này không bán.');
    inventory.held(ws, [{ id: item }]);
    inventory.wallet(ws);   // the buy window opens only when the client knows its TPoint
    send(ws, 1262, w => w.i32(id).i32(item).i32(v.price).u8(1).str(d.name).i32(d.iconBig || 0).str(d.desc || ''));
  }
  function buy(ws, id, item, n) {
    const r = ws.role, { e, v, order } = rowOf(id, item);
    const no = text => { notice(ws, text); send(ws, 1263, w => w.i32(item).u8(0).u8(1).i32(0)); };
    if (!v || n < 1 || n > MAX_BUY) return no('Vật phẩm này không bán.');
    if (used(r, e, order) + n > v.limit) return no(`Hôm nay chỉ còn mua được ${v.limit - used(r, e, order)}.`);
    if ((r.wallet?.gold || 0) < v.price * n) return no('Không đủ TPoint.');
    if (!give(inventory, defs, r, [[item, n]])) return no('Túi đồ đã đầy.');
    r.wallet.gold -= v.price * n; mark(r, e, order, n); save(); refresh(ws);
    send(ws, 1263, w => w.i32(item).u8(1).u8(1).i32(n)); info(ws, id);
  }

  return {
    running, ready,
    login: dots,
    // A kill counts for the goals and may drop a token; one far below the player's level does not.
    killed(ws, d) {
      const r = ws.role;
      if (d.level > 0 && d.level < r.level - rules.drop.below) return;
      const day = book(r, 'day'); day.kills++; book(r, 'week').kills++;
      if ((day.gold || 0) < rules.drop.perDay && random() < rules.drop.chance && give(inventory, defs, r, [[rules.token, 1]])) {
        day.gold = (day.gold || 0) + 1; inventory.snapshot(ws);
        notice(ws, `Nhặt được ${nameOf(rules.token)} (hôm nay ${day.gold}/${rules.drop.perDay}).`);
      }
      if (ready(r).join() !== (ws.giftDots || '')) dots(ws);
    },
    handle(ws, id, b) {
      const size = packets.sizes[id];
      if (size === undefined) return false;
      if (b.length !== size) throw Error('gift event length');
      if (!ws.ready) return true;
      const v = [0, 4, 8].filter(at => at < size).map(at => b.readInt32BE(at));
      if (id === 1240) list(ws, v[0]);
      else if (id === 1241) info(ws, v[0]);
      else if (id === 1242) claim(ws, ...v);
      else if (id === 1243) quote(ws, ...v);
      else if (id === 1244) buy(ws, ...v);
      else if (now() - (refused.get(ws) || 0) > 2000) { refused.set(ws, now()); notice(ws, 'Chức năng này không có trong hoạt động đang diễn ra.'); }
      return true;
    },
  };
};
Object.assign(module.exports, { packets, features: [rules.feature], rules, byId, give, GIFTCODE });
