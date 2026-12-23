// Cờ Bang (guild flags) and what a guild buys with its treasury: flag level, member charm, new name. Both client builds.
// Plugin `partytask` (readers gn/Tn/fn of chunk-XNBLGO5T.js) and the guild panel (chunk-W452CKSA.js).
//   C 1050 FlagList -            answered with 1070 and 1071
//   C 1051 FlagPut i32 point     C 1052 FlagRename str     C 1053 FlagImage u8 (level*10 + 1..4)     -> S 1069
//   C 1802 FlagUp u8 image       C 1807 Charm -            C 1808 Rename str                         -> S 481
//   S 1069 Result u8 op, u8 ok   S 1070 FlagList           S 1071 FlagInfo
//   S 1072 FlagTags u16 n x {u32 entity, str guild ('' = gone), u8 level}
//   S 1073 FlagFight i32 seconds S 1074 FlagHour u8 open
// A planted flag is `g.flags = [{ point, hp, at }]` on the guild; the entity in the world is made from it by sweep(), so it
// comes back after a restart and leaves with its guild. It is no monster actor (no AI, no area damage, no auto-battle):
// a hit is a C200/C6 aimed at its entity id, caught here before the combat code. docs/PROTOCOL-GUILD-FLAGS.md.
const rules = require('../../data/guild-flags.json');
const { NAME, levelOf, imageOf, capOf } = require('./guild.cjs');
const { writeAttack } = require('../combat/attack-packet.cjs');
const { count, take } = require('./kungfu-common.cjs');

const C = { LIST: 1050, PUT: 1051, RENAME: 1052, IMAGE: 1053, UP: 1802, CHARM: 1807, GUILD_NAME: 1808 };
const S = { RESULT: 1069, LIST: 1070, INFO: 1071, TAGS: 1072, FIGHT: 1073, HOUR: 1074 };
const OP = { PUT: 6, RENAME: 7, IMAGE: 8 }, GUILD_OP = { UP: 18, CHARM: 20, NAME: 22, NAME_OPEN: 23 };
const packets = { ...C, ...S, sizes: { [C.LIST]: 0, [C.PUT]: 4, [C.IMAGE]: 1, [C.UP]: 1, [C.CHARM]: 0 } };
const POINTS = new Map(rules.points.map(p => [p.id, p])), LEVELS = rules.levels;
const FIRST_ID = 1_790_000_000, COPPER = '-1', DAY = 86400000, VN = 7 * 3600000;
const HIT_LAND_MS = 600, CORPSE_MS = 3000, WARN_MS = 60000;

// The bonuses of a role, filled by tick(): { level: of its guild's flag, near: the level on the map it stands on, or 0 }.
const standing = new WeakMap();
const of = r => standing.get(r) || { level: 0, near: 0 };
const expBonus = r => (LEVELS[of(r).near]?.expPct || 0) / 100;
const percent = r => ({ attackPct: LEVELS[of(r).level]?.attackPct || 0 });
// Defence and maximum HP in percent of the final value, and the share meditation gains on the map of an own flag.
const bonus = r => ({ defPct: LEVELS[of(r).level]?.defPct || 0, hpPct: LEVELS[of(r).level]?.hpPct || 0, meditation: (LEVELS[of(r).near]?.meditationPct || 0) / 100 });

// { open, seconds: left of the hour, 0 outside it }, Vietnam time.
function hour(at) {
  const { days, from, to } = rules.hours, d = new Date(at + VN), h = d.getUTCHours();
  if (!days.includes(d.getUTCDay()) || h < from || h >= to) return { open: false, seconds: 0 };
  return { open: true, seconds: Math.ceil((Math.floor((at + VN) / DAY) * DAY + to * 3600000 - (at + VN)) / 1000) };
}

module.exports = function createGuildFlags({ send, save = () => {}, notice, clients, roles, world, scenes, guild, grant, skills = new Map(),
  currentHp, stats, refresh = () => {}, now = () => Date.now(), random = Math.random }) {
  const entities = new Map();                             // point id -> { point, g, entity, record, deadAt }
  const hits = [];                                        // blows on their way: { at, ws, entity, f, skill }
  let sweepAt = 0, wasOpen = null, owners = new Map();    // role id -> guild, rebuilt by sweep()

  const online = g => [...clients].filter(ws => ws.ready && ws.role && owners.get(ws.role.id) === g);
  const result = (ws, op, ok, text) => { send(ws, S.RESULT, w => w.u8(op).u8(ok ? 1 : 0)); if (text) notice(ws, text); };
  const flagsOf = g => (Array.isArray(g.flags) ? g.flags : []);
  const maxHp = g => rules.hpPerLevel * levelOf(g);
  const place = p => scenes.get(p.scene)?.name || `Bản đồ ${p.scene}`;

  const tag = (ws, f, gone) => send(ws, S.TAGS, w => w.u16(1).u32(f.entity.id).str(gone ? '' : f.g.name).u8(levelOf(f.g)));
  function record(w, f) {
    const img = imageOf(f.g), dead = f.record.hp <= 0;
    w.u32(f.entity.id).u8(3).str(f.g.flagName || f.g.name).i32(20000 + img).i32(rules.models[img]).u8(0).u16(levelOf(f.g))
      .i16(f.point.x).i16(f.point.y).u8(0).i32(Math.max(0, f.record.hp)).i32(maxHp(f.g)).u8(dead ? 1 : 0).u8(0).u16(0);
  }
  function raise(point, g, rec) {
    lower(point.id);
    const f = { point, g, record: rec, deadAt: 0 };
    f.entity = { id: FIRST_ID + point.id, scene: point.scene, x: point.x, y: point.y, write: w => record(w, f),
      show: ws => { send(ws, 103, w => { w.u16(1); record(w, f); }); tag(ws, f); },
      hide: ws => { send(ws, 104, w => w.u16(1).u32(f.entity.id)); tag(ws, f, true); } };
    entities.set(point.id, f);
    world.add(f.entity);
    return f;
  }
  function lower(id) {
    const f = entities.get(id);
    if (f) { entities.delete(id); world.remove(f.entity); }
  }
  // The world follows the records: flags of loaded guilds stand, those of dissolved guilds or past their days leave.
  function sweep(t) {
    owners = new Map();
    const wanted = new Map(), open = hour(t).open;
    for (const g of guild.all()) {
      for (const m of g.members) owners.set(m.id, g);
      if (!Array.isArray(g.flags) || !g.flags.length) continue;
      const kept = g.flags.filter(x => x && POINTS.has(x.point) && scenes.has(POINTS.get(x.point).scene) && !wanted.has(x.point)
        && x.hp > 0 && t - x.at < rules.standDays * DAY && wanted.set(x.point, { g, x }));
      if (kept.length !== g.flags.length) { g.flags = kept; save(); }
    }
    for (const [id, f] of [...entities]) if (f.deadAt ? t >= f.deadAt + CORPSE_MS : wanted.get(id)?.x !== f.record) lower(id);
    for (const [id, { g, x }] of wanted) {
      const f = entities.get(id) || raise(POINTS.get(id), g, x);
      if (f.deadAt) continue;
      f.g = g;
      if (!open && x.hp < maxHp(g)) { x.hp = maxHp(g); hp(f); save(); }     // it mends when the fighting hour is over
    }
    if (open !== wasOpen) {
      if (wasOpen !== null) for (const ws of clients) if (ws.ready && ws.role) hourTo(ws, t);
      wasOpen = open;
    }
  }
  const hp = f => { for (const ws of world.observers(f.entity)) send(ws, 110, w => w.u32(f.entity.id).i32(f.record.hp).i32(maxHp(f.g))); };
  function hourTo(ws, t = now()) {
    const h = hour(t);
    send(ws, S.HOUR, w => w.u8(h.open ? 1 : 0)); send(ws, S.FIGHT, w => w.i32(h.seconds));
  }

  function list(ws) {
    const own = owners.get(ws.role.id), h = hour(now()), counts = new Map();
    for (const f of entities.values()) if (!f.deadAt) counts.set(f.g, (counts.get(f.g) || 0) + 1);
    const top = [...counts].sort((a, b) => b[1] - a[1]).slice(0, 2);
    const points = rules.points.filter(p => scenes.has(p.scene));
    send(ws, S.LIST, w => {
      w.u8(h.open ? 1 : 0).i32(h.seconds).u16(points.length);
      for (const p of points) {
        const f = entities.get(p.id), up = f && !f.deadAt;
        w.i32(p.id).i32(p.scene).str(place(p)).i16(p.x).i16(p.y).u8(up ? 1 : 0);
        if (up) w.u8(levelOf(f.g)).str(f.g.flagName || '').u8(imageOf(f.g)).str(f.g.name).i32(f.record.hp).i32(maxHp(f.g)).u8(f.g === own ? 1 : 0);
      }
      w.i32(counts.get(own) || 0);
      for (let i = 0; i < 2; i++) w.str(top[i]?.[0].name || '').i32(top[i]?.[1] || 0);
    });
  }
  function info(ws, g = owners.get(ws.role.id)) {
    if (!g) return;
    send(ws, S.INFO, w => w.u8(levelOf(g)).str(g.flagName || '').u8(imageOf(g)).f64(rules.costs.put).f64(rules.costs.rename).f64(rules.costs.image)
      .u8(guild.member(g, ws.role.id)?.rank === 1 ? 1 : 0));
  }
  // Everything that shows a guild's flag, after its name, picture or level changed.
  function redraw(g) {
    for (const f of [...entities.values()]) if (f.g === g && !f.deadAt) raise(f.point, g, f.record);
    guild.sync(g);
    for (const ws of online(g)) { info(ws, g); guild.info(ws, g.id); }
  }
  // The first item the treasury lacks for `cost`, or null after paying it. '-1' is copper.
  function pay(g, cost) {
    const have = id => (id === COPPER ? g.copper : g.tokens?.[id]) || 0;
    const short = Object.keys(cost).find(id => have(id) < cost[id]);
    if (short) return short === COPPER ? 'Quỹ bang không đủ đồng.' : 'Kho bang không đủ lệnh bài.';
    for (const [id, n] of Object.entries(cost)) if (id === COPPER) g.copper -= n; else g.tokens[id] -= n;
    return null;
  }

  function put(ws, g, id) {
    const point = POINTS.get(id), t = now(), fail = text => result(ws, OP.PUT, false, text);
    if (!hour(t).open) return fail('Chỉ có thể cắm cờ từ 19h đến 21h thứ 2, 4, 6, 7.');
    if (!point || !scenes.has(point.scene)) return fail('Vị trí cắm cờ không hợp lệ.');
    if (entities.has(id) && !entities.get(id).deadAt) return fail('Vị trí này đã có cờ.');
    const why = pay(g, { [COPPER]: rules.costs.put });
    if (why) return fail(why);
    const rec = { point: id, hp: maxHp(g), at: t };
    (g.flags = flagsOf(g)).push(rec);
    ws.role.flagsPut = (ws.role.flagsPut || 0) + 1;       // achievement "Cắm thành công 5 Cờ Bang"
    raise(point, g, rec);
    guild.sync(g);
    for (const p of online(g)) { near(p); notice(p, `Bang đã cắm cờ tại ${place(point)} (${point.x},${point.y}).`); }
    result(ws, OP.PUT, true);
  }
  function rename(ws, g, name) {
    if (!NAME.test(name)) return result(ws, OP.RENAME, false, 'Tên cờ 2-12 ký tự.');
    const why = pay(g, { [COPPER]: rules.costs.rename });
    if (why) return result(ws, OP.RENAME, false, why);
    g.flagName = name; redraw(g); result(ws, OP.RENAME, true, 'Đổi tên cờ thành công.');
  }
  function image(ws, g, img) {
    if (!rules.models[img] || Math.floor(img / 10) > levelOf(g)) return result(ws, OP.IMAGE, false, 'Cấp cờ bang chưa đủ để dùng hình này.');
    if (img === imageOf(g)) return result(ws, OP.IMAGE, false, 'Cờ bang đang dùng hình này.');
    const why = pay(g, { [COPPER]: rules.costs.image });
    if (why) return result(ws, OP.IMAGE, false, why);
    g.flagImg = img; redraw(g); result(ws, OP.IMAGE, true, 'Đổi hình cờ thành công.');
  }
  // The panel sends a picture of the next level, or the one in use to keep it.
  function levelUp(ws, g, img) {
    const level = levelOf(g), fail = text => guild.result(ws, GUILD_OP.UP, false, text);
    if (!rules.upgrade[level]) return fail('Cờ bang đã đạt cấp cao nhất.');
    if (img !== imageOf(g) && (!rules.models[img] || Math.floor(img / 10) !== level + 1)) return fail('Hình cờ không hợp lệ.');
    const why = pay(g, rules.upgrade[level]);
    if (why) return fail(why);
    g.flagLevel = level + 1; g.flagImg = img;
    for (const x of flagsOf(g)) x.hp += rules.hpPerLevel;
    redraw(g);
    for (const p of online(g)) { near(p); notice(p, `Cờ bang đã lên cấp ${level + 1}.`); }
    guild.result(ws, GUILD_OP.UP, true);
  }
  function charm(ws, g) {
    const { item, cost } = rules.charm, fail = text => guild.result(ws, GUILD_OP.CHARM, false, text);
    const have = { copper: g.copper, tokens: { ...g.tokens } }, why = pay(have, cost);
    if (why) return fail(why);
    if (!grant(ws.role, item, 1)) return fail('Túi đồ đã đầy.');
    g.copper = have.copper; g.tokens = have.tokens;
    guild.sync(g); guild.info(ws, g.id); refresh(ws);
    guild.result(ws, GUILD_OP.CHARM, true, 'Đã đổi được 1 Bùa Mở Rộng Bang.');
  }
  function guildName(ws, g, name) {
    const fail = text => guild.result(ws, GUILD_OP.NAME, false, text);
    if (!NAME.test(name)) return fail('Tên bang 2-12 ký tự.');
    if (guild.nameTaken(name)) return fail('Tên bang đã tồn tại.');
    if (take(ws.role, [[rules.renameCard, 1]])) return fail('Cần 1 Thẻ Đổi Tên Bang.');
    g.name = name; redraw(g); refresh(ws);
    guild.result(ws, GUILD_OP.NAME, true, 'Đổi tên bang thành công.');
  }

  function attack(ws, id, b) {
    if (id === 200 ? b.length !== 8 : b.length !== 4 && b.length !== 6) return false;
    const f = entities.get(b.readUInt32BE(id === 200 ? 4 : 0) - FIRST_ID);
    if (!f) return false;
    const r = ws.role, skill = id === 200 ? b.readInt32BE() : 50000, t = now(), own = owners.get(r.id);
    if (!ws.ready || !ws.entity || currentHp(r) <= 0 || f.deadAt || !ws.entity.visible?.has(f.entity)) return true;
    if (t < (r.combat?.castUntil || 0) || t < (ws.flagHitAt || 0) || !r.known?.[skill]) return true;
    ws.flagHitAt = t + rules.hitMs;
    if (!own) return notice(ws, 'Cần vào bang hội mới có thể tấn công cờ bang.'), true;
    if (own === f.g) return notice(ws, 'Không thể tấn công cờ của bang mình.'), true;
    if (!hour(t).open) return notice(ws, 'Chỉ có thể tấn công cờ bang từ 19h đến 21h thứ 2, 4, 6, 7.'), true;
    if (Math.max(Math.abs(r.x - f.point.x), Math.abs(r.y - f.point.y)) > (skills.get(skill)?.range || 1) + 1) return notice(ws, 'Mục tiêu ở quá xa.'), true;
    (r.combat ||= {}).castUntil = ws.flagHitAt;
    r.combat.inCombatUntil = t + 10000;
    const viewers = new Set([ws, ...world.observers(f.entity)]);
    for (const p of viewers) send(p, 214, w => w.u32(r.id).i32(skill).u8(1).u32(f.entity.id).u16(HIT_LAND_MS));
    hits.push({ at: t + HIT_LAND_MS, ws, entity: ws.entity, f, skill });
    return true;
  }
  // One hit, one point, whatever the attacker's strength: a flag falls to numbers and time.
  function land({ ws, entity, f, skill }, t) {
    if (f.deadAt || entities.get(f.point.id) !== f || !ws.ready || ws.entity !== entity) return;
    f.record.hp -= 1;
    for (const p of new Set([ws, ...world.observers(f.entity)])) send(p, 109, w => writeAttack(w, { attacker: ws.role.id, target: f.entity.id, skill, dmg: 1, hp: f.record.hp }));
    hp(f);
    if (f.record.hp > 0) {
      if (t - (f.warnedAt || 0) > WARN_MS) { f.warnedAt = t; for (const p of online(f.g)) notice(p, `Cờ bang tại ${place(f.point)} đang bị tấn công!`); }
      return;
    }
    f.deadAt = t;
    f.g.flags = flagsOf(f.g).filter(x => x !== f.record);
    for (const p of world.observers(f.entity)) { send(p, 111, w => w.u32(f.entity.id).u32(ws.role.id)); tag(p, f, true); }
    const { items, count: n } = rules.loot, item = items[Math.min(items.length - 1, Math.floor(random() * items.length))], own = owners.get(ws.role.id);
    if (grant(ws.role, item, n)) { refresh(ws); notice(ws, `Phá cờ của bang ${f.g.name}, nhận ${n} lệnh bài.`); }
    else if (own) { (own.tokens ||= {})[item] = (own.tokens[item] || 0) + n; notice(ws, `Phá cờ của bang ${f.g.name}; túi đầy nên ${n} lệnh bài vào kho bang.`); }
    for (const p of online(f.g)) { near(p); notice(p, `Cờ bang tại ${place(f.point)} đã bị bang ${own?.name || 'khác'} phá.`); }
    save();
  }

  function near(ws) {
    const r = ws.role, g = owners.get(r.id), old = of(r);
    const here = g && ws.entity?.place === undefined && [...entities.values()].some(f => f.g === g && !f.deadAt && f.point.scene === r.scene);
    const next = { level: g ? levelOf(g) : 0, near: here ? levelOf(g) : 0 };
    standing.set(r, next);
    if (next.level !== old.level) refresh(ws);
  }

  function handle(ws, id, b) {
    if (id === 200 || id === 6) return attack(ws, id, b);
    if (!Object.values(C).includes(id)) return false;
    let name = '';
    if (id === C.RENAME || id === C.GUILD_NAME) {
      if (b.length < 2 || b.length !== 2 + b.readUInt16BE(0)) throw Error('flag name length');
      name = b.toString('utf8', 2).normalize('NFC').trim();
    }
    if (!ws.ready) return true;
    sweep(now());                                         // a guild founded this very second already counts
    const g = owners.get(ws.role.id);
    if (id === C.LIST) { list(ws); info(ws, g); return true; }
    const ops = { [C.PUT]: OP.PUT, [C.RENAME]: OP.RENAME, [C.IMAGE]: OP.IMAGE }, guildOps = { [C.UP]: GUILD_OP.UP, [C.CHARM]: GUILD_OP.CHARM, [C.GUILD_NAME]: GUILD_OP.NAME };
    if (!g || guild.member(g, ws.role.id)?.rank !== 1) {
      if (ops[id]) result(ws, ops[id], false, 'Chỉ bang chủ có quyền.'); else guild.result(ws, guildOps[id], false, 'Chỉ bang chủ có quyền.');
      return true;
    }
    if (id === C.PUT) put(ws, g, b.readInt32BE());
    else if (id === C.RENAME) rename(ws, g, name);
    else if (id === C.IMAGE) image(ws, g, b[0]);
    else if (id === C.UP) levelUp(ws, g, b[0]);
    else if (id === C.CHARM) charm(ws, g);
    else guildName(ws, g, name);
    save();
    return true;
  }
  // Bùa Mở Rộng Bang (9164): one more seat each. Thẻ Đổi Tên Bang only opens the client's dialog; C1808 spends it.
  function use(ws, item, n = 1) {
    if (item.id !== rules.charm.item && item.id !== rules.renameCard) return false;
    const g = guild.own(ws.role);
    if (!g) return notice(ws, 'Bạn chưa vào bang hội.'), true;
    if (item.id === rules.renameCard) {
      if (guild.member(g, ws.role.id)?.rank !== 1) notice(ws, 'Chỉ bang chủ có quyền đổi tên bang.');
      else guild.result(ws, GUILD_OP.NAME_OPEN, true);
      return true;
    }
    const room = Math.min(n, item.count, rules.members.max - capOf(g));
    if (room <= 0) return notice(ws, `Bang mở rộng được tối đa ${rules.members.max} thành viên`), true;
    item.count -= room; g.extraMembers = (g.extraMembers | 0) + room;
    guild.sync(g);
    notice(ws, `Bang có thể chứa ${capOf(g)} người.`);
    return true;
  }

  return {
    handle, use, list, info, entities, sweep: () => sweep(now()),
    login(ws) { ws.flagKey = null; },
    tick(ws) {
      const t = now();
      while (hits.length && hits[0].at <= t) land(hits.shift(), t);
      if (t < (ws.flagAt || 0)) return;
      ws.flagAt = t + 1000;
      if (t >= sweepAt) { sweepAt = t + 1000; sweep(t); }
      const r = ws.role, g = owners.get(r.id);
      near(ws);
      const key = g ? `${g.id}:${g.flagName}:${imageOf(g)}:${levelOf(g)}:${guild.member(g, r.id)?.rank}` : '-';
      if (key !== ws.flagKey) { if (ws.flagKey == null) hourTo(ws, t); ws.flagKey = key; info(ws, g); }
      const heal = LEVELS[of(r).near]?.heal, max = heal && stats(r).hp, now_ = heal && currentHp(r);
      if (heal && now_ > 0 && now_ < max && ws.entity) {
        r.combat.hp = Math.min(max, now_ + heal);
        for (const p of world.observers(ws.entity)) send(p, 110, w => w.u32(r.id).i32(r.combat.hp).i32(max));
      }
    },
  };
};
Object.assign(module.exports, { packets, rules, hour, expBonus, percent, bonus, FIRST_ID });
