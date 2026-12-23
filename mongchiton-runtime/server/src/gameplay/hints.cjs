// Small hints the client can show, each sent on the real event behind it.
//   S 593 i16 bag slot: "Bạn nhận được trang bị tốt hơn", with a button that wears it
//   S 594 (empty): how to pick up what lies on the ground, at a new character's first drop
//   S 601 (empty): rewards of the cross-server arena wait to be taken; the button opens them
//   S 815 u32 id: the light on a character that stands up again
//   S 972 u8 kind, str name: "Hoạt động đã mở!"; kind 4 is Hoa Sơn Luận Kiếm, a click opens its window
// role.pickTip marks the pick-up tip as shown; the rest lives on the socket. The packets of this family that have no
// event on this server are listed in docs/PROTOCOL-HINTS.md.
const upgrade = require('./equip-upgrade.cjs'), { compute } = require('./combat-power.cjs'), { fits } = require('./inventory.cjs');
const { schedule } = require('./huashan.cjs'), { minLevel } = require('../../data/huashan.json');
const S = { better: 593, pick: 594, arena: 601, revived: 815, opened: 972 };
const HOA_SON = 4, SCAN_MS = 1000, NEW_LEVEL = 20;   // NEW_LEVEL is LOCAL
const LAST_BASE = 12;                                // body positions 1-12 are the ordinary gear

const huashanOpen = t => { const d = new Date(t), m = d.getHours() * 60 + d.getMinutes(); return schedule.days.includes(d.getDay()) && m >= schedule.from && m < schedule.to; };

module.exports = function hints({ send, save, world, drops, defs = new Map(), currentHp = r => r.combat?.hp ?? 1, now = Date.now }) {
  // What one piece adds to the combat power, with its stars, lines and gems.
  function worth(it) {
    const d = defs.get(it.id), up = upgrade.bonuses({ inventory: { slots: [{ ...it, slot: d.position }] } });
    return compute({ level: 0 }, { atk: (d.attack || 0) + up.atk, def: (d.defence || 0) + up.def, hp: (d.hp || 0) + up.hp, mp: (d.mp || 0) + up.mp,
      pp: up.pp, crit: (d.crit || 0) + up.crit, dodge: (d.dodge || 0) + up.dodge });
  }
  const wearable = (it, r) => { const d = defs.get(it.id); return d?.kind === 2 && d.position >= 1 && d.position <= LAST_BASE && fits(d, r); };
  // Pieces already seen on this socket never come up again; sorting the bag copies the items, hence the key.
  function better(ws, silent) {
    const r = ws.role, slots = r.inventory?.slots || [], seen = ws.gearSeen ||= new Set(), objects = ws.gearObjects ||= new WeakSet(), found = [];
    for (const it of slots) {
      if (objects.has(it) || !wearable(it, r)) continue;
      const value = worth(it), key = it.id + ':' + value;
      objects.add(it);
      if (seen.has(key)) continue;
      seen.add(key);
      if (silent || it.slot < 100) continue;
      const worn = slots.find(o => o.slot === defs.get(it.id).position);
      if (value > (worn && defs.has(worn.id) ? worth(worn) : 0)) found.push({ it, value });
    }
    const best = found.sort((a, b) => b.value - a.value)[0];
    if (best) send(ws, S.better, w => w.i16(best.it.slot));
  }
  function arena(ws) {
    const a = ws.role.arena, p = a?.pending;
    if (a?.bag?.length || (p && (p.exp > 0 || p.prestige > 0 || p.copper > 0 || p.zhenqi > 0))) send(ws, S.arena, () => {});
  }
  function login(ws) {
    if (ws.hinted) return;
    ws.hinted = true;
    better(ws, true); arena(ws);
  }
  function killed(ws) {
    const r = ws.role;
    if (r.pickTip || (r.level || 1) > NEW_LEVEL) return;
    const place = ws.entity?.place ?? r.scene;
    if (![...drops.items.values()].some(item => item.place === place && item.owners.has(r.id))) return;
    r.pickTip = true; save();
    send(ws, S.pick, () => {});
  }
  function tick(ws) {
    const dead = currentHp(ws.role) <= 0;
    if (ws.wasDead && !dead && ws.entity) for (const peer of world.observers(ws.entity)) send(peer, S.revived, w => w.u32(ws.role.id));
    ws.wasDead = dead;
    const t = now();
    if (!ws.hinted || t < (ws.hintAt || 0)) return;   // login() notes what the bag holds first
    ws.hintAt = t + SCAN_MS;
    better(ws, false);
    const open = (ws.role.level || 1) >= minLevel && huashanOpen(t);
    if (open && !ws.huashanTold) send(ws, S.opened, w => w.u8(HOA_SON).str('Hoa Sơn Luận Kiếm'));
    ws.huashanTold = open;
  }
  return { login, killed, tick };
};
module.exports.packets = { sizes: {} };
