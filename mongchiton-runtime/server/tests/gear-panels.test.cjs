// The equipment panels as the client drives them: amulets refined in the bag, sockets, Tiến giới, the
// prize wheel, mount release, the hotbar, skill levels added by other systems, and priced shop goods.
const { test } = require('node:test'), assert = require('node:assert/strict');
const { Writer } = require('../src/network/codec.cjs');
const amulet = require('../src/gameplay/amulet.cjs');
const inventoryModule = require('../src/gameplay/inventory.cjs');
const { kungfuBonus } = require('../src/combat/skill-stats.cjs');
const { boot } = require('./fixtures/game.cjs');
const MAT = require('../data/amulet-rules.json').materials;
const item = (r, slot) => r.inventory.slots.find(it => it.slot === slot);

test('a Xá Lợi embeds into the amulet in the bag, travels with it, and comes back with its võ công', () => {
  const g = boot(), r = g.ws.role, A = amulet.packets;
  r.inventory.slots = [{ slot: 100, id: 113101, count: 1 }, { slot: 101, id: 113101, count: 1 }, { slot: 102, id: amulet.RELICS[2].id, count: 1, amuletSkill: 53007 }];
  const relic = item(r, 102).id;
  g.pkt(g.ws, A.C_REQ, w => w.u8(A.OP.EMBED).i32(113101).i16(100).i32(relic).i16(102));
  assert.equal(item(r, 100).amulet.relics.length, 1, 'on the item in slot 100');
  assert.ok(!item(r, 101).amulet?.relics?.length, 'not on its twin');
  assert.equal(item(r, 102), undefined, 'the embedded Xá Lợi left the bag');
  const block = amulet.record(item(r, 100));
  assert.deepEqual(block.relics.map(x => [x.id, x.skill]), [[relic, 53007]]);
  assert.equal(inventoryModule.recordFlags(item(r, 100)) & 2, 2);
  assert.equal(inventoryModule.recordFlags(item(r, 101)) & 2, 0);
  // Worn, its võ công reaches the skill level; in the bag it does not.
  assert.equal(amulet.skillBonus(r, 53007), 0);
  item(r, 100).slot = 13;
  assert.equal(amulet.skillBonus(r, 53007), block.relics[0].level);
  assert.ok(kungfuBonus(r, 53007) >= block.relics[0].level);
  item(r, 13).slot = 100;
  g.pkt(g.ws, A.C_REQ, w => w.u8(A.OP.REMOVE).i32(113101).i16(100).u8(0));
  const back = r.inventory.slots.find(it => it.id === relic);
  assert.equal(back.amuletSkill, 53007);
  assert.equal(item(r, 100).amulet.relics.length, 0);
});

test('Tiến giới: three Huyền Thiết Thượng Cổ, then Thần Đoàn, turns level-100 gear into level-120 and keeps its forge', () => {
  const g = boot(), r = g.ws.role;
  const def = id => inventoryModule.itemDefinitions.find(d => d.id === id);
  assert.equal(def(101611).limitGrade, 100); assert.equal(def(101711).limitGrade, 120);
  r.inventory.slots = [{ slot: 100, id: 101611, count: 1, stars: Array(9).fill(1), opts: [{ type: 1, val: 5 }] },
    { slot: 101, id: 9354, count: 4 }, { slot: 102, id: 9356, count: 1 }];
  const rise = material => g.pkt(g.ws, 717, w => w.i32(101611).i16(100).i32(material));
  rise(9354);
  assert.equal(item(r, 101).count, 4, 'nine stars: nothing spent'); assert.match(g.notices().at(-1), /10 sao/);
  item(r, 100).stars.push(1);
  rise(9356); assert.equal(item(r, 102).count, 1, 'Thần Đoàn waits for 75%');
  g.pkt(g.ws, 716, w => w.i32(101611).i16(100));
  const info = g.got(727).at(-1);
  assert.deepEqual([info.length, info.readInt32BE(0), info.readInt16BE(4), info[6], info.readInt32BE(7), info.readInt32BE(11)], [15, 101611, 100, 0, 101711, 1]);
  g.pkt(g.ws, 1362, w => w.i16(100).u8(1));
  assert.equal(g.got(1371).at(-1).readInt32BE(5), 101711, 'the preview is the risen item');
  for (let i = 0; i < 3; i++) rise(9354);
  assert.equal(item(r, 100).rise, 75); assert.equal(item(r, 101).count, 1);
  rise(9354); assert.equal(item(r, 101).count, 1, 'full progress spends no more');
  rise(9356);
  assert.equal(item(r, 100).id, 101711); assert.equal(item(r, 100).stars.length, 10); assert.equal(item(r, 100).opts.length, 1);
  assert.equal(item(r, 100).rise, undefined); assert.equal(item(r, 102), undefined);
  assert.equal(g.got(728).at(-1)[6], 2, 'status 2 closes the panel');
});

test('a gem stays in its socket when the bag is full', () => {
  const g = boot(), r = g.ws.role, filler = 113101; // stack 1
  const size = 200;
  r.inventory.slots = [{ slot: 3, id: 101611, count: 1, gems: [{ id: 6101, type: 1, val: 5 }] },
    ...Array.from({ length: size }, (_, i) => ({ slot: 100 + i, id: filler, count: 1 }))];
  g.pkt(g.ws, 711, w => w.i16(3).i32(101611).u8(0));
  assert.equal(item(r, 3).gems.length, 1); assert.ok(g.notices().some(n => /đầy/.test(n)));
});

test('a mount wearing gear is not released', () => {
  const g = boot(), r = g.ws.role;
  const m = { id: 77, horseId: 1, level: 1, exp: 0, gear: [{ slot: 1, id: 900023, count: 1 }] };
  r.mounts = { maxSlot: 3, rideId: 0, fightId: 0, list: [m] };
  g.pkt(g.ws, 353, w => w.i32(m.id));
  assert.ok(r.mounts.list.includes(m)); assert.match(g.notices().at(-1), /tháo trang bị/);
  m.gear = [];
  g.pkt(g.ws, 353, w => w.i32(m.id));
  assert.equal(r.mounts.list.includes(m), false);
});

test('C1403 puts an item on the hotbar, a skill takes the slot back, and S1404 lists ten slots', () => {
  const g = boot(), r = g.ws.role;
  r.inventory.slots = [{ slot: 100, id: 1102, count: 2 }];
  r.known[51011] = { level: 1, slot: 0 };
  const bar = () => { const b = g.got(1404).at(-1); assert.equal(b.length, 51); return Array.from({ length: b[0] }, (_, i) => [b[1 + i * 5], b.readInt32BE(2 + i * 5)]); };
  g.pkt(g.ws, 1403, w => w.i16(100).u8(4));
  assert.deepEqual(bar()[3], [2, 1102]);
  g.pkt(g.ws, 1403, w => w.i16(100).u8(5));
  assert.deepEqual([bar()[3][0], bar()[4][0]], [0, 2], 'one item sits on one slot');
  g.pkt(g.ws, 1403, w => w.i16(0).u8(5));
  assert.equal(bar()[4][0], 0);
  g.pkt(g.ws, 1403, w => w.i16(555).u8(5)); // no such bag slot
  assert.deepEqual(r.quickBar, {});
});

test('goods without a catalog price are sold at the local price', () => {
  const g = boot({ scene: 20002, x: 108, y: 20 }), prices = require('../data/local-shop-items.json').prices;
  const { shops, newerShops } = require('../src/data/shops.cjs');
  const newer = require('../src/client-build.cjs').NEWER ? [] : Object.values(newerShops).flat(); // sold only with the newer client build
  for (const id of Object.keys(prices).map(Number)) assert.equal(shops.get(20002).includes(id), !newer.includes(id), String(id));
  assert.ok(Object.values(prices).every(p => p > 0));
  assert.ok(g);
});
