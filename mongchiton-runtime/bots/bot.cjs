'use strict';
// One bot's play session over the wire, doing what a player does: enter the world, travel to a map that
// suits its level, walk to a monster pack, run the game's own auto-hunt (auto.cjs, C1120/C1121), revive
// after a death, move to another pack now and then and say a line in scene chat.
const { GameSocket, gameLogin, str, i32, u8 } = require('./client.cjs');
const world = require('./world.cjs');
const { CHAT } = require('./data.cjs');

const sleep = ms => new Promise(r => setTimeout(r, ms));
const between = (a, b) => a + Math.random() * (b - a);
const MS_PER_TILE = 230; // close to a walking player at the base speed (movementSpeed 150)

// C1120 auto config, written from the server's own field list (auto.cjs) so the order cannot drift.
// Drinks potions, picks up money, drugs, task items and gear, uses every attack skill, hunts within
// 12 tiles of where it starts, for 4 hours.
const auto = require('../server/src/gameplay/auto.cjs');
function autoConfig() {
  const c = { ...auto.defaults(),
    isSupplyHP: 1, hpCount: 60, isSupplyMP: 1, mpCount: 40,
    isAutoPickUpEquip: 1, isAutoPickUpTask: 1, isAutoPickUpDrug: 1, isAutoPickUpMoney: 1,
    afkRangeCount: 12, afkTime: 240, isHideBoss: 1, isAutoUseAllSKill: 1 };
  const b = Buffer.alloc(auto.configSize);
  let o = 0;
  for (const [name, type] of auto.fields) {
    if (type === 'i32') { b.writeInt32BE(c[name] || 0, o); o += 4; } else b[o++] = c[name] || 0;
  }
  auto.readConfig(b);   // the server's validation: throws here rather than on the wire
  return b;
}
const AUTO_CONFIG = autoConfig();

class Bot {
  constructor({ record, api, wsUrl, admin, log, botIds, wanted }) {
    Object.assign(this, { record, api, wsUrl, admin, log, botIds });
    this.sock = null; this.pos = null; this.scene = 0; this.stopped = false;
    this.wanted = wanted || (() => true);   // false: leave the game (no real player online)
    this.humansNear = new Set();
  }
  get id() { return this.record.roleId; }

  async play(durationMs) {
    const until = Date.now() + durationMs;
    const { token } = await gameLogin(this.api, this.record.account, this.record.password);
    const sock = this.sock = new GameSocket(this.wsUrl);
    this.stopped = false;
    sock.on('packet', (id, b) => this.onPacket(id, b));
    sock.on('close', (code, why) => { if (!this.stopped) this.log(`closed ${code} ${why}`); });
    const entered = sock.wait(102, () => true, 15000);
    await sock.open(token, this.id);
    if (!(await this.ready(await entered))) throw Error('no scene');
    try {
      await this.goHunting();
      while (sock.alive && Date.now() < until && this.wanted()) {
        await sleep(between(20000, 40000));
        if (!sock.alive || !this.wanted()) break;
        if (this.dead) { await this.revive(); continue; }
        if (Math.random() < 0.06 && this.humansNear.size) this.say();
        if (!this.hunting) await this.goHunting();
        else if (Math.random() < 0.04) { this.autoStop(); await sleep(between(2000, 6000)); await this.goHunting(true); }
      }
    } finally {
      this.stopped = true;
      sock.close();
    }
  }

  onPacket(id, b) {
    if (id === 102) { this.scene = b.readInt32BE(0); this.pos = { x: b.readInt16BE(4), y: b.readInt16BE(6) }; this.humansNear.clear(); }
    // Own position: S107 reposition (u32 id, i16 x, i16 y) and moves the server makes during auto-hunt.
    else if ((id === 107 || id === 106) && b.readUInt32BE(0) === this.id) this.pos = { x: b.readInt16BE(4), y: b.readInt16BE(6) };
    else if (id === 103 && b.length > 7) {
      // AOI enter: u16 count, then u32 id, u8 kind (1 = player). Only humans make chat worth sending.
      const who = b.readUInt32BE(2), kind = b[6];
      if (kind === 1 && who !== this.id && !this.botIds.has(who) && who < 1e7) this.humansNear.add(who);
    } else if (id === 104 && b.length >= 6) this.humansNear.delete(b.readUInt32BE(2));
    else if (id === 1131) this.hunting = b[0] === 1;
    else if (id === 112 && process.env.BOTS_DEBUG === '1') this.log(`notice: ${b.toString('utf8', 3, 3 + b.readUInt16BE(1))}`);
    else if (id === 0x32d) { this.dead = true; this.hunting = false; }
  }

  // C2 ready for the scene the server put us in (S102), then a short "loading" pause like a browser.
  async ready(enter) {
    if (!enter) return false;
    await sleep(between(1500, 4000));
    this.sock.send(2, i32(enter.readInt32BE(0)));
    await sleep(500);
    return true;
  }

  async travel(scene) {
    if (process.env.BOTS_DEBUG === '1') this.log(`travel ${this.scene} -> ${scene}`);
    const entered = this.sock.wait(102, b => b.readInt32BE(0) === scene, 15000);
    this.sock.send(2041, i32(scene));     // world travel (1 tpoint), the map panel's "bay"
    return this.ready(await entered);
  }

  async goHunting(sameMap = false) {
    const role = await this.admin.role(this.id);
    const level = role.level || 1;
    let scene = this.scene;
    if (!sameMap) {
      // Mostly the best map for the level, sometimes the one below it (or staying on it), so bots spread out.
      const grounds = world.huntingGrounds(level);
      const g = Math.random() < 0.7 ? grounds[0] : grounds[grounds.length - 1];
      const stay = grounds.some(x => x.id === scene) && Math.random() < 0.3;
      if (g && g.id !== scene && !stay) {
        if (!(await this.travel(g.id))) return;
        scene = g.id;
      }
    }
    if (!world.collision.maps.get(scene)) return;
    // The server's own idea of where we stand (auto-hunt moves us without telling this socket).
    const now = await this.admin.role(this.id);
    const from = { x: now.x, y: now.y };
    const spot = world.huntingSpot(scene, level, from);
    if (spot) await this.walk(spot.route, from);
    this.sock.send(1120, AUTO_CONFIG);
    await sleep(300);
    this.sock.send(1121, u8(1));
    const on = await this.sock.wait(1131, () => true, 5000);
    this.hunting = !!on && on[0] === 1;
  }

  // C10061 walk: i16 x, i16 y (start), u8 n, n 4-bit directions, u8 flag (0; the client's sendRouteChunk). Sent in legs, paced like real walking.
  async walk(route, from) {
    let x = from.x, y = from.y;
    for (let i = 0; i < route.length && this.sock.alive && !this.dead;) {
      const leg = route.slice(i, i + Math.floor(between(6, 14)));
      const body = Buffer.alloc(6 + Math.ceil(leg.length / 2));
      body.writeInt16BE(x, 0); body.writeInt16BE(y, 2); body[4] = leg.length;
      leg.forEach((d, k) => { body[5 + (k >> 1)] |= k % 2 ? d : d << 4; });
      this.sock.send(10061, body);
      for (const d of leg) { x += world.DX[d]; y += world.DY[d]; }
      this.pos = { x, y };
      i += leg.length;
      await sleep(leg.length * MS_PER_TILE);
    }
  }

  autoStop() { this.sock.send(1121, u8(0)); this.hunting = false; }

  // C801: 0 = revive here, 1 = town. In place is free only under level 30 (death.cjs); above that it
  // needs a Hoa Hồng Đỏ, so a bot goes back to town like a player would and flies out again.
  async revive() {
    await sleep(between(3000, 9000));
    const level = (await this.admin.role(this.id)).level || 1;
    const town = level >= 30;
    const entered = town ? this.sock.wait(102, () => true, 15000) : null;
    this.sock.send(801, u8(town ? 1 : 0));
    this.dead = false;
    if (town) { await this.ready(await entered); await sleep(between(5000, 20000)); }
    else await sleep(2000);
    await this.goHunting(!town);
  }

  say() {
    const line = CHAT[Math.floor(Math.random() * CHAT.length)];
    this.sock.send(4, Buffer.concat([u8(0), str(line)]));
  }
}
module.exports = { Bot, AUTO_CONFIG };
