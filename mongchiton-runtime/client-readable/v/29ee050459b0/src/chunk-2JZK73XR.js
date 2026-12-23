import {
  a as c,
  b as d,
  c as e,
  d as f,
  e as h,
  f as i,
  g as l,
  h as m,
  i as n,
  j as o,
} from "./chunk-4SVFHYZU.js";
import {
  A as p,
  D as q,
  F as s,
  G as t,
  J as u,
  _ as v,
  n as w,
  o as x,
  p as A,
  r as B,
  s as C,
  t as D,
  v as E,
  w as F,
  z as G,
} from "./chunk-UM5DAVOV.js";
import { a as H } from "./chunk-4GUBAJLP.js";
import { a as I, b as L } from "./chunk-RASGG3N6.js";
import { a as M } from "./chunk-WKYB46DC.js";
import { d as N, g as O, h as R, j as S, k as V, m as X } from "./chunk-Q6UOY3MJ.js";
import { a as Y } from "./chunk-7VKXULTS.js";
import { a as a0, b as a1 } from "./chunk-G4B32ENP.js";
import { b as a2 } from "./chunk-6XJ2E2W6.js";
import { i as a3 } from "./chunk-ENOQP7AN.js";
function On(a4, a5 = {}) {
  let a6 = a5.own !== !1,
    a7 = p({
      tieuDe: a5.tieuDe || "Nguồn tiềm năng",
      x: 31,
      y: 20,
      w: 1218,
      h: 679,
      hoaVan: !1,
      ten: "mtn-win",
      onDong: () => a5.onDong && a5.onDong(),
    });
  a7.cs.prepend(B("div", "mtn-fr"));
  let a8 = B("div", "mtn-noi"),
    a9 = B("div", "mtn-hd"),
    aa = B("div", "tn-tk");
  aa.setAttribute("role", "img");
  let ab = B("small", "mtn-thieu");
  a9.append(aa, ab);
  let ac = B("div", "mtn-tabs"),
    ad = v({ ten: "mtn-cuon" });
  (a8.append(a9, ac, ad.el), a7.cs.append(a8));
  let ae = null,
    af = "vp",
    ag = 0,
    ah = {
      tip: a4.tip,
      items: a4.items,
      onDung: (ak, al) => a4.dung && a4.dung(ak, al),
      onDen: (ak) => {
        (a4.den && a4.den(ak), a5.onDen && a5.onDen());
      },
      hideItemTip: () => {
        let ak = a4.items();
        ak && ak.tooltip && ak.tooltip.hide();
      },
    },
    ai = () =>
      ad.el.style.setProperty(
        "--tn-esc",
        (44 / (36 * w().k * A(document.documentElement))).toFixed(3),
      );
  (x(ai), ai());
  function aj() {
    if (!(!ae || !a7.mo)) {
      (S(a4.items(), aj),
        V(aa, ae),
        (ab.textContent = "Còn thiếu " + O(ae.thieu)),
        (ac.textContent = ""),
        ae.hien.includes(af) || (af = ae.hien[0] || "cap"));
      for (let ak of N.filter((al) => ae.hien.includes(al.key))) {
        let al = a1("mtn-tab", "", "", () => {
          ((af = ak.key), aj());
        });
        (al.style.setProperty("--m", ak.mau),
          (al.dataset.tab = ak.key),
          al.setAttribute("aria-pressed", String(af === ak.key)),
          al.append(
            a0("span", "", ak.ten),
            a0("small", "", O(ae.nhom[ak.key].diem) + " / " + O(ae.nhom[ak.key].max)),
          ),
          ac.appendChild(al));
      }
      (X(ad.noi, ae, ah, af), (ad.noi.dataset.nhom = af), ad.capNhat(!0));
    }
  }
  return {
    win: a7,
    get mo() {
      return a7.mo;
    },
    set(ak, al) {
      ((ag = al || ag), (ae = ak ? R(ak, { level: ag, own: a6 }) : null), ae || a7.an(), aj());
    },
    hien() {
      ae && (a7.hien(), aj());
    },
    an() {
      (ah.hideItemTip(), a7.an());
    },
    doi() {
      a7.mo ? (this.an(), a5.onDong && a5.onDong()) : (this.hien(), a5.onDong && a5.onDong());
    },
  };
}
var In = (a4, a5) => a4 > 0 && !(a5 > 0),
  Rn = ["Tăng tấn công", "Tăng phòng thủ", "Tăng thân pháp", "Tăng sức khoẻ"],
  nn = H.map((a4) => a4.name.replace(/(^|\s)\S/g, (a5) => a5.toUpperCase()));
function P(a4, a5, a6) {
  let a7 = a4[a5].bind(a4);
  a4[a5] = (...a8) => {
    let a9 = a7(...a8);
    return (a6(...a8), a9);
  };
}
function ut(a4) {
  let a5 = {};
  (a4.bus.emit("attr:m-noi", a5),
    a5.panel &&
      (a4.addStyle("css/m/thuoc-tinh.css"),
      a4.addStyle("css/m/tiem-nang.css"),
      Xn(a5, a4),
      jn(a5)));
}
function Xn({ panel: a4, detailWin: a5, tn: a6 }, a7) {
  let a8 = a4.plan;
  m(a5);
  let a9 = p({
    tieuDe: Y["人物属性"],
    x: 86,
    y: 51,
    w: 1108,
    h: 625,
    tieuDeW: 385,
    ten: "mnv-win",
    onDong: () => a4.close(),
  });
  q({ x: 96, y: 132, w: 1088, h: 534, vao: a9.el });
  let { hinhNv: aa, trangBi: ab } = e(a9.el);
  (aa.append(a4.flag.node, a4.figure.node), ab.append(a4.equipHost));
  let ac = o(
    a9.el,
    () => [...a4.root.querySelectorAll(".cp-menu > .cp-menu-btn")],
    () => [...a4.root.querySelectorAll(".wp-tabs > button")],
    (aQ) => aQ && aQ.click(),
  );
  c(a9.el, "ten", 699, 149, 466, 46);
  let ad = d(a9.el, "", "mnv-xanh", 712, 158.5, 360, 27),
    ae = d(a9.el, "", "mnv-phai", 1012, 158, 138, 27);
  (s({ chu: "Thông tin", x: 702, y: 197, w: 225, vao: a9.el }),
    s({ chu: "Chỉ số", x: 937, y: 197, w: 225, vao: a9.el }));
  let af = f(a9.el, 702, [
      { nhan: "Phái" },
      { nhan: Y["帮派"], kieu: "nhat" },
      { nhan: Y["配偶"], kieu: "nhat" },
      { nhan: "Thành tựu", kieu: "so" },
      { nhan: Y["当前经验"], kieu: "thanh" },
      { nhan: Y["需要真气"], kieu: "thanh" },
    ]),
    ag = f(a9.el, 937, [
      { nhan: Y["攻　　击"], kieu: "so" },
      { nhan: Y["防　　御"], kieu: "so" },
      { nhan: Y["暴　　击"], kieu: "so" },
      { nhan: Y["闪　　避"], kieu: "so" },
      { nhan: Y["攻击速度"], kieu: "xanh" },
      { nhan: Y["移动速度"], kieu: "xanh" },
      { nhan: "Sinh lực", kieu: "so" },
      { nhan: "Nội lực", kieu: "so" },
      { nhan: "Thể lực", kieu: "so" },
    ]),
    ah = s({ chu: "Thuộc tính", x: 702, y: 456, w: 460, vao: a9.el }),
    ai = h({
      x: 513,
      y: 139,
      onDongY: (aQ) => {
        aj >= 0 &&
          aQ > 0 &&
          !a4.busy &&
          a8.pending === 0 &&
          (a8.give(aj, aQ), a4.renderPoints(), a4.actions.onConfirm(), aJ());
      },
    }),
    aj = -1,
    ak = (aQ) => {
      a4.busy ||
        !a4.sheet ||
        a8.left <= 0 ||
        a8.pending > 0 ||
        ((aj = aQ), ai.mo("Điểm tiềm năng còn", a8.left, 0, Rn[aQ]));
    },
    al = (aQ) => () => {
      !a4.busy && aQ() && (a4.renderPoints(), aJ());
    },
    am = [
      [702, 494],
      [942, 494],
      [702, 553],
      [942, 553],
    ],
    ao = [
      [702, 468],
      [942, 468],
      [702, 517],
      [942, 517],
    ],
    ap = !1,
    aq = H.map((aQ, aR) => {
      let [aS, aT] = am[aR],
        aU = d(a9.el, nn[aR], "mnv-ngoc", aS, aT, 80, 27),
        aV = u({
          x: aS + 80,
          y: aT - 6,
          w: 95,
          chu: 0,
          giua: !0,
          mau: "var(--mk-cam)",
          vao: a9.el,
        });
      aV.el.classList.add("mnv-o-nhom");
      let aW = t({
        kieu: "cong",
        x: aS + 175,
        y: aT - 6,
        khe: { y: 20 },
        onBam: () => ak(aR),
        nhan: "Thêm điểm " + nn[aR],
        vao: a9.el,
      });
      return { x: aS, y: aT, nhan: aU, o: aV, cong: aW };
    }),
    ar = { nhan: d(a9.el, "Tiềm năng", "mnv-ngoc", 702, 612, 80, 27) },
    as = u({ x: 782, y: 606, w: 140, chu: 0, giua: !0, mau: "var(--mk-cam)", vao: a9.el }),
    at = t({
      kieu: "nho-vang",
      chu: Y["推荐"].trim(),
      x: 942,
      y: 606,
      w: 99,
      khe: { x: 20, y: 20 },
      onBam: al(() => a8.recommend()),
      vao: a9.el,
    }),
    au = t({
      kieu: "nho-vang",
      chu: "Chi tiết",
      x: 1061,
      y: 606,
      w: 99,
      khe: { x: 20, y: 20 },
      onBam: () => aF(),
      vao: a9.el,
    }),
    av = t({
      kieu: "nho",
      chu: "Chi tiết",
      x: 884,
      y: 606,
      w: 80,
      khe: { x: 6, y: 20 },
      onBam: () => aF(),
      vao: a9.el,
    }),
    aw = t({
      kieu: "nho-vang",
      chu: Y["确定"],
      x: 970,
      y: 606,
      w: 92,
      khe: { x: 6, y: 20 },
      onBam: () => !a4.busy && a4.actions.onConfirm(),
      vao: a9.el,
    }),
    ax = t({
      kieu: "nho-vang",
      chu: "Hủy",
      x: 1068,
      y: 606,
      w: 92,
      khe: { x: 6, y: 20 },
      onBam: al(() => (a8.clear(), !0)),
      vao: a9.el,
    }),
    ay = C(B("div", "mnv-tn-tk tn-tk"), { x: 702, y: 609, w: 190, h: 38 }),
    az = t({
      kieu: "nho-vang",
      chu: "Nguồn tiềm năng",
      x: 898,
      y: 609,
      w: 157,
      khe: { x: 20, y: 20 },
      onBam: () => aA.doi(),
      vao: a9.el,
    });
  (a9.them(ay), (az.dataset.tn = "nguon"));
  for (let aQ of [at, au, av, aw, ax, az]) aQ.classList.add("mnv-nut-khac");
  let aA = On(a6, { onDong: () => aJ(), onDen: () => aA.an() });
  function aB(aR) {
    let aS = ap ? ao : am;
    (ah.el.classList.toggle("hidden", ap),
      aq.forEach((aT, aU) => {
        let [aV, aW] = aS[aU];
        (C(aT.nhan, { x: aV, y: aW }),
          C(aT.o.el, { x: aV + 80, y: aW - 6 }),
          C(aT.cong, { x: aV + 175, y: aW - 6 }));
      }));
    for (let aT of [ay, az]) aT.classList.toggle("hidden", !ap);
    if (ap) {
      (C(ar.nhan, { y: 566 }),
        C(as.el, { y: 560, w: 140 }),
        C(at, { x: 942, y: 560 }),
        C(ax, { x: 942, y: 560, w: 99 }),
        C(aw, { x: 1061, y: 560, w: 99 }),
        C(au, { x: 1061, y: 609 }),
        at.classList.toggle("hidden", aR),
        ax.classList.toggle("hidden", !aR),
        aw.classList.remove("hidden"),
        au.classList.remove("hidden"),
        av.classList.add("hidden"));
      return;
    }
    (C(ar.nhan, { y: 612 }),
      C(as.el, { y: 606, w: aR ? 96 : 140 }),
      C(at, { x: 942, y: 606 }),
      C(ax, { x: 1068, y: 606, w: 92 }),
      C(aw, { x: 970, y: 606, w: 92 }),
      C(au, { x: 1061, y: 606 }));
    for (let aU of [at, au]) aU.classList.toggle("hidden", aR);
    for (let aV of [av, aw, ax]) aV.classList.toggle("hidden", !aR);
  }
  let aC = [0, 0, 0, 0, 0, 0, 0, 0],
    aD = i({
      onShop: () => a4.actions.onShop(),
      onDetail: () => {
        (aD.an(), a5.toggle());
      },
    }),
    aE = () => aD.dat(aC, a4.other.resistTotals, a4.other.prestigeValue);
  function aF() {
    a4.sheet && (aE(), aD.hien());
  }
  let aG = l(),
    aH = n(a9.el, () => aG.hien(a4.star.counts)),
    aI = C(B("button", "mk-abs mnv-hieu-ung"), { x: 560, y: 218, w: 58, h: 58 });
  ((aI.type = "button"),
    (aI.title = "Hiệu ứng bay"),
    aI.setAttribute("aria-label", "Hiệu ứng bay"),
    (aI.dataset.vlTap = "1"),
    F(aI, 58, 58, { x: 10, y: 6 }),
    aI.addEventListener("click", () => a7.bus.emit("hieuung:mo")),
    a9.el.append(aI),
    aI.classList.add("mnv-hieu-ung"),
    (aI.dataset.ctAn = "hieuung.chon"),
    [0, 1].forEach((aR) => {
      let aS = M(a9.el, 0, 0, 60, 98);
      (aS.classList.add("cross-mask--m"),
        (aS.style.left = aq[aR].x + 175 + "px"),
        (aS.style.top = aq[0].y - 6 + "px"));
    }));
  function aJ() {
    let aR = a4.sheet;
    if (!aR) return;
    let aS = a4.info;
    ((ad.textContent = a4.name),
      (ae.textContent = ""),
      ae.append(B("span", "mnv-vang", "Cấp: "), B("span", "mnv-xanh", String(aR.level))),
      af[0].datChu((aS && Y[I[aS.party]]) || "", "chu"),
      af[1].datChu(aS ? aS.guild : ""),
      af[2].datChu(aS ? aS.spouse : ""),
      af[3].datChu(aS ? String(aS.achieve) : ""),
      In(aR.level, aR.expNeed)
        ? af[4].thanh.datGiaTri(1, 1)
        : af[4].thanh.datGiaTri(aR.exp, aR.expNeed),
      af[5].thanh.datGiaTri(aS ? aS.qi : 0, aS ? aS.qiMax : 0),
      [aR.atk, aR.def, aR.crit, aR.dodge, aR.attackSpeed, aR.moveSpeed].forEach((aU, aV) =>
        ag[aV].datChu(L(aU)),
      ),
      ag[6].datChu(a2(aR.hp, aR.maxHp)),
      ag[7].datChu(aS ? aS.mp + "/" + aS.mpMax : aR.maxMp + "/" + aR.maxMp),
      ag[8].datChu(aS ? aS.pp + "/" + aS.ppMax : aR.maxPp + "/" + aR.maxPp));
    let aT = a8.pending > 0;
    (aB(aT),
      aq.forEach((aU, aV) => {
        (aU.o.datChu(a8.base[aV] + a8.add[aV]), aU.cong.datTat(a4.busy || a8.left <= 0));
      }),
      as.datChu(a8.left));
    for (let aU of [at, aw, ax]) aU.datTat(a4.busy);
    (aw.datTat(a4.busy || (ap && !aT)),
      ap && a6.pot && V(ay, R(a6.pot, { level: aR.level })),
      az.classList.toggle("is-mo", aA.mo),
      aH.dat(a4.star.counts),
      aD.mo && aE());
  }
  (P(a4, "setPotential", (aR) => {
    ((ap = aR != null), ap || aA.an(), aA.set(aR, a4.sheet ? a4.sheet.level : 0), aJ());
  }),
    P(a4, "render", aJ),
    P(a4, "setName", aJ),
    P(a4, "setBusy", aJ),
    P(a4.star, "set", aJ),
    P(a4.other, "setFight", (aR) => {
      ((aC = Array.isArray(aR) ? aR.slice() : aC), aD.mo && aE());
    }),
    P(a4.other, "setDetail", () => aD.mo && aE()));
  let aK = a4.page,
    aL = a4.root.querySelector(".cp-body"),
    aM = () => {
      let aR = a4.root.querySelector(".wp-tabs > button");
      return (
        !aK.classList.contains("hidden") &&
        !(aL && aL.classList.contains("hidden")) &&
        !(aR && !aR.classList.contains("is-down"))
      );
    },
    aN = () =>
      [...a4.root.querySelectorAll(".cp-menu > .cp-menu-btn, .wp-tabs > button")]
        .filter((aR) => !aR.classList.contains("hidden"))
        .map((aR) => aR.textContent)
        .join("|"),
    aO = "";
  function aP() {
    let aR = a4.visible && aM();
    if ((a4.root.classList.toggle("mnv-an", aR), aR && !a9.mo))
      ((aO = aN()), ac.dung(), a9.hien(), aJ());
    else {
      if (aR && aO !== aN()) ((aO = aN()), ac.dung());
      else {
        if (!aR) {
          let aS = a9.mo;
          (a9.an(), ai.an(), aA.an(), aD.an(), aG.an(), aS && a4.visible && a3(a4.root));
        }
      }
    }
  }
  (new MutationObserver(aP).observe(a4.root, {
    attributes: !0,
    attributeFilter: ["class"],
    subtree: !0,
  }),
    aP());
}
function jn({ panel: a4, resetWin: a5 }) {
  let a6 = a5.plan,
    a7 = p({
      tieuDe: "Tẩy điểm",
      x: 335,
      y: 53,
      w: 610,
      h: 625,
      tieuDeW: 385,
      ten: "mnv-tay",
      onDong: () => a5.close(),
    });
  (q({ x: 355, y: 92, w: 570, h: 501, vao: a7.el }),
    c(a7.el, "tay-nen", 355, 92, 570, 576),
    d(a7.el, "Tẩy điểm", "mnv-ngoc", 370, 107, 60, 27));
  let a8 = [...a5.root.querySelectorAll(".cp-reset-intro, .cp-reset-note")].map(
      (aq) => aq.textContent,
    ),
    a9 = C(B("div", "mnv-tay-dan"), { x: 365, y: 144, w: 550, h: 50 });
  (a9.append(B("div", "mnv-trang", a8[0] || ""), B("div", "mnv-vang", a8.slice(1).join("\x20"))),
    a7.them(a9),
    d(a7.el, "Hiện tại phân phối như sau", "mnv-reu mnv-giua", 552, 214, 177, 27));
  let aa = h({
      x: 931,
      y: 134,
      onDongY: (aq) => {
        ab >= 0 && !a5.busy && (a6.keepAll(ab), a6.remove(ab, aq), a5.render(), ai());
      },
    }),
    ab = -1,
    ac = (aq) => () => {
      !a5.busy && aq() && (a5.render(), ai());
    },
    ad = (aq, ar, as, at, au) => {
      let av = E(F(B("button", "mnv-nut-anh mnv-nut-" + aq), 45, 39, { x: 10, y: 20 }));
      return (
        (av.type = "button"),
        av.setAttribute("aria-label", au),
        C(av, { x: ar, y: as, w: 45, h: 39 }),
        av.addEventListener("click", at),
        a7.them(av),
        av
      );
    },
    ae = H.map((aq, ar) => {
      let as = 261 + 59 * ar;
      (d(a7.el, nn[ar], "mnv-vang-vien", 375, as + 6, 80, 27),
        ad(
          "len",
          770,
          as,
          ac(() => a6.removeAll(ar)),
          "Tẩy toàn bộ điểm " + aq.name,
        ));
      let at = t({
          kieu: "cong",
          x: 715,
          y: as,
          khe: { x: 10, y: 20 },
          onBam: ac(() => a6.remove(ar, 1)),
          nhan: "Tẩy 1 điểm " + aq.name,
          vao: a7.el,
        }),
        au = d(a7.el, "0", "mnv-so mnv-cam mnv-giua mnv-o-so", 575, as, 130, 39);
      ((au.dataset.vlTap = "1"),
        au.addEventListener("click", () => {
          a5.busy || ((ab = ar), aa.mo("Điểm tiềm năng còn", a6.have[ar], a6.take[ar]));
        }));
      let av = t({
        kieu: "tru",
        x: 520,
        y: as,
        khe: { x: 10, y: 20 },
        onBam: ac(() => a6.keep(ar, 1)),
        nhan: "Giữ lại 1 điểm " + aq.name,
        vao: a7.el,
      });
      ad(
        "xuong",
        465,
        as,
        ac(() => a6.keepAll(ar)),
        "Giữ nguyên điểm " + aq.name,
      );
      let aw = d(a7.el, "0", "mnv-so mnv-vang mnv-giua", 825, as + 8.5, 80, 22);
      return { cong: at, tru: av, tay: au, co: aw };
    });
  d(a7.el, "Điểm tiềm năng sẽ nhận", "mnv-ngoc mnv-phai", 380, 503, 278, 27);
  let af = d(a7.el, "0", "mnv-so mnv-cam mnv-giua", 668, 505.5, 146, 22),
    ag = a5.root.querySelector(".cp-reset-hint");
  d(a7.el, ag ? ag.textContent : "", "mnv-vang mnv-giua", 405, 556, 470, 27);
  let ah = t({
    kieu: "to",
    chu: "Bắt đầu",
    x: 405,
    y: 603,
    onBam: () => !a5.busy && a5.start(),
    vao: a7.el,
  });
  t({ kieu: "to", chu: "Suy nghĩ", x: 675, y: 603, onBam: () => a5.close(), vao: a7.el });
  function ai() {
    (ae.forEach((aq, ar) => {
      ((aq.tay.textContent = String(a6.take[ar])),
        (aq.co.textContent = String(a6.have[ar])),
        aq.cong.datTat(a5.busy || a6.take[ar] >= a6.have[ar]),
        aq.tru.datTat(a5.busy || a6.take[ar] <= 0));
    }),
      (af.textContent = String(a6.total)),
      ah.datTat(a5.busy));
  }
  let aj = G({ ten: "mnv-hoi", an: !0 });
  (c(aj, "hoi-nen", 398.25, 122, 477.5, 467), c(aj, "hoi-tieu-de", 505, 104, 268, 60));
  let ak = C(B("div", "mnv-so-td"), { x: 505, y: 113, w: 268, h: 42 });
  (ak.append(D("Tẩy điểm", "tieu-de")), aj.append(ak));
  let al = E(F(B("button", "mk-close mnv-so-dong"), 80, 80));
  ((al.type = "button"),
    al.setAttribute("aria-label", "Đóng"),
    C(al, { x: 834, y: 98 }),
    al.addEventListener("click", () => a5.hideConfirm()),
    aj.append(al),
    c(aj, "hoi-bang", 430, 178, 414, 311));
  let am = nn.map(
    (aq, ar) => (
      d(aj, aq, "mnv-ngoc", 462, 195 + 39 * ar, 120, 27),
      d(aj, "", "mnv-so mnv-vang mnv-phai", 587, 197.5 + 39 * ar, 225, 22)
    ),
  );
  d(aj, "Điểm tiềm năng nhận được", "mnv-vang-vien", 452, 381, 190, 27);
  let an = d(aj, "", "mnv-so mnv-cam mnv-giua", 642, 383.5, 190, 22);
  d(aj, "Tẩy Tủy Đơn cần có", "mnv-vang-vien", 452, 445, 190, 27);
  let ao = d(aj, "", "mnv-so mnv-cam mnv-giua", 642, 447.5, 190, 22);
  (t({
    kieu: "to",
    chu: "Đồng ý",
    x: 432,
    y: 498,
    onBam: () => {
      (a5.hideConfirm(), a5.actions.onStart());
    },
    vao: aj,
  }),
    t({ kieu: "to", chu: "Hủy", x: 642, y: 498, onBam: () => a5.hideConfirm(), vao: aj }),
    P(a5, "render", ai),
    P(a5, "setBusy", ai));
  function ap() {
    let aq = a5.visible;
    (a5.root.classList.toggle("mnv-an", aq),
      aq && !a7.mo ? (a7.hien(), ai()) : !aq && a7.mo && (a7.an(), aa.an()));
    let ar = aq && a5.confirming;
    ar && aj.classList.contains("hidden")
      ? (a6.take.forEach((as, at) => (am[at].textContent = String(as))),
        (an.textContent = String(a6.total)),
        (ao.textContent = String(a6.cost(a5.level))),
        aj.classList.remove("hidden"),
        a3(aj))
      : ar || aj.classList.add("hidden");
  }
  return (
    new MutationObserver(ap).observe(a5.root, {
      attributes: !0,
      attributeFilter: ["class"],
      subtree: !0,
    }),
    ap(),
    a4
  );
}
export { On as a, nn as b, P as c, ut as d };
