// Đổi tên nhân vật: NPC Thu Hương (Tương Dương, function 1007) opens the client's rename dialog
// (main.js bagpass module, chunk-XLMYXBDA `S`) without a packet.
//   C 2245 Rename      str newName, u8 keepOld
//   S 2262 EntityName  u32 roleId, str name   (to self: updates the name and closes the dialog;
//                                              to observers: renames the character above its head)
// Failures are S112 notices; the dialog stays open so the player can try another name.
// Sourced: the dialog title "更名卡" (rename card, item 722151 Thẻ Đổi Tên), its note "after a successful
// rename, wait 24 hours before renaming again", and the "keep the old name" option.
// LOCAL rules: one Thẻ Đổi Tên per rename, names 2-12 letters/digits/spaces like character creation
// limits allow, names unique across characters, and "keep" reserves the old name for this character
// (only one reserved name per character; a new keep replaces it).
const { reader } = require('./economy-wire.cjs');
const CARD = 722151; // Thẻ Đổi Tên
const COOLDOWN = 24 * 3600 * 1000;
const NAME = /^[\p{L}\p{N} ]{2,12}$/u;

module.exports = function rename({ send, save, roles, world, inventory, now = Date.now }) {
  const notice = (ws, text) => send(ws, 112, w => w.u8(1).str(text));
  const key = s => String(s || '').normalize('NFC').trim().toLowerCase();
  function taken(name, self) {
    const k = key(name);
    return roles().some(a => a !== self && (key(a.name) === k || key(a.reservedName) === k));
  }
  function handle(ws, id, b) {
    if (id !== 2245) return false;
    const q = reader(b, 0, 'rename');
    const name = q.str().replace(/^\[\d+\]/, '').trim().replace(/\s+/g, ' '), keep = q.u8() === 1;
    q.end();
    const r = ws.role;
    if (!ws.ready || !r) return true;
    if (!NAME.test(name)) return notice(ws, 'Tên mới phải có 2–12 ký tự chữ, số hoặc khoảng trắng.'), true;
    if (key(name) === key(r.name)) return notice(ws, 'Tên mới trùng với tên hiện tại.'), true;
    const wait = (r.renamedAt || 0) + COOLDOWN - now();
    if (wait > 0) return notice(ws, `Vừa đổi tên, hãy đợi thêm ${Math.ceil(wait / 3600000)} giờ nữa.`), true;
    if (taken(name, r)) return notice(ws, 'Tên này đã có người sử dụng.'), true;
    const card = (r.inventory?.slots || []).find(it => it.id === CARD && it.slot >= 100 && it.count > 0);
    if (!card || !inventory.take(r, [{ slot: card.slot, id: CARD, count: 1 }]))
      return notice(ws, 'Cần 1 Thẻ Đổi Tên trong túi để đổi tên.'), true;
    const old = r.name;
    if (keep) r.reservedName = old; else if (key(r.reservedName) === key(name)) delete r.reservedName;
    r.name = name;
    r.renamedAt = now();
    save();
    inventory.snapshot(ws);
    const peers = new Set(ws.entity ? world.observers(ws.entity) : []);
    peers.add(ws);
    for (const peer of peers) send(peer, 2262, w => w.u32(r.id).str(name));
    notice(ws, `Đã đổi tên thành ${name}.`);
    return true;
  }
  return { handle, taken };
};
