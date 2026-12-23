import "./chunk-6W54ZZM5.js";
import { A as d, C as e, D as h, R as i, T as j, r as n, s as o } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { k as q } from "./chunk-V25OWYHH.js";
import "./chunk-WK56O7VB.js";
import { a as r } from "./chunk-7VKXULTS.js";
import "./chunk-6FNWBOG3.js";
import "./chunk-NYNBJRZB.js";
import "./chunk-VJNV44KA.js";
import "./chunk-ASOPM3FN.js";
import "./chunk-QMGGJAR7.js";
import "./chunk-NR7G7JTR.js";
import "./chunk-TALRHGFH.js";
import "./chunk-KSZHFDRR.js";
import "./chunk-6KYLOUH7.js";
import "./chunk-6XJ2E2W6.js";
import "./chunk-HROAJWRT.js";
import "./chunk-UHNAHVYH.js";
import "./chunk-KWP3NJEU.js";
import "./chunk-PI46AC43.js";
import "./chunk-77CHULEZ.js";
import "./chunk-NOBUJN2N.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import "./chunk-XED3VBF3.js";
import "./chunk-OHRQIGPL.js";
import "./chunk-R5MHLD4X.js";
import "./chunk-QFW2SN56.js";
import "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
var p = 1.4,
  w = 1.4,
  G = (s) => s.replace(/ {2,}/g, (u) => "\u00a0".repeat(u.length));
function _(s) {
  let u = {};
  s.bus.emit("attr:m-noi", u);
  let y = {};
  (s.bus.emit("honhoan:m-noi", y),
    !(!u.panel || !y.page) &&
      (s.addStyle("css/m/hon-hoan.css"), C(y.page, y.charWin, y.tab, u.panel, "mhh-win"), I(y)));
}
function H(s, u) {
  let y = u.view("honhoan"),
    z = u.win.tabs.items.get("honhoan");
  return !y || !z
    ? !1
    : (s.addStyle("css/m/hon-hoan.css"),
      C(y.m.page, u.win.root, z.button, u.panel, "mhh-win mhh-xem"),
      !0);
}
function C(s, z, A, B, D) {
  let E = d({
    tieuDe: r["人物属性"],
    x: 84,
    y: 51,
    w: 1108,
    h: 625,
    tieuDeW: 385,
    ten: D,
    onDong: () => B.close(),
  });
  h({ x: 94, y: 132, w: 1088, h: 534, vao: E.el });
  let F = o(n("div", "mhh-abs"), { x: 0, y: 0, w: 0, h: 0 });
  E.el.append(F);
  let J = () => {
      F.textContent = "";
      let P = [...z.querySelectorAll(".cp-menu > .cp-menu-btn")].filter(
          (V) => !V.classList.contains("hidden"),
        ),
        Q = [...B.root.querySelectorAll(".wp-tabs > button")].filter(
          (V) => !V.classList.contains("hidden"),
        ),
        R = (V) => (V.textContent || "").trim(),
        T = e({
          ds: P.map(R),
          x: 104,
          y: 142,
          kieu: "trai",
          vao: F,
          chon: Math.max(0, P.indexOf(A)),
          onChon: (V) => {
            (T.datChon(Math.max(0, P.indexOf(A))), P[V] !== A && P[V].click());
          },
        }),
        U = e({
          ds: Q.length ? Q.map(R) : [r["角色"]],
          x: Q.length > 2 ? 369 : 459.5,
          y: 84,
          kieu: "ngang",
          vao: F,
          onChon: (V) => {
            (U.datChon(0), Q[V] && Q[V].click());
          },
        });
    },
    K = o(n("div", "mhh-khung"), { x: 330, y: 138, w: 403 * p, h: 365 * p });
  ((s.root.style.transformOrigin = "0 0"),
    (s.root.style.transform = "scale(" + p + ")"),
    K.append(s.root),
    E.el.append(K),
    j(s.btnGuide, (P) =>
      i({ neo: s.btnGuide, w: 620, dong: q.map((Q) => ({ chu: G(Q), kieu: "mo-ta" })), xuyen: P }),
    ));
  let M = new Set(),
    N = () => {
      let P =
        !z.classList.contains("hidden") &&
        s.visible &&
        !z.classList.contains("kf-on") &&
        !z.classList.contains("wp-on");
      if (
        (z.classList.toggle("mhh-an", P), P && !E.mo ? (J(), E.hien()) : !P && E.mo && E.an(), P)
      ) {
        let Q = parseInt(E.el.style.zIndex, 10);
        for (let R of document.querySelectorAll(".mk-frame:not(.hidden):not(.mk-full)"))
          R !== E.el &&
            !R.classList.contains("mhh-bagwin") &&
            parseInt(R.style.zIndex, 10) < Q &&
            (R.classList.add("mhh-an"), M.add(R));
      } else (M.forEach((T) => T.classList.remove("mhh-an")), M.clear());
    };
  (new MutationObserver(N).observe(z, { attributes: !0, attributeFilter: ["class"] }),
    new MutationObserver(N).observe(s.root, { attributes: !0, attributeFilter: ["class"] }),
    N());
}
function I(s) {
  let u = d({
      tieuDe: "Hồn Cốt Ngoại Phụ",
      x: 330,
      y: 110,
      w: 620,
      h: 500,
      tieuDeW: 300,
      ten: "mhh-win mhh-bagwin",
      onDong: () => {},
    }),
    y = o(n("div", "mhh-khung mhh-khung-bag"), { x: 360, y: 168, w: 372 * w, h: 303 * w });
  ((s.bag.root.style.transformOrigin = "0 0"),
    (s.bag.root.style.transform = "scale(" + w + ")"),
    y.append(s.bag.root),
    u.el.append(y),
    (s.ext.shown = () => u.mo),
    (s.ext.open = () => {
      (u.hien(), s.bag.render());
    }),
    (s.ext.close = () => {
      u.mo && u.an();
    }));
}
export { _ as dung, H as dungXem };
