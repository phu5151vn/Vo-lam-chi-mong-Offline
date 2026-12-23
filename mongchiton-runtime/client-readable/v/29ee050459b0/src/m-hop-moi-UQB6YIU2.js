import { a as e, b as h, c as i, d as j } from "./chunk-VQVEMPXV.js";
import "./chunk-6W54ZZM5.js";
import { A as k, G as l, r as m, s as n } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { a as o, b as p } from "./chunk-TLZ6FIUP.js";
import { a as q } from "./chunk-GWQED2RM.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import "./chunk-QFW2SN56.js";
import "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
var A = [
    [500, 276, 195],
    [700, 276, 192],
    [500, 303, 195],
    [700, 303, 192],
  ],
  X = {
    y: 214,
    h: 286,
    nutY: 415,
    loi: [447, 348, 394, 50],
    nen: [["nen-moi", 382, 252, 524, 154]],
  },
  P = {
    y: 181,
    h: 371,
    nutY: 467,
    loi: [419, 327, 451, 100],
    nen: [
      ["sx-hop-nen", 383, 220, 522, 227],
      ["sx-hop-trang", 396, 233, 496, 74],
    ],
  };
function E(r, u, z) {
  let F = k({
      tieuDe: r,
      x: 363,
      y: u.y,
      w: 562,
      h: u.h,
      tieuDeW: 300,
      ten: "mhh mhh-hop-moi",
      onDong: z,
    }),
    G = F.el,
    I = u.y - 214;
  u.nen.forEach(([M, N, O, Q, R]) => h(G, M, N, O, Q, R));
  let J = j(G, 416, 276 + I),
    K = A.map(([M, N, O]) => {
      let Q = n(m("div", "mhh-t mhh-cat"), { x: M, y: N + I, w: O });
      return (G.append(Q), Q);
    }),
    L = i(G, "", "mhh-slab mhh-moi-loi", ...u.loi);
  return { w: F, el: G, anh: J, o: K, loi: L };
}
function d(r, s) {
  (r.replaceChildren(),
    s &&
      r.append(m("span", "mhh-moi-nhan", s[0]), m("span", "mhh-moi-gt", ":\x20" + (s[1] || ""))));
}
function b(r) {
  (e(r), $(), B());
}
function $() {
  let r = null,
    t = null,
    u = (G) => {
      let I = (O) => {
          let Q = r;
          ((r = null), J.w.an(), Q && O && O(Q));
        },
        J = E("", G, () => I((O) => O.onHuy())),
        K = (O, Q, R) =>
          l({ chu: "", kieu: O, x: Q, y: G.nutY, w: 150, h: 65, vao: J.el, onBam: R }),
        L = K("to", 379, () => r && r.onXem && r.onXem()),
        M = K("vang", 569, () => I((O) => O.onDongY())),
        N = K("to", 759, () => I((O) => O.onHuy()));
      return { h: J, nutXem: L, nutDongY: M, nutHuy: N };
    },
    z = u(X),
    F = u(P);
  o.mo = (G) => {
    if (r && r !== G && (r.loai === "song-tu" || r.loai === "tri-lieu")) {
      let O = r;
      ((r = null), O.onHuy());
    }
    ((r = G), t && t.h.w.an());
    let {
      h: I,
      nutXem: J,
      nutDongY: K,
      nutHuy: L,
    } = (t = G.loai === "song-tu" || G.loai === "tri-lieu" ? F : z);
    (I.w.tieuDe(G.tieuDe || ""),
      I.anh.datAnh(G.anh || ""),
      I.o.forEach((Q, R) => d(Q, G.dong[R])),
      G.loiDoan
        ? (I.loi.replaceChildren(m("div", "", "")),
          I.loi.firstChild.append(
            ...G.loiDoan.map(([Q, R]) => m("span", R ? "mhh-moi-xanh" : "", Q)),
          ))
        : (I.loi.textContent = G.loi));
    let M = !!(G.xem && G.onXem);
    (J.classList.toggle("hidden", !M),
      J.datChu(G.xem || ""),
      K.datChu(G.dongY),
      K.datTat(!!G.tatDongY),
      L.datChu(G.huy));
    let N = String(G.dongY || "").length > 16 ? 190 : 150;
    return (
      K.style.setProperty("--mk-w", N + "px"),
      n(K, { x: (M ? 569 : 472) - (N - 150) / 2, w: N }),
      n(L, { x: M ? 759 : 662 }),
      I.w.hien(),
      !0
    );
  };
}
function B() {
  let r = null,
    t = E(q["打探玩家"], { ...X, nen: [["nen-do", 382, 252, 524, 154]] }, () => r && r.dong());
  (l({
    chu: q["SnoopEnemyPanel#打探"],
    kieu: "vang",
    x: 472,
    y: 415,
    w: 150,
    h: 65,
    vao: t.el,
    onBam: () => r && r.thamDo(),
  }),
    l({
      chu: q["取消"],
      kieu: "to",
      x: 662,
      y: 415,
      w: 150,
      h: 65,
      vao: t.el,
      onBam: () => r && r.dong(),
    }));
  let u = String(q["SnoopEnemyPanel#玩家所在坐标"])
      .split("\x0a")
      .map((F) => F.replace(/[:\s　]+$/u, "")),
    z = (F) => {
      ((r = F),
        t.anh.datAnh(F.anh),
        d(t.o[0], [u[0], (F.ten + "\x20" + F.cap).trim()]),
        d(t.o[1], null),
        d(t.o[2], [u[1], F.banDo]),
        d(t.o[3], [u[2], F.toaDo]),
        (t.loi.textContent = F.lyDo || q["SnoopEnemyPanel#打探玩家当前所在"]),
        t.loi.classList.toggle("mhh-do", !!F.lyDo));
    };
  p.doTim = {
    mo(F) {
      (z(F), t.w.hien());
    },
    ve: z,
    dong() {
      t.w.an();
    },
  };
}
export { b as dung };
