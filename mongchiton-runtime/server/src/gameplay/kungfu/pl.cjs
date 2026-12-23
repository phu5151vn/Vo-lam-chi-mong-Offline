// Phi Long Thám Vân Thủ. Readers `Yn` (state) and `zn` (table) in chunk-IIAFS7UF.js, page in main.js.
//   C 1184 View: u8 part (0 page, 1 learn drawer, 2 table only)    C 1185 Learn: u8 row    C 1186 Use: u8 on
//   S 1187 State: u8 learned, i32 blessing, u8 flags (1 use), i32 Chân Nguyên used, i32 have
//   S 1188 Table: i32 level, str intro, i32 skill, str name, i32 icon, str desc, i32 Chân Nguyên item, max, attack, skill levels,
//                 u8 n x (str name, u8 rate %, i32 blessing max, i32 item, str name, i32 icon, i32 count, attack, defence, hp, mp, sp)
//   The answer to Learn is S 773 with manual 25. The skill (stealing) is not open; only its switch is kept.
const { compile, context, add, skillBonus, used, bits } = require('./engine.cjs');
const rules = compile(require('../../../data/kungfu/pl.json'));

const MANUAL = 25, C_VIEW = 1184, C_LEARN = 1185, C_USE = 1186, S_STATE = 1187, S_TABLE = 1188;
const packets = { C_VIEW, C_LEARN, C_USE, S_STATE, S_TABLE, sizes: { [C_VIEW]: 1, [C_LEARN]: 1, [C_USE]: 1 } };
const chan = rules.extras.find(e => e.id === rules.chanNguyen);

function create(deps) {
  const k = context(rules, deps), { send } = k;
  function state(ws) {
    const r = ws.role, b = k.own(r);
    send(ws, S_STATE, w => w.u8(b.g).i32(b.l).u8(bits([b.use && b.g > 0])).i32(used(rules, r, chan.id)).i32(k.stock(r)));
  }
  function table(ws) {
    const s = rules.skill;
    send(ws, S_TABLE, w => {
      w.i32(rules.level).str(rules.intro).i32(s.id).str(s.name).i32(s.icon).str(s.desc).i32(chan.id).i32(chan.max).i32(chan.add[0]).i32(chan.skill).u8(rules.rows.length);
      for (const v of rules.rows) {
        const it = k.item(v.item);
        w.str(v.name).u8(v.rate).i32(v.luckyMax).i32(it.id).str(it.name).i32(it.icon).i32(v.itemCount).i32(v.attack).i32(v.defence).i32(v.hp).i32(v.mp).i32(v.sp);
      }
    });
  }
  function handle(ws, id, b) {
    if (packets.sizes[id] === undefined) return false;
    if (b.length !== packets.sizes[id]) throw Error('pl length');
    if (!ws.ready) return true;
    if (id === C_VIEW && b[0] !== 1) table(ws);
    if (id === C_LEARN) k.result(ws, MANUAL, k.learn(ws, { target: b[0] }));
    if (id === C_USE) {
      const own = k.own(ws.role);
      if (own.g) { own.use = b[0] !== 0; k.save(); } else k.notice(ws, `Cần luyện ${rules.name} tới tầng 1.`);
    }
    if (id !== C_VIEW || b[0] !== 2) state(ws);
    return true;
  }
  return { handle, use: (ws, it) => k.useExtra(ws, it, state) };
}
module.exports = { rules, packets, create, add: r => add(rules, r), skillBonus: r => skillBonus(rules, r), using: r => !!(r?.books?.pl?.use && r.books.pl.g) };
