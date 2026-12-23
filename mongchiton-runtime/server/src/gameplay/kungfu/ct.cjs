// Kim Chung Tráo. Reader `Vs` in chunk-IIAFS7UF.js. Tickets fill the bars of the current ải, which count at once; full
// bars let the ải be learned.
//   C 55601 View: u8 row (0 own)      C 55605 Learn: u8 row, u8 auto      C 55609 Forge: empty
//   S 55606 Result: u8 status, i32 blessing.   S 55610 has no handler in the client: Forge is answered with an Info.
//   S 55602 Info: u8 open, u8 learned, u8 view, u8 n x (str name, i32 hp, defence, mp, sp, tickets, u8 rate %, i32 item
//                 count, i32 blessing max), i32 tickets used, 4 x i32 bar (hp, defence, mp, sp), i32 blessing,
//                 u8 flags (1 forged, 2 shop, 4 bars full), i32 level, str intro, str skill text, i32 skill from row,
//                 3 x (i32 id, str name, i32 icon, i32 have) ticket, material, forge item, i32 forge count, i32 attack
// State: r.books.ct = { g, l, v: tickets used in all }; rows are totals, so the bars of the client are totals too.
const { compile, context, book, peek, grade, used, add, skillBonus, bits, ZERO } = require('./engine.cjs');
const rules = compile(require('../../../data/kungfu/ct.json'));

const C_VIEW = 55601, C_LEARN = 55605, C_FORGE = 55609, S_INFO = 55602, S_RESULT = 55606;
const packets = { C_VIEW, C_LEARN, C_FORGE, S_INFO, S_RESULT, sizes: { [C_VIEW]: 1, [C_LEARN]: 2, [C_FORGE]: 0 } };
const [FORGE] = rules.extras;
// Tickets all the ải before each one took.
const before = [0];
for (const row of rules.rows) before.push(before.at(-1) + row.ve);
const tickets = r => { const g = grade(rules, r), row = rules.rows[g]; return row ? Math.max(0, Math.min(row.ve, (peek(r, rules.key).v | 0) - before[g])) : 0; };
// What the bars hold: the learned ải and the filled part of the next.
function bars(r) {
  const g = grade(rules, r), base = g ? rules.rows[g - 1].add : ZERO(), row = rules.rows[g];
  return row ? base.map((v, i) => v + Math.floor((row.add[i] - v) * tickets(r) / row.ve)) : base.slice();
}

function create(deps) {
  const k = context(rules, deps), { send } = k;
  const ready = r => tickets(r) >= (rules.rows[grade(rules, r)]?.ve ?? Infinity);
  function info(ws, view = 0) {
    const r = ws.role, b = k.own(r), n = rules.rows.length, now = bars(r);
    send(ws, S_INFO, w => {
      w.u8(1).u8(b.g).u8(view >= 1 && view <= n ? view : Math.min(b.g + 1, n)).u8(n);
      for (const v of rules.rows) w.str(v.name).i32(v.hp).i32(v.defence).i32(v.mp).i32(v.sp).i32(v.ve).u8(v.rate).i32(v.itemCount).i32(v.luckyMax);
      w.i32(tickets(r)).i32(now[4]).i32(now[1]).i32(now[5]).i32(now[6]).i32(b.l).u8(bits([used(rules, r, FORGE.id), true, ready(r)]))
        .i32(rules.level).str(rules.intro).str(rules.skillDesc).i32(0);
      for (const id of [rules.ticket, rules.item, FORGE.id]) { const it = k.item(id); w.i32(id).str(it.name).i32(it.icon).i32(k.have(r, id)); }
      w.i32(1).i32(FORGE.add[0]);
    });
  }
  // Vé Kim Chung Tráo double-clicked in the bag: as many of the stack as asked for and as the ải still takes.
  function train(ws, it, count) {
    const r = ws.role, b = k.own(r), row = rules.rows[b.g], left = row ? row.ve - tickets(r) : 0;
    const why = (r.level || 0) < rules.level ? `Đạt cấp ${rules.level} mới luyện được ${rules.name}.`
      : !row ? `Đã luyện ${rules.name} tới ải cao nhất.` : !left ? `Thanh của ải ${row.name} đã đầy, hãy lĩnh ngộ.` : '';
    if (why) return k.notice(ws, why);
    const n = Math.min(left, it.count, Math.max(1, count | 0));
    it.count -= n; b.v = before[b.g] + row.ve - left + n;
    k.changed(ws); info(ws);
    k.notice(ws, `Tu luyện ${rules.name}: ${tickets(r)}/${row.ve}.`);
  }
  function forge(ws) {
    const r = ws.role, b = k.own(r);
    const why = b.g < FORGE.needGrade ? `Cần luyện ${rules.name} tới ải ${FORGE.needGrade}.`
      : b.x[FORGE.id] ? `${rules.name} đã được cường hóa.` : k.spend(r, FORGE.id, 1);
    if (why) return k.notice(ws, why);
    b.x[FORGE.id] = 1; k.changed(ws);
    k.notice(ws, `Cường hóa ${rules.name} thành công: Tấn công +${FORGE.add[0]}.`);
  }
  function handle(ws, id, b) {
    if (packets.sizes[id] === undefined) return false;
    if (b.length !== packets.sizes[id]) throw Error('ct length');
    if (!ws.ready) return true;
    if (id === C_LEARN) {
      const done = k.learn(ws, { target: b[0], check: () => (ready(ws.role) ? '' : `Hãy dùng ${k.item(rules.ticket).name} tu luyện đầy thanh của ải này trước.`) });
      send(ws, S_RESULT, w => w.u8(done.status).i32(done.gain));
    } else if (id === C_FORGE) forge(ws);
    info(ws, id === C_VIEW ? b[0] : 0);
    return true;
  }
  return { handle, use(ws, it, count = 1) { if (it.id !== rules.ticket) return k.useExtra(ws, it, info); train(ws, it, count); return true; } };
}
// The admin page sets an ải: the tickets of the ones before it count as used.
function set(r, g, l) { const b = book(r, rules.key); b.g = g; b.l = Math.min(l, rules.rows[g]?.luckyMax || 0); b.v = before[g]; }
module.exports = { rules, packets, create, set, skillBonus: r => skillBonus(rules, r),
  add(r) { const g = grade(rules, r), learned = g ? rules.rows[g - 1].add : ZERO(), now = bars(r); return add(rules, r).map((v, i) => v + now[i] - learned[i]); } };
