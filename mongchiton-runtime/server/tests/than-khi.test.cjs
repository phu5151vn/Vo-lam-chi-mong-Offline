// Thần Khí Hiên Viên (client build 29ee050459b0): four worn pieces of ten stars.
process.env.CLIENT_BUILD = '29ee050459b0';
const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const path = require('node:path');
const { boot } = require('./fixtures/game.cjs');
const { reader } = require('./fixtures/reader.cjs');
const { read } = require('./fixtures/client-readers.cjs');
const { Writer, validate } = require('../src/network/codec.cjs');
const thanKhi = require('../src/gameplay/than-khi.cjs');
const { itemDefinitions } = require('../src/gameplay/inventory.cjs');
const { rules, VERSION } = thanKhi, PLAN = 900120, CHARM = 900121, BASE = [350001, 350021, 350041, 350061];

const role = (stars = [], items = []) => ({ inventory: { pages: 1, cooldown: 0, originalCatalogVersion: 2, slots: [
  ...stars.map((star, i) => star === null ? null : ({ slot: 65 + i, id: BASE[i] + star, count: 1 })).filter(Boolean), ...items.map(([id, count = 1], i) => ({ slot: 100 + i, id, count }))] } });
const have = (r, id) => r.inventory.slots.filter(it => it.id === id && it.slot >= 100).reduce((n, it) => n + it.count, 0);
const info = b => read('chunk-NWZDK2JE.js', 'ht', b);
const result = b => { const q = reader(b), s = [q.u8(), q.i32(), q.i32(), q.i32()]; q.str(); q.end(); return s; };
const open = (g, version = VERSION) => { g.pkt(g.ws, 3110, w => w.u32(version)); return info(g.got(3115).at(-1)); };
const forge = (g, slot, charm = 0) => { g.pkt(g.ws, 3111, w => w.i32(slot).u8(charm)); return result(g.got(3116).at(-1)); };
function alone(r, dice, time = { t: 1e12 }) {
  const sent = [], ws = { ready: true, role: r, entity: {} };
  const m = thanKhi({ send: (_, id, fn) => { const w = new Writer(); fn(w); sent.push({ id, b: w.bytes() }); }, inventory: { body() {} }, random: () => dice.shift() ?? 0.99, now: () => time.t, world: { observers: () => [] }, stats: () => ({ hp: 1000 }) });
  return { m, ws, sent, time, forge: (slot, charm = 0) => { const w = new Writer(); w.i32(slot).u8(charm); m.handle(ws, 3111, w.bytes()); return result(sent.filter(p => p.id === 3116).at(-1).b); } };
}

test('the config goes out only to a client that lacks it and has every field the client reads', () => {
  const g = boot({ role: role() });
  assert.deepEqual(open(g, 0), { name: 'P0', shown: 0, worn: [0, 0, 0, 0], low: -1, owned: [], lines: [{ count: 0, tier: 0 }], sum: { tanCong: 0, phongThu: 0, sinhLuc: 0, baoKich: 0, neTranh: 0 } });
  open(g); assert.equal(g.got(3117).length, 1);
  const q = reader(g.got(3117)[0]); assert.equal(q.i32() >>> 0, VERSION); const cfg = JSON.parse(q.str()); q.end();
  assert.deepEqual(cfg.tiLe, [100, 100, 100, 70, 60, 50, 40, 30, 20, 20]);
  assert.deepEqual([cfg.thienCongDo, cfg.tieuMoiLan, cfg.phu, cfg.phuMoiLan, cfg.thatBaiMatMon], [PLAN, 1, CHARM, 1, false]);
  assert.deepEqual(cfg.mon.map(m => [m.ma, m.o, m.phu]), [[350001, 65, false], [350021, 66, true], [350041, 67, true], [350061, 68, true]]);
  const sword = cfg.mon[0]; assert.equal(sword.tanCong.length, 11);
  assert.deepEqual([0, 10].map(s => [sword.tanCong[s], sword.phongThu[s], sword.sinhLuc[s]]), [[500, 250, 2500], [17700, 8850, 88500]]);   // the item text of 350001
  assert.ok(cfg.mon.every(m => m.ten && cfg.nhom[0].ids.includes(m.ma))); assert.ok(cfg.bo.every(b => b.sao && b.chu)); assert.deepEqual(cfg.suuTap[0].moc.map(m => m.so), [2, 3, 4]);
});

test('a piece is worn from the bag, counts in the panel and the stats, and comes off again', () => {
  const g = boot({ role: role([], [[350001], [350071]]) }), r = g.ws.role, before = g.game.stats(r);
  for (const slot of [100, 101]) g.pkt(g.ws, 261, w => w.i16(slot).u8(1).i16(0));
  assert.deepEqual(r.inventory.slots.map(it => it.slot).sort(), [65, 68]);
  const s = open(g); assert.deepEqual([s.worn, s.low, s.owned.sort(), s.lines[0].count, s.lines[0].tier, s.sum.tanCong], [[350001, 0, 0, 350071], -1, [350001, 350071], 2, 1, 1000]);
  const now = g.game.stats(r); assert.ok(now.atk - before.atk >= 500 + 8850); assert.ok(now.hp - before.hp >= 2500 + 35400);   // the collection counts the bag too
  g.pkt(g.ws, 261, w => w.i16(68).u8(2).i16(0));
  assert.ok(r.inventory.slots.some(it => it.id === 350071 && it.slot >= 100)); assert.equal(open(g).worn[3], 0);
});

test('a try costs one Thiên Công Đồ, on a worn piece and on one in the bag', () => {
  const g = boot({ role: role([0], [[PLAN, 3], [350021]]) }), r = g.ws.role;
  assert.deepEqual(forge(g, 65), [0, 65, 350001, 350002]); assert.deepEqual(forge(g, 101), [0, 101, 350021, 350022]);
  assert.equal(have(r, PLAN), 1); assert.ok(g.got(241).length, 'the worn piece is sent again');
  const a = alone(r, [0.71, 0.5]); r.inventory.slots.find(it => it.slot === 65).id = 350004;
  assert.deepEqual(a.forge(65), [2, 65, 350004, 350004]); assert.equal(have(r, PLAN), 0);
  assert.deepEqual(a.forge(65), [2, 65, 350004, 350004], 'no material, no try');
});

test('Phù Cường Hóa never fails and is refused for Bội Kiếm; every refusal is answered and free', () => {
  const g = boot({ role: role([9, 9, 10], [[PLAN, 2], [CHARM, 2]]) }), r = g.ws.role;
  assert.deepEqual(forge(g, 65, 1), [2, 65, 350010, 350010]); assert.deepEqual(forge(g, 67, 1), [2, 67, 350051, 350051]);
  for (const slot of [68, 100, -1, 2147483647]) assert.equal(forge(g, slot)[0], 2);
  assert.deepEqual([have(r, PLAN), have(r, CHARM)], [2, 2]);
  assert.deepEqual(forge(g, 66, 1), [0, 66, 350030, 350031]); assert.equal(have(r, CHARM), 1);
  assert.deepEqual(forge(g, 66, 1)[0], 2); assert.equal(have(r, CHARM), 1);
});

test('the set effects follow the lowest star of the complete set', () => {
  assert.deepEqual([thanKhi.lowest(role([5, 5, 5])), thanKhi.lowest(role([5, 7, 9, 4])), thanKhi.lowest(role([null, 7, 9, 4]))], [-1, 4, -1]);
  assert.deepEqual([thanKhi.percent(role([1, 1, 1, 1])), thanKhi.percent(role([4, 5, 6, 7])), thanKhi.percent(role([10, 10, 10, 10]))], [{}, { attackPct: 3, reducePct: 5 }, { attackPct: 3, reducePct: 5, ignoreDefPct: 10 }]);
  const r = { id: 1, combat: { hp: 500 }, ...role([10, 10, 10, 10]) }, dice = [0.01, 0.01], a = alone(r, dice);
  assert.equal(a.m.factor(a.ws), 1.5); assert.equal(a.m.factor(a.ws), 1, 'waits 8 seconds'); assert.equal(dice.length, 1);
  a.m.landed(a.ws); assert.equal(r.combat.hp, 550); dice.push(0.01); a.m.landed(a.ws); assert.equal(r.combat.hp, 550, 'waits 15 seconds');
  a.time.t += 15000; a.m.landed(a.ws); assert.equal(r.combat.hp, 600);
  r.combat.hp = 0; a.time.t += 15000; dice.push(0.01); a.m.landed(a.ws); assert.equal(r.combat.hp, 0, 'the dead stay dead');
  const weak = alone({ id: 1, combat: { hp: 5 }, ...role([7, 7, 7, 7]) }, [0, 0]); assert.equal(weak.m.factor(weak.ws), 1); weak.m.landed(weak.ws); assert.equal(weak.ws.role.combat.hp, 5);
});

test('sizes are exact, all 44 pieces are in the catalog, the four captured ones unchanged, and the shop sells them', () => {
  assert.throws(() => validate(3110, Buffer.alloc(3)), /length/); assert.throws(() => validate(3111, Buffer.alloc(4)), /length/);
  const defs = new Map(itemDefinitions.map(d => [d.id, d])), { shops } = require('../src/data/shops.cjs');
  for (const p of rules.pieces) for (let star = 0; star <= 10; star++) { const d = defs.get(p.id + star); assert.deepEqual([d.kind, d.position, d.icon, d.attack], [2, p.slot, p.icon, 0]); }
  assert.match(defs.get(350001).desc, /17\.700/); assert.equal(defs.get(350091).name, 'Phá Thiên Nhẫn (10 Sao)');
  for (const id of [...BASE, PLAN, CHARM]) assert.ok(shops.get(20002).includes(id), `shop ${id}`);
});

test('the base build has none of it', () => {
  const text = execFileSync(process.execPath, ['-e', `const {boot}=require('./server/tests/fixtures/game.cjs');const g=boot({role:${JSON.stringify(role([10, 10, 10, 10]))}});
    g.pkt(g.ws,3110,w=>w.u32(0));const n=require('./server/src/gameplay/than-khi.cjs');process.stdout.write('@@'+JSON.stringify([g.got(3115).length,n.add(g.ws.role),n.percent(g.ws.role),n.slotOf(65)]));process.exit(0)`],
    { cwd: path.join(__dirname, '../..'), env: { ...process.env, CLIENT_BUILD: '7c1bebf98598' }, encoding: 'utf8' });
  assert.deepEqual(JSON.parse(text.split('@@')[1]), [0, [0, 0, 0, 0, 0, 0, 0], {}, 0]);
});
