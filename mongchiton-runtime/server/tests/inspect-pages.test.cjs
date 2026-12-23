// Every extra tab of "Xem thông tin", its bytes read back by the client's own readers, of both builds.
const { test } = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path');
const { boot } = require('./fixtures/game.cjs');
const createInspect = require('../src/gameplay/inspect.cjs');
const { Writer } = require('../src/network/codec.cjs');
const { NEWER } = require('../src/client-build.cjs');
const { PAGES } = require('../src/gameplay/kungfu/index.cjs');
const { SHEETS } = require('../src/gameplay/medals.cjs'), { PIECES } = require('../src/gameplay/luc-long.cjs');
const inventory = require('../src/gameplay/inventory.cjs');

// client-readers.cjs stays inside one file and one build; these readers call imported ones (item records), so the names
// are followed through the imports here.
const ROOT = path.join(__dirname, '../../client-readable/v/'), PAIRS = { '{': '}', '[': ']', '(': ')' };
function client(build) {
  const texts = new Map(), scopes = new Map(), text = f => { if (!texts.has(f)) texts.set(f, fs.readFileSync(`${ROOT}${build}/src/${f}`, 'utf8')); return texts.get(f); };
  const names = list => list.split(',').map(s => s.trim().split(/\s+as\s+/)).map(([a, b]) => [a, b || a]);
  const piece = (t, at) => { let depth = 0; for (let i = at; i < t.length; i++) { if (t[i] === t[at]) depth++; else if (t[i] === PAIRS[t[at]] && !--depth) return t.slice(at, i + 1); } throw Error('unbalanced'); };
  function find(file, name) {
    const { known, make } = scope(file), t = text(file), q = name.replace(/\$/g, '\\$');
    if (known.has(name)) return known.get(name);
    let value, m;
    for (const [, list, from] of t.matchAll(/import \{([^}]*)\} from "\.\/([^"]+)"/g)) {
      const hit = names(list).find(v => v[1] === name);
      if (hit) { const out = [...text(from).matchAll(/export \{([^}]*)\}/g)].flatMap(v => names(v[1])).find(v => v[1] === hit[0]); value = find(from, out[0]); known.set(name, value); return value; }
    }
    if ((m = new RegExp(`function ${q}\\(([^)]*)\\) \\{`).exec(t))) value = make(`(function (${m[1]}) ${piece(t, m.index + m[0].length - 1)})`);
    else if ((m = new RegExp(`(?:var|const|let|,|^)\\s+${q} = (-?[\\d.]+)[,;]`, 'm').exec(t))) value = Number(m[1]);
    else if ((m = new RegExp(`(?:var|const|let|,|^)\\s+${q} = (Object\\.freeze\\(|[[{])`, 'm').exec(t))) value = make(`(${m[1].slice(0, -1)}${piece(t, m.index + m[0].length - 1)})`);
    else throw Error(`${name} not found in ${file}`);
    known.set(name, value); return value;
  }
  function scope(file) {
    if (scopes.has(file)) return scopes.get(file);
    const proxy = new Proxy({}, { has: (_, key) => typeof key === 'string' && key !== 'code' && !(key in globalThis), get: (_, key) => (typeof key === 'string' ? find(file, key) : undefined) });
    const made = { known: new Map(), make: code => new Function('scope', 'code', `with (scope) { return ${code}; }`)(proxy) };
    scopes.set(file, made); return made;
  }
  return find;
}
const NEW = client('29ee050459b0'), BASE = client('7c1bebf98598');
function open(b) {
  let at = 0; const step = n => (at += n) - n;
  return { u8: () => b.readUInt8(step(1)), i8: () => b.readInt8(step(1)), u16: () => b.readUInt16BE(step(2)), i16: () => b.readInt16BE(step(2)), i32: () => b.readInt32BE(step(4)), u32: () => b.readUInt32BE(step(4)),
    i64: () => Number(b.readBigInt64BE(step(8))), f64: () => b.readDoubleBE(step(8)), str() { const n = this.u16(); return b.toString('utf8', step(n), at); }, get left() { return b.length - at; }, bad: false };
}
// Read to the last byte: a reader that would stop early or run over fails here.
function done(q, value) { assert.equal(q.left, 0, `${q.left} bytes left`); assert.equal(q.bad, false); return value; }
const read = (find, file, name, b) => { const q = open(b); return done(q, find(file, name)(q)); };

const KF = 'chunk-IIAFS7UF.js', FIVE = 'chunk-XFIO246W.js', ARMS = 'chunk-U43WLN4G.js';
const list = n => q => Array.from({ length: n }, () => q.i32());
// page -> the `read` the client registers for it. The tabs written inline there are repeated from main.js.
const READS = {
  1: ['chunk-3TNL7DKS.js', 'xo'], 2: [FIVE, 'q'], 3: [FIVE, 'B'], 4: [FIVE, 'v'], 5: [FIVE, 'j'], 13: ['chunk-NWZDK2JE.js', 'ht'],
  17: [KF, 'is'], 20: [KF, 'Ei'], 24: [ARMS, '$n'], 26: ['main.js', 'lL'], 27: q => ({ ids: list(6)(q), used: NEW('main.js', '_m')(q) }), 28: ['chunk-V25OWYHH.js', 'nt'],
  29: ['main.js', 'pL'], 30: [KF, 'Vs'], 31: [KF, 'Ts'], 32: [KF, 'io'], 33: [KF, 'ls'], 34: [KF, 'Is'], 35: list(12), 37: list(12), 38: ['main.js', 'gY'],
  36: q => ({ info: NEW('chunk-ETJ6J24R.js', 'st')(q), inlay: NEW('chunk-ETJ6J24R.js', 'ot')(q) }),
};
const MANUAL = { 6: 2, 7: 3, 8: 1, 14: 4, 15: 5, 16: 6, 18: 7, 21: 10, 22: 25 }, ARM = { 9: [783, 'Sn'], 10: [787, 'Ln'], 11: [791, 'Mn'] };
const CLOSED = [0, 19, 23, 25, 39, 40, 255];

function dress(r) {
  const at = (slot, id) => ({ slot, id, count: 1 });
  Object.assign(r, {
    mounts: { maxSlot: 3, rideId: 2, fightId: 0, rideSkin: 12612, list: [{ id: 1, horseId: 12111, grade: 1 }, { id: 2, horseId: 12511, grade: 5, gear: [{ slot: 1, id: 101611, count: 1 }] }] },
    meridian: { tier: 1, process: [0, 0, 0, 0, 0, 0, 0, 0], qihai: Array.from({ length: 8 }, () => ({ done: true, zhufu: 3 })), longChauUsed: 4, hoThe: true, nextActionAt: 0 },
    lianti: { realm: 3, used: 0, lucky: 5 }, jingjie: { level: 4, floor: 10, zhufu: 7, weilie: false, nextActionAt: 0 }, dantian: { level: 3, lucky: 2, learned: 1, unlocked: true, nextActionAt: 0 },
    dck: { grade: 5, lucky: 0, jiyuan: 0, bless: true }, dugu: { grade: 9, lucky: 0, hidden: true, aura: false, hiddenPoints: [250, 250, 250, 249] }, gl18: { grade: 6, lucky: 0, mainSkill: 0, mix: [0, 0, 0, 0] },
    books: Object.fromEntries(Object.keys(PAGES).map(key => [key, { g: 2, l: 0, x: {} }])),
    tuhanh: { learned: 3, bar: 1 }, thienphu: { open: true }, honhoan: { lv: 12, skill: 0, cells: {}, medals: { 1: { id: 101611, count: 1 } } }, itemPotential: 500,
    nguhanh: { rings: 2, sel: 1, at: 0, worn: {} }, itemUsed: { [SHEETS[2].hidden[0].id]: 1 }, shouji: { sets: { 1: { state: 2, got: {} } }, points: 10 },
  });
  r.weapon.hidden.id = 1; r.weapon.bow.id = 1; r.weapon.xiao.id = 1;
  const { MODULES } = require('../src/gameplay/extra-systems.cjs'), hien = MODULES['than-khi']?.rules.pieces[0];
  r.inventory.slots = [at(1, 101611), ...SHEETS.map(s => at(s.pieces[0].slot, s.pieces[0].id)), at(PIECES[0].slot, PIECES[0].piece), ...(hien ? [at(hien.slot, hien.id + 3)] : []), { slot: 100, id: 9114, count: 77 }];
}
// Two characters: `seen` online (or only on the role list) and dressed in everything.
function pair(offline) {
  const g = boot({ players: 2 }), [a, b] = g.wss, r = b.role;
  dress(r); g.game.init(r);
  if (offline) g.clients.delete(b);
  g.clear();
  const ask = (page, arg = 0, id = r.id) => { g.clear(); g.pkt(a, 1501, w => w.u8(page).i32(id).u32(arg)); return g.packets.filter(p => p.to === a.role.id); };
  return { g, a, b, r, ask };
}
const sheetOf = (g, a, id) => { g.clear(); g.pkt(a, 1500, w => w.i32(id)); return g.packets.filter(p => p.to === a.role.id); };
const isOpen = (info, page) => NEW('chunk-FMDU6NXA.js', 'm')(info, page);

for (const offline of [false, true]) test(`every tab of ${offline ? 'an offline' : 'an online'} character is open and readable`, { skip: !NEWER }, () => {
  const { g, a, r, ask } = pair(offline), sent = sheetOf(g, a, r.id);
  assert.deepEqual(sent.map(p => p.id).filter(id => id > 1200 && id < 1600), [1510, 1213, 1512, 1513], 'the sheet comes first: it clears the rest');
  const info = read(NEW, 'chunk-FMDU6NXA.js', 'O', sent.find(p => p.id === 1510).b);
  assert.deepEqual([info.id, info.away, info.flag, info.lianti], [r.id, offline ? 1 : 0, 0, { on: true, level: 3, pct: 0 }]);
  assert.ok(info.maxHp > 0 && info.atk > 0);
  const before = JSON.stringify(r), extras = require('../src/gameplay/extra-systems.cjs').MODULES;
  for (let page = 1; page <= 38; page++) {
    if (CLOSED.includes(page) || page === 13 && !extras['than-khi'] || page === 24 && !extras['ngu-hanh']) { assert.equal(isOpen(info, page), false, 'page ' + page); continue; }
    assert.equal(isOpen(info, page), true, 'page ' + page);
    if (page === 12) continue;                                                       // asked with C 2792
    const out = ask(page), one = id => { const all = out.filter(p => p.id === id); assert.equal(all.length, 1, `page ${page}: S${id}`); return all[0].b; };
    assert.deepEqual(g.notices(a), [], 'page ' + page);
    if (MANUAL[page]) { const v = read(NEW, KF, 'Hn', one(774)); assert.deepEqual([v.manual, v.roleId, v.name], [MANUAL[page], r.id, r.name]); assert.ok(v.grade > 0, 'page ' + page); continue; }
    if (ARM[page]) { const v = read(NEW, ARMS, ARM[page][1], one(ARM[page][0])); assert.deepEqual([v.roleId, v.id], [r.id, 1]); continue; }
    const q = open(one(1511)); assert.deepEqual([q.u8(), q.u32()], [page, r.id]);
    const how = READS[page]; done(q, typeof how === 'function' ? how(q) : NEW(...how)(q));
  }
  assert.equal(JSON.stringify(r), before, 'looking changes nothing');
});

const pageOf = (ask, page, arg) => { const q = open(ask(page, arg).find(p => p.id === 1511).b); q.u8(); q.u32(); const how = READS[page]; return done(q, typeof how === 'function' ? how(q) : NEW(...how)(q)); };
test('the tabs show the looked-at character, and the row or mount asked for', { skip: !NEWER }, () => {
  const { r, ask } = pair(false);
  let m = pageOf(ask, 1);
  assert.deepEqual([m.ride, m.info.id, m.mounts.length, m.skin.id, m.gear[0].id], [2, 2, 2, 12612, 101611]);
  assert.equal(pageOf(ask, 1, 1).info.id, 1); assert.equal(pageOf(ask, 1, 4e9).info.id, 2, 'an unknown mount: the ridden one');
  assert.equal(pageOf(ask, 4).level, 4); assert.equal(pageOf(ask, 5).level, 3); assert.equal(pageOf(ask, 2).longChauUsed, 4); assert.equal(pageOf(ask, 3).realm, 3);
  assert.equal(pageOf(ask, 17).grade, 2); assert.equal(pageOf(ask, 31).grade, 2); assert.equal(pageOf(ask, 20).grade, 2);
  assert.deepEqual(pageOf(ask, 35), [SHEETS[0].pieces[0].id, ...Array(11).fill(0)]);
  assert.equal(pageOf(ask, 38).an.get(SHEETS[2].hidden[0].id), true); assert.equal(pageOf(ask, 38).an.get(SHEETS[2].hidden[1].id), false);
  assert.equal(pageOf(ask, 27).ids[0], PIECES[0].piece);
  for (const page of [26, 30, 32, 33, 34]) for (const arg of [0, 1, 200, 256, 4294967295]) pageOf(ask, page, arg);
  assert.notDeepEqual(pageOf(ask, 33, 1), pageOf(ask, 33, 5));
  r.books.ck = { g: 2, s: 1, p: { g: 2, e: 5007 }, l: 0, x: {} };
  const ck = read(NEW, KF, 'Hn', ask(16).find(p => p.id === 774).b); assert.deepEqual([ck.grade, ck.mainSkill, ck.mix[0]], [3, 1, 7]);
  assert.equal(read(NEW, KF, 'Hn', ask(7).find(p => p.id === 774).b).flags & 1, 1, 'Độc Cô: the hidden points');
  // A bag count is the owner's business.
  assert.equal(pageOf(ask, 26).have, 0);
  r.mounts.list = []; r.mounts.rideId = 0; r.mounts.rideSkin = 0; m = pageOf(ask, 1); assert.deepEqual([m.info, m.skin, m.mounts], [null, null, []]);
});

test('a character that has nothing yet, never logged in since the server started, is readable too', { skip: !NEWER }, () => {
  const { g, a, ask } = pair(false), r = { id: 100099, account: 'z', name: 'Mới', party: 2, sex: 0, body: 158, head: 10, level: 100, exp: 0, scene: 20001, x: 1, y: 1, known: {} };
  g.roles.push(r);
  const read1 = page => { const how = READS[page], q = open(ask(page, 0, r.id).find(p => p.id === 1511).b); q.u8(); q.u32(); done(q, typeof how === 'function' ? how(q) : NEW(...how)(q)); };
  const before = JSON.stringify(r); for (const page of [1, 2, 3, 4, 5, 17, 20, 29, 30, 31, 32, 33, 34]) read1(page);
  for (const page of Object.keys(MANUAL)) assert.equal(read(NEW, KF, 'Hn', ask(+page, 0, r.id).find(p => p.id === 774).b).roleId, r.id);
  assert.equal(JSON.stringify(r), before);
  const info = read(NEW, 'chunk-FMDU6NXA.js', 'O', sheetOf(g, a, r.id).find(p => p.id === 1510).b);
  assert.deepEqual([info.name, info.away, info.lianti.level], ['Mới', 1, 1]);
});

test('the names on the jade ring do not shift the tail behind them', { skip: !NEWER }, () => {
  const { g, a, r } = pair(false); r.inventory.slots.push({ slot: 16, id: 101611, count: 1 });
  r.wedding = { spouse: 5, spouseName: 'Vợ', husband: 'Chồng', wife: 'Vợ', at: 7 };
  const info = read(NEW, 'chunk-FMDU6NXA.js', 'O', sheetOf(g, a, r.id).find(p => p.id === 1510).b);
  assert.deepEqual(info.items.find(it => it.slot === 16).couple, { husband: 'Chồng', wife: 'Vợ', at: 7 }); assert.equal(isOpen(info, 38), true);
});

test('tables the viewer needs come first and once; the version it holds is respected', { skip: !NEWER }, () => {
  const { ask } = pair(false), sent = (...q) => ask(...q).map(p => p.id).filter(id => id !== 240 && id !== 241);
  assert.deepEqual(sent(2, 0), [750, 1511]); assert.deepEqual(sent(2, 1), [1511]);
  assert.deepEqual(sent(35), [74277, 1511]); assert.deepEqual(sent(35), [1511]); assert.deepEqual(sent(37), [74277, 1511]);
  assert.deepEqual(sent(27), [3156, 1511]); assert.deepEqual(sent(27), [1511]);
});

test('refusals: a notice for a closed, empty, low or unknown tab, and for an unknown character', { skip: !NEWER }, () => {
  const g = boot({ players: 2 }), [a, b] = g.wss, r = b.role;
  const says = (page, id = r.id) => { g.clear(); g.pkt(a, 1501, w => w.u8(page).i32(id).u32(0)); assert.ok(!g.packets.some(p => p.id === 1511 || p.id === 774)); const n = g.notices(a); assert.equal(n.length, 1, 'page ' + page); return n[0]; };
  const info = () => read(NEW, 'chunk-FMDU6NXA.js', 'O', sheetOf(g, a, r.id).find(p => p.id === 1510).b);
  for (const page of CLOSED) assert.match(says(page), /chưa mở/);
  for (const page of [10, 11, 13, 24, 26, 27, 28, 35, 36, 37, 38]) { assert.equal(isOpen(info(), page), false, 'page ' + page); assert.match(says(page), /chưa có gì/); }
  assert.equal(says(9), NEW(ARMS, '$e').viewNone, 'the text that closes the page');
  assert.match(says(1, 999), /Không tìm thấy/); assert.match(says(1, -1), /Không tìm thấy/);
  r.level = 10; assert.equal(isOpen(info(), 8), true, 'the client refuses it by level itself'); assert.match(says(8), /cấp 70/);
  for (const n of [0, 8, 10]) assert.throws(() => g.game.handle(a, 1501, Buffer.alloc(n)), /length/);
});

test('where the percentages and the potential points come from', { skip: !NEWER }, () => {
  const { g, a, r } = pair(false); r.inventory.slots.push({ slot: 2, id: 101611, count: 1, cvType: 1, cvVal: 3 });
  const sent = sheetOf(g, a, r.id), of = id => open(sent.find(p => p.id === id).b);
  const f = of(1213); assert.equal(f.u32(), r.id); assert.equal(done(f, list(8)(f))[0], 3);
  const d = of(1512); assert.equal(d.u32(), r.id);
  assert.ok(done(d, NEW('chunk-Y4HCLIUF.js', 'k')(d)).some(v => v.row === 0 && v.src === 1 && v.val === 300));
  const p = of(1513); assert.equal(p.u32(), r.id);
  const pot = done(p, NEW('chunk-OB2HLUMW.js', 'd')(p, false));
  assert.deepEqual([pot.sources.length, pot.sources[0].points, pot.sources[1].points, pot.sets, pot.setsMax], [7, 500, 999, 1, 40]);
  assert.deepEqual([pot.items[0].id, pot.items[0].used, pot.items[0].limit, pot.items[0].min], [9114, 100, 8000, 5]);
  assert.deepEqual(pot.hidden.map(h => h.on), [true, false, false, false]);
});

test('the base build keeps its own sheet and its twelve tabs', () => {
  const { g, a, r } = pair(false), out = [], send = (ws, id, fn = () => {}) => { const w = new Writer(); fn(w); out.push({ id, b: w.bytes() }); };
  const items = inventory({ send, save() {} });
  const one = createInspect({ send, roles: () => g.roles, online: () => undefined, stats: () => ({ hp: 9, mp: 8, pp: 7, atk: 6, def: 5, crit: 4, dodge: 3 }), hp: () => 1, mp: () => 1, sp: () => 1,
    attackSpeed: () => 1, moveSpeed: () => 1, requiredExp: () => 1, writeItem: items.writeItem, held: items.held, mountBonuses: items.mountBonuses, notice: (ws, text) => send(ws, 112, w => w.str(text)), newer: false });
  const ask = (id, fn) => { const w = new Writer(); fn(w); out.length = 0; one.handle(a, id, w.bytes()); return out; };
  const sent = ask(1500, w => w.i32(r.id)), info = read(BASE, 'chunk-66XOTRMY.js', 'D', sent.find(p => p.id === 1510).b);
  assert.equal(info.pages, 0b1111111111110); assert.equal(info.away, 1); assert.ok(!sent.some(p => p.id === 1513));
  const HOW = { 1: ['chunk-GUVND3HU.js', 'Ce'], 2: ['chunk-R36NKMCD.js', '_'], 3: ['chunk-R36NKMCD.js', 'B'], 4: ['chunk-R36NKMCD.js', 'v'], 5: ['chunk-R36NKMCD.js', 'j'] };
  for (const [page, how] of Object.entries(HOW)) { const q = open(ask(1501, w => w.u8(+page).i32(r.id).u32(0)).find(p => p.id === 1511).b); assert.deepEqual([q.u8(), q.u32()], [+page, r.id]); done(q, BASE(...how)(q)); }
  for (const page of [6, 7, 8]) assert.equal(ask(1501, w => w.u8(page).i32(r.id).u32(0))[0].id, 774);
  for (const page of [9, 10, 11]) assert.equal(ask(1501, w => w.u8(page).i32(r.id).u32(0)).at(-1).id, ARM[page][0]);
  assert.equal(ask(1501, w => w.u8(14).i32(r.id).u32(0))[0].id, 112);
});
