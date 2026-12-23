// Công Thành Chiến: Du Long Đao in Tàng Long Đàm decides who owns Tương Dương. Client plugin `siege` in main.js, packet
// table and readers in chunk-7OQ5SQ62, rules page in m-cong-thanh; both client builds. docs/PROTOCOL-CONG-THANH.md
//
// State: `guildData.siege` = { reg: true (paid for the next battle), auto, done: battle id, lord: { at, rate, left, today,
// yesterday, day, took, gifts } }, and `role.siege` = { id, stay, ticks, paid, ammo }. The battle itself is in memory. After
// a restart inside the hour it starts again from the pedestal (as when the holder logs out), and a registration whose
// battle never ran stays paid for the next one.
const rules = require('../../data/siege.json');
const models = require('../../../resolved-data/volamcm/monster-models.json');
const createPrestige = require('./prestige.cjs');
const progression = require('./progression.cjs');
const { rewards } = require('./monsters.cjs');
const { writeAttack } = require('../combat/attack-packet.cjs');
const itemBuffs = require('./item-buffs.cjs');
const { meditation: sitting } = require('../../data/combat-rules.json');

const C = { lord: 1580, gift: 1581, list: 1582, date: 1583, register: 1584, tax: 1585, taxSet: 1586, taxTake: 1587, cannon: 1588, buy: 1589, fire: 1590, sword: 1591, auto: 1593 };
const S = { lord: 1600, gift: 1601, list: 1602, date: 1603, register: 1604, tax: 1605, taxSet: 1606, taxTake: 1607, cannon: 1608, buy: 1609, loading: 1610, shot: 1611, drawing: 1612, drawn: 1613, live: 1614, head: 1615, rate: 1616, fx: 1617, tip: 1618, close: 1620 };
const packets = { sizes: { [C.lord]: 0, [C.gift]: 0, [C.list]: 0, [C.date]: 0, [C.register]: 0, [C.tax]: 0, [C.taxSet]: 4, [C.taxTake]: 0, [C.cannon]: 8, [C.buy]: 12, [C.fire]: 12, [C.sword]: 4, [C.auto]: 1 } };
const VN = 7 * 3600000, DAY = 86400000, MIN = 60000, { scene: SCENE, sword: SWORD, mongols: ARMY } = rules;
const SWORD_ENTITY = 1790000001, FIRST_SOLDIER = 1790000100, SOLDIERS = 1000000;
const dayKey = t => new Date(t + VN).toISOString().slice(0, 10);

// The battle hour that is running or comes next.
function slot(t) {
  const [h, m] = rules.schedule.start.split(':').map(Number), day = Math.floor((t + VN) / DAY);
  for (let i = 0; i < 8; i++) {
    const start = (day + i) * DAY + (h * 60 + m) * MIN - VN, end = start + rules.schedule.minutes * MIN;
    if (rules.schedule.days.includes(new Date(start + VN).getUTCDay()) && end > t) return { id: dayKey(start), start, end };
  }
}

const blessed = new WeakMap();                             // role -> EXP bonus of the city's guild, set by the running game
const worn = r => (r.inventory?.slots || []).some(it => it.id === SWORD.item && it.slot < 100);
const add = r => (worn(r) ? SWORD.add : [0, 0, 0, 0, 0, 0, 0]);
const expBonus = r => blessed.get(r) || 0;

module.exports = function createSiege({ send, save = () => {}, notice, clients, roles, online, world, collision, dummies, inventory, grant, pvp, monsterAI, effects, killed,
  stats, currentHp, reward, refresh, onChange = () => {}, onZhenqi = () => {}, auto = null, now = () => Date.now(), random = Math.random }) {
  let battle = null, next = 0, told = '', manual = null, soldierId = FIRST_SOLDIER;
  const prestige = createPrestige({ send, save, inventory, now, onChange: ws => { if (ws.ready) onChange(ws); } });
  const everyone = () => [...clients].filter(p => p.ready && p.role);
  const inside = () => everyone().filter(p => p.role.scene === SCENE && p.entity);
  const tell = text => { for (const p of everyone()) notice(p, text); };
  const guilds = () => roles().map(r => r.guildData).filter(Boolean);
  const guildOf = id => guilds().find(g => g.members.some(m => m.id === id));
  const city = () => guilds().find(g => g.siege?.lord);
  const st = g => (g.siege ||= {});
  const leaderId = g => g?.members.find(m => m.rank === 1)?.id || 0;
  const nameOf = id => roles().find(r => r.id === id)?.name || '';
  const holder = () => (battle?.holder ? guilds().find(g => g.id === battle.holder.guild) : null);
  const plays = g => !!g && (!!g.siege?.reg || !!g.siege?.lord);
  const gap = (a, b) => Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y));

  // The battle hour registrations are for: the one running or coming, or the one after a battle already decided.
  function coming(t = now()) {
    const s = manual && manual.end > t ? manual : slot(t);
    return s && guilds().some(g => g.siege?.done === s.id) ? slot(s.end + 1) : s;
  }

  // ---- what every client keeps: the owner of the city (or of the sword, during a battle) and the tax rate
  function head(w) {
    const g = battle ? holder() : city();
    w.i32(g?.id || 0).i32(g ? leaderId(g) : 0).str(g?.name || '');
  }
  const sendHead = ws => send(ws, S.head, head), sendRate = ws => send(ws, S.rate, w => w.i32((city()?.siege.lord.rate || 0) * 100));
  function lordPanel(ws) {
    const g = battle ? holder() : city();
    const rows = g ? [1, 2, 3, 4, 5].map(rank => [rank, g.members.find(m => m.rank === rank)]).filter(([, m]) => m) : [];
    send(ws, S.lord, w => {
      w.i32(g?.id || 0).str(g ? nameOf(leaderId(g)) : '').str(g?.name || '').u8(rows.length);
      for (const [rank, m] of rows) w.u8(rank).i32(m.id).str(nameOf(m.id));
      w.i32(0);
    });
  }
  const minutes = ms => Math.max(0, Math.min(255, Math.floor(ms / MIN)));
  function live(ws, t = now()) {
    const h = battle.holder, at = h ? online(h.id)?.role : null, stay = minutes((ws.role.siege?.id === battle.id ? ws.role.siege.stay : 0) * 1000), left = minutes(battle.end - t + MIN - 1);
    send(ws, S.live, w => (h && at
      ? w.u8(1).i16(at.x).i16(at.y).str(at.name).u8(minutes(t - h.at)).str(holder()?.name || '').u8(stay).u8(left)
      : w.u8(0).i16(SWORD.x).i16(SWORD.y).u8(minutes(t - battle.idleAt)).u8(stay).u8(left)));
  }
  function heads() { for (const p of everyone()) sendHead(p); for (const p of inside()) live(p); }
  function tip(ws) {
    ws.siegeTip = battle.id;
    send(ws, S.tip, w => w.str('Công Thành Chiến').str(`<p>Công thành chiến đã mở, Du Long Đao đã được thu hồi.</p><p>Hãy tìm Ngự Sứ ở Tương Dương để vào Tàng Long Đàm. Bang chủ đã báo danh giữ đao đủ ${rules.holdMinutes} phút sẽ làm chủ Tương Dương.</p>`).i32(rules.npc));
  }

  // ---- registration
  const tokens = g => g.tokens?.[rules.token] || 0;
  function enlist(g) { g.tokens[rules.token]--; st(g).reg = true; save(); }
  function register(ws) {
    const g = guildOf(ws.role.id), t = now(), s = coming(t);
    const why = !g || leaderId(g) !== ws.role.id ? 'Chỉ có bang chủ mới có thể đăng ký công thành!'
      : g.siege?.reg ? 'Bạn đã đăng ký bang hội công thành chiến'
      : battle || (s.start <= t && s.end - t < rules.holdMinutes * MIN) ? 'Hiện đang trong thời gian công thành không thể đăng ký'
      : tokens(g) < 1 ? 'Kho cống hiến của bang phải có 1 [Bang Chủ Lệnh].' : '';
    if (why) return notice(ws, why);
    enlist(g);
    send(ws, S.register);
    list(ws); date(ws);
  }
  function setAuto(ws, on) {
    const g = guildOf(ws.role.id);
    if (![1, 2].includes(g?.members.find(m => m.id === ws.role.id).rank)) notice(ws, 'Chỉ bang chủ hoặc phó bang đổi được.');
    else {
      st(g).auto = on; save();
      notice(ws, on ? 'Đã bật tự động đăng ký Công Thành (mỗi kỳ trừ 1 Bang Chủ Lệnh trong kho bang).' : 'Đã tắt tự động đăng ký Công Thành.');
      if (on && !battle) enlistAuto(coming());
    }
    date(ws);
  }
  function enlistAuto(s) {
    if (battle || (s.start <= now() && s.end - now() < rules.holdMinutes * MIN)) return;
    for (const g of guilds()) if (g.siege?.auto && !g.siege.reg && !g.siege.lord && tokens(g) > 0) enlist(g);
  }
  function date(ws) {
    const g = guildOf(ws.role.id), rank = g?.members.find(m => m.id === ws.role.id).rank;
    send(ws, S.date, w => w.f64(coming().start).u8(g?.siege?.auto ? 1 : 0).u8(rank === 1 || rank === 2 ? 1 : 0));
  }
  function list(ws) {
    const s = coming(), lord = city(), rows = guilds().filter(g => g.siege?.reg && g !== lord).slice(0, 200);
    if (!lord && !rows.length) return send(ws, S.list, w => w.u8(0));
    send(ws, S.list, w => {
      w.u8(1).f64(s.start).f64(s.end).u8(lord ? 1 : 0);
      if (lord) w.i32(lord.id).str(lord.name);
      w.u16(rows.length); for (const g of rows) w.i32(g.id).str(g.name);
    });
  }

  // ---- tax of Tương Dương. `taxOf` is the part of a price, `collect` books it (inventory.cjs calls both).
  function books(t = now()) {
    const l = city()?.siege.lord, today = dayKey(t);
    if (l && l.day !== today) { l.yesterday = l.day === dayKey(t - DAY) ? l.today || 0 : 0; l.today = 0; l.day = today; }
    return l;
  }
  const taxOf = (ws, price) => (ws.role.scene === rules.city && price > 0 ? Math.floor(price * (city()?.siege.lord.rate || 0) / 100) : 0);
  function collect(n) { const l = n > 0 && books(); if (l) { l.today += n; l.left = Math.min(1e12, (l.left || 0) + n); } }
  function taxPanel(ws) {
    const l = books();
    send(ws, S.tax, w => w.i32((l?.rate || 0) * 100).f64(l?.yesterday || 0).f64(l?.left || 0).u8(rules.tax.take).u8(rules.tax.min).u8(rules.tax.max));
  }
  const isLord = ws => { const g = city(); return !!g && leaderId(g) === ws.role.id; };
  function setTax(ws, value) {
    const pct = value / 100, l = books();
    if (!isLord(ws)) notice(ws, 'Chỉ có thành chủ thành Tương Dương mới có thể thay đổi thuế suất!');
    else if (!Number.isInteger(pct) || pct < rules.tax.min || pct > rules.tax.max) notice(ws, `Thiết lập thuế thành Tương Dương cần trong khoảng từ ${rules.tax.min}% đến ${rules.tax.max}%.`);
    else { l.rate = pct; save(); send(ws, S.taxSet); for (const p of everyone()) sendRate(p); }
    taxPanel(ws);
  }
  function takeTax(ws) {
    const l = books(), n = Math.floor((l?.left || 0) * rules.tax.take / 100);
    if (!isLord(ws)) return notice(ws, 'Chỉ có thành chủ thành Tương Dương mới có thể nhận thuế!');
    if (l.took === l.day) return notice(ws, 'Hôm nay bạn đã nhận thuế thành Tương Dương.');
    if (n < 1) return notice(ws, 'Hiện chưa có thuế để nhận.');
    l.took = l.day; l.left -= n; ws.role.copper = (ws.role.copper || 0) + n; save();
    send(ws, S.taxTake); refresh(ws); taxPanel(ws);
    notice(ws, `Đã nhận ${n} đồng tiền thuế thành Tương Dương.`);
  }

  // ---- the city's guild: daily Thông Tím of the five offices, the sword, EXP and chân khí
  function gift(ws, asked = false) {
    const g = battle ? null : city(), m = g?.members.find(v => v.id === ws.role.id), n = rules.lord.gifts[m?.rank], today = dayKey(now());
    const say = text => { if (asked || ws.siegeGiftTold !== today) { ws.siegeGiftTold = today; notice(ws, text); } };
    if (!n) return asked && notice(ws, 'Chỉ chức vụ nòng cốt của bang giữ thành Tương Dương mới được nhận.');
    const l = g.siege.lord;
    if (l.gifts?.day !== today) l.gifts = { day: today, ranks: [] };
    // One gift an office and a day, and one a player: neither a change of offices nor a second guild gives more.
    if (l.gifts.ranks.includes(m.rank) || ws.role.siegeGift === today) return asked && notice(ws, 'Hôm nay phần Thông Tím này đã được nhận.');
    if (!grant(ws.role, rules.lord.giftItem, n)) return say('Túi đầy, hãy chừa chỗ để nhận Thông Tím của bang giữ thành.');
    l.gifts.ranks.push(m.rank); ws.role.siegeGift = today; save();
    send(ws, S.gift, w => w.u8(1)); refresh(ws);
    notice(ws, `Phúc lợi bang giữ thành Tương Dương: nhận ${n} Thông Tím.`);
  }
  // Du Long Đao is the one item of its kind: only the lord has it, and nobody during a battle.
  function sword(ws) {
    const r = ws.role, own = !battle && isLord(ws), places = [r.inventory, r.depot].filter(p => p?.slots), held = places.some(p => p.slots.some(it => it.id === SWORD.item));
    if (own === held) return;
    if (held) { for (const p of places) p.slots = p.slots.filter(it => it.id !== SWORD.item); save(); refresh(ws); onChange(ws); inventory.body?.(ws); return notice(ws, 'Du Long Đao đã được thu hồi.'); }
    if (!grant(r, SWORD.item, 1)) { if (ws.siegeSwordTold) return; ws.siegeSwordTold = true; return notice(ws, 'Túi đầy, hãy chừa một ô để nhận Du Long Đao.'); }
    for (const it of r.inventory.slots) if (it.id === SWORD.item) it.bind = true;
    save(); refresh(ws); notice(ws, 'Thành chủ Tương Dương nhận được Du Long Đao.');
  }
  function bless(ws, lord, seconds) {
    const r = ws.role, m = lord?.members.find(v => v.id === r.id);
    if (!m) return void blessed.delete(r);
    blessed.set(r, now() - (m.at || 0) >= rules.lord.loyalDays * DAY ? rules.lord.expLoyal : rules.lord.exp);
    if (!r.meditating || !r.zhenqi || r.zhenqi.now >= r.zhenqi.max) return;
    ws.siegeQi = (ws.siegeQi || 0) + r.level * sitting.qiPerLevel * itemBuffs.meditationMultiplier(r).qi * rules.lord.qi * seconds / 60;
    const n = Math.floor(ws.siegeQi);
    if (n > 0) { ws.siegeQi -= n; r.zhenqi.now = Math.min(r.zhenqi.max, r.zhenqi.now + n); onZhenqi(ws); }
  }

  // ---- the battle
  const pedestal = { id: SWORD_ENTITY, scene: SCENE, x: SWORD.x, y: SWORD.y,
    write: w => w.u32(SWORD_ENTITY).u8(3).str(models[SWORD.id].name).i32(SWORD.id).i32(models[SWORD.id].avatarId).u8(0).u16(1).i16(SWORD.x).i16(SWORD.y).u8(0)
      .i32(models[SWORD.id].hp).i32(models[SWORD.id].hp).u8(0).u8(0).u16(0) };
  function begin(s, t) {
    battle = { ...s, holder: null, idleAt: t, warned: false, troops: new Set(), waveAt: 0, waves: 0, liveAt: 0, guarded: false, came: new Set() };
    world.add(pedestal);
    tell('Công thành chiến đã mở, Du Long Đao đã được thu hồi, mau tìm Ngự Sứ-Tương Dương để vào bản đồ công thành chiến.');
    for (const p of everyone()) { sword(p); tip(p); }
    heads();
  }
  function rest(why, t = now()) {
    battle.holder = null; battle.idleAt = t; battle.warned = battle.guarded = false;
    dismiss(); world.add(pedestal); tell(why); heads();
  }
  function dismiss() {
    const map = dummies.get(SCENE);
    for (const d of battle.troops) { map?.delete(d.id); effects.clear(d.entity); world.remove(d.entity); }
    battle.troops.clear();
  }
  // A guild that fights here and does not hold the sword (a fallen one is on its way back); without one the Mongol army
  // takes its place.
  function rivals(present) {
    const sides = new Set(present.map(p => guildOf(p.role.id)).filter(plays).map(g => g.id));
    return battle.holder ? [...sides].some(id => id !== battle.holder.guild) : sides.size > 1;
  }
  // Ground reachable from a tile, nearest first.
  function ground(x, y, min, max) {
    const out = [], seen = new Set([x + ':' + y]), queue = [[x, y]];
    for (const [cx, cy] of queue) for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) {
      const nx = cx + dx, ny = cy + dy, key = nx + ':' + ny, far = Math.max(Math.abs(nx - x), Math.abs(ny - y));
      if (seen.has(key) || far > max || !collision.canStep(SCENE, cx, cy, nx, ny)) continue;
      seen.add(key); queue.push([nx, ny]); if (far >= min) out.push({ x: nx, y: ny });
    }
    return out;
  }
  function march(present, at, count, min, target, captain) {
    if (!dummies.has(SCENE)) dummies.set(SCENE, new Map());
    const map = dummies.get(SCENE), level = Math.max(1, Math.round(present.reduce((n, p) => n + p.role.level, 0) / present.length));
    const tier = ARMY.tiers.findLast(v => v.level <= level), spots = ground(at.x, at.y, min, 9), busy = new Set([...map.values()].map(d => d.x + ':' + d.y));
    for (let i = 0; i < count && battle.troops.size < ARMY.max; i++) {
      const free = spots.filter(p => !busy.has(p.x + ':' + p.y));
      if (!free.length) return;
      const p = free[Math.floor(random() * free.length)], cfgId = captain && i === 0 ? tier.captain : tier.soldiers[Math.floor(random() * tier.soldiers.length)], m = models[cfgId];
      busy.add(p.x + ':' + p.y);
      while (map.has(soldierId) || world.instances.get(SCENE)?.entities.has(soldierId)) soldierId = FIRST_SOLDIER + (soldierId - FIRST_SOLDIER + 1) % SOLDIERS;
      // `dungeon` sends its death through instances.killed: the corpse leaves after 3 s and nothing respawns.
      const d = { ...rewards({ cfgId, name: m.name, level, model: m.avatarId, maxHp: m.hp }), id: soldierId, x: p.x, y: p.y, spawnX: p.x, spawnY: p.y, hp: m.hp, direction: 0, dungeon: 'siege', placement: 'local-siege' };
      d.entity = { id: d.id, actor: d, scene: SCENE, x: d.x, y: d.y,
        write: w => w.u32(d.id).u8(3).str(d.name).i32(d.cfgId).i32(d.model).u8(0).u16(d.level).i16(d.x).i16(d.y).u8(d.direction || 0).i32(d.hp).i32(d.maxHp).u8(d.hp <= 0 ? 1 : 0).u8(0).u16(0) };
      map.set(d.id, d); battle.troops.add(d); world.add(d.entity);
      if (target) monsterAI.engage(d, target);
    }
  }
  function command(present, t) {
    const map = dummies.get(SCENE);
    for (const d of [...battle.troops]) if (d.hp <= 0) { battle.troops.delete(d); map?.delete(d.id); }
    const alive = present.filter(p => currentHp(p.role) > 0);
    if (!alive.length) return;
    const contested = rivals(present), h = battle.holder && online(battle.holder.id);
    if (!h) {
      if (!battle.guarded) { battle.guarded = true; if (!contested) march(alive, SWORD, ARMY.guard, 2, null, true); }
    } else if (contested) battle.waveAt = t + ARMY.waveSecs * 1000;
    else if (t >= battle.waveAt) {
      battle.waveAt = t + ARMY.waveSecs * 1000; battle.waves++;
      march(alive, h.role, ARMY.wave + ARMY.perPlayer * (alive.length - 1), 4, h, battle.waves % ARMY.captainEvery === 0);
    }
    for (const d of battle.troops) {
      if (h && gap(d, h.role) > 16) { battle.troops.delete(d); map?.delete(d.id); effects.clear(d.entity); world.remove(d.entity); continue; }   // left behind by a jump
      if (d.ai?.target) continue;
      const prey = alive.map(p => [gap(d, p.role), p]).filter(([n]) => n <= 9).sort((a, b) => a[0] - b[0])[0];
      if (prey) { d.spawnX = d.x; d.spawnY = d.y; monsterAI.engage(d, prey[1]); }
    }
  }
  function stay(ws, seconds) {
    const r = ws.role, s = r.siege?.id === battle.id ? r.siege : (r.siege = { id: battle.id, stay: 0, ticks: 0, ammo: r.siege?.ammo });
    const g = guildOf(r.id); if (plays(g)) battle.came.add(g.id);
    s.stay += seconds;
    if (s.stay < (s.ticks + 1) * rules.rewards.everyMinutes * 60) return;
    s.ticks++;
    const n = battle.holder && g?.id === battle.holder.guild ? rules.rewards.holderPrestige : rules.rewards.prestige;
    if (!prestige.award(ws, 1, n)) notice(ws, `${n === rules.rewards.holderPrestige ? 'Thành viên bang thủ thành có Du Long Đao' : 'Thành viên bang công thành không có Du Long Đao'} tăng ${n} điểm danh vọng thành chiến`);
    save();
  }
  function finish(winner, text) {
    const b = battle, prev = city(), signed = guilds().filter(g => g.siege?.reg), today = dayKey(now()), won = winner?.id, joined = new Set(signed.map(g => g.id));
    dismiss(); world.remove(pedestal);
    for (const p of inside()) { send(p, S.close); p.siegeCast = null; }
    // Nobody holds the sword at the end: the defenders have lost the city, if an attacker came at all.
    if (prev && prev !== winner && (winner || signed.some(g => g !== prev && b.came.has(g.id)))) {
      const old = prev.siege.lord; delete prev.siege.lord;
      if (winner) st(winner).lord = { at: now(), rate: 0, left: old.left || 0, today: 0, yesterday: 0, day: today };
    } else if (winner && winner !== prev) st(winner).lord = { at: now(), rate: 0, left: 0, today: 0, yesterday: 0, day: today };
    for (const g of new Set([...signed, winner, prev].filter(Boolean))) { delete g.siege.reg; g.siege.done = b.id; }
    battle = null; manual = null;
    // Everybody who stayed long enough, also who has left since; once, by the `paid` mark.
    for (const r of roles()) {
      const s = r.siege;
      if (s?.id !== b.id || s.paid || s.stay < rules.rewards.stayMinutes * 60 || r.level < rules.rewards.minLevel) continue;
      const g = guildOf(r.id), times = !g ? 0 : g.id === won ? rules.rewards.win : joined.has(g.id) || g === prev ? rules.rewards.join : 0;
      if (!times) continue;
      s.paid = true;
      const exp = Math.floor(progression.requiredExp(r.level) * times), ws = online(r.id);
      if (ws) reward(ws, exp, 0); else progression.reward(r, exp, 0);
      const peer = ws || { role: r };
      prestige.awardEvent(peer, 'siegeJoin'); if (g.id === won) prestige.awardEvent(peer, 'siegeWin');
      if (ws) { refresh(ws); notice(ws, `Thưởng công thành chiến: +${exp} EXP và danh vọng thành chiến. Danh vọng được xóa lúc 0:00 thứ Hai, hãy dùng sớm.`); }
    }
    save(); tell(text); tell('Công thành chiến đã kết thúc, cám ơn mọi người đã tham gia.');
    for (const p of everyone()) { sendHead(p); sendRate(p); sword(p); }
  }
  function win(t, early) {
    const g = holder(), who = `bang chủ bang ${g.name} - ${nameOf(battle.holder.id)}`;
    finish(g, early ? `Thời gian sở hữu Du Long Đao quá ${rules.holdMinutes} phút, thành chủ Tương Dương là ${who}` : `Kết thúc công thành, thành chủ Tương Dương đã xuất hiện, ${who}.`);
  }
  // Whether the holder still may hold it.
  function check(t) {
    const h = battle.holder, ws = h && online(h.id), g = holder();
    if (!h || (ws?.entity && ws.role.scene === SCENE && currentHp(ws.role) > 0 && g && leaderId(g) === h.id)) return;
    rest(ws && currentHp(ws.role) <= 0 ? `Bang chủ ${ws.role.name} bị đánh bại, Du Long Đao được trả về Chú Kiếm Đài` : 'Du Long Đao đã quay về Chú Kiếm Đài', t);
  }
  function run(t, seconds) {
    check(t);
    const present = inside();
    for (const p of present) {
      stay(p, seconds);
      if (p.auto && !p.auto.paused) { auto?.stop(p); notice(p, 'Tàng Long Đàm cấm treo máy'); }
    }
    const since = battle.holder ? battle.holder.at : battle.idleAt, limit = (battle.holder ? rules.holdMinutes : rules.idleMinutes) * MIN;
    if (t >= battle.end) return battle.holder ? win(t, false) : finish(null, 'Thành chủ Tương Dương vẫn chưa xuất hiện.');
    if (t - since >= limit) return battle.holder ? win(t, true) : finish(null, `Du Long Đao ở trên Chú Kiếm Đài quá ${rules.idleMinutes} phút, công thành kết thúc sớm, không bên nào giành thắng lợi.`);
    if (!battle.warned && t - since >= limit - 3 * MIN) {
      battle.warned = true;
      tell(battle.holder ? `Chú ý: Thời gian sở hữu Du Long Đao đã được ${rules.holdMinutes - 3} phút, nếu tiếp tục thêm 3 phút, công thành sẽ kết thúc sớm hơn, xuất hiện thành chủ mới.`
        : `Chú ý: Du Long Đao trên Chú Kiếm Đài đã được ${rules.idleMinutes - 3} phút, 3 phút nữa không ai rút, công thành sẽ được kết thúc sớm, không bên nào giành thắng lợi`);
    }
    command(present, t);
    if (t >= battle.liveAt) { battle.liveAt = t + 3000; for (const p of present) live(p, t); }
  }

  // ---- drawing the sword and loading a cannon: a few seconds in which the player does nothing else
  function cast(ws, kind, secs, more) {
    const r = ws.role;
    ws.siegeCast = { kind, x: r.x, y: r.y, hp: currentHp(r), act: r.combat.castUntil || 0, until: now() + secs * 1000, ...more };
    send(ws, kind === 'sword' ? S.drawing : S.loading, w => w.u8(secs));
  }
  const failed = (ws, kind, text) => send(ws, kind === 'sword' ? S.drawn : S.shot, w => w.u8(0).str(text));
  function casting(ws) {
    const c = ws.siegeCast, r = ws.role;
    // Losing the sword's seconds to a blow is LOCAL; a cannon only stops for the shooter's own moves.
    const broken = r.scene !== SCENE || currentHp(r) <= 0 || r.x !== c.x || r.y !== c.y || (r.combat.castUntil || 0) !== c.act || (c.kind === 'sword' && currentHp(r) < c.hp);
    if (!broken && now() < c.until) return;
    ws.siegeCast = null;
    if (broken) return failed(ws, c.kind, c.kind === 'sword' ? 'Việc rút kiếm đã bị gián đoạn.' : 'Trạng thái phát pháo bị gián đoạn');
    if (c.kind === 'cannon') return shoot(ws, c);
    const why = refuseSword(ws, SWORD_ENTITY);
    if (why) return failed(ws, 'sword', why);
    const g = guildOf(r.id), t = now();
    battle.holder = { id: r.id, guild: g.id, at: t }; battle.warned = false; battle.waveAt = t + ARMY.waveSecs * 500; battle.waves = 0;
    world.remove(pedestal);
    send(ws, S.drawn, w => w.u8(1));
    tell(`Chúc mừng bang chủ bang ${g.name} - ${r.name} đã sử dụng thành công Du Long Đao`);
    heads();
  }
  function refuseSword(ws, id) {
    const r = ws.role, g = guildOf(r.id);
    return !battle ? 'Chưa bắt đầu công thành' : battle.holder ? 'Du Long Đao đã được rút.' : r.scene !== SCENE || id !== SWORD_ENTITY || gap(r, SWORD) > SWORD.reach ? 'Ở gần Chú Kiếm Đài có thể rút kiếm.'
      : currentHp(r) <= 0 ? 'Nhân vật đã tử vong, hãy hồi sinh trước khi hành động.'
      : leaderId(g) !== r.id ? 'Chỉ có bang chủ mới được dùng Du Long Đao' : !plays(g) ? 'Bang chưa đăng ký công thành, không thể dùng Du Long Đao'
      : r.level < SWORD.minLevel ? `Cấp ${SWORD.minLevel} trở lên mới có thể dùng Du Long Đao`
      : (!battle.guarded && !rivals(inside())) || [...battle.troops].some(d => d.hp > 0) ? 'Quân Mông Cổ còn vây quanh Chú Kiếm Đài, hãy đánh lui chúng trước.' : '';
  }

  // ---- the two cannons
  function cannonAt(ws, npc, ammo, act) {
    const c = rules.cannons[npc], spot = require(`../../../resolved-data/scene/${SCENE}.json`).npcs.find(n => n.id === npc);
    if (!c || c.ammo !== ammo) return { why: 'Công Thành Xa không hợp lệ.' };
    if (ws.role.scene !== SCENE) return { c, why: 'Không cùng bản đồ với Công Thành Xa, không thể phát pháo tầm xa' };
    return { c, why: gap(ws.role, spot) > rules.cannonReach ? `Khoảng cách quá xa ${c.name}, không thể ${act}` : '' };
  }
  const ammoOf = r => ((r.siege ||= { id: '', stay: 0, ticks: 0 }).ammo ||= {});
  function cannonInfo(ws, npc, ammo) {
    const { c } = cannonAt(ws, npc, ammo, 'bắn');
    if (c) send(ws, S.cannon, w => w.i32(npc).i32(ammo).i32(c.damage).i16(c.miss).i16(c.scope).i32(ws.role.siege?.ammo?.[ammo] || 0).i32(c.price));
  }
  function buy(ws, npc, ammo, count) {
    const { c, why } = cannonAt(ws, npc, ammo, 'mua đạn'), r = ws.role, have = r.siege?.ammo?.[ammo] || 0;
    const no = why || (count < 1 || have + count > rules.maxAmmo ? `Chỉ có thể giữ tối đa ${rules.maxAmmo} viên đạn.` : (r.copper || 0) < c.price * count ? 'Không đủ đồng.' : '');
    if (no) return notice(ws, no);
    r.copper -= c.price * count; ammoOf(r)[ammo] = have + count; save(); refresh(ws);
    send(ws, S.buy);
  }
  function fire(ws, npc, ammo, x, y) {
    const { c, why } = cannonAt(ws, npc, ammo, 'bắn'), grid = collision.maps.get(SCENE);
    const no = why || (!battle ? 'Công Thành Xa chỉ được dùng trong thời gian công thành' : currentHp(ws.role) <= 0 ? 'Nhân vật đã tử vong, hãy hồi sinh trước khi hành động.' : ws.siegeCast ? 'Đang thao tác, hãy đợi.' : !(ws.role.siege?.ammo?.[ammo] > 0) ? 'Đã hết đạn, hãy mua thêm.'
      : x < 0 || y < 0 || x >= grid.w || y >= grid.h ? 'Điểm bắn không hợp lệ.' : '');
    if (no) return failed(ws, 'cannon', no);
    cast(ws, 'cannon', rules.cannonSecs, { npc, ammo, tx: x, ty: y, c });
  }
  function shoot(ws, { ammo, tx, ty, c }) {
    const r = ws.role, grid = collision.maps.get(SCENE), drift = () => Math.floor(random() * (2 * c.miss + 1)) - c.miss;
    if (!battle || !(r.siege?.ammo?.[ammo] > 0)) return failed(ws, 'cannon', 'Công Thành Xa chỉ được dùng trong thời gian công thành');
    r.siege.ammo[ammo]--;
    const at = { x: Math.max(0, Math.min(grid.w - 1, tx + drift())), y: Math.max(0, Math.min(grid.h - 1, ty + drift())) }, hurt = [], dead = [];
    for (const p of inside()) send(p, S.fx, w => w.i32(ammo).i16(at.x).i16(at.y).i16(c.scope));
    const mine = guildOf(r.id);
    for (const p of inside()) {
      if (p === ws || gap(p.role, at) > c.scope || currentHp(p.role) <= 0 || (mine && guildOf(p.role.id) === mine) || pvp.reason(ws, p, { ignoreAuto: true })) continue;
      if (pvp.hit(ws, p, Math.max(1, Math.floor(stats(p.role).hp * c.damage / 100)), 50000, { pure: true })) (currentHp(p.role) > 0 ? hurt : dead).push(p.role.name);
    }
    for (const d of [...battle.troops]) {
      if (d.hp <= 0 || d.respawning || gap(d, at) > c.scope) continue;
      const n = Math.min(d.hp, Math.max(1, Math.floor(d.maxHp * c.damage / 100)));
      d.hp -= n; monsterAI.engage(d, ws);
      for (const p of world.observers(d.entity)) { send(p, 109, w => writeAttack(w, { attacker: r.id, target: d.id, skill: 50000, dmg: n, hp: d.hp })); send(p, 110, w => w.u32(d.id).i32(d.hp).i32(d.maxHp)); }
      (d.hp > 0 ? hurt : dead).push(d.name);
      if (d.hp <= 0) killed(d, r.id);
    }
    send(ws, S.shot, w => { w.u8(1).i32(ammo).i16(at.x).i16(at.y).i16(c.scope); for (const names of [hurt, dead]) { w.u16(names.length); for (const n of names) w.str(n); } });
    save();
  }

  // ---- time
  function pulse(t) {
    const seconds = next ? Math.min(5, Math.max(1, Math.round((t - next) / 1000) + 1)) : 1;
    next = t + 1000;
    if (!battle) {
      const s = coming(t), open = s.start <= t;
      enlistAuto(s);
      if (open && guilds().some(g => g.siege?.reg)) begin(s, t);
      else if (open && told !== s.id) { told = s.id; const g = city(); if (g) tell(`Công thành chiến đã mở, nhưng không có bang nào đăng ký công thành, bang ${g.name} tiếp tục giữ Du Long Đao.`); }
      else if (!open) {
        const left = Math.ceil((s.start - t) / MIN), key = s.id + ':' + left;
        if (rules.schedule.warnMinutes.includes(left) && told !== key) { told = key; tell(`Tương Dương công thành chiến hôm nay sẽ được mở sau ${left} phút.`); }
      }
    }
    if (battle) run(t, seconds);
    const lord = city();
    for (const p of everyone()) { sword(p); bless(p, lord, seconds); if (lord) gift(p); }
  }
  function tick(ws) {
    const t = now();
    if (ws.siegeCast) casting(ws);
    if (battle?.holder?.id === ws.role.id) check(t);
    // Fallen here, back at the side's own revive point (death.cjs revives in place while `stay` says so).
    if (battle && ws.role.scene === SCENE && ws.entity) {
      if (currentHp(ws.role) <= 0) ws.siegeFallen = true;
      else if (ws.siegeFallen) {
        ws.siegeFallen = false;
        const g = guildOf(ws.role.id), p = battle.holder && g?.id === battle.holder.guild ? rules.revive.defend : rules.revive.attack;
        Object.assign(ws.role, { x: p.x, y: p.y }); world.move(ws.entity, p.x, p.y);
        for (const peer of new Set([...world.observers(ws.entity), ws])) send(peer, 107, w => w.u32(ws.role.id).i16(p.x).i16(p.y).u8(0));
      }
    } else ws.siegeFallen = false;
    if (t >= next) pulse(t);
  }
  function login(ws) {
    sendHead(ws); sendRate(ws);
    if (!battle) return;
    if (ws.role.scene === SCENE) live(ws); else if (ws.siegeTip !== battle.id) tip(ws);
  }

  function handle(ws, id, b) {
    const size = packets.sizes[id];
    if (size === undefined) return false;
    if (b.length !== size) throw Error('siege length');
    if (!ws.ready || !ws.entity) return true;
    const i = at => b.readInt32BE(at);
    if (id === C.lord) lordPanel(ws);
    else if (id === C.gift) gift(ws, true);
    else if (id === C.list) list(ws);
    else if (id === C.date) date(ws);
    else if (id === C.register) register(ws);
    else if (id === C.tax) taxPanel(ws);
    else if (id === C.taxSet) setTax(ws, i(0));
    else if (id === C.taxTake) takeTax(ws);
    else if (id === C.cannon) cannonInfo(ws, i(0), i(4));
    else if (id === C.buy) buy(ws, i(0), i(4), i(8));
    else if (id === C.fire) fire(ws, i(0), i(4), b.readInt16BE(8), b.readInt16BE(10));
    else if (id === C.auto) setAuto(ws, b[0] === 1);
    else {
      const why = refuseSword(ws, b.readUInt32BE(0)) || (ws.siegeCast ? 'Đang thao tác, hãy đợi.' : '');
      if (why) failed(ws, 'sword', why); else cast(ws, 'sword', SWORD.drawSecs);
    }
    return true;
  }
  return { handle, tick, login, taxOf, collect,
    leave(ws) { ws.siegeCast = null; if (battle?.holder?.id === ws.role.id) rest('Du Long Đao đã quay về Chú Kiếm Đài'); },
    running: () => !!battle,                               // guild.cjs: no change of members, offices or leader meanwhile
    // death.cjs asks this about a fallen player just before reviving: here it is free and without a rose. The holder's
    // fall is booked now, since the next tick would find them standing.
    stay(ws) {
      if (!battle || ws.role.scene !== SCENE) return false;
      ws.siegeFallen = true; check(now());
      return true;
    },
    // A battle outside the schedule (operators, tests): it still needs a registered guild.
    open(mins = rules.schedule.minutes) { const t = now(); if (battle) return false; manual = { id: 'm' + t, start: t, end: t + mins * MIN }; next = 0; return guilds().some(g => g.siege?.reg); },
    state: () => battle };
};
Object.assign(module.exports, { packets, rules, slot, add, expBonus, C, S });
