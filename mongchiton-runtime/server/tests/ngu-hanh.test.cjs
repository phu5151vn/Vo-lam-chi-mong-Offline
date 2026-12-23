// Ngũ Hành (client build 29ee050459b0): five rings, one active element, five lamps of ten stars.
process.env.CLIENT_BUILD = '29ee050459b0';
const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const path = require('node:path');
const { boot } = require('./fixtures/game.cjs');
const { reader } = require('./fixtures/reader.cjs');
const { read } = require('./fixtures/client-readers.cjs');
const { Writer } = require('../src/network/codec.cjs');
const nguHanh = require('../src/gameplay/ngu-hanh.cjs');
const { itemDefinitions } = require('../src/gameplay/inventory.cjs');
const { rules } = nguHanh, [HOA, KIM, MOC, THO, THUY] = [1, 2, 3, 4, 5], KEY = 723361, STONE = 900115;

const bag = (...items) => ({ inventory: { pages: 1, cooldown: 0, originalCatalogVersion: 2, slots: items.map(([id, count = 1, more = {}], i) => ({ slot: 100 + i, id, count, ...more })) } });
const have = (r, id) => r.inventory.slots.filter(it => it.id === id && it.slot >= 100).reduce((n, it) => n + it.count, 0);
const clone = v => JSON.parse(JSON.stringify(v));

// `$n` of chunk-U43WLN4G.js with the item record of chunk-NYNBJRZB.js `T` in place of its import.
function info(b) {
  const q = reader(b), s = { open: q.u8(), sel: q.u8(), cd: q.i32(), show: q.u8(), lamps: q.u8(), intro: q.str(), rows: [] };
  const record = () => { const it = { slot: q.i16(), id: q.i32(), count: q.i32(), quality: q.u8(), flags: q.u8(), dur: q.i32(), innate: q.u8(), stars: [] };
    for (let n = q.u8(); n > 0; n--) it.stars.push(q.u8());
    for (let n = q.u8(); n > 0; n--) { q.u8(); q.i32(); }
    q.i32(); for (let n = q.u8(); n > 0; n--) { q.i32(); q.u8(); q.i32(); }
    q.u8(); q.u8(); q.u8(); assert.equal(it.flags & ~1, 0); return it; };
  for (let n = q.u8(); n > 0; n--) s.rows.push({ id: q.u8(), name: q.str(), acted: q.u8(), ring: q.i32(), ringIcon: q.i32(), have: q.i32(), khac: q.str(), desc: q.str(), atk: q.i32(), def: q.i32(), hp: q.i32(), wugong: q.i32(),
    lamp: q.i32(), lampIcon: q.i32(), inst: q.u8() ? record() : null, star: q.u8(), next: q.i32(), nextIcon: q.i32(), upItem: q.i32(), upIcon: q.i32(), upNeed: q.i32(), upHave: q.i32(), upRate: q.u8() });
  q.end(); return s;
}
const op = (g, code, v, ws = g.ws) => { g.pkt(ws, 3120, w => { w.u8(code); if (v !== undefined) w.u8(v); }); return info(g.got(3121, ws).at(-1)); };
const click = (g, id) => { const it = g.ws.role.inventory.slots.find(v => v.id === id && v.slot >= 100); g.pkt(g.ws, 261, w => w.i16(it.slot).u8(1).i16(0)); };
const drink = (g, id) => { const it = g.ws.role.inventory.slots.find(v => v.id === id); g.pkt(g.ws, 260, w => w.i32(id).i16(it.slot).i32(1)); };
const open = (rings, sel, more = {}) => ({ nguhanh: { rings: rings.reduce((n, i) => n | 1 << i, 0), sel, at: 0, lamps: true, worn: {}, ...more } });
// The module alone, with chosen dice and clock.
function alone(role, { dice = [], time = { t: 1e12 } } = {}) {
  const sent = [], applied = [], ws = { ready: true, role, entity: {} };
  const m = nguHanh({ send: (to, id, fn) => { const w = new Writer(); fn(w); sent.push({ to, id, b: w.bytes() }); }, inventory: { held() {}, receive: () => false, writeItem() {} }, random: () => dice.shift() ?? 0.99, now: () => time.t,
    effects: { apply: (e, x) => applied.push(x) }, world: { observers: () => [] }, stats: () => ({ hp: 1000 }) });
  return { m, ws, sent, applied, time, call: (...bytes) => m.handle(ws, 3120, Buffer.from(bytes)), text: () => sent.filter(p => p.id === 112).at(-1)?.b.toString('utf8', 3) };
}

test('the page opens: S795 shows the tab, the client reads the five rows with their counters', () => {
  const g = boot({ role: bag([900110, 2]) });
  g.game.login?.(g.ws);
  assert.deepEqual(require('../src/gameplay/extra-systems.cjs').features.includes(2091), true);
  g.pkt(g.ws, 3120, w => w.u8(1));
  const s = read('chunk-U43WLN4G.js', '$n', g.got(3121).at(-1));
  assert.deepEqual([s.open, s.sel, s.cd, s.show, s.lamps], [true, 0, 0, false, false]);
  assert.deepEqual(s.rows.map(r => [r.id, r.name, r.khac]), [[1, 'Hỏa', 'Kim'], [2, 'Kim', 'Mộc'], [3, 'Mộc', 'Thổ'], [4, 'Thổ', 'Thủy'], [5, 'Thủy', 'Hỏa']]);
  assert.deepEqual([s.rows[0].have, s.rows[1].have, s.rows[0].ring, s.rows[0].acted, s.rows[0].lampInst], [2, 0, 900110, false, null]);
});

test('a ring opens its element once, the first one is in use, stats and võ công levels follow', () => {
  const g = boot({ role: { ...bag([900110, 2], [900111]), known: { 53004: { level: 10, slot: 0 } } } }), r = g.ws.role, before = g.game.stats(r);
  let s = op(g, 2, HOA);
  assert.deepEqual([s.sel, s.cd, s.rows[0].acted, have(r, 900110)], [HOA, 0, 1, 1]);
  s = op(g, 2, HOA); assert.equal(have(r, 900110), 1, 'a second time costs nothing');
  s = op(g, 2, THUY); assert.equal(s.rows[4].acted, 0); assert.match(g.notices().at(-1), /Thủy Chi Nhẫn/);
  drink(g, 900111);                                                          // a double click does the same
  assert.equal(op(g, 1).rows[1].acted, 1);
  const now = g.game.stats(r), [atk, def, , , hp] = rules.ring.add;
  assert.deepEqual([now.def - before.def, now.hp - before.hp], [2 * def, 2 * hp]); assert.ok(now.atk - before.atk >= 2 * atk);
  assert.equal(nguHanh.skillBonus(r), 2);
  const low = boot({ role: { ...bag([900110]), level: 69 } }); op(low, 2, HOA);
  assert.equal(have(low.ws.role, 900110), 1); assert.match(low.notices().at(-1), /cấp 70/);
});

test('the element changes once in 60 minutes, also after a relog', () => {
  const a = alone({ level: 100, ...open([HOA, KIM], HOA) }), s = a.ws.role.nguhanh, last = () => info(a.sent.filter(p => p.id === 3121).at(-1).b);
  a.call(3, THO); assert.equal(s.sel, HOA); assert.match(a.text(), /chưa kích hoạt/);
  a.call(3, KIM); assert.equal(s.sel, KIM); assert.equal(last().cd, 3600);
  a.ws.role = clone(a.ws.role); a.time.t += 600e3;
  a.call(3, HOA); assert.equal(a.ws.role.nguhanh.sel, KIM); assert.match(a.text(), /50 phút 0 giây/); assert.equal(last().cd, 3000);
  a.time.t += 3000e3; a.call(3, HOA); assert.equal(a.ws.role.nguhanh.sel, HOA);
  a.call(4, 1); assert.equal(last().show, 1); a.call(4, 0); assert.equal(last().show, 0);
});

test('Ngũ Hành Đăng opens the slots, a double click wears a lamp and swaps the worn one, the lamp comes back whole', () => {
  const g = boot({ role: bag([KEY], [723362], [723372, 1, { bind: true }], [723395]) }), r = g.ws.role;
  click(g, 723362); assert.equal(have(r, 723362), 1); assert.match(g.notices().at(-1), /Ngũ Hành Đăng/);
  drink(g, KEY); assert.equal(have(r, KEY), 0); assert.equal(op(g, 1).lamps, 1);
  const before = g.game.stats(r).atk;
  click(g, 723362); assert.deepEqual([have(r, 723362), op(g, 1).rows[KIM - 1].lamp], [0, 723362]);
  click(g, 723372); assert.deepEqual([have(r, 723372), have(r, 723362)], [0, 1]);
  const row = op(g, 1).rows[KIM - 1]; assert.deepEqual([row.lamp, row.inst.id, row.star, row.next, row.upRate], [723372, 723372, 10, 0, 0]);
  assert.ok(g.game.stats(r).atk - before >= 240000);
  g.pkt(g.ws, 3120, w => w.u8(5).i32(723395)); assert.equal(op(g, 1).rows[HOA - 1].lamp, 723395);   // by item id
  g.pkt(g.ws, 3120, w => w.u8(5).i32(723395)); assert.match(g.notices().at(-1), /Không tìm thấy/);
  op(g, 6, KIM); assert.equal(r.inventory.slots.find(it => it.id === 723372).bind, true); assert.equal(r.nguhanh.worn[KIM], undefined);
  op(g, 6, KIM); assert.equal(have(r, 723372), 1, 'nothing is given twice');
  for (let s = 100; s < 130; s++) if (!r.inventory.slots.some(it => it.slot === s)) r.inventory.slots.push({ slot: s, id: 900102, count: 1 });
  op(g, 6, HOA); assert.match(g.notices().at(-1), /đầy/); assert.equal(r.nguhanh.worn[HOA].id, 723395);
});

test('a star costs its material, a failure keeps the lamp, the top is refused', () => {
  const g = boot({ role: { ...bag([STONE, 20]), ...open([KIM], KIM, { worn: { [KIM]: { id: 723362 }, [HOA]: { id: 723398 } } }) } }), r = g.ws.role;
  const s = op(g, 7, KIM).rows[KIM - 1]; assert.deepEqual([s.star, s.lamp, s.next, s.upNeed, s.upHave, s.upRate], [1, 723363, 723364, 1, 19, 100]);
  const dice = { ...clone(r) }, a = alone(dice, { dice: [0.71, 0.69] });
  a.call(7, HOA); assert.equal(dice.nguhanh.worn[HOA].id, 723398); assert.equal(have(dice, STONE), 17);
  a.call(7, HOA); assert.equal(dice.nguhanh.worn[HOA].id, 723399); assert.equal(have(dice, STONE), 15);
  dice.nguhanh.worn[HOA].id = 723405; a.call(7, HOA); assert.equal(dice.nguhanh.worn[HOA].id, 723405); assert.equal(have(dice, STONE), 15);
  dice.nguhanh.worn[HOA].id = 723404; dice.inventory.slots[0].count = 7; a.call(7, HOA); assert.equal(have(dice, STONE), 7); assert.match(a.text(), /cần 8/);
  a.call(7, THO); assert.match(a.text(), /chưa đeo/);
});

test('Bí Kíp Ngũ Hành Binh needs the five rings and works once', () => {
  const role = { ...bag([41674, 2]), ...open([1, 2, 3, 4], 1) }, g = boot({ role }), r = g.ws.role;
  drink(g, 41674); assert.equal(have(r, 41674), 2);
  r.nguhanh.rings |= 1 << THUY; drink(g, 41674); drink(g, 41674);
  assert.equal(have(r, 41674), 1); assert.deepEqual([nguHanh.add(r)[4], nguHanh.skillBonus(r)], [10000000 + 5 * 40000, 20]);
});

test('the active element hits the countered one and players without one 20% harder', () => {
  assert.deepEqual([[HOA, KIM], [HOA, 0], [HOA, HOA], [HOA, THUY], [0, 0], [0, KIM], [THUY, HOA]].map(([a, b]) => nguHanh.edge(a, b)), [1.2, 1.2, 1, 1, 1, 1, 1.2]);
  const a = alone({ level: 100, ...open([HOA], HOA) });
  assert.equal(a.m.factor(a.ws, { hp: 5 }), 1);
  assert.equal(a.m.factor(a.ws, { player: { role: open([KIM], KIM) } }), 1.2); assert.equal(a.m.factor(a.ws, { player: { role: open([MOC], MOC) } }), 1);
});

test('a ten-star lamp on the active element lends its skill, once a minute', () => {
  const lamps = { [HOA]: { id: 723405 }, [KIM]: { id: 723372 }, [MOC]: { id: 723383 }, [THO]: { id: 723416 }, [THUY]: { id: 723393 } };
  const role = { id: 1, level: 100, combat: {}, ...open([1, 2, 3, 4, 5], HOA, { worn: lamps }) }, dice = [], a = alone(role, { dice }), v = { id: 2, combat: { hp: 1000 } }, d = { player: { role: v }, entity: {} };
  const blow = () => { dice.push(0.01); a.m.landed(a.ws, d); a.time.t += 60000; };
  blow(); assert.deepEqual([a.applied[0].dps, a.applied[0].tickMs, a.applied[0].sourceId], [100, 1000, 1]);
  dice.push(0.01); a.m.landed(a.ws, d); a.time.t -= 60000; a.m.landed(a.ws, d); a.time.t += 120000; assert.equal(a.applied.length, 2, 'the wait holds');
  role.nguhanh.sel = KIM; blow(); assert.equal(v.combat.hp, 500); assert.ok(a.sent.some(p => p.id === 110 && p.to === d.player));
  role.nguhanh.sel = THO; blow(); assert.equal(a.applied.at(-1).status, 1);
  role.nguhanh.sel = MOC; blow(); assert.equal(a.applied.at(-1).status, 5);
  const n = a.applied.length; role.nguhanh.sel = THUY; blow(); assert.equal(a.applied.length, n, 'a nine-star lamp has no skill');
  role.nguhanh.sel = THO; dice.length = 0; dice.push(0.01); a.m.landed(a.ws, { hp: 10, entity: {} }); assert.equal(a.applied.length, n, 'monsters are spared');
});

test('gameplay asks `factor` for every blow and calls `landed` after it', () => {
  const g = boot({ role: { known: { 97001: { level: 1, slot: 0 } } } }), mob = [...g.world.instances.get(20001).entities.values()].map(e => e.actor).find(a => a?.cfgId && a.hp > 0), calls = [];
  const m = g.game.extra['ngu-hanh']; m.factor = (ws, d, skill) => { calls.push(['factor', d.id, skill]); return 0.0001; }; m.landed = (ws, d, skill) => calls.push(['landed', d.id, skill]);
  g.ws.role.x = mob.x; g.ws.role.y = mob.y;
  for (let i = 0; i < 20 && !calls.length; i++) { g.ws.role.combat.cooldowns = {}; g.ws.role.combat.castUntil = 0; g.pkt(g.ws, 200, w => w.i32(97001).u32(mob.id)); }   // a miss asks nothing
  assert.deepEqual(calls.slice(0, 2), [['factor', mob.id, 97001], ['landed', mob.id, 97001]]);
  g.game.effects.close();
});

test('wrong sizes close the socket, odd numbers do nothing', () => {
  const g = boot({ role: { ...bag([900110]), nguhanh: { rings: 'x', sel: 77, at: null, worn: { 1: { id: 5 }, 9: null } } } });
  for (const bytes of [[], [0], [8], [1, 1], [2], [2, 1, 1], [5, 0], [255, 1]]) assert.throws(() => g.game.handle(g.ws, 3120, Buffer.from(bytes)), /length/);
  for (const code of [2, 3, 6, 7]) for (const v of [0, 6, 255]) assert.equal(op(g, code, v).rows.length, 5);
  g.pkt(g.ws, 3120, w => w.u8(5).i32(-1));
  assert.deepEqual([g.ws.role.nguhanh.rings, g.ws.role.nguhanh.sel, g.ws.role.nguhanh.worn], [0, 0, {}]); assert.equal(have(g.ws.role, 900110), 1);
});

test('all lamps are in the catalog, the captured ten-star ones unchanged, and the materials are sold', () => {
  const defs = new Map(itemDefinitions.map(d => [d.id, d])), { shops } = require('../src/data/shops.cjs');
  for (const e of rules.elements) for (let star = 0; star <= 10; star++) {
    const d = defs.get(e.lamp + star); assert.deepEqual([d.position, d.attack, d.crit, d.icon], [e.position, rules.lamp.attack[star], rules.lamp.attack[star] * 0.02, e.lampIcon]);
  }
  assert.equal(defs.get(723405).name, 'Hỏa Hoa Đăng (10 Sao)');
  for (const id of [KEY, STONE, 41674, ...rules.elements.flatMap(e => [e.ring, e.lamp])]) assert.ok(shops.get(20002).includes(id), `shop ${id}`);
});

test('the base build has none of it', () => {
  const text = execFileSync(process.execPath, ['-e', `const {boot}=require('./server/tests/fixtures/game.cjs');const g=boot({role:{nguhanh:{rings:62,sel:1,worn:{1:{id:723405}},secret:true}}});
    g.pkt(g.ws,3120,w=>w.u8(1));const n=require('./server/src/gameplay/ngu-hanh.cjs');process.stdout.write('@@'+JSON.stringify([g.got(3121).length,n.add(g.ws.role),n.skillBonus(g.ws.role),n.activeOf(g.ws.role)]));process.exit(0)`],
    { cwd: path.join(__dirname, '../..'), env: { ...process.env, CLIENT_BUILD: '7c1bebf98598' }, encoding: 'utf8' });
  assert.deepEqual(JSON.parse(text.split('@@')[1]), [0, [0, 0, 0, 0, 0, 0, 0], 0, 0]);
});
