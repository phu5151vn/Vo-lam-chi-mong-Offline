const { test } = require('node:test'), assert = require('node:assert/strict');
const { boot } = require('./fixtures/game.cjs'), { read, MAIN } = require('./fixtures/client-readers.cjs');
const { NEWER } = require('../src/client-build.cjs'), catalog = require('../data/instances.json');
const XICH = 101, STEP = 20198, PILL = 2010;

function setup(opts = {}) {
  const g = boot({ scene: 20002, x: 59, y: 69, maps: [20002, STEP, 20038, 20039, 20040, 20041, 20042, 20043, 20044, 20045, 20046, 20047, 20048, 20049, 20050], ...opts });
  const settle = () => {
    for (const ws of g.wss) if (!ws.ready) {
      ws.ready = true; g.game.dummy(ws);
      ws.entity = { id: ws.role.id, scene: ws.role.scene, place: ws.place?.key, x: ws.role.x, y: ws.role.y, peer: ws, write: w => w.u32(ws.role.id) };
      g.world.add(ws.entity);
    }
    for (const ws of g.wss) g.game.tick(ws);
  };
  const actors = ws => [...g.world.instances.get(ws.place.key).entities.values()].map(e => e.actor).filter(Boolean);
  const enter = (level = 0, ws = g.ws) => { g.pkt(ws, 651, w => w.i32(1656).i32(STEP).u8(1).u8(level)); settle(); };
  const clear = (ws = g.ws) => { for (const d of actors(ws)) if (d.cfgId && ![2456, 2457].includes(d.cfgId)) { d.hp = 0; g.game.instances.killed(d); } };
  const uy = (op, fn = () => {}, ws = g.ws) => { g.pkt(ws, 664, w => { w.u8(op); fn(w); }); const b = g.got(688, ws).at(-1); return b && read(MAIN, 'wV', b); };
  const order = (n = 1, level = 0, id = XICH, lenh = 0) => uy(1, w => w.i32(1656).i32(id).u8(n).u8(lenh).u8(level));
  const pills = r => r.inventory.slots.filter(it => it.id === PILL).reduce((n, it) => n + it.count, 0);
  return { ...g, settle, actors, enter, clear, uy, order, pills, r: g.ws.role };
}
const later = r => { r.dungeonTrust.at -= r.dungeonTrust.secs * 1000 + 1000; };

test('the list carries four difficulty levels per dungeon, with their level and reward share', () => {
  const g = setup(); g.pkt(g.ws, 650, w => w.i32(1656));
  const l = read(MAIN, 'mV', g.got(670)[0]), row = l.list.find(d => d.id === XICH);
  assert.deepEqual(row.mucs.map(m => [m.level, m.name, m.minLevel, m.reward]), [[0, 'Sơ', 10, 100], [1, 'Trung', 20, 130], [2, 'Cao', 30, 170], [3, 'Siêu', 40, 220]]);
  assert.deepEqual(row.rewards, [{ id: PILL, count: 1, name: 'Chân Khí Đơn' }]);
});

test('a harder run: named on the HUD, tougher monsters, more reward, one daily count', () => {
  const g = setup(), r = g.r;
  g.enter(0); const easy = g.actors(g.ws).map(d => [d.maxHp, d.level]); g.game.instances.exit(g.ws); g.settle();
  g.enter(3); const hard = g.actors(g.ws);
  assert.equal(read(MAIN, 'bV', g.got(675).at(-1)).name, 'Xích Doanh · Siêu');
  hard.forEach((d, i) => { assert.equal(d.maxHp, easy[i][0] * 4); assert.equal(d.hp, d.maxHp); assert.equal(d.level, (easy[i][1] || 0) + 80); });
  g.settle(); assert.equal(g.actors(g.ws)[0].maxHp, easy[0][0] * 4, 'raised once');
  const copper = r.copper; g.clear();
  assert.equal(r.copper - copper, 1100); assert.equal(g.pills(r), 2);
  assert.equal(r.instanceDaily.counts[XICH], 2);
});

test('difficulty is refused below its level, and for a number that does not exist', () => {
  const g = setup({ role: { level: 25 } });
  for (const bad of [2, 4, 255]) { g.enter(bad); assert.equal(g.ws.place ?? null, null); }
  assert.equal(g.got(674).length, 3); g.enter(1); assert.ok(g.ws.place);
});

test('a clear is remembered and the race panel shows rank and record', () => {
  const g = setup({ players: 2 }), [a, b] = g.wss;
  b.role.dungeonBest = { '101:0': 5 };
  g.enter(0, a);
  assert.deepEqual(read(MAIN, 'kV', g.got(695, a).at(-1)), { id: XICH, best: 0, rank: 0, holder: 'P1', record: 5 });
  g.game.instances.view(a).run.start -= 60000; g.clear(a);
  const race = read(MAIN, 'kV', g.got(695, a).at(-1));
  assert.ok(race.best >= 60); assert.equal(race.rank, 2); assert.equal(race.record, 5);
});

if (NEWER) {
  test('only a beaten dungeon at that level can be trusted; bad orders spend nothing', () => {
    const g = setup(), r = g.r;
    assert.equal(g.order().ok, false); assert.match(g.notices().at(-1), /Cần tự vượt/);
    r.dungeonBest = { '101:1': 40 };
    assert.equal(g.uy(0).phoBan.find(p => p.id === XICH).wonMuc, 1);
    for (const args of [[0], [3], [255], [1, 2], [1, 9], [1, 0, 999], [1, 0, XICH, 1]]) assert.equal(g.order(...args).ok, false, args.join());
    assert.equal(r.dungeonTrust, undefined); assert.equal(r.instanceDaily?.counts[XICH] || 0, 0);
    r.level = 15; assert.equal(g.order(1, 1).ok, false); assert.equal(g.order(1, 0).ok, true);
  });
  test('an order spends the entries of the day, pays half by mail once, also after a relog', () => {
    const g = setup(), r = g.r; r.dungeonBest = { '101:3': 40 };
    const st = g.order(2, 3);
    assert.equal(st.order.id, XICH); assert.equal(st.order.left, 3600);
    assert.deepEqual(st.order.rewards, [{ id: PILL, lo: 2, hi: 2, name: 'Chân Khí Đơn' }]);
    assert.equal(r.instanceDaily.counts[XICH], 2); g.enter(0); assert.equal(g.ws.place ?? null, null);
    assert.equal(g.order().ok, false); assert.equal(g.uy(3).ok, false); assert.equal(r.mail?.list.length || 0, 0);
    const saved = JSON.parse(JSON.stringify(r)); g.ws.role = saved; later(saved);
    assert.equal(g.uy(0).order.left, 0); assert.equal(g.uy(2).ok, false, 'a finished order is claimed, not cancelled');
    const exp = saved.exp; assert.equal(g.uy(3).order, null);
    assert.equal(g.uy(3).ok, false);
    assert.equal(saved.mail.list.length, 1); assert.equal(saved.exp, exp);
    assert.equal(saved.mail.list[0].copper, 1100); assert.deepEqual(saved.mail.list[0].items.map(i => [i.id, i.count]), [[PILL, 2]]);
  });
  test('cancelling gives the entries back on the same day only', () => {
    const g = setup(), r = g.r; r.dungeonBest = { '101:0': 40 };
    g.order(2); assert.equal(g.uy(2).order, null); assert.equal(r.instanceDaily.counts[XICH], 0);
    g.order(1); r.dungeonTrust.day = '2000-1-1'; g.uy(2);
    assert.equal(r.instanceDaily.counts[XICH], 1); assert.equal(g.uy(2).ok, false); assert.equal(r.mail?.list.length || 0, 0);
  });
  test('wrong sizes and unknown operations are protocol errors', () => {
    const g = setup();
    for (const f of [() => {}, w => w.u8(4), w => w.u8(0).u8(0), w => w.u8(1), w => w.u8(1).i32(1)]) assert.throws(() => g.pkt(g.ws, 664, f), /length/);
  });
}
test('every reward item of the catalog exists', () => {
  const { itemDefinitions } = require('../src/gameplay/inventory.cjs');
  for (const d of catalog.dungeons) for (const it of d.reward.items) assert.equal(itemDefinitions.find(x => x.id === it.id)?.name, it.name);
});
