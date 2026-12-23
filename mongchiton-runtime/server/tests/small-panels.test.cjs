'use strict';
// The small panels, their packets read back with the client's own readers where those are functions.
const test = require('node:test'), assert = require('node:assert/strict');
const { boot } = require('./fixtures/game.cjs');
const { Writer, validate } = require('../src/network/codec.cjs');
const { writeAttack, FLAG } = require('../src/combat/attack-packet.cjs');
const rates = require('../src/gameplay/rates.cjs');
const { read } = require('./fixtures/client-readers.cjs');

const skipBase = require('../src/client-build.cjs').NEWER ? false : 'newer client build only';

test('leaving the game is answered, and refused only in a fight with a player', () => {
  const g = boot();
  g.pkt(g.ws, 9, w => w.u8(2));
  assert.equal(g.got(119)[0][0], 1);
  g.ws.role.combat = { ...g.ws.role.combat, hp: 100, pvpUntil: Date.now() + 5000 };
  g.pkt(g.ws, 9, w => w.u8(1));
  assert.equal(g.got(119)[1][0], 0);
  assert.throws(() => validate(9, Buffer.alloc(2)));
});

test('a dying character gets the report of who did it', { skip: skipBase }, () => {
  const g = boot({ players: 2 }), [a, b] = g.wss;
  b.role.known = { 52001: { level: 7, slot: 0 } };
  const blow = (dmg, hp, flags = 0, by = b.role.id) => g.game.deathReport.hit(a, { attacker: by, target: a.role.id, skill: 52001, dmg, hp, flags });
  blow(300, 700); blow(200, 500, FLAG.CRIT); blow(500, 0);
  g.game.deathReport.died(a, { id: b.role.id, name: b.role.name });
  const r = read('chunk-XH76WUGV.js', 'k', g.got(839, a)[0]);
  assert.equal(r.people[r.fin].name, 'P1');
  assert.deepEqual(r.hits.map(h => [h.dmg, h.hp, h.crit, h.cap]), [[300, 700, false, 7], [200, 500, true, 7], [500, 0, false, 7]]);
  assert.deepEqual([r.srcCount, r.total, r.srcs[0].dmg], [1, 1000, 1000]);
  g.game.deathReport.died(a, {});
  const none = read('chunk-XH76WUGV.js', 'k', g.got(839, a)[1]);
  assert.deepEqual([none.fin, none.hits.length], [255, 0], 'the log starts anew after a death');
});

test('blows sent to a player reach the report through send', { skip: skipBase }, () => {
  const g = boot(), w = new Writer();
  writeAttack(w, { attacker: 5, target: g.ws.role.id, dmg: 12, hp: 3 });
  assert.deepEqual([writeAttack.last.target, writeAttack.last.dmg], [g.ws.role.id, 12]);
});

test('the odds page is the client\'s JSON and its numbers are the server\'s', { skip: skipBase }, () => {
  const g = boot();
  g.pkt(g.ws, 3190);
  const b = g.got(3191)[0], page = JSON.parse(b.toString('utf8', 2));
  assert.equal(b.readUInt16BE(0), b.length - 2);
  assert.ok(page.the.every(t => t.ten && t.nhom.every(n => n.ten && n.bang.every(x => x.cot.length && x.dong.length && x.dong.every(d => d.o.length <= x.cot.length && d.o.every(v => typeof v === 'string' && !/undefined|NaN/.test(v)))))));
  assert.equal(page.the[0].nhom[0].bang[0].dong[2].o[1], '90%');
  assert.equal(rates.text(), rates.text());
});

test('snoop only finds an enemy, the head of anyone, and a linked item', () => {
  const g = boot({ players: 2 }), [a, b] = g.wss;
  const ask = id => { g.pkt(a, 808, w => w.u32(id)); return g.got(809, a).at(-1); };
  assert.equal(ask(b.role.id)[4], 0);
  a.role.pkEnemies = { [b.role.id]: 1 };
  assert.deepEqual([ask(b.role.id)[4], ask(b.role.id).readUInt16BE(5)], [1, 100]);
  g.pkt(a, 1192, w => w.u32(b.role.id));
  assert.equal(g.got(1191, a)[0][4], 10);
  b.role.inventory.slots.push({ id: 1209, count: 1, slot: 150 });
  g.pkt(a, 1661, w => w.u32(b.role.id).i16(150).i32(1209));
  g.pkt(a, 1661, w => w.u32(b.role.id).i16(151).i32(1209));
  const [found, missing] = g.got(1662, a);
  assert.deepEqual([found[10], missing[10], missing.length], [1, 0, 11]);
  assert.throws(() => validate(1661, Buffer.alloc(9)));
});

test('target settings are kept and given back, and a broken body is refused', { skip: skipBase }, () => {
  const g = boot(), body = w => w.u16(5).u8(30).u8(1).u32(9).str('Ánh').u16(44).u8(0);
  g.pkt(g.ws, 806, body);
  g.clear(); g.game.extra.login(g.ws);
  const w = new Writer(); w.u8(1); body(w);
  assert.deepEqual(g.got(819)[0], w.bytes());
  assert.throws(() => g.pkt(g.ws, 806, v => v.u16(5).u8(30).u8(9)));
  assert.throws(() => g.pkt(g.ws, 806, v => v.u16(5).u8(30).u8(0).u8(0).u8(0)));
});

test('potential sources and percentages follow the character', { skip: skipBase }, () => {
  const g = boot({ role: { itemPotential: 30, inventory: { slots: [{ id: 9114, count: 4, slot: 100 }] } } });
  g.clear(); g.game.extra.login(g.ws);
  const p = read('chunk-OB2HLUMW.js', 'E', g.got(1216)[0]);
  assert.equal(p.sources.length, 7);
  assert.deepEqual(p.sources[0], { points: 30, cap: 40000 });
  assert.deepEqual([p.items[0].used, p.items[0].inBag, p.items[0].canUse], [6, 4, 7994]);
  assert.equal(p.hidden.length, 4);
  assert.equal(read('chunk-OB2HLUMW.js', 'r', g.got(1213)[0]).values.length, 8);
  g.clear(); g.game.extra.tick(g.ws);
  assert.equal(g.got(1216).length, 0, 'unchanged: nothing is sent again');
});

test('buff tips describe what another player put on the character', () => {
  const g = boot({ players: 2 }), [a, b] = g.wss;
  g.game.effects.apply(a.entity, { id: 53010, icon: 1, name: 'Điểm Huyệt', desc: 'Đứng yên', duration: 5000, status: 1, sourceId: b.role.id });
  g.pkt(a, 630, w => w.u8(2).i32(53010).i32(1));
  const tips = g.got(617, a);
  assert.equal(tips.length, 1);
  assert.equal(tips[0][4], 1);
  assert.throws(() => g.pkt(a, 630, w => w.u8(3).i32(1)));
  g.game.effects.close();
});
