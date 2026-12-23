import { c, f as e } from "./chunk-6W54ZZM5.js";
import {
  A as g,
  C as h,
  D as i,
  F as j,
  G as k,
  I as l,
  N as m,
  O as n,
  r as o,
  s as p,
  t as r,
  v as s,
  w as t,
  z as u,
} from "./chunk-UM5DAVOV.js";
import {
  f as w,
  g as x,
  h as y,
  i as z,
  j as A,
  k as B,
  m as C,
  n as D,
  o as F,
  p as I,
  r as L,
  t as M,
  u as N,
} from "./chunk-RPVXSAR3.js";
import { q as O } from "./chunk-WK56O7VB.js";
import { m as P } from "./chunk-PI46AC43.js";
import { i as Q } from "./chunk-ENOQP7AN.js";
import { a as S } from "./chunk-22EERFU2.js";
var lt = {
    green: "mkm-xanh",
    orange: "mkm-vang",
    yellow: "mkm-vang",
    gold: "mkm-vang",
    white: "mkm-trang",
    red: "mkm-do",
  },
  _t = 9,
  Xt = 1.33,
  zt = N.title,
  Vt = (T) => d(T.el, "", "mkm-slab mkm-giua mkm-trong-chu", 440, 300, 700, 60);
function Wt(T, U, V, W) {
  return (
    T.el.classList.toggle("mkm-trong", !V),
    (U.textContent = !V && W ? "Chưa có số liệu của người này" : ""),
    !V
  );
}
var E = (T, U, V, W, X, a0) => {
    let a1 = p(o("div", "mkm-i mkm-i-" + U), { x: V, y: W, w: X, h: a0 });
    return (T.append(a1), a1);
  },
  d = (T, U, V, W, X, a0, a1) => {
    let a2 = p(o("div", "mkm-t " + (V || ""), U), { x: W, y: X, w: a0, h: a1 });
    return (T.append(a2), a2);
  },
  Qt = (T) => {
    let U = T.root.querySelector(".wp-tabs > button");
    return !(U && !U.classList.contains("is-down"));
  };
function H(T, U, V) {
  let W = T[U].bind(T);
  T[U] = (...X) => {
    let a0 = W(...X);
    return (V(...X), a0);
  };
}
function on(T) {
  let U = "dong",
    V = [],
    W = () => {
      (V.forEach((a2) => a2.cancel()), (V = []));
    },
    X = () =>
      !(
        typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches
      ) && typeof T.animate == "function",
    a0 = () => {
      ((V = [...T.children]
        .filter((a2) => !a2.classList.contains("mk-che"))
        .map((a2) =>
          a2.animate([{ translate: "0px 720px" }, { translate: "0px 0px" }], {
            duration: 1000,
            easing: "ease-in-out",
            fill: "both",
          }),
        )),
        V[0] && (V[0].onfinish = a1));
    },
    a1 = () => {
      U === "dang-dong" ? ((U = "dong"), W(), T.classList.add("hidden")) : U === "mo" && W();
    };
  return {
    vao() {
      if (U === "mo") return !1;
      let a2 = U === "dong";
      return (
        (U = "mo"),
        T.classList.remove("hidden"),
        X()
          ? (a2
              ? (W(), a0())
              : V.forEach((a3) => {
                  ((a3.playbackRate = 1), a3.play());
                }),
            a2)
          : (W(), a2)
      );
    },
    ra() {
      if (U !== "dang-dong") {
        if (U === "dong" || !X()) {
          ((U = "dong"), W(), T.classList.add("hidden"));
          return;
        }
        if (
          ((U = "dang-dong"),
          V.length ||
            (a0(),
            V.forEach((a2) => {
              (a2.pause(), (a2.currentTime = 1000));
            })),
          !V.length)
        ) {
          a1();
          return;
        }
        V.forEach((a2) => {
          ((a2.playbackRate = -1), a2.play());
        });
      }
    },
  };
}
function J(T, U) {
  T.replaceChildren();
  for (let [V, W] of U) {
    let X = /mr-c-(\w+)/.exec(W || "");
    String(V)
      .split("\x0a")
      .forEach((a0, a1) => {
        (a1 > 0 && T.append(document.createElement("br")),
          a0 !== "" && T.append(o("span", (X && lt[X[1]]) || "", a0)));
      });
  }
}
var Bt = (T) => T.map(([U, V]) => [String(U).replace(/\n(?!$)/g, "\x20"), V]);
function qt(T, U = !1) {
  let V = U ? o("span", "mkm-vua") : o("span", "mkm-vua", T.textContent);
  (U && V.append(...T.childNodes),
    T.replaceChildren(V),
    Ht.push([T, V]) === 1 && queueMicrotask(Ft));
}
var Ht = [];
function Ft() {
  let T = Ht.splice(0),
    U = T.map(([V, W]) => [W.offsetWidth, V.clientWidth, getComputedStyle(V).textAlign]);
  T.forEach(([, V], W) => {
    let [X, a0, a1] = U[W];
    X > a0 &&
      a0 > 0 &&
      ((V.style.transform = "scaleX(" + a0 / X + ")"),
      (V.style.transformOrigin =
        a1 === "center" ? "" : /right|end/.test(a1) ? "100% 50%" : "0 50%"));
  });
}
function It(T, U, V, W, X, a0, a1) {
  let a2 = p(o("div", "mkm-cell"), { x: V, y: W, w: X, h: a0 }),
    a3 = o("span", "mkm-cell-nhan", U),
    a4 = o("span", "mkm-cell-so", "0");
  return (
    a2.append(a3, a4),
    T.append(a2),
    a1 != null && (a2.style.paddingLeft = a1 + "px"),
    { el: a2, dat: (a5) => (a4.textContent = String(a5)) }
  );
}
function ht(T, U, V, W, X, a0, a1) {
  let a2 = [];
  return (
    U.forEach(([a3, a4], a5) => a2.push(It(T, D[a5], a3, W, a4, a0, a1))),
    V.forEach(([a3, a4], a5) => a2.push(It(T, D[4 + a5], a3, X, a4, a0, a1))),
    (a3) => a2.forEach((a4, a5) => a4.dat((a3 && a3[a5]) || 0))
  );
}
function en(T) {
  let U = {};
  T.bus.emit("attr:m-noi", U);
  let V = {};
  if ((T.bus.emit("meridian:m-noi", V), !U.panel || !V.venation)) return;
  T.addStyle("css/m/kinh-mach.css");
  let { panel: W } = U,
    { venation: X, cx: a0 } = V,
    a1 = Pt(W, X, a0);
  (Ut(X, a0), Gt(X, a0), Yt(X, a0, a1));
}
function an(T, U) {
  let V = U.view("meridian");
  return V ? (T.addStyle("css/m/kinh-mach.css"), Pt(U.panel, V.m.page, V.m.cx), !0) : !1;
}
function Pt(T, U, V) {
  let a0 = g({
    tieuDe: "Thuộc tính",
    x: 86,
    y: 51,
    w: 1108,
    h: 625,
    tieuDeW: 385,
    ten: "mkm-win",
    onDong: () => T.close(),
  });
  (i({ x: 94, y: 132, w: 1088, h: 534, vao: a0.el }), E(a0.el, "nen", 291, 141, 880, 516));
  let a1 = p(o("div", "mkm-the"), { x: 0, y: 0, w: 0, h: 0 });
  a0.el.append(a1);
  let a2 = Vt(a0),
    a3 = null,
    a4 = [],
    a5 = () => {
      ((a1.textContent = ""),
        (a4 = [...T.root.querySelectorAll(".cp-menu > .cp-menu-btn")].filter(
          (aA) => !aA.classList.contains("hidden"),
        )));
      let ax = [...T.root.querySelectorAll(".wp-tabs > button")].filter(
          (aA) => !aA.classList.contains("hidden"),
        ),
        ay = (aA) => (aA.textContent || "").trim();
      a3 = h({
        ds: a4.map(ay),
        x: 104,
        y: 142,
        kieu: "trai",
        vao: a1,
        onChon: (aA) => a4[aA] && a4[aA].click(),
      });
      let az = h({
        ds: ax.map(ay),
        x: ax.length > 2 ? 369 : 459.5,
        y: 84,
        kieu: "ngang",
        vao: a1,
        onChon: (aA) => {
          (ax[aA].click(), az.datChon(0));
        },
      });
      az.datChon(
        Math.max(
          0,
          ax.findIndex((aA) => aA.classList.contains("is-down")),
        ),
      );
    },
    a6 = [];
  for (let ax = 0; ax < 9; ax++) {
    let ay = k({
      kieu: "nho",
      chu: "",
      x: 302,
      y: 152 + 50 * ax,
      onBam: () => U.select(ax),
      vao: a0.el,
      khe: { y: ax === 0 ? 4 : 10 },
    });
    (ay.classList.add("mkm-menu"), a6.push(ay));
  }
  let a7 = p(o("div", "mkm-abs"), { x: 0, y: 0, w: 0, h: 0 });
  a0.el.append(a7);
  let a8 = E(a7, "tong-nen", 442, 152, 718, 494);
  j({ chu: "Tiến độ kinh mạch", x: 467, y: 162, w: 678, vao: a7 });
  let a9 = n({ x: 467, y: 199, w: 678, h: 8, vao: a7 });
  d(a7, y([0])[0][0].replace("\x0a", ""), "mkm-vang mkm-giua", 467, 217, 678, 27);
  let aa = ht(
      a7,
      [
        [467, 165.8],
        [637.8, 165.8],
        [808.5, 165.8],
        [979.3, 165.8],
      ],
      [
        [467, 222.7],
        [694.7, 222.7],
        [922.3, 222.7],
      ],
      254,
      298,
      39,
      10,
    ),
    ab = d(a7, "", "mkm-slab", 467, 357, 678, 100),
    ac = d(a7, "", "mkm-slab mkm-nho", 467, 489, 678, 66),
    ad = d(a7, "", "mkm-slab mkm-do-nhat", 467, 560, 678, 80),
    ae = k({
      kieu: "to",
      chu: C,
      x: 700,
      y: 561,
      onBam: () => U.breakPanel.open(U.cfg, U.st),
      vao: a7,
    }),
    af = p(o("div", "mkm-abs"), { x: 0, y: 0, w: 0, h: 0 });
  (a0.el.append(af), E(af, "chi-nen", 442, 152, 461, 494), E(af, "bang-trang", 911, 151, 253, 497));
  let ag = p(o("div", "mkm-hinh"), { x: 466, y: 162, w: 0, h: 0 });
  ((ag.style.transform = "scale(" + Xt + ")"),
    (U.chart.style.left = "0px"),
    (U.chart.style.top = "0px"),
    ag.append(U.chart),
    af.append(ag));
  let ah = p(o("div", "mkm-the-ten"), { x: 452, y: 512, w: 86, h: 37 });
  af.append(ah);
  let ai = d(af, "", "mkm-ngoc mkm-giua", 452, 517, 86, 27),
    aj = d(af, "", "mkm-slab mkm-trang", 452, 559, 441, 50),
    ak = d(af, "", "mkm-slab mkm-nho mkm-thuong", 452, 607, 441, 38),
    al = k({ kieu: "nho", chu: zt, x: 726, y: 510, w: 166, onBam: () => U.openQihai(), vao: af });
  al.classList.add("mkm-khi-hai");
  let am = "",
    ao = e({
      x: 935,
      y: 160,
      w: 220,
      h: 291,
      dongCao: 43,
      kieu: "tron",
      vao: af,
      veDong: (az, aA, aB) => {
        (aB.classList.add("mkm-dong"),
          aA < ao.xong
            ? (aB.classList.add("is-xong"), aB.append(o("span", "mkm-tick")))
            : aA > ao.xong && aB.classList.add("is-chua"),
          aB.append(o("span", "mkm-dong-ten", az.name)));
      },
      onChon: (az) => {
        ((U.picked = az), U.render());
      },
    });
  ((ao.xong = 0), ao.el.classList.add("mkm-ds"));
  let ap = ["Tên huyệt", "Thuộc tính", "Chân khí cần"].map(
      (az, aA) => (
        d(af, az, "mkm-reu", 925, 461.5 + 35 * aA, 90, 27),
        E(af, "o-dien", 1014, 460 + 35 * aA, 136, 31),
        d(af, "", "mkm-vang mkm-giua mkm-o", 1014, 460 + 35 * aA, 136, 30)
      ),
    ),
    aq = k({
      ct: "kinhmach.xunghuyet",
      kieu: "to",
      chu: I.ok,
      x: 937.5,
      y: 569,
      onBam: () => U.impact.open(U.cfg, U.st, aq.node),
      vao: af,
    }),
    ar = d(a0.el, "", "mkm-slab mkm-cam", 467, 600, 678, 40);
  function as() {
    let az = U.woundBox && !U.woundBox.classList.contains("hidden");
    ar.textContent = az ? (U.woundText.textContent + "\x20" + U.woundCure.textContent).trim() : "";
  }
  function au() {
    let az = U.cfg,
      aA = U.st;
    if (Wt(a0, a2, !!(az && aA), V.readOnly)) return;
    let aB = U.tier(),
      aC = (aA.chanLong ? U.menuLabelsDragon : U.menuLabels).map((aJ) =>
        aJ.replace(/([a-zà-ỹ])(?=[A-ZĐ])/g, "$1 ").replace(/ +/g, "\x20"),
      );
    if (
      (a6.forEach((aJ, aK) => {
        (aJ.datChu(aC[aK]), aJ.classList.toggle("is-chon-menu", aK === U.branch));
      }),
      a7.classList.toggle("hidden", U.branch !== 0),
      af.classList.toggle("hidden", U.branch === 0),
      as(),
      U.branch === 0)
    ) {
      let aJ = 0,
        aK = 0;
      for (let aO = 0; aO < 8; aO++)
        ((aJ += U.doneCount(aO)), (aK += az.branches[aB][aO].nodes.length));
      let aL = aA.chanLong ? U.tierTotal(0) : 0;
      (a9.datGiaTri(aJ, aK),
        (a9.el.querySelector(".mk-thanh-chu").textContent = aL + aJ + "/" + (aL + aK)),
        aa(aA.add),
        J(ab, Bt(aA.chanLong ? A : z)),
        J(ac, Bt(B(aA.share))));
      let aM = !U.breakBtn.classList.contains("hidden");
      (ae.classList.toggle("hidden", !aM),
        (a8.className = "mkm-i mkm-i-" + (aM ? "tong-rong" : "tong-nen")));
      let aN = !U.hutiProgress.classList.contains("hidden");
      ad.textContent = aN ? U.hutiProgress.textContent + "\x0a" + U.hutiStats.textContent : "";
      return;
    }
    let aD = U.branch - 1,
      aE = az.branches[aB][aD],
      aF = U.doneCount(aD),
      aG =
        U.picked && U.picked.branch === aD + 1 && U.picked.tier === aB
          ? U.picked
          : aE.nodes[aF] || null,
      aH = aG ? aE.nodes.indexOf(aG) : -1,
      aI = U.branch + "|" + aB + "|" + aF + "|" + aE.nodes.length;
    ((ao.xong = aF),
      aI !== am && (ao.datDs(aE.nodes, am.split("|")[0] === String(U.branch)), (am = aI)),
      ao.datChon(aH),
      ao.rows.forEach((aP, aQ) => aP.classList.toggle("is-ke", aQ === aF)),
      aH >= 0 && ao.cuonToi(aH),
      (ai.textContent = aC[U.branch]),
      (ah.style.width = Math.max(86, Math.round(8.6 * aC[U.branch].length + 10)) + "px"),
      p(ai, { w: Math.max(86, Math.round(8.6 * aC[U.branch].length + 10)) }),
      (aj.textContent = w[aD].replace(/\s*\n\s*/g, "\x20")),
      J(
        ak,
        x(aE.award ? F(aE.award.add) : "", aA.chanLong).map(([aP, aQ]) => [
          aP.replace(/\n$/, "\x20"),
          aQ,
        ]),
      ),
      (ap[0].textContent = aG ? aG.name : ""),
      (ap[1].textContent = aG ? F(aG.add) : ""),
      (ap[2].textContent = aG ? String(aG.zhenqi) : ""));
    for (let aP of ap) qt(aP);
    ((aq.node = aG),
      aq.datTat(!aG || aH !== aF || !!V.readOnly),
      al.classList.toggle(
        "hidden",
        U.qihaiBtn.classList.contains("hidden") && U.qihaiDone.classList.contains("hidden"),
      ));
  }
  let av = () => T.visible && !U.root.classList.contains("hidden") && Qt(T);
  function aw() {
    let az = av();
    if ((T.root.classList.toggle("mkm-an", az), az)) {
      a0.mo || (a5(), a0.hien());
      let aA = a4.findIndex((aB) => aB.classList.contains("is-down"));
      (a3.datChon(Math.max(0, aA)), au());
    } else a0.mo && (a0.an(), T.visible && Q(T.root));
  }
  return (
    H(U, "render", au),
    H(U, "renderWound", as),
    new MutationObserver(aw).observe(T.root, {
      attributes: !0,
      attributeFilter: ["class"],
      subtree: !0,
    }),
    aw(),
    a0
  );
}
function Ut(T, U) {
  let V = T.impact,
    W = u({ ten: "mkm-xh", an: !0 });
  (W.append(o("div", "mk-che mkm-toi")),
    E(W, "xh-nen", 409.25, 103, 461.5, 519.5),
    E(W, "xh-bang", 431, 80, 418, 501));
  let X = s(t(o("button", "mk-close mkm-xh-dong"), 80, 80));
  ((X.type = "button"),
    X.setAttribute("aria-label", "Đóng"),
    p(X, { x: 826, y: 69 }),
    X.addEventListener("click", () => V.close()),
    W.append(X));
  let a0 = [
      ["Tên huyệt", 148.5],
      ["Thuộc tính", 183.5],
      ["Chân khí cần", 218.5],
    ].map(
      ([ae, af]) => (
        d(W, ae, "mkm-ngoc", 515, af, 90, 27),
        d(W, "", "mkm-vang mkm-giua mkm-o mkm-o-xh", 604, af - 1.5, 161, 30)
      ),
    ),
    a1 = d(W, "", "mkm-slab mkm-vang mkm-deu", 443, 267, 394, 50),
    a2 = l({
      chu: "",
      x: 443,
      y: 341,
      bat: !1,
      vao: W,
      onDoi: (ae) => {
        ((V.useLuck = ae), V.render());
      },
    });
  a2.el.classList.add("mkm-tick-luck");
  let a3 = d(W, "", "mkm-cam mkm-giua mkm-ten-do", 443, 379, 72, 27),
    a4 = c({ x: 449, y: 406, vao: W }),
    a5 = 0;
  P(a4.el, () => (a5 ? { id: a5 } : null));
  let a6 = [
      ["Chân khí hiện có", 380.5],
      ["Tỷ lệ thành công", 420.5],
      ["Số lượng", 465],
    ].map(([ae, af]) => d(W, ae, "mkm-ngoc", 545, af, 110, 27)),
    a7 = d(W, "", "mkm-vang mkm-giua mkm-o mkm-o-xh", 655, 379, 182, 30),
    a8 = d(W, "", "mkm-vang mkm-giua mkm-o mkm-o-xh", 655, 419, 182, 30),
    a9 = m({
      x: 655,
      y: 459,
      w: 82,
      khe: 5,
      min: 1,
      max: _t,
      giaTri: 1,
      vao: W,
      onDoi: (ae) => {
        ((V.luck = ae), V.render());
      },
    }),
    aa = d(W, "", "mkm-vang mkm-giua mkm-o mkm-o-xh", 655, 459, 182, 30),
    ab = k({
      ct: "kinhmach.xunghuyet",
      kieu: "to",
      chu: "Xác nhận",
      x: 540.5,
      y: 526,
      onBam: () => V.confirm(),
      vao: W,
    });
  function ac() {
    let ae = V.node;
    if (!V.win.visible || !ae || !V.cfg || !V.st) return;
    let af = V.st.chanLong,
      ag = U.zhenqi.now,
      ah = U.bag ? U.bag() : null,
      ai = (ap) => (ah && ah.store ? ah.store.countOf(ap) : 0);
    ((a0[0].textContent = ae.name),
      (a0[1].textContent = F(ae.add)),
      (a0[2].textContent = String(ae.zhenqi)),
      a0[2].classList.toggle("mkm-do", ae.zhenqi > ag));
    for (let ap of a0) qt(ap);
    a1.textContent = af ? I.tipDragon : I.tip;
    let aj = !af && V.useLuck ? V.luck : 0;
    ((a7.textContent = String(ag)), (a8.textContent = Math.floor(ae.odds / 100) + aj * 5 + "%"));
    let ak = af ? V.cfg.itemLuckDragon : V.cfg.itemLuck,
      al = V.cfg.items.get(ak),
      am = ai(ak),
      ao = af ? ae.itemCount : 0;
    ((a5 = ak),
      (a3.textContent = al ? al.name : ""),
      a2.el.classList.toggle("hidden", af),
      a2.datChu(I.use + "\x20[" + (al ? al.name : "") + "]"),
      a2.datBat(V.useLuck),
      a9.el.classList.toggle("hidden", af),
      (a6[2].textContent = af ? I.item.replace(/:$/, "") : "Số lượng"),
      aa.classList.toggle("hidden", !af),
      (aa.textContent = af ? (ao > 0 ? String(ao) : I.itemNone) : ""),
      aa.classList.toggle("mkm-do", af && ao > am),
      a4.el.classList.toggle("hidden", af && ao <= 0),
      a4.datDo({
        hinh: al ? O(al.icon) : "",
        so: af ? Math.min(am, ao) || "" : am || "",
        tat: af ? am < ao : am === 0,
      }),
      a9.datGiaTri(V.luck));
  }
  function ad() {
    let ae = V.win.visible;
    (V.win.root.classList.toggle("mkm-an", ae),
      ae && W.classList.contains("hidden")
        ? (W.classList.remove("hidden"), Q(W))
        : ae || W.classList.add("hidden"),
      ac());
  }
  (H(V, "render", ac),
    new MutationObserver(ad).observe(V.win.root, { attributes: !0, attributeFilter: ["class"] }),
    ad());
}
function Gt(T, U) {
  let V = T.breakPanel,
    W = g({
      tieuDe: "Thuộc tính",
      x: 86,
      y: 51,
      w: 1108,
      h: 625,
      tieuDeW: 385,
      ten: "mkm-lm",
      onDong: () => V.close(),
    });
  (E(W.el, "lm-nen", 104, 95, 1072, 573),
    j({ chu: L.title, x: 157, y: 117, w: 966, vao: W.el }),
    E(W.el, "lm-truc", 153.9, 156.4, 473.5, 138),
    E(W.el, "lm-chan", 665.9, 156.4, 473.5, 138),
    d(W.el, void 0 || "Trúc Long", "mkm-vang-vien mkm-giua", 551, 268, 84, 27),
    d(W.el, "Chân Long", "mkm-vang-vien mkm-giua", 1060, 269, 84, 27),
    d(W.el, L.cur.trim(), "mkm-vang mkm-giua", 131, 316, 505, 27),
    d(W.el, L.total.trim(), "mkm-slab mkm-vang mkm-giua", 646, 316, 504, 25));
  let X = ht(
      W.el,
      [
        [131, 120],
        [256, 120],
        [381, 120],
        [506, 120],
      ],
      [
        [131, 161.7],
        [297.7, 161.7],
        [464.3, 161.7],
      ],
      348,
      392,
      39,
      5,
    ),
    a0 = ht(
      W.el,
      [
        [646, 120],
        [771, 120],
        [896, 120],
        [1021, 120],
      ],
      [
        [646, 161.7],
        [812, 161.7],
        [978, 161.7],
      ],
      346,
      390,
      39,
      5,
    );
  d(W.el, L.keep + ".", "mkm-slab mkm-xanh", 131, 436, 505, 50);
  let a1 = d(W.el, "", "mkm-slab mkm-xanh", 646, 434, 480, 75);
  d(W.el, "Long châu", "mkm-vang-vien mkm-giua", 114, 554, 84, 27);
  let a2 = c({ x: 126, y: 581, vao: W.el }),
    a3 = 0;
  P(a2.el, () => (a3 ? { id: a3 } : null));
  let a4 = d(W.el, "", "mkm-slab mkm-vang", 206, 557, 520, 81),
    a5 = k({
      ct: "kinhmach.chanlong",
      kieu: "to",
      chu: L.title,
      x: 829,
      y: 571,
      onBam: () => V.confirm(),
      vao: W.el,
    });
  function a6() {
    let a8 = T.cfg,
      a9 = T.st;
    if (!V.win.visible || !a8 || !a9) return;
    X(a9.add);
    let aa = [0, 0, 0, 0, 0, 0, 0];
    for (let ad of a8.branches[1])
      for (let ae of [...ad.nodes, ...(ad.award ? [{ add: ad.award.add }] : [])])
        ae.add.forEach((af, ag) => (aa[ag] += af));
    (a0(aa), (a1.textContent = L.skill.replace(/\n/g, "\x20")));
    let ab = U.bag ? U.bag() : null,
      ac = a8.items.get(a8.itemLongChau);
    ((a3 = a8.itemLongChau),
      a2.datDo({
        hinh: ac ? O(ac.icon) : "",
        so: ab && ab.store ? ab.store.countOf(a8.itemLongChau) : "",
      }),
      J(
        a4,
        M(a8.breakLongChau, String(a8.breakZhenqi), 100).map(([af, ag]) => [
          af,
          ag.replace("mr-c-blue50", "mr-c-green"),
        ]),
      ),
      a5.datTat(V.busy));
  }
  function a7() {
    let a8 = V.win.visible;
    (V.win.root.classList.toggle("mkm-an", a8),
      a8 && !W.mo ? W.hien() : !a8 && W.mo && W.an(),
      a6());
  }
  (H(V, "refresh", a6),
    H(V, "onResult", () => a5.datTat(V.busy)),
    new MutationObserver(a7).observe(V.win.root, { attributes: !0, attributeFilter: ["class"] }),
    a7());
}
function Yt(T, U, V) {
  let W = T.qihaiPanel,
    X = 409.25,
    a0 = 165,
    a1 = u({ ten: "mkm-kh", an: !0 });
  (a1.append(o("div", "mk-che mkm-toi")),
    E(a1, "pb-nen", X, a0, 461.5, 390.5),
    E(a1, "pa-tieu", X + 96.75, a0 - 24.5, 268, 60));
  let a2 = p(o("div", "mkm-tieu-hop"), { x: X + 96.75, y: a0 - 24.5, w: 268, h: 60 });
  (a2.append(r(N.title, "tieu-de")), a1.append(a2));
  let a3 = s(t(o("button", "mk-close mkm-xh-dong"), 80, 80));
  ((a3.type = "button"),
    a3.setAttribute("aria-label", "Đóng"),
    p(a3, { x: X + 414.75, y: a0 - 32 }),
    a3.addEventListener("click", () => W.close()),
    a1.append(a3));
  let a4 = d(a1, "", "mkm-slab mkm-pre mkm-trang", X + 31, a0 + 50, 400, 75),
    a5 = d(a1, "", "mkm-slab mkm-trang", X + 31, a0 + 138, 400, 25),
    a6 = d(a1, "", "mkm-slab mkm-trang", X + 31, a0 + 176, 400, 75),
    a7 = d(a1, "", "mkm-slab mkm-kq mkm-giua", X + 31, a0 + 256, 400, 32);
  S.on("notice", (ac) => {
    let ad = ac && ac.text;
    W.win.visible &&
      typeof ad == "string" &&
      ad.includes("Khí Hải") &&
      !ac.gm &&
      ((a7.textContent = ad),
      a7.classList.toggle("mkm-do", /thất bại/.test(ad)),
      a7.classList.toggle("mkm-xanh", !/thất bại/.test(ad)));
  });
  let a8 = k({
      ct: "kinhmach.khihai",
      kieu: "to",
      chu: N.ok,
      x: X + 130.75,
      y: a0 + 292,
      onBam: () => W.confirm(),
      vao: a1,
    }),
    a9 = (ac, ad) => {
      ad.replaceChildren();
      for (let ae of ac.childNodes) {
        if (ae.nodeName === "BR") {
          ad.append(document.createElement("br"));
          continue;
        }
        let af = /mr-c-(\w+)/.exec(ae.className || ""),
          ag = document.createElement("span");
        ((ag.textContent = ae.textContent),
          af && lt[af[1]] && (ag.className = lt[af[1]]),
          ad.append(ag));
      }
    };
  function aa() {
    W.win.visible &&
      (a9(W.up, a4),
      (a5.textContent = W.zhufu.textContent),
      a9(W.down, a6),
      a8.datTat(W.ok.disabled));
  }
  function ab() {
    let ac = W.win.visible;
    (W.win.root.classList.toggle("mkm-an", ac),
      V.el.classList.toggle("mkm-an", ac),
      ac && a1.classList.contains("hidden")
        ? (a1.classList.remove("hidden"), Q(a1), (a7.textContent = ""))
        : ac || a1.classList.add("hidden"),
      aa());
  }
  (H(W, "refresh", aa),
    H(W, "onResult", aa),
    H(W, "confirm", aa),
    new MutationObserver(ab).observe(W.win.root, { attributes: !0, attributeFilter: ["class"] }),
    ab());
}
export { Vt as a, Wt as b, E as c, d, Qt as e, H as f, on as g, J as h, qt as i, en as j, an as k };
