'use strict';
// The server's own map data, loaded the same way app.cjs does, so a bot's paths and hunting spots match
// what the server checks: collision grids (map/collision.cjs) and monster spawns (gameplay/monsters.cjs).
const path = require('node:path');
const fs = require('node:fs');
const ROOT = path.join(__dirname, '..');
const { loadScenes } = require('../server/src/world/scene-layers.cjs');
const { CollisionMaps } = require('../server/src/map/collision.cjs');
const monsters = require('../server/src/gameplay/monsters.cjs');
const worldScenes = require('../resolved-data/world.json').scenes;

const layer = path.join(ROOT, 'resolved-data/scene-29ee050459b0'), mapLayer = path.join(ROOT, 'resolved-data/map-29ee050459b0');
const { scenes } = loadScenes(path.join(ROOT, 'resolved-data/scene'), fs.existsSync(layer) ? [layer] : []);
const collision = new CollisionMaps(scenes, path.join(ROOT, 'resolved-data/map'), fs.existsSync(mapLayer) ? [mapLayer] : []);

// Open-world hunting maps: world.json info.monst "Cấp a-b", entry level levelLimit.
const grounds = worldScenes.flatMap(s => {
  const m = /(\d+)\s*-\s*(\d+)/.exec(String(s.info?.monst || ''));
  const id = Number(s.id);
  if (!m || s.isFuben === true || s.isFuben === 'True' || !collision.maps.get(id)) return [];
  return [{ id, name: s.name, min: +m[1], max: +m[2], entry: Number(s.levelLimit) || 0 }];
});

// Maps whose monsters suit `level`: the best few at or a little above it, so bots spread out.
function huntingGrounds(level) {
  const ok = grounds.filter(g => g.entry <= level && g.min <= level);
  ok.sort((a, b) => b.min - a.min);
  return ok.slice(0, 2).length ? ok.slice(0, 2) : grounds.filter(g => g.entry <= level).slice(0, 1);
}

const spawnCache = new Map();
function spawnsIn(scene) {
  if (!spawnCache.has(scene)) spawnCache.set(scene, monsters.spawns(scene, collision.maps.get(scene)));
  return spawnCache.get(scene);
}

const DX = [-1, 0, 1, 1, 1, 0, -1, -1], DY = [-1, -1, -1, 0, 1, 1, 1, 0]; // wire directions 0..7

// A* on the scene grid with the server's canStep (8 directions, no corner cutting). Returns directions.
function findPath(scene, from, to, limit = 40000) {
  const g = collision.maps.get(scene);
  if (!g || g.solid(to.x, to.y)) return null;
  const key = (x, y) => y * g.w + x, start = key(from.x, from.y), goal = key(to.x, to.y);
  const came = new Map([[start, -1]]), cost = new Map([[start, 0]]);
  const h = (x, y) => Math.max(Math.abs(x - to.x), Math.abs(y - to.y));
  const open = [[h(from.x, from.y), start]];
  for (let n = 0; open.length && n < limit; n++) {
    let bi = 0;
    for (let i = 1; i < open.length; i++) if (open[i][0] < open[bi][0]) bi = i;
    const [, cur] = open[bi]; open[bi] = open[open.length - 1]; open.pop();
    if (cur === goal) break;
    const cx = cur % g.w, cy = (cur - cx) / g.w, c = cost.get(cur);
    for (let d = 0; d < 8; d++) {
      const nx = cx + DX[d], ny = cy + DY[d];
      if (!g.canStep(cx, cy, nx, ny)) continue;
      const k = key(nx, ny), nc = c + 1;
      if (cost.has(k) && cost.get(k) <= nc) continue;
      cost.set(k, nc); came.set(k, d);
      open.push([nc + h(nx, ny), k]);
    }
  }
  if (!came.has(goal)) return null;
  const dirs = [];
  for (let k = goal; k !== start;) {
    const d = came.get(k); dirs.push(d);
    const x = k % g.w, y = (k - x) / g.w;
    k = key(x - DX[d], y - DY[d]);
  }
  return dirs.reverse();
}

// A walkable tile next to a monster of a fitting level, reachable from `from`.
function huntingSpot(scene, level, from, rand = Math.random) {
  const g = collision.maps.get(scene);
  if (!g) return null;
  let rows = spawnsIn(scene).filter(m => m.level >= level - 12 && m.level <= level + 3);
  if (!rows.length) rows = spawnsIn(scene);
  for (let tries = 0; tries < 8 && rows.length; tries++) {
    const m = rows[Math.floor(rand() * rows.length)];
    for (let r = 1; r <= 3; r++) for (let dx = -r; dx <= r; dx++) for (let dy = -r; dy <= r; dy++) {
      const x = m.x + dx, y = m.y + dy;
      if (g.solid(x, y)) continue;
      const route = findPath(scene, from, { x, y });
      if (route) return { x, y, route, monster: m };
    }
  }
  return null;
}

module.exports = { scenes, collision, grounds, huntingGrounds, huntingSpot, findPath, DX, DY };
