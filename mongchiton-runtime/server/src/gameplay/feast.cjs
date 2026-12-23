// Yến tiệc / Tiệc cưới (the wedding banquet): hosting, the list, lì xì, eating, and the couple skills. The tables, the
// visitors and the clock of a banquet are banquet.cjs, which hands its tables in as `hall`.
//
// Wire layout read out of the original client, build 7c1bebf98598: the `{name:"feast"}` store in src/main.js, the reply
// readers (`y` gifts, `v` view, `N` list) in src/chunk-HTKXDDLM.js, the panels in chunk-HWS5PCAR.js / m-hong-bao-*.js.
// See docs/PROTOCOL-YEN-TIEC.md. Texts, scene and types: resolved-data/client-data/feast.json; numbers: feast-rules.json.
//
// A banquet is a record in `role.feast.hosting` of the spouse who paid, so it survives a restart:
//   { id, type, hostId, spouseId, groom, bride, start, until, guests: [role ids that gave], eaten: { table: [role ids] }, visits, visitorCopper }
// Each spouse's share of the lì xì waits in `role.feast.gifts` and is paid out once, after the banquet.
const data = require("../../../resolved-data/client-data/feast.json");
const rules = require("../../data/feast-rules.json");

const SCENE = data.sceneId || 20002;
const TYPES = (data.types || []).slice().sort((a, b) => a.type - b.type); // 1 Thường, 2 Phú Quý, 3 Quyền Thế
const TYPE_BY_ID = new Map(TYPES.map((t) => [t.type, t]));
const SIZES = { 1160: 1, 1161: 1, 1162: 8, 1163: 8, 1164: 4, 1165: 0, 1166: 1, 1167: 4 };
const COUPLE_SKILLS = [6003, 6004]; // feast plugin `game.coupleSkill.ids` = [0x1773, 0x1774]

// Client opcodes. C = client -> server, S = server -> client.
const C_HOST = 1160; // u8 type
const C_GIFTS = 1161; // u8 page
const C_INTERACT = 1162; // i32 banquet, i32 -1 (from the list) or i32 0, i32 table entity
const C_GIVE = 1163; // i32 banquet, i32 copper
const C_EAT = 1164; // i32 table
const C_CLAIM = 1165; // empty
const C_LIST = 1166; // 0x48e u8 page
const C_SKILL = 1167; // 0x48f i32 skillId
const S_LEAD = 1175; // 0x497 u8 kind (0 booked, 1 money waiting), i32 day of the month, u8 type, u8 channel
const S_GIFTS = 1176; // 0x498 (reader y)
const S_VIEW = 1177; // 0x499 (reader v)
const S_LIST = 1178; // 0x49a (reader N)
const S_SKILL_CD = 1179; // 0x49b i32 skillId, u32 ms

const STATE = { SOON: 0, LIVE: 1, DONE: 2 };
const ROWS_PER_PAGE = 8;
const VN = 7 * 3600000, DAY = 86400000;
const GIFT_ROWS = 200; // how many lì xì a role keeps on its list
const { requiredExp } = require("./progression.cjs");

// The banquet hour that is running at `t` or comes next: { start, until }, Vietnam time.
function nextHour(t) {
  const { days, from, to } = rules.hours, midnight = Math.floor((t + VN) / DAY) * DAY - VN;
  for (let i = 0; i < 8; i++) {
    const day = midnight + i * DAY;
    if (days.includes(new Date(day + VN).getUTCDay()) && t < day + to * 3600000)
      return { start: Math.max(t, day + from * 3600000), until: day + to * 3600000 };
  }
  return null;
}
function dayKey(ts) {
  return new Date(ts + 7 * 3600000).toISOString().slice(0, 10); // UTC+7, as the mall's daily limits use
}
function init(r) {
  r.feast ||= { day: "", dineExp: 0, dineZhenqi: 0, servings: 0, given: 0, gifts: [], cooldowns: {} };
  const f = r.feast;
  const day = dayKey(Date.now());
  if (f.day !== day) { f.day = day; f.dineExp = 0; f.dineZhenqi = 0; f.servings = 0; f.given = 0; }
  if (!Array.isArray(f.gifts)) f.gifts = [];
  if (!Array.isArray(f.hosting)) f.hosting = [];
  f.cooldowns ||= {};
  return f;
}

const { NEWER } = require('../client-build.cjs');

module.exports = function createFeast({
  send, save, roles = () => [], wedding = null, reward = () => 0,
  onChange = () => {}, onZhenqi = () => {}, now = Date.now,
}) {
  const notice = (ws, s) => { if (s) send(ws, 112, (w) => w.u8(1).str(s)); };
  const role = (id) => roles().find((r) => r.id === id);
  const banquets = new Map(); // id -> record; the records live on the hosts' roles
  let hall = null; // { table(id), free(banquet, role), changed(banquet, index) }, from banquet.cjs
  const stateOf = (b) => (now() < b.start ? STATE.SOON : now() < b.until ? STATE.LIVE : STATE.DONE);
  // Reads the records of the loaded roles; a banquet is on the list for a day after it ended.
  function load() {
    banquets.clear();
    for (const r of roles()) {
      if (!Array.isArray(r.feast?.hosting) || !r.feast.hosting.length) continue;
      const kept = r.feast.hosting.filter((b) => b && TYPE_BY_ID.has(b.type) && now() < b.until + DAY);
      if (kept.length !== r.feast.hosting.length) { r.feast.hosting = kept; save(); }
      for (const b of kept) banquets.set(b.id, b);
    }
    return banquets;
  }

  // Which tiers a player's couple may hold, gated by favor (250/2500/25000); wedding.feastTier gives
  // the count. Single players get none.
  function allowedTiers(r) {
    if (!wedding) return 0;
    const m = wedding.state ? wedding.state(r) : r.wedding;
    if (!m || !m.spouse) return 0;
    return wedding.feastTier ? wedding.feastTier(r) : 0;
  }

  function listRows() {
    return [...load().values()].sort((a, b) => a.start - b.start);
  }
  function list(ws, page) {
    const rows = listRows();
    const pages = Math.max(1, Math.ceil(rows.length / ROWS_PER_PAGE));
    const p = Math.max(1, Math.min(pages, page | 0 || 1));
    const slice = rows.slice((p - 1) * ROWS_PER_PAGE, p * ROWS_PER_PAGE);
    send(ws, S_LIST, (w) => {
      w.u8(p).u8(pages).u8(slice.length);
      for (const b of slice)
        w.i32(b.id).u8(b.type).f64(b.start).u8(stateOf(b)).str(b.groom || "").str(b.bride || "").u8(1);
    });
  }
  const shareOf = (g) => g.share ?? g.copper ?? 0;
  function gifts(ws, page = 1) {
    const f = init(ws.role);
    const rows = f.gifts;
    const pages = Math.max(1, Math.ceil(rows.length / ROWS_PER_PAGE));
    const p = Math.max(1, Math.min(pages, page | 0 || 1));
    const slice = rows.slice((p - 1) * ROWS_PER_PAGE, p * ROWS_PER_PAGE);
    const sum = rows.reduce((n, g) => n + (g.copper || 0), 0);
    const mine = rows.filter((g) => !g.claimed).reduce((n, g) => n + shareOf(g), 0);
    send(ws, S_GIFTS, (w) => {
      w.str(ws.role.name || "").i32(rows.length).f64(sum).f64(mine).u8(p).u8(pages).u8(slice.length);
      for (const g of slice)
        w.i32(g.id).str(g.fromName || "").u16(g.level || 1).u8(g.online ? 1 : 0).f64(g.copper || 0);
    });
  }

  const isHost = (r, b) => r.id === b.hostId || r.id === b.spouseId;
  const gaveTo = (r, b) => isHost(r, b) || b.guests.includes(r.id);
  const eatenAt = (b, index) => (b.eaten[index] ||= []);
  const leftAt = (b, index) => Math.max(0, rules.seats[b.type] - (b.eaten[index]?.length || 0));

  // The client opens the giving panel when nothing was given yet, else walks to (x, y) and opens the dining panel.
  function view(ws, b, table) {
    const r = ws.role, f = init(r), gave = gaveTo(r, b);
    if (gave && !table) return notice(ws, "Bàn tiệc nào bạn cũng đã dùng rồi.");
    send(ws, S_VIEW, (w) => {
      w.i32(b.id).u8(b.type).i32(table ? table.id : -1).str(`${b.groom} - ${b.bride}`)
        .u8(gave ? 1 : 0).i32(SCENE).i16(table?.sx || 0).i16(table?.sy || 0).i16(rules.dine.reach)
        .i32(table ? leftAt(b, table.index) : 0).f64(f.dineExp).i32(f.dineZhenqi).i32(f.given).i32(TYPE_BY_ID.get(b.type).minCopper);
      if (NEWER) w.u8(0); // the newer build reads whether the system gives the feast
    });
  }

  // One lì xì for both spouses: each may collect half of it after the banquet. A stand-in spouse
  // (solo.cjs) never logs in, so the other one collects all of it.
  function gift(b, from, copper) {
    const couple = [b.hostId, b.spouseId].map(role), alone = couple.some((h) => h && wedding?.standIn?.(h));
    couple.forEach((h, i) => {
      if (!h || wedding?.standIn?.(h)) return;
      const f = init(h), id = f.gifts.reduce((n, g) => Math.max(n, g.id || 0), 0) + 1;
      const share = alone ? copper : i ? Math.floor(copper / 2) : Math.ceil(copper / 2);
      f.gifts.push({ id, banquet: b.id, from: from.id || 0, fromName: from.name || "", level: from.level || 1, online: !!from.id, copper, share });
      while (f.gifts.length > GIFT_ROWS) {
        const old = f.gifts.findIndex((g) => g.claimed), [gone] = f.gifts.splice(Math.max(0, old), 1);
        if (old < 0) f.gifts[0].share = shareOf(f.gifts[0]) + shareOf(gone); // money still waiting moves to the next row
      }
    });
  }
  function give(ws, id, copper) {
    const r = ws.role, f = init(r), b = load().get(id);
    if (!b || stateOf(b) !== STATE.LIVE) return notice(ws, "Tiệc cưới chưa bắt đầu hoặc đã kết thúc.");
    if (gaveTo(r, b)) return notice(ws, isHost(r, b) ? "Chủ tiệc không cần tặng lì xì." : "Bạn đã tặng lì xì cho tiệc cưới này rồi.");
    const { minCopper, name } = TYPE_BY_ID.get(b.type);
    if (copper < minCopper || copper > rules.giftMax) return notice(ws, `Lì xì ${name} không được ít hơn ${minCopper} đồng.`);
    if ((r.copper || 0) < copper) return notice(ws, "Không đủ đồng.");
    r.copper -= copper;
    b.guests.push(r.id);
    f.given += 1;
    gift(b, r, copper);
    save();
    onChange(ws);
    notice(ws, "Đã tặng lì xì, mời dùng tiệc.");
    const table = hall?.free(b, r);
    if (table) view(ws, b, table);
  }

  function eat(ws, tableId) {
    const r = ws.role, f = init(r), table = hall?.table(tableId), b = table?.banquet;
    if (!b || stateOf(b) !== STATE.LIVE) return notice(ws, "Bàn tiệc này không còn.");
    if (!gaveTo(r, b)) return view(ws, b, null);
    if (r.scene !== SCENE || ws.place || Math.max(Math.abs(r.x - table.x), Math.abs(r.y - table.y)) > rules.dine.reach)
      return notice(ws, "Hãy đến gần bàn tiệc ở Tương Dương.");
    if (eatenAt(b, table.index).includes(r.id)) return notice(ws, "Bạn đã dùng bàn này, mời sang bàn khác.");
    if (leftAt(b, table.index) <= 0) return notice(ws, "Bàn này đã hết thức ăn.");
    if (f.servings >= rules.dine.servingsPerDay) return notice(ws, "Hôm nay bạn đã dùng đủ tiệc.");
    if (now() < (f.cooldowns.dine || 0)) return notice(ws, "Hãy từ từ thưởng thức.");
    f.cooldowns.dine = now() + rules.dine.cooldownMs;
    b.eaten[table.index].push(r.id);
    const exp = Math.max(1, Math.floor((requiredExp(r.level || 1) * rules.dine.expPct[b.type]) / 100));
    const zhenqi = rules.dine.zhenqiPerServing[b.type] | 0;
    reward(r, exp, 0);
    r.zhenqi ||= { now: 0, max: 1000000 };
    r.zhenqi.now = Math.min(r.zhenqi.max, (r.zhenqi.now || 0) + zhenqi);
    f.dineExp += exp; f.dineZhenqi += zhenqi; f.servings += 1;
    save();
    onChange(ws); onZhenqi(ws);
    notice(ws, `Dùng tiệc: +${exp} EXP, +${zhenqi} chân khí (${f.servings}/${rules.dine.servingsPerDay}).`);
    hall.changed(b, table.index);
  }

  // Interact: (0, table entity) a click on a table; (banquet, -1) "Tặng tiền" on the list.
  function interact(ws, a, tableId) {
    const table = tableId === -1 ? null : hall?.table(tableId), b = tableId === -1 ? load().get(a) : table?.banquet;
    if (!b) return notice(ws, "Tiệc cưới không còn.");
    if (stateOf(b) !== STATE.LIVE) return notice(ws, stateOf(b) === STATE.SOON ? "Tiệc cưới chưa bắt đầu." : "Tiệc cưới đã kết thúc.");
    view(ws, b, table || (gaveTo(ws.role, b) ? hall?.free(b, ws.role) : null));
  }

  const waiting = (f) => f.gifts.filter((g) => !g.claimed && !(banquets.get(g.banquet)?.until > now()));
  function claim(ws) {
    const r = ws.role, f = init(r);
    load();
    const rows = waiting(f), copper = rows.reduce((n, g) => n + shareOf(g), 0);
    if (!rows.length) return notice(ws, f.gifts.some((g) => !g.claimed) ? "Sau buổi tiệc, mỗi bên sẽ nhận một nửa tiền mừng." : "Không còn lì xì để nhận.");
    for (const g of rows) g.claimed = true;
    r.copper = (r.copper || 0) + copper;
    save();
    onChange(ws);
    notice(ws, `Đã nhận ${copper} đồng tiền mừng.`);
  }
  const lead = (ws, kind, day = 0, type = 0) => send(ws, S_LEAD, (w) => w.u8(kind).i32(day).u8(type).u8(1));

  function skill(ws, skillId) {
    const r = ws.role, f = init(r);
    if (!COUPLE_SKILLS.includes(skillId)) return notice(ws, "Kỹ năng phu thê không hợp lệ.");
    const owned = wedding?.coupleSkills ? wedding.coupleSkills(r) : [];
    if (!owned.includes(skillId)) return notice(ws, "Chưa học kỹ năng phu thê này.");
    if (now() < (f.cooldowns[skillId] || 0)) return;
    const cd = rules.coupleSkillCooldownMs | 0;
    f.cooldowns[skillId] = now() + cd;
    save();
    send(ws, S_SKILL_CD, (w) => w.i32(skillId).u32(cd));
  }

  // Books a banquet for the running or next banquet hour. Returns null, or why not.
  function host(ws, type) {
    const r = ws.role;
    if (!TYPE_BY_ID.has(type)) return "Loại tiệc cưới không hợp lệ.";
    const m = wedding?.state ? wedding.state(r) : r.wedding;
    if (!m || !m.spouse) return "Cần có phối ngẫu mới tổ chức được tiệc cưới.";
    if (allowedTiers(r) < type) return "Độ thân mật chưa đủ để tổ chức tiệc này.";
    const cost = rules.hostCopper[type] | 0, hour = nextHour(now());
    if (!hour) return "Hiện chưa có giờ tổ chức tiệc cưới.";
    if ([...load().values()].some((b) => b.until === hour.until && (isHost(r, b) || isHost({ id: m.spouse }, b)))) return "Hai bạn đã đặt tiệc cho buổi này rồi.";
    if ((r.copper || 0) < cost) return "Không đủ đồng để tổ chức tiệc cưới.";
    r.copper -= cost;
    let id = Math.floor(now() / 1000) % 1_000_000_000;
    while (banquets.has(id)) id++;
    const b = { id, type, hostId: r.id, spouseId: m.spouse, groom: m.husband || r.name || "", bride: m.wife || m.spouseName || "",
      ...hour, guests: [], eaten: {}, visits: 0, visitorCopper: 0 };
    init(r).hosting.push(b);
    banquets.set(id, b);
    save();
    onChange(ws);
    const day = new Date(hour.start + VN).getUTCDate();
    for (const p of [ws, wedding?.online?.(m.spouse)]) if (p) lead(p, 0, day, type);
    return null;
  }

  function handle(ws, id, b) {
    if (SIZES[id] === undefined) return false;
    if (b.length !== SIZES[id]) throw Error("feast packet length");
    if (!ws.ready) return true;
    init(ws.role);
    if (id === C_HOST) notice(ws, host(ws, b[0]) || "Đặt tiệc cưới thành công.");
    else if (id === C_GIFTS) gifts(ws, b[0]);
    else if (id === C_INTERACT) interact(ws, b.readInt32BE(0), b.readInt32BE(4));
    else if (id === C_GIVE) give(ws, b.readInt32BE(0), b.readInt32BE(4));
    else if (id === C_EAT) eat(ws, b.readInt32BE(0));
    else if (id === C_CLAIM) claim(ws);
    else if (id === C_LIST) list(ws, b[0]);
    else skill(ws, b.readInt32BE(0));
    return true;
  }

  return {
    init, handle, host, list, gifts, banquets, load, gift, stateOf, leftAt, gaveTo,
    attach: (h) => { hall = h; },
    remind(ws) { if (waiting(init(ws.role)).length) lead(ws, 1); },
    allowedTiers,
    coupleSkills: COUPLE_SKILLS.slice(),
    login(ws) { load(); this.remind(ws); },
    logout() {},
  };
};
module.exports.init = init;
module.exports.TYPES = TYPES;
module.exports.SCENE = SCENE;
module.exports.COUPLE_SKILLS = COUPLE_SKILLS;
module.exports.nextHour = nextHour;
module.exports.STATE = STATE;
module.exports.packets = {
  C_HOST, C_GIFTS, C_INTERACT, C_GIVE, C_EAT, C_CLAIM, C_LIST, C_SKILL,
  S_LEAD, S_GIFTS, S_VIEW, S_LIST, S_SKILL_CD,
  sizes: SIZES,
};
