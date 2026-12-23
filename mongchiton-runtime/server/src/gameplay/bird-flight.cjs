// Thần Điêu carries the player: between Tương Dương and Viên Nguyệt, and into the game for the first time.
// Client: plugin `bird` in main.js; the paths, the scenes and the model mid777833 are its own.
//   S 2460 u8 kind (1 the trip, 2 the first entry), i32 from scene, i32 to scene: must arrive before the S102 of that change
// The caller uses transfer() in place of the plain one for NPC trips (C301) and first() before the first S102 of a login.
// role.birdSeen marks the first entry as shown. See docs/PROTOCOL-BIRD.md.
const S = 2460, TRIP = 1, FIRST = 2, CITY = 20002, MOON = 20212, VILLAGE = 20001;

module.exports = function birdFlight({ send, transfer = () => false, effects }) {
  const show = (ws, kind, from, to) => send(ws, S, w => w.u8(kind).i32(from).i32(to));
  return {
    transfer(ws, scene) {
      const from = ws.role.scene, trip = (from === CITY && scene === MOON) || (from === MOON && scene === CITY);
      // A stunned player is refused by the transfer itself: no bird then.
      if (trip && ws.entity && !effects?.blocked(ws.entity)) show(ws, TRIP, from, scene);
      return transfer(ws, scene);
    },
    first(ws) {
      const r = ws.role;
      if (r.birdSeen || r.scene !== VILLAGE || (r.level || 1) > 1 || r.exp > 0) return;
      r.birdSeen = true;
      show(ws, FIRST, 0, VILLAGE);
    },
  };
};
module.exports.packets = { sizes: {} };
