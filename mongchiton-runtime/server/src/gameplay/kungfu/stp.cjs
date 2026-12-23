// Sinh Tử Phù. Reader `ls` in chunk-IIAFS7UF.js.
//   C 73501 View: u8 row (0 own)      C 73505 Learn: u8 row, u8 auto      S 73506 Result: u8 status, i32 blessing
//   S 73502 Info: u8 open, u8 learned, u8 view, u8 n x (str name, i32 attack, defence, hp, mp, sp, item count, u8 rate %,
//                 i32 blessing max), i32 blessing, u8 flags (1 shop, 2 skill), str intro, i32 skill, u8 skill from row,
//                 i32 cooldown ms, i32 item, str name, i32 icon, i32 have
const { compile, context, add, skillBonus, bits } = require('./engine.cjs');
const rules = compile(require('../../../data/kungfu/stp.json'));

const C_VIEW = 73501, C_LEARN = 73505, S_INFO = 73502, S_RESULT = 73506;
const packets = { C_VIEW, C_LEARN, S_INFO, S_RESULT, sizes: { [C_VIEW]: 1, [C_LEARN]: 2 } };

function create(deps) {
  const k = context(rules, deps), { send } = k;
  function info(ws, view = 0) {
    const r = ws.role, b = k.own(r), it = k.item(rules.item);
    send(ws, S_INFO, w => {
      w.u8(1).u8(b.g).u8(view >= 1 && view <= rules.rows.length ? view : Math.min(b.g + 1, rules.rows.length)).u8(rules.rows.length);
      for (const v of rules.rows) w.str(v.name).i32(v.attack).i32(v.defence).i32(v.hp).i32(v.mp).i32(v.sp).i32(v.itemCount).u8(v.rate).i32(v.luckyMax);
      w.i32(b.l).u8(bits([true, b.g >= rules.skillFrom])).str(rules.intro).i32(rules.skill).u8(rules.skillFrom).i32(rules.skillCooldown)
        .i32(it.id).str(it.name).i32(it.icon).i32(k.have(r));
    });
  }
  const teach = ws => k.teach(ws, rules.skill, k.own(ws.role).g >= rules.skillFrom);
  function handle(ws, id, b) {
    if (id !== C_VIEW && id !== C_LEARN) return false;
    if (b.length !== packets.sizes[id]) throw Error('stp length');
    if (!ws.ready) return true;
    if (id === C_LEARN) {
      const done = k.learn(ws, { target: b[0] });
      send(ws, S_RESULT, w => w.u8(done.status).i32(done.gain));
      teach(ws); info(ws);
    } else info(ws, b[0]);
    return true;
  }
  return { handle, login: teach, use: (ws, it) => k.useExtra(ws, it, info) };
}
module.exports = { rules, packets, create, add: r => add(rules, r), skillBonus: r => skillBonus(rules, r) };
