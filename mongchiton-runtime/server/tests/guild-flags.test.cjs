// Cờ Bang and guild levels, over the real gameplay; packets read back with the client's own readers.
const { test, after } = require('node:test'), assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path');
const { boot } = require('./fixtures/game.cjs'), { read } = require('./fixtures/client-readers.cjs');
const flags = require('../src/gameplay/guild-flags.cjs'), rules = require('../data/guild-flags.json');
const PT = 'chunk-XNBLGO5T.js', BH = 'chunk-W452CKSA.js';

const realNow = Date.now, clock = { at: Date.UTC(2026, 11, 23, 12, 30) };       // Wednesday 19:30 in Vietnam
Date.now = () => clock.at;
after(() => { Date.now = realNow; });
const STOCK = { copper: 500000000, tokens: { 1209: 100, 2031: 1000, 2032: 1000, 2033: 1000, 2034: 1000 } };
const makeGuild = (id, name, members, extra = {}) => ({ id, name, notice: '', flagName: 'Cờ ' + name, flagImg: 1, at: 1, autoJoin: false, applies: [], ...structuredClone(STOCK),
  members: members.map((m, i) => ({ id: m, rank: i ? 0 : 1, title: '', gong: 0, copper: 0, at: 1 })), ...extra });
// P1 leads A (with P3), P2 leads B; all stand by point 1 of scene 20001.
function world(extra = {}, open = Date.UTC(2026, 11, 23, 12, 30)) {
  clock.at = open;
  const g = boot({ scene: 20001, x: 78, y: 91, players: 3 });
  g.roles[0].guildData = makeGuild(1, 'Bang A', [100001, 100003], extra); g.roles[1].guildData = makeGuild(2, 'Bang B', [100002]);
  g.run = (ms = 1050) => { for (const end = clock.at + ms; clock.at < end;) { clock.at += 50; for (const ws of g.wss) g.game.extra.tick(ws); } };
  g.last = (id, ws) => g.got(id, ws).at(-1);
  g.result = ws => read(PT, 'un', g.last(1069, ws));
  g.guild = () => g.roles[0].guildData;
  g.run(); g.clear();
  return g;
}
const put = (g, ws = g.ws, point = 1) => g.pkt(ws, 1051, w => w.i32(point));
const id = 1_790_000_001;

test('the hours are Monday, Wednesday, Friday and Saturday, 19h to 21h in Vietnam', () => {
  const at = (d, h) => flags.hour(Date.UTC(2026, 11, d, h - 7));
  assert.deepEqual(at(23, 19), { open: true, seconds: 7200 });
  assert.equal(at(23, 21).open, false); assert.equal(at(23, 18).open, false);
  assert.deepEqual([21, 22, 23, 24, 25, 26, 27].map(d => at(d, 20).open), [true, false, true, false, true, true, false]);
});

test('the sixteen points lie on tiles a player can stand on, away from other solid ground', () => {
  const { CollisionMaps } = require('../src/map/collision.cjs'), data = path.join(__dirname, '../../resolved-data/');
  assert.equal(rules.points.length, 16); assert.equal(new Set(rules.points.map(p => p.id)).size, 16);
  const scenes = new Map(rules.points.map(p => [p.scene, JSON.parse(fs.readFileSync(data + `scene/${p.scene}.json`))])), maps = new CollisionMaps(scenes, data + 'map', []);
  for (const p of rules.points) for (const [dx, dy] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) assert.equal(maps.maps.get(p.scene).solid(p.x + dx, p.y + dy), false, `point ${p.id}`);
});

test('planting pays from the treasury, puts the entity on the map with its tag, and a second flag there is refused', () => {
  const g = world();
  g.pkt(g.ws, 1050);
  const before = read(PT, 'gn', g.last(1070));
  assert.equal(before.open, true); assert.equal(before.seconds, 5399); assert.equal(before.points.every(p => !p.taken), true);
  assert.deepEqual(read(PT, 'Tn', g.last(1071)), { level: 1, name: 'Cờ Bang A', img: 11, putCost: 1e7, renameCost: 1e7, imageCost: 2e7, leader: true });
  g.clear(); put(g);
  assert.deepEqual(g.result(), { op: 6, ok: true });
  assert.equal(g.guild().copper, STOCK.copper - 1e7); assert.equal(g.roles[0].flagsPut, 1);
  const seen = g.got(103, g.wss[1]).find(b => b.readUInt32BE(2) === id);
  assert.ok(seen, 'the other guild sees it'); assert.equal(seen[6], 3);
  assert.deepEqual(read(PT, 'fn', g.last(1072, g.wss[1])), [{ entity: id, guild: 'Bang A', level: 1 }]);
  put(g, g.wss[1]);
  assert.deepEqual(g.result(g.wss[1]), { op: 6, ok: false }); assert.equal(g.roles[1].guildData.copper, STOCK.copper);
  g.pkt(g.wss[1], 1050);
  const after = read(PT, 'gn', g.last(1070, g.wss[1]));
  assert.deepEqual([after.points[0].taken, after.points[0].guildName, after.points[0].hp, after.points[0].own, after.mine, after.top[0]], [true, 'Bang A', 100, false, 0, { name: 'Bang A', count: 1 }]);
});

test('planting is refused outside the hours, to members, on unknown points and with an empty treasury', () => {
  const g = world({}, Date.UTC(2026, 11, 24, 12, 30));
  put(g); assert.equal(g.result().ok, false); assert.match(g.notices().at(-1), /19h/);
  const h = world({ copper: 9999999 });
  put(h); assert.equal(h.result().ok, false); assert.equal(h.guild().copper, 9999999);
  put(h, h.wss[2]); assert.match(h.notices(h.wss[2]).at(-1), /bang chủ/);
  put(h, h.ws, 77); put(h, h.ws, -1); assert.equal(h.result().ok, false);
  assert.equal(h.game.extra['guild-flags'].entities.size, 0);
});

test('the bonuses: attack for every member, monster EXP on the map of an own flag, healing there', () => {
  const g = world({ flagLevel: 2, flagImg: 21 }), [a, b, c] = g.wss.map(ws => ws.role);
  assert.equal(flags.percent(a).attackPct, 4); assert.equal(flags.percent(c).attackPct, 4); assert.equal(flags.percent(b).attackPct, 2);
  assert.equal(flags.expBonus(a), 0);
  put(g); g.run();
  assert.equal(flags.expBonus(a), .9); assert.equal(flags.expBonus(c), .9); assert.equal(flags.expBonus(b), 0);
  assert.deepEqual(flags.bonus(a), { defPct: 4, hpPct: 7, meditation: .1 });
  a.combat.hp = 500; b.combat.hp = 500; g.run(1000);
  assert.equal(a.combat.hp, 600); assert.equal(b.combat.hp, 500);
  a.scene = 20003; g.run(); assert.equal(flags.expBonus(a), 0, 'only on that map');
});

test('hits of another guild bring the flag down, the breaker gets tokens and the flag leaves the map', () => {
  const g = world(), [a, b] = g.wss; put(g);
  const hit = ws => g.pkt(ws, 6, w => w.u32(id)), rec = g.guild().flags[0];
  hit(a); g.run(); assert.equal(rec.hp, 100, 'not the own flag');
  hit(b); hit(b); g.run(); assert.equal(rec.hp, 99, 'one blow a second');
  g.pkt(b, 200, w => w.i32(999999).u32(id)); g.run(); assert.equal(rec.hp, 99, 'an unknown skill does nothing');
  b.role.x = 70; hit(b); g.run(); assert.equal(rec.hp, 99, 'out of reach'); b.role.x = 78;
  rec.hp = 1; g.clear(); hit(b); hit(b); g.run();
  assert.deepEqual(g.guild().flags, []);
  assert.equal(g.got(111, b).length, 1);
  const won = b.role.inventory.slots.filter(s => rules.loot.items.includes(s.id)).reduce((n, s) => n + s.count, 0);
  assert.equal(won, 5);
  assert.deepEqual(read(PT, 'fn', g.last(1072, a))[0].guild, '');
  g.run(4000);
  assert.ok(g.got(104, a).some(x => x.readUInt32BE(2) === id), 'S104 after the corpse');
  assert.equal(g.game.extra['guild-flags'].entities.size, 0);
  assert.equal(flags.expBonus(a.role), 0);
  put(g, b); assert.equal(g.result(b).ok, true, 'the point is free again');
});

test('a flag survives a restart from the saved guild, mends after the hour, and goes with its guild or its days', () => {
  const g = world({ flags: [{ point: 1, hp: 40, at: Date.UTC(2026, 11, 23, 12) }, { point: 99, hp: 5, at: 0 }, null] });
  const { entities } = g.game.extra['guild-flags'];
  assert.equal(entities.size, 1); assert.equal(g.guild().flags.length, 1);
  clock.at = Date.UTC(2026, 11, 23, 14, 1); g.run();
  assert.equal(g.guild().flags[0].hp, 100);
  assert.equal(g.last(1074)[0], 0, 'the end of the hour is told');
  clock.at += 7 * 86400000; g.run(); assert.equal(entities.size, 0);
  clock.at = Date.UTC(2027, 0, 1, 12, 30); put(g); assert.equal(entities.size, 1);
  g.pkt(g.ws, 471); g.run(); assert.equal(entities.size, 0);
  assert.equal(flags.percent(g.roles[0]).attackPct, 0);
});

test('flag level: cost shown is cost paid, next picture or the old one, three levels at most', () => {
  const g = world(); g.pkt(g.ws, 451, w => w.i32(1));
  const info = read(BH, 'Gt', g.last(478));
  assert.equal(info.level, 1); assert.equal(info.max, 100);
  assert.deepEqual(Object.fromEntries(info.upgrade.map(c => [c.item, c.count])), { '-1': 1e7, 2031: 68, 2032: 68, 2033: 68, 2034: 68 });
  assert.equal(info.stock.find(s => s.item === -1).count, STOCK.copper);
  const up = img => g.pkt(g.ws, 1802, w => w.u8(img));
  up(31); assert.equal(g.guild().flagLevel, undefined, 'a picture two levels up');
  up(23); assert.equal(g.guild().flagLevel, 2); assert.equal(g.guild().tokens[2031], 932); assert.equal(g.guild().copper, STOCK.copper - 1e7);
  assert.equal(read(PT, 'Tn', g.last(1071)).img, 23);
  up(23); assert.equal(g.guild().flagLevel, 3, 'keeping the picture');
  up(23); assert.equal(g.guild().flagLevel, 3); assert.deepEqual([...g.last(481)], [18, 0]);
  const me = read(BH, '$t', g.last(475)); assert.equal(me.level, 3);
  g.pkt(g.ws, 451, w => w.i32(1)); assert.deepEqual(read(BH, 'Gt', g.last(478)).upgrade, []);
});

test('renaming the flag and changing its picture are paid once and checked', () => {
  const g = world(); put(g); const paid = STOCK.copper - 1e7;
  const rename = s => g.pkt(g.ws, 1052, w => w.str(s)), image = n => g.pkt(g.ws, 1053, w => w.u8(n));
  for (const bad of ['A', '', 'quá dài cho một lá cờ', '<b>x</b>']) { rename(bad); assert.deepEqual(g.result(), { op: 7, ok: false }); }
  for (const bad of [0, 21, 15, 255, 11]) { image(bad); assert.deepEqual(g.result(), { op: 8, ok: false }); }
  assert.equal(g.guild().copper, paid);
  g.clear(); rename('Thiên Long'); assert.equal(g.result().ok, true); assert.equal(g.guild().copper, paid - 1e7);
  assert.ok(g.got(103, g.wss[1]).some(b => b.includes(Buffer.from('Thiên Long'))), 'the standing flag is redrawn');
  image(14); assert.equal(g.result().ok, true); assert.equal(g.guild().copper, paid - 3e7);
  assert.equal(read(BH, 'Qt', g.last(1820)).flagImg, 14);
});

test('charm and rename card: the treasury pays, the seat counts, the card is only spent on a good name', () => {
  const g = world(), bag = () => g.roles[0].inventory.slots, { extra } = g.game;
  g.pkt(g.ws, 1807);
  assert.equal(bag().find(s => s.id === 9164).count, 1); assert.equal(g.guild().tokens[1209], 82);
  const room = g.roles[0].inventory; room.slots = Array.from({ length: room.pages * 30 }, (_, i) => ({ slot: 100 + i, id: 1019, count: 9999 }));
  g.pkt(g.ws, 1807); assert.equal(g.guild().tokens[1209], 82, 'a full bag costs nothing'); assert.deepEqual([...g.last(481)], [20, 0]);
  const item = { id: 9164, count: 3 };
  assert.equal(extra.use(g.ws, item, 2), true); assert.equal(item.count, 1); assert.equal(g.game.guild?.capOf?.(g.guild()) ?? 102, 102);
  room.slots = [{ slot: 100, id: rules.renameCard, count: 1 }];
  extra.use(g.ws, room.slots[0], 1); assert.deepEqual([...g.last(481)], [23, 1]); assert.equal(bag()[0].count, 1);
  g.pkt(g.ws, 1808, w => w.str('Bang B')); assert.equal(g.guild().name, 'Bang A'); assert.equal(bag().length, 1);
  g.pkt(g.ws, 1808, w => w.str('Bang Mới')); assert.equal(g.guild().name, 'Bang Mới'); assert.equal(bag().length, 0);
  g.pkt(g.ws, 1808, w => w.str('Bang Ba')); assert.equal(g.guild().name, 'Bang Mới', 'no second card');
});

test('wrong sizes are refused, and the skip-help choice is kept', () => {
  const g = world();
  for (const [op, n] of [[1050, 1], [1051, 3], [1053, 2], [1802, 0], [1807, 1]]) assert.throws(() => g.pkt(g.ws, op, w => { for (let i = 0; i < n; i++) w.u8(0); }));
  for (const op of [1052, 1808]) for (const body of [[], [0], [0, 9, 65], [0, 1, 65, 66]]) assert.throws(() => g.pkt(g.ws, op, w => { for (const v of body) w.u8(v); }), /length/);
  g.pkt(g.ws, 1805, w => w.u8(1)); g.pkt(g.ws, 451, w => w.i32(1));
  assert.equal(read(BH, 'Qt', g.last(1820)).skipHelp, true);
});
