// Song tu (kind 1) and trị thương (kind 2): two players sit down together. Client plugin `dazuo` in main.js, readers in
// chunk-7CPKDRQF; both client builds. docs/PROTOCOL-SONG-TU.md
//   C1000 Search  u8 kind, i16 page, str name             -> S1010 u8 kind, i16 page, u8 n x {u32 id, str name, u16 level, u8 party}
//   C1001 Ask     u8 kind, u32 id                         -> S1011 to the other player: u8 kind, u32 id, str name, u16 level,
//                                                            str guild, u8 party, u8 head
//   C1002 Answer  u8 kind, u32 id, u8 yes (, u8 1 when the client's own filter refused)
//   S1013 Treated u32 id, i32 branch, i32 exp
// The pair itself is drawn from S116: look kind 20 (song tu), 21 (healer) or 22 (patient) with the partner's id, next to
// the sitting look 7. The entries live in role.look only while the pair sits.
const rules = require('../../data/pair-meditation.json');
const { reward: earn } = require('./progression.cjs');
const DUAL = 1, HEAL = 2, WOUND = 58004;
const LOOK = { dual: 20, healer: 21, patient: 22 }, LOOKS = new Set(Object.values(LOOK));
const packets = { sizes: { 1001: 5 } };                    // 1000 and 1002 vary; read() checks them
const day = t => new Date(t + 7 * 3600000).toISOString().slice(0, 10);

module.exports = function createPairMeditation({ send, save = () => {}, notice, online, clients, where, meditation, effects, stats, currentHp,
  social = null, guild = null, roles = () => [], reward = (ws, exp) => earn(ws.role, exp, 0), refresh = () => {}, world, now = () => Date.now() }) {
  const pairs = new Map(), asks = new Map();               // role id -> pair; `${target}:${asker}:${kind}` -> until
  const guildName = r => roles().map(v => v.guildData).find(g => g?.members.some(m => m.id === r.id))?.name || '';
  const far = (a, b) => where(a) !== where(b) || Math.max(Math.abs(a.role.x - b.role.x), Math.abs(a.role.y - b.role.y)) > rules.reach;
  const fighting = ws => !!ws.auto && !ws.auto.paused, riding = ws => !!require('./mounts.cjs').ridden(ws.role);
  const hurt = ws => effects.has(ws.entity, WOUND) || currentHp(ws.role) * 100 <= stats(ws.role).hp * rules.woundedHpPct;
  const ready = ws => !!ws?.ready && !!ws.entity && currentHp(ws.role) > 0;
  const undress = r => { if (r.look?.some(e => LOOKS.has(e.kind))) r.look = r.look.filter(e => !LOOKS.has(e.kind)); };

  // The player who stops; the other one stays seated alone.
  function part(ws) {
    const p = pairs.get(ws.role.id);
    if (!p) return;
    const other = p.a === ws ? p.b : p.a;
    pairs.delete(p.a.role.id); pairs.delete(p.b.role.id);
    undress(ws.role); undress(other.role);
    if (p.done) return;
    notice(ws, p.kind === DUAL ? 'Bạn đã hủy song tu với đối phương' : 'Trị thương đã bị gián đoạn.');
    notice(other, p.kind === DUAL ? 'Đối phương đã ngừng song tu.' : 'Trị thương đã bị gián đoạn.');
    meditation.sync(other);
  }
  meditation.watch({ stopped: part, factor: ws => (pairs.get(ws.role.id)?.kind === DUAL ? rules.gain : 1) });

  // Why these two cannot sit together now; '' when they can. `a` is the one the text goes to.
  function problem(kind, a, b) {
    const heal = kind === HEAL, what = heal ? 'trị thương' : 'song tu';
    if (!b || b === a) return b ? (heal ? 'Không thể trị thương bản thân' : 'Không thể song tu một mình') : heal ? 'Đối tượng trị thương không tồn tại' : 'Đối phương không trực tuyến.';
    if (where(a) !== where(b)) return `Người chơi phải cùng bản đồ mới có thể ${what}.`;
    if (!ready(b)) return `Đối phương không thể ${what} lúc này.`;
    if (far(a, b)) return heal ? 'Cự ly quá xa không thể gửi lời trị thương tới đối phương' : 'Đối phương cách bạn quá xa, đến gần mới có thể song tu';
    if (pairs.has(a.role.id)) return pairs.get(a.role.id).kind === HEAL ? 'Bạn đang ở trạng thái trị thương' : 'Bạn đang ở trạng thái song tu';
    if (pairs.has(b.role.id)) return pairs.get(b.role.id).kind === HEAL ? 'Đối phương đang ở trạng thái trị thương' : 'Đối phương đã song tu với người khác';
    if (fighting(a)) return `Đang treo máy không thể ${what}`;
    if (fighting(b)) return `Đối phương đang tự đánh, không thể ${what}`;
    if (riding(a)) return `Đang cưỡi thú không thể ${what}`;
    if (riding(b)) return `Đối phương đang cưỡi thú, không thể ${what}`;
    if (!meditation.allowed(a)) return `Không thể ${what} lúc này.`;
    if (!meditation.allowed(b)) return `Đối phương không thể ${what} lúc này.`;
    return '';
  }
  function begin(kind, a, b) {
    for (const ws of [a, b]) if (!meditation.sit(ws)) return notice(a, 'Không thể ngồi thiền lúc này.');
    const pair = { kind, a, b, until: now() + rules.healSecs * 1000, done: false };
    pairs.set(a.role.id, pair); pairs.set(b.role.id, pair);
    const dress = (ws, mate, look) => { undress(ws.role); (ws.role.look ||= []).push({ kind: look, avatar: mate.role.id }); };
    dress(a, b, kind === DUAL ? LOOK.dual : LOOK.healer); dress(b, a, kind === DUAL ? LOOK.dual : LOOK.patient);
    meditation.sync(a); meditation.sync(b);
  }
  function healed(p) {
    const { a, b } = p, r = a.role, today = day(now());
    p.done = true; part(a);
    if (effects.has(b.entity, WOUND)) effects.remove(b.entity, WOUND);
    const max = stats(b.role).hp; b.role.combat.hp = max;
    for (const peer of world.observers(b.entity)) send(peer, 110, w => w.u32(b.role.id).i32(max).i32(max));
    if (r.healed?.day !== today) r.healed = { day: today, n: 0 };
    const exp = r.healed.n < rules.healRewardsPerDay ? r.level * rules.healExpPerLevel : 0;
    if (exp) { r.healed.n++; reward(a, exp, 0); }
    for (const ws of [a, b]) { send(ws, 1013, w => w.u32(b.role.id).i32(0).i32(exp)); meditation.sync(ws); refresh(ws); }
    notice(a, exp ? `Trị thương cho ${b.role.name} thành công: +${exp} EXP.` : `Trị thương cho ${b.role.name} thành công (hôm nay đã nhận đủ kinh nghiệm trị thương).`);
    notice(b, `${r.name} đã trị thương xong cho bạn.`);
    save();
  }

  function search(ws, kind, page, name) {
    page = Math.max(1, page);
    const want = name.trim().toLowerCase(), r = ws.role;
    const all = [...clients].filter(p => p !== ws && ready(p) && where(p) === where(ws) && p.role.name.toLowerCase().includes(want) && (kind === DUAL || hurt(p)))
      .sort((p, q) => Math.hypot(p.role.x - r.x, p.role.y - r.y) - Math.hypot(q.role.x - r.x, q.role.y - r.y));
    const rows = all.slice((page - 1) * rules.pageSize, page * rules.pageSize);
    // The client ignores an empty first page, so say it.
    if (!all.length) notice(ws, kind === DUAL ? 'Không tìm thấy người chơi trong bản đồ này.' : 'Không có người chơi bị thương phù hợp trong bản đồ này.');
    send(ws, 1010, w => { w.u8(kind).i16(page).u8(rows.length); for (const { role: o } of rows) w.u32(o.id).str(o.name).u16(o.level).u8(o.party || 0); });
  }
  function ask(ws, kind, id) {
    const target = online(id), why = problem(kind, ws, target);
    if (why) return notice(ws, why);
    if (kind === HEAL && !hurt(target)) return notice(ws, 'Nhân vật này không bị thương, không cần trị thương.');
    if (target.role.meditating) return begin(kind, ws, target);              // "ở trạng thái ngồi thiền sẽ không cần đối phương đồng ý"
    const key = `${id}:${ws.role.id}:${kind}`;
    if ((asks.get(key) || 0) > now()) return notice(ws, kind === DUAL ? 'Bạn đã mời đối phương song tu, hãy thử lại sau!' : 'Bạn đã gửi lời mời trị thương cho đối phương!');
    asks.set(key, now() + rules.inviteSecs * 1000);
    notice(ws, kind === DUAL ? 'Lời mời song tu đã gửi, hãy chờ xác nhận' : 'Bạn đã gửi lời mời trị thương cho đối phương!');
    if (social?.muted?.(target.role, ws.role.id)) return;
    const r = ws.role;
    send(target, 1011, w => w.u8(kind).u32(r.id).str(r.name).u16(r.level).str(guildName(r)).u8(r.party || 0).u8(r.head || 0));
  }
  function answer(ws, kind, id, yes) {
    const key = `${ws.role.id}:${id}:${kind}`, until = asks.get(key), from = online(id);
    asks.delete(key);
    if (!yes) { if (until && from) notice(from, kind === DUAL ? 'Người chơi từ chối lời mời song tu của bạn' : 'Người chơi từ chối lời mời trị thương của bạn'); return; }
    if (!(until > now())) return notice(ws, 'Lời mời đã hết hạn.');
    const why = problem(kind, ws, from);
    if (why) return notice(ws, why);
    if (kind === HEAL && !hurt(ws)) return notice(ws, 'Bạn không còn bị thương.');
    begin(kind, from, ws);
  }
  function handle(ws, id, b) {
    if (id < 1000 || id > 1002) return false;
    let at = 0;
    const take = n => { if (at + n > b.length) throw Error('pair length'); return (at += n) - n; };
    const kind = b.readUInt8(take(1));
    if (id === 1000) {
      const page = b.readInt16BE(take(2)), n = b.readUInt16BE(take(2)), from = take(n), name = b.toString('utf8', from, from + n);
      if (at !== b.length) throw Error('pair length');
      if (ws.ready && ws.entity && (kind === DUAL || kind === HEAL)) search(ws, kind, page, name);
      return true;
    }
    const who = b.readUInt32BE(take(4)), yes = id === 1002 ? b.readUInt8(take(1)) === 1 : false;
    if (id === 1002 && at < b.length) take(1);
    if (at !== b.length) throw Error('pair length');
    if (!ws.ready || !ws.entity || (kind !== DUAL && kind !== HEAL)) return true;
    if (id === 1001) ask(ws, kind, who); else answer(ws, kind, who, yes);
    return true;
  }
  function tick(ws) {
    const p = pairs.get(ws.role.id);
    if (!p || p.a !== ws) return;
    if (!ready(p.b) || far(p.a, p.b)) return part(ws), meditation.sync(ws);
    if (p.kind === HEAL && now() >= p.until) healed(p);
  }
  return { handle, tick,
    login(ws) { if (!pairs.has(ws.role.id)) undress(ws.role); },             // a save written while a pair sat
    leave(ws) { meditation.stop(ws); for (const key of asks.keys()) if (key.split(':').slice(0, 2).includes(String(ws.role.id))) asks.delete(key); },
    partner: r => { const p = pairs.get(r.id); return p ? (p.a.role === r ? p.b : p.a).role.id : 0; } };
};
Object.assign(module.exports, { packets, rules });
