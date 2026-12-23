// Tử Hà Công, Thần Chiếu Kinh, Tẩy Tủy Kinh and Bát Quái Chưởng of client build 29ee050459b0, read back by the client's own readers.
process.env.CLIENT_BUILD = '29ee050459b0';
const test = require('node:test');
const assert = require('node:assert/strict');
const { boot } = require('./fixtures/game.cjs');
const fs = require('node:fs');
const readers = require('./fixtures/client-readers.cjs');
const { PAGES } = require('../src/gameplay/kungfu/index.cjs');
const { Writer } = require('../src/network/codec.cjs');

const { KUNGFU, MAIN } = readers;
// The fixture puts names into patterns unescaped, and these readers refer to $t and $dt: it is given the client text with `$x` spelled `dollar_x`.
function read(...args) {
  const real = fs.readFileSync;
  fs.readFileSync = (file, ...rest) => { const text = real(file, ...rest); return typeof text === 'string' && /client-readable/.test(file) ? text.replace(/\$(?=[A-Za-z])/g, 'dollar_') : text; };
  try { return readers.read(...args); } finally { fs.readFileSync = real; }
}
const ORDER = ['atk', 'def', 'crit', 'dodge', 'hp', 'mp', 'pp'];
const always = (value, fn) => { const old = Math.random; Math.random = () => value; try { return fn(); } finally { Math.random = old; } };
const at = (time, fn) => { const old = Date.now; Date.now = () => time; try { return fn(); } finally { Date.now = old; } };
// A level 100 character holding `items` ([id, count]); `use` double clicks one, `gain` is what fn adds to the character's stats.
function setup(items, role = {}) {
  const g = boot({ role: { copper: 1e9, ...role, inventory: { pages: 5, cooldown: 0, originalCatalogVersion: 2, slots: items.map(([id, count = 1], i) => ({ slot: 100 + i, id, count })) } } });
  const r = g.ws.role, vec = () => { const s = g.game.stats(r); return ORDER.map(key => s[key]); };
  return { ...g, r, vec,
    have: id => r.inventory.slots.filter(it => it.id === id).reduce((n, it) => n + it.count, 0),
    send: (id, ...bytes) => g.pkt(g.ws, id, w => { for (const v of bytes) w.u8(v); }),
    use: (id, n = 1) => { const it = r.inventory.slots.find(v => v.id === id); g.pkt(g.ws, 260, w => w.i32(id).i16(it.slot).i32(n)); },
    last: (id, name, file = KUNGFU) => read(file, name, g.got(id).at(-1)),
    gain: fn => { const from = vec(); fn(); return vec().map((v, i) => v - from[i]); } };
}
const learned = (key, g, more = {}) => ({ books: { [key]: { g, l: 0, x: {}, ...more } } });
const s773 = g => { const { manual, op, status, lucky } = g.last(773, 'dollar_n'); return [manual, op, status, lucky]; };

test('Tử Hà Công: the client adds rows, so the table carries steps; learning, blessing, the certain pill, refusals', () => {
  const { rules } = PAGES.tuha, g = setup([[900070, 200], [900071, 1]]), { r } = g, row = rules.rows[0];
  g.send(57381, 0);
  const t = g.last(57384, 'ss');
  assert.deepEqual([t.rows.length, t.item.name, t.dan.id, t.shop, t.cuc.skill, t.noiCong.maxRuns, t.vnd.skill], [12, 'Bí Kíp Tử Hà', 900071, true, 2, 5000, 200259]);
  assert.deepEqual(['attack', 'defence', 'hp', 'skill'].map(key => t.nhamThu[key]), [2888, 2888, 8888, 2]);
  assert.deepEqual(['attack', 'defence', 'hp', 'mp', 'sp'].map(key => t.rows.reduce((n, v) => n + v[key], 0)), [15000, 4000, 75000, 2000, 100]);
  assert.deepEqual(g.last(57382, 'ns'), { grade: 0, lucky: 0, dinh: false, cuc: false, noiCong: false, vnd: false, nhamThu: false, thanCong: false, runs: 0, have: 200, haveDan: 1 });
  always(0.999, () => g.send(57385, 1));
  assert.deepEqual([g.last(57386, 'os'), g.last(57382, 'ns').lucky, g.have(900070)], [{ status: 0, lucky: 10, jiyuan: 0 }, 10, 200 - row.itemCount]);
  assert.deepEqual(g.gain(() => always(0, () => g.send(57385, 1))), row.add);
  assert.equal(g.last(57386, 'os').status, 1);
  assert.deepEqual(g.gain(() => always(0.999, () => g.send(57385, 255))), rules.rows[1].add.map((v, i) => v - row.add[i]));
  assert.deepEqual([r.books.tuha.g, g.have(900071)], [2, 0]);
  const had = g.have(900070);
  for (const n of [255, 9, 0]) { g.send(57385, n); assert.equal(g.last(57386, 'os').status, 2); }           // no pill, a skipped chiêu, nothing
  r.inventory.slots = []; g.send(57385, 3); assert.equal(g.last(57386, 'os').status, 2);
  assert.deepEqual([had, r.books.tuha.g, g.got(57386).length], [200 - 2 * row.itemCount, 2, 7]);
  const low = setup([[900070, 200]], { level: 49 });
  low.send(57385, 1);
  assert.deepEqual([low.last(57386, 'os').status, low.have(900070)], [2, 200]);
  g.clear(); g.send(57381, 2); assert.deepEqual([g.got(57384).length, g.got(57382).length], [1, 0]);
  g.clear(); g.send(57381, 1); assert.deepEqual([g.got(57384).length, g.got(57382).length], [0, 1]);
});

test('Tử Hà Công: the extras once each, Đỉnh after 12 chiêu, a run of Nội Công every midnight, Vượt Ngàn Dặm kept', () => {
  const g = setup([[900072, 2], [41231, 2], [41968, 1], [42767, 1], [42769, 1], [42381, 1]]), { r } = g, page = PAGES.tuha;
  assert.deepEqual(g.gain(() => { g.use(900072); g.use(41231); g.use(41968); }), Array(7).fill(0));      // chiêu 1 / 12 first
  assert.equal(g.have(41231), 2);
  r.books.tuha.g = 11; g.use(900072); assert.equal(g.have(900072), 2);
  r.books.tuha.g = 12;
  assert.deepEqual(g.gain(() => { g.use(900072); g.use(900072); }), [10000, 2500, 200, 200, 50000, 0, 0]);
  assert.equal(g.have(900072), 1);
  assert.deepEqual(g.gain(() => { g.use(41231); g.use(41231); }), [1500, 800, 50, 50, 4000, 0, 0]);
  assert.deepEqual(g.gain(() => { g.use(42767); g.use(42769); g.use(42381); }), [2888, 2888, 0, 0, 8888, 0, 0]);
  assert.deepEqual([g.have(42381), page.aura(r), page.skillBonus(r, 50001)], [1, true, 4]);
  const midnight = Date.UTC(2026, 0, 1, 17), day = 86400000;                                              // 0:00 in Vietnam
  at(midnight - 1000, () => assert.deepEqual(g.gain(() => g.use(41968)), [3000, 2000, 0, 0, 8000, 0, 0]));
  const attack = page.add(r)[0];
  assert.deepEqual([0, 28, 29, 1e5].map(n => at(midnight + n * day, () => [page.runs(r), page.skillBonus(r, 50001)])), [[1, 7], [29, 7], [30, 8], [5000, 173]]);
  at(midnight, () => {
    g.send(57381, 0);
    const s = g.last(57382, 'ns');
    assert.deepEqual([s.runs, s.dinh, s.cuc, s.noiCong, s.nhamThu, s.thanCong, s.vnd], [1, true, true, true, true, true, false]);
  });
  assert.ok(attack >= 32388 && at(midnight + 9 * day, () => page.add(r)[0]) === at(midnight, () => page.add(r)[0]) + 180);
});

test('Thần Chiếu Kinh: opening starts tầng 1 and its skill, pills fill five mức, one or all', () => {
  const { rules } = PAGES.ck, g = setup([[2060, 650]]), { r } = g;
  assert.equal(PAGES.ck.tier(r), 0);
  g.send(1562, 0);
  const t = g.last(1566, 'Kn');
  assert.deepEqual([t.level, t.segCount, t.segExp, t.speedExp, t.rows.length, t.items.speed.id, t.items.book.id, t.items.direct.id, t.skill.id, t.skill.cooldown, t.chanNguyen.max, t.chanNguyen.power], [30, 5, 5000, 50, 20, 2060, 2061, 2062, 99201, 30, 200, 30000]);
  assert.deepEqual([t.specials.length, new Set(t.specials.map(e => e.bit)).size, t.specials[0].needTier, t.specials[6].needItem, t.rows[19].attack], [7, 7, 20, 42912, 12000]);
  assert.deepEqual(g.last(1565, 'Pn'), { tier: 1, seg: 0, exp: 0, lucky: 0, haveSpeed: 650, haveBook: 0, haveDirect: 0, chanNguyen: 0, dac: 0 });
  assert.deepEqual([PAGES.ck.tier(r), !!r.known[99201]], [1, true]);
  g.send(1563, 0);
  assert.deepEqual([s773(g), g.last(1565, 'Pn').exp, g.have(2060)], [[6, 4, 1, 0], 50, 649]);
  assert.deepEqual(g.gain(() => { for (let i = 0; i < 99; i++) g.send(1563, 0); }), rules.rows[0].add.map(v => Math.floor(v / 5)));
  assert.deepEqual([g.last(1565, 'Pn').seg, g.last(1565, 'Pn').exp], [1, 0]);
  g.send(1563, 1);
  assert.deepEqual([g.last(1565, 'Pn').seg, g.last(1565, 'Pn').exp, g.have(2060), PAGES.ck.add(r)], [5, 0, 150, rules.rows[0].add]);
  g.send(1563, 1);                                                                                        // full: refused, nothing spent
  assert.deepEqual([s773(g), g.have(2060)], [[6, 4, 2, 0], 150]);
  const low = setup([[2060, 5]], { level: 29 });
  low.send(1562, 0); low.send(1563, 1); low.send(1564, 2, 0);
  assert.deepEqual([low.last(1565, 'Pn').tier, PAGES.ck.tier(low.r), !!low.r.known[99201], low.have(2060), low.got(773).map(b => [b[1], b[2]])], [1, 0, false, 5, [[4, 2], [1, 2]]]);
  const none = setup([]); none.send(1563, 0); none.send(1563, 1);
  assert.deepEqual(none.got(773).map(b => b[2]), [2, 2]);
});

test('Thần Chiếu Kinh: the breakthrough needs five mức; the book by chance with blessing, 2062 for certain, tầng 20 is the last', () => {
  const { rules } = PAGES.ck, g = setup([[2061, 50], [2062, 3]], learned('ck', 0, { s: 1, p: { g: 0, e: 24950 } })), { r } = g;
  always(0, () => { g.send(1564, 2, 0); g.send(1564, 2, 1); });                                            // one pill short
  assert.deepEqual([g.got(773).map(b => b[2]), g.have(2061), g.have(2062)], [[2, 2], 50, 3]);
  r.books.ck.p.e = 25000;
  always(0, () => { g.send(1564, 3, 0); g.send(1564, 1, 0); });
  assert.deepEqual([s773(g)[2], r.books.ck.g], [2, 0]);
  always(0.999, () => g.send(1564, 2, 0));
  assert.deepEqual([s773(g), g.last(1565, 'Pn').lucky, g.have(2061)], [[6, 1, 0, 10], 10, 50 - rules.rows[0].itemCount]);
  assert.deepEqual(g.gain(() => always(0, () => g.send(1564, 2, 0))), Array(7).fill(0));                   // the new tầng starts empty
  assert.deepEqual([s773(g), g.last(1565, 'Pn').tier, g.last(1565, 'Pn').seg, PAGES.ck.tier(r)], [[6, 1, 1, 0], 2, 0, 2]);
  r.books.ck.p = { g: 1, e: 25000 };
  always(0.999, () => g.send(1564, 3, 1));
  assert.deepEqual([PAGES.ck.tier(r), g.have(2062)], [3, 2]);
  r.books.ck.g = 19; r.books.ck.p = { g: 19, e: 25000 };
  assert.deepEqual(PAGES.ck.add(r), [12000, 3000, 100, 100, 60000, 2000, 100]);
  always(0, () => { g.send(1564, 21, 1); g.send(1563, 1); });
  assert.deepEqual([g.got(773).slice(-2).map(b => b[2]), g.have(2062)], [[2, 2], 2]);
});

test('Thần Chiếu Kinh: the extras, 41763 from tầng 20, 42911 after 42912, chân nguyên many times', () => {
  const g = setup([[725535, 3], [41763, 1], [42911, 1], [42912, 1], [41841, 2]]), { r } = g;
  g.use(41841); assert.equal(g.have(41841), 2);                                                            // not begun yet
  g.send(1562, 0);
  assert.deepEqual([(g.use(41841), g.use(41841), g.have(41841)), PAGES.ck.add(r)], [1, [4881000, 3959000, 0, 0, 5188000, 0, 0]]);
  g.use(42911); assert.equal(g.have(42911), 1);
  g.use(42912); g.use(42911); assert.equal(g.have(42911), 0);
  g.use(725535); g.use(725535);
  g.use(41763); assert.equal(g.have(41763), 1);
  assert.deepEqual([g.last(1565, 'Pn').chanNguyen, g.last(1565, 'Pn').dac, PAGES.ck.skillBonus(r)], [2, 0b1100010, 3 + 16 + 20]);
  r.books.ck.g = 19; g.use(41763);
  assert.deepEqual([g.have(41763), g.last(1565, 'Pn').dac, PAGES.ck.used(r, 41763)], [0, 0b1100011, 1]);
  r.books.ck.x[725535] = 200; g.use(725535); assert.equal(g.have(725535), 1);
});

test('Tẩy Tủy Kinh: 9298 stands in for 2043, two skills gain levels, always an answer', () => {
  const { rules, skillBonus } = PAGES.ttk, row = rules.rows[0], g = setup([[2043, row.itemCount + 2], [9298, 30]]), { r } = g;
  g.send(776, 0);
  const t = g.last(779, 'Gn');
  assert.deepEqual([t.level, t.rows.length, t.skills.map(s => s.id), t.rows[9].attack, t.rows[9].chienY, t.rows[9].voThan, t.hnPos, t.hnSlot, t.noMax, t.tickItems, t.dacSkills.map(s => s.id), t.showPeak],
    [63, 10, [52008, 52009], 20000, 10, 10, 3981, 51, 4, [42791, 42950], [200257, 200316], false]);
  assert.deepEqual([t.activateItem, t.chanKinhItem, t.chanKinhMax, t.chanKinhSkill, t.doubleItem, t.tamPhapItem], [726582, 726583, 200, 10, 0, 0]);
  assert.equal(t.specials.reduce((n, e) => n | 1 << e.bit, 0) & 120, 120);                                 // the bits the client's guide looks at
  assert.equal(g.last(778, 'Dn').have, row.itemCount + 32);
  always(0.999, () => { g.send(777, 1); g.send(777, 1); });
  assert.deepEqual([s773(g), g.have(2043), g.have(9298), g.last(778, 'Dn').lucky], [[4, 1, 0, 10], 0, 30 - row.itemCount + 2, 20]);
  assert.deepEqual(g.gain(() => always(0, () => g.send(777, 1))), row.add);
  assert.deepEqual([s773(g), g.last(778, 'Dn').grade, skillBonus(r, 52008), skillBonus(r, 52009), skillBonus(r, 52001)], [[4, 1, 1, 0], 1, 1, 1, 0]);
  r.books.ttk.g = 10; assert.deepEqual([skillBonus(r, 52008), skillBonus(r, 52009), skillBonus(r, 50001)], [10, 10, 0]);
  g.send(777, 11); r.books.ttk.g = 1; g.send(777, 5); r.inventory.slots = []; g.send(777, 2);
  assert.deepEqual(g.got(773).slice(-3).map(b => b[2]), [2, 2, 2]);
  const low = setup([[2043, 99]], { level: 62 }); low.send(777, 1);
  assert.deepEqual([s773(low)[2], low.have(2043)], [2, 99]);
});

test('Tẩy Tủy Kinh: the extras in their order, their skills, ticks, rage and the Hóa Nguyên piece', () => {
  const page = PAGES.ttk, ids = [41141, 41139, 42340, 42593, 42791, 42950, 726583, 726582], g = setup(ids.map(id => [id, 2])), { r } = g;
  for (const id of ids) g.use(id);
  assert.ok(ids.every(id => g.have(id) === 2), 'thức 1 first');
  r.books.ttk.g = 1;
  g.send(736, 1, 1); assert.equal(g.last(778, 'Dn').tick, 0);                                              // Huyền Băng Loan not read yet
  g.use(41141); g.use(726583); assert.deepEqual([g.have(41141), g.have(726583)], [2, 2]);
  for (const id of ids) g.use(id);                                                                         // 41141 and 726583 come before what they need
  assert.deepEqual([g.have(41141), g.have(726583)], [2, 2]);
  g.use(41141); g.use(41141); g.use(726583); g.use(726583);
  assert.deepEqual(ids.map(g.have), [1, 1, 1, 1, 1, 1, 0, 1]);
  assert.deepEqual(page.add(r).slice(0, 5).map((v, i) => v - page.rules.rows[0].add[i]), [6888888 + 56888000 + 1e6 + 2e6, 4888888 + 52888000 + 1e6 + 2e6, 888 + 1e6, 888 + 2e6, 10888888 + 60888000]);
  assert.deepEqual([!!r.known[200257], !!r.known[200316], page.skillBonus(r, 50001), page.rage(r)], [true, true, 60 + 48 + 5 + 20, true]);
  for (const [bit, on] of [[1, 1], [2, 1], [1, 0], [4, 1], [3, 1]]) g.send(736, bit, on);
  r.books.ttk.no = 3; g.send(776, 1);
  const s = g.last(778, 'Dn');
  assert.deepEqual([s.active, s.double, s.tamPhap, s.chanKinh, s.dac, s.tick, s.no, page.ticks(r)], [true, false, false, 2, 0b1111011, 2, 3, 2]);
  assert.equal(page.hoaNguyen(r), 0);
  r.inventory.slots.push({ slot: 51, id: 728601, count: 1 });
  assert.equal(page.hoaNguyen(r), 728601);
});

test('Bát Quái Chưởng: manuals fill the nine values, a full thức is lifted with 1315, the blessing falls at 6:00', () => {
  const { rules, values, thuc, resist } = PAGES.bq, g = setup([[900083, 25], [900084, 40], [1315, 60]], { level: 1 }), { r } = g, row = rules.rows[0];
  g.send(53901, 0);
  const t = g.last(53904, 'EY', MAIN);
  assert.deepEqual([t.upgradeItem, t.boDeTinhTuy, t.boDeThanKy, t.boDeMinThuc, t.chucPhucXoaGio, t.manhThuong, t.manhHa, t.manhCan, t.anDiem, t.chanNguyenItem, t.chanNguyenMax, t.chanNguyenAttack, t.chanNguyenSkill, t.items.get(1315).name],
    [1315, 9112, 9113, 4, 6, 9370, 9371, 1000, 1000, 41084, 200, 10000, 1, 'Bát Cốt Đơn']);
  assert.deepEqual([t.rows.length, t.rows[7].values, t.rows[0].biKipName, t.rows[0].rate, t.dinhMax > 0], [8, [130000, 4000, 150, 26000, 6500, 250, 250, 1000, 1000], 'Bí Kíp Đơn Hoán Chưởng', 6000, true]);
  let s = g.last(53902, 'pL', MAIN);
  assert.deepEqual([s.thuc, s.values, s.used, s.have, s.hidden, s.resetIn], [1, Array(9).fill(0), 0, [60, 0, 0, 25, 0, 0], false, 0]);
  g.send(53905, 1, 0, 0); g.use(900084); g.use(1315);                                                      // not full; a later thức's manual; the pill only points to the page
  assert.deepEqual([read(MAIN, 'SY', g.got(53906).at(-1)).status, g.have(1315), g.have(900084)], [2, 60, 40]);
  assert.match(g.notices().at(-1), /8 Quái Chưởng/);
  g.use(900083); assert.deepEqual([g.have(900083), values(r)[3]], [24, Math.floor(row.attack / row.biKipCan)]);
  g.use(900083, 24); assert.deepEqual(PAGES.bq.add(r), row.add);                                           // more than fit: only those are used
  assert.deepEqual([g.have(900083), g.last(53902, 'pL', MAIN).used], [25 - row.biKipCan, row.biKipCan]);
  g.use(900083); assert.equal(g.have(900083), 25 - row.biKipCan);                                          // full
  always(0.999, () => { g.send(53905, 2, 0, 1); g.send(53905, 1, 0, 1); });
  assert.deepEqual(g.got(53906).slice(-2).map(b => { const v = read(MAIN, 'SY', b); return [v.thuc, v.status, v.lucky, v.text]; }), [[1, 2, 0, ''], [1, 0, 10, '']]);
  s = g.last(53902, 'pL', MAIN);
  assert.ok(s.lucky === 10 && s.resetIn > 0 && s.resetIn <= 86400);
  assert.deepEqual(g.gain(() => always(0, () => g.send(53905, 1, 0, 0))), Array(7).fill(0));               // the next thức goes on from here
  assert.deepEqual([g.last(53902, 'pL', MAIN).thuc, g.have(1315), values(r)[3]], [2, 60 - 2 * row.itemCount, row.attack]);
  g.use(900084, 40);
  assert.deepEqual([g.have(900084), PAGES.bq.full(r), resist(r)], [40 - rules.rows[1].biKipCan, true, { dart: 0.0125, bow: 0.0125 }]);
  r.inventory.slots = []; g.send(53905, 2, 0, 0);
  assert.deepEqual([read(MAIN, 'SY', g.got(53906).at(-1)).status, thuc(r)], [2, 2]);
  // 5:59 keeps the blessing, 6:00 in Vietnam takes it.
  let time = Date.UTC(2026, 0, 1, 22, 59);
  const out = [], page = PAGES.bq.create({ now: () => time, send: (_, id, fn) => { const w = new Writer(); fn(w); if (id === 53902) out.push(read(MAIN, 'pL', w.bytes())); } });
  r.books.bq.l = 30; r.books.bq.d = Math.floor((time + 3600000) / 86400000);
  page.state(g.ws); time += 60000; page.state(g.ws);
  assert.deepEqual(out.map(v => [v.lucky, v.resetIn]), [[30, 60], [0, 0]]);
});

test('Bát Quái Chưởng: the two stand-ins, chân nguyên, the hidden attribute and the drops', () => {
  const { rules, manualFor, thuc } = PAGES.bq, row = rules.rows[3], g = setup([[1315, row.itemCount - 1], [9112, 1], [9113, 2], [9370, 1000], [9371, 999], [41084, 3]], learned('bq', 2, { p: { g: 2, n: 99 } })), { r } = g;
  const status = (...bytes) => { g.send(53905, ...bytes); return read(MAIN, 'SY', g.got(53906).at(-1)).status; };
  always(0, () => assert.deepEqual([status(3, 1, 0), status(3, 2, 0)], [2, 2]));                           // from thức 4
  r.books.bq.g = 3; r.books.bq.p = { g: 3, n: 99 };
  always(0.999, () => {
    assert.deepEqual([status(4, 0, 0), status(4, 3, 0), status(4, 2, 1)], [2, 2, 2]);                      // a pill short; no such kind; kind 2 by hand only
    assert.deepEqual([g.have(1315), g.have(9112), g.have(9113)], [row.itemCount - 1, 1, 2]);
    assert.deepEqual([status(4, 1, 0), g.have(1315), g.have(9112)], [0, 0, 0]);
    assert.deepEqual([status(4, 1, 0), status(4, 2, 0), g.have(9113)], [2, 0, 1]);
  });
  always(0, () => assert.equal(status(4, 2, 0), 1));
  assert.deepEqual([thuc(r), g.have(9113)], [5, 0]);
  g.send(53909); assert.ok(!r.books.bq.hidden);
  r.books.bq.g = 7; r.books.bq.p = { g: 7, n: 60 };
  assert.equal(status(8, 0, 0), 2);
  g.send(53909); assert.deepEqual([r.books.bq.hidden, g.have(9370)], [undefined, 1000]);                   // one shard short
  r.inventory.slots.find(it => it.id === 9371).count = 1000;
  assert.deepEqual(g.gain(() => { always(0, () => g.send(53909)); g.send(53909); }), [2000, 0, 0, 0, 0, 0, 0]);
  assert.deepEqual([g.last(53902, 'pL', MAIN).hidden, g.last(53902, 'pL', MAIN).hiddenPts, g.have(9370), g.have(9371)], [true, [1000, 0, 0, 0], 0, 0]);
  assert.deepEqual(g.gain(() => { g.use(41084); g.use(41084); }), [20000, 0, 0, 0, 0, 0, 0]);
  assert.deepEqual([g.last(53902, 'pL', MAIN).chanNguyen, PAGES.bq.skillBonus(r), g.have(41084)], [2, 2, 1]);
  assert.deepEqual([1, 19, 20, 79, 80, 150].map(manualFor), [900083, 900083, 900084, 900089, 900090, 900090]);
});

test('a login teaches what the books already hold, so a grade set by the admin page brings its skill', () => {
  const { r, ws, game } = setup([], { books: { ck: { g: 5 }, ttk: { g: 1, x: { 42340: 1 } } } });
  game.newer.login(ws);
  assert.deepEqual([99201, 200257, 200316].map(id => !!r.known[id]), [true, true, false]);
});

test('a body of the wrong length is refused on all four pages', () => {
  const g = setup([]);
  for (const key of ['tuha', 'ck', 'ttk', 'bq']) for (const [id, size] of Object.entries(PAGES[key].packets.sizes)) assert.throws(() => g.game.handle(g.ws, +id, Buffer.alloc(size + 1)), `${key} ${id}`);
});
