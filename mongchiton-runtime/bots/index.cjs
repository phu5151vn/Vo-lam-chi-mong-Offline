'use strict';
// Bot runner: player-like characters that log in over the normal portal + WebSocket, hunt on maps that
// suit their level and come and go on a daily rhythm. See bots/README.md.
//
// Must run where the game server sees it as loopback (same host or network namespace): the admin API
// it uses for upkeep only answers loopback, and the portal only trusts X-Real-IP from loopback.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { HttpApi, gameLogin } = require('./client.cjs');
const { Admin } = require('./admin.cjs');
const { Bot } = require('./bot.cjs');
const { randomName } = require('./data.cjs');

const env = process.env;
const BASE = env.BOTS_SERVER || 'http://127.0.0.1:3100';
const WS_URL = BASE.replace(/^http/, 'ws') + '/ws';
const COUNT = Math.max(0, Number(env.BOTS_COUNT ?? 12));
const STATE = env.BOTS_STATE || path.join(__dirname, '../server/storage/bots.json');
const GUILD = env.BOTS_GUILD ?? 'Bot';          // every bot joins this guild, so players can tell; '' = none
const LEVEL_MIN = Number(env.BOTS_LEVEL_MIN || 10), LEVEL_MAX = Number(env.BOTS_LEVEL_MAX || 70);
if (!env.ADMIN_TOKEN) { console.error('[bots] ADMIN_TOKEN is required'); process.exit(1); }
const admin = new Admin(BASE, env.ADMIN_TOKEN);

const HP_POTION = 900001, MP_POTION = 900002;   // what auto-hunt's supply step drinks (gameplay.cjs supply)
const sleep = ms => new Promise(r => setTimeout(r, ms));
const between = (a, b) => a + Math.random() * (b - a);
const log = (...a) => console.log(new Date().toISOString().slice(11, 19), '[bots]', ...a);

let state = fs.existsSync(STATE) ? JSON.parse(fs.readFileSync(STATE, 'utf8')) : { bots: [] };
function persist() {
  fs.mkdirSync(path.dirname(STATE), { recursive: true });
  fs.writeFileSync(STATE + '.tmp', JSON.stringify(state, null, 1), { mode: 0o600 });
  fs.renameSync(STATE + '.tmp', STATE);
}

// A new account + character through the same endpoints as /dang-ky/ and the portal's role screen.
async function provision(i) {
  const account = 'bot_' + crypto.randomBytes(4).toString('hex');
  const password = crypto.randomBytes(18).toString('base64url');
  const api = new HttpApi(BASE, `bot-${account}`);
  await api.call('/lapi/register', { account, password });
  const { token } = await gameLogin(api, account, password);
  let role;
  for (let tries = 0; !role && tries < 10; tries++) {
    const name = randomName();
    try {
      ({ role } = await api.call('/api/role/create', {
        token, name, party: 1 + Math.floor(Math.random() * 4), head: 10 + Math.floor(Math.random() * 30), sex: Math.random() < 0.5 ? 0 : 1,
      }));
    } catch (e) { if (tries === 9) throw e; }
  }
  const level = Math.round(LEVEL_MIN + Math.pow(Math.random(), 1.4) * (LEVEL_MAX - LEVEL_MIN));
  const record = { account, password, roleId: role.id, name: role.name, startLevel: level, created: new Date().toISOString() };
  await admin.act(role.id, 'basic', { level, gold: 500, copper: 20000 + level * 2000 });
  log(`created #${i} ${role.name} (role ${role.id}, level ${level})`);
  return record;
}

// Between sessions, while the character is offline: spend free points, learn the sect's skills for the
// level reached, top up potions and travel money, keep the guild marker.
async function upkeep(rec) {
  const r = await admin.role(rec.roleId);
  if (r.free > 0) {
    const p = r.points || [0, 0, 0, 0], f = r.free, a = Math.floor(f * 0.5), d = Math.floor(f * 0.2), c = Math.floor(f * 0.1);
    await admin.try(rec.roleId, 'points', { points: [p[0] + a, p[1] + d, p[2] + c, p[3] + f - a - d - c] });
  }
  const skillLevel = Math.max(1, Math.min(10, Math.ceil(r.level / 10)));
  if (rec.skillLevel !== skillLevel) { await admin.try(rec.roleId, 'skills', { group: 'all', level: skillLevel }); rec.skillLevel = skillLevel; }
  for (const id of [HP_POTION, MP_POTION]) {
    const have = (r.bag || []).filter(it => it.id === id).reduce((n, it) => n + (it.count || 0), 0);
    if (have < 40) await admin.try(rec.roleId, 'item-add', { itemId: id, count: 150 });
  }
  // Gear like a player who keeps up: the sect's tier set for the level reached (admin `gear-set`, the
  // publisher's tier-N pieces). Admin-set levels would otherwise send bots out with no gear at all.
  const tier = [100, 80, 60, 40, 20].find(t => r.level >= t) || 1;
  if (rec.gearTier !== tier) { const res = await admin.try(rec.roleId, 'gear-set', { set: `tier-${tier}` }); if (!res.error) rec.gearTier = tier; }
  if ((r.gold || 0) < 20) await admin.try(rec.roleId, 'basic', { gold: 500 });
  if (GUILD && !r.guild) {
    const leader = state.bots.find(b => b.guildLeader);
    if (!leader) {
      const res = await admin.try(rec.roleId, 'guild', { mode: 'create', name: GUILD, notice: 'Nhân vật tự động (bot) của máy chủ.' });
      if (!res.error) rec.guildLeader = true; else log(`guild create: ${res.error}`);
    } else await admin.try(rec.roleId, 'guild', { mode: 'join', guildId: leader.roleId });
  }
  persist();
}

// Share of bots online by hour (server local time): quiet at night, busy at lunch and in the evening.
const ONLINE = [.35, .25, .15, .1, .1, .1, .15, .25, .35, .45, .5, .6, .65, .55, .5, .5, .55, .6, .75, .85, .9, .9, .8, .55];
const onlineShare = () => env.BOTS_ALWAYS_ON === '1' ? 1 : ONLINE[new Date().getHours()];

// Bots play only while a real player is online (BOTS_WITHOUT_PLAYERS=1: always). The admin API lists the
// online role ids every 30 s; with no human for BOTS_IDLE_MIN minutes (default 5) the bots log out, and
// when one comes back they log in again, spread over the next minutes.
const IDLE_MS = Number(env.BOTS_IDLE_MIN || 5) * 60000;
let humanSeenAt = 0;
async function watchHumans() {
  while (!stopping) {
    try { const { ids } = await admin.call('online'); if (ids.some(id => !botIdSet.has(id))) humanSeenAt = Date.now(); }
    catch (e) { log(`online check: ${e.message}`); }
    await sleep(30000);
  }
}
const humansAround = () => env.BOTS_WITHOUT_PLAYERS === '1' || Date.now() - humanSeenAt < IDLE_MS;

let stopping = false;
const bots = [];
async function life(rec) {
  const bot = new Bot({ record: rec, api: new HttpApi(BASE, `bot-${rec.account}`), wsUrl: WS_URL, admin, log: m => log(rec.name, m), botIds: botIdSet, wanted: humansAround });
  bots.push(bot);
  await sleep(between(1000, 1000 * Number(env.BOTS_START_SPREAD_S || 180)));  // don't all log in at once
  while (!stopping) {
    if (!humansAround()) { await sleep(between(20, 90) * 1000); continue; }
    if (Math.random() > onlineShare()) { await sleep(between(10, 40) * 60000); continue; }
    try {
      await upkeep(rec);
      const minutes = between(35, 150);
      log(`${rec.name} online for ${Math.round(minutes)} min`);
      await bot.play(minutes * 60000);
      log(`${rec.name} offline`);
    } catch (e) {
      log(`${rec.name}: ${e.message}`);
      bot.sock?.close();
      await sleep(between(2, 5) * 60000);
      continue;
    }
    await sleep(between(10, 60) * 60000 * (1.2 - onlineShare()));
  }
}

const botIdSet = new Set();
async function main() {
  // Wait for the game server (the container may start before it listens).
  for (let i = 0; ; i++) {
    try { await admin.call('me'); break; } catch (e) { if (i > 60) throw e; await sleep(5000); }
  }
  for (let i = state.bots.length; i < COUNT; i++) {
    try { state.bots.push(await provision(i)); persist(); }
    catch (e) { log(`provision #${i}: ${e.message}`); break; }
  }
  const active = state.bots.slice(0, COUNT);
  for (const b of state.bots) botIdSet.add(b.roleId);
  log(`${active.length} bots (state ${STATE})`);
  watchHumans();
  await Promise.all(active.map(life));
}
for (const sig of ['SIGTERM', 'SIGINT']) process.on(sig, () => {
  stopping = true;
  for (const b of bots) { b.stopped = true; b.sock?.close(); }
  setTimeout(() => process.exit(0), 500);
});
main().catch(e => { console.error('[bots]', e); process.exit(1); });
