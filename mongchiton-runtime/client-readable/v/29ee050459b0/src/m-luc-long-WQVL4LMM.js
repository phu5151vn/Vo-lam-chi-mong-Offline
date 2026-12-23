import "./chunk-6W54ZZM5.js";
import { A as d, C as e, D as f, R as i, T as j, r as l, s as m } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { k as n } from "./chunk-RNZ24AE2.js";
import "./chunk-NDB5GIWL.js";
import "./chunk-WK56O7VB.js";
import { a as o } from "./chunk-7VKXULTS.js";
import "./chunk-6FNWBOG3.js";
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
var y = 1.4;
function N(q) {
  let r = {};
  q.bus.emit("attr:m-noi", r);
  let s = {};
  (q.bus.emit("luclong:m-noi", s),
    !(!r.panel || !s.pages) &&
      (q.addStyle("css/m/luc-long.css"),
      w(s.pages.long, s.tabs.long.charWin, s.tabs.long.tab, r.panel, "mll-win"),
      w(s.pages.dieu, s.tabs.dieu.charWin, s.tabs.dieu.tab, r.panel, "mll-win mll-dieu")));
}
function T(q, r) {
  let s = r.view("luclong"),
    u = r.win.tabs.items.get("luclong");
  return !s || !u
    ? !1
    : (q.addStyle("css/m/luc-long.css"),
      w(s.m.page, r.win.root, u.button, r.panel, "mll-win mll-xem"),
      !0);
}
function w(q, r, s, z, B) {
  let D = d({
    tieuDe: o["人物属性"],
    x: 84,
    y: 51,
    w: 1108,
    h: 625,
    tieuDeW: 385,
    ten: B,
    onDong: () => z.close(),
  });
  f({ x: 94, y: 132, w: 1088, h: 534, vao: D.el });
  let E = m(l("div", "mll-abs"), { x: 0, y: 0, w: 0, h: 0 });
  D.el.append(E);
  let F = () => {
      E.textContent = "";
      let K = [...r.querySelectorAll(".cp-menu > .cp-menu-btn")].filter(
          (U) => !U.classList.contains("hidden"),
        ),
        M = [...z.root.querySelectorAll(".wp-tabs > button")].filter(
          (U) => !U.classList.contains("hidden"),
        ),
        P = (U) => (U.textContent || "").trim(),
        Q = e({
          ds: K.map(P),
          x: 104,
          y: 142,
          kieu: "trai",
          vao: E,
          chon: Math.max(0, K.indexOf(s)),
          onChon: (U) => {
            (Q.datChon(Math.max(0, K.indexOf(s))), K[U] !== s && K[U].click());
          },
        }),
        R = e({
          ds: M.length ? M.map(P) : [o["角色"]],
          x: M.length > 2 ? 369 : 459.5,
          y: 84,
          kieu: "ngang",
          vao: E,
          onChon: (U) => {
            (R.datChon(0), M[U] && M[U].click());
          },
        });
    },
    G = m(l("div", "mll-khung"), { x: 330, y: 140, w: 404 * y, h: 366 * y });
  ((q.root.style.transformOrigin = "0 0"),
    (q.root.style.transform = "scale(" + y + ")"),
    G.append(q.root),
    D.el.append(G));
  for (let K of q.lines)
    j(K.label, (M) => {
      let P = n(K.g)
        .filter((Q) => Q.text !== "\x0a")
        .map((Q) => ({ chu: Q.text, kieu: "mo-ta" }));
      return i({ neo: K.label, w: 560, dong: P, xuyen: M });
    });
  let H = B.includes("mll-dieu") ? "mll-an2" : "mll-an",
    I = new Set(),
    J = () => {
      let M =
        !r.classList.contains("hidden") &&
        q.visible &&
        !r.classList.contains("kf-on") &&
        !r.classList.contains("wp-on");
      if ((r.classList.toggle(H, M), M && !D.mo ? (F(), D.hien()) : !M && D.mo && D.an(), M)) {
        let P = parseInt(D.el.style.zIndex, 10);
        for (let Q of document.querySelectorAll(".mk-frame:not(.hidden):not(.mk-full)"))
          Q !== D.el && parseInt(Q.style.zIndex, 10) < P && (Q.classList.add(H), I.add(Q));
      } else (I.forEach((R) => R.classList.remove(H)), I.clear());
    };
  (new MutationObserver(J).observe(r, { attributes: !0, attributeFilter: ["class"] }),
    new MutationObserver(J).observe(q.root, { attributes: !0, attributeFilter: ["class"] }),
    J());
}
export { N as dung, T as dungXem };
