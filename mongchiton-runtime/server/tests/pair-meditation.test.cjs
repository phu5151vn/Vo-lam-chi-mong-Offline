// Song tu and trị thương: C1000-1002 / S1010, 1011, 1013, read back with the client's own readers.
const test = require('node:test');
const assert = require('node:assert/strict');
const { boot } = require('./fixtures/game.cjs');
const { read } = require('./fixtures/client-readers.cjs');
const appearance = require('../src/gameplay/appearance.cjs');
const FILE = 'chunk-7CPKDRQF.js', { rules } = require('../src/gameplay/pair-meditation.cjs');

const search = (g, ws, kind, name, page = 1) => { g.pkt(ws, 1000, w => w.u8(kind).i16(page).str(name)); return g.got(1010, ws).at(-1); };
const ask = (g, a, b, kind = 1) => g.pkt(a, 1001, w => w.u8(kind).u32(b.role.id));
const answer = (g, b, a, yes, kind = 1, more = false) => g.pkt(b, 1002, w => { w.u8(kind).u32(a.role.id).u8(yes ? 1 : 0); if (more) w.u8(1); });
const looks = ws => Object.fromEntries(appearance.entries(ws.role).filter(e => [7, 20, 21, 22].includes(e.kind)).map(e => [e.kind, e.avatar]));
const later = (g, ws, ms) => { ws.meditatedAt -= ms; g.game.meditation.tick(ws); };

test('search lists players of the same place, five a page', () => {
  const g = boot({ players: 8 });
  const one = read(FILE, 'n', search(g, g.ws, 1, 'p'));
  assert.equal(one.rows.length, 5); assert.deepEqual([one.kind, one.page, one.rows[0].name, one.rows[0].level], [1, 1, 'P1', 100]);
  assert.equal(read(FILE, 'n', search(g, g.ws, 1, 'P', 2)).rows.length, 2);
  assert.equal(read(FILE, 'n', search(g, g.ws, 1, 'nobody')).rows.length, 0); assert.match(g.notices().at(-1), /Không tìm thấy/);
  assert.equal(read(FILE, 'n', search(g, g.ws, 2, 'P')).rows.length, 0, 'nobody is hurt');
  g.wss[3].role.combat.hp = 10;
  assert.deepEqual(read(FILE, 'n', search(g, g.ws, 2, 'P')).rows.map(r => r.name), ['P3']);
});

test('song tu: invitation, yes, both seated with each other, +20 %, and the end when one walks', () => {
  const g = boot({ players: 3 }), [a, b, c] = g.wss;
  ask(g, a, b);
  const inv = read(FILE, 's', g.got(1011, b)[0]);
  assert.deepEqual([inv.kind, inv.id, inv.name, inv.level, inv.head], [1, a.role.id, 'P0', 100, 10]);
  ask(g, a, b); assert.equal(g.got(1011, b).length, 1); assert.match(g.notices(a).at(-1), /hãy thử lại sau/);
  answer(g, b, a, true);
  assert.deepEqual(looks(a), { 7: 1, 20: b.role.id }); assert.deepEqual(looks(b), { 7: 1, 20: a.role.id });
  assert.ok(g.got(116, c).length >= 2, 'the others see it');
  ask(g, c, b); assert.match(g.notices(c).at(-1), /đã song tu với người khác/);
  // The same ten minutes, alone and paired.
  const gain = (ws, ms) => { const before = ws.role.exp, lv = ws.role.level; for (let i = 0; i < ms / 50000; i++) later(g, ws, 50000); assert.equal(ws.role.level, lv); return ws.role.exp - before; };
  g.pkt(c, 355); const alone = gain(c, 600000), paired = gain(a, 600000);
  assert.ok(Math.abs(paired / alone - rules.gain) < 0.01, `${paired} / ${alone}`);
  g.pkt(b, 819, w => w.i16(b.role.x).i16(b.role.y).i16(b.role.x).i16(b.role.y).u8(1).u8(0));
  assert.deepEqual(looks(b), {}); assert.deepEqual(looks(a), { 7: 1 }, 'the partner stays seated alone');
  assert.match(g.notices(a).at(-1), /ngừng song tu/);
});

test('a player who already sits is not asked; distance, logout and refusal', () => {
  const g = boot({ players: 3 }), [a, b, c] = g.wss;
  g.pkt(b, 355); ask(g, a, b);
  assert.equal(g.got(1011, b).length, 0); assert.equal(looks(a)[20], b.role.id);
  b.role.x += 20; g.game.extra.tick(a);
  assert.deepEqual([looks(a), looks(b)], [{ 7: 1 }, { 7: 1 }]);
  ask(g, a, b); assert.match(g.notices(a).at(-1), /quá xa/);
  b.role.x -= 20; ask(g, a, b); assert.ok(looks(a)[20]);
  g.game.extra.leave(b); assert.deepEqual(looks(a), { 7: 1 });
  g.pkt(a, 355);
  ask(g, a, c); answer(g, c, a, false, 1, true); assert.match(g.notices(a).at(-1), /từ chối/);
  answer(g, c, a, true); assert.match(g.notices(c).at(-1), /hết hạn/); assert.deepEqual(looks(c), {});
  ask(g, a, a); assert.match(g.notices(a).at(-1), /một mình/);
  g.pkt(a, 1001, w => w.u8(1).u32(4e9)); assert.match(g.notices(a).at(-1), /không trực tuyến/);
});

test('trị thương: only the hurt, ten seconds, EXP for the healer up to the daily limit', () => {
  const g = boot({ players: 2 }), [a, b] = g.wss, real = Date.now;
  ask(g, a, b, 2); assert.match(g.notices(a).at(-1), /không bị thương/);
  const cure = () => {
    b.role.combat.hp = 5; if (!b.role.meditating) g.pkt(b, 355);
    ask(g, a, b, 2); assert.deepEqual([looks(a)[21], looks(b)[22]], [b.role.id, a.role.id]);
    g.game.extra.tick(a); assert.ok(looks(a)[21], 'not yet');
    const t = real() + rules.healSecs * 1000 + 50; Date.now = () => t;
    try { g.game.extra.tick(a); } finally { Date.now = real; }
  };
  g.game.effects.apply(b.entity, { id: 58004, icon: 1, name: 'x', desc: 'x', duration: 60000, status: 0 });
  cure();
  assert.equal(g.game.effects.has(b.entity, 58004), false); assert.equal(b.role.combat.hp, g.game.stats(b.role).hp);
  const done = read(FILE, 'p', g.got(1013, a)[0]); assert.deepEqual(done, { id: b.role.id, branch: 0, exp: 100 * rules.healExpPerLevel });
  assert.deepEqual([looks(a), looks(b)], [{ 7: 1 }, { 7: 1 }]);
  for (let i = 1; i <= rules.healRewardsPerDay; i++) cure();
  assert.equal(read(FILE, 'p', g.got(1013, a).at(-1)).exp, 0); assert.equal(a.role.healed.n, rules.healRewardsPerDay);
});

test('wrong bodies throw, unknown kinds do nothing, a stale look goes at login', () => {
  const g = boot({ players: 1, role: { look: [{ kind: 20, avatar: 5 }, { kind: 6, avatar: 9 }] } });
  g.game.extra.login(g.ws); assert.deepEqual(g.ws.role.look, [{ kind: 6, avatar: 9 }]);
  for (const [id, n] of [[1000, 0], [1000, 4], [1001, 4], [1001, 6], [1002, 5], [1002, 8]]) assert.throws(() => g.pkt(g.ws, id, w => { for (let i = 0; i < n; i++) w.u8(1); }), /length|range/);
  assert.equal(g.pkt(g.ws, 1001, w => w.u8(9).u32(1)), true);
});
