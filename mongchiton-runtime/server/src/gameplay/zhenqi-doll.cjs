// Quán đỉnh: storing chân khí in a Búp Bê Chân Khí and drawing it out again (main.js `dz-doll`, chunk-7CPKDRQF);
// docs/PROTOCOL-QUAN-DINH.md.
//   C  746 u8 1               fill one empty doll
//          u8 2, i16 slot     draw from the full doll in that slot with Cổ Thụ Phách (once a day)
//          u8 3, i16 slot     the same with Cổ Thụ Phách (Siêu), no daily limit
//   C 1003 (empty)            open the window
//   S 1012 u8 tab (1 fill, 2 draw, 3 super), u16 soulCount, u16 times left, u16 superSoulCount, i16 slot (-1 none)
// S 751 carries the same daily numbers (meridian.cjs qi).
const cfg = require('../../data/zhenqi-doll.json');
const TAB = { fill: 1, draw: 2, super: 3 };
const DAY = 86400000, UTC7 = 7 * 3600000;
const dayOf = now => Math.floor((now + UTC7) / DAY);

function left(r, now = Date.now()) {
  const d = r?.zhenqi?.doll;
  return Math.max(0, cfg.perDay - (d?.day === dayOf(now) ? d.used : 0));
}

module.exports = function createZhenqiDoll({ send, save, inventory, onQi, now = Date.now }) {
  const notice = (ws, text) => send(ws, 112, w => w.u8(1).str(text));
  const count = (r, id) => r.inventory.slots.reduce((n, it) => (it.slot >= 100 && it.id === id ? n + it.count : n), 0);
  const open = (ws, tab, slot = -1) => {
    inventory.held?.(ws, [cfg.empty, cfg.full, cfg.soul, cfg.superSoul].map(id => ({ id })));
    send(ws, 1012, w => w.u8(tab).u16(cfg.soulCount).u16(left(ws.role, now())).u16(cfg.superSoulCount).i16(slot));
  };
  // Takes `needs` ([id, count, slot first]) and gives `gain`; a full bag undoes it all.
  function swap(r, needs, gain) {
    const before = r.inventory.slots.map(it => ({ ...it }));
    for (let [id, n, first] of needs)
      for (const it of [...r.inventory.slots].sort((a, b) => (b.slot === first) - (a.slot === first))) {
        if (it.slot < 100 || it.id !== id || n <= 0) continue;
        const used = Math.min(n, it.count); it.count -= used; n -= used;
      }
    r.inventory.slots = r.inventory.slots.filter(it => it.count > 0);
    if (gain && !inventory.grant(r, gain, 1)) { r.inventory.slots = before; return false; }
    return true;
  }
  const done = ws => { save(); inventory.snapshot(ws); onQi(ws); };

  function fill(ws) {
    const r = ws.role, qi = r.zhenqi ||= { now: 1000, max: 1000000 };
    if (count(r, cfg.empty) < 1) return notice(ws, 'Cần Búp Bê Chân Khí (Trống) mới có thể nạp chân khí, mua ở Nhất Đăng Đại Sư');
    if (qi.now < cfg.zhenqi) return notice(ws, `Cần ${cfg.zhenqi} chân khí mới có thể nạp`);
    if (!swap(r, [[cfg.empty, 1]], cfg.full)) return notice(ws, 'Túi đồ đã đầy.');
    qi.now -= cfg.zhenqi;
    done(ws);
  }
  function draw(ws, slot, sup) {
    const r = ws.role, qi = r.zhenqi ||= { now: 1000, max: 1000000 }, it = r.inventory.slots.find(v => v.slot === slot && v.slot >= 100);
    const soul = sup ? cfg.superSoul : cfg.soul, need = sup ? cfg.superSoulCount : cfg.soulCount, turns = left(r, now());
    if (it?.id !== cfg.full) return notice(ws, 'Không phải Búp Bê Chân Khí (đầy)');
    if (qi.now >= qi.max) return notice(ws, 'Chân khí đã đầy, rút thất bại');
    if (!sup && turns < 1) return notice(ws, `Trong ngày chỉ có thể rút chân khí ${cfg.perDay} lần`);
    if (count(r, soul) < need) return notice(ws, 'Cổ Thụ Phách không đủ, có thể mua ở Cửa Hàng');
    swap(r, [[cfg.full, 1, slot], [soul, need]]);
    const got = Math.min(cfg.zhenqi, qi.max - qi.now);
    qi.now += got;
    if (!sup) qi.doll = { day: dayOf(now()), used: cfg.perDay - turns + 1 };
    done(ws);
    notice(ws, `Dùng 1 Búp Bê Chân Khí (Đầy), mất ${need} Cổ Thụ Phách${sup ? ' (Siêu)' : ''}. Nhận ${got} chân khí.`);
  }
  function handle(ws, id, b) {
    if (id === 1003) { if (b.length) throw Error('doll open length'); if (ws.ready) open(ws, TAB.fill); return true; }
    if (id !== 746) return false;
    if (b.length !== (b[0] === 1 ? 1 : 3)) throw Error('doll length');
    if (!ws.ready) return true;
    if (b[0] === 1) fill(ws);
    else if (b[0] === 2 || b[0] === 3) draw(ws, b.readInt16BE(1), b[0] === 3);
    return true;
  }
  // Double click opens the page the item belongs to.
  function use(ws, item) {
    const tab = { [cfg.empty]: TAB.fill, [cfg.full]: TAB.draw, [cfg.soul]: TAB.draw, [cfg.superSoul]: TAB.super }[item.id];
    if (!tab) return false;
    open(ws, tab, item.id === cfg.full ? item.slot : -1);
    return true;
  }
  return { handle, use };
};
Object.assign(module.exports, { cfg, left, packets: { sizes: { 1003: 0 } } });
