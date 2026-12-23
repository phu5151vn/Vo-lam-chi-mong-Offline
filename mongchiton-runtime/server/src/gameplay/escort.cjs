// Vận tiêu (escort runs), alone or as a guild. Both client builds. Plugin `partytask`, readers in chunk-XNBLGO5T.js.
//   C 1040 Carts u8 kind (1 own, 2 guild)          C 1041 Accept u8 kind, i32 cart, i32 scene
//   C 1042 InviteAnswer u8                         C 1043 Switch u8 (1 leave the own run for the guild's)
//   C 1044 Reward -                                C 1045 Deliver i32 item chosen
//   C 1046 Cancel -                                C 1047 UpgradeInfo -
//   C 1048 Rename i32 cart, str name               C 1049 Upgrade -
//   S 1060 Carts   1061 Invite   1062 Confirm   1063 State   1064 Teleport   1065 Reward   1066 Bar   1067 UpgradeInfo
//   S 1068 Cart (marker on the map)   1069 Result u8 op, u8 ok
// The client adds the rows of Hàn Nã Sơn (1643) and of the receiving NPC to their menus itself, from S1063; until it has
// one S1063 every page of the plugin, the guild flags too, stays shut.
// The run is `role.escort.run` of the owner; guild members hold a small run that points to it. The cart is an entity of
// kind 4 in the world only: the client draws its name and bar and cannot aim at it. It walks after its owner along the
// ground, passes a portal with him and stops when he is too far. Bandits are ordinary monsters that strike the cart
// while no player holds them. Players who may rob it get it as kind 3 and hit it with C200/C6, caught here.
// docs/PROTOCOL-ESCORT.md; numbers: data/escort.json.
const rules = require('../../data/escort.json');
const { requiredExp } = require('./progression.cjs');
const { active } = require('./item-buffs.cjs');
const { rewards } = require('./monsters.cjs');
const { NAME } = require('./guild.cjs');
const { writeAttack } = require('../combat/attack-packet.cjs');

const C = { CARTS: 1040, ACCEPT: 1041, INVITE: 1042, SWITCH: 1043, REWARD: 1044, DELIVER: 1045, CANCEL: 1046, UP_INFO: 1047, RENAME: 1048, UPGRADE: 1049 };
const S = { CARTS: 1060, INVITE: 1061, CONFIRM: 1062, STATE: 1063, TELEPORT: 1064, REWARD: 1065, BAR: 1066, UP_INFO: 1067, CART: 1068, RESULT: 1069 };
const OP = { ACCEPT: 1, DELIVER: 2, CANCEL: 3, RENAME: 4, UPGRADE: 5 };
const packets = { ...C, ...S, sizes: { [C.CARTS]: 1, [C.ACCEPT]: 9, [C.INVITE]: 1, [C.SWITCH]: 1, [C.REWARD]: 0, [C.DELIVER]: 4, [C.CANCEL]: 0, [C.UP_INFO]: 0, [C.UPGRADE]: 0 } };
const SELF = 1, GUILD = 2, RUNNING = 10, FAILED = 13;
const CARTS = new Map(rules.carts.map(c => [c.id, c])), DEST = new Map(rules.destinations.map(d => [d.scene, d]));
const CART_ID = 1_791_000_000, BANDIT_ID = 1_793_000_000, VLL = 80000, COPPER = '-1';
const STEP_PX = 25, HIT_LAND_MS = 600;
const DIRS = [[-1, -1], [0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0]];      // the client's order, NW first
const dist = (a, b) => Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y));
const dayOf = t => new Date(t + 7 * 3600000).toISOString().slice(0, 10);

function init(r, t = Date.now()) {
  const e = r.escort && typeof r.escort === 'object' ? r.escort : (r.escort = {});
  if (e.day !== dayOf(t)) Object.assign(e, { day: dayOf(t), self: 0, guild: 0, robs: 0 });
  if (e.run && !CARTS.has(e.run.cart)) e.run = null;
  return e;
}
// The way from `a` to within `reach` tiles of `b` as [[x, y], ...], or null.
function route(grid, a, b, reach) {
  if (!grid || grid.solid(a.x, a.y)) return null;
  const w = grid.w, from = new Int32Array(w * grid.h).fill(-2), queue = [[a.x, a.y]];
  from[a.y * w + a.x] = -1;
  for (let i = 0; i < queue.length; i++) {
    const [x, y] = queue[i];
    if (Math.max(Math.abs(x - b.x), Math.abs(y - b.y)) <= reach) {
      const out = [];
      for (let k = y * w + x; from[k] !== -1; k = from[k]) out.push([k % w, Math.floor(k / w)]);
      return out.reverse();
    }
    for (const [dx, dy] of DIRS) {
      const nx = x + dx, ny = y + dy, k = ny * w + nx;
      if (from[k] === -2 && grid.canStep(x, y, nx, ny)) { from[k] = y * w + x; queue.push([nx, ny]); }
    }
  }
  return null;
}
const TEMPLATES = (() => {
  const seen = new Map();
  for (const row of Object.values(require('../../../resolved-data/original-monsters.json').scenes).flat())
    if (row.cfgId && row.model > 0 && row.level >= rules.bandits.minLevel && row.maxHp >= 100 && row.maxHp <= 5000 && !seen.has(row.cfgId)) seen.set(row.cfgId, row);
  return [...seen.values()].sort((a, b) => a.level - b.level);
})();

module.exports = function createEscort({ send, save = () => {}, notice, clients, roles, online, world, scenes, collision, dummies, transfer, guild, grant, reward,
  effects, pvp, skills = new Map(), defs = new Map(), currentHp, refresh = () => {}, onZhenqi = () => {}, now = () => Date.now(), random = Math.random }) {
  const carts = new Map();                                // owner id -> live cart { ws, run, entity, path, ... }
  const invites = new Map();                              // role id -> { lead, until }
  const jumps = [], hits = [];
  let nextCart = 0, nextBandit = 0;

  const role = id => roles().find(r => r.id === id);
  const peer = id => [...clients].find(ws => ws.ready && ws.role?.id === id);
  const npcOf = (scene, id) => scenes.get(scene)?.npcs?.find(n => n.id === id);
  const at = (ws, scene, id, reach) => { const n = npcOf(scene, id); return !!n && ws.role.scene === scene && !ws.place && dist(ws.role, n) <= reach; };
  const result = (ws, op, ok, text) => { send(ws, S.RESULT, w => w.u8(op).u8(ok ? 1 : 0)); if (text) notice(ws, text); return true; };
  const gong = (g, r) => guild.member(g, r.id)?.gong || 0;
  function addGong(r, n) {
    const g = guild.own(r), m = g && guild.member(g, r.id);
    if (!m) return;
    m.gong = Math.max(0, (m.gong || 0) + n);
    m.tokenGong = m.gong - Math.floor((m.copper || 0) / 300000);
  }
  const cartLevel = g => Math.max(rules.guildCart, Math.min(CARTS.size, g?.cart | 0));
  const nick = (g, c) => g?.cartNames?.[c.id] || c.name;
  const vllOf = r => active(r, VLL, now());
  const goods = (w, list) => { w.u8(list.length); for (const [id, n] of list) w.i32(id).i32(n).str(defs.get(id)?.name || '').i32(defs.get(id)?.icon || 0); };
  function prize(r, c, kind) {
    const k = kind === GUILD ? rules.guildBonus : 1;
    return { exp: Math.floor(requiredExp(r.level) * c.expPct / 100 * k), copper: Math.floor(r.level * c.copperPerLevel * k), qi: Math.floor(c.qi * k), gong: guild.own(r) ? c.gong : 0, goods: c.goods };
  }
  // Why this role cannot take the cart, '' when it can. The deposit is asked for at accept(): the client greys a cart
  // that is not enabled without a word.
  function refusal(r, c) {
    const g = guild.own(r);
    if (r.level < Math.max(rules.level, c.needLevel)) return `Cần đạt cấp ${Math.max(rules.level, c.needLevel)}.`;
    if (c.id > (g ? cartLevel(g) : rules.freeCarts)) return 'Bang hội chưa nâng cấp đến Tiêu Xa này.';
    if (c.needGong > (g ? gong(g, r) : 0)) return `Cần ${c.needGong} điểm cống hiến cá nhân.`;
    return '';
  }
  const leads = r => { const g = guild.own(r); return !!g && guild.member(g, r.id)?.rank === 1; };
  const left = (r, kind) => { const e = init(r, now()); return Math.max(0, kind === GUILD ? rules.guildRuns - e.guild : rules.selfRuns - e.self); };
  // The run the cart belongs to: the own one, or that of the guild leader who took it.
  function leadRun(r) { const run = r.escort?.run; return !run ? null : run.lead ? role(run.lead)?.escort?.run : run; }
  function arrived(r) {
    const run = r.escort?.run;
    if (!run || run.status !== RUNNING) return false;
    if (run.ready) return true;
    const d = DEST.get(run.dest), n = d && npcOf(d.scene, d.npc), cart = leadRun(r);
    return !!n && cart?.id === run.id && cart.status === RUNNING && cart.scene === d.scene && dist(cart, n) <= rules.deliverNear;
  }

  function writeNpc(w, scene, id) {
    const n = npcOf(scene, id);
    w.i32(id).str(n?.name || '').i32(scene).str(scenes.get(scene)?.name || '').i16(n?.x || 0).i16(n?.y || 0);
  }
  function state(ws) {
    const r = ws.role, e = init(r, now()), run = e.run, d = run && DEST.get(run.dest);
    send(ws, S.STATE, w => {
      w.u8(run?.kind || 0).u8(run?.status || 0).i32(d?.npc || 0).i32(d?.scene || 0).i32(run ? Math.max(0, Math.ceil((run.until - now()) / 1000)) : 0)
        .u8(!run && r.level >= rules.level && left(r, SELF) ? 1 : 0).u8(!run && r.level >= rules.level && leads(r) && left(r, GUILD) ? 1 : 0)
        .i32(run?.cart || 0).u8(arrived(r) ? 1 : 0).u8(run && !run.lead ? 1 : 0);
      if (d) writeNpc(w, d.scene, d.npc); else w.i32(0).str('').i32(0).str('').i16(0).i16(0);
      writeNpc(w, rules.accept.scene, rules.accept.npc);
    });
  }
  const key = r => { const run = r.escort?.run; return [run?.id, run?.status, arrived(r), r.level >= rules.level, leads(r), left(r, SELF), left(r, GUILD)].join(); };
  function bar(ws, run) {
    const lead = leadRun(ws.role) || run;
    if (run.status === FAILED) return send(ws, S.BAR, w => w.u8(2));
    if (!lead.away || run.lead) return send(ws, S.BAR, w => w.u8(1));
    send(ws, S.BAR, w => w.u8(0).u16(rules.awayMinutes).u16(rules.range).i16(lead.x).i16(lead.y).i32(lead.scene).i32(Math.max(0, Math.ceil((lead.away + rules.awayMinutes * 60000 - now()) / 1000))));
  }
  const crew = run => [run.owner, ...(run.members || [])].map(peer).filter(ws => ws?.role.escort?.run?.id === run.id);
  function marker(ws, run, cart = carts.get(run.owner)) {
    if (!cart || run.status !== RUNNING) return send(ws, S.CART, w => w.u8(0));
    send(ws, S.CART, w => w.u8(1).u32(cart.entity.id).i32(run.scene).str(run.name).str(run.ownerName).i16(run.x).i16(run.y));
  }

  function list(ws, kind) {
    if (kind !== SELF && kind !== GUILD) kind = SELF;
    const r = ws.role, g = guild.own(r), rows = rules.carts;
    send(ws, S.CARTS, w => {
      w.u8(kind).u8(rows.length);
      for (const c of rows) {
        const p = prize(r, c, kind), ok = !refusal(r, c) && (kind === SELF || leads(r));
        w.u8(ok ? 1 : 0).i32(c.id).str(nick(g, c)).i32(c.hp).i32(c.recover).i32(c.speed).i32(c.punish).u8(rules.destinations.length);
        for (const d of rules.destinations) w.i32(d.scene).u16(d.level).str(scenes.get(d.scene)?.name || '');
        w.u16(Math.max(rules.level, c.needLevel)).f64(c.deposit).i32(c.needGong).i32(p.gong).f64(p.exp).i32(p.qi).f64(p.copper); goods(w, p.goods);
      }
      w.u8(left(r, kind)).u8(vllOf(r) ? 1 : 0);
    });
  }
  function upgrades(ws) {
    const g = guild.own(ws.role), level = g ? cartLevel(g) : rules.freeCarts;
    send(ws, S.UP_INFO, w => {
      w.u8(rules.carts.length);
      for (const c of rules.carts) {
        w.u8(c.id <= level ? 1 : 0).i32(c.id).str(nick(g, c)).str(c.name).i32(c.hp).i32(c.recover).i32(c.speed).f64(c.upgrade?.[COPPER] || 0);
        goods(w, Object.entries(c.upgrade || {}).filter(([id]) => id !== COPPER).map(([id, n]) => [+id, n]));
      }
    });
  }

  // ---- the cart in the world
  function cartRecord(w, cart, robber) {
    const { run, entity } = cart, c = CARTS.get(run.cart);
    w.u32(entity.id).u8(robber ? 3 : 4).str(run.name).i32(26000 + c.id).i32(c.model).u8(0).u16(c.id)
      .i16(run.x).i16(run.y).u8(0).i32(Math.max(0, run.hp)).i32(c.hp).u8(run.hp <= 0 ? 1 : 0).u8(0).u16(0);
  }
  function place(ws, run) {
    unplace(run.owner);
    const cart = { ws, run, path: [], goal: null, nextStep: 0, pathAt: 0, steps: 0, waves: 0, bandits: new Set(), healAt: now() + 5000, near: null };
    cart.entity = { id: CART_ID + (nextCart++ % 1_000_000), scene: run.scene, x: run.x, y: run.y, write: w => cartRecord(w, cart, false),
      show: p => send(p, 103, w => { w.u16(1); cartRecord(w, cart, mayRob(p, run)); }), hide: p => send(p, 104, w => w.u16(1).u32(cart.entity.id)) };
    carts.set(run.owner, cart);
    world.add(cart.entity);
    for (const p of crew(run)) marker(p, run, cart);
    return cart;
  }
  function unplace(owner) {
    const cart = carts.get(owner);
    if (!cart) return;
    carts.delete(owner);
    for (const d of [...cart.bandits]) dismiss(cart, d);
    world.remove(cart.entity);
  }
  const viewers = cart => world.observers(cart.entity);
  function hurt(cart, attacker, skill, dmg, by) {
    const { run, entity } = cart;
    dmg = Math.min(dmg, run.hp); run.hp -= dmg;
    for (const p of viewers(cart)) {
      send(p, 109, w => writeAttack(w, { attacker, target: entity.id, skill, dmg, hp: run.hp }));
      send(p, 110, w => w.u32(entity.id).i32(run.hp).i32(CARTS.get(run.cart).hp));
    }
    if (run.hp <= 0) {
      for (const p of viewers(cart)) send(p, 111, w => w.u32(entity.id).u32(attacker));
      fail(role(run.owner), by ? `Tiêu Xa đã bị ${by} cướp.` : 'Tiêu Xa đã bị bọn cướp phá hủy.');
    }
  }
  function walk(cart, t) {
    const { ws, run } = cart, r = ws.role, grid = collision.maps.get(run.scene), c = CARTS.get(run.cart);
    if (dist(run, r) <= rules.follow) { cart.path = []; cart.goal = null; return; }
    if (cart.goal && dist(cart.goal, r) > rules.follow + 2 || !cart.path.length) {
      if (t < cart.pathAt) { if (!cart.path.length) return; }
      else { cart.pathAt = t + 500; cart.goal = { x: r.x, y: r.y }; cart.path = route(grid, run, r, rules.follow) || []; }
    }
    if (!cart.path.length || t < cart.nextStep) return;
    const [x, y] = cart.path.shift();
    if (!grid.canStep(run.x, run.y, x, y)) { cart.path = []; return; }
    const dir = DIRS.findIndex(([dx, dy]) => dx === x - run.x && dy === y - run.y), px = STEP_PX * (dir % 2 ? 1 : Math.SQRT2);
    for (const p of viewers(cart)) send(p, 105, w => w.u32(cart.entity.id).u16(c.speed).i16(run.x).i16(run.y).u8(1).u8(dir << 4));
    // On time or a little late the next step is counted from the last one, so the pace is the cart's own.
    cart.nextStep = Math.max(cart.nextStep, t - 100) + Math.round(px * 1000 / c.speed);
    run.x = x; run.y = y; cart.steps++;
    world.move(cart.entity, x, y);
  }
  // ---- bandits
  function ambush(cart, t) {
    const { ws, run } = cart, b = rules.bandits, r = ws.role, actors = dummies.get(run.scene), grid = collision.maps.get(run.scene);
    cart.steps = 0; cart.waves++;
    if (!actors) return;
    const near = [...TEMPLATES].sort((p, q) => Math.abs(p.level - r.level) - Math.abs(q.level - r.level)).slice(0, 3);
    // Tiles a few steps away that can be walked to.
    const seen = new Set([run.y * grid.w + run.x]), ring = [], queue = [[run.x, run.y, 0]];
    for (let i = 0; i < queue.length; i++) {
      const [x, y, n] = queue[i];
      if (n >= 4) ring.push([x, y]);
      if (n < 5) for (const [dx, dy] of DIRS) { const k = (y + dy) * grid.w + x + dx; if (!seen.has(k) && grid.canStep(x, y, x + dx, y + dy)) { seen.add(k); queue.push([x + dx, y + dy, n + 1]); } }
    }
    const n = Math.min(b.alive - cart.bandits.size, b.count[0] + Math.floor(random() * (b.count[1] - b.count[0] + 1)));
    for (let i = 0; i < n && ring.length && near.length; i++) {
      const [x, y] = ring.splice(Math.floor(random() * ring.length), 1)[0], row = near[Math.floor(random() * near.length)];
      const d = rewards({ cfgId: row.cfgId, name: row.name, level: row.level, model: row.model, maxHp: row.maxHp, direction: row.direction || 0, x, y });
      Object.assign(d, { id: BANDIT_ID + (nextBandit++ % 1_000_000), level: Math.max(row.level, r.level), maxHp: Math.round(row.maxHp * Math.max(1, r.level / row.level)), spawnX: run.x, spawnY: run.y, dungeon: 'escort', escort: run.id });
      d.hp = d.maxHp;                                    // `dungeon` keeps it from coming back: instances.killed takes it away
      d.entity = { id: d.id, actor: d, scene: run.scene, x, y, write: w => w.u32(d.id).u8(3).str(d.name).i32(d.cfgId).i32(d.model).u8(0).u16(d.level)
        .i16(d.x).i16(d.y).u8(d.direction).i32(d.hp).i32(d.maxHp).u8(d.hp <= 0 ? 1 : 0).u8(0).u16(0) };
      actors.set(d.id, d); world.add(d.entity); cart.bandits.add(d);
    }
    if (n > 0) for (const p of crew(run)) notice(p, 'Có bọn cướp tập kích Tiêu Xa!');
  }
  function dismiss(cart, d) {
    cart.bandits.delete(d);
    dummies.get(d.entity.scene)?.delete(d.id);
    if (d.hp > 0) { effects?.clear?.(d.entity); world.remove(d.entity); }     // a dead one is taken away with its corpse
  }
  function raid(cart, t) {
    const { run } = cart, b = rules.bandits, c = CARTS.get(run.cart);
    for (const d of [...cart.bandits]) {
      if (d.hp <= 0 || d.respawning) { dismiss(cart, d); continue; }
      d.spawnX = run.x; d.spawnY = run.y;                 // their home is the cart, so the monster AI keeps them on it
      if (d.ai?.target || dist(d, run) > b.reach || t < (d.escortHit || 0) || effects?.blocked?.(d.entity)) continue;
      d.escortHit = t + b.hitMs;
      for (const p of viewers(cart)) send(p, 214, w => w.u32(d.id).i32(50000).u8(1).u32(cart.entity.id).u16(200));
      hurt(cart, d.id, 50000, Math.max(1, Math.round(c.hp * b.hitPct / 100)));
      if (run.status !== RUNNING) return;
    }
  }
  // ---- robbers
  function mayRob(ws, run) {
    const r = ws.role;
    return run.cart > rules.rob.aboveCart && r.level >= rules.rob.level && r.id !== run.owner && !(run.members || []).includes(r.id)
      && (guild.own(r) || 0) !== (guild.own(role(run.owner)) || 1) && scenes.get(run.scene)?.permitPvp !== false;
  }
  function rob(ws, id, b) {
    if (id === 200 ? b.length !== 8 : b.length !== 4 && b.length !== 6) return false;
    const target = b.readUInt32BE(id === 200 ? 4 : 0);
    if (target < CART_ID || target >= CART_ID + 1_000_000) return false;
    const cart = [...carts.values()].find(c => c.entity.id === target), r = ws.role, skill = id === 200 ? b.readInt32BE() : 50000, t = now();
    if (!cart || !ws.ready || !ws.entity || currentHp(r) <= 0 || !ws.entity.visible?.has(cart.entity) || !r.known?.[skill]) return true;
    if (t < (r.combat?.castUntil || 0) || t < (ws.robAt || 0)) return true;
    ws.robAt = t + rules.rob.hitMs;
    if (!mayRob(ws, cart.run)) return notice(ws, 'Không thể cướp Tiêu Xa này.'), true;
    if (init(r, t).robs >= rules.rob.perDay) return notice(ws, `Mỗi ngày chỉ được cướp Tiêu Xa ${rules.rob.perDay} lần.`), true;
    const why = pvp.reason(ws, cart.ws);
    if (why) return notice(ws, why), true;
    if (dist(r, cart.run) > (skills.get(skill)?.range || 1) + 1) return notice(ws, 'Mục tiêu ở quá xa.'), true;
    (r.combat ||= {}).castUntil = ws.robAt; r.combat.inCombatUntil = t + 10000;
    for (const p of new Set([ws, ...viewers(cart)])) send(p, 214, w => w.u32(r.id).i32(skill).u8(1).u32(target).u16(HIT_LAND_MS));
    hits.push({ at: t + HIT_LAND_MS, ws, entity: ws.entity, cart, skill });
    return true;
  }
  function land({ ws, entity, cart, skill }) {
    const { run } = cart;
    if (carts.get(run.owner) !== cart || run.status !== RUNNING || !ws.ready || ws.entity !== entity) return;
    const c = CARTS.get(run.cart), r = ws.role;
    hurt(cart, r.id, skill, Math.max(1, Math.round(c.hp * rules.rob.hitPct / 100)), r.name);
    if (run.hp > 0) return;
    const e = init(r, now()), p = prize(r, c, SELF);
    if (e.robs >= rules.rob.perDay) return;
    e.robs++;
    const exp = Math.floor(p.exp * rules.rob.share), copper = Math.floor(p.copper * rules.rob.share);
    reward(ws, exp, copper); refresh(ws); save();
    notice(ws, `Cướp tiêu thành công: +${exp} EXP, +${copper} đồng.`);
  }

  // ---- the run
  function begin(r, c, kind, scene, t, extra) {
    const e = init(r, t);
    e.run = { id: `${extra?.lead || r.id}:${t}`, kind, status: RUNNING, cart: c.id, dest: scene, until: t + rules.minutes * 60000, ...extra };
    return e.run;
  }
  function accept(ws, kind, cartId, scene) {
    const r = ws.role, e = init(r, now()), c = CARTS.get(cartId), t = now(), no = text => result(ws, OP.ACCEPT, false, text);
    if (e.run) return no(e.run.status === FAILED ? 'Nhiệm vụ vận tiêu lần này thất bại, xin hủy nhiệm vụ trước rồi nhận lại.' : 'Bạn đang vận tiêu.');
    if ((kind !== SELF && kind !== GUILD) || !c || !DEST.has(scene) || !scenes.has(scene)) return no('Mời chọn Tiêu Xa và điểm vận Tiêu.');
    if (kind === GUILD && !leads(r)) return no('Chỉ bang chủ mới có thể nhận vận tiêu bang hội.');
    if (!left(r, kind)) return no('Hôm nay đã hết lượt vận tiêu.');
    const why = refusal(r, c) || ((r.copper || 0) < c.deposit ? 'Không đủ đồng để nộp tiền bảo đảm.' : '') || (r.level < DEST.get(scene).level ? `Cần đạt cấp ${DEST.get(scene).level}.` : '');
    if (why) return no(why);
    if (currentHp(r) <= 0 || !ws.entity || !at(ws, rules.accept.scene, rules.accept.npc, rules.accept.near)) return no('Hãy đến gặp Hàn Nã Sơn ở Tương Dương để nhận tiêu.');
    r.copper -= c.deposit;
    if (kind === GUILD) e.guild++; else e.self++;
    const g = guild.own(r), run = begin(r, c, kind, scene, t, { owner: r.id, ownerName: r.name, name: nick(g, c), deposit: c.deposit, hp: c.hp, scene: r.scene, x: r.x, y: r.y, away: 0, members: [] });
    place(ws, run);
    if (kind === GUILD) for (const m of g.members) { const p = m.id !== r.id && peer(m.id); if (p) invite(p, run); }
    save(); refresh(ws); state(ws); bar(ws, run);
    return result(ws, OP.ACCEPT, true, kind === GUILD ? 'Ngài đã nhận nhiệm vụ Vận tiêu bang hội, đưa Tiêu Xa đến điểm đến trong 30 phút.' : 'Hãy hộ tống Tiêu Xa đến điểm đến trong 30 phút.');
  }
  function invite(ws, run) {
    const r = ws.role, c = CARTS.get(run.cart), p = prize(r, c, GUILD);
    if (r.level < rules.level || !left(r, GUILD) || r.escort?.run?.kind === GUILD) return;
    invites.set(r.id, { lead: run.owner, id: run.id, until: now() + rules.invite.seconds * 1000 });
    send(ws, S.INVITE, w => { w.str(run.ownerName).i32(run.dest).f64(p.exp).i32(p.qi).f64(p.copper); goods(w, p.goods); w.u16(rules.invite.seconds); });
  }
  function answer(ws, yes, sure) {
    const r = ws.role, e = init(r, now()), ask = invites.get(r.id), run = ask && role(ask.lead)?.escort?.run;
    if (!yes) { invites.delete(r.id); return true; }
    const no = text => { invites.delete(r.id); send(ws, S.TELEPORT, w => w.u8(0).u8(0)); notice(ws, text); return true; };
    if (!ask || now() > ask.until + (sure ? 60000 : 0) || run?.id !== ask.id || run.status !== RUNNING) return no('Lời mời vận tiêu đã hết hạn.');
    if (!left(r, GUILD) || guild.own(r) !== guild.own(role(ask.lead))) return no('Không thể tham gia vận tiêu bang hội.');
    if (!sure && (e.run || ws.place)) { send(ws, S.CONFIRM, w => w.u8(e.run ? 1 : 2)); return true; }
    invites.delete(r.id);
    if (e.run) drop(r, true);
    e.guild++;
    begin(r, CARTS.get(run.cart), GUILD, run.dest, now(), { lead: run.owner }); Object.assign(e.run, { id: run.id, until: run.until });
    run.members.push(r.id);
    send(ws, S.TELEPORT, w => w.u8(1).u8(rules.invite.teleport));
    jumps.push({ at: now() + rules.invite.teleport * 1000, ws, run });
    save(); state(ws); bar(ws, e.run); marker(ws, run);
    return true;
  }
  // The price of a lost cart: contribution, one token of the guild, and the deposit that is not paid back.
  function fail(r, text) {
    const run = r?.escort?.run;
    if (!run || run.status !== RUNNING) return;
    const c = CARTS.get(run.cart), g = guild.own(r);
    run.status = FAILED; run.away = 0;
    addGong(r, -c.punish);
    if (!run.lead && run.kind === GUILD && g?.tokens) { const id = [2031, 2032, 2033, 2034, 1209].find(k => g.tokens[k] > 0); if (id) g.tokens[id]--; }
    if (!run.lead) {
      const members = (run.members || []).map(role);
      for (const ws of crew(run)) marker(ws, run);
      for (const m of members) if (m?.escort?.run?.id === run.id && !m.escort.run.ready) { m.escort.run.status = FAILED; tell(m, text); }
      unplace(run.owner);
    }
    tell(r, text); save();
  }
  function tell(r, text) {
    const ws = peer(r.id);
    if (!ws) return;
    state(ws); if (r.escort.run) bar(ws, r.escort.run); ws.escortKey = key(r);
    if (text) notice(ws, text);
  }
  function drop(r, quiet) {
    const run = r.escort?.run;
    if (!run) return;
    if (run.status === RUNNING && !run.ready) fail(r, quiet ? '' : 'Đã hủy nhiệm vụ vận tiêu.');
    if (run.lead) { const lead = role(run.lead)?.escort?.run; if (lead?.id === run.id) lead.members = lead.members.filter(id => id !== r.id); }
    r.escort.run = null;
  }
  function cancel(ws) {
    if (!init(ws.role, now()).run) return result(ws, OP.CANCEL, false);
    drop(ws.role); save(); refresh(ws); state(ws); marker(ws, { status: 0 });
    return result(ws, OP.CANCEL, true);
  }
  // Why the run cannot be handed in here and now, '' when it can.
  function undeliverable(ws) {
    const r = ws.role, run = init(r, now()).run, d = run && DEST.get(run.dest);
    if (!run) return 'Bạn chưa nhận nhiệm vụ vận tiêu.';
    if (run.status !== RUNNING || (!run.ready && now() >= run.until)) return 'Nhiệm vụ vận tiêu lần này thất bại, xin hủy nhiệm vụ trước rồi nhận lại.';
    if (currentHp(r) <= 0 || !at(ws, d.scene, d.npc, rules.deliverNear)) return 'Hãy đến gặp người nhận tiêu.';
    return arrived(r) ? '' : 'Tiêu Xa chưa đến nơi.';
  }
  function preview(ws) {
    const why = undeliverable(ws), r = ws.role, run = r.escort?.run;
    if (why) return notice(ws, why), true;
    const p = prize(r, CARTS.get(run.cart), run.kind), vll = vllOf(r), k = vll ? 2 : 1;
    send(ws, S.REWARD, w => { w.i32(p.gong * k).f64(p.exp * k).i32(p.qi * k).f64(p.copper * k); goods(w, p.goods); w.u8(vll ? 1 : 0); });
    return true;
  }
  function deliver(ws, item) {
    const why = undeliverable(ws), r = ws.role, run = r.escort?.run;
    if (why) return result(ws, OP.DELIVER, false, why);
    const p = prize(r, CARTS.get(run.cart), run.kind), good = p.goods.find(([id]) => id === item), k = vllOf(r) ? 2 : 1;
    if (!good) return result(ws, OP.DELIVER, false, 'Xin chọn 1 vật phẩm thưởng.');
    if (!grant(r, good[0], good[1] * k)) return result(ws, OP.DELIVER, false, 'Túi đồ đã đầy.');
    r.escort.run = null; r.escorts = (r.escorts || 0) + 1;        // `escorts` counts for the achievements
    if (!run.lead) {
      r.copper = (r.copper || 0) + (run.deposit || 0);
      // The cart is in: whoever rode along may still collect until the run's time is over.
      for (const id of run.members || []) { const m = role(id); if (m?.escort?.run?.id === run.id) { m.escort.run.ready = true; tell(m); } }
      unplace(r.id);
    }
    addGong(r, p.gong * k);
    r.zhenqi ||= { now: 0, max: 1000000 }; r.zhenqi.now = Math.min(r.zhenqi.max, (r.zhenqi.now || 0) + p.qi * k);
    reward(ws, p.exp * k, p.copper * k);
    save(); refresh(ws); onZhenqi(ws); state(ws); marker(ws, { status: 0 });
    return result(ws, OP.DELIVER, true, `Hoàn thành vận tiêu: +${p.exp * k} EXP, +${p.copper * k} đồng.`);
  }
  function rename(ws, cartId, name) {
    const g = guild.own(ws.role), c = CARTS.get(cartId);
    if (!leads(ws.role)) return result(ws, OP.RENAME, false, 'Xin lỗi, chỉ có Bang chủ mới được xem tin và nâng cấp Tiêu Xa');
    if (!c || c.id > cartLevel(g) || !NAME.test(name)) return result(ws, OP.RENAME, false, 'Tên Tiêu Xa 2-12 ký tự.');
    (g.cartNames ||= {})[c.id] = name; save();
    return result(ws, OP.RENAME, true, 'Đã đổi tên Tiêu Xa.');
  }
  function upgrade(ws) {
    const g = guild.own(ws.role), no = text => result(ws, OP.UPGRADE, false, text);
    if (!leads(ws.role)) return no('Xin lỗi, chỉ có Bang chủ mới được xem tin và nâng cấp Tiêu Xa');
    const level = cartLevel(g), cost = CARTS.get(level).upgrade;
    if (!cost) return no('Tiêu Xa đã đạt cấp cao nhất.');
    const have = id => (id === COPPER ? g.copper : g.tokens?.[id]) || 0;
    if (Object.keys(cost).some(id => have(id) < cost[id])) return no('Kho bang không đủ lệnh bài hoặc đồng.');
    for (const [id, n] of Object.entries(cost)) if (id === COPPER) g.copper -= n; else g.tokens[id] -= n;
    g.cart = level + 1;
    guild.sync(g); save();
    return result(ws, OP.UPGRADE, true, `Tiêu Xa đã lên ${CARTS.get(level + 1).name}.`);
  }

  function handle(ws, id, b) {
    if (id === 200 || id === 6) return carts.size > 0 && rob(ws, id, b);
    if (!Object.values(C).includes(id)) return false;
    if (id === C.RENAME && (b.length < 6 || b.length !== 6 + b.readUInt16BE(4))) throw Error('escort name length');
    if (!ws.ready) return true;
    if (id === C.CARTS) return list(ws, b[0]), true;
    if (id === C.ACCEPT) return accept(ws, b[0], b.readInt32BE(1), b.readInt32BE(5));
    if (id === C.INVITE || id === C.SWITCH) return answer(ws, b[0] === 1, id === C.SWITCH);
    if (id === C.REWARD) return preview(ws);
    if (id === C.DELIVER) return deliver(ws, b.readInt32BE());
    if (id === C.CANCEL) return cancel(ws);
    if (id === C.UP_INFO) return upgrades(ws), true;
    if (id === C.RENAME) return rename(ws, b.readInt32BE(), b.toString('utf8', 6).normalize('NFC').trim());
    return upgrade(ws);
  }

  // The owner's cart: placed again after a relog, taken through a portal, led, attacked.
  function drive(ws, run, t) {
    const r = ws.role;
    let cart = carts.get(r.id);
    if (!cart || cart.ws !== ws || cart.run !== run) cart = place(ws, run);
    const beside = ws.entity && !ws.place && r.scene === run.scene && dist(r, run) <= rules.range;
    if (!beside && ws.entity && !ws.place && r.scene !== run.scene && cart.near?.scene === run.scene && !run.away) {
      // He was beside the cart and at a portal to where he is now: it came along.
      const gate = scenes.get(run.scene)?.trans?.find(g => g.target === r.scene && dist(g, cart.near) <= rules.portalNear);
      if (gate && !collision.maps.get(r.scene)?.solid(r.x, r.y)) {
        Object.assign(run, { scene: r.scene, x: r.x, y: r.y });
        const { steps, waves } = cart;
        cart = Object.assign(place(ws, run), { steps, waves });
        cart.near = { scene: r.scene, x: r.x, y: r.y };
        return save();
      }
    }
    if (beside) {
      cart.near = { scene: r.scene, x: r.x, y: r.y };
      if (run.away) { run.away = 0; for (const p of crew(run)) bar(p, p.role.escort.run); }
      if (currentHp(r) > 0) walk(cart, t);
      if (cart.steps >= rules.bandits.everySteps && cart.waves < rules.bandits.waves && cart.bandits.size < rules.bandits.alive) ambush(cart, t);
    } else if (!run.away && ws.entity) { run.away = t; for (const p of crew(run)) bar(p, p.role.escort.run); }
    raid(cart, t);
    if (run.status !== RUNNING) return;
    const c = CARTS.get(run.cart);
    if (t >= cart.healAt) {                               // `recover` a minute, in twelve parts
      cart.healAt = t + 5000;
      if (run.hp < c.hp) { run.hp = Math.min(c.hp, run.hp + Math.max(1, Math.round(c.recover / 12))); for (const p of viewers(cart)) send(p, 110, w => w.u32(cart.entity.id).i32(run.hp).i32(c.hp)); }
    }
    if (t >= (cart.markAt || 0)) { cart.markAt = t + 2000; const spot = `${run.scene}:${run.x}:${run.y}`; if (spot !== cart.spot) { cart.spot = spot; for (const p of crew(run)) marker(p, run, cart); } }
    if (run.away && t >= run.away + rules.awayMinutes * 60000) fail(r, 'Rời Tiêu Xa quá lâu, nhiệm vụ vận tiêu thất bại.');
  }

  return {
    handle, state, carts, prize, left,
    login(ws) {
      const run = init(ws.role, now()).run;
      state(ws); ws.escortKey = key(ws.role);
      if (run) { bar(ws, run); if (run.status === RUNNING && leadRun(ws.role)) marker(ws, leadRun(ws.role)); }
    },
    leave(ws) {
      const run = ws.role?.escort?.run;
      invites.delete(ws.role?.id);
      if (carts.get(ws.role?.id)?.ws !== ws) return;
      if (run?.status === RUNNING && !run.away) run.away = now();
      unplace(ws.role.id);
    },
    tick(ws) {
      const t = now(), r = ws.role;
      while (hits.length && hits[0].at <= t) land(hits.shift());
      while (jumps.length && jumps[0].at <= t) { const { ws: p, run } = jumps.shift(); if (p.ready && p.role?.escort?.run?.id === run.id && run.status === RUNNING && p.role.scene !== run.scene) transfer(p, run.scene); }
      const run = r.escort?.run;
      if (run?.status === RUNNING && !run.lead) drive(ws, run, t);
      if (t < (ws.escortAt || 0)) return;
      ws.escortAt = t + 1000;
      if (r.escort?.run?.status === RUNNING && t >= r.escort.run.until) fail(r, 'Nhiệm vụ đã quá hạn, vận tiêu thất bại.');
      const k = key(r);
      if (k !== ws.escortKey) { ws.escortKey = k; state(ws); }
    },
  };
};
Object.assign(module.exports, { packets, rules, init, route, CART_ID, BANDIT_ID });
