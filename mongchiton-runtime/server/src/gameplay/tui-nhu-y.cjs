// Túi Như Ý (7011 small, 7012 large): a board of eight cards, four of which the player turns, then a free draw. Client
// plugin `tuinhuy` in main.js, readers in chunk-4T5OECR2.js (base build chunk-J6NVVHPN.js); the same on both builds.
//   using the bag                              -> S1314 i32 bag: the client asks for the mode (3 Thường, 4 Càn Khôn)
//   C1143 Start i32 bag, u8 mode, u8 op        op 0 a new game, 1 a free refresh -> S1315
//   C1144 Flip  i32 bag, u8 mode, u8 card      -> S1316
//   C1145 Rest  i32 bag, u8 mode               sent after the fourth flip -> S1317, the cards left over
//   C1146 Draw  i32 bag, u8 kind               kind 1 / 2 the free draw, 3 the super draw -> S1318
//   C1147 Claim i32 bag, u8 mode, u8 give up   mode 4 pays only here; mode 0: prizes left from an earlier game -> S1319
//   S1315 Board   i32 bag, u8 mode, items, u8 Hỗn Độn Khí, str best prizes (;), u8 refreshes, u8 resumed (face down)
//   S1316 Flip    i32 bag, u8 mode, u8 card, item, u8 Khí, u8 flips, i16 next (stones for the next one, or -kind: a draw), u8 super
//   S1317 Rest    i32 bag, u8 mode, items, u8 Khí          S1318 Draw  i32 bag, u8 kind, 23 items, item won
//   S1319 Claimed i32 bag, u8 mode (0 closes), u8 0, i8 -kind of the draw that follows    S1320 Unclaimed i32 bag, u8 mode, items
//   item: i32 id, i16 count, u8 quality, u8 best, i32 0, u8 0, u8 stars, u8 n lines; items: u8 n first
// Every prize is decided here when the card is turned; the card number only says which one to turn. A game survives a
// logout: it is shown again after the login, and when a bag is used. docs/PROTOCOL-TUI-NHU-Y.md; numbers: data/tui-nhu-y.json.
const rules = require('../../data/tui-nhu-y.json');
const { count, take } = require('./kungfu-common.cjs');
const { give } = require('./gift-events.cjs');
const { qualityOf } = require('./inventory.cjs');

const packets = { sizes: { 1143: 6, 1144: 6, 1145: 5, 1146: 5, 1147: 6 } };
const STONE = rules.stone, SUPER = 3, CARDS = 8, FLIPS = 4, DRAW_CARDS = 24, RESUME_MS = 3000;
const isBag = id => Object.hasOwn(rules.bags, id), drawOf = mode => (mode === 4 ? 2 : 1);

module.exports = function createTuiNhuY({ send, save = () => {}, notice, defs, inventory, refresh = () => {}, now = Date.now, random = Math.random }) {
  const nameOf = id => defs.get(id)?.name || String(id);
  // r.tuinhuy = { chaos, game: { bag, mode, cards: [prize index], flips, refresh, won: [prize index] }, draws: [{ bag, kind }] }
  // A won prize of mode 4 waits in `won`; mode 3 pays at once. `draws` are the free draws still to take.
  function book(r) {
    const t = r.tuinhuy ||= {}; t.chaos ||= 0; t.draws ||= [];
    if (t.game && (!isBag(t.game.bag) || !rules.modes[t.game.mode])) t.game = null;
    t.draws = t.draws.filter(d => isBag(d.bag));
    return t;
  }
  const prizeOf = (bag, i, times = 1) => { const [id, n, , best] = rules.bags[bag][i]; return { id, count: n * times, best }; };
  const item = (w, p) => w.i32(p.id).i16(p.count).u8(qualityOf({ id: p.id }) || 0).u8(p.best ? 1 : 0).i32(0).u8(0).u8(0).u8(0);
  const items = (w, list) => { w.u8(list.length); for (const p of list) item(w, p); };
  const pick = (bag, only = () => true) => {
    const list = rules.bags[bag].map((p, i) => [i, p[2], p]).filter(v => only(v[2]));
    let t = random() * list.reduce((n, v) => n + v[1], 0);
    return (list.find(v => (t -= v[1]) < 0) || list[0])[0];
  };
  // One of every prize, the other places by weight.
  function deal(bag) {
    const cards = rules.bags[bag].map((_, i) => i);
    while (cards.length < CARDS) cards.push(pick(bag));
    for (let i = cards.length - 1; i > 0; i--) { const j = Math.min(i, Math.floor(random() * (i + 1))); [cards[i], cards[j]] = [cards[j], cards[i]]; }
    return cards;
  }
  const best = bag => rules.bags[bag].filter(p => p[3]).map(p => `${nameOf(p[0])}*${p[1]}`).join(';');
  const known = (ws, list) => inventory.held(ws, list.map(p => ({ id: p.id })));
  function board(ws, t, resumed) {
    const g = t.game, list = g.cards.map(i => prizeOf(g.bag, i));
    known(ws, list);
    send(ws, 1315, w => { w.i32(g.bag).u8(g.mode); items(w, list); w.u8(t.chaos).str(best(g.bag)).u8(g.refresh).u8(resumed ? 1 : 0); });
  }
  const claimed = (ws, bag, mode, draw = 0) => send(ws, 1319, w => w.i32(bag).u8(mode).u8(0).u8(draw & 255));
  function unclaimed(ws, g) {
    const list = g.won.map(i => prizeOf(g.bag, i)); known(ws, list);
    send(ws, 1320, w => { w.i32(g.bag).u8(0); items(w, list); });
  }

  // The bag itself: go on with what is open, else ask for the mode. The bag is spent by C1143.
  function use(ws, it) {
    if (!isBag(it.id)) return false;
    if (resume(ws)) return true;
    inventory.held(ws, [{ id: STONE }]);
    send(ws, 1314, w => w.i32(it.id));
    return true;
  }
  function resume(ws) {
    const t = book(ws.role), g = t.game;
    if (t.draws.length) { ws.nhuYOffer = true; offer(ws, t); return true; }
    if (g && g.flips >= FLIPS) return unclaimed(ws, g), true;
    if (g && g.flips > 0) {
      const cost = rules.modes[g.mode].flips[g.flips];
      notice(ws, `Tiếp tục ván ${rules.modes[g.mode].name} đang chơi: còn ${FLIPS - g.flips} lượt lật.` + (cost ? ` Thẻ tiếp theo cần ${cost} ${nameOf(STONE)}.` : ''));
      return board(ws, t, true), true;
    }
    return g ? (board(ws, t, false), true) : false;
  }
  // A draw that is still open is shown by S1319 with its kind.
  const offer = (ws, t, at = 0) => claimed(ws, t.draws[at].bag, t.draws[at].kind === 2 ? 4 : 3, -t.draws[at].kind);

  function start(ws, bag, mode, op) {
    const r = ws.role, t = book(r), rule = rules.modes[mode], g = t.game;
    if (op === 1) {
      if (!g || g.flips || g.bag !== bag || g.mode !== mode || g.refresh < 1) return notice(ws, 'Không còn lượt làm mới.');
      g.refresh--; g.cards = deal(bag); save(); return board(ws, t, false);
    }
    if (op !== 0 || !isBag(bag) || !rule) return notice(ws, 'Vật phẩm không hợp lệ.');
    if (t.draws.length) return notice(ws, 'Hãy rút thưởng miễn phí của ván trước.'), offer(ws, t);
    if (g) return notice(ws, 'Ván trước chưa kết thúc.'), g.flips >= FLIPS ? unclaimed(ws, g) : board(ws, t, g.flips > 0);
    if (count(r, bag) < 1) return notice(ws, `Không đủ ${nameOf(bag)}.`);
    if (count(r, STONE) < rule.start) return notice(ws, `Cần ${rule.start} ${nameOf(STONE)} để bắt đầu.`);
    take(r, [[bag, 1], [STONE, rule.start]]);
    t.game = { bag, mode, cards: deal(bag), flips: 0, refresh: rules.refresh, won: [] };
    save(); refresh(ws); board(ws, t, false);
  }

  function flip(ws, bag, mode, card) {
    const r = ws.role, t = book(r), g = t.game;
    if (!g || g.bag !== bag || g.mode !== mode || g.flips >= FLIPS || card >= CARDS) return notice(ws, 'Không thể lật thẻ này.');
    const cost = rules.modes[mode].flips[g.flips], before = r.inventory.slots.map(it => ({ ...it }));
    if (count(r, STONE) < cost) return notice(ws, `Không đủ ${nameOf(STONE)}, cần ${cost}.`);
    if (cost) take(r, [[STONE, cost]]);
    const at = Math.min(g.cards.length - 1, Math.floor(random() * g.cards.length)), prize = prizeOf(bag, g.cards[at]);
    if (mode === 3 && !give(inventory, defs, r, [[prize.id, prize.count]])) { r.inventory.slots = before; return notice(ws, 'Túi đồ đã đầy, hãy dọn bớt rồi lật tiếp.'); }
    const [won] = g.cards.splice(at, 1);
    if (mode === 4) g.won.push(won);
    g.flips++; t.chaos = Math.min(rules.chaos.max, t.chaos + rules.chaos.perFlip);
    const last = g.flips === FLIPS, big = last && superDraw(t);
    // Thường is paid already: the draw opens with the fourth card. Càn Khôn waits for C1147.
    if (last && mode === 3) { t.rest = { bag, mode, cards: g.cards }; t.draws.push({ bag, kind: drawOf(mode) }); if (big) t.draws.push({ bag, kind: SUPER }); t.game = null; }
    else if (big) g.big = true;
    save(); known(ws, [prize]); if (cost || mode === 3) refresh(ws);
    send(ws, 1316, w => { w.i32(bag).u8(mode).u8(card); item(w, prize); w.u8(t.chaos).u8(g.flips).i16(last ? (mode === 3 ? -drawOf(mode) : 0) : rules.modes[mode].flips[g.flips]).u8(big && mode === 3 ? 1 : 0); });
  }
  function superDraw(t) {
    if (t.chaos < rules.chaos.max || random() >= rules.chaos.chance) return false;
    t.chaos = 0; return true;
  }
  function rest(ws, bag, mode) {
    const t = book(ws.role), g = t.game?.flips >= FLIPS ? t.game : t.rest;
    if (!g || g.bag !== bag || g.mode !== mode) return notice(ws, 'Ván này chưa kết thúc.');
    const list = g.cards.map(i => prizeOf(bag, i)); known(ws, list);
    send(ws, 1317, w => { w.i32(bag).u8(mode); items(w, list); w.u8(t.chaos); });
    delete t.rest;
  }
  function claim(ws, bag, mode, giveUp) {
    const r = ws.role, t = book(r), g = t.game;
    if (!g || g.mode !== 4 || g.flips < FLIPS || giveUp > 1) { notice(ws, 'Không có phần thưởng nào chờ nhận.'); return claimed(ws, bag, 0); }
    const back = rules.modes[4].back, list = g.won.map(i => prizeOf(g.bag, i));
    if (!give(inventory, defs, r, giveUp ? [[STONE, back]] : list.map(p => [p.id, p.count]))) return notice(ws, 'Túi đồ đã đầy, hãy dọn bớt rồi nhận.');
    t.draws.push({ bag: g.bag, kind: drawOf(4) }); if (g.big) t.draws.push({ bag: g.bag, kind: SUPER });
    t.game = null; save(); refresh(ws);
    notice(ws, giveUp ? `Đã trả lại ${back} ${nameOf(STONE)}.` : `Nhận được ${list.map(p => `${nameOf(p.id)} x${p.count}`).join(', ')}.`);
    offer(ws, t);
  }
  function draw(ws, bag, kind) {
    const r = ws.role, t = book(r), at = t.draws.findIndex(d => d.kind === kind && d.bag === bag);
    if (at < 0) return notice(ws, 'Không có lượt rút thưởng miễn phí.');
    const big = kind === SUPER, times = big ? rules.superTimes : 1, only = big ? p => p[3] : undefined;
    const prize = prizeOf(bag, pick(bag, only), times);
    if (!give(inventory, defs, r, [[prize.id, prize.count]])) return notice(ws, 'Túi đồ đã đầy, hãy dọn bớt rồi rút lại.'), offer(ws, t, at);
    t.draws.splice(at, 1); save();
    const others = Array.from({ length: DRAW_CARDS - 1 }, () => prizeOf(bag, pick(bag, only), times));
    known(ws, [prize, ...others]); refresh(ws);
    send(ws, 1318, w => { w.i32(bag).u8(kind); items(w, others); item(w, prize); });
    notice(ws, `Rút được ${nameOf(prize.id)} x${prize.count}.`);
    // Thường opens both windows by itself (S1316); after Càn Khôn or a relog the super draw has to be offered.
    if (t.draws.length && (kind === 2 || ws.nhuYOffer)) offer(ws, t);
  }
  return {
    use,
    // What a logout left open comes back by itself, once the client has drawn its scene.
    login(ws) { if (!ws.nhuYTold) { ws.nhuYTold = true; ws.nhuYAt = now() + RESUME_MS; } },   // once a connection: this also runs on every new map
    tick(ws) { if (ws.nhuYAt && now() >= ws.nhuYAt) { ws.nhuYAt = 0; if (ws.role.tuinhuy) resume(ws); } },
    handle(ws, id, b) {
      const size = packets.sizes[id];
      if (size === undefined) return false;
      if (b.length !== size) throw Error('tui nhu y length');
      if (!ws.ready) return true;
      const bag = b.readInt32BE(0);
      ({ 1143: () => start(ws, bag, b[4], b[5]), 1144: () => flip(ws, bag, b[4], b[5]), 1145: () => rest(ws, bag, b[4]), 1146: () => draw(ws, bag, b[4]), 1147: () => claim(ws, bag, b[4], b[5]) })[id]();
      return true;
    },
  };
};
Object.assign(module.exports, { packets, rules });
