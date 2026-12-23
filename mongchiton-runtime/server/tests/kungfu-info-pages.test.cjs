// Công pháp pages tq, nh, ct, bm, th of client build 29ee050459b0, read back by the client's own readers.
process.env.CLIENT_BUILD = '29ee050459b0';
const test = require('node:test');
const assert = require('node:assert/strict');
const { boot } = require('./fixtures/game.cjs');
const { read, KUNGFU } = require('./fixtures/client-readers.cjs');
const { PAGES } = require('../src/gameplay/kungfu/index.cjs');
const { Writer } = require('../src/network/codec.cjs');

const withBag = (...items) => ({ copper: 1e10, inventory: { pages: 5, cooldown: 0, originalCatalogVersion: 2, slots: items.map(([id, count = 1], i) => ({ slot: 100 + i, id, count })) } });
const have = (r, id) => r.inventory.slots.filter(it => it.id === id).reduce((n, it) => n + it.count, 0);
const always = (value, fn) => { const old = Math.random; Math.random = () => value; try { return fn(); } finally { Math.random = old; } };
const { tq, nh, ct, bm, th } = PAGES;
// One character on the real dispatcher: `last` reads the newest packet of an id, `use` double-clicks a bag item.
function game(books, items, role = {}) {
  const g = boot({ role: { ...withBag(...items), books, ...role } }), r = g.ws.role;
  return { ...g, r, send: (id, fn) => g.pkt(g.ws, id, fn), last: (id, reader) => read(KUNGFU, reader, g.got(id).at(-1)), stats: () => g.game.stats(r),
    use(id, count = 1) { const it = r.inventory.slots.find(i => i.id === id); g.pkt(g.ws, 260, w => w.i32(id).i16(it.slot).i32(count)); } };
}
// The page alone, with its own clock and dice.
function page(p, role, opts = {}) {
  const out = [], ws = { ready: true, role: { level: 100, ...role } };
  const send = (_, id, fn = () => {}) => { const w = new Writer(); fn(w); out.push({ id, b: w.bytes() }); };
  const made = p.create({ send, defs: new Map([[p.rules.item, { name: 'X', icon: 1 }]]), ...opts });
  return { ws, r: ws.role, made, out, got: id => out.filter(v => v.id === id).map(v => v.b), send: (id, ...bytes) => made.handle(ws, id, Buffer.from(bytes)) };
}
const diff = (after, before) => [after.atk - before.atk, after.def - before.def, after.crit - before.crit, after.dodge - before.dodge, after.hp - before.hp, after.mp - before.mp, after.pp - before.pp];

test('Thất Thương Quyền: progress without failure, attack kept, the tầng rises and the 9th opens', () => {
  const g = game({ tq: { g: 7, e: 698, a: 1000 } }, [[900062, 45], [900063, 2], [41193]]), before = g.stats();
  g.send(57261, w => w.u8(0));
  const t = g.last(57265, 'ws'), s = g.last(57262, 'bs');
  assert.deepEqual([t.level, t.item.id, t.fireCount, t.attackNormal, t.attackFire, t.resetHour, t.rows.length, t.rows[7].progress, t.rows[0].itemCount, t.shop], [20, 900062, 100, 6, 16, 6, 8, 700, 10, true]);
  assert.deepEqual([t.tang9.id, t.tang9.hp, t.cuc.attack, t.cuc.crit, t.cuc.skill], [900063, 100000, 200000, 888, 6]);
  assert.deepEqual([s.grade, s.exp, s.expMax, s.attack, s.today, s.have, s.fire], [7, 698, 700, 1000, 0, 45, false]);
  g.use(900063); // needs all eight
  assert.equal(have(g.r, 900063), 2);
  g.send(57263, w => w.u8(0).u8(8));
  assert.deepEqual(g.last(57264, 'ys'), { status: 0, exp: 699, expMax: 700, gain: 6, attack: 1006, today: 1, lit: false });
  g.send(57263, w => w.u8(1).u8(8));
  assert.deepEqual(g.last(57264, 'ys'), { status: 1, exp: 0, expMax: 0, gain: 6, attack: 1012, today: 2, lit: false });
  assert.deepEqual([g.r.books.tq.g, have(g.r, 900062), g.last(57262, 'bs').grade], [8, 25, 8]);
  assert.equal(g.stats().atk - before.atk, 12);
  g.send(57263, w => w.u8(0).u8(9)); // nothing left to learn: refused, answered, nothing taken
  assert.deepEqual([g.last(57264, 'ys').status, have(g.r, 900062)], [2, 25]);
  g.use(900063); g.use(900063); g.use(41193);
  assert.deepEqual([have(g.r, 900063), have(g.r, 41193), tq.skillBonus(g.r)], [1, 0, 9]);
  assert.deepEqual(diff(g.stats(), before), [220012, 105000, 888, 888, 300000, 0, 0]);
  assert.deepEqual([g.last(57262, 'bs').tang9, g.last(57262, 'bs').cuc], [true, true]);
});

test('Thất Thương Quyền: the 101st try of the day burns, 6:00 puts the fire out, refusals are answered', () => {
  let now = Date.UTC(2026, 0, 1, 22, 59); // 5:59 in Vietnam
  const p = page(tq, { ...withBag([900062, 1100]) }, { now: () => now }), last = () => read(KUNGFU, 'ys', p.got(57264).at(-1));
  for (let i = 0; i < 100; i++) p.send(57263, 1, p.r.books?.tq?.g + 1 || 1);
  assert.deepEqual([last().today, last().gain, last().attack, last().lit], [100, 6, 600, true]);
  assert.equal(read(KUNGFU, 'bs', p.got(57262).at(-1)).fire, true);
  p.send(57263, 1, p.r.books.tq.g + 1);
  assert.deepEqual([last().today, last().gain, last().attack, last().lit], [101, 16, 616, false]);
  now += 120000;
  p.send(57261, 1);
  const s = read(KUNGFU, 'bs', p.got(57262).at(-1));
  assert.deepEqual([s.today, s.fire, s.attack, s.exp], [0, false, 616, 51]); // the progress stays
  p.send(57263, 0, p.r.books.tq.g + 1);
  assert.equal(last().gain, 6);
  const kept = p.r.books.tq.e, n = have(p.r, 900062);
  p.send(57263, 0, p.r.books.tq.g + 2);
  assert.equal(last().status, 2);
  p.r.level = 19; p.send(57263, 0, p.r.books.tq.g + 1);
  assert.equal(last().status, 2);
  p.r.level = 20; p.r.inventory.slots = [{ slot: 100, id: 900062, count: 9 }]; p.send(57263, 0, p.r.books.tq.g + 1);
  assert.deepEqual([last().status, last().gain, p.r.books.tq.e, have(p.r, 900062), n], [2, 0, kept, 9, 80]);
});

test('Ngũ Hình Quyền: pill and đồng for each try, Hổ Hạc Song Hình at the sixth thức', () => {
  const { rules } = nh, g = game({ nh: { g: 5 } }, [[900061, 1000]]), before = g.stats(), row = rules.rows[5];
  g.send(54301, w => w.u8(0));
  const s = g.last(54302, 'Is');
  assert.deepEqual([s.learned, s.view, s.rows.length, s.rows[0].name, s.rows[5].attack, s.skillOn, s.pkPct, s.level, s.item.have, s.copper], [5, 6, 6, 'Tổng Cương', 20000, false, 10, 67, 1000, 0x7fffffff]);
  assert.equal(nh.pkPct(g.r), 0);
  always(0.999, () => g.send(54305, w => w.u8(6).u8(0)));
  assert.deepEqual(g.last(54306, 'Us'), { status: 0, lucky: row.luckyMax / 10, jiyuan: 0 });
  assert.deepEqual([g.last(54302, 'Is').lucky, g.r.copper, have(g.r, 900061)], [row.luckyMax / 10, 1e10 - row.copper, 1000 - row.itemCount]);
  g.r.copper = row.copper - 1;
  g.send(54305, w => w.u8(6).u8(1)); // too little đồng: refused and answered, the pills stay
  assert.deepEqual([g.last(54306, 'Us').status, g.r.copper, have(g.r, 900061)], [2, row.copper - 1, 1000 - row.itemCount]);
  g.r.copper = row.copper;
  always(0, () => g.send(54305, w => w.u8(6).u8(0)));
  assert.deepEqual([g.last(54306, 'Us').status, g.r.books.nh.g, g.r.books.nh.l, g.r.copper, nh.pkPct(g.r), g.last(54302, 'Is').skillOn], [1, 6, 0, 0, 10, true]);
  assert.deepEqual(diff(g.stats(), before), row.add.map((v, i) => v - rules.rows[4].add[i]));
  g.send(54305, w => w.u8(7).u8(0));
  assert.equal(g.last(54306, 'Us').status, 2);
  const low = game({}, [[900061, 1000]], { level: 66 });
  for (const [level, target] of [[66, 1], [67, 2]]) { low.r.level = level; low.send(54305, w => w.u8(target).u8(0)); assert.equal(low.last(54306, 'Us').status, 2); }
  assert.equal(have(low.r, 900061), 1000);
});

test('Kim Chung Tráo: tickets fill the bars and count at once, full bars allow the learning', () => {
  const { rules } = ct, [one, two] = rules.rows, g = game({}, [[900076, 15], [900077, 100]]), before = g.stats();
  g.send(55601, w => w.u8(0));
  let s = g.last(55602, 'Vs');
  assert.deepEqual([s.learned, s.view, s.rows.length, s.rows[11].hp, s.rows[11].def, s.ve, s.ready, s.veItem.have, s.item.have, s.forgeAttack, s.level], [0, 1, 12, 250000, 12000, 0, false, 15, 100, 28888, 70]);
  g.send(55605, w => w.u8(1).u8(0)); // empty bars
  assert.deepEqual([g.last(55606, 'qs').status, have(g.r, 900077)], [2, 100]);
  for (let i = 0; i < 5; i++) g.use(900076);
  s = g.last(55602, 'Vs');
  assert.deepEqual([s.ve, s.bar, s.ready], [5, [one.hp, one.defence, one.mp, one.sp].map(v => Math.floor(v / 2)), false]);
  assert.deepEqual(diff(g.stats(), before), one.add.map(v => Math.floor(v / 2)));
  for (let i = 0; i < 6; i++) g.use(900076); // the eleventh is not taken
  assert.deepEqual([have(g.r, 900076), g.last(55602, 'Vs').ready], [5, true]);
  assert.deepEqual(diff(g.stats(), before), one.add);
  always(0.999, () => g.send(55605, w => w.u8(1).u8(1)));
  assert.deepEqual([g.last(55606, 'qs').status, g.last(55606, 'qs').lucky], [0, one.luckyMax / 10]);
  always(0, () => g.send(55605, w => w.u8(1).u8(1)));
  s = g.last(55602, 'Vs');
  assert.deepEqual([g.last(55606, 'qs').status, s.learned, s.ve, s.bar[0], s.ready], [1, 1, 0, one.hp, false]);
  assert.deepEqual(diff(g.stats(), before), one.add);
  g.use(900076);
  assert.equal(g.stats().hp - before.hp, one.hp + Math.floor((two.hp - one.hp) / two.ve));
});

test('Kim Chung Tráo: a whole stack at once, the forging once at ải 12, a low level refused', () => {
  const p = page(ct, { ...withBag([900076, 50], [9655, 2]) }), stack = p.r.inventory.slots[0];
  assert.equal(p.made.use(p.ws, stack, 50), true);
  assert.deepEqual([stack.count, p.r.books.ct.v], [40, 10]);
  p.r.level = 69; p.made.use(p.ws, stack, 1); p.send(55605, 1, 0);
  assert.deepEqual([stack.count, read(KUNGFU, 'qs', p.got(55606).at(-1)).status], [40, 2]);
  p.r.level = 70;
  p.send(55609); // not yet at 12: answered with a fresh Info, nothing taken
  assert.deepEqual([read(KUNGFU, 'Vs', p.got(55602).at(-1)).forged, have(p.r, 9655)], [false, 2]);
  Object.assign(p.r.books.ct, { g: 12 });
  assert.deepEqual(ct.add(p.r), ct.rules.final);
  p.send(55609); p.send(55609);
  assert.deepEqual([read(KUNGFU, 'Vs', p.got(55602).at(-1)).forged, have(p.r, 9655), ct.add(p.r)[0]], [true, 1, 28888]);
  p.made.use(p.ws, stack, 1);
  assert.equal(stack.count, 40);
});

test('Bắc Minh: the pill learns for certain, Vô Cực and the doubled tầng 18, the draining toggle', () => {
  const { rules } = bm, last = rules.rows[17], g = game({ bm: { g: 16 } }, [[900078, 100], [900079, 1], [900081, 2], [900082, 2]]);
  g.send(56101, w => w.u8(3));
  let s = g.last(56102, 'io');
  assert.deepEqual([s.learned, s.view, s.rows.length, s.rows[17].attack, s.rows[17].mp, s.item.have, s.dan.have, s.use, s.voCuc, s.danMul, s.voCucStat], [16, 3, 18, 36000, 20000, 100, 1, false, false, 2, [25000, 6000, 120000, 400, 400, 3]]);
  g.send(56107, w => w.u8(1)); // only at 18
  assert.deepEqual([...g.got(56108).at(-1)], [0]);
  g.use(900081);
  assert.equal(have(g.r, 900081), 2);
  always(0.999, () => g.send(56105, w => w.u8(17).u8(1)));
  assert.deepEqual([g.last(56106, 'so').status, g.r.books.bm.l], [0, Math.ceil(rules.rows[16].luckyMax / 10)]);
  always(0.999, () => g.send(56105, w => w.u8(255).u8(0)));
  assert.deepEqual([g.last(56106, 'so').status, g.r.books.bm.g, g.r.books.bm.l, have(g.r, 900079)], [1, 17, 0, 0]);
  g.send(56105, w => w.u8(255).u8(0)); // no pill left
  g.send(56105, w => w.u8(17).u8(0));
  assert.deepEqual(g.got(56106).slice(-2).map(b => b[0]), [2, 2]);
  always(0, () => g.send(56105, w => w.u8(18).u8(0)));
  assert.equal(g.r.books.bm.g, 18);
  const before = g.stats();
  for (const id of [900081, 900081, 900082, 900082]) g.use(id);
  assert.deepEqual([have(g.r, 900081), have(g.r, 900082), bm.skillBonus(g.r)], [1, 1, 3]);
  assert.deepEqual(diff(g.stats(), before), [25000 + last.attack, 6000 + last.defence, 400, 400, 120000 + last.hp, 0, 0]);
  assert.equal(bm.draining(g.r), 0);
  g.send(56107, w => w.u8(1));
  assert.deepEqual([[...g.got(56108).at(-1)], bm.draining(g.r)], [[1], rules.skill.share]);
  g.send(56101, w => w.u8(0));
  s = g.last(56102, 'io');
  assert.deepEqual([s.use, s.voCuc, s.danOn], [true, true, true]);
  g.send(56107, w => w.u8(0));
  assert.deepEqual([[...g.got(56108).at(-1)], bm.draining(g.r)], [[0], 0]);
  g.r.level = 71; g.send(56105, w => w.u8(18).u8(0));
  assert.equal(g.last(56106, 'so').status, 2);
});

test('Bắc Minh: the four rings read the real progress, a full one counts at tầng 18 only', () => {
  const r = { level: 100, books: { bm: { g: 17, l: 0, x: {} } } }, now = () => bm.rings(r).map(v => [v.now, v.max]);
  assert.deepEqual(now(), [[0, 360], [0, 8], [0, 8], [0, 500]]);
  assert.deepEqual(Object.keys(r), ['level', 'books']); // nothing is created by looking
  r.meridian = { tier: 0, process: [103, 201, 0, 0, 0, 0, 0, 0], qihai: Array(8).fill({ done: false }) };
  r.dantian = { level: 3 }; r.lianti = { realm: 2, used: 7 };
  const branch = require('../data/meridian.json').nodes.filter(n => n.tier === 0 && n.branch === 2).length;
  assert.deepEqual(now().map(v => v[0]), [2 + branch, 0, 3, 27]);
  Object.assign(r, { meridian: { tier: 1, process: Array.from({ length: 8 }, (_, i) => (i + 1) * 100 + 1), qihai: Array(8).fill({ done: true }) }, dantian: { level: 8 }, lianti: { realm: 8, used: 120 } });
  assert.ok(bm.rings(r).every(v => v.now === v.max));
  assert.deepEqual(bm.add(r), bm.rules.rows[16].add);
  r.books.bm.g = 18;
  assert.deepEqual(bm.add(r), [44000, 10000, 0, 0, 200000, 30000, 0]);
});

test('Thái Huyền: Learn names the current grade, 24 the last step, 255 the pill', () => {
  const { rules } = th, g = game({}, [[900067, 1000], [900068, 1], [900069, 2], [40818]]), before = g.stats();
  g.send(52191, w => w.u8(0));
  let s = g.last(52192, 'Di');
  assert.deepEqual([s.grade, s.view, s.name, s.known, s.max, s.dinh, s.atk], [0, 1, 'Triệu khách mạn hồ anh', false, 24, false, rules.rows[0].attack]);
  g.send(52193, w => w.i32(1));
  let i = g.last(52194, 'Ri');
  assert.deepEqual([i.thuc, i.item, i.itemCount, i.rate, i.cond, i.condOk, i.have, i.upItem, i.upHave, i.luckyMax], [1, 900067, 2, 4500, 'Đạt cấp 71', true, 1000, 900068, 1, 100]);
  always(0.999, () => g.send(52195, w => w.u8(0)));
  assert.deepEqual([g.last(52196, 'Gi').status, g.last(52196, 'Gi').lucky, g.last(52194, 'Ri').lucky], [0, 10, 10]);
  always(0, () => g.send(52195, w => w.u8(0)));
  s = g.last(52192, 'Di');
  assert.deepEqual([g.last(52196, 'Gi').status, s.grade, s.view], [1, 1, 2]);
  assert.deepEqual(diff(g.stats(), before), rules.rows[0].add);
  always(0, () => { g.send(52195, w => w.u8(0)); g.send(52195, w => w.u8(5)); g.send(52195, w => w.u8(24)); }); // old, skipped, last
  assert.deepEqual([g.got(52196).slice(-3).map(b => b[0]), g.r.books.th.g], [[2, 2, 2], 1]);
  always(0.999, () => g.send(52195, w => w.u8(255)));
  assert.deepEqual([g.r.books.th.g, have(g.r, 900068)], [2, 0]);
  g.use(900069);
  assert.equal(have(g.r, 900069), 2);
  g.r.books.th.g = 23;
  always(0, () => g.send(52195, w => w.u8(24)));
  assert.equal(g.r.books.th.g, 24);
  g.use(900069); g.use(900069); g.use(40818);
  assert.deepEqual([have(g.r, 900069), have(g.r, 40818), th.skillBonus(g.r), g.last(52192, 'Di').dinh], [1, 0, 9, true]);
  assert.deepEqual(diff(g.stats(), before), [255000, 114000, 1188, 1188, 480000, 6000, 150]);
  g.send(52195, w => w.u8(24));
  assert.equal(g.last(52196, 'Gi').status, 2);
  g.send(52193, w => w.i32(-5)); g.send(52191, w => w.u8(200)); // out of range: the own thức
  assert.deepEqual([g.last(52194, 'Ri').thuc, g.last(52192, 'Di').view], [24, 24]);
});

test('Thái Huyền: the blessing is gone after 6:00; no material and a low level are answered', () => {
  let now = Date.UTC(2026, 0, 1, 22, 59);
  const p = page(th, { ...withBag([900067, 3]) }, { now: () => now, random: () => 0.999 }), last = () => read(KUNGFU, 'Gi', p.got(52196).at(-1)).status;
  p.send(52195, 0);
  assert.equal(p.r.books.th.l, 10);
  p.send(52195, 0); // one book left of two
  assert.deepEqual([last(), have(p.r, 900067)], [2, 1]);
  now += 120000;
  p.send(52193, 0, 0, 0, 1);
  assert.equal(read(KUNGFU, 'Ri', p.got(52194).at(-1)).lucky, 0);
  p.r.level = 70; p.send(52195, 0);
  assert.equal(last(), 2);
});

test('a body of a wrong length never reaches a page', () => {
  for (const [p, id] of [[tq, 57263], [nh, 54305], [ct, 55605], [bm, 56105], [th, 52193]]) assert.throws(() => page(p, withBag()).send(id, 1, 1, 1), /length/);
});
