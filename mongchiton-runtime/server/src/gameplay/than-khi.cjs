// Thần Khí Hiên Viên: four worn pieces of ten stars, forged with Thiên Công Đồ. Client build 29ee050459b0 only (S1190
// id 990330). Plugin `thankhi` in main.js, opcodes and reader `ht` in chunk-NWZDK2JE.js.
//   C 3110 Open   u32 config version the client holds (0 none)      C 3111 Forge  i32 slot, u8 1 = Phù Cường Hóa
//   S 3115 Info   str name, i32 weapon shown, u8 4 x i32 worn, i16 lowest star (-1: set not complete), u16 n x i32 owned,
//                 u8 n x (u16 kinds, u8 tier) the collections, i32 atk, def, hp, crit, dodge they give
//   S 3116 Forge  u8 result (0 a star more, 1 the piece is lost, 2 nothing changed), i32 slot, i32 old id, i32 new id, str text
//   S 3117 Cfg    u32 version, str JSON (config() below); the client keeps it, so it goes out only when its version is old
// A piece of star n is item `base + n`. The pieces are worn through C 261 on body slots 65-68 (inventory.cjs bodySlot);
// their item definitions carry no stats, as in the original, so add() is the only source.
// docs/PROTOCOL-THAN-KHI.md; numbers: data/than-khi.json.
const crypto = require('node:crypto');
const rules = require('../../data/than-khi.json');
const { NEWER } = require('../client-build.cjs');
const { count, take } = require('./kungfu-common.cjs');

const C_OPEN = 3110, C_FORGE = 3111, S_INFO = 3115, S_FORGE = 3116, S_CFG = 3117, S_HP = 110;
const packets = { C_OPEN, C_FORGE, S_INFO, S_FORGE, S_CFG, sizes: { [C_OPEN]: 4, [C_FORGE]: 5 } };
const UP = 0, KEPT = 2;
const PIECES = rules.pieces, TOP = rules.rate.length, SETS = rules.sets, TIERS = rules.collection.tiers, PEAK = rules.curve.at(-1);
const KEYS = ['tanCong', 'phongThu', 'sinhLuc', 'baoKich', 'neTranh'], AT = { tanCong: 0, phongThu: 1, baoKich: 2, neTranh: 3, sinhLuc: 4 };
const LOOK_SLOTS = [18, 17, 14, 1];
const DESC = 'Thủ trì Hiên Viên giang hồ hành, hung trung hào khí can vân thiên.<br>Túy xuy hoành tịch hoa vũ lạc, ý trường kiếm nhậm lưu niên.';

const pieceOf = id => { const p = PIECES.find(v => id >= v.id && id <= v.id + TOP); return p ? { piece: p, star: id - p.id } : null; };
const slotOf = position => (NEWER && PIECES.some(p => p.slot === position) ? position : 0);
const statOf = (p, key, star) => Math.round((p.max[key] || 0) * rules.curve[star] / PEAK);

const items = [
  ...['plan', 'charm'].map(key => { const { need, ...d } = rules[key]; return { kind: 1, stack: 999, flags: 11, drugType: 0, value: 0, buyPrice: 0, salePrice: 0, ...d }; }),
  ...PIECES.flatMap(p => Array.from({ length: TOP + 1 }, (_, star) => ({ id: p.id + star, name: p.name + (star ? ` (${star} Sao)` : ''), kind: 2, limitGrade: 0, party: 0, position: p.slot, attack: 0, defence: 0, crit: 0, dodge: 0,
    hp: 0, mp: 0, sp: 0, stack: 1, flags: 10, grade: 0, durability: 0, drugType: 0, value: 0, buyPrice: 0, salePrice: 0, icon: p.icon, iconBig: p.iconBig, desc: DESC }))),
];

// Every field the client reads (main.js 64592-65230, chunk-NWZDK2JE.js `mt`).
function config() {
  return { tiLe: rules.rate, thienCongDo: rules.plan.id, tieuMoiLan: rules.plan.need, phu: rules.charm.id, phuMoiLan: rules.charm.need, thatBaiMatMon: false,
    mon: PIECES.map(p => ({ ma: p.id, o: p.slot, ten: p.name, phu: p.charm, ...Object.fromEntries(KEYS.filter(k => p.max[k]).map(k => [k, rules.curve.map((_, star) => statOf(p, k, star))])) })),
    bo: SETS.map(s => ({ sao: s.star, chu: s.text })),
    nhom: [{ ma: 'hien-vien', ten: 'Hiên Viên', ids: PIECES.map(p => p.id), bo: true }],
    suuTap: [{ ten: rules.collection.name, moc: TIERS.map(t => ({ so: t.count })) }] };
}
const CONFIG = JSON.stringify(config()), VERSION = crypto.createHash('sha1').update(CONFIG).digest().readUInt32BE(0) || 1;

const slots = r => r?.inventory?.slots || [];
const wornOf = r => PIECES.map(p => { const it = slots(r).find(v => v.slot === p.slot); return it && pieceOf(it.id)?.piece === p ? it : null; });
// The lowest star of a complete set, -1 without one.
function lowest(r) { const worn = wornOf(r); return NEWER && worn.every(Boolean) ? Math.min(...worn.map(it => pieceOf(it.id).star)) : -1; }
const kindsOf = r => new Set(slots(r).map(it => pieceOf(it.id)?.piece.id).filter(Boolean)).size;
const tierOf = kinds => TIERS.filter(t => kinds >= t.count).length;
// The highest reached tier gives its own numbers, they do not add up.
const collection = r => TIERS[tierOf(kindsOf(r)) - 1]?.add || {};
function add(r) {
  const sum = Array(7).fill(0);
  if (!NEWER || !r?.inventory) return sum;
  for (const it of wornOf(r)) if (it) { const { piece, star } = pieceOf(it.id); for (const key of KEYS) sum[AT[key]] += statOf(piece, key, star); }
  for (const [key, v] of Object.entries(collection(r))) sum[AT[key]] += v;
  return sum;
}
const setsOn = r => { const low = lowest(r); return low < 0 ? [] : SETS.filter(s => low >= s.star); };
function percent(r) {
  const out = {};
  for (const s of setsOn(r)) for (const [key, v] of Object.entries(s.percent || {})) out[key] = (out[key] || 0) + v;
  return out;
}

module.exports = function createThanKhi({ send, save = () => {}, inventory, refresh = () => {}, world, stats = () => ({ hp: 1 }), currentHp = r => r.combat?.hp || 0, random = Math.random, now = Date.now }) {
  const notice = (ws, text) => send(ws, 112, w => w.u8(1).str(text));

  // The body of S 3115; also what page 13 of "Xem thông tin" reads.
  function write(w, r) {
    const worn = wornOf(r), owned = [...new Set(slots(r).map(it => it.id).filter(pieceOf))], kinds = kindsOf(r), sum = collection(r);
    const shown = LOOK_SLOTS.map(slot => slots(r).find(it => it.slot === slot)).find(Boolean);
    w.str(r.name || '').i32(shown?.id || 0).u8(worn.length); for (const it of worn) w.i32(it?.id || 0);
    w.i16(lowest(r)).u16(owned.length); for (const id of owned) w.i32(id);
    w.u8(1).u16(kinds).u8(tierOf(kinds)); for (const key of KEYS) w.i32(sum[key] || 0);
  }
  function open(ws, version) {
    if (version !== VERSION) send(ws, S_CFG, w => w.u32(VERSION).str(CONFIG));
    send(ws, S_INFO, w => write(w, ws.role));
  }
  function forge(ws, slot, charm) {
    const r = ws.role, it = slots(r).find(v => v.slot === slot), at = it && pieceOf(it.id), cost = charm ? rules.charm : rules.plan, old = it?.id || 0;
    // The window waits for this answer before the next try.
    const answer = (result, text) => send(ws, S_FORGE, w => w.u8(result).i32(slot).i32(old).i32(it?.id || 0).str(text));
    if (!at) return answer(KEPT, 'Không tìm thấy trang bị Hiên Viên.');
    if (at.star >= TOP) return answer(KEPT, 'Vật phẩm này đã đạt cấp cao nhất, không thể thăng cấp');
    if (charm && !at.piece.charm) return answer(KEPT, `${at.piece.name} không dùng được ${rules.charm.name}.`);
    if (count(r, cost.id) < cost.need) return answer(KEPT, `Không đủ ${cost.name} (cần ${cost.need}).`);
    take(r, [[cost.id, cost.need]]);
    const done = charm || random() * 100 < rules.rate[at.star];
    if (done) it.id++;
    save();
    if (done && slot < 100) inventory.body(ws);
    refresh(ws);
    answer(done ? UP : KEPT, done ? `Cường hóa thành công: ${at.piece.name} ${at.star + 1} sao.` : 'Cường hóa thất bại, trang bị giữ nguyên số sao.');
  }
  function use(ws, item) {
    if (!NEWER || ![rules.plan.id, rules.charm.id].includes(item.id)) return false;
    notice(ws, 'Dùng trong bảng Nhân vật → Thần Khí: bấm một món Hiên Viên để cường hóa.');
    return true;
  }
  function handle(ws, id, b) {
    const size = packets.sizes[id];
    if (size === undefined) return false;
    if (b.length !== size) throw Error('than khi length');
    if (ws.ready && NEWER) id === C_OPEN ? open(ws, b.readUInt32BE(0)) : forge(ws, b.readInt32BE(0), b[4] === 1);
    return true;
  }
  // Combat (extra-systems.cjs `factor`, `landed`): the two set effects that ride a blow.
  function proc(r, key) {
    const rule = setsOn(r).find(s => s[key])?.[key], procs = (r.combat ||= {}).procs ||= {}, name = 'hienVien-' + key;
    if (!rule || now() < (procs[name] || 0) || random() * 100 >= rule.chancePct) return null;
    procs[name] = now() + rule.cooldownMs;
    return rule;
  }
  function factor(ws) {
    const rule = proc(ws.role, 'strike');
    if (rule) notice(ws, 'Hiên Viên Kiếm Khí!');
    return rule ? rule.factor : 1;
  }
  function landed(ws) {
    const r = ws.role, hp = currentHp(r), max = stats(r).hp;
    if (hp <= 0 || hp >= max) return;
    const rule = proc(r, 'heal');
    if (!rule) return;
    r.combat.hp = Math.min(max, hp + Math.floor(max * rule.healPct / 100));
    notice(ws, 'Hiên Viên Hộ Thể!');
    for (const peer of new Set([...world.observers(ws.entity), ws])) send(peer, S_HP, w => w.u32(r.id).i32(r.combat.hp).i32(max));
  }
  return { handle, use, write, factor, landed, packets };
};
Object.assign(module.exports, { packets, rules, items, newerFeatures: [990330], VERSION, config, pieceOf, slotOf, wornOf, lowest, setsOn, add, percent });
