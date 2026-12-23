// Yến tiệc / Tiệc cưới (feast.cjs) without a world: the three reply readers round-trip, the couple-skill cast and
// cooldown, booking, give → dine with a stub table, the gift list, persistence and the login reminder.
// The tables themselves and the clock: banquet.test.cjs.
const { test } = require("node:test");
const assert = require("node:assert/strict");
const create = require("../src/gameplay/feast.cjs");
const { Writer } = require("../src/network/codec.cjs");
const rules = require("../data/feast-rules.json");

const { C_HOST, C_GIVE, C_EAT, C_CLAIM, C_GIFTS, C_INTERACT, C_LIST, C_SKILL, S_LEAD, S_GIFTS, S_VIEW, S_LIST, S_SKILL_CD } = create.packets;

class Reader {
  constructor(b) { this.b = b; this.o = 0; }
  u8() { return this.b.readUInt8(this.o++); }
  u16() { const v = this.b.readUInt16BE(this.o); this.o += 2; return v; }
  i16() { const v = this.b.readInt16BE(this.o); this.o += 2; return v; }
  i32() { const v = this.b.readInt32BE(this.o); this.o += 4; return v; }
  u32() { const v = this.b.readUInt32BE(this.o); this.o += 4; return v; }
  f64() { const v = this.b.readDoubleBE(this.o); this.o += 8; return v; }
  str() { const n = this.u16(), s = this.b.subarray(this.o, this.o + n).toString(); this.o += n; return s; }
}
function readGifts(b) { // y
  const r = new Reader(b), out = { name: r.str(), count: r.i32(), sum: r.f64(), mine: r.f64(), page: r.u8(), pages: r.u8(), rows: [] };
  for (let n = r.u8(); n > 0; n--) out.rows.push({ id: r.i32(), name: r.str(), level: r.u16(), online: r.u8() === 1, copper: r.f64() });
  assert.equal(r.o, b.length, "gifts reader consumed the whole body");
  return out;
}
function readView(b) { // v
  const r = new Reader(b), out = { feastId: r.i32(), type: r.u8(), tableId: r.i32(), name: r.str(), gave: r.u8() === 1, sceneId: r.i32(), x: r.i16(), y: r.i16(), dis: r.i16(), left: r.i32(), exp: r.f64(), zhenqi: r.i32(), gifts: r.i32(), minCopper: r.i32() };
  if (require("../src/client-build.cjs").NEWER) out.bySystem = r.u8() === 1;
  assert.equal(r.o, b.length, "view reader consumed the whole body");
  return out;
}
function readList(b) { // N
  const r = new Reader(b), out = { page: r.u8(), pages: r.u8(), rows: [] };
  for (let n = r.u8(); n > 0; n--) out.rows.push({ id: r.i32(), type: r.u8(), start: r.f64(), state: r.u8(), groom: r.str(), bride: r.str(), channel: r.u8() });
  assert.equal(r.o, b.length, "list reader consumed the whole body");
  return out;
}
function readCd(b) { const r = new Reader(b); return { skill: r.i32(), ms: r.u32() }; }
function readLead(b) { const r = new Reader(b); return { kind: r.u8(), arg1: r.i32(), type: r.u8(), channel: r.u8() }; }

function harness(opts = {}) {
  const { married = true, tier = 3, learned = [6003, 6004], copper = 1e9, clock = [Date.UTC(2026, 11, 24, 13, 30)] } = opts; // Thursday 20:30 in Vietnam
  const packets = [];
  let saves = 0, changes = 0, zhenqis = 0;
  const role = { id: 10, name: "Chú Rể", level: 90, copper, zhenqi: { now: 0, max: 1_000_000 }, exp: 0,
    wedding: married ? { spouse: 20, spouseName: "Cô Dâu", husband: "Chú Rể", wife: "Cô Dâu", favor: 30000 } : { spouse: 0 } };
  const spouse = { id: 20, name: "Cô Dâu", level: 88, wedding: { spouse: 10 } };
  const wedding = {
    state: (r) => r.wedding,
    feastTier: () => tier,
    coupleSkills: () => learned.slice(),
  };
  const m = create({
    send: (_ws, id, fn) => { const w = new Writer(); fn(w); packets.push({ id, b: w.bytes() }); },
    save: () => saves++, roles: () => [role, spouse], wedding,
    reward: (r, exp) => { r.exp = (r.exp || 0) + exp; return 0; },
    onChange: () => changes++, onZhenqi: () => zhenqis++, now: () => clock[0], random: () => 0.5,
  });
  const ws = { ready: true, role };
  return { m, ws, role, spouse, packets, clock, saves: () => saves, changes: () => changes,
    last: (id) => packets.filter((p) => p.id === id).at(-1)?.b,
    send: (id, body) => m.handle(ws, id, body),
    text: () => { const p = packets.filter((p) => p.id === 112).at(-1); return p ? p.b.subarray(3).toString() : ""; } };
}

test("reply readers round-trip at the client's sizes", () => {
  const h = harness();
  assert.equal(h.m.host(h.ws, 2), null);
  h.m.attach({ table: () => undefined, changed() {}, free: (banquet) => ({ id: 5, banquet, index: 0, sx: 1, sy: 2 }) });
  h.send(C_LIST, new Writer().u8(1).bytes());
  const list = readList(h.last(S_LIST));
  assert.equal(list.rows.length, 1);
  assert.equal(list.rows[0].type, 2);
  assert.equal(list.rows[0].groom, "Chú Rể");
  const id = list.rows[0].id;
  h.send(C_INTERACT, new Writer().i32(id).i32(-1).bytes());
  const view = readView(h.last(S_VIEW));
  assert.equal(view.feastId, id);
  assert.equal(view.type, 2);
  assert.equal(view.minCopper, create.TYPES.find((t) => t.type === 2).minCopper);
  h.send(C_GIFTS, new Writer().u8(1).bytes());
  readGifts(h.last(S_GIFTS)); // round-trips (empty is fine)
});

test("couple skill cast answers with a cooldown and then throttles", () => {
  const h = harness();
  h.send(C_SKILL, new Writer().i32(6003).bytes());
  const cd = readCd(h.last(S_SKILL_CD));
  assert.equal(cd.skill, 6003);
  assert.equal(cd.ms, rules.coupleSkillCooldownMs);
  // A second cast inside the cooldown sends no new 1179.
  const before = h.packets.filter((p) => p.id === S_SKILL_CD).length;
  h.send(C_SKILL, new Writer().i32(6003).bytes());
  assert.equal(h.packets.filter((p) => p.id === S_SKILL_CD).length, before, "throttled");
  // An unlearned / wrong skill is refused with a notice.
  const no = harness({ learned: [] });
  no.send(C_SKILL, new Writer().i32(6003).bytes());
  assert.match(no.text(), /Chưa học/);
  assert.equal(no.last(S_SKILL_CD), undefined);
});

test("host is gated by favor tier; a single player cannot host", () => {
  assert.equal(harness({ married: false }).m.host({ role: { id: 10, wedding: { spouse: 0 } } }, 1), "Cần có phối ngẫu mới tổ chức được tiệc cưới.");
  const low = harness({ tier: 1 });
  assert.match(low.m.host(low.ws, 3), /thân mật chưa đủ/);
  assert.equal(low.m.host(low.ws, 1), null, "tier 1 is allowed");
});

// A guest at the banquet of the harness couple, with one table in the hall.
function party(type = 1) {
  const h = harness();
  assert.equal(h.m.host(h.ws, type), null);
  const banquet = [...h.m.banquets.values()][0], table = { id: 777, banquet, index: 0, x: 5, y: 5, sx: 5, sy: 6 };
  h.m.attach({ table: (id) => (id === 777 ? table : undefined), free: () => table, changed() {} });
  const guest = { id: 30, name: "Khách", level: 50, copper: 5e6, exp: 0, scene: create.SCENE, x: 5, y: 6, feast: undefined };
  const ws = { ready: true, role: guest };
  return { ...h, banquet, guest, gsend: (id, fn = () => {}) => { const w = new Writer(); fn(w); return h.m.handle(ws, id, w.bytes()); } };
}

test("give then dine grants EXP + chân khí, one serving a table, within the daily cap", () => {
  const h = party(3), { guest, banquet } = h;
  h.gsend(C_INTERACT, (w) => w.i32(banquet.id).i32(-1));
  assert.equal(readView(h.last(S_VIEW)).gave, false);
  h.gsend(C_EAT, (w) => w.i32(777));
  assert.equal(guest.exp, 0, "nothing to eat before the lì xì");
  h.gsend(C_GIVE, (w) => w.i32(banquet.id).i32(199999));
  assert.equal(guest.copper, 5e6, "below the least a tiệc quyền thế takes");
  h.gsend(C_GIVE, (w) => w.i32(banquet.id).i32(200000));
  h.gsend(C_GIVE, (w) => w.i32(banquet.id).i32(200000));
  assert.equal(guest.copper, 4.8e6, "one lì xì a banquet");
  const view = readView(h.last(S_VIEW));
  assert.deepEqual([view.gave, view.tableId, view.left, view.gifts, view.x, view.y], [true, 777, 100, 1, 5, 6]);
  h.gsend(C_EAT, (w) => w.i32(777));
  const exp = Math.floor(require("../src/gameplay/progression.cjs").requiredExp(50) * rules.dine.expPct["3"] / 100);
  assert.equal(guest.exp, exp);
  assert.equal(guest.zhenqi.now, rules.dine.zhenqiPerServing["3"]);
  h.clock[0] += rules.dine.cooldownMs + 1;
  h.gsend(C_EAT, (w) => w.i32(777));
  assert.equal(guest.exp, exp, "the same table feeds a guest once");
  banquet.eaten[0] = []; guest.x = 20;
  h.gsend(C_EAT, (w) => w.i32(777));
  assert.equal(guest.exp, exp, "too far away");
  guest.x = 5; guest.feast.servings = rules.dine.servingsPerDay;
  h.gsend(C_EAT, (w) => w.i32(777));
  assert.equal(guest.exp, exp, "the day's cap");
});

test("the lì xì waits for the end of the banquet, then each spouse collects half, once", () => {
  const h = party(1), { role, spouse, banquet } = h;
  h.gsend(C_GIVE, (w) => w.i32(banquet.id).i32(100001));
  h.send(C_GIFTS, new Writer().u8(1).bytes());
  const gifts = readGifts(h.last(S_GIFTS));
  assert.deepEqual([gifts.rows.length, gifts.sum, gifts.mine, gifts.rows[0].name], [1, 100001, 50001, "Khách"]);
  const before = role.copper;
  h.send(C_CLAIM, Buffer.alloc(0));
  assert.equal(role.copper, before, "not while it is held");
  h.clock[0] += 3600000;
  h.send(C_CLAIM, Buffer.alloc(0)); h.send(C_CLAIM, Buffer.alloc(0));
  assert.equal(role.copper, before + 50001);
  assert.equal(spouse.feast.gifts[0].share, 50000);
  h.send(C_GIFTS, new Writer().u8(1).bytes());
  assert.equal(readGifts(h.last(S_GIFTS)).mine, 0);
});

test("C1160 books the running or next hour, once, and pays only then", () => {
  const h = harness({ clock: [Date.UTC(2026, 11, 22, 3)] }); // Tuesday
  const book = (n) => h.send(C_HOST, Buffer.from([n]));
  book(9); book(0);
  assert.equal(h.role.copper, 1e9);
  book(2); book(1);
  assert.equal(h.role.copper, 1e9 - rules.hostCopper["2"]);
  assert.deepEqual(readLead(h.last(S_LEAD)), { kind: 0, arg1: 24, type: 2, channel: 1 });
  h.send(C_LIST, Buffer.from([1]));
  const row = readList(h.last(S_LIST)).rows[0];
  assert.deepEqual([row.start, row.state], [Date.UTC(2026, 11, 24, 13), 0]);
  h.send(C_INTERACT, new Writer().i32(row.id).i32(-1).bytes());
  assert.equal(h.last(S_VIEW), undefined);
  assert.match(h.text(), /chưa bắt đầu/);
  h.clock[0] = Date.UTC(2026, 11, 24, 14, 1);
  h.send(C_LIST, Buffer.from([1])); assert.equal(readList(h.last(S_LIST)).rows[0].state, 2);
  h.clock[0] += 86400000;
  h.send(C_LIST, Buffer.from([1])); assert.equal(readList(h.last(S_LIST)).rows.length, 0);
});

test("sizes are checked and hostile gifts change nothing", () => {
  const h = party(1), had = h.guest.copper;
  for (const [id, n] of [[1160, 0], [1161, 2], [1162, 7], [1163, 4], [1164, 0], [1165, 1], [1166, 0], [1167, 3]]) assert.throws(() => h.send(id, Buffer.alloc(n)), /length/);
  for (const copper of [0, -1, -2147483648, 2147483647, 900000001, 6000000]) h.gsend(C_GIVE, (w) => w.i32(h.banquet.id).i32(copper));
  h.gsend(C_GIVE, (w) => w.i32(-5).i32(100000));
  assert.equal(h.guest.copper, had);
  assert.equal(h.banquet.guests.length, 0);
});

test("state survives a save round trip and the login reminder fires on unclaimed gifts", () => {
  const h = harness();
  create.init(h.role);
  h.role.feast.gifts.push({ id: 1, from: 2, fromName: "X", level: 5, online: false, copper: 1000, claimed: false });
  const copy = JSON.parse(JSON.stringify(h.role));
  const f = create.init(copy);
  assert.equal(f.gifts.length, 1);
  // login pushes the reminder lead (kind 1) because a gift is unclaimed.
  h.m.login(h.ws);
  const lead = readLead(h.last(S_LEAD));
  assert.equal(lead.kind, 1);
});
