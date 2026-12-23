import { a as d, b as e } from "./chunk-6P7HJFO6.js";
import { a as f, b as g } from "./chunk-IZOPCCMW.js";
import { c as h } from "./chunk-6W54ZZM5.js";
import {
  A as i,
  C as j,
  D as l,
  E as m,
  G as n,
  M as o,
  r as p,
  s as r,
  t as s,
  v as t,
  w,
  z as x,
} from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { J as y, K as A, M as B, b as D, c as E, h as F, i as G } from "./chunk-XNBLGO5T.js";
import "./chunk-UKXS7PXZ.js";
import "./chunk-7TBP35M4.js";
import "./chunk-CFPO2GHV.js";
import {
  $ as H,
  A as I,
  Aa as J,
  B as K,
  C as L,
  D as M,
  E as N,
  F as O,
  G as R,
  H as T,
  Ha as V,
  I as W,
  J as X,
  K as Y,
  L as Z,
  N as a0,
  O as a1,
  P as a2,
  Q as a3,
  R as a4,
  S as a5,
  T as a6,
  U as a7,
  V as a8,
  W as a9,
  X as aa,
  Y as ab,
  Z as ac,
  _ as ad,
  aa as af,
  ba as ag,
  ca as ah,
  da as ai,
  ea as aj,
  fa as ak,
  ga as al,
  ia as am,
  ja as ao,
  ka as ap,
  l as aq,
  m as ar,
  ma as as,
  n as au,
  o as av,
  oa as aw,
  p as ax,
  pa as ay,
  q as az,
  qa as aA,
  r as aB,
  ra as aC,
  rb as aD,
  s as aE,
  sa as aF,
  t as aG,
  u as aH,
  v as aI,
  w as aJ,
  wa as aK,
  x as aL,
  y as aM,
  ya as aN,
  z as aO,
  za as aP,
} from "./chunk-E2ZJSUJ3.js";
import "./chunk-DJ2JPWI3.js";
import { m as aQ } from "./chunk-PI46AC43.js";
import "./chunk-77CHULEZ.js";
import "./chunk-2VQ6R7QO.js";
import "./chunk-YHLXW6RY.js";
import { w as aR } from "./chunk-LJXN6APE.js";
import "./chunk-QFW2SN56.js";
import { i as aS } from "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import { A as aT, x as aU } from "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
var Jn = ["self", "guild", "upgrade"],
  ae = [330, 330, 184],
  Nt = null;
function ie() {
  return (
    Nt ||
      (Nt = new Promise((aV) => {
        let aW = document.createElement("link");
        ((aW.rel = "stylesheet"),
          (aW.href = aT("css/m/van-tieu.css")),
          (aW.onload = () => aV(!0)),
          (aW.onerror = () => aV(!1)),
          document.head.appendChild(aW));
      })),
    Nt
  );
}
var P = (aV) => String(aV).replace(/[:：\s]+$/, ""),
  q = (aV) => aD(aV),
  se = (aV) => (aV.icon > 0 ? aU("/res/data/ico_jpg/icon_" + Math.floor(aV.icon) + ".jpg") : "");
function b(aV, aW, aX, aY, aZ, b0, b1) {
  let b2 = r(p("div", "vtm-t " + (aX || ""), aW), { x: aY, y: aZ, w: b0, h: b1 });
  return (aV.append(b2), b2);
}
function S(aV, aW, aX, aY, aZ, b0) {
  let b1 = r(p("div", "vtm-i vtm-i-" + aW), { x: aX, y: aY, w: aZ, h: b0 });
  return (aV.append(b1), b1);
}
function U(aV, aW, aX, aY, aZ, b0) {
  return b(aV, aW, "vtm-giua " + (aX || ""), aY - b0 / 2, aZ, b0, 27);
}
function v(aV, aW, aX, aY, aZ, b0, b1, b2 = "") {
  let b3 = r(p("div", "vtm-o " + b2), { x: aW, y: aX, w: aY, h: aZ }),
    b4 = p("span", "vtm-o-nhan", b0),
    b5 = p("span", "vtm-o-so", b1 == null ? "" : String(b1));
  return (
    b3.append(b4, b5),
    aV.append(b3),
    { e: b3, l: b4, v: b5, dat: (b6) => (b5.textContent = String(b6)) }
  );
}
function wt(aV, aW, aX, aY, aZ) {
  let b0 = h({
    x: aX,
    y: aY,
    hinh: se(aW),
    so: aW.count > 1 ? aW.count : "",
    nhan: aW.name,
    onBam: aZ,
  });
  return (aQ(b0.el, () => aW), aV.append(b0.el), b0);
}
function me(aV) {
  let aW = aV.el.querySelector(".mk-cs-tieu-de .mk-chu");
  aW && e(aW, 28, 16);
}
function te(aV, aW, aX, aY) {
  let aZ = x({ ten: "vtm " + aV, an: !0 });
  ((aZ.dataset.stack = "modal"), (aZ.style.zIndex = "54"), aZ.append(p("div", "mk-che")));
  let b0 = t(w(p("button", "mk-close"), 80, 80));
  ((b0.type = "button"),
    b0.setAttribute("aria-label", "Đóng"),
    r(b0, { x: aW, y: aX, w: 80, h: 80 }));
  let b1 = {
    el: aZ,
    get mo() {
      return !aZ.classList.contains("hidden");
    },
    hien() {
      (aZ.classList.remove("hidden"), aS(aZ));
    },
    an() {
      b1.mo && (aZ.classList.add("hidden"), aY && aY());
    },
    gan(...b2) {
      (aZ.append(...b2), aZ.append(b0));
    },
  };
  return (b0.addEventListener("click", () => b1.an()), b1);
}
function bt(aV, aW) {
  let aX = b(aV, "", "vtm-gia-tri", aW.val.x, aW.val.y, aW.val.w, 27),
    aY = r(p("button", "vtm-hit"), aW.hit);
  ((aY.type = "button"), aV.append(aY));
  let aZ = r(p("div", "vtm-ds hidden"), { x: aW.ds.x, y: aW.ds.y, w: aW.ds.w, h: 138 }),
    b0 = d({ x: 0, y: 0, w: aW.ds.w, h: 138 });
  aZ.append(b0.el);
  let b1 = () => !aZ.classList.contains("hidden"),
    b2 = () => aZ.classList.add("hidden");
  return (
    aY.addEventListener("click", () => {
      (aZ.classList.toggle("hidden"), b1() && b0.capNhat());
    }),
    {
      val: aX,
      ds: aZ,
      dong: b2,
      mo: b1,
      dat(b3, b4) {
        (b2(),
          (b0.noi.textContent = ""),
          b3.forEach((b5, b6) => {
            let b7 = p(
              "button",
              "vtm-ds-dong" + (b5.dim ? " is-dim" : "") + (b6 === b4 ? " is-chon" : ""),
              b5.label,
            );
            ((b7.type = "button"),
              b7.addEventListener("click", () => {
                (b2(), aW.onChon(b6));
              }),
              b0.noi.append(b7));
          }),
          (aX.textContent = b3[b4] ? b3[b4].label : ""));
      },
    }
  );
}
async function xe(aV) {
  let aW = aV.game && aV.game.partytaskM;
  if (!aW) return;
  await Promise.all([ie(), f()]);
  let { store: aX, env: aY } = aW,
    aZ = "self",
    b0 = i({
      tieuDe: aq,
      x: 153,
      y: 35,
      w: 969,
      h: 664,
      tieuDeW: 385,
      ten: "vtm vtm-win",
      onDong: () => bc(),
    });
  l({ x: 163, y: 115, w: 949, h: 499, vao: b0.el });
  let b1 = j({
    ds: [ar, au, av],
    x: 215,
    y: 67,
    buoc: 331,
    vao: b0.el,
    onChon: (bu) => bb(Jn[bu]),
  });
  b1.nodes.forEach((bu, bv) => {
    bu.style.width = ae[bv] + "px";
  });
  let b2 = [];
  function b3(bu, bv, bw) {
    let bx = A(bu);
    return (bx.img.classList.add("vtm-anim"), r(bx.img, { x: bv - 143, y: bw - 88 }), bx);
  }
  function b4(bu) {
    let bv = p("div", "vtm-pane hidden");
    (b0.el.append(bv), S(bv, "nen-ca", 172.5, 124, 930, 481));
    let bw = b3("yunbiao", 417.5, 243.5);
    (bv.append(bw.img),
      U(bv, a1, "vtm-xanh", 418, 322, 430),
      U(bv, P(aM), "vtm-muc", 418, 379, 200));
    let bx = v(bv, 183, 416, 140, 39, P("SL:"), "", "vtm-o--cam"),
      by = v(bv, 328, 416, 179, 39, P(aO), "", "vtm-o--cam"),
      bz = v(bv, 512, 416, 140, 39, P(I), "", "vtm-o--cam");
    U(bv, K, "vtm-muc", 418, 465, 200);
    let bA = d({ x: 183, y: 499, w: 439, h: 100, thanh: !0 });
    (bA.el.classList.add("vtm-phat"),
      bv.append(bA.el),
      S(bv, "o-chon", 672, 125, 300, 65),
      S(bv, "mui-vang", 942.5, 133.5, 23, 12),
      S(bv, "mui-ngoc", 942, 167, 24, 13),
      b(bv, "", "vtm-nhan", 672, 126, 130, 27).append(s(P(az), "vt-nhan")),
      b(bv, "", "vtm-nhan", 672, 160, 130, 27).append(s(P(aB), "vt-nhan")));
    let bB = 0,
      bC = 0,
      bD = bt(bv, {
        hit: { x: 802, y: 125, w: 170, h: 31 },
        val: { x: 812, y: 126, w: 122 },
        ds: { x: 802, y: 158, w: 170 },
        onChon: (bM) => {
          ((bB = bM), (bC = 0), bL());
        },
      }),
      bE = bt(bv, {
        hit: { x: 802, y: 159, w: 170, h: 31 },
        val: { x: 812, y: 160, w: 122 },
        ds: { x: 802, y: 192, w: 170 },
        onChon: (bM) => {
          ((bC = bM), bL());
        },
      });
    (n({
      chu: aE,
      kieu: "to",
      x: 977,
      y: 125,
      w: 125,
      h: 63,
      vao: bv,
      onBam: () => {
        let bM = bK();
        bM && bM.line[bC] && be.xem(bM.line[bC].scene);
      },
    }).classList.add("vtm-nut-2"),
      U(bv, P(aG), "vtm-ngoc", 887, 193, 300));
    let bF = [
        v(bv, 672, 225, 430, 32, P(T), "", "vtm-o--dk"),
        v(bv, 672, 257, 430, 32, P(W), "", "vtm-o--dk"),
        v(bv, 672, 289, 430, 32, P(X), "", "vtm-o--dk"),
      ],
      bG = U(bv, P(aH), "vtm-ngoc", 887, 326, 360),
      bH = [
        v(bv, 672, 358, 212, 32, P(Y), "", "vtm-o--th"),
        v(bv, 889, 358, 212, 32, aP, "", "vtm-o--th"),
        v(bv, 672, 395, 213, 32, aj, "", "vtm-o--th"),
        v(bv, 890, 395, 212, 32, P(Z), "", "vtm-o--th"),
      ];
    (S(bv, "o-thuong", 682, 437, 413, 158.5), U(bv, a0, "vtm-vang", 887, 437, 410));
    let bI = d({ x: 682, y: 462, w: 413, h: 136 });
    bv.append(bI.el);
    let bJ = bI.noi;
    bv.append(bE.ds, bD.ds);
    function bK() {
      let bM = aX.carts[bu];
      return bM ? bM.carts[bB] : null;
    }
    function bL() {
      let bM = aX.carts[bu];
      if ((bD.dong(), bE.dong(), !bM || bM.carts.length === 0)) return;
      bB = Math.min(bB, bM.carts.length - 1);
      let bN = bM.carts[bB];
      (bD.dat(
        bM.carts.map((bP) => ({ label: bP.name, dim: !bP.enable })),
        bB,
      ),
        (bC = Math.min(bC, Math.max(0, bN.line.length - 1))),
        bE.dat(
          bN.line.map((bP) => ({ label: bP.name, dim: bP.level > aY.level() })),
          bC,
        ),
        bw.set(bN.id),
        bx.dat(bN.hp),
        by.dat(bN.recover),
        bz.dat(bN.speed),
        (bA.noi.textContent = ""));
      let bO = (bP, bQ) => {
        let bR = p("div", "vtm-phat-dong" + (bQ ? " vtm-do" : ""), bP);
        bA.noi.append(bR);
      };
      (bO("" + L + bN.punish + M),
        bO(N),
        bO(O),
        bO(R, !0),
        bA.capNhat(),
        bF[0].dat("Cấp " + bN.needLevel + " trở lên"),
        bF[1].dat(q(bN.deposit)),
        bF[2].dat(bN.needGong),
        (bG.textContent = ""),
        bG.append(...(bM.vll ? [a3, p("span", "vtm-xanh", a2)] : [P(aH)])),
        bH[0].dat(q(bN.rewardExp)),
        bH[1].dat(bN.rewardGong),
        bH[2].dat(q(bN.rewardCopper)),
        bH[3].dat(bN.rewardQi),
        (bJ.textContent = ""),
        (bJ.style.height = 7 + Math.ceil(bN.goods.length / 6) * 65.5 + "px"),
        bN.goods.forEach((bP, bQ) => wt(bJ, bP, 1 + (bQ % 6) * 70, 7 + Math.floor(bQ / 6) * 65.5)),
        bI.capNhat(),
        aZ === b5(bu) && ba.datTat(!bN.enable));
      for (let bP of bv.querySelectorAll(".vtm-gia-tri, .vtm-o-nhan")) e(bP, 18, 13);
    }
    return {
      P: bv,
      ve: bL,
      anim: bw,
      nhan() {
        let bM = bK();
        bM && bM.line[bC] && aX.accept(bu, bM.id, bM.line[bC].scene);
      },
      khoa() {
        let bM = bK();
        return !bM || !bM.enable;
      },
      hien(bM) {
        (bv.classList.toggle("hidden", !bM), bw.play(bM), bM && (aX.needCarts(bu), bL()));
      },
    };
  }
  let b5 = (bu) => (bu === F ? "self" : "guild");
  function b6() {
    let bu = p("div", "vtm-pane hidden");
    (b0.el.append(bu), S(bu, "nen-nc", 172.5, 219, 930, 386));
    let bv = b3("shengji", 417.5, 365.5);
    bu.append(bv.img);
    let bw = b(bu, "", "vtm-giua", 268, 211, 300, 36);
    bw.append(s("", "vt-xe"));
    let bx = 0;
    b(bu, "", "vtm-nhan", 672, 131.5, 100, 27).append(s(a7, "vt-nhan"));
    let by = o({ x: 777, y: 130, w: 190, h: 30, goiY: ad, toiDa: 12, vao: bu });
    (by.input.addEventListener("keydown", (bG) => bG.stopPropagation()),
      by.input.setAttribute("aria-label", a7),
      n({
        chu: a8,
        kieu: "nho",
        x: 972,
        y: 125,
        vao: bu,
        khe: { y: 5 },
        onBam: () => {
          let bG = aX.upgrade ? aX.upgrade.rows : [],
            bH = by.input.value.trim().normalize("NFC");
          bG[bx] &&
            (bH === ""
              ? aY.alert([{ text: ah }])
              : [...bH].length < 2
                ? aY.alert([{ text: ai }])
                : aX.rename(bG[bx].id, bH));
        },
      }),
      b(bu, "", "vtm-nhan", 672, 176.5, 100, 27).append(s(a9, "vt-nhan")),
      S(bu, "o-nc", 777, 175, 190, 31));
    let bz = bt(bu, {
      hit: { x: 777, y: 175, w: 190, h: 31 },
      val: { x: 787, y: 176.5, w: 150 },
      ds: { x: 787, y: 208, w: 170 },
      onChon: (bG) => {
        ((bx = bG), (by.input.value = ""), bF());
      },
    });
    (n({
      chu: av,
      kieu: "nho",
      x: 972,
      y: 170,
      vao: bu,
      khe: { y: 5 },
      onBam: () => aX.upgradeCart(),
    }),
      U(bu, aa, "vtm-muc", 888, 230, 200));
    let bA = v(bu, 682, 267, 202, 39, H, "", "vtm-o--cam"),
      bB = v(bu, 889, 267, 202, 39, af, "", "vtm-o--cam"),
      bC = v(bu, 682, 311, 410, 39, ag, "", "vtm-o--cam");
    U(bu, ab, "vtm-muc", 888, 360, 200);
    let bD = [0, 1, 2, 3, 4].map((bG) =>
        v(bu, 682, 397 + 40.4 * bG, 410, 35.4, "", "", "vtm-o--gia"),
      ),
      bE = b(bu, ac, "vtm-giua vtm-do-vien", 248, 489, 339, 27);
    bu.append(bz.ds);
    function bF() {
      let bG = aX.upgrade ? aX.upgrade.rows : [];
      if ((bz.dong(), bG.length === 0)) return;
      bx = Math.min(bx, bG.length - 1);
      let bH = bG[bx];
      (bz.dat(
        bG.map((bI) => ({ label: bI.name, dim: !bI.enable })),
        bx,
      ),
        bv.set(bH.id),
        (bw.firstChild.textContent = bH.name),
        (bw.firstChild.dataset.t = bH.name),
        document.activeElement !== by.input &&
          by.input.value === "" &&
          (by.input.placeholder = bH.nick || ad),
        bA.dat(bH.hp),
        bB.dat(bH.speed),
        bC.dat(bH.recover),
        bD.forEach((bI, bJ) => {
          let bK = bH.items[bJ];
          ((bI.l.textContent = bJ < 4 ? (bK ? bK.name : "") : bH.copper > 0 ? aj : ""),
            bI.dat(bJ < 4 ? (bK ? bK.count : "") : bH.copper > 0 ? q(bH.copper) : ""));
        }));
      for (let bI of bu.querySelectorAll(".vtm-gia-tri, .vtm-o-nhan")) e(bI, 18, 13);
    }
    return {
      P: bu,
      ve: bF,
      anim: bv,
      ghi: bE,
      focusNext() {
        let bG = aX.upgrade ? aX.upgrade.rows : [],
          bH = bG.findIndex((bI) => !bI.enable);
        bx = bH > 0 ? bH - 1 : bG.length - 1;
      },
      hien(bG) {
        (bu.classList.toggle("hidden", !bG), bv.play(bG), bG && (aX.needUpgrade(), bF()));
      },
    };
  }
  let b7 = b4(F),
    b8 = b4(G),
    b9 = b6();
  (b2.push(b7, b8, b9),
    n({
      chu: aI,
      kieu: "to",
      x: 270,
      y: 624,
      vao: b0.el,
      khe: { x: 43 },
      onBam: () => {
        (bc(), b0.an(), aY.goNpc());
      },
    }));
  let ba = n({
    chu: aJ,
    kieu: "vang",
    x: 513,
    y: 624,
    w: 255,
    vao: b0.el,
    khe: { x: 43 },
    onBam: () => {
      aZ === "self" ? b7.nhan() : aZ === "guild" && b8.nhan();
    },
  });
  n({ chu: aL, kieu: "to", x: 810, y: 624, vao: b0.el, khe: { x: 43 }, onBam: () => bd.hien() });
  function bb(bu) {
    (!aY.leader() && bu !== "self" && (aY.notice(ax, aR), (bu = aZ)),
      (aZ = bu),
      b1.datChon(Jn.indexOf(bu)),
      b7.hien(bu === "self"),
      b8.hien(bu === "guild"),
      b9.hien(bu === "upgrade"),
      ba.classList.toggle("hidden", bu === "upgrade"),
      bu !== "upgrade" && ba.datTat((bu === "self" ? b7 : b8).khoa()));
  }
  function bc() {
    (b7.anim.play(!1), b8.anim.play(!1), b9.anim.play(!1), be.an(), bd.an());
  }
  let bd = te("vtm-gt", 882, 181);
  {
    let bu = a4;
    S(bd.el, "hop-nho", 314.25, 211, 602.5, 316);
    let bv = (bx, by) => {
      (S(bd.el, "tieu-nho", 380.5, bx - 1, 469, 29), U(bd.el, P(by), "vtm-muc", 615.5, bx, 400));
    };
    (bv(237, bu[0].text),
      b(
        bd.el,
        bu
          .slice(1, 4)
          .map((bx) => bx.text)
          .join("")
          .trim(),
        "vtm-slab",
        338,
        284,
        555,
        75,
      ),
      bv(379, bu[4].text));
    let bw = b(bd.el, "", "vtm-slab", 338, 426, 555, 75);
    for (let bx of bu.slice(5)) bw.append(p("div", "", bx.text));
    bd.gan();
  }
  let be = te("vtm-lo", 899, 96);
  {
    m({ kieu: "toi", x: 301, y: 136, w: 638, h: 471, vao: be.el });
    let by = r(p("div", "vtm-ban"), { x: 311, y: 146, w: 618, h: 451 }),
      bz = 451 / 403,
      bA = -(569 * bz - 618) / 2,
      bB = 10,
      bC = 3,
      bD = r(p("div", "vtm-ban-nen"), { x: bA, y: 0, w: 569 * bz, h: 451 });
    by.append(bD);
    for (let bF of E.slice(0, 14)) {
      let bG = r(p("div", "vtm-ban-diem"), {
        x: bA + (bF.x + D - bB) * bz,
        y: (bF.y + D - bC) * bz,
        w: bF.w * bz,
        h: bF.h * bz,
      });
      ((bG.style.backgroundImage =
        'url("' +
        aU("/art/program526/skin/ui.tse/ui.mpa.world.button." + bF.art + ".up.png") +
        "\x22)"),
        by.append(bG));
    }
    let bE = y.map((bH) => {
      let bI = r(p("img", "vtm-ban-tuyen"), { x: bA + (bH.x - bB) * bz, y: (bH.y - bC) * bz });
      return (
        (bI.alt = ""),
        (bI.draggable = !1),
        (bI.style.transform = "scale(" + bz + ")"),
        (bI.src = aU("/art/program526/skin/ui.tse/" + bH.art + ".png")),
        by.append(bI),
        bI
      );
    });
    (by.append(p("div", "vtm-ban-bong")),
      be.el.append(by),
      be.gan(),
      (be.xem = (bH) => {
        let bI = y.findIndex((bJ) => bJ.scene === bH);
        bI < 0 || (bE.forEach((bJ, bK) => bJ.classList.toggle("is-gray", bK !== bI)), be.hien());
      }));
  }
  let bf = i({
      tieuDe: ak,
      x: 233,
      y: 109,
      w: 814,
      h: 501,
      tieuDeW: 385,
      ten: "vtm vtm-moi",
      onDong: () => bk(!1),
    }),
    bg = 0,
    bh = 0,
    bi = !0,
    bj = {};
  {
    S(bf.el, "nen-moi", 251, 147.25, 778, 358.5);
    let bH = r(p("img", "vtm-moi-anh"), { x: 269.4, y: 164.4, w: 393.6, h: 287.2 });
    ((bH.alt = ""),
      (bH.draggable = !1),
      bf.them(bH, r(p("div", "vtm-moi-bong"), { x: 269.4, y: 164.4, w: 393.6, h: 287.2 })),
      (bj.dong = [
        b(bf.el, "", "vtm-giua vtm-vang", 678, 158, 339, 27),
        b(bf.el, "", "vtm-giua vtm-vang", 678, 185, 339, 27),
      ]),
      U(bf.el, "Phần thưởng", "vtm-ngoc", 847, 216, 140),
      (bj.exp = v(bf.el, 679, 249.5, 167, 35, as, "", "vtm-o--moi")),
      (bj.dong2 = v(bf.el, 851, 249.5, 167, 35, aj, "", "vtm-o--moi")),
      (bj.qi = v(bf.el, 679, 284.5, 167, 35, aw, "", "vtm-o--moi")),
      v(bf.el, 851, 284.5, 167, 35, ay, "", "vtm-o--moi vtm-o--chi"),
      (bj.cuon = d({ x: 682, y: 329.5, w: 338, h: 129 })),
      bj.cuon.noi.classList.add("vtm-moi-mon"),
      bf.them(bj.cuon.el),
      (bj.dem = b(bf.el, "", "vtm-giua vtm-vang vtm-dem", 447, 478, 387, 27)),
      n({ chu: al, kieu: "vang", x: 405, y: 525, vao: bf.el, khe: { x: 70 }, onBam: () => bl(!0) }),
      n({ chu: a6, kieu: "to", x: 675, y: 525, vao: bf.el, khe: { x: 70 }, onBam: () => bl(!1) }),
      (bj.anh = bH));
  }
  function bk(bI) {
    (clearInterval(bg), (bg = 0), bI && !bi && ((bi = !0), aX.answerInvite(!1)));
  }
  function bl(bI) {
    (bi || ((bi = !0), aX.answerInvite(bI)), clearInterval(bg), (bg = 0), bf.an());
  }
  function bm() {
    let bI = bj.dem;
    if (((bI.textContent = ""), bh <= 0)) {
      ((bI.textContent = aF), clearInterval(bg), (bg = 0));
      return;
    }
    let bJ = p("span", "vtm-xanh", String(bh));
    (bI.append(aA + ":", bJ, aC), (bh -= 1));
  }
  let bo = i({ tieuDe: aK, x: 395, y: 157, w: 490, h: 405, tieuDeW: 385, ten: "vtm vtm-thuong" }),
    bp = {};
  (S(bo.el, "nen-thuong", 413, 195, 454, 264),
    (bp.cuon = d({ x: 425, y: 212, w: 440, h: 136 })),
    bo.them(bp.cuon.el),
    (bp.mon = bp.cuon.noi),
    (bp.exp = v(bo.el, 425, 376.5, 212, 34.5, aN, "", "vtm-o--moi vtm-o--thuong")),
    (bp.gong = v(bo.el, 642, 376.5, 213, 34.5, aP, "", "vtm-o--moi vtm-o--thuong")),
    (bp.dong = v(bo.el, 425, 411, 212, 35, aj, "", "vtm-o--moi vtm-o--thuong")),
    (bp.qi = v(bo.el, 642, 411, 213, 35, P(aw), "", "vtm-o--moi vtm-o--thuong")),
    (bp.vll = U(bo.el, a2, "vtm-xanh hidden", 640, 352, 300)),
    (bp.xong = n({
      chu: J,
      kieu: "vang",
      x: 412,
      y: 477,
      w: 220,
      vao: bo.el,
      khe: { x: 20 },
      onBam: () => {
        bp.chon > 0 && aX.deliver(bp.chon);
      },
    })),
    n({
      chu: a6,
      kieu: "to",
      x: 652,
      y: 477,
      w: 220,
      vao: bo.el,
      khe: { x: 20 },
      onBam: () => bo.an(),
    }),
    (bp.chon = 0));
  let bq = null,
    br = () => {
      if (bq) {
        let bI = bq;
        ((bq = null), bI.an(), bI.huy());
      }
    };
  (Object.defineProperties(
    aW.win,
    Object.getOwnPropertyDescriptors({
      get visible() {
        return b0.mo;
      },
      open(bI = "self") {
        (b0.hien(), bb(bI));
      },
      close() {
        (b0.mo && b0.an(), bc());
      },
      refresh() {
        b0.mo && bb(aY.leader() ? aZ : "self");
      },
    }),
  ),
    Object.defineProperties(
      aW.invite,
      Object.getOwnPropertyDescriptors({
        get visible() {
          return bf.mo;
        },
        show(bI) {
          ((bj.dong[0].textContent = am + "\x20" + String(bI.leader).trim() + ao + "，"),
            (bj.dong[1].textContent = ap + "。"),
            bj.exp.dat(q(bI.exp)),
            bj.dong2.dat(q(bI.copper)),
            bj.qi.dat(bI.qi));
          let bJ = y.findIndex((bK) => bK.scene === bI.dest);
          (bj.anh.classList.toggle("hidden", bJ < 0),
            bJ >= 0 &&
              (bj.anh.src = aU(
                "/art/program526/skin/ui.tse/ui.party.task.yaoqing." + B[bJ] + ".png",
              )),
            (bj.cuon.noi.textContent = ""),
            (bj.cuon.noi.style.height = Math.ceil(bI.goods.length / 5) * 64.5 + "px"),
            bI.goods.forEach((bK, bL) =>
              wt(bj.cuon.noi, bK, (bL % 5) * 67.5, Math.floor(bL / 5) * 64.5),
            ),
            bj.cuon.capNhat(),
            (bi = !1),
            (bh = bI.seconds),
            clearInterval(bg),
            bm(),
            (bg = setInterval(bm, 1000)),
            bf.hien(),
            me(bf));
          for (let bK of bj.dong) (bK.classList.remove("vtm-2"), e(bK, 18, 13));
        },
        dismiss() {
          ((bi = !0), clearInterval(bg), (bg = 0), bf.an());
        },
        close() {
          bf.an();
        },
      }),
    ),
    Object.defineProperties(
      aW.prize,
      Object.getOwnPropertyDescriptors({
        get visible() {
          return bo.mo;
        },
        show(bI) {
          ((bp.chon = 0), bp.xong.datTat(!0), (bp.mon.textContent = ""));
          let bJ = [];
          ((bp.mon.style.height = 5 + Math.ceil(bI.goods.length / 6) * 70 + "px"),
            bI.goods.forEach((bK, bL) => {
              let bM = wt(bp.mon, bK, 10 + (bL % 6) * 70, 5 + Math.floor(bL / 6) * 70, () => {
                (bJ.forEach((bN) => bN.datChon(!1)),
                  bM.datChon(!0),
                  (bp.chon = bK.id),
                  bp.xong.datTat(!1));
              });
              bJ.push(bM);
            }),
            bp.vll.classList.toggle("hidden", !bI.vll),
            bp.exp.dat(q(bI.exp)),
            bp.gong.dat(bI.gong),
            bp.dong.dat(q(bI.copper)),
            bp.qi.dat(bI.qi),
            bo.hien(),
            bp.cuon.capNhat());
        },
        close() {
          bo.an();
        },
      }),
    ));
  let bs = (bI, bJ, bK, bL) => {
    (br(),
      (bq = g({
        tieu: bL,
        lines: bI.map((bM) => ({ text: bM.text })),
        nuts: [
          {
            chu: a5,
            onBam: () => {
              ((bq = null), bJ && bJ());
            },
          },
        ],
        onDong: () => {
          ((bq = null), bK && bK());
        },
      })));
  };
  (Object.defineProperties(
    aW.alert,
    Object.getOwnPropertyDescriptors({
      get visible() {
        return !!(bq && bq.mo);
      },
      show(bI) {
        bs(bI, null, null, "Thông báo");
      },
      ask(bI, bJ, bK) {
        bs(bI, bJ, bK, bI[0] && bI[0].text === V ? "Hủy nhiệm vụ" : "Thông báo");
      },
      close: br,
    }),
  ),
    aX.on("carts", (bI) => {
      b0.mo && ((bI === F ? b7 : b8).ve(), aZ === b5(bI) && ba.datTat((bI === F ? b7 : b8).khoa()));
    }),
    aX.on("upgrade", () => {
      b0.mo && (b9.focusNext(), b9.ve());
    }));
}
export { xe as dung };
