// "Nguyên nhân tử trận" (S839, reader chunk-XH76WUGV.js `k`, window main.js `VY`; client build 29ee050459b0 only): who
// killed the character, the last blows, the damage by source and the effects others left on it.
//   S839 u8 flags (1 show names, 2 give advice, 4 open by itself), u8 0, u8 window seconds, str place, u32 unix time,
//        i32 max HP, u8 n x (u8 kind 1 player / 2 monster, u32 id, str name, u8 sect, u16 level, u8 flags (1 hidden, 2 self)),
//        u8 killer (index, 255 unknown), u8 0, u8 n x (u32 ms before death, u8 who, u8 how, i32 skill, str name, i32 icon,
//        i32 damage, u8 flags (1 crit, 2 defence lost), i32 HP left), u8 n x (u8 who, u32 damage), u8 more sources,
//        u32 their damage, u8 sources, u32 total, u32 overkill, u8 n x (i32 effect, i32 icon, str name, u8 who, str skill,
//        u32 ms left, u8 1 when it takes control), u8 hits + effects, u16 skill level of each.
// `how`: 0 plain, 1 an effect ticking, 2 reflected, 3 side hit, 4 mount.
const { FLAG } = require('../combat/attack-packet.cjs');
const { NEWER } = require('../client-build.cjs');
const S_REPORT = 839, WINDOW_MS = 20000, KEEP = 60, SHOWN = 8, SOURCES = 5, UNKNOWN = 255, BROKEN_GUARD = 57002;

module.exports = function createDeathReport({ send, skill = () => null, who = () => null, effects = () => [], place = () => '', maxHp = () => 1, now = Date.now }) {
  const log = new WeakMap();                                 // role -> the last blows
  // `a` is what writeAttack was given: { attacker, target, skill, dmg, flags, hp }.
  function hit(ws, a) {
    if (!NEWER || !(a.dmg > 0)) return;
    const t = now(), list = log.get(ws.role) || log.set(ws.role, []).get(ws.role);
    // The name goes with the blow: a monster can be gone when the report is written.
    list.push({ at: t, by: a.attacker, from: who(a.attacker, ws), skill: a.skill || 0, dmg: a.dmg, flags: a.flags || 0, hp: a.hp || 0,
      open: effects(ws).some(e => e.id === BROKEN_GUARD) });
    while (list.length > KEEP || t - list[0].at > WINDOW_MS) list.shift();
  }
  function died(ws, killer = {}) {
    if (!NEWER) return;
    const r = ws.role, t = now(), hits = (log.get(r) || []).filter(h => t - h.at <= WINDOW_MS), people = [], index = new Map();
    log.delete(r);
    const person = (id, known) => {
      if (!id) return UNKNOWN;
      if (index.has(id)) return index.get(id);
      const p = known || who(id, ws);
      if (!p || people.length >= 40) return UNKNOWN;
      index.set(id, people.length); people.push({ id, ...p, self: id === r.id });
      return people.length - 1;
    };
    const fin = person(killer.id, killer.id && !who(killer.id, ws) && killer.name ? { kind: 2, name: killer.name, party: 0, level: 0 } : null);
    const shown = hits.slice(-SHOWN).map(h => ({ ...h, who: person(h.by, h.from), def: skill(h.skill) }));
    const sums = new Map();
    for (const h of hits) sums.set(h.by, (sums.get(h.by) || 0) + h.dmg);
    const ranked = [...sums].sort((a, b) => b[1] - a[1]), top = ranked.slice(0, SOURCES), rest = ranked.slice(SOURCES);
    const stuck = effects(ws).filter(e => e.until > t && e.sourceId && e.sourceId !== r.id).slice(0, 8).map(e => ({ ...e, who: person(e.sourceId) }));
    const byId = new Map(hits.map(h => [h.by, h.from])), sources = top.map(([id, dmg]) => [person(id, byId.get(id)), dmg]);
    const u32 = v => Math.max(0, Math.min(0xffffffff, Math.floor(v)));
    const how = h => h.flags & FLAG.DOT ? 1 : h.skill >= 55000 && h.skill < 55100 ? 4 : 0;
    const level = (id, by) => { const p = who(by, ws); return Math.min(65535, p?.skills?.[id]?.level || 0); };
    send(ws, S_REPORT, w => {
      w.u8(1 | 2 | 4).u8(0).u8(WINDOW_MS / 1000).str(place(ws)).u32(t / 1000 >>> 0).i32(maxHp(r)).u8(people.length);
      for (const p of people) w.u8(p.kind).u32(p.id).str(p.name || '').u8(p.party || 0).u16(p.level || 0).u8(p.self ? 2 : 0);
      w.u8(fin).u8(0).u8(shown.length);
      for (const h of shown) w.u32(t - h.at).u8(h.who).u8(how(h)).i32(h.skill).str(h.def?.name || '').i32(h.def?.icon || 0).i32(h.dmg)
        .u8((h.flags & FLAG.CRIT ? 1 : 0) | (h.open ? 2 : 0)).i32(h.hp);
      w.u8(sources.length); for (const [i, dmg] of sources) w.u8(i).u32(u32(dmg));
      w.u8(Math.min(255, rest.length)).u32(u32(rest.reduce((n, [, d]) => n + d, 0))).u8(Math.min(255, ranked.length))
        .u32(u32(hits.reduce((n, h) => n + h.dmg, 0))).u32(0).u8(stuck.length);
      for (const e of stuck) w.i32(e.id).i32(e.icon || 0).str(e.name || '').u8(e.who).str(skill(e.id)?.name || '').u32(u32(e.until - t)).u8(e.status === 1 || e.status === 4 ? 1 : 0);
      w.u8(shown.length + stuck.length);
      for (const h of shown) w.u16(level(h.skill, h.by));
      for (const e of stuck) w.u16(level(e.id, e.sourceId));
    });
  }
  return { hit, died };
};
module.exports.S_REPORT = S_REPORT;
