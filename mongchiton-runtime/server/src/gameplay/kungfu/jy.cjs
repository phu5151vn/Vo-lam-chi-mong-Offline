// Cửu Dương Thần Công. Readers `Vn` (state) and `qn` (table) in chunk-IIAFS7UF.js, page `td` (on Độc Cô Cửu Kiếm's) in main.js.
//   C 730 View: u8 part (0 page, 1 learn drawer, 2 table only)    C 731 Learn: u8 row    C 732 Hidden: empty    C 733 Aura: u8 on
//   S 734 State: u8 learned, i32 blessing, u8 flags (1 hidden, 2 aura, 4 aura allowed, 16 Cực, 32 Thiên Tôn, 64 Hộ Thể),
//                i32 Chân Nguyên used, have, chân khí, ticket up, ticket down
//   S 735 Table: i32 level, tickets needed, hidden points, ticket up, ticket down, 2 x (str name, i32 icon),
//                4 x (i32 item, str name, i32 attack, defence, hp, crit, dodge, skill levels, extra, power): Chân Nguyên (extra = max), Cực,
//                Thiên Tôn, Hộ Thể (extra = attack % on players), u8 n x (str name, i32 effect, icon, attack, defence, hp, mp, sp, blessing max,
//                item, str name, i32 icon, i32 count, chân khí, rate / 100 %, 3 x (str text, str colour), str drawer text, str desc),
//                i32 Thiên Tôn rate %, ms, levels per second, lowest level, cooldown ms, i32 reflected damage cut %
//   The answer to Learn is S 773 with manual 5. deps.onZhenqi(ws) shows the new chân khí in the other panels.
const { compile, context, add, skillBonus, used, bits, peek } = require('./engine.cjs');
const { looks, openHidden, addHidden } = require('./ca.cjs');
const rules = compile(require('../../../data/kungfu/jy.json'));
const [LOW, HIGH] = rules.zhenqi;
rules.rows.forEach((v, i, { length }) => { v.zhenqi = Math.round(LOW + (HIGH - LOW) * i / (length - 1)); });

const MANUAL = 5, C_VIEW = 730, C_LEARN = 731, C_HIDDEN = 732, C_AURA = 733, S_STATE = 734, S_TABLE = 735;
const packets = { C_VIEW, C_LEARN, C_HIDDEN, C_AURA, S_STATE, S_TABLE, sizes: { [C_VIEW]: 1, [C_LEARN]: 1, [C_HIDDEN]: 0, [C_AURA]: 1 } };
const [CHAN, CUC, THIEN_TON, HO_THE] = rules.extras.map(e => e.id);

// Cửu Dương Thiên Tôn when hitting a player, or null: { rate %, ms, cutPerSec, floor, cdMs }.
const thienTon = r => (used(rules, r, THIEN_TON) ? rules.thienTon : null);
// Percent taken off the reflected damage its owner suffers in PK.
const reflectCut = r => (used(rules, r, HO_THE) ? rules.reflectCut : 0);

// The glow of "Hiển thị ngoài", 0 while it is off.
const auraOf = r => { const b = peek(r, 'jy'); return b.aura && b.g >= rules.rows.length ? rules.aura : 0; };

function create(deps) {
  const k = context(rules, deps), { send } = k, { onZhenqi = () => {}, onLook = () => {} } = deps, full = b => b.g >= rules.rows.length;
  const qi = r => (r.zhenqi ||= { now: 1000, max: 1000000 }); // meridian.cjs's default
  function state(ws) {
    const r = ws.role, b = k.own(r), has = id => used(rules, r, id) > 0;
    send(ws, S_STATE, w => {
      w.u8(b.g).i32(b.l).u8(bits([b.hidden, b.aura && full(b), full(b), false, has(CUC), has(THIEN_TON), has(HO_THE)])).i32(used(rules, r, CHAN)).i32(k.have(r)).i32(qi(r).now);
      for (const id of rules.tickets) w.i32(k.have(r, id));
    });
  }
  function table(ws) {
    const t = rules.thienTon;
    send(ws, S_TABLE, w => {
      w.i32(rules.level).i32(rules.ticketNeed).i32(rules.hiddenPoints).i32(rules.tickets[0]).i32(rules.tickets[1]);
      for (const id of rules.tickets) { const it = k.item(id); w.str(it.name).i32(it.icon); }
      for (const e of rules.extras) {
        const [atk, def, crit, dodge, hp] = e.add;
        w.i32(e.id).str(k.item(e.id).name).i32(atk).i32(def).i32(hp).i32(crit).i32(dodge).i32(e.skill).i32(e.id === CHAN ? e.max : 0).i32(e.power || 0);
      }
      w.u8(rules.rows.length);
      rules.rows.forEach((v, i) => {
        const it = k.item(v.item), { degree, stars, reward } = looks[i];
        w.str(`Tầng ${v.id}: ${v.name}`).i32(0).i32(v.icon).i32(v.attack).i32(v.defence).i32(v.hp).i32(v.mp).i32(v.sp).i32(v.luckyMax).i32(it.id).str(it.name).i32(it.icon)
          .i32(v.itemCount).i32(v.zhenqi).i32(v.rate * 100);
        for (const s of [degree, stars, reward]) w.str(s.text).str(s.color);
        w.str(`${v.name}: ${v.desc}`).str(v.desc);
      });
      w.i32(t.rate).i32(t.ms).i32(t.cutPerSec).i32(t.floor).i32(t.cdMs).i32(rules.reflectCut);
    });
  }
  function learn(ws, target) {
    const q = qi(ws.role);
    const done = k.learn(ws, { target, check: row => (q.now < row.zhenqi ? 'Không đủ chân khí.' : ''), pay: row => { q.now -= row.zhenqi; } });
    k.result(ws, MANUAL, done);
    if (done.row) onZhenqi(ws);
  }
  function handle(ws, id, b) {
    if (packets.sizes[id] === undefined) return false;
    if (b.length !== packets.sizes[id]) throw Error('jy length');
    if (!ws.ready) return true;
    if (id === C_VIEW && b[0] !== 1) table(ws);
    if (id === C_LEARN) learn(ws, b[0]);
    if (id === C_HIDDEN) openHidden(k, ws);
    if (id === C_AURA) {
      const own = k.own(ws.role);
      if (full(own)) { own.aura = b[0] !== 0; if (own.aura) ws.role.auraShown = 'jy'; k.save(); onLook(ws); } else k.notice(ws, `Cần luyện đủ ${rules.rows.length} tầng ${rules.name}.`);
    }
    if (id !== C_VIEW || b[0] !== 2) state(ws);
    return true;
  }
  return { handle, use: (ws, it) => k.useExtra(ws, it, state) };
}
module.exports = { rules, packets, create, auraOf, add: r => addHidden(rules, r, add(rules, r)), skillBonus: r => skillBonus(rules, r), thienTon, reflectCut };
