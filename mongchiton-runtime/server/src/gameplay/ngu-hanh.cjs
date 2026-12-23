// Ngũ Hành (five rings, one active element, five lamps), a page of the weapon window. Client build 29ee050459b0 only.
// Writers in main.js (`requestNguHanh`..`nhUpgrade`), reader `$n` and page `mt` in chunk-U43WLN4G.js.
//   C 3120  u8 op, then  1 info: nothing     2 activate, 3 switch, 6 take the lamp off, 7 add a star: u8 row
//                        4 show outside: u8 on      5 wear: i32 bag slot or item id (the client never sends it)
//   S 3121  u8 open, u8 active row, u32 seconds until the next switch, u8 show, u8 lamp slots open, str intro,
//           u8 n x (u8 row, str name, u8 activated, i32 ring, i32 ring icon, i32 rings held, str countered, str text,
//           i32 atk, def, hp, võ công, i32 lamp, i32 lamp icon, u8 has record (+ item record), u8 star, i32 next lamp,
//           i32 its icon, i32 material, i32 its icon, i32 needed, i32 held, u8 rate %)
// The row ids follow the button art: 1 Hỏa, 2 Kim, 3 Mộc, 4 Thổ, 5 Thủy; each counters the next one. A lamp in the bag
// is worn by a double click, which the client sends as C 261 (gameplay.cjs useWeapon). The page also needs the fourth
// byte of S 795 (weapon.cjs). docs/PROTOCOL-NGU-HANH.md; numbers: data/ngu-hanh.json.
const rules = require('../../data/ngu-hanh.json');
const { NEWER } = require('../client-build.cjs');
const { count, take } = require('./kungfu-common.cjs');

const C_NGUHANH = 3120, S_INFO = 3121, S_NOTICE = 112, S_HP = 110;
const OP = { INFO: 1, ACTIVATE: 2, SWITCH: 3, SHOW: 4, WEAR: 5, TAKE_OFF: 6, UPGRADE: 7 };
const packets = { C_NGUHANH, S_INFO, OP, sizes: {} };
const ROWS = rules.elements, TOP = rules.lamp.attack.length - 1, SWITCH_MS = rules.switchMinutes * 60000;
const ELEMENT = { HOA: 1, KIM: 2, MOC: 3, THO: 4, THUY: 5 };
const LAMP_DESC = 'Một trong 5 loại Ngũ Hành Đăng, có thể tiến cấp 10 sao để đạt được thuộc tính cao cấp và kỹ năng đặc biệt.';

const rowOf = id => ROWS.find(e => e.id === id);
const countered = id => id % ROWS.length + 1;
const lampOf = id => { const e = ROWS.find(v => id >= v.lamp && id <= v.lamp + TOP); return e ? { row: e.id, star: id - e.lamp } : null; };
const lampAdd = star => { const atk = rules.lamp.attack[star], crit = Math.round(atk * rules.lamp.critShare); return [atk, 0, crit, crit, 0, 0, 0]; };

const items = [
  ...ROWS.map(e => ({ id: e.ring, name: `${e.name} Chi Nhẫn`, kind: 1, stack: 99, flags: 11, drugType: 0, value: 0, buyPrice: 0, salePrice: 0, limitGrade: rules.level, icon: e.ringIcon, iconBig: e.ringIconBig,
    desc: `Kích hoạt hành ${e.name} trong bảng Nhân vật → Binh khí → Ngũ Hành (cấp ${rules.level}). Mỗi hành dùng 1 lần.` })),
  { kind: 1, stack: 999, flags: 11, drugType: 0, value: 0, buyPrice: 0, salePrice: 0, ...rules.material },
  ...ROWS.flatMap(e => rules.lamp.attack.map((attack, star) => ({ id: e.lamp + star, name: `${e.name} Hoa Đăng` + (star ? ` (${star} Sao)` : ''), kind: 2, limitGrade: 1, party: 0, position: e.position,
    attack, defence: 0, crit: lampAdd(star)[2], dodge: lampAdd(star)[3], hp: 0, mp: 0, sp: 0, stack: 1, flags: 9, grade: star, durability: 0, drugType: 0, value: 0, buyPrice: 0, salePrice: 0,
    icon: e.lampIcon, iconBig: e.lampIconBig, desc: LAMP_DESC }))),
];

// { rings: bit per row, sel: active row, at: last switch (ms), lamps: slots open, worn: {row: item without slot}, show, secret }
function init(r) {
  const s = r.nguhanh ||= {};
  s.rings = (s.rings | 0) & 0b111110;
  s.sel = rowOf(s.sel) && s.rings & 1 << s.sel ? s.sel : 0;
  s.at = Number.isFinite(s.at) ? s.at : 0;
  s.worn = s.worn && typeof s.worn === 'object' ? s.worn : {};
  for (const [row, it] of Object.entries(s.worn)) if (lampOf(it?.id)?.row !== +row) delete s.worn[row];
  return s;
}
const activeOf = r => (NEWER && rowOf(r?.nguhanh?.sel) ? r.nguhanh.sel : 0);
const ringsOf = r => ROWS.filter(e => (r?.nguhanh?.rings | 0) & 1 << e.id).length;
function add(r) {
  const sum = Array(7).fill(0), s = r?.nguhanh;
  if (!NEWER || !s) return sum;
  const rings = ringsOf(r), plus = (list, n = 1) => list.forEach((v, i) => { sum[i] += v * n; });
  plus(rules.ring.add, rings);
  for (const it of Object.values(s.worn || {})) { const lamp = lampOf(it?.id); if (lamp) plus(lampAdd(lamp.star)); }
  if (s.secret) plus(rules.secret.add);
  return sum;
}
const skillBonus = r => (NEWER && r?.nguhanh ? ringsOf(r) * rules.ring.skill + (r.nguhanh.secret ? rules.secret.skill : 0) : 0);

// What the active element multiplies a blow on another player by: `mine` and `theirs` are active rows, 0 for none.
const edge = (mine, theirs) => (rowOf(mine) && (!theirs || countered(mine) === theirs) ? 1 + rules.edge : 1);
// The row whose skill rides the blows of a role: its active element, with a lamp of `proc.star` stars on it.
const skillRow = r => { const row = activeOf(r), lamp = row && lampOf(r.nguhanh.worn?.[row]?.id); return lamp && lamp.row === row && lamp.star >= rules.proc.star ? row : 0; };
// The status a skill puts on its victim, in the shape of Effects.apply; null for Kim, which takes HP at once. The ids are
// those of existing harmful effects, so what blinds, silences or roots, and what cleanses it, needs no second list.
function strike(row, victimHp, sourceId) {
  const p = rules.proc, e = rowOf(row), swords = require('./kungfu/combat.cjs').SWORDS, base = { icon: e?.ringIcon, name: e?.skill, sourceId };
  if (row === ELEMENT.HOA) return { ...base, id: swords[1], desc: `Mỗi giây mất ${p.hoaPct}% sinh lực.`, duration: p.hoaMs, status: 0, tickMs: 1000, dps: Math.max(1, Math.floor(victimHp * p.hoaPct / 100)) };
  if (row === ELEMENT.MOC) return { ...base, id: swords[0], desc: 'Bị màn ánh sáng lục chặn, đánh dễ trượt.', duration: p.mocMs, status: 5 };
  if (row === ELEMENT.THO) return { ...base, id: 53010, desc: 'Bị định thân.', duration: p.thoMs, status: 1 };
  if (row === ELEMENT.THUY) return { ...base, id: swords[2], desc: 'Không thể dùng kỹ năng tấn công.', duration: p.thuyMs, status: 0 };
  return null;
}

module.exports = function createNguHanh({ send, save = () => {}, defs = new Map(), inventory, refresh = () => {}, onSkills = () => {}, effects, world, stats = () => ({ hp: 1 }),
  currentHp = r => r.combat?.hp || 0, random = Math.random, now = Date.now }) {
  const notice = (ws, text) => send(ws, S_NOTICE, w => w.u8(1).str(text));
  const waiting = s => Math.max(0, Math.ceil((s.at + SWITCH_MS - now()) / 1000));
  const iconOf = id => defs.get(id)?.icon || 0;

  function info(ws) {
    const r = ws.role, s = init(r), worn = Object.values(s.worn);
    if (worn.length) inventory.held(ws, worn);
    send(ws, S_INFO, w => write(w, r));
  }
  // The body of S 3121; also what page 24 of "Xem thông tin" reads.
  function write(w, r) {
    const s = init(r);
    w.u8(1).u8(s.sel).u32(waiting(s)).u8(s.show ? 1 : 0).u8(s.lamps ? 1 : 0);
    w.str(s.lamps ? 'Mỗi hành đeo một Hoa Đăng cùng hành, bấm đôi Hoa Đăng trong túi để đeo.' : 'Dùng Chi Nhẫn để kích hoạt từng hành. Dùng Ngũ Hành Đăng để mở 5 ô Hoa Đăng.');
    w.u8(ROWS.length);
    for (const e of ROWS) {
      const [atk, def, , , hp] = rules.ring.add, foe = rowOf(countered(e.id)).name, it = s.worn[e.id], lamp = lampOf(it?.id), next = lamp && lamp.star < TOP ? it.id + 1 : 0;
      w.u8(e.id).str(e.name).u8(s.rings & 1 << e.id ? 1 : 0).i32(e.ring).i32(e.ringIcon).i32(count(r, e.ring)).str(foe);
      w.str(`Khi đang dùng, tăng ${rules.edge * 100}% sát thương lên người chơi hành ${foe} và người chưa có ngũ hành. ${e.skill}: đeo Hoa Đăng ${rules.proc.star} sao sẽ có tỉ lệ phát động.`);
      w.i32(atk).i32(def).i32(hp).i32(rules.ring.skill).i32(lamp ? it.id : 0).i32(lamp ? e.lampIcon : 0).u8(lamp ? 1 : 0);
      if (lamp) inventory.writeItem(w, { ...it, slot: 0, count: 1 });
      w.u8(lamp?.star || 0).i32(next).i32(next ? e.lampIcon : 0).i32(rules.material.id).i32(iconOf(rules.material.id) || rules.material.icon);
      w.i32(next ? rules.lamp.need[lamp.star] : 0).i32(count(r, rules.material.id)).u8(next ? rules.lamp.rate[lamp.star] : 0);
    }
  }
  const changed = ws => { save(); refresh(ws); info(ws); };
  const refuse = (ws, text) => { notice(ws, text); info(ws); };
  const low = ws => ((ws.role.level || 1) < rules.level ? `Người chơi cấp ${rules.level} trở lên mới có thể tu luyện Ngũ Hành Nhẫn` : '');

  function activate(ws, e) {
    const r = ws.role, s = init(r);
    if (low(ws)) return refuse(ws, low(ws));
    if (s.rings & 1 << e.id) return refuse(ws, `Hành ${e.name} đã kích hoạt rồi.`);
    if (count(r, e.ring) < 1) return refuse(ws, `Cần 1 ${e.name} Chi Nhẫn.`);
    take(r, [[e.ring, 1]]);
    s.rings |= 1 << e.id; s.sel ||= e.id;          // the first element is in use at once and starts no waiting time
    changed(ws); onSkills(ws);
    notice(ws, `Đã kích hoạt hành ${e.name}.`);
  }
  function change(ws, e) {
    const s = init(ws.role), left = waiting(s);
    if (!(s.rings & 1 << e.id)) return refuse(ws, `Hành ${e.name} chưa kích hoạt.`);
    if (s.sel === e.id) return refuse(ws, `Đang dùng hành ${e.name}.`);
    if (left) return refuse(ws, `Hiện không thể đổi ngũ hành, thời gian đổi lần tiếp theo còn ${Math.floor(left / 60)} phút ${left % 60} giây`);
    s.sel = e.id; s.at = now(); save(); info(ws);
    notice(ws, `Đã đổi sang hành ${e.name}.`);
  }
  // Wears the lamp `item`, a record of the bag. The worn one of that element takes its place there.
  function wear(ws, item) {
    const s = init(ws.role), lamp = lampOf(item.id);
    if (low(ws)) return refuse(ws, low(ws));
    if (!s.lamps) return refuse(ws, 'Hãy dùng Ngũ Hành Đăng để mở 5 ô Hoa Đăng trước.');
    const { slot, count: n, ...record } = item, old = s.worn[lamp.row];
    if (n !== 1) return refuse(ws, 'Mỗi lần chỉ đeo được một Hoa Đăng.');
    s.worn[lamp.row] = record;
    if (old) { for (const key of Object.keys(item)) delete item[key]; Object.assign(item, old, { slot, count: 1 }); }
    else { item.count = 0; ws.role.inventory.slots = ws.role.inventory.slots.filter(it => it !== item); }
    changed(ws);
    notice(ws, `Đã đeo Hoa Đăng cho hành ${rowOf(lamp.row).name}.`);
  }
  function takeOff(ws, e) {
    const s = init(ws.role), it = s.worn[e.id];
    if (!it) return refuse(ws, 'Ô này chưa đeo Hoa Đăng.');
    if (!inventory.receive(ws.role, [{ ...it, count: 1 }])) return refuse(ws, 'Túi đồ đã đầy.');
    delete s.worn[e.id]; changed(ws);
  }
  function upgrade(ws, e) {
    const r = ws.role, s = init(r), it = s.worn[e.id], lamp = lampOf(it?.id);
    if (!lamp) return refuse(ws, 'Ô này chưa đeo Hoa Đăng.');
    if (lamp.star >= TOP) return refuse(ws, 'Hoa Đăng đã đạt số sao tối đa');
    const need = rules.lamp.need[lamp.star];
    if (count(r, rules.material.id) < need) return refuse(ws, `Không đủ ${rules.material.name} (cần ${need}).`);
    take(r, [[rules.material.id, need]]);
    const done = random() * 100 < rules.lamp.rate[lamp.star];
    if (done) it.id++;
    changed(ws);
    notice(ws, done ? `Tăng sao thành công: ${e.name} Hoa Đăng ${lamp.star + 1} sao.` : 'Tăng sao thất bại, Hoa Đăng giữ nguyên số sao.');
  }
  // A double click in the bag. True when the item belongs here.
  function use(ws, item) {
    if (!NEWER) return false;
    const s = init(ws.role), e = ROWS.find(v => v.ring === item.id);
    if (lampOf(item.id)) wear(ws, item);
    else if (e) activate(ws, e);
    else if (item.id === rules.material.id) notice(ws, 'Dùng để tăng sao Hoa Đăng trong bảng Nhân vật → Binh khí → Ngũ Hành.');
    else if (item.id === rules.lampKey) {
      if (low(ws)) notice(ws, low(ws));
      else if (s.lamps) notice(ws, 'Đã mở 5 ô Hoa Đăng rồi.');
      else { take(ws.role, [[item.id, 1]]); s.lamps = true; changed(ws); notice(ws, 'Đã mở 5 ô Hoa Đăng.'); }
    } else if (item.id === rules.secret.item) {
      if (s.secret) notice(ws, 'Đã kích hoạt thuộc tính ẩn này rồi.');
      else if (ringsOf(ws.role) < ROWS.length) notice(ws, 'Cần kích hoạt đủ 5 Ngũ Hành Nhẫn trước.');
      else { take(ws.role, [[item.id, 1]]); s.secret = true; changed(ws); onSkills(ws); notice(ws, 'Đã kích hoạt thuộc tính ẩn của 5 Ngũ Hành Nhẫn.'); }
    } else return false;
    return true;
  }
  function handle(ws, id, b) {
    if (id !== C_NGUHANH) return false;
    const op = b[0], size = { [OP.INFO]: 1, [OP.WEAR]: 5 }[op] || 2;
    if (!(op >= OP.INFO && op <= OP.UPGRADE) || b.length !== size) throw Error('ngu hanh length');
    if (!ws.ready || !NEWER) return true;
    if (op === OP.INFO) info(ws);
    else if (op === OP.SHOW) { const s = init(ws.role); s.show = b[1] === 1 && s.sel > 0; save(); info(ws); }
    else if (op === OP.WEAR) {
      const v = b.readInt32BE(1), bag = (ws.role.inventory?.slots || []).filter(it => it.slot >= 100 && lampOf(it.id)), it = bag.find(i => i.slot === v) || bag.find(i => i.id === v);
      it ? wear(ws, it) : refuse(ws, 'Không tìm thấy Hoa Đăng trong túi.');
    } else {
      const e = rowOf(b[1]);
      if (!e) info(ws); else ({ [OP.ACTIVATE]: activate, [OP.SWITCH]: change, [OP.TAKE_OFF]: takeOff, [OP.UPGRADE]: upgrade })[op](ws, e);
    }
    return true;
  }
  // Combat (extra-systems.cjs `factor`, `landed`). `d` is a monster actor or pvp.cjs target(); only players have elements.
  const factor = (ws, d) => (d.player ? edge(activeOf(ws.role), activeOf(d.player.role)) : 1);
  function landed(ws, d) {
    const r = ws.role, row = d.player ? skillRow(r) : 0;
    if (!row) return;
    const procs = (r.combat ||= {}).procs ||= {}, v = d.player.role, hp = currentHp(v);
    if (hp <= 1 || now() < (procs.nguHanh || 0) || random() * 100 >= rules.proc.chancePct) return;
    procs.nguHanh = now() + rules.proc.cooldownMs;
    notice(ws, `${rowOf(row).skill}!`);
    const effect = strike(row, hp, r.id);
    if (effect) return void effects.apply(d.entity, effect);
    v.combat.hp = Math.max(1, Math.floor(hp * (1 - rules.proc.kimPct / 100)));
    for (const peer of new Set([...world.observers(d.entity), d.player])) send(peer, S_HP, w => w.u32(v.id).i32(v.combat.hp).i32(stats(v).hp));
  }
  return { handle, use, info, write, factor, landed, packets };
};
Object.assign(module.exports, { packets, rules, items, newerFeatures: [2091], init, lampOf, rowOf, countered, add, skillBonus, activeOf, edge, skillRow, strike });
