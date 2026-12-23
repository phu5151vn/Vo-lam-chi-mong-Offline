import { a as n, b as o, h as q } from "./chunk-PV2JRICR.js";
import { a as s } from "./chunk-UHNAHVYH.js";
import { i as t } from "./chunk-ENOQP7AN.js";
var w = Object.freeze({
    Signup: 2960,
    Rules: 2961,
    Enter: 2962,
    Leave: 2963,
    List: 2964,
    Bracket: 2965,
    Entries: 2966,
    Prizes: 2967,
  }),
  b = Object.freeze({
    Rules: 2980,
    Hud: 2981,
    List: 2982,
    Bracket: 2983,
    Entries: 2984,
    JoinGift: 2985,
    Round: 2986,
    Prizes: 2987,
    TiSoAn: 2988,
    KetQua: 2989,
    TiSo: 2990,
  }),
  g = 1,
  x = 2,
  y = 42,
  T = 43;
function v(A) {
  let B = { onList: A.u8() === 1, rows: [] };
  for (let D = Math.min(A.u8(), 32); D > 0 && !A.bad; D--)
    B.rows.push({
      id: A.i32(),
      server: A.u16(),
      group: A.str(),
      name: A.str(),
      map: A.str(),
      time: A.str(),
      level: A.u16(),
      power: A.f64(),
    });
  return B;
}
function S(A) {
  let B = { round: A.u8(), times: [], slots: [], wins: [] };
  for (let D = 0; D < 5 && !A.bad; D++) B.times.push(A.str());
  for (let F = Math.min(A.u8(), 32); F > 0 && !A.bad; F--)
    B.slots.push({ id: A.i32(), server: A.u16(), name: A.str() });
  for (let G = 0; G < 5 && !A.bad; G++) {
    let H = [];
    for (let J = Math.min(A.u8(), 16); J > 0 && !A.bad; J--) H.push(A.u8() - 1);
    B.wins.push(H);
  }
  return B;
}
function C(A) {
  let B = {
    ky: A.i32(),
    total: A.u32(),
    hits: A.u32(),
    page: A.u16(),
    pages: A.u16(),
    signed: A.u8() === 1,
    rows: [],
  };
  for (let D = A.u8(); D > 0 && !A.bad; D--)
    B.rows.push({
      no: A.u32(),
      id: A.i32(),
      server: A.u16(),
      name: A.str(),
      party: A.u8(),
      level: A.u16(),
      power: A.f64(),
      room: A.str(),
      mine: A.u8() === 1,
    });
  return B;
}
function E(A) {
  let B = { ky: A.i32(), stage: A.u8(), stageName: A.str(), items: [] };
  for (let D = Math.min(A.u8(), 10); D > 0 && !A.bad; D--)
    B.items.push({ id: A.i32(), count: A.i32() });
  return B;
}
function _(A) {
  let B = { rows: [] };
  for (let D = Math.min(A.u8(), 8); D > 0 && !A.bad; D--) {
    let F = { stage: A.u8(), name: A.str(), items: [] };
    for (let G = A.u8(); G > 0 && !A.bad; G--) F.items.push({ id: A.i32(), count: A.i32() });
    B.rows.push(F);
  }
  return B;
}
function O(A) {
  return {
    code: A.u8(),
    name: A.str(),
    room: A.str(),
    match: A.u8(),
    of: A.u8(),
    time: A.str(),
    kind: A.str(),
    label: A.str(),
  };
}
var L = Object.freeze([39001, 39002, 39003, 39004, 39006, 39007, 39008, 39009]),
  U = Object.freeze({
    39001: [12, 39],
    39002: [15, 33],
    39003: [14, 41],
    39004: [11, 40],
    39006: [2, 4],
    39007: [2, 6],
  }),
  z = Object.freeze({
    20002: [[2745, 2045]],
    20229: [
      [157, 850],
      [514, 674],
      [830, 518],
      [1144, 368],
      [1590, 404],
      [1900, 560],
      [2216, 720],
      [2530, 880],
      [2572, 1132],
      [2238, 1272],
      [1920, 1450],
      [1582, 1616],
    ],
    20264: [
      [1058, 351],
      [1476, 394],
      [744, 509],
      [1760, 531],
      [446, 649],
      [2068, 686],
      [146, 810],
      [2368, 835],
      [2386, 1042],
      [2078, 1196],
      [1780, 1345],
      [1464, 1507],
    ],
  }),
  M = Object.freeze({ 20264: Object.freeze({ 1691: [1237, 918] }) }),
  p = Object.freeze([1691, 1692]);
function I(A) {
  let B = { rows: [] };
  for (let D = Math.min(A.i32(), 2); D > 0 && !A.bad; D--)
    B.rows.push({ name: A.str(), score: A.i32() });
  return B;
}
function j(A) {
  let B = { cross: A.u8() === 1, server: 0, winner: "", rows: [] };
  (B.cross && (B.server = A.i16()), (B.winner = A.str()));
  for (let D = Math.min(A.i32(), 2); D > 0 && !A.bad; D--) {
    let F = {
      id: A.i32(),
      server: B.cross ? A.i16() : 0,
      name: A.str(),
      level: A.i32(),
      power: A.f64(),
      hp: A.f64(),
      hpMax: A.f64(),
      score: A.i32(),
      stars: A.i32(),
      online: A.u8() === 1,
      body: A.i32(),
      look: [],
    };
    for (let G = A.u8(); G > 0 && !A.bad; G--) F.look.push({ kind: A.u8(), avatar: A.i32() });
    B.rows.push(F);
  }
  return B;
}
var i = Object.freeze({
    title: "Chọn Kỳ",
    here: "Đang đứng ở:",
    pick: "Chạm một nơi trong danh sách để chọn.",
    pickPc: "Bấm một nơi trong danh sách để chọn.",
    locked: "Chọn kỳ đang tạm khoá, vui lòng thử lại sau.",
    empty: "Chưa có kỳ nào khác để chọn.",
    home: "Về Tương Dương",
  }),
  m = "tyvo.chonky",
  f = /Kỳ (\d+)[–-](\d+)/;
function N(A) {
  return p.includes(A);
}
function k(A) {
  let B = "";
  for (let F of [...A.funcs.map((G) => G.name), ...A.trans.map((G) => G.des)]) {
    let G = f.exec(F || "");
    if (G) {
      B = "Kỳ " + G[1] + "–" + G[2];
      break;
    }
  }
  let D = A.trans.map((H) => {
    let J = H.sceneId >= 0,
      K = J ? i.home : H.name;
    return {
      sceneId: H.sceneId,
      name: K,
      des: H.des || "",
      sub: J ? "Trở về thành Tương Dương" : "Bản đồ đặt tượng Võ Lâm Minh Chủ " + K,
      go: J ? i.home : "Xuất phát tới " + K,
    };
  });
  return { cur: B, rows: D, khoa: s(m) || !D.some((H) => H.sceneId < 0) };
}
var l = class {
  constructor(A) {
    ((this.req = null), (this.pick = null));
    let { win: B, body: D, day: F } = q("second-btn", "ty-ky", i.title, () => this.close());
    ((this.win = B),
      (this.head = n("div", "ty-ky-head")),
      (this.list = n("div", "ty-ky-list")),
      (this.info = n("div", "ty-ky-info")),
      (this.go = o("ar-btn ty-ky-go", "", () => this.confirm())),
      D.append(this.head, this.list, this.info),
      F([this.go]),
      A.append(B));
  }
  get ["isOpen"]() {
    return !this.win.classList.contains("hidden");
  }
  ["open"](A) {
    ((this.req = A), (this.pick = null));
    let B = k(A.menu);
    ((this.rows = B.rows),
      (this.head.textContent = B.cur ? i.here + "\x20" + B.cur : ""),
      this.list.replaceChildren(
        ...B.rows.map((D, F) => {
          let G = o("ty-ky-row", "", () => this.choose(F));
          return (G.append(n("span", "ty-ky-name", D.name), n("span", "ty-ky-sub", D.sub)), G);
        }),
      ),
      (this.info.textContent = s(m) ? i.locked : B.rows.length ? i.pickPc : i.empty),
      this.go.classList.add("hidden"),
      (this.win.style.cssText = ""),
      this.win.classList.remove("hidden"),
      t(this.win));
  }
  ["choose"](A) {
    ((this.pick = this.rows[A]),
      [...this.list.children].forEach((B, D) => B.classList.toggle("is-pick", D === A)),
      (this.info.textContent = this.pick.des || this.pick.sub),
      (this.go.textContent = this.pick.go),
      this.go.classList.remove("hidden"));
  }
  ["confirm"]() {
    if (this.pick && this.req) {
      let { go: A } = this.req,
        B = this.pick.sceneId;
      (this.close(), A(B));
    }
  }
  ["close"]() {
    (this.win.classList.add("hidden"), (this.req = null));
  }
};
export {
  w as a,
  b,
  g as c,
  x as d,
  y as e,
  T as f,
  v as g,
  S as h,
  C as i,
  E as j,
  _ as k,
  O as l,
  L as m,
  U as n,
  z as o,
  M as p,
  p as q,
  I as r,
  j as s,
  i as t,
  N as u,
  k as v,
  l as w,
};
