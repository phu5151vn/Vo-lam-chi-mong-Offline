// Looking at another player, and the hunting ground "Tự chơi" asks for. Both client builds.
//   C 1500 Player      i32 id [, u8 rank]     -> S 1510 the sheet of the "Xem thông tin" window (chunk-66XOTRMY `D`; build
//                                                29ee050459b0: `O` in chunk-FMDU6NXA, with a longer tail), then where its
//                                                percentages and potential points come from: S 1213, S 1512, S 1513 (newer)
//   C 1501 Page        u8 page, i32 id, u32 arg  one extra tab of the window, inspect-pages.cjs
//   C 2947 TargetWatch u32 id                 -> S 2948 vitals of the player just targeted (chunk-TSEFZ7XH `Dt`)
//   C 1140 Spot        (empty)                -> S 1141 i32 scene, i16 x, i16 y, i32 monster, u16 level, str name
// Requests carry only an id, so everything written here is what any player may see.
const equipSets = require("./equip-sets.cjs");
const appearance = require("./appearance.cjs");
const monsters = require("./monsters.cjs");
const spots = require("../../../resolved-data/original-monster-spots.json").spots;
const { NEWER } = require("../client-build.cjs");
const createPages = require("./inspect-pages.cjs");
const { details, potential } = require("./small-panels.cjs");
const lianti = require("./lianti.cjs"), realms = require("../../data/lianti.json").levels;
const { SETS } = require("./shouji.cjs");
const meridianNodes = require("../../data/meridian.json").nodes.filter((n) => n.id % 100 !== 1).length;

const C = { player: 1500, page: 1501, watch: 2947, spot: 1140 };
const S = { player: 1510, watch: 2948, spot: 1141, fight: 1213, detail: 1512, potential: 1513 };
const SIZES = { [C.page]: 9, [C.watch]: 4, [C.spot]: 0 };
const ONLINE = 0, OFFLINE = 1;
const POINT_ITEM = 9114, POINT_VALUE = 5; // Đào Thực Tinh Túy, 5 points each
const JADE_SLOT = 16; // the reader hangs the couple's names on the item worn there

const spotCache = new Map(); // level -> spot; the spawn list of a scene never changes while running
// The strongest field pack not above the character's level that this server really spawns.
function spotFor(level, grid) {
  if (spotCache.has(level)) return spotCache.get(level);
  const rows = [...spots].sort((a, b) => a.level - b.level);
  const order = [...rows.filter((s) => s.level <= level).reverse(), ...rows.filter((s) => s.level > level)];
  let found = null;
  for (const spot of order) {
    const at = grid(spot.sceneID) && monsters.spawns(spot.sceneID, grid(spot.sceneID)).find((m) => m.cfgId === spot.monsterID);
    if (at) { found = { scene: spot.sceneID, x: at.x, y: at.y, monster: spot.monsterID, level: spot.level, name: spot.monsterName }; break; }
  }
  if (found) spotCache.set(level, found);
  return found;
}

module.exports = function createInspect({ send, roles, online, stats, hp, mp, sp, attackSpeed, moveSpeed, requiredExp,
  writeItem, held = () => {}, guildName = () => "", achievements = () => ({ points: 0, max: 0 }), prestige = () => 0,
  grid = () => null, notice, mountBonuses, newer = NEWER }) {
  const pages = createPages({ send, held, writeItem, mountBonuses, stats, newer });
  const find = (id) => online(id)?.role || roles().find((x) => x.id === id);
  function player(ws, id) {
    const peer = online(id), r = find(id);
    if (!r) return notice(ws, "Không tìm thấy nhân vật.");
    const s = stats(r), items = (r.inventory?.slots || []).filter((it) => it.slot < 100).slice(0, 255);
    const known = Object.values(r.known || {}), look = appearance.entries(r), sets = equipSets.counts(r);
    const meridian = r.meridian || { tier: 0, process: [] }, nodes = meridianNodes / 2;
    const opened = meridian.tier * nodes + (meridian.process || []).reduce((n, id) => n + (id ? Math.min(nodes / 8, id % 100 === 1 ? nodes / 8 : id % 100 - 1) : 0), 0);
    const points = achievements(r), bond = r.wedding || {}, [low, high] = pages.bits(r);
    held(ws, items);
    send(ws, S.player, (w) => {
      w.i32(r.id).str(r.name).u16(r.level || 1).u8(r.party || 0).str(guildName(r)).str(bond.spouse ? bond.spouseName || "" : "")
        .f64(r.exp || 0).f64(requiredExp(r.level || 1)).i32(r.zhenqi?.now || 0).i32(r.zhenqi?.max || 0)
        .i32(hp(r)).i32(s.hp).i32(mp(r)).i32(s.mp).i32(sp(r)).i32(s.pp)
        .i32(s.atk).i32(s.def).i32(s.crit).i32(s.dodge)
        .u16(Math.min(65535, attackSpeed(r))).u16(Math.min(65535, moveSpeed(peer || { role: r })))
        .f64(known.reduce((n, k) => n + k.level, 0)).f64(known.length * (r.level || 1))
        .u16(Math.min(meridianNodes, Math.floor(opened))).u16(meridianNodes)
        .i32(points.points).i32(points.max).i32(prestige(r)).i32(r.body || 158);
      w.u8(look.length); for (const e of look) w.u8(e.kind).i32(e.avatar);
      w.u8(items.length); for (const it of items) writeItem(w, it);
      w.u8(sets.length); for (const n of sets) w.u8(Math.min(255, n));
      w.u32(low).u8(0).u8(peer ? ONLINE : OFFLINE).f64(peer ? 0 : r.lastSeen || 0); // no flag picture
      // The names on the jade ring. With a longer tail behind them they are always read; an empty husband means none.
      const couple = bond.spouse && items.some((it) => it.slot === JADE_SLOT);
      if (couple) w.str(bond.husband || "").str(bond.wife || "").f64(bond.at || 0); else if (newer) w.str("").str("").f64(0);
      if (!newer) return;
      const body = lianti.init(r), row = realms[body.realm - 1];
      w.u32(high); for (const v of [hp(r), s.hp, s.atk, s.def]) w.num("writeBigInt64BE", 8, BigInt(Math.floor(v)));
      w.u8(1).u8(body.realm).u8(Math.min(100, Math.floor(body.used * 100 / row.foodCount))).i32(0); // 0: no ring under the feet
    });
    sources(ws, r);
  }
  // The lines behind "Khác" and "Nguồn tiềm năng". The window forgets them with every S1510, so they follow it.
  function sources(ws, r) {
    const rows = details(r), of = (row, paint) => Math.round(rows.filter((v) => v[0] === row && (v[1] === 1) === paint).reduce((n, v) => n + v[2], 0));
    send(ws, S.fight, (w) => { w.u32(r.id); for (let row = 0; row < 4; row++) w.i32(of(row, true)).i32(of(row, false)); });
    send(ws, S.detail, (w) => { w.u32(r.id).u8(rows.length); for (const [row, src, v] of rows) w.u8(row).u8(src).u8(0).u8(0).i32(Math.round(v * 100)); });
    if (!newer) return;
    const p = potential(r), [got, cap] = p.sources[0], sets = Object.values(r.shouji?.sets || {}).filter((e) => e.state === 2).length;
    send(ws, S.potential, (w) => {
      w.u32(r.id).u8(p.sources.length); for (const [points, most] of p.sources) w.i32(points).i32(most);
      w.u8(1).i32(POINT_ITEM).i32(Math.floor(got / POINT_VALUE)).i32(cap / POINT_VALUE).i32(got).i32(0).i32(POINT_VALUE).i32(POINT_VALUE);
      w.u8(p.hidden.length); for (const on of p.hidden) w.u8(on);
      w.i32(sets).i32(SETS.size); for (const _ of p.hidden) w.i32(0).i32(0).i32(0); // the tickets collected are the owner's to know
    });
  }
  function page(ws, b) {
    const r = find(b.readInt32BE(1)), refused = r ? pages.open(ws, r, b[0], b.readUInt32BE(5)) : "Không tìm thấy nhân vật.";
    if (refused) notice(ws, refused);
  }
  function handle(ws, id, b) {
    if (!Object.values(C).includes(id)) return false;
    if (id === C.player ? b.length !== 4 && b.length !== 5 : b.length !== SIZES[id]) throw Error("inspect length");
    if (!ws.ready) return true;
    if (id === C.player) player(ws, b.readInt32BE(0));
    else if (id === C.page) page(ws, b);
    else if (id === C.watch) {
      const peer = online(b.readUInt32BE(0));
      if (!peer || peer === ws) return true;
      const r = peer.role, s = stats(r);
      send(ws, S.watch, (w) => w.u32(r.id).u16(r.level || 1).i32(hp(r)).i32(s.hp).i32(mp(r)).i32(s.mp).i32(sp(r)).i32(s.pp));
    } else {
      const at = spotFor(ws.role.level || 1, grid);
      // Scene 0 tells the client to fight where it stands.
      send(ws, S.spot, (w) => w.i32(at?.scene || 0).i16(at?.x || 0).i16(at?.y || 0).i32(at?.monster || 0).u16(at?.level || 0).str(at?.name || ""));
    }
    return true;
  }
  return { handle };
};
module.exports.sizes = SIZES;
module.exports.spotFor = spotFor;
