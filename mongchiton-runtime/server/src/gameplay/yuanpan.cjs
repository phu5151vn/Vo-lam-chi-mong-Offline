// Bàn quay may mắn (the lucky wheel that gives the medals of the Bàn Quay and Hoàng Đạo sheets). Client build
// 29ee050459b0 only. Window and readers `Q`, `$`, `z`: chunk-VHO53SYQ.js.
//   C 3180 Open: i32 -1          C 3182 Spin: u8 mode (0 spin, 1 once more)          C 3184 Claim: empty
//   S 3181 Info: i32 unused, u8 waiting, i32 slot, i32 landed item, u8 n x (i32 item, u8 owned), i32 stone, i32 have,
//                i32 respin stone, i32 have, u8 respin cost, u8 spin cost. The client opens the window on every one.
//   S 3183 Spin: u8 ok, u8 mode, i32 slot, i32 landed item          S 3185 Claim: u8 ok, i32 item
// Using a stone opens its wheel. A medal the character has anywhere is never rolled. docs/PROTOCOL-YUANPAN.md.
const rules = require('../../data/yuanpan.json');
const { count, take } = require('./kungfu-common.cjs');

const C_OPEN = 3180, C_SPIN = 3182, C_CLAIM = 3184, S_INFO = 3181, S_SPIN = 3183, S_CLAIM = 3185;
const packets = { C_OPEN, C_SPIN, C_CLAIM, S_INFO, S_SPIN, S_CLAIM, sizes: { [C_OPEN]: 4, [C_SPIN]: 1, [C_CLAIM]: 0 } };
const FIRST = Object.keys(rules.wheels)[0];

// { stone: the wheel shown, prize: the medal waiting to be claimed, 0 for none }.
function init(r) {
  const y = r.yuanpan ||= {};
  if (!rules.wheels[y.stone] || !rules.wheels[y.stone].prizes.includes(y.prize || rules.wheels[y.stone].prizes[0])) r.yuanpan = { stone: +FIRST, prize: 0 };
  return r.yuanpan;
}
// Every medal the character has: worn, in the bag, the depot, an unclaimed mail or a Hồn Cốt.
function owned(r) {
  return new Set([...(r.inventory?.slots || []), ...(r.depot?.slots || []), ...(r.mail?.list || []).flatMap(m => (m.items || []).filter((_, i) => !(m.gotLines >> i & 1))), ...Object.values(r.honhoan?.medals || {})].map(it => it?.id));
}

module.exports = function createYuanpan({ send, save = () => {}, grant = () => false, onChange = () => {}, random = Math.random }) {
  const notice = (ws, text) => send(ws, 112, w => w.u8(1).str(text));
  function info(ws) {
    const r = ws.role, y = init(r), { prizes } = rules.wheels[y.stone], own = owned(r);
    send(ws, S_INFO, w => {
      w.i32(0).u8(y.prize ? 1 : 0).i32(y.prize ? prizes.indexOf(y.prize) : -1).i32(y.prize || 0).u8(prizes.length);
      for (const id of prizes) w.i32(id).u8(own.has(id) ? 1 : 0);
      w.i32(y.stone).i32(count(r, y.stone)).i32(rules.respinStone).i32(count(r, rules.respinStone)).u8(rules.respinCost).u8(rules.spinCost);
    });
  }
  function spin(ws, mode) {
    const r = ws.role, y = init(r), { prizes, weights } = rules.wheels[y.stone], own = owned(r);
    const refuse = text => { notice(ws, text); send(ws, S_SPIN, w => w.u8(0).u8(mode).i32(0).i32(0)); };
    if (mode === 1 ? !y.prize : y.prize) return refuse(y.prize ? 'Hãy nhận huân chương đang chờ trước.' : 'Chưa quay lần nào.');
    // Once more never lands on the medal just refused, unless it is the only one left.
    let open = prizes.map((id, i) => ({ id, i, weight: weights[i] })).filter(p => !own.has(p.id));
    if (open.length > 1) open = open.filter(p => p.id !== y.prize);
    if (!open.length) return refuse('Bạn đã có đủ huân chương của bàn quay này.');
    const [stone, cost] = mode === 1 ? [rules.respinStone, rules.respinCost] : [y.stone, rules.spinCost];
    if (count(r, stone) < cost) return refuse(mode === 1 ? 'Không đủ Bàn Quay Ma Thạch.' : 'Không đủ đá quay.');
    take(r, [[stone, cost]]);
    let dice = random() * open.reduce((n, p) => n + p.weight, 0);
    const hit = open.find(p => (dice -= p.weight) < 0) || open.at(-1);
    y.prize = hit.id; save();
    send(ws, S_SPIN, w => w.u8(1).u8(mode).i32(hit.i).i32(hit.id));
    onChange(ws); info(ws);
  }
  function claim(ws) {
    const r = ws.role, y = init(r), id = y.prize;
    // A full bag keeps the medal waiting on the wheel.
    const ok = !!id && grant(r, id, 1);
    if (id && !ok) notice(ws, 'Túi đồ đã đầy.');
    if (ok) { y.prize = 0; save(); }
    send(ws, S_CLAIM, w => w.u8(ok ? 1 : 0).i32(ok ? id : 0));
    if (ok) { onChange(ws); info(ws); }
  }
  // Double click on a stone: its wheel, or the one whose medal still waits.
  function use(ws, item) {
    if (item.id === rules.respinStone) { notice(ws, 'Dùng trong Bàn quay may mắn để quay lại lần nữa.'); return true; }
    if (!rules.wheels[item.id]) return false;
    const y = init(ws.role);
    if (!y.prize) y.stone = item.id;
    else if (y.stone !== item.id) notice(ws, 'Bàn quay trước còn huân chương chưa nhận.');
    info(ws);
    return true;
  }
  function handle(ws, id, b) {
    const size = packets.sizes[id];
    if (size === undefined) return false;
    if (b.length !== size) throw Error('yuanpan length');
    if (ws.ready) id === C_OPEN ? info(ws) : id === C_SPIN ? spin(ws, b[0]) : claim(ws);
    return true;
  }
  return { handle, login() {}, use, info, packets };
};
Object.assign(module.exports, { init, owned, packets, rules });
