const { test } = require("node:test"), assert = require("node:assert/strict");
const { Writer } = require("../src/network/codec.cjs");
const createPvp = require("../src/gameplay/pvp.cjs");

function setup({ team = [], guilds = [], ...extra } = {}) {
  const sent = [], notices = [], deaths = [];
  const scenes = new Map([[20003, { id: 20003, permitPvp: true }], [20002, { id: 20002, permitPvp: false }], [20009, { id: 20009 }]]);
  const peer = (id, name) => {
    const ws = { ready: true, role: { id, name, level: 40, scene: 20003, x: 10, y: 10, combat: { hp: 1000 } } };
    ws.entity = { id, scene: 20003, x: 10, y: 10, peer: ws };
    return ws;
  };
  const a = peer(1, "A"), b = peer(2, "B"), c = peer(3, "C");
  const clients = new Set([a, b, c]);
  const roles = () => [...clients].map(p => p.role).concat(guilds);
  const pvp = createPvp({
    send: (to, id, fn) => { const w = new Writer(); fn(w); sent.push({ to, id, b: w.bytes() }); },
    clients, scenes, roles, save: () => {}, notice: (ws, text) => notices.push({ ws, text }),
    world: { observers: e => [...clients].filter(p => p.role.scene === e.scene) },
    members: id => (team.includes(id) ? team : []),
    hp: r => r.combat.hp, maxHp: () => 1000, def: () => 100,
    died: (ws, killer) => { deaths.push({ ws, killer }); ws.role.combat.hp = 0; }, refresh: () => {}, ...extra,
  });
  return { pvp, a, b, c, sent, notices, deaths };
}
const mode = (pvp, ws, m) => pvp.handle(ws, 0x320, Buffer.from([m]));

test("C800 sets the PK mode, persists it and answers S810 mode/locked", () => {
  const { pvp, a, sent } = setup();
  assert.equal(pvp.mode(a.role), 0, "peace by default");
  pvp.login(a);
  assert.deepEqual([...sent.pop().b], [0, 0]);
  mode(pvp, a, 3);
  assert.equal(a.role.pkMode, 3);
  const s = sent.pop();
  assert.equal(s.id, 0x32a); assert.deepEqual([...s.b], [3, 0]);
  mode(pvp, a, 9);
  assert.equal(a.role.pkMode, 3, "unknown modes are ignored");
  assert.throws(() => pvp.handle(a, 0x320, Buffer.alloc(2)), /pk length/);
});

test("PvP is allowed in a permitPvp scene and blocked in a safe scene", () => {
  const { pvp, a, b } = setup();
  mode(pvp, a, 3);
  assert.equal(pvp.reason(a, b), "");
  for (const p of [a, b]) { p.role.scene = 20002; p.entity.scene = 20002; }
  assert.equal(pvp.reason(a, b), "Bản đồ này cấm PK");
  // Only an explicit permitPvp === false forbids PK, as in the client's `bu`.
  for (const p of [a, b]) { p.role.scene = 20009; p.entity.scene = 20009; }
  assert.equal(pvp.reason(a, b), "");
});

test("mode exemptions: peace hits no one, team spares the party, guild spares the guild", () => {
  const guild = { id: 99, guildData: { id: 5, members: [{ id: 1 }, { id: 3 }] } };
  const { pvp, a, b, c } = setup({ team: [1, 2], guilds: [guild] });
  assert.match(pvp.reason(a, b), /Hòa bình/);
  mode(pvp, a, 1);
  assert.match(pvp.reason(a, b), /Tổ đội/, "B is in A's team");
  assert.equal(pvp.reason(a, c), "");
  mode(pvp, a, 2);
  assert.equal(pvp.reason(a, b), "", "B is not in A's guild");
  assert.match(pvp.reason(a, c), /Bang hội/, "C is in A's guild");
  mode(pvp, a, 3);
  assert.equal(pvp.reason(a, b), ""); assert.equal(pvp.reason(a, c), "");
  // The victim's own mode does not matter: peace players can still be hit.
  assert.equal(pvp.mode(b.role), 0);
});

test("players below level 30, dead players and server auto-combat are excluded", () => {
  const { pvp, a, b, c } = setup();
  mode(pvp, a, 3);
  b.role.level = 29;
  assert.match(pvp.reason(a, b), /cấp 30/);
  c.role.combat.hp = 0;
  assert.notEqual(pvp.reason(a, c), "");
  assert.deepEqual(pvp.candidates(a), [], "area skills catch no protected or dead player");
  b.role.level = 40;
  assert.deepEqual(pvp.candidates(a).map(t => t.id), [2]);
  a.auto = { paused: false };
  assert.match(pvp.reason(a, b), /Tự Đánh/);
  assert.deepEqual(pvp.candidates(a), []);
});

test("a hit damages the player, announces the fight once, and a kill updates both enemy lists", () => {
  const { pvp, a, b, sent, deaths } = setup();
  mode(pvp, a, 3); sent.length = 0;
  const removed = pvp.hit(a, b, 520, 50000);
  assert.equal(removed, 500, "520 minus 20% of 100 defence");
  assert.equal(b.role.combat.hp, 500);
  assert.ok(b.role.combat.pvpUntil > Date.now(), "recovery potions are blocked during PK");
  const fight = sent.filter(p => p.id === 0x32b);
  assert.deepEqual(fight.map(p => [p.to.role.id, p.b[0]]), [[1, 1], [2, 2]]);
  const dmg = sent.find(p => p.id === 109 && p.to === b);
  // S109 in the client's order: attacker, target, skill, dmg, flags, hp.
  assert.deepEqual([dmg.b.readUInt32BE(0), dmg.b.readUInt32BE(4), dmg.b.readInt32BE(8), dmg.b.readInt32BE(12), dmg.b[16], dmg.b.readInt32BE(17)], [1, 2, 50000, 500, 0, 500]);
  sent.length = 0;
  pvp.hit(a, b, 520, 50000);
  assert.equal(sent.filter(p => p.id === 0x32b).length, 0, "no repeat announcement inside the PK window");
  assert.equal(b.role.combat.hp, 0);
  assert.ok(sent.some(p => p.id === 111 && p.b.readUInt32BE(0) === 2 && p.b.readUInt32BE(4) === 1));
  assert.equal(deaths.length, 1); assert.deepEqual(deaths[0].killer, { id: 1, name: "A" });
  assert.deepEqual(b.role.pkEnemies, { 1: 1 }); assert.deepEqual(a.role.pkEnemies, { 2: -1 });
  const row = sent.find(p => p.id === 0x331 && p.to === b);
  assert.equal(row.b.readUInt32BE(0), 1);
  assert.equal(pvp.hit(a, b, 520, 50000), 0, "a corpse takes no damage");
});

test("enemy list: C802 full list, C804 paged search, C803 delete", () => {
  const { pvp, a, sent } = setup();
  a.role.pkEnemies = { 2: 3, 3: -1 };
  pvp.handle(a, 0x322, Buffer.alloc(0));
  let s = sent.pop();
  assert.equal(s.id, 0x330); assert.equal(s.b[0], 2);
  assert.equal(s.b.readUInt32BE(1), 2); assert.equal(s.b.readUInt16BE(5), 1); assert.equal(s.b.toString("utf8", 7, 8), "B");
  assert.equal(s.b.readInt32BE(8), 3);
  const q = new Writer().u8(1).u32(0).u16(0).u8(40).str("C").bytes();
  pvp.handle(a, 0x324, q);
  s = sent.pop();
  assert.equal(s.id, 0x325);
  assert.equal(s.b[4], 0, "flags"); assert.equal(s.b.readUInt16BE(5), 1); assert.equal(s.b.toString("utf8", 7, 8), "C");
  assert.equal(s.b.readUInt16BE(8), 1, "total"); assert.equal(s.b[12], 1, "rows");
  pvp.handle(a, 0x323, new Writer().u32(2).bytes());
  assert.equal(sent.pop().id, 0x332);
  assert.deepEqual(a.role.pkEnemies, { 3: -1 });
});

test("a dodged blow does no damage and says so; warpaint cuts, ignores defence and reflects", () => {
  const miss = setup({ roll: () => ({ miss: true, crit: false, multiplier: 0 }) });
  assert.equal(miss.pvp.hit(miss.a, miss.b, 500, 50000), 0);
  assert.equal(miss.b.role.combat.hp, 1000);
  assert.ok(miss.sent.some(p => p.id === 109 && p.to === miss.b));
  assert.equal(miss.pvp.hit(miss.a, miss.b, 100, 50000, { pure: true }), 100, "ám khí never misses");
  const paint = r => ({ ignoreDefPct: r.id === 1 ? 100 : 0, reducePct: r.id === 2 ? 50 : 0, reflectPct: r.id === 2 ? 10 : 0 });
  const p = setup({ paint, roll: () => ({ miss: false, crit: true, multiplier: 2 }) });
  assert.equal(p.pvp.hit(p.a, p.b, 200, 50000), 200, "200 x2 crit, no defence, halved");
  assert.equal(p.b.role.combat.hp, 800); assert.equal(p.a.role.combat.hp, 980, "a tenth comes back");
});
test("Liên Đấu decides by side, before team, guild and PK mode", () => {
  let side = true; // true: opposite sides, false: the same side, null: no match
  const { pvp, a, b } = setup({ team: [1, 2], arenaSide: () => side });
  assert.equal(pvp.reason(a, b), "", "team mates on opposite sides fight");
  side = false; assert.match(pvp.reason(a, b), /đồng đội trong Liên Đấu/);
  side = null; assert.notEqual(pvp.reason(a, b), "", "outside a match the team rule is back");
});
