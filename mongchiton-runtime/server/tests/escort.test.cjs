// Vận tiêu over the real gameplay: alone, through a portal, attacked, robbed, and with a guild. Read with the client's readers.
const { test, after } = require('node:test'), assert = require('node:assert/strict');
const { boot } = require('./fixtures/game.cjs'), { read } = require('./fixtures/client-readers.cjs');
const escort = require('../src/gameplay/escort.cjs'), rules = require('../data/escort.json');
const PT = 'chunk-XNBLGO5T.js', MAPS = [20001, 20002, 20003, 20004, 20005];

// Readers `on` (S1060) and `cn` (S1065), field for field; the shared reader cannot cut their arrow helper `Ot` out.
function body(b, fn) {
  let at = 0; const take = n => (at += n) - n, q = { u8: () => b[take(1)], u16: () => b.readUInt16BE(take(2)), i32: () => b.readInt32BE(take(4)), f64: () => b.readDoubleBE(take(8)), str: () => { const n = q.u16(); return b.toString('utf8', take(n), at); } };
  q.list = one => Array.from({ length: q.u8() }, one); q.goods = () => q.list(() => ({ id: q.i32(), count: q.i32(), name: q.str(), icon: q.i32() }));
  const out = fn(q); assert.equal(at, b.length); return out;
}
const readCarts = b => body(b, q => ({ kind: q.u8(), carts: q.list(() => ({ enable: q.u8() === 1, id: q.i32(), name: q.str(), hp: q.i32(), recover: q.i32(), speed: q.i32(), punish: q.i32(),
  line: q.list(() => ({ scene: q.i32(), level: q.u16(), name: q.str() })), needLevel: q.u16(), deposit: q.f64(), needGong: q.i32(), rewardGong: q.i32(), rewardExp: q.f64(), rewardQi: q.i32(), rewardCopper: q.f64(), goods: q.goods() })), times: q.u8(), vll: q.u8() === 1 }));
const readPrize = b => body(b, q => ({ gong: q.i32(), exp: q.f64(), qi: q.i32(), copper: q.f64(), goods: q.goods(), vll: q.u8() === 1 }));

const realNow = Date.now, realRandom = Math.random, clock = { at: 0 };
Date.now = () => clock.at;
after(() => { Date.now = realNow; Math.random = realRandom; });
const npc = (g, scene, id) => g.game.extra.escort && g.collision && require(`../../resolved-data/scene/${scene}.json`).npcs.find(n => n.id === id);

function world(opts = {}) {
  clock.at = Date.UTC(2026, 11, 22, 3); Math.random = () => .5;
  const g = boot({ scene: 20002, x: 137, y: 79, maps: MAPS, ...opts, role: { copper: 1000000, level: 60, ...opts.role } });
  g.escort = g.game.extra.escort;
  g.run = (ms = 1050, step) => { for (const end = clock.at + ms; clock.at < end;) { clock.at += 50; step?.(); for (const ws of g.wss) if (ws.ready) g.game.extra.tick(ws); } };
  g.last = (id, ws) => g.got(id, ws).at(-1);
  g.state = ws => read(PT, 'pn', g.last(1063, ws)); g.result = ws => read(PT, 'un', g.last(1069, ws));
  g.accept = (kind = 1, cart = 1, scene = 20005, ws = g.ws) => { g.pkt(ws, 1041, w => w.u8(kind).i32(cart).i32(scene)); return g.result(ws); };
  g.move = (x, y, ws = g.ws) => { ws.role.x = x; ws.role.y = y; g.world.move(ws.entity, x, y); };
  g.enter = (scene, x, y, ws = g.ws) => { g.world.remove(ws.entity); Object.assign(ws.role, { scene, x, y }); Object.assign(ws.entity, { scene, x, y }); g.game.dummy(ws); g.world.add(ws.entity); };
  // Puts cart and owner before the receiving NPC of `scene`.
  g.arrive = (scene = 20005) => { const d = rules.destinations.find(x => x.scene === scene), n = npc(g, scene, d.npc), at = g.free(scene, n.x, n.y); g.escort.carts.get(g.ws.role.id) && (Object.assign(g.ws.role.escort.run, { scene, ...at, away: 0 })); g.enter(scene, at.x, at.y); g.escort.leave(g.ws); g.run(); };
  g.free = (scene, x, y) => { for (let r = 1; r < 9; r++) for (let dx = -r; dx <= r; dx++) for (let dy = -r; dy <= r; dy++) if (!g.collision.maps.get(scene).solid(x + dx, y + dy)) return { x: x + dx, y: y + dy }; };
  g.count = (id, r = g.ws.role) => r.inventory.slots.filter(s => s.id === id).reduce((n, s) => n + s.count, 0);
  for (const ws of g.wss) g.escort.login(ws);
  return g;
}
const makeGuild = (g, ids, extra = {}) => { g.roles[0].guildData = { id: 7, name: 'Bang A', notice: '', flagName: 'Cờ', flagImg: 1, at: 1, applies: [], copper: 1e8, tokens: { 2031: 100, 2032: 100, 2033: 100, 2034: 100 },
  members: ids.map((id, i) => ({ id, rank: i ? 0 : 1, title: '', gong: 50, tokenGong: 50, copper: 0, at: 1 })), ...extra }; return g.roles[0].guildData; };

test('login sends the state that opens the client pages, with both NPCs', () => {
  const g = world(), s = g.state();
  assert.deepEqual([s.type, s.status, s.canSelf, s.canGuild, s.endNpc], [0, 0, true, false, 0]);
  assert.deepEqual(s.acceptRef, { id: 1643, name: 'Hàn Nã Sơn', sceneId: 20002, sceneName: 'Tương Dương', x: 139, y: 77 });
  for (const d of rules.destinations) assert.ok(npc(g, d.scene, d.npc), `receiver in ${d.scene}`);
  assert.equal(world({ role: { level: 24 } }).state().canSelf, false);
});

test('the cart list and the upgrade list, as the client reads them', () => {
  const g = world(); g.pkt(g.ws, 1040, w => w.u8(1));
  const l = readCarts(g.last(1060));
  assert.deepEqual(l.carts.map(c => c.enable), [true, true, true, false, false, false, false, false, false]);
  assert.deepEqual([l.kind, l.times, l.vll, l.carts[0].line.map(x => x.scene)], [1, 3, false, [20005, 20013, 20015]]);
  assert.ok(l.carts[0].goods.every(x => x.name && x.icon));
  for (const [a, b] of l.carts.slice(1).map((c, i) => [l.carts[i], c])) assert.ok(b.rewardExp > a.rewardExp && b.hp > a.hp && b.deposit > a.deposit);
  g.pkt(g.ws, 1047); assert.equal(read(PT, 'ln', g.last(1067)).filter(x => x.enable).length, 3);
  g.pkt(g.ws, 1040, w => w.u8(200)); assert.equal(readCarts(g.last(1060)).kind, 1);
});

test('accepting: refused away from the NPC, too low, too poor or a locked cart; paid once; one run at a time', () => {
  const g = world(), r = g.ws.role;
  for (const [k, c, s] of [[3, 1, 20005], [1, 0, 20005], [1, 1, 20001], [1, 5, 20005], [2, 1, 20005], [1, -1, -1]]) assert.equal(g.accept(k, c, s).ok, false);
  g.move(100, 80); assert.equal(g.accept().ok, false); g.move(137, 79);
  r.copper = 9999; assert.equal(g.accept().ok, false); assert.equal(r.copper, 9999);
  r.copper = 1000000; assert.deepEqual(g.accept(), { op: 1, ok: true }); assert.equal(r.copper, 990000);
  const s = g.state(); assert.deepEqual([s.type, s.status, s.dest, s.endRef.id, s.left, s.owner, s.canReceive], [1, 10, 20005, 1686, 1800, true, false]);
  const cart = read(PT, 'dn', g.last(1068)); assert.equal(cart.owner, 'P0'); assert.equal(cart.scene, 20002);
  const seen = g.got(103).find(b => b.readUInt32BE(2) === cart.entity); assert.equal(seen[6], 4, 'an entity the client cannot aim at');
  assert.equal(g.accept().ok, false); assert.equal(r.escort.self, 1); assert.equal(r.copper, 990000);
  g.pkt(g.ws, 1044); assert.equal(g.got(1065).length, 0); g.pkt(g.ws, 1045, w => w.i32(1001)); assert.equal(g.result().ok, false);
});

test('the cart walks after its owner on open ground, at its own pace', () => {
  const g = world(); g.accept();
  const run = g.ws.role.escort.run, grid = g.collision.maps.get(20002), goal = { x: 120, y: 90 };
  for (let i = 0; grid.solid(goal.x, goal.y) || !escort.route(grid, run, goal, 0); i++) goal.x = 120 + i;
  const way = escort.route(grid, run, goal, 2).length; g.move(goal.x, goal.y); g.clear();
  let last = { x: run.x, y: run.y };
  g.run(1000, () => { if (run.x !== last.x || run.y !== last.y) { assert.ok(grid.canStep(last.x, last.y, run.x, run.y)); last = { x: run.x, y: run.y }; } });
  const first = g.got(105).length; assert.ok(first >= 3 && first <= 6, `${first} steps in a second`);
  g.run(10000); assert.ok(Math.max(Math.abs(run.x - goal.x), Math.abs(run.y - goal.y)) <= rules.follow, 'it arrives beside him');
  assert.equal(g.got(105).length, way);
});

test('through a portal it comes along; after a jump it waits, warns and is lost', () => {
  const g = world(); g.accept(); const run = g.ws.role.escort.run;
  const gate = require('../../resolved-data/scene/20002.json').trans.find(t => t.target === 20003), at = g.free(20002, gate.x, gate.y);
  Object.assign(run, at); g.move(at.x, at.y); g.run(200);
  g.enter(20003, 10, 32); g.run(200); assert.equal(run.scene, 20003); assert.equal(run.away, 0);
  assert.equal(g.world.instances.get(20003).entities.has(read(PT, 'dn', g.last(1068)).entity), true);
  g.enter(20001, 90, 94); g.run(200); assert.equal(run.scene, 20003);
  const bar = read(PT, 'rn', g.last(1066)); assert.deepEqual([bar.state, bar.minutes, bar.range, bar.scene, bar.seconds], [0, 5, 25, 20003, 300]);
  g.enter(20003, 10, 32); g.run(200); assert.equal(read(PT, 'rn', g.last(1066)).state, 1);
  g.enter(20001, 90, 94); g.run(301000);
  assert.equal(run.status, 13); assert.equal(read(PT, 'rn', g.last(1066)).state, 2); assert.equal(g.state().status, 13);
  assert.equal(g.escort.carts.size, 0); assert.equal(g.ws.role.copper, 990000, 'the deposit is gone');
  assert.equal(g.accept().ok, false); g.pkt(g.ws, 1046); assert.deepEqual(g.result(), { op: 3, ok: true }); assert.equal(g.state().type, 0);
});

test('handing in: a choice of one item, everything once, the deposit back, and nothing with a full bag', () => {
  const g = world(), r = g.ws.role; g.accept(1, 3); g.arrive();
  assert.equal(g.state().canReceive, true);
  g.pkt(g.ws, 1044); const p = readPrize(g.last(1065)); assert.equal(p.vll, false); assert.equal(p.exp, g.escort.prize(r, rules.carts[2], 1).exp);
  const send = id => { g.pkt(g.ws, 1045, w => w.i32(id)); return g.result(); };
  assert.equal(send(999).ok, false);
  const inv = r.inventory, kept = inv.slots; inv.slots = Array.from({ length: inv.pages * 30 }, (_, i) => ({ slot: 100 + i, id: 1019, count: 9999 }));
  assert.equal(send(1001).ok, false); assert.ok(r.escort.run); inv.slots = kept;
  const before = { exp: r.exp, copper: r.copper, qi: r.zhenqi?.now || 0, n: g.count(1001) };
  assert.equal(send(1001).ok, true); assert.equal(send(1001).ok, false);
  assert.deepEqual([r.exp - before.exp, r.copper - before.copper, r.zhenqi.now - before.qi, g.count(1001) - before.n], [p.exp, p.copper + 40000, p.qi, p.goods[0].count]);
  assert.equal(r.escorts, 1); assert.equal(g.escort.carts.size, 0); assert.equal(g.state().type, 0);
});

test('Võ Lâm Lệnh doubles the reward, the day has three runs, the next day has them again', () => {
  const g = world(), r = g.ws.role; r.combat.effects ||= {}; r.combat.effects[80000] = { until: clock.at + 3600000 };
  g.accept(); g.arrive(); g.pkt(g.ws, 1044); const p = readPrize(g.last(1065)), one = g.escort.prize(r, rules.carts[0], 1), had = [r.exp, g.count(1003)];
  assert.deepEqual([p.vll, p.exp, p.copper, p.qi], [true, one.exp * 2, one.copper * 2, one.qi * 2]);
  g.pkt(g.ws, 1045, w => w.i32(1003)); assert.deepEqual([r.exp - had[0], g.count(1003) - had[1]], [one.exp * 2, one.goods[1][1] * 2]);
  for (let i = 1; i < 3; i++) { g.enter(20002, 137, 79); assert.equal(g.accept().ok, true); g.arrive(); g.pkt(g.ws, 1045, w => w.i32(1001)); assert.equal(g.result().ok, true); }
  g.enter(20002, 137, 79); assert.equal(g.accept().ok, false); assert.equal(g.state().canSelf, false);
  clock.at += 86400000; g.run(); assert.equal(g.state().canSelf, true); assert.equal(g.accept().ok, true);
});

test('time runs out, and a relog neither saves nor loses a run', () => {
  const g = world(); g.accept(); const run = g.ws.role.escort.run; run.hp = 700;
  g.escort.leave(g.ws); assert.equal(g.escort.carts.size, 0);
  const saved = g.ws.role.escort = JSON.parse(JSON.stringify(g.ws.role.escort)); clock.at += 60000;
  g.escort.login(g.ws); assert.equal(g.state().left, 1740);
  g.run(); assert.equal(g.escort.carts.size, 1); assert.equal(saved.run.hp, 700); assert.equal(saved.run.away, 0);
  clock.at += 1740000; g.run(); assert.equal(g.state().status, 13); assert.equal(g.escort.carts.size, 0);
});

test('bandits come on the way, strike the cart, can be killed and leave with it', () => {
  const g = world(); g.accept(); const cart = g.escort.carts.get(g.ws.role.id), run = cart.run, actors = g.game.dummies?.get?.(20002);
  cart.steps = rules.bandits.everySteps; g.run(100);
  assert.equal(cart.waves, 1); assert.ok(cart.bandits.size >= 2);
  const [d] = cart.bandits; assert.equal(d.level, 60); assert.ok(g.got(103).some(b => b.readUInt32BE(2) === d.id));
  for (const x of cart.bandits) { x.x = run.x + 1; x.y = run.y; x.hp = x.maxHp; }
  const hp = run.hp; g.run(100); assert.equal(run.hp, hp - cart.bandits.size * 15);
  const n = cart.bandits.size; d.hp = 0; g.run(100); assert.equal(cart.bandits.size, n - 1);
  if (actors) assert.equal(actors.has(d.id), false);
  run.hp = 1; g.run(2000); assert.equal(run.status, 13); assert.equal(cart.bandits.size, 0); assert.match(g.notices().at(-1), /bọn cướp/);
});

test('robbing: only high carts and levels, on PK maps, never the own guild; the robber is paid once', () => {
  const g = world({ players: 2, role: { level: 90, pkMode: 3 } }), [a, b] = g.wss; makeGuild(g, [100001], { cart: 9 });
  assert.equal(g.accept(1, 4).ok, true);
  const run = a.role.escort.run, at = g.free(20003, 60, 60);
  g.escort.leave(a); Object.assign(run, { scene: 20003, ...at, away: 0 }); g.enter(20003, at.x, at.y); g.enter(20003, at.x, at.y, b); g.clear(); g.run(100);
  const cart = g.escort.carts.get(a.role.id), hit = () => { g.pkt(b, 6, w => w.u32(cart.entity.id)); g.run(1100); };
  assert.equal(g.got(103, b).find(x => x.readUInt32BE(2) === cart.entity.id)[6], 3, 'the robber can aim at it');
  assert.equal(g.got(103, a).find(x => x.readUInt32BE(2) === cart.entity.id)[6], 4);
  b.role.pkMode = 0; hit(); assert.equal(run.hp, 2500, 'the peace mode robs nobody'); assert.ok(g.notices(b).at(-1));
  b.role.pkMode = 3; hit(); assert.equal(run.hp, 2450);
  run.hp = 1; const exp = b.role.exp; hit(); hit();
  assert.equal(run.status, 13); assert.ok(b.role.exp > exp); assert.equal(b.role.escort.robs, 1);
  assert.equal(b.role.exp - exp, Math.floor(g.escort.prize(b.role, rules.carts[3], 1).exp / 2));
});

test('a guild run: invitation, confirmation, everyone paid once, contribution and the lost token', () => {
  const g = world({ players: 3 }), [a, b, c] = g.wss, guild = makeGuild(g, [100001, 100002, 100003]);
  assert.equal(g.accept(1, 1, 20005, b).ok, true);
  assert.equal(g.accept(2, 1, 20005, c).ok, false, 'members cannot start it');
  assert.equal(g.accept(2, 1).ok, true);
  const ask = read(PT, 'sn', g.last(1061, c)); assert.deepEqual([ask.leader, ask.dest, ask.seconds], ['P0', 20005, 30]);
  g.pkt(b, 1042, w => w.u8(1)); assert.equal(g.last(1062, b)[0], 1); assert.equal(b.role.escort.run.kind, 1);
  g.pkt(b, 1043, w => w.u8(1)); assert.deepEqual([...g.last(1064, b)], [1, 5]); assert.equal(b.role.escort.run.kind, 2);
  g.pkt(c, 1042, w => w.u8(0)); g.pkt(c, 1042, w => w.u8(1)); assert.equal(g.last(1064, c)[0], 0, 'the invitation is gone');
  assert.equal(g.state(b).owner, false); assert.equal(a.role.escort.run.members.length, 1);
  g.arrive(); g.pkt(b, 1045, w => w.i32(1001)); assert.equal(g.result(b).ok, false, 'he is not there');
  const gong = guild.members[0].gong; g.pkt(a, 1045, w => w.i32(1001)); assert.equal(g.result(a).ok, true); assert.equal(guild.members[0].gong, gong + 2);
  const d = g.ws.role; g.enter(20005, d.x, d.y, b); g.pkt(b, 1045, w => w.i32(1003)); assert.equal(g.result(b).ok, true);
  g.pkt(b, 1045, w => w.i32(1003)); assert.equal(g.result(b).ok, false);
  g.enter(20002, 137, 79); assert.equal(g.accept(2, 1).ok, false, 'one a day');
  clock.at += 86400000; g.run(); g.accept(2, 1); const tokens = guild.tokens[2031], had = guild.members[0].gong;
  g.pkt(a, 1046); assert.equal(guild.tokens[2031], tokens - 1); assert.equal(guild.members[0].gong, had - 2);
});

test('cart upgrade and name: the leader, the treasury, nine levels', () => {
  const g = world({ players: 2 }), guild = makeGuild(g, [100001, 100002]), up = ws => { g.pkt(ws, 1049); return g.result(ws); };
  assert.equal(up(g.wss[1]).ok, false);
  g.pkt(g.ws, 1047); const cost = read(PT, 'ln', g.last(1067)).filter(x => x.enable).at(-1);
  assert.deepEqual(up(g.ws), { op: 5, ok: true }); assert.equal(guild.cart, 4); assert.equal(guild.copper, 1e8 - cost.copper); assert.equal(guild.tokens[2031], 100 - cost.items[0].count);
  guild.cart = 9; assert.equal(up(g.ws).ok, false); guild.cart = 5; guild.tokens = {}; assert.equal(up(g.ws).ok, false); assert.equal(guild.cart, 5);
  const name = (id, s) => { g.pkt(g.ws, 1048, w => w.i32(id).str(s)); return g.result(); };
  assert.equal(name(6, 'Phi Mã').ok, false); assert.equal(name(4, 'A').ok, false); assert.equal(name(4, 'Phi Mã').ok, true);
  g.pkt(g.ws, 1040, w => w.u8(2)); assert.equal(readCarts(g.last(1060)).carts[3].name, 'Phi Mã');
});

test('wrong sizes are refused', () => {
  const g = world();
  for (const [id, n] of [[1040, 0], [1041, 8], [1042, 0], [1043, 2], [1044, 1], [1045, 3], [1046, 1], [1047, 1], [1049, 1], [1048, 5], [1048, 7]])
    assert.throws(() => g.pkt(g.ws, id, w => { for (let i = 0; i < n; i++) w.u8(1); }), undefined, String(id));
});
