import { c, f as d } from "./chunk-6W54ZZM5.js";
import {
  A as e,
  C as f,
  D as g,
  E as h,
  G as k,
  I as l,
  O as m,
  R as n,
  T as o,
  r as q,
  s as r,
  t as s,
  v as t,
  w as u,
  z as v,
} from "./chunk-UM5DAVOV.js";
import { d as w, f as x } from "./chunk-D3OASEAN.js";
import {
  Aa as y,
  Ba as z,
  Da as A,
  Ea as B,
  Ga as C,
  Ha as D,
  Ia as E,
  Ja as F,
  Ka as G,
  La as H,
  Na as I,
  Oa as K,
  X as M,
  a as N,
  b as P,
  c as Q,
  d as R,
  e as S,
  f as T,
  g as U,
  i as W,
  j as X,
  k as Z,
  l as a0,
  m as a1,
  xa as a2,
  ya as a3,
} from "./chunk-U43WLN4G.js";
import "./chunk-DJ2JPWI3.js";
import { a as a4 } from "./chunk-7VKXULTS.js";
import "./chunk-U2XBSUAT.js";
import "./chunk-NYNBJRZB.js";
import "./chunk-VJNV44KA.js";
import "./chunk-QMGGJAR7.js";
import "./chunk-UHNAHVYH.js";
import "./chunk-KWP3NJEU.js";
import { m as a5 } from "./chunk-PI46AC43.js";
import "./chunk-77CHULEZ.js";
import "./chunk-NOBUJN2N.js";
import "./chunk-YHLXW6RY.js";
import { k as a6 } from "./chunk-LJXN6APE.js";
import "./chunk-QFW2SN56.js";
import { i as a7 } from "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
function _(a8, a9, aa) {
  let ab = a8[a9].bind(a8);
  a8[a9] = (...ac) => {
    let ad = ab(...ac);
    return (aa(...ac), ad);
  };
}
function J(a8, a9, aa, ab, ac, ad) {
  let ae = r(q("div", "mbk-i mbk-i-" + a9), { x: aa, y: ab, w: ac, h: ad });
  return (a8.append(ae), ae);
}
function i(a8, a9, aa, ab, ac, ad, ae) {
  let af = r(q("div", "mbk-t " + (aa || ""), a9), { x: ab, y: ac, w: ad, h: ae });
  return (a8.append(af), af);
}
function Y(a8, a9) {
  let aa = q("div", "mbk-trang " + (a9 || ""));
  return (a8.append(aa), aa);
}
function Tt(a8, a9) {
  let aa = r(q("div", "mbk-tranh"), { x: a9.x, y: a9.y, w: a9.w, h: a9.h }),
    ab = a9.s || Math.min(a9.w / a9.cw, a9.h / a9.ch),
    ac = q("div", "mbk-neo");
  ((ac.style.left = (a9.w - a9.cw * ab) / 2 + "px"),
    (ac.style.top = (a9.h - a9.ch * ab) / 2 + "px"),
    (ac.style.transform = "scale(" + ab + ")"));
  let ad = new T("");
  return (ac.append(ad.root), aa.append(ac), a8.append(aa), { fb: ad, el: aa });
}
function xt(a8, a9) {
  let aa = l({
    chu: a9.chu,
    x: a9.x,
    y: a9.y,
    onDoi: a9.onDoi,
    ct: a9.ct,
    khe: a9.khe || { x: 10, y: 8 },
  });
  return (
    aa.el.classList.add("mbk-tick"),
    a9.kieu && aa.el.classList.add("mbk-tick--" + a9.kieu),
    a8.append(aa.el),
    aa
  );
}
function tt(a8, a9, aa) {
  let ab = c({
    khe: a9.khe || { x: 10, y: 10 },
    x: a9.x,
    y: a9.y,
    co: a9.co || 60,
    hinh: R(a9.icon),
    so: a9.count,
    tat: a9.tat,
    khoa: !!(a9.inst && a9.inst.bind),
    onBam: a9.onBam,
    vao: a8,
  });
  return (
    a9.id > 0 &&
      a5(
        ab.el,
        () => ({ id: a9.id, count: a9.count > 0 ? a9.count : 1, inst: a9.inst || void 0 }),
        aa,
      ),
    ab
  );
}
function Pt(a8, a9) {
  let aa = a9.buoc - 33,
    ab = r(q("div", "mbk-muc-lop"), { x: 920, y: a9.y, w: 206, h: a9.h }),
    ac = q("div", "mbk-i mbk-i-muc");
  (r(ac, { x: 0, y: 0, w: 228, h: 33 }), ab.append(ac), a8.append(ab));
  let ad = d({
      x: 920,
      y: a9.y,
      w: 235,
      h: a9.h,
      dongCao: 33,
      khe: aa,
      kieu: "tron",
      vao: a8,
      veDong: (ah, ai, aj) => {
        let ak = a9.veChu(ah, ai);
        aj.classList.add("mbk-dong");
        let al = q("div", "mbk-dong-trong");
        ak.dau && al.append(q("span", "mbk-dau mbk-dau--" + ak.dau));
        let am = q("span", "mbk-dong-chu", ak.chu);
        (ak.mau && (am.style.color = ak.mau),
          am.classList.add("mbk-co-" + Math.min(20, Math.floor(300 / Math.max(1, ak.chu.length)))),
          al.append(am),
          aj.append(al));
      },
      onChon: (ah, ai) => a9.onChon(ai),
    }),
    ae = () => {
      let ah = ad.chon,
        ai = ah * a9.buoc - ad.vs.offset - 2;
      ((ac.style.display = ah >= 0 && ai > -33 && ai < a9.h ? "" : "none"),
        (ac.style.top = ai + "px"));
    },
    af = ad.vs.setOffset.bind(ad.vs);
  ad.vs.setOffset = (ah) => {
    (af(ah), ae());
  };
  let ag = ad.datChon.bind(ad);
  return (
    (ad.datChon = (ah) => {
      (ag(ah), ae());
    }),
    {
      ds: ad,
      dat(ah, ai, aj = !0) {
        (ad.datDs(ah, aj), ad.datChon(ai));
      },
    }
  );
}
function st(a8) {
  let a9 = v({ ten: "mbk-pop " + a8.ten, an: !0 });
  (a9.append(q("div", "mbk-toi")), J(a9, a8.nen[0], a8.nen[1], a8.nen[2], a8.nen[3], a8.nen[4]));
  let aa = Y(a9),
    ab = t(u(q("button", "mk-close mbk-dong-x"), 80, 80));
  ((ab.type = "button"),
    ab.setAttribute("aria-label", "Đóng"),
    a8.dong ? r(ab, { x: a8.dong[0], y: a8.dong[1] }) : (ab.style.display = "none"),
    ab.addEventListener("click", () => a8.onDong()));
  let ac = r(q("div", "mbk-keo-hop"), { x: a8.nen[1], y: a8.nen[2], w: a8.nen[3], h: a8.nen[4] }),
    ad = q("div", "mk-cs-keo");
  return (
    (ad.style.height = (a8.keoH || 40) + "px"),
    ac.append(ad),
    a9.append(ac, ab),
    x(a9, ac),
    {
      el: a9,
      g: aa,
      get mo() {
        return !a9.classList.contains("hidden");
      },
      hien() {
        (a9.classList.contains("hidden") && w(a9), a9.classList.remove("hidden"), a7(a9));
      },
      an() {
        a9.classList.add("hidden");
      },
    }
  );
}
function Mt(a8, a9, aa, ab, ac, ad) {
  J(a8, a9, aa, ab, ac, 42);
  let ae = r(q("div", "mbk-tieu-de"), { x: aa, y: ab - 2, w: ac, h: 42 });
  (ae.append(s(ad, "tieu-de")), a8.append(ae));
}
function Kt(a8, a9, aa = 0) {
  a8.className = a8.className.replace(/\s*mbk-co-\d+/g, "");
  let ab = a8.getBoundingClientRect().width / (a8.offsetWidth || 1);
  if (!a8.offsetWidth || !ab) return;
  let ac = document.createRange();
  ac.selectNodeContents(a8);
  let ad = ac.getBoundingClientRect().width / ab,
    ae = a8.offsetWidth - 2 * aa;
  ad > ae && a8.classList.add("mbk-co-" + Math.max(6, Math.floor((a9 * ae) / ad)));
}
function Gn() {
  let a8 = null,
    a9 = st({
      ten: "mbk-hoi",
      nen: ["hoi-nen", 347, 219, 586, 287],
      dong: null,
      keoH: 20,
      onDong: () => ae(!1),
    }),
    aa = d({ x: 402, y: 239, w: 476, h: 172, veDong: () => {}, vao: a9.g }),
    ab = q("div", "mbk-hoi-chu");
  aa.vs.content.append(ab);
  let ac = null,
    ad = null,
    ae = (af) => {
      let ag = a8;
      ((a8 = null), a9.an(), ag && af && ag());
    };
  return (
    (ac = k({
      khe: { x: 10, y: 10 },
      kieu: "to",
      chu: "Đồng ý",
      x: 435,
      y: 421,
      onBam: () => ae(!0),
      vao: a9.g,
    })),
    (ad = k({
      khe: { x: 10, y: 10 },
      kieu: "to",
      chu: "Hủy",
      x: 645,
      y: 421,
      onBam: () => ae(!1),
      vao: a9.g,
    })),
    {
      get visible() {
        return a9.mo;
      },
      ask(af, ag, ah = {}) {
        (a9.mo && ae(!1),
          a1(ab, af),
          ac.datChu(ah.okLabel || "Đồng ý"),
          ad.datChu(ah.cancelLabel || "Hủy"),
          (a8 = ag),
          a9.hien(),
          aa.vs.update(ab.offsetHeight || 0),
          Kt(ac, 22, 8),
          Kt(ad, 22, 8));
      },
      answer(af) {
        a9.mo && ae(!!af);
      },
      get message() {
        return a9.mo ? ab : null;
      },
      get okButton() {
        return a9.mo ? ac : null;
      },
      get cancelButton() {
        return a9.mo ? ad : null;
      },
    }
  );
}
var j = a3,
  It = a2,
  Et = j.bottomLabels.split("\x0a").map((a8) => a8.replace(/:\s*$/, "").trim());
function tn(a8, a9) {
  let { win: aa, env: ab } = a8,
    ac = aa.pages.anqi,
    { store: ad } = ab,
    ae = Y(a9.el, "mbk-anqi");
  (ae.classList.add("hidden"),
    J(ae, "am-nen", 302, 152, 858, 492),
    J(ae, "phai", 915, 155, 245, 489));
  let af = Tt(ae, { x: 311.5, y: 161, w: 210, h: 210, cw: 120, ch: 120 });
  af.fb.play();
  let ag = (aX) => 157 + 37 * aX;
  (["Tên", "Cấp", Et[1], Et[2], Et[3], Et[4], Et[5], Et[6]].forEach((aX, aY) =>
    i(ae, aX, "mbk-ngoc", 551, ag(aY)),
  ),
    i(ae, j.targets.replace(/:\s*$/, ""), "mbk-ngoc", 551, ag(8)),
    i(ae, Et[7], "mbk-ngoc", 551, 511.5));
  let ah = i(ae, "", "mbk-gt", 646, ag(0), 246),
    ai = i(ae, "", "mbk-so", 646, ag(1) + 2.5, 246),
    aj = m({ x: 646, y: 240.5, w: 246, h: 8, chu: "khong", vao: ae }),
    ak = aj.el.querySelector(".mk-thanh-chu"),
    al = m({ x: 646, y: 277.5, w: 246, h: 8, chu: "khong", vao: ae }),
    am = al.el.querySelector(".mk-thanh-chu"),
    ao = i(ae, "", "mbk-gt", 646, ag(4), 246),
    ap = i(ae, "", "mbk-so", 646, ag(5) + 2.5, 246),
    aq = i(ae, "", "mbk-so", 646, ag(6) + 2.5, 246),
    ar = i(ae, "", "mbk-so", 646, ag(7) + 2.5, 246),
    as = i(ae, "", "mbk-so", 646, ag(8) + 2.5, 246),
    au = [0, 1, 2].map((aX) => r(q("div", "mbk-neo"), { x: 646 + 70 * aX, y: 495 }));
  (au.forEach((aX) => ae.append(aX)),
    (i(ae, "", "mbk-slab mbk-mo-ta", 302, 592, 600, 50).textContent = (
      j.intro0 +
      j.intro1 +
      j.intro2
    )
      .replace(/\s+/g, "\x20")
      .trim()));
  let av = Pt(ae, {
      y: 160,
      h: 336,
      buoc: 43,
      veChu: (aX, aY) => {
        let aZ = az();
        return {
          chu: aX.name,
          mau: aY < aZ ? "#6e9e97" : aY === ac.shown ? "#73eebb" : "#145146",
          dau: aY < aZ ? "xam" : aY === aZ ? "xanh" : "",
        };
      },
      onChon: (aX) => {
        ac.env.readOnly || ((ac.shown = aX), ac.render(), aW());
      },
    }),
    aw = xt(ae, {
      chu: j.use,
      x: 925,
      y: 522,
      ct: "anqi.dung",
      onDoi: () => ac.useCheck.box.click(),
    }),
    ax = k({
      khe: { x: 10, y: 10 },
      kieu: "to",
      chu: j.train,
      ct: "anqi.nangcap",
      x: 937.5,
      y: 569,
      onBam: () => {
        ac.trainBtn.disabled ? ac.upBtn.disabled || ac.upBtn.click() : ac.trainBtn.click();
      },
      vao: ae,
    }),
    ay = k({
      khe: { x: 10, y: 10 },
      kieu: "nho",
      chu: j.grant,
      x: 770,
      y: 600,
      onBam: () => ac.grantBtn.click(),
      vao: ae,
    });
  function az() {
    let aX = ad.hidden,
      aY = aX && aX.have ? ab.data.hiddenById.get(aX.id) : null;
    return aY ? aY.grade - 1 : -1;
  }
  let aA = st({
    ten: "mbk-am-tang",
    nen: ["am-tang-nen", 413, 189, 454, 340],
    dong: [837, 176],
    onDong: () => ac.train.panel.setOpen(!1),
  });
  i(aA.g, "Đá ám khí", "mbk-cam mbk-giua", 443, 267, 72);
  let aB = r(q("div", "mbk-neo"), { x: 449, y: 294 });
  (aA.g.append(aB),
    ["Tên", "Cấp", "Độ luyện"].forEach((aX, aY) => i(aA.g, aX, "mbk-ngoc", 545, 268.5 + 40 * aY)));
  let aC = i(aA.g, "", "mbk-gt mbk-xanh", 620, 268.5, 210),
    aD = i(aA.g, "", "mbk-so", 620, 311, 210),
    aE = i(aA.g, "", "mbk-so", 620, 351, 210);
  i(aA.g, It.trainHint, "mbk-slab mbk-giua", 482, 387, 316, 27);
  let aF = (aX, aY, aZ) =>
    k({
      ct: "anqi.nangcap",
      khe: { x: 10, y: 10 },
      kieu: "to",
      chu: aX,
      x: aY,
      y: 444,
      onBam: () => ac.train.panel.body.querySelectorAll(".wp-btn2")[aZ].click(),
      vao: aA.g,
    });
  (aF(It.train, 435, 0), aF(It.useAll, 645, 1));
  let aG = st({
    ten: "mbk-am-nang",
    nen: ["am-nang-nen", 413, 41, 454, 646],
    dong: [836, 10],
    onDong: () => ac.upgrade.panel.setOpen(!1),
  });
  Mt(aG.g, "td-268", 506, 25, 268, It.upTitle);
  let aH = [81, 239].map((aX) => Tt(aG.g, { x: 438, y: aX + 5, w: 105, h: 105, cw: 120, ch: 120 }));
  [
    ["Tên", "Cấp", "Tiến độ"],
    ["Tên", "Cấp"],
  ].forEach((aX, aY) =>
    aX.forEach((aZ, b0) => i(aG.g, aZ, "mbk-ngoc", 568, [88, 246][aY] + 37 * b0)),
  );
  let aI = [88, 246].map((aX) => i(aG.g, "", "mbk-gt", 633, aX, 204)),
    aJ = [125, 283].map((aX) => i(aG.g, "", "mbk-so", 633, aX + 2.5, 204)),
    aK = m({ x: 633, y: 171.5, w: 204, h: 8, chu: "khong", vao: aG.g });
  ((aK.el.querySelector(".mk-thanh-chu").textContent = It.full),
    (i(aG.g, "Nâng cấp thất bại sẽ tăng điểm may mắn.", "mbk-gt", 568, 320, 270).style.whiteSpace =
      "normal"),
    i(aG.g, "Tiêu hao", "mbk-ngoc", 443, 389.5),
    i(aG.g, "Chân khí", "mbk-ngoc", 443, 429.5),
    i(aG.g, "Đồng", "mbk-ngoc", 443, 469.5));
  let aL = i(aG.g, "", "mbk-gt", 528, 389.5, 205),
    aM = i(aG.g, "", "mbk-so", 528, 432, 205),
    aN = i(aG.g, "", "mbk-so", 528, 472, 205),
    aO = i(aG.g, "", "mbk-cam mbk-giua", 757, 388, 88),
    aP = r(q("div", "mbk-neo"), { x: 771, y: 415 });
  (aG.g.append(aP),
    i(aG.g, "Tỉ lệ thành công", "mbk-ngoc", 443, 508),
    i(aG.g, "Điểm may mắn", "mbk-ngoc", 443, 545));
  let aQ = m({ x: 563, y: 517.5, w: 172, h: 8, vao: aG.g }),
    aR = m({ x: 563, y: 554.5, w: 172, h: 8, chu: "so", vao: aG.g }),
    aS = k({
      ct: "anqi.nangcap",
      khe: { x: 10, y: 10 },
      kieu: "to",
      chu: It.start,
      x: 435,
      y: 602,
      onBam: () => ac.upgrade.startBtn.click(),
      vao: aG.g,
    }),
    aT = k({
      ct: "anqi.nangcap",
      khe: { x: 10, y: 10 },
      kieu: "to",
      chu: It.auto,
      x: 645,
      y: 602,
      onBam: () => ac.upgrade.autoBtn.click(),
      vao: aG.g,
    });
  function aU() {
    let aX = ad.hidden,
      aY = aX && aX.have ? ab.data.hiddenById.get(aX.id) : null;
    if (!aY || !ac.train.panel.open) return;
    ((aC.textContent = aY.name),
      (aD.textContent = aY.grade + It.gradeUnit.toLowerCase()),
      (aE.textContent = aX.level + "/" + aX.levelMax),
      (aB.textContent = ""));
    let aZ = ad.count(U.hiddenStone);
    tt(
      aB,
      {
        x: 0,
        y: 0,
        icon: ab.data.itemIcon(U.hiddenStone),
        count: aZ,
        id: U.hiddenStone,
        tat: aZ <= 0,
      },
      ab.items,
    );
  }
  function aV() {
    let aX = ad.hidden,
      aY = aX && aX.have ? ab.data.hiddenById.get(aX.id) : null,
      aZ = aY ? ab.data.hiddenNext(aY.id) : null;
    if (!aY || !aZ || !ac.upgrade.panel.open) return;
    ((aI[0].textContent = aY.name),
      (aJ[0].textContent = String(aY.grade)),
      aK.datGiaTri(aX.progress, aY.mastery),
      (aI[1].textContent = aZ.name),
      (aJ[1].textContent = String(aZ.grade)),
      aH[0].fb.show(N(aY.grade)),
      aH[1].fb.show(N(aZ.grade)));
    let b0 = ad.count(aY.upGoodsId) + ad.count(U.advanced),
      b1 = (b3) => (b3 ? "rgb(56, 255, 38)" : "rgb(255, 36, 36)");
    ((aL.textContent = ab.data.itemName(aY.upGoodsId) + "×" + aY.upGoodsCount),
      (aL.style.color = b1(b0 >= aY.upGoodsCount)),
      (aM.textContent = String(aY.upZhenqi)),
      (aM.style.color = ad.zhenqi < 0 || ad.zhenqi >= aY.upZhenqi ? "" : b1(!1)),
      (aN.textContent = String(aY.upCopper)),
      (aN.style.color = ad.attr.copper >= aY.upCopper ? "" : b1(!1)),
      (aO.textContent = ab.data.itemName(aY.upGoodsId)),
      (aP.textContent = ""),
      tt(
        aP,
        {
          x: 0,
          y: 0,
          icon: ab.data.itemIcon(aY.upGoodsId),
          count: ad.count(aY.upGoodsId),
          id: aY.upGoodsId,
          tat: b0 < aY.upGoodsCount,
        },
        ab.items,
      ),
      aQ.datGiaTri(aY.upRate, 10000));
    let b2 = aY.upMaxCnt * 5;
    (aR.datGiaTri(Math.min(aX.luck, b2), b2),
      aT.datChu(ac.upgrade.autoBtn.textContent),
      aS.datTat(ac.upgrade.startBtn.disabled));
  }
  for (let [aX, aY, aZ] of [
    [ac.train, aA, aU],
    [ac.upgrade, aG, aV],
  ]) {
    let b0 = aX.panel;
    (b0.win.classList.add("mbk-an"),
      _(b0, "setOpen", (b1) => {
        b1 ? (aY.hien(), aZ()) : aY.an();
      }),
      _(aX, "render", aZ));
  }
  _(ac.upgrade, "onResult", () => aV());
  function aW() {
    if (!aa.visible || aa.current !== "anqi" || !ab.data.ready) return;
    let b1 = ad.hidden,
      b2 = !!(b1 && b1.have),
      b3 = (b2 && ab.data.hiddenById.get(b1.id)) || null,
      b4 = ab.data.hiddenGrades,
      b5 = b4[ac.shown];
    if (!b5) return;
    let b6;
    if (
      (b3 && b5.grade === b3.grade
        ? ((b5 = b3), (b6 = [b1.progress, b3.mastery, b1.level, b1.levelMax, !0]))
        : b3 && b3.grade > b5.grade
          ? (b6 = [b5.mastery, b5.mastery, 2, 1, !0])
          : (b6 = [0, b5.mastery, 0, 0, !1]),
      af.fb.show(N(ac.shown + 1)),
      av.dat(b4, ac.shown),
      b2)
    )
      ((ah.textContent = b5.name),
        (ai.textContent = String(b5.grade)),
        aj.datGiaTri(b6[4] ? b6[0] : 0, b6[1]),
        (ak.textContent = b6[4] ? b6[0] + "/" + b6[1] : j.untrained),
        al.datGiaTri(Math.min(b6[2], b6[3]), b6[3]),
        (am.textContent = b6[4] ? ac.barText.textContent || b6[2] + "/" + b6[3] : ""),
        (ao.textContent = ""),
        ao.append(q("span", "mbk-xanh", b5.method)),
        (ap.textContent = W(ad.attr.atk, b5.coef)),
        Kt(ap, 16),
        (aq.textContent = b5.attackDis + "\x20" + j.tile),
        (ar.textContent = b5.tribLv / 100 + "%"),
        (as.textContent = String(b5.attackTargets)));
    else {
      for (let b9 of [ah, ai, ap, aq, ar, as]) b9.textContent = "";
      (aj.datGiaTri(0, 1),
        (ak.textContent = ""),
        al.datGiaTri(0, 1),
        (am.textContent = ""),
        (ao.textContent = ""),
        ao.append(q("span", "mbk-xanh", j.quest)));
    }
    (b2 ? b5.buffs : []).slice(0, 3).forEach((ba, bb) => {
      let bc = ab.data.buffById.get(ba);
      au[bb].textContent = "";
      let bd = c({ khe: { x: 10, y: 10 }, x: 0, y: 0, hinh: bc ? R(bc.icon) : "", vao: au[bb] }),
        be = ab.skills ? ab.skills() : null;
      be &&
        be.bindTip &&
        be.bindTip(bd.el, () => ({ skill: { id: ba, isLearn: 1, isAnqiSkill: 1 } }));
    });
    for (let ba = b2 ? Math.min(3, b5.buffs.length) : 0; ba < 3; ba++) au[ba].textContent = "";
    (aw.datBat(ac.useCheck.on), aw.datTat(ac.useCheck.box.disabled));
    let b7 = !ac.trainBtn.disabled,
      b8 = !ac.upBtn.disabled;
    (ax.datChu(
      b7
        ? j.train
        : b8
          ? j.upgrade
          : ac.barText.textContent === j.done
            ? j.done
            : ac.trainBtn.textContent,
    ),
      ax.datTat(!b7 && !b8),
      ax.classList.toggle("hidden", !!ac.env.readOnly),
      ay.classList.toggle("hidden", ac.grantBtn.classList.contains("hidden")));
  }
  return {
    el: ae,
    ve: aW,
    bat(b1) {
      (ae.classList.toggle("hidden", !b1), b1 ? (af.fb.play(), aW()) : af.fb.stop());
    },
  };
}
var St = z,
  ft = y,
  _t = (a8) => a8.replace(/\s+/g, "\x20").replace(/:\s*$/, "").trim(),
  Xn = 7;
function _n(a8) {
  let a9 = /^(.*\S)\s+(\S+)$/.exec(a8);
  return a9 ? { nhan: a9[1], gt: a9[2] } : { nhan: a8, gt: "" };
}
function Rn(a8, a9, aa, ab, ac) {
  let ad =
    a8 && a8.tipModel
      ? a8.tipModel({ id: aa.id, isLearn: ab ? 1 : 0, level: 1, isGongJian: 1 })
      : null;
  if (!ad) return;
  let ae = [{ chu: ad.name, mau: "rgb(255, 186, 47)" }];
  for (let al of ad.lines)
    al.rule
      ? ae.push(
          {
            chu: ad.desc.map((am) => am.text).join(""),
            kieu: "mo-ta",
            mau: ad.desc[0] ? ad.desc[0].color : void 0,
          },
          { kieu: "ke" },
        )
      : al.text.trim() && ae.push({ chu: al.text, mau: al.color });
  let af = n({ neo: a9, w: 327, dong: ae, xuyen: ac }),
    [ag, ...ah] = [...af.noiDung.children],
    ai = q("div");
  ai.style.cssText = "display:flex;align-items:flex-start;gap:15px;margin-bottom:20px";
  let aj = c({ co: 60, hinh: R(aa.icon) });
  aj.el.style.cssText += ";position:relative;left:auto;top:auto;flex:none";
  let ak = q("div");
  return (
    ak.append(ag),
    !ab &&
      ah[0] &&
      !ah[0].classList.contains("mk-chu-giai-mo-ta") &&
      !ah[0].classList.contains("mk-chu-giai-ke") &&
      ak.append(ah[0]),
    ai.append(aj.el, ak),
    af.noiDung.prepend(ai),
    af.datCho(),
    af
  );
}
function nn(a8, a9) {
  let { win: aa, env: ab } = a8,
    ac = aa.pages.bow,
    { store: ad } = ab,
    ae = Y(a9.el, "mbk-cung");
  (ae.classList.add("hidden"),
    J(ae, "cung-nen", 302, 152, 858, 494),
    J(ae, "phai", 915, 155, 245, 489));
  let af = Tt(ae, { x: 311, y: 161, w: 174, h: 232, cw: 135, ch: 161 }),
    ag = q("div", "wp-art wp-bow-stamp hidden");
  ((ag.style.left = "8px"), (ag.style.top = "18px"), af.el.firstChild.append(ag), af.fb.play());
  let ah = q("img", "mbk-ong");
  ((ah.alt = ""), (ah.draggable = !1), r(ah, { x: 312.5, y: 415, w: 104, h: 128 }), ae.append(ah));
  let ai = [412, 481].map((aS, aT) => ({ y: aS, i: aT, el: null })),
    aj = h({ x: 500, y: 410, w: 260, h: 120, kieu: "toi", vao: ae });
  (aj.classList.add("hidden", "mbk-chon"),
    i(ae, St.name, "mbk-ngoc", 514, 157),
    i(ae, "Cấp", "mbk-ngoc", 514, 194));
  let ak = i(ae, "", "mbk-gt", 579, 157, 313),
    al = i(ae, "", "mbk-so", 579, 196.5, 313);
  i(ae, St.bonus, "mbk-ngoc", 514, 231, 380);
  let am = Y(ae);
  i(ae, St.history, "mbk-ngoc", 514, 428);
  let ao = i(ae, "", "mbk-slab mbk-gt", 579, 428, 313, 75);
  ao.style.whiteSpace = "normal";
  let ap = Pt(ae, {
      y: 160,
      h: 294,
      buoc: 43,
      veChu: (aS, aT) => {
        let aU = ad.bow ? ad.bow.id : 0;
        return {
          chu: aS.name,
          mau: aT + 1 < aU ? "#6e9e97" : aT + 1 === ac.page ? "#73eebb" : "#145146",
          dau: aT + 1 < aU ? "xam" : aT + 1 === aU ? "xanh" : "",
        };
      },
      onChon: (aS) => {
        ac.env.readOnly || ((ac.page = aS + 1), ac.closePicker(), ac.render(), aR());
      },
    }),
    aq = xt(ae, { chu: _t(St.show), x: 925, y: 480, onDoi: () => ac.showCheck.box.click() }),
    ar = xt(ae, {
      chu: St.use,
      x: 925,
      y: 522,
      ct: "bow.dung",
      onDoi: () => ac.useCheck.box.click(),
    }),
    as = k({
      khe: { x: 10, y: 10 },
      kieu: "to",
      ct: "bow.nangcap",
      chu: St.upgrade,
      x: 937.5,
      y: 569,
      onBam: () => ac.upBtn.click(),
      vao: ae,
    }),
    au = k({
      khe: { x: 10, y: 10 },
      kieu: "nho",
      chu: St.grant,
      x: 770,
      y: 600,
      onBam: () => ac.grantBtn.click(),
      vao: ae,
    }),
    av = i(ae, "", "mbk-giua", 317, 569, 90, 60);
  av.style.whiteSpace = "normal";
  let aw = Y(ae, "mbk-thuat"),
    ax = st({
      ten: "mbk-cung-nang",
      nen: ["cung-nang-nen", 413, 41, 454, 646],
      dong: [836, 10],
      onDong: () => ac.upgrade.panel.setOpen(!1),
    });
  Mt(ax.g, "td-268", 506, 25, 268, ft.title);
  let ay = [465, 676.4].map((aS) =>
    Tt(ax.g, { x: aS + 5, y: 115, w: 128, h: 170, cw: 135, ch: 161 }),
  );
  (i(ax.g, _t(ft.current), "mbk-ngoc mbk-giua", 491, 300, 86),
    i(ax.g, _t(ft.next), "mbk-ngoc mbk-giua", 689.9, 300, 111));
  let az = [465, 676.4].map((aS) => i(ax.g, "", "mbk-gt mbk-giua", aS, 327, 138)),
    aA = k({
      khe: { x: 10, y: 10 },
      kieu: "nho",
      chu: ft.god,
      x: 676.4,
      y: 357,
      w: 138,
      h: 28,
      onBam: () => ac.upgrade.godBtn.click(),
      vao: ax.g,
    });
  aA.classList.add("mbk-than");
  let aB = i(ax.g, "", "mbk-cam mbk-giua", 435, 388, 88),
    aC = r(q("div", "mbk-neo"), { x: 449, y: 415 });
  ax.g.append(aC);
  let aD = ft.labels.split("\x0a").map(_t);
  [aD[3], aD[1].replace(/\s*may mắn$/i, ""), aD[2]].forEach((aS, aT) =>
    i(ax.g, aS, "mbk-ngoc", 545, 389.5 + 40 * aT),
  );
  let aE = i(ax.g, "", "mbk-gt", 630, 389.5, 205),
    aF = i(ax.g, "", "mbk-so", 630, 432, 205),
    aG = i(ax.g, "", "mbk-so", 630, 472, 205),
    aH = i(ax.g, _t(ft.rateLabel), "mbk-ngoc", 545, 508),
    aI = i(ax.g, aD[0].replace(/\s*may mắn$/i, ""), "mbk-ngoc", 545, 545),
    aJ = m({ x: 665, y: 517.5, w: 172, h: 8, vao: ax.g }),
    aK = m({ x: 665, y: 554.5, w: 172, h: 8, chu: "so", vao: ax.g }),
    aL = i(ax.g, ft.sure, "mbk-cam", 545, 508, 292),
    aM = i(ax.g, ft.noAdvanced, "mbk-cam", 545, 545, 292);
  for (let aS of [aL, aM]) ((aS.style.whiteSpace = "normal"), aS.classList.add("hidden"));
  let aN = k({
      khe: { x: 10, y: 10 },
      kieu: "to",
      chu: ft.start,
      x: 435,
      y: 602,
      onBam: () => ac.upgrade.startBtn.click(),
      vao: ax.g,
    }),
    aO = k({
      khe: { x: 10, y: 10 },
      kieu: "to",
      chu: ft.auto,
      x: 645,
      y: 602,
      onBam: () => ac.upgrade.autoBtn.click(),
      vao: ax.g,
    });
  function aP() {
    let aT = ad.bow,
      aU = aT ? ab.data.bowById.get(aT.id) : null,
      aV = aU ? ab.data.bowById.get(aU.id + 1) : null;
    if (!aU || !aV || !ac.upgrade.panel.open) return;
    ((az[0].textContent = aU.name),
      (az[1].textContent = aV.name),
      ay[0].fb.show(P(aU.id)),
      ay[1].fb.show(P(aV.id)));
    let aW = aU.id >= Xn,
      aX = ad.count(aU.goodsId) + (aW ? 0 : ad.count(U.advanced)) >= aU.goodsCount,
      aY = (aZ) => (aZ ? "" : "rgb(255, 36, 36)");
    ((aE.textContent = (ab.data.itemName(aU.goodsId) || aU.goodsName) + "×" + aU.goodsCount),
      (aE.style.color = aX ? "rgb(56, 255, 38)" : "rgb(255, 36, 36)"),
      (aF.textContent = String(aT.lucky)),
      (aG.textContent = String(aU.copper)),
      (aG.style.color = aY(ad.attr.copper >= aU.copper)),
      (aB.textContent = ab.data.itemName(aU.goodsId) || aU.goodsName),
      (aC.textContent = ""),
      tt(
        aC,
        {
          x: 0,
          y: 0,
          icon: ab.data.itemIcon(aU.goodsId),
          count: ad.count(aU.goodsId),
          id: aU.goodsId,
          tat: !aX,
        },
        ab.items,
      ));
    for (let aZ of [aH, aJ.el]) aZ.classList.toggle("hidden", aW);
    (aL.classList.toggle("hidden", !aW),
      aM.classList.toggle("hidden", !aW),
      aI.classList.toggle("hidden", aW),
      aK.el.classList.toggle("hidden", aW),
      aJ.datGiaTri(aU.rate, 10000),
      aK.datGiaTri(Math.min(10, ac.upgrade.lastGain || 0), 10),
      aO.datChu(ac.upgrade.autoBtn.textContent),
      aN.datTat(ac.upgrade.startBtn.disabled),
      aA.datTat(!1));
  }
  let aQ = ac.upgrade.panel;
  (aQ.win.classList.add("mbk-an"),
    _(aQ, "setOpen", (aT) => {
      aT ? (ax.hien(), aP()) : ax.an();
    }),
    _(ac.upgrade, "render", aP),
    _(ac.upgrade, "floatGain", (aT) => {
      let aU = i(ax.g, "+" + aT, "mbk-cam mbk-giua mbk-bay", 665, 524, 172);
      aU.addEventListener("animationend", () => aU.remove());
    }));
  function aR() {
    if (!aa.visible || aa.current !== "bow" || !ab.data.ready) return;
    let aT = ad.bow,
      aU = aT ? aT.id : 0,
      aV = ac.page >= 1 ? ac.page : aU > 0 ? aU : 1,
      aW = ab.data.bowById.get(aV);
    if (!aW) return;
    let aX = aU > 0 && aV === aU;
    af.fb.show(P(aV));
    let aY = aU <= 0 ? (aV > 1 ? 2 : 1) : aV > aU ? 2 : 0;
    (ag.classList.toggle("hidden", aY === 0),
      ag.classList.toggle("wp-bow-stamp-2", aY === 2),
      ap.dat(ab.data.bow, aV - 1),
      (ak.textContent = aW.name),
      (al.textContent = String(aW.step)),
      (am.textContent = ""),
      X(aW)
        .map(_n)
        .forEach((b6, b7) => {
          let b8 = b7 < 4,
            b9 = b8 ? (b7 % 2 === 0 ? 514 : 708) : 514,
            ba = b8 ? 263 + 32 * Math.floor(b7 / 2) : 327 + 32 * (b7 - 4);
          (i(am, b6.nhan, "mbk-cam", b9, ba, b8 ? 110 : 170),
            i(am, b6.gt, "mbk-so mbk-trang", b8 ? b9 + 110 : 684, ba + 2.5, 70));
        }),
      (ao.textContent = aW.history || ""));
    let aZ = aT ? aT.slots : [],
      b0 = aZ.some((b6) => b6.item > 0);
    ((ah.src = S(aV, b0)),
      ai.forEach((b6) => {
        let b7 = aZ[b6.i],
          b8 = !!b7 && b7.item > 0;
        (b6.el && b6.el.el.remove(),
          (b6.el = tt(
            ae,
            {
              x: 436,
              y: b6.y,
              icon: b8 ? ab.data.itemIcon(b7.item) : 0,
              count: b8 ? b7.count : void 0,
              id: b8 ? b7.item : 0,
              tat: !aX,
              onBam: () => {
                (ac.clickArrow(b6.i + 1), aR());
              },
            },
            ab.items,
          )),
          b8 || (b6.el.el.dataset.ct = "bow.tien"));
      }));
    let b1 = ac.picking ? [...ac.picker.querySelectorAll(".wp-picker-row")] : [];
    ((aj.textContent = ""),
      b1.length &&
        (r(aj, { x: 500, y: ac.picking === 1 ? 330 : 400, w: 260, h: 14 + 48 * b1.length }),
        b1.forEach((b6, b7) => {
          let b8 = q("button", "mbk-chon-dong");
          ((b8.type = "button"),
            (b8.dataset.ct = "bow.tien"),
            r(b8, { x: 10, y: 7 + 48 * b7, w: 240, h: 46 }));
          let b9 = b6.querySelector("img"),
            ba = q("span", "mbk-chon-hinh");
          (b9 && b9.src && (ba.style.backgroundImage = 'url("' + b9.src + "\x22)"),
            b8.append(ba, q("span", "mbk-chon-chu", (b6.querySelector("span") || b6).textContent)),
            b8.addEventListener("click", () => {
              (b6.click(), aR());
            }),
            aj.append(b8));
        })),
      aj.classList.toggle("hidden", b1.length === 0));
    let b2 = ab.data.bowSkillsOf(aV),
      b3 = aT ? aT.books : [],
      b4 = b2.filter((b6) => b3.includes(b6.id)).length;
    ((av.textContent = St.skills.replace("$0", String(b4)).replace("$1", String(b2.length))),
      (aw.textContent = ""));
    let b5 = b2.length > 6 ? (834 - 429.5) / (b2.length - 1) : 79.6;
    (b2.forEach((b6, b7) => {
      let b8 = b3.includes(b6.id),
        b9 = !b8 && aX,
        ba = c({
          khe: { x: 10, y: 10 },
          x: 429.5 + b5 * b7,
          y: 567,
          hinh: R(b6.icon),
          tat: !b8,
          vao: aw,
          onBam: b9
            ? () => {
                (ac.learn(b6), aR());
              }
            : void 0,
        });
      (b9 && (ba.el.dataset.ct = "bow.tien"),
        o(ba.el, (bb) => Rn(ab.skills ? ab.skills() : null, ba.el, b6, b8, bb)));
    }),
      aq.datBat(ac.showCheck.on),
      aq.datTat(ac.showCheck.box.disabled),
      ar.datBat(ac.useCheck.on),
      ar.datTat(ac.useCheck.box.disabled),
      as.datTat(ac.upBtn.disabled),
      as.classList.toggle("hidden", !!ac.env.readOnly),
      au.classList.toggle("hidden", ac.grantBtn.classList.contains("hidden")));
  }
  return {
    el: ae,
    ve: aR,
    bat(aT) {
      (ae.classList.toggle("hidden", !aT),
        aT ? (af.fb.play(), aR()) : (af.fb.stop(), aj.classList.add("hidden")));
    },
  };
}
var ut = C,
  Lt = 1.3,
  Pn = 312,
  Hn = 160,
  Zt = (a8) => Pn + (a8 - 3) * Lt,
  zt = (a8) => Hn + (a8 - 3) * Lt,
  Un = "/art/program526/skin/ui.tse/";
function en(a8, a9) {
  let { win: aa, env: ab } = a8,
    ac = aa.pages.nguhanh,
    ad = Y(a9.el, "mbk-nh");
  ad.classList.add("hidden");
  let ae = !!ab.readOnly,
    af = r(q("div", "mbk-nh-vong"), { x: Pn, y: Hn, w: 398 * Lt, h: 360 * Lt });
  ad.append(af);
  let ag = r(q("div", "mbk-nh-chon hidden"), { x: 0, y: 0, w: 64 * Lt, h: 64 * Lt });
  ad.append(ag);
  let ah = 0,
    ai = 1,
    aj = [null];
  for (let aF = 1; aF <= 5; aF++) {
    let [aG, aH] = D[aF],
      aI = r(q("button", "mbk-nh-hanh"), { x: Zt(aG - 1), y: zt(aH - 1), w: 58 * Lt, h: 58 * Lt });
    ((aI.type = "button"),
      (aI.dataset.id = String(aF)),
      aI.addEventListener("click", () => {
        ((ah = aF), aC(), ac.clickRow(aF));
      }),
      ad.append(aI),
      aj.push(aI));
  }
  let ak = Y(ad);
  i(ad, ut.title, "mbk-vang mbk-nh-ten", 860, 156);
  let al = i(ad, "", "mbk-slab mbk-ngoc", 860, 190, 300, 80),
    am = i(ad, "", "mbk-slab mbk-nh-ct", 860, 272, 300, 240);
  am.classList.add("mbk-cuon");
  let ao = i(ad, "", "mbk-slab wp-c-red", 860, 516, 300),
    ap = xt(ad, {
      chu: ut.show.replace(/\s+/g, "\x20"),
      x: 860,
      y: 548,
      kieu: "vang",
      ct: "nguhanh.hienthi",
      onDoi: () => ac.showCheck.box.click(),
    }),
    aq = k({
      ct: "nguhanh.kichhoat",
      khe: { x: 10, y: 26 },
      kieu: "to",
      chu: ut.activate,
      x: 900,
      y: 596,
      onBam: () => ac.openActivate(ai),
      vao: ad,
    }),
    ar = st({
      ten: "mbk-nh-kh",
      nen: ["hoi-nen", 347, 219, 586, 287],
      dong: [897, 206],
      keoH: 52,
      onDong: () => ac.actPanel.setOpen(!1),
    });
  i(ar.g, ut.actTitle, "mbk-vang mbk-giua", 347, 236, 586);
  let as = Y(ar.g);
  (i(ar.g, ut.actText, "mbk-slab mbk-ngoc", 480, 276, 420, 130),
    k({
      ct: "nguhanh.kichhoat",
      khe: { x: 10, y: 26 },
      kieu: "to",
      chu: ut.activate,
      x: 435,
      y: 421,
      onBam: () => {
        (ac.actId > 0 && ab.store.nhActivate(ac.actId), ac.actPanel.setOpen(!1));
      },
      vao: ar.g,
    }),
    k({
      khe: { x: 10, y: 26 },
      kieu: "to",
      chu: ut.cancel,
      x: 645,
      y: 421,
      onBam: () => ac.actPanel.setOpen(!1),
      vao: ar.g,
    }),
    ac.actPanel.win.classList.add("mbk-an"));
  let au = () => {
    let aJ = ac.rowOf(ac.actId);
    if (((as.textContent = ""), aJ)) {
      let aK = ab.store.count(aJ.ring) || aJ.have;
      tt(
        as,
        { x: 382, y: 290, co: 72, icon: aJ.ringIcon, count: aK, id: aJ.ring, tat: aK <= 0 },
        ab.items,
      );
    }
  };
  _(ac.actPanel, "setOpen", (aJ) => {
    aJ ? (au(), ar.hien()) : ar.an();
  });
  let av = st({
    ten: "mbk-nh-up",
    nen: ["hoi-nen", 347, 219, 586, 287],
    dong: [897, 206],
    keoH: 52,
    onDong: () => ac.upPanel.setOpen(!1),
  });
  i(av.g, ut.upTitle, "mbk-vang mbk-giua", 347, 236, 586);
  let aw = Y(av.g);
  i(av.g, "►", "mbk-cam mbk-giua", 462, 288, 40);
  let ax = [
      i(av.g, "", "mbk-gt mbk-cam", 590, 272, 320),
      i(av.g, "", "mbk-gt mbk-xanh", 590, 302, 320),
    ],
    ay = i(av.g, "", "mbk-gt", 480, 346, 430),
    az = i(av.g, "", "mbk-gt mbk-xanh", 480, 376, 430),
    aA = k({
      ct: "nguhanh.tangsao",
      khe: { x: 10, y: 26 },
      kieu: "to",
      chu: ut.upgrade,
      x: 435,
      y: 421,
      onBam: () => ac.upBtn.click(),
      vao: av.g,
    });
  (k({
    ct: "nguhanh.hoadang",
    khe: { x: 10, y: 26 },
    kieu: "to",
    chu: ut.unequip,
    x: 645,
    y: 421,
    onBam: () => {
      let aJ = ac.upId;
      (ac.upPanel.setOpen(!1), aJ > 0 && ab.store.nhUnequip(aJ));
    },
    vao: av.g,
  }),
    ac.upPanel.win.classList.add("mbk-an"));
  let aB = () => {
    let aJ = ac.rowOf(ac.upId);
    if (((aw.textContent = ""), !aJ || !(aJ.lamp > 0))) return;
    (tt(
      aw,
      { x: 400, y: 268, co: 60, icon: aJ.lampIcon, id: aJ.lamp, inst: aJ.lampInst },
      ab.items,
    ),
      aJ.next > 0 && tt(aw, { x: 510, y: 268, co: 60, icon: aJ.nextIcon, id: aJ.next }, ab.items));
    let aK = ab.store.count(aJ.upItem) || aJ.upHave;
    (tt(
      aw,
      {
        x: 400,
        y: 340,
        co: 60,
        icon: aJ.upIcon,
        count: aK,
        id: aJ.upItem,
        tat: !(aJ.next > 0) || aK < aJ.upNeed,
      },
      ab.items,
    ),
      (ax[0].textContent = ac.upCurName.textContent),
      (ax[1].textContent = ac.upNextName.textContent),
      (ay.textContent = ac.upMatText.textContent),
      ay.classList.toggle("wp-c-red", ac.upMatText.classList.contains("wp-c-red")),
      (az.textContent = ac.upRateText.textContent),
      aA.datTat(ac.upBtn.disabled));
  };
  (_(ac.upPanel, "setOpen", (aJ) => {
    aJ ? av.hien() : av.an();
  }),
    _(ac, "renderUpgrade", () => {
      av.mo && aB();
    }));
  function aC() {
    if (!aa.visible || aa.current !== "nguhanh") return;
    let aJ = ab.store.nguhanh,
      aK = aJ ? aJ.sel : 0;
    ((ai = ah || aK || 1), (al.textContent = aJ ? aJ.intro : ""), (ak.textContent = ""));
    for (let aM = 1; aM <= 5; aM++) {
      let aN = ac.rowOf(aM),
        aO = !!aN && aN.acted;
      if (
        ((aj[aM].style.backgroundImage =
          'url("' +
          Un +
          "ui.char.wuxingzhiren.btn." +
          (aO ? "liang" : "hui") +
          "." +
          aM +
          ".png" +
          (ai === aM ? "?state=over" : "") +
          "\x22)"),
        aj[aM].classList.toggle("is-xem", ai === aM),
        aJ && aJ.lamps)
      ) {
        let [aP, aQ] = E[aM],
          aR = 39 * Lt;
        aN && aN.lamp > 0
          ? tt(
              ak,
              {
                khe: { x: 14, y: 14 },
                x: Zt(aP),
                y: zt(aQ),
                co: aR,
                icon: aN.lampIcon,
                id: aN.lamp,
                inst: aN.lampInst,
                onBam: ae ? void 0 : () => aE(aM),
              },
              ab.items,
            )
          : c({ khe: { x: 14, y: 14 }, x: Zt(aP), y: zt(aQ), co: aR, vao: ak });
      }
    }
    (ag.classList.toggle("hidden", !(aK > 0)),
      aK > 0 && r(ag, { x: Zt(D[aK][0] - 4), y: zt(D[aK][1] - 4) }));
    let aL = ac.rowOf(ai);
    (a1(am, aL ? H(aL) : []),
      aq.classList.toggle("hidden", ae || !aL || aL.acted),
      ap.datBat(ac.showCheck.on),
      ap.datTat(ac.showCheck.box.disabled),
      aD(),
      ar.mo && au());
  }
  let aD = () => {
    let aJ = ae ? 0 : F(ab.store.nguhanh);
    ao.textContent = aJ > 0 ? ut.timer + ":\x20" + G(aJ) : "";
  };
  _(ac, "tick", aD);
  function aE(aJ) {
    ((ac.menuFor = aJ), ac.openUpgrade(), aB());
  }
  return {
    el: ad,
    ve: aC,
    bat(aJ) {
      (ad.classList.toggle("hidden", !aJ), aJ ? aC() : (ar.an(), ac.upPanel.setOpen(!1)));
    },
  };
}
var nt = B,
  V = A,
  ht = (a8) => a8.replace(/\s+/g, "\x20").replace(/:\s*$/, "").trim();
function Vn(a8) {
  let a9 = /^(.*\S)\s+(\S+)$/.exec(a8);
  return a9 ? { nhan: a9[1], gt: a9[2] } : { nhan: a8, gt: "" };
}
function on(a8, a9) {
  let { win: aa, env: ab } = a8,
    ac = aa.pages.xiao,
    { store: ad } = ab,
    ae = Y(a9.el, "mbk-tieu");
  (ae.classList.add("hidden"),
    J(ae, "xt-nen", 302, 155, 858, 491),
    J(ae, "khung-hinh", 302, 152, 229, 229));
  let af = Tt(ae, { x: 311.5, y: 161.5, w: 210, h: 210, cw: 137, ch: 132 });
  (af.fb.play(), J(ae, "xt-o", 539, 151, 366, 84));
  let ag = [539, 719],
    ah = [];
  for (let aW = 0; aW < 5; aW++)
    for (let aX = 0; aX < 2; aX++) {
      let aY = 151 + 28 * aW;
      ah.push({
        nhan: i(ae, "", "mbk-ngoc", ag[aX] + 10, aY + 0.5, 100),
        gt: i(ae, "", "mbk-so mbk-phai", ag[aX] + 80, aY + 3, 90),
      });
    }
  ah[0].gt.style.width = "270px";
  let ai = i(ae, "", "mbk-slab mbk-tieu-moi", 539, 299, 360, 85);
  (ai.classList.add("mbk-cuon"), i(ae, nt.progress, "mbk-ngoc", 540, 393));
  let aj = m({ x: 629, y: 402.5, w: 256, h: 8, chu: "so", vao: ae });
  (i(
    ae,
    nt.intro.replace(/\s*\n\s*/g, "\x20"),
    "mbk-slab mbk-ngoc",
    312,
    425,
    583,
    88,
  ).classList.add("mbk-cuon"),
    i(ae, nt.skills, "mbk-vang", 312, 539));
  let ak = Y(ae, "mbk-thuat"),
    al = () => {
      let aZ = [];
      for (let b0 of ab.data.dongxiao) aZ.some((b1) => b1.grade === b0.grade) || aZ.push(b0);
      return aZ;
    },
    am = Pt(ae, {
      y: 160,
      h: 260,
      buoc: 38,
      veChu: (aZ) => {
        let b0 = ad.xiao,
          b1 = b0 && b0.id > 0 ? ab.data.xiaoById.get(b0.id) : null,
          b2 = ab.data.xiaoById.get(ac.shown);
        return {
          chu: aZ.name,
          mau:
            b1 && aZ.grade < b1.grade
              ? "#74cfc2"
              : b2 && aZ.grade === b2.grade
                ? "#73eebb"
                : "#145146",
        };
      },
      onChon: (aZ) => {
        let b0 = al()[aZ];
        if (b0) {
          let b1 = ad.xiao,
            b2 = b1 && b1.id > 0 ? ab.data.xiaoById.get(b1.id) : null;
          ((ac.shown = b2 && b2.grade === b0.grade ? b2.id : b0.id), ac.render(), aV());
        }
      },
    });
  i(ae, "Bậc", "mbk-vang-vien", 937, 440);
  let ao = k({
      khe: { x: 10, y: 10 },
      kieu: "x",
      chu: "",
      x: 987,
      y: 436,
      w: 17.5,
      h: 35,
      nhan: nt.prev,
      onBam: () => ac.prev.click(),
      vao: ae,
    }),
    ap = k({
      khe: { x: 10, y: 10 },
      kieu: "x",
      chu: "",
      x: 1114.5,
      y: 436,
      w: 17.5,
      h: 35,
      nhan: nt.next,
      onBam: () => ac.next.click(),
      vao: ae,
    });
  (ao.classList.remove("mk-nut", "mk-nut--x"),
    ap.classList.remove("mk-nut", "mk-nut--x"),
    ao.classList.add("mbk-mui", "mbk-mui-trai"),
    ap.classList.add("mbk-mui", "mbk-mui-phai"));
  let aq = r(q("div", "mbk-bac"), { x: 1019.5, y: 438.5, w: 80, h: 30 });
  ae.append(aq);
  let ar = xt(ae, {
      chu: ht(nt.show),
      x: 937,
      y: 487,
      kieu: "vang",
      ct: "dongxiao.dung",
      onDoi: () => ac.showCheck.box.click(),
    }),
    as = xt(ae, {
      chu: nt.use,
      x: 937,
      y: 527,
      kieu: "vang",
      ct: "dongxiao.dung",
      onDoi: () => ac.useCheck.box.click(),
    }),
    au = k({
      khe: { x: 10, y: 10 },
      kieu: "to",
      chu: nt.train,
      ct: "dongxiao.luyen",
      x: 937.5,
      y: 571,
      onBam: () => ac.actBtn.click(),
      vao: ae,
    }),
    av = (aZ) => aZ + 9,
    aw = (aZ) => aZ + 9,
    ax = st({
      ten: "mbk-xt-tang",
      nen: ["xt-tang-nen", av(300), aw(202), 662, 329],
      dong: [av(919), aw(170)],
      onDong: () => ac.train.panel.setOpen(!1),
    });
  (J(ax.g, "xt-tang-bang", av(318), aw(249), 622, 187),
    Mt(ax.g, "td-338", av(482), aw(187), 338, V.trainTitle));
  let ay = i(ax.g, "", "mbk-cam mbk-giua", av(336.5), aw(269), 72),
    az = r(q("div", "mbk-neo"), { x: av(342.5), y: aw(296) });
  (ax.g.append(az),
    V.trainLabels
      .split("\x0a")
      .map(ht)
      .forEach((aZ, b0) => i(ax.g, aZ, "mbk-ngoc", av(436.5), aw(270.5) + 40 * b0)));
  let aA = i(ax.g, "", "mbk-slab mbk-vang", av(556.5), aw(271.5), 360),
    aB = i(ax.g, "", "mbk-slab mbk-vang", av(556.5), aw(311.5), 360),
    aC = i(ax.g, "", "mbk-so", av(556.5), aw(353), 360);
  i(ax.g, V.trainHint, "mbk-gt mbk-xanh", av(569), aw(389));
  let aD = (aZ, b0, b1, b2) =>
    k({
      ct: b2 < 2 ? "dongxiao.luyen" : void 0,
      khe: { x: 10, y: 10 },
      kieu: b0,
      chu: aZ,
      x: av(b1),
      y: aw(446),
      onBam: () => ac.train.panel.body.querySelectorAll(".wp-btn2")[b2].click(),
      vao: ax.g,
    });
  (aD(V.train, "vang", 320, 0), aD(V.useAll, "to", 527, 1), aD(V.cancel, "to", 737, 2));
  let aE = (aZ) => aZ + 15,
    aF = (aZ) => aZ - 5,
    aG = st({
      ten: "mbk-xt-nang",
      nen: ["xt-nang-nen", aE(398), aF(106), 454, 550],
      dong: [aE(821), aF(75)],
      onDong: () => ac.upgrade.panel.setOpen(!1),
    });
  (J(aG.g, "xt-nang-bg", aE(418), aF(146), 414, 415),
    Mt(aG.g, "td-268", aE(491), aF(90), 268, V.upTitle));
  let aH = [146, 304].map((aZ) =>
    Tt(aG.g, { x: aE(423), y: aF(aZ + 5), w: 105, h: 105, cw: 137, ch: 132 }),
  );
  [
    [V.name, 153],
    [V.grade, 190],
    [V.level, 227],
  ].forEach(([aZ, b0]) => i(aG.g, ht(aZ), "mbk-ngoc", aE(553), aF(b0)));
  let aI = i(aG.g, "", "mbk-slab mbk-vang mbk-phai", aE(650), aF(154), 172),
    aJ = i(aG.g, "", "mbk-so mbk-phai", aE(650), aF(192.5), 172),
    aK = i(aG.g, "", "mbk-so mbk-phai", aE(650), aF(229), 172);
  (i(aG.g, V.after, "mbk-vang mbk-giua", aE(596), aF(311), 183),
    [
      [V.name, 348],
      [V.grade, 385],
    ].forEach(([aZ, b0]) => i(aG.g, ht(aZ), "mbk-ngoc", aE(553), aF(b0))));
  let aL = i(aG.g, "", "mbk-gt mbk-vang mbk-phai", aE(650), aF(348), 172),
    aM = i(aG.g, "", "mbk-so mbk-phai", aE(650), aF(387.5), 172);
  i(aG.g, ht(V.costTitle), "mbk-ngoc", aE(443), aF(446));
  let aN = i(aG.g, "", "mbk-gt mbk-phai", aE(611), aF(446), 186);
  i(aG.g, ht(V.copper), "mbk-ngoc", aE(443), aF(473));
  let aO = i(aG.g, "", "mbk-so mbk-phai", aE(611), aF(475.5), 186);
  (i(aG.g, ht(V.rateTitle), "mbk-ngoc", aE(443), aF(500)),
    i(aG.g, ht(V.luckTitle), "mbk-ngoc", aE(443), aF(527)));
  let aP = m({ x: aE(635), y: aF(509.5), w: 172, h: 8, vao: aG.g }),
    aQ = m({ x: aE(635), y: aF(536.5), w: 172, h: 8, chu: "so", vao: aG.g }),
    aR = k({
      khe: { x: 10, y: 10 },
      kieu: "to",
      chu: V.start,
      ct: "dongxiao.luyen",
      x: aE(420),
      y: aF(571),
      onBam: () => ac.upgrade.startBtn.click(),
      vao: aG.g,
    }),
    aS = k({
      khe: { x: 10, y: 10 },
      kieu: "to",
      chu: V.auto,
      ct: "dongxiao.luyen",
      x: aE(630),
      y: aF(571),
      onBam: () => ac.upgrade.autoBtn.click(),
      vao: aG.g,
    });
  function aT() {
    let aZ = ad.xiao && ad.xiao.id > 0 ? ab.data.xiaoById.get(ad.xiao.id) : null;
    if (!aZ || !ac.train.panel.open) return;
    let b0 = ad.count(U.xiaoStone);
    ((ay.textContent = V.stone),
      (aA.textContent = aZ.name),
      (aB.textContent = aZ.grade + V.duan),
      (aC.textContent = ad.xiao.progress + "/" + aZ.mastery),
      (az.textContent = ""),
      tt(
        az,
        {
          x: 0,
          y: 0,
          icon: ab.data.itemIcon(U.xiaoStone),
          count: b0,
          id: U.xiaoStone,
          tat: b0 <= 0,
        },
        ab.items,
      ));
  }
  function aU() {
    let aZ = ad.xiao,
      b0 = aZ && aZ.id > 0 ? ab.data.xiaoById.get(aZ.id) : null,
      b1 = b0 ? ab.data.xiaoById.get(b0.id + 1) : null;
    if (!b0 || !b1 || aZ.state !== M || !ac.upgrade.panel.open) return;
    ((aI.textContent = b0.name),
      (aJ.textContent = String(b0.grade)),
      (aK.textContent = aZ.progress + "/" + b0.mastery),
      (aL.textContent = b1.name),
      (aM.textContent = String(b0.grade + 1)),
      aH[0].fb.show(Q(b0.grade)),
      aH[1].fb.show(Q(b1.grade)));
    let b2 = ad.count(b0.goodsId) + ad.count(U.advanced);
    ((aN.textContent = (ab.data.itemName(b0.goodsId) || b0.goodsName) + "×" + b0.goodsCount),
      (aN.style.color = b2 >= b0.goodsCount ? "rgb(56, 255, 38)" : "rgb(255, 36, 36)"),
      (aO.textContent = String(b0.copper)),
      aP.datGiaTri(b0.successRate * 100, 10000),
      aQ.datGiaTri(Math.min(aZ.luck, b0.maxLucky), b0.maxLucky),
      aS.datChu(ac.upgrade.autoBtn.textContent),
      aR.datTat(ac.upgrade.startBtn.disabled));
  }
  for (let [aZ, b0, b1] of [
    [ac.train, ax, aT],
    [ac.upgrade, aG, aU],
  ]) {
    let b2 = aZ.panel;
    (b2.win.classList.add("mbk-an"),
      _(b2, "setOpen", (b3) => {
        b3 ? (b0.hien(), b1()) : b0.an();
      }),
      _(aZ, "render", b1));
  }
  function aV() {
    if (!aa.visible || aa.current !== "xiao" || !ab.data.ready) return;
    let b3 = ad.xiao,
      b4 = ab.data.xiaoById.get(ac.shown);
    if (!b4) return;
    af.fb.show(Q(b4.grade));
    let b5 = a0(b4.id);
    ah.forEach((b9) => {
      ((b9.nhan.textContent = ""), (b9.gt.textContent = ""));
    });
    let b6 = (b9, ba, bb) => {
      ((ah[b9].nhan.textContent = ba), (ah[b9].gt.textContent = bb));
    };
    (b6(0, ht(nt.name), b4.name),
      (ah[0].gt.style.width = "270px"),
      b6(2, ht(nt.grade), b4.grade + nt.duan),
      b6(3, ht(nt.level), b5 + "\x20" + nt.levelUnit.trim()),
      b6(4, nt.bonus, ""),
      Z(b4)
        .map(Vn)
        .slice(0, 5)
        .forEach((b9, ba) => b6([6, 7, 8, 9, 5][ba], b9.nhan, b9.gt)),
      (ai.textContent = String(b4.des || "").replace(/<br\s*\/?>/gi, "\x0a")),
      aj.datGiaTri(
        b3 && b3.id > 0 && ac.shown === b3.id
          ? b3.progress
          : b3 && b3.id > ac.shown
            ? b4.mastery
            : 0,
        b4.mastery,
      ));
    let b7 = al();
    am.dat(
      b7,
      Math.max(
        0,
        b7.findIndex((b9) => b9.grade === b4.grade),
      ),
    );
    let b8 = b3 && b3.id > 0 ? ab.data.xiaoById.get(b3.id) : null;
    ((ak.textContent = ""),
      b4.skills.forEach((b9, ba) => {
        let bb = ab.data.xiaoSkillById.get(b9),
          bc = !!b8 && b8.id >= ac.shown,
          bd = c({
            khe: { x: 10, y: 10 },
            x: 327 + 82 * ba,
            y: 573,
            hinh: R(bb ? bb.icon : 0),
            tat: !bc,
            vao: ak,
          }),
          be = ab.skills ? ab.skills() : null;
        be && be.bindTip && be.bindTip(bd.el, () => ({ skill: { id: b9, isLearn: bc ? 1 : 0 } }));
      }),
      (aq.textContent = ac.pageText.textContent.replace(/\(.*\)/, "").trim()),
      ao.datTat(ac.prev.disabled),
      ap.datTat(ac.next.disabled),
      ar.datBat(ac.showCheck.on),
      ar.datTat(ac.showCheck.box.disabled),
      as.datBat(ac.useCheck.on),
      as.datTat(ac.useCheck.box.disabled),
      au.datChu(ac.actBtn.textContent),
      au.datTat(ac.actBtn.disabled),
      au.classList.toggle("hidden", ac.actBtn.classList.contains("hidden")));
  }
  return {
    el: ae,
    ve: aV,
    bat(b3) {
      (ae.classList.toggle("hidden", !b3), b3 ? (af.fb.play(), aV()) : af.fb.stop());
    },
  };
}
function Se(a8, a9) {
  let aa = a9.win.tabs,
    ab = K.map((ao) => a9.view(ao));
  if (ab.some((ao) => !ao) || K.some((ao) => !aa.items.get(ao))) return !1;
  a8.addStyle("css/m/binh-khi.css");
  let ac = e({
    tieuDe: a4["人物属性"],
    x: 86,
    y: 51,
    w: 1108,
    h: 625,
    tieuDeW: 385,
    ten: "mbk-win",
    onDong: () => a9.panel.close(),
  });
  g({ x: 96, y: 132, w: 1088, h: 534, vao: ac.el });
  let ad = q("div", "mbk-i mbk-i-nen");
  (r(ad, { x: 293, y: 141, w: 880, h: 516 }), ac.el.append(ad));
  let ae = () => a9.win.visible && aa.tab === "weapon",
    af = () => (aa.active && aa.active.tab === "weapon" ? aa.active.key : ""),
    ag = {};
  K.forEach((ao, ap) => {
    let aq = {
      pages: { [ao]: ab[ap].m.page },
      get visible() {
        return ae();
      },
      get current() {
        return af();
      },
    };
    ag[ao] = { anqi: tn, bow: nn, xiao: on, nguhanh: en }[ao]({ win: aq, env: ab[ap].m.env }, ac);
  });
  let ah = r(q("div", "mbk-the"), { x: 0, y: 0, w: 0, h: 0 });
  ac.el.append(ah);
  let ai = () => K.filter((ao) => !aa.items.get(ao).button.classList.contains("hidden")),
    aj = "";
  function ak() {
    ah.textContent = "";
    let ao = ai(),
      ap = f({
        ds: ao.map((ar) => I[ar]),
        x: 104,
        y: 142,
        kieu: "trai",
        vao: ah,
        chon: Math.max(0, ao.indexOf(af())),
        onChon: (ar) => {
          (aa.items.get(ao[ar]).button.click(), ap.datChon(Math.max(0, ao.indexOf(af()))));
        },
      }),
      aq = f({
        ds: [I.char, I.weapon],
        x: 459.5,
        y: 84,
        kieu: "ngang",
        vao: ah,
        chon: 1,
        onChon: (ar) => {
          ar === 0 ? aa.selectTab("char") : aq.datChon(1);
        },
      });
  }
  function al() {
    let ao = ae() && af() !== "";
    if ((a9.win.root.classList.toggle("mbk-an", ao), ao)) {
      let ap = af() + "|" + ai().join();
      if ((ac.mo || ac.hien(), ap !== aj)) {
        ((aj = ap), ak());
        for (let aq of K) ag[aq].bat(aq === af());
      }
    } else {
      if (ac.mo) {
        ((aj = ""), ac.an());
        for (let ar of K) ag[ar].bat(!1);
      }
    }
  }
  let am = () => {
    ac.mo && ag[af()] && ag[af()].ve();
  };
  return (
    K.forEach((ao, ap) => {
      (_(ab[ap].m.page, "onStore", am), _(ab[ap].m.page, "render", am));
    }),
    new MutationObserver(al).observe(a9.win.root, {
      attributes: !0,
      attributeFilter: ["class"],
      subtree: !0,
    }),
    al(),
    !0
  );
}
function Oe(a8) {
  let a9 = {};
  a8.bus.emit("weapon:m-noi", a9);
  let aa = {};
  if ((a8.bus.emit("attr:m-noi", aa), !a9.win || !aa.panel)) return;
  a8.addStyle("css/m/binh-khi.css");
  let { win: ab, env: ac } = a9,
    ad = ab.light.bind(ab);
  ab.light = () => {
    let ao = ab.weaponTab ? [...ab.weaponTab.parentNode.children] : [],
      ap = ao.map((aq) => aq.classList.contains("is-down"));
    (ad(), (ab.lit = !1), ao.forEach((aq, ar) => aq.classList.toggle("is-down", ap[ar])));
  };
  let ae = e({
    tieuDe: a4["人物属性"],
    x: 86,
    y: 51,
    w: 1108,
    h: 625,
    tieuDeW: 385,
    ten: "mbk-win",
    onDong: () => aa.panel.close(),
  });
  g({ x: 96, y: 132, w: 1088, h: 534, vao: ae.el });
  let af = q("div", "mbk-i mbk-i-nen");
  (r(af, { x: 293, y: 141, w: 880, h: 516 }), ae.el.append(af));
  let ag = Gn();
  for (let ao of ["ask", "answer"]) ac.confirm[ao] = ag[ao];
  Object.defineProperty(ac.confirm, "visible", { get: () => ag.visible });
  for (let ap of ["message", "okButton", "cancelButton"])
    Object.defineProperty(ac.confirm, ap, { get: () => ag[ap] });
  let ah = { anqi: tn(a9, ae), bow: nn(a9, ae), xiao: on(a9, ae), nguhanh: en(a9, ae) },
    ai = r(q("div", "mbk-the"), { x: 0, y: 0, w: 0, h: 0 });
  ae.el.append(ai);
  let aj = [];
  function ak() {
    ((ai.textContent = ""),
      (aj = K.filter((av) => !ab.menuButtons[av].classList.contains("hidden"))));
    let aq = f({
        ds: aj.map((av) => I[av]),
        x: 104,
        y: 142,
        kieu: "trai",
        vao: ai,
        chon: Math.max(0, aj.indexOf(ab.current)),
        onChon: (av) => {
          (ab.select(aj[av]), aq.datChon(Math.max(0, aj.indexOf(ab.current))));
        },
      }),
      ar = [...ab.weaponTab.parentNode.children].filter((av) => !av.classList.contains("hidden")),
      as = ar.indexOf(ab.weaponTab),
      au = f({
        ds: ar.map((av) => (av.textContent || "").trim()),
        x: ar.length > 2 ? 369 : 459.5,
        y: 84,
        kieu: "ngang",
        vao: ai,
        chon: as,
        onChon: (av) => {
          (av !== as && ar[av].click(), au.datChon(as));
        },
      });
  }
  function al() {
    let aq = ab.visible && aa.panel.visible;
    if ((ab.frame.classList.toggle("mbk-an", aq), aq)) {
      (ae.mo || ae.hien(), ak());
      for (let ar of K) ah[ar].bat(ar === ab.current);
    } else {
      if (ae.mo) {
        ae.an();
        for (let as of K) ah[as].bat(!1);
        ag.answer(!1);
      }
    }
  }
  let am = a6(() => {
    ae.mo && ah[ab.current] && ah[ab.current].ve();
  });
  (_(ab, "sync", al),
    _(ab, "onStore", (aq) => {
      ((aq === "features" || aq === "attr" || aq === "reset") && ae.mo && ak(), am());
    }),
    _(ab, "render", am),
    al());
}
export { Oe as dung, Se as dungXem };
