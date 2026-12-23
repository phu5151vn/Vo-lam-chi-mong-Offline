// The "Xem lực chiến" window: C 1980 Info i32 role id, u8 kind (0 with rank, 1 without) -> S 1990, whose field order
// is the reader `Z` of chunk-FWJWP3DG. The sum of all rows is combat-power.cjs's own number, so the board and the
// window agree. The weights are LOCAL (combat-power.cjs), and so is the split: each system is worth the weighted
// stats it adds, and what no single system adds (martial passives, percentage bonuses) is shown as "số tầng võ học".
const { WEIGHTS } = require('./combat-power.cjs');
const upgrade = require('./equip-upgrade.cjs');
const growth = require('./mount-growth.cjs');
const { itemDefinitions } = require('./inventory.cjs');
const defs = new Map(itemDefinitions.map(d => [d.id, d]));

const SIZES = { 1980: 5 };
const KEYS = ['atk', 'def', 'crit', 'dodge', 'hp', 'mp', 'pp'];
const worth = s => KEYS.reduce((n, k, i) => n + (Array.isArray(s) ? s[i] || 0 : s[k] || 0) * WEIGHTS[k], 0);
const AMULET = 13, TIGER = 14, JADES = new Set([15, 16]), DIVINE = new Set([TIGER, 17, 18]);

// The gains of the forge on some worn pieces, one kind at a time (they add up).
const FORGE = { stars: ['stars', 'star11'], lines: ['opts', 'innate', 'ascend'], gems: ['gems'], orange: ['orange'] };
const forged = (items, kinds = Object.keys(FORGE)) => worth(upgrade.bonuses({ inventory: { slots: items.map(it => {
  const out = { id: it.id, slot: it.slot };
  for (const kind of kinds) for (const key of FORGE[kind]) if (it[key] !== undefined) out[key] = it[key];
  return out;
}) } }));
const base = items => items.reduce((n, it) => { const d = defs.get(it.id);
  return d?.position === it.slot ? n + worth([d.attack, d.defence, d.crit, d.dodge, d.hp, d.mp, d.sp]) : n; }, 0);

// Mount stats are [hp, mp, pp, atk, def, crit, dodge, ...]. Each growth step is worth what the stats lose without it.
const petWorth = v => worth({ hp: v[0], mp: v[1], pp: v[2], atk: v[3], def: v[4], crit: v[5], dodge: v[6] });
function mountParts(r, out) {
  const s = r.mounts;
  for (const m of s?.list || []) if (m.id === s.rideId || m.id === s.fightId) {
    const b = m.statBase || {}, bare = { ...m };
    let left = petWorth(growth.values(bare));
    const step = (key, fields) => { Object.assign(bare, fields); const next = petWorth(growth.baseValues(bare)); out[key] += left - next; left = next; };
    step('mountDream', {});
    step('mountQuality', { quality: b.quality });
    step('mountSavvy', { savvy: b.savvy, spirit: 0 });
    step('mountPots', { pots: (b.pots || []).slice(), extra: [0, 0, 0, 0], apt: [0, 0, 0, 0] });
    step('mountLevel', { grade: b.grade });
    out.mountStage += left + (m.gear || []).reduce((n, it) => { const d = defs.get(it.id); return d ? n + worth([d.attack, d.defence, d.crit, d.dodge, d.hp, d.mp, d.sp]) : n; }, 0);
    out.mountSkill += petWorth(growth.passives(m, m.id !== s.rideId));
  }
}

// The kungfu books the newer build's window has a row for, in its order (chunk-RJC3Z6RT.js). The other seven stay in `skills`.
const { PAGES, power: bookPower } = require('./kungfu/index.cjs'), BOOKS = ['ttk', 'ck', 'th', 'tuha', 'ca', 'jy', 'lm'];
function breakdown(r, total, stats) {
  const worn = (r.inventory?.slots || []).filter(it => it.slot < 100 && it.id), at = test => worn.filter(it => test(it.slot));
  const sys = name => worth(require(`./${name}.cjs`).add(r));
  const plain = at(s => s !== AMULET && !JADES.has(s) && !DIVINE.has(s)), amulet = at(s => s === AMULET), jade = at(s => JADES.has(s));
  const paint = require('./tuteng.cjs').bonuses(r).attackPct, scaled = pct => (stats.atk || 0) * pct / 100 * WEIGHTS.atk;
  const lv = r.level || 1, p = r.points || [0, 0, 0, 0], bk = require('./weapon.cjs').parts(r);
  // The two attack percentages work on the sum of everything else.
  const share = 1 / (1 + (paint + bk.bow.atkScale) / 100);
  const out = {
    level: worth({ hp: 1000 + (lv - 1) * 40, mp: 500 + (lv - 1) * 10, pp: 100, atk: 50 + (lv - 1) * 5, def: 10 + (lv - 1) * 2 }) + lv * WEIGHTS.level,
    spouse: 0,
    points: worth({ atk: p[0] * 2, def: p[1] * 2, crit: p[2], dodge: p[2] * 2, hp: p[3] * 8, mp: p[3] * 4, pp: p[3] }),
    skills: 0,
    body: sys('lianti') + sys('jingjie'), dantian: sys('dantian'), meridian: sys('meridian'),
    hidden: 0, bow: worth(bk.bow) + scaled(bk.bow.atkScale) * share, flute: worth(bk.xiao), library: 0,
    equipBase: base(plain), stars: forged(plain, ['stars']), lines: forged(plain, ['lines']),
    amulet: base(amulet) + forged(amulet) + sys('amulet'),
    colour: forged(plain, ['orange']), gems: forged(plain, ['gems']) + worth(souls(r)), warpaint: scaled(paint) * share, jade: base(jade) + forged(jade),
    mountLevel: 0, mountQuality: 0, mountSavvy: 0, mountStage: 0, mountSkill: 0, mountDream: 0, mountPots: 0,
    gl18: sys('gl18'), dugu: sys('dugu'), dck: sys('dck'),
    ...Object.fromEntries(BOOKS.map(key => [key, r.books?.[key] && PAGES[key] ? worth(PAGES[key].add(r)) + bookPower(r, key) : 0])),
  };
  mountParts(r, out);
  const divine = at(s => DIVINE.has(s)).map(it => ({ id: it.id, value: base([it]) + forged([it]) + (it.slot === TIGER ? sys('shenbing') : 0) }));
  // A curse can push the stats under the sum of their sources: shrink every row alike.
  const sum = Object.values(out).reduce((a, b) => a + b, 0) + divine.reduce((a, d) => a + d.value, 0), scale = sum > total ? total / sum : 1;
  for (const key of Object.keys(out)) out[key] = Math.max(0, Math.floor(out[key] * scale));
  for (const d of divine) d.value = Math.floor(d.value * scale);
  out.skills = total - Object.values(out).reduce((a, b) => a + b, 0) - divine.reduce((a, d) => a + d.value, 0);
  return { ...out, divine };
}
// Chiến Hồn set into the worn gear; nothing without that module.
function souls(r) { try { return require('./chien-hon.cjs').add(r); } catch (e) { if (e.code !== 'MODULE_NOT_FOUND') throw e; return []; } }

const { NEWER } = require('../client-build.cjs');

module.exports = function createPowerDetail({ send, roles, online, stats, power, guildName = () => '', sets, look, notice }) {
  const RANK_MS = 10000;
  let ranked = { at: 0, list: [] };
  function rankOf(r, total) {
    if (Date.now() - ranked.at > RANK_MS) ranked = { at: Date.now(), list: roles().map(x => ({ id: x.id, value: power(x) })) };
    return 1 + ranked.list.filter(x => x.id !== r.id && x.value > total).length;
  }
  function handle(ws, id, b) {
    if (id !== 1980) return false;
    if (b.length !== SIZES[id]) throw Error('power detail length');
    if (!ws.ready) return true;
    const target = b.readInt32BE(0), kind = b[4], r = target === ws.role.id || target <= 0 ? ws.role : online(target)?.role || roles().find(x => x.id === target);
    if (!r) { notice(ws, 'Không tìm thấy nhân vật.'); return true; }
    const s = stats(r), total = power(r), d = breakdown(r, total, s), bond = r.wedding || {}, shown = look(r).slice(0, 255), counts = sets(r).slice(0, 255);
    const i32 = (w, ...keys) => { for (const key of keys) w.i32(Math.min(0x7fffffff, d[key])); };
    send(ws, 1990, w => {
      w.u8(kind).i32(r.id).u8(r.head || 0).str(r.name).u16(r.level || 1).u8(r.party || 0).str(bond.spouse ? bond.spouseName || '' : '')
        .f64(total).u16(kind === 0 ? Math.min(65535, rankOf(r, total)) : 0);
      i32(w, 'level', 'spouse'); w.f64(d.points);
      i32(w, 'skills', 'body', 'dantian', 'meridian', 'hidden', 'bow', 'flute', 'library');
      // Tu Vi and Ngũ Hành Chi Nhân of the newer build: systems this server does not have.
      if (NEWER) w.i32(0).i32(0);
      i32(w, 'equipBase', 'stars', 'lines', 'amulet', 'colour');
      w.f64(d.gems);
      i32(w, 'warpaint', 'jade', 'mountLevel', 'mountQuality', 'mountSavvy', 'mountStage', 'mountSkill', 'mountDream', 'mountPots', 'gl18', 'dugu', 'dck');
      if (NEWER) i32(w, ...BOOKS);
      w.u8(d.divine.length); for (const it of d.divine) w.i32(it.id).i32(Math.min(0x7fffffff, it.value));
      w.i32(r.body || 158).u8(shown.length); for (const e of shown) w.u8(e.kind).i32(e.avatar);
      w.u8(counts.length); for (const n of counts) w.u8(Math.min(255, n));
      w.u8(0).str(guildName(r) || '');
    });
    return true;
  }
  return { handle };
};
Object.assign(module.exports, { packets: { sizes: SIZES }, breakdown });
