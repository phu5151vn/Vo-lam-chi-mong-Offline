// Tiệc cưới in the world: the tables of a banquet stand in Tương Dương for its hour, townsfolk bring lì xì, and money
// animals run about at the greater ones. The packets, the money and the records are feast.cjs; this module gives it the
// tables (`feast.attach`) and moves the clock. No packets of its own; both client builds.
// A table is an S103 record of kind 3 with cfgId 21001-21003 (feast.json tableIds): the client then takes no aim at it,
// shows no bar and sends C1162 (0, entity id) on a click. It is in the world only, so nothing can hit it, and it leaves
// when its last serving is eaten or the hour ends. docs/PROTOCOL-YEN-TIEC.md; numbers: data/feast-rules.json (LOCAL).
const rules = require('../../data/feast-rules.json');
const { TYPES, SCENE, STATE } = require('./feast.cjs');

const TABLE_ID = 1_792_000_000, ANIMAL_ID = 1_794_000_000, SPAN = 1_000_000, STEP = 3, CLEAR = 3;
const TYPE = new Map(TYPES.map(t => [t.type, t]));
const dist = (a, b) => Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y));

module.exports = function createBanquet({ send, save = () => {}, notice, clients, world, scenes, collision, dummies, feast, effects, now = () => Date.now(), random = Math.random }) {
  const parties = new Map();                              // banquet id -> { banquet, tables: Map index -> table, animals: Set }
  const byId = new Map();                                 // entity id -> table
  let nextTable = 0, nextAnimal = 0, at = 0, spots = null;

  // Places for tables, from the square outwards along the ground: never on or beside an NPC or a portal.
  function places() {
    if (spots) return spots;
    const grid = collision.maps.get(SCENE), s = scenes.get(SCENE), out = [];
    if (!grid || !s) return [];
    const keep = [...(s.npcs || []), ...(s.trans || [])], seen = new Set(), queue = [];
    for (let r = 0; r < 20 && !queue.length; r++) for (let dx = -r; dx <= r && !queue.length; dx++) for (let dy = -r; dy <= r; dy++)
      if (!grid.solid(rules.square.x + dx, rules.square.y + dy)) { queue.push([rules.square.x + dx, rules.square.y + dy]); break; }
    if (queue.length) seen.add(queue[0].join());
    for (let i = 0; i < queue.length; i++) {
      const [x, y] = queue[i];
      if (x % STEP === 0 && y % STEP === 0 && !grid.solid(x, y + 1) && keep.every(n => dist(n, { x, y }) > CLEAR)) out.push({ x, y, sx: x, sy: y + 1 });
      for (const [dx, dy] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) { const k = `${x + dx},${y + dy}`; if (!seen.has(k) && grid.canStep(x, y, x + dx, y + dy)) { seen.add(k); queue.push([x + dx, y + dy]); } }
    }
    return (spots = out);
  }

  function open(b) {
    const party = { banquet: b, tables: new Map(), animals: new Set() }, def = TYPE.get(b.type), used = new Set([...byId.values()].map(t => `${t.x},${t.y}`));
    parties.set(b.id, party);
    const free = places().filter(p => !used.has(`${p.x},${p.y}`)).slice(0, rules.tables[b.type]);
    free.forEach((p, index) => {
      if (feast.leftAt(b, index) <= 0) return;            // eaten up before a restart
      const t = { id: TABLE_ID + nextTable++ % SPAN, banquet: b, index, ...p };
      while (byId.has(t.id)) t.id = TABLE_ID + nextTable++ % SPAN;
      t.entity = { id: t.id, scene: SCENE, x: t.x, y: t.y, write: w => w.u32(t.id).u8(3).str('Tiệc Cưới').i32(def.tableId).i32(rules.tableModels[def.tableId]).u8(0).u16(1)
        .i16(t.x).i16(t.y).u8(0).i32(feast.leftAt(b, index)).i32(rules.seats[b.type]).u8(0).u8(0).u16(0) };
      party.tables.set(index, t); byId.set(t.id, t); world.add(t.entity);
    });
    if (!b.animals) release(party, free);
    for (const ws of clients) if (ws.ready && ws.role) notice(ws, `Tiệc cưới của ${b.groom} và ${b.bride} đã bắt đầu tại Tương Dương!`);
  }
  // Ordinary monsters that never come back (`dungeon`: instances.killed takes them away) and carry only money.
  function release(party, free) {
    const actors = dummies.get(SCENE), rows = rules.animals[party.banquet.type];
    if (!actors || !rows || !free.length) return;
    party.banquet.animals = true; save();
    for (const row of rows) for (let i = 0; i < row.count; i++) {
      const p = free[Math.floor(random() * free.length)], x = p.sx, y = p.sy;
      const d = { id: ANIMAL_ID + nextAnimal++ % SPAN, cfgId: row.cfgId, name: row.name, model: row.model, level: 1, maxHp: 100, hp: 100, exp: 1, copper: row.copper, direction: 0, x, y, spawnX: x, spawnY: y, dungeon: 'feast' };
      d.entity = { id: d.id, actor: d, scene: SCENE, x, y, write: w => w.u32(d.id).u8(3).str(d.name).i32(d.cfgId).i32(d.model).u8(0).u16(1).i16(d.x).i16(d.y).u8(d.direction)
        .i32(d.hp).i32(d.maxHp).u8(d.hp <= 0 ? 1 : 0).u8(0).u16(0) };
      actors.set(d.id, d); world.add(d.entity); party.animals.add(d);
    }
  }
  function clear(t) { byId.delete(t.id); world.remove(t.entity); }
  function close(party) {
    for (const t of party.tables.values()) clear(t);
    for (const d of party.animals) { dummies.get(SCENE)?.delete(d.id); if (d.hp > 0) { effects?.clear?.(d.entity); world.remove(d.entity); } }
    parties.delete(party.banquet.id);
  }
  // Townsfolk give a little, so that a banquet with nobody else online pays part of its price back.
  function visit(b, t) {
    const v = rules.visitors, due = Math.floor((t - b.start) / v.everyMs), cap = rules.hostCopper[b.type] * v.maxShare, { minCopper } = TYPE.get(b.type);
    const names = (scenes.get(SCENE)?.npcs || []).filter(n => n.name && !n.nickname);
    let paid = false;
    while (b.visits < due && names.length) {
      b.visits++;
      const copper = Math.min(cap - b.visitorCopper, minCopper + Math.floor(random() * minCopper));
      if (copper < minCopper) continue;
      b.visitorCopper += copper; paid = true;
      feast.gift(b, { name: names[Math.floor(random() * names.length)].name.trim(), level: 1 + Math.floor(random() * 60) }, copper);
    }
    if (paid) save();
  }
  function sweep(t) {
    const live = new Set();
    for (const b of feast.load().values()) {
      if (feast.stateOf(b) !== STATE.LIVE) { if (t >= b.until && !b.closed) { visit(b, b.until); finish(b); } continue; }
      live.add(b.id);
      if (!parties.has(b.id)) open(b);
      visit(b, t);
    }
    for (const [id, party] of [...parties]) if (!live.has(id)) close(party);
      else for (const d of party.animals) if (d.hp <= 0) { party.animals.delete(d); dummies.get(SCENE)?.delete(d.id); }
  }
  function finish(b) {
    b.closed = true; save();
    for (const ws of clients) if (ws.ready && [b.hostId, b.spouseId].includes(ws.role?.id)) feast.remind(ws);
  }
  feast?.attach?.({
    table: id => byId.get(id),
    // The table nearest to the guest at which he has not eaten yet.
    free(b, r) {
      const from = r.scene === SCENE ? r : rules.square;
      return [...(parties.get(b.id)?.tables.values() || [])].filter(t => !b.eaten[t.index]?.includes(r.id)).sort((p, q) => dist(p, from) - dist(q, from))[0] || null;
    },
    changed(b, index) {
      const party = parties.get(b.id), t = party?.tables.get(index);
      if (t && feast.leftAt(b, index) <= 0) { party.tables.delete(index); clear(t); }
    },
  });

  return { parties, places, sweep: () => sweep(now()), tick() { const t = now(); if (t >= at) { at = t + 1000; sweep(t); } } };
};
module.exports.packets = { sizes: {} };
