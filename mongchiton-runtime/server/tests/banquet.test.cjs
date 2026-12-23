// A banquet in the world, over the real gameplay: tables, visitors, animals, restart and the end of the hour.
const { test, after } = require('node:test'), assert = require('node:assert/strict');
const { boot } = require('./fixtures/game.cjs'), { read } = require('./fixtures/client-readers.cjs');
const { NEWER } = require('../src/client-build.cjs'), rules = require('../data/feast-rules.json');
const FE = 'chunk-MOHWK6DE.js', EVE = Date.UTC(2026, 11, 24, 12, 59, 50), HOUR = 3600000;   // Thursday 19:59:50 in Vietnam

const realNow = Date.now, realRandom = Math.random, clock = { at: 0 };
Date.now = () => clock.at;
after(() => { Date.now = realNow; Math.random = realRandom; });
function world(type = 1, extra = {}, at = EVE) {
  clock.at = at; Math.random = () => .5;
  const g = boot({ scene: 20002, x: 80, y: 80, players: 3, role: { copper: 20000000, level: 50 } });
  const [a, b] = g.roles; Object.assign(a, { sex: 0 });
  for (const [r, s] of [[a, b], [b, a]]) r.wedding = { spouse: s.id, spouseName: s.name, jade: 0, at: 1, husband: a.name, wife: b.name, husbandId: a.id, favor: 30000, whispers: [] };
  Object.assign(a, extra);
  g.run = (ms = 1050) => { for (const end = clock.at + ms; clock.at < end;) { clock.at += 50; for (const ws of g.wss) if (ws.ready) g.game.extra.tick(ws); } };
  g.last = (id, ws) => g.got(id, ws).at(-1); g.view = ws => read(FE, 'N', g.last(1177, ws));
  g.banquet = g.game.extra.banquet; g.tables = () => [...g.banquet.parties.values()].flatMap(p => [...p.tables.values()]);
  g.stand = (ws, t) => { ws.role.x = t.sx; ws.role.y = t.sy; g.world.move(ws.entity, t.sx, t.sy); };
  if (type) g.pkt(g.ws, 1160, w => w.u8(type));
  return g;
}

test('booked by the panel button, both spouses are told, the tables come at 20h and go at 21h', { skip: !NEWER }, () => {
  const g = world(); g.run(1000);
  assert.equal(g.ws.role.copper, 17500000); assert.equal(g.last(1175, g.wss[1])[0], 0); assert.equal(g.tables().length, 0);
  g.run(12000); const tables = g.tables(); assert.equal(tables.length, 24);
  const npcs = require('../../resolved-data/scene/20002.json').npcs, grid = g.collision.maps.get(20002);
  for (const t of tables) { assert.equal(grid.solid(t.x, t.y) || grid.solid(t.sx, t.sy), false); assert.ok(npcs.every(n => Math.max(Math.abs(n.x - t.x), Math.abs(n.y - t.y)) > 3)); }
  const rec = g.got(103, g.wss[2]).find(b => b.readUInt32BE(2) === tables[0].id); assert.equal(rec[6], 3); assert.ok(rec.includes(Buffer.from([0, 0, 0x52, 0x09])), 'cfgId 21001');
  clock.at = EVE + HOUR + 20000; g.run(); assert.equal(g.tables().length, 0);
  assert.ok(g.got(104, g.wss[2]).some(b => b.readUInt32BE(2) === tables[0].id)); assert.equal(g.last(1175)[0], 1, 'money is waiting');
});

test('a guest clicks a table, gives, eats, and an emptied table leaves', { skip: !NEWER }, () => {
  const g = world(); g.run(12000); const c = g.wss[2], [t] = g.tables(), click = ws => g.pkt(ws, 1162, w => w.i32(0).i32(t.id));
  click(c); assert.deepEqual([g.view(c).gave, g.view(c).minCopper, g.view(c).x, g.view(c).y], [false, 50000, t.sx, t.sy]);
  g.pkt(c, 1163, w => w.i32(t.banquet.id).i32(100000)); assert.equal(c.role.copper, 19900000);
  assert.equal(g.view(c).gave, true); assert.ok(g.view(c).tableId > 0, 'sent on to a table');
  g.stand(c, t); g.pkt(c, 1164, w => w.i32(t.id)); assert.ok(c.role.exp > 0);
  t.banquet.eaten[t.index].push(1, 2, 3); g.stand(g.ws, t); click(g.ws); assert.equal(g.view().gave, true, 'the hosts need not give'); assert.equal(g.view().left, 1);
  g.pkt(g.ws, 1164, w => w.i32(t.id)); assert.ok(g.ws.role.exp > 0); assert.equal(g.tables().includes(t), false);
  assert.ok(g.got(104, c).some(b => b.readUInt32BE(2) === t.id));
  g.clear(); g.pkt(c, 1164, w => w.i32(t.id)); assert.equal(g.notices(c).length, 1, 'gone, and said so');
});

test('held alone: townsfolk give, never more than their share of the price, and it is paid once', { skip: !NEWER }, () => {
  const g = world(); g.run(12000); clock.at = EVE + HOUR / 2; g.run();
  const rows = g.ws.role.feast.gifts; assert.equal(rows.length, 9); assert.ok(rows.every(x => x.copper >= 50000 && !x.online));
  clock.at = EVE + HOUR + 20000; g.run();
  assert.ok(rows.reduce((n, x) => n + x.copper, 0) <= rules.hostCopper[1] * rules.visitors.maxShare);
  const had = g.ws.role.copper, mine = rows.reduce((n, x) => n + x.share, 0); g.pkt(g.ws, 1165); g.pkt(g.ws, 1165); assert.equal(g.ws.role.copper, had + mine);
  g.pkt(g.ws, 1161, w => w.u8(1)); const list = read(FE, 'v', g.last(1176)); assert.equal(list.mine, 0); assert.equal(list.count, rows.length); assert.equal(list.pages, Math.ceil(rows.length / 8));
  g.pkt(g.ws, 1161, w => w.u8(2)); assert.equal(read(FE, 'v', g.last(1176)).page, 2);
});

test('with a stand-in spouse all of it is for the one who plays', () => {
  const g = world(0); g.roles[1].account = require('../data/solo-rules.json').standIns.account;
  g.pkt(g.ws, 1160, w => w.u8(1)); g.run(12000); clock.at = EVE + HOUR / 2; g.run();
  const rows = g.ws.role.feast.gifts; assert.ok(rows.length); assert.ok(rows.every(x => x.share === x.copper)); assert.equal(g.roles[1].feast?.gifts?.length || 0, 0);
});

test('a restart in the middle keeps the banquet, what was eaten and what was given', () => {
  const g = world(); g.run(12000); const b = g.tables()[0].banquet; b.eaten[0] = [1, 2, 3, 4, 5]; b.guests.push(100003);
  const h = world(0, { feast: JSON.parse(JSON.stringify(g.ws.role.feast)) }, clock.at);
  h.run(); assert.equal(h.tables().length, 23); assert.equal(h.game.feast.gaveTo(h.roles[2], h.tables()[0].banquet), true);
  clock.at = EVE + 3 * 86400000; const late = world(0, { feast: JSON.parse(JSON.stringify(g.ws.role.feast)) }, clock.at);
  late.run(); assert.equal(late.tables().length, 0); assert.deepEqual(late.ws.role.feast.hosting, []);
});

test('the second type brings money mice once, and they leave with the hour', () => {
  const g = world(2); g.run(12000); const [party] = g.banquet.parties.values();
  assert.equal(g.tables().length, 60); assert.equal(party.animals.size, 20);
  const [m] = party.animals; m.hp = 0; g.run(); assert.equal(party.animals.size, 19);
  clock.at = EVE + HOUR + 20000; g.run(); assert.equal(party.animals.size && [...party.animals].some(d => g.world.instances.get(20002).entities.has(d.id)), false);
  assert.equal(world(3).banquet.places().length >= 100, true, 'room for the greatest');
});
