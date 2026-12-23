// Hộ Thân Phù (amulet) and Xá Lợi (relics). The "Bùa hộ thân" panel, opened from the Thiên Trúc
// Tăng NPC (function 20 = make/upgrade, function 21 = Thần Long refine).
//
// Wire layout read out of the original client, build 7c1bebf98598: the `{name:"amulet"}` store in
// src/main.js sends every request on packet 1090 (0x442) with a leading u8 op, and the four reply
// readers (`n`/`_`/`s`/`c`) live in src/chunk-JTNDPBHK.js. See docs/PROTOCOL-HO-PHU.md.
//
// Balance data is resolved-data/client-data/amulet.json (ids, grades, luckStoneMax/Percent,
// thanLongAppend). That table carries NO costs, rates, capacities or stats, so those are LOCAL
// rules in server/data/amulet-rules.json, flagged the same way the EXP/respawn curves are.
const data = require("../../../resolved-data/client-data/amulet.json");
const rules = require("../../data/amulet-rules.json");

// amulets (grade 1-5) + special (grade 6-8) are the eight Hộ Thân Phù grades; relics the ten Xá Lợi.
const AMULETS = [...(data.amulets || []), ...(data.special || [])].slice().sort((a, b) => a.grade - b.grade);
const RELICS = (data.relics || []).slice().sort((a, b) => a.grade - b.grade);
const SKILLS = data.skills || [];
const AMULET_IDS = new Map(AMULETS.map((a) => [a.id, a.grade]));
const RELIC_IDS = new Map(RELICS.map((r) => [r.id, r.grade]));
const AMULET_BY_GRADE = new Map(AMULETS.map((a) => [a.grade, a.id]));
const RELIC_BY_GRADE = new Map(RELICS.map((r) => [r.grade, r.id]));
const MAX_GRADE = AMULETS.length ? AMULETS[AMULETS.length - 1].grade : 8; // 8
const LUCK_PCT = data.luckStonePercent || 3;
const LUCK_MAX = Math.min(9, data.luckStoneMax || 9);
const THANLONG_APPEND = data.thanLongAppend || 15;
const THANLONG_LEGEND = data.thanLongLegendAppend || 20;
const MAT = rules.materials;

// Client opcodes. C = client -> server, S = server -> client.
const C_REQ = 1090; // 0x442, u8 op + body
const S_INLAY = 1091; // 0x443 (reader n)
const S_QUERY = 1092; // 0x444 (reader _)
const S_RESULT = 1093; // 0x445 (reader s)
const S_PROGRESS = 1094; // 0x446 (reader c)

// op discriminators on C_REQ, and the `kind` byte of ops 4/5.
const OP = { QUERY: 1, EMBED: 2, REMOVE: 3, PLACE: 4, PERFORM: 5 };
const KIND = { AMULET: 1, RELIC: 2, RESET: 3, THANLONG: 4 };
// Local: a short progress animation so the client's bar has something to show before the result.
const PROGRESS_MS = 300;
// ShenLongFuLianZiPanel: the frame takes a Thánh Long Phù and shows the Thần Long Phù it becomes.
const THANH_LONG = 113501, THAN_LONG = 113601, THANH_LONG_GRADE = AMULET_IDS.get(THANH_LONG);

// The item definitions the catalog lacks. The ids and grades are real (amulet.json); the client
// capture shipped no name string for them (item-assets.json has only grade/position/kind), so the
// name is built from the grade and the table's own terms "Hộ Thân Phù" / "Xá Lợi Tử" and marked
// local, the same convention the other local defs use. inventory.cjs splices these into its catalog.
const items = [
  // Icons the client capture ships no string for: a "Phù" talisman small/big icon (2245/2271, as
  // Tinh Phù) for the amulet, the Tụ Linh Châu bead (3932/3954) for the Xá Lợi; both files present.
  ...AMULETS.map((a) => ({
    id: a.id, name: `Hộ Thân Phù cấp ${a.grade} (local)`, kind: 2, position: 13,
    stack: 1, grade: a.grade, limitGrade: 0, icon: 2245, iconBig: 2271, flags: 0,
  })),
  ...RELICS.map((r) => ({
    id: r.id, name: `Xá Lợi Tử cấp ${r.grade} (local)`, kind: 23, position: 0,
    stack: 1, grade: r.grade, limitGrade: 0, icon: 3932, iconBig: 3954, flags: 0,
  })),
];

// A Hộ Thân Phù is a normal item: it is worn in slot 13 and refined from the bag, which is the only
// place the client's panel can pick it from. Its Xá Lợi, luck and legend live on that item as
// `it.amulet`. `role.amulet` is the older character-wide state; it counts only with no amulet worn.
const WORN = 13;
const wornAmulet = (r) => (r.inventory?.slots || []).find((it) => it.slot === WORN && AMULET_IDS.has(it.id));
// The state of one amulet item. The grade is the item id, whichever side changed last.
function itemState(it) {
  const a = it.amulet ||= { grade: AMULET_IDS.get(it.id), legend: false, luck: 0, relics: [] };
  if (AMULET_IDS.has(it.id) && a.grade !== a.was) {
    if (a.was === undefined) a.grade = AMULET_IDS.get(it.id);
    else it.id = AMULET_BY_GRADE.get(Math.max(1, Math.min(MAX_GRADE, a.grade | 0)));
  }
  clean(a);
  a.grade = a.was = AMULET_IDS.get(it.id);
  return a;
}
// Levels every võ công gets from a Thần Long Phù: 15, moved between 10 and 20 by washing (shenbing.cjs).
const washLevel = (it) => it?.amulet?.level || THANLONG_APPEND;
function init(r) {
  const it = wornAmulet(r);
  if (it) return itemState(it);
  r.amulet ||= { grade: 0, legend: false, luck: 0, relics: [] };
  return clean(r.amulet);
}
function clean(a) {
  a.grade = Math.max(0, Math.min(MAX_GRADE, a.grade | 0));
  a.legend = !!a.legend && a.grade >= MAX_GRADE;
  a.luck = Math.max(0, a.luck | 0);
  if (!Array.isArray(a.relics)) a.relics = [];
  // Keep only well-formed embedded relics the table still knows.
  a.relics = a.relics
    .filter((x) => x && RELIC_IDS.has(x.id) && SKILLS.some((s) => s.id === x.skill))
    .slice(0, 5)
    .map((x) => ({ id: x.id, skill: x.skill, level: Math.max(1, x.level | 0) }));
  return a;
}

const capacity = (grade) => rules.capacity[grade] || 0;
const skillName = (id) => SKILLS.find((s) => s.id === id)?.name || "";
const randomSkill = (random) => SKILLS[Math.floor(random() * SKILLS.length)]?.id || (SKILLS[0]?.id | 0);

// [atk,def,crit,dodge,hp,mp,pp], the shape gameplay.cjs folds alongside meridian.add. All numbers
// are LOCAL (amulet-rules.json); amulet.json carries none. The legend line is the one captured one.
function add(r) {
  const a = init(r);
  const out = [0, 0, 0, 0, 0, 0, 0];
  if (a.grade <= 0) return out;
  const g = rules.stat.perGrade;
  // A worn amulet already brings its own item stats (inventory.bonuses); only its Xá Lợi are added here.
  const base = wornAmulet(r) ? out.slice() : [g.atk, g.def, g.crit, g.dodge, g.hp, g.mp, g.pp].map((v) => v * a.grade);
  for (let i = 0; i < 7; i++) out[i] += base[i] | 0;
  const rp = rules.stat.relicPerLevel;
  for (const relic of a.relics) {
    const v = [rp.atk, rp.def, rp.crit, rp.dodge, rp.hp, rp.mp, rp.pp];
    for (let i = 0; i < 7; i++) out[i] += (v[i] | 0) * relic.level;
  }
  if (a.legend) {
    const l = rules.stat.legend;
    out[0] += l.atk; out[1] += l.def; out[2] += l.crit; out[3] += l.dodge; out[4] += l.hp;
  }
  return out;
}

// All võ công +N levels the amulet grants (thanLongAppend at grade 8, thanLongLegendAppend once
// legendary) plus each embedded relic's own skill at +level. A skill-level map, exposed for any
// consumer; the stat vector above is what the character sheet uses today.
// The client's item tip promises "+15 tầng mọi võ công" on 113601 and +35 on 113701 (thanLongAppend,
// plus thanLongLegendAppend); a character-wide amulet keeps the older grade-8 rule.
function allSkills(r, a) {
  const it = wornAmulet(r);
  if (it) return it.id === THAN_LONG ? washLevel(it) : it.id === 113701 ? washLevel(it) + THANLONG_LEGEND : 0;
  return a.legend ? THANLONG_LEGEND : a.grade >= MAX_GRADE ? THANLONG_APPEND : 0;
}
// The same for one skill, for combat/skill-stats.cjs (called for every skill level read).
function skillBonus(r, id) {
  if (!r.amulet && !wornAmulet(r)) return 0;
  const a = init(r);
  let n = SKILLS.some((s) => s.id === id) ? allSkills(r, a) : 0;
  for (const relic of a.relics) if (relic.skill === id) n += relic.level;
  return n;
}
function skillLevels(r) {
  const a = init(r);
  const out = {};
  const all = allSkills(r, a);
  if (all > 0) for (const s of SKILLS) out[s.id] = (out[s.id] || 0) + all;
  for (const relic of a.relics) out[relic.skill] = (out[relic.skill] || 0) + relic.level;
  return out;
}

// The amulet block of an item record (record flag 2, chunk-LTSCT4IL `I`): i32 skill, u8 level,
// u8 n, n x {i32 id, i32 skill, u8 level}. null when the item has none.
function record(it) {
  if (RELIC_IDS.has(it.id)) return it.amuletSkill ? { skill: it.amuletSkill, level: RELIC_IDS.get(it.id), relics: [] } : null;
  if (!AMULET_IDS.has(it.id) || !it.amulet?.relics?.length) return null;
  return { skill: 0, level: 0, relics: it.amulet.relics };
}

module.exports = function createAmulet({ send, save, inventory, onChange = () => {}, random = Math.random }) {
  const notice = (ws, text) => send(ws, 112, (w) => w.u8(1).str(text));
  const defs = () => require("./inventory.cjs").itemDefinitions;
  const nameOf = (id) => defs().find((d) => d.id === id)?.name || "vật phẩm";
  const bag = (r) => (r.inventory?.slots || []).filter((it) => (it.slot || 0) >= 100);
  // The amulet the panel means: the item in that slot, else whatever counts as worn.
  const itemAt = (r, id, slot) => (r.inventory?.slots || []).find((it) => it.slot === slot && it.id === id && AMULET_IDS.has(it.id));
  const at = (r, id, slot) => { const it = itemAt(r, id, slot); return it ? itemState(it) : init(r); };
  const slotOf = (r, slot) => bag(r).find((it) => it.slot === slot);
  const countOf = (r, id) => bag(r).reduce((n, it) => (it.id === id ? n + (it.count || 0) : 0 + n), 0);
  function takeItems(r, needs) {
    for (const [id, n] of needs) if (countOf(r, id) < n) return "Không đủ " + nameOf(id) + ".";
    for (const [id, n] of needs) {
      let left = n;
      for (const it of bag(r)) if (it.id === id && left > 0) { const t = Math.min(left, it.count || 0); it.count -= t; left -= t; }
    }
    if (r.inventory) r.inventory.slots = r.inventory.slots.filter((it) => it.count > 0);
    return null;
  }
  // A Xá Lợi item carries a per-instance võ công type in the original; this server has no
  // per-instance item attributes, so it keeps that one local field on the bag instance and assigns
  // it the first time the relic is handled. Flagged in docs/PROTOCOL-HO-PHU.md.
  function relicSkill(it) {
    if (!it.amuletSkill || !SKILLS.some((s) => s.id === it.amuletSkill)) it.amuletSkill = randomSkill(random);
    return it.amuletSkill;
  }

  function inlay(ws, slot = 0, id = 0) {
    const a = at(ws.role, id, slot);
    send(ws, S_INLAY, (w) => {
      w.i16(slot).u8(capacity(a.grade)).u8(a.relics.length);
      for (const relic of a.relics) w.i32(relic.id).i32(relic.skill).u8(Math.min(255, relic.level));
    });
  }
  function query(ws, kind, ok, info = {}) {
    send(ws, S_QUERY, (w) => {
      w.u8(kind).u8(ok ? 1 : 0);
      if (ok)
        w.i32(info.id | 0).i32(info.cost | 0).i32(info.need | 0)
          .i32(Math.round((info.rate || 0) * 100)).i32(info.next | 0).i16(info.slot | 0);
    });
  }
  function result(ws, kind, ok, slot = 0) {
    send(ws, S_PROGRESS, (w) => w.u8(kind).i32(PROGRESS_MS));
    send(ws, S_RESULT, (w) => w.u8(kind).u8(ok ? 1 : 0).i16(slot));
  }
  function changed(ws) { save(); inventory?.snapshot?.(ws); onChange(ws); }

  // Place-in-frame (op 4): previews the next operation and its cost/rate for the given kind.
  function place(ws, kind, id, slot) {
    const r = ws.role, a = at(r, id, slot), item = itemAt(r, id, slot);
    if (kind === KIND.AMULET || kind === KIND.THANLONG) {
      if (!AMULET_IDS.has(id)) return query(ws, kind, false);
      const grade = a.grade;
      if (kind === KIND.THANLONG && item)
        return query(ws, kind, id === THANH_LONG, { id, cost: 0, need: 0, rate: 100, next: THAN_LONG, slot });
      if (item && grade >= THANH_LONG_GRADE) return query(ws, kind, false);
      if (kind === KIND.THANLONG)
        return query(ws, kind, grade >= MAX_GRADE && !a.legend, { id, cost: 0, need: 0, rate: 100, next: id, slot });
      if (grade < 1 || grade >= MAX_GRADE) return query(ws, kind, false);
      const step = rules.amuletAdvance;
      return query(ws, kind, true, {
        id, cost: step.copper[grade] | 0, need: step.need[grade] | 0,
        rate: Math.min(100, (step.rate[grade] | 0) + a.luck), next: AMULET_BY_GRADE.get(grade + 1) | 0, slot,
      });
    }
    // Relic ops operate on a Xá Lợi item in the bag.
    const it = slotOf(r, slot);
    if (!it || it.id !== id || !RELIC_IDS.has(id)) return query(ws, kind, false);
    if (!it.amuletSkill) { relicSkill(it); save(); inventory?.snapshot?.(ws); }
    const grade = RELIC_IDS.get(id);
    if (kind === KIND.RESET)
      return query(ws, kind, true, { id, cost: rules.relicReset.copper, need: rules.relicReset.daTinhLuyen, rate: rules.relicReset.rate, next: id, slot });
    if (grade >= RELICS.length) return query(ws, kind, false);
    const step = rules.relicAdvance;
    return query(ws, kind, true, {
      id, cost: step.copper[grade] | 0, need: step.need[grade] | 0,
      rate: Math.min(100, step.rate[grade] | 0), next: RELIC_BY_GRADE.get(grade + 1) | 0, slot,
    });
  }

  function advanceAmulet(ws, id, slot) {
    const r = ws.role, item = itemAt(r, id, slot), a = item ? itemState(item) : init(r);
    if (a.grade < 1) return refuse(ws, KIND.AMULET, "Hãy đeo Hộ Thân Phù trước khi thăng cấp.");
    if (a.grade >= MAX_GRADE) return refuse(ws, KIND.AMULET, "Hộ Thân Phù đã đạt cấp cao nhất.");
    if (item && a.grade >= THANH_LONG_GRADE) return refuse(ws, KIND.AMULET, "Thánh Long Phù chỉ lên cấp được bằng Luyện Thần Long.");
    const step = rules.amuletAdvance, grade = a.grade;
    if ((r.copper || 0) < (step.copper[grade] | 0)) return refuse(ws, KIND.AMULET, "Không đủ đồng.");
    const err = takeItems(r, [[MAT.tuLinhChau, step.need[grade] | 0]]);
    if (err) return refuse(ws, KIND.AMULET, err);
    r.copper -= step.copper[grade] | 0;
    const rate = Math.min(100, (step.rate[grade] | 0) + a.luck);
    if (random() * 100 < rate) {
      a.grade = grade + 1; a.luck = 0;
      if (item) itemState(item);
      notice(ws, "Hộ Thân Phù thăng cấp thành " + a.grade + ".");
      result(ws, KIND.AMULET, true, item ? slot : 0);
    } else {
      a.luck = Math.min(step.luckCap, a.luck + step.luckGain);
      result(ws, KIND.AMULET, false, item ? slot : 0);
    }
    changed(ws);
  }
  function advanceRelic(ws, id, slot) {
    const r = ws.role, it = slotOf(r, slot);
    if (!it || it.id !== id || !RELIC_IDS.has(id)) return refuse(ws, KIND.RELIC, "Hãy bỏ Xá Lợi Tử vào.");
    const grade = RELIC_IDS.get(id);
    if (grade >= RELICS.length) return refuse(ws, KIND.RELIC, "Xá Lợi Tử đã đạt cấp cao nhất.");
    const step = rules.relicAdvance, skill = relicSkill(it);
    if ((r.copper || 0) < (step.copper[grade] | 0)) return refuse(ws, KIND.RELIC, "Không đủ đồng.");
    const err = takeItems(r, [[MAT.tuLinhChau, step.need[grade] | 0]]);
    if (err) return refuse(ws, KIND.RELIC, err);
    r.copper -= step.copper[grade] | 0;
    if (random() * 100 < (step.rate[grade] | 0)) {
      // Relics are stack:1, so the very item in the frame changes, võ công and slot kept.
      it.id = RELIC_BY_GRADE.get(grade + 1); it.amuletSkill = skill;
      notice(ws, "Xá Lợi Tử thăng cấp thành " + (grade + 1) + ".");
      result(ws, KIND.RELIC, true, slot);
    } else {
      result(ws, KIND.RELIC, false, slot); // a miss keeps the Xá Lợi; only the material is spent
    }
    changed(ws);
  }
  function resetRelic(ws, id, slot, luckStones) {
    const r = ws.role, it = slotOf(r, slot);
    if (!it || it.id !== id || !RELIC_IDS.has(id)) return refuse(ws, KIND.RESET, "Hãy bỏ Xá Lợi Tử vào.");
    const stones = Math.max(0, Math.min(LUCK_MAX, luckStones | 0));
    if ((r.copper || 0) < rules.relicReset.copper) return refuse(ws, KIND.RESET, "Không đủ đồng.");
    const needs = [[MAT.daTinhLuyen, rules.relicReset.daTinhLuyen]];
    if (stones > 0) needs.push([MAT.daMayMan, stones]);
    const err = takeItems(r, needs);
    if (err) return refuse(ws, KIND.RESET, err);
    r.copper -= rules.relicReset.copper;
    const rate = Math.min(100, rules.relicReset.rate + stones * LUCK_PCT);
    if (random() * 100 < rate) {
      let next = relicSkill(it), guard = 0;
      while (next === it.amuletSkill && SKILLS.length > 1 && guard++ < 20) next = randomSkill(random);
      it.amuletSkill = next;
      notice(ws, "Tái tạo võ công Xá Lợi Tử thành " + skillName(next) + ".");
      result(ws, KIND.RESET, true, slot);
    } else result(ws, KIND.RESET, false, slot);
    changed(ws);
  }
  function refineThanLong(ws, id, slot) {
    const r = ws.role, item = itemAt(r, id, slot), a = item ? itemState(item) : init(r);
    if (item) {
      // The panel turns a Thánh Long Phù (grade 5) with five top Xá Lợi into the Thần Long Phù it shows.
      if (item.id !== THANH_LONG) return refuse(ws, KIND.THANLONG, "Chỉ Thánh Long Phù (cấp 5) mới luyện được Thần Long Phù.");
      if (a.relics.filter((x) => x.level >= RELICS.length).length < 5) return refuse(ws, KIND.THANLONG, "Cần khảm đủ 5 Xá Lợi Tử cấp " + RELICS.length + ".");
      a.grade = AMULET_IDS.get(THAN_LONG); a.luck = 0; itemState(item);
      notice(ws, "Đã luyện thành Thần Long Phù.");
      result(ws, KIND.THANLONG, true, slot);
      return changed(ws);
    }
    if (a.grade < MAX_GRADE) return refuse(ws, KIND.THANLONG, "Chỉ Thần Long Phù (cấp cao nhất) mới luyện được.");
    if (a.legend) return refuse(ws, KIND.THANLONG, "Thần Long Phù đã luyện truyền thuyết.");
    // "Thánh Long Phù khảm đủ 5 Xá Lợi (loại 10) mới có thể tạo ra hộ phù cấp cao nhất".
    const top = a.relics.filter((x) => x.level >= RELICS.length).length;
    if (top < 5) return refuse(ws, KIND.THANLONG, "Cần khảm đủ 5 Xá Lợi Tử cấp " + RELICS.length + ".");
    a.legend = true;
    notice(ws, "Thần Long Phù đã luyện thành truyền thuyết.");
    result(ws, KIND.THANLONG, true);
    changed(ws);
  }
  function refuse(ws, kind, text) {
    notice(ws, text);
    send(ws, S_RESULT, (w) => w.u8(kind).u8(0).i16(0));
  }

  function embed(ws, amuletId, amuletSlot, relicId, relicSlot) {
    const r = ws.role, a = at(r, amuletId, amuletSlot);
    if (a.grade <= 0) return notice(ws, "Chưa có Hộ Thân Phù để khảm.");
    if (a.relics.length >= capacity(a.grade)) return notice(ws, "Hộ Thân Phù đã khảm đủ Xá Lợi Tử.");
    const it = slotOf(r, relicSlot);
    if (!it || it.id !== relicId || !RELIC_IDS.has(relicId)) return notice(ws, "Vật phẩm này không phải Xá Lợi.");
    const skill = relicSkill(it);
    if (a.relics.some((x) => x.skill === skill)) return notice(ws, "Chỉ khảm Xá Lợi tăng loại võ công khác nhau.");
    if (--it.count <= 0) r.inventory.slots.splice(r.inventory.slots.indexOf(it), 1); // the one dropped, not its twin
    a.relics.push({ id: relicId, skill, level: RELIC_IDS.get(relicId) });
    changed(ws);
    inlay(ws, amuletSlot, amuletId);
  }
  function remove(ws, amuletId, amuletSlot, index) {
    const r = ws.role, a = at(r, amuletId, amuletSlot);
    if (index < 0 || index >= a.relics.length) return;
    const relic = a.relics[index];
    const back = { id: relic.id, count: 1, amuletSkill: relic.skill };
    if (!(inventory.receive ? inventory.receive(r, [back]) : inventory.grant(r, relic.id, 1))) return notice(ws, "Túi đồ đã đầy.");
    a.relics.splice(index, 1);
    changed(ws);
    inlay(ws, amuletSlot, amuletId);
  }

  function handle(ws, id, b) {
    if (id !== C_REQ) return false;
    if (!b.length) throw Error("amulet packet length");
    if (!ws.ready) return true;
    const op = b[0];
    init(ws.role);
    if (op === OP.QUERY) {
      if (b.length !== 7) throw Error("amulet packet length");
      inlay(ws, b.readInt16BE(5), b.readInt32BE(1));
    } else if (op === OP.EMBED) {
      if (b.length !== 13) throw Error("amulet packet length");
      embed(ws, b.readInt32BE(1), b.readInt16BE(5), b.readInt32BE(7), b.readInt16BE(11));
    } else if (op === OP.REMOVE) {
      if (b.length !== 8) throw Error("amulet packet length");
      remove(ws, b.readInt32BE(1), b.readInt16BE(5), b[7]);
    } else if (op === OP.PLACE) {
      if (b.length !== 8) throw Error("amulet packet length");
      place(ws, b[1], b.readInt32BE(2), b.readInt16BE(6));
    } else if (op === OP.PERFORM) {
      if (b.length !== 10) throw Error("amulet packet length");
      const kind = b[1], itemId = b.readInt32BE(2), slot = b.readInt16BE(6), luck = b.readInt16BE(8);
      if (kind === KIND.AMULET) advanceAmulet(ws, itemId, slot);
      else if (kind === KIND.RELIC) advanceRelic(ws, itemId, slot);
      else if (kind === KIND.RESET) resetRelic(ws, itemId, slot, luck);
      else if (kind === KIND.THANLONG) refineThanLong(ws, itemId, slot);
    }
    return true;
  }

  return {
    init, add, skillLevels, handle, inlay,
    // Using a Hộ Thân Phù item equips it: role.amulet.grade jumps to the item's grade if higher.
    use(ws, item) {
      if (!AMULET_IDS.has(item.id)) return false;
      const a = init(ws.role), grade = AMULET_IDS.get(item.id);
      if (grade <= a.grade) { notice(ws, "Hộ Thân Phù hiện tại đã tốt hơn."); return true; }
      item.count--;
      a.grade = grade; a.legend = false;
      changed(ws);
      notice(ws, "Đã đeo Hộ Thân Phù cấp " + grade + ".");
      return true;
    },
    // Admin: set grade / legend / relics directly.
    set(r, { grade, legend, relics } = {}) {
      const a = init(r);
      if (grade !== undefined) a.grade = Math.max(0, Math.min(MAX_GRADE, grade | 0));
      if (legend !== undefined) a.legend = !!legend && a.grade >= MAX_GRADE;
      if (Array.isArray(relics)) a.relics = relics;
      return init(r);
    },
    login: () => {},
  };
};
module.exports.init = init;
module.exports.add = add;
module.exports.skillLevels = skillLevels;
module.exports.skillBonus = skillBonus;
module.exports.record = record;
module.exports.itemState = itemState;
module.exports.washLevel = washLevel;
module.exports.THAN_LONG = THAN_LONG;
module.exports.items = items;
module.exports.AMULETS = AMULETS;
module.exports.RELICS = RELICS;
module.exports.SKILLS = SKILLS;
module.exports.MAX_GRADE = MAX_GRADE;
module.exports.packets = {
  C_REQ, S_INLAY, S_QUERY, S_RESULT, S_PROGRESS, OP, KIND,
  // op-keyed inbound sizes for codec.cjs validate(), the way weapon.cjs's are.
  opSizes: { 1: 7, 2: 13, 3: 8, 4: 8, 5: 10 },
};
