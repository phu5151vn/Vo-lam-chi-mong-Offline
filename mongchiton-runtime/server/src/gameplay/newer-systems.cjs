// The systems whose panels only client build 29ee050459b0 has, in one list: packet sizes for the codec, stat and
// skill-level sums for the character, and one dispatcher. A new panel module is added to MODULES (its static
// `packets.sizes`, optional `add(r)`, `skillBonus(r, id)`, `percent(r)`) and to `create`. On the base build the sums
// are zero, because nothing there could show or change them.
const { NEWER } = require('../client-build.cjs');

const MODULES = {
  conGiap: require('./con-giap.cjs'),
  medals: require('./medals.cjs'),
  yuanpan: require('./yuanpan.cjs'),
  tuHanh: require('./tu-hanh.cjs'),
  books: require('./kungfu/index.cjs'),
};
const list = Object.values(MODULES);
const sizes = Object.assign({}, ...list.map(m => m.packets.sizes));

const add = r => !NEWER ? Array(7).fill(0) : list.reduce((sum, m) => m.add ? m.add(r).map((v, i) => sum[i] + v) : sum, Array(7).fill(0));
const skillBonus = (r, id) => !NEWER ? 0 : list.reduce((n, m) => n + (m.skillBonus?.(r, id) || 0), 0);
// Lực chiến given outright, not through stats.
const power = r => !NEWER ? 0 : list.reduce((n, m) => n + (m.power?.(r) || 0), 0);
function percent(r) {
  const out = { attackPct: 0, reflectPct: 0, ignoreDefPct: 0, reducePct: 0 };
  if (NEWER) for (const m of list) for (const [key, v] of Object.entries(m.percent?.(r) || {})) out[key] += v;
  return out;
}

// deps: { send, save, defs, grant, onChange(ws), used(ws) }
module.exports = function createNewerSystems(deps) {
  const made = Object.fromEntries(Object.entries(MODULES).map(([key, make]) => [key, make(deps)]));
  const all = Object.values(made);
  return { ...made,
    handle: (ws, id, b) => sizes[id] !== undefined && all.some(m => m.handle(ws, id, b)),
    use: (ws, item, count) => NEWER && all.some(m => m.use?.(ws, item, count)),
    login: ws => { if (NEWER) for (const m of all) m.login?.(ws); },
  };
};
Object.assign(module.exports, { MODULES, sizes, add, skillBonus, percent, power });
