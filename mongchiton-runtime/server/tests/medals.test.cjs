// The panels of client build 29ee050459b0 with original numbers: 12 Con Giáp, the medal sheets, the lucky wheel.
process.env.CLIENT_BUILD = '29ee050459b0';
const test = require('node:test');
const assert = require('node:assert/strict');
const { boot } = require('./fixtures/game.cjs');
const conGiap = require('../src/gameplay/con-giap.cjs'), medals = require('../src/gameplay/medals.cjs'), yuanpan = require('../src/gameplay/yuanpan.cjs');
const { reader } = require('./fixtures/reader.cjs');

const withBag = (...items) => ({ copper: 1e9, inventory: { pages: 5, cooldown: 0, originalCatalogVersion: 2, slots: items.map(([id, count = 1], i) => ({ slot: 100 + i, id, count })) } });
const have = (r, id) => r.inventory.slots.filter(it => it.id === id).reduce((n, it) => n + it.count, 0);

function zodiac(b) {
  const q = reader(b), s = { open: q.u8(), hour: q.u8(), level: q.u8(), rows: [] };
  for (let n = q.u8(); n > 0; n--) s.rows.push({ id: q.u8(), name: q.str(), branch: q.str(), item: q.i32(), need: q.i32(), have: q.i32(), stats: [q.i32(), q.i32(), q.i32(), q.i32(), q.i32()], buff: q.i32(), desc: q.str(), time: q.str() });
  s.active = q.u8(); q.end(); return s;
}
test('12 Con Giáp: the state is the captured one, activation goes in order and only the highest counts', () => {
  const g = boot({ role: withBag([9524], [9525], [9526]) }), r = g.ws.role, before = g.game.stats(r);
  g.pkt(g.ws, 3040);
  const s = zodiac(g.got(3041)[0]);
  assert.deepEqual([s.open, s.level, s.rows.length, s.rows[11].stats, s.rows[0].have], [1, 0, 12, [16000, 5330, 48000, 8000, 120], 1]);
  g.pkt(g.ws, 3042, w => w.u8(2)); // Sửu before Tý
  assert.deepEqual([...g.got(3043).at(-1)], [2, 0]); assert.equal(have(r, 9525), 1);
  for (const id of [1, 2]) g.pkt(g.ws, 3042, w => w.u8(id));
  assert.deepEqual([...g.got(3043).at(-1)], [2, 1]); assert.equal(have(r, 9525), 0);
  const now = g.game.stats(r);
  assert.deepEqual([now.atk - before.atk, now.def - before.def, now.hp - before.hp], [900, 300, 2700]);
  g.pkt(g.ws, 3042, w => w.u8(4)); g.pkt(g.ws, 3042, w => w.u8(0)); g.pkt(g.ws, 3042, w => w.u8(13));
  assert.equal(r.congiap, 2);
});
test('12 Con Giáp: the EXP window follows the Vietnamese clock', () => {
  const at = h => Date.UTC(2026, 0, 1, (h + 24 - 7) % 24, 30);
  assert.deepEqual([23, 0, 1, 11, 22].map(h => conGiap.hourOf(at(h))), [1, 1, 2, 7, 12]);
  assert.equal(conGiap.expBonus({ congiap: 7 }, at(11)), 0.5); assert.equal(conGiap.expBonus({ congiap: 6 }, at(11)), 0); assert.equal(conGiap.expBonus({}, at(0)), 0);
});

function cfg(b) {
  const q = reader(b), s = { kind: q.u8(), pieces: [], sets: [] };
  const eight = () => Array.from({ length: 8 }, () => q.f64());
  for (let n = q.u8(); n > 0; n--) s.pieces.push(s.kind === 3 ? { position: q.i32(), slot: q.u8(), name: q.str(), ids: Array.from({ length: q.u8() }, () => q.i32()) }
    : { position: q.i32(), slot: q.u8(), id: q.i32(), stats: eight(), tail: s.kind === 1 ? q.i32() : [q.u8(), q.i32()] });
  if (s.kind === 3) for (let n = q.u8(); n > 0; n--) s.star = [q.u8(), eight(), q.i32()];
  for (let n = q.u8(); n > 0; n--) s.sets.push(s.kind === 3 ? { id: q.i32(), name: q.str(), text: q.str() } : { count: q.u8(), value: q.f64(), skill: q.i32() });
  s.max = q.i32(); q.end(); return s;
}
const open = (g, kind) => { g.pkt(g.ws, 74275, w => w.i32(-1).u8(kind)); return cfg(g.got(74277).at(-1)); };
test('Medal sheets: twelve pieces each, with the catalog stats', () => {
  const g = boot({ role: withBag() });
  const zodiacSheet = open(g, 1), wheel = open(g, 2), king = open(g, 3);
  assert.deepEqual([zodiacSheet.pieces.length, zodiacSheet.pieces[0].slot, zodiacSheet.pieces[11].id, zodiacSheet.pieces[9].stats[4], zodiacSheet.max], [12, 38, 722240, 2000000, 19]);
  assert.deepEqual([wheel.pieces[0].slot, wheel.pieces[2].tail, wheel.sets.map(s => s.count)], [53, [3, 3], [3, 6, 9, 12]]);
  assert.deepEqual([king.pieces[11].ids, king.pieces[0].slot, king.star[1][0], king.sets.map(s => s.id)], [[723684], 69, 200000, [729147, 729765, 731319, 733726]]);
  g.pkt(g.ws, 74275, w => w.i32(-1).u8(9)); // unknown kind: nothing
  assert.equal(g.got(74277).length, 3);
});
test('Medals are worn through the ordinary equip packet and give stats, set bonus and kungfu levels', () => {
  const ids = [722229, 722230, 722231], g = boot({ role: { ...withBag(...ids.map(id => [id])), known: { 53004: { level: 10, slot: 0 } } } }), r = g.ws.role;
  const { level } = require('../src/combat/skill-stats.cjs'), was = g.game.stats(r).def, lv = level(r, 53004);
  ids.forEach((_, i) => g.pkt(g.ws, 261, w => w.i16(100 + i).u8(1).i16(0)));
  assert.deepEqual(r.inventory.slots.map(it => it.slot).sort((a, b) => a - b), [38, 39, 40]);
  assert.equal(level(r, 53004) - lv, 3 + 1);
  assert.ok(g.game.stats(r).def - was >= 12888 * 2 + 42888 + 20000);
  const q = reader((g.pkt(g.ws, 74275, w => w.i32(-1).u8(1)), g.got(74276).at(-1))); q.i32();
  assert.deepEqual([q.u8(), q.u8(), q.u8(), q.u8(), q.u8(), q.u8()], [1, 12, 1, 1, 1, 0]);
  g.pkt(g.ws, 261, w => w.i16(38).u8(2).i16(0)); // off again
  assert.ok(r.inventory.slots.some(it => it.id === 722229 && it.slot >= 100)); assert.equal(level(r, 53004) - lv, 2);
});
test('Vương Giả: a hidden line is read once and Lực Áp Quần Ma raises the damage to monsters', () => {
  const g = boot({ role: withBag([731319, 2]) }), r = g.ws.role;
  for (let i = 0; i < 2; i++) g.pkt(g.ws, 260, w => w.i32(731319).i16(100).i32(1));
  assert.equal(have(r, 731319), 1); assert.equal(medals.monsterFactor(r), 1.2); assert.equal(medals.monsterFactor({}), 1);
  const q = reader(g.got(3150).at(-1)); assert.deepEqual([q.u16(), q.i32(), q.i32()], [1, 731319, 1]);
});

function info(b) {
  const q = reader(b); q.i32(); const s = { waiting: q.u8(), slot: q.i32(), item: q.i32(), prizes: [] };
  for (let n = q.u8(); n > 0; n--) s.prizes.push([q.i32(), q.u8()]);
  s.stone = [q.i32(), q.i32()]; s.again = [q.i32(), q.i32()]; s.cost = [q.u8(), q.u8()]; q.end(); return s;
}
test('Bàn quay: the stone opens it, an owned medal is flagged and never rolled, the prize waits for a claim', () => {
  const g = boot({ role: withBag([9953, 20], [9955, 5], [308353]) }), r = g.ws.role;
  g.game.newer.login(g.ws); assert.equal(g.got(3181).length, 0, 'the window must not open at login');
  g.pkt(g.ws, 260, w => w.i32(9953).i16(100).i32(1));
  let s = info(g.got(3181).at(-1));
  assert.deepEqual([s.waiting, s.slot, s.prizes[0], s.stone, s.again, s.cost], [0, -1, [308353, 1], [9953, 20], [9955, 5], [1, 1]]);
  g.pkt(g.ws, 3182, w => w.u8(1)); assert.equal(g.got(3183).at(-1)[0], 0, 'nothing to turn again');
  g.pkt(g.ws, 3182, w => w.u8(0));
  const first = r.yuanpan.prize; assert.notEqual(first, 308353); assert.equal(g.got(3183).at(-1).readInt32BE(6), first); assert.equal(have(r, 9953), 19);
  g.pkt(g.ws, 3182, w => w.u8(0)); assert.equal(have(r, 9953), 19, 'claim first');
  g.pkt(g.ws, 3182, w => w.u8(1)); assert.notEqual(r.yuanpan.prize, first); assert.equal(have(r, 9955), 4);
  for (let i = 0; i < 11; i++) { g.pkt(g.ws, 3184); if (i < 10) g.pkt(g.ws, 3182, w => w.u8(0)); }
  for (const id of yuanpan.rules.wheels[9953].prizes) assert.equal(have(r, id), 1, String(id));
  const left = have(r, 9953); g.pkt(g.ws, 3182, w => w.u8(0)); assert.equal(have(r, 9953), left, 'all twelve owned: no stone spent');
  g.pkt(g.ws, 3184); assert.equal(g.got(3185).at(-1)[0], 0);
});
