// Đua top: the "Bảng Xếp Hạng" icon (feature 2099) with four boards, and a weekly season whose prizes go out by mail.
// Client: chunk-EQ3L5OSJ.js (reader R), m-dua-top-DWHT6JK4.js.
//   C 2700 u8 board, u16 page
//   S 2705 u8 board, u8 state, u16 days since the server opened, u32 start, u32 end, u16 page, u16 pages,
//          u8 n x {u16 rank, u32 role id, str name, f64 value}, u16 own rank (0 = "Chưa có")
// role.rankRace = the season (Monday, as a day number) the character last played in. A season is settled by the first
// player seen after it ended; settling takes the mark off every contestant, so nothing is paid twice.
// See docs/PROTOCOL-RANK-RACE.md.
const rules = require('../../data/rank-race.json');
const standIn = require('../../data/solo-rules.json').standIns?.account;
const C = 2700, S = 2705, ROWS = 10, CACHE_MS = 30000, DAY = 86400000, VN = 7 * 3600000;

const dayOf = t => Math.floor((t + VN) / DAY);                       // days since 1970 in Vietnam
const seasonOf = t => { const d = dayOf(t); return d - (d + 3) % 7; }; // 1970-01-01 was a Thursday
const startOf = season => season * DAY - VN;

module.exports = function rankRace({ send, save, roles = () => [], power = () => 0, economy, now = Date.now }) {
  const value = { 1: r => power(r), 2: r => r.level || 1, 3: r => r.achievements?.points || 0, 4: r => r.jingjie?.level || 0 };
  let cache = {}, season = 0;
  const inRace = r => r.rankRace > 0 && (r.level || 1) >= rules.minLevel && r.account !== standIn;
  function rank(board, players) {
    return players.map(r => ({ r, value: Number(value[board](r)) || 0 })).filter(x => x.value > 0)
      .sort((a, b) => b.value - a.value || (board === 2 ? (b.r.exp || 0) - (a.r.exp || 0) : 0) || a.r.id - b.r.id);
  }
  function board(id) {
    const at = now();
    if (!cache[id] || cache[id].at > at || at - cache[id].at >= CACHE_MS) cache[id] = { at, rows: rank(id, roles().filter(r => r.rankRace === season && inRace(r))) };
    return cache[id].rows;
  }

  function settle(current) {
    const past = roles().filter(r => r.rankRace > 0 && r.rankRace < current);
    if (!past.length) return;
    const last = Math.max(...past.map(r => r.rankRace)), players = past.filter(r => r.rankRace === last && inRace(r));
    const won = Object.entries(rules.boards).flatMap(([id, name]) => rank(+id, players).slice(0, rules.prizes.at(-1).to).map(({ r }, i) => ({ r, name, rank: i + 1 })));
    for (const r of past) delete r.rankRace;
    for (const { r, name, rank } of won) {
      const prize = rules.prizes.find(p => rank <= p.to);
      economy.mail.deliver(r, { title: 'Thưởng Bảng Xếp Hạng', body: `Chúc mừng! Bạn đứng hạng ${rank} bảng ${name} khi chốt bảng cuối mùa.`, items: prize.items, copper: prize.copper });
    }
  }
  function mark(ws) {
    const current = seasonOf(now()), r = ws.role;
    if (current !== season) { settle(current); season = current; cache = {}; }
    if (r.rankRace !== season) { r.rankRace = season; cache = {}; save(); }
  }
  function handle(ws, id, b) {
    if (id !== C) return false;
    if (!ws.ready) return true;
    mark(ws);
    const type = rules.boards[b[0]] ? b[0] : 1, all = board(type), pages = Math.max(1, Math.ceil(all.length / ROWS));
    const page = Math.min(pages, Math.max(1, b.readUInt16BE(1))), rows = all.slice((page - 1) * ROWS, page * ROWS);
    const days = Math.max(1, dayOf(now()) - dayOf(Date.parse(rules.opened + 'T00:00:00+07:00')) + 1);
    send(ws, S, w => {
      w.u8(type).u8(1).u16(Math.min(65535, days)).u32(startOf(season) / 1000).u32(startOf(season + 7) / 1000).u16(page).u16(pages).u8(rows.length);
      rows.forEach((x, i) => w.u16((page - 1) * ROWS + i + 1).u32(x.r.id).str(x.r.name).f64(x.value));
      w.u16(all.findIndex(x => x.r === ws.role) + 1);
    });
    return true;
  }
  return { handle, login: mark, tick: mark };
};
module.exports.packets = { sizes: { [C]: 3 } };
module.exports.features = [2099];
module.exports.seasonOf = seasonOf;
module.exports.startOf = startOf;
