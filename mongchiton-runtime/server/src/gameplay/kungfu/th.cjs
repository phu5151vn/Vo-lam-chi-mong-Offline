// Thái Huyền Thần Công. Readers `Di` Panel, `Ri` LearnInfo, `Gi` Result in chunk-IIAFS7UF.js.
//   C 52191 Panel: u8 row (0 own)      C 52193 LearnInfo: i32 row
//   C 52195 Learn: u8 the CURRENT grade, not the next; 24 at the last step; 255 the certain pill
//   S 52192 Panel: i32 grade, i32 view, str name, u8 known, i32 attack, defence, hp, mp, sp, str text, u8 Đỉnh active,
//                  u8 mount (read, never shown), u8 number of rows, str Đỉnh's tooltip
//   S 52194 LearnInfo: i32 row, i32 blessing, i32 its maximum, i32 item, i32 count, i32 rate (1/100 %), str condition,
//                  str name, u8 condition met, i32 have, str item name, i32 item icon, i32 pill, i32 pills held,
//                  str verse, u8 shop
//   S 52196 Result: u8 status, i32 blessing
const { compile, context, used, add, skillBonus, STATUS } = require('./engine.cjs');
const text = require('./info-text.cjs');
const rules = compile(require('../../../data/kungfu/th.json'));

const C_PANEL = 52191, C_INFO = 52193, C_LEARN = 52195, S_PANEL = 52192, S_INFO = 52194, S_RESULT = 52196, PILL = 255;
const packets = { C_PANEL, C_INFO, C_LEARN, S_PANEL, S_INFO, S_RESULT, sizes: { [C_PANEL]: 1, [C_INFO]: 4, [C_LEARN]: 1 } };
const TOP = rules.rows.length, [DINH] = rules.extras;

function create(deps) {
  const k = context(rules, deps), { send } = k;
  const rowOf = (b, view) => rules.rows[(view >= 1 && view <= TOP ? view : Math.min(b.g + 1, TOP)) - 1];
  // One line for each of the page's items, the ones not used yet too.
  const tip = r => rules.extras.map(e => `${k.item(e.id).name} (${used(rules, r, e.id) ? 'đã' : 'chưa'} kích hoạt): ${text(e.add, e.skill)}`).join('\n');
  function panel(ws, view = 0) {
    const r = ws.role, b = k.own(r), v = rowOf(b, view);
    send(ws, S_PANEL, w => w.i32(b.g).i32(v.id).str(v.name).u8(b.g >= v.id ? 1 : 0).i32(v.attack).i32(v.defence).i32(v.hp).i32(v.mp).i32(v.sp)
      .str(`Thức ${v.id}/${TOP}: ${v.name}.\n${v.desc}`).u8(used(rules, r, DINH.id) ? 1 : 0).u8(0).u8(TOP).str(tip(r)));
  }
  function info(ws, view = 0) {
    const r = ws.role, b = k.own(r), v = rowOf(b, view), it = k.item(rules.item), last = rules.rows[v.id - 2];
    send(ws, S_INFO, w => w.i32(v.id).i32(b.l).i32(v.luckyMax).i32(it.id).i32(v.itemCount).i32(v.rate * 100)
      .str(last ? last.name : `Đạt cấp ${rules.level}`).str(v.name).u8((r.level || 0) >= rules.level && b.g >= v.id - 1 ? 1 : 0).i32(k.have(r))
      .str(it.name).i32(it.icon).i32(rules.direct).i32(k.have(r, rules.direct)).str(v.name).u8(1));
  }
  function handle(ws, id, b) {
    if (packets.sizes[id] === undefined) return false;
    if (b.length !== packets.sizes[id]) throw Error('th length');
    if (!ws.ready) return true;
    if (id === C_PANEL) panel(ws, b[0]);
    else if (id === C_INFO) info(ws, b.readInt32BE(0));
    else {
      const done = k.learn(ws, b[0] === PILL ? { direct: true } : { target: b[0] === TOP ? TOP : b[0] + 1 });
      send(ws, S_RESULT, w => w.u8(done.status).i32(done.gain));
      panel(ws);
      if (done.status !== STATUS.OK) info(ws); // after a success the client closes the drawer
    }
    return true;
  }
  return { handle, use: (ws, it) => k.useExtra(ws, it, panel) };
}
module.exports = { rules, packets, create, add: r => add(rules, r), skillBonus: r => skillBonus(rules, r) };
