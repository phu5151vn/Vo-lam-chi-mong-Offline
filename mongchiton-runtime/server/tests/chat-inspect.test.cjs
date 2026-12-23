// Chat channels, looking at another player, the hunting spot, the own sheet, and prize definitions,
// all through the real dispatcher.
const { test } = require('node:test'), assert = require('node:assert/strict');
const { boot } = require('./fixtures/game.cjs');
const { NEWER } = require('../src/client-build.cjs');
const { spotFor } = require('../src/gameplay/inspect.cjs');
const reader = b => { let p = 0; const r = {
  u8: () => b.readUInt8(p++), u16: () => { p += 2; return b.readUInt16BE(p - 2); }, i16: () => { p += 2; return b.readInt16BE(p - 2); },
  i32: () => { p += 4; return b.readInt32BE(p - 4); }, u32: () => { p += 4; return b.readUInt32BE(p - 4); },
  f64: () => { p += 8; return b.readDoubleBE(p - 8); }, str: () => { const n = r.u16(); p += n; return b.toString('utf8', p - n, p); },
  skip: n => { p += n; }, left: () => b.length - p }; return r; };
// S1300: u8 panel, u8 flag, u8 n, n x award, award hit, i32 box; an award is 15 bytes, item id first.
const awardIds = b => Array.from({ length: b[2] + 1 }, (_, i) => b.readInt32BE(3 + i * 15));
const say = (g, ws, channel, text, to = '') => channel < 2 ? g.pkt(ws, 4, w => w.u8(channel).str(text)) : g.pkt(ws, 390, w => w.u8(channel).str(to).str(text));
const guildOf = ids => ({ id: 1, name: 'Thiên Hạ', level: 1, members: ids.map((id, i) => ({ id, rank: i ? 0 : 1, contribution: 0 })), applies: [] });

test('each channel reaches its own audience', () => {
  const g = boot({ players: 4 }), [a, b, c, d] = g.wss;
  a.role.guildData = guildOf([a.role.id, c.role.id]);
  const heard = () => g.wss.map(p => g.got(108, p).length);
  say(g, a, 1, 'chào'); assert.deepEqual(heard(), [1, 1, 1, 1]); g.clear();
  say(g, a, 4, 'bang'); assert.deepEqual(heard(), [1, 0, 1, 0]); g.clear();
  say(g, a, 3, 'nhóm'); assert.deepEqual(heard(), [0, 0, 0, 0]); assert.match(g.notices(a).at(-1), /tổ đội/); g.clear();
  say(g, a, 2, 'riêng', b.role.name);
  assert.deepEqual(g.wss.map(p => g.got(400, p).length), [1, 1, 0, 0]);
  const m = reader(g.got(400, b)[0]);
  assert.deepEqual([m.u8(), m.u8(), m.u32(), m.str(), m.u32(), m.str(), m.str(), m.left()], [2, 0, a.role.id, a.role.name, b.role.id, b.role.name, 'riêng', 0]);
  g.clear(); say(g, a, 2, 'riêng', 'Không Có'); assert.equal(g.got(400, a).length, 0); assert.match(g.notices(a).at(-1), /không trực tuyến/);
  assert.ok(d);
});

test('C1500 answers with the sheet the client reads, field for field', () => {
  const g = boot({ players: 2 }), [a, b] = g.wss, r = b.role;
  r.guildData = guildOf([r.id]); r.wedding = { spouse: a.role.id, spouseName: a.role.name };
  r.inventory.slots = [{ slot: 1, id: 101611, count: 1 }, { slot: 100, id: 1102, count: 5 }];
  for (const rank of [false, true]) {
    g.clear();
    g.pkt(a, 1500, w => { w.i32(r.id); if (rank) w.u8(1); });
    const q = reader(g.got(1510, a)[0]);
    assert.deepEqual([q.i32(), q.str(), q.u16(), q.u8(), q.str(), q.str()], [r.id, r.name, 100, 1, 'Thiên Hạ', a.role.name]);
    q.skip(16 + 8 + 24 + 16 + 4 + 16 + 4 + 8 + 4 + 4);
    for (let n = q.u8(); n > 0; n--) q.skip(5);
    assert.equal(q.u8(), 1, 'only the worn piece'); assert.deepEqual([q.i16(), q.i32()], [1, 101611]);
    // Bare record tail: count, quality, flags, dur, innate, 0 stars, 0 opts, durMax, 0 gems, three bytes.
    q.skip(4 + 1 + 1 + 4 + 1 + 1 + 1 + 4 + 1 + 3);
    // Tab bits, no flag, online, no last-seen time; the longer tail of the newer build is read in inspect-pages.test.cjs.
    q.skip(q.u8()); assert.equal(q.u32() & 0b111111, 0b111110); assert.equal(q.u8(), 0); assert.equal(q.u8(), 0); q.f64(); assert.equal(q.left(), NEWER ? 12 + 4 + 32 + 3 + 4 : 0);
  }
  g.clear(); g.pkt(a, 1500, w => w.i32(999)); assert.match(g.notices(a)[0], /Không tìm thấy/);
  g.pkt(a, 2947, w => w.u32(r.id));
  const v = reader(g.got(2948, a)[0]); assert.deepEqual([v.u32(), v.u16()], [r.id, 100]); v.skip(24); assert.equal(v.left(), 0);
});

test('the own sheet carries guild, spouse and achievement points', () => {
  const g = boot(), r = g.ws.role;
  r.guildData = guildOf([r.id]); r.wedding = { spouse: 5, spouseName: 'Người Ấy' }; r.achievements = { points: 70 };
  g.clear(); g.game.sheet(g.ws);
  const q = reader(g.got(1210)[0]); q.skip(2);
  assert.deepEqual([q.str(), q.str(), q.i32()], ['Thiên Hạ', 'Người Ấy', 70]);
});

test('C1140 names a real pack at or under the level, standing on its spawn point', () => {
  const g = boot({ role: { level: 5 } });
  g.pkt(g.ws, 1140);
  const q = reader(g.got(1141)[0]), at = { scene: q.i32(), x: q.i16(), y: q.i16(), monster: q.i32(), level: q.u16(), name: q.str() };
  assert.equal(q.left(), 0); assert.equal(at.scene, 20001); assert.ok(at.level <= 5); assert.ok(at.name);
  assert.deepEqual(spotFor(5, () => null), at, 'cached per level');
});

test('Thông Tím: every prize shown in S1300 already has its S240 definition', () => {
  const core = require('../src/gameplay/inventory.cjs').coreDefinitions.map(d => d.id);
  const g = boot(), seen = new Set(core);
  let shown = 0;
  for (let i = 0; i < 40; i++) {
    g.ws.role.inventory.slots = [{ slot: 100, id: 3300, count: 5 }]; g.clear();
    g.pkt(g.ws, 1108, w => w.i32(3300)); g.pkt(g.ws, 1110, w => w.i32(3300).u8(0));
    for (const p of g.packets) {
      if (p.id === 240) { let o = 2; for (let n = p.b.readUInt16BE(0); n > 0; n--) { seen.add(p.b.readInt32BE(o)); o += 7; o += 2 + p.b.readUInt16BE(o) + 137; } }
      if (p.id === 1300 && p.b[1] === 0) for (const id of awardIds(p.b)) { shown++; assert.ok(seen.has(id), 'prize ' + id + ' without a definition'); }
    }
  }
  assert.ok(shown > 400, 'prizes seen: ' + shown);
});
