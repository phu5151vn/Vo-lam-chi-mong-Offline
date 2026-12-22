const test = require('node:test');
const assert = require('node:assert/strict');
const { boot } = require('./fixtures/game.cjs');
const cfg = require('../data/cisha.json');
const defs = new Map(require('../src/gameplay/inventory.cjs').itemDefinitions.map(d => [d.id, d]));
const npc = require('../../resolved-data/scene/20002.json').npcs.find(n => n.id === cfg.npc.id);

const start = (players = 3, role = {}) => {
  const g = boot({ scene: 20002, x: npc.x, y: npc.y + 1, players, role });
  for (const ws of g.wss) g.game.cisha.login(ws);
  g.clear(); return g;
};
const accept = (g, ws = g.ws) => g.pkt(ws, 302, w => w.i32(cfg.npc.id).i32(20001));
const status = (g, ws = g.ws) => g.got(1962, ws).at(-1)[0];

test('bank and revenge rows are real items', () => {
  for (const [id] of [...cfg.bank, ...cfg.avenge]) assert.ok(defs.has(id), String(id));
});

test('a contract: taken once a day, claimed as Bạc lẻ, spent at Tiền Trang Ngầm', () => {
  const g = start(), r = g.ws.role;
  accept(g);
  assert.equal(status(g), 1); assert.equal(g.got(324)[0][5], 1);
  const target = g.wss.find(p => p.role.id === r.cisha.target);
  assert.ok(target && target !== g.ws); assert.equal(g.game.pvp.exemptKind?.(g.ws, target.role.id) ?? 'cisha', 'cisha');
  assert.equal(g.got(1963).at(-1).toString('utf8', 2, 4), target.role.name);
  g.game.cisha.killed(g.ws, target, 'cisha');
  assert.equal(status(g), 2); assert.equal(r.cisha.reward, 20); assert.equal(r.cishaTarget, undefined);
  g.pkt(g.ws, 1945, w => w.u8(0)); assert.equal(g.got(1964).at(-1).readInt32BE(1), 20);
  g.pkt(g.ws, 1946); g.pkt(g.ws, 1946);
  assert.equal(r.cisha.silver, 20); assert.equal(status(g), 0);
  accept(g); assert.equal(g.got(324).at(-1)[5], 0, 'once a day');
  g.pkt(g.ws, 1948); assert.equal(g.got(1965)[0].readInt32BE(0), 20); assert.equal(g.got(1965)[0].at(-1), 1);
  const [item, silver] = cfg.bank[0], had = r.inventory.slots.filter(it => it.id === item).reduce((n, it) => n + it.count, 0);
  g.pkt(g.ws, 1949, w => w.i32(1).i16(2));
  assert.equal(r.cisha.silver, 20 - silver * 2);
  assert.equal(r.inventory.slots.filter(it => it.id === item).reduce((n, it) => n + it.count, 0), had + 2);
  g.pkt(g.ws, 1949, w => w.i32(1).i16(-5)); g.pkt(g.ws, 1949, w => w.i32(1).i16(999)); g.pkt(g.ws, 1949, w => w.i32(99).i16(1));
  assert.equal(r.cisha.silver, 20 - silver * 2);
});

test('the victim asks for clues, strikes back and picks one prize', () => {
  const g = start(2), [a, v] = g.wss;
  accept(g, a); g.game.cisha.killed(a, v, 'cisha');
  assert.ok(g.got(1962, v).at(-1)[7] & 4);
  for (let i = 1; i <= 4; i++) { g.pkt(v, 1950, w => w.i32(cfg.npc.id).u8(1)); assert.equal(g.got(1966, v).at(-1)[4], Math.min(3, i)); }
  assert.equal(g.got(1966, v).at(-1).at(-1), 0);
  g.game.cisha.killed(v, a, null);
  assert.equal(v.role.cisha.avenge.length, 5); assert.equal(v.role.cisha.foe, undefined);
  g.pkt(v, 1945, w => w.u8(1)); assert.equal(g.got(1964, v).at(-1)[1], 5);
  const prize = v.role.cisha.avenge[2];
  g.pkt(v, 1947, w => w.i32(3)); g.pkt(v, 1947, w => w.i32(3));
  assert.equal(v.role.cisha.avenge, undefined);
  assert.ok(v.role.inventory.slots.some(it => it.id === prize.item && it.count >= prize.count));
});

test('a beaten assassin fails, late ones run out of time, and only outsiders may strike the disguise', () => {
  const g = start(3), [a, b, c] = g.wss;
  accept(g, a);
  assert.equal(g.game.cisha.marked(b.role, a.role), true); assert.equal(g.game.cisha.marked(a.role, b.role), false);
  assert.equal(g.game.pvp.reason(b, a), '');
  g.game.cisha.tick(b); assert.equal(g.got(1967, b)[0].readUInt32BE(3), a.role.id);
  g.game.cisha.killed(b, a, 'mark'); assert.equal(status(g, a), 4);
  g.pkt(a, 305, w => w.i32(20001)); assert.equal(status(g, a), 0);
  accept(g, c); c.role.cisha.until = 1; g.game.cisha.tick(c);
  assert.equal(status(g, c), 3); assert.equal(c.role.cishaTarget, undefined);
});

test('a new target costs tpoint; nobody to hunt, low levels and distance are refused', () => {
  const g = start(3); accept(g);
  const first = g.ws.role.cisha.target, wallet = g.ws.role.wallet ||= { gold: 0 };
  wallet.gold = 4; g.pkt(g.ws, 1944, w => w.u8(1)); assert.equal(g.ws.role.cisha.target, first);
  wallet.gold = 9; g.pkt(g.ws, 1944, w => w.u8(1)); assert.notEqual(g.ws.role.cisha.target, first); assert.equal(wallet.gold, 4);
  assert.equal(g.ws.role.cishaTarget.id, g.ws.role.cisha.target);
  const alone = start(1); accept(alone); assert.equal(alone.got(324)[0][5], 0); assert.match(alone.notices().join(), /chưa có mục tiêu/);
  const low = start(2, { level: 10 }); accept(low); assert.equal(low.got(324)[0][5], 0);
  const far = start(2); far.ws.role.x += 30; accept(far); assert.equal(far.got(324)[0][5], 0);
});
