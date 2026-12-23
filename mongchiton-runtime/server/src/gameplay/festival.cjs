// Tết: the cake pot (Nồi Bánh Chưng) and the new year wishes (Chúc Phúc Năm Mới). Open only around the lunar new year.
// Client: plugins `tet` and `tetdinhmui` in main.js (readers jQ, QQ). The client opens them on NPC functions 1042, 1174, 1175.
//   C 2880 u8 1 open, i32 2014 | u8 2 cook, i32 2014, u8 recipe, i16 count | u8 3 the bar is full, i32 2014
//   S 2890 u8 on, u16 seconds, u8 n x i16 counts, u8 m x {i32 item, u8 k x {i32 item, i16 count}}
//   S 2891 u8 state (1 cooking, 2 done, else reset), u16 seconds, i32 item, i16 count
//   C 2920 u8 1 (function 1174) or 2 (function 1175), i32 npcId | u8 3, i32 npcId, str wish
//   S 2925 u16 longest wish: opens the input
// The npc id in C2880 is a constant of the client, so nearness is checked against our own NPC.
// role.tet = {tet, wish, gift, ate, n, text}: the Tết it belongs to, the days of the last wish / gift / cake, cakes eaten that day.
// ws.pot is the running pot; its ingredients are spent when it is done. See docs/PROTOCOL-FESTIVAL.md.
const rules = require('../../data/festival.json');
const { count, take } = require('./kungfu-common.cjs');
const { rewards } = require('./monsters.cjs');
const C = { cake: 2880, wish: 2920 }, S = { info: 2890, state: 2891, wish: 2925, gain: 244 };
const DAY = 86400000, VN = 7 * 3600000, NEAR = 8, EARLY_MS = 500;
const dayOf = t => Math.floor((t + VN) / DAY);

// The Tết whose event runs at `t`, as 'YYYY-MM-DD', or null.
function season(t, r = rules) {
  if (r.mode === 'off') return null;
  const day = dayOf(t), at = r.tet.map(date => [date, Math.floor(Date.parse(date) / DAY)]);
  const hit = at.find(([, d]) => day >= d - r.daysBefore && day < d + r.daysAfter);
  return hit ? hit[0] : r.mode === 'on' ? 'on' : null;
}

module.exports = function festival({ send, save, notice, clients = new Set(), roles = () => [], scenes, social, inventory, defs = new Map(), grant, reward, refresh = () => {}, now = Date.now, random = Math.random }) {
  const open = () => season(now()), name = id => defs.get(id)?.name || 'vật phẩm';
  const kill = r => rewards({ level: r.level || 1 });               // what one monster of the player's level pays
  function book(r) {
    const tet = open() || r.tet?.tet || 'on';
    if (r.tet?.tet !== tet) r.tet = { tet };
    return r.tet;
  }
  function near(ws, id) {
    const n = ws.role.scene === rules.scene && scenes.get(rules.scene)?.npcs?.find(n => n.id === id);
    return !!n && Math.max(Math.abs(n.x - ws.role.x), Math.abs(n.y - ws.role.y)) <= NEAR;
  }

  function info(ws) {
    send(ws, S.info, w => {
      w.u8(open() ? 1 : 0).u16(rules.cookSeconds).u8(rules.counts.length);
      for (const n of rules.counts) w.i16(n);
      w.u8(rules.recipes.length);
      for (const c of rules.recipes) { w.i32(c.item).u8(c.need.length); for (const [id, n] of c.need) w.i32(id).i16(n); }
    });
  }
  const state = (ws, s, seconds = 0, item = 0, n = 0) => send(ws, S.state, w => w.u8(s).u16(seconds).i32(item).i16(n));
  function lack(r, recipe, n) {
    const miss = recipe.need.find(([id, k]) => count(r, id) < k * n);
    return miss && `Không đủ [${name(miss[0])}] để nấu ${n} ${name(recipe.item)}.`;
  }
  function cook(ws, index, n) {
    const recipe = rules.recipes[index];
    if (!open()) return 'Sự kiện Nồi Bánh Chưng chưa mở.';
    if (!recipe || !rules.counts.includes(n)) return 'Công thức không hợp lệ.';
    if (!near(ws, rules.cakeNpc)) return 'Hãy đến gần nồi bánh chưng của Lưu Đại.';
    const refused = lack(ws.role, recipe, n);
    if (refused) return refused;
    ws.pot = { index, n, done: now() + rules.cookSeconds * 1000 };
    state(ws, 1, rules.cookSeconds, recipe.item, n);
    return null;
  }
  function finish(ws) {
    const pot = ws.pot, r = ws.role;
    ws.pot = null;
    if (!pot || now() < pot.done - EARLY_MS) return 'Nồi bánh chưa chín.';
    const recipe = rules.recipes[pot.index], refused = lack(r, recipe, pot.n);
    if (refused) return refused;
    if (!near(ws, rules.cakeNpc)) return 'Hãy đến gần nồi bánh chưng của Lưu Đại.';
    const before = structuredClone(r.inventory.slots);
    take(r, recipe.need.map(([id, k]) => [id, k * pot.n]));
    if (!grant(r, recipe.item, pot.n)) { r.inventory.slots = before; return 'Túi đồ đã đầy.'; }
    save(); refresh(ws);
    state(ws, 2, 0, recipe.item, pot.n);
    notice(ws, `Nấu xong ${pot.n} ${name(recipe.item)}!`);
    return null;
  }

  function askWish(ws) {
    if (book(ws.role).wish === dayOf(now())) return 'Hôm nay bạn đã gửi lời chúc, mai hãy quay lại.';
    send(ws, S.wish, w => w.u16(rules.wishLength));
    return null;
  }
  function wish(ws, raw) {
    const r = ws.role, b = book(r), today = dayOf(now());
    const text = [...raw.normalize('NFC').replace(/[\p{C}<>]/gu, ' ').replace(/\s+/g, ' ').trim()].slice(0, rules.wishLength).join('');
    if (b.wish === today) return 'Hôm nay bạn đã gửi lời chúc, mai hãy quay lại.';
    if (!text) return 'Lời chúc không được để trống.';
    b.wish = today; b.text = text;
    const { id, count: n } = rules.wishGift, got = grant(r, id, n);
    save(); refresh(ws);
    for (const peer of clients) if (peer.ready && peer.role && (peer === ws || !social?.muted?.(peer.role, r.id))) notice(peer, `${r.name} chúc phúc năm mới: ${text}`);
    notice(ws, got ? `Nhận được ${n} ${name(id)}.` : 'Túi đồ đã đầy, không nhận được bánh.');
    return null;
  }
  function luckyMoney(ws) {
    const r = ws.role, b = book(r), today = dayOf(now());
    if (b.gift === today) return 'Hôm nay bạn đã nhận lì xì, mai hãy quay lại.';
    b.gift = today;
    const copper = kill(r).copper * rules.luckyMoneyKills;
    reward(ws, 0, copper);
    save(); refresh(ws);
    const wishes = roles().filter(o => o !== r && o.tet?.tet === b.tet && o.tet.text && !social?.muted?.(r, o.id)), from = wishes[Math.floor(random() * wishes.length)];
    notice(ws, from ? `${from.name} chúc bạn: ${from.tet.text}` : rules.greetings[Math.floor(random() * rules.greetings.length)]);
    notice(ws, `Nhận lì xì ${copper} đồng.`);
    return null;
  }

  function handle(ws, id, b) {
    if (id !== C.cake && id !== C.wish) return false;
    const act = b[0];
    if (id === C.cake) {
      if (b.length !== (act === 2 ? 8 : 5) || act < 1 || act > 3) throw Error('2880 length');
      if (!ws.ready) return true;
      const refused = act === 2 ? cook(ws, b[5], b.readInt16BE(6)) : act === 3 ? finish(ws) : null;
      if (refused) { notice(ws, refused); state(ws, 0); }
      if (act !== 2) info(ws);
      return true;
    }
    if (act < 1 || act > 3 || (act === 3 ? b.length < 7 || b.length !== 7 + b.readUInt16BE(5) : b.length !== 5)) throw Error('2920 length');
    if (!ws.ready) return true;
    const refused = !open() ? 'Sự kiện Chúc Phúc Năm Mới chưa mở.' : !near(ws, rules.wishNpc) ? 'Hãy đến gần Sứ Giả Hoạt Động.'
      : act === 1 ? askWish(ws) : act === 2 ? luckyMoney(ws) : wish(ws, b.toString('utf8', 7));
    if (refused) notice(ws, refused);
    return true;
  }

  // Eating a cake, at any time of the year.
  function use(ws, item, n) {
    const cake = rules.cakes[item.id], r = ws.role;
    if (!cake) return false;
    const b = book(r), today = dayOf(now()), ate = b.ate === today ? b.n : 0, k = Math.min(n, item.count, rules.cakesPerDay - ate);
    if (k < 1) { notice(ws, `Mỗi ngày chỉ ăn được ${rules.cakesPerDay} chiếc bánh Tết.`); return true; }
    const one = kill(r), exp = one.exp * (cake.expKills || 0) * k, copper = one.copper * (cake.copperKills || 0) * k;
    item.count -= k; b.ate = today; b.n = ate + k;
    reward(ws, exp, copper);
    r.inventory.slots = r.inventory.slots.filter(it => it.count > 0);
    save(); refresh(ws);
    notice(ws, `Ăn ${k} ${name(item.id)}: +${exp ? exp + ' EXP' : copper + ' đồng'}.`);
    return true;
  }
  // Ingredients come from monsters of about the player's own level.
  function killed(ws, d) {
    if (!d.exp || !open() || Math.abs((d.level || 0) - (ws.role.level || 1)) > rules.drop.levelGap || random() >= rules.drop.chance) return;
    const id = rules.drop.items[Math.floor(random() * rules.drop.items.length)];
    if (!grant(ws.role, id, 1)) return;
    inventory.snapshot(ws);
    send(ws, S.gain, w => w.i32(id).i32(1).u8(1));
  }
  function login(ws) {
    if (ws.tetTold || !open()) return;
    ws.tetTold = true;
    notice(ws, 'Tết Nguyên Đán: đánh quái nhặt nguyên liệu, đến Lưu Đại ở Tương Dương nấu bánh chưng, gặp Sứ Giả Hoạt Động gửi lời chúc và nhận lì xì!');
  }
  return { handle, use, killed, login, open };
};
module.exports.packets = { sizes: {} };
module.exports.season = season;
// Function rows that exist only while the event runs; npcRows of extra-systems.cjs is fixed at start.
module.exports.liveRows = (npc, t = Date.now()) => (rules.rows[npc] && season(t) ? rules.rows[npc] : []);
