// The fighting side of the Công pháp pages of client build 29ee050459b0: Thần Chiếu Kinh's area blow, the six swords of
// Lục Mạch, Kiếm Thể Ấn, the two cleansing skills, and what the books do on a blow by themselves (Cửu Âm Thần Trảo,
// Hổ Hạc Song Hình, Bắc Minh's drain, Cửu Dương Thiên Tôn, Phần Thiên Nộ Khí, Du Long, Tẩy Tủy Hóa Nguyên Kình).
// gameplay.cjs asks `factor` before a blow and calls `landed` after one that left the target alive. Numbers:
// data/kungfu/combat.json. Without a learned book every function here is a quick no.
const rules = require('../../../data/kungfu/combat.json');
const { NEWER } = require('../../client-build.cjs');

const SWORDS = rules.swords.skills, SILENCE = SWORDS[2], WEAK = SWORDS[4], SLOW = SWORDS[5], SEAL = rules.seal.skill, GUARD = rules.rage.skill;
const BLINDS = [SWORDS[0], rules.rage.blind.effect];
const SKILLS = [rules.chieu.skill, ...SWORDS, SEAL, GUARD, ...Object.keys(rules.cleanse).map(Number)];
const HARM = new Set([...SWORDS, SEAL, rules.rage.blind.effect, rules.thienTon.effect, rules.hoaNguyen.effect]);
const page = key => require('./index.cjs').PAGES[key];
const active = (r, id, now = Date.now()) => { const e = r?.combat?.effects?.[id]; return e && e.until > now ? e : null; };

// Levels every võ công of the role is missing right now (skill-stats.cjs).
function levelCut(r, now = Date.now()) {
  if (!NEWER || !r?.combat?.effects) return 0;
  const ton = active(r, rules.thienTon.effect, now), kinh = active(r, rules.hoaNguyen.effect, now);
  return (ton ? Math.min(ton.cutMax, ton.cutPerSec * Math.floor((ton.duration - (ton.until - now)) / 1000)) : 0) + (kinh ? kinh.cut : 0);
}
// The share of its speed, or of its attack / defence / crit / dodge, a role keeps (`has`: an effect id is on).
const slowed = r => (active(r, SLOW) ? rules.swords.cut : 1);
const kept = (has, stat) => (['atk', 'def', 'crit', 'dodge'].includes(stat) && has(WEAK) ? rules.swords.cut : 1);

// deps: effects, stats(r), currentHp(r), mana(ws), resources(ws), notice, define(id) -> skill definition, cleanse(entity, n), isBoss(d),
// show(ws, def, cooldown) draws a self cast, changed(ws, key) refreshes an open page.
function create({ effects, stats, currentHp, mana, resources = () => {}, notice = () => {}, define = () => undefined, cleanse = () => {}, isBoss = () => false,
  show = () => {}, changed = () => {}, save = () => {}, random = () => Math.random(), now = Date.now }) {
  const roll = pct => pct > 0 && random() * 100 < pct;
  // One use of a timed proc: true when it is off cooldown, and starts it.
  const ready = (r, key, ms) => { const at = (r.combat.procs ||= {})[key] || 0; if (now() < at) return false; r.combat.procs[key] = now() + ms; return true; };
  const put = (entity, id, name, desc, duration, status, by, extra = {}) => effects.apply(entity, { id, icon: define(id)?.icon || 0, name, desc, duration, status, sourceId: by?.id, ...extra });

  // What multiplies the damage of this blow.
  function factor(ws, d, skill) {
    const r = ws.role;
    let n = 1;
    if (skill === rules.chieu.skill) n *= rules.chieu.factor + rules.chieu.perTier * (page('ck')?.tier(r) || 0);
    else if (SWORDS.includes(skill)) n *= rules.swords.factor * (skill === SWORDS[3] ? rules.swords.double : 1);
    if (!d.player || !r.books) return n;
    n *= 1 + (page('nh')?.pkPct(r) || 0) / 100;
    const claw = page('ca')?.claw(r);
    if (claw && now() >= (r.combat.procs?.claw || 0) && roll(claw.chance) && ready(r, 'claw', claw.cooldown)) { n *= claw.factor; notice(ws, 'Cửu Âm Thần Trảo!'); }
    return n;
  }
  function sword(ws, d, skill) {
    const r = ws.role, def = define(skill), ms = rules.swords.ms, at = SWORDS.indexOf(skill), name = def?.name || '';
    if (at === 3) return;                                                            // Trung Xung: only the doubled damage
    if (at === 1) { if (d.player) put(d.entity, skill, name, 'Mỗi giây mất 3% sinh lực.', ms, 0, r, { tickMs: 1000, dps: Math.max(1, Math.floor(currentHp(d.player.role) * rules.swords.bleedPct / 100)) }); return; }
    if (at === 4) return put(d.entity, skill, name, 'Giảm 50% tấn công, phòng thủ, bạo kích, né tránh.', ms, 0, r);
    if (!d.player) return put(d.entity, skill, name, 'Bị khống chế.', ms, 1, r);
    if (at === 0) put(d.entity, skill, name, 'Loạn phương hướng, đánh dễ trượt.', ms, 5, r);
    if (at === 2) put(d.entity, skill, name, 'Đóng băng võ công, không thể tấn công.', ms, 0, r);
    if (at === 5) put(d.entity, skill, name, 'Giảm 50% tốc độ tấn công và di chuyển.', ms, 0, r);
  }
  // After a blow that hurt its target and left it alive. `d` is a monster actor or pvp.cjs target().
  function landed(ws, d, skill) {
    const r = ws.role;
    if (SWORDS.includes(skill)) sword(ws, d, skill);
    if (!r.books) return;
    const share = page('bm')?.draining(r) || 0;
    if (share > 0) {
      const max = stats(r).mp;
      if (d.player) { const v = d.player.role, n = Math.min(mana(d.player), Math.ceil(stats(v).mp * share)); if (n > 0) { v.combat.mp = mana(d.player) - n; r.combat.mp = Math.min(max, mana(ws) + n); resources(d.player); resources(ws); } }
      else if (!isBoss(d) && mana(ws) < max) { r.combat.mp = Math.min(max, mana(ws) + Math.ceil(max * share)); resources(ws); }
    }
    if (r.books.ttk?.x?.[rules.duLong.item] && now() >= (r.combat.procs?.duLong || 0) && roll(rules.duLong.chancePct) && ready(r, 'duLong', rules.duLong.cooldownMs))
      put(ws.entity, rules.duLong.item, 'Du Long Hộ Thể', 'Miễn dịch mọi sát thương, mỗi giây hồi 5% sinh lực.', rules.duLong.ms, 0, r, { tickMs: 1000, healPct: rules.duLong.healPct });
    if (!d.player) return;
    if (effects.has(d.entity, GUARD)) put(ws.entity, SILENCE, 'Phần Thiên Phòng Thủ', 'Bị phản đòn, không thể tấn công.', rules.rage.guard.disarmMs, 0, d.player.role);
    const ton = page('jy')?.thienTon(r);
    if (ton && now() >= (r.combat.procs?.thienTon || 0) && roll(ton.rate) && ready(r, 'thienTon', ton.cdMs)) {
      put(d.entity, rules.thienTon.effect, 'Cửu Dương Thiên Tôn', `Mỗi giây giảm ${ton.cutPerSec} tầng mọi võ công.`, ton.ms, 0, r, { cutPerSec: ton.cutPerSec, cutMax: ton.cutPerSec * Math.ceil(ton.ms / 1000) });
    }
    const worn = page('ttk')?.hoaNguyen?.(r), kinh = worn && rules.hoaNguyen.items[worn];
    if (kinh && now() >= (r.combat.procs?.hoaNguyen || 0) && roll(kinh.chancePct) && ready(r, 'hoaNguyen', kinh.cooldownMs)) {
      put(d.entity, rules.hoaNguyen.effect, 'Tẩy Tủy Hóa Nguyên Kình', `Giảm ${kinh.cut} tầng mọi võ công.`, kinh.ms, 0, r, { cut: kinh.cut });
    }
    if (r.books.ttk?.x?.[rules.rage.blind.effect]) rage(ws, d);
  }
  // Phần Thiên Nộ Khí: one blow in five on a player stores a rage, four at most; a full store guards, one alone blinds.
  function rage(ws, d) {
    const r = ws.role, b = r.books.ttk, p = rules.rage, had = b.no | 0;
    if (had < p.max && roll(p.chancePct)) b.no = had + 1;
    if ((b.no | 0) >= p.max && ready(r, 'guard', p.guard.cooldownMs)) {
      b.no = 0; put(ws.entity, GUARD, 'Phần Thiên Phòng Thủ', 'Miễn dịch sát thương theo % sinh lực; kẻ tấn công không thể đánh trong 2 giây.', p.guard.ms, 0, r);
    } else if (b.no > 0 && now() >= (r.combat.procs?.blind || 0) && ready(r, 'blind', p.blind.cooldownMs)) {
      b.no--; put(d.entity, p.blind.effect, 'Phần Thiên Tấn Công', 'Bị che tầm nhìn, không khóa được mục tiêu.', p.blind.ms, 5, r);
    }
    if ((b.no | 0) !== had) { save(); page('ttk') && changed(ws, 'ttk'); }
  }
  // Kiếm Thể Ấn has no damage: a refusal text for a wrong target, or '' .
  const refuses = (skill, d) => (skill === SEAL && !d.player ? 'Kiếm Thể Ấn chỉ dùng lên người chơi.' : '');
  function seal(ws, d) { put(d.entity, SEAL, 'Kiếm Thể Ấn', 'Bị phong ấn trong Hiên Viên Kiếm.', rules.seal.ms, 1, ws.role); }
  // The two skills that clear bad effects of the caster. True when `skill` is one of them.
  function cast(ws, skill) {
    const n = rules.cleanse[skill], r = ws.role, def = n && define(skill);
    if (!def) return false;
    if (!r.known?.[skill] || now() < (r.combat.cooldowns?.[skill] || 0)) return true;
    (r.combat.cooldowns ||= {})[skill] = now() + def.cdOwn;
    cleanse(ws.entity, n); show(ws, def, def.cdOwn); save();
    return true;
  }
  // Every sword waits when one is drawn: the ones to put on cooldown besides `skill`.
  const shared = (r, skill) => (SWORDS.includes(skill) ? SWORDS.filter(id => id !== skill && r.known?.[id]) : []);
  // May the entity attack / cast (a frozen võ công), and does it see its target?
  const silenced = entity => effects.has(entity, SILENCE);
  const blind = entity => BLINDS.some(id => effects.has(entity, id));
  const immune = entity => effects.has(entity, rules.duLong.item);
  const guarded = entity => effects.has(entity, GUARD);
  return { factor, landed, refuses, seal, cast, shared, silenced, blind, immune, guarded };
}
module.exports = { create, rules, SKILLS, SWORDS, SEAL, SELF: 80200301, HARM, levelCut, slowed, kept };
