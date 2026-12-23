// Tu Hành (ten books of comprehension, a tab of the character window). Client build 29ee050459b0 only.
// Readers `lL`, `nY` and plugin `tuhanh` in main.js; page chunk-AHDH7ZH5.js.
//   C 55701 View: u8 book (0 the current one)          C 55703 Learn: u8 book
//   S 55702 State: u8 open, u8 learned, u8 book shown, u8 n books, then if n: str name, str poem, str item text,
//                  i32 atk, def, hp, mp, sp, i32 item, i32 need, i32 have, i32 bar, i32 max, u8 pill, u8 top, u8 hidden
//   S 55704 Result: u8 result (0 go on, 1 book learned, 2 refused), i32 bar, i32 max, i32 have,
//                   u8 kind (0, 1 Đại Ngộ, 2 Đốn Ngộ), i32 gain
// "Tự động" sends the next try 100 ms after a result 0 and gives up after 4 s, so every try is answered. The books
// are learned in order and all of them count together. docs/PROTOCOL-TU-HANH.md; numbers: data/tu-hanh.json.
const rules = require('../../data/tu-hanh.json');
const { count, take } = require('./kungfu-common.cjs');

const C_VIEW = 55701, C_LEARN = 55703, S_STATE = 55702, S_RESULT = 55704;
const packets = { C_VIEW, C_LEARN, S_STATE, S_RESULT, sizes: { [C_VIEW]: 1, [C_LEARN]: 1 } };
const BOOKS = rules.books, ITEM = rules.ticket;
const BAG_MS = 500; // how long the bag may lag behind the tries of "Tự động"

// { learned: books done, bar: progress of the next one }.
function init(r) {
  const t = r.tuhanh ||= {};
  t.learned = Math.max(0, Math.min(BOOKS.length, t.learned | 0));
  t.bar = t.learned < BOOKS.length ? Math.max(0, Math.min(BOOKS[t.learned].max - 1, t.bar | 0)) : 0;
  return t;
}
const learnedOf = r => Math.max(0, Math.min(BOOKS.length, r?.tuhanh?.learned | 0));
const finals = r => [rules.top, rules.hidden].filter(f => learnedOf(r) >= f.books);
const add = r => [...BOOKS.slice(0, learnedOf(r)), ...finals(r)].reduce((sum, b) => sum.map((v, i) => v + b.add[i]), Array(7).fill(0));
const skillBonus = r => finals(r).reduce((n, f) => n + f.skill, 0);

module.exports = function createTuHanh({ send, save = () => {}, defs = new Map(), onChange = () => {}, random = Math.random }) {
  const notice = (ws, text) => send(ws, 112, w => w.u8(1).str(text));
  function state(ws, view = 0) {
    const r = ws.role, t = init(r), book = BOOKS[(view || t.learned + 1) - 1] || BOOKS.at(-1);
    const [atk, def, , , hp, mp, pp] = book.add, bar = book.id <= t.learned ? book.max : book.id === t.learned + 1 ? t.bar : 0;
    send(ws, S_STATE, w => {
      w.u8(1).u8(t.learned).u8(book.id).u8(BOOKS.length).str(book.name).str(book.poem).str(defs.get(ITEM)?.desc || '');
      w.i32(atk).i32(def).i32(hp).i32(mp).i32(pp).i32(ITEM).i32(rules.need).i32(count(r, ITEM)).i32(bar).i32(book.max);
      w.u8(0).u8(t.learned >= rules.top.books ? 1 : 0).u8(t.learned >= rules.hidden.books ? 1 : 0);
    });
  }
  // The bag follows once for a run of tries: a full redraw ten times a second is not needed.
  function bagLater(ws) {
    ws.tuhanhBag ||= setTimeout(() => { ws.tuhanhBag = null; if (ws.ready) onChange(ws); }, BAG_MS).unref();
  }
  function learn(ws, id) {
    const r = ws.role, t = init(r), book = BOOKS[t.learned];
    const result = (code, bar, max, kind = 0, gain = 0) => send(ws, S_RESULT, w => w.u8(code).i32(bar).i32(max).i32(count(r, ITEM)).u8(kind).i32(gain));
    const refused = !book ? 'Đã lĩnh ngộ đủ mười cuốn kinh.' : id <= t.learned ? 'Cuốn kinh này đã lĩnh ngộ.' : id > t.learned + 1 ? 'Không thể lĩnh ngộ vượt cấp.'
      : count(r, ITEM) < rules.need ? 'Không đủ Vé Thái Hư Cổ, hãy mua ở Thương Thành.' : take(r, [[ITEM, rules.need]]);
    if (refused) { notice(ws, refused); result(2, t.bar, book?.max || 0); return state(ws); }
    const dice = random(), { chance, gain } = rules;
    const kind = dice < chance.sudden ? 2 : dice < chance.sudden + chance.great ? 1 : 0, points = [gain.normal, gain.great, gain.sudden][kind];
    t.bar += points;
    if (t.bar < book.max) { save(); result(0, t.bar, book.max, kind, points); return bagLater(ws); }
    t.learned++; t.bar = 0; save();
    result(1, book.max, book.max, kind, points);
    notice(ws, `Đã ngộ «${book.name}».` + (t.learned === BOOKS.length ? ' Tu thành chánh quả!' : ''));
    onChange(ws); state(ws);
  }
  function handle(ws, id, b) {
    const size = packets.sizes[id];
    if (size === undefined) return false;
    if (b.length !== size) throw Error('tu hanh length');
    if (ws.ready) id === C_VIEW ? state(ws, b[0]) : learn(ws, b[0]);
    return true;
  }
  return { handle, login() {}, packets };
};
Object.assign(module.exports, { packets, rules, init, add, skillBonus, learnedOf });
