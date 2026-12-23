import { a as e, c as f } from "./chunk-NYNBJRZB.js";
import { c as i } from "./chunk-6XJ2E2W6.js";
var c = Object.freeze({ Player: 1500, Page: 1501 }),
  d = 1,
  g = Object.freeze({ Player: 1510, Page: 1511, FightDetail: 1512, Potential: 1513 }),
  h = Object.freeze({
    Mount: 1,
    Meridian: 2,
    Lianti: 3,
    Jingjie: 4,
    Dantian: 5,
    Dck: 6,
    Dugu: 7,
    Gl18: 8,
    Ttk: 14,
    Jy: 15,
    Ck: 16,
    TuHa: 17,
    Ca: 18,
    Lm: 21,
    Pl: 22,
    Tuhanh: 26,
    BatQuai: 29,
    ChungTrao: 30,
    ThuongQuyen: 31,
    BacMinh: 32,
    SinhTuPhu: 33,
    NguHinh: 34,
    HoangDao: 35,
    ThienPhu: 36,
    BanQuay: 37,
    VuongGia: 38,
    Anqi: 9,
    Bow: 10,
    Xiao: 11,
    NguHanh: 24,
    ChienHon: 12,
  }),
  s = 16,
  x = Object.freeze({ Online: 0, Offline: 1, Xserver: 2 });
function O(j) {
  let k = {
    id: j.i32(),
    name: j.str(),
    level: j.u16(),
    party: j.u8(),
    guild: j.str(),
    spouse: j.str(),
    exp: j.f64(),
    expNeed: j.f64(),
    qi: j.i32(),
    qiMax: j.i32(),
    hp: j.i32(),
    maxHp: j.i32(),
    mp: j.i32(),
    mpMax: j.i32(),
    pp: j.i32(),
    ppMax: j.i32(),
    atk: j.i32(),
    def: j.i32(),
    crit: j.i32(),
    dodge: j.i32(),
    attackSpeed: j.u16(),
    moveSpeed: j.u16(),
    kungfu: j.f64(),
    kungfuMax: j.f64(),
    meridian: j.u16(),
    meridianMax: j.u16(),
    achieve: j.i32(),
    achieveMax: j.i32(),
    prestige: j.i32(),
    body: j.i32(),
    look: [],
    items: [],
  };
  for (let q = j.u8(); q > 0 && !j.bad; q--) k.look.push({ kind: j.u8(), avatar: j.i32() });
  for (let r = j.u8(); r > 0 && !j.bad; r--) {
    let v = f(j);
    j.bad || k.items.push(v);
  }
  k.sets = [];
  for (let w = j.u8(); w > 0 && !j.bad; w--) k.sets.push(j.u8());
  ((k.pages = j.u32()),
    (k.flag = j.u8()),
    (k.away = j.u8()),
    (k.seen = j.f64()),
    e(j, k.items, s),
    (k.pagesHi = j.left >= 4 ? j.u32() : 0));
  let l = i(j, 4);
  return (
    l && ([k.hp, k.maxHp, k.atk, k.def] = l),
    (k.lianti =
      j.left >= 3
        ? { on: j.u8() === 1, level: j.u8(), pct: Math.min(100, j.u8()) }
        : { on: !1, level: 0, pct: 0 }),
    (k.vong = j.left >= 4 ? j.i32() : 0),
    k
  );
}
function m(j, k) {
  return k < 32 ? ((j.pages >>> k) & 1) === 1 : (((j.pagesHi || 0) >>> (k - 32)) & 1) === 1;
}
export { c as a, d as b, g as c, h as d, s as e, x as f, O as g, m as h };
