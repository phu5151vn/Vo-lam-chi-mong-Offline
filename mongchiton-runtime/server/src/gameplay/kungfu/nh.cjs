// Ngũ Hình Quyền. Reader `Is` in chunk-IIAFS7UF.js. Each try costs the pill and đồng.
//   C 54301 View: u8 row (0 own)      C 54305 Learn: u8 row, u8 auto      S 54306 Result: u8 status, i32 blessing
//   S 54302 Info: u8 open, u8 learned, u8 view, u8 n x (str name, i32 attack, defence, hp, crit, dodge, item count, đồng,
//                 u8 rate %, i32 blessing max, str intro, str description), i32 blessing, u8 flags (1 shop, 2 skill),
//                 i32 level, str learn text, str skill name, str its text, i32 its icon, u8 its PK %,
//                 i32 item, str name, i32 icon, i32 have, i32 đồng held
const { compile, context, grade, add, skillBonus, bits } = require('./engine.cjs');
const rules = compile(require('../../../data/kungfu/nh.json'));

const C_VIEW = 54301, C_LEARN = 54305, S_INFO = 54302, S_RESULT = 54306;
const packets = { C_VIEW, C_LEARN, S_INFO, S_RESULT, sizes: { [C_VIEW]: 1, [C_LEARN]: 2 } };
const { skill } = rules;
// Combat: the percent this character's damage to players gains (0 before the last thức).
const pkPct = r => (grade(rules, r) >= skill.from ? skill.pkPct : 0);

function create(deps) {
  const k = context(rules, deps), { send } = k;
  function info(ws, view = 0) {
    const r = ws.role, b = k.own(r), it = k.item(rules.item), n = rules.rows.length;
    send(ws, S_INFO, w => {
      w.u8(1).u8(b.g).u8(view >= 1 && view <= n ? view : Math.min(b.g + 1, n)).u8(n);
      for (const v of rules.rows) w.str(v.name).i32(v.attack).i32(v.defence).i32(v.hp).i32(v.crit).i32(v.dodge).i32(v.itemCount).i32(v.copper).u8(v.rate).i32(v.luckyMax).str(v.intro).str(v.desc);
      w.i32(b.l).u8(bits([true, pkPct(r)])).i32(rules.level).str(rules.learnText).str(skill.name).str(skill.desc).i32(skill.icon).u8(skill.pkPct)
        .i32(it.id).str(it.name).i32(it.icon).i32(k.have(r)).i32(Math.min(0x7fffffff, Math.floor(r.copper || 0)));
    });
  }
  function handle(ws, id, b) {
    if (packets.sizes[id] === undefined) return false;
    if (b.length !== packets.sizes[id]) throw Error('nh length');
    if (!ws.ready) return true;
    if (id === C_LEARN) {
      const r = ws.role;
      const done = k.learn(ws, { target: b[0], check: row => ((r.copper || 0) < row.copper ? 'Không đủ đồng.' : ''), pay: row => { r.copper -= row.copper; } });
      send(ws, S_RESULT, w => w.u8(done.status).i32(done.gain));
      info(ws);
    } else info(ws, b[0]);
    return true;
  }
  return { handle };
}
module.exports = { rules, packets, create, pkPct, add: r => add(rules, r), skillBonus: r => skillBonus(rules, r) };
