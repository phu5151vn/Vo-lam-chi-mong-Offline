// The real gameplay factory in process, over a stub send(): no port, no state file.
const fs = require('node:fs'), path = require('node:path');
const ROOT = path.join(__dirname, '../../src/'), DATA = path.join(__dirname, '../../../resolved-data/');
const { World } = require(ROOT + 'world/world.cjs');
const { Writer, validate } = require(ROOT + 'network/codec.cjs');
const { CollisionMaps } = require(ROOT + 'map/collision.cjs');

function boot({ scene = 20001, x = 90, y = 94, players = 1, role = {}, opts = {}, maps = [20001, 20002, 20003] } = {}) {
  const scenes = new Map(maps.map(id => [id, JSON.parse(fs.readFileSync(DATA + `scene/${id}.json`))]));
  const collision = new CollisionMaps(scenes, DATA + 'map', []);
  const packets = [], clients = new Set(), roles = [], saves = { n: 0 };
  let game;
  const send = (peer, id, fn = () => {}) => {
    if (peer.readyState !== 1) return;
    const w = new Writer(); fn(w); packets.push({ to: peer.role?.id, id, b: w.bytes() });
  };
  const world = new World({
    enter: (peer, e) => { send(peer, 103, w => { w.u16(1); e.write(w); }); game.effects.snapshot(peer, e); },
    leave: (peer, e) => send(peer, 104, w => w.u16(1).u32(e.id)),
  });
  game = require(ROOT + 'gameplay/gameplay.cjs')({ send, clients, save: () => { saves.n++; }, world, collision, scenes,
    roles: () => roles, transfer: () => false, landing: () => ({ x, y }), ...opts });
  const wss = Array.from({ length: players }, (_, i) => {
    const r = { id: 100001 + i, account: 'a' + i, name: 'P' + i, party: 1, sex: 1, body: 158, head: 10, level: 100, exp: 0,
      scene, x: x + i, y, known: {}, ...structuredClone(role) };
    roles.push(r);
    const ws = { ready: true, readyState: 1, role: r, emit() {}, close() { this.readyState = 3; } };
    clients.add(ws); game.init(r); game.dummy(ws);
    ws.entity = { id: r.id, scene, x: r.x, y: r.y, peer: ws, write: w => w.u32(r.id) };
    world.add(ws.entity);
    return ws;
  });
  // Sends one client packet through the size table and the real dispatcher.
  const pkt = (ws, id, fn = () => {}) => { const w = new Writer(); fn(w); const b = w.bytes(); validate(id, b); return game.handle(ws, id, b); };
  const got = (id, ws = wss[0]) => packets.filter(p => p.id === id && p.to === ws.role.id).map(p => p.b);
  const notices = (ws = wss[0]) => got(112, ws).map(b => b.toString('utf8', 3));
  return { game, collision, world, wss, ws: wss[0], packets, clients, roles, saves, pkt, got, notices, clear: () => { packets.length = 0; } };
}
module.exports = { boot };
