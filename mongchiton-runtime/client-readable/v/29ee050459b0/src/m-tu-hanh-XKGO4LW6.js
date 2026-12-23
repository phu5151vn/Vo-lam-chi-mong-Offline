import { f as d } from "./chunk-SQFYRXZQ.js";
import "./chunk-6W54ZZM5.js";
import {
  A as e,
  C as g,
  D as h,
  E as i,
  F as j,
  G as l,
  R as m,
  T as n,
  r as o,
  s as p,
} from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { a as q, b as r, d as t } from "./chunk-AHDH7ZH5.js";
import "./chunk-RPVXSAR3.js";
import "./chunk-WK56O7VB.js";
import "./chunk-7ANFNOD6.js";
import { a as u } from "./chunk-7VKXULTS.js";
import "./chunk-G4B32ENP.js";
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
var T = 1.3,
  w = (x, z, A, B, E, F, H) => {
    let J = p(o("div", "mth-t " + (A || ""), z), { x: B, y: E, w: F, h: H });
    return (x.append(J), J);
  };
function P(x) {
  let z = {};
  x.bus.emit("attr:m-noi", z);
  let A = {};
  (x.bus.emit("tuhanh:m-noi", A),
    !(!z.panel || !A.page) &&
      (x.addStyle("css/m/tu-hanh.css"),
      $(x, { page: A.page, tab: A.tab, charWin: A.charWin, panel: z.panel }, !1)));
}
function Q(x, z) {
  let A = z.view("tuhanh"),
    B = z.win.tabs.items.get("tuhanh");
  return !A || !B
    ? !1
    : (x.addStyle("css/m/tu-hanh.css"),
      $(x, { page: A.m.page, tab: B.button, charWin: z.win.root, panel: z.panel }, !0),
      !0);
}
function $(J, { page: K, tab: R, charWin: U, panel: V }, W) {
  let X = e({
    tieuDe: u["人物属性"],
    x: 84,
    y: 51,
    w: 1108,
    h: 625,
    tieuDeW: 385,
    ten: "mth-win",
    onDong: () => V.close(),
  });
  h({ x: 94, y: 132, w: 1088, h: 534, vao: X.el });
  let Y = p(o("div", "mth-abs"), { x: 0, y: 0, w: 0, h: 0 });
  X.el.append(Y);
  let Z = () => {
      Y.textContent = "";
      let aa = [...U.querySelectorAll(".cp-menu > .cp-menu-btn")].filter(
          (af) => !af.classList.contains("hidden"),
        ),
        ab = [...V.root.querySelectorAll(".wp-tabs > button")].filter(
          (af) => !af.classList.contains("hidden"),
        ),
        ac = (af) => (af.textContent || "").trim(),
        ad = g({
          ds: aa.map(ac),
          x: 104,
          y: 142,
          kieu: "trai",
          vao: Y,
          chon: Math.max(0, aa.indexOf(R)),
          onChon: (af) => {
            (ad.datChon(Math.max(0, aa.indexOf(R))), aa[af] !== R && aa[af].click());
          },
        }),
        ae = g({
          ds: ab.length ? ab.map(ac) : [u["角色"]],
          x: ab.length > 2 ? 369 : 459.5,
          y: 84,
          kieu: "ngang",
          vao: Y,
          onChon: (af) => {
            (ae.datChon(0), ab[af] && ab[af].click());
          },
        });
    },
    a0 = p(o("div", "mth-vung"), { x: 316, y: 150, w: 404 * T, h: 367 * T });
  ((K.root.style.transformOrigin = "0 0"),
    (K.root.style.transform = "scale(" + T + ")"),
    a0.append(K.root),
    X.el.append(a0));
  for (let aa of [K.startBtn, K.autoBtn, K.buyBtn]) aa.classList.add("mth-pc");
  (n(K.top, (ab) => m({ neo: K.top, w: 420, dong: [{ chu: r.topTip, kieu: "mo-ta" }], xuyen: ab })),
    n(K.hidden, (ab) =>
      m({
        neo: K.hidden,
        w: 460,
        dong: r.hiddenTip.map((ac) => ({ chu: ac, kieu: "mo-ta" })),
        xuyen: ab,
      }),
    ),
    i({ x: 880, y: 152, w: 284, h: 494, kieu: "toi", vao: X.el }));
  let a1 = w(X.el, "", "mth-cam mth-giua", 888, 170, 268, 27);
  j({ chu: q["修行值"], x: 896, y: 212, w: 252, vao: X.el });
  let a2 = w(X.el, "", "mth-ngoc mth-giua", 888, 250, 268, 27),
    a3 = w(X.el, "", "mth-giua", 888, 284, 268, 27),
    a4 = W
      ? null
      : l({
          ct: "tuhanh.linhngo",
          chu: r.start,
          x: 912,
          y: 362,
          w: 220,
          vao: X.el,
          onBam: () => K.hooks.onStart(),
        }),
    a5 = W
      ? null
      : l({
          ct: "tuhanh.linhngo",
          chu: r.auto,
          kieu: "vang",
          x: 912,
          y: 444,
          w: 220,
          vao: X.el,
          onBam: () => K.hooks.onAuto(),
        });
  W ||
    l({
      chu: r.buy,
      kieu: "nho",
      x: 962,
      y: 560,
      w: 120,
      vao: X.el,
      onBam: () => K.st && K.hooks.onBuy(K.st.item),
    });
  let a6 = w(X.el, r.closed, "mth-do mth-giua", 316, 610, 525, 27),
    a7 = () => {
      let ab = K.st;
      if (!ab || (a6.classList.toggle("hidden", ab.open), ab.total === 0)) return;
      let ac = t(ab);
      ((a1.textContent = ab.name),
        (a2.textContent = Math.min(ab.bar, ab.max) + "/" + ab.max),
        (a3.textContent =
          ab.view < ab.learned + 1
            ? r.learned
            : ab.view === ab.learned + 1
              ? W
                ? r.learning
                : ""
              : r.notYet),
        !W &&
          (a4.datChu(ac.start ? r.start : ac.label),
          a4.datTat(K.startBtn.disabled),
          a5.classList.toggle("hidden", !ac.autoShown),
          a5.datChu(K.auto ? r.stop : r.auto),
          a5.datTat(K.autoBtn.disabled)));
    };
  (d(K, "setState", a7), d(K, "setAuto", a7), d(K, "progress", a7));
  let a8 = new Set(),
    a9 = () => {
      let ab =
        !U.classList.contains("hidden") &&
        K.visible &&
        !U.classList.contains("kf-on") &&
        !U.classList.contains("wp-on");
      if (
        (U.classList.toggle("mth-an", ab),
        ab && !X.mo ? (Z(), X.hien(), a7()) : !ab && X.mo && X.an(),
        ab)
      ) {
        let ac = parseInt(X.el.style.zIndex, 10);
        for (let ad of document.querySelectorAll(".mk-frame:not(.hidden):not(.mk-full)"))
          ad !== X.el &&
            parseInt(ad.style.zIndex, 10) < ac &&
            (ad.classList.add("mth-an"), a8.add(ad));
      } else (a8.forEach((ae) => ae.classList.remove("mth-an")), a8.clear());
    };
  (new MutationObserver(a9).observe(U, { attributes: !0, attributeFilter: ["class"] }),
    new MutationObserver(a9).observe(K.root, { attributes: !0, attributeFilter: ["class"] }),
    a9());
}
export { P as dung, Q as dungXem };
