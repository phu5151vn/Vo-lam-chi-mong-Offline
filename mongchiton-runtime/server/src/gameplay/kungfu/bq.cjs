// Bát Quái Chưởng. Readers `pL` (state), `EY` (table), `SY` (result) and page `fw` in main.js.
//   C 53901 View: u8 part (0 open, 1 refresh, 2 table only)   C 53905 Upgrade: u8 current thức, u8 kind (0; 1 Bồ Đề Tinh Túy stands in for one 1315; 2 Bồ Đề Đơn thần kỳ for all of them, by hand only), u8 auto
//   C 53909 Hidden: empty      S 53902 State, S 53904 Table: below      S 53906 Result: u8 thức, u8 status, i32 blessing, str text
// Everyone starts at thức 1. The thức's manual, dropped by monsters of its levels, fills nine values from the thức
// before to its own; full, 1315 lifts to the next. The book's grade `g` is thức - 1; `p` counts the manuals of that thức.
const { compile, context, add, skillBonus, bits, used, peek, dayOf } = require('./engine.cjs');
const rules = compile(require('../../../data/kungfu/bq.json'));

const C_VIEW = 53901, C_UPGRADE = 53905, C_HIDDEN = 53909, S_STATE = 53902, S_TABLE = 53904, S_RESULT = 53906;
const packets = { C_VIEW, C_UPGRADE, C_HIDDEN, S_STATE, S_TABLE, S_RESULT, sizes: { [C_VIEW]: 1, [C_UPGRADE]: 3, [C_HIDDEN]: 0 } };
const TOP = rules.rows.length, KINDS = [0, rules.tinhTuy, rules.thanKy], DAY = 86400000;
// The nine values of the bars, in wire order: hp, mp, sp, attack, defence, crit, dodge, dart and bow resistance (1/100 %).
const VALUES = rules.rows.map((v, i) => [v.hp, v.mp, v.sp, v.attack, v.defence, v.crit, v.dodge, ...rules.resist.map(n => Math.round(n * ((i + 1) / TOP) ** rules.curve))]);

const thuc = r => Math.min(TOP, (peek(r, 'bq').g | 0) + 1);
const read = r => { const b = peek(r, 'bq'), can = rules.rows[thuc(r) - 1].biKipCan; return b.g >= TOP ? can : b.p?.g === (b.g | 0) ? Math.max(0, Math.min(can, b.p.n | 0)) : 0; };
const full = r => read(r) >= rules.rows[thuc(r) - 1].biKipCan;
function values(r) {
  const t = thuc(r), share = read(r) / rules.rows[t - 1].biKipCan;
  return VALUES[t - 1].map((v, i) => { const from = t > 1 ? VALUES[t - 2][i] : 0; return from + Math.floor((v - from) * share); });
}
function sum(r) {
  const b = peek(r, 'bq'), [hp, mp, sp, attack, defence, crit, dodge] = values(r), out = [attack, defence, crit, dodge, hp, mp, sp];
  add({ ...rules, rows: [] }, r).forEach((v, i) => { out[i] += v; });
  // The hidden points weigh what Độc Cô's do (dugu.cjs).
  if (b.hidden) { const p = b.hidden; [p[0] * 2, p[1] * 2, p[2], p[2] * 2, p[3] * 8, p[3] * 4, p[3]].forEach((v, i) => { out[i] += v; }); }
  return out;
}
// The chance (0-1, as chien-hon.cjs counts it) to resist a dart or an arrow of another player (pvp.cjs).
const resist = r => { const v = values(r); return { dart: v[7] / 10000, bow: v[8] / 10000 }; };
// The manual a monster of this level drops.
const manualFor = level => rules.rows.find(v => level >= v.levels[0] && level <= v.levels[1])?.biKip || 0;

function create(deps) {
  const k = context(rules, deps), { send } = k;
  function table(ws) {
    const chan = rules.extras[0];
    const names = [rules.item, rules.tinhTuy, rules.thanKy, ...rules.hidden.items, chan.id];
    send(ws, S_TABLE, w => {
      w.i32(rules.item).i32(rules.tinhTuy).i32(rules.thanKy).i32(rules.kindFrom).i32(0).i32(0).i32(rules.resetHour)   // no blessing pill
        .i32(rules.hidden.items[0]).i32(rules.hidden.items[1]).i32(rules.hidden.need).i32(rules.hidden.points)
        .i32(0).i32(chan.id).i32(chan.max).i32(chan.add[0]).i32(chan.skill)
        .i32(0).i32(0).i32(0).i32(0).i32(0).i32(0)      // doubling: no such item
        .i32(0).i32(rules.thuatMax)
        .i32(0).i32(100).i32(0).i32(0).i32(0);          // the peak: a maximum of 0 would show it as reached
      w.u8(names.length);
      for (const id of names) { const it = k.item(id); w.i32(id).str(it.name).i32(it.icon); }
      w.u8(TOP);
      rules.rows.forEach((v, i) => {
        const it = k.item(v.biKip), last = i === TOP - 1;
        w.str(v.name).str(v.desc).str(v.monster); for (const n of VALUES[i]) w.i32(n);
        w.i32(v.biKip).str(it.name).i32(it.icon).i32(v.biKipCan).i32(last ? 0 : v.item).i32(last ? 0 : v.itemCount).i32(last ? 0 : v.rate * 100).i32(last ? 0 : v.luckyMax);
      });
    });
  }
  function state(ws) {
    const r = ws.role, b = k.own(r), t = thuc(r), chan = used(rules, r, rules.extras[0].id), now = k.now();
    const left = (dayOf(now, rules.resetHour) + 1) * DAY - (7 - rules.resetHour) * 3600000 - now;
    send(ws, S_STATE, w => {
      w.u8(t).u8(bits([b.hidden, false, false, chan > 0])); for (const v of values(r)) w.i32(v);
      w.i32(read(r)).i32(0).i32(0).i32(0).i32(0).i32(0).i32(chan);
      for (const v of b.hidden || [0, 0, 0, 0]) w.i32(v);
      w.i32(b.l).i32(0).i32(b.l ? Math.ceil(left / 1000) : 0);
      for (const id of [rules.item, rules.tinhTuy, rules.thanKy, rules.rows[t - 1].biKip, ...rules.hidden.items]) w.i32(k.have(r, id));
    });
  }
  function upgrade(ws, target, kind, auto) {
    const r = ws.role, stand = KINDS[kind], row = rules.rows[thuc(r) - 1];
    return k.learn(ws, { target, itemCount: kind === 2 ? 0 : Math.max(0, row.itemCount - (kind === 1 ? 1 : 0)),
      check: () => (thuc(r) >= TOP ? `Đã luyện ${rules.name} tới thức cao nhất.`
        : !full(r) ? 'Chưa đầy thuộc tính của thức hiện tại, hãy dùng thêm bí kíp.'
          : stand === undefined || (kind === 2 && auto) ? 'Không thể nâng cấp theo cách này.'
            : kind && thuc(r) < rules.kindFrom ? `Đạt thức ${rules.kindFrom} mới dùng được ${k.item(stand).name}.`
              : kind && k.have(r, stand) < 1 ? `Không đủ ${k.item(stand).name}.` : ''),
      pay: () => { if (kind) k.spend(r, stand, 1); } });
  }
  function hidden(ws) {
    const r = ws.role, b = k.own(r), { items, need, points } = rules.hidden;
    const lack = items.find(id => k.have(r, id) < need);
    const why = b.hidden ? 'Thuộc tính ẩn đã kích hoạt.' : thuc(r) < TOP || !full(r) ? `Luyện đầy thức ${TOP} mới kích hoạt được thuộc tính ẩn.` : lack ? `Cần ${need} «${k.item(lack).name}».` : '';
    if (why) return k.notice(ws, why);
    for (const id of items) k.spend(r, id, need);
    b.hidden = [0, 0, 0, 0];
    for (let i = 0; i < points; i++) b.hidden[Math.min(3, Math.floor(k.random() * 4))]++;
    k.changed(ws); k.notice(ws, 'Đã kích hoạt thuộc tính ẩn Bát Quái Chưởng.');
  }
  function handle(ws, id, b) {
    if (packets.sizes[id] === undefined) return false;
    if (b.length !== packets.sizes[id]) throw Error('bq length');
    if (!ws.ready) return true;
    if (id === C_UPGRADE) {
      const done = upgrade(ws, b[0], b[1], b[2] === 1);
      send(ws, S_RESULT, w => w.u8(thuc(ws.role)).u8(done.status).i32(done.gain).str(''));   // a refusal already said why
    } else if (id === C_HIDDEN) hidden(ws);
    else if (b[0] !== 1) table(ws);
    if (id !== C_VIEW || b[0] !== 2) state(ws);
    return true;
  }
  // A manual moves the bars one step; `count` comes from the client's "Dùng nhiều".
  function use(ws, it, count = 1) {
    if (it.id === rules.item) { k.notice(ws, `Mở Nhân vật → Công pháp → 8 Quái Chưởng để dùng ${k.item(it.id).name}.`); return true; }
    const at = rules.rows.findIndex(v => v.biKip === it.id), r = ws.role;
    if (at < 0) return k.useExtra(ws, it, state);
    const t = thuc(r), can = rules.rows[t - 1].biKipCan, had = read(r), n = Math.min(count, it.count, can - had);
    if (at + 1 !== t) { k.notice(ws, at + 1 < t ? `Đã luyện xong ${rules.rows[at].name}.` : `Cần luyện tới ${rules.rows[at].name} mới dùng được bí kíp này.`); return true; }
    if (n < 1) { k.notice(ws, t < TOP ? `${rules.rows[at].name} đã đầy thuộc tính, hãy nâng cấp.` : `${rules.rows[at].name} đã đầy thuộc tính.`); return true; }
    const b = k.own(r);
    it.count -= n; b.p = { g: b.g, n: had + n };
    k.changed(ws); state(ws); k.notice(ws, `Đã học ${rules.rows[at].name}: ${had + n}/${can}.`);
    return true;
  }
  return { handle, use, state };
}
module.exports = { rules, packets, create, add: sum, skillBonus: r => skillBonus(rules, r), thuc, full, values, resist, manualFor };
