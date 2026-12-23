import { c as d } from "./chunk-2JZK73XR.js";
import "./chunk-4SVFHYZU.js";
import { f as e } from "./chunk-6W54ZZM5.js";
import {
  A as f,
  C as g,
  D as h,
  G as i,
  H as k,
  I as l,
  L as m,
  R as n,
  V as o,
  W as q,
  Y as r,
  r as s,
  s as t,
  t as u,
  v,
  w,
  z as x,
} from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import {
  a as A,
  c as B,
  e as C,
  f as D,
  g as E,
  h as G,
  o as H,
  p as I,
  w as L,
  x as N,
  y as O,
  z as P,
} from "./chunk-2NOMAUSP.js";
import "./chunk-4GUBAJLP.js";
import "./chunk-RASGG3N6.js";
import { g as U } from "./chunk-PPRKYOM2.js";
import "./chunk-QOWQA7Q5.js";
import "./chunk-3OOPEHBK.js";
import "./chunk-WKYB46DC.js";
import "./chunk-OB2HLUMW.js";
import "./chunk-Q6UOY3MJ.js";
import "./chunk-7ANFNOD6.js";
import "./chunk-4STKYQAT.js";
import "./chunk-FFIQRTQH.js";
import "./chunk-F5NKVFOB.js";
import "./chunk-Y4HCLIUF.js";
import "./chunk-OIG7TE4W.js";
import { a as W } from "./chunk-7VKXULTS.js";
import "./chunk-G4B32ENP.js";
import { a as Y } from "./chunk-6FNWBOG3.js";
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
import { m as a0 } from "./chunk-PI46AC43.js";
import "./chunk-77CHULEZ.js";
import "./chunk-NOBUJN2N.js";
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
import "./chunk-5LYL4IQS.js";
import "./chunk-WOT6VMZA.js";
var Gt = [
    [-38.5, -100.5],
    [48.5, -100.5],
    [110.5, -38.5],
    [110.5, 48.5],
    [48.5, 110.5],
    [-38.5, 110.5],
    [-100.5, 48.5],
    [-100.5, -38.5],
  ].map(([a1, a2]) => [a1 * 0.8, a2 * 0.8]),
  R = { x: 480, y: 167, w: 288, h: 289 },
  X = 47;
function T(a1, a2, a3, a4, a5, a6) {
  let a7 = t(s("div", "mchh-i mchh-i-" + a2), { x: a3, y: a4, w: a5, h: a6 });
  return (a1.append(a7), a7);
}
function S(a1, a2, a3, a4, a5, a6, a7) {
  let a8 = t(s("div", "mchh-t " + (a3 || ""), a2), { x: a4, y: a5, w: a6, h: a7 });
  return (a1.append(a8), a8);
}
function J(a1, a2, a3) {
  let { lines: a4 } = H(a2, a3);
  n({
    neo: a1,
    w: 260,
    dong: a4.map((a5) => ({ chu: a5.map((a6) => a6.t).join(""), mau: a5[0].c })),
  });
}
function V(a1, a2, a3, { ten: a4 = !0, lv: a5 = !0 } = {}) {
  if (((a1.textContent = ""), !a2)) return "";
  let a6 = I(a2, { lv: !1 }),
    a7 = a6.querySelector(".ch-name"),
    a8 = (a7 && a7.style.color) || "#ffffff";
  a7 && a7.remove();
  let a9 = s("div", "mchh-mc");
  if (((a9.style.transform = "scale(" + a3 / 60 + ")"), a9.append(a6), a1.append(a9), a4)) {
    let aa = s("div", "mchh-n", a2.name);
    if (((aa.style.color = a8), a1.append(aa), a5)) {
      let ab = s("div", "mchh-lv", "Lv. " + a2.level);
      a1.append(ab);
    }
  }
  return a8;
}
function Mt(a1) {
  return a1.desc.classList.contains("hidden")
    ? []
    : (
        (a1.desc.textContent || "")
          .slice((A["战魂属性加成"] + "：").length)
          .match(/[^:：]+[:：]\s*-?[\d.]+%?/g) || []
      ).map((a2) => a2.trim());
}
function Vt(a1) {
  let a2 = {};
  a1.bus.emit("chienhon:m-noi", a2);
  let a3 = {};
  if ((a1.bus.emit("attr:m-noi", a3), !a2.page || !a3.panel)) return;
  a1.addStyle("css/m/chien-hon.css");
  let a4 = Tt();
  (Et(a1, a2, a3, a4), At(a1, a2, a4), Nt(a2), Ot(a2), Ht(a2));
}
function Yt(a1, a2) {
  let a3 = a2.view("chienhon"),
    a4 = a2.win.tabs.items.get("chienhon");
  return !a3 || !a4
    ? !1
    : (a1.addStyle("css/m/chien-hon.css"),
      Et(
        a1,
        { page: a3.m.page, charWin: a2.win.root, tab: a4.button },
        { panel: a2.panel },
        Tt(),
        !0,
      ),
      !0);
}
function Tt() {
  let a1 = { the: !1, bang: !1, uu: "", cua: { the() {}, bang() {} } },
    a2 = new Set();
  return (
    (a1.xep = () => {
      let a3 = a1.the && !(a1.bang && a1.uu === "bang"),
        a4 = a1.bang && !(a1.the && a1.uu === "the");
      (a1.cua.the(a3), a1.cua.bang(a4));
      let a5 = [...document.querySelectorAll(".mk-frame.mchh-win, .mk-frame.mchh-bang")]
        .filter((a7) => !a7.classList.contains("hidden"))
        .map((a7) => parseInt(a7.style.zIndex, 10));
      if (!a5.length) {
        (a2.forEach((a7) => a7.classList.remove("mchh-an")), a2.clear());
        return;
      }
      let a6 = Math.min(...a5);
      for (let a7 of document.querySelectorAll(".mk-frame:not(.hidden):not(.mk-full)"))
        !/mchh-/.test(a7.className) &&
          parseInt(a7.style.zIndex, 10) < a6 &&
          (a7.classList.add("mchh-an"), a2.add(a7));
    }),
    a1
  );
}
function Z(a1) {
  let a2 = !1;
  return () => {
    a2 ||
      ((a2 = !0),
      queueMicrotask(() => {
        ((a2 = !1), a1());
      }));
  };
}
function Et(a1, a2, a3, a4, a5 = !1) {
  let { page: a6, charWin: a7, tab: a8 } = a2,
    a9 = a6.hooks,
    aa = f({
      tieuDe: W["人物属性"],
      x: 84,
      y: 51,
      w: 1108,
      h: 625,
      tieuDeW: 385,
      ten: "mchh-win",
      onDong: () => a3.panel.close(),
    });
  (h({ x: 94, y: 132, w: 1088, h: 534, vao: aa.el }),
    T(aa.el, "sub", 289, 142, 880, 514),
    T(aa.el, "bg1", 302, 152, 644, 494),
    T(aa.el, "bg2", 308, 167, 632, 472),
    a5 ||
      (T(aa.el, "tui-khung", 308, 496, 632, 143),
      T(aa.el, "tui-td", 313, 464, 622, 27),
      S(aa.el, A["战魂袋"], "mchh-reu mchh-giua", 477, 464, 324, 27)),
    T(aa.el, "vong", R.x, R.y, R.w, R.h),
    T(aa.el, "tt-khung", 956, 152, 206, 495),
    a5 || T(aa.el, "tt-khung2", 964, 321, 190, 238),
    T(aa.el, "diem", 325, 161, 127, 30),
    T(aa.el, "diem-icon", 312, 159, 33, 33));
  let ab = S(aa.el, "0", "mchh-so mchh-giua", 355, 165, 90, 22);
  S(aa.el, A["战魂属性加成"], "mchh-vang", 964, 165, 190, 27).classList.add("mchh-giua");
  let ac = t(s("div", "mchh-abs"), { x: 0, y: 0, w: 0, h: 0 });
  aa.el.append(ac);
  let ad = () =>
      [...a7.querySelectorAll(".cp-menu > .cp-menu-btn")].filter(
        (az) => !az.classList.contains("hidden"),
      ),
    ae = () =>
      [...a3.panel.root.querySelectorAll(".wp-tabs > button")].filter(
        (az) => !az.classList.contains("hidden"),
      ),
    af = () => {
      ac.textContent = "";
      let az = ad(),
        aA = ae(),
        aB = (aE) => (aE.textContent || "").trim(),
        aC = g({
          ds: az.map(aB),
          x: 104,
          y: 142,
          kieu: "trai",
          vao: ac,
          chon: Math.max(0, az.indexOf(a8)),
          onChon: (aE) => {
            (aC.datChon(Math.max(0, az.indexOf(a8))), az[aE] !== a8 && az[aE].click());
          },
        }),
        aD = g({
          ds: aA.length ? aA.map(aB) : [W["角色"]],
          x: aA.length > 2 ? 369 : 459.5,
          y: 84,
          kieu: "ngang",
          vao: ac,
          onChon: (aE) => {
            (aD.datChon(0), aA[aE] && aA[aE].click());
          },
        });
    },
    ag = a6.equipButtons.map((az, aA) => {
      let aB = v(w(s("button", "mchh-mon"), 100, 31, { y: 15 }));
      return (
        (aB.type = "button"),
        aB.append(s("span", "", a6.equipButtons[aA].textContent)),
        t(aB, { x: aA < 6 ? 316 : 832, y: 202 + 46 * (aA % 6), w: 100, h: 31 }),
        aB.addEventListener("click", () => a6.equipButtons[aA].click()),
        aa.el.append(aB),
        aB
      );
    }),
    ah = [],
    ai = null,
    aj = { at: -1, t: 0 },
    ak = (az, aA) => (az === "hole" ? a6.holeGems[aA] : a6.bag.get(aA)) || null,
    al = () => {
      for (let az of ah)
        az.el.classList.toggle("is-chon", !!ai && ai.kind === az.kind && ai.at === az.at);
    },
    am = (az, aA) => {
      let aB = Date.now();
      if (az === "bag" && aj.at === aA && aB - aj.t < 350 && ak(az, aA)) {
        ((aj = { at: -1, t: 0 }), (ai = null), al(), a9.onBagDouble(aA));
        return;
      }
      if (ai) {
        let aC = ai;
        if (((ai = null), al(), aC.kind === az && aC.at === aA)) return;
        az === "hole" ? a9.onHoleDrop(aA, aC) : a9.onBagDrop(aA, aC);
        return;
      }
      if (ak(az, aA)) {
        if (az === "hole") {
          a9.onHoleClick(aA);
          return;
        }
        ((aj = { at: aA, t: aB }), (ai = { kind: az, at: aA }), al());
      }
    },
    an = (az, aA, aB) => {
      let aC = ak(aA, aB);
      if (!aC) {
        aA === "hole" &&
          aB > a6.open &&
          n({ neo: az, w: 260, dong: [{ chu: A["需要" + aB + "阶装备才可以开启"] }] });
        return;
      }
      let aD = [{ chu: "Chú giải", onBam: () => J(az, aC) }];
      (aA === "hole"
        ? aD.push({
            chu: "Chuyển lỗ",
            onBam: () => {
              ((ai = { kind: aA, at: aB }), al());
            },
          })
        : aB >= C &&
          aB <= D &&
          aD.push({
            chu: aC.locked ? A["解锁"] : A["锁定"],
            onBam: () => a1.socket.send(B.Lock, (aE) => aE.i16(aB).u8(aC.locked ? 0 : 1)),
          }),
        o({ neo: az, ds: aD }));
    },
    ao = (az, aA, aB) => {
      let aC = ak(aA, aB);
      aC
        ? J(az, aC)
        : aA === "hole" &&
          aB > a6.open &&
          n({ neo: az, w: 260, dong: [{ chu: A["需要" + aB + "阶装备才可以开启"] }] });
    },
    ap = (az, aA, aB, aC) => {
      let aD = t(s("div", "mchh-o"), { x: aB, y: aC, w: X, h: X });
      return (
        (aD.dataset.vlTap = "1"),
        aD.addEventListener("click", () => (a5 ? ao(aD, az, aA) : am(az, aA))),
        aD.addEventListener("contextmenu", (aE) => {
          (aE.preventDefault(), a5 ? ao(aD, az, aA) : an(aD, az, aA));
        }),
        aa.el.append(aD),
        ah.push({ el: aD, kind: az, at: aA }),
        aD
      );
    },
    aq = Gt.map(([az, aA], aB) =>
      ap("hole", aB + 1, R.x + R.w / 2 + az - X / 2, R.y + R.h / 2 + aA - X / 2),
    ),
    ar = [],
    as = null;
  if (!a5) {
    for (let az = 0; az < G; az++)
      ar.push(ap("bag", C + az, 322 + 62 * (az % 10), 506 + 67 * Math.floor(az / 10)));
    ((as = ap("bag", E, 1035, 332)),
      S(
        aa.el,
        A[
          "放入要升级的【战魂】，点击【一键吞噬】将吞噬掉比该战魂等级低或同等级，且未【锁定】的战魂。"
        ],
        "mchh-slab",
        974,
        384,
        170,
        120,
      ),
      i({
        chu: A["一键吞噬"],
        kieu: "nho",
        x: 974,
        y: 509,
        w: 170,
        khe: { y: 20 },
        vao: aa.el,
        onBam: () => a9.onDevourAll(),
      }),
      i({
        chu: A["前往战魂"],
        kieu: "vang",
        x: 964,
        y: 569,
        w: 190,
        khe: { y: 20 },
        vao: aa.el,
        onBam: () => a9.onGo(),
      }));
  }
  let au = e({
    x: 964,
    y: 202,
    w: 191,
    h: 108,
    dongCao: 54,
    kieu: "tron",
    vao: aa.el,
    veDong: (aA, aB, aC) => aC.append(s("div", "mchh-attr", aA)),
  });
  au.vs.node.style.top = "1px";
  let { tishi: av } = a2;
  if (!a5) {
    let aA = null,
      aB = () => aA && aA.dong(),
      aC = (aE, aF) => {
        let aG = s("div", aE);
        return (
          (aG.style.whiteSpace = "pre-line"),
          (aG.textContent = [...av.root.querySelectorAll(aF)]
            .map((aH) => aH.textContent)
            .join("\x0a")),
          aG
        );
      },
      aD = s("div", "mchh-tishi");
    (aD.append(
      aC("mchh-tishi-cam", ".ch-tishi-head > div:not(.ch-tishi-title)"),
      aC("mchh-tishi-do", ".ch-tishi-warn > div"),
    ),
      (av.showUnlessMuted = () => {
        if (av.check.classList.contains("is-on") || aA) return;
        let aE = q({
          tieuDe: A["温馨提示"],
          chu: aD,
          huy: null,
          dongY: A["确定"],
          nenToi: !0,
          tick: { chu: av.check.textContent || "", bat: !1, onDoi: () => av.check.click() },
        });
        ((aA = aE),
          aE.then(() => {
            aA = null;
          }));
      }),
      new MutationObserver(() => {
        aA && (aa.el.classList.contains("hidden") || a7.classList.contains("hidden")) && aB();
      }).observe(aa.el, { attributes: !0, attributeFilter: ["class"] }),
      new MutationObserver(() => aA && a7.classList.contains("hidden") && aB()).observe(a7, {
        attributes: !0,
        attributeFilter: ["class"],
      }));
  }
  let aw = Z(() => {
    (ag.forEach((aE, aF) => aE.classList.toggle("is-chon", a6.equip === aF + 1)),
      aq.forEach((aE, aF) => {
        let aG = aF + 1;
        (V(aE, a6.holeGems[aG], X, { ten: !1 }),
          aG > a6.open && !a6.holeGems[aG] && aE.append(s("div", "ch-lock mchh-khoa")));
      }),
      ar.forEach((aE, aF) => V(aE, a6.bag.get(C + aF), X)),
      as && V(as, a6.bag.get(E), X),
      (ab.textContent = a6.point.textContent || "0"),
      ab.classList.toggle("hidden", a6.point.classList.contains("hidden")),
      au.datDs(Mt(a6)),
      al());
  });
  for (let aE of ["setInfo", "setBag", "setEquip"]) d(a6, aE, aw);
  let ax = a5 ? null : a1.ui.querySelector(".chp-bagwin");
  a4.cua.the = (aF) => {
    aF && !aa.mo ? (af(), aa.hien(), aw()) : !aF && aa.mo && ((ai = null), aa.an());
  };
  let ay = () => {
    let aF =
      !a7.classList.contains("hidden") &&
      a6.visible &&
      !a7.classList.contains("kf-on") &&
      !a7.classList.contains("wp-on");
    (a7.classList.toggle("mchh-an", aF),
      ax && ax.classList.toggle("mchh-an", aF),
      aF !== a4.the && ((a4.the = aF), (a4.uu = aF ? "the" : a4.uu), a4.xep()));
  };
  (new MutationObserver(ay).observe(a7, { attributes: !0, attributeFilter: ["class"] }),
    new MutationObserver(ay).observe(a6.root, { attributes: !0, attributeFilter: ["class"] }),
    ay());
}
function At(a1, a2, a3) {
  let { board: a4 } = a2,
    a5 = a4.hooks,
    { askBox: a6 } = a2,
    a7 = a5.onChieuHon;
  a5.onChieuHon = () => {
    if (a6.muted) {
      a7();
      return;
    }
    let aq = !1;
    q({
      chu: A["使用乾坤一掷，需要消耗200元宝，是否继续？"],
      dongY: A["确定"],
      huy: A["取消"],
      tick: {
        chu: A["下次不弹出本提示"],
        onDoi: (ar) => {
          aq = ar;
        },
      },
      nenToi: !0,
    }).then((ar) => {
      ar && (a6.check.classList.add("is-on"), a7(), a6.check.classList.toggle("is-on", aq));
    });
  };
  let a8 = f({
    tieuDe: A["战魂"],
    x: 140,
    y: 51,
    w: 1000,
    h: 624,
    tieuDeW: 385,
    ten: "mchh-bang",
    onDong: () => a4.close(),
  });
  T(a8.el, "bd-nen", 160, 90, 960, 563.5);
  let a9 = t(s("div", "mchh-abs"), { x: 0, y: 0, w: 0, h: 0 });
  a8.el.append(a9);
  let aa = [190, 353, 516, 679, 842].map((aq) => {
      let ar = t(s("div", "mchh-npc"), { x: aq, y: 390, w: 100, h: 100 });
      return (a8.el.append(ar), ar);
    }),
    ab = () =>
      a4.npcButtons.forEach((aq, ar) => {
        aq.parentElement !== aa[ar] && aa[ar].append(aq);
        let as = aq.offsetWidth,
          au = aq.offsetHeight;
        aq.style.setProperty("--s", as && au ? String(Math.min(1, 92 / as, 92 / au)) : "1");
      }),
    ac = v(w(s("button", "mchh-kham"), 129, 65));
  ((ac.type = "button"),
    t(ac, { x: 966, y: 409, w: 129, h: 65 }),
    ac.append(s("span", "", "Khảm nạm")),
    ac.addEventListener("click", () => a5.onInlay()),
    T(a8.el, "kham-d1", 1020, 443, 95, 41.3),
    T(a8.el, "kham-d2", 959, 405, 41, 17.8),
    a8.el.append(ac));
  let ad = (aq, ar, as) =>
    i({ chu: aq, kieu: "nho", x: ar, y: 520, w: 164, vao: a8.el, onBam: as, khe: { x: 30 } });
  (ad(A["橙色战魂"], 170, () => a4.cardBtn.click()),
    ad(A["乾坤一掷战魂"], 364, () => a4.chieuBtn.click()),
    ad(A["一键战魂"], 558, () => a4.autoBtn.click()),
    ad(A["一键拾取"], 752, () => a4.pickAllBtn.click()),
    ad(A["一键卖出"], 946, () => a4.sellAllBtn.click()),
    S(a8.el, "Tích điểm", "mchh-nhan", 160, 609, 80, 27),
    S(a8.el, "Đồng", "mchh-nhan", 906, 591, 60, 27),
    S(a8.el, A["战魂宝石"] || "Chiến Hồn Thạch", "mchh-nhan", 906, 625, 130, 27));
  let ae = S(a8.el, "0", "mchh-so", 239, 611.5, 140, 22),
    af = S(a8.el, L.only, "mchh-nhac-diem", 160, 639, 215, 40),
    ag = () => n({ neo: af, w: 300, dong: [{ chu: L.onlyTip, mau: Y.YELLOW }] });
  (af.addEventListener("click", ag), ae.addEventListener("click", ag));
  let ah = S(a8.el, "0", "mchh-so", 957, 593.5, 150, 22),
    ai = S(a8.el, "0", "mchh-so", 1034, 627.5, 80, 22),
    aj = l({ chu: A["借力用力"], x: 172, y: 566, vao: a8.el, onDoi: () => a4.check.click() });
  (aj.el.classList.add("mchh-muon"),
    i({
      chu: A["兑换"],
      kieu: "to",
      x: 384,
      y: 590,
      w: 164.3,
      vao: a8.el,
      onBam: () => a5.onExchange(),
    }),
    i({
      chu: A["战魂规则"],
      kieu: "to",
      x: 558.3,
      y: 590,
      w: 164.3,
      vao: a8.el,
      onBam: () => a5.onRules(),
    }),
    i({
      chu: A["战魂兑换"],
      kieu: "vang",
      x: 732.7,
      y: 590,
      w: 164.3,
      vao: a8.el,
      onBam: () => a5.onShop(),
    }));
  let ak = 0,
    al = 0,
    am = 0,
    an = Z(() => {
      ((ae.textContent = String(ak)), (ah.textContent = m(al)), (ai.textContent = String(am)));
    });
  (d(a4, "setPoint", (aq) => {
    ((ak = aq), an());
  }),
    d(a4, "setCopper", (aq) => {
      ((al = aq), an());
    }),
    d(a4, "setStone", (aq) => {
      ((am = aq), an());
    }));
  let ao = Z(() => {
    ((a9.textContent = ""),
      a4.gems.slice(0, 20).forEach((aq, ar) => {
        let as = 224 + 87 * (ar % 10),
          au = 132 + 117 * Math.floor(ar / 10),
          av = t(s("div", "mchh-o"), { x: as, y: au, w: X, h: X });
        av.dataset.vlTap = "1";
        let aw = V(av, aq, X, { ten: !1 }),
          ax = t(s("div", "mchh-bd-ten", aq.name), { x: as - 9, y: au + 46.5, w: 65, h: 40 });
        ((ax.style.color = aw), a9.append(av, ax));
        let ay = aq.quality === 1;
        (av.addEventListener("click", () => {
          ay
            ? a5.onSell(aq.tid)
            : o({
                neo: av,
                ds: [
                  { chu: A["拾取"], onBam: () => a5.onPick(aq.tid) },
                  { chu: A["卖出"], onBam: () => a5.onSell(aq.tid) },
                ],
              });
        }),
          av.addEventListener("contextmenu", (az) => {
            (az.preventDefault(), J(av, aq, aq.price));
          }));
      }),
      ab(),
      aj.datBat(a4.borrow),
      an());
  });
  for (let aq of ["setData", "setNpcs", "setGems", "addGem", "removeGems"]) d(a4, aq, ao);
  a4.popText = (ar) => r(ar.textContent || "");
  let ap = { open: a4.open.bind(a4), close: a4.close.bind(a4) };
  ((a3.cua.bang = (ar) => {
    ar && !a8.mo ? (a8.hien(), ao(), setTimeout(ab, 600)) : !ar && a8.mo && a8.an();
  }),
    (a4.open = () => {
      (ap.open(), (a3.bang = !0), (a3.uu = "bang"), a3.xep(), ao());
    }),
    (a4.close = () => {
      (ap.close(), (a3.bang = !1), a3.xep());
    }));
}
function Nt(a1) {
  let { rules: a2 } = a1,
    a3 = x({ ten: "mchh-quy", an: !0 }),
    a4 = () => {
      (a2.win.classList.add("hidden"), a3.classList.add("hidden"));
    };
  (a3.append(s("div", "mchh-chan")),
    T(a3, "qt-nen", 415, 121, 450, 528),
    T(a3, "qt-td", 506, 105, 268, 42));
  let a5 = t(s("div", "mchh-abs"), { x: 506, y: 103, w: 268, h: 41 });
  (a5.append(u(A["战魂规则"], "tieu-de")), a5.classList.add("mchh-giua"), a3.append(a5));
  let a6 = t(s("div", "mchh-qt"), { x: 445, y: 164, w: 390, h: 456 });
  a3.append(a6);
  let a7 = v(w(s("button", "mk-close"), 80, 80));
  ((a7.type = "button"),
    a7.setAttribute("aria-label", "Đóng"),
    t(a7, { x: 836, y: 90 }),
    a7.addEventListener("click", a4),
    a3.append(a7));
  let a8 = a2.open.bind(a2);
  a2.open = () => {
    (a8(), (a6.textContent = ""));
    let a9 = null;
    for (let aa of a2.win.querySelectorAll(".chp-rules-text > div"))
      aa.classList.contains("chp-rules-gap")
        ? ((a9 = null), a6.append(s("div", "mchh-qt-cach")))
        : aa.classList.contains("chp-rules-head")
          ? ((a9 = null), a6.append(s("div", "mchh-qt-dau", aa.textContent)))
          : a9
            ? (a9.textContent += "\x20" + aa.textContent)
            : ((a9 = s("div", "mchh-qt-dong", aa.textContent)), a6.append(a9));
    a3.classList.remove("hidden");
  };
}
function Ot(a1) {
  let { shop: a2 } = a1,
    a3 = f({
      tieuDe: A["战魂兑换"],
      x: 195,
      y: 60,
      w: 890,
      h: 600,
      tieuDeW: 292,
      ten: "mchh-shop",
      onDong: () => a2.win.classList.add("hidden"),
    });
  (a3.el.prepend(s("div", "mchh-che")), T(a3.el, "ch-nen", 215, 99, 850, 550));
  let a4 = t(s("div", "mchh-shop-luoi"), { x: 225, y: 109, w: 830, h: 420 });
  (a3.el.append(a4), S(a3.el, A["战魂宝石数量"], "mchh-nhan", 465, 540, 200, 27));
  let a5 = S(a3.el, "0", "mchh-so", 713.5, 542.5, 120, 22),
    a6 = S(a3.el, "", "mchh-xanh", 378, 590, 533, 72);
  a6.style.whiteSpace = "normal";
  let a7 = [A["兑换宝石"], A["兑换战魂"]].map((aj, ak) =>
      i({
        chu: aj,
        kieu: "nho",
        x: 225,
        y: 574 + 44 * ak,
        w: 145,
        vao: a3.el,
        khe: { y: 4 },
        onBam: () => a2.tabs[ak].click(),
      }),
    ),
    a8 = i({
      chu: "‹",
      kieu: "nho",
      x: 915,
      y: 590,
      w: 45,
      vao: a3.el,
      nhan: "Trang trước",
      onBam: () => a2.prev.click(),
    }),
    a9 = S(a3.el, "", "mchh-so mchh-giua", 960, 616, 45, 22),
    aa = i({
      chu: "›",
      kieu: "nho",
      x: 1005,
      y: 590,
      w: 45,
      vao: a3.el,
      nhan: "Trang sau",
      onBam: () => a2.next.click(),
    });
  (k(a3, a7, { doc: !0, x: 225 }), k(a3, [a8], { x: 915 }), k(a3, [aa], { x: 1005 }));
  let ab = [
      [
        "点击兑换按钮，则可将对应的战魂转换为战魂宝石",
        "战魂宝石可以兑换各种稀有战魂",
        "每个战魂可以兑换战魂宝石2颗",
      ],
      ["点击兑换按钮，可以使用战魂宝石兑换对应的战魂。", "兑换战魂，需要2颗战魂宝石。"],
    ],
    ac = 0,
    ad = [[], []],
    ae = [0, 0],
    af = 1,
    ag = 1,
    ah = Z(() => {
      ((a4.textContent = ""),
        ad[ac].forEach((aj, ak) => {
          let al = 170 * (ak % 5),
            am = 220 * Math.floor(ak / 5),
            an = t(s("div", "mchh-the"), { x: al, y: am, w: 150, h: 200 }),
            ao = t(s("div", "mchh-o mchh-o-60"), { x: 45, y: 20, w: 60, h: 60 });
          ao.dataset.vlTap = "1";
          let ap = V(ao, aj, 60, { ten: !1 });
          ao.addEventListener("contextmenu", (as) => {
            (as.preventDefault(), J(ao, aj, aj.price));
          });
          let aq = t(s("div", "mchh-dien"), { x: 12, y: 85, w: 125, h: 44 }),
            ar = s("div", "mchh-dien-ten", aj.name);
          ((ar.style.color = ap),
            aq.append(ar, s("div", "mchh-dien-lv", "Lv. " + aj.level)),
            an.append(ao, aq),
            ac === 0 &&
              an.append(
                t(s("div", "mchh-xanh mchh-t mchh-giua", "x1"), { x: 100, y: 55, w: 40, h: 27 }),
              ),
            i({
              chu: A["兑换"],
              kieu: "nho-vang",
              x: 12,
              y: 144,
              w: 125,
              vao: an,
              onBam: () =>
                ac === 0 ? a2.hooks.onToStone(aj.id, aj.count, aj) : a2.hooks.onToGem(aj.id),
            }),
            a4.append(an));
        }),
        (a5.textContent = String(ae[ac])),
        (a6.textContent = ""),
        ab[ac].forEach((aj) => a6.append(s("div", "", A[aj]))),
        a7.forEach((aj, ak) => aj.classList.toggle("mchh-the-chon", ak === ac)),
        (a9.textContent = ac === 0 ? af + "/" + ag : ""));
      for (let aj of [a8, aa, a9]) aj.classList.toggle("hidden", ac !== 0);
      (a8.datTat(af <= 1), aa.datTat(af >= ag));
    });
  (d(a2, "select", (aj) => {
    ((ac = aj), ah());
  }),
    d(a2, "setList", (aj, ak, al, am, an) => {
      ((ad[aj] = ak.slice()),
        (ae[aj] = al),
        aj === 0 && ((af = am), (ag = an === 0 ? 1 : an)),
        ah());
    }));
  let ai = a2.open.bind(a2);
  a2.open = () => {
    (ai(), a3.hien(), ah());
  };
}
function Ht(a1) {
  let { pointShop: a2 } = a1;
  if (!a2) return;
  let a3 = f({
    tieuDe: L.title,
    x: 195,
    y: 60,
    w: 890,
    h: 600,
    tieuDeW: 292,
    ten: "mchh-pshop",
    onDong: () => a2.win.classList.add("hidden"),
  });
  (a3.el.prepend(s("div", "mchh-che")), T(a3.el, "ch-nen", 215, 99, 850, 550));
  let a4 = t(s("div", "mchh-shop-luoi"), { x: 225, y: 109, w: 830, h: 420 });
  (a3.el.append(a4), S(a3.el, L.have.replace(/[:：]\s*$/, ""), "mchh-nhan", 465, 540, 220, 27));
  let a5 = S(a3.el, "0", "mchh-so", 713.5, 542.5, 120, 22),
    a6 = S(a3.el, "", "mchh-xanh", 378, 585, 680, 72);
  a6.style.whiteSpace = "normal";
  let a7 = i({ chu: L.back, kieu: "nho", w: 145, vao: a3.el, onBam: () => a2.showList() });
  k(a3, [a7]);
  let a8 = (ab, ac) =>
      t(s("div", "mchh-the"), {
        x: 170 * (ab % 5),
        y: (ac + 20) * Math.floor(ab / 5),
        w: 150,
        h: ac,
      }),
    a9 = Z(() => {
      let { points: ab, rows: ac } = a2.data,
        ad = ac.find((ae) => ae.row === a2.picking);
      if (
        ((a4.textContent = ""),
        (a5.textContent = String(ab)),
        (a6.textContent = ""),
        a7.classList.toggle("hidden", !ad),
        (a6.style.top = ad ? "562px" : "585px"),
        ad)
      ) {
        (a6.append(s("div", "", L.pick(ad.name, ad.cost))),
          ad.gems.forEach((ae, af) => {
            let ag = a8(af, 200),
              ah = t(s("div", "mchh-o mchh-o-60"), { x: 45, y: 20, w: 60, h: 60 }),
              ai = V(ah, ae, 60, { ten: !1 });
            ah.addEventListener("click", () => J(ah, ae));
            let aj = t(s("div", "mchh-dien"), { x: 12, y: 85, w: 125, h: 44 }),
              ak = s("div", "mchh-dien-ten", ae.name);
            ((ak.style.color = ai),
              aj.append(ak, s("div", "mchh-dien-lv", "Lv. " + ae.level)),
              ag.append(ah, aj));
            let al = i({
              chu: A["兑换"],
              kieu: "nho-vang",
              x: 12,
              y: 144,
              w: 125,
              vao: ag,
              onBam: () => a2.hooks.onBuy(ad.row, ae.id),
            });
            ((al.dataset.gem = String(ae.id)), a4.append(ag));
          }));
        return;
      }
      (L.notes.forEach((ae) => a6.append(s("div", "", ae))),
        ac.forEach((ae, af) => {
          let ag = a8(af, 235),
            ah = t(s("div", "mchh-o mchh-o-60"), { x: 45, y: 14, w: 60, h: 60 });
          if (ae.quality > 0 && ae.gems.length)
            (V(ah, ae.gems[0], 60, { ten: !1 }),
              ah.addEventListener("click", () =>
                n({ neo: ah, w: 260, dong: [{ chu: ae.name, mau: P(ae) }] }),
              ));
          else {
            let am = t(s("div", "mchh-pt-icon"), { x: 5, y: 5, w: 50, h: 50 });
            (U(am, ae.icon),
              ah.append(am),
              a0(ah, () => ({ id: ae.id, count: ae.count, bind: ae.bind })),
              ae.count > 1 && ah.append(s("div", "mchh-pt-n", String(ae.count))));
          }
          let ai = t(s("div", "mchh-dien mchh-pt-dien"), { x: 8, y: 80, w: 134, h: 92 }),
            aj = s("div", "mchh-pt-dong mchh-pt-ten", ae.name);
          aj.style.color = P(ae);
          let ak = s("div", "mchh-pt-dong", N(ae));
          ((ak.style.color = O(ae) ? "#ff5040" : "#ffffff"),
            ai.append(aj, s("div", "mchh-pt-dong mchh-dien-lv", L.cost(ae.cost)), ak),
            ag.append(ah, ai));
          let al = i({
            chu: A["兑换"],
            kieu: "nho-vang",
            x: 12,
            y: 178,
            w: 125,
            vao: ag,
            onBam: () => a2.choose(ae),
          });
          ((al.dataset.row = String(ae.row)), a4.append(ag));
        }));
    });
  d(a2, "render", () => a9());
  let aa = a2.open.bind(a2);
  a2.open = () => {
    (aa(), a3.hien(), a9());
  };
}
export { Vt as dung, Yt as dungXem };
