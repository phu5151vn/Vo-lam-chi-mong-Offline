// The learn engine of the fourteen "Công pháp" pages only client build 29ee050459b0 has. A page is one data file
// (data/kungfu/<key>.json) and one wire module (kungfu/<key>.cjs); everything they share is here: the rows, the
// price, the roll, the blessing, the items that add stats once, and the sums for the character sheet.
//
// State, on the role:  r.books[key] = { g: grade, l: blessing, d: day of the blessing, x: { item: times used }, ... }
//
// Data file (every number LOCAL unless an entry says otherwise):
//   key, name, level, item, substitute?   the material and the item that may stand in for it 1:1
//   itemCount, rate (%), luckyMax         [first row, last row], spread evenly
//   final, curve                          the last row's [atk, def, crit, dodge, hp, mp, pp]; row i of n is final * (i / n) ^ curve
//   direct?                               the pill that learns the next row for certain
//   resetHour?                            the blessing is lost at this hour (Vietnamese clock); without it, it stays
//   rows                                  names, or objects whose fields override the computed ones
//   extras?                               items that add stats when used: { id, max = 1, needGrade?, needItem?, add, skill, learn?, ... }
const { count, take, grantSkill, STATUS, S_RESULT, OP_LEARN } = require('../kungfu-common.cjs');

const KEYS = ['attack', 'defence', 'crit', 'dodge', 'hp', 'mp', 'sp'];
const ZERO = () => Array(7).fill(0);
const FAIL_SHARE = 0.1;    // LOCAL: a failure adds a tenth of the blessing bar, and a full bar never fails
const BOOST = 20;          // LOCAL: percentage points a nearly full bar adds to the rate
const REFRESH_MS = 400;
const spread = (range, i, n) => (Array.isArray(range) ? Math.round(range[0] + (range[1] - range[0]) * (n > 1 ? i / (n - 1) : 1)) : range || 0);

function compile(raw) {
  const n = raw.rows.length;
  const rows = raw.rows.map((row, i) => {
    const own = typeof row === 'string' ? { name: row } : row;
    const add = own.add || (raw.final || ZERO()).map(v => Math.round(v * ((i + 1) / n) ** (raw.curve || 1)));
    const out = { id: i + 1, item: raw.item, itemCount: spread(raw.itemCount, i, n), rate: spread(raw.rate, i, n), luckyMax: spread(raw.luckyMax, i, n), ...own, add };
    KEYS.forEach((key, k) => { out[key] = add[k]; });
    return out;
  });
  return { ...raw, rows, extras: (raw.extras || []).map(e => ({ max: 1, skill: 0, ...e, add: e.add || ZERO() })) };
}

const book = (r, key) => { const all = r.books ||= {}, b = all[key] ||= {}; b.g ||= 0; b.l ||= 0; b.x ||= {}; return b; };
const peek = (r, key) => r?.books?.[key] || { g: 0, l: 0, x: {} };   // for sums: never creates state
const grade = (rules, r) => Math.max(0, Math.min(rules.rows.length, peek(r, rules.key).g | 0));
const used = (rules, r, id) => peek(r, rules.key).x?.[id] | 0;
// Lực chiến some extras give by themselves (the Chân Nguyên items), next to their stats.
const power = (rules, r) => rules.extras.reduce((n, e) => n + (e.power || 0) * used(rules, r, e.id), 0);
// The learned row, whose stats are totals, plus the extras used.
function add(rules, r) {
  const g = grade(rules, r), sum = g ? rules.rows[g - 1].add.slice() : ZERO();
  for (const e of rules.extras) { const n = used(rules, r, e.id); if (n) e.add.forEach((v, i) => { sum[i] += v * n; }); }
  return sum;
}
const skillBonus = (rules, r) => rules.extras.reduce((n, e) => n + e.skill * used(rules, r, e.id), 0);
// The day a blessing belongs to: it changes at `hour` o'clock in Vietnam.
const dayOf = (now, hour = 0) => Math.floor((now + (7 - hour) * 3600000) / 86400000);

// What a page module gets: deps { send, save, defs, onChange, onSkills, now, random } and its rules.
function context(rules, { send, save = () => {}, defs = new Map(), onChange = () => {}, onSkills = () => {}, now = Date.now, random = () => Math.random() }) {
  const notice = (ws, text) => send(ws, 112, w => w.u8(1).str(text));
  const item = id => { const d = defs.get(id); return { id, name: d?.name || '', icon: d?.icon || 0, desc: d?.desc || '' }; };
  // The page's book, its blessing dropped when the day turned.
  function own(r) {
    const b = book(r, rules.key);
    if (rules.resetHour !== undefined && b.l && b.d !== dayOf(now(), rules.resetHour)) b.l = 0;
    return b;
  }
  const have = (r, id = rules.item) => count(r, id);
  // Bag pieces that count towards the material: itself and its substitute.
  const stock = (r, id = rules.item) => count(r, id) + (rules.substitute && id === rules.item ? count(r, rules.substitute) : 0);
  function spend(r, id, n) {
    if (stock(r, id) < n) return `Không đủ ${item(id).name}.`;
    const first = Math.min(n, count(r, id)), rest = n - first;
    return take(r, [[id, first], ...(rest ? [[rules.substitute, rest]] : [])]);
  }
  // The sheet, stats and bag again: at once, but at most every REFRESH_MS, since auto mode learns up to ten times a second.
  function changed(ws) {
    save();
    if (ws.booksTimer) return;
    if (Date.now() - (ws.booksAt || 0) >= REFRESH_MS) { ws.booksAt = Date.now(); return onChange(ws); }
    ws.booksTimer = setTimeout(() => { ws.booksTimer = null; ws.booksAt = Date.now(); try { if (ws.ready && ws.role) onChange(ws); } catch (e) { console.error('[kungfu] refresh failed', e); } }, REFRESH_MS);
    ws.booksTimer.unref?.();
  }
  // One try at the next row. `target` is the row the client asked for; `direct` uses the certain pill; `check(row)`
  // returns a refusal text; `pay(row)` takes what the page costs besides the item (after check passed). Returns
  // { status, gain }; the caller sends its result packet and then its state. The caller must ALWAYS answer: the
  // client's drawer waits four seconds for a result.
  function learn(ws, { target, direct = false, check = () => '', pay = () => {}, itemCount, rate }) {
    const r = ws.role, b = own(r), row = rules.rows[b.g], refuse = text => { notice(ws, text); return { status: STATUS.REFUSED, gain: 0 }; };
    if ((r.level || 0) < rules.level) return refuse(`Đạt cấp ${rules.level} mới luyện được ${rules.name}.`);
    if (!row) return refuse(`Đã luyện ${rules.name} tới tầng cao nhất.`);
    if (target !== undefined && target !== row.id) return refuse(`${rules.name} không thể lĩnh ngộ vượt cấp.`);
    const why = check(row, b);
    if (why) return refuse(why);
    const lack = direct ? (rules.direct ? spend(r, rules.direct, 1) : 'Không dùng được đan này.') : spend(r, row.item, itemCount ?? row.itemCount);
    if (lack) return refuse(lack);
    pay(row);
    const full = b.l >= row.luckyMax, chance = (rate ?? row.rate) + BOOST * Math.min(1, b.l / Math.max(1, row.luckyMax));
    if (direct || full || random() * 100 < chance) {
      b.g = row.id; b.l = 0; changed(ws);
      return { status: STATUS.OK, gain: 0, row };
    }
    const gain = Math.min(Math.ceil(row.luckyMax * FAIL_SHARE), row.luckyMax - b.l);
    b.l += gain; b.d = dayOf(now(), rules.resetHour); changed(ws);
    return { status: STATUS.FAIL, gain, row };
  }
  // A double click on one of the page's extras. True when the item is one of them, whatever came of it.
  function useExtra(ws, it, after = () => {}) {
    const e = rules.extras.find(x => x.id === it.id);
    if (!e) return false;
    const r = ws.role, b = own(r), n = b.x[e.id] | 0;
    const why = (r.level || 0) < rules.level ? `Đạt cấp ${rules.level} mới dùng được.`
      : b.g < (e.needGrade || 0) ? `Cần luyện ${rules.name} tới tầng ${e.needGrade}.`
        : e.needItem && !b.x[e.needItem] ? `Cần dùng «${item(e.needItem).name}» trước.`
          : n >= e.max ? (e.max === 1 ? 'Đã kích hoạt món này rồi.' : `Đã dùng đủ ${e.max} viên.`) : '';
    if (why) { notice(ws, why); return true; }
    b.x[e.id] = n + 1; it.count--;
    if (e.learn && grantSkill(r, e.learn)) onSkills(ws);
    changed(ws); after(ws, e);
    notice(ws, e.max === 1 ? `Đã kích hoạt «${item(e.id).name}».` : `Đã dùng ${n + 1}/${e.max} «${item(e.id).name}».`);
    return true;
  }
  // Gives the skill of a grade; for `login` too, so a grade set by the admin page brings its skill.
  function teach(ws, id, when) { if (id && when && grantSkill(ws.role, id)) { save(); onSkills(ws); } }
  // S 773, the result packet the State + Table pages share.
  const result = (ws, manual, { status, gain }, op = OP_LEARN) => send(ws, S_RESULT, w => w.u8(manual).u8(op).u8(status).i32(gain).i32(0));
  return { rules, send, save, notice, item, own, have, stock, spend, changed, learn, useExtra, teach, result, now, random, onSkills };
}
const bits = list => list.reduce((n, on, i) => n | (on ? 1 << i : 0), 0);
module.exports = { compile, context, book, peek, grade, used, add, power, skillBonus, dayOf, bits, STATUS, KEYS, ZERO };
