// Thích Khách (the client's "cisha" module, chunk-BL6TMPPL, main.js) and Tiền Trang Ngầm, both at Lục Tiểu Phụng.
// docs/PROTOCOL-THICH-KHACH.md:
//   C 302/304/305 with task 20001        accept / hand in / give up: the contract is a quest of type 7
//   C 1944 Order    u8 0 show, 1 new target (5 tpoint)            -> S 1963
//   C 1945 Reward   u8 0 contract, 1 revenge, 2 new revenge prizes (1 tpoint), 3 introduction -> S 1964
//   C 1946 Claim    ()                                            takes the Bạc lẻ
//   C 1947 Avenge   i32 row                                       takes one revenge prize
//   C 1948 Bank     ()                                            -> S 1965
//   C 1949 Exchange i32 row, i16 count                            -> S 1965
//   C 1950 Clue     i32 npcId, u8 1                               -> S 1966, one clue more each time
//   S 1962 State    u8 status, i32 seconds left, u8 taken, u8 limit, u8 flags (1 reward, 2 revenge prize, 4 has a foe,
//                   128 hidden), i32 foe seconds left, i32 target id
//   S 1967 Marks    u8 full, u16 n, n x (u32 id, u8 on)           who wears the assassin's disguise; expires after 12 s
// status: 0 none, 1 hunting, 2 done, 3 out of time, 4 failed. An assassin may strike the target anywhere, and anyone
// who is not hunting may strike a disguised assassin (the client's pkExempt); pvp.cjs asks marked() for that.
// LOCAL: data/cisha.json, the choice of target, a contract fails when the assassin is beaten, Võ Lâm Lệnh as "VIP".
const cfg = require('../../data/cisha.json');
const npcNear = (scenes, r, id) => scenes.get(r.scene)?.npcs?.find(n => n.id === id && Math.max(Math.abs(n.x - r.x), Math.abs(n.y - r.y)) <= 8);
const TASK = 20001, TYPE = 7, VIP_BUFF = 80000, MARK_MS = 5000;
const NONE = 0, HUNT = 1, DONE = 2, LATE = 3, FAILED = 4;
const ACT = { accept: 1, complete: 3, abandon: 4 };
const SIZES = { 1944: 1, 1946: 0, 1948: 0, 1949: 6, 1950: 5 };
const PARTIES = ['Tân thủ', 'Thiếu Lâm', 'Toàn Chân', 'Cổ Mộ', 'Đào Hoa Đảo', 'Bạch Đà Sơn', 'Minh Giáo'];

module.exports = function cisha({ send, save, clients, roles, scenes, inventory, power = () => 0, refresh, setTarget, partyName = p => PARTIES[p] || 'Phái ' + p,
  now = Date.now, random = Math.random }) {
  const notice = (ws, text) => send(ws, 112, w => w.u8(1).str(text));
  const online = id => [...clients].find(p => p.ready && p.role?.id === id);
  const byId = id => roles().find(r => r.id === id);
  const today = () => { const d = new Date(now()); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
  const near = r => !!npcNear(scenes, r, cfg.npc.id);
  function book(r) {
    const c = r.cisha ||= { status: NONE, taken: 0, day: today(), silver: 0 };
    if (c.day !== today()) { c.day = today(); c.taken = 0; }
    if (c.foe && c.foe.until <= now()) delete c.foe;
    return c;
  }
  const limit = r => ((r.combat?.effects?.[VIP_BUFF]?.until || 0) > now() ? cfg.vipMax : cfg.dailyMax);
  const allowed = r => { const c = book(r); return c.status === NONE && !c.reward && !c.avenge && c.taken < limit(r) && (r.level || 1) >= cfg.minLevel && power(r) >= cfg.minPower; };
  const guildOf = id => roles().map(r => r.guildData).filter(Boolean).find(g => g.members.some(m => m.id === id))?.name || '';

  // ---- Quest rows -----------------------------------------------------------------------------
  const npcRow = scenes.get(cfg.npc.scene)?.npcs?.find(n => n.id === cfg.npc.id) || { x: 0, y: 0, name: 'Lục Tiểu Phụng' };
  const npc = { id: cfg.npc.id, name: npcRow.name, sceneId: cfg.npc.scene, sceneName: scenes.get(cfg.npc.scene)?.name || '', x: npcRow.x, y: npcRow.y };
  const text = 'Tìm và hạ người chơi ghi trên Thích Khách Mật Lệnh trong 3 giờ, rồi về gặp Lục Tiểu Phụng nhận thưởng.';
  const quest = { id: TASK, type: TYPE, name: 'Thích Khách Mật Lệnh', level: cfg.minLevel, canAbandon: true, acceptNpc: npc, endNpc: npc, rewards: [], objectives: [],
    publishDes: text, unEndDes: text, endDes: 'Mục tiêu đã bị hạ. Hãy về gặp Lục Tiểu Phụng.', targetDes: 'Hạ mục tiêu trên mật lệnh', dialogs: [] };
  const questState = r => { const s = book(r).status; return s === DONE ? 2 : s !== NONE ? 1 : allowed(r) ? 0 : -1; };
  function questRow(ws) {
    const s = questState(ws.role);
    if (s < 0) { if (ws.cishaShown) send(ws, 322, w => w.i32(TASK).u8(4).u8(0)); ws.cishaShown = false; return; }
    if (!ws.cishaShown) send(ws, 321, w => require('./tasks.cjs').writeInfo(w, quest));
    ws.cishaShown = true;
    send(ws, 322, w => w.i32(TASK).u8(s).u8(0));
  }
  const menu = (r, id) => { const s = id === cfg.npc.id ? questState(r) : -1; return s < 0 ? [] : [[quest, s]]; };
  const result = (ws, act, ok, npcId) => send(ws, 324, w => w.u8(act).i32(TASK).u8(ok ? 1 : 0).i32(npcId));

  // ---- State, order, marks ----------------------------------------------------------------------
  const secs = until => Math.max(0, Math.ceil(((until || 0) - now()) / 1000));
  function state(ws) {
    const r = ws.role, c = book(r);
    send(ws, 1962, w => w.u8(c.status).i32(c.status === HUNT ? secs(c.until) : 0).u8(c.taken).u8(limit(r))
      .u8((c.reward ? 1 : 0) | (c.avenge ? 2 : 0) | (c.foe ? 4 : 0)).i32(c.foe ? secs(c.foe.until) : 0).i32(c.status === HUNT ? c.target : 0));
    questRow(ws);
  }
  function order(ws) {
    const c = book(ws.role), t = c.status === HUNT && byId(c.target);
    if (!t) return;
    send(ws, 1963, w => w.str(t.name).u16(t.level || 1).str(guildOf(t.id)).u8(1).u8(online(t.id) ? 1 : 0)
      .str(scenes.get(t.scene)?.name || '').i16(t.x || 0).i16(t.y || 0).i32(t.scene || 0));
  }
  // Someone to hunt: online first, then the nearest level; never oneself or a character of the same account.
  function pick(r, not = 0) {
    const all = roles().filter(t => t !== r && t.id !== not && (t.level || 1) >= cfg.minLevel && (!t.account || t.account !== r.account));
    const here = all.filter(t => online(t.id)), pool = (here.length ? here : all).sort((a, b) => Math.abs(a.level - r.level) - Math.abs(b.level - r.level)).slice(0, 10);
    return pool[Math.floor(random() * pool.length)];
  }
  function hunt(r, target) { const c = book(r); c.target = target.id; setTarget(r, target.id, c.until - now()); }
  function stop(r, status) { const c = book(r); c.status = status; delete c.target; delete c.until; setTarget(r, 0); }
  // Is this player an assassin in disguise, that anyone not hunting may strike?
  const hunting = r => r.cisha?.status === HUNT && r.cisha.until > now();
  const marked = (a, victim) => hunting(victim) && !hunting(a);
  function marks(ws) {
    if (now() - (ws.cishaMarkAt || 0) < MARK_MS) return;
    ws.cishaMarkAt = now();
    const rows = [...clients].filter(p => p !== ws && p.ready && p.role?.scene === ws.role.scene && (p.entity?.place ?? 0) === (ws.entity?.place ?? 0) && hunting(p.role));
    if (!rows.length && !ws.cishaMarks) return;
    ws.cishaMarks = rows.length;
    send(ws, 1967, w => { w.u8(1).u16(rows.length); for (const p of rows) w.u32(p.role.id).u8(1); });
  }

  // ---- Contract ---------------------------------------------------------------------------------
  function accept(ws, npcId) {
    const r = ws.role, c = book(r);
    const target = npcId === cfg.npc.id && near(r) && allowed(r) ? pick(r) : null;
    const error = npcId !== cfg.npc.id || !near(r) ? 'Hãy đến gặp Lục Tiểu Phụng để nhận nhiệm vụ.' : (r.level || 1) < cfg.minLevel ? `Cần đạt cấp ${cfg.minLevel} để nhận nhiệm vụ Thích Khách.`
      : c.reward || c.avenge ? 'Hãy nhận phần thưởng lần trước đã.' : c.status !== NONE ? 'Đang có nhiệm vụ Thích Khách.' : c.taken >= limit(r) ? 'Hôm nay đã hết lượt nhận nhiệm vụ Thích Khách.'
      : !target ? 'Hiện chưa có mục tiêu phù hợp.' : null;
    if (error) { notice(ws, error); return result(ws, ACT.accept, false, npcId); }
    c.status = HUNT; c.taken++; c.until = now() + cfg.minutes * 60000;
    hunt(r, target);
    save(); result(ws, ACT.accept, true, npcId); state(ws); order(ws);
    notice(ws, `Mục tiêu: ${target.name} (cấp ${target.level}). Thời hạn ${cfg.minutes / 60} giờ.`);
  }
  function abandon(ws) {
    const c = book(ws.role), ok = [HUNT, LATE, FAILED].includes(c.status);
    if (ok) { stop(ws.role, NONE); save(); }
    result(ws, ACT.abandon, ok, 0); state(ws);
  }
  function claim(ws) {
    const c = book(ws.role), n = c.reward;
    if (!n) return;
    delete c.reward; c.silver = (c.silver || 0) + n; stop(ws.role, NONE);
    save(); state(ws); notice(ws, `Nhận được ${n} Bạc lẻ. Hiện có ${c.silver}, đổi tại Tiền Trang Ngầm.`);
  }
  // pvp.cjs reports every player kill: `kind` is the reason the blow was allowed ('cisha' for a contract).
  function killed(ws, peer, kind) {
    const r = ws.role, v = peer.role, mine = book(r), theirs = book(v);
    const revenge = mine.foe?.id === v.id;
    if (kind === 'cisha' && mine.status === HUNT) {
      stop(r, DONE);
      mine.reward = cfg.silverBase + Math.floor((v.level || 1) / cfg.silverStep);
      theirs.foe = { id: r.id, until: now() + cfg.minutes * 60000, clues: 0 };
      notice(ws, 'Đã hoàn thành nhiệm vụ Thích Khách, đừng quên nhận thưởng!');
      notice(peer, 'Bạn bị thích khách hạ. Hãy hỏi Lục Tiểu Phụng manh mối để phục thù.');
    }
    if (theirs.status === HUNT) { stop(v, FAILED); notice(peer, 'Bạn đã bị hạ, nhiệm vụ Thích Khách thất bại.'); }
    if (revenge) { delete mine.foe; mine.avenge = prizes(); notice(ws, 'Đã tiêu diệt kẻ thù, đừng quên nhận thưởng!'); }
    save(); state(ws); state(peer);
  }

  // ---- Revenge ----------------------------------------------------------------------------------
  function prizes() {
    const pool = cfg.avenge.slice(), out = [];
    while (pool.length && out.length < cfg.avengeChoices) { const [[item, count]] = pool.splice(Math.floor(random() * pool.length), 1); out.push({ id: out.length + 1, item, count }); }
    return out;
  }
  function clue(ws, npcId) {
    const r = ws.role, c = book(r);
    if (npcId !== cfg.npc.id || !near(r) || !c.foe) return;
    const foe = byId(c.foe.id);
    if (!foe) { delete c.foe; save(); return state(ws); }
    if (c.foe.clues < cfg.clues) { c.foe.clues++; save(); }
    const letters = [...foe.name], all = [[1, letters[foe.id % letters.length]], [4, String(foe.level || 1)], [2, guildOf(foe.id) || 'Chưa vào bang'], [3, partyName(foe.party || 0)]];
    const rows = all.slice(0, c.foe.clues);
    send(ws, 1966, w => { w.i32(npcId).u8(rows.length); for (const [kind, s] of rows) w.u8(kind).str(s); w.u8(cfg.clues - c.foe.clues); });
  }
  function sendPrizes(ws, rows) {
    inventory.held?.(ws, rows.map(p => ({ id: p.item })));
    send(ws, 1964, w => { w.u8(1).u8(rows.length); for (const p of rows) w.i32(p.id).i32(p.item).i32(p.count); });
  }
  function takePrize(ws, row) {
    const c = book(ws.role), p = c.avenge?.find(p => p.id === row);
    if (!p) return;
    if (!inventory.receive(ws.role, [{ id: p.item, count: p.count }])) return notice(ws, 'Túi đồ đã đầy.');
    delete c.avenge;
    save(); refresh(ws); state(ws); notice(ws, `Nhận được ${name(p.item)} x${p.count}.`);
  }
  const name = id => require('./inventory.cjs').itemDefinitions.find(d => d.id === id)?.name || 'vật phẩm';
  function pay(ws, cost) {
    const wallet = ws.role.wallet;
    if ((wallet?.gold || 0) < cost) { notice(ws, `Không đủ tpoint (cần ${cost}).`); return false; }
    wallet.gold -= cost; return true;
  }
  function intro(ws) {
    send(ws, 1964, w => { w.u8(3).i32(0).i32(cfg.silverBase).i32(cfg.silverStep).u8(cfg.avengeChoices).u16(cfg.minLevel).i32(cfg.minPower).u8(0).u8(0)
      .u16(cfg.minutes).u8(cfg.dailyMax).u8(cfg.vipMax).i32(npc.id).str(npc.name).i32(npc.sceneId).str(npc.sceneName).i16(npc.x).i16(npc.y); });
  }

  // ---- Tiền Trang Ngầm --------------------------------------------------------------------------
  function bank(ws) {
    inventory.held?.(ws, cfg.bank.map(([id]) => ({ id })));
    send(ws, 1965, w => { w.i32(book(ws.role).silver || 0).u8(cfg.bank.length); cfg.bank.forEach(([item, silver], i) => w.i32(i + 1).i32(item).i32(silver)); w.u8(near(ws.role) ? 1 : 0); });
  }
  function exchange(ws, row, count) {
    const r = ws.role, c = book(r), offer = cfg.bank[row - 1];
    const error = !near(r) ? 'Hãy đến gặp Lục Tiểu Phụng để đổi vật phẩm.' : !offer || count < 1 || count > 999 ? 'Số lượng đổi không hợp lệ.'
      : (c.silver || 0) < offer[1] * count ? 'Không đủ Bạc lẻ.' : !inventory.receive(r, [{ id: offer[0], count }]) ? 'Túi đồ đã đầy.' : null;
    if (error) return notice(ws, error);
    c.silver -= offer[1] * count;
    save(); refresh(ws); bank(ws); notice(ws, `Đổi thành công ${name(offer[0])} x${count}.`);
  }

  function handle(ws, id, b) {
    if (id === 302 || id === 304 || id === 305) {
      if (b.length !== (id === 305 ? 4 : 8) || b.readInt32BE(id === 305 ? 0 : 4) !== TASK) return false;
      if (!ws.ready) return true;
      if (id === 302) accept(ws, b.readInt32BE(0));
      else if (id === 305) abandon(ws);
      else { const ok = near(ws.role) && !!book(ws.role).reward; if (ok) claim(ws); result(ws, ACT.complete, ok, b.readInt32BE(0)); }
      return true;
    }
    if (id === 1945) {
      if (b.length !== 1) throw Error('cisha length');
      if (!ws.ready) return true;
      const c = book(ws.role);
      if (b[0] === 0) send(ws, 1964, w => w.u8(0).i32(c.reward || 0));
      else if (b[0] === 1) sendPrizes(ws, c.avenge || []);
      else if (b[0] === 2) { if (c.avenge && pay(ws, cfg.avengeCost)) { c.avenge = prizes(); save(); refresh(ws); sendPrizes(ws, c.avenge); } }
      else if (b[0] === 3) intro(ws);
      return true;
    }
    if (id === 1947) {
      // Older callers name a killer to pursue here (pvp.cjs avenge); the client only names a prize row.
      if (b.length !== 4) throw Error('cisha length');
      if (!ws.ready || !ws.role.cisha?.avenge) return false;
      takePrize(ws, b.readInt32BE(0)); return true;
    }
    if (SIZES[id] === undefined) return false;
    if (b.length !== SIZES[id]) throw Error('cisha length');
    if (!ws.ready) return true;
    if (id === 1944) {
      const c = book(ws.role);
      if (b[0] === 1 && c.status === HUNT) {
        const target = pick(ws.role, c.target);
        if (!target) notice(ws, 'Hiện chưa có mục tiêu khác.');
        else if (pay(ws, cfg.orderCost)) { hunt(ws.role, target); save(); refresh(ws); state(ws); }
      }
      order(ws);
    } else if (id === 1946) claim(ws);
    else if (id === 1948) bank(ws);
    else if (id === 1949) exchange(ws, b.readInt32BE(0), b.readInt16BE(4));
    else clue(ws, b.readInt32BE(0));
    return true;
  }
  function tick(ws) {
    const c = ws.role.cisha;
    if (c?.status === HUNT && c.until <= now()) { stop(ws.role, LATE); save(); notice(ws, 'Nhiệm vụ Thích Khách đã quá giờ.'); state(ws); }
    // The target's character was deleted: hand out another one, at no cost.
    else if (c?.status === HUNT && !byId(c.target)) { const t = pick(ws.role); if (t) hunt(ws.role, t); else stop(ws.role, NONE); save(); state(ws); }
    marks(ws);
  }
  function login(ws) { ws.cishaShown = false; ws.cishaMarks = 0; ws.cishaMarkAt = 0; state(ws); }
  return { handle, login, tick, menu, killed, marked, state: r => book(r) };
};
module.exports.packets = { sizes: SIZES };
module.exports.cfg = cfg;
module.exports.TASK = TASK;
