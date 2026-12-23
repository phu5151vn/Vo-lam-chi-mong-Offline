const test = require('node:test');
const assert = require('node:assert/strict');
const { NEWER } = require('../src/client-build.cjs');
const { boot } = require('./fixtures/game.cjs');
const { compute } = require('../src/gameplay/combat-power.cjs');
const { breakdown } = require('../src/gameplay/power-detail.cjs');

// Field for field the reader `Z` of chunk-FWJWP3DG.
function read(b) {
  let at = 0; const q = {};
  const u8 = () => b[at++], u16 = () => (at += 2, b.readUInt16BE(at - 2)), i32 = () => (at += 4, b.readInt32BE(at - 4)), f64 = () => (at += 8, b.readDoubleBE(at - 8));
  const str = () => { const n = u16(); at += n; return b.toString('utf8', at - n, at); };
  Object.assign(q, { kind: u8(), id: i32(), head: u8(), name: str(), level: u16(), party: u8(), spouse: str(), total: f64(), rank: u16(), rows: [] });
  for (const c of NEWER ? 'iifiiiiiiiiiiiiiiifiiiiiiiiiiiiiiiiiii' : 'iifiiiiiiiiiiiiifiiiiiiiiiiii') q.rows.push(c === 'f' ? f64() : i32());
  if (NEWER) [q.tuVi, q.nguHanh] = q.rows.splice(11, 2); // two rows the base build does not have
  q.divine = Array.from({ length: u8() }, () => ({ id: i32(), value: i32() }));
  q.body = i32(); q.look = Array.from({ length: u8() }, () => [u8(), i32()]); q.sets = Array.from({ length: u8() }, () => u8());
  q.slots = Array.from({ length: u8() }, () => i32()); q.guild = str(); q.rest = b.length - at;
  return q;
}
const rich = {
  level: 90, points: [100, 50, 20, 30], known: { 53001: { level: 40, slot: 0 }, 53004: { level: 20, slot: 0 } },
  meridian: { tier: 0, process: [105, 203, 0, 0, 0, 0, 0, 0], qihai: Array.from({ length: 8 }, () => ({ done: false, zhufu: 0 })), longChauUsed: 0, hoThe: false },
  mounts: { maxSlot: 3, rideId: 1, fightId: 0, list: [{ id: 1, horseId: 12111, grade: 30, savvy: 20 }] },
  inventory: { pages: 1, originalCatalogVersion: 2, slots: [
    { slot: 14, id: 119401, count: 1, expand: true }, { slot: 13, id: 113601, count: 1 },
    { slot: 7, id: 107301, count: 1, stars: [1, 1, 1], opts: [{ type: 1, val: 50 }], gems: [{ id: 6101, type: 1, val: 20 }], cvType: 1, cvVal: 5 } ] },
};

test('The rows add up to the number of the power board', () => {
  const g = boot({ role: rich, players: 2 }), r = g.ws.role;
  g.wss[1].role.points = [0, 0, 0, 0]; // a new mount rolls one of two stat samples, so equal characters can differ a little
  g.pkt(g.ws, 1980, w => w.i32(r.id).u8(0));
  const q = read(g.got(1990)[0]), total = compute(r, g.game.stats(r));
  assert.equal(q.rest, 0); assert.equal(q.total, total); assert.equal(q.total, g.game.power(r));
  assert.equal(q.rows.reduce((a, b) => a + b, 0) + (q.tuVi || 0) + (q.nguHanh || 0) + q.divine.reduce((a, d) => a + d.value, 0), total);
  assert.ok(q.rows.every(n => n >= 0), String(q.rows));
  assert.equal(q.name, 'P0'); assert.equal(q.divine[0].id, 119401); assert.ok(q.divine[0].value > 30000);
  assert.equal(q.rank, 1);
  const [level, , points, skills, , , meridian] = q.rows;
  for (const v of [level, points, skills, meridian, q.rows[11], q.rows[12], q.rows[13], q.rows[14], q.rows[16], q.rows[17]]) assert.ok(v > 0, String(q.rows));
  g.pkt(g.ws, 1980, w => w.i32(100002).u8(1));
  assert.equal(read(g.got(1990)[1]).name, 'P1');
  g.pkt(g.ws, 1980, w => w.i32(100002).u8(0));
  assert.equal(read(g.got(1990)[2]).rank, 2);
});

test('A cursed character shrinks every row instead of showing a negative one', () => {
  const g = boot({ role: rich }), s = g.game.stats(g.ws.role), d = breakdown(g.ws.role, 500, s);
  const { divine, ...rows } = d;
  assert.ok(Object.values(rows).every(n => n >= 0));
  assert.equal(Object.values(rows).reduce((a, b) => a + b, 0) + divine.reduce((a, x) => a + x.value, 0), 500);
});

test('An unknown character is refused with a notice', () => {
  const g = boot({});
  g.pkt(g.ws, 1980, w => w.i32(999).u8(0));
  assert.equal(g.got(1990).length, 0); assert.match(g.notices()[0], /Không tìm thấy/);
});
