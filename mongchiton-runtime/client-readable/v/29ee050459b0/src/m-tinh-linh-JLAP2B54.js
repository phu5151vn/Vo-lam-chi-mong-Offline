import "./chunk-6W54ZZM5.js";
import { A as d, C as e, D as g, R as h, T as i, r as j, s as l } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { b as m } from "./chunk-AWNPVHH5.js";
import "./chunk-WK56O7VB.js";
import { a as n } from "./chunk-7VKXULTS.js";
import "./chunk-6FNWBOG3.js";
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
var y = 1.4;
function M(q) {
  let r = {};
  q.bus.emit("attr:m-noi", r);
  let s = {};
  (q.bus.emit("tinhlinh:m-noi", s),
    !(!r.panel || !s.page) &&
      (q.addStyle("css/m/tinh-linh.css"), C(s.page, s.charWin, s.tab, r.panel, "mtl-win")));
}
function T(q, s) {
  let u = s.view("tinhlinh"),
    z = s.win.tabs.items.get("tinhlinh");
  return !u || !z
    ? !1
    : (q.addStyle("css/m/tinh-linh.css"),
      C(u.m.page, s.win.root, z.button, s.panel, "mtl-win mtl-xem"),
      !0);
}
function C(q, s, z, B, D) {
  let E = d({
    tieuDe: n["人物属性"],
    x: 84,
    y: 51,
    w: 1108,
    h: 625,
    tieuDeW: 385,
    ten: D,
    onDong: () => B.close(),
  });
  g({ x: 94, y: 132, w: 1088, h: 534, vao: E.el });
  let F = l(j("div", "mtl-abs"), { x: 0, y: 0, w: 0, h: 0 });
  E.el.append(F);
  let G = () => {
      F.textContent = "";
      let K = [...s.querySelectorAll(".cp-menu > .cp-menu-btn")].filter(
          (U) => !U.classList.contains("hidden"),
        ),
        N = [...B.root.querySelectorAll(".wp-tabs > button")].filter(
          (U) => !U.classList.contains("hidden"),
        ),
        P = (U) => (U.textContent || "").trim(),
        Q = e({
          ds: K.map(P),
          x: 104,
          y: 142,
          kieu: "trai",
          vao: F,
          chon: Math.max(0, K.indexOf(z)),
          onChon: (U) => {
            (Q.datChon(Math.max(0, K.indexOf(z))), K[U] !== z && K[U].click());
          },
        }),
        R = e({
          ds: N.length ? N.map(P) : [n["角色"]],
          x: N.length > 2 ? 369 : 459.5,
          y: 84,
          kieu: "ngang",
          vao: F,
          onChon: (U) => {
            (R.datChon(0), N[U] && N[U].click());
          },
        });
    },
    H = l(j("div", "mtl-khung"), { x: 330, y: 140, w: 404 * y, h: 366 * y });
  ((q.root.style.transformOrigin = "0 0"),
    (q.root.style.transform = "scale(" + y + ")"),
    H.append(q.root),
    E.el.append(H));
  for (let K of q.lines)
    i(K.label, (N) => {
      if (!m(K.row)) return null;
      let P = K.row.tip.map((Q) => ({ chu: Q, kieu: "mo-ta" }));
      return h({ neo: K.label, w: 560, dong: P, xuyen: N });
    });
  let I = new Set(),
    J = () => {
      let N =
        !s.classList.contains("hidden") &&
        q.visible &&
        !s.classList.contains("kf-on") &&
        !s.classList.contains("wp-on");
      if (
        (s.classList.toggle("mtl-an", N), N && !E.mo ? (G(), E.hien()) : !N && E.mo && E.an(), N)
      ) {
        let P = parseInt(E.el.style.zIndex, 10);
        for (let Q of document.querySelectorAll(".mk-frame:not(.hidden):not(.mk-full)"))
          Q !== E.el && parseInt(Q.style.zIndex, 10) < P && (Q.classList.add("mtl-an"), I.add(Q));
      } else (I.forEach((R) => R.classList.remove("mtl-an")), I.clear());
    };
  (new MutationObserver(J).observe(s, { attributes: !0, attributeFilter: ["class"] }),
    new MutationObserver(J).observe(q.root, { attributes: !0, attributeFilter: ["class"] }),
    J());
}
export { M as dung, T as dungXem };
