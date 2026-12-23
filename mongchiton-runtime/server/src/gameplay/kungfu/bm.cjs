// Bắc Minh Thần Công. Reader `io` in chunk-IIAFS7UF.js.
//   C 56101 View: u8 row (0 own)      C 56105 Learn: u8 row (255 the certain pill), u8 auto      C 56107 Skill: u8 on
//   S 56106 Result: u8 status, i32 blessing      S 56108 Skill: u8 on
//   S 56102 Info: u8 open, u8 learned, u8 view, u8 n x (str name, i32 attack, defence, hp, mp, item count, u8 rate %,
//                 i32 blessing max, i32 skill, unused by the page), i32 blessing, u8 flags (1 skill on, 2 shop, 4 Vô Cực,
//                 8 last row doubled), i32 level, str intro, str skill name, str its text, i32 its icon,
//                 3 x (i32 id, str name, i32 icon, i32 have) material, pill, Vô Cực, 6 x i32 Vô Cực (attack, defence, hp,
//                 crit, dodge, skill), u8 percent (read, never shown), str its text, (id, name, icon, have) doubling
//                 pill, u8 factor, 4 rings x (str name, i32 now, i32 max, str text)
const { compile, context, peek, grade, used, add, skillBonus, bits } = require('./engine.cjs');
const text = require('./info-text.cjs');
const rules = compile(require('../../../data/kungfu/bm.json'));
const { nodes, qihai } = require('../../../data/meridian.json');
const lianti = require('../../../data/lianti.json').levels, dantian = require('../../../data/dantian.json');

const C_VIEW = 56101, C_LEARN = 56105, C_SKILL = 56107, S_INFO = 56102, S_RESULT = 56106, S_SKILL = 56108, PILL = 255;
const packets = { C_VIEW, C_LEARN, C_SKILL, S_INFO, S_RESULT, S_SKILL, sizes: { [C_VIEW]: 1, [C_LEARN]: 2, [C_SKILL]: 1 } };
const TOP = rules.rows.length, [VO_CUC, DOUBLE] = rules.extras;
// The page prints "X 2" behind attack, defence and hp only.
DOUBLE.add = rules.rows.at(-1).add.map((v, i) => (i === 5 ? 0 : v));

// The rings read other systems' progress; a character that never opened one has none, and none is created here.
const sum = (list, of) => list.reduce((n, v) => n + of(v), 0);
const PROGRESS = {
  meridian: [nodes.length, ({ meridian: m }) => (m ? sum(nodes, n => {
    const at = m.process?.[n.branch - 1] | 0;          // the last node opened, or the branch's award (…01) when it is done
    return n.tier < m.tier || (n.tier === m.tier && at > 0 && (at % 100 === 1 || (n.id % 100 !== 1 && n.id <= at))) ? 1 : 0;
  }) : 0)],
  qihai: [qihai.length, r => sum(r.meridian?.qihai || [], q => (q.done ? 1 : 0))],
  dantian: [dantian.top, r => r.dantian?.level | 0],
  lianti: [sum(lianti, l => l.foodCount), r => (r.lianti ? sum(lianti.slice(0, r.lianti.realm - 1), l => l.foodCount) + (r.lianti.used | 0) : 0)],
};
const rings = r => rules.rings.map(ring => { const [max, now] = PROGRESS[ring.of]; return { ...ring, max, now: Math.min(max, now(r)) }; });
const full = r => grade(rules, r) >= TOP;
// Combat: the share of the target's mana each hit drains, 0 while the skill is off.
const draining = r => (full(r) && peek(r, rules.key).on ? rules.skill.share : 0);

function create(deps) {
  const k = context(rules, deps), { send } = k;
  function info(ws, view = 0) {
    const r = ws.role, b = k.own(r), c = VO_CUC.add;
    const thing = (w, id) => { const it = k.item(id); w.i32(id).str(it.name).i32(it.icon).i32(k.have(r, id)); };
    send(ws, S_INFO, w => {
      w.u8(1).u8(b.g).u8(view >= 1 && view <= TOP ? view : Math.min(b.g + 1, TOP)).u8(TOP);
      for (const v of rules.rows) w.str(v.name).i32(v.attack).i32(v.defence).i32(v.hp).i32(v.mp).i32(v.itemCount).u8(v.rate).i32(v.luckyMax).i32(0);
      w.i32(b.l).u8(bits([draining(r), true, used(rules, r, VO_CUC.id), used(rules, r, DOUBLE.id)])).i32(rules.level).str(rules.intro)
        .str(rules.skill.name).str(rules.skill.desc).i32(rules.skill.icon);
      for (const id of [rules.item, rules.direct, VO_CUC.id]) thing(w, id);
      w.i32(c[0]).i32(c[1]).i32(c[4]).i32(c[2]).i32(c[3]).i32(VO_CUC.skill).u8(0).str('');
      thing(w, DOUBLE.id); w.u8(2);
      for (const ring of rings(r)) w.str(ring.name).i32(ring.now).i32(ring.max).str(text(ring.add));
    });
  }
  function handle(ws, id, b) {
    if (packets.sizes[id] === undefined) return false;
    if (b.length !== packets.sizes[id]) throw Error('bm length');
    if (!ws.ready) return true;
    if (id === C_SKILL) {
      if (!full(ws.role)) k.notice(ws, `Luyện ${rules.name} tới tầng ${TOP} mới dùng được kỹ năng.`);
      else { k.own(ws.role).on = b[0] === 1; k.save(); }
      send(ws, S_SKILL, w => w.u8(draining(ws.role) ? 1 : 0));
      return true;
    }
    if (id === C_LEARN) {
      const done = k.learn(ws, b[0] === PILL ? { direct: true } : { target: b[0] });
      send(ws, S_RESULT, w => w.u8(done.status).i32(done.gain));
      info(ws);
    } else info(ws, b[0]);
    return true;
  }
  return { handle, use: (ws, it) => k.useExtra(ws, it, info) };
}
module.exports = { rules, packets, create, draining, rings, skillBonus: r => skillBonus(rules, r),
  add(r) { return full(r) ? rings(r).filter(v => v.now >= v.max).reduce((n, v) => n.map((x, i) => x + v.add[i]), add(rules, r)) : add(rules, r); } };
