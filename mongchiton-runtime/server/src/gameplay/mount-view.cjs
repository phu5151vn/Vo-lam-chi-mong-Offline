// Looking at one mount: the "Thuộc tính thú cưỡi" window a mount depot tile, a trade window or the mount ranking opens.
//   C 2500 View   u8 where (0 own, 1 the trade partner's, 2 the ranking), i32 role, i32 mount
//   S 2511 Mount  u8 where, i32 role, u8 found; if found: i32 id, i32 kind, str name, i32 avatar, i32 icon, the attributes
//                 of S 1350 from the quality on, u8 flags, 3 x f64 Thần aptitudes, u8 n x worn item record, u8 n x u8
//                 inlay; for the ranking u8 online; if found f64 end (0 never) and, on build 29ee050459b0, the combined
//                 skills (u8, str, u8, 4 x i32), which do not exist here.       chunk-3TNL7DKS.js `qo`
// The ranking may name a mount the owner no longer has: it then gets the ridden one. docs/PROTOCOL-DEPOT-MOUNTS.md.
const { NEWER } = require('../client-build.cjs');
const createMounts = require('./mounts.cjs');
const C_VIEW = 2500, S_MOUNT = 2511, RANKING = 2, GOD = 2;

module.exports = function createMountView({ send, roles, online, inventory, newer = NEWER }) {
  // The mount's own packets, written into a list instead of a socket: S 1350 minus its status and "can release" bytes.
  function written(r, m) {
    const packets = {}, writer = createMounts({ send: (ws, id, fn) => { packets[id] = fn; }, save() {}, inventory });
    writer.info({ role: r }, m);
    const record = fn => { const ops = [], w = new Proxy({}, { get: (_, key) => (...args) => { ops.push([key, args]); return w; } }); fn(w); return ops; };
    const body = record(packets[1350]);
    return [...body.slice(0, 5), ...body.slice(6, -1)];
  }
  function handle(ws, id, b) {
    if (id !== C_VIEW) return false;
    if (b.length !== 9) throw Error('mount view length');
    if (!ws.ready || !ws.role) return true;
    const where = b[0], owner = b.readInt32BE(1), wanted = b.readInt32BE(5), peer = online(owner);
    const live = peer?.role || roles().find(v => v.id === owner);
    // A copy: writing a mount fills in fields an old save lacks.
    const r = live && { id: owner, mounts: structuredClone(live.mounts || { list: [] }) }, list = r?.mounts.list || [];
    const m = list.find(v => v.id === wanted) || (live?.depot?.mounts || []).find(v => v.id === wanted)
      || (where === RANKING ? list.find(v => v.id === r.mounts.rideId) || list[0] : null);
    const mount = m && structuredClone(m), body = mount && written(r, mount);
    if (mount) inventory.held?.(ws, mount.gear);
    send(ws, S_MOUNT, w => {
      w.u8(where).i32(owner).u8(mount ? 1 : 0);
      if (mount) {
        for (const [key, args] of body) w[key](...args);
        w.u8(mount.god ? GOD : 0).f64(mount.apt[0]).f64(mount.apt[1]).f64(mount.apt[3]).u8(mount.gear.length);
        for (const it of mount.gear) inventory.writeItem(w, it);
        w.u8(0);
      }
      if (where === RANKING) w.u8(peer ? 1 : 0);
      if (!mount) return;
      w.f64(0);
      if (newer) w.u8(0).str('').u8(0).i32(0).i32(0).i32(0).i32(0);
    });
    return true;
  }
  return { handle };
};
module.exports.packets = { sizes: { [C_VIEW]: 9 } };
