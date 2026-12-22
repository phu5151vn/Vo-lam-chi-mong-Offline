// Crit, dodge and blindness for one blow. LOCAL formula and numbers: data/combat-rules.json.
const rules = require("../../data/combat-rules.json");
const chance = (rating, level, r) => rating > 0 ? Math.min(r.max, rating / (rating + r.base + r.perLevel * Math.max(1, level || 1))) : 0;
const critChance = (crit, foeLevel) => chance(crit, foeLevel, rules.crit);
const dodgeChance = (dodge, foeLevel) => chance(dodge, foeLevel, rules.dodge);
// `crit` and `level` are the attacker's, `dodge` and `foeLevel` the victim's. No rating draws no random
// number, so a blow without crit, dodge or blindness is exactly what it was.
function hitRoll({ crit = 0, level = 1, dodge = 0, foeLevel = 1, blind = false }, random = Math.random) {
  if (blind && random() < rules.blindMiss) return { miss: true, crit: false, multiplier: 0 };
  const avoid = dodgeChance(dodge, level), burst = critChance(crit, foeLevel);
  if (avoid > 0 && random() < avoid) return { miss: true, crit: false, multiplier: 0 };
  if (burst > 0 && random() < burst) return { miss: false, crit: true, multiplier: rules.crit.multiplier };
  return { miss: false, crit: false, multiplier: 1 };
}
module.exports = { hitRoll, critChance, dodgeChance, rules };
