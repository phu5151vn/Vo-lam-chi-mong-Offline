// Phi Long, Cửu Âm, Cửu Dương and Lục Mạch: the Công pháp pages of client build 29ee050459b0 that answer with a State and
// a Table packet, read back by the client's own readers.
process.env.CLIENT_BUILD = '29ee050459b0';
const test = require('node:test');
const assert = require('node:assert/strict');
const { boot } = require('./fixtures/game.cjs');
const { read, KUNGFU } = require('./fixtures/client-readers.cjs');
const { PAGES } = require('../src/gameplay/kungfu/index.cjs');
const { skillBonus } = require('../src/gameplay/newer-systems.cjs');

const bag = items => ({ pages: 5, cooldown: 0, originalCatalogVersion: 2, slots: items.map(([id, count = 1], i) => ({ slot: 100 + i, id, count })) });
const always = (value, fn) => { const old = Math.random; Math.random = () => value; try { return fn(); } finally { Math.random = old; } };
const RESULT = '\\$n'; // the reader is called $n; the fixture puts the name into a pattern
const WIRE = {
  pl: { manual: 25, view: 1184, learn: 1185, state: [1187, 'Yn'], table: [1188, 'zn'] },
  ca: { manual: 7, view: 1970, learn: 1971, state: [1973, 'jn'], table: [1974, 'Fn'] },
  jy: { manual: 5, view: 730, learn: 731, state: [734, 'Vn'], table: [735, 'qn'] },
  lm: { manual: 10, view: 1080, learn: 1081, state: [1082, 'Ci'], table: [1083, 'Li'] },
};
function page(key, { items = [], book, ...role } = {}) {
  const wire = WIRE[key], { rules } = PAGES[key];
  const g = boot({ role: { copper: 1e9, inventory: bag(items), ...(book ? { books: { [key]: { l: 0, x: {}, ...book } } } : {}), ...role } }), r = g.ws.role;
  const last = ([id, reader]) => read(KUNGFU, reader, g.got(id).at(-1));
  return { g, r, rules,
    state: () => last(wire.state), table: () => last(wire.table), results: () => g.got(773).map(b => read(KUNGFU, RESULT, b)),
    view: part => g.pkt(g.ws, wire.view, w => w.u8(part)),
    learn: (row, roll = 0) => { always(roll, () => g.pkt(g.ws, wire.learn, w => w.u8(row))); const x = read(KUNGFU, RESULT, g.got(773).at(-1)); assert.deepEqual([x.manual, x.op], [wire.manual, 1]); return x; },
    have: id => r.inventory.slots.filter(it => it.id === id).reduce((n, it) => n + it.count, 0),
    use: id => { const it = r.inventory.slots.find(x => x.id === id); g.pkt(g.ws, 260, w => w.i32(id).i16(it.slot).i32(1)); return g.notices(); } };
}
const gained = (before, after) => ['atk', 'def', 'crit', 'dodge', 'hp', 'mp', 'pp'].map(key => after[key] - before[key]);

for (const key of Object.keys(WIRE)) test(`${key}: the drawer is always answered; failure, blessing, success and refusals`, () => {
  const p = page(key, { items: [[PAGES[key].rules.item, 5000]], zhenqi: { now: 900000, max: 1000000 } }), { rules, r, g } = p, first = rules.rows[0], before = g.game.stats(r);
  p.view(0);
  assert.equal(p.table().level, rules.level);
  assert.deepEqual([p.state().grade, p.state().lucky, p.state().have], [0, 0, 5000]);
  // The drawer's part has no table, the inspect window's has nothing else.
  const tables = () => g.got(WIRE[key].table[0]).length, states = () => g.got(WIRE[key].state[0]).length, seen = [tables(), states()];
  p.view(1); assert.deepEqual([tables(), states()], [seen[0], seen[1] + 1]);
  p.view(2); assert.deepEqual([tables(), states()], [seen[0] + 1, seen[1] + 1]);
  const miss = p.learn(1, 0.999);
  assert.deepEqual([miss.status, miss.lucky, p.state().lucky, p.state().grade], [0, Math.ceil(first.luckyMax / 10), Math.ceil(first.luckyMax / 10), 0]);
  for (let i = 0; i < 9; i++) p.learn(1, 0.999);
  assert.equal(p.state().lucky, first.luckyMax);
  assert.equal(p.learn(1, 0.999).status, 1, 'a full blessing never fails');
  assert.deepEqual([p.state().grade, p.state().lucky, p.have(rules.item)], [1, 0, 5000 - 11 * first.itemCount]);
  assert.deepEqual(gained(before, g.game.stats(r)), first.add);
  const kept = JSON.stringify([r.books, r.inventory.slots]);
  for (const row of [0, 1, 3, 255]) assert.equal(p.learn(row).status, 2);
  assert.equal(JSON.stringify([r.books, r.inventory.slots]), kept);
  r.inventory.slots = []; const count = p.results().length;
  assert.equal(p.learn(2).status, 2, 'no material');
  r.inventory = bag([[rules.item, 5000]]); r.level = rules.level - 1;
  assert.equal(p.learn(2).status, 2, 'too low');
  assert.equal(p.results().length, count + 2);
  assert.deepEqual([p.have(rules.item), r.books[key].g], [5000, 1]);
  r.level = 100; r.books[key].g = rules.rows.length;
  assert.equal(p.learn(rules.rows.length + 1).status, 2, 'nothing above the last row');
  p.view(0); assert.equal(p.state().grade, rules.rows.length);
  assert.throws(() => PAGES[key].create({ send() {} }).handle(g.ws, WIRE[key].learn, Buffer.alloc(3)), /length/);
});

test('Phi Long: 9298 stands in for the material, the switch needs tầng 1, Chân Nguyên stops at 200', () => {
  const { rules } = PAGES.pl, need = rules.rows[0].itemCount, p = page('pl', { items: [[rules.item, need - 1], [9298, 5], [41104, 3]] }), { r, g } = p;
  const toggle = on => g.pkt(g.ws, 1186, w => w.u8(on));
  p.view(0);
  const t = p.table();
  assert.deepEqual([t.rows.length, t.rows[14].attack, t.rows[14].hp, t.chanNguyenItem, t.chanNguyenMax, t.chanNguyenAttack, t.chanNguyenSkill], [15, 22000, 110000, 41104, 200, 10000, 1]);
  assert.equal(p.state().have, need + 4);
  toggle(1); assert.equal(p.state().use, false);
  assert.match(p.use(41104).at(-1), /tầng 1/); assert.equal(p.have(41104), 3);
  assert.equal(p.learn(1).status, 1);
  assert.deepEqual([p.have(rules.item), p.have(9298)], [0, 4]);
  toggle(1); assert.deepEqual([p.state().use, PAGES.pl.using(r)], [true, true]);
  toggle(0); assert.equal(p.state().use, false);
  const before = g.game.stats(r).atk;
  p.use(41104);
  assert.deepEqual([g.game.stats(r).atk - before, p.state().chanNguyen, skillBonus(r, 1), p.have(41104)], [10000, 1, 1, 2]);
  r.books.pl.x[41104] = 200; p.use(41104); p.view(1);
  assert.deepEqual([p.state().chanNguyen, p.have(41104)], [200, 2]);
});

test('Cửu Âm: roses from thiên 5, the claw and the one-time items at thiên 9', () => {
  const p = page('ca', { items: [[2045, 100], [1201, 1000], [41207], [40894, 2], [726584], [726585, 2]], book: { g: 3 } }), { r, g, rules } = p;
  p.view(0);
  const t = p.table();
  assert.deepEqual(t.rows.map(v => v.item), [2045, 2045, 2045, 2045, 1201, 1201, 1201, 1201, 1201]);
  assert.deepEqual(t.rows.slice(0, 4).map(v => [v.name, v.itemCount]), [['Phạt Thể', 10], ['Đoàn Cốt', 10], ['Điểm Huyệt', 8], ['Quán Mạch', 8]]);
  assert.deepEqual([t.rows[1].cond, t.shop, t.rows[8].attack], ['Đã ngộ Phạt Thể', true, 22000]);
  p.learn(4); assert.deepEqual([p.have(2045), p.state().have], [92, 1000]);
  p.learn(5); assert.deepEqual([p.have(2045), p.have(1201)], [92, 1000 - rules.rows[4].itemCount]);
  p.use(41207); assert.equal(p.have(41207), 1, 'needs thiên 9');
  assert.equal(PAGES.ca.claw(r), null);
  r.books.ca.g = 9;
  assert.deepEqual(PAGES.ca.claw(r), { chance: 5, factor: 3, cooldown: 30000 });
  const before = g.game.stats(r);
  p.use(41207); assert.deepEqual(gained(before, g.game.stats(r)), [200000, 100000, 888, 888, 200000, 0, 0]);
  p.use(40894); p.use(40894);
  assert.deepEqual([p.have(40894), PAGES.ca.claw(r).chance, PAGES.ca.claw(r).factor, skillBonus(r, 1)], [1, 10, 4, 12]);
  assert.match(p.table().thanTrao.desc, /10%.*gấp 4/);
  p.use(726585); assert.equal(p.have(726585), 2, 'needs 726584 first');
  p.use(726584); p.use(726585);
  assert.deepEqual([p.have(726584), p.have(726585), skillBonus(r, 1)], [0, 1, 22]);
});

const tickets = n => [[9496, Math.min(n, 999)], [9496, n - 999], [9497, 999], [9497, 1]];
const worth = p => [p[0] * 2, p[1] * 2, p[2], p[2] * 2, p[3] * 8, p[3] * 4, p[3]];
for (const [key, id] of [['ca', 1972], ['jy', 732]]) test(`${key}: the hidden attribute costs 1000 + 1000 tickets once`, () => {
  const p = page(key, { items: tickets(1000), book: { g: 8 } }), { r, g } = p, hidden = () => g.pkt(g.ws, id);
  hidden(); assert.deepEqual([p.state().hidden, p.state().ticketUp], [false, 1000]);
  r.books[key].g = 9; r.inventory.slots[1].count = 0;
  hidden(); assert.deepEqual([p.state().hidden, p.have(9496), p.have(9497)], [false, 999, 1000]);
  r.inventory = bag([...tickets(1000), ...tickets(1000).map(([a, b]) => [a, b])]);
  const before = g.game.stats(r);
  hidden();
  const points = r.books[key].hidden;
  assert.deepEqual([p.state().hidden, points.reduce((a, b) => a + b), p.have(9496), p.have(9497)], [true, 999, 1000, 1000]);
  assert.deepEqual(gained(before, g.game.stats(r)), worth(points));
  if (key === 'ca') assert.deepEqual(p.state().pts, points);
  hidden(); assert.deepEqual([p.have(9496), r.books[key].hidden], [1000, points]);
});

test('Cửu Dương: chân khí, the aura, and what its books give', () => {
  const p = page('jy', { items: [[900064, 100], [41206], [41597], [725541, 2], [900065]], zhenqi: { now: 499, max: 1000000 } }), { r, g, rules } = p;
  p.view(0);
  const t = p.table();
  assert.deepEqual(t.rows.map(v => v.zhenqi).filter((_, i) => i % 8 === 0), [500, 5000]);
  assert.deepEqual(t.extras.map(e => [e.id, e.attack, e.skill]), [[725541, 300, 1], [41206, 1500, 2], [41597, 3000, 3], [900065, 5000, 2]]);
  assert.deepEqual([t.extras[0].extra, t.extras[0].power, t.skill], [10, 300, { rate: 10, ms: 10000, cutPerSec: 2, floor: 1, cdMs: 30000, reflectCut: 20 }]);
  assert.deepEqual([p.learn(1).status, p.have(900064), r.zhenqi.now], [2, 100, 499], 'not enough chân khí spends nothing');
  r.zhenqi.now = 1200;
  assert.equal(p.learn(1, 0.999).status, 0); assert.equal(p.state().zhenqi, 700, 'a failure costs chân khí too');
  assert.equal(p.learn(1).status, 1); assert.equal(p.state().zhenqi, 200);
  p.use(900065); assert.equal(p.have(900065), 1, 'needs tầng 9');
  assert.deepEqual([PAGES.jy.thienTon(r), PAGES.jy.reflectCut(r)], [null, 0]);
  const before = g.game.stats(r);
  p.use(41206); p.use(41597); p.use(725541);
  assert.deepEqual(gained(before, g.game.stats(r)), [4800, 3100, 150, 150, 12000, 0, 0]);
  assert.equal(skillBonus(r, 1), 6);
  const aura = on => g.pkt(g.ws, 733, w => w.u8(on));
  aura(1); assert.deepEqual([p.state().aura, p.state().canAura], [false, false]);
  r.books.jy.g = 9; aura(1); p.use(900065);
  const s = p.state();
  assert.deepEqual([s.aura, s.canAura, s.cuc, s.thienTon, s.hoThe, s.chanNguyen], [true, true, true, true, true, 1]);
  assert.deepEqual([PAGES.jy.thienTon(r), PAGES.jy.reflectCut(r)], [{ rate: 10, ms: 10000, cutPerSec: 2, floor: 1, cdMs: 30000 }, rules.reflectCut]);
  aura(0); assert.equal(p.state().aura, false);
});

test('Cửu Dương: the chân khí dependency is told about every spent try', () => {
  const told = [], { rules, create } = PAGES.jy, role = { level: 100, inventory: bag([[rules.item, 100]]), zhenqi: { now: 600, max: 1000 } };
  const made = create({ send() {}, onZhenqi: ws => told.push(ws.role.zhenqi.now) }), ws = { ready: true, role };
  made.handle(ws, 731, Buffer.from([1])); made.handle(ws, 731, Buffer.from([1]));
  assert.deepEqual(told, [100]);
});

test('Lục Mạch: the client sums the swords as the server does, and tầng 3 of a sword teaches its skill', () => {
  const p = page('lm', { items: [[900073, 5000]] }), { r, g, rules } = p, base = g.game.stats(r);
  p.view(0);
  const t = p.table();
  assert.deepEqual([t.resetHour, t.swords.map(s => s.name), t.skills.map(s => s.id)], [6,
    ['Quan Xung Kiếm', 'Thiếu Xung Kiếm', 'Thương Dương Kiếm', 'Trung Xung Kiếm', 'Thiếu Trạch Kiếm', 'Thiếu Thương Kiếm'], [97001, 97002, 97003, 97004, 97005, 97006]]);
  for (let step = 1; step <= 18; step++) {
    assert.equal(p.learn(step).status, 1);
    const sum = [0, 0, 0, 0, 0]; // Ne() of the client: each sword's highest learned tầng
    t.swords.forEach((s, i) => { const n = Math.max(0, Math.min(step - i * 3, 3)); if (n) ['attack', 'defence', 'crit', 'dodge', 'hp'].forEach((key, j) => { sum[j] += s.tiers[n - 1][key]; }); });
    assert.deepEqual(gained(base, g.game.stats(r)).slice(0, 5), sum);
    assert.deepEqual(rules.swords.map(s => !!r.known[s.skill]), rules.swords.map((_, i) => step >= (i + 1) * 3));
  }
  assert.deepEqual([gained(base, g.game.stats(r)).slice(0, 5), PAGES.lm.swords(r)], [[30000, 6000, 300, 300, 150000], [3, 3, 3, 3, 3, 3]]);
  r.known = {}; PAGES.lm.create({ send() {} }).login(g.ws);
  assert.equal(rules.swords.every(s => r.known[s.skill]), true, 'login gives the skills of a grade that was set from outside');
});

test('Lục Mạch: the blessing is lost at 6:00 in Vietnam', () => {
  const { rules, create } = PAGES.lm, sent = []; let now = Date.UTC(2026, 0, 5, 22, 0); // 5:00 the next morning in Vietnam
  const role = { level: 100, inventory: bag([[rules.item, 1000]]) }, ws = { ready: true, role };
  const { Writer } = require('../src/network/codec.cjs');
  const made = create({ send: (_, id, fn) => { const w = new Writer(); fn(w); sent.push([id, w.bytes()]); }, now: () => now, random: () => 0.999 });
  const lucky = () => { made.handle(ws, 1080, Buffer.from([1])); return read(KUNGFU, 'Ci', sent.at(-1)[1]).lucky; };
  made.handle(ws, 1081, Buffer.from([1]));
  const step = Math.ceil(rules.rows[0].luckyMax / 10);
  now += 59 * 60000; assert.equal(lucky(), step);
  now += 60000; assert.equal(lucky(), 0);
  made.handle(ws, 1081, Buffer.from([1])); now += 3600000; assert.equal(lucky(), step);
});

test('Lục Mạch: a manual needs its own sword at tầng 3, Cuối needs Hợp Nhất, 42600 teaches the seal', () => {
  const p = page('lm', { items: [[41567, 2], [41568], [900074], [900075], [42600, 2]] , book: { g: 3 } }), { r, g } = p, on = () => { const s = p.state(), t = p.table(); return t.specials.filter(x => s.dac >>> x.bit & 1).map(x => x.item); };
  p.view(0); assert.deepEqual([on(), p.table().specials.length], [[], 9]);
  const before = g.game.stats(r);
  p.use(41567); p.use(41567);
  assert.match(p.use(41568).at(-1), /Thiếu Xung Kiếm tới tầng 3/);
  assert.deepEqual([on(), p.have(41567), p.have(41568)], [[41567], 1, 1]);
  assert.deepEqual(gained(before, g.game.stats(r)), [5000, 1000, 150, 300, 15000, 0, 0]);
  p.use(900074); assert.equal(p.have(900074), 1);
  p.use(42600); p.use(42600);
  assert.deepEqual([!!r.known[200323], p.have(42600)], [true, 1]);
  r.books.lm.g = 18;
  p.use(900075); assert.equal(p.have(900075), 1, 'needs Hợp Nhất');
  p.use(900074); p.use(900075);
  assert.deepEqual([on(), p.have(900074), p.have(900075), skillBonus(r, 1)], [[41567, 900074, 900075, 42600], 0, 0, 8]);
});
