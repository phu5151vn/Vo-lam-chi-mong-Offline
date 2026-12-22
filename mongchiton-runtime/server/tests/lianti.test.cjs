// Rèn Luyện (lianti.cjs): the panel's packets read the way the client reads them, feeding, rising, drops, stats.
const { test } = require('node:test'), assert = require('node:assert/strict');
const lianti = require('../src/gameplay/lianti.cjs'), cfg = require('../data/lianti.json');
const { itemDefinitions } = require('../src/gameplay/inventory.cjs');
const { boot } = require('./fixtures/game.cjs');
const { ACT, STATUS } = lianti.packets;
const reader = b => { let p = 0; const r = { u8: () => b.readUInt8(p++), u16: () => { p += 2; return b.readUInt16BE(p - 2); }, i32: () => { p += 4; return b.readInt32BE(p - 4); },
  str: () => { const n = r.u16(); p += n; return b.toString('utf8', p - n, p); }, left: () => b.length - p }; return r; };
const open = g => g.pkt(g.ws, 740, w => w.u8(5).u32(0));
const act = (g, a) => { g.ws.liantiAt = 0; g.pkt(g.ws, 745, w => w.u8(a).i32(1)); const b = g.got(758).at(-1); return { act: b[1], status: b[2], realm: b.readInt32BE(3), lucky: b.readInt32BE(7) }; };

test('opening the tab sends the eight realms and the state, field for field', () => {
  const g = boot(); g.clear(); open(g);
  const q = reader(g.got(750)[0]);
  assert.deepEqual([q.u8(), q.i32(), q.u8()], [5, cfg.version, 8]);
  for (const l of cfg.levels) {
    assert.deepEqual([q.u8(), q.str()], [l.id, l.name]); q.str(); q.str();
    assert.deepEqual(Array.from({ length: 10 }, q.i32), l.values);
    assert.deepEqual([q.i32(), q.i32(), q.i32(), q.i32(), q.str(), q.i32(), q.str(), q.str(), q.str(), q.i32()],
      [1222, l.itemCount, 0, l.foodId, l.foodName, l.foodCount, l.foodMap, l.foodMonster, l.location, l.prob]);
  }
  assert.deepEqual([q.i32(), q.i32(), q.u8(), q.i32()], [900, 9113, 4, 9112]);
  for (let n = q.u8(); n > 0; n--) { q.i32(); q.str(); q.i32(); }
  assert.equal(q.left(), 0);
  const s = reader(g.got(757)[0]); assert.deepEqual([s.u8(), s.i32(), s.i32()], [1, 0, 0]); assert.equal(s.left(), 40);
});

test('names and foods agree with the item texts', () => {
  for (const l of cfg.levels) {
    const d = itemDefinitions.find(x => x.id === l.foodId);
    assert.equal(d.name, l.foodName); assert.ok(d.desc.includes(l.name) && d.desc.includes(l.foodMonster) && d.desc.includes(l.foodMap), d.desc);
  }
});

test('feeding fills the realm, Bồ Đề Đơn raises it, and the stats keep what was earned', () => {
  const g = boot(), r = g.ws.role, before = lianti.add(r);
  assert.deepEqual(before, [0, 0, 0, 0, 0, 0, 0]);
  assert.equal(act(g, ACT.Feed).status, STATUS.Refused, 'no food'); assert.match(g.notices().at(-1), /Hươu/);
  r.inventory.slots = [{ slot: 100, id: 30501, count: 30 }, { slot: 101, id: 1222, count: 500 }];
  assert.equal(act(g, ACT.Upgrade).status, STATUS.Refused, 'the realm is not full');
  for (let i = 0; i < 20; i++) assert.equal(act(g, ACT.Feed).status, STATUS.OK);
  assert.equal(act(g, ACT.Feed).status, STATUS.Refused, 'full'); assert.equal(r.inventory.slots[0].count, 10);
  assert.equal(lianti.add(r)[4], cfg.levels[0].values[0]);
  r.lianti.lucky = 900; // the goal guarantees the rise
  const up = act(g, ACT.Upgrade);
  assert.deepEqual([up.status, up.realm, up.lucky], [STATUS.OK, 2, 0]);
  assert.equal(r.inventory.slots.find(it => it.id === 1222).count, 495);
  assert.equal(lianti.add(r)[4], cfg.levels[0].values[0], 'the finished realm stays');
});

test('a failed rise adds blessing; the magic pill works from realm 4 and spends one', () => {
  const sent = [], l = lianti({ send() {}, save() {}, onChange() {}, random: () => 0.999, now: () => 1e6 });
  const ws = { ready: true, role: { lianti: { realm: 4, used: 50, lucky: 0 }, inventory: { slots: [{ slot: 100, id: 9113, count: 2 }] } } };
  const go = a => { ws.liantiAt = 0; const b = Buffer.alloc(5); b[0] = a; l.handle(ws, 745, b); };
  go(ACT.UpgradeMagic);
  assert.deepEqual([ws.role.lianti.realm, ws.role.lianti.lucky, ws.role.inventory.slots[0].count], [4, 60, 1]);
  ws.role.lianti = { realm: 3, used: 40, lucky: 0 }; go(ACT.UpgradeMagic);
  assert.equal(ws.role.inventory.slots[0].count, 1, 'refused below realm 4'); assert.deepEqual(sent, []);
  assert.throws(() => l.handle(ws, 745, Buffer.alloc(4)), /length/);
});

test('a food eaten from the bag counts only in its own realm', () => {
  const g = boot(), r = g.ws.role;
  r.inventory.slots = [{ slot: 100, id: 30501, count: 2 }, { slot: 101, id: 30502, count: 2 }];
  const use = (id, slot) => g.pkt(g.ws, 260, w => w.i32(id).i16(slot).i32(1));
  use(30501, 100); assert.equal(r.lianti.used, 1); assert.equal(r.inventory.slots.find(i => i.id === 30501).count, 1);
  use(30502, 101); assert.equal(r.lianti.used, 1); assert.equal(r.inventory.slots.find(i => i.id === 30502).count, 2);
});

test('each food drops where the item text says, from a monster this server spawns there', () => {
  const fs = require('node:fs'), path = require('node:path'), { CollisionMaps } = require('../src/map/collision.cjs');
  const data = path.join(__dirname, '../../resolved-data/');
  const scenes = new Map(cfg.levels.map(l => [l.foodScene, JSON.parse(fs.readFileSync(data + `scene/${l.foodScene}.json`))]));
  const maps = new CollisionMaps(scenes, data + 'map', []).maps;
  for (const l of cfg.levels) {
    const [scene, x, y] = l.location.split(',').map(Number);
    assert.equal(scene, l.foodScene); assert.equal(scenes.get(scene).name, l.foodMap);
    assert.ok(require('../src/gameplay/monsters.cjs').spawns(scene, maps.get(scene)).some(m => m.cfgId === l.foodCfgId && m.name === l.foodMonster), l.foodMonster);
    assert.equal(maps.get(scene).solid(x, y), false);
  }
});
