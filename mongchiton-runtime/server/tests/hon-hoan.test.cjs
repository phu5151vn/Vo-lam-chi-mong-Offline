// Hồn Hoàn, client build 29ee050459b0 (C 3160/3162-3166, S 3161 read as `nt` in chunk-V25OWYHH.js does).
process.env.CLIENT_BUILD = '29ee050459b0';
const test = require('node:test');
const assert = require('node:assert/strict');
const { validate } = require('../src/network/codec.cjs');
const { boot } = require('./fixtures/game.cjs');
const { rules, reducePct } = require('../src/gameplay/hon-hoan.cjs');
const M = rules.materials, MEDAL = 722074;

// The item record inside a cell is followed by the next cell, so a wrong record length breaks everything after it.
function read(b) {
  let o = 0;
  const i32 = () => (o += 4, b.readInt32BE(o - 4)), u8 = () => b[o++], f64 = () => (o += 8, b.readDoubleBE(o - 8)), i16 = () => (o += 2, b.readInt16BE(o - 2));
  const s = { who: i32(), open: u8(), lv: i32(), needUp: i32(), skillLv: i32(), needBreak: i32(), needGuard: i32(), stats: [f64(), f64(), f64(), f64()], cells: [] };
  for (let n = u8(); n > 0; n--) {
    const c = { cell: i16(), open: u8(), unlock: i32(), tier: i32() };
    if (u8()) { c.slot = i16(); c.id = i32(); i32(); u8(); assert.equal(u8(), 1); i32(); u8(); assert.deepEqual([u8(), u8()], [0, 0]); i32(); assert.equal(u8(), 0); u8(); u8(); u8(); }
    s.cells.push(c);
  }
  s.pick = i32(); assert.equal(o, b.length, 'fully read');
  return s;
}
function setup(honhoan, bag = {}) {
  const g = boot({ role: { honhoan, inventory: { pages: 4, cooldown: 0, originalCatalogVersion: 2, slots: Object.entries(bag).map(([id, count], i) => ({ slot: 100 + i, id: +id, count })) } } });
  g.state = () => read(g.got(3161).at(-1));
  g.held = id => g.ws.role.inventory.slots.filter(it => it.id === id).reduce((n, it) => n + it.count, 0);
  g.open = () => { g.pkt(g.ws, 3160); return g.state(); };
  return g;
}
const roll = (v, fn) => { const was = Math.random; Math.random = () => v; try { return fn(); } finally { Math.random = was; } };

test('body sizes', () => {
  for (const [id, n] of [[3160, 0], [3162, 0], [3163, 1], [3164, 5], [3165, 5], [3166, 2]]) {
    assert.doesNotThrow(() => validate(id, Buffer.alloc(n))); assert.throws(() => validate(id, Buffer.alloc(n + 1)), /length/);
  }
});

test('a new character: own state, cells 1-4 name their level, 5-6 their price', () => {
  const s = setup().open();
  assert.deepEqual([s.who, s.open, s.lv, s.needUp, s.needBreak], [-1, 1, 0, 1, 0]);
  assert.deepEqual(s.cells.map(c => [c.open, c.unlock, c.tier]), [[0, 0, 30], [0, 0, 60], [0, 0, 90], [0, 0, 100], [0, 1, 0], [0, 1, 0]]);
});

test('nine levels, then a breakthrough into the tenth', () => {
  const g = setup(undefined, { [M.upgrade]: 20, [M.break]: 3, [M.guard]: 1 });
  for (let i = 0; i < 11; i++) g.pkt(g.ws, 3162);
  let s = g.state(); assert.deepEqual([s.lv, s.needUp, s.needBreak, s.needGuard], [9, 0, 1, 1]); assert.equal(g.held(M.upgrade), 11, 'nothing spent at the gate');
  roll(.99, () => g.pkt(g.ws, 3163, w => w.u8(1))); assert.equal(g.state().lv, 9); assert.equal(g.held(M.guard), 0);
  roll(0, () => g.pkt(g.ws, 3163, w => w.u8(0))); s = g.state(); assert.deepEqual([s.lv, s.needUp, s.skillLv], [10, 1, 1]);
  g.ws.role.honhoan.lv = 19; roll(.99, () => g.pkt(g.ws, 3163, w => w.u8(0))); assert.equal(g.state().lv, 10, 'nine levels lost');
  assert.equal(g.held(M.break), 0);
});

test('the maximum asks for nothing more', () => {
  const g = setup({ lv: 99 }, { [M.break]: 1, [M.upgrade]: 1 });
  roll(0, () => g.pkt(g.ws, 3163, w => w.u8(0))); const s = g.state(); assert.deepEqual([s.lv, s.needUp, s.needBreak], [100, 0, 0]);
  g.pkt(g.ws, 3162); assert.equal(g.held(M.upgrade), 1);
});

test('a medal goes into an open cell and comes back whole', () => {
  const g = setup({ lv: 30 }, { [MEDAL]: 1, [M.unsocket]: 1, [M.cellUnlock]: 1, 9248: 1 }), r = g.ws.role;
  r.inventory.slots[0].innate = 0; r.inventory.slots.find(it => it.id === MEDAL).note = 'kept';
  const at = id => r.inventory.slots.find(it => it.id === id).slot, move = (a, kind, b) => g.pkt(g.ws, 3165, w => w.i16(a).u8(kind).i16(b));
  move(at(9248), 9, 1); assert.equal(g.state().cells[0].id, undefined); assert.match(g.notices().at(-1), /huân chương/);
  move(at(MEDAL), 9, 2); assert.equal(g.held(MEDAL), 1, 'cell 2 is shut');
  move(at(MEDAL), 9, 1); assert.equal(g.state().cells[0].id, MEDAL); assert.equal(g.held(MEDAL), 0);
  assert.equal(reducePct(r), rules.medalReducePct);
  g.pkt(g.ws, 3166, w => w.i16(5)); assert.equal(g.state().cells[4].open, 1); assert.equal(g.held(M.cellUnlock), 0);
  move(1, 2, 0); assert.equal(g.state().cells[0].id, undefined); assert.equal(r.inventory.slots.find(it => it.id === MEDAL).note, 'kept'); assert.equal(g.held(M.unsocket), 0);
});

test('Hồn Vực Chi Uy: chosen, cleared on its timer, un-chosen', () => {
  const g = setup({ lv: 10 }), r = g.ws.role, pick = (id, on) => g.pkt(g.ws, 3164, w => w.i32(id).u8(on));
  pick(rules.skills[1], 1); assert.equal(g.state().pick, 0, 'level 40');
  pick(rules.skills[0], 1); assert.equal(g.state().pick, rules.skills[0]);
  for (const id of [53012, 53010, 1]) g.game.effects.apply(g.ws.entity, { id, icon: 1, name: 'x', desc: '', duration: 60000, status: 0 });
  const left = () => Object.keys(r.combat.effects).length;
  g.game.honHoan.tick(g.ws); assert.equal(left(), 2); g.game.honHoan.tick(g.ws); assert.equal(left(), 2, 'five seconds apart');
  g.ws.honHoanAt = 0; g.game.honHoan.tick(g.ws); g.ws.honHoanAt = 0; g.game.honHoan.tick(g.ws); assert.deepEqual(Object.keys(r.combat.effects), ['1'], 'only the bad ones');
  pick(rules.skills[0], 0); assert.equal(g.state().pick, 0);
  g.game.effects.close();
});

test('login says nothing to a character that has not started', () => {
  const g = setup(); g.game.honHoan.login(g.ws); assert.equal(g.got(3161).length, 0);
  g.ws.role.honhoan = { lv: 3 }; g.game.honHoan.login(g.ws); assert.equal(g.state().lv, 3);
});
