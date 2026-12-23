import { f as g } from "./chunk-SQFYRXZQ.js";
import "./chunk-6W54ZZM5.js";
import {
  A as h,
  C as i,
  D as j,
  E as l,
  F as m,
  G as n,
  H as o,
  R as p,
  T as r,
  r as s,
  s as t,
} from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { a as u, b as v, c as w } from "./chunk-RCOOVB6R.js";
import "./chunk-RPVXSAR3.js";
import "./chunk-WK56O7VB.js";
import { a as x } from "./chunk-7VKXULTS.js";
import { a as y } from "./chunk-6FNWBOG3.js";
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
var T = 1.6,
  d = (A, D, E, H, J, K, O) => {
    let P = t(s("div", "mcz-t " + (E || ""), D), { x: H, y: J, w: K, h: O });
    return (A.append(P), P);
  };
function Z(R) {
  let U = {};
  R.bus.emit("attr:m-noi", U);
  let V = {};
  if ((R.bus.emit("congiap:m-noi", V), !U.panel || !V.page)) return;
  R.addStyle("css/m/con-giap.css");
  let { page: X, tab: Y, charWin: a0 } = V,
    a1 = U.panel,
    a2 = h({
      tieuDe: x["人物属性"],
      x: 84,
      y: 51,
      w: 1108,
      h: 625,
      tieuDeW: 385,
      ten: "mcz-win",
      onDong: () => a1.close(),
    });
  j({ x: 94, y: 132, w: 1088, h: 534, vao: a2.el });
  let a3 = t(s("div", "mcz-abs"), { x: 0, y: 0, w: 0, h: 0 });
  a2.el.append(a3);
  let a4 = () => {
      a3.textContent = "";
      let ai = [...a0.querySelectorAll(".cp-menu > .cp-menu-btn")].filter(
          (an) => !an.classList.contains("hidden"),
        ),
        aj = [...a1.root.querySelectorAll(".wp-tabs > button")].filter(
          (an) => !an.classList.contains("hidden"),
        ),
        ak = (an) => (an.textContent || "").trim(),
        al = i({
          ds: ai.map(ak),
          x: 104,
          y: 142,
          kieu: "trai",
          vao: a3,
          chon: Math.max(0, ai.indexOf(Y)),
          onChon: (an) => {
            (al.datChon(Math.max(0, ai.indexOf(Y))), ai[an] !== Y && ai[an].click());
          },
        }),
        am = i({
          ds: aj.length ? aj.map(ak) : [x["角色"]],
          x: aj.length > 2 ? 369 : 459.5,
          y: 84,
          kieu: "ngang",
          vao: a3,
          onChon: (an) => {
            (am.datChon(0), aj[an] && aj[an].click());
          },
        });
    },
    a5 = t(s("div", "mcz-vong"), { x: 300, y: 158, w: 404 * T, h: 300 * T });
  ((X.root.style.transformOrigin = "0 0"),
    (X.root.style.transform = "scale(" + T + ")"),
    a5.append(X.root),
    a2.el.append(a5));
  let a6 = [...X.root.querySelectorAll(".mr-btn")].find(
    (ai) => (ai.textContent || "").trim() === u.guide,
  );
  for (let ai of [
    X.root.firstElementChild,
    X.actBtn,
    a6,
    ...X.cols,
    X.cols[0].previousElementSibling,
  ])
    ai && ai.classList.add("mcz-pc");
  (X.btns.forEach((aj, ak) =>
    r(aj, (al) => {
      let am = X.st && X.st.rows[ak];
      if (!am) return null;
      let an = w(X.st, am).map((ao) => ({
        chu: ao.map(([ap]) => ap).join(""),
        mau: ao[ao.length - 1][1] === y.WHITE ? void 0 : ao[ao.length - 1][1],
        kieu: "mo-ta",
      }));
      return ((an[0].kieu = "dong"), p({ neo: aj, w: 400, dong: an, xuyen: al }));
    }),
  ),
    l({ x: 958, y: 152, w: 206, h: 494, kieu: "toi", vao: a2.el }));
  let a7 = d(a2.el, "", "mcz-cam mcz-giua", 966, 166, 190, 27),
    a8 = d(a2.el, "", "mcz-giua", 966, 196, 190, 27);
  m({ chu: u.plus.replace(/[:：]\s*$/, ""), x: 966, y: 236, w: 190, vao: a2.el });
  let a9 = [0, 1, 2, 3, 4].map((aj) => d(a2.el, "", "mcz-ngoc", 980, 274 + aj * 32, 170, 27)),
    aa = d(a2.el, "", "mcz-xanh mcz-slab", 972, 440, 180, 110),
    ab = n({
      ct: "congiap.kichhoat",
      chu: u.act,
      x: 991,
      y: 572,
      w: 140,
      vao: a2.el,
      onBam: () => X.hooks.onAct(X.pick),
    });
  n({ chu: u.guide, kieu: "nho", x: 810, y: 160, vao: a2.el, onBam: () => X.hooks.onGuide() });
  let ac = d(a2.el, u.closed, "mcz-do mcz-giua", 300, 600, 640, 27),
    ad = () => {
      let aj = X.st,
        ak = aj && aj.rows[X.pick - 1];
      if (!ak) return;
      let al = v(aj, ak.id);
      ((a7.textContent = ak.name),
        (a8.textContent = al === 0 ? u.off : al === 1 ? u.can : u.on),
        a8.classList.toggle("mcz-do", al === 0),
        [u.atk + ak.atk, u.def + ak.def, u.hp + ak.hp, u.mp + ak.mp, u.sp + ak.sp].forEach(
          (am, an) => {
            a9[an].textContent = am;
          },
        ),
        (aa.textContent = ak.time),
        ab.classList.toggle("hidden", al === 2),
        ab.datTat(X.actBtn.disabled),
        ac.classList.toggle("hidden", aj.open));
    };
  g(X, "select", ad);
  let ae = h({ tieuDe: u.guide, w: 700, h: 470, ten: "mcz-hd", onDong: () => {} });
  j({ x: ae.x + 14, y: ae.y + 76, w: ae.w - 28, h: ae.h - 160, vao: ae.el });
  let af = d(ae.el, "", "mcz-slab mcz-hd-chu", ae.x + 28, ae.y + 84, ae.w - 56, ae.h - 176);
  (u.guideText.forEach(([aj, ak]) => {
    let al = s("div", "", aj);
    ((al.style.color = ak), af.append(al));
  }),
    o(ae, [n({ chu: u.close, w: 140, vao: ae.el, onBam: () => ae.dong() })], { gap: 9 }),
    (X.hooks.onGuide = () => ae.hien()));
  let ag = new Set(),
    ah = () => {
      let aj =
        !a0.classList.contains("hidden") &&
        X.visible &&
        !a0.classList.contains("kf-on") &&
        !a0.classList.contains("wp-on");
      if (
        (a0.classList.toggle("mcz-an", aj),
        aj && !a2.mo ? (a4(), a2.hien(), ad()) : !aj && a2.mo && (a2.an(), ae.an()),
        aj)
      ) {
        let ak = parseInt(a2.el.style.zIndex, 10);
        for (let al of document.querySelectorAll(".mk-frame:not(.hidden):not(.mk-full)"))
          al !== a2.el &&
            al !== ae.el &&
            parseInt(al.style.zIndex, 10) < ak &&
            (al.classList.add("mcz-an"), ag.add(al));
      } else (ag.forEach((am) => am.classList.remove("mcz-an")), ag.clear());
    };
  (new MutationObserver(ah).observe(a0, { attributes: !0, attributeFilter: ["class"] }),
    new MutationObserver(ah).observe(X.root, { attributes: !0, attributeFilter: ["class"] }),
    ah());
}
export { Z as dung };
