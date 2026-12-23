// Thẻ Sắc Danh (item 991402, sold in the captured mall): a coloured name in the chat for seven days a card.
// Client: plugin `tenmau` in main.js (reader cj).
//   C 2771 u8 colour 1-8, u8 1 spend a card / 0 only change the colour
//   S 2770 u8 1 opens the panel, u8 colour, u32 seconds left (0 clears the buff), i32 buff icon, u32 cards in the bag
// Others see it in chat.cjs: `tint(r)` goes into the tail of S108 (u8 gm, u8 tint) and into bits 3-6 of the S400 flags.
// role.nameColour = {color, until}. See docs/PROTOCOL-NAME-COLOUR.md.
const { count, take } = require('./kungfu-common.cjs');
const C = 2771, S = 2770, CARD = 991402, ICON = 5591, COLOURS = 8, CARD_MS = 7 * 86400000, MAX_LEFT = 0xffffffff;

const tint = (r, t = Date.now()) => (r?.nameColour?.until > t ? r.nameColour.color : 0);

module.exports = function nameColour({ send, save, notice, inventory, now = Date.now }) {
  const left = r => Math.max(0, Math.ceil(((r.nameColour?.until || 0) - now()) / 1000));
  const state = (ws, open) => {
    const r = ws.role, s = left(r);
    ws.nameColoured = s > 0;
    send(ws, S, w => w.u8(open ? 1 : 0).u8(r.nameColour?.color || 0).u32(Math.min(MAX_LEFT, s)).i32(ICON).u32(count(r, CARD)));
  };
  function choose(ws, color, card) {
    const r = ws.role;
    if (color < 1 || color > COLOURS || card > 1) return 'Màu không hợp lệ.';
    if (card) {
      if (count(r, CARD) < 1) return 'Trong túi không có Thẻ Sắc Danh.';
      take(r, [[CARD, 1]]);
      r.nameColour = { color, until: Math.max(now(), r.nameColour?.until || 0) + CARD_MS };
      inventory.snapshot(ws);
    } else {
      if (!left(r)) return 'Sắc Danh đã hết hạn, hãy dùng Thẻ Sắc Danh.';
      r.nameColour.color = color;
    }
    save();
    return null;
  }
  function handle(ws, id, b) {
    if (id !== C) return false;
    if (!ws.ready) return true;
    const refused = choose(ws, b[0], b[1]);
    notice(ws, refused || 'Đã đổi màu tên trong khung chat.');
    state(ws, false);
    return true;
  }
  // Using the card opens the panel; it is spent there, once a colour is chosen.
  function use(ws, item) {
    if (item.id !== CARD) return false;
    state(ws, true);
    return true;
  }
  const login = ws => { if (left(ws.role)) state(ws, false); };
  const tick = ws => { if (ws.nameColoured && !left(ws.role)) { state(ws, false); notice(ws, 'Thẻ Sắc Danh đã hết hạn.'); } };
  return { handle, use, login, tick };
};
module.exports.packets = { sizes: { [C]: 2 } };
module.exports.tint = tint;
