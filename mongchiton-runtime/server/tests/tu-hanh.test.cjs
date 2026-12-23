// Tu Hành (client build 29ee050459b0): ten books learned with Vé Thái Hư Cổ, bought in the mall.
process.env.CLIENT_BUILD = '29ee050459b0';
const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const path = require('node:path');
const { boot } = require('./fixtures/game.cjs');
const { reader } = require('./fixtures/reader.cjs');
const { Writer, validate } = require('../src/network/codec.cjs');
const tuHanh = require('../src/gameplay/tu-hanh.cjs');
const { rules } = tuHanh, TICKET = 900080;

const withBag = (n, more = {}) => ({ inventory: { pages: 5, cooldown: 0, originalCatalogVersion: 2, slots: n ? [{ slot: 100, id: TICKET, count: n }] : [] }, ...more });
const have = r => r.inventory.slots.filter(it => it.id === TICKET).reduce((n, it) => n + it.count, 0);
function state(b) {
  const q = reader(b), s = { open: q.u8(), learned: q.u8(), view: q.u8(), total: q.u8(), name: q.str(), poem: q.str(), text: q.str(),
    stats: [q.i32(), q.i32(), q.i32(), q.i32(), q.i32()], item: q.i32(), need: q.i32(), have: q.i32(), bar: q.i32(), max: q.i32(), pill: q.u8(), top: q.u8(), hidden: q.u8() };
  q.end(); return s;
}
function result(b) { const q = reader(b), s = [q.u8(), q.i32(), q.i32(), q.i32(), q.u8(), q.i32()]; q.end(); return s; }
// The module alone, with chosen dice.
function alone(role, random = () => 0.9) {
  const sent = [], ws = { ready: true, role }, calls = { change: 0 };
  const m = tuHanh({ send: (_, id, fn) => { const w = new Writer(); fn(w); sent.push({ id, b: w.bytes() }); }, onChange: () => { calls.change++; }, random });
  return { m, ws, calls, learn: id => m.handle(ws, 55703, Buffer.from([id])), got: id => sent.filter(p => p.id === id).map(p => p.b), sent };
}

test('the state shows the current book, or the one asked for', () => {
  const g = boot({ role: withBag(3, { tuhanh: { learned: 2, bar: 40 } }) });
  const view = id => { g.pkt(g.ws, 55701, w => w.u8(id)); return state(g.got(55702).at(-1)); };
  const s = view(0);
  assert.deepEqual([s.open, s.learned, s.view, s.total, s.item, s.need, s.have, s.bar, s.max, s.pill, s.top, s.hidden], [1, 2, 3, 10, TICKET, 1, 3, 40, 1500, 0, 0, 0]);
  assert.ok(s.name && s.poem.includes('\n') && s.text);
  assert.deepEqual([view(1), view(4), view(10), view(200)].map(v => [v.view, v.bar]), [[1, 500], [4, 0], [10, 0], [10, 0]]);
  assert.deepEqual(view(10).stats, [20000, 6000, 100000, 3000, 100]);
  assert.throws(() => validate(55703, Buffer.alloc(2)), /length/); assert.throws(() => validate(55701, Buffer.alloc(0)), /length/);
});

test('a try costs one ticket and gives 10, 50 (Đại Ngộ) or 200 (Đốn Ngộ)', () => {
  const dice = [0.9, 0.05, 0.01], a = alone(withBag(4), () => dice.shift());
  for (let i = 0; i < 3; i++) a.learn(1);
  assert.deepEqual(a.got(55704).map(result), [[0, 10, 500, 3, 0, 10], [0, 60, 500, 2, 1, 50], [0, 260, 500, 1, 2, 200]]);
  assert.deepEqual(a.ws.role.tuhanh, { learned: 0, bar: 260 });
});

test('every refused try is answered with 2 and costs nothing', () => {
  const a = alone(withBag(1, { tuhanh: { learned: 1, bar: 0 } }));
  a.learn(1); a.learn(3); a.learn(0);
  assert.equal(have(a.ws.role), 1);
  a.learn(2); a.learn(2);
  assert.deepEqual(a.got(55704).map(b => result(b)[0]), [2, 2, 2, 0, 2]);
  const done = alone(withBag(1, { tuhanh: { learned: 10, bar: 0 } })); done.learn(10); done.learn(11);
  assert.deepEqual(done.got(55704).map(b => result(b)[0]), [2, 2]); assert.equal(have(done.ws.role), 1);
});

test('a full bar learns the book, shows the next one, and its stats add up with the earlier ones', () => {
  const g = boot({ role: withBag(1, { tuhanh: { learned: 1, bar: 999 } }) }), r = g.ws.role, before = g.game.stats(r);
  g.pkt(g.ws, 55703, w => w.u8(2));
  const [code, bar, max, left] = result(g.got(55704)[0]); assert.deepEqual([code, bar, max, left], [1, 1000, 1000, 0]);
  const s = state(g.got(55702).at(-1)); assert.deepEqual([s.learned, s.view, s.bar], [2, 3, 0]);
  const now = g.game.stats(r); assert.deepEqual([now.atk - before.atk, now.def - before.def, now.hp - before.hp], [2000, 600, 10000]);
  assert.deepEqual(tuHanh.add(r), [3000, 900, 0, 0, 15000, 450, 15]);
});

test('the tenth book lights both final bonuses, with six levels on every kungfu', () => {
  const books = rules.books.reduce((n, b) => n + b.add[0], 0);
  assert.equal(tuHanh.add({ tuhanh: { learned: 9 } })[0], books - 20000); assert.equal(tuHanh.skillBonus({ tuhanh: { learned: 9 } }), 0);
  const all = tuHanh.add({ tuhanh: { learned: 10 } });
  assert.deepEqual([all[0], all[2], all[3]], [books + 28888 + 128888, 1776, 1776]);
  const role = { tuhanh: { learned: 10 }, known: { 53004: { level: 10, slot: 0 } } };
  assert.equal(require('../src/combat/skill-stats.cjs').level(role, 53004), 16);
  const a = alone(withBag(0, role)); a.m.handle(a.ws, 55701, Buffer.from([0]));
  const s = state(a.got(55702)[0]); assert.deepEqual([s.view, s.bar, s.max, s.top, s.hidden], [10, 5000, 5000, 1, 1]);
});

test('the ticket is sold in the mall for 55 TPoint, bound, 100 a day', () => {
  const g = boot({ role: withBag(0, { wallet: { gold: 10000, locked: 0 } }) }), r = g.ws.role;
  g.pkt(g.ws, 842, w => w.i32(TICKET).u8(1)); // the page's "Mua" button
  const q = reader(g.got(853)[0]); assert.deepEqual([q.i32(), q.i32(), q.i32(), q.i32(), q.u8(), q.str()], [900080, TICKET, 55, 100, 1, 'Vé Thái Hư Cổ']);
  const buy = n => g.pkt(g.ws, 841, w => w.i32(900080).i32(n));
  buy(60); buy(60); buy(40); buy(1);
  assert.equal(have(r), 100); assert.equal(r.wallet.gold, 10000 - 5500); assert.ok(r.inventory.slots.every(it => it.bind));
  g.pkt(g.ws, 840, w => w.u8(1).u32(0));
  assert.ok(g.got(851).at(-1).includes(Buffer.from('Vé Thái Hư Cổ')));
});

test('the base build sells no ticket and gives no stats', () => {
  const text = execFileSync(process.execPath, ['-e', `const {boot}=require('./server/tests/fixtures/game.cjs');const g=boot({role:{tuhanh:{learned:10,bar:0},wallet:{gold:1000,locked:0}}});
    g.pkt(g.ws,842,w=>w.i32(900080).u8(1));g.pkt(g.ws,841,w=>w.i32(900080).i32(1));process.stdout.write('@@'+JSON.stringify([g.got(853).length,g.ws.role.wallet.gold,require('./server/src/gameplay/newer-systems.cjs').add(g.ws.role)]));process.exit(0)`],
    { cwd: path.join(__dirname, '../..'), env: { ...process.env, CLIENT_BUILD: '7c1bebf98598' }, encoding: 'utf8' });
  assert.deepEqual(JSON.parse(text.split('@@')[1]), [0, 1000, [0, 0, 0, 0, 0, 0, 0]]);
});

test('the admin edits of Tu Hành and 12 Con Giáp are checked before anything changes', () => {
  const { ACTIONS, AdminError } = require('../src/admin/actions.cjs'), r = {};
  const run = (key, b) => ACTIONS[key].run(r, b);
  assert.match(run('tu-hanh', { learned: 3, bar: 100 }), /3\/10/); assert.deepEqual(r.tuhanh, { learned: 3, bar: 100 });
  for (const b of [{}, { learned: 11 }, { learned: 0, bar: 500 }, { learned: 10, bar: 1 }]) assert.throws(() => run('tu-hanh', b), AdminError);
  assert.deepEqual(r.tuhanh, { learned: 3, bar: 100 });
  run('tu-hanh', { learned: 10 }); assert.equal(tuHanh.learnedOf(r), 10);
  assert.match(run('con-giap', { level: 12 }), /12\/12/); assert.equal(r.congiap, 12);
  for (const level of [undefined, -1, 13, 1.5]) assert.throws(() => run('con-giap', { level }), AdminError);
  run('con-giap', { level: 0 }); assert.equal(r.congiap, 0);
});
