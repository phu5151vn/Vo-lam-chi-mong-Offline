// Thần Chiếu Kinh. Readers `Pn` (state), `Kn` (table) in chunk-IIAFS7UF.js, page `Jh` in main.js.
//   C 1562 View: u8 part (0 open, 1 learn drawer, 2 table only)   C 1563 Train: u8 0 one pill, 1 all   C 1564 Learn: u8 tier wanted, u8 certain pill
//   S 1565 State: u8 tier, u8 mức, i32 exp, blessing, have speed, book, certain pill, chân nguyên used, bit set of the specials
//   S 1566 Table: see table() below      S 773 Result, manual 6: op 1 learn, op 4 train
// Tầng 1 needs no learning: it starts when a level 30 character opens the page. A tầng is five mức of 5000 exp; its stats
// come in fifths, and the breakthrough with 2061 (or 2062) needs all five. The book's grade `g` is tầng - 1; `p` the exp of that tầng.
const { compile, context, add, skillBonus, bits, used, peek, STATUS } = require('./engine.cjs');
const rules = compile(require('../../../data/kungfu/ck.json'));

const C_VIEW = 1562, C_TRAIN = 1563, C_LEARN = 1564, S_STATE = 1565, S_TABLE = 1566, MANUAL = 6, OP_TRAIN = 4;
const packets = { C_VIEW, C_TRAIN, C_LEARN, S_STATE, S_TABLE, sizes: { [C_VIEW]: 1, [C_TRAIN]: 1, [C_LEARN]: 2 } };
const TOP = rules.rows.length, SEGS = rules.segCount, FULL = SEGS * rules.segExp;
const specials = rules.extras.filter(e => e.bit !== undefined), chan = rules.extras.find(e => e.id === rules.chanNguyen);

// The tầng being practised, 0 before the book was opened; the exp gathered in it; its finished mức.
const tier = r => { const b = peek(r, 'ck'); return b.s || b.g ? Math.min(TOP, b.g + 1) : 0; };
const expOf = r => { const b = peek(r, 'ck'); return b.g >= TOP ? FULL : b.p?.g === (b.g | 0) ? Math.max(0, Math.min(FULL, b.p.e | 0)) : 0; };
const seg = r => Math.floor(expOf(r) / rules.segExp);
function sum(r) {
  const out = add(rules, r), t = tier(r), s = seg(r);
  if (t && s && peek(r, 'ck').g < TOP) rules.rows[t - 1].add.forEach((v, i) => { out[i] += Math.floor((v - (t > 1 ? rules.rows[t - 2].add[i] : 0)) * s / SEGS); });
  return out;
}

function create(deps) {
  const k = context(rules, deps), { send } = k;
  const teach = ws => k.teach(ws, rules.skill.id, tier(ws.role) >= rules.skill.fromTier);
  function start(ws) {
    const b = k.own(ws.role);
    if (!b.s && (ws.role.level || 0) >= rules.level) { b.s = 1; k.save(); }
    teach(ws);
  }
  function table(ws) {
    const s = rules.skill, stats = (w, e) => { const [attack, defence, crit, dodge, hp] = e.add; w.i32(attack).i32(defence).i32(hp).i32(crit).i32(dodge).i32(e.skill); };
    send(ws, S_TABLE, w => {
      w.i32(rules.level).u8(SEGS).i32(rules.segExp).i32(rules.speedExp);
      for (const id of [rules.speed, rules.item, rules.direct]) { const it = k.item(id); w.i32(id).str(it.name).i32(it.icon); }
      w.str(rules.intro).str(rules.learnDesc).i32(s.id).str(s.name).i32(s.icon).i32(s.cooldown).i32(s.mp).str(s.desc).u8(TOP);
      for (const v of rules.rows) { for (const n of v.add) w.i32(n); w.i32(v.itemCount).i32(v.rate).i32(v.luckyMax); }
      w.i32(s.fromTier).i32(s.tierPct).i32(s.pvpPct);
      w.i32(chan.id).str(k.item(chan.id).name).str(chan.label).str(chan.tip).i32(chan.max).i32(chan.add[0]).i32(chan.add[1]).i32(chan.skill).i32(chan.power);
      w.u8(specials.length);
      for (const e of specials) { w.u8(e.bit).i32(e.id).str(k.item(e.id).name).i32(e.needTier || 1).i32(e.needItem || 0).str(e.label).str(e.tip); stats(w, e); }
    });
  }
  function state(ws) {
    const r = ws.role, b = k.own(r), s = seg(r), dac = [];
    for (const e of specials) dac[e.bit] = used(rules, r, e.id) > 0;
    // Before level 30 the page shows tầng 1 as well: tầng 0 would leave its button dead.
    send(ws, S_STATE, w => w.u8(tier(r) || 1).u8(s).i32(s < SEGS ? expOf(r) % rules.segExp : 0).i32(b.l)
      .i32(k.have(r, rules.speed)).i32(k.have(r)).i32(k.have(r, rules.direct)).i32(used(rules, r, chan.id)).i32(bits(dac)));
  }
  // One pill, or as many as the bag has and the five mức still take.
  function train(ws, all) {
    const r = ws.role, b = k.own(r), refuse = text => { k.notice(ws, text); return STATUS.REFUSED; };
    if ((r.level || 0) < rules.level) return refuse(`Đạt cấp ${rules.level} mới luyện được ${rules.name}.`);
    const now = expOf(r), room = Math.ceil((FULL - now) / rules.speedExp);
    if (room <= 0) return refuse(tier(r) < TOP ? `Đã luyện đủ ${SEGS} mức, hãy lĩnh ngộ tầng kế.` : `Đã luyện ${rules.name} tới tầng cao nhất.`);
    const n = all ? Math.min(room, k.have(r, rules.speed)) : 1, lack = n < 1 ? `Không đủ ${k.item(rules.speed).name}.` : k.spend(r, rules.speed, n);
    if (lack) return refuse(lack);
    b.s = 1; b.p = { g: b.g, e: Math.min(FULL, now + n * rules.speedExp) };
    k.changed(ws);
    return STATUS.OK;
  }
  const learn = (ws, target, direct) => k.learn(ws, { target, direct, check: row => (row.id >= TOP ? `Đã luyện ${rules.name} tới tầng cao nhất.`
    : seg(ws.role) < SEGS ? `Cần luyện đủ ${SEGS} mức của tầng ${row.id}.` : '') });
  function handle(ws, id, b) {
    if (packets.sizes[id] === undefined) return false;
    if (b.length !== packets.sizes[id]) throw Error('ck length');
    if (!ws.ready) return true;
    start(ws);
    if (id === C_TRAIN) k.result(ws, MANUAL, { status: train(ws, b[0] === 1), gain: 0 }, OP_TRAIN);
    else if (id === C_LEARN) k.result(ws, MANUAL, learn(ws, b[0] - 1, b[1] === 1));
    else if (b[0] !== 1) table(ws);
    if (id !== C_VIEW || b[0] !== 2) state(ws);
    return true;
  }
  function use(ws, it) {
    const e = rules.extras.find(x => x.id === it.id), need = e?.needTier || 1;
    if (e && tier(ws.role) < need) { k.notice(ws, need > 1 ? `Cần luyện ${rules.name} tới tầng ${need}.` : `Cần cấp ${rules.level} và đã bắt đầu tu luyện ${rules.name}.`); return true; }
    return k.useExtra(ws, it, state);
  }
  return { handle, login: teach, use, state };
}
module.exports = { rules, packets, create, add: sum, skillBonus: r => skillBonus(rules, r), tier, seg, used: (r, id) => used(rules, r, id) };
