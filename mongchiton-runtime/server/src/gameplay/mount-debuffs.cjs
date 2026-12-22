// The fighting mount's skills 54017-54027 (skilltip.json: "Khi chiến đấu làm đối thủ: giảm lực công / phòng /
// bạo kích / né tránh / tốc độ di chuyển / tốc độ tấn công, trúng độc, mất NL, mất TL, bị định thân, bị đánh lui").
// They ride a skill or mount blow of the owner that hurt its target, while the mount is out as thú trợ chiến.
// The client gives no numbers: chance, cooldown, duration and strength are LOCAL (mount-rules.json fightDebuffs).
// Monsters have no crit, dodge, nội lực or thể lực, so 54019, 54020, 54024 and 54025 only work on players.
const { fightDebuffs: rules } = require('../../data/mount-rules.json');
const icons = new Map(require('../../data/mount-skills.json').map(d => [d.id, d]));
const PLAYERS_ONLY = new Set(['crit', 'dodge', 'mp', 'pp']);
const ID = Object.fromEntries(Object.entries(rules.skills).map(([id, s]) => [s.effect, Number(id)]));

// The factor a debuffed stat keeps: 1 without the effect.
const kept = (has, effect) => (has(ID[effect]) ? 1 - rules.skills[ID[effect]].cut : 1);

module.exports = function mountDebuffs({ effects, stats, drain, knock, random = Math.random, now = Date.now }) {
  // `target` is a monster actor or pvp.cjs target(): { entity, player? }. The caller made sure it survived.
  function land(ws, target) {
    const s = ws.role.mounts, m = s?.list?.find(m => m.id === s.fightId);
    if (!m?.skills?.length || !target?.entity) return;
    const ready = ws.mountDebuffAt ||= {};
    for (const id of m.skills) {
      const rule = rules.skills[id];
      if (!rule || (PLAYERS_ONLY.has(rule.effect) && !target.player) || (ready[id] || 0) > now()) continue;
      if (random() >= rules.chance + rules.chancePerGrade * (m.grade || 1)) continue;
      ready[id] = now() + (rule.cooldownMs || rules.cooldownMs);
      if (rule.effect === 'knock') { for (let i = 0; i < rule.tiles; i++) if (!knock(ws.role, target.entity)) break; continue; }
      if (rule.effect === 'mp' || rule.effect === 'pp') { drain(target.player, rule.effect, rule.share); continue; }
      const d = icons.get(id);
      effects.apply(target.entity, { id, icon: d.icon, name: d.name, desc: rule.text, duration: rule.durationMs || rules.durationMs,
        status: rule.effect === 'stun' ? 1 : 0, sourceId: ws.role.id,
        ...(rule.effect === 'poison' ? { tickMs: 1000, dps: Math.max(1, Math.floor(stats(ws.role).atk * rule.share)) } : {}) });
    }
  }
  return { land };
};
module.exports.ID = ID;
module.exports.kept = kept;
module.exports.rules = rules;
