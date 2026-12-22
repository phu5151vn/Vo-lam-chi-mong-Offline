// Trận pháp (team formations). Wire format from the client (chunk-JZXHKH7C.js, main.js module "formation");
// docs/PROTOCOL-TRAN-PHAP.md:
//   C 2280 List  ()        -> S 2290 u8 n, n x (u8 formation 1-8, u8 learned), then S 2291
//   C 2281 Use   (u8 formation)
//   S 2291 State  u8 formation in effect for this player, 0 = none
//   S 2292 Teams  u8 n, n x (i32 team id, u8 formation)     the "Nhóm gần" list (after C 431)
//   S 2293 TeamMp u8 n, n x (i32 role id, i32 mp, i32 max mp)
// Conditions, effects and who counts are the client's own texts (chunk-5CGN6LVN.js; the team list says a member
// who is offline or in another area "không tính là thành viên hữu hiệu"). The books 56001-56008 teach them.
// LOCAL: only the leader chooses, from the formations the leader has learned; choosing the one in use ends it;
// it ends when the leadership changes; "thêm 1 thành viên +1%" counts the members besides the player.
const BOOK = 56000, COUNT = 8, FULL = 7, TICK_MS = 500, MP_MS = 2000;
const NAMES = ['', 'Lưỡng Nghi Trận', 'Tam Tài Trận', 'Hổ Dực Trận', 'Thái Ất Trận', 'Phong Thỉ Trận', 'Lưu Vân Trận', 'Thiên Canh Trận', 'Phục Hi Trận'];
const NEEDS = { 1: 'tổ đội có đúng 2 người là phu thê', 2: 'tổ đội có 3 người cùng môn phái', 7: `tổ đội đủ ${FULL} người`, 8: `tổ đội đủ ${FULL} người` };
const NONE = Object.freeze({ attackSpeed: 0, movePct: 0 });

// Percentages of a formation for `n` members present, or null when its condition does not hold.
function effect(id, { n, team, couple, sameParty }) {
  const full = n >= FULL;
  switch (id) {
    case 1: return couple && team === 2 && n === 2 ? { mp: 20, pp: 20 } : null;
    case 2: return sameParty >= 3 ? { hp: 20 } : null;
    case 3: return { atk: n - 1 };
    case 4: return { def: n - 1 };
    case 5: return { crit: n - 1, movePct: full ? 10 : 0 };
    case 6: return { dodge: n - 1, attackSpeed: full ? 10 : 0 };
    case 7: return full ? { atk: 7, crit: 7, movePct: 10 } : null;
    case 8: return full ? { def: 7, dodge: 7, attackSpeed: 10 } : null;
    default: return null;
  }
}

module.exports = function createFormation({ send, save, clients, team, teams, spouse = () => 0, mana, maxMana, changed = () => {}, now = Date.now }) {
  const notice = (ws, text) => send(ws, 112, w => w.u8(1).str(text));
  const active = new WeakMap();                 // role -> { id, bonus }: what is in effect, refreshed by tick()
  const learned = r => (Array.isArray(r.formations) ? r.formations : []);
  const place = ws => ws.entity?.place ?? ws.role.scene;

  function current(ws) {
    const t = team(ws);
    if (!t?.formation || t.formationBy !== t.leader) return { id: 0, bonus: null };
    const here = [...clients].filter(p => p.ready && p.role && t.members.includes(p.role.id) && p.role.scene === ws.role.scene && place(p) === place(ws));
    const parties = {};
    for (const p of here) if (p.role.party) parties[p.role.party] = (parties[p.role.party] || 0) + 1;
    const other = here.find(p => p !== ws);
    const bonus = effect(t.formation, { n: here.length, team: t.members.length, couple: !!other && spouse(ws.role) === other.role.id, sameParty: Math.max(0, ...Object.values(parties)) });
    return bonus ? { id: t.formation, bonus } : { id: 0, bonus: null };
  }
  function refresh(ws) {
    const was = active.get(ws.role), is = current(ws);
    if (is.id) active.set(ws.role, is); else active.delete(ws.role);
    if (JSON.stringify(was?.bonus || null) === JSON.stringify(is.bonus) && ws.formationShown === is.id) return;
    const shown = ws.formationShown || 0;
    ws.formationShown = is.id;
    send(ws, 2291, w => w.u8(is.id));
    if (was || is.id) changed(ws);
    if (shown && !is.id) notice(ws, `${NAMES[shown]} đã ngừng hiệu lực.`);
    else if (is.id && shown !== is.id) notice(ws, `${NAMES[is.id]} đang có hiệu lực.`);
  }
  function refreshTeam(t) { for (const p of clients) if (p.ready && p.role && t.members.includes(p.role.id)) refresh(p); }

  function list(ws) {
    const known = learned(ws.role);
    send(ws, 2290, w => { w.u8(COUNT); for (let id = 1; id <= COUNT; id++) w.u8(id).u8(known.includes(id) ? 1 : 0); });
    send(ws, 2291, w => w.u8(active.get(ws.role)?.id || 0));
  }
  function choose(ws, id) {
    const t = team(ws);
    if (id < 1 || id > COUNT) return;
    if (!t) return notice(ws, 'Cần có tổ đội mới dùng được trận pháp.');
    if (t.leader !== ws.role.id) return notice(ws, 'Chỉ đội trưởng mới có thể mở trận pháp.');
    if (!learned(ws.role).includes(id)) return notice(ws, `Bạn chưa học ${NAMES[id]}.`);
    if (t.formation === id && t.formationBy === t.leader) { t.formation = 0; return refreshTeam(t); }
    t.formation = id; t.formationBy = t.leader;
    refreshTeam(t);
    if (!active.get(ws.role)) notice(ws, `${NAMES[id]} chưa có hiệu lực: cần ${NEEDS[id]}, cùng khu vực.`);
  }
  function handle(ws, id, b) {
    if (id !== 2280 && id !== 2281) return false;
    if (b.length !== SIZES[id]) throw Error('formation packet length');
    if (!ws.ready) return true;
    if (id === 2280) list(ws); else choose(ws, b[0]);
    return true;
  }
  function near(ws) {
    const rows = teams().filter(t => t.formation && t.formationBy === t.leader).slice(0, 255);
    send(ws, 2292, w => { w.u8(rows.length); for (const t of rows) w.i32(t.id).u8(t.formation); });
  }
  function use(ws, item) {
    const id = item.id - BOOK, r = ws.role;
    if (id < 1 || id > COUNT) return false;
    if (learned(r).includes(id)) { notice(ws, `Bạn đã học ${NAMES[id]}.`); return true; }
    r.formations = [...learned(r), id].sort((a, b) => a - b);
    item.count--;
    save();
    notice(ws, `Đã học được ${NAMES[id]}.`);
    list(ws);
    return true;
  }
  function tick(ws) {
    const t = now();
    if (t - (ws.formationAt || 0) < TICK_MS) return;
    ws.formationAt = t;
    refresh(ws);
    const mine = team(ws);
    if (!mine || t - (ws.formationMpAt || 0) < MP_MS) return;
    ws.formationMpAt = t;
    const rows = [...clients].filter(p => p.ready && p.role && mine.members.includes(p.role.id));
    send(ws, 2293, w => { w.u8(rows.length); for (const p of rows) w.i32(p.role.id).i32(mana(p)).i32(maxMana(p.role)); });
  }
  // The final stats with the formation's percentages.
  function apply(r, s) {
    const b = active.get(r)?.bonus;
    if (!b) return s;
    const out = { ...s };
    for (const key of ['hp', 'mp', 'pp', 'atk', 'def', 'crit', 'dodge']) if (b[key]) out[key] = Math.floor(s[key] * (1 + b[key] / 100));
    return out;
  }
  return {
    handle, use, tick, near, apply,
    extra: r => ({ ...NONE, ...active.get(r)?.bonus }),
    // The client forgets the formation at every scene entry.
    login(ws) { delete ws.formationShown; refresh(ws); },
    logout(ws) { if (ws.role) active.delete(ws.role); },
  };
};
const SIZES = { 2280: 0, 2281: 1 };
module.exports.effect = effect;
module.exports.NAMES = NAMES;
module.exports.packets = { sizes: SIZES };
