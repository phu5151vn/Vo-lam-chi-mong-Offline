const test = require('node:test');
const assert = require('node:assert/strict');
const { Writer, validate } = require('../src/network/codec.cjs');
const { itemDefinitions } = require('../src/gameplay/inventory.cjs');
const create = require('../src/gameplay/chien-hon.cjs');
const upgrade = require('../src/gameplay/equip-upgrade.cjs'), forge = require('../src/gameplay/equip-forge.cjs');
const { cfg, levelOf, valueOf, idOf, need, add, extra } = create;
const defs = new Map([...itemDefinitions, ...cfg.items].map(d => [d.id, d]));
const PIECE = 101611, LOW = 101211; // grade 6 and grade 2 weapons

// A reader with the client's field order; `end` proves nothing is left over.
function read(b) {
  let p = 0;
  const q = { u8: () => b.readUInt8(p++), u16: () => { p += 2; return b.readUInt16BE(p - 2); }, i16: () => { p += 2; return b.readInt16BE(p - 2); },
    i32: () => { p += 4; return b.readInt32BE(p - 4); }, f64: () => { p += 8; return b.readDoubleBE(p - 8); },
    str: () => { const n = q.u16(); p += n; return b.toString('utf8', p - n, p); }, end: () => assert.equal(p, b.length, 'bytes left over') };
  q.gem = () => ({ name: q.str(), level: q.u8(), quality: q.u8(), id: q.i32(), cur: q.i32(), max: q.i32(), devour: q.i32(), locked: q.u8(), bind: q.u8(), desc: q.str() });
  q.cell = () => { q.i32(); const slot = q.i16(); q.i16(); q.i16(); return { ...q.gem(), slot }; };
  q.board = () => { const tid = q.i32(), id = q.i32(); q.i32(); return { tid, id, name: q.str(), level: q.u8(), quality: q.u8(), desc: q.str(), price: q.i32() }; };
  q.offer = () => ({ id: q.i32(), name: q.str(), level: q.i32(), count: q.i32(), quality: q.u8(), desc: q.str(), price: q.i32() });
  q.list = (n, fn) => Array.from({ length: n }, fn);
  return q;
}
function setup({ role = {}, random = () => 0.5, now, pointWindow = true } = {}) {
  const packets = [], said = [];
  const r = { id: 1, name: 'A', copper: 1000000, wallet: { gold: 1000, locked: 0 },
    inventory: { pages: 1, slots: [{ slot: 1, id: PIECE, count: 1 }] }, ...role };
  const ws = { ready: true, role: r }, g = { r, ws, random, packets, said, saves: 0, changes: 0 };
  const inventory = { snapshot() {}, take(role, picks) {
    const it = role.inventory.slots.find(x => x.slot === picks[0].slot && x.count >= 1); if (!it) return null;
    it.count--; role.inventory.slots = role.inventory.slots.filter(x => x.count > 0); return [{ ...it, count: 1 }];
  } };
  g.m = create({ send: (to, id, fn) => { const w = new Writer(); fn(w); packets.push({ id, b: w.bytes() }); }, save: () => { g.saves++; },
    inventory, defs, roles: () => [r], changed: () => { g.changes++; }, announce: t => said.push(t), random: () => g.random(), pointWindow, ...(now ? { now } : {}) });
  g.s = g.m.init(r);
  g.pkt = (id, fn = () => {}) => { packets.length = 0; const w = new Writer(); fn(w); const b = w.bytes(); validate(id, b); return g.m.handle(ws, id, b); };
  g.got = id => packets.filter(p => p.id === id).map(p => read(p.b));
  g.notice = () => packets.filter(p => p.id === 112).map(p => p.b.toString('utf8', 3)).join('|');
  g.inlay = (equip, hole, slot) => { g.pkt(2793, w => w.u8(equip).u8(hole).i16(slot)); return g.got(2784)[0].u8(); };
  g.piece = () => r.inventory.slots.find(it => it.slot === 1);
  return g;
}
const soul = (slot, a, q = 6, exp = 0, more = {}) => ({ slot, a, q, exp, ...more });

test('Every soul id is a Chiến Hồn of the catalog, with its name', () => {
  const ids = new Set();
  for (const a of cfg.attributes) for (let q = 2; q <= 6; q++) {
    const id = idOf({ a: a.type, q }), d = defs.get(id); ids.add(id);
    assert.equal(d.kind, 48); assert.equal(d.name.replace('Chến', 'Chiến'), a.names[q - 2]);
  }
  assert.equal(ids.size, 60);
  assert.equal(cfg.attributes.length, 12);
});

test('Levels come from the EXP and the value grows with quality and level', () => {
  assert.equal(levelOf({ a: 1, q: 6, exp: 0 }), 1);
  assert.equal(levelOf({ a: 1, q: 6, exp: need(6, 2) - 1 }), 1); assert.equal(levelOf({ a: 1, q: 6, exp: need(6, 2) }), 2);
  assert.equal(levelOf({ a: 1, q: 6, exp: need(6, 10) }), 10);
  for (const a of cfg.attributes) {
    for (let q = 3; q <= 6; q++) assert.ok(valueOf({ a: a.type, q, exp: 0 }) >= valueOf({ a: a.type, q: q - 1, exp: 0 }));
    assert.equal(valueOf({ a: a.type, q: 6, exp: need(6, 10) }), a.max);
  }
});

test('A full set of souls stays under what Rèn trang bị gives the same set', () => {
  const NAMES = { 1: 'atk', 2: 'def', 3: 'crit', 4: 'dodge', 5: 'hp', 7: 'mp' };
  for (const tier of [20, 40, 60, 80, 100, 120]) {
    const slots = [];
    for (let slot = 1; slot <= 12; slot++) {
      const d = itemDefinitions.find(x => x.kind === 2 && x.position === slot && x.limitGrade === tier && (!x.party || x.party === 1));
      const it = { id: d.id, slot, count: 1 }; forge.perfect(it); slots.push(it);
    }
    const forged = upgrade.bonuses({ inventory: { slots } });
    // More than any set can hold: every attribute on every piece, whatever the holes.
    const all = add({ inventory: { slots: slots.map(it => ({ ...it, souls: cfg.attributes.map((a, i) => ({ hole: i + 1, a: a.type, q: 6, exp: need(6, 10) })) })) } });
    [1, 2, 3, 4, 5, 7].forEach((type, i) => assert.ok(all[i] > 0 && all[i] < forged[NAMES[type]], `${tier} ${NAMES[type]}: ${all[i]} / ${forged[NAMES[type]]}`));
  }
});

test('Bag packet and lock', () => {
  const g = setup(); g.s.bag.push(soul(600, 1), soul(603, 25, 5, need(5, 3)));
  g.m.login(g.ws);
  const q = g.got(2780)[0], list = q.list(q.u16(), q.cell); q.end();
  assert.deepEqual(list.map(x => [x.slot, x.id, x.level, x.quality, x.locked]), [[600, 320006, 1, 6, 0], [603, 320029, 3, 5, 0]]);
  assert.equal(list[0].desc, '1,40'); assert.equal(list[1].cur, need(5, 3)); assert.equal(list[1].max, need(5, 4)); assert.equal(list[1].devour, 200);
  g.pkt(2791, w => w.i16(600).u8(1));
  const c = g.got(2781)[0]; assert.equal(c.cell().locked, 1); c.end();
  g.pkt(2791, w => w.i16(600).u8(0)); assert.equal(g.s.bag[0].lock, undefined);
});

test('Inlay binds the piece, marks it and shows its totals; the piece keeps the soul when worn or not', () => {
  const g = setup(); g.s.bag.push(soul(600, 1), soul(601, 25));
  g.pkt(2792, w => w.i32(-1).u8(1));
  let q = g.got(2783)[0]; assert.deepEqual([q.u8(), q.i32(), q.u8(), q.u8(), q.u8()], [0, -1, 1, 6, 0]); q.end();
  g.pkt(2792, w => w.i32(-1).u8(2));
  q = g.got(2783)[0]; assert.deepEqual([q.u8(), q.i32(), q.u8(), q.u8()], [0, -1, 2, 0]); q.end();
  assert.equal(g.inlay(1, 255, 600), 1); assert.equal(g.got(2782)[0].i16(), 600);
  assert.equal(g.inlay(1, 6, 601), 1);
  assert.equal(g.piece().bind, true); assert.ok(create.marked(g.piece())); assert.equal(g.changes, 2);
  assert.deepEqual(g.piece().souls.map(x => [x.hole, x.a]), [[1, 1], [6, 25]]);
  g.pkt(2792, w => w.i32(1).u8(1)); // another player looking at the piece uses the role id
  q = g.got(2783)[0]; q.u8(); assert.equal(q.i32(), 1); q.u8(); q.u8();
  assert.deepEqual(q.list(q.u8(), () => [q.gem().id, q.u8()]), [[320006, 1], [320030, 6]]);
  assert.ok(q.i32() > 0); assert.deepEqual(q.list(12, q.i32), [40, 0, 0, 0, 0, 0, 0, 80, 0, 0, 0, 0]); q.end();
  assert.deepEqual(add(g.r), [40, 0, 0, 0, 0, 0, 0]); assert.equal(extra(g.r).critCut, 0.008);
  g.piece().slot = 105;
  assert.deepEqual(add(g.r), Array(7).fill(0)); assert.equal(extra(g.r).critCut, 0);
});

test('Inlay refusals: closed hole, same attribute, no free hole, nothing worn', () => {
  const g = setup({ role: { inventory: { pages: 1, slots: [{ slot: 1, id: LOW, count: 1 }] } } });
  g.s.bag.push(soul(600, 1), soul(601, 1, 5), soul(602, 2), soul(603, 3));
  assert.equal(g.inlay(1, 3, 600), 0); assert.match(g.notice(), /Vị trí khảm chưa mở/);
  assert.equal(g.inlay(2, 1, 600), 0);
  assert.equal(g.inlay(1, 1, 600), 1);
  assert.equal(g.inlay(1, 2, 601), 0); assert.match(g.notice(), /thuộc tính giống nhau/);
  assert.equal(g.inlay(1, 255, 602), 1);
  assert.equal(g.inlay(1, 255, 603), 0); assert.match(g.notice(), /không có ô trống/);
  assert.equal(g.inlay(1, 1, 640), 0); assert.equal(g.s.bag.length, 2);
});

test('A soul dropped on an occupied hole: the better one eats the other and keeps the hole', () => {
  const g = setup(); g.piece().souls = [{ hole: 1, a: 1, q: 6, exp: 0 }, { hole: 2, a: 2, q: 5, exp: 0 }];
  g.s.bag.push(soul(600, 3, 5, 30), soul(601, 4, 6), soul(602, 1, 6), soul(603, 5, 6, 0, { lock: 1 }));
  assert.equal(g.inlay(1, 1, 600), 1);
  assert.deepEqual(g.piece().souls[0], { hole: 1, a: 1, q: 6, exp: 230 });
  assert.equal(g.inlay(1, 2, 602), 0, 'the winner would double the attribute of hole 1');
  assert.equal(g.inlay(1, 2, 601), 1);
  assert.deepEqual(g.piece().souls[1], { hole: 2, a: 4, q: 6, exp: 200 });
  g.piece().souls[1].exp = need(6, 10);
  assert.equal(g.inlay(1, 2, 603), 0); assert.match(g.notice(), /cấp cao nhất/);
  g.piece().souls[1].exp = need(6, 2);
  assert.equal(g.inlay(1, 2, 603), 0); assert.match(g.notice(), /đang khóa/);
});

test('Move and Remove', () => {
  const g = setup(); g.piece().souls = [{ hole: 1, a: 1, q: 6, exp: 0 }, { hole: 2, a: 2, q: 6, exp: need(6, 10), lock: 1 }]; g.piece().bind = true;
  const move = (a, b) => { g.pkt(2794, w => w.u8(1).u8(a).u8(b)); return g.got(2785)[0].u8(); };
  const remove = (h, to) => { g.pkt(2795, w => w.u8(1).u8(h).i16(to)); return g.got(2786)[0].u8(); };
  assert.equal(move(1, 2), 0); assert.match(g.notice(), /không thể thôn tính lẫn nhau/);
  assert.equal(move(1, 7), 0); assert.equal(move(1, 5), 1); assert.deepEqual(g.piece().souls.map(x => x.hole), [2, 5]);
  g.s.bag.push(soul(600, 3));
  assert.equal(remove(5, 600), 0); assert.match(g.notice(), /vị trí trống/);
  assert.equal(remove(2, 620), 0); assert.equal(remove(2, 610), 1); assert.equal(g.s.bag.find(x => x.slot === 610).lock, 1);
  assert.equal(remove(5, -1), 1); assert.equal(g.s.bag.find(x => x.a === 1).slot, 601);
  assert.equal(g.piece().souls, undefined); assert.equal(g.piece().bind, true, 'the piece stays bound');
  g.piece().souls = [{ hole: 1, a: 1, q: 6, exp: 0 }]; g.s.bag = Array.from({ length: 20 }, (_, i) => soul(600 + i, 2, 3));
  assert.equal(remove(1, -1), 0); assert.match(g.notice(), /đã đầy/); assert.equal(g.piece().souls.length, 1);
});

test('C261 moves, swaps and merges cells, and leaves the item bag alone', () => {
  const g = setup(), move = (from, to) => g.pkt(261, w => w.i16(from).u8(7).i16(to));
  assert.equal(move(100, 101), false);
  assert.equal(move(100, 600), true); assert.match(g.notice(), /túi chiến hồn/);
  g.s.bag.push(soul(600, 1, 5), soul(601, 2, 6), soul(602, 3, 6, need(6, 10)));
  assert.equal(move(600, 100), true); assert.match(g.notice(), /Không thể di chuyển chiến hồn/); assert.equal(g.s.bag[0].slot, 600);
  move(600, 605); assert.equal(g.got(2782)[0].i16(), 600); assert.equal(g.got(2781)[0].cell().slot, 605);
  move(605, 601); assert.deepEqual(g.s.bag.map(x => [x.slot, x.a, x.exp]), [[601, 2, 200], [602, 3, need(6, 10)]]);
  move(602, 620); assert.match(g.notice(), /đầy cấp/);
  move(601, 620); assert.equal(g.s.bag[0].slot, 620);
  move(620, 602); assert.match(g.notice(), /đầy cấp/); assert.equal(g.s.bag[0].slot, 620);
});

test('Thôn tính hết eats unlocked souls of the same or lower quality and level', () => {
  const g = setup();
  g.pkt(2790, w => w.i16(620)); assert.match(g.notice(), /Hãy đặt chiến hồn/);
  g.s.bag.push(soul(620, 1, 5));
  g.pkt(2790, w => w.i16(620)); assert.match(g.notice(), /không có chiến hồn/);
  g.s.bag.push(soul(600, 2, 5), soul(601, 3, 6), soul(602, 4, 4, 0, { lock: 1 }), soul(603, 5, 2), soul(604, 6, 5, need(5, 9)));
  g.pkt(2790, w => w.i16(620));
  assert.deepEqual(g.s.bag.map(x => x.slot), [620, 601, 602, 604]); assert.equal(g.s.bag[0].exp, 210); assert.equal(g.got(2780).length, 1);
});

test('NPC panel, draw, board limit, pick and sell', () => {
  const g = setup({ random: () => 0.3 });
  g.pkt(2810);
  let q = g.got(2800)[0]; assert.equal(q.i32(), 0);
  assert.deepEqual(q.list(q.u8(), () => [q.u8(), q.str(), q.str(), q.u8()]).map(n => [n[0], n[3]]), [[1, 1], [2, 0], [3, 0], [4, 0], [5, 0]]);
  assert.equal(q.u8(), 0); assert.equal(q.i32(), 0); q.end();
  g.pkt(2813, w => w.u8(2).u8(0)); assert.equal(g.packets.length, 0, 'NPC 2 is not lit');
  g.pkt(2813, w => w.u8(1).u8(0));
  q = g.got(2803)[0]; assert.deepEqual(q.list(q.u8(), () => [q.u8(), q.u8()])[1], [2, 1]); q.u8(); q.str();
  const first = q.board(); q.end(); assert.equal(first.quality, 1); assert.equal(first.id, 320001);
  assert.equal(g.r.copper, 998000); q = g.got(2804)[0]; q.i32(); assert.equal(q.f64(), 998000); q.end();
  g.random = () => 0.6; g.pkt(2813, w => w.u8(2).u8(0)); assert.deepEqual(g.s.npc, [1, 0, 0, 0, 0]);
  g.pkt(2811, w => w.i32(first.tid)); assert.match(g.notice(), /có thể nhặt/);
  g.pkt(2811, w => w.i32(-1)); q = g.got(2801)[0]; assert.equal(q.u8(), 1); assert.equal(q.i32(), first.tid + 1); q.end(); assert.equal(g.s.bag.length, 1);
  g.pkt(2812, w => w.i32(-1)); q = g.got(2802)[0]; assert.deepEqual([q.u8(), q.i32(), q.i32()], [1, first.tid, cfg.sell[1]]); q.end();
  g.pkt(2812, w => w.i32(-1)); assert.match(g.notice(), /có thể bán/);
  g.r.copper = 0; g.pkt(2813, w => w.u8(1).u8(0)); assert.match(g.notice(), /Không đủ Đồng/);
  g.r.copper = 1e6; g.s.board = Array.from({ length: 20 }, (_, i) => ({ tid: i + 1, a: 1, q: 2 }));
  g.pkt(2813, w => w.u8(1).u8(0)); assert.match(g.notice(), /nhiều nhất 20/); assert.equal(g.r.copper, 1e6);
  g.pkt(2811, w => w.i32(-1)); assert.equal(g.s.bag.length, 20); assert.equal(g.s.board.length, 1); assert.match(g.notice(), /đã đầy/);
});

test('No NPC pays back its price on average', () => {
  for (const n of cfg.npcs) {
    const sum = n.weights.reduce((a, b) => a + b, 0);
    assert.ok(n.weights.reduce((t, w, i) => t + w / sum * cfg.sell[i + 1], 0) < n.copper / 2);
  }
});

test('Tự động sells trắng and below and stops at the board or the purse', () => {
  let i = 0; const g = setup({ random: () => (i = (i * 7 + 3) % 101) / 101 });
  g.pkt(2814, w => w.u8(1)); assert.match(g.notice(), /Mượn Lực/);
  g.pkt(2814, w => w.u8(0)); assert.equal(g.got(2800).length, 1); assert.ok(g.s.board.length > 0 && g.s.board.length <= 20);
  assert.ok(g.s.board.every(x => x.q > 2)); assert.ok(g.r.copper < 1e6 && g.r.copper >= 0);
  g.r.copper = 100; g.s.board = []; g.pkt(2814, w => w.u8(0)); assert.match(g.notice(), /Không đủ Đồng/);
});

test('Chiêu Hồn, Thẻ Chiến Hồn Cam and Mượn Lực', () => {
  const g = setup({ random: () => 0.95 });
  g.pkt(2816); assert.equal(g.r.wallet.gold, 800); assert.equal(g.s.point, 10); assert.equal(g.s.board[0].q, 6); assert.match(g.said[0], /\[A\] rút được/);
  g.random = () => 0; g.pkt(2816); assert.equal(g.s.board[1].q, 5);
  g.r.wallet.gold = 199; g.pkt(2816); assert.match(g.notice(), /Vàng không đủ/); assert.equal(g.s.board.length, 2);
  g.pkt(2817); assert.match(g.notice(), /Không có Thẻ/);
  g.r.inventory.slots.push({ slot: 100, id: cfg.use.card, count: 2 }, { slot: 101, id: cfg.use.borrow, count: 1 }, { slot: 102, id: cfg.use.stone, count: 1 });
  g.pkt(2817); assert.equal(g.s.board[2].q, 6); assert.equal(g.r.inventory.slots.find(x => x.slot === 100).count, 1);
  const copper = g.r.copper; g.pkt(2813, w => w.u8(1).u8(1)); assert.equal(g.s.board.length, 4); assert.equal(g.r.copper, copper);
  g.pkt(2813, w => w.u8(1).u8(1)); assert.match(g.notice(), /Không đủ Mượn Lực Phù/);
  const card = g.r.inventory.slots.find(x => x.slot === 100), stone = g.r.inventory.slots.find(x => x.slot === 102);
  assert.equal(g.m.use(g.ws, card), true); assert.equal(card.count, 0); assert.equal(g.s.bag[0].q, 6);
  assert.equal(g.m.use(g.ws, stone), true); assert.equal(g.s.stone, 1); assert.equal(g.m.use(g.ws, { id: 1, count: 1 }), false);
});

test('Shop: one orange soul for a stone, two stones for an orange soul', () => {
  const g = setup(); g.s.bag.push(soul(600, 1), soul(601, 1), soul(602, 2, 6, 0, { lock: 1 }), soul(603, 3, 5));
  const list = (...args) => { g.pkt(2818, w => args.forEach(n => w.i32(n))); const q = g.got(2805)[0];
    const out = { tab: q.i32(), pages: q.i32(), page: q.i32(), rows: q.list(q.i32(), q.offer), stones: q.i32() }; q.end(); return out; };
  const a = list(0, 0); assert.deepEqual([a.tab, a.pages, a.page, a.stones], [0, 1, 1, 0]); assert.deepEqual(a.rows.map(x => x.count), [600, 601]);
  const sell = (id, n) => { g.pkt(2819, w => w.i32(id).i32(n)); return g.got(2806)[0].u8(); };
  assert.equal(sell(a.rows[1].id, 601), 1); assert.deepEqual(g.s.bag.map(x => x.slot), [600, 602, 603]);
  assert.equal(sell(a.rows[1].id, 601), 0); assert.equal(sell(idOf({ a: 2, q: 6 }), 602), 0, 'locked'); assert.equal(sell(idOf({ a: 3, q: 5 }), 603), 0);
  const b = list(1); assert.equal(b.rows.length, 10); assert.equal(b.stones, 1);
  const buy = id => { g.pkt(2820, w => w.i32(id)); return g.got(2807)[0].u8(); };
  assert.equal(buy(b.rows[0].id), 0); assert.match(g.notice(), /thạch không đủ/);
  g.s.stone = 2; assert.equal(buy(320005), 0); assert.equal(buy(b.rows[0].id), 1); assert.equal(g.s.stone, 0);
  assert.throws(() => g.pkt(2818, w => w.i16(0)), /length/); assert.throws(() => g.m.handle(g.ws, 2811, Buffer.alloc(2)), /length/);
});

test('Đổi tích điểm: the window of the new build with weekly limits, a direct soul in the old one', () => {
  let t = Date.UTC(2026, 11, 23, 5); const g = setup({ now: () => t });
  const shop = q => { const out = { points: q.i32(), rows: q.list(q.u8(), () => ({ row: q.i32(), id: q.i32(), name: q.str(), icon: q.i32(), count: q.i32(), cost: q.i32(),
    day: q.i32(), dayUsed: q.i32(), week: q.i32(), weekUsed: q.i32(), bind: q.u8(), quality: q.u8(), gems: q.list(q.u8(), () => [q.i32(), q.str(), q.u8(), q.str()]) })) }; q.end(); return out; };
  g.s.point = 1000; g.pkt(2815);
  const s = shop(g.got(2808)[0]); assert.equal(s.points, 1000); assert.ok(s.rows.every(r => r.gems.length && r.gems.length <= 10));
  for (let i = 0; i < 4; i++) g.pkt(2821, w => w.i32(1).i32(s.rows[0].gems[0][0]));
  assert.match(g.notice(), /hết lượt/); assert.equal(g.s.point, 700); assert.equal(g.s.bag.length, 3);
  t += 4 * 86400000; g.pkt(2821, w => w.i32(1).i32(s.rows[0].gems[0][0])); assert.match(g.notice(), /hết lượt/, 'Sunday is the same week');
  t += 86400000; g.pkt(2821, w => w.i32(1).i32(s.rows[0].gems[0][0])); assert.equal(shop(g.got(2808)[0]).rows[0].weekUsed, 1);
  g.pkt(2821, w => w.i32(1).i32(320002)); assert.equal(g.s.point, 600);
  const old = setup({ pointWindow: false }); old.pkt(2815); assert.match(old.notice(), /Không đủ tích điểm/);
  old.s.point = 100; old.pkt(2815); assert.equal(old.s.bag[0].q, 6); assert.equal(old.s.point, 0); assert.equal(old.got(2808).length, 0);
});

test('The resists stop at their caps', () => {
  const slots = Array.from({ length: 12 }, (_, i) => ({ slot: i + 1, id: PIECE, count: 1, souls: [25, 31, 32, 33, 34].map((a, h) => ({ hole: h + 1, a, q: 6, exp: need(6, 10) })) }));
  assert.deepEqual(extra({ inventory: { slots } }), { critCut: 0.2, anqiResist: 0.15, anqiCut: 0.2, bowResist: 0.15, dantianResist: 0.2 });
});

// --- through the real game: these need the wiring of gameplay.cjs, inventory.cjs, pvp.cjs and skill-runtime.cjs.
const { boot } = require('./fixtures/game.cjs');
const wired = !!boot().game.chienHon;
const game = { skip: wired ? false : 'chien-hon.cjs is not wired yet' };
const full = types => types.map((a, i) => ({ hole: i + 1, a, q: 6, exp: need(6, 10) }));
const bootSouls = (types, players = 1) => boot({ players, role: { copper: 1e6, inventory: { pages: 1, originalCatalogVersion: 2,
  slots: [{ slot: 1, id: PIECE, count: 1, dur: 300, durMax: 300 }, { slot: 105, id: 103111, count: 1 }] }, chienHon: { bag: types.map((a, i) => soul(600 + i, a, 6, need(6, 10))) } } });

test('In the game: souls raise the stats, mark the record and the piece can no longer be traded or stalled', game, () => {
  const g = bootSouls([1, 5]), r = g.ws.role, before = g.game.stats(r), power = g.game.power(r);
  const flags = () => { const w = new Writer(); g.game.inventory.writeItem(w, r.inventory.slots[0]); return w.bytes().at(-3); };
  assert.equal(flags() & 0x80, 0);
  for (const slot of [600, 601]) g.pkt(g.ws, 2793, w => w.u8(1).u8(255).i16(slot));
  const after = g.game.stats(r);
  assert.equal(after.hp - before.hp, 1200); assert.ok(after.atk - before.atk >= 100); assert.ok(g.game.power(r) > power);
  assert.equal(flags() & 0x80, 0x80);
  assert.ok(g.got(241).length || g.got(242).length || g.got(243).length);
  const it = r.inventory.slots[0]; it.slot = 104;
  assert.equal(it.bind, true); assert.ok(g.game.stats(r).hp <= after.hp - 1200);
  g.clear(); g.pkt(g.ws, 261, w => w.i16(104).u8(1).i16(0)); assert.equal(r.inventory.slots[0].slot, 1); assert.equal(r.inventory.slots[0].souls.length, 2);
  g.clear(); g.pkt(g.ws, 261, w => w.i16(105).u8(2).i16(106)); assert.ok(r.inventory.slots.some(x => x.slot === 106), 'the item bag still moves');
  g.clear(); g.game.chienHon.login(g.ws); assert.equal(g.got(2780).length, 1);
});

test('In the game: the three items exist and work from the bag', game, () => {
  const g = bootSouls([]), r = g.ws.role;
  for (const id of [cfg.use.card, cfg.use.stone]) assert.ok(g.game.inventory.grant(r, id, 1));
  for (const id of [cfg.use.card, cfg.use.stone]) { const it = r.inventory.slots.find(x => x.id === id); g.pkt(g.ws, 260, w => w.i32(id).i16(it.slot).i32(1)); assert.ok(!r.inventory.slots.includes(it) || it.count === 0); }
  assert.equal(r.chienHon.stone, 1); assert.equal(r.chienHon.bag.length, 1);
});

test('In the game: Kháng Đan Điền can stop the Đan Điền procs', game, () => {
  const { SkillRuntime } = require('../src/combat/skill-runtime.cjs');
  const applied = [], make = random => new SkillRuntime({ effects: { apply: (t, e) => applied.push(e.id), has: () => false }, definitions: new Map([[58004, {}], [53012, {}]]), random });
  const slots = Array.from({ length: 12 }, (_, i) => ({ slot: i + 1, id: PIECE, count: 1, souls: full([34]) })), target = { peer: { role: { known: {}, inventory: { slots } } } };
  assert.equal(make(() => 0.19).emit({}, target, 58004), false); assert.equal(make(() => 0.21).emit({}, target, 58004), true);
  assert.equal(make(() => 0.19).emit({}, target, 53012), true, 'only Đan Điền skills'); assert.deepEqual(applied, [58004, 53012]);
});

test('In the game: a resisted ám khí or arrow misses, and the cuts lower crit and ám khí damage', game, () => {
  const make = (roll, random) => {
    const victim = { id: 2, level: 50, scene: 1, combat: { hp: 100000 }, inventory: { slots: Array.from({ length: 12 }, (_, i) => ({ slot: i + 1, id: PIECE, count: 1, souls: full([25, 31, 32, 33]) })) } };
    const pvp = require('../src/gameplay/pvp.cjs')({ send() {}, clients: new Set(), world: { observers: () => [] }, scenes: new Map(), roles: () => [], save() {}, notice() {}, refresh() {},
      hp: r => r.combat.hp, maxHp: () => 100000, def: () => 0, roll: () => roll, random });
    const ws = { ready: true, role: { id: 1, level: 50, scene: 1, combat: { hp: 1000 } }, entity: { id: 1 } };
   return { hit: opts => { victim.combat.hp = 100000; return pvp.hit(ws, { ready: true, role: victim, entity: { id: 2, peer: null } }, 1000, 5, opts); } };
  };
  const plain = { miss: false, crit: false, multiplier: 1 }, crit = { miss: false, crit: true, multiplier: 2 };
  assert.equal(make(plain, () => 0).hit({}), 1000);
  assert.equal(make(crit, () => 0).hit({}), 1600, 'crit damage less 20%');
  assert.equal(make(plain, () => 0.1).hit({ pure: true, from: 'anqi' }), 0); assert.equal(make(plain, () => 0.9).hit({ pure: true, from: 'anqi' }), 800);
  assert.equal(make(plain, () => 0.1).hit({ pure: true, from: 'arrow' }), 0); assert.equal(make(plain, () => 0.9).hit({ pure: true, from: 'arrow' }), 1000);
});
