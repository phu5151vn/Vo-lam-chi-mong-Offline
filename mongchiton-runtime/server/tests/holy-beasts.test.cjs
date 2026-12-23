const test = require('node:test');
const assert = require('node:assert/strict');
const { boot } = require('./fixtures/game.cjs');
const { holy } = require('../data/mount-rules.json');

function setup(mount, souls = holy.need) {
  const g = boot({ role: { mounts: { maxSlot: 3, rideId: 1, fightId: 0, list: [{ id: 1, horseId: 12662, dream: 100, ...mount }] },
    inventory: { pages: 1, originalCatalogVersion: 2, slots: [{ id: holy.souls[1], count: souls, slot: 100 }] } } });
  g.m = g.ws.role.mounts.list[0]; g.clear();
  g.change = which => { g.clear(); g.pkt(g.ws, 1791, w => w.i32(1).u8(which)); return [...g.got(1796)[0]]; };
  return g;
}

test('C1790 lists the four souls', () => {
  const g = setup({});
  g.pkt(g.ws, 1790, w => w.i32(1));
  const b = g.got(1795)[0];
  assert.equal(b.length, 4 + 1 + 32 + 1);
  assert.deepEqual([0, 1, 2, 3].map(i => b.readInt32BE(5 + i * 8)), holy.souls);
  assert.equal(b.readInt32BE(9), holy.need); assert.equal(b[37], 100);
});

test('A legendary Long Lân becomes the chosen beast and keeps its growth', () => {
  const g = setup({ grade: 40, savvy: 50, skills: [55002] }), atk = g.game.stats(g.ws.role).atk;
  assert.deepEqual(g.change(1).slice(4), [0], 'no Thanh Long souls');
  assert.deepEqual(g.change(2), [0, 0, 0, 1, 1]);
  assert.equal(g.m.horseId, 20002); assert.equal(g.m.grade, 40); assert.equal(g.ws.role.inventory.slots.length, 0);
  assert.ok(g.game.stats(g.ws.role).atk > atk);
  assert.equal(g.change(2)[4], 0, 'a beast is not exchanged again');
});

test('Breed, dream and the choice are checked', () => {
  assert.equal(setup({ dream: 99 }).change(2)[4], 0);
  assert.equal(setup({ horseId: 12612 }).change(2)[4], 0);
  assert.equal(setup({}).change(5)[4], 0);
  assert.equal(setup({}, holy.need - 1).change(2)[4], 0);
});

test('A breed outside the advance chain is never advanced back to the first one', () => {
  for (const horseId of [12662, 20002]) {
    const g = setup({ horseId }); g.ws.role.copper = 1e6;
    g.ws.role.inventory.slots.push({ id: 1008, count: 5, slot: 105 });
    g.pkt(g.ws, 1342, w => w.i32(1).u8(7).i16(0));
    assert.equal(g.m.horseId, horseId);
  }
});
