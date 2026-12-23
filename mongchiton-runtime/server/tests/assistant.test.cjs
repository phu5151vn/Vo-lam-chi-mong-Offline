const { test } = require('node:test'), assert = require('node:assert/strict');
const { boot } = require('./fixtures/game.cjs'), { read } = require('./fixtures/client-readers.cjs');
const { Writer } = require('../src/network/codec.cjs');
const rules = require('../data/assistant.json');
const F = 'chunk-APETKZ5O.js', XICH = 101, STEP = 20198, CAO_TRANG = 1000, FIELD = 20001, LAIR = 20160;
const status = b => read(F, 'u', b);

// The factory of the module with a clock of its own, over the real game: `run(s)` lets that many seconds pass.
function setup({ scene = 20002, x = 59, y = 69, maps = [20002, STEP, FIELD, LAIR], level = 100, role = {}, ...opts } = {}) {
  const real = Date.now; let skew = 0; Date.now = () => real() + skew;
  let g; const landing = id => ({ 20001: { x: 90, y: 94 }, 20002: { x: 59, y: 69 } })[id] || { x: 48, y: 22 };
  const transfer = (ws, id) => { if (ws.entity) g.world.remove(ws.entity); ws.entity = null; ws.ready = false; g.game.auto.stop(ws); Object.assign(ws.role, { scene: id, ...landing(id) }); return true; };
  g = boot({ scene, x, y, maps, role: { level, copper: 50000, ...role }, opts: { transfer, landing, ...opts } });
  const { ws, game, world } = g, r = ws.role, tc = game.extra.assistant;
  const settle = () => { if (ws.ready) return; ws.ready = true; game.dummy(ws); ws.entity = { id: r.id, scene: r.scene, place: ws.place?.key, x: r.x, y: r.y, peer: ws, write: w => w.u32(r.id) }; world.add(ws.entity); };
  // One quarter second of the server; the client's part is to load scenes and walk where S1135 sends it.
  function step() {
    skew += 250; settle(); const from = g.packets.length;
    game.tick(ws); game.auto.tick(ws);
    const go = g.packets.slice(from).filter(p => p.id === 1135).at(-1);
    if (go && ws.entity) { r.x = go.b.readInt16BE(0); r.y = go.b.readInt16BE(2); world.move(ws.entity, r.x, r.y); }
  }
  const actors = () => [...(world.instances.get(ws.place?.key ?? r.scene)?.entities.values() || [])].map(e => e.actor).filter(d => d?.cfgId);
  // `weak`: one hit is enough for any monster.
  function until(done, seconds = 60, weak = true) { for (let i = 0; i < seconds * 4 && !done(); i++) { if (weak) for (const d of actors()) d.hp = Math.min(d.hp, 1); step(); } return done(); }
  const c = (id, fn) => g.pkt(ws, id, fn);
  const last = (id, fn) => { const b = g.got(id).at(-1); return b && read(F, fn, b); };
  const die = () => { game.stats(r); r.combat.hp = 0; };
  return { ...g, r, tc, step, settle, until, actors, c, last, die, running: () => !!ws.trochien, close: () => { Date.now = real; game.effects.close(); game.jump.close(); } };
}
const dungeons = (ids, { flower = 0, level = 0, runs } = {}) => w => { w.u8(flower).u8(0).u8(ids.length); for (const id of ids) w.i32(id); w.u8(level); if (runs) { w.u8(1); for (const n of runs) w.u8(n); } };
const spots = list => w => { w.u8(list.length); for (const [s, m, x = 0, y = 0] of list) w.i32(s).i32(m).i16(x).i16(y); };
const withGame = (opts, fn) => () => { const g = setup(opts); try { fn(g); } finally { g.close(); } };

test('every request the panel waits on is answered in the client\'s own layout', withGame({}, g => {
  const asks = [[50611, 50612, 'S'], [50621, 50622, 'I'], [50627, 50626, 'P'], [50633, 50634, 'k'], [50639, 50640, 'O'], [50643, 50644, 'M'], [50649, 50650, 'r'],
    [50655, 50656, 'v'], [50685, 50686, '_'], [50689, 50690, 'y'], [50693, 50694, 'H'], [50697, 50698, 'w']];
  for (const [ask, answer, fn] of asks) { g.clear(); g.c(ask); assert.ok(g.last(answer, fn), `C${ask}`); }
  for (const [ask, answer, fn] of [[50633, 50634, 'k'], [50655, 50656, 'v'], [50689, 50690, 'y'], [50693, 50694, 'H'], [50621, 50622, 'I'], [50685, 50686, '_']]) {
    g.c(ask); assert.equal(g.last(answer, fn).isEnabled, false, `C${ask} is closed`);
  }
  g.clear(); g.c(50663); assert.equal(g.last(50664, 'G').on, false);
  g.c(50665, w => w.u8(2).i32(1).i32(1)); assert.equal(g.got(50664).at(-1).at(-1), 0, 'nothing is sold');
  g.c(50647); assert.equal(g.got(50648).length, 1);
  g.c(50623, w => w.i32(1).i32(1).i32(1)); assert.match(g.notices().at(-1), /Vận tiêu.*chưa mở/);
}));

test('the training catalog is sent once per level', withGame({}, g => {
  // The client's reader `A` takes its cache as a second argument, so it is copied here field for field.
  function parse(b) {
    let p = 0; const at = n => (p += n) - n, u8 = () => b.readUInt8(at(1)), u16 = () => b.readUInt16BE(at(2)), i16 = () => b.readInt16BE(at(2)), i32 = () => b.readInt32BE(at(4)), str = () => { const n = u16(); return b.toString('utf8', at(n), p); };
    const many = (n, fn) => Array.from({ length: n }, fn), z = { on: u8(), minutes: i32(), max: u8(), wait: i16() };
    z.selected = many(u8(), () => [i32(), i32(), i16(), i16()]); z.hash = i32();
    if (u8() === 1) { z.maps = many(u16(), () => ({ id: i32(), name: str(), level: i16() })); z.spots = many(u16(), () => ({ scene: i32(), monster: i32(), name: str(), level: i16(), count: i16(), good: u8() })); }
    z.marks = many(u8(), () => [i32(), i16(), i16(), str()]); z.running = u8(); u8(); u8(); i32(); str(); i16(); i16();
    assert.equal(p, b.length); return z;
  }
  g.c(50617, w => w.i32(0)); const one = parse(g.got(50618).at(-1));
  assert.deepEqual([one.on, one.minutes, one.max, one.wait], [1, 240, 5, 60]); assert.deepEqual(one.maps.map(m => m.id), [FIELD, LAIR]);
  assert.ok(one.spots.some(v => v.monster === CAO_TRANG && v.name === 'Cáo Trắng')); assert.ok(one.spots.some(v => v.good));
  g.c(50617, w => w.i32(one.hash)); assert.equal(parse(g.got(50618).at(-1)).maps, undefined);
}));

test('a dungeon run: enters, fights, pays, leaves, reports', withGame({}, g => {
  g.c(50613, dungeons([XICH]));
  assert.equal(g.running(), true); assert.equal(g.last(50612, 'S').status.runsPlanned, 2);
  assert.ok(g.until(() => g.ws.place)); assert.equal(g.r.dungeon.home.scene, 20002);
  assert.ok(g.until(() => !g.running(), 200));
  assert.equal(g.r.instanceDaily.counts[XICH], 2); assert.equal(g.r.scene, 20002); assert.equal(g.ws.place, null); assert.equal(g.ws.auto, null);
  const p = g.last(50644, 'M'); assert.equal(p.isNew, true); assert.equal(p.runs, 2); assert.ok(p.kills >= 2); assert.ok(p.bossKills >= 1); assert.ok(p.copper >= 1000); assert.equal(p.stopReason, 'Đã làm xong');
  assert.ok(p.items.some(it => it.itemID === 2010)); assert.equal(status(g.got(50614).at(-1)).isRunning, false);
  g.c(50643); assert.equal(g.last(50644, 'M').isNew, false);
  g.c(50613, dungeons([XICH])); assert.equal(g.running(), false); assert.match(g.notices().at(-1), /hết lượt/);
}));

test('the chosen number of runs and the difficulty are kept', withGame({}, g => {
  g.c(50613, dungeons([XICH, XICH, 999], { level: 1, runs: [1, 2, 3] }));
  assert.equal(g.ws.trochien.planned, 1); g.until(() => g.ws.place);
  assert.equal(g.game.instances.view(g.ws).run.level, 1);
  assert.deepEqual(g.r.troChien.phoBan, { flower: false, accept: false, ids: [XICH], level: 1, runs: [1] });
}));

test('a tower goes from gate to gate', withGame({ maps: [20002, ...Array.from({ length: 13 }, (_, i) => 20038 + i)] }, g => {
  g.c(50613, dungeons([2]));
  assert.ok(g.until(() => g.ws.place?.floor === 2, 400), 'third floor');
  g.c(50615); assert.equal(g.running(), false); assert.ok(g.ws.place, 'stopping leaves the player in the copy, to go on by hand');
}));

test('training: pays the way, fights the chosen monster, stops by the auto switch', withGame({}, g => {
  g.c(50619, spots([[FIELD, CAO_TRANG]]));
  assert.ok(g.until(() => g.r.scene === FIELD && g.ws.ready)); assert.equal(g.r.copper, 50000 - rules.travelCopper);
  assert.ok(g.until(() => g.ws.trochien?.kills >= 3, 60)); assert.equal(g.ws.auto?.scene, FIELD);
  g.c(1121, w => w.u8(0)); assert.equal(g.running(), false); assert.equal(g.ws.auto, null);
  assert.equal(g.last(50644, 'M').stopReason, 'Đã tắt treo máy');
}));

test('training ends after its time, and counts minutes for Hộ Pháp', withGame({ scene: FIELD, x: 90, y: 94 }, g => {
  g.c(50619, spots([[FIELD, CAO_TRANG]]));
  g.until(() => g.r.troChien.hoPhap?.minutes >= 2, 200); g.c(50697);
  const h = g.last(50698, 'w'); assert.equal(h.minuteExp, 2); assert.equal(h.exp, 2); assert.equal(h.title, 'Hộ Vệ Tập Sự');
}));

test('no copper for the way: nothing is spent and the run ends', withGame({ role: { copper: 10 } }, g => {
  g.c(50619, spots([[FIELD, CAO_TRANG]])); g.until(() => !g.running(), 5);
  assert.equal(g.r.scene, 20002); assert.equal(g.r.copper, 10);
}));

test('spots: only real ones and own bookmarks; bookmarks need monsters around', withGame({ scene: FIELD, x: 90, y: 94 }, g => {
  g.c(50619, spots([[FIELD, 999999], [20002, 0, 5, 5], [12345, CAO_TRANG]])); assert.equal(g.running(), false); assert.deepEqual(g.r.troChien.points, []);
  const d = g.actors().find(v => v.cfgId === CAO_TRANG); g.r.x = d.x; g.r.y = d.y;
  g.c(50629, w => w.u8(1)); g.c(50629, w => w.u8(1)); assert.equal(g.r.troChien.marks.length, 1);
  g.c(50625, w => { w.u8(2); spots([[FIELD, 0, d.x, d.y]])(w); }); assert.equal(g.r.troChien.points.length, 1);
  g.c(50619, spots([[FIELD, 0, d.x, d.y]])); assert.ok(g.until(() => g.ws.trochien?.kills >= 1)); g.c(50615);
  g.c(50629, w => w.u8(2).i32(FIELD).i16(d.x).i16(d.y)); assert.equal(g.r.troChien.marks.length, 0); assert.equal(g.r.troChien.points.length, 0);
}));

test('boss hunting takes the lairs of the level, one after another', withGame({ level: 15 }, g => {
  g.c(50641, w => w.i32(0)); assert.equal(g.running(), false);
  g.c(50641, w => w.i32(4)); assert.equal(g.ws.trochien.planned, 1);
  assert.ok(g.until(() => !g.running(), 120)); const p = g.last(50644, 'M'); assert.equal(p.bossKills >= 1, true); assert.equal(p.runs, 1); assert.equal(g.r.scene, LAIR);
}));

test('Nhật Trình: dungeons first, then training; closed steps say so', withGame({}, g => {
  g.c(50651, w => w.i32(31)); assert.equal(g.running(), false);
  g.c(50625, w => { w.u8(1); dungeons([XICH], { runs: [1] })(w); }); g.c(50625, w => { w.u8(2); spots([[FIELD, CAO_TRANG]])(w); });
  g.c(50651, w => w.i32(31)); assert.equal(g.running(), true);
  assert.deepEqual(g.last(50650, 'r').steps.map(s => [s.flag, s.state]), [[1, 3], [2, 1], [4, 3], [8, 3], [16, 0]]);
  assert.ok(g.until(() => g.r.scene === FIELD && g.ws.auto, 200));
  g.c(50649); assert.deepEqual(g.last(50650, 'r').steps.map(s => s.state), [3, 2, 3, 3, 1]);
}));

test('death: back on its feet in town and on again, given up after too many', withGame({ scene: FIELD, x: 90, y: 94 }, g => {
  g.c(50619, spots([[FIELD, CAO_TRANG]])); g.until(() => g.ws.auto);
  g.die(); assert.ok(g.until(() => g.r.scene === 20002, 10)); assert.ok(g.r.combat.hp > 0); assert.ok(g.until(() => g.r.scene === FIELD, 10)); assert.equal(g.running(), true);
  for (let i = 0; i < rules.maxDeaths && g.running(); i++) { g.until(() => g.ws.ready && g.r.scene === FIELD, 10); g.die(); g.until(() => !g.running() || g.r.combat.hp > 0, 10); }
  assert.equal(g.running(), false); assert.equal(g.last(50644, 'M').deaths, rules.maxDeaths + 1);
  g.c(801, w => w.u8(1)); assert.ok(g.r.combat.hp > 0);
}));

test('death in a dungeon: with a rose it stands up there, without one the dungeon is lost and the next one starts', withGame({}, g => {
  g.game.inventory.grant(g.r, 1201, 1);
  g.c(50613, dungeons([XICH], { flower: 1 })); g.until(() => g.ws.placeAnnounced); const first = g.ws.place.run;
  g.die(); g.until(() => g.r.combat.hp > 0, 10, false); assert.equal(g.ws.place.run, first); assert.equal(g.r.inventory.slots.some(it => it.id === 1201), false);
  g.die(); assert.ok(g.until(() => g.ws.place && g.ws.place.run !== first, 20, false)); assert.equal(g.running(), true); assert.equal(g.r.instanceDaily.counts[XICH], 2);
}));

test('logout in the middle leaves an ordinary character and a stored report', withGame({}, g => {
  g.c(50613, dungeons([XICH])); g.until(() => g.ws.placeAnnounced); g.clear();
  g.game.extra.leave(g.ws); assert.equal(g.packets.length, 0); assert.equal(g.ws.trochien, null);
  const saved = JSON.parse(JSON.stringify(g.r)); assert.equal(saved.troChien.report.reason, 'Đã thoát game');
  g.game.instances.login(saved); assert.equal(saved.scene, 20002); assert.equal(saved.dungeon, undefined);
}));

test('leaving by another way ends the run', withGame({}, g => {
  g.c(50613, dungeons([XICH])); g.until(() => g.ws.placeAnnounced);
  g.game.instances.exit(g.ws); g.until(() => !g.running(), 5); assert.equal(g.last(50644, 'M').stopReason, 'Đã rời phó bản'); assert.equal(g.r.instanceDaily.counts[XICH], 1);
}));

test('refused while dead, in a dungeon, in a duel, in the arena or already running', withGame({ scene: FIELD, x: 90, y: 94 }, g => {
  const go = () => { g.c(50619, spots([[FIELD, CAO_TRANG]])); return g.running(); };
  g.ws.duel = {}; assert.equal(go(), false); g.ws.duel = null;
  g.ws.place = { scene: FIELD, key: 'x' }; assert.equal(go(), false); g.ws.place = null;
  g.r.scene = 20215; assert.equal(go(), false); g.r.scene = FIELD;
  g.r.escort = { run: { status: 10 } }; assert.equal(go(), false); delete g.r.escort;
  g.die(); assert.equal(go(), false); g.r.combat.hp = 100;
  assert.equal(go(), true); const run = g.ws.trochien; go(); assert.equal(g.ws.trochien, run);
}));

test('Hộ Pháp pays each daily task once, the gift needs room and all three', withGame({}, g => {
  const claim = i => g.c(50699, w => w.u8(i)), h = g.r.troChien = { hoPhap: { exp: 0, day: g.game.instances.day(), minutes: 60, kills: 300, runs: 1, claimed: 0 } };
  const copper = g.r.copper; claim(0); claim(0); claim(1); claim(2); claim(3); claim(9);
  assert.equal(g.r.copper, copper + 2000); assert.equal(h.hoPhap.exp, 20); h.hoPhap.runs = 2; claim(2);
  const grant = g.r.inventory.slots.length; for (let s = 100; s < 100 + g.r.inventory.pages * 30; s++) if (!g.r.inventory.slots.some(it => it.slot === s)) g.r.inventory.slots.push({ slot: s, id: 1207, count: 999 });
  claim(3); assert.equal(h.hoPhap.exp, 30, 'a full bag spends nothing'); g.r.inventory.slots.length = grant; claim(3); claim(3);
  assert.equal(h.hoPhap.exp, 50); assert.equal(g.r.inventory.slots.find(it => it.id === 2010).count, 2); assert.equal(g.last(50698, 'w').allClaimed, true);
  h.hoPhap.day = '2000-1-1'; g.c(50697); assert.equal(g.last(50698, 'w').allClaimed, false);
}));

test('settings come back as saved; switches nobody serves are put back', withGame({}, g => {
  g.c(50625, w => w.u8(0).i32(1 | 1 << 5).u8(2).i32(52008).i32(52009)); g.c(50625, w => w.u8(6).i32(20)); g.c(50625, w => w.u8(12).i32(2)); g.c(50625, w => w.u8(13).i32(0)); g.c(50625, w => w.u8(15).i32(1));
  g.c(50627); let s = g.last(50626, 'P');
  assert.equal(s.flags, 33); assert.deepEqual([...s.buffs].sort(), [52008, 52009]); assert.equal(g.r.autoConfig.isAutoUseZhanYiJiAng, 1); assert.equal(s.display, 20); assert.equal(s.muaHoa, true); assert.equal(s.ghepDoi, false); assert.equal(s.baoVat, 0); assert.equal(s.intro, 1);
  g.c(50625, w => w.u8(0).i32(1 | 1 << 23).u8(0)); s = g.last(50626, 'P'); assert.equal(s.flags, 1); assert.deepEqual(s.buffs, []); assert.match(g.notices().at(-1), /chưa mở/);
}));

test('a registered runner opens its tab and its Nhật Trình step', withGame({}, g => {
  let steps = 0; const phase = () => ({ flag: 4, planned: 1, step: () => ++steps >= 3 });
  g.tc.register(3, { panel: (ws, id, status) => g.game && ws && steps++, phase });
  g.c(50621); assert.equal(steps, 1); g.c(50623, w => w.i32(1).i32(1).i32(1)); assert.equal(g.running(), true); g.until(() => !g.running(), 10); assert.ok(steps >= 3);
  steps = 0; g.c(50651, w => w.i32(4)); assert.equal(g.running(), true);
}));

test('wrong sizes are protocol errors', withGame({}, g => {
  const bad = [[50611, w => w.u8(0)], [50613, w => w.u8(0).u8(0).u8(3)], [50613, w => { dungeons([XICH])(w); w.u8(1); }], [50615, w => w.u8(0)], [50617, w => w.u8(0)], [50619, w => w.u8(2).i32(1)],
    [50619, w => { spots([])(w); w.u8(0); }], [50625, () => {}], [50625, w => w.u8(0).i32(0).u8(9)], [50625, w => w.u8(99).i32(0)], [50629, w => w.u8(2)], [50641, w => w.u8(1)], [50699, () => {}], [50665, w => w.u8(1)]];
  for (const [id, fn] of bad) assert.throws(() => g.c(id, fn), /length/, `C${id}`);
}));
