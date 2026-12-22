// Rèn Luyện (Lianti): system 5 of the character window's "Mạch / Rèn luyện / Cảnh Giới / Đan điền" tabs.
// Eat the current realm's food (dropped by one monster each) until its attributes are full, then spend
// Bồ Đề Đơn to try for the next realm. Layouts: chunk-R36NKMCD `D` (config), `B` (state), `r` (result).
//   C 740 open (u8 system, u32 version)   C 745 action (u8 act, i32 value)
//   S 750 config   S 757 state (u8 realm, i32 used, i32 lucky, 10 x i32)   S 758 result
// What is sourced and what is LOCAL: the `_source` field of data/lianti.json.
const cfg = require("../../data/lianti.json");

const SYSTEM = 5;
const C_OPEN = 740, C_ACT = 745, S_CONFIG = 750, S_STATE = 757, S_RESULT = 758, S_NOTICE = 112;
const ACT = { Feed: 1, Upgrade: 2, UpgradeMagic: 3 };
const STATUS = { Fail: 0, OK: 1, Refused: 2 };
const FEED_MS = 150, UPGRADE_MS = 400; // the panel feeds every 260 ms
const FOODS = new Map(cfg.levels.map((row) => [row.foodId, row]));

function init(r) {
  const s = r.lianti ||= { realm: 1, used: 0, lucky: 0 };
  s.realm = Math.max(1, Math.min(cfg.top, s.realm | 0));
  s.used = Math.max(0, Math.min(row(s).foodCount, s.used | 0));
  s.lucky = Math.max(0, Math.min(cfg.luckyGoal, s.lucky | 0));
  return s;
}
const row = (s) => cfg.levels[s.realm - 1];
// What the current realm has given so far.
const current = (s) => row(s).values.map((v) => Math.floor(v * s.used / row(s).foodCount));
function totals(r) {
  const s = init(r), sum = current(s);
  for (const done of cfg.levels.slice(0, s.realm - 1)) done.values.forEach((v, i) => { sum[i] += v; });
  return sum;
}
// The [atk, def, crit, dodge, hp, mp, pp] vector gameplay stats() adds up.
function add(r) {
  const t = totals(r);
  return [t[3], t[4], 0, 0, t[0], t[1], t[2]];
}
function extra(r) {
  const t = totals(r);
  return { attackSpeed: t[5], moveSpeed: t[6], reflectPct: t[7], reducePct: t[8] };
}
// The food a killed monster drops (drops.cjs questDrops shape, with a chance).
const foodDrops = cfg.levels.map((l) => ({ sceneId: l.foodScene, cfgId: l.foodCfgId, item: l.foodId, chance: cfg.foodDropChance }));

module.exports = function createLianti({ send, save, onChange, random = Math.random, now = Date.now }) {
  function config(ws) {
    send(ws, S_CONFIG, (w) => {
      w.u8(SYSTEM).u32(cfg.version).u8(cfg.top);
      for (const l of cfg.levels) {
        w.u8(l.id).str(l.name).str(l.desc).str(l.descTupo);
        for (const v of l.values) w.i32(v);
        w.i32(l.itemId).i32(l.itemCount).i32(0).i32(l.foodId).str(l.foodName).i32(l.foodCount)
          .str(l.foodMap).str(l.foodMonster).str(l.location).i32(l.prob);
      }
      w.i32(cfg.luckyGoal).i32(cfg.itemMagic).u8(cfg.magicMinRealm).i32(cfg.itemAdvanced).u8(cfg.items.length);
      for (const it of cfg.items) w.i32(it.id).str(it.name).i32(it.icon);
    });
  }
  function state(ws) {
    const s = init(ws.role);
    send(ws, S_STATE, (w) => { w.u8(s.realm).i32(s.used).i32(s.lucky); for (const v of current(s)) w.i32(v); });
  }
  const notice = (ws, text) => send(ws, S_NOTICE, (w) => w.u8(1).str(text));
  const result = (ws, act, status) => {
    const s = init(ws.role);
    send(ws, S_RESULT, (w) => w.u8(SYSTEM).u8(act).u8(status).i32(s.realm).i32(s.lucky));
  };
  function refuse(ws, act, text) {
    notice(ws, text); result(ws, act, STATUS.Refused); state(ws);
    return true;
  }
  // Count first, then spend, so a partial deduction is impossible.
  function consume(r, id, count) {
    const slots = r.inventory?.slots || [], bag = slots.filter((it) => it.id === id && it.slot >= 100);
    if (bag.reduce((n, it) => n + it.count, 0) < count)
      return `Không đủ ${cfg.items.find((it) => it.id === id)?.name || "vật phẩm"}.`;
    for (const it of bag) { const n = Math.min(count, it.count); it.count -= n; count -= n; }
    r.inventory.slots = slots.filter((it) => it.count > 0);
    return null;
  }
  function changed(ws) { save(); state(ws); onChange(ws); }
  const full = (s) => s.used >= row(s).foodCount;
  const fullText = (s) => s.realm >= cfg.top ? "Rèn luyện đã đạt đến cực hạn." : "Cảnh giới này đã đầy, hãy dùng Bồ Đề Đơn để nâng cảnh giới.";

  function feed(ws) {
    const s = init(ws.role);
    if (full(s)) return refuse(ws, ACT.Feed, fullText(s));
    const error = consume(ws.role, row(s).foodId, 1);
    if (error) return refuse(ws, ACT.Feed, `${error} Hãy săn ${row(s).foodMonster} ở ${row(s).foodMap}.`);
    s.used++;
    result(ws, ACT.Feed, STATUS.OK);
    changed(ws);
    return true;
  }
  // A food double-clicked in the bag. false: not a food. The caller takes the item when `spent`.
  function eat(ws, id) {
    const food = FOODS.get(id);
    if (!food) return null;
    const s = init(ws.role);
    if (food.id !== s.realm) { notice(ws, `${food.foodName} chỉ dùng được ở cảnh giới ${food.name}, hiện tại là ${row(s).name}.`); return { spent: false }; }
    if (full(s)) { notice(ws, fullText(s)); return { spent: false }; }
    s.used++;
    notice(ws, `Dùng ${food.foodName}: rèn luyện ${s.used}/${food.foodCount}.`);
    return { spent: true };
  }
  function upgrade(ws, act) {
    const s = init(ws.role), l = row(s), magic = act === ACT.UpgradeMagic;
    if (s.realm >= cfg.top) return refuse(ws, act, "Đã đạt cảnh giới cao nhất.");
    if (!full(s)) return refuse(ws, act, `Cần dùng đủ ${l.foodCount} ${l.foodName} trước khi nâng cảnh giới.`);
    if (magic && s.realm < cfg.magicMinRealm) return refuse(ws, act, `Từ cảnh giới ${cfg.levels[cfg.magicMinRealm - 1].name} mới dùng được Bồ Đề Đơn thần kỳ.`);
    const error = magic ? consume(ws.role, cfg.itemMagic, 1) : consume(ws.role, l.itemId, l.itemCount);
    if (error) return refuse(ws, act, error);
    if (s.lucky >= cfg.luckyGoal || random() * 10000 < l.prob) {
      s.realm++; s.used = 0; s.lucky = 0;
      result(ws, act, STATUS.OK);
    } else {
      s.lucky = Math.min(cfg.luckyGoal, s.lucky + cfg.luckyPerFail);
      result(ws, act, STATUS.Fail);
    }
    changed(ws);
    return true;
  }
  function handle(ws, id, b) {
    if (id === C_OPEN) {
      if (b.length !== 5) throw Error("lianti open length");
      if (b[0] !== SYSTEM) return false;
      config(ws); state(ws);
      return true;
    }
    if (id !== C_ACT) return false;
    if (b.length !== 5) throw Error("lianti action length");
    if (!ws.ready) return true;
    const act = b[0];
    if (now() < (ws.liantiAt || 0)) return refuse(ws, act, "Đợi thao tác rèn luyện trước hoàn tất.");
    ws.liantiAt = now() + (act === ACT.Feed ? FEED_MS : UPGRADE_MS);
    if (act === ACT.Feed) return feed(ws);
    if (act === ACT.Upgrade || act === ACT.UpgradeMagic) return upgrade(ws, act);
    return refuse(ws, act, "Thao tác rèn luyện không hợp lệ.");
  }
  return { init, add, extra, handle, eat, state, changed, login: (ws) => state(ws) };
};
Object.assign(module.exports, { init, add, extra, totals, foodDrops,
  packets: { SYSTEM, C_OPEN, C_ACT, S_CONFIG, S_STATE, S_RESULT, ACT, STATUS, sizes: { [C_ACT]: 5 } } });
