// Lục Mạch Thần Kiếm. Readers `Ci` (state) and `Li` (table), page `At` in chunk-IIAFS7UF.js.
//   C 1080 View: u8 part (0 page, 1 learn drawer, 2 table only)    C 1081 Learn: u8 step (1-18, three tầng a sword)
//   S 1082 State: u8 steps learned, i32 blessing, i32 have, u32 specials used (bit mask)
//   S 1083 Table: i32 level, str intro, i32 reset hour, u8 n x (str sword, str short name, u8 3 x (i32 attack, defence, hp, crit, dodge, item,
//                 str name, i32 icon, i32 count, rate / 100 %, blessing max)), u8 n x (i32 skill, str name, i32 icon, cooldown s, u8 step, str desc),
//                 u8 n x (u8 bit, i32 item, str name, i32 step needed, item needed, str label, str label while unused, str tip,
//                 i32 attack, defence, hp, crit, dodge, pct, every, mul)
//   The answer to Learn is S 773 with manual 10.
const { compile, context, add, skillBonus, used, grade, bits, ZERO } = require('./engine.cjs');
const raw = require('../../../data/kungfu/lm.json');

const TIERS = raw.tierShare.length, tiers = raw.tierShare.map(share => raw.sword.map(v => Math.round(v * share)));
const manuals = raw.swords.map((s, i) => ({ ...raw.manual, id: s.manual, needGrade: (i + 1) * TIERS, sword: s.name, label: `${s.name} Phổ`, tip: `Cần ${s.name} đạt tầng ${TIERS}.` }));
// A step's `add` is the character's total there: the swords finished before it and the tầng of its own.
const rules = compile({ ...raw, extras: [...manuals, ...raw.extras],
  rows: raw.swords.flatMap((s, i) => tiers.map((own, t) => ({ name: `${s.name} tầng ${t + 1}`, add: ZERO().map((_, j) => tiers.at(-1)[j] * i + own[j]) }))) });

const MANUAL = 10, C_VIEW = 1080, C_LEARN = 1081, S_STATE = 1082, S_TABLE = 1083;
const packets = { C_VIEW, C_LEARN, S_STATE, S_TABLE, sizes: { [C_VIEW]: 1, [C_LEARN]: 1 } };
// The tầng of each sword, 0-3.
const swords = r => rules.swords.map((_, i) => Math.max(0, Math.min(TIERS, grade(rules, r) - i * TIERS)));

function create(deps) {
  const k = context(rules, deps), { send } = k;
  const stats = (w, [atk, def, crit, dodge, hp]) => w.i32(atk).i32(def).i32(hp).i32(crit).i32(dodge);
  function state(ws) {
    const r = ws.role, b = k.own(r);
    send(ws, S_STATE, w => w.u8(b.g).i32(b.l).i32(k.have(r)).u32(bits(rules.extras.map(e => used(rules, r, e.id)))));
  }
  function table(ws) {
    const it = k.item(rules.item);
    send(ws, S_TABLE, w => {
      w.i32(rules.level).str(rules.intro).i32(rules.resetHour).u8(rules.swords.length);
      rules.swords.forEach((s, i) => {
        w.str(s.name).str(s.short).u8(TIERS);
        tiers.forEach((own, t) => { const v = rules.rows[i * TIERS + t]; stats(w, own).i32(it.id).str(it.name).i32(it.icon).i32(v.itemCount).i32(v.rate * 100).i32(v.luckyMax); });
      });
      w.u8(rules.swords.length);
      rules.swords.forEach((s, i) => w.i32(s.skill).str(s.name).i32(s.icon).i32(rules.cooldown / 1000).u8((i + 1) * TIERS).str(s.desc));
      w.u8(rules.extras.length);
      rules.extras.forEach((e, bit) => stats(w.u8(bit).i32(e.id).str(k.item(e.id).name).i32(e.needGrade).i32(e.needItem || 0).str(e.label).str(`${e.label} (chưa)`).str(tip(e)), e.add).i32(0).i32(0).i32(0));
    });
  }
  // The client puts the numbers of the entry into {atk} and the like.
  const tip = e => (e.add.some(Boolean) ? `Tấn công +{atk}, Phòng thủ +{def}, Sinh lực +{hp}, Bạo kích +{crit}, Né tránh +{dodge}${e.skill ? `, tất cả võ công +${e.skill} tầng` : ''}.\n` : '') + e.tip;
  const teach = ws => swords(ws.role).forEach((tier, i) => k.teach(ws, rules.swords[i].skill, tier === TIERS));
  function handle(ws, id, b) {
    if (packets.sizes[id] === undefined) return false;
    if (b.length !== packets.sizes[id]) throw Error('lm length');
    if (!ws.ready) return true;
    if (id === C_VIEW && b[0] !== 1) table(ws);
    if (id === C_LEARN) { k.result(ws, MANUAL, k.learn(ws, { target: b[0] })); teach(ws); }
    if (id !== C_VIEW || b[0] !== 2) state(ws);
    return true;
  }
  function use(ws, it) {
    const book = manuals.find(e => e.id === it.id);
    // The engine would count the steps of all swords; the player sees tầng 1-3 of this one.
    if (book && (ws.role.level || 0) >= rules.level && grade(rules, ws.role) < book.needGrade) { k.notice(ws, `Cần luyện ${book.sword} tới tầng ${TIERS}.`); return true; }
    return k.useExtra(ws, it, state);
  }
  return { handle, login: teach, use };
}
module.exports = { rules, packets, create, add: r => add(rules, r), skillBonus: r => skillBonus(rules, r), swords };
