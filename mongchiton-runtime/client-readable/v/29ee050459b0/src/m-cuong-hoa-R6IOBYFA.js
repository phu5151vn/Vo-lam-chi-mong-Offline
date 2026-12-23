import { c as d, f as e } from "./chunk-6W54ZZM5.js";
import {
  A as f,
  D as g,
  F as h,
  G as i,
  I as j,
  N as k,
  O as l,
  r as m,
  s as n,
  t as o,
  w as q,
  z as s,
} from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { q as t, u as v, v as x } from "./chunk-Q4RYJVDZ.js";
import { a as y, c as z, d as B, k as C } from "./chunk-UVAPVEH3.js";
import "./chunk-2RNPHYRH.js";
import "./chunk-KBIIUWAQ.js";
import "./chunk-VJNV44KA.js";
import "./chunk-ASOPM3FN.js";
import "./chunk-QMGGJAR7.js";
import { a as D } from "./chunk-NR7G7JTR.js";
import "./chunk-TALRHGFH.js";
import { m as F } from "./chunk-PI46AC43.js";
import "./chunk-77CHULEZ.js";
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
var Dt = {
  [y.orange]: "var(--mk-cam)",
  [y.green]: "var(--mk-xanh)",
  [y.red]: "var(--mk-do-tuoi)",
  [y.white]: "var(--mk-vang)",
  [y.yellow]: "var(--mk-vang)",
  [y.blue]: "rgb(30, 144, 255)",
  [y.purple]: "rgb(153, 51, 250)",
};
function Ht(H) {
  let I = [];
  for (let L of B(H))
    for (let M of L.text.split(/(\n)/)) M !== "" && I.push({ text: M, color: L.color });
  return I;
}
function Tt(H) {
  let I = Ht(H);
  if (I.length > 0 && I[0].color === y.orange) {
    let M = I.findIndex((N) => N.text === "\x0a");
    I = M >= 0 ? I.slice(M + 1) : I;
  }
  let L = [];
  for (let N = 0; N < I.length; N++) {
    let P = I[N];
    if (P.text !== "\x0a") {
      L.push(P);
      continue;
    }
    let R = I.slice(N + 1).find((X) => X.text !== "\x0a" && X.text.trim() !== ""),
      S = R ? R.text.trim()[0] : "",
      V = L[L.length - 1];
    !V ||
      V.text.endsWith("\x0a") ||
      !R ||
      L.push({ text: S && S !== S.toUpperCase() ? "\x20" : "\x0a", color: V.color });
  }
  return L;
}
function St(H, I, L, M) {
  H.textContent = "";
  for (let N of I) {
    let P = document.createElement("span");
    P.textContent = N.text;
    let R = L ? (N.color === y.red ? Dt[y.red] : M) : Dt[N.color] || M;
    ((P.style.color = R), H.append(P));
  }
}
var Q = new Map();
function Y() {
  for (let [H, I] of [...Q])
    if (!H.isConnected) Q.delete(H);
    else {
      if (H.offsetParent !== null) {
        (Q.delete(H), (H.style.fontSize = I.co0 + "px"), (H.style.lineHeight = I.dong0 + "px"));
        for (let L = I.co0; L > 13 && H.scrollHeight > I.cao + 1; L--)
          ((H.style.fontSize = L + "px"),
            (H.style.lineHeight = Math.round((L * I.dong0) / I.co0) + "px"));
      }
    }
}
function nt(H, I, L, M) {
  (Q.set(H, { cao: I, co0: L, dong0: M }), Y(), Q.has(H) && setTimeout(Y, 400));
}
var ot = (H) =>
    String(H || "")
      .replace(/<br\s*\/?>/gi, "\x20")
      .replace(/<[^>]*>/g, "")
      .replace(/\s+/g, "\x20")
      .trim(),
  G = (H) => ot(H).replace(/[:：]\s*$/, "");
function u(H, I, L, M, N, P, R) {
  let S = n(m("div", I, R), { x: L, y: M, w: N, h: P });
  return (H && H.append(S), S);
}
function U(H, I, L, M, N = 130, P = 27) {
  return u(H, "mcg-nhan", I - N / 2, L, N, P, M);
}
function p(H, I, L, M) {
  let N = null,
    P = d({ x: I, y: L, vao: H, onBam: M });
  return (
    F(P.el, () => N),
    {
      el: P.el,
      dat(R, S, V, X, a0) {
        ((N = R
          ? {
              id: R.id,
              count: (S && S.count) || 1,
              quality: S && S.quality,
              bind: S ? S.bind : void 0,
              inst: S && S.stars ? S : void 0,
            }
          : null),
          P.datDo(
            R
              ? {
                  hinh: D(R.icon),
                  so: V ?? (S ? S.count : 1),
                  pc: S && S.quality >= 2 ? S.quality : "",
                  khoa: !!(S && S.bind),
                  tat: !!X,
                  chon: !!a0,
                  nhan: R.name,
                }
              : { chon: !!a0 },
          ));
      },
      datMat(R, S, V) {
        let X = R.def(S),
          a0 = R.countOf(S);
        this.dat(X, X ? { count: a0, quality: 1, bind: !1 } : null, a0 > 1 ? a0 : "", a0 < V);
      },
    }
  );
}
function Bt(H, I, L, M) {
  return u(H, "mcg-gt", I, L, M, 22);
}
function at(H, I, L) {
  H.root.style.display = "none";
  let M = H.open.bind(H);
  H.open = (...P) => {
    (M(...P), I.hien(), L && L(), Y());
  };
  let N = H.close.bind(H);
  ((H.close = () => {
    let P = H.visible;
    (N(), (P || I.mo) && I.an());
  }),
    H.visible && I.hien());
}
function et(H, I, L) {
  let M = H[I].bind(H);
  H[I] = (...N) => {
    let P = M(...N);
    return (L(), Y(), P);
  };
}
function Kt(H, I, L) {
  let M = u(I.el, "mcg-phu hidden", L[0], L[1], L[2], L[3]),
    N = () => M.classList.toggle("hidden", H.cover.classList.contains("hidden"));
  (typeof MutationObserver == "function" &&
    new MutationObserver(N).observe(H.cover, { attributes: !0, attributeFilter: ["class"] }),
    N());
}
var O = null;
function Qt(H) {
  if (!O) {
    let I = s({ ten: "mcg-tb", z: 58 });
    I.dataset.stack = "none";
    let L = u(I, "mcg-tb-hop hidden", 674, 278, 400, 92),
      M = u(L, "mcg-tb-chu", 33, 19, 334, 54);
    O = { hop: L, chu: M, t: 0 };
  }
  ((O.chu.textContent = H),
    O.hop.classList.remove("hidden"),
    clearTimeout(O.t),
    (O.t = setTimeout(() => O.hop.classList.add("hidden"), 2500)));
}
function Ut(H) {
  let I = s({ ten: "mcg-cho", z: 58 });
  I.dataset.stack = "none";
  let L = u(I, "mcg-cho-vong hidden", 240, 288, 171.5, 171.5),
    M = u(I, "mcg-cho-hop hidden", 465, 561, 350, 60),
    N = u(M, "mcg-nhan", 105, 4, 140, 27),
    P = l({
      x: 25,
      y: 37,
      w: 300,
      h: 8,
      chu: "khong",
      giaTri: 0,
      toiDa: 1,
      vao: M,
    }).el.querySelector(".mk-thanh-day"),
    R = null;
  ((H.root.style.display = "none"),
    (H.show = (S, V) => {
      ((N.textContent = S),
        M.classList.remove("hidden"),
        L.classList.remove("hidden"),
        R && R.cancel(),
        (P.style.display = ""),
        (P.style.width = "0px"),
        V > 0 &&
          typeof P.animate == "function" &&
          (R = P.animate([{ width: "0px" }, { width: "calc(100% - 2px)" }], {
            duration: V,
            easing: "linear",
            fill: "forwards",
          })));
    }),
    (H.hide = () => {
      (R && (R.cancel(), (R = null)), M.classList.add("hidden"), L.classList.add("hidden"));
    }));
}
function Ft(H, I) {
  let L = f({ ...H, hoaVan: !1, onDong: I });
  return (
    (L.el.dataset.stack = "modal"),
    (L.el.style.zIndex = "54"),
    L.el.insertBefore(m("div", "mk-che"), L.el.firstChild),
    L
  );
}
function Mt(H, I) {
  (H.el.classList.add("mcg-hoi", I ? "mcg-hoi-lon" : "mcg-hoi-nho"),
    H.cs.insertBefore(
      u(
        null,
        "mcg-anh mcg-hoi-nen" + (I ? " mcg-chon-popup" : ""),
        -3.66,
        -11.56,
        I ? 621 : 452,
        I ? 454 : 332,
      ),
      H.cs.firstChild,
    ));
}
function _t(H, I, L, M) {
  let N = I.map((P, R) => {
    let [S, V] = L[R],
      X = n(m("button", "mcg-the mcg-the" + V), { x: S, y: 67, w: V, h: 50 });
    return (
      (X.type = "button"),
      X.append(o(P, "the")),
      q(X, V, 50, { x: 1 }),
      X.addEventListener("click", () => M(R)),
      H.append(X),
      X
    );
  });
  return {
    datChon(P) {
      N.forEach((R, S) => {
        (R.classList.toggle("is-chon", S === P),
          (R.querySelector(".mk-chu").className = "mk-chu mk-chu--the" + (S === P ? "-chon" : "")));
      });
    },
  };
}
var Et = {
    strengthen: { nen: "nen-ch", hop: [30, 113, 592, 516], kq: !1, loai: "da" },
    restar: { nen: "nen-ttt", hop: [41, 124, 570, 491], kq: !0, loai: "da" },
    reroll: { nen: "nen-ttt", hop: [41, 124, 570, 491], kq: !0, loai: "da" },
    innate: { nen: "nen-ts", hop: [30, 113, 592, 516], kq: !0, loai: "ts" },
    rows: { nen: "nen-dong", hop: [41, 124, 570, 491], kq: !0, loai: "da" },
    values: { nen: "nen-dong", hop: [41, 124, 570, 491], kq: !0, loai: "da" },
    engrave: { nen: "nen-cv", hop: [41, 124, 570, 491], kq: !1, loai: "cv" },
  },
  zt = {
    4: [
      [30, 124],
      [155, 170],
      [326, 170],
      [497, 124],
    ],
    3: [
      [30, 196],
      [227, 196],
      [424, 196],
    ],
  };
function pt(H, P, R) {
  let V = H.game.items.store,
    a0 = P.tabs.length,
    a1 = f({
      tieuDe: P.titleText.textContent,
      x: 12,
      y: 35,
      w: 628,
      h: 677,
      tieuDeW: 300,
      ten: "mcg-ren " + R,
      onDong: () => P.close(),
    }),
    a2 = a1.el;
  g({ x: 32, y: 115, w: 588, h: 512, vao: a2 });
  let a3 = u(a2, "mcg-anh", 0, 0, 0, 0),
    a4 = "",
    a5 = _t(
      a2,
      P.tabs.map((aw) => z(aw.label)),
      zt[a0],
      (aw) => {
        aw !== P.tab && !P.store.busy() && P.showTab(aw);
      },
    );
  (u(a2, "mcg-pill", 331, 137, 96, 27, "Hướng dẫn"),
    u(a2, "mcg-pill", 346.5, 265, 66, 27, "Chú ý"));
  let a6 = n(m("button", "mcg-nhan mcg-nhan-nut"), { x: 61.5, y: 135, w: 55, h: 54 });
  ((a6.type = "button"), a6.addEventListener("click", () => P.onPut()), a2.append(a6));
  let a7 = p(a2, 59, 189, () => P.onPut()),
    a8 = p(a2, 59, 346),
    a9 = U(a2, 89, 406, "Kết quả", 70),
    aa = u(a2, "mcg-kq-trong", 64, 352, 50.375, 50.375),
    ab = u(a2, "mcg-lh mcg-buoc", 156, 174, 444, 81),
    ac = u(a2, "mcg-lh mcg-chuy", 156, 302, 446, 135),
    ad = U(a2, 99.5, 463, "", 140),
    ae = U(a2, 200, 463, "", 140),
    af = p(a2, 69.5, 490),
    ag = p(a2, 170, 490),
    ah = [0, 1, 2, 3].map(() => u(a2, "mcg-nhan-d", 0, 0, 140, 27)),
    ai = Bt(a2, 0, 0, 200),
    aj = Bt(a2, 0, 0, 200),
    ak = l({ x: 378, y: 542.5, w: 222, h: 8, vao: a2 }),
    al = l({ x: 332, y: 574.5, w: 258, h: 8, vao: a2 }),
    am = !1,
    an = k({
      x: 378,
      y: 565,
      w: 112,
      khe: 10,
      min: 0,
      max: 0,
      giaTri: 0,
      vao: a2,
      onDoi: (aw) => ar(aw),
    });
  an.el.classList.add("mcg-so");
  let ao = j({
      chu: "",
      x: 378,
      y: 565,
      vao: a2,
      onDoi: (aw) => {
        (P.check.set(aw), P.onCheck(aw), au());
      },
    }),
    ap = u(a2, "mcg-nhan mcg-tick-chu", 418, 567.5, 190, 27),
    aq = i({ kieu: "to", chu: "", x: 233, y: 637, w: 200, vao: a2, onBam: () => P.onStart() });
  Kt(P, a1, [12, 91, 628, 621]);
  function ar(aw) {
    if (am) return;
    if (aw <= 0) {
      (P.check.on && (P.check.set(!1), P.onCheck(!1)), au());
      return;
    }
    if (!P.check.on && (P.check.set(!0), P.onCheck(!0), !P.check.on)) {
      au();
      return;
    }
    P.onPickLucky(aw);
    let ax = P.luckyCount();
    (ax > 0 && Qt(z("EquipStrengthen#使用幸运晶数量", [ax, ax * v]).replace(/\s+%/, "%")), au());
  }
  function as(aw) {
    let ax = Et[aw.key];
    ((a3.className = "mcg-anh mcg-" + ax.nen),
      n(a3, { x: ax.hop[0], y: ax.hop[1], w: ax.hop[2], h: ax.hop[3] }));
    let ay = ax.loai === "ts",
      az = ax.loai === "cv";
    (a8.el.classList.toggle("hidden", !ax.kq),
      a9.classList.toggle("hidden", !ax.kq),
      ag.el.classList.toggle("hidden", ay),
      ae.classList.toggle("hidden", ay),
      (ad.style.left = (ay ? 111.5 : 99.5) - 70 + "px"),
      (af.el.style.left = (ay ? 81.5 : 69.5) + "px"));
    let aA = ay ? 191 : 254,
      aB = [464.5, 499.5, 533, ay ? 565 : 571];
    (ah.forEach((aC, aD) => {
      (n(aC, { x: aA, y: aB[aD], w: ay ? 138 : 120 }),
        aC.classList.toggle("hidden", az && aD === 3));
    }),
      (ah[3].style.height = ay ? "54px" : "27px"),
      ah[3].classList.toggle("mcg-nhan-dong2", ay),
      n(ai, { x: ay ? 342 : 388, y: 467 }),
      n(aj, { x: ay ? 342 : 388, y: 502 }),
      (ai.style.width = aj.style.width = (ay ? 240 : 205) + "px"),
      n(ak.el, ay ? { x: 332, y: 542.5, w: 258 } : { x: 378, y: 542.5, w: 222 }),
      al.el.classList.toggle("hidden", !ay),
      an.el.classList.toggle("hidden", aw.extra !== "lucky"),
      ao.el.classList.toggle("hidden", aw.extra !== "soul"),
      ap.classList.toggle("hidden", aw.extra !== "soul"));
  }
  function au() {
    let aw = P.def,
      ax = Et[aw.key];
    (a4 !== aw.key &&
      ((a4 = aw.key),
      as(aw),
      St(ab, Tt(aw.steps()), !0, "var(--mk-vang)"),
      St(ac, Tt(aw.notes()), !1, "var(--mk-cam)"),
      nt(ab, 81, 18, 27),
      nt(ac, 135, 15, 25)),
      a5.datChon(P.tab));
    let ay = ax.loai === "ts",
      az = ax.loai === "cv",
      aA = P.slot !== 0 ? V.slots.get(P.slot) : null,
      aB = aA ? V.def(aA.id) : void 0;
    ((a6.textContent = P.putBtn.textContent),
      a7.dat(aB, aA),
      ax.kq && a8.dat(P.ketQua && aB ? aB : void 0, P.ketQua ? aA : null),
      (aa.hidden = !(ax.kq && !(P.ketQua && aB))));
    let aC = P.info,
      aD = aC ? aC.count : 0,
      aE = aC !== null && V.countOf(aw.material) >= aD,
      aF = V.def(aw.material),
      aG = (aJ) => {
        let aK = V.def(aJ);
        return aK ? aK.name : "";
      };
    ((ad.textContent = aG(aw.material)),
      af.datMat(V, aw.material, Math.max(aD, 1)),
      aw.extra === "lucky"
        ? ((ae.textContent = aG(t.Lucky)), ag.datMat(V, t.Lucky, 1))
        : aw.extra === "soul" && ((ae.textContent = aG(t.SoulCharm)), ag.datMat(V, t.SoulCharm, 1)),
      (ah[0].textContent = z("EquipStrengthenCanvas#本次操作消耗铜钱")),
      (ah[1].textContent = z("EquipStrengthenCanvas#本次操作消耗材料")),
      (ah[2].textContent = z("EquipStrengthenCanvas#本次操作成功几率")),
      (ah[3].textContent = ay ? G(z("EquipInnateAttributeStrengCanvas#4")) : aG(t.Lucky)));
    let aH = aC ? aC.cost : 0;
    ((ai.textContent = C(aH)),
      (ai.style.color = V.copper < aH && aC ? "var(--mk-do-tuoi)" : ""),
      P.slot === 0
        ? ((aj.textContent = z("#请先放入装备")), (aj.style.color = ""))
        : ((aj.textContent = ot(z(aw.materialText, ["", aD]))),
          (aj.style.color = aE ? "var(--mk-xanh)" : "var(--mk-do-tuoi)")));
    let aI = aC ? Math.min(aC.rate + P.luckyCount() * v, 100) : 0;
    if ((ak.datGiaTri(aI, 100), ay && al.datGiaTri(aC ? aC.extra : 0, 100), aw.extra === "lucky")) {
      let aJ = Math.min(V.countOf(t.Lucky), x);
      ((am = !0),
        an.datMax(Math.max(aJ, 1)),
        an.datGiaTri(P.check.on ? Math.min(P.luckyCount(), aJ) : 0),
        (am = !1));
    } else
      aw.extra === "soul" &&
        (ao.datBat(P.check.on), (ap.textContent = aw.luckyLabel ? z(aw.luckyLabel) : ""));
    (aq.datChu(P.startBtn.textContent), aq.datTat(P.startBtn.disabled));
  }
  (et(P, "render", au), (P.ketQua = !1));
  let av = P.takeOut.bind(P);
  return (
    (P.takeOut = () => {
      ((P.ketQua = !1), av());
    }),
    P.store.onChange((aw, ax) => {
      aw === "result" && ax.op === P.def.op && P.visible && P.slot !== 0 && ((P.ketQua = !0), au());
    }),
    et(P, "setEquip", () => {
      ((P.ketQua = !1), au());
    }),
    at(P, a1, au),
    au(),
    a1
  );
}
function Rt(H, I) {
  let L = f({
      tieuDe: I.titleText.textContent,
      x: 315,
      y: 154,
      w: 613,
      h: 442,
      tieuDeW: 268,
      hoaVan: !1,
      ten: "mcg-chon",
      onDong: () => I.close(),
    }),
    M = L.el;
  (Mt(L, !0), u(M, "mcg-anh mcg-chon-nen", 335, 192, 573, 253));
  let N = (a6, a7) => u(M, "mcg-pill", a6 - 55, 192, 110, 27, a7),
    P = N(460, ""),
    R = N(783, ""),
    V = (a6) =>
      e({
        x: a6,
        y: 234,
        w: 233,
        h: 200,
        dongCao: 39,
        ds: [],
        vao: M,
        veDong: (a7, a8, a9) => {
          a9.append(m("span", "mcg-cd-ten", a7.ten), m("span", "mcg-cd-gt", a7.gt));
        },
      }),
    X = V(345),
    a0 = V(668),
    a1 = u(M, "mcg-chon-loi", 378, 464, 487, 27),
    a2 = i({ kieu: "to", chu: "", x: 407, y: 511, w: 200, vao: M, onBam: () => I.answer(!1) }),
    a3 = i({ kieu: "to", chu: "", x: 637, y: 511, w: 200, vao: M, onBam: () => I.answer(!0) }),
    a4 = (a6, a7) =>
      [...a6.children].map((a8, a9) => ({
        ten: a8.textContent,
        gt: a7.children[a9] ? a7.children[a9].textContent : "",
      })),
    a5 = I.show.bind(I);
  return (
    (I.show = (a6) => {
      (a5(a6),
        (P.textContent = z("EquipAttributeResetPanel#1")),
        (R.textContent = z("EquipAttributeResetPanel#2")),
        X.datDs(a4(I.oldNames, I.oldValues)),
        a0.datDs(a4(I.newNames, I.newValues)),
        (a1.textContent = I.hint.textContent),
        a2.datChu(I.keepBtn.textContent),
        a3.datChu(I.takeBtn.textContent));
    }),
    at(I, L),
    L
  );
}
var Wt = 120,
  Gt = (H) => {
    let I = /rgb\((\d+),\s*(\d+),\s*(\d+)\)/.exec(H || "");
    return I
      ? "#" + [I[1], I[2], I[3]].map((L) => Number(L).toString(16).padStart(2, "0")).join("")
      : String(H || "").toLowerCase();
  };
function Yt(H, I) {
  let M = H.game.items.store,
    N = f({
      tieuDe: I.titleText.textContent,
      x: 29,
      y: 83,
      w: 603,
      h: 568,
      tieuDeW: 300,
      ten: "mcg-tt",
      onDong: () => I.close(),
    }),
    P = N.el;
  g({ x: 49, y: 133, w: 563, h: 140, vao: P });
  let R = u(P, "mcg-lh mcg-tt-loi", 70, 141, 457, 125);
  {
    let a5 = I.body.querySelector(".eq-as-intro"),
      a6 = z("#上古玄铁");
    for (let a7 of a5 ? [...a5.children] : []) {
      let a8 = document.createElement("span");
      a8.textContent = a7.textContent;
      let a9 = Gt(a7.style.color);
      ((a8.style.color =
        a7.textContent === a6 || a9 === y.red ? "var(--mk-cam)" : "var(--mk-vang)"),
        R.append(a8));
    }
    nt(R, 125, 15, 25);
  }
  (u(P, "mcg-anh mcg-nen-tt-01", 47, 281, 567, 125),
    U(P, 196.5, 298, G(z("#原始装备：")), 140),
    U(P, 464.5, 298, G(z("#目标装备：")), 150));
  let V = p(P, 166.5, 330),
    X = p(P, 434.5, 330),
    a0 = u(P, "mcg-tt-tiendo", 237, 350, 190, 27);
  (u(P, "mcg-anh mcg-nen-tt-info", 49, 415, 563, 151),
    h({ chu: G(z("#升级材料选择：")), x: 144, y: 425, w: 366, vao: P }));
  let a1 = p(P, 167, 470, () => I.choose(I.material === t.AncientIron ? 0 : t.AncientIron)),
    a2 = p(P, 435, 470, () => I.choose(I.material === t.DivineIron ? 0 : t.DivineIron));
  u(P, "mcg-ke", 49, 575.5, 563, 1);
  let a3 = i({
    kieu: "nho",
    chu: z("#确定"),
    x: 146,
    y: 591,
    w: 130,
    vao: P,
    onBam: () => I.onStart(),
  });
  i({ kieu: "nho", chu: z("#取消"), x: 380, y: 591, w: 130, vao: P, onBam: () => I.close() });
  let a4 = () => {
    let aa = I.equipFace,
      ab = I.nextFace;
    (V.dat(aa.def, aa.inst), X.dat(ab.def, ab.inst), (a0.textContent = I.progress.textContent));
    let ac = (ad, ae, af) => {
      let ag = M.countOf(af);
      ad.dat(
        ae.def,
        ae.def ? { count: ag, quality: 1, bind: !1 } : null,
        ag > 1 ? ag : "",
        ae.root.classList.contains("eq-grey"),
        I.material === af,
      );
    };
    (ac(a1, I.ironFace, t.AncientIron),
      ac(a2, I.divineFace, t.DivineIron),
      a3.datTat(I.okBtn.disabled));
  };
  for (let aa of ["renderFaces", "choose", "reset"]) et(I, aa, a4);
  return (
    (I.onStart = () => {
      if (I.material === 0 || I.slot === 0) return;
      I.okBtn.disabled = !0;
      let ab = () => I.store.ascend(I.itemId, I.slot, I.material);
      if (I.deps.level() >= Wt) {
        ab();
        return;
      }
      ((I.okBtn.disabled = !1), a4());
      let ac = null,
        ad = () => {
          ac && (ac.huy(), (ac = null));
        };
      ((ac = Ft(
        { tieuDe: z("#升阶"), x: 428, y: 206, w: 444, h: 320, tieuDeW: 268, ten: "mcg-tt-hoi" },
        ad,
      )),
        Mt(ac, !1),
        u(
          ac.el,
          "mcg-chu-hoi",
          459,
          255,
          394,
          54,
          ot(z("#你的等级不足120级，升阶后可能无法佩戴该道具，确定升阶吗？")),
        ),
        i({
          kieu: "to",
          chu: z("#确定"),
          x: 445,
          y: 444,
          w: 200,
          vao: ac.el,
          onBam: () => {
            (ad(), ab());
          },
        }),
        i({ kieu: "to", chu: z("#取消"), x: 655, y: 444, w: 200, vao: ac.el, onBam: ad }),
        ac.hien());
    }),
    at(I, N, () => {
      (a4(), H.game.items.bag.open());
    }),
    a4(),
    N
  );
}
function Zt(H) {
  if (!H.game || !H.game.items) return;
  H.addStyle("css/m/cuong-hoa.css");
  let I = !1,
    L = () => {
      let M = H.game.equip;
      I ||
        !M ||
        !M.forge ||
        ((I = !0),
        Ut(M.wait),
        pt(H, M.forge, "mcg-ren-1"),
        pt(H, M.refine, "mcg-ren-2"),
        Rt(H, M.choice),
        Yt(H, M.ascend));
    };
  (L(), H.bus.on("equip:ready", () => queueMicrotask(L)));
}
export { Zt as dung };
