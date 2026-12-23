const { test } = require('node:test'), assert = require('node:assert/strict');
const { Writer } = require('../src/network/codec.cjs'), { read, MAIN } = require('./fixtures/client-readers.cjs');
const make = require('../src/gameplay/festival.cjs'), rules = require('../data/festival.json');
const { npcs } = require('../../resolved-data/scene/20002.json');
const TET = Date.parse('2027-02-06T12:00:00+07:00'), DAY = 86400000, [RICE, BEAN, MEAT, LEAF, CHUNG, TETCAKE] = [900150, 900151, 900152, 900153, 900154, 900155];

function setup({ t = TET, players = 1, room = true } = {}) {
  const clock = { t, roll: 0 }, sent = [], paid = [], cake = npcs.find(n => n.id === rules.cakeNpc), host = npcs.find(n => n.id === rules.wishNpc);
  const roles = Array.from({ length: players }, (_, i) => ({ id: 1 + i, name: 'P' + i, level: 50, scene: 20002, x: cake.x + 1, y: cake.y, inventory: { slots: [] } }));
  const wss = roles.map(role => ({ ready: true, role })), send = (ws, id, fn) => { const w = new Writer(); fn(w); sent.push({ ws, id, b: w.bytes() }); };
  const g = { clock, sent, paid, roles, wss, ws: wss[0], r: roles[0], room };
  const grant = (r, id, count) => { if (!g.room) return false; const it = r.inventory.slots.find(x => x.id === id); if (it) it.count += count; else r.inventory.slots.push({ slot: 100 + r.inventory.slots.length, id, count }); return true; };
  g.sys = make({ send, save() {}, notice: (ws, s) => send(ws, 112, w => w.u8(1).str(s)), clients: new Set(wss), roles: () => roles, scenes: new Map([[20002, { npcs }]]), social: { muted: (r, id) => r.mute === id },
    inventory: { snapshot() {} }, defs: new Map(), grant, reward: (ws, exp, copper) => paid.push([ws.role.id, exp, copper]), now: () => clock.t, random: () => clock.roll });
  g.give = (r, ...list) => { for (const [id, n] of list) grant(r, id, n); };
  g.have = (id, r = roles[0]) => r.inventory.slots.filter(it => it.id === id).reduce((n, it) => n + it.count, 0);
  g.pkt = (id, fn, ws = wss[0]) => { const w = new Writer(); fn(w); return g.sys.handle(ws, id, w.bytes()); };
  g.got = (id, ws = wss[0]) => sent.filter(p => p.id === id && p.ws === ws).map(p => p.b);
  g.said = (ws = wss[0]) => g.got(112, ws).map(b => b.toString('utf8', 3));
  g.cook = (recipe = 0, n = 1) => { g.pkt(2880, w => w.u8(2).i32(2014).u8(recipe).i16(n)); return read(MAIN, 'QQ', g.got(2891).at(-1)); };
  g.done = () => { g.pkt(2880, w => w.u8(3).i32(2014)); return read(MAIN, 'QQ', g.got(2891).at(-1)).state; };
  g.toHost = (ws = wss[0]) => Object.assign(ws.role, { x: host.x, y: host.y });
  g.act = (act, ws) => g.pkt(2920, w => w.u8(act).i32(1727), ws);
  g.wish = (text, ws) => g.pkt(2920, w => w.u8(3).i32(1727).str(text), ws);
  return g;
}

test('the calendar: seven days before to eight days from Tết, in Vietnam time', () => {
  const at = s => make.season(Date.parse(s + '+07:00'));
  assert.equal(at('2027-01-29T23:59:59'), null); assert.equal(at('2027-01-30T00:00:00'), '2027-02-06');
  assert.equal(at('2027-02-13T23:59:59'), '2027-02-06'); assert.equal(at('2027-02-14T00:00:00'), null);
  assert.equal(make.season(0, { ...rules, mode: 'on' }), 'on'); assert.equal(make.season(TET, { ...rules, mode: 'off' }), null);
  assert.deepEqual(make.liveRows(1652, TET).map(r => r.id), [1042]); assert.deepEqual(make.liveRows(1727, TET).map(r => r.id), [1174, 1175]);
  assert.deepEqual([make.liveRows(1652, 0), make.liveRows(1, TET)], [[], []]);
});

test('the window: at most five ingredients and three counts fit', () => {
  const g = setup(); g.pkt(2880, w => w.u8(1).i32(2014));
  const i = read(MAIN, 'jQ', g.got(2890)[0]);
  assert.equal(i.on, true); assert.deepEqual(i.counts, [1, 5, 10]); assert.ok(i.recipes.every(r => r.need.length <= 5));
  assert.deepEqual(i.recipes[0], { item: CHUNG, need: [{ item: RICE, count: 2 }, { item: BEAN, count: 1 }, { item: MEAT, count: 1 }, { item: LEAF, count: 2 }] });
});

test('cooking spends the ingredients once, when the bar is full', () => {
  const g = setup(); g.give(g.r, [RICE, 4], [BEAN, 2], [MEAT, 2], [LEAF, 4]);
  assert.deepEqual(g.cook(), { state: 1, seconds: 5, item: CHUNG, count: 1 }); assert.equal(g.have(RICE), 4);
  assert.equal(g.done(), 0); assert.equal(g.have(CHUNG), 0);
  g.cook(); g.clock.t += 5000; assert.equal(g.done(), 2); assert.deepEqual([g.have(CHUNG), g.have(RICE), g.have(MEAT)], [1, 2, 1]);
  assert.equal(g.done(), 0); assert.equal(g.have(CHUNG), 1);
});

test('cooking refusals change nothing', () => {
  const g = setup(); assert.equal(g.cook().state, 0); g.give(g.r, [RICE, 20], [BEAN, 10], [MEAT, 10], [LEAF, 20]);
  for (const [i, n] of [[2, 1], [255, 1], [0, 0], [0, -5], [0, 2], [0, 32767]]) assert.equal(g.cook(i, n).state, 0, `${i} ${n}`);
  g.r.x += 40; assert.equal(g.cook().state, 0); g.r.x -= 40;
  g.cook(0, 10); g.clock.t += 5000; g.room = false; assert.equal(g.done(), 0); assert.equal(g.have(RICE), 20);
  g.room = true; g.cook(0, 10); g.r.inventory.slots.shift(); g.clock.t += 5000; assert.equal(g.done(), 0); assert.equal(g.have(CHUNG), 0);
  g.clock.t += 30 * DAY; assert.equal(g.cook().state, 0); assert.match(g.said().at(-1), /chưa mở/);
});

test('a wish: asked, cleaned, heard by all but those who blocked the sender, one gift a day', () => {
  const g = setup({ players: 3 }), [a, b, c] = g.wss; c.role.mute = 1; g.toHost(a);
  g.act(1); assert.equal(g.got(2925)[0].readUInt16BE(0), 60);
  g.wish(' \n '); assert.equal(g.r.tet.wish, undefined);
  g.wish('Chúc\u0000 <b>mừng</b> ' + 'x'.repeat(200)); assert.ok([...g.r.tet.text].length <= 60 && !/[<>\0]/.test(g.r.tet.text));
  assert.match(g.said(b)[0], /^P0 chúc phúc năm mới: Chúc b mừng/); assert.equal(g.said(c).length, 0); assert.equal(g.have(CHUNG), 1);
  g.wish('again'); g.act(1); assert.equal(g.have(CHUNG), 1); assert.equal(g.got(2925).length, 1);
  g.clock.t += DAY; g.wish('mai'); assert.equal(g.have(CHUNG), 2); assert.equal(g.r.tet.text, 'mai');
});

test('lucky money once a day, with the wish of another player', () => {
  const g = setup({ players: 2 }), [a, b] = g.wss; g.toHost(a); g.toHost(b);
  g.act(2); assert.deepEqual(g.paid, [[1, 0, (10 + 50 * 5) * 10]]); assert.ok(rules.greetings.includes(g.said()[0]));
  g.act(2); g.r = a.role = g.roles[0] = JSON.parse(JSON.stringify(g.r)); g.act(2); assert.equal(g.paid.length, 1);
  g.wish('Vạn sự như ý', a); g.act(2, b); assert.ok(g.said(b).includes('P0 chúc bạn: Vạn sự như ý'));
  g.clock.t += 60 * DAY; g.act(2); assert.equal(g.paid.length, 2); assert.match(g.said().at(-1), /chưa mở/);
});

test('cakes pay by level, with a daily limit', () => {
  const g = setup(); g.give(g.r, [CHUNG, 30], [TETCAKE, 1]); const it = g.r.inventory.slots[0], tet = g.r.inventory.slots[1];
  assert.equal(g.sys.use(g.ws, { id: 1, count: 1 }, 1), false);
  g.sys.use(g.ws, it, 1); assert.deepEqual(g.paid[0], [1, (35 + 50 * 15) * 8, 0]);
  g.sys.use(g.ws, it, 29); assert.equal(it.count, 10); g.sys.use(g.ws, it, 1); assert.equal(it.count, 10);
  g.sys.use(g.ws, tet, 1); assert.equal(tet.count, 1); g.clock.t += DAY; g.sys.use(g.ws, tet, 1); assert.deepEqual(g.paid.at(-1), [1, 0, 260 * 8]); assert.equal(g.have(TETCAKE), 0);
});

test('ingredients drop only in season, from monsters near the level', () => {
  const g = setup(); g.sys.killed(g.ws, { exp: 1, level: 50 }); assert.equal(g.have(RICE), 1); assert.equal(g.got(244).length, 1);
  g.sys.killed(g.ws, { exp: 1, level: 20 }); g.sys.killed(g.ws, { exp: 0, level: 50 }); g.clock.roll = 0.5; g.sys.killed(g.ws, { exp: 1, level: 50 });
  g.clock.roll = 0; g.clock.t += 60 * DAY; g.sys.killed(g.ws, { exp: 1, level: 50 }); assert.equal(g.have(RICE), 1);
});

test('wrong sizes are thrown out', () => {
  const g = setup(), raw = (id, hex) => () => g.sys.handle(g.ws, id, Buffer.from(hex, 'hex'));
  for (const h of ['', '01', '0400000000', '02000007de00', '01000007de00']) assert.throws(raw(2880, h), h);
  for (const h of ['', '01', '0400000000', '0300000000', '0300000000000561', '010000000000']) assert.throws(raw(2920, h), h);
  assert.equal(g.sys.handle(g.ws, 1, Buffer.alloc(0)), false);
});

// The items come from newbuild-items.json and the menu rows from npc-menus.cjs.
const { itemDefinitions } = require('../src/gameplay/inventory.cjs'), wired = itemDefinitions.some(d => d.id === CHUNG);
test('in the real game: menu row, cooking and eating', { skip: !wired }, t => {
  const { boot } = require('./fixtures/game.cjs'); rules.mode = 'on'; t.after(() => { rules.mode = 'auto'; });
  const cake = npcs.find(n => n.id === rules.cakeNpc), g = boot({ scene: 20002, x: cake.x, y: cake.y }), r = g.ws.role, inv = g.game.inventory;
  g.pkt(g.ws, 300, w => w.i32(rules.cakeNpc)); assert.ok(g.got(320)[0].includes(Buffer.from('Nồi Bánh Chưng')));
  for (const [id, n] of rules.recipes[0].need) assert.ok(inv.grant(r, id, n));
  g.pkt(g.ws, 2880, w => w.u8(2).i32(2014).u8(0).i16(1)); g.ws.pot.done = 0; g.pkt(g.ws, 2880, w => w.u8(3).i32(2014));
  const it = r.inventory.slots.find(i => i.id === CHUNG); assert.ok(it); assert.equal(r.inventory.slots.some(i => i.id === RICE), false);
  const exp = r.exp; g.pkt(g.ws, 260, w => w.i32(CHUNG).i16(it.slot).i32(1)); assert.ok(r.exp > exp || r.level > 100); assert.equal(r.inventory.slots.some(i => i.id === CHUNG), false);
});
