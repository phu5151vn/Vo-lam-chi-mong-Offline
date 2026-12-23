import {
  a as d,
  b as e,
  c as f,
  d as g,
  e as h,
  f as i,
  g as k,
  i as l,
} from "./chunk-SQFYRXZQ.js";
import { c as m } from "./chunk-6W54ZZM5.js";
import {
  A as n,
  C as o,
  D as p,
  G as q,
  O as t,
  R as u,
  T as w,
  r,
  s as y,
  v as A,
  w as C,
  z as D,
} from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { b as E, c as G } from "./chunk-L2OVN5UU.js";
import "./chunk-XFIO246W.js";
import { E as H, a as J } from "./chunk-RPVXSAR3.js";
import "./chunk-AKQ5CMMW.js";
import { g as L, q as M } from "./chunk-WK56O7VB.js";
import { a as N, e as O } from "./chunk-6FNWBOG3.js";
import "./chunk-KSZHFDRR.js";
import "./chunk-6KYLOUH7.js";
import "./chunk-6XJ2E2W6.js";
import "./chunk-HROAJWRT.js";
import "./chunk-UHNAHVYH.js";
import "./chunk-KWP3NJEU.js";
import { m as P } from "./chunk-PI46AC43.js";
import "./chunk-77CHULEZ.js";
import "./chunk-NOBUJN2N.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import "./chunk-XED3VBF3.js";
import "./chunk-OHRQIGPL.js";
import "./chunk-R5MHLD4X.js";
import "./chunk-QFW2SN56.js";
import { i as S } from "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
var R = { x: 318, y: 156, he: 0.85 },
  gt = { x: 560, y: 160, w: 251, h: 296 };
function ht(T, a0) {
  T.replaceChildren();
  for (let a1 of a0) {
    let a2 = r("div");
    for (let a3 of a1) {
      let a4 = r("span", "", a3.t);
      ((a4.style.color = a3.c), a2.append(a4));
    }
    T.append(a2);
  }
}
function Lt(T) {
  let a0 = {};
  T.bus.emit("attr:m-noi", a0);
  let a1 = {};
  if ((T.bus.emit("meridian:m-noi", a1), !a0.panel || !a1.jingjie)) return;
  (T.addStyle("css/m/kinh-mach.css"), T.addStyle("css/m/canh-gioi.css"));
  let { jingjie: a2, cx: a3 } = a1,
    a4 = pt(a2, a3);
  ut(a0.panel, a2, a3, a4);
}
function $t(T, a0) {
  let a1 = a0.view("jingjie");
  return a1
    ? (T.addStyle("css/m/kinh-mach.css"),
      T.addStyle("css/m/canh-gioi.css"),
      ut(a0.panel, a1.m.page, a1.m.cx, { dongNeuMo() {} }),
      !0)
    : !1;
}
function ut(a0, a1, a2, a3) {
  let a4 = n({
    tieuDe: "Thuộc tính",
    x: 86,
    y: 51,
    w: 1108,
    h: 625,
    tieuDeW: 385,
    ten: "mkm-cg",
    onDong: () => a0.close(),
  });
  (p({ x: 94, y: 132, w: 1088, h: 534, vao: a4.el }), f(a4.el, "rl-nen", 291, 143.5, 880, 451));
  let a5 = y(r("div", "mkm-the"), { x: 0, y: 0, w: 0, h: 0 });
  a4.el.append(a5);
  let a6 = d(a4),
    a7 = null,
    a8 = [],
    a9 = () => {
      ((a5.textContent = ""),
        (a8 = [...a0.root.querySelectorAll(".cp-menu > .cp-menu-btn")].filter(
          (aq) => !aq.classList.contains("hidden"),
        )));
      let an = [...a0.root.querySelectorAll(".wp-tabs > button")].filter(
          (aq) => !aq.classList.contains("hidden"),
        ),
        ao = (aq) => (aq.textContent || "").trim();
      a7 = o({
        ds: a8.map(ao),
        x: 104,
        y: 142,
        kieu: "trai",
        vao: a5,
        onChon: (aq) => a8[aq] && a8[aq].click(),
      });
      let ap = o({
        ds: an.map(ao),
        x: an.length > 2 ? 369 : 459.5,
        y: 84,
        kieu: "ngang",
        vao: a5,
        onChon: (aq) => {
          (an[aq].click(), ap.datChon(0));
        },
      });
      ap.datChon(
        Math.max(
          0,
          an.findIndex((aq) => aq.classList.contains("is-down")),
        ),
      );
    },
    aa = y(r("div", "mkm-cg-cot"), { x: R.x, y: R.y, w: 184, h: 365 });
  ((aa.style.transform = "scale(" + R.he + ")"),
    aa.append(L("ui.char.jingjie.bg1", 0, 0), a1.btns),
    (a1.btns.style.left = "-1px"),
    (a1.btns.style.top = "-2px"),
    a4.el.append(aa));
  let ab = y(r("img", "mkm-cg-hinh"), gt);
  ((ab.alt = ""),
    (ab.draggable = !1),
    a4.el.append(ab),
    g(a4.el, J["本境界获得属性提升："].trim(), "mkm-xanh mkm-cg-nhan", 902, 155, 262, 27));
  let ac = [];
  for (let an = 0; an < 8; an++)
    ac.push({
      nhan: g(a4.el, "", "mkm-ngoc mkm-cg-nhan", 902, 187 + 32 * an, 150, 27),
      so: g(a4.el, "", "mkm-cg-so", 1052, 187 + 32 * an, 112, 27),
    });
  let ad = g(
    a4.el,
    J["境界-位列仙班已激活"].trim(),
    "mkm-do-nhat mkm-cg-nhan mkm-bam",
    902,
    443,
    262,
    27,
  );
  (w(ad, (ao) =>
    u({
      neo: ad,
      xuyen: ao,
      w: 360,
      dong: [
        { chu: J["境界-位列仙班已激活"].trim(), mau: N.WHITE },
        { chu: H.weilieGain, kieu: "mo-ta" },
      ],
    }),
  ),
    g(a4.el, "Cảnh giới", "mkm-ngoc", 307, 490, 90, 27));
  let ae = g(a4.el, "", "mkm-xanh mkm-o", 392, 490, 180, 27);
  g(a4.el, "Trạng thái", "mkm-ngoc", 308, 547, 90, 27);
  let af = g(a4.el, "", "mkm-o", 392, 547, 180, 27);
  g(a4.el, "Mô tả", "mkm-ngoc", 577, 489, 60, 27);
  let ag = g(a4.el, "", "mkm-slab mkm-trang mkm-mo-ta", 647, 477, 503, 100),
    ah = kt(),
    ai = q({ kieu: "nho", chu: J["境界说明"], x: 318, y: 608, onBam: () => ah.hien(), vao: a4.el }),
    aj = q({
      kieu: "to",
      ct: "jingjie.dotpha",
      chu: J["开始领悟"],
      x: 631,
      y: 596,
      onBam: () => a1.actBtn.click(),
      vao: a4.el,
    });
  function ak() {
    let ao = a1.cfg,
      ap = a1.st;
    if (e(a4, a6, !!(ao && ap), a2.readOnly)) return;
    let aq = a1.viewLevel(),
      ar = ao.levels[aq - 1];
    if (!ar) return;
    a1.btns.parentNode !== aa && aa.append(a1.btns);
    for (let ax of a1.levelBtns) ax.classList.toggle("is-down", Number(ax.dataset.level) === aq);
    ab.src = a1.picture.src;
    let as = [
      [J["攻击："], "+" + ar.atk],
      [J["防御："], "+" + ar.def],
      [J["生命："], "+" + ar.hp],
      [J["内力："], "+" + ar.mp],
      [J["体力："], "+" + ar.sp],
      ...[
        [J["门派绝学："], ar.attPhai],
        [J["江湖绝学："], ar.attGiangHo],
        [J["其他绝学："], ar.attOther],
      ]
        .filter(([, ay]) => ay !== 0)
        .map(([ay, az]) => [ay, "+" + az + "\x20" + J["层"]]),
    ];
    (ac.forEach((ay, az) => {
      let aA = as[az];
      ((ay.nhan.textContent = aA ? aA[0].trim().replace(/:$/, "") : ""),
        (ay.so.textContent = aA ? aA[1] : ""),
        l(ay.nhan));
    }),
      ad.classList.toggle("hidden", !ap.weilie));
    let au = O(a1.levelTip(aq - 1)).lines,
      av = au[0] && au[0][au[0].length - 1];
    ((ae.textContent = av ? "[" + av.t + "]" : ""), l(ae));
    let aw = au[1] && au[1][au[1].length - 1];
    ((af.textContent = aw ? "[" + aw.t + "]" : ""),
      (af.style.color = aw ? aw.c : ""),
      l(af),
      ht(ag, au.slice(2)),
      aj.datChu(a1.actBtn.textContent),
      aj.datTat(a1.actBtn.disabled),
      aj.classList.toggle("hidden", !!a2.readOnly));
  }
  let al = () => a0.visible && !a1.root.classList.contains("hidden") && h(a0);
  function am() {
    let ao = al();
    if ((a0.root.classList.toggle("mkm-an-cg", ao), ao)) {
      a4.mo || (a9(), a4.hien());
      let ap = a8.findIndex((aq) => aq.classList.contains("is-down"));
      (a7.datChon(Math.max(0, ap)), ak());
    } else a4.mo && (a4.an(), a3.dongNeuMo(), ah.an(), a0.visible && S(a0.root));
  }
  (i(a1, "render", ak),
    new MutationObserver(am).observe(a0.root, {
      attributes: !0,
      attributeFilter: ["class"],
      subtree: !0,
    }),
    am());
}
function pt(a0, a1) {
  let a2 = a0.drawer,
    a3 = D({ ten: "mkm-cg-pa", an: !0 });
  (a3.append(r("div", "mk-che mkm-toi")),
    f(a3, "pa-nen", 428.25, 65, 461.5, 350),
    f(a3, "pa-tieu", 525, 41, 268, 60),
    f(a3, "pa-chu", 580.75, 48, 156.5, 41));
  let a4 = y(r("div", "mkm-abs"), { x: 43, y: -107, w: 0, h: 0 });
  a3.append(a4);
  let a5 = A(C(r("button", "mk-close mkm-xh-dong"), 80, 80));
  ((a5.type = "button"),
    a5.setAttribute("aria-label", "Đóng"),
    y(a5, { x: 854, y: 35 }),
    a5.addEventListener("click", () => {
      let ak = a2.root.querySelector('.mr-ibtn[aria-label="Đóng"]');
      ak && ak.click();
    }),
    a3.append(a5));
  let a6 = g(a4, "", "mkm-cam mkm-giua", 405, 233, 100, 27),
    a7 = m({ x: 425, y: 260, vao: a4 }),
    a8 = 0;
  (P(a7.el, () => (a8 ? { id: a8 } : null)), g(a4, "Cần", "mkm-ngoc", 521, 226, 105, 27));
  let a9 = g(a4, "", "mkm-xanh mkm-o", 641, 226, 172, 27),
    aa = g(a4, "Phí", "mkm-ngoc", 521, 255, 105, 27),
    ab = g(a4, "", "mkm-o", 641, 255, 172, 27);
  g(a4, "Tỷ lệ thành công", "mkm-ngoc mkm-nhan-pa", 521, 284, 120, 27);
  let ac = g(a4, "", "mkm-vang mkm-so", 641, 284, 172, 27);
  g(a4, J["突破祝福值："].trim().replace(/:$/, ""), "mkm-ngoc", 521, 313, 105, 27);
  let ad = t({ x: 632, y: 323, w: 181, h: 8, chu: "so", vao: a4 }),
    ae = y(r("div", "mkm-abs mkm-slab mkm-loi"), { x: 425, y: 341, w: 368, h: 57 });
  a4.append(ae);
  for (let ak of H.zhufuTip.split("\x0a")) {
    let al = r("div", "mkm-loi-dong");
    (al.append(r("span", "", ak)), ae.append(al));
  }
  let af = q({
      kieu: "to",
      chu: J["开始突破"],
      x: 411,
      y: 425,
      onBam: () => a2.startBtn.click(),
      vao: a4,
    }),
    ag = q({
      kieu: "to",
      chu: J["自动突破"],
      x: 621,
      y: 425,
      onBam: () => a2.autoBtn.click(),
      vao: a4,
    }),
    ah = k(a3);
  function ai() {
    let am = a0.cfg,
      an = a0.st;
    if (!(a0.root && !a0.root.classList.contains("hidden") && a2.visible) || !am || !an) {
      ah.ra();
      return;
    }
    let ao = am.levels[an.level];
    if (!ao) return;
    let ap = a0.itemOf(ao.itemId),
      aq = ap ? ap.name : "",
      ar = a0.countOf(ao.itemId),
      as = ar < 0 || ar >= ao.itemCount;
    ((a6.textContent = aq),
      l(a6),
      (a8 = ao.itemId),
      a7.datDo({ hinh: ap ? M(ap.icon) : "", so: ar >= 0 ? ar : "", tat: !as }),
      (a9.textContent = "[" + aq + "] x " + ao.itemCount),
      a9.classList.toggle("mkm-do", !as),
      l(a9));
    let au = E(an, a1.zhenqi.now, a1.copper());
    (ab.replaceChildren(),
      au.forEach(([av, aw, ax], ay) => {
        ab.append(
          r("span", "mkm-trang", "" + (ay ? " · " : "") + av + "\x20"),
          r("span", ax ? "mkm-do" : "mkm-xanh", aw),
        );
      }),
      aa.classList.toggle("hidden", au.length === 0),
      ab.classList.toggle("hidden", au.length === 0),
      l(ab, !0),
      (ac.textContent = ao.prob / 100 + "%"),
      ad.datGiaTri(an.zhufu, ao.zhufuMax));
    for (let av of ae.children) l(av);
    (af.datTat(a2.startBtn.disabled),
      ag.datChu(a2.autoBtn.textContent),
      ag.datTat(a2.autoBtn.disabled),
      ah.vao() && S(a3));
  }
  (i(a0, "renderDrawer", ai),
    new MutationObserver(ai).observe(a2.root, {
      attributes: !0,
      subtree: !0,
      childList: !0,
      characterData: !0,
    }),
    new MutationObserver(ai).observe(a0.root, { attributes: !0, attributeFilter: ["class"] }));
  let aj = a1.bag ? a1.bag() : null;
  return (
    aj && aj.onChange && aj.onChange((am) => am === "bag" && ai()),
    {
      dongNeuMo: () => {
        a2.visible && (a2.close(), a0.render());
      },
    }
  );
}
function kt() {
  let T = D({ ten: "mkm-cg-tip", an: !0 });
  (T.append(r("div", "mk-che mkm-toi")), f(T, "tip-nen", 343.25, 66, 593.5, 624.5));
  let a0 = A(C(r("button", "mk-close mkm-xh-dong"), 80, 80));
  ((a0.type = "button"),
    a0.setAttribute("aria-label", "Đóng"),
    y(a0, { x: 893, y: 15 }),
    a0.addEventListener("click", () => a2.an()),
    T.append(a0),
    g(T, J["境界说明"], "mkm-slab mkm-trang mkm-giua mkm-tip-tieu", 384, 102, 511, 25));
  let a1 = g(T, "", "mkm-slab mkm-cg-gt", 384, 140, 511, 470);
  (ht(a1, O(G()).lines),
    q({ kieu: "nho", chu: J["关闭"], x: 575, y: 618, onBam: () => a2.an(), vao: T }));
  let a2 = {
    hien() {
      (T.classList.remove("hidden"), S(T));
    },
    an() {
      T.classList.add("hidden");
    },
  };
  return a2;
}
export { Lt as dung, $t as dungXem };
