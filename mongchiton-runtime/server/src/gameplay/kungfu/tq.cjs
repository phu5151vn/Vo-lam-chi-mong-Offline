// Thất Thương Quyền. Readers `bs` State, `ws` Table, `ys` Result in chunk-IIAFS7UF.js. No try fails: each one adds a
// step of progress and permanent attack, more of it once the day's fire is lit.
//   C 57261 View: u8 (0 opens the page, 1 the bag changed)      C 57263 Learn: u8 auto, u8 row
//   S 57262 State: u8 grade, u8 flags (1 tầng 9, 2 Cực, 4 fire), i32 progress, i32 its maximum, i32 attack, i32 tries
//                  today, i32 have
//   S 57265 Table: i32 level, i32 item, str name, i32 icon, i32 fire count, i32 attack normal, i32 attack on fire,
//                  u8 reset hour, str intro, tầng 9 (i32 item, str item name, str name, i32 attack, defence, hp, skill),
//                  Cực (i32 item, str name, i32 attack, defence, hp, crit, dodge, skill),
//                  u8 n x (str name, i32 progress, i32 item count), u8 shop
//   S 57264 Result: u8 status (0 progress, 1 row learned, 2 refused), i32 progress, i32 its maximum, i32 gain,
//                  i32 attack, i32 tries today, u8 the fire was just lit
// State: r.books.tq = { g, e: progress of the row, a: attack gained, n: tries on day d }.
const { compile, context, book, peek, used, add, skillBonus, dayOf, bits, STATUS } = require('./engine.cjs');
const rules = compile(require('../../../data/kungfu/tq.json'));

const C_VIEW = 57261, C_LEARN = 57263, S_STATE = 57262, S_RESULT = 57264, S_TABLE = 57265;
const packets = { C_VIEW, C_LEARN, S_STATE, S_RESULT, S_TABLE, sizes: { [C_VIEW]: 1, [C_LEARN]: 2 } };
const [TANG9, CUC] = rules.extras, { fire } = rules;

function create(deps) {
  const k = context(rules, deps), { send } = k;
  const today = () => dayOf(k.now(), rules.resetHour);
  function own(r) {
    const b = k.own(r);
    b.e ||= 0; b.a ||= 0;
    if (b.d !== today()) { b.d = today(); b.n = 0; }
    return b;
  }
  const need = b => rules.rows[b.g]?.progress || 0;
  function state(ws) {
    const r = ws.role, b = own(r);
    send(ws, S_STATE, w => w.u8(b.g).u8(bits([used(rules, r, TANG9.id), used(rules, r, CUC.id), b.n >= fire.count]))
      .i32(b.e).i32(need(b)).i32(b.a).i32(b.n).i32(k.have(r)));
  }
  function table(ws) {
    const it = k.item(rules.item), [atk, def, , , hp] = TANG9.add, c = CUC.add;
    send(ws, S_TABLE, w => {
      w.i32(rules.level).i32(it.id).str(it.name).i32(it.icon).i32(fire.count).i32(fire.normal).i32(fire.lit).u8(rules.resetHour).str(rules.intro)
        .i32(TANG9.id).str(k.item(TANG9.id).name).str(TANG9.name).i32(atk).i32(def).i32(hp).i32(TANG9.skill)
        .i32(CUC.id).str(k.item(CUC.id).name).i32(c[0]).i32(c[1]).i32(c[4]).i32(c[2]).i32(c[3]).i32(CUC.skill).u8(rules.rows.length);
      for (const v of rules.rows) w.str(v.name).i32(v.progress).i32(v.itemCount);
      w.u8(1);
    });
  }
  function learn(ws, target) {
    const r = ws.role, b = own(r), row = rules.rows[b.g];
    const why = (r.level || 0) < rules.level ? `Đạt cấp ${rules.level} mới luyện được ${rules.name}.`
      : !row ? `Đã luyện ${rules.name} tới tầng cao nhất.`
        : target !== row.id ? `${rules.name} không thể lĩnh ngộ vượt cấp.` : k.spend(r, rules.item, row.itemCount);
    if (why) { k.notice(ws, why); return { status: STATUS.REFUSED, gain: 0 }; }
    const gain = b.n < fire.count ? fire.normal : fire.lit;
    b.n++; b.a += gain; b.e++;
    const up = b.e >= row.progress;
    if (up) { b.g = row.id; b.e = 0; }
    k.changed(ws);
    return { status: up ? STATUS.OK : STATUS.FAIL, gain, lit: b.n === fire.count };
  }
  function handle(ws, id, b) {
    if (packets.sizes[id] === undefined) return false;
    if (b.length !== packets.sizes[id]) throw Error('tq length');
    if (!ws.ready) return true;
    if (id === C_LEARN) {
      const done = learn(ws, b[1]), o = own(ws.role);
      send(ws, S_RESULT, w => w.u8(done.status).i32(o.e).i32(need(o)).i32(done.gain).i32(o.a).i32(o.n).u8(done.lit ? 1 : 0));
    } else if (b[0] === 0) table(ws);
    state(ws);
    return true;
  }
  return { handle, use: (ws, it) => k.useExtra(ws, it, state) };
}
// The admin page sets a tầng: the attack is what its tries give at the ordinary rate.
function set(r, g) { const b = book(r, rules.key); b.g = g; b.e = 0; b.a = rules.rows.slice(0, g).reduce((n, row) => n + row.progress, 0) * fire.normal; }
module.exports = { rules, packets, create, set, skillBonus: r => skillBonus(rules, r),
  add(r) { const sum = add(rules, r); sum[0] += peek(r, rules.key).a || 0; return sum; } };
