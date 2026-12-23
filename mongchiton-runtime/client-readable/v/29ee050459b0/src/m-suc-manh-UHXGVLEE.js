import { c as d } from "./chunk-2JZK73XR.js";
import { g as e, i as f } from "./chunk-4SVFHYZU.js";
import { e as g, f as h } from "./chunk-6W54ZZM5.js";
import {
  A as i,
  D as k,
  E as m,
  J as n,
  r as o,
  s as r,
  v as s,
  w as t,
} from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { c as u, f as v, g as x, h as y } from "./chunk-RJC3Z6RT.js";
import "./chunk-4GUBAJLP.js";
import "./chunk-RASGG3N6.js";
import "./chunk-WKYB46DC.js";
import "./chunk-SNXVMVMG.js";
import "./chunk-OB2HLUMW.js";
import "./chunk-Q6UOY3MJ.js";
import "./chunk-7ANFNOD6.js";
import "./chunk-4STKYQAT.js";
import "./chunk-FFIQRTQH.js";
import "./chunk-F5NKVFOB.js";
import "./chunk-Y4HCLIUF.js";
import { a as D } from "./chunk-OIG7TE4W.js";
import "./chunk-7VKXULTS.js";
import "./chunk-G4B32ENP.js";
import "./chunk-6FNWBOG3.js";
import "./chunk-NYNBJRZB.js";
import "./chunk-VJNV44KA.js";
import "./chunk-ASOPM3FN.js";
import "./chunk-QMGGJAR7.js";
import "./chunk-NR7G7JTR.js";
import "./chunk-TALRHGFH.js";
import "./chunk-ZSJPWQZ5.js";
import "./chunk-6XJ2E2W6.js";
import "./chunk-HROAJWRT.js";
import "./chunk-UHNAHVYH.js";
import "./chunk-KWP3NJEU.js";
import "./chunk-77CHULEZ.js";
import "./chunk-NOBUJN2N.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import "./chunk-OHRQIGPL.js";
import "./chunk-QFW2SN56.js";
import "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-5LYL4IQS.js";
import "./chunk-WOT6VMZA.js";
var Z = 395,
  tt = 36,
  V = 45,
  nt = 829,
  ot = 265,
  j = 675,
  W = 395,
  et = 425,
  A = 245,
  S = (I) =>
    String(I)
      .replace(/\s*[:：]\s*$/, "")
      .trim();
function st(I) {
  let J = /^(.*)[:：]\s*(\S*)$/.exec(I);
  return J ? [J[1].trim(), J[2]] : [I, ""];
}
function at(I) {
  let J = [],
    L = Math.max(I.left.length, I.right.length);
  for (let O = 0; O < L; O++) for (let Q of [I.left, I.right]) O < Q.length && J.push(st(Q[O]));
  return J;
}
function H(I, J, L, O, Q, T) {
  let U = r(o("div", "msm-i msm-i-" + J), { x: L, y: O, w: Q, h: T });
  return (I.append(U), U);
}
function N(I, J, L, O, Q, T, U) {
  let a0 = r(o("div", "mnv-t " + (L || ""), J), { x: O, y: Q, w: T, h: U });
  return (I.append(a0), a0);
}
function ht(O) {
  let a0 = O.game && O.game.power,
    a1 = a0 && a0.window;
  if (!a1) return;
  (O.addStyle("css/m/thuoc-tinh.css"),
    O.addStyle("css/m/suc-manh.css"),
    a1.root.classList.add("msm-an"));
  let a2 = i({
    tieuDe: D["战斗力评定"],
    x: 396,
    y: 128,
    w: 428,
    h: 490,
    tieuDeW: 300,
    ten: "msm",
    onDong: () => a1.close(),
  });
  (H(a2.el, "trai", 416, 312, 187, 286),
    H(a2.el, "nen", 416, 320, 185.4, 258.2),
    H(a2.el, "buc", 430.5, 527.5, 156.5, 63.5));
  let a3 = r(o("div", "msm-hinh"), { x: 508.6 - 115 * 0.96, y: 555.5 - 260 * 0.96, w: 0, h: 0 });
  ((a3.style.transform = "scale(0.96)"), a3.append(a1.figure.node), a2.el.append(a3));
  let a4 = e();
  r(a4.el.querySelector(".mk-hop-toi"), { x: 625 });
  let a5 = f(a2.el, () => a4.hien(a1.star.counts));
  r(a5.el, { x: 543, y: 320 });
  let a6 = N(a2.el, S(D["战力排名："]), "mnv-ngoc", 424, 322, 116, 27),
    a7 = N(a2.el, "", "mnv-vang", 424, 349, 116, 27);
  H(a2.el, "info", 416.4, 168.4, 388, 133);
  let a8 = r(o("div", "msm-dau"), { x: 457.8, y: 209.8, w: 51.1, h: 51.1 });
  a2.el.append(a8);
  let a9 = [
    ["姓名：", 174.4],
    ["等级：", 196.4],
    ["门派：", 218.4],
    ["帮派：", 240.4],
    ["配偶：", 262.4],
  ].map(
    ([ai, aj]) => (
      N(a2.el, S(ai === "门派：" ? v : D[ai]), "mnv-ngoc", 554.4, aj, 67, 27),
      N(a2.el, "", "mnv-vang", 627.4, aj, 170, 27)
    ),
  );
  (k({ x: 612, y: 313, w: 192, h: 72, vao: a2.el }),
    N(a2.el, D["综合战力评定："], "mnv-giua mnv-vang-vien", 622, 313, 172, 27));
  let aa = n({ x: 622, y: 345, w: 172, h: 30, chu: "", giua: !0, vao: a2.el }),
    ab = m({ x: nt, y: W, w: ot, h: 100, kieu: "meo", vao: a2.el });
  ab.classList.add("msm-tip");
  let ac = h({
    x: 10,
    y: 10,
    w: 245 + g + 4,
    h: 80,
    dongCao: V,
    ds: [],
    vao: ab,
    veDong: (ai, aj, ak) => {
      (ak.classList.add("msm-dong"),
        ak.classList.toggle("msm-dong--le", aj % 2 === 0),
        ak.classList.toggle("msm-dong--tong", !!ai.tong),
        ak.append(o("span", "msm-nhan", ai.nhan), o("span", "msm-so", ai.so)));
    },
  });
  ac.el.classList.add("msm-ds");
  let ad = 0,
    ae = [];
  for (let ai = 0; ai < 6; ai++) {
    let aj = s(t(o("button", "msm-the"), 192, 34, { y: 1 }));
    ((aj.type = "button"),
      r(aj, { x: 612, y: Z + tt * ai, w: 192, h: 34 }),
      aj.append(o("span", "msm-the-chu"), o("i", "msm-the-mui")),
      aj.addEventListener("click", () => {
        ((ad = ad === ai ? -1 : ai), ag());
      }),
      a2.them(aj),
      ae.push(aj));
  }
  function af(ak) {
    let al = ak[ad],
      am = [{ nhan: S(al.top), so: String(Math.trunc(al.value)), tong: !0 }];
    for (let [ar, as] of at(al)) am.push({ nhan: ar, so: as });
    let an = Math.min(et, 20 + V * am.length),
      ao = W + an > j ? j - an : W;
    (r(ab, { y: ao, h: an }),
      r(ac.el, { h: an - 20 }),
      (ac.el.firstChild.style.height = an - 20 + "px"),
      ac.datDs(am));
    for (let au of ac.el.querySelectorAll(".msm-nhan"))
      for (let av = 18; av > 10 && au.scrollWidth > au.clientWidth; av--)
        au.style.fontSize = av + "px";
    let ap = !ac.vs.node.classList.contains("hidden"),
      aq = ap ? A : A + g + 4;
    ((ac.el.style.width = aq + "px"),
      (ac.el.firstChild.style.width = A - (ap ? g + 4 : 0) + "px"),
      (ac.vs.node.style.left = (ap ? A - g : aq - g) + "px"));
  }
  function ag() {
    let ak = a1.info;
    if (!ak) return;
    let al = y(ak, (an) => (a1.env.itemName ? a1.env.itemName(an) : ""));
    ((a9[0].textContent = ":\x20" + a1.nameText.textContent),
      (a9[1].textContent = ":\x20" + a1.levelText.textContent),
      (a9[2].textContent = ":\x20" + a1.partyText.textContent),
      (a9[3].textContent = ":\x20" + (a1.info && a1.info.guild ? a1.info.guild : x)),
      (a9[4].textContent = ":\x20" + a1.spouseText.textContent),
      (a8.style.backgroundImage = a1.head.style.backgroundImage),
      aa.datChu(String(a1.totalText.textContent)));
    let am = ak.kind === u;
    ((a6.style.display = a7.style.display = am ? "" : "none"),
      (a7.textContent = am ? String(ak.rank) : ""),
      a5.dat(a1.star.counts),
      al.forEach((an, ao) => {
        (ae[ao].classList.toggle("is-mo", ao === ad), (ae[ao].firstChild.textContent = S(an.top)));
      }),
      ab.classList.toggle("is-mo", ad >= 0),
      ad >= 0 && af(al));
  }
  (d(a1, "setInfo", () => {
    ((ad = 0), ag());
  }),
    d(a1, "refreshNames", ag));
  function ah() {
    a1.visible && !a2.mo ? (a2.hien(), ag()) : !a1.visible && a2.mo && (a2.an(), a4.an());
  }
  (new MutationObserver(ah).observe(a1.root, { attributes: !0, attributeFilter: ["class"] }),
    d(a1, "open", ah),
    ah());
}
export { at as dongMuc, ht as dung };
