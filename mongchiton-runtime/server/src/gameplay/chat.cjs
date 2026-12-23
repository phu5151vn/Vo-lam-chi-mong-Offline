// Text chat, decoded from the original client (build 7c1bebf98598: chunk-QZICKGDA.js, ids and channel
// numbers in chunk-NS4DOI7Q.js; main.js sends channels 0 and 1 itself).
//   C 4    u8 channel, str text                    channels 0 Thường (nearby) and 1 Thế giới
//   C 390  u8 channel, str targetName, str text    channels 2 Mật, 3 Nhóm, 4 Bang, 6 Loa
//   S 108  u8 channel, u32 fromId, str fromName, str text
//   S 400  u8 channel, u8 flags, u32 fromId, str fromName, u32 toId, str toName, str text
// A whisper needs S400, the only one carrying the target: both ends draw the same line ("Bạn > X" on
// the sender's side). Nearby chat stays inside one world place, so a private dungeon copy does not hear
// the shared scene; Thế giới and Loa reach the whole server. Loa costs one Loa Nhỏ (item 1012), level 50.
const CHANNEL = { Near: 0, World: 1, Whisper: 2, Team: 3, Guild: 4, Horn: 6 };
const { tint } = require('./name-colour.cjs');   // Thẻ Sắc Danh: bits 3-6 of the S400 flags, `u8 gm, u8 tint` after the S108 text
const HORN_ITEM = 1012, HORN_LEVEL = 50, MAX_TEXT = 300;

module.exports = function createChat({ send, clients, save, inventory, team, guild, muted = () => false, met = () => {}, command = () => false }) {
  const notice = (ws, text) => send(ws, 112, w => w.u8(1).str(text));
  const place = ws => ws.entity?.place ?? ws.role?.scene;
  const online = () => [...clients].filter(p => p.ready && p.role);
  const byName = name => online().find(p => p.role.name === name);

  // Everyone on a channel, the sender included. Shared with voice.cjs so voice clips and text agree.
  // null: the sender is not in a team / guild.
  function audience(ws, channel) {
    const id = ws.role.id;
    let list = [];
    if (channel === CHANNEL.World || channel === CHANNEL.Horn) list = online();
    else if (channel === CHANNEL.Team || channel === CHANNEL.Guild) {
      const ids = channel === CHANNEL.Team ? team(id) : guild(id);
      if (!ids.length) return null;
      list = online().filter(p => ids.includes(p.role.id));
    } else if (channel === CHANNEL.Near) list = online().filter(p => p.role.scene === ws.role.scene && place(p) === place(ws));
    return list.filter(p => p === ws || !muted(p.role, id));
  }

  function whisper(ws, name, text) {
    const r = ws.role, to = byName(name);
    if (!name) return notice(ws, "Hãy chọn người nhận tin nhắn mật.");
    if (to === ws) return notice(ws, "Không thể nhắn mật cho chính mình.");
    // A sender on the target's blacklist gets the same answer as for someone offline.
    if (!to || muted(to.role, r.id)) return notice(ws, `${name} không trực tuyến.`);
    for (const peer of [ws, to])
      send(peer, 400, w => w.u8(CHANNEL.Whisper).u8(tint(r) << 3).u32(r.id).str(r.name).u32(to.role.id).str(to.role.name).str(text));
    met(r, to.role);
  }

  function say(ws, channel, target, text) {
    const r = ws.role;
    text = [...text].slice(0, MAX_TEXT).join("");
    if (!ws.ready || !text.trim()) return;
    if (channel === CHANNEL.Whisper) return whisper(ws, target.normalize("NFC").trim(), text);
    if (!Object.values(CHANNEL).includes(channel)) return;
    // Typed commands (LOCAL; the build has no packet for a duel invite). "/" is the client's own whisper prefix.
    if (text.startsWith("@") && [CHANNEL.Near, CHANNEL.World].includes(channel) && command(ws, text.normalize("NFC").trim())) return;
    const list = audience(ws, channel);
    if (!list) return notice(ws, channel === CHANNEL.Team ? "Bạn chưa có tổ đội." : "Bạn chưa gia nhập bang hội.");
    if (channel === CHANNEL.Horn) {
      if ((r.level || 1) < HORN_LEVEL) return notice(ws, `Cần đạt cấp ${HORN_LEVEL} mới dùng được Loa Nhỏ.`);
      const horn = (r.inventory?.slots || []).find(it => it.id === HORN_ITEM && it.slot >= 100 && it.count > 0);
      if (!horn || !inventory.take(r, [{ slot: horn.slot, id: HORN_ITEM, count: 1 }]))
        return notice(ws, "Trong túi không có Loa Nhỏ.");
      inventory.snapshot(ws);
      save();
    }
    const colour = tint(r);
    for (const peer of list) send(peer, 108, w => { w.u8(channel).u32(r.id).str(r.name).str(text); if (colour) w.u8(0).u8(colour); });
  }

  function handle(ws, id, b) {
    if (id !== 4 && id !== 390) return false;
    let p = 1;
    const str = () => {
      if (p + 2 > b.length || p + 2 + b.readUInt16BE(p) > b.length) throw Error("chat length");
      const n = b.readUInt16BE(p), v = b.toString("utf8", p + 2, p + 2 + n);
      p += 2 + n;
      return v;
    };
    if (!b.length) throw Error("chat length");
    const target = id === 390 ? str() : "", text = str();
    if (p !== b.length) throw Error("chat length");
    say(ws, b[0], target, text);
    return true;
  }
  return { handle, audience, byName };
};
module.exports.CHANNEL = CHANNEL;
