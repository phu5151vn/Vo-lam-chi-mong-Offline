// The lock-box window of the client's twitchgift module (chunk-7DWQ5OMX): Túi Phúc 7004, Kho Báu Vô Tận 9180,
// Rương Tử Kim 9221 and Rương Kim Cương 9222.
//   C260 use on a box   -> S1300 with 16 prizes and no hit yet; the box is not spent
//   C1109 roll i32 box  -> S1301 u8 1, i32 box, i32 position    spends the box, the prize waits to be taken
//                          u8 0: nothing to roll
//   C1110 take i32 box, u8 -> prize into the bag, S1302 i32 box, then S1300 again while boxes are left
//   C1111 missed i32 box   -> S1300 flag 1 with the prize that was won but not taken
//   C1112 check            -> S1306 i32 box holding such a prize (twitchgift.cjs answers for its nuts first)
// Award layout: twitchgift.cjs. C1115 and C1119 belong to the gift-pack and choice windows (S1307 / S1313), which
// this server never opens, so the client cannot send them.
const pools = require('../../data/lock-boxes.json');
const BOXES = new Set([7004, 9180, 9221, 9222]);
const CELLS = 16;

module.exports = function lockBoxes({ send, save, inventory, defs, random = Math.random }) {
  const byId = new Map(defs.map(d => [d.id, d]));
  const notice = (ws, text) => send(ws, 112, w => w.u8(1).str(text));
  const count = (r, id) => (r.inventory?.slots || []).filter(it => it.slot >= 100 && it.id === id).reduce((n, it) => n + it.count, 0);
  const award = (w, a) => w.i32(a.id).i32(a.pos).u8(byId.get(a.id)?.quality || 0).i16(a.count).u8(0).u8(0).u8(0).u8(1);
  const NONE = { id: 0, pos: 0, count: 0 };
  function show(ws, box, awards, hit, flag) {
    inventory.held?.(ws, [...awards, ...(hit.id ? [hit] : [])]);
    send(ws, 1300, w => { w.u8(1).u8(flag).u8(awards.length); for (const a of awards) award(w, a); award(w, hit); w.i32(box); });
  }
  function offer(ws, box) {
    const rows = pools[box].filter(([id]) => byId.has(id)), start = Math.floor(random() * rows.length);
    const awards = Array.from({ length: CELLS }, (_, i) => { const [id, n, weight] = rows[(start + i) % rows.length]; return { id, count: n, weight, pos: i + 1 }; });
    ws.lockRound = { box, awards };
    show(ws, box, awards, NONE, 0);
  }
  function open(ws, box) {
    const won = ws.role.lockPrize;
    if (won) return show(ws, won.box, [], won.hit, 1);
    offer(ws, box);
  }
  function roll(ws, box) {
    const r = ws.role, round = ws.lockRound;
    const no = text => { if (text) notice(ws, text); send(ws, 1301, w => w.u8(0).i32(box).i32(0)); };
    if (r.lockPrize) return no('Hãy nhận phần thưởng lần trước đã.');
    if (round?.box !== box) return no('');
    const stack = r.inventory.slots.find(it => it.slot >= 100 && it.id === box && it.count > 0);
    if (!stack || !inventory.take(r, [{ slot: stack.slot, id: box, count: 1 }])) return no(`Trong túi không còn ${byId.get(box)?.name || 'rương'}.`);
    // Every cell weighs its row: a row drawn twice around the ring is as likely as its two cells together.
    let t = random() * round.awards.reduce((s, a) => s + a.weight, 0), hit = round.awards[CELLS - 1];
    for (const a of round.awards) { t -= a.weight; if (t < 0) { hit = a; break; } }
    ws.lockRound = null;
    r.lockPrize = { box, hit: { id: hit.id, count: hit.count, pos: hit.pos } };
    save(); inventory.snapshot(ws);
    send(ws, 1301, w => w.u8(1).i32(box).i32(hit.pos));
  }
  function take(ws, box) {
    const r = ws.role, won = r.lockPrize;
    if (won?.box !== box) return;
    if (!inventory.receive(r, [{ id: won.hit.id, count: won.hit.count }])) return notice(ws, 'Túi đồ đã đầy, hãy chừa ít nhất 1 ô trống để nhận thưởng.');
    delete r.lockPrize;
    save(); inventory.snapshot(ws);
    notice(ws, `Nhận được ${byId.get(won.hit.id)?.name || 'vật phẩm'} x${won.hit.count}.`);
    send(ws, 1302, w => w.i32(box));
    if (count(r, box)) offer(ws, box);
  }
  function handle(ws, id, b) {
    const r = ws.role;
    if (id === 260) {
      if (b.length !== 10 || !BOXES.has(b.readInt32BE(0))) return false;
      const box = b.readInt32BE(0), slot = b.readInt16BE(4);
      if (ws.ready && r.inventory?.slots?.some(it => it.slot === slot && it.id === box)) open(ws, box);
      return true;
    }
    if (id === 1112) {
      if (b.length) throw Error('1112 length');
      if (!ws.ready || r.squirrelPrize || !r.lockPrize) return false;
      send(ws, 1306, w => w.i32(r.lockPrize.box)); return true;
    }
    if (id === 1110) {
      if (b.length !== 5) throw Error('1110 length');
      if (!BOXES.has(b.readInt32BE(0))) return false;
      if (ws.ready) take(ws, b.readInt32BE(0));
      return true;
    }
    if (id !== 1109 && id !== 1111) return false;
    if (b.length !== 4) throw Error(id + ' length');
    const box = b.readInt32BE(0);
    if (!ws.ready || !BOXES.has(box)) return true;
    if (id === 1109) roll(ws, box);
    else if (r.lockPrize) show(ws, r.lockPrize.box, [], r.lockPrize.hit, 1);
    return true;
  }
  return { handle };
};
module.exports.packets = { sizes: { 1109: 4, 1111: 4 } };
module.exports.BOXES = BOXES;
