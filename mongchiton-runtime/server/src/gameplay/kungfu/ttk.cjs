// Tẩy Tủy Kinh. Readers `Dn` (state), `Gn` (table) in chunk-IIAFS7UF.js, page `Zu` in main.js.
//   C 776 View: u8 part (0 open, 1 learn drawer, 2 table only)      C 777 Learn: u8 thức      C 736 Tick: u8 bit (1 Huyền Băng Loan, 2 Du Long), u8 on
//   S 778 State: u8 learned, i32 blessing, u8 flags (1 chân nguyên open, 2 doubled, 4 tâm pháp), i32 chân nguyên used, have, bit set of the specials, u8 ticks, u8 rage
//   S 779 Table: see table() below      S 773 Result, manual 4
// Doubling, tâm pháp and the peak have no item in any catalog: their ids go out as 0 and the page shows them closed.
const { compile, context, add, skillBonus, bits, used, peek, grade } = require('./engine.cjs');
const rules = compile(require('../../../data/kungfu/ttk.json'));

const C_VIEW = 776, C_LEARN = 777, C_TICK = 736, S_STATE = 778, S_TABLE = 779, MANUAL = 4;
const packets = { C_VIEW, C_LEARN, C_TICK, S_STATE, S_TABLE, sizes: { [C_VIEW]: 1, [C_LEARN]: 1, [C_TICK]: 2 } };
const specials = rules.extras.filter(e => e.bit !== undefined), chan = rules.extras.find(e => e.id === rules.chanNguyen);
const has = (r, id) => used(rules, r, id) > 0;

// Levels: the extras for every võ công, the learned thức only for Chiến Ý Kích Ngang and Võ Thần Lâm Thể.
function levels(r, id) {
  const row = rules.rows[grade(rules, r) - 1], at = rules.skills.findIndex(s => s.id === id);
  return skillBonus(rules, r) + (row && at >= 0 ? [row.chienY, row.voThan][at] : 0);
}
// The Tẩy Tủy Hóa Nguyên Quyết worn, 0 without one or before thức 1.
const hoaNguyen = r => (grade(rules, r) ? (r.inventory?.slots || []).find(it => it.slot === rules.hoaNguyen.slot)?.id || 0 : 0);
const ticks = r => (peek(r, 'ttk').tick | 0) & bits(rules.tickItems.map(id => has(r, id)));

function create(deps) {
  const k = context(rules, deps), { send } = k;
  function table(ws) {
    const thing = (w, id) => { const it = k.item(id); return w.i32(id).str(it.name).i32(it.icon); };
    send(ws, S_TABLE, w => {
      w.i32(rules.level).str(rules.intro);
      for (const s of rules.skills) w.i32(s.id).str(s.name).i32(s.icon);
      w.i32(chan.needItem).i32(chan.id).i32(chan.max).i32(chan.add[0]).i32(chan.add[1]).i32(chan.skill).i32(chan.power);
      for (let i = 0; i < 8; i++) w.i32(0);            // the doubling item; tâm pháp: item, attack, defence, hp, crit, dodge, levels
      w.u8(rules.rows.length);
      for (const v of rules.rows) {
        w.str(v.name).str(rules.desc).u8(v.rate).i32(v.luckyMax); thing(w, v.item);
        w.i32(v.itemCount).i32(v.attack).i32(v.defence).i32(v.hp).i32(v.mp).i32(v.sp).i32(v.chienY).i32(v.voThan);
      }
      w.u8(specials.length);
      for (const e of specials) {
        const [attack, defence, crit, dodge, hp] = e.add;
        w.u8(e.bit).i32(e.id).i32(e.needItem || 0).str(e.label).str(e.labelOff || '').u8(0).str(e.tip).i32(attack).i32(defence).i32(hp).i32(crit).i32(dodge).i32(e.skill).u8(0);
      }
      w.u8(0);                                         // no peak line
      for (const s of rules.dacSkills) w.i32(s.id).i32(s.item).str(s.name).i32(s.icon);
      w.u8(rules.rageMax).i32(rules.hoaNguyen.position).u8(rules.hoaNguyen.slot);
      for (const id of rules.tickItems) w.i32(id);
    });
  }
  function state(ws) {
    const r = ws.role, b = k.own(r), dac = [];
    for (const e of specials) dac[e.bit] = has(r, e.id);
    send(ws, S_STATE, w => w.u8(b.g).i32(b.l).u8(bits([has(r, chan.needItem)])).i32(used(rules, r, chan.id)).i32(k.stock(r)).i32(bits(dac))
      .u8(ticks(r)).u8(Math.max(0, Math.min(rules.rageMax, b.no | 0))));
  }
  function tick(ws, bit, on) {
    const at = [1, 2].indexOf(bit), r = ws.role;
    if (at < 0 || !has(r, rules.tickItems[at])) return;
    const b = k.own(r), next = on ? b.tick | bit : b.tick & ~bit;
    if (next !== (b.tick | 0)) { b.tick = next; k.save(); }
  }
  const teach = ws => { for (const e of rules.extras) k.teach(ws, e.learn, has(ws.role, e.id)); };
  function handle(ws, id, b) {
    if (packets.sizes[id] === undefined) return false;
    if (b.length !== packets.sizes[id]) throw Error('ttk length');
    if (!ws.ready) return true;
    if (id === C_LEARN) k.result(ws, MANUAL, k.learn(ws, { target: b[0] }));
    else if (id === C_TICK) tick(ws, b[0], b[1] === 1);
    else if (b[0] !== 1) table(ws);
    if (id !== C_VIEW || b[0] !== 2) state(ws);
    return true;
  }
  return { handle, login: teach, use: (ws, it) => k.useExtra(ws, it, state), state };
}
module.exports = { rules, packets, create, add: r => add(rules, r), skillBonus: levels, used: (r, id) => used(rules, r, id), rage: r => has(r, rules.dacSkills[0].item), hoaNguyen, ticks };
