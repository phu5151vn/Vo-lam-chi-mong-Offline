// Tử Hà Công. Readers `ns`, `ss`, `os` in chunk-IIAFS7UF.js, page `Zh` in main.js.
//   C 57381 View: u8 part (0 open, 1 learn drawer, 2 table only)      C 57385 Learn: u8 chiêu, 255 the certain pill
//   S 57382 State: u8 learned, i32 blessing, u8 flags, i32 runs, have, have pill      S 57386 Result: u8 status, i32 blessing
//   S 57384 Table: see table() below
// The client ADDS the rows of the learned chiêu, so the packet carries the steps between the totals of the data file.
const { compile, context, add, skillBonus, bits, used, peek, dayOf } = require('./engine.cjs');
const rules = compile(require('../../../data/kungfu/tuha.json'));

const C_VIEW = 57381, C_LEARN = 57385, S_STATE = 57382, S_TABLE = 57384, S_RESULT = 57386, DIRECT = 255;
const packets = { C_VIEW, C_LEARN, S_STATE, S_TABLE, S_RESULT, sizes: { [C_VIEW]: 1, [C_LEARN]: 1 } };
const { dinh, cuc, noiCong, vnd, nhamThu, thanCong } = rules.ids, RUN = rules.run;
const extra = id => rules.extras.find(e => e.id === id);
const steps = rules.rows.map((v, i) => v.add.map((n, k) => n - (i ? rules.rows[i - 1].add[k] : 0)));

// Tử Hà Nội Công runs by itself at 0:00, online or not: the midnights since the book was read.
const runs = (r, now = Date.now()) => (used(rules, r, noiCong) ? Math.max(0, Math.min(RUN.max, dayOf(now) - (peek(r, 'tuha').nc ?? dayOf(now)))) : 0);
function sum(r) { const out = add(rules, r); out[0] += runs(r) * RUN.attack; return out; }
const levels = r => skillBonus(rules, r) + Math.floor(runs(r) / RUN.skillEvery);

function create(deps) {
  const k = context(rules, deps), { send } = k;
  function table(ws) {
    const thing = (w, id) => { const it = k.item(id); return w.i32(id).str(it.name).i32(it.icon); };
    const lines = (w, id, keys) => { const e = extra(id), [attack, defence, crit, dodge, hp] = e.add, v = { attack, defence, crit, dodge, hp, skill: e.skill }; w.i32(id).str(k.item(id).name); for (const key of keys) w.i32(v[key]); };
    send(ws, S_TABLE, w => {
      w.i32(rules.level).str(rules.intro).str(rules.desc);
      thing(w, rules.item); thing(w, rules.direct);
      lines(w, dinh, ['attack', 'defence', 'hp', 'crit', 'dodge']);
      lines(w, cuc, ['attack', 'defence', 'hp', 'crit', 'dodge', 'skill']);
      lines(w, noiCong, ['attack', 'defence', 'hp', 'skill']);
      w.i32(RUN.attack).i32(RUN.skillEvery).i32(RUN.max).u8(rules.rows.length);
      rules.rows.forEach((v, i) => {
        const s = steps[i];
        w.str(v.name).str(i ? `Đã ngộ ${rules.rows[i - 1].name}` : `Đạt cấp ${rules.level}`).i32(s[0]).i32(s[1]).i32(s[4]).i32(s[5]).i32(s[6]).i32(v.itemCount).i32(v.rate).i32(v.luckyMax);
      });
      const thu = extra(nhamThu);
      w.u8(1).i32(vnd).str(k.item(vnd).name).i32(rules.vndSkill).i32(nhamThu).str(k.item(nhamThu).name);
      for (const v of [thu.add[0], thu.add[1], thu.add[4], thu.skill]) w.i32(0).i32(v); // i64
      w.i32(thanCong).str(k.item(thanCong).name);
    });
  }
  function state(ws) {
    const r = ws.role, b = k.own(r), on = id => used(rules, r, id) > 0;
    // Bit 3, Vượt Ngàn Dặm, stays off: the skill does not exist here.
    send(ws, S_STATE, w => w.u8(b.g).i32(b.l).u8(bits([on(dinh), on(cuc), on(noiCong), false, on(nhamThu), on(thanCong)])).i32(runs(r)).i32(k.have(r)).i32(k.have(r, rules.direct)));
  }
  function handle(ws, id, b) {
    if (id !== C_VIEW && id !== C_LEARN) return false;
    if (b.length !== packets.sizes[id]) throw Error('tuha length');
    if (!ws.ready) return true;
    if (id === C_LEARN) {
      const done = k.learn(ws, b[0] === DIRECT ? { direct: true } : { target: b[0] });
      send(ws, S_RESULT, w => w.u8(done.status).i32(done.gain));
    } else if (b[0] !== 1) table(ws);
    if (id === C_LEARN || b[0] !== 2) state(ws);
    return true;
  }
  function use(ws, it) {
    if (it.id === vnd) { k.notice(ws, `«${k.item(vnd).name}» chưa mở, vật phẩm được giữ lại.`); return true; }
    return k.useExtra(ws, it, (_, e) => { if (e.id === noiCong) { k.own(ws.role).nc = dayOf(Date.now()); k.save(); } state(ws); });
  }
  return { handle, use, state };
}
module.exports = { rules, packets, create, add: sum, skillBonus: levels, runs, aura: r => used(rules, r, thanCong) > 0 };
