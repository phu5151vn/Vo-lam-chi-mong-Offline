// Lục Long and Kim Phụng Điêu, client build 29ee050459b0 (C 3154, S 3155/3156/3150; readers K, z of chunk-RNZ24AE2.js).
process.env.CLIENT_BUILD = '29ee050459b0';
const test = require('node:test');
const assert = require('node:assert/strict');
const { validate } = require('../src/network/codec.cjs');
const { boot } = require('./fixtures/game.cjs');
const { PIECES, skillDefs } = require('../src/gameplay/luc-long.cjs');
const inventory = require('../src/gameplay/inventory.cjs');
const defs = new Map(inventory.itemDefinitions.map(d => [d.id, d]));

test('the twelve pieces, their body slots and skills all have definitions', () => {
  assert.deepEqual(PIECES.map(p => p.slot), Array.from({ length: 12 }, (_, i) => 26 + i));
  for (const p of PIECES) assert.equal(defs.get(p.piece).position, p.position, defs.get(p.piece).name);
  const skills = new Map(skillDefs().map(d => [d.id, d])); assert.equal(skills.size, 16 + require("../src/gameplay/kungfu/combat.cjs").SKILLS.length);
  assert.ok(PIECES.every(p => skills.get(p.skill)?.name)); assert.equal(skills.get(80200280).e1, 11563);
});

test('Open answers with both kinds open and the whole table', () => {
  assert.throws(() => validate(3154, Buffer.alloc(1)), /length/);
  const g = boot(); g.pkt(g.ws, 3154);
  assert.deepEqual([...g.got(3155)[0].subarray(0, 2)], [1, 1]); assert.equal(g.got(3155)[0].length, 10);
  const b = g.got(3156)[0]; assert.equal(b[0], 12); assert.equal(b.readInt32BE(1), 3480); assert.equal(b[5], 26);
  assert.equal(b.readUInt16BE(1 + 12 * 17), 12); assert.equal(b.length, 1 + 12 * 17 + 2 + 12 * 49 + 4);
});

test('a worn piece adds its stats and its skill; taking it off removes both', () => {
  const g = boot({ role: { inventory: { pages: 2, cooldown: 0, originalCatalogVersion: 2, slots: [{ slot: 100, id: 723929, count: 1 }] } } }), r = g.ws.role, was = g.game.stats(r).atk;
  g.pkt(g.ws, 261, w => w.i16(100).u8(1).i16(0));
  assert.equal(r.inventory.slots[0].slot, 26); assert.equal(g.game.stats(r).atk - was, defs.get(723929).attack);
  assert.deepEqual(r.known[80200280], { level: 1, slot: 0 }); assert.ok(g.got(211).length, 'the skill list is sent again');
  g.pkt(g.ws, 261, w => w.i16(26).u8(2).i16(0));
  assert.equal(r.inventory.slots[0].slot, 100); assert.equal(r.known[80200280], undefined); assert.equal(g.game.stats(r).atk, was);
});

test('Long Thần Phổ is read once and lights its green line', () => {
  const g = boot({ role: { inventory: { pages: 2, cooldown: 0, originalCatalogVersion: 2, slots: [{ slot: 100, id: 730466, count: 2 }] } } });
  const read = () => g.pkt(g.ws, 260, w => w.i32(730466).i16(100).i32(1));
  read(); read(); assert.equal(g.ws.role.inventory.slots[0].count, 1);
  const b = g.got(3150).at(-1); assert.deepEqual([b.readUInt16BE(0), b.readInt32BE(2), b.readInt32BE(6)], [1, 730466, 1]);
});
