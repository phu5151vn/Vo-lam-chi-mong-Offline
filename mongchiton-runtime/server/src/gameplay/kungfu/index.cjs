// The fourteen "Công pháp" pages of client build 29ee050459b0 as one module of newer-systems.cjs.
const { ZERO, power: ownPower } = require('./engine.cjs');
const KEYS = ['tq', 'stp', 'nh', 'pl', 'ca', 'jy', 'th', 'ct', 'bm', 'tuha', 'lm', 'ck', 'ttk', 'bq'];
const PAGES = Object.fromEntries(KEYS.map(key => [key, require('./' + key + '.cjs')]));
const list = Object.values(PAGES);
const packets = { sizes: Object.assign({}, ...list.map(p => p.packets.sizes)) };

const add = r => (r?.books ? list.reduce((sum, p) => p.add(r).map((v, i) => sum[i] + v), ZERO()) : ZERO());
const skillBonus = (r, id) => (r?.books ? list.reduce((n, p) => n + p.skillBonus(r, id), 0) : 0);
// Lực chiến of the extras, of one page or of them all.
const power = (r, key) => (r?.books ? (key ? [PAGES[key]] : list).reduce((n, p) => n + (p ? ownPower(p.rules, r) : 0), 0) : 0);
// The body slot of the Hóa Nguyên position (Tẩy Tủy Kinh), 0 for any other.
const slotOf = position => { const spot = PAGES.ttk?.rules.hoaNguyen; return spot && spot.position === position ? spot.slot : 0; };

module.exports = function createBooks(deps) {
  const made = Object.fromEntries(Object.entries(PAGES).map(([key, p]) => [key, p.create(deps)])), all = Object.values(made);
  return { ...made,
    handle: (ws, id, b) => packets.sizes[id] !== undefined && all.some(p => p.handle(ws, id, b)),
    use: (ws, item, count) => all.some(p => p.use?.(ws, item, count)),
    login: ws => { for (const p of all) p.login?.(ws); },
  };
};
Object.assign(module.exports, { PAGES, KEYS, packets, add, power, skillBonus, slotOf });
