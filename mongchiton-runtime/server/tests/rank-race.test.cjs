const { test } = require('node:test'), assert = require('node:assert/strict');
const { Writer } = require('../src/network/codec.cjs'), { read } = require('./fixtures/client-readers.cjs'), { boot } = require('./fixtures/game.cjs');
const make = require('../src/gameplay/rank-race.cjs'), rules = require('../data/rank-race.json');
const MONDAY = Date.parse('2026-12-21T00:00:00+07:00'), DAY = 86400000;

function setup(n = 3, at = MONDAY + DAY) {
  const clock = { t: at }, sent = [], mails = [], roles = Array.from({ length: n }, (_, i) => ({ id: 1 + i, name: 'P' + i, account: 'a' + i, level: 50 + i, exp: 0, p: 1000 - i }));
  const start = () => make({ send: (ws, id, fn) => { const w = new Writer(); fn(w); sent.push({ ws, id, b: w.bytes() }); }, save() {}, roles: () => roles, power: r => r.p, now: () => clock.t,
    economy: { mail: { deliver: (r, m) => mails.push({ to: r.id, ...m }) } } });
  const g = { clock, sent, mails, roles, sys: start(), restart() { g.sys = start(); } };
  g.ws = roles.map(role => ({ ready: true, role }));
  g.ask = (ws, board, page = 1) => { const w = new Writer(); w.u8(board).u16(page); g.sys.handle(ws, 2700, w.bytes()); return read('chunk-EQ3L5OSJ.js', 'R', sent.at(-1).b); };
  return g;
}

test('season runs from Monday 00:00 in Vietnam', () => {
  const s = make.seasonOf(MONDAY);
  assert.equal(make.startOf(s), MONDAY); assert.equal(make.seasonOf(MONDAY - 1), s - 7); assert.equal(make.seasonOf(MONDAY + 7 * DAY - 1), s);
});

test('the four boards list who played this week, ten a page, with the own rank', () => {
  const g = setup(12); g.ws.forEach(ws => g.sys.login(ws));
  const a = g.ask(g.ws[11], 1);
  assert.deepEqual([a.board, a.page, a.pages, a.rows.length, a.self], [1, 1, 2, 10, 12]);
  assert.deepEqual(a.rows[0], { rank: 1, id: 1, name: 'P0', value: 1000 });
  assert.equal(a.start * 1000, MONDAY); assert.equal(a.end * 1000, MONDAY + 7 * DAY); assert.equal(a.days, 22);
  const b = g.ask(g.ws[11], 1, 2); assert.deepEqual(b.rows.map(r => r.rank), [11, 12]);
  assert.equal(g.ask(g.ws[11], 1, 65535).page, 2); assert.equal(g.ask(g.ws[11], 1, 0).page, 1);
  assert.equal(g.ask(g.ws[11], 2).rows[0].name, 'P11');
  assert.deepEqual([g.ask(g.ws[0], 3).rows.length, g.ask(g.ws[0], 4).self], [0, 0]);
  assert.equal(g.ask(g.ws[0], 9).board, 1);
});

test('low levels, stand-ins and absent characters are not listed', () => {
  const g = setup(4); g.roles[0].level = rules.minLevel - 1; g.roles[1].account = require('../data/solo-rules.json').standIns.account;
  g.ws.slice(0, 3).forEach(ws => g.sys.login(ws));
  assert.deepEqual(g.ask(g.ws[0], 1).rows.map(r => r.id), [3]); assert.equal(g.ask(g.ws[0], 1).self, 0);
});

test('prizes go out once when the week ends, also over a restart and a long pause', () => {
  const g = setup(2); g.roles[1].achievements = { points: 5 }; g.ws.forEach(ws => g.sys.login(ws));
  g.clock.t = MONDAY + 7 * DAY - 1; g.sys.tick(g.ws[0]); assert.equal(g.mails.length, 0);
  g.clock.t = MONDAY + 23 * DAY; g.restart(); g.sys.login(g.ws[1]);
  assert.deepEqual(g.mails.map(m => [m.to, m.copper]), [[1, 100000], [2, 60000], [2, 100000], [1, 60000], [2, 100000]]);
  assert.match(g.mails[0].body, /hạng 1 bảng Lực chiến/);
  g.sys.login(g.ws[0]); g.sys.tick(g.ws[1]); g.restart(); g.sys.login(g.ws[0]);
  assert.equal(g.mails.length, 5);
});

test('in the real game: feature open, exact size, prizes are real items', () => {
  const g = boot(), defs = new Set(require('../src/gameplay/inventory.cjs').itemDefinitions.map(d => d.id));
  assert.ok(require('../src/gameplay/unlocks.cjs').OPEN.includes(2099));
  g.pkt(g.ws, 2700, w => w.u8(2).u16(1)); assert.equal(read('chunk-EQ3L5OSJ.js', 'R', g.got(2705)[0]).self, 1);
  assert.throws(() => g.pkt(g.ws, 2700, w => w.u8(2)));
  for (const p of rules.prizes) for (const it of p.items) assert.ok(defs.has(it.id), String(it.id));
});
