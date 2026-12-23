// Công Thành Chiến: C1580-1591 and 1593 / S1600-1620, read back with the client's own readers.
const test = require('node:test');
const assert = require('node:assert/strict');
const { boot } = require('./fixtures/game.cjs');
const { read } = require('./fixtures/client-readers.cjs');
const siege = require('../src/gameplay/siege.cjs');
const { requiredExp } = require('../src/gameplay/progression.cjs');
const { rules, slot } = siege, FILE = 'chunk-7OQ5SQ62.js', MIN = 60000, SWORD = 1790000001;
const SUNDAY = Date.parse('2026-12-27T20:00:00+07:00');       // a battle hour

const real = Date.now;
let clock = SUNDAY - 3600000;
test.beforeEach(() => { clock = SUNDAY - 3600000; Date.now = () => clock; });
test.afterEach(() => { Date.now = real; });

// Player i leads guild i + 1, standing beside Chú Kiếm Đài.
function war(players, { reg = [], lord = -1, tokens = 1, ...more } = {}) {
  const g = boot({ scene: 20037, x: 41, y: 19, maps: [20037, 20002], players, ...more });
  g.wss.forEach((ws, i) => {
    const r = ws.role;
    r.guildData = { id: i + 1, name: 'Bang' + i, notice: '', copper: 0, applies: [], members: [{ id: r.id, rank: 1, title: '', gong: 0, copper: 0, at: 0 }], tokens: { 1209: tokens } };
    if (reg.includes(i)) r.guildData.siege = { reg: true };
    if (i === lord) r.guildData.siege = { ...r.guildData.siege, lord: { at: 0, rate: 0, left: 0, today: 0, yesterday: 0, day: '', took: '' } };
  });
  g.siege = g.game.extra.siege;
  g.beat = (ms = 1000) => { clock += ms; for (const ws of g.wss) if (g.clients.has(ws)) g.siege.tick(ws); };
  g.run = (minutes, each = () => {}) => { for (let i = 0; i < minutes * 12; i++) { g.beat(5000); each(); } };
  g.rout = () => { for (const d of g.siege.state()?.troops || []) d.hp = 0; };
  g.last = (id, name, ws) => read(FILE, name, g.got(id, ws).at(-1));
  g.draw = (ws = g.ws) => { g.pkt(ws, 1591, w => w.u32(SWORD)); g.beat(5000); return g.siege.state()?.holder?.id === ws.role.id; };
  return g;
}

test('the hour is Sunday 20:00-21:00 in Vietnam', () => {
  assert.equal(slot(SUNDAY - 1).start, SUNDAY); assert.equal(slot(SUNDAY + 59 * MIN).start, SUNDAY);
  assert.equal(slot(SUNDAY + 60 * MIN).start, SUNDAY + 7 * 86400000); assert.equal(slot(SUNDAY).id, '2026-12-27');
});

test('registration: leader, one Bang Chủ Lệnh, once; the list, the date and automatic mode', () => {
  const g = war(2, { lord: 1 });
  g.pkt(g.ws, 1583); const d = g.got(1603)[0]; assert.deepEqual([d.readDoubleBE(0), d[8], d[9], d.length], [SUNDAY, 0, 1, 10]);
  g.pkt(g.ws, 1584); assert.equal(g.got(1604).length, 1); assert.equal(g.ws.role.guildData.tokens[1209], 0);
  g.pkt(g.ws, 1584); assert.equal(g.got(1604).length, 1); assert.match(g.notices().at(-1), /đã đăng ký/);
  assert.deepEqual(g.last(1602, 'R'), [{ at: SUNDAY, defend: 'Bang1', attack: ['Bang0'] }]);
  g.ws.role.guildData.siege.reg = false;
  g.pkt(g.ws, 1584); assert.match(g.notices().at(-1), /Bang Chủ Lệnh/); assert.equal(g.got(1604).length, 1);
  g.ws.role.guildData.tokens[1209] = 2; g.pkt(g.ws, 1593, w => w.u8(1));
  assert.deepEqual([g.ws.role.guildData.siege.reg, g.ws.role.guildData.tokens[1209], g.got(1603).at(-1)[8]], [true, 1, 1]);
  g.ws.role.guildData.members[0].rank = 0;
  g.pkt(g.ws, 1584); assert.match(g.notices().at(-1), /Chỉ có bang chủ/);
  g.pkt(g.ws, 1593, w => w.u8(0)); assert.equal(g.ws.role.guildData.siege.auto, true); assert.equal(g.got(1603).at(-1)[9], 0);
});

test('one guild against the Mongol army: guards, five seconds, twenty minutes, city, rewards once', () => {
  const g = war(1, { reg: [0] }), r = g.ws.role;
  g.beat(); assert.equal(g.siege.state(), null, 'not before the hour');
  g.pkt(g.ws, 1591, w => w.u32(SWORD)); assert.match(read(FILE, 'g', g.got(1613)[0]).text, /Chưa bắt đầu/);
  clock = SUNDAY; g.beat(0);
  const b = g.siege.state(); assert.equal(b.troops.size, rules.mongols.guard);
  const models = require('../../resolved-data/volamcm/monster-models.json');
  for (const d of b.troops) { assert.equal(d.name, models[d.cfgId].name); assert.equal(d.maxHp, models[d.cfgId].hp); assert.equal(g.collision.maps.get(20037).solid(d.x, d.y), false); }
  assert.deepEqual(g.last(1615, 'L'), { guildId: 0, lordId: 0, guildName: '' });
  assert.equal(g.last(1614, 'h').held, false); assert.equal(g.last(1618, 'b').npcId, 1680);
  assert.equal(g.draw(), false); assert.match(read(FILE, 'g', g.got(1613).at(-1)).text, /Quân Mông Cổ/);
  g.rout(); g.beat(); assert.equal(g.draw(), true);
  assert.deepEqual(g.last(1615, 'L'), { guildId: 1, lordId: r.id, guildName: 'Bang0' });
  assert.deepEqual([g.last(1614, 'h').held, g.last(1614, 'h').leader], [true, 'P0']);
  g.run(5, () => {}); assert.ok(b.troops.size > 0 && b.troops.size <= rules.mongols.max, 'waves come, up to the cap');
  const level = r.level; r.exp = 0;
  g.run(16, g.rout);
  assert.equal(g.siege.state(), null); assert.equal(g.got(1620).length, 1);
  assert.ok(r.guildData.siege.lord && !r.guildData.siege.reg); assert.equal(r.siege.paid, true);
  let want = Math.floor(requiredExp(level) * rules.rewards.win), have = r.exp; for (let l = level; l < r.level; l++) have += requiredExp(l);
  assert.equal(have, want);
  assert.ok(r.prestige.siege >= 350 + 20, 'danh vọng ' + r.prestige.siege);
  const sword = r.inventory.slots.filter(it => it.id === 115101); assert.equal(sword.length, 1); assert.equal(sword[0].bind, true);
  assert.equal(r.inventory.slots.filter(it => it.id === 3300).reduce((n, it) => n + it.count, 0), 6);
  const exp = r.exp; g.run(2); assert.equal(r.exp, exp); assert.equal(g.siege.state(), null, 'decided for today');
  assert.equal(r.inventory.slots.filter(it => it.id === 3300).reduce((n, it) => n + it.count, 0), 6, 'one gift a day');
  g.pkt(g.ws, 1580); const p = g.last(1600, 'M'); assert.deepEqual([p.guildId, p.leader, p.names[1]], [1, 'P0', 'P0']);
  assert.ok(siege.expBonus(r) >= rules.lord.exp);
  sword[0].slot = 17; assert.deepEqual(siege.add(r), rules.sword.add);
});

test('two guilds: no army, the sword falls back when its holder dies, moves away or logs out', () => {
  const g = war(2, { reg: [0, 1] }), [a, b] = g.wss;
  clock = SUNDAY; g.beat(0); assert.equal(g.siege.state().troops.size, 0);
  assert.equal(g.draw(a), true);
  assert.equal(g.draw(b), false); assert.match(read(FILE, 'g', g.got(1613, b).at(-1)).text, /đã được rút/);
  a.role.combat.hp = 0; g.beat(50); assert.equal(g.siege.state().holder, null);
  assert.match(g.notices(b).at(-1), /P0 bị đánh bại/);
  assert.equal(g.draw(b), true);
  a.role.combat.hp = 100; g.beat(50); assert.deepEqual([a.role.x, a.role.y], [rules.revive.attack.x, rules.revive.attack.y]);
  g.siege.leave(b); assert.equal(g.siege.state().holder, null);
  Object.assign(a.role, { x: 41, y: 19 }); assert.equal(g.draw(a), true); a.role.combat.hp = 0; assert.equal(g.siege.stay(a), true); assert.equal(g.siege.state().holder, null, 'a revive faster than the tick');
  a.role.combat.hp = 100; a.role.scene = 20001; assert.equal(g.siege.stay(a), false); a.role.scene = 20037;
  g.pkt(b, 1591, w => w.u32(SWORD)); b.role.x++; g.beat(1000); assert.equal(g.siege.state().holder, null, 'a step ends the drawing');
  b.role.x--; assert.equal(g.draw(b), true);
  b.role.scene = 20002; g.beat(); assert.equal(g.siege.state().holder, null); assert.match(g.notices(a).at(-1), /quay về Chú Kiếm Đài/);
});

test('the defender loses the city when attackers came and nobody holds the sword', () => {
  const g = war(2, { reg: [0], lord: 1 }), old = g.wss[1].role;
  g.beat(); assert.equal(old.inventory.slots.some(it => it.id === 115101), true);
  clock = SUNDAY; g.beat(0); assert.equal(old.inventory.slots.some(it => it.id === 115101), false, 'the sword goes back to its pedestal');
  g.run(21, g.rout);
  assert.equal(g.siege.state(), null); assert.equal(old.guildData.siege.lord, undefined);
  assert.equal(siege.expBonus(old), 0);
});

test('nobody registered: the lord keeps the city; a paid registration survives a restart', () => {
  const g = war(1, { lord: 0 });
  clock = SUNDAY; g.beat(0); assert.equal(g.siege.state(), null); assert.match(g.notices().join(' '), /tiếp tục giữ/); assert.ok(g.ws.role.guildData.siege.lord);
  const h = war(1, { reg: [0] }); clock = SUNDAY + 30 * MIN; h.beat(0);
  assert.equal(h.siege.state().holder, null, 'a server started inside the hour runs the battle'); assert.equal(h.siege.state().end, SUNDAY + 60 * MIN);
});

test('tax: only the lord, within the limits, half the pool once a day', () => {
  const g = war(2, { lord: 0 }), [a, b] = g.wss;
  g.pkt(a, 1586, w => w.i32(600)); assert.match(g.notices(a).at(-1), /từ 0% đến 5%/); assert.equal(g.got(1606, a).length, 0);
  g.pkt(b, 1586, w => w.i32(100)); assert.match(g.notices(b).at(-1), /Chỉ có thành chủ/);
  g.pkt(a, 1586, w => w.i32(500)); assert.equal(g.got(1606, a).length, 1); assert.equal(g.got(1616, b).at(-1).readInt32BE(0), 500);
  b.role.scene = 20002; assert.equal(g.siege.taxOf(b, 1999), 99); b.role.scene = 20001; assert.equal(g.siege.taxOf(b, 1999), 0);
  g.siege.collect(1000); const before = a.role.copper || 0;
  g.pkt(b, 1587); assert.equal(g.got(1607, b).length, 0);
  g.pkt(a, 1587); g.pkt(a, 1587); assert.equal(g.got(1607, a).length, 1); assert.equal(a.role.copper - before, 500);
  clock += 86400000; g.pkt(a, 1585);
  assert.deepEqual(g.last(1605, 'A', a), { rate: 500, yesterday: 1000, left: 500, a: 50, b: 0, c: 5 });
});

test('cannons: buying, ten seconds of loading, the shot; refusals answer too', () => {
  const g = war(2, { reg: [0, 1] }), [a, b] = g.wss;
  const place = (ws, x, y) => { ws.role.x = x; ws.role.y = y; g.world.move(ws.entity, x, y); };
  const buy = n => g.pkt(a, 1589, w => w.i32(1761).i32(501).i32(n)), fire = (x, y) => g.pkt(a, 1590, w => w.i32(1761).i32(501).i16(x).i16(y));
  a.role.copper = 5000; buy(1); assert.equal(g.got(1609).length, 0); assert.match(g.notices().at(-1), /xa/);
  place(a, 142, 85); buy(-1); buy(2 ** 31 - 1); buy(3); assert.equal(g.got(1609).length, 0); assert.equal(a.role.copper, 5000);
  buy(2); assert.equal(g.got(1609).length, 1); assert.equal(a.role.copper, 1000);
  g.pkt(a, 1588, w => w.i32(1761).i32(501)); assert.deepEqual(g.last(1608, 'D'), { npcId: 1761, ammo: 501, damage: 15, miss: 2, scope: 3, count: 2, price: 2000 });
  fire(50, 50); assert.match(g.last(1611, 'g').text, /trong thời gian công thành/);
  clock = SUNDAY; g.beat(0); a.role.combat.pkMode = b.role.combat.pkMode = 3;
  fire(-1, 5); assert.match(g.last(1611, 'g').text, /không hợp lệ/);
  fire(b.role.x, b.role.y); assert.equal(g.got(1610).at(-1)[0], 10);
  g.beat(9000); assert.equal(a.role.siege.ammo[501], 2); g.beat(1000);
  const shot = g.last(1611, 'g'); assert.equal(shot.ok, true); assert.equal(a.role.siege.ammo[501], 1); assert.equal(read(FILE, 'k', g.got(1617, b)[0]).scope, 3);
  fire(50, 50); a.role.x--; g.beat(500); assert.match(g.last(1611, 'g').text, /gián đoạn/); assert.equal(a.role.siege.ammo[501], 1);
});

test('exact sizes; players without a guild get answers', () => {
  const g = war(1); delete g.ws.role.guildData;
  for (const [id, n] of Object.entries(siege.packets.sizes)) assert.throws(() => g.pkt(g.ws, +id, w => { for (let i = 0; i <= n; i++) w.u8(1); }), /length/);
  for (const id of [1580, 1581, 1582, 1583, 1584, 1585, 1587]) assert.equal(g.pkt(g.ws, id), true);
  assert.deepEqual([g.last(1600, 'M').guildId, g.last(1602, 'R').length, g.last(1605, 'A').rate], [0, 0, 0]);
  g.pkt(g.ws, 1586, w => w.i32(-5)); g.pkt(g.ws, 1588, w => w.i32(9).i32(9)); g.pkt(g.ws, 1590, w => w.i32(9).i32(9).i16(0).i16(0)); assert.equal(g.last(1611, 'g').ok, false);
  g.pkt(g.ws, 1591, w => w.u32(5)); assert.equal(g.got(1613).at(-1)[0], 0);
});
