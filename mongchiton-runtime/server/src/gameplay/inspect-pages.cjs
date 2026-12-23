// The extra tabs of the "Xem thông tin" window (inspect.cjs): which are open, and what each one is answered with.
//   C 1501 Page   u8 page, i32 role, u32 arg    arg: a mount, a row, or the config version the viewer holds (0 none)
//   S 1511 Page   u8 page, u32 role, body       the body the page's `read` in the client takes
// Four of the old Công pháp pages and six newer ones have no `read`: S 774 answers them, and S 783 / 787 / 791 answer
// Ám Khí, Cung and Ống Tiêu. Chiến Hồn (12) asks with its own C 2792 (chien-hon.cjs), so it only needs its bit.
// Page 23 (Tinh Linh) stays closed: that system does not exist here. docs/PROTOCOL-CHAT-INSPECT.md.
//
// Most bodies are the ones a system writes for its owner. They come from private instances of the system modules whose
// `send` only keeps the writer, working on a copy of the looked-at role: whatever a module does on the way (daily resets,
// first draws) never reaches the character, online or not. The copy holds worn items only, so no bag count shows.
const { NEWER } = require('../client-build.cjs');
const models = require('../../data/mount-models.json');
const { PAGES: BOOKS } = require('./kungfu/index.cjs');

const S_PAGE = 1511, S_LOOK = 774, S_CONFIG = 750, S_THANKHI_CFG = 3117;
const packets = { S_PAGE, S_LOOK };
const EMPTY = 'Người chơi này chưa có gì ở mục này.';
// The client's own text; it closes the page on exactly this notice (`denied` of the Ám Khí page).
const NO_ANQI = 'Đối phương chưa hoàn thành nhiệm vụ phụ tuyến cấp 14, không thể xem';

const slots = r => r.inventory?.slots || [];
const wornId = (r, slot) => slots(r).find(it => it.slot === slot)?.id || 0;
const int = v => { const b = Buffer.alloc(4); b.writeInt32BE(v); return b; };
// What a writer writes, as a list.
function values(fn) {
  const list = [], w = new Proxy({}, { get: () => v => (list.push(v), w) });
  fn(w); return list;
}
// `fn` without its first i32: the mount's own packets start with the mount id, the page does not.
const headless = fn => w => {
  let first = true;
  const q = new Proxy(w, { get: (_, key) => (...args) => { if (first && key === 'i32') first = false; else w[key](...args); return q; } });
  fn(q);
};
const catalog = () => new Map(require('./inventory.cjs').itemDefinitions.map(d => [d.id, d]));
const ids = list => w => { for (const id of list) w.i32(id); };

// deps: { send, held(ws, items), writeItem, mountBonuses(m), stats(r), defs }, the first five of them the server's own.
module.exports = function createPages({ send, held = () => {}, writeItem, mountBonuses = () => [], stats, defs = catalog(), newer = NEWER }) {
  const own = { send: (ws, id, fn = () => {}) => { ws.sent[id] = fn; }, save() {}, onChange() {}, defs, writeItem, held: (ws, items) => { ws.items.push(...items); } };
  own.inventory = { held: own.held, writeItem, mountBonuses };
  let target = null;
  const make = (file, more) => require(file)({ ...own, ...more });
  const mounts = make('./mounts.cjs'), dck = make('./dck.cjs'), dugu = make('./dugu.cjs'), gl18 = make('./gl18.cjs');
  const weapon = make('./weapon.cjs', { roleById: () => target, statsOf: stats });
  const tuHanh = make('./tu-hanh.cjs'), medals = make('./medals.cjs'), lucLong = make('./luc-long.cjs'), honHoan = make('./hon-hoan.cjs'), thienPhu = make('./thien-phu.cjs');
  const books = Object.fromEntries(Object.entries(BOOKS).map(([key, page]) => [key, page.create(own)]));
  const { MODULES } = require('./extra-systems.cjs'), extra = Object.fromEntries(['than-khi', 'ngu-hanh'].filter(f => newer && MODULES[f]).map(f => [f, MODULES[f](own)]));
  const { SHEETS } = require('./medals.cjs'), { PIECES } = require('./luc-long.cjs');

  // --- how a page is answered: each returns (ws, fake, arg, page) => nothing or a refusal
  const body = make => (ws, fake, arg, page) => {
    const write = make(fake, arg, ws);
    held(ws, fake.items);
    send(ws, S_PAGE, w => { w.u8(page.page).u32(fake.role.id); write(w); });
  };
  const packet = (id, act) => (ws, fake) => { act(fake); held(ws, fake.items); send(ws, id, fake.sent[id]); };
  // A table the viewer's client needs to draw the page and gets otherwise only by opening its own: once a connection.
  function once(ws, key, id, fn) {
    const had = ws.lookConfigs ||= new Set();
    if (!had.has(key)) { had.add(key); send(ws, id, fn); }
  }
  // Kinh Mạch and its kin: `system` of C 740. The viewer names the config version it holds.
  const cultivation = (file, system, state) => {
    const m = make(file);
    return body((fake, arg, ws) => {
      m.handle(fake, 740, Buffer.from([system, 0, 0, 0, 0]));
      if (!arg) send(ws, S_CONFIG, fake.sent[S_CONFIG]);
      return fake.sent[state];
    });
  };
  // A Công pháp page from its owner's state packet: `pick(values, role, fake)` gives [grade, flags, main, mix].
  const book = (key, manual, view, state, pick) => packet(S_LOOK, fake => {
    books[key].handle(fake, view, Buffer.from([1]));
    const r = fake.role, [grade, flags, main = 0, mix = []] = pick(values(fake.sent[state]), r, fake);
    fake.sent[S_LOOK] = w => { w.u8(manual).i32(r.id).str(r.name || '').u8(grade).u8(flags).i32(main | 0); for (let i = 0; i < 4; i++) w.i32(mix[i] | 0); };
  });
  // The pages that show one row: the row asked for, else the last one learned.
  const rows = (key, view, info) => body((fake, arg) => {
    const { rules } = BOOKS[key], g = fake.role.books?.[key]?.g | 0;
    books[key].handle(fake, view, Buffer.from([arg >= 1 && arg <= rules.rows.length ? arg : Math.max(1, g)]));
    return fake.sent[info];
  });

  function mount(fake, arg) {
    const r = fake.role;
    mounts.list(fake);
    const s = r.mounts, m = [arg, s.rideId, s.fightId].map(id => s.list.find(v => v.id === id)).find(Boolean) || s.list[0], skin = models[s.rideSkin];
    if (m) mounts.info(fake, m);
    return w => {
      w.i32(s.rideId).i32(s.fightId); fake.sent[360](w); w.u8(m ? 1 : 0);
      if (m) {
        fake.sent[1350](w); headless(fake.sent[1771])(w);
        if (newer) w.u8(0).str('').u8(0).i32(0).i32(0).i32(0).i32(0);              // the combined skills, which do not exist here
        headless(fake.sent[1354])(w);
      }
      if (newer) { w.u8(skin ? 1 : 0); if (skin) w.i32(s.rideSkin).str(skin[0]).i32(skin[1]).u8(0).f64(0); }
    };
  }
  function tuha(fake) {
    books.tuha.handle(fake, 57381, Buffer.from([1]));
    const [g, , flags, runs] = values(fake.sent[57382]);
    return w => w.u8(g).u8(flags).i32(runs);
  }
  function tq(fake) {
    books.tq.handle(fake, 57261, Buffer.from([1]));
    const [g, flags, exp, , attack] = values(fake.sent[57262]);
    return w => w.u8(g).u8(flags & 3).i32(exp).i32(attack);                        // the third flag, the fire, is not read here
  }
  // The owner's panel without the row viewed and the "learned" flag, which the page derives itself.
  function th(fake) {
    books.th.handle(fake, 52191, Buffer.from([Math.max(1, fake.role.books?.th?.g | 0)]));
    const [g, , name, , atk, def, hp, mp, sp, text, dinh, ride, top, tip] = values(fake.sent[52192]);
    return w => w.i32(g).str(name).i32(atk).i32(def).i32(hp).i32(mp).i32(sp).str(text).u8(dinh).u8(ride).u8(top).str(tip);
  }
  const sheet = (at, tail = () => {}) => body((fake, arg, ws) => {
    const s = SHEETS[at], list = s.pieces.map(p => wornId(fake.role, p.slot));
    medals.open(fake, s); once(ws, s.key, 74277, fake.sent[74277]);
    held(ws, list.map(id => ({ id })));
    return w => { ids(list)(w); tail(w, fake.role); };
  });
  const king = (w, r) => { const { hidden } = SHEETS[2]; w.u8(hidden.length); for (const h of hidden) w.i32(h.id).u8(r.itemUsed?.[h.id] ? 1 : 0); };
  const dragons = PIECES.slice(0, 6);
  function dragon(fake, arg, ws) {
    const list = dragons.map(p => wornId(fake.role, p.slot));
    lucLong.open(fake); once(ws, 'luclong', 3156, fake.sent[3156]);
    lucLong.used(fake); held(ws, list.map(id => ({ id })));
    return w => { ids(list)(w); fake.sent[3150](w); };
  }
  function talents(fake) {
    thienPhu.info(fake); thienPhu.inlayState(fake);
    return w => { fake.sent[58252](w); fake.sent[58302](w); };
  }
  function hienVien(fake, arg, ws) {
    const m = MODULES['than-khi'];
    once(ws, 'thankhi', S_THANKHI_CFG, w => w.u32(m.VERSION).str(JSON.stringify(m.config())));
    fake.items.push(...slots(fake.role).filter(it => m.pieceOf(it.id)));
    return w => extra['than-khi'].write(w, fake.role);
  }
  function elements(fake) {
    fake.items.push(...Object.values(fake.role.nguhanh?.worn || {}).filter(Boolean));
    return w => extra['ngu-hanh'].write(w, fake.role);
  }

  // --- the pages. `level`: what the client asks of the looked-at character; `has`: open only for those who have something
  // there. A page without `has` is open for everyone: the client hides or refuses it by level itself, or draws it empty.
  const wears = (r, list) => list.some(p => wornId(r, p.slot)), any = o => Object.values(o || {}).some(Boolean);
  const LIST = [
    { page: 1, answer: body(mount) },
    { page: 2, answer: cultivation('./meridian.cjs', 1, 752) },
    { page: 3, answer: cultivation('./lianti.cjs', 5, 757) },
    { page: 4, level: 60, name: 'Cảnh Giới', answer: cultivation('./jingjie.cjs', 3, 755) },
    { page: 5, level: 65, name: 'Đan Điền', answer: cultivation('./dantian.cjs', 2, 754) },
    { page: 6, level: 61, name: 'Dịch Cân Kinh', answer: packet(S_LOOK, fake => dck.look(fake, fake.role)) },
    { page: 7, level: 62, name: 'Độc Cô Cửu Kiếm', answer: packet(S_LOOK, fake => dugu.look(fake, fake.role)) },
    { page: 8, level: 70, name: 'Giáng Long Thập Bát Chưởng', answer: packet(S_LOOK, fake => gl18.look(fake, fake.role)) },
    { page: 9, level: 14, name: 'Ám Khí', answer: (ws, fake) => (fake.role.weapon?.hidden?.id ? packet(783, f => weapon.handle(f, 780, Buffer.concat([Buffer.from([7]), int(f.role.id)])))(ws, fake) : NO_ANQI) },
    { page: 10, level: 60, name: 'Cung', has: r => r.weapon?.bow?.id > 0, answer: packet(787, fake => weapon.handle(fake, 784, Buffer.concat([Buffer.from([7]), int(fake.role.id)]))) },
    { page: 11, level: 68, name: 'Ống Tiêu', has: r => r.weapon?.xiao?.id > 0, answer: packet(791, fake => weapon.handle(fake, 788, Buffer.concat([Buffer.from([6]), int(fake.role.id)]))) },
    { page: 12, answer: () => EMPTY },
    ...(!newer ? [] : [
      { page: 13, bag: true, has: r => !!extra['than-khi'] && slots(r).some(it => MODULES['than-khi'].pieceOf(it.id)), answer: body(hienVien) },
      { page: 14, level: 63, name: 'Tẩy Tủy Kinh', answer: book('ttk', 4, 776, 778, ([g, , flags, chan, , dac, ticks], r, fake) => { const ring = BOOKS.ttk.hoaNguyen(r); fake.items.push({ id: ring }); return [g, flags, chan, [dac, ticks, ring]]; }) },
      { page: 15, level: 62, name: 'Cửu Dương Thần Công', answer: book('jy', 5, 730, 734, ([g, , flags, chan]) => [g, flags, chan]) },
      { page: 16, level: 30, name: 'Thần Chiếu Kinh', answer: book('ck', 6, 1562, 1565, ([tier, seg, exp, , , , , chan, dac]) => [tier, 0, seg, [exp, chan, dac]]) },
      { page: 17, level: 50, name: 'Tử Hà Thần Công', answer: body(tuha) },
      { page: 18, level: 64, name: 'Cửu Âm Chân Kinh', answer: book('ca', 7, 1970, 1973, ([g, , flags]) => [g, flags]) },
      { page: 20, level: 71, name: 'Thái Huyền Thần Công', answer: body(th) },
      { page: 21, level: 69, name: 'Lục Mạch Thần Kiếm', answer: book('lm', 10, 1080, 1082, ([g, , , dac]) => [g, 0, dac]) },
      { page: 22, level: 66, name: 'Phi Long Thám Vân Thủ', answer: book('pl', 25, 1184, 1187, ([g, , flags, chan]) => [g, flags, chan]) },
      { page: 24, level: 70, name: 'Ngũ Hành', has: r => !!extra['ngu-hanh'] && (r.nguhanh?.rings > 0 || any(r.nguhanh?.worn)), answer: body(elements) },
      { page: 26, has: r => r.tuhanh?.learned > 0 || r.tuhanh?.bar > 0, answer: body((fake, arg) => { const n = fake.role.tuhanh.learned | 0; tuHanh.handle(fake, 55701, Buffer.from([arg >= 1 && arg <= 10 ? arg : Math.max(1, n)])); return fake.sent[55702]; }) },
      { page: 27, has: r => wears(r, dragons), answer: body(dragon) },
      { page: 28, has: r => r.honhoan?.lv > 0 || any(r.honhoan?.medals), answer: body(fake => { honHoan.state(fake); return fake.sent[3161]; }) },
      { page: 29, answer: body(fake => { books.bq.handle(fake, 53901, Buffer.from([1])); return fake.sent[53902]; }) },
      { page: 30, level: 70, name: 'Kim Chung Tráo', answer: rows('ct', 55601, 55602) },
      { page: 31, level: 20, name: 'Thất Thương Quyền', answer: body(tq) },
      { page: 32, level: 72, name: 'Bắc Minh Thần Công', answer: rows('bm', 56101, 56102) },
      { page: 33, answer: rows('stp', 73501, 73502) },
      { page: 34, level: 67, name: 'Ngũ Hình Quyền', answer: rows('nh', 54301, 54302) },
      { page: 35, has: r => wears(r, SHEETS[0].pieces), answer: sheet(0) },
      { page: 36, has: r => !!r.thienphu?.open, answer: body(talents) },
      { page: 37, has: r => wears(r, SHEETS[1].pieces), answer: sheet(1) },
      { page: 38, has: r => wears(r, SHEETS[2].pieces) || SHEETS[2].hidden.some(h => r.itemUsed?.[h.id]), answer: sheet(2, king) },
    ]),
  ];
  const BY = new Map(LIST.map(p => [p.page, p]));
  const isOpen = (p, r) => !p.has || !!p.has(r);

  // The two halves of the S1510 bit set.
  function bits(r) {
    const out = [0, 0];
    for (const p of LIST) if (isOpen(p, r)) out[p.page >> 5] += 2 ** (p.page & 31);
    return out;
  }
  // Answers one C1501; returns the text to show instead when there is nothing to send.
  function open(ws, r, page, arg) {
    const p = BY.get(page);
    if (!p) return 'Mục này chưa mở trên máy chủ.';
    if (!isOpen(p, r)) return EMPTY;
    if ((r.level || 1) < (p.level || 0)) return `Người chơi này chưa đạt cấp ${p.level} để có ${p.name}.`;
    const { inventory, wallet, copper, ...rest } = r;
    target = structuredClone({ ...rest, copper: 0, inventory: { ...inventory, slots: slots(r).filter(it => p.bag || it.slot < 100) } });
    return p.answer(ws, { role: target, ready: true, readyState: 1, sent: {}, items: [] }, arg, p) || '';
  }
  return { bits, open };
};
Object.assign(module.exports, { packets });
