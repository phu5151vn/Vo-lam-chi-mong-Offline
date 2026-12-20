// Bot runner (bots/): map choice, paths and the auto-hunt config it sends. Pure, no server spawn.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const world = require('../../bots/world.cjs');
const { AUTO_CONFIG } = require('../../bots/bot.cjs');
const auto = require('../src/gameplay/auto.cjs');

test('hunting grounds: open-world maps with a monster range, never above the entry level', () => {
  assert.ok(world.grounds.length >= 10, 'hunting maps found in world.json');
  assert.ok(world.grounds.every(g => g.min <= g.max && world.collision.maps.get(g.id)));
  for (const level of [1, 5, 15, 25, 45, 70, 99]) {
    const list = world.huntingGrounds(level);
    assert.ok(list.length >= 1, `a map for level ${level}`);
    assert.ok(list.every(g => g.entry <= level), `level ${level} may enter`);
  }
  assert.deepEqual(world.huntingGrounds(25).map(g => g.id).slice(0, 1), [20004]); // Ngưu Gia Thôn 22-28
});

test('paths only take steps the server accepts and end on the goal', () => {
  const scene = 20004, from = { x: 0, y: 0 };
  const grid = world.collision.maps.get(scene);
  // Start on any walkable tile, then aim at a hunting spot.
  outer: for (let y = 0; y < grid.h; y++) for (let x = 0; x < grid.w; x++) if (!grid.solid(x, y)) { from.x = x; from.y = y; break outer; }
  const spot = world.huntingSpot(scene, 25, from, () => 0.5);
  assert.ok(spot, 'a reachable spot near a monster');
  let { x, y } = from;
  for (const d of spot.route) {
    const nx = x + world.DX[d], ny = y + world.DY[d];
    assert.ok(grid.canStep(x, y, nx, ny), `step ${x},${y} -> ${nx},${ny}`);
    x = nx; y = ny;
  }
  assert.deepEqual({ x, y }, { x: spot.x, y: spot.y });
});

test('the C1120 auto config passes the server validation and turns on what bots need', () => {
  assert.equal(AUTO_CONFIG.length, auto.configSize);
  const c = auto.readConfig(AUTO_CONFIG);
  assert.equal(c.isSupplyHP, 1);
  assert.equal(c.isAutoPickUpMoney, 1);
  assert.equal(c.isAutoUseAllSKill, 1);
});
