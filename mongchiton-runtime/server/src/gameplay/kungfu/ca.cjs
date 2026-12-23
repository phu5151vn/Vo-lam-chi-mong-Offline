// Cửu Âm Chân Kinh. Readers `jn` (state) and `Fn` (table), page `Bt` in chunk-IIAFS7UF.js.
//   C 1970 View: u8 part (0 page, 1 learn drawer, 2 table only)    C 1971 Learn: u8 row    C 1972 Hidden: empty
//   S 1973 State: u8 learned, i32 blessing, u8 flags (1 hidden), i32 have, ticket up, ticket down, 4 hidden points
//   S 1974 Table: i32 level, str label, str intro, i32 tickets needed, hidden points, 2 x (i32 ticket, str name, i32 icon),
//                 claw (i32 id, str name, i32 icon, str note, str desc), u8 n x (str name, condition, difficulty, its colour, reward,
//                 its colour, desc, i32 skill, icon, attack, defence, hp, mp, sp, item, str name, i32 icon, i32 count, u8 rate %,
//                 i32 blessing max), u8 shop
//   The answer to Learn is S 773 with manual 7.
const { compile, context, add, skillBonus, used, grade, bits } = require('./engine.cjs');
const { take } = require('../kungfu-common.cjs');
const { dugu } = require('../../../../resolved-data/client-data/kungfu.json');
const rules = compile(require('../../../data/kungfu/ca.json'));

const MANUAL = 7, C_VIEW = 1970, C_LEARN = 1971, C_HIDDEN = 1972, S_STATE = 1973, S_TABLE = 1974;
const packets = { C_VIEW, C_LEARN, C_HIDDEN, S_STATE, S_TABLE, sizes: { [C_VIEW]: 1, [C_LEARN]: 1, [C_HIDDEN]: 0 } };

// Shared with jy.cjs: the difficulty and reward labels of nine rows, in Độc Cô Cửu Kiếm's words. Its rows get easier, ours harder.
const looks = dugu.map((v, i) => ({ degree: dugu[dugu.length - 1 - i].degree, stars: dugu[dugu.length - 1 - i].degreeXj, reward: v.richLevel }));
// The hidden attribute, bought once with two kinds of tickets: points on attack, defence, agility and health, worth what dugu.cjs gives.
function openHidden(k, ws) {
  const { rules } = k, r = ws.role, b = k.own(r), short = rules.tickets.find(id => k.have(r, id) < rules.ticketNeed);
  const why = b.g < rules.rows.length ? `Cần luyện đủ ${rules.rows.length} tầng ${rules.name}.` : b.hidden ? 'Thuộc tính ẩn đã kích hoạt.' : short ? `Không đủ ${k.item(short).name}.` : '';
  if (why) return k.notice(ws, why);
  take(r, rules.tickets.map(id => [id, rules.ticketNeed]));
  b.hidden = [0, 0, 0, 0];
  for (let i = 0; i < rules.hiddenPoints; i++) b.hidden[Math.min(3, Math.floor(k.random() * 4))]++;
  k.changed(ws);
}
function addHidden(rules, r, sum) {
  const p = r?.books?.[rules.key]?.hidden;
  return p ? [p[0] * 2, p[1] * 2, p[2], p[2] * 2, p[3] * 8, p[3] * 4, p[3]].map((v, i) => sum[i] + v) : sum;
}
// Cửu Âm Thần Trảo when hitting a player, or null: { chance %, damage factor, cooldown ms }.
function claw(r) {
  if (grade(rules, r) < rules.rows.length) return null;
  const { chance, factor } = used(rules, r, rules.supreme.item) ? rules.supreme : rules.claw;
  return { chance, factor, cooldown: rules.claw.cooldown };
}

function create(deps) {
  const k = context(rules, deps), { send } = k;
  function state(ws) {
    const r = ws.role, b = k.own(r), row = rules.rows[b.g] || rules.rows.at(-1);
    send(ws, S_STATE, w => { w.u8(b.g).i32(b.l).u8(bits([b.hidden])).i32(k.have(r, row.item)); for (const id of rules.tickets) w.i32(k.have(r, id)); for (let i = 0; i < 4; i++) w.i32(b.hidden?.[i] || 0); });
  }
  function table(ws) {
    const c = rules.claw, now = claw(ws.role) || c, item = (w, id) => { const it = k.item(id); return w.i32(id).str(it.name).i32(it.icon); };
    send(ws, S_TABLE, w => {
      w.i32(rules.level).str(rules.label).str(rules.intro).i32(rules.ticketNeed).i32(rules.hiddenPoints);
      for (const id of rules.tickets) item(w, id);
      w.i32(c.tip).str(c.name).i32(c.icon).str('Đủ 9 thiên tự lĩnh ngộ Cửu Âm Thần Trảo')
        .str(`Khi tấn công người chơi có ${now.chance}% thi triển, sát thương gấp ${now.factor} lần. Hồi ${c.cooldown / 1000} giây.`).u8(rules.rows.length);
      rules.rows.forEach((v, i) => {
        const { degree, reward } = looks[i];
        w.str(v.name).str(i ? `Đã ngộ ${rules.rows[i - 1].name}` : `Đạt cấp ${rules.level}`).str(degree.text).str(degree.color).str(reward.text).str(reward.color).str(v.desc)
          .i32(v.skill).i32(v.icon).i32(v.attack).i32(v.defence).i32(v.hp).i32(v.mp).i32(v.sp);
        item(w, v.item).i32(v.itemCount).u8(v.rate).i32(v.luckyMax);
      });
      w.u8(1);
    });
  }
  function handle(ws, id, b) {
    if (packets.sizes[id] === undefined) return false;
    if (b.length !== packets.sizes[id]) throw Error('ca length');
    if (!ws.ready) return true;
    if (id === C_VIEW && b[0] !== 1) table(ws);
    if (id === C_LEARN) k.result(ws, MANUAL, k.learn(ws, { target: b[0] }));
    if (id === C_HIDDEN) openHidden(k, ws);
    if (id !== C_VIEW || b[0] !== 2) state(ws);
    return true;
  }
  return { handle, use: (ws, it) => k.useExtra(ws, it, () => { table(ws); state(ws); }) }; // the table: 40894 changes the claw's text
}
module.exports = { rules, packets, create, add: r => addHidden(rules, r, add(rules, r)), skillBonus: r => skillBonus(rules, r), claw, looks, openHidden, addHidden };
