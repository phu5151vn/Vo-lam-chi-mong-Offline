// Publisher items with base stats in the trillions must not overflow the i32 stat packets: that closed the
// socket during login, and the client then reconnected in an endless loop.
const { test } = require('node:test'), assert = require('node:assert/strict');
const { boot } = require('./fixtures/game.cjs');
const { Writer } = require('../src/network/codec.cjs');
const { writeAttack, readAttack } = require('../src/combat/attack-packet.cjs');
const { itemDefinitions } = require('../src/gameplay/inventory.cjs');

const CAP = 2_000_000_000, FU = 113901; // Phong Lôi Phù, medal slot 13

test('a worn item with trillions of attack / defence / HP keeps the stat packets inside i32', (t) => {
  if (!((itemDefinitions.find((d) => d.id === FU)?.hp || 0) > 2 ** 31)) return t.skip('publisher catalog not present');
  const slots = [{ slot: 13, id: FU, count: 1, stars: Array(7).fill(1) }];
  const g = boot({ players: 2, role: { inventory: { pages: 4, slots } } });
  g.clear();
  g.game.self(g.ws);
  const [self] = g.got(113);
  // u16 level, f64 exp, f64 need, then i32 hp, max hp, atk, def
  assert.equal(self.readInt32BE(22), CAP, 'max HP');
  assert.equal(self.readInt32BE(26), CAP, 'attack');
  assert.equal(self.readInt32BE(30), CAP, 'defence');
  g.pkt(g.ws, 1500, (w) => w.i32(g.wss[1].role.id));
  assert.equal(g.got(1510).length, 1, 'another player can still be inspected');
});

test('damage above the i32 range is clamped, not wrapped to a negative number', () => {
  const w = new Writer();
  writeAttack(w, { attacker: 1, target: 2, dmg: 6e9, hp: 5e9 });
  const hit = readAttack(w.bytes());
  assert.equal(hit.dmg, 0x7fffffff);
  assert.equal(hit.hp, 0x7fffffff);
});
