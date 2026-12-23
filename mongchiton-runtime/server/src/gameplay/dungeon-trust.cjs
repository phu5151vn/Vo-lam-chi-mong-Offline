// Ủy thác phó bản: a dungeon the player has beaten is sent off to run on a timer; also the best times of every dungeon.
// Client: main.js of 29ee050459b0 (window `_y`, readers wV for S688 and kV for S695). C664 exists only in that build.
//   C 664 u8 op: 0 ask, 1 order {i32 npcId, i32 dungeonId, u8 runs, u8 lenh, u8 level}, 2 cancel, 3 claim
//   S 688 u8 ok, str note (disables the order button), u16 minutes per run, u16 % of the clear reward, u8 max runs per
//         order, u8 must have cleared, u8 n x {i32 dungeonId, u8 best level cleared + 1}, i32 dungeonId of the order
//         (0 none, body ends), str name, u8 level, u8 runs, u8 lenh, i32 seconds left, i32 seconds in all,
//         u8 m x {i32 itemId, i32 lo, i32 hi, str name}
//   S 695 i32 dungeonId (shown while it is the one of S675), i32 own best s, u16 own rank, str holder, i32 record s
// role.dungeonBest {"<dungeon>:<level>": seconds}; role.dungeonTrust {id, level, n, at, secs, day}: one order at a time.
// Entries are spent when the order is given, so a trusted run and a played one share the daily limit.
// See docs/PROTOCOL-DUNGEON-TRUST.md.
const { NEWER } = require('../client-build.cjs');
const rules = require('../../data/dungeon-trust.json');
const C = 664, S = { trust: 688, race: 695 }, OP = { ask: 0, order: 1, cancel: 2, claim: 3 };

module.exports = function dungeonTrust({ send, save, notice, roles = () => [], instances, grant, economy, refresh = () => {}, now = Date.now, random = Math.random }) {
  const byId = id => instances.defs.find(d => d.id === id);
  const key = (id, level) => `${id}:${level}`;
  // The highest level this character has beaten in dungeon `id`, -1 for none.
  function won(r, id) {
    for (let level = instances.levels.length - 1; level >= 0; level--) if (r.dungeonBest?.[key(id, level)]) return level;
    return -1;
  }
  const order = r => { const o = r.dungeonTrust; return o && byId(o.id) && instances.levels[o.level] ? o : null; };
  const left = o => Math.min(o.secs, Math.max(0, Math.ceil((o.at + o.secs * 1000 - now()) / 1000)));
  // Rounded as the window rounds its preview; what is left over is drawn when the reward is claimed.
  const rewards = o => (byId(o.id).reward?.items || []).map(it => {
    const exact = Math.floor(it.count * instances.levels[o.level].reward / 100 + .5) * o.n * rules.pct / 100;
    return { id: it.id, name: it.name, exact, lo: Math.floor(exact + 1e-9), hi: Math.ceil(exact - 1e-9) };
  }).filter(it => it.hi > 0);

  function state(ws, ok = 1) {
    const r = ws.role, o = order(r), lines = o ? rewards(o) : [];
    send(ws, S.trust, w => {
      w.u8(ok).str('').u16(rules.minutes).u16(rules.pct).u8(rules.maxRuns).u8(rules.mustHaveCleared ? 1 : 0).u8(instances.defs.length);
      for (const d of instances.defs) w.i32(d.id).u8(won(r, d.id) + 1);
      if (!o) return w.i32(0);
      w.i32(o.id).str(instances.title(byId(o.id), o.level)).u8(o.level).u8(o.n).u8(0).i32(left(o)).i32(o.secs).u8(lines.length);
      for (const it of lines) w.i32(it.id).i32(it.lo).i32(it.hi).str(it.name);
    });
  }
  function give(ws, id, n, lenh, level) {
    const r = ws.role, d = byId(id), counts = instances.daily(r);
    if (order(r)) return 'Đang có một ủy thác, hãy nhận thưởng hoặc huỷ trước.';
    if (!d || !instances.levels[level]) return 'Phó bản này không nhận ủy thác.';
    if (lenh) return 'Ủy thác không dùng được Phó Bản Lệnh.';
    if (n < 1 || n > rules.maxRuns) return `Mỗi lần ủy thác từ 1 đến ${rules.maxRuns} lượt.`;
    if ((r.level || 1) < instances.needLevel(d, level)) return `Cần đạt cấp ${instances.needLevel(d, level)} mới ủy thác được mức này.`;
    if (rules.mustHaveCleared && won(r, id) < level) return `Cần tự vượt ${instances.title(d, level)} ít nhất một lần mới được ủy thác.`;
    if ((counts[id] || 0) + n > d.daily) return 'Hôm nay không còn đủ lượt vào phó bản này.';
    counts[id] = (counts[id] || 0) + n;
    r.dungeonTrust = { id, level, n, at: now(), secs: n * rules.minutes * 60, day: instances.day() };
    save();
    notice(ws, `Đã ủy thác ${instances.title(d, level)} × ${n} lượt. Xong sau ${n * rules.minutes} phút, kể cả khi thoát game.`);
    return null;
  }
  function cancel(ws) {
    const r = ws.role, o = r.dungeonTrust;
    if (!o) return 'Không có ủy thác nào.';
    if (order(r) && !left(o)) return 'Ủy thác đã xong, hãy bấm Nhận thưởng.';
    const back = o.day === instances.day();
    if (back) { const counts = instances.daily(r); counts[o.id] = Math.max(0, (counts[o.id] || 0) - o.n); }
    delete r.dungeonTrust;
    save();
    notice(ws, back ? 'Đã huỷ ủy thác, trả lại lượt vào.' : 'Đã huỷ ủy thác. Đã qua ngày giao nên không trả lại lượt vào.');
    return null;
  }
  function claim(ws) {
    const r = ws.role, o = order(r);
    if (!o) return 'Không có ủy thác nào.';
    if (left(o)) return 'Ủy thác chưa xong.';
    const d = byId(o.id), name = instances.title(d, o.level);
    const items = rewards(o).map(it => ({ id: it.id, count: it.lo + (random() < it.exact - it.lo ? 1 : 0) })).filter(it => it.count > 0);
    const copper = Math.floor(instances.share(d.reward?.copper, o.level) * o.n * rules.pct / 100);
    delete r.dungeonTrust;
    economy.mail.deliver(r, { from: 'Truyền Tống', title: 'Thưởng ủy thác phó bản', body: `Ủy thác ${name} × ${o.n} lượt đã xong.`, items, copper });
    save();
    notice(ws, 'Thưởng ủy thác đã gửi vào Phi Cáp Truyền Thư.');
    return null;
  }

  function race(ws) {
    const run = instances.view(ws)?.run;
    if (!run) return;
    const k = key(run.def.id, run.level), own = ws.role.dungeonBest?.[k] || 0;
    let holder = '', record = 0, rank = own ? 1 : 0;
    for (const r of roles()) {
      const t = r.dungeonBest?.[k];
      if (!t) continue;
      if (!record || t < record) { record = t; holder = r.name; }
      if (own && t < own) rank++;
    }
    send(ws, S.race, w => w.i32(run.def.id).i32(own).u16(Math.min(65535, rank)).str(holder).i32(record));
  }
  // The items of a played clear (EXP and copper are paid by instances.cjs); a full bag sends them by mail.
  function cleared(ws, { id, level, seconds }) {
    const r = ws.role, d = byId(id), k = key(id, level), t = Math.max(1, seconds), best = r.dungeonBest ||= {};
    if (!best[k] || t < best[k]) best[k] = t;
    const items = (d?.reward?.items || []).map(it => ({ id: it.id, count: Math.floor(it.count * instances.levels[level].reward / 100 + .5), name: it.name }));
    const mailed = items.filter(it => !grant(r, it.id, it.count));
    if (mailed.length) economy.mail.deliver(r, { from: 'Truyền Tống', title: 'Thưởng vượt phó bản', body: `Túi đồ đã đầy khi vượt ${instances.title(d, level)}.`, items: mailed.map(({ id, count }) => ({ id, count })) });
    if (items.length) { refresh(ws); notice(ws, `Thưởng vượt ải: ${items.map(it => `${it.name} x${it.count}`).join(', ')}${mailed.length ? ' (túi đầy, đã gửi thư)' : ''}.`); }
    save();
    race(ws);
  }
  // The best times go out once per run, after the S675 that names the dungeon.
  function tick(ws) {
    const run = ws.placeAnnounced ? ws.place?.run : undefined;
    if (run === ws.raceRun) return;
    ws.raceRun = run;
    if (run) race(ws);
  }
  function handle(ws, id, b) {
    if (id !== C || !NEWER) return false;
    const op = b[0];
    if (b.length !== (op === OP.order ? 12 : 1) || op > OP.claim) throw Error('664 length');
    if (!ws.ready) return true;
    const refused = op === OP.order ? give(ws, b.readInt32BE(5), b[9], b[10], b[11]) : op === OP.cancel ? cancel(ws) : op === OP.claim ? claim(ws) : null;
    if (refused) notice(ws, refused);
    state(ws, refused ? 0 : 1);
    return true;
  }
  // give / won / order: for assistant.cjs and other systems.
  return { handle, tick, cleared, won, order, rules };
};
module.exports.packets = { sizes: {} };
