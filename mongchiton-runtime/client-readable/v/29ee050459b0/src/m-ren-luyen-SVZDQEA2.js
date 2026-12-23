import {
  a as c,
  b as d,
  c as e,
  d as f,
  e as g,
  f as h,
  g as i,
  i as k,
} from "./chunk-SQFYRXZQ.js";
import { c as l } from "./chunk-6W54ZZM5.js";
import {
  A as m,
  C as n,
  D as o,
  G as p,
  I as s,
  O as t,
  r as u,
  s as x,
  v as A,
  w as B,
  z,
} from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { h as C, i as D, o as E } from "./chunk-XFIO246W.js";
import { a as H, v as I, w as K, x as L, z as M } from "./chunk-RPVXSAR3.js";
import { q as N } from "./chunk-WK56O7VB.js";
import { a as O, c as P } from "./chunk-6FNWBOG3.js";
import { c as Q } from "./chunk-UHNAHVYH.js";
import "./chunk-KWP3NJEU.js";
import { m as R } from "./chunk-PI46AC43.js";
import "./chunk-77CHULEZ.js";
import "./chunk-YHLXW6RY.js";
import { k as T } from "./chunk-LJXN6APE.js";
import "./chunk-QFW2SN56.js";
import { i as U } from "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
var wt = [0, 1, 2, 3, 4, 5, 6, 9, 7, 8],
  Bt = [
    [587, 203.5],
    [717, 219],
    [819, 312],
    [717, 404.5],
    [587, 420.5],
    [457, 404.5],
    [368, 312],
    [457, 219],
  ],
  F = 88,
  lt = (V) => H["Lianti_MaincharLiantiPanelMediator#" + V],
  Mt = 260,
  $t = 4000,
  Dt = {
    green: "mkm-xanh",
    yellow: "mkm-vang",
    orange: "mkm-cam",
    red: "mkm-do-nhat",
    white: "mkm-trang",
    teal: "mkm-ngoc-nhat",
  };
function X(V, Z) {
  V.replaceChildren();
  for (let [a0, a1] of Z)
    String(a0)
      .split("\x0a")
      .forEach((a2, a3) => {
        (a3 > 0 && V.append(document.createElement("br")),
          a2 !== "" && V.append(u("span", Dt[a1] || "", a2)));
      });
}
function zt(V) {
  let Z = {};
  V.bus.emit("attr:m-noi", Z);
  let a0 = {};
  if ((V.bus.emit("meridian:m-noi", a0), !Z.panel || !a0.lianti)) return;
  V.addStyle("css/m/kinh-mach.css");
  let { lianti: a1, cx: a2 } = a0,
    a3 = a1.drawer,
    a4 = Et(a1, a2, a3),
    a5 = _t(a1, a3, a4),
    a6 = Ot(a1, a2),
    a7 = a4.dongNeuMo;
  ((a4.dongNeuMo = () => {
    (a7(), a6.dong());
  }),
    At(Z.panel, a1, a2, a4, a6));
}
function Yt(V, Z) {
  let a0 = Z.view("lianti");
  return a0
    ? (V.addStyle("css/m/kinh-mach.css"),
      At(Z.panel, a0.m.page, a0.m.cx, { dongNeuMo() {} }, { mo() {} }),
      !0)
    : !1;
}
function At(Z, a0, a1, a2, a3) {
  let a4 = m({
    tieuDe: "Thuộc tính",
    x: 86,
    y: 51,
    w: 1108,
    h: 625,
    tieuDeW: 385,
    ten: "mkm-rl",
    onDong: () => Z.close(),
  });
  (o({ x: 94, y: 132, w: 1088, h: 534, vao: a4.el }),
    e(a4.el, "rl-nen", 291, 143.5, 880, 451),
    e(a4.el, "rl-sao", 312, 162, 562, 303));
  let a5 = x(u("div", "mkm-the"), { x: 0, y: 0, w: 0, h: 0 });
  a4.el.append(a5);
  let a6 = c(a4),
    a7 = null,
    a8 = [],
    a9 = () => {
      ((a5.textContent = ""),
        (a8 = [...Z.root.querySelectorAll(".cp-menu > .cp-menu-btn")].filter(
          (aq) => !aq.classList.contains("hidden"),
        )));
      let an = [...Z.root.querySelectorAll(".wp-tabs > button")].filter(
          (aq) => !aq.classList.contains("hidden"),
        ),
        ao = (aq) => (aq.textContent || "").trim();
      a7 = n({
        ds: a8.map(ao),
        x: 104,
        y: 142,
        kieu: "trai",
        vao: a5,
        onChon: (aq) => a8[aq] && a8[aq].click(),
      });
      let ap = n({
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
    aa = a0.realmBtns.map((an, ao) => {
      let ap = x(u("div", "mkm-vong"), { x: Bt[ao][0] - F / 2, y: Bt[ao][1] - F / 2, w: F, h: F });
      return (
        B(ap, F, F),
        (an.style.left = "0px"),
        (an.style.top = "0px"),
        ap.append(an),
        ap.addEventListener("click", () => a0.setView(ao + 1)),
        a4.el.append(ap),
        { o: ap, btn: an }
      );
    }),
    ab = () => {
      for (let { btn: an } of aa) {
        let ao = Math.max(an.offsetWidth, an.offsetHeight);
        ao > 0 && (an.style.transform = "scale(" + F / ao + ")");
      }
    },
    ac = [],
    ad = wt.map((an, ao) => {
      ac.push(f(a4.el, I[an], "mkm-ngoc mkm-nhan-rl", 902, 155 + 32 * ao, 96, 27));
      let ap = t({ x: 998, y: 164 + 32 * ao, w: 151, h: 8, chu: "khong", vao: a4.el });
      return (
        ap.el.classList.add("mkm-rl-thanh"),
        (ap.chu = ap.el.querySelector(".mk-thanh-chu")),
        ap
      );
    });
  for (let an of a4.el.querySelectorAll(".mkm-nhan-rl")) k(an);
  f(a4.el, "Cảnh giới", "mkm-ngoc", 307, 490, 90, 27);
  let ae = f(a4.el, "", "mkm-vang mkm-o", 392, 490, 180, 27);
  f(a4.el, "Trạng thái", "mkm-ngoc", 308, 547, 90, 27);
  let af = f(a4.el, "", "mkm-o", 392, 547, 180, 27);
  f(a4.el, "Mô tả", "mkm-ngoc", 577, 489, 60, 27);
  let ag = f(a4.el, "", "mkm-slab mkm-trang mkm-mo-ta", 647, 477, 503, 100);
  ag.addEventListener("click", (ao) => {
    let ap = ao.target && ao.target.dataset ? ao.target.dataset.go : "";
    if (ap && !a1.readOnly) {
      let [aq, ar, as] = ap.split(",").map(Number);
      a1.travel(aq, ar, as);
    }
  });
  let ah = !1,
    ai = p({
      kieu: "to",
      ct: "lianti.thangcap",
      chu: L.upgrade,
      x: 631,
      y: 596,
      onBam: () => (ah ? a0.openDrawer() : a3.mo()),
      vao: a4.el,
    }),
    aj = e(a4.el, "da-dat", 636, 584.5, 184, 88);
  function ak() {
    let ao = a0.cfg,
      ap = a0.st;
    if (d(a4, a6, !!(ao && ap), a1.readOnly)) return;
    let aq = a0.viewRealm(),
      ar = ao.levels[aq - 1];
    if (!ar) return;
    (aa.forEach(({ btn: aw }, ax) => {
      (aw.classList.toggle("is-down", ax + 1 === aq),
        aw.classList.toggle("mr-gray", ax + 1 > ap.realm));
    }),
      ab(),
      wt.forEach((aw, ax) => {
        let ay = ar.values[aw],
          az = aq < ap.realm ? ay : aq === ap.realm ? Math.min(ap.values[aw], ay) : 0;
        (ad[ax].datGiaTri(az, ay),
          (ad[ax].chu.textContent = K(aw, az, ay)),
          ad[ax].el.classList.toggle("hidden", ay <= 0),
          ac[ax].classList.toggle("hidden", ay <= 0));
      }),
      (ae.textContent = "[" + ar.name + "]"),
      k(ae));
    let [as, au] =
      aq < ap.realm
        ? [rt(lt("铸造状态")), "mkm-xanh"]
        : aq === ap.realm
          ? [rt(lt("铸造状态1")), "mkm-vang"]
          : [rt(lt("铸造状态2")), "mkm-do-nhat"];
    ((af.textContent = as),
      (af.className = "mkm-t mkm-o " + au),
      k(af),
      St(ag, ar, (ap.realm === aq || aq < ap.realm, ar)));
    let av =
      aq < ap.realm ||
      (aq === ap.realm && ap.realm >= ao.top && ar.values.every((aw, ax) => ap.values[ax] >= aw));
    (aj.classList.toggle("hidden", !av),
      ai.classList.toggle("hidden", av),
      (ah = ap.used >= (ao.levels[ap.realm - 1] || ar).foodCount),
      ai.datChu(ah ? L.upgrade : "Sử Dụng"),
      (ai.dataset.ct = ah ? "lianti.thangcap" : "lianti.boibo"),
      ai.datTat(!!a1.readOnly || !(aq === ap.realm && (!ah || ap.realm < ao.top))));
  }
  let al = () => Z.visible && !a0.root.classList.contains("hidden") && g(Z);
  function am() {
    let ao = al();
    if ((Z.root.classList.toggle("mkm-an-rl", ao), ao)) {
      a4.mo || (a9(), a4.hien());
      let ap = a8.findIndex((aq) => aq.classList.contains("is-down"));
      (a7.datChon(Math.max(0, ap)), ak());
    } else a4.mo && (a4.an(), a2.dongNeuMo(), Z.visible && U(Z.root));
  }
  (h(a0, "render", T(ak)),
    new MutationObserver(am).observe(Z.root, {
      attributes: !0,
      attributeFilter: ["class"],
      subtree: !0,
    }),
    am());
}
function rt(V) {
  return String(P(V, [""]))
    .replace(/<[^>]*>/g, "")
    .replace(/^\s*\n/, "")
    .replace(/^Trạng thái rèn luyện:\s*/, "");
}
function St(V, Z) {
  let a0 = "【" + Z.foodName + "】",
    a1 = "【" + Z.foodMap + "】【" + Z.foodMonster + "】",
    a2 = P(H["LiantiResManager#当前炼体境界描述"], ["\x01", "\x01", "\x02", "\x01"]);
  V.replaceChildren();
  for (let a3 of a2.split(/([\u0001\u0002])/))
    if (a3 === "\x01" || a3 === "\x02") {
      let a4 = u("span", "mkm-xanh mkm-gach", a3 === "\x01" ? a0 : a1);
      (a3 === "\x02" && Z.location && ((a4.dataset.go = Z.location), a4.classList.add("mkm-bam")),
        V.append(a4));
    } else a3 && V.append(document.createTextNode(a3));
  V.title = "";
}
function Et(Z, a0, a1) {
  let a2 = z({ ten: "mkm-rl-pa", an: !0 });
  a2.append(u("div", "mk-che mkm-toi"));
  let a3 = e(a2, "pa-nen", 428.25, 65, 461.5, 350),
    a4 = e(a2, "pa-tieu", 525, 41, 268, 60),
    a5 = e(a2, "pa-chu", 580.75, 48, 156.5, 41),
    a6 = e(a2, "pb-nen", 385.25, 171, 461.5, 390.5),
    a7 = e(a2, "pb-tieu", 482, 146.5, 268, 60),
    a8 = x(u("div", "mkm-abs"), { x: 0, y: 0, w: 0, h: 0 });
  a2.append(a8);
  let a9 = A(B(u("button", "mk-close mkm-xh-dong"), 80, 80));
  ((a9.type = "button"),
    a9.setAttribute("aria-label", "Đóng"),
    a9.addEventListener("click", () => a1.close()),
    a2.append(a9));
  let aa = o({ x: 409, y: 219, w: 414, h: 236, vao: a8 }),
    ab = [233, 273].map((ar) => {
      let as = x(u("div", "mkm-ocell"), { x: 631, y: ar, w: 182, h: 30 });
      return (a8.append(as), as);
    }),
    ac = f(a8, "", "mkm-cam mkm-giua", 405, 233, 100, 27),
    ad = l({ x: 425, y: 260, vao: a8 }),
    ae = 0;
  (R(ad.el, () => (ae ? { id: ae } : null)), f(a8, "Cần", "mkm-ngoc", 521, 235, 105, 27));
  let af = f(a8, "", "mkm-xanh mkm-o", 641, 235, 172, 27);
  f(a8, "Tỷ lệ thành công", "mkm-ngoc mkm-nhan-pa", 521, 275, 120, 27);
  let ag = f(a8, "", "mkm-vang mkm-so", 641, 275, 172, 27);
  f(a8, L.zhufu.trim(), "mkm-ngoc", 521, 313, 105, 27);
  let ah = t({ x: 632, y: 323, w: 181, h: 8, chu: "so", vao: a8 }),
    ai = x(u("div", "mkm-abs mkm-slab mkm-loi"), { x: 425, y: 352, w: 368, h: 57 });
  a8.append(ai);
  for (let [ar, as] of M) {
    let au = u("div", "mkm-loi-dong");
    (au.append(u("span", Dt[as.replace("mr-c-", "")] || "", ar.replace(/\n$/, ""))), ai.append(au));
  }
  let aj = s({
      chu: "",
      x: 425,
      y: 411,
      bat: !1,
      khe: { y: 22 },
      vao: a8,
      onDoi: (av) => {
        (a1.check.click(), av !== Z.magic && aj.datBat(Z.magic));
      },
    }),
    ak = f(a8, L.useMagic, "mkm-vang mkm-bam mkm-nhan-tick", 460, 414, 300, 27);
  ak.addEventListener("click", () => an.hien());
  let al = p({
      kieu: "to",
      chu: L.start,
      x: 411,
      y: 465,
      onBam: () => a1.startBtn.click(),
      vao: a8,
    }),
    am = p({ kieu: "to", chu: L.auto, x: 621, y: 465, onBam: () => ao.xinTuDong(), vao: a8 }),
    an = Ht(Z, a0),
    ao = {
      el: a2,
      xinTuDong: () => a1.toggleAuto(),
      dongNeuMo: () => {
        (a1.visible && a1.close(), an.an());
      },
      tenVatPham: () => ac.textContent,
    },
    ap = i(a2);
  function aq() {
    let av = Z.cfg,
      aw = Z.st;
    if (!(Z.root && !Z.root.classList.contains("hidden") && a1.visible) || !av || !aw) {
      ap.ra();
      return;
    }
    let ax = av.levels[aw.realm - 1];
    if (!ax) return;
    let ay = aw.realm >= av.magicMinRealm,
      az = ay && Z.magic,
      aA = az ? av.itemMagic : ax.itemId,
      aB = az ? 1 : ax.itemCount,
      aC = av.items.get(aA),
      aD = aC ? aC.name : L.item,
      aE = a0.countItem(aA),
      aF = aE < 0 || aE >= aB,
      aG = ay;
    (a6.classList.toggle("hidden", !aG),
      a7.classList.toggle("hidden", !aG),
      a3.classList.toggle("hidden", aG),
      a4.classList.toggle("hidden", aG),
      a5.classList.toggle("hidden", aG),
      x(a8, aG ? { x: 0, y: 0 } : { x: 43, y: -107 }),
      x(a9, aG ? { x: 800, y: 139 } : { x: 854, y: 35 }));
    for (let aH of [aa, ...ab]) aH.classList.toggle("hidden", !aG);
    (aj.el.classList.toggle("hidden", !aG),
      ak.classList.toggle("hidden", !aG),
      x(ai, aG ? { y: 352 } : { y: 341 }),
      x(al, aG ? { y: 465 } : { y: 425 }),
      x(am, aG ? { y: 465 } : { y: 425 }),
      aG && aj.datBat(!!Z.magic),
      (ac.textContent = aD),
      k(ac),
      (ae = aA),
      ad.datDo({ hinh: aC ? N(aC.icon) : "", so: aE >= 0 ? aE : "", tat: aE === 0 }),
      (af.textContent = "[" + aD + "] x " + aB),
      af.classList.toggle("mkm-do", !aF),
      k(af),
      (ag.textContent = ax.prob / 100 + "%"),
      ah.datGiaTri(aw.lucky, av.luckyGoal));
    for (let aI of ai.children) k(aI);
    (al.datTat(a1.startBtn.disabled),
      am.datChu(a1.autoBtn.textContent),
      am.datTat(a1.autoBtn.disabled),
      ap.vao() && U(a2));
  }
  return (
    h(Z, "renderDrawer", T(aq)),
    new MutationObserver(aq).observe(a1.root, {
      attributes: !0,
      subtree: !0,
      childList: !0,
      characterData: !0,
    }),
    new MutationObserver(aq).observe(Z.root, { attributes: !0, attributeFilter: ["class"] }),
    ao
  );
}
function Ot(Z, a0) {
  let a1 = z({ ten: "mkm-rl-tl", an: !0 });
  (a1.append(u("div", "mk-che mkm-toi")),
    e(a1, "tl-nen", 403.25, 233, 461.5, 287.5),
    e(a1, "tl-trong", 407, 233, 454, 276),
    e(a1, "tl-tieu", 500, 209, 268, 60),
    e(a1, "tl-chu", 538.5, 216, 191, 41));
  let a2 = A(B(u("button", "mk-close mkm-xh-dong"), 80, 80));
  ((a2.type = "button"),
    a2.setAttribute("aria-label", "Đóng"),
    x(a2, { x: 829, y: 203 }),
    a1.append(a2));
  let a3 = f(a1, "", "mkm-cam mkm-giua", 423, 294, 100, 27),
    a4 = l({ x: 443, y: 321, vao: a1 }),
    a5 = 0;
  (R(a4.el, () => (a5 ? { id: a5 } : null)), f(a1, "Tiêu hao", "mkm-ngoc", 539, 316, 105, 27));
  let a6 = f(a1, "", "mkm-xanh mkm-o", 659, 316, 162, 27);
  f(a1, "Tỷ lệ thành công", "mkm-ngoc mkm-nhan-pa", 539, 356, 110, 27);
  let a7 = f(a1, "", "mkm-vang mkm-so", 659, 356, 162, 27);
  for (let am of a1.querySelectorAll(".mkm-nhan-pa")) k(am);
  let a8 = p({
      kieu: "to",
      ct: "lianti.boibo",
      chu: "Sử Dụng",
      x: 429,
      y: 424,
      onBam: () => ah(),
      vao: a1,
    }),
    a9 = p({
      kieu: "to",
      ct: "lianti.boibo",
      chu: "Dùng Tất Cả",
      x: 639,
      y: 424,
      onBam: () => ai(),
      vao: a1,
    }),
    aa = !1,
    ab = null,
    ac = 0,
    ad = () => (Z.cfg && Z.st ? Z.cfg.levels[Z.st.realm - 1] : null),
    ae = (an) => {
      let ao = a0.bag ? a0.bag() : null;
      return ao && ao.store ? ao.store.countOf(an) : -1;
    },
    af = () => {
      let an = ad();
      return !an || Z.st.used >= an.foodCount;
    };
  function ag() {
    (ab && clearTimeout(ab.hen), (ab = null), clearTimeout(ac), (ac = 0), aj());
  }
  function ah() {
    if (!(!ad() || ac || af())) {
      if (Q("lianti.boibo")) {
        ag();
        return;
      }
      if (a0.send.lianti(E.Feed, 1) === !1) {
        (ab && (ab.hen = setTimeout(() => ab && ah(), Mt)), aj());
        return;
      }
      ((ac = setTimeout(ag, $t)), aj());
    }
  }
  function ai() {
    ab || ac || af() || ae(ad().foodId) === 0 || ((ab = { realm: Z.st.realm, hen: 0 }), ah());
  }
  h(Z, "onResult", (an) => {
    an.act !== E.Feed ||
      an.system !== C.Lianti ||
      (clearTimeout(ac),
      (ac = 0),
      ab && an.status === D.OK && Z.st.realm === ab.realm && !af() && ae(ad().foodId) !== 0
        ? (ab.hen = setTimeout(() => ab && ah(), Mt))
        : (ab = null),
      aj());
  });
  function aj() {
    let an = Z.cfg,
      ao = ad();
    if (!aa || !ao || !Z.root || Z.root.classList.contains("hidden")) {
      a1.classList.add("hidden");
      return;
    }
    let ap = an.items.get(ao.foodId),
      aq = ap ? ap.name : ao.foodName,
      ar = ae(ao.foodId);
    ((a5 = ao.foodId),
      (a3.textContent = aq),
      k(a3),
      a4.datDo({ hinh: ap ? N(ap.icon) : "", so: ar >= 0 ? ar : "", tat: ar === 0 }),
      (a6.textContent = "[" + aq + "]"),
      k(a6),
      (a7.textContent = "100%"));
    let as = !!ac || !!ab || af() || ar === 0;
    (a8.datTat(as), a9.datTat(as));
    let au = a1.classList.contains("hidden");
    (a1.classList.remove("hidden"), au && U(a1));
  }
  let ak = {
    mo() {
      ((aa = !0), aj());
    },
    dong() {
      ((aa = !1), ag(), a1.classList.add("hidden"));
    },
  };
  (a2.addEventListener("click", ak.dong), h(Z, "render", T(aj)));
  let al = a0.bag ? a0.bag() : null;
  return (
    al &&
      al.onChange &&
      al.onChange((an) => {
        aa && an === "bag" && aj();
      }),
    ak
  );
}
function _t(V, Z, a0) {
  let a1 = z({ ten: "mkm-rl-hoi", an: !0 });
  ((a1.dataset.stack = "modal"),
    (a1.style.zIndex = "55"),
    a1.append(u("div", "mk-che")),
    e(a1, "hoi-nen", 362.25, 430, 593.5, 272));
  let a2 = f(a1, "", "mkm-slab mkm-hoi-do", 419, 450, 476, 27),
    a3 = f(a1, "", "mkm-slab mkm-hoi-ds", 419, 487, 476, 108),
    a4 = () => a1.classList.add("hidden");
  return (
    new MutationObserver(() => {
      Z.visible || a4();
    }).observe(Z.root, { attributes: !0, attributeFilter: ["class"] }),
    p({
      kieu: "to",
      chu: "Xác Nhận",
      x: 452,
      y: 605,
      onBam: () => {
        (a4(), Z.visible && Z.toggleAuto());
      },
      vao: a1,
    }),
    p({ kieu: "to", chu: "Hủy Bỏ", x: 662, y: 605, onBam: a4, vao: a1 }),
    (a0.xinTuDong = () => {
      if (Z.auto || V.magic) {
        Z.toggleAuto();
        return;
      }
      let a5 = V.cfg,
        a6 = V.st,
        a7 = a5 && a6 ? a5.levels[a6.realm - 1] : null,
        a8 = a7 ? a5.items.get(a7.itemId) : null;
      ((a2.textContent =
        "Muốn tự động dùng [" + (a8 ? a8.name : L.item) + "] trong túi để tăng cảnh giới không ?"),
        X(a3, [
          [
            "Dừng tự động tăng khi:\n1. Đạo cụ tăng trong túi đã dùng hết.\n2. Cảnh giới tăng thành công đến cấp tiếp theo.\n3. Thử tăng bằng tay hoặc tiếp tục tăng tự động.",
            "yellow",
          ],
        ]),
        a1.classList.remove("hidden"),
        U(a1),
        k(a2));
    }),
    { dong: a4 }
  );
}
function Ht(V) {
  let Z = z({ ten: "mkm-rl-tip", an: !0 });
  e(Z, "tip-nen", 571.25, 66, 593.5, 624.5);
  let a0 = A(B(u("button", "mk-close mkm-xh-dong"), 80, 80));
  ((a0.type = "button"),
    a0.setAttribute("aria-label", "Đóng"),
    x(a0, { x: 1121, y: 15 }),
    a0.addEventListener("click", () => a6.an()),
    Z.append(a0),
    f(Z, "Bồ Đề Đơn Thần Kỳ", "mkm-slab mkm-trang mkm-giua mkm-tip-tieu", 612, 102, 511, 25));
  let a1 = f(Z, "", "mkm-slab mkm-tip-k", 612, 147, 511, 50),
    a2 = f(Z, "", "mkm-slab mkm-tip-k", 612, 212, 511, 100),
    a3 = f(Z, "", "mkm-slab mkm-tip-k", 612, 327, 511, 200),
    a4 = f(Z, "", "mkm-slab mkm-tip-k", 612, 537, 511, 50),
    a5 = f(Z, "", "mkm-slab mkm-tip-k", 612, 597, 511, 50),
    a6 = {
      hien() {
        let a7 = V.cfg;
        if (!a7) return;
        let a8 = a7.magicMinRealm,
          a9 = a7.levels[a8 - 1],
          aa = [];
        for (let ab = a8; ab < a7.top; ab++)
          aa.push([
            "\n •  Khi cảnh giới rèn luyện đạt cấp " +
              ab +
              ": 1 Bồ Đề Đơn thần kỳ = " +
              a7.levels[ab - 1].itemCount +
              " Bồ Đề Đơn",
            "green",
          ]);
        (X(a1, [
          ["Khi cảnh giới rèn luyện đạt đến cấp " + a8 + "\x20", "teal"],
          ["[" + (a9 ? a9.name : "") + "]", "green"],
          [", có thể sử dụng ", "teal"],
          ["[Bồ Đề Đơn thần kỳ]", "orange"],
          [" để nâng đến cảnh giới rèn luyện tiếp theo", "teal"],
        ]),
          X(a2, [
            ["Tác dụng của Bồ Đề Đơn thần kỳ: ", "yellow"],
            [
              "Có thể thay thế cho toàn bộ Bồ Đề Đơn cần thiết khi nâng cảnh giới rèn luyện; khi sử dụng Bồ Đề Đơn thần kỳ, sẽ không hao phí Bồ Đề Đơn cho lần nâng cấp này.",
              "green",
            ],
          ]),
          X(a3, [
            ["Ví dụ:", "yellow"],
            ...aa,
            [
              "\nKhi sử dụng ở mức thành tựu càng cao, thì hiệu quả càng hiển nhiên.\nCảnh giới khi chưa đạt đến cấp " +
                a8 +
                " không thể dùng Bồ Đề Đơn thần kỳ.",
              "yellow",
            ],
          ]),
          X(a4, [
            ["[Đặc biệt] ", "yellow"],
            [
              "Cảnh giới tu luyện chưa đạt cấp " + a8 + " không thể sử dụng Bồ Đề Đơn thần kỳ.",
              "green",
            ],
          ]),
          X(a5, [
            ["[Thật đáng tiếc] ", "yellow"],
            [
              "Cảnh giới tu luyện chưa đạt cấp " + a8 + " không thể sử dụng Bồ Đề Đơn thần kỳ.",
              "green",
            ],
          ]),
          Z.classList.remove("hidden"),
          U(Z));
      },
      an() {
        Z.classList.add("hidden");
      },
    };
  return a6;
}
export { zt as dung, Yt as dungXem };
