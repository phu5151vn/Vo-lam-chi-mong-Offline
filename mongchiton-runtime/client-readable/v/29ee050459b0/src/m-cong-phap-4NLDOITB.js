import { c, f as d } from "./chunk-6W54ZZM5.js";
import {
  A as e,
  C as f,
  D as g,
  F as h,
  G as i,
  I as m,
  Y as n,
  n as p,
  r as q,
  s as r,
  t as s,
  v as t,
  w as u,
  z as v,
} from "./chunk-UM5DAVOV.js";
import { d as w, f as y } from "./chunk-D3OASEAN.js";
import {
  E as A,
  Ea as B,
  Fa as C,
  G as D,
  Ga as E,
  Ha as F,
  J as G,
  Ma as H,
  Na as I,
  P as L,
  Q as M,
  R as N,
  S as O,
  Sa as P,
  Ta as Q,
  Ua as S,
  Va as T,
  Wa as U,
  _ as V,
  da as W,
  ea as Y,
  ka as Z,
  pa as a0,
  qa as a1,
  ya as a2,
} from "./chunk-IIAFS7UF.js";
import { e as a3, f as a4 } from "./chunk-NDB5GIWL.js";
import "./chunk-3P34ON5Y.js";
import "./chunk-4STKYQAT.js";
import "./chunk-FFIQRTQH.js";
import { a as a5 } from "./chunk-7VKXULTS.js";
import "./chunk-G4B32ENP.js";
import "./chunk-ZSJPWQZ5.js";
import "./chunk-UHNAHVYH.js";
import "./chunk-KWP3NJEU.js";
import { m as a6 } from "./chunk-PI46AC43.js";
import { d as a7, f as a8, i as a9 } from "./chunk-77CHULEZ.js";
import "./chunk-NOBUJN2N.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import "./chunk-6S6PL2M7.js";
import "./chunk-QFW2SN56.js";
import { e as aa, f as ab, i as ac } from "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-5LYL4IQS.js";
import "./chunk-WOT6VMZA.js";
function z(ad, af, ag) {
  let ah = ad[af].bind(ad);
  ad[af] = (...ai) => {
    let aj = ah(...ai);
    return (ag(...ai), aj);
  };
}
function x(ad, af, ag, ah, ai, aj) {
  let ak = r(q("div", "mkf-i mkf-i-" + af), { x: ag, y: ah, w: ai, h: aj });
  return (ad.append(ak), ak);
}
function o(ad, af, ag, ah, ai, aj, ak) {
  let al = r(q("div", "mkf-t " + (ag || ""), af), { x: ah, y: ai, w: aj, h: ak });
  return (ad.append(al), al);
}
function j(ad, af, ag, ah, ai, aj) {
  return o(ad, "", "mkf-slab " + (af || ""), ag, ah, ai, aj);
}
function Ce(ad, af, ag, ah, ai, aj) {
  let ak = d({ x: ag, y: ah, w: ai, h: aj, veDong: () => {}, vao: ad }),
    al = q("div", "mkf-slab mkf-doan-cuon " + (af || ""));
  return (
    ak.vs.content.append(al),
    typeof ResizeObserver == "function" &&
      new ResizeObserver(() => ak.vs.update(al.offsetHeight || 0, !0)).observe(al),
    al
  );
}
function nt(ad, af, ag) {
  (ad.classList.add("mkf-dong"),
    ad.append(q("span", "mkf-dong-tich"), q("span", "mkf-dong-ten", af)),
    (ad.dataset.so = String(ag)));
}
function jt(ad, af, ag) {
  let ah = !1,
    ai = () => {},
    aj = (ao) => {
      ah || ((ah = !0), ai(), ak.huy(), af(ao));
    },
    ak = e({
      tieuDe: "",
      x: 318,
      y: 249,
      w: 598,
      h: 302,
      hoaVan: !1,
      ten: "mkf-hoi",
      onDong: () => aj(!1),
    });
  ((ak.el.dataset.stack = "modal"),
    (ak.el.style.zIndex = "54"),
    ak.el.insertBefore(q("div", "mk-che"), ak.el.firstChild),
    x(ak.el, "hoi-nen", 314.25, 243.25, 605.5, 313.5));
  let [al, ...am] = ad
    .map((ao) => (typeof ao == "string" ? ao : ao.text))
    .filter((ao) => ao.trim() !== "");
  j(ak.el, "mkf-do", 344, 288, 546, 25).textContent = al;
  let an = j(ak.el, "mkf-vang", 338, 323, 558, 125);
  ((an.style.whiteSpace = "pre-line"),
    (an.textContent = am.join("\x0a")),
    ak.them(
      i({
        kieu: "to",
        chu: (ag && ag[0]) || "Xác Nhận",
        x: 412,
        y: 458,
        w: 200,
        onBam: () => aj(!0),
      }),
    ),
    ak.them(
      i({
        kieu: "to",
        chu: (ag && ag[1]) || "Hủy Bỏ",
        x: 622,
        y: 458,
        w: 200,
        onBam: () => aj(!1),
      }),
    ),
    (ai = ab(aa(), () => aj(!1))),
    ak.hien());
}
var Mn = [332, 485, 565, 645, 725],
  dn = 577,
  Te = [
    ["atk", "attack"],
    ["def", "defence"],
    ["mp", "mp"],
    ["hp", "hp"],
    ["pp", "sp"],
    ["crit", "crit"],
    ["dodge", "dodge"],
  ],
  lo = (ad) => G[ad].replace(/:\s*\+$/, "");
function we(ad, af, ag, ah = !1) {
  let ai = r(q("div", "mkf-g"), { x: 0, y: 0, w: 0, h: 0 });
  (af.el.append(ai), x(ai, "gl-nen", 300, 144.5, 862, 503));
  let aj = r(q("div", "mkf-kep"), { x: 311, y: 162, w: 208, h: 208 }),
    ak = r(q("div", "mkf-giu"), { x: 104 - 111.5, y: 104 - 109.5, w: 0, h: 0 });
  (ak.append(ag.movie.img),
    aj.append(ak),
    ai.append(aj),
    o(ai, G.propTitle.trim().replace(/:$/, ""), "mkf-ngoc mkf-giua", 648, 145, 148));
  let al = Te.map((aD, aE) => {
    let aF = aE % 2 ? 729 : 549,
      aG = 176.5 + 28 * (aE >> 1);
    return [
      o(ai, "", "mkf-ngoc", aF, aG, 100, 27),
      o(ai, "", "mkf-vang mkf-giua mkf-so", aF + 72, aG + 2.5, 100, 22),
    ];
  });
  o(ai, G.skillTitle.trim().replace(/:$/, ""), "mkf-ngoc mkf-giua", 640, 264, 158);
  let am = [G.party, G.gangster, G.other].map(
    (aD, aE) => (
      o(ai, aD, "mkf-xanh mkf-gach", 549, 295.5 + 28 * aE, 260),
      o(ai, "", "mkf-vang mkf-phai", 689, 295.5 + 28 * aE, 200, 27)
    ),
  );
  o(
    ai,
    ag.root.querySelector(".kf-gl-name-title").textContent,
    "mkf-cam mkf-gach",
    312,
    390,
    300,
    25,
  );
  let an = j(ai, "mkf-ngoc", 312, 415, 577, 100);
  ((an.style.textAlign = "left"),
    (an.textContent = ag.root.querySelector(".kf-gl-intro").textContent),
    o(ai, "Tổ hợp kỹ năng", "mkf-vang", 312, 539, 150));
  let ao = o(ai, G.special, "mkf-xanh mkf-gach", 464, 539, 140);
  (ao.style.setProperty("pointer-events", "auto", "important"),
    a7(ao, ag.root.querySelector(".kf-gl-combo-link").dataset.vlTitle));
  let ap = o(ai, "Đặt vào phím tắt, khi dùng + thêm uy lực", "mkf-cam", 612, 539, 290);
  ((ap.dataset.vlTap = "1"), a8(ap), a7(ap, ap.textContent));
  let aq = Mn.slice(1).map(
      (aD) => (
        x(ai, "gl-o", aD - 1.5, dn - 1.5, 63, 63),
        o(ai, "+", "mkf-cong", aD, dn + 15, 60, 32)
      ),
    ),
    ar = ag.root.querySelector(".kf-gl-slots");
  (r(ar, { x: 0, y: 0 }),
    ar.classList.add("mkf-gl-host"),
    ag.mixButtons.forEach((aD, aE) => {
      (r(aD.node, { x: Mn[aE + 1], y: dn, w: 60, h: 60 }), (aD.node.dataset.vlTap = "1"));
    }),
    r(ag.mainIcon, { x: Mn[0] + 2, y: dn + 2, w: 56, h: 56 }),
    ai.append(ar));
  let as = d({
      x: 920,
      y: 160,
      w: 235,
      h: 291,
      dongCao: 33,
      khe: 10,
      kieu: "tron",
      vao: ai,
      ds: Array.from({ length: 18 }, (aD, aE) => aE + 1),
      veDong: (aD, aE, aF) => nt(aF, "Thức " + aD, aD),
      onChon: (aD) => {
        ag.api.readOnly || ((ag.follow = !1), (ag.view = aD), ag.render());
      },
    }),
    at = o(ai, "", "mkf-giua mkf-ten-thuc", 925, 465, 225, 80),
    au = i({
      kieu: "to",
      ct: ag.learnBtn.dataset.ct,
      chu: ag.learnBtn.textContent,
      x: 937.5,
      y: 561,
      khe: { y: 5 },
      vao: ai,
      onBam: () => ag.learnBtn.click(),
    }),
    av = () => {
      let aD = ag.rows.find((aF) => aF.show === ag.view);
      if (!aD) return;
      (as.rows.forEach((aF, aG) => {
        (aF.classList.toggle("is-xong", aG + 1 <= ag.st.grade),
          aF.classList.toggle("is-chon", aG + 1 === ag.view));
      }),
        as.cuonToi(ag.view - 1));
      let aE = Te.map(([aF, aG]) => [lo(aF), aD[aG]])
        .filter((aF) => aF[1])
        .slice(0, 6);
      (al.forEach(([aF, aG], aH) => {
        ((aF.textContent = aE[aH] ? aE[aH][0] : ""),
          (aG.textContent = aE[aH] ? "+" + aE[aH][1] : ""));
      }),
        am.forEach((aF, aG) => {
          aF.textContent = "";
          let aH = q("span", "mkf-so", "+" + aD.skillGrade);
          (aF.append(aH, q("span", "mkf-tang", "\x20" + G.layer)), (aF.dataset.i = String(aG)));
        }),
        (at.textContent = ag.level.textContent),
        au.datChu(ag.learnBtn.textContent),
        au.datTat(ag.learnBtn.disabled),
        au.classList.toggle("hidden", ag.learnBtn.classList.contains("hidden")),
        aq.forEach((aF, aG) =>
          aF.classList.toggle("hidden", !(aG < ag.st.unlock && !ag.st.mix[aG])),
        ));
    };
  if ((z(ag, "render", av), ah))
    return {
      g: ai,
      ve: av,
      datDs: () => as.datDs(Array.from({ length: 18 }, (aD, aE) => aE + 1)),
      dongChon: () => {},
    };
  let aw = e({
    tieuDe: "Chọn võ học",
    x: 239,
    y: 247,
    w: 651,
    h: 255,
    tieuDeW: 300,
    ten: "mkf-chon",
  });
  x(aw.el, "chon-nen", 256.5, 290, 615, 194.5);
  let ax = -1,
    ay = ag.data.special.mixSkills,
    az = Array.from({ length: 16 }, (aD, aE) => {
      let aF = ay[aE] || 0,
        aG = c({
          x: 289 + 70 * (aE % 8),
          y: 322 + 70 * (aE >> 3),
          khe: 10,
          vao: aw.el,
          onBam: () => {
            if (aF && ax >= 0) {
              let aI = ax;
              (aw.dong(), ag.placeMix(aI, aF));
            }
          },
        }),
        aH = q("div", "mkf-chon-so mkf-inter");
      return (
        aG.el.append(aH),
        (aG.el.dataset.ct = "kungfu.gl18.ghep"),
        aF &&
          ag.api.skillTip &&
          ag.api.skillTip(aG.el, () => ({ skill: { id: aF, isLearn: aA(aF) ? 1 : 0 } })),
        { id: aF, o: aG, cap: aH }
      );
    }),
    aA = (aD) => (ad.game && ad.game.skillBar ? ad.game.skillBar.known(aD) : null),
    aB = (aD) => {
      ax = aD;
      for (let aE of az) {
        let aF = aE.id ? aA(aE.id) : null;
        (aE.o.datDo({
          hinh: aE.id ? a4(ag.skillInfo(aE.id).icon) : "",
          tat: !!aE.id && !aF,
          nhan: aE.id ? ag.skillInfo(aE.id).name : "",
        }),
          (aE.cap.textContent = aF ? String(aF.level) : ""));
      }
      aw.hien();
    },
    aC = ag.clickMix.bind(ag);
  return (
    (ag.clickMix = (aD) => {
      if (ag.mixOpen(aD) && !ag.armed() && !ag.st.mix[aD]) {
        aB(aD);
        return;
      }
      aC(aD);
    }),
    {
      g: ai,
      ve: av,
      datDs: () => as.datDs(Array.from({ length: 18 }, (aD, aE) => aE + 1)),
      dongChon: () => aw.an(),
    }
  );
}
var ro = (ad) =>
  ad
    .replace(/\s*\([^)]*\)\s*$/, "")
    .replace(/ Kiếm Phổ$/, " Phổ")
    .replace(/^Lục Mạch (?=Hợp Nhất)/, "");
function Le(ad, af) {
  let ag = r(q("div", "mkf-g mkf-g-lm"), { x: 0, y: 0, w: 0, h: 0 });
  (ad.append(ag), x(ag, "dck-nen", 292, 142, 880, 514), x(ag, "ds-nen", 915, 155, 245, 489));
  let ah = Math.max(24, Math.ceil(p().hit * 0.76)),
    ai = 486 - 4 * ah,
    aj = Math.max(60, ai - 6 - 156),
    ak = r(q("img", "mkf-lm-hinh"), { x: 312, y: 156, w: Math.round(aj * 0.8), h: aj });
  ((ak.alt = ""), (ak.draggable = !1), ag.append(ak));
  let al = "",
    am = d({
      x: 312,
      y: ai,
      w: 158,
      h: 4 * ah,
      dongCao: ah,
      kieu: "tron",
      vao: ag,
      ds: [],
      veDong: (aB, aC, aD) => {
        (aD.classList.add("mkf-ttk-dong", "mkf-lm-dong"),
          aD.classList.toggle("is-on", aB.on && !aB.tat),
          aD.classList.toggle("is-khoa", aB.tat),
          (aD.textContent = ro(aB.text)),
          (aD.style.lineHeight = ah + "px"),
          a7(aD, aB.text + (aB.tat ? L.tat : "") + "\x0a" + aB.tip),
          (aD.dataset.vlTap = "1"),
          a8(aD));
      },
    }),
    an = o(ag, "", "mkf-vang mkf-lm-ten", 470, 160, 200, 27);
  o(ag, L.total, "mkf-vang", 690, 160, 200, 27);
  let ao = (aB) =>
      Array.from({ length: 5 }, (aC, aD) => o(ag, "", "mkf-ngoc", aB, 192 + 28 * aD, 200, 27)),
    ap = ao(470),
    aq = ao(690);
  ag.append(r(q("div", "mkf-lm-thanh"), { x: 458, y: 377, w: 288, h: 30 }));
  let ar = i({
      kieu: "nho",
      chu: "Tầng trước",
      x: 470,
      y: 335,
      w: 110,
      khe: { x: 5 },
      vao: ag,
      onBam: () => af.prevBtn.click(),
    }),
    as = o(ag, "", "mkf-ngoc mkf-giua", 458, 379, 288, 27),
    at = i({
      kieu: "nho",
      chu: "Tầng sau",
      x: 636,
      y: 335,
      w: 110,
      khe: { x: 5 },
      vao: ag,
      onBam: () => af.nextBtn.click(),
    });
  o(ag, L.intro, "mkf-toi", 540, 410, 340, 27);
  let au = Ce(ag, "mkf-xanh", 540, 437, 350, 50);
  o(ag, L.skills, "mkf-toi", 312, 492, 400, 27);
  let av = [],
    aw = () => {
      let aB = af.table;
      !aB ||
        av.length === aB.skills.length ||
        (av.forEach((aC) => aC.o.el.remove()),
        (av = aB.skills.map((aC, aD) => {
          let aE = c({
            x: 312 + aD * 75 + (aD === aB.skills.length - 1 ? 20 : 0),
            y: 525,
            co: 60,
            vao: ag,
          });
          return ((aE.el.dataset.vlTap = "1"), a8(aE.el), { o: aE, e: aE.el });
        })));
    },
    ax = i({
      kieu: "to",
      ct: af.learnBtn.dataset.ct,
      chu: af.learnBtn.textContent,
      x: 937.5,
      y: 569,
      khe: { y: 5 },
      vao: ag,
      onBam: () => af.learnBtn.click(),
    });
  ax.classList.add("mkf-lm-luyen");
  let ay = d({
      x: 920,
      y: 160,
      w: 235,
      h: 404,
      dongCao: Math.max(33, ah),
      khe: Math.max(0, Math.min(10, Math.floor((404 - 6 * Math.max(33, ah)) / 5))),
      kieu: "tron",
      vao: ag,
      ds: [],
      veDong: (aB, aC, aD) => nt(aD, aB.ten, aC + 1),
      onChon: (aB) => af.pickSword(aB.id),
    }),
    az = () => {
      let aB = af.table;
      ay.datDs(aB ? aB.swords.map((aC) => ({ id: aC.id, ten: aC.short || aC.name })) : []);
    },
    aA = () => {
      let aB = af.table;
      if (!aB) return;
      (ay.rows.length !== aB.swords.length && az(), aw());
      let aC = af.st.grade;
      (ay.rows.forEach((aF, aG) => {
        (aF.classList.toggle("is-xong", aC >= (aG + 1) * 3),
          aF.classList.toggle("is-chon", !af.none && aG + 1 === af.sword),
          a7(aF, af.swordBtns[aG] ? a9(af.swordBtns[aG]) : ""));
      }),
        (ak.src = af.pose.src),
        (an.textContent = af.title.textContent));
      let aD = aB.swords[af.sword - 1].tiers[af.tier - 1];
      (["attack", "defence", "hp", "crit", "dodge"].forEach((aF, aG) => {
        ap[aG].textContent = L.attr[aG] + (af.none ? 0 : aD[aF]);
      }),
        O(aB, af.totalGrade).forEach((aF, aG) => {
          aq[aG].textContent = L.attr[aG] + aF;
        }),
        (as.textContent = af.tierText.textContent),
        ar.datTat(af.prevBtn.disabled),
        at.datTat(af.nextBtn.disabled),
        (au.textContent = aB.intro),
        aB.skills.forEach((aF, aG) => {
          let aH = av[aG];
          (aH.o.datDo({ hinh: a4(aF.icon), tat: aC < aF.grade, nhan: aF.name }),
            a7(aH.e, af.skillSlots[aG] ? a9(af.skillSlots[aG].node) : aF.name));
        }));
      let aE = JSON.stringify(af.dacLines);
      (aE !== al && ((al = aE), am.datDs(af.dacLines, !0)),
        ax.datChu(af.learnBtn.textContent),
        ax.datTat(af.learnBtn.disabled),
        ax.classList.toggle("hidden", af.learnBtn.classList.contains("hidden")));
    };
  return (z(af, "render", aA), { g: ag, ve: aA, datDs: az });
}
var mo = 21106;
function Be(ad, af, ag, ah) {
  let ai = af.g,
    aj = c({ x: 852, y: 525, co: 60, vao: ai });
  ((aj.el.dataset.kta = "1"),
    (aj.el.dataset.vlTap = "1"),
    (aj.el.dataset.ct = M),
    aj.el.classList.add("hidden"),
    a8(aj.el),
    ag.api.skillTip && ag.api.skillTip(aj.el, () => ({ skill: { id: N, isLearn: 1 } })));
  let ak = () => Array.from(ai.querySelectorAll(":scope > .mk-o:not([data-kta])")),
    al = (am) => {
      let an = ah ? null : ad.game.skillBar;
      if (am && an && an.known(am) && an.bar && !an.known(am).slot) {
        let ao = an.bar.findIndex((ap) => !ap);
        ao >= 0 && an.place(am, ao + 1);
      }
    };
  (ai.addEventListener("click", (am) => {
    let an = am.target && am.target.closest ? am.target.closest(".mk-o") : null;
    if (!an || an.parentElement !== ai) return;
    if (an === aj.el) {
      al(N);
      return;
    }
    let ao = ag.table && ag.table.skills[ak().indexOf(an)];
    al(ao ? ao.id : 0);
  }),
    z(ag, "render", () => {
      ak().forEach((an) => {
        an.dataset.ct = M;
      });
      let am = ag.ktaOn;
      (aj.el.classList.toggle("hidden", !am),
        am && !aj.coDo && aj.datDo({ hinh: a4(mo), nhan: "Kiếm Thể Ấn" }));
    }));
}
var be = [
    ["Tấn công", "atk"],
    ["Phòng thủ", "def"],
    ["Sinh lực", "hp"],
    ["Nội lực", "mp"],
    ["Thể lực", "sp"],
  ],
  De = (ad) => Array.from({ length: ad }, (af, ag) => ({ id: ag + 1 }));
function Se(ad, af) {
  let ag = r(q("div", "mkf-g mkf-g-th"), { x: 0, y: 0, w: 0, h: 0 });
  (ad.el.append(ag), x(ag, "dck-nen", 292, 142, 880, 514), x(ag, "ds-nen", 915, 155, 245, 489));
  let ah = r(q("div", "mkf-kep mkf-kep-c"), { x: 304, y: 154, w: 596, h: 206 });
  (ah.append(af.pose), ag.append(ah));
  let ai = o(ag, "", "mkf-th-ten mkf-giua", 450, 330, 300, 27),
    aj = o(ag, "", "mkf-ttk-dong", 312, 160, 400, 27);
  ((aj.dataset.vlTap = "1"), a8(aj), o(ag, V.gainTitle, "mkf-giua mkf-toi", 491, 379, 219, 27));
  let ak = r(q("div", "mkf-dck-hang"), { x: 312, y: 421, w: 584, h: 27 });
  ag.append(ak);
  let al = be.map(([aq]) => {
      let ar = q("span", "mkf-dck-cap"),
        as = q("span", "mkf-vang");
      return (ar.append(q("span", "mkf-ngoc", aq), as), ak.append(ar), as);
    }),
    am = j(ag, "mkf-cam", 312, 465, 580, 120),
    an = i({
      kieu: "to",
      ct: af.learnBtn.dataset.ct,
      chu: af.learnBtn.textContent,
      x: 937.5,
      y: 569,
      khe: { y: 5 },
      vao: ag,
      onBam: () => af.learnBtn.click(),
    }),
    ao = d({
      x: 920,
      y: 160,
      w: 235,
      h: 404,
      dongCao: 33,
      khe: 10,
      kieu: "tron",
      vao: ag,
      ds: De(af.max),
      veDong: (aq, ar, as) => nt(as, "Thức " + (ar + 1), ar + 1),
      onChon: (aq, ar) => af.goto(ar + 1),
    }),
    ap = () => {
      let aq = af.st,
        ar = af.api.readOnly ? Math.max(aq.grade, 1) : aq.view;
      (ao.rows.forEach((as, at) => {
        (as.classList.toggle("is-xong", at + 1 <= aq.grade),
          as.classList.toggle("is-chon", at + 1 === ar));
      }),
        (ai.textContent = aq.name),
        (aj.textContent = af.dinhLine.textContent),
        aj.classList.toggle("is-on", af.dinhLine.classList.contains("is-on")),
        a7(aj, a9(af.dinhLine) || aj.textContent),
        be.forEach(([, as], at) => (al[at].textContent = "+" + (aq[as] | 0))),
        (am.textContent = aq.desc),
        an.datChu(af.learnBtn.textContent),
        an.datTat(af.learnBtn.disabled),
        an.classList.toggle("hidden", af.learnBtn.classList.contains("hidden")));
    };
  return (z(af, "render", ap), { g: ag, ve: ap, datDs: () => ao.datDs(De(af.max)) });
}
function Ne(ad, af) {
  let ag = af(ad, "th"),
    ah = ad.learn,
    ai = i({
      kieu: "to",
      chu: V.buy,
      x: 431,
      y: 541,
      w: 120,
      h: 50,
      khe: { x: 5 },
      vao: ag,
      onBam: () => ad.buyBtn.click(),
    }),
    aj = m({
      chu: V.useUp,
      x: 570,
      y: 548,
      khe: { y: 10 },
      vao: ag,
      onDoi: () => ad.useUp.click(),
    });
  (aj.el.classList.add("mkf-th-tick"), (aj.el.dataset.vlTap = "1"), a7(aj.el, V.useUpTip));
  let ak = () => {
    (aj.datBat(ad.useUp.checked),
      aj.datTat(ad.useUp.disabled),
      ai.datTat(!ad.info),
      ai.classList.toggle("hidden", ad.buyBtn.classList.contains("hidden")));
  };
  (z(ah, "show", ak), z(ah, "open", ak), z(ad, "syncTick", ak));
}
function Ae(ad, af, ag, ah) {
  let ai = r(q("div", "mkf-g mkf-g-tuha"), { x: 0, y: 0, w: 0, h: 0 });
  (af.el.append(ai),
    x(ai, "dg-nen", 288.5, 139.25, 886, 519.5),
    x(ai, "ds-nen", 915, 155, 245, 489),
    x(ai, "dg-nhan", 302, 152, 230, 230));
  let aj = r(q("div", "mkf-kep"), { x: 306, y: 156, w: 222, h: 222 }),
    ak = r(q("div", "mkf-giu"), { x: 1, y: -10, w: 0, h: 0 });
  (ak.append(ag.figure.node, ag.movie.img),
    aj.append(ak),
    ai.append(aj),
    m({
      chu: ag.auraBox.textContent || "Hiển thị ngoài",
      x: 350,
      y: 343,
      khe: { y: 10 },
      vao: ai,
      tat: !0,
    }).el.classList.add("mkf-aura"),
    x(ai, "dg-stat", 302, 383, 230, 170),
    o(ai, "Thuộc tính tăng hiện tại", "mkf-ngoc mkf-giua", 312, 381, 210, 27));
  let al = ["Tấn công", "Phòng thủ", "Nội lực", "Thể lực", "Sinh lực"].map(
    (aw, ax) => (
      o(ai, aw, "mkf-ngoc", 312, 413.5 + 28 * ax, 90, 27),
      o(ai, "", "mkf-vang mkf-giua mkf-so", 407, 416 + 28 * ax, 115, 22)
    ),
  );
  (x(ai, "dg-info", 542, 152, 360, 497),
    o(ai, "Tử Hà Công", "mkf-cam mkf-giua", 645, 157, 155, 27));
  let am = j(ai, "mkf-xanh", 552, 189, 340, 145);
  am.style.textAlign = "left";
  let an = [ag.dinh, ag.cuc, ag.noiCong, ag.thanCong, ag.nhamThu].map((aw, ax) => {
      let ay = o(ai, "", "mkf-ttk-dong", 552, 340 + 28 * ax, 340, 27);
      return ((ay.dataset.vlTap = "1"), a8(ay), [aw, ay]);
    }),
    ao = o(ai, "", "mkf-cam", 552, 482, 340, 27),
    ap = j(ai, "mkf-vang", 552, 510, 340, 100),
    aq = r(q("div", "mkf-icon mkf-stp-kn mkf-tuha-vnd"), { x: 310, y: 560, w: 64, h: 64 });
  ((aq.style.backgroundImage = 'url("' + a4(Y) + "\x22)"),
    (aq.style.backgroundSize = "100% 100%"),
    (aq.dataset.vlTap = "1"),
    (aq.dataset.ct = "kungfu.tuha.vuotngandam"),
    a8(aq),
    ai.append(aq),
    aq.addEventListener("click", () => {
      let aw = ah ? null : ad.game.skillBar;
      if (aw && aw.known(W) && aw.bar && !aw.known(W).slot) {
        let ax = aw.bar.findIndex((ay) => !ay);
        ax >= 0 && aw.place(W, ax + 1);
      }
    }));
  let ar = o(ai, ag.vndName.textContent, "mkf-xanh", 382, 578, 140, 27);
  ((ap.style.whiteSpace = "pre-line"), (ap.style.textAlign = "left"));
  let as = i({
      kieu: "to",
      ct: ag.learnBtn.dataset.ct,
      chu: ag.learnBtn.textContent,
      x: 937.5,
      y: 569,
      khe: { y: 5 },
      vao: ai,
      onBam: () => ag.learnBtn.click(),
    }),
    at = () => (ag.table() ? ag.table().rows : []),
    au = d({
      x: 920,
      y: 160,
      w: 235,
      h: 404,
      dongCao: 33,
      khe: 10,
      kieu: "tron",
      vao: ai,
      ds: at(),
      veDong: (aw, ax, ay) => nt(ay, aw.name.split(":")[0], ax + 1),
      onChon: (aw) => ag.select(aw.id, !0),
    }),
    av = () => {
      let aw = ag.table();
      if (!aw) return;
      (au.rows.length !== aw.rows.length && au.datDs(aw.rows),
        au.rows.forEach((az, aA) => {
          (az.classList.toggle("is-xong", aA + 1 <= ag.st.grade),
            az.classList.toggle("is-chon", aA + 1 === ag.selected));
        }),
        ag.gain.textContent.split("\x0a").forEach((az, aA) => {
          al[aA] && (al[aA].textContent = az.replace(/^[^:]*:\s*/, "+"));
        }),
        (am.textContent = aw.intro));
      for (let [az, aA] of an)
        ((aA.textContent =
          az === ag.thanCong ? az.textContent.replace(/^Bí Kíp /, "") : az.textContent),
          aA.classList.toggle("hidden", az.classList.contains("hidden")),
          aA.classList.toggle("is-on", az.classList.contains("kf-green")),
          a7(aA, a9(az) || aA.textContent));
      let ax = aw.rows[ag.selected - 1];
      if (ax) {
        let aB = ax.id <= ag.st.grade;
        ((ao.textContent = ax.name + "\x20" + (aB ? "[Ngộ]" : "[Chưa]")),
          (ap.textContent = [
            ["Tấn công", ax.attack],
            ["Phòng thủ", ax.defence],
            ["Sinh lực", ax.hp],
            ["Nội lực", ax.mp],
            ["Thể lực", ax.sp],
          ]
            .filter(([, aC]) => aC !== 0)
            .map(([aC, aD]) => aC + ": +" + aD)
            .join("\x0a")));
      }
      let ay = !!ag.st.vnd;
      (aq.classList.toggle("hidden", !ay),
        ar.classList.toggle("hidden", !ay),
        a7(aq, ag.vndTip),
        as.datChu(ag.learnBtn.textContent),
        as.datTat(ag.learnBtn.disabled));
    };
  return (z(ag, "render", av), { g: ai, ve: av, datDs: () => au.datDs(at()) });
}
var $e = 222 / 236,
  _n = 80200301;
function Ee(ad, af, ag) {
  let ah = !!ag.api.readOnly,
    ai = r(q("div", "mkf-g"), { x: 0, y: 0, w: 0, h: 0 });
  (af.el.append(ai),
    x(ai, "dg-nen", 288.5, 139.25, 886, 519.5),
    x(ai, "ds-nen", 915, 155, 245, 489),
    x(ai, "dg-nhan", 302, 152, 230, 230));
  let aj = r(q("div", "mkf-kep"), { x: 306, y: 156, w: 222, h: 222 }),
    ak = q("div", "mkf-stp-giu");
  ((ak.style.cssText =
    "position:absolute;left:" +
    Math.round((222 - 404 * $e) / 2) +
    "px;top:0;width:404px;height:236px;transform:scale(" +
    $e +
    ");transform-origin:0 0"),
    ak.append(ag.bg, ag.mc),
    aj.append(ak),
    ai.append(aj),
    x(ai, "dg-stat", 302, 383, 230, 170),
    o(ai, a0.gain, "mkf-ngoc mkf-giua", 312, 381, 210, 27));
  let al = ["Tấn công", "Phòng thủ", "Sinh lực", "Nội lực", "Thể lực"].map((av, aw) => {
    o(ai, av, "mkf-ngoc", 312, 409 + 28 * aw, 90, 27);
    let ax = o(ai, "", "mkf-vang mkf-giua mkf-so", 402, 411 + 28 * aw, 125, 22);
    return ((ax.style.fontSize = "18px"), ax);
  });
  (x(ai, "dg-info", 542, 152, 360, 497), o(ai, a0.title, "mkf-cam mkf-giua", 600, 157, 245, 27));
  let am = "text-align:left;font-size:18px;line-height:19px;overflow:hidden",
    an = j(ai, "mkf-xanh", 552, 190, 340, 80);
  an.style.cssText += am;
  let ao = o(ai, "", "mkf-cam", 552, 276, 340, 27);
  o(ai, a0.skill, "mkf-cam", 552, 310, 340, 27);
  let ap = r(q("div", "mkf-icon mkf-stp-kn"), { x: 556, y: 342, w: 64, h: 64 });
  ((ap.style.backgroundImage = 'url("' + a4(12245) + "\x22)"),
    (ap.style.backgroundSize = "100% 100%"),
    (ap.dataset.vlTap = "1"),
    (ap.dataset.ct = "kungfu.stp.kynang"),
    a8(ap),
    ai.append(ap),
    ap.addEventListener("click", () => {
      let av = ah ? null : ad.game.skillBar;
      if (av && av.known(_n) && av.bar && !av.known(_n).slot) {
        let aw = av.bar.findIndex((ax) => !ax);
        aw >= 0 && av.place(_n, aw + 1);
      }
    }));
  let aq = j(ai, "mkf-vang", 630, 342, 262, 300);
  aq.style.cssText += am + ";white-space:pre-line";
  let ar = i({
    kieu: "to",
    ct: ag.learnBtn.dataset.ct,
    chu: ag.learnBtn.textContent,
    x: 937.5,
    y: 569,
    khe: { y: 5 },
    vao: ai,
    onBam: () => ag.learnBtn.click(),
  });
  ar.classList.add("mstp-ln");
  let as = () => (ag.st ? ag.st.rows.map((av, aw) => ({ id: aw + 1, name: av.name })) : []),
    at = d({
      x: 920,
      y: 160,
      w: 235,
      h: 404,
      dongCao: 33,
      khe: 10,
      kieu: "tron",
      vao: ai,
      ds: as(),
      veDong: (av, aw, ax) => nt(ax, "T." + (aw + 1), aw + 1),
      onChon: (av) => !ah && ag.turn(av.id - ag.view),
    }),
    au = () => {
      let av = ag.st;
      if (!av || !av.rows.length) return;
      (at.rows.length !== av.rows.length && at.datDs(as()),
        at.rows.forEach((az, aA) => {
          (az.classList.toggle("is-xong", aA + 1 <= av.learned),
            az.classList.toggle("is-chon", aA + 1 === ag.view));
        }));
      let aw = av.rows[ag.view - 1],
        ax = aw ? [aw.attack, aw.defence, aw.hp, aw.mp, aw.pp] : [];
      (al.forEach((az, aA) => {
        az.textContent = ax[aA] !== void 0 ? "+" + a3(ax[aA]) : "";
      }),
        (an.textContent = av.intro),
        (ao.textContent = aw
          ? aw.name + "\x20[" + (ag.view <= av.learned ? a0.learned : a0.notYet) + "]"
          : ""));
      let ay = av.learned >= (av.skillFrom || 1);
      (ap.classList.toggle("mkf-xam", !ay),
        a7(ap, a1(av)),
        (aq.textContent = a1(av)),
        ar.datChu(ag.learnBtn.textContent),
        ar.datTat(ag.learnBtn.disabled),
        ar.classList.toggle("hidden", ah));
    };
  return (z(ag, "render", au), { g: ai, ve: au, datDs: () => at.datDs(as()) });
}
var He = 222 / 259,
  Me = "text-align:left;font-size:18px;line-height:20px;overflow:hidden";
function _e(ad, af, ag) {
  let ah = !!ag.api.readOnly,
    ai = r(q("div", "mkf-g"), { x: 0, y: 0, w: 0, h: 0 });
  (af.el.append(ai),
    x(ai, "dg-nen", 288.5, 139.25, 886, 519.5),
    x(ai, "ds-nen", 915, 155, 245, 489),
    x(ai, "dg-nhan", 302, 152, 230, 230));
  let aj = r(q("div", "mkf-kep"), { x: 306, y: 156, w: 222, h: 222 }),
    ak = q("img", "mkf-nh-anh");
  ((ak.alt = ""),
    (ak.draggable = !1),
    (ak.style.cssText =
      "position:absolute;left:" +
      Math.round((222 - 400 * He) / 2) +
      "px;top:0;width:" +
      Math.round(400 * He) +
      "px;height:222px"),
    aj.append(ak),
    ai.append(aj),
    x(ai, "dg-stat", 302, 383, 230, 170),
    o(ai, B.gain, "mkf-ngoc mkf-giua", 312, 381, 210, 27));
  let al = ["Tấn công", "Phòng thủ", "Sinh lực", "Bạo kích", "Né tránh"].map((av, aw) => {
    let ax = o(ai, av, "mkf-ngoc", 312, 409 + 28 * aw, 100, 26);
    ax.style.fontSize = "18px";
    let ay = o(ai, "", "mkf-vang mkf-giua mkf-so", 412, 411 + 28 * aw, 115, 22);
    return ((ay.style.fontSize = "18px"), ay);
  });
  (x(ai, "dg-info", 542, 152, 360, 497), o(ai, B.title, "mkf-cam mkf-giua", 600, 157, 245, 27));
  let am = o(ai, "", "mkf-cam", 552, 188, 340, 27);
  ((am.dataset.vlTap = "1"), a8(am));
  let an = o(ai, "", "mkf-xanh", 552, 216, 340, 27);
  an.style.fontSize = "18px";
  let ao = j(ai, "mkf-xanh", 552, 246, 340, 120);
  ao.style.cssText += Me;
  let ap = o(ai, B.skill, "mkf-cam", 552, 372, 340, 27);
  ((ap.dataset.vlTap = "1"), (ap.dataset.ct = "kungfu.nh.kynang"), a8(ap));
  let aq = j(ai, "mkf-vang", 552, 400, 340, 240);
  aq.style.cssText += Me + ";white-space:pre-line";
  let ar = i({
    kieu: "to",
    ct: ag.learnBtn.dataset.ct,
    chu: ag.learnBtn.textContent,
    x: 937.5,
    y: 569,
    khe: { y: 5 },
    vao: ai,
    onBam: () => ag.learnBtn.click(),
  });
  ar.classList.add("mnh-ln");
  let as = () => (ag.st ? ag.st.rows.map((av, aw) => ({ id: aw + 1, name: av.name })) : []),
    at = d({
      x: 920,
      y: 160,
      w: 235,
      h: 404,
      dongCao: 33,
      khe: 10,
      kieu: "tron",
      vao: ai,
      ds: as(),
      veDong: (av, aw, ax) => nt(ax, av.name, aw + 1),
      onChon: (av) => ag.pick(av.id),
    }),
    au = () => {
      let av = ag.st;
      if (!av || !av.rows.length) return;
      (at.rows.length !== av.rows.length && at.datDs(as()),
        at.rows.forEach((aA, aB) => {
          (aA.classList.toggle("is-xong", C(av, aB) === 1),
            aA.classList.toggle("is-chon", aB + 1 === ag.view),
            a7(aA, E(av, aB)));
        }));
      let aw = ag.view - 1,
        ax = av.rows[aw];
      ak.dataset.src !== ag.bg.dataset.src &&
        ((ak.dataset.src = ag.bg.dataset.src || ""), (ak.src = ag.bg.src));
      let ay = ax ? [ax.attack, ax.defence, ax.hp, ax.crit, ax.dodge] : [];
      al.forEach((aA, aB) => {
        aA.textContent = ay[aB] ? "+" + ay[aB] : "—";
      });
      let az = ax ? C(av, aw) : 0;
      ((am.textContent = ax
        ? ax.name + "\x20[" + (az === 1 ? B.learned : az === 2 ? B.canLearn : B.notYet) + "]"
        : ""),
        a7(am, ax ? E(av, aw) : ""),
        (an.textContent = ax
          ? B.tipCond + (aw === 0 ? B.level(av.level) : av.rows[aw - 1].name)
          : ""),
        (ao.textContent = ax ? ax.intro : ""),
        (aq.textContent = F(av)),
        a7(ap, F(av)),
        ar.datChu(ag.learnBtn.textContent),
        ar.datTat(ag.learnBtn.disabled),
        ar.classList.toggle("hidden", ah));
    };
  return (z(ag, "render", au), { g: ai, ve: au, datDs: () => at.datDs(as()) });
}
function Ie(ad, af, ag, ah) {
  ad.addStyle("css/m/thuong-quyen.css");
  let ai = r(q("div", "mkf-g mtq"), { x: 0, y: 0, w: 0, h: 0 });
  (af.el.append(ai), x(ai, "dck-nen", 292, 142, 880, 514), x(ai, "ds-nen", 915, 155, 245, 489));
  let aj = r(q("div", "mkf-kep mtq-kep"), { x: 304, y: 154, w: 596, h: 206 });
  ai.append(aj);
  let ak = [
      [78, 48, 120],
      [203, 8, 190],
      [398, 48, 120],
    ].map(([aF, aG, aH]) => {
      let aI = q("img", "mtq-img");
      return (
        (aI.alt = ""),
        (aI.draggable = !1),
        Object.assign(aI.style, {
          left: aF + "px",
          top: aG + "px",
          width: aH + "px",
          height: aH + "px",
        }),
        aj.append(aI),
        aI
      );
    }),
    al = o(ai, "", "mkf-toi mkf-ttk-ten", 312, 160, 300, 27),
    am = [ag.tang9Line, ag.cucLine].map((aF, aG) => {
      let aH = o(ai, "", "mkf-ttk-dong mtq-dong", 580, 160 + 30 * aG, 315, 27);
      return ((aH.dataset.vlTap = "1"), (aH.dataset.ct = aF.dataset.ct), a8(aH), [aF, aH]);
    }),
    an = o(ai, "", "mkf-vang mkf-giua", 312, 330, 580, 27),
    ao = r(q("div", "mtq-thanh"), { x: 312, y: 379, w: 580, h: 26 }),
    ap = q("div", "mtq-thanh-day"),
    aq = q("div", "mtq-thanh-so");
  (ao.append(ap, aq), ai.append(ao));
  let ar = o(ai, "", "mkf-ngoc", 312, 404, 580, 27),
    as = j(ai, "mkf-vang", 312, 434, 580, 50);
  as.style.cssText += "font-size:18px;line-height:23px;white-space:pre-line";
  let at = r(q("div", "mkf-icon"), { x: 319, y: 576, w: 50, h: 50 });
  (a6(at, () => (ag.table() ? { id: ag.table().item.id, count: Math.max(ag.st.have, 1) } : null)),
    ai.append(at));
  let au = o(ai, "", "mkf-cam", 384, 568, 230, 27),
    av = o(ai, "", "mkf-vang", 384, 600, 230, 27),
    aw = o(ai, "", "mkf-xanh", 312, 500, 300, 27),
    ax = i({
      kieu: "nho",
      chu: ag.introBtn.textContent,
      x: 972,
      y: 585,
      vao: ai,
      onBam: () => aD(),
    }),
    ay = i({ kieu: "nho", chu: "Mua", x: 640, y: 494, vao: ai, onBam: () => ag.buyBtn.click() }),
    az = i({
      kieu: "nho",
      ct: "kungfu.tq.tudong",
      chu: ag.autoBtn.textContent,
      x: 620,
      y: 590,
      w: 150,
      vao: ai,
      onBam: () => ag.toggleAuto(),
    }),
    aA = i({
      kieu: "nho",
      ct: "kungfu.tq.linhngo",
      chu: ag.startBtn.textContent,
      x: 780,
      y: 590,
      w: 120,
      vao: ai,
      onBam: () => ag.start(),
    }),
    aB = d({
      x: 920,
      y: 160,
      w: 235,
      h: 404,
      dongCao: 33,
      khe: 10,
      kieu: "tron",
      vao: ai,
      ds: Array.from({ length: ag.max }, (aF, aG) => ({ id: aG + 1 })),
      veDong: (aF, aG, aH) => nt(aH, "Tầng " + (aG + 1), aG + 1),
      onChon: (aF, aG) => {
        ((ag.view = aG + 1), ag.render());
      },
    });
  ah || (ag.ask = (aF, aG, aH) => jt(aF, aG, aH));
  let aC = null;
  function aD() {
    if (!aC) {
      aC = e({ tieuDe: "Thất Quyền", w: 560, h: 330, ten: "mtq-gt-win" });
      let aF = j(aC.el, "mkf-xanh", 0, 0, 500, 230);
      ((aF.style.cssText += "font-size:18px;line-height:26px"),
        r(aF, { x: 390, y: 260, w: 500, h: 230 }),
        (aC.text = aF));
    }
    ((aC.text.textContent = ag.table() ? ag.table().intro : ""), aC.hien());
  }
  let aE = () => {
    let aF = ag.table();
    if (!aF) return;
    aB.rows.length !== ag.max &&
      aB.datDs(Array.from({ length: ag.max }, (aH, aI) => ({ id: aI + 1 })));
    let aG = aF.rows.length;
    (aB.rows.forEach((aH, aI) => {
      (aH.classList.toggle("is-xong", aI + 1 <= ag.st.grade || (aI + 1 === aG + 1 && ag.st.tang9)),
        aH.classList.toggle("is-chon", aI + 1 === ag.view));
    }),
      ag.imgs.forEach((aH, aI) => {
        let aJ = ak[aI];
        (aJ.classList.toggle("hidden", aH.classList.contains("hidden")),
          aH.dataset.src &&
            aJ.dataset.src !== aH.dataset.src &&
            ((aJ.dataset.src = aH.dataset.src), (aJ.src = aH.dataset.src)),
          aJ.classList.toggle("mkf-xam", aH.classList.contains("kf-gray")));
      }),
      (al.textContent = ag.title.textContent));
    for (let [aH, aI] of am)
      ((aI.textContent = aH.textContent),
        aI.classList.toggle("hidden", aH.classList.contains("hidden")),
        aI.classList.toggle("is-on", aH.classList.contains("kf-green")),
        a7(aI, a9(aH)));
    ((an.textContent = ag.hint.textContent),
      (ap.style.width = ag.barFill.style.width),
      (aq.textContent = ag.barNum.textContent),
      ao.classList.toggle("is-fire", ag.bar.classList.contains("is-fire")),
      (ar.textContent = "Thuộc tính Thất Thương Quyền: " + ag.gain.textContent),
      (as.textContent = a2(aF).join("\x0a")),
      (at.style.backgroundImage = 'url("' + a4(aF.item.icon) + "\x22)"),
      at.classList.toggle("mkf-xam", ag.st.have === 0),
      (au.textContent = aF.item.name),
      (av.textContent = ag.haveText.textContent),
      (aw.textContent = ag.costText.textContent),
      (aw.className =
        "mkf-t " + (ag.costText.classList.contains("kf-red") ? "mkf-do" : "mkf-xanh")));
    for (let [aJ, aK] of [
      [ay, ag.buyBtn],
      [az, ag.autoBtn],
      [aA, ag.startBtn],
    ])
      (aJ.datChu(aK.textContent),
        aJ.datTat(aK.disabled),
        aJ.classList.toggle("hidden", aK.classList.contains("hidden")));
    for (let aL of [at, au, av]) aL.classList.toggle("hidden", ah);
    (aw.classList.toggle("hidden", ah || ag.costText.classList.contains("hidden")),
      ax.datChu(ag.introBtn.textContent));
  };
  return (
    z(ag, "render", aE),
    {
      g: ai,
      ve: aE,
      datDs: () => aB.datDs(Array.from({ length: ag.max }, (aF, aG) => ({ id: aG + 1 }))),
    }
  );
}
function Oe(ad, af, ag) {
  ag.api.readOnly || (ag.ask = jt);
  let ah = r(q("div", "mkf-g"), { x: 0, y: 0, w: 0, h: 0 });
  (af.el.append(ah),
    x(ah, "dg-nen", 288.5, 139.25, 886, 519.5),
    x(ah, "ds-nen", 915, 155, 245, 489),
    x(ah, "dg-nhan", 302, 152, 230, 230));
  let ai = r(q("div", "mkf-kep"), { x: 306, y: 156, w: 222, h: 222 });
  (ai.append(ag.movie.img), ah.append(ai));
  let aj = o(ah, "", "mkf-xanh mkf-giua", 306, 350, 222, 27);
  (x(ah, "dg-stat", 302, 383, 230, 170),
    o(ah, "Uy lực hộ thể", "mkf-ngoc mkf-giua", 312, 381, 210, 27));
  let ak = H.barNames.map((ay, az) => {
      o(ah, ay, "mkf-ngoc", 312, 413.5 + 33 * az, 80, 27);
      let aA = o(ah, "", "mkf-vang mkf-giua mkf-so", 382, 416 + 33 * az, 145, 22);
      return ((aA.style.fontSize = "18px"), aA);
    }),
    al = i({
      kieu: "to",
      ct: "kungfu.ct.cuonghoa",
      chu: H.forge,
      x: 317,
      y: 569,
      khe: { y: 5 },
      vao: ah,
      onBam: () => ag.forgeBtn.click(),
    });
  (x(ah, "dg-info", 542, 152, 360, 497), o(ah, H.title, "mkf-cam mkf-giua", 645, 157, 155, 27));
  let am = "text-align:left;font-size:18px;line-height:19px",
    an = j(ah, "mkf-xanh", 552, 184, 340, 152);
  an.style.cssText += am;
  let ao = o(ah, "", "mkf-cam", 552, 338, 340, 27),
    ap = o(ah, "", "mkf-ttk-dong", 552, 364, 340, 27);
  ((ap.dataset.vlTap = "1"), a8(ap));
  let aq = j(ah, "mkf-vang", 552, 392, 340, 60);
  aq.style.cssText += am;
  let ar = q("span", "mkf-xanh");
  ((ar.dataset.vlTap = "1"),
    a6(ar, () => (ag.st && ag.st.veItem ? { id: ag.st.veItem.id, count: 1 } : null)),
    aq.append(H.canUse, ar, H.toTrain + H.drop.trim()),
    o(ah, H.skillHead, "mkf-cam", 552, 455, 340, 27));
  let as = j(ah, "mkf-vang", 552, 482, 340, 110);
  as.style.cssText += am;
  let at = o(ah, "", "mkf-do", 552, 594, 340, 27),
    au = i({
      kieu: "to",
      ct: ag.learnBtn.dataset.ct,
      chu: ag.learnBtn.textContent,
      x: 937.5,
      y: 569,
      khe: { y: 5 },
      vao: ah,
      onBam: () => ag.learnBtn.click(),
    });
  au.classList.add("mct-ln");
  let av = () => (ag.st ? ag.st.rows.map((ay, az) => ({ id: az + 1, name: ay.name })) : []),
    aw = d({
      x: 920,
      y: 160,
      w: 235,
      h: 404,
      dongCao: 33,
      khe: 10,
      kieu: "tron",
      vao: ah,
      ds: av(),
      veDong: (ay, az, aA) => nt(aA, "T." + (az + 1), az + 1),
      onChon: (ay) => ag.turn(ay.id - ag.view),
    }),
    ax = () => {
      let ay = ag.st;
      if (!ay || !ay.rows.length) return;
      (aw.rows.length !== ay.rows.length && aw.datDs(av()),
        aw.rows.forEach((aB, aC) => {
          (aB.classList.toggle("is-xong", aC + 1 <= ay.learned),
            aB.classList.toggle("is-chon", aC + 1 === ag.view));
        }),
        (aj.textContent = ag.train.textContent));
      let az = ay.rows[ag.view - 1],
        aA = [az.hp, az.def, az.mp, az.sp];
      (ak.forEach((aB, aC) => {
        aB.textContent = Math.max(0, Math.min(ay.bar[aC], aA[aC])) + "/" + aA[aC];
      }),
        (an.textContent = ay.intro),
        (ao.textContent = I(ay.rows, ag.view)),
        (ap.textContent = ag.forgeText.textContent),
        a7(ap, ap.textContent),
        ap.classList.toggle("is-on", ay.forged),
        (ar.textContent = "[" + ay.veItem.name + "]"),
        (as.textContent = ay.skillDesc),
        (at.textContent = ag.lock.classList.contains("hidden")
          ? ""
          : H.lock + ":\x20" + H.skillOpen(ay.skillLearn)),
        a7(ao, az.name),
        au.datChu(ag.learnBtn.textContent),
        au.datTat(ag.learnBtn.disabled),
        au.classList.toggle("hidden", !!ag.api.readOnly),
        al.datTat(ag.forgeBtn.disabled),
        al.classList.toggle("hidden", ag.forgeBtn.classList.contains("hidden")));
    };
  return (z(ag, "render", ax), { g: ah, ve: ax, datDs: () => aw.datDs(av()) });
}
function Ke(ad, af, ag) {
  let ah = r(q("div", "mkf-g"), { x: 0, y: 0, w: 0, h: 0 });
  (af.el.append(ah),
    x(ah, "dg-nen", 288.5, 139.25, 886, 519.5),
    x(ah, "ds-nen", 915, 155, 245, 489));
  let ai = r(q("div", "mkf-kep kf-bq mkf-bq-kep"), { x: 304, y: 154, w: 400, h: 216 });
  ai.append(ag.root.querySelector(".kf-bq-bg"), ag.figure, ...ag.thucBtns);
  for (let av of ag.thucBtns) av.dataset.vlTap = "1";
  ah.append(ai);
  let aj = [ag.peak, ag.hiddenDone, ag.x2, ag.chan].map((aw, ax) => {
      let ay = o(ah, "", "mkf-ttk-dong", 714, 160 + 30 * ax, 190, 27);
      return (
        (ay.dataset.vlTap = "1"),
        aw.dataset.ct && (ay.dataset.ct = aw.dataset.ct),
        a8(ay),
        [aw, ay]
      );
    }),
    ak = i({
      kieu: "nho",
      ct: ag.hiddenBtn.dataset.ct,
      chu: ag.hiddenBtn.textContent,
      x: 714,
      y: 285,
      w: 150,
      vao: ah,
      onBam: () => ag.hiddenBtn.click(),
    }),
    al = o(ah, "", "mkf-cam", 304, 380, 600, 27),
    am = o(ah, "", "mkf-xanh", 304, 410, 600, 27);
  ((am.style.whiteSpace = "nowrap"),
    (am.style.overflow = "hidden"),
    (am.style.textOverflow = "ellipsis"),
    (am.dataset.vlTap = "1"));
  let an = { clientX: -1, clientY: -1 };
  (am.addEventListener("pointerdown", (aw) => {
    an = aw;
  }),
    am.addEventListener("click", (aw) => {
      let ax = ag.thucBtns.find((ay) => {
        let az = ay.getBoundingClientRect();
        return (
          an.clientX >= az.left &&
          an.clientX <= az.right &&
          an.clientY >= az.top &&
          an.clientY <= az.bottom
        );
      });
      ax && (aw.stopImmediatePropagation(), ax.click());
    }),
    a8(am));
  let ao = ag.bars.map(({ lb: aw }, ax) => {
      let ay = ax < 5 ? 304 : 610,
        az = 442 + 28 * (ax < 5 ? ax : ax - 5);
      return [
        o(ah, aw.textContent, "mkf-ngoc", ay, az, 120, 27),
        o(ah, "", "mkf-vang mkf-so", ay + 125, az + 2, 170, 22),
      ];
    }),
    ap = c({ x: 304, y: 585, co: 60, vao: ah });
  (a6(ap.el, () => (ag.row ? { id: ag.row.biKip, count: 1 } : null)),
    (ap.el.dataset.ct = "kungfu.bq.hoc"));
  let aq = o(ah, "", "mkf-xanh", 374, 600, 530, 27);
  aq.style.whiteSpace = "nowrap";
  let ar = i({
      kieu: "to",
      ct: ag.upBtn.dataset.ct,
      chu: ag.upBtn.textContent,
      x: 937.5,
      y: 569,
      khe: { y: 5 },
      vao: ah,
      onBam: () => ag.upBtn.click(),
    }),
    as = () => (ag.table ? ag.table.rows : []),
    at = d({
      x: 920,
      y: 160,
      w: 235,
      h: 404,
      dongCao: 33,
      khe: 10,
      kieu: "tron",
      vao: ah,
      ds: as(),
      veDong: (aw, ax, ay) => nt(ay, aw.name, ax + 1),
      onChon: (aw) => ag.setView(aw.id),
    }),
    au = () => {
      let aw = ag.table;
      if (!aw) return;
      (at.rows.length !== aw.rows.length && at.datDs(aw.rows),
        at.rows.forEach((ay, az) => {
          (ay.classList.toggle(
            "is-xong",
            az + 1 < ag.st.thuc || (az + 1 === ag.st.thuc && ag.st.used >= aw.rows[az].biKipCan),
          ),
            ay.classList.toggle("is-chon", az + 1 === ag.view));
        }));
      for (let [ay, az] of aj)
        ((az.textContent = ay.textContent),
          az.classList.toggle("hidden", ay.classList.contains("hidden")),
          az.classList.toggle("is-on", ay.classList.contains("kf-green")),
          a7(az, a9(ay) || az.textContent));
      (ak.classList.toggle("hidden", ag.hiddenBtn.classList.contains("hidden")),
        (al.textContent = ag.head.textContent),
        (am.textContent = ag.nguon.textContent),
        a7(am, ag.nguon.textContent),
        ag.bars.forEach(({ lb: aA, bar: aB }, aC) => {
          let [aD, aE] = ao[aC],
            aF = aB.root.classList.contains("hidden");
          (aD.classList.toggle("hidden", aF),
            aE.classList.toggle("hidden", aF),
            (aE.textContent = aB.root.textContent.trim()),
            (aD.textContent = aA.textContent));
        }));
      let ax = ag.row;
      (ap.datDo({
        hinh: ax ? a4(ax.biKipIcon) : "",
        tat: ag.bkSlot.node.querySelector("img.kf-gray") !== null,
        nhan: ax ? ax.biKipName : "",
      }),
        (aq.textContent = ag.hoc.textContent),
        ar.datChu(ag.upBtn.textContent),
        ar.datTat(ag.upBtn.disabled),
        ar.classList.toggle("hidden", ag.upBtn.classList.contains("hidden")));
    };
  return (z(ag, "render", au), { g: ah, ve: au, datDs: () => at.datDs(as()) });
}
function Pe(ad, af) {
  let ag = af(ad, "pl"),
    ah = ad.learn,
    ai = ad.checks.map((al, am) => {
      let an = m({
        chu: al.lb.textContent,
        x: 445,
        y: 527 + 34 * am,
        vao: ag,
        onDoi: () => al.box.click(),
      });
      return ((an.el.dataset.vlTap = "1"), [al, an]);
    }),
    aj = o(ag, "", "mkf-do", 443, 233, 394, 27),
    ak = () => {
      for (let [al, am] of ai)
        (am.datBat(al.box.classList.contains("is-on")),
          am.datTat(al.box.disabled),
          a7(am.el, a9(al.lb)));
      aj.textContent = ad.reset.textContent;
    };
  (z(ah, "show", ak), z(ah, "open", ak), z(ad, "render", ak));
}
var ze = 222 / 244;
function Ue(ad, af, ag) {
  let ah = !!ag.api.readOnly,
    ai = r(q("div", "mkf-g"), { x: 0, y: 0, w: 0, h: 0 });
  (af.el.append(ai),
    x(ai, "dg-nen", 288.5, 139.25, 886, 519.5),
    x(ai, "ds-nen", 915, 155, 245, 489),
    x(ai, "dg-nhan", 302, 152, 230, 230));
  let aj = r(q("div", "mkf-kep"), { x: 306, y: 156, w: 222, h: 222 }),
    ak = q("div", "mkf-bm-giu");
  ((ak.style.cssText =
    "position:absolute;left:" +
    Math.round((222 - 400 * ze) / 2) +
    "px;top:0;width:400px;height:244px;transform:scale(" +
    ze +
    ");transform-origin:0 0"),
    ak.append(ag.bg, ag.figure.node),
    aj.append(ak),
    ai.append(aj),
    x(ai, "dg-stat", 302, 383, 230, 170),
    o(ai, P.gain, "mkf-ngoc mkf-giua", 312, 381, 210, 27));
  let al = ["Tấn công", "Phòng thủ", "Sinh lực", "Nội lực"].map((ax, ay) => {
      o(ai, ax, "mkf-ngoc", 312, 413.5 + 33 * ay, 90, 27);
      let az = o(ai, "", "mkf-vang mkf-giua mkf-so", 402, 416 + 33 * ay, 125, 22);
      return ((az.style.fontSize = "18px"), az);
    }),
    am = [0, 1, 2, 3].map((ax) => {
      let ay = r(q("div", "mkf-bm-vong hidden"), { x: 307 + 58 * ax, y: 568, w: 52, h: 53 });
      return (
        (ay.dataset.vlTap = "1"),
        (ay.dataset.ct = "kungfu.bm.vong"),
        a8(ay),
        ai.append(ay),
        ay
      );
    });
  (x(ai, "dg-info", 542, 152, 360, 497),
    o(ai, "Bắc Minh Thần Công", "mkf-cam mkf-giua", 600, 157, 245, 27));
  let an = o(ai, "", "mkf-ttk-dong mkf-giua", 552, 186, 340, 27);
  ((an.dataset.vlTap = "1"), a8(an));
  let ao = "text-align:left;font-size:18px;line-height:19px;overflow:hidden",
    ap = j(ai, "mkf-xanh", 552, 214, 340, 100);
  ap.style.cssText += ao;
  let aq = m({
      chu: P.use,
      ct: "kungfu.bm.kynang",
      x: 556,
      y: 316,
      khe: { y: 10 },
      vao: ai,
      tat: !0,
      onDoi: () => ag.useBox.click(),
    }),
    ar = o(ai, "", "mkf-cam", 552, 356, 340, 27);
  o(ai, P.skill, "mkf-cam", 552, 384, 340, 27);
  let as = j(ai, "mkf-vang", 552, 411, 340, 232);
  as.style.cssText += ao + ";white-space:pre-line";
  let at = i({
    kieu: "to",
    ct: ag.learnBtn.dataset.ct,
    chu: ag.learnBtn.textContent,
    x: 937.5,
    y: 569,
    khe: { y: 5 },
    vao: ai,
    onBam: () => ag.learnBtn.click(),
  });
  at.classList.add("mbm-ln");
  let au = () => (ag.st ? ag.st.rows.map((ax, ay) => ({ id: ay + 1, name: ax.name })) : []),
    av = d({
      x: 920,
      y: 160,
      w: 235,
      h: 404,
      dongCao: 33,
      khe: 10,
      kieu: "tron",
      vao: ai,
      ds: au(),
      veDong: (ax, ay, az) => nt(az, "T." + (ay + 1), ay + 1),
      onChon: (ax) => !ah && ag.turn(ax.id - ag.view),
    }),
    aw = () => {
      let ax = ag.st;
      if (!ax || !ax.rows.length) return;
      (av.rows.length !== ax.rows.length && av.datDs(au()),
        av.rows.forEach((aB, aC) => {
          (aB.classList.toggle("is-xong", aC + 1 <= ax.learned),
            aB.classList.toggle("is-chon", aC + 1 === ag.view));
        }));
      let ay = ax.rows[ag.view - 1],
        az = ay ? [ay.attack, ay.defence, ay.hp, ay.mp] : [];
      al.forEach((aB, aC) => {
        aB.textContent = az[aC] !== void 0 ? "+" + az[aC] + U(ax, ag.view, aC) : "";
      });
      let aA = ax.learned >= ax.rows.length;
      ((ax.vong || []).forEach((aB, aC) => {
        let aD = am[aC];
        (aD.classList.toggle("hidden", !aA || aB.max <= 0),
          (aD.style.backgroundImage = 'url("' + S(aB) + "\x22)"),
          aD.classList.toggle("is-day", Q(aB)),
          a7(aD, T(aB)));
      }),
        (an.textContent = ag.voCuc.textContent),
        an.classList.toggle("is-on", ax.voCuc),
        a7(an, a9(ag.voCuc) || an.textContent),
        (ap.textContent = ax.intro),
        aq.datBat(ax.use),
        aq.datTat(ag.useBox.disabled),
        a7(aq.el, a9(ag.useLabel)),
        (ar.textContent = ay
          ? ay.name + "\x20[" + (ag.view <= ax.learned ? P.learned : P.notYet) + "]"
          : ""),
        (as.textContent = [ax.skillName, ax.skillDesc].filter(Boolean).join("\x0a")),
        at.datChu(ag.learnBtn.textContent),
        at.datTat(ag.learnBtn.disabled),
        at.classList.toggle("hidden", ah));
    };
  return (z(ag, "render", aw), { g: ai, ve: aw, datDs: () => av.datDs(au()) });
}
var ln = 90001,
  rn = 99201,
  ho = (ad) =>
    ad.replace(/\s*\([^)]*\)\s*$/, "").replace(/^(Thần Chiếu|Bí Kíp|Bộ) (?=\S+ \S+)/, ""),
  go = {
    "Chân\x20Nguyên\x20(Đ.Kích\x20hoạt)": "Chân Nguyên",
    "Bí\x20Kíp\x20Cửu\x20Dương-Cực": "Cửu Dương-Cực",
    "Bí\x20Kíp\x20Cửu\x20Dương\x20(Đã\x20kích\x20hoạt)": "Thiên Tôn (Đã có)",
    "Cửu\x20Dương\x20Hộ\x20Thể\x20(Đã\x20kích\x20hoạt)": "Hộ Thể (Đã có)",
    "Cửu\x20Dương\x20Hộ\x20Thể\x20(Chưa\x20kích\x20hoạt)": "Hộ Thể (Chưa có)",
  },
  On = [
    "ck",
    "dugu",
    "jy",
    "dck",
    "ttk",
    "ca",
    "gl18",
    "pl",
    "th",
    "tuha",
    "lm",
    "bq",
    "ct",
    "tq",
    "bm",
    "stp",
    "nh",
  ],
  fo = ["ck", "dugu", "dck", "ttk", "ca", "gl18", "lm", "th", "tuha"],
  ko = "Lĩnh ngộ thức này có kỹ năng sau:",
  In = (ad) => (String(ad).match(/★/g) || []).length;
function za(ad, af) {
  let ag = af.win.tabs,
    ah = (ak) => !!(af.view(ak) && ag.items.get(ak));
  if (fo.some((ak) => !ah(ak))) return !1;
  let ai = On.filter(ah),
    aj = {
      frame: af.win.root,
      pages: Object.fromEntries(ai.map((ak) => [ak, af.view(ak).m.page])),
      buttons: Object.fromEntries(ai.map((ak) => [ak, ag.items.get(ak).button])),
      get current() {
        return ag.active && ag.active.tab === "kungfu" ? ag.active.key : "";
      },
      dangMo: () => af.win.visible,
    };
  return (ad.addStyle("css/m/cong-phap.css"), je(ad, aj, af.panel, !0), !0);
}
function Ua(ad) {
  let af = () => {
      let ah = {},
        ai = {};
      (ad.bus.emit("kungfu:m-noi", ah), ad.bus.emit("attr:m-noi", ai));
      let aj = ah.lay && ah.lay();
      return !aj || !aj.shared || !ai.panel
        ? !1
        : (ad.addStyle("css/m/cong-phap.css"), je(ad, aj, ai.panel), !0);
    },
    ag = af();
  ag ||
    ad.bus.on("kungfu:ready", () => {
      ag = ag || af();
    });
}
function je(ad, af, ag, ah = !1) {
  let ai = af.frame,
    aj = e({
      tieuDe: a5["人物属性"],
      x: 84,
      y: 51,
      w: 1108,
      h: 625,
      tieuDeW: 385,
      ten: "mkf-win",
      onDong: () => ag.close(),
    });
  g({ x: 94, y: 132, w: 1088, h: 534, vao: aj.el });
  let ak = r(q("div", "mkf-the"), { x: 0, y: 0, w: 0, h: 0 });
  aj.el.append(ak);
  let al = null,
    am = null,
    an = [],
    ao = (bU) => bU.classList.contains(ah ? "is-down" : "kf-char-tab"),
    ap = () => {
      ak.textContent = "";
      let bU = [...ai.querySelectorAll(".wp-tabs > button")].filter(
        (bV) => !bV.classList.contains("hidden"),
      );
      ((al = f({
        ds: bU.map((bV) => (bV.textContent || "").trim()),
        x: bU.length > 2 ? 369 : 459.5,
        y: 84,
        kieu: "ngang",
        vao: ak,
        onChon: (bV) => {
          (bU[bV].click(), al.datChon(bU.findIndex(ao)));
        },
      })),
        al.datChon(bU.findIndex(ao)),
        (an = On.filter((bV) => af.buttons[bV] && !af.buttons[bV].classList.contains("hidden"))),
        (am = f({
          ds: an.map((bV) => (af.buttons[bV].textContent || "").trim()),
          x: 104,
          y: 142,
          kieu: "trai",
          vao: ak,
          onChon: (bV) => {
            (af.buttons[an[bV]].click(), am.datChon(an.indexOf(af.current)));
          },
        })),
        am.datChon(an.indexOf(af.current)));
    },
    aq = (bU, bV) => {
      let bW = r(q("div", bV ? "mkf-g mkf-g-jy" : "mkf-g"), { x: 0, y: 0, w: 0, h: 0 });
      (aj.el.append(bW),
        x(bW, "dg-nen", 288.5, 139.25, 886, 519.5),
        x(bW, "ds-nen", 915, 155, 245, 489),
        x(bW, "dg-nhan", 302, 152, 230, 230));
      let bX = r(q("div", "mkf-kep"), { x: 306, y: 156, w: 222, h: 222 }),
        [bY, bZ] = bV ? [105, 117] : [300, 110],
        c0 = r(q("div", bV ? "mkf-giu kf-jy" : "mkf-giu"), {
          x: 111 - bY,
          y: 112 - bZ,
          w: 0,
          h: 0,
        });
      (c0.append(bU.figure.node, bU.movie.img, bU.yanhua.node), bX.append(c0), bW.append(bX));
      let c1 = m({
        ct: bU.auraBox.dataset.ct,
        chu: bU.auraBox.textContent || "Hiển thị ngoài",
        x: 350,
        y: 343,
        khe: { y: 30 },
        vao: bW,
        onDoi: () => bU.auraBox.click(),
      });
      c1.el.classList.add("mkf-aura");
      let c2 = bV
        ? bU.extraLines.map((cj, ck) => {
            let cl = o(bW, "", "mkf-jy-them", 310, 158 + 24 * ck, 222, 24);
            return ((cl.dataset.vlTap = "1"), a8(cl), cl);
          })
        : [];
      (x(bW, "dg-stat", 302, 383, 230, 170),
        o(bW, "Thuộc tính thêm", "mkf-ngoc mkf-giua", 363, 381, 108, 27));
      let c3 = [
          ["Tấn công", "attack"],
          ["Phòng thủ", "defence"],
          ["Sinh lực", "hp"],
          ["Nội lực", "mp"],
          ["Thể lực", "sp"],
        ],
        c4 = c3.map(
          ([cj], ck) => (
            o(bW, cj, "mkf-ngoc", 312, 413.5 + 28 * ck, 90, 27),
            o(bW, "", "mkf-vang mkf-giua mkf-so", 407, 416 + 28 * ck, 115, 22)
          ),
        ),
        c5 = j(bW, "mkf-cam", 302, 558, 230, 100);
      ((c5.style.textAlign = "left"),
        x(bW, "dg-info", 542, 152, 360, 497),
        o(
          bW,
          bU.root.querySelector(".kf-dugu-title").textContent,
          "mkf-cam mkf-giua",
          645,
          157,
          155,
          27,
        ));
      let c6 = j(bW, "", 552, 189, 340, 175);
      (bV && ((c6.style.fontSize = "14px"), (c6.style.lineHeight = "21px")),
        [...bU.root.querySelectorAll(".kf-dugu-intro > span")].forEach((cj, ck) => {
          let cl = q("span", "mkf-gt" + ck, cj.textContent);
          c6.append(cl, ck < 2 ? q("br") : "");
        }),
        x(bW, "dg-skill", 552, 374, 340, 110));
      let c7 = r(q("div", "mkf-icon"), { x: 566, y: 402, w: 54, h: 54 });
      (bW.append(c7),
        o(bW, "Độ khó", "mkf-ngoc", 632, 383, 75, 27),
        o(bW, ":", "mkf-ngoc", 712, 383, 4, 27));
      let c8 = o(bW, "", "", 721, 383, 140, 27);
      (o(bW, "Độ khó", "mkf-ngoc", 632, 415, 75, 27),
        o(bW, ":", "mkf-ngoc", 712, 415, 4, 27),
        o(bW, "Cấp thưởng", "mkf-ngoc", 632, 447, 75, 27),
        o(bW, ":", "mkf-ngoc", 712, 447, 4, 27));
      let c9 = (cj, ck) => {
          let cl = r(q("div", "mkf-sao"), { x: 721, y: cj, w: 140, h: 24 }),
            cm = [];
          for (let co = 0; co < 5; co++) cm.push(x(cl, ck, 29.1 * co, 0, 24, 23.6));
          return (
            bW.append(cl),
            (cp) => cm.forEach((cq, cr) => cq.classList.toggle("hidden", cr >= cp))
          );
        },
        ca = c9(416.7, "sao-do"),
        cb = c9(448.7, "sao-luc"),
        cc = i({
          kieu: "to",
          ct: bU.hiddenBtn.dataset.ct,
          chu: bU.hiddenBtn.textContent,
          x: 937.5,
          y: 499,
          khe: { y: 5 },
          vao: bW,
          onBam: () => bU.hiddenBtn.click(),
        }),
        cd = o(bW, bU.hiddenDone.textContent, "mkf-xanh mkf-giua", 937.5, 515, 200, 33),
        cf = i({
          kieu: "to",
          ct: bU.learnBtn.dataset.ct,
          chu: bU.learnBtn.textContent,
          x: 937.5,
          y: 569,
          khe: { y: 5 },
          vao: bW,
          onBam: () => bU.learnBtn.click(),
        }),
        cg = d({
          x: 920,
          y: 160,
          w: 235,
          h: 330,
          dongCao: 33,
          khe: 10,
          kieu: "tron",
          vao: bW,
          ds: bU.rows,
          veDong: (cj, ck, cl) => nt(cl, cj.name.split(":")[0], ck + 1),
          onChon: (cj) => bU.select(cj.id, !0),
        }),
        ch = bU.rows,
        ci = () => {
          let cj = bU.st;
          (ch !== bU.rows && ((ch = bU.rows), cg.datDs(bU.rows)),
            cg.rows.forEach((cl, cm) => {
              (cl.classList.toggle("is-xong", cm + 1 <= cj.grade),
                cl.classList.toggle("is-chon", bU.rows[cm].id === bU.selected));
            }));
          let ck = bU.rows[bU.selected - 1];
          (ck &&
            (c3.forEach(([, cl], cm) => (c4[cm].textContent = "+" + ck[cl])),
            (c5.textContent = ck.mainDesc),
            (c8.textContent = ck.degree.text),
            (c8.style.color = ck.degree.color),
            ca(In(ck.degreeXj.text)),
            cb(In(ck.richLevel.text)),
            (c7.style.backgroundImage = ck.icon ? 'url("' + a4(ck.icon) + "\x22)" : ""),
            c7.classList.toggle("mkf-xam", ck.id > bU.st.grade)),
            cf.datTat(bU.learnBtn.disabled),
            cc.classList.toggle("hidden", bU.hiddenBtn.classList.contains("hidden")),
            cc.datTat(bU.hiddenBtn.disabled),
            cd.classList.toggle("hidden", bU.hiddenDone.classList.contains("hidden")),
            c1.datBat(cj.aura),
            c1.datTat(bU.auraBox.disabled),
            c2.forEach((cl, cm) => {
              let co = bU.extraLines[cm];
              ((cl.textContent = go[co.textContent] || co.textContent),
                cl.classList.toggle("hidden", co.classList.contains("hidden")),
                cl.classList.toggle("mkf-do", co.classList.contains("kf-red")),
                cl.classList.toggle("mkf-xanh", co.classList.contains("kf-green")),
                a7(cl, a9(co)));
            }));
        };
      return (
        z(bU, "render", ci),
        (c7.dataset.vlTap = "1"),
        bU.api.skillTip &&
          bU.api.skillTip(c7, () => ({
            skill: {
              id: bU.kind.skillBase + bU.selected,
              isLearn: bU.selected <= bU.st.grade ? 1 : 0,
              level: 0,
            },
          })),
        { g: bW, ve: ci, datDs: () => cg.datDs((ch = bU.rows)) }
      );
    },
    ar = af.pages.dugu,
    as = af.pages.jy || null,
    au = aq(ar, !1),
    av = as ? aq(as, !0) : null,
    aw = af.pages.dck,
    ax = r(q("div", "mkf-g"), { x: 0, y: 0, w: 0, h: 0 });
  (aj.el.append(ax), x(ax, "dck-nen", 292, 142, 880, 514), x(ax, "ds-nen", 915, 155, 245, 489));
  let ay = r(q("div", "mkf-kep mkf-kep-c"), { x: 304, y: 154, w: 596, h: 206 });
  (ay.append(aw.pose),
    ax.append(ay),
    o(
      ax,
      aw.root.querySelector(".kf-dck-gain-title").textContent,
      "mkf-giua mkf-toi",
      491,
      379,
      219,
      27,
    ));
  let az = [
      ["Tấn công", "attack", 318, 383],
      ["Phòng thủ", "defence", 433, 507],
      ["Sinh lực", "hp", 548, 605],
      ["Nội lực", "mp", 663, 714],
      ["Thể lực", "sp", 778, 831],
    ],
    aA = r(q("div", "mkf-dck-hang"), { x: 312, y: 421, w: 584, h: 27 });
  ax.append(aA);
  let aB = az.map(([bU]) => {
      let bV = q("span", "mkf-dck-cap"),
        bW = q("span", "mkf-vang");
      return (bV.append(q("span", "mkf-ngoc", bU), bW), aA.append(bV), bW);
    }),
    aC = () => {
      let bU = 18;
      for (
        aA.style.removeProperty("font-size");
        aA.clientWidth > 0 && aA.scrollWidth > aA.clientWidth && bU > 11;
      )
        aA.style.fontSize = --bU + "px";
    };
  typeof ResizeObserver == "function" && new ResizeObserver(aC).observe(aA);
  let aD = [
      [323, 454],
      [610.5, 741.5],
    ].map(([bU, bV]) => [
      o(ax, "", "mkf-ngoc", bU, 460.5, 180, 27),
      o(ax, "", "mkf-vang", bV, 460.5, 50, 27),
    ]),
    aE = j(ax, "mkf-vang", 312, 500, 580, 50);
  aE.textContent = aw.root.querySelector(".kf-dck-intro").textContent;
  let aF = r(q("div", "mkf-icon"), { x: 318, y: 583, w: 50, h: 50 });
  ax.append(aF);
  let aG = j(ax, "mkf-cam", 382, 566, 510, 75);
  ((aG.style.whiteSpace = "pre-line"),
    (aG.textContent = aw.root.querySelector(".kf-dck-skill-text").textContent));
  let aH = i({
      kieu: "to",
      ct: aw.learnBtn.dataset.ct,
      chu: aw.learnBtn.textContent,
      x: 937.5,
      y: 569,
      khe: { y: 5 },
      vao: ax,
      onBam: () => aw.learnBtn.click(),
    }),
    aI = d({
      x: 920,
      y: 160,
      w: 235,
      h: 404,
      dongCao: 33,
      khe: 10,
      kieu: "tron",
      vao: ax,
      ds: aw.rows,
      veDong: (bU, bV, bW) => nt(bW, "Thức " + (bV + 1), bV + 1),
      onChon: (bU, bV) => {
        aw.api.readOnly || ((aw.follow = !1), (aw.view = bV + 1), aw.render());
      },
    }),
    aJ = () => {
      let bU = aw.rows[aw.view - 1];
      if (!bU) return;
      (aI.rows.forEach((bX, bY) => {
        (bX.classList.toggle("is-xong", bY + 1 <= aw.st.grade),
          bX.classList.toggle("is-chon", bY + 1 === aw.view));
      }),
        az.forEach(([, bX], bY) => (aB[bY].textContent = "+" + bU[bX])),
        aC());
      let bV = aw.data.special;
      [
        ["skillCachKhong", "skillCachKhong"],
        ["skillTuHang", "skillTuHang"],
      ].forEach(([bX, bY], bZ) => {
        ((aD[bZ][0].textContent = aw.skillInfo(bV[bX]).name),
          (aD[bZ][1].textContent = "+" + bU[bY]));
      });
      let bW = aw.skillInfo(bV.skillHoatHuyet);
      ((aF.style.backgroundImage = 'url("' + a4(bW.icon) + "\x22)"),
        aF.classList.toggle("mkf-xam", !aw.st.hoatHuyet),
        aH.datChu(aw.learnBtn.textContent),
        aH.datTat(aw.learnBtn.disabled),
        aH.classList.toggle("hidden", aw.learnBtn.classList.contains("hidden")));
    };
  (z(aw, "render", aJ),
    (aF.dataset.vlTap = "1"),
    aw.api.skillTip && aw.api.skillTip(aF, () => ({ skill: { id: ln, isLearn: 1 } })),
    aF.addEventListener("click", () => {
      let bU = ah ? null : ad.game.skillBar;
      if (bU && bU.known(ln) && bU.bar && !bU.known(ln).slot) {
        let bV = bU.bar.findIndex((bW) => !bW);
        bV >= 0 && bU.place(ln, bV + 1);
      }
    }));
  let aK = af.pages.ttk,
    aL = r(q("div", "mkf-g"), { x: 0, y: 0, w: 0, h: 0 });
  (aj.el.append(aL), x(aL, "dck-nen", 292, 142, 880, 514), x(aL, "ds-nen", 915, 155, 245, 489));
  let aM = r(q("div", "mkf-kep mkf-kep-c"), { x: 304, y: 154, w: 596, h: 206 });
  (aM.append(aK.pose), aL.append(aM));
  let aN = o(aL, "", "mkf-toi mkf-ttk-ten", 312, 160, 300, 27),
    aO = [aK.doubleLine, aK.tamPhapLine].map((bU, bV) => {
      let bW = o(aL, "", "mkf-ttk-dong", 640, 160 + 30 * bV, 255, 27);
      return ((bW.dataset.vlTap = "1"), a8(bW), [bU, bW]);
    });
  o(aL, ko, "mkf-giua mkf-toi", 491, 379, 219, 27);
  let aP = r(q("div", "mkf-dck-hang"), { x: 312, y: 421, w: 584, h: 27 });
  aL.append(aP);
  let aQ = [
      ["Tấn công", "attack"],
      ["Phòng thủ", "defence"],
      ["Sinh lực", "hp"],
      ["Nội lực", "mp"],
      ["Thể lực", "sp"],
    ],
    aR = aQ.map(([bU]) => {
      let bV = q("span", "mkf-dck-cap"),
        bW = q("span", "mkf-vang");
      return (bV.append(q("span", "mkf-ngoc", bU), bW), aP.append(bV), bW);
    }),
    aS = [
      [323, 454],
      [610.5, 741.5],
    ].map(([bU, bV]) => [
      o(aL, "", "mkf-ngoc", bU, 460.5, 180, 27),
      o(aL, "", "mkf-vang", bV, 460.5, 120, 27),
    ]),
    aT = j(aL, "mkf-vang", 312, 500, 580, 75),
    aU = o(aL, "", "mkf-ttk-dong", 312, 590, 580, 27),
    aV = Array.from({ length: 7 }, (bU, bV) => {
      let bW = o(aL, "", "mkf-ttk-dong", 312, 190 + 24 * bV, 300, 24);
      return ((bW.dataset.vlTap = "1"), a8(bW), bW);
    });
  ((aU.dataset.vlTap = "1"),
    a8(aU),
    r(aK.tickBox, { x: 625, y: 226, w: 272, h: 110 }),
    aK.tickBox.classList.add("mkf-ttk-tick"),
    aL.append(aK.tickBox),
    r(aU, { x: 520, y: 600, w: 372, h: 27 }));
  let aW = [318, 378].map((bU, bV) => {
    let bW = r(q("div", "mkf-icon mkf-ttk-sk"), { x: bU, y: 590, w: 50, h: 50 });
    ((bW.dataset.vlTap = "1"), (bW.dataset.ct = aK.skSlots[bV].node.dataset.ct));
    let bX = q("span", "mkf-ttk-no");
    (bW.append(bX), aL.append(bW));
    let bY = () => ((aK.table && aK.table.dacSkills) || [])[bV] || null,
      bZ = () => !!bY() && aK.dacOn().some((c1) => c1.item === bY().item);
    a8(bW);
    let c0 = () =>
      !!(
        bY() &&
        bY().id > 0 &&
        aK.api.skillTip &&
        aK.api.skillTip(bW, () => ({ skill: { id: bY().id, isLearn: bZ() ? 1 : 0 } }))
      );
    return (
      bV === 1 &&
        bW.addEventListener("click", () => {
          let c1 = ah ? null : ad.game.skillBar,
            c2 = bY() ? bY().id : 0;
          if (c2 && c1 && c1.known(c2) && c1.bar && !c1.known(c2).slot) {
            let c3 = c1.bar.findIndex((c4) => !c4);
            c3 >= 0 && c1.place(c2, c3 + 1);
          }
        }),
      { e: bW, so: bX, ganTip: c0, tip: !1 }
    );
  });
  (r(aK.hnSlot.root, { x: 438, y: 590 }),
    aK.hnSlot.root.classList.add("mkf-ttk-hn"),
    aL.append(aK.hnSlot.root));
  let aX = i({
      kieu: "to",
      ct: aK.learnBtn.dataset.ct,
      chu: aK.learnBtn.textContent,
      x: 937.5,
      y: 569,
      khe: { y: 5 },
      vao: aL,
      onBam: () => aK.learnBtn.click(),
    }),
    aY = d({
      x: 920,
      y: 160,
      w: 235,
      h: 404,
      dongCao: 33,
      khe: 10,
      kieu: "tron",
      vao: aL,
      ds: Array.from({ length: aK.max }, (bU, bV) => ({ id: bV + 1 })),
      veDong: (bU, bV, bW) => nt(bW, "Thức " + (bV + 1), bV + 1),
      onChon: (bU, bV) => {
        aK.api.readOnly || ((aK.follow = !1), (aK.view = bV + 1), aK.render());
      },
    }),
    aZ = () => {
      let bU = aK.table,
        bV = bU && bU.rows[aK.view - 1];
      if (!bV) return;
      (aY.rows.forEach((bZ, c0) => {
        (bZ.classList.toggle("is-xong", c0 + 1 <= aK.st.grade),
          bZ.classList.toggle("is-chon", c0 + 1 === aK.view));
      }),
        (aN.textContent = aK.title.textContent));
      for (let [bZ, c0] of aO)
        ((c0.textContent = bZ.textContent),
          c0.classList.toggle("is-on", bZ.classList.contains("is-on")),
          c0.classList.toggle("is-khoa", bZ.classList.contains("is-khoa")),
          a7(c0, a9(bZ) || c0.textContent));
      let bW = aK.st.double ? 2 : 1,
        bX = aK.view >= aK.max && aK.dacOn().some((c1) => c1.topX2);
      (aQ.forEach(([, c1], c2) => {
        let c3 = bX && c2 < 3;
        ((aR[c2].textContent = "+" + bV[c1] * bW * (c3 ? 2 : 1)),
          aR[c2].classList.toggle("mkf-xanh", c3));
      }),
        bU.skills.forEach((c1, c2) => {
          ((aS[c2][0].textContent = c1.name),
            (aS[c2][1].textContent = "+" + (c2 === 0 ? bV.chienY : bV.voThan) * bW));
        }),
        aV.forEach((c1, c2) => {
          let c3 = aK.dacLines[c2];
          (c1.classList.toggle("hidden", !c3),
            (c1.textContent = c3 ? c3.text : ""),
            c1.classList.toggle("is-on", !!c3 && c3.tone === "green"),
            a7(c1, c3 ? c3.tip : ""));
        }),
        (aT.textContent = bU.intro));
      let bY = !aK.progress.classList.contains("hidden");
      (aU.classList.toggle("hidden", !bY),
        (aU.textContent = aK.progress.textContent + "\x20" + aK.progressNum.textContent),
        a7(aU, a9(aK.progress)),
        aW.forEach((c1, c2) => {
          let { e: c3, so: c4 } = c1,
            c5 = aK.skSlots[c2],
            c6 = c5.node.querySelector("img");
          ((c3.style.backgroundImage =
            c6 && c6.getAttribute("src") ? 'url("' + c6.getAttribute("src") + "\x22)" : ""),
            c3.classList.toggle("mkf-xam", !!c6 && c6.classList.contains("kf-gray")),
            (c4.textContent = c2 === 0 ? aK.rage.textContent : ""),
            (c1.tip = c1.tip || c1.ganTip()),
            a7(c3, c1.tip ? "" : a9(c5.node)));
        }),
        aX.datChu(aK.learnBtn.textContent),
        aX.datTat(aK.learnBtn.disabled),
        aX.classList.toggle("hidden", aK.learnBtn.classList.contains("hidden")));
    };
  z(aK, "render", aZ);
  let b0 = af.pages.ck,
    b1 = r(q("div", "mkf-g mkf-g-ck"), { x: 0, y: 0, w: 0, h: 0 });
  (aj.el.append(b1), x(b1, "dck-nen", 292, 142, 880, 514), x(b1, "ds-nen", 915, 155, 245, 489));
  let b2 = r(q("div", "mkf-kep mkf-ck-vong"), { x: 304, y: 154, w: 202, h: 207 });
  b2.style.backgroundImage = 'url("' + b0.bg.src + "\x22)";
  let b3 = q("div", "mkf-ck-giu");
  (b3.append(b0.figure.node, b0.movie.img),
    b2.append(b3),
    b1.append(b2),
    o(b1, b0.root.querySelector(".kf-ck-title").textContent, "mkf-cam", 520, 158, 370, 27));
  let b4 = i({
      kieu: "nho",
      chu: "Trước",
      x: 520,
      y: 192,
      w: 90,
      khe: { x: 5 },
      vao: b1,
      onBam: () => b0.prevBtn.click(),
    }),
    b5 = o(b1, "", "mkf-vang mkf-giua", 615, 198, 190, 27),
    b6 = i({
      kieu: "nho",
      chu: "Sau",
      x: 810,
      y: 192,
      w: 90,
      khe: { x: 5 },
      vao: b1,
      onBam: () => b0.nextBtn.click(),
    });
  (o(b1, b0.root.querySelector(".kf-ck-exp-label").textContent, "mkf-ngoc", 520, 243, 90, 27),
    x(b1, "ln-thanh", 610, 246, 290, 23));
  let b7 = r(q("div", "mkf-day mkf-i-ln-day"), { x: 624, y: 253, w: 0, h: 8 });
  b1.append(b7);
  let b8 = o(b1, "", "mkf-inter mkf-giua", 610, 249, 290, 15),
    b9 = i({
      kieu: "to",
      chu: b0.actBtn.textContent,
      x: 610,
      y: 285,
      khe: { y: 5 },
      vao: b1,
      onBam: () => b0.actBtn.click(),
    });
  o(b1, b0.root.querySelector(".kf-ck-head").textContent, "mkf-toi", 312, 370, 590, 27);
  let ba = [
      [
        ["Tấn công", "attack"],
        ["Phòng thủ", "defence"],
        ["Bạo kích", "crit"],
        ["Né tránh", "dodge"],
      ],
      [
        ["Sinh lực tối đa", "hp"],
        ["Nội lực tối đa", "mp"],
        ["Thể lực tối đa", "sp"],
      ],
    ]
      .map((bU, bV) => {
        let bW = r(q("div", "mkf-dck-hang"), { x: 312, y: 403 + 32 * bV, w: 584, h: 27 });
        return (
          b1.append(bW),
          bU.map(([bX, bY]) => {
            let bZ = q("span", "mkf-dck-cap"),
              c0 = q("span", "mkf-vang");
            return (bZ.append(q("span", "mkf-ngoc", bX), c0), bW.append(bZ), [bY, c0]);
          })
        );
      })
      .flat(),
    bb = j(b1, "mkf-vang", 312, 470, 580, 90);
  ((bb.style.fontSize = "13px"), (bb.style.lineHeight = "18px"));
  let bc = r(q("div", "mkf-icon"), { x: 318, y: 583, w: 50, h: 50 });
  (b1.append(bc), (bc.dataset.vlTap = "1"), a8(bc));
  let bd = j(b1, "mkf-cam", 382, 566, 510, 75);
  ((bd.style.whiteSpace = "pre-line"),
    b0.api.skillTip && b0.api.skillTip(bc, () => ({ skill: { id: rn, isLearn: 1 } })),
    (bc.dataset.ct = "kungfu.ck.kynang"),
    bc.addEventListener("click", () => {
      let bU = ah ? null : ad.game.skillBar;
      if (bU && bU.known(rn) && bU.bar && !bU.known(rn).slot) {
        let bV = bU.bar.findIndex((bW) => !bW);
        bV >= 0 && bU.place(rn, bV + 1);
      }
    }));
  let bf = Array.from({ length: 8 }, (bU, bV) => {
      let bW = o(b1, "", "mkf-ttk-dong mkf-ck-dong is-on", 310, 158 + 24 * bV, 205, 24);
      return ((bW.dataset.vlTap = "1"), a8(bW), bW);
    }),
    bg = d({
      x: 920,
      y: 160,
      w: 235,
      h: 404,
      dongCao: 33,
      khe: 10,
      kieu: "tron",
      vao: b1,
      ds: Array.from({ length: b0.max }, (bU, bV) => ({ id: bV + 1 })),
      veDong: (bU, bV, bW) => nt(bW, "Tầng " + (bV + 1), bV + 1),
      onChon: (bU, bV) => {
        b0.follow = !1;
        let bW = bV + 1;
        ((b0.view = { tier: bW, seg: bW === b0.st.tier ? Math.min(b0.segs, b0.st.seg + 1) : 1 }),
          b0.render());
      },
    }),
    bh = () => {
      let bU = b0.table,
        bV = bU && bU.rows[b0.view.tier - 1];
      if (!bV) return;
      (bg.rows.forEach((bX, bY) => {
        (bX.classList.toggle(
          "is-xong",
          bY + 1 < b0.st.tier || (bY + 1 === b0.st.tier && b0.st.seg >= b0.segs),
        ),
          bX.classList.toggle("is-chon", bY + 1 === b0.view.tier));
      }),
        (b5.textContent = b0.level.textContent),
        b4.datTat(b0.prevBtn.disabled),
        b6.datTat(b0.nextBtn.disabled));
      let bW = b0.pageInfo();
      ((b7.style.width =
        Math.round(262 * (bW.max > 0 ? Math.max(0, Math.min(bW.now, bW.max)) / bW.max : 0)) + "px"),
        (b8.textContent = b0.barNum.textContent),
        b9.datChu(b0.actBtn.textContent),
        (b9.dataset.ct = b0.actBtn.dataset.ct || ""),
        b9.datTat(b0.actBtn.disabled),
        b9.classList.toggle("hidden", b0.actBtn.classList.contains("hidden")));
      for (let [bX, bY] of ba) bY.textContent = String(bV[bX]);
      ((bb.textContent = bU.intro),
        (bc.style.backgroundImage = 'url("' + a4(bU.skill.icon) + "\x22)"),
        bc.classList.toggle("mkf-xam", b0.st.tier < 1),
        bf.forEach((bZ, c0) => {
          let c1 = b0.dacLines[c0];
          (bZ.classList.toggle("hidden", !c1),
            bZ.classList.toggle("is-on", !!c1 && !c1.tat),
            bZ.classList.toggle("is-khoa", !!c1 && !!c1.tat),
            (bZ.textContent = c1 ? ho(c1.text) : ""),
            a7(bZ, c1 ? c1.tip : ""));
        }),
        (bd.textContent =
          b0.root.querySelector(".kf-ck-skill-name").textContent + "\x0a" + bU.skill.desc));
    };
  z(b0, "render", bh);
  let bi = Se(aj, af.pages.th),
    bj = af.pages.ca,
    bk = r(q("div", "mkf-g mkf-g-ca"), { x: 0, y: 0, w: 0, h: 0 });
  (aj.el.append(bk),
    x(bk, "dg-nen", 288.5, 139.25, 886, 519.5),
    x(bk, "ds-nen", 915, 155, 245, 489),
    x(bk, "dg-stat", 302, 152, 230, 170),
    o(bk, "Thuộc tính thêm", "mkf-ngoc mkf-giua", 363, 150, 108, 27));
  let bl = [
      ["Tấn công", "attack"],
      ["Phòng thủ", "defence"],
      ["Sinh lực", "hp"],
      ["Nội lực", "mp"],
      ["Thể lực", "sp"],
    ],
    bm = bl.map(
      ([bU], bV) => (
        o(bk, bU, "mkf-ngoc", 312, 182.5 + 28 * bV, 90, 27),
        o(bk, "", "mkf-vang mkf-giua mkf-so", 407, 185 + 28 * bV, 115, 22)
      ),
    ),
    bo = j(bk, "mkf-cam", 302, 335, 230, 310);
  ((bo.style.textAlign = "left"), x(bk, "dg-info", 542, 152, 360, 497));
  let bp = r(q("div", "mkf-ca-bg"), { x: 552, y: 162, w: 340, h: 93.5 }),
    bq = bj.balls.map((bU) => {
      let bV = r(q("div", "mkf-ca-ball"), {
        x: (parseFloat(bU.style.left) - 3) * 0.85,
        y: (parseFloat(bU.style.top) - 2) * 0.85,
        w: 22,
        h: 22,
      });
      return (bp.append(bV), bV);
    }),
    br = o(bp, "", "mkf-trang", 14, 74, 120, 20);
  bk.append(bp);
  let bs = j(bk, "mkf-ca-gt", 552, 260, 340, 140);
  x(bk, "dg-skill", 552, 404, 340, 110);
  let bu = r(q("div", "mkf-icon"), { x: 566, y: 432, w: 54, h: 54 });
  bk.append(bu);
  let bv = o(bk, "", "mkf-cam", 632, 413, 255, 27);
  (o(bk, "Độ khó", "mkf-ngoc", 632, 445, 75, 27), o(bk, ":", "mkf-ngoc", 712, 445, 4, 27));
  let bw = o(bk, "", "", 721, 445, 140, 27);
  (o(bk, "Cấp thưởng", "mkf-ngoc", 632, 477, 75, 27), o(bk, ":", "mkf-ngoc", 712, 477, 4, 27));
  let bx = r(q("div", "mkf-sao"), { x: 721, y: 478.7, w: 140, h: 24 }),
    by = Array.from({ length: 5 }, (bU, bV) => x(bx, "sao-luc", 29.1 * bV, 0, 24, 23.6));
  bk.append(bx);
  let bz = r(q("div", "mkf-icon mkf-ca-tt"), { x: 566, y: 550, w: 54, h: 54 });
  ((bz.dataset.vlTap = "1"),
    bk.append(bz),
    (bu.dataset.vlTap = "1"),
    Z(bj.api, bu, () => bj.tipThien(bj.selected)),
    Z(bj.api, bz, () => bj.tipThanTrao()));
  let bA = j(bk, "mkf-cam", 632, 530, 255, 115);
  bA.style.textAlign = "left";
  let bB = i({
      kieu: "to",
      ct: bj.hiddenBtn.dataset.ct,
      chu: bj.hiddenBtn.textContent,
      x: 937.5,
      y: 499,
      khe: { y: 5 },
      vao: bk,
      onBam: () => bj.hiddenBtn.click(),
    }),
    bC = o(bk, bj.hiddenDone.textContent, "mkf-xanh mkf-giua", 937.5, 515, 200, 18);
  bC.style.lineHeight = "18px";
  let bD = o(bk, "", "mkf-xanh mkf-giua", 925, 533, 225, 36);
  ((bD.style.whiteSpace = "pre"), (bD.style.lineHeight = "18px"));
  let bE = i({
      kieu: "to",
      ct: bj.learnBtn.dataset.ct,
      chu: bj.learnBtn.textContent,
      x: 937.5,
      y: 569,
      khe: { y: 5 },
      vao: bk,
      onBam: () => bj.learnBtn.click(),
    }),
    bF = d({
      x: 920,
      y: 160,
      w: 235,
      h: 330,
      dongCao: 33,
      khe: 10,
      kieu: "tron",
      vao: bk,
      ds: Array.from({ length: 9 }, (bU, bV) => ({ id: bV + 1 })),
      veDong: (bU, bV, bW) => nt(bW, "Tầng " + (bV + 1), bV + 1),
      onChon: (bU, bV) => bj.select(bV + 1, !0),
    }),
    bG = () => {
      let bU = bj.table,
        bV = bU && bU.rows[bj.selected - 1];
      if (!bV) return;
      let bW = bj.st;
      (bF.rows.forEach((bY, bZ) => {
        (bY.classList.toggle("is-xong", bZ + 1 <= bW.grade),
          bY.classList.toggle("is-chon", bZ + 1 === bj.selected));
      }),
        bq.forEach((bY, bZ) => bY.classList.toggle("is-on", bZ < bW.grade)),
        (br.textContent = bU.label),
        (bs.textContent = bU.intro),
        bl.forEach(([, bY], bZ) => (bm[bZ].textContent = "+" + bV[bY])),
        (bo.textContent = bV.desc),
        (bv.textContent = "Tầng " + bj.selected + ":\x20" + bV.name),
        (bw.textContent = bV.degree.text),
        (bw.style.color = bV.degree.color));
      let bX = In(bV.reward.text);
      (by.forEach((bY, bZ) => bY.classList.toggle("hidden", bZ >= bX)),
        (bu.style.backgroundImage = 'url("' + a4(bV.icon) + "\x22)"),
        bu.classList.toggle("mkf-xam", bj.selected > bW.grade),
        (bz.style.backgroundImage = 'url("' + a4(bU.thanTrao.icon) + "\x22)"),
        bz.classList.toggle("mkf-xam", bW.grade < bU.rows.length),
        (bA.textContent = bU.thanTrao.note),
        bE.datTat(bj.learnBtn.disabled),
        bB.classList.toggle("hidden", bj.hiddenBtn.classList.contains("hidden")),
        bB.datTat(bj.hiddenBtn.disabled),
        bC.classList.toggle("hidden", bj.hiddenDone.classList.contains("hidden")),
        (bD.textContent = bj.hiddenPts.textContent),
        bD.classList.toggle("hidden", bj.hiddenPts.classList.contains("hidden")));
    };
  z(bj, "render", bG);
  let bH = af.pages.pl,
    bI = null,
    bJ = null,
    bK = () => {};
  if (bH) {
    ((bI = r(q("div", "mkf-g mkf-g-pl"), { x: 0, y: 0, w: 0, h: 0 })),
      aj.el.append(bI),
      x(bI, "dck-nen", 292, 142, 880, 514),
      x(bI, "ds-nen", 915, 155, 245, 489));
    let bU = r(q("div", "mkf-kep mkf-kep-c"), { x: 304, y: 154, w: 596, h: 206 });
    (bU.append(bH.pose, bH.movie.img), bI.append(bU));
    let bV = o(bI, "", "mkf-toi mkf-ttk-ten", 312, 160, 300, 27),
      bW = [bH.kichThuat, bH.thienChuong, bH.chan].map((c5, c6) => {
        let c7 = o(bI, "", "mkf-ttk-dong", 580, 160 + 30 * c6, 315, 27);
        return ((c7.dataset.vlTap = "1"), a8(c7), [c5, c7]);
      }),
      bX = m({
        chu: "Dùng Phi Long Thám Vân Thủ",
        ct: "kungfu.pl.dung",
        x: 610,
        y: 468,
        khe: { y: 10 },
        vao: bI,
        onDoi: () => bH.useBox.click(),
      }),
      bY = r(q("div", "mkf-dck-hang"), { x: 312, y: 421, w: 584, h: 27 });
    bI.append(bY);
    let bZ = aQ.map(([c5]) => {
        let c6 = q("span", "mkf-dck-cap"),
          c7 = q("span", "mkf-vang");
        return (c6.append(q("span", "mkf-ngoc", c5), c7), bY.append(c6), c7);
      }),
      c0 = r(q("div", "mkf-icon"), { x: 318, y: 460, w: 50, h: 50 });
    ((c0.dataset.vlTap = "1"), a8(c0), bI.append(c0));
    let c1 = o(bI, "", "mkf-ngoc", 382, 470, 300, 27),
      c2 = j(bI, "mkf-vang", 312, 510, 580, 51);
    c2.style.cssText += "font-size:14px;line-height:17px";
    let c3 = o(bI, "", "mkf-ttk-dong", 312, 600, 580, 27);
    ((c3.dataset.vlTap = "1"), a8(c3));
    let c4 = i({
      kieu: "to",
      ct: bH.learnBtn.dataset.ct,
      chu: bH.learnBtn.textContent,
      x: 937.5,
      y: 569,
      khe: { y: 5 },
      vao: bI,
      onBam: () => bH.learnBtn.click(),
    });
    ((bJ = d({
      x: 920,
      y: 160,
      w: 235,
      h: 404,
      dongCao: 33,
      khe: 10,
      kieu: "tron",
      vao: bI,
      ds: Array.from({ length: bH.max }, (c5, c6) => ({ id: c6 + 1 })),
      veDong: (c5, c6, c7) => nt(c7, "Tầng " + (c6 + 1), c6 + 1),
      onChon: (c5, c6) => {
        if (bH.api.readOnly) {
          bK();
          return;
        }
        ((bH.follow = !1), (bH.view = c6 + 1), bH.render());
      },
    })),
      (bK = () => {
        let c5 = bH.table,
          c6 = c5 && c5.rows[bH.view - 1];
        if (!c6) return;
        let c7 = bH.api.readOnly && bH.st.grade < 1;
        (bJ.rows.forEach((c9, ca) => {
          (c9.classList.toggle("is-xong", ca + 1 <= bH.st.grade),
            c9.classList.toggle("is-chon", !c7 && ca + 1 === bH.view));
        }),
          (bV.textContent = bH.level.textContent));
        for (let [c9, ca] of bW)
          ((ca.textContent = c9.textContent.replace(/\n/g, "\x20")),
            ca.classList.toggle("is-on", c9 === bH.chan),
            a7(ca, a9(c9) || ca.textContent));
        (bX.datBat(bH.st.use),
          bX.datTat(bH.useBox.disabled),
          aQ.forEach(([, cb], cc) => (bZ[cc].textContent = "+" + (c7 ? 0 : c6[cb]))),
          (c0.style.backgroundImage = 'url("' + a4(c5.skillIcon) + "\x22)"),
          c0.classList.toggle("mkf-xam", bH.st.grade < 1),
          a7(c0, a9(bH.skillSlot.node)),
          (c1.textContent = c5.skillName),
          (c2.textContent = c5.intro));
        let c8 = !bH.progress.classList.contains("hidden");
        (c3.classList.toggle("hidden", !c8),
          (c3.textContent = bH.progress.textContent + "\x20" + bH.progressNum.textContent),
          a7(c3, a9(bH.progress)),
          c4.datChu(bH.learnBtn.textContent),
          c4.datTat(bH.learnBtn.disabled),
          c4.classList.toggle("hidden", bH.learnBtn.classList.contains("hidden")),
          bX.el.classList.toggle("hidden", bH.useBox.classList.contains("hidden")));
      }),
      z(bH, "render", bK));
  }
  let bL = we(ad, aj, af.pages.gl18, ah),
    bM = Le(aj.el, af.pages.lm);
  Be(ad, bM, af.pages.lm, ah);
  let bN = af.pages.bm ? Ue(ad, aj, af.pages.bm) : null,
    bO = af.pages.stp ? Ee(ad, aj, af.pages.stp) : null,
    bP = Ae(ad, aj, af.pages.tuha, ah),
    bQ = {};
  (af.pages.tq && (bQ.tq = Ie(ad, aj, af.pages.tq, ah)),
    af.pages.nh && (bQ.nh = _e(ad, aj, af.pages.nh)),
    af.pages.ct && (bQ.ct = Oe(ad, aj, af.pages.ct)),
    af.pages.bq && (bQ.bq = Ke(ad, aj, af.pages.bq)),
    ah ||
      (pt(ad, aw, "dck"),
      pt(ad, ar, "dugu"),
      as && pt(ad, as, "dugu"),
      bN && pt(ad, af.pages.bm, "pl"),
      bO && pt(ad, af.pages.stp, "pl"),
      pt(ad, af.pages.gl18, "gl18"),
      pt(ad, aK, "ttk"),
      pt(ad, af.pages.lm, "lm"),
      pt(ad, b0, "ck"),
      po(b0),
      Ne(af.pages.th, (c5, c6) => pt(ad, c5, c6)),
      pt(ad, af.pages.tuha, "tuha"),
      bQ.ct && pt(ad, af.pages.ct, "pl"),
      bQ.bq && (Pe(af.pages.bq, (c5, c6) => pt(ad, c5, c6)), mn(ad, af.pages.bq)),
      pt(ad, bj, "ttk", "mkf-ln-ca"),
      bH && pt(ad, bH, "pl"),
      af.pages.nh && pt(ad, af.pages.nh, "pl"),
      mn(ad, ar),
      mn(ad, bj),
      as && mn(ad, as)));
  let bR = () =>
      (ah ? af.dangMo() : !ai.classList.contains("hidden") && ai.classList.contains("kf-on")) &&
      (On.includes(af.current) || (bH && af.current === "pl")),
    bS = "";
  function bT() {
    let c5 = bR();
    if ((ai.classList.toggle("mkf-an", c5), c5)) {
      let c6 = !aj.mo || bS !== af.current;
      if (((bS = af.current), aj.mo || aj.hien(), c6)) {
        (ap(),
          au.g.classList.toggle("hidden", af.current !== "dugu"),
          av && av.g.classList.toggle("hidden", af.current !== "jy"),
          ax.classList.toggle("hidden", af.current !== "dck"),
          aL.classList.toggle("hidden", af.current !== "ttk"),
          b1.classList.toggle("hidden", af.current !== "ck"),
          bk.classList.toggle("hidden", af.current !== "ca"),
          bI && bI.classList.toggle("hidden", af.current !== "pl"),
          bN &&
            (bN.g.classList.toggle("hidden", af.current !== "bm"),
            af.current === "bm" && (bN.datDs(), bN.ve())),
          bO &&
            (bO.g.classList.toggle("hidden", af.current !== "stp"),
            af.current === "stp" && (bO.datDs(), bO.ve())),
          bL.g.classList.toggle("hidden", af.current !== "gl18"),
          bi.g.classList.toggle("hidden", af.current !== "th"),
          bP.g.classList.toggle("hidden", af.current !== "tuha"),
          bM.g.classList.toggle("hidden", af.current !== "lm"));
        for (let [c7, c8] of Object.entries(bQ)) c8.g.classList.toggle("hidden", af.current !== c7);
        bQ[af.current]
          ? bQ[af.current].datDs()
          : af.current === "tuha"
            ? bP.datDs()
            : af.current === "dugu"
              ? au.datDs()
              : af.current === "jy"
                ? av.datDs()
                : af.current === "dck"
                  ? aI.datDs(aw.rows)
                  : af.current === "ck"
                    ? bg.datDs(Array.from({ length: b0.max }, (c9, ca) => ({ id: ca + 1 })))
                    : af.current === "ttk"
                      ? aY.datDs(Array.from({ length: aK.max }, (c9, ca) => ({ id: ca + 1 })))
                      : af.current === "lm"
                        ? bM.datDs()
                        : af.current === "th"
                          ? bi.datDs()
                          : af.current === "ca"
                            ? bF.datDs(
                                Array.from({ length: bj.rows.length || 9 }, (c9, ca) => ({
                                  id: ca + 1,
                                })),
                              )
                            : af.current === "pl"
                              ? bJ.datDs(
                                  Array.from({ length: bH.max }, (c9, ca) => ({ id: ca + 1 })),
                                )
                              : bL.datDs();
      }
      bQ[af.current]
        ? bQ[af.current].ve()
        : af.current === "tuha"
          ? bP.ve()
          : af.current === "dugu"
            ? au.ve()
            : af.current === "jy"
              ? av.ve()
              : af.current === "dck"
                ? aJ()
                : af.current === "ck"
                  ? bh()
                  : af.current === "ttk"
                    ? aZ()
                    : af.current === "lm"
                      ? bM.ve()
                      : af.current === "th"
                        ? bi.ve()
                        : af.current === "ca"
                          ? bG()
                          : af.current === "pl"
                            ? bK()
                            : bL.ve();
    } else aj.mo && ((bS = ""), bL.dongChon(), aj.an(), ai.classList.contains("hidden") || ac(ai));
  }
  (new MutationObserver(bT).observe(ai, {
    attributes: !0,
    attributeFilter: ["class"],
    subtree: !0,
  }),
    bT());
}
function Kn(ad, af, ag, ah, ai) {
  af.classList.add("mk-che");
  let aj = r(q("div", "mkf-keo"), { x: ag, y: ah, w: ai, h: 56 });
  ((aj.dataset.keo = ""), ad.append(aj), y(ad, aj));
}
function pt(ad, af, ag, ah = "") {
  let ai = af.learn,
    aj = ag === "dck",
    ak = ag === "gl18",
    al = ag === "ttk" || ag === "ck" || ag === "th" || ag === "tuha" || ag === "pl" || ag === "lm",
    am = ag === "lm",
    an = ag === "th" ? 22 : 0;
  ai.ask = jt;
  let ao = v({ ten: "mkf-ln", an: !0 });
  ah && ao.classList.add(ah);
  let ap = r(q("div", "mkf-che"), { x: 0, y: 0, w: 1280, h: 720 });
  (ao.append(ap),
    ak
      ? (x(ao, "ln-gl-nen", 385.25, 101.5, 461.5, 551.5),
        x(ao, "ln-gl-tieu", 491, 79, 250, 60),
        Kn(ao, ap, 385, 79, 462))
      : (x(ao, "ln-dg-nen", 409.25, 37, 461.5, 649), Kn(ao, ap, 409, 37, 462)));
  let aq = r(
    q("div", "mkf-td"),
    ak ? { x: 570, y: 93, w: 92, h: 41 } : { x: 594, y: 49, w: 92, h: 41 },
  );
  (aq.append(s(am ? "Tu luyện" : "Lĩnh ngộ", "tieu-de")), ao.append(aq));
  let ar = t(u(q("button", "mk-close"), 80, 80));
  ((ar.type = "button"),
    ar.setAttribute("aria-label", "Đóng"),
    r(ar, ak ? { x: 811, y: 80 } : { x: 827, y: 35 }),
    ar.addEventListener("click", () => ai.askClose()),
    ao.append(ar));
  let as = (aR, aS, aT, aU = 125) => {
      let aV = j(ao, "mkf-vang", aS, aT, 394, aU);
      aV.style.whiteSpace = "pre-line";
      for (let aW of aR.children) {
        let aX = q("span", aW.classList.contains("kf-red") ? "mkf-do" : "", aW.textContent);
        aV.append(aX);
      }
      return aV;
    },
    at = [...ai.root.querySelectorAll(".kf-learn-note")],
    au = null,
    av = null,
    aw,
    ax = (aR) => {
      (x(ao, "ln-gl-dai", 408, aR - 1, 413, 50),
        x(ao, "ln-gl-thanh", 502.75, aR + 7.5, 230.5, 29.5));
      let aS = r(q("div", "mkf-day mkf-i-ln-day"), { x: 525, y: aR + 18, w: 0, h: 8 });
      ao.append(aS);
      let aT = o(ao, "", "mkf-inter mkf-giua", 506, aR + 14, 224, 15);
      return (aU, aV) => {
        let aW = aV > 0 ? Math.max(0, Math.min(aU, aV)) / aV : 0;
        ((aS.style.width = Math.round(185 * aW) + "px"),
          (aT.textContent = Math.max(0, Math.min(aU, aV)) + "/" + aV));
      };
    },
    ay = (aR) => {
      if (ak) return ax(aR);
      x(ao, "ln-thanh", 433, aR, 414, 23);
      let aS = r(q("div", "mkf-day mkf-i-ln-day"), { x: 452, y: aR + 7, w: 0, h: 8 });
      ao.append(aS);
      let aT = o(ao, "", "mkf-inter mkf-giua", 433, aR + 3, 414, 15);
      return (aU, aV) => {
        let aW = aV > 0 ? Math.max(0, Math.min(aU, aV)) / aV : 0;
        ((aS.style.width = Math.round(375 * aW) + "px"),
          (aT.textContent = Math.max(0, Math.min(aU, aV)) + "/" + aV));
      };
    };
  if (ak)
    (h({ chu: "Miêu tả chiêu thức", x: 419, y: 144, w: 394, vao: ao }),
      (au = j(ao, "mkf-ngoc", 419, 176, 394, 50)),
      as(at[at.length - 1], 419, 234, 75),
      h({ chu: "Chúc phúc lĩnh ngộ", x: 419, y: 311, w: 394, vao: ao }),
      (aw = ay(338)));
  else {
    if (aj)
      (h({ chu: "Lĩnh ngộ điểm cơ duyên", x: 443, y: 99, w: 394, vao: ao }),
        (av = ay(131)),
        as(at[0], 443, 159),
        h({ chu: "Chúc phúc lĩnh ngộ", x: 443, y: 289, w: 394, vao: ao }),
        (aw = ay(321)),
        as(at[1], 443, 349));
    else {
      if (am)
        (h({ chu: ai.t.desc, x: 443, y: 99, w: 394, vao: ao }),
          (au = j(ao, "mkf-cam", 443, 131, 394, 35)),
          h({ chu: ai.t.lucky, x: 443, y: 171, w: 394, vao: ao }),
          (aw = ay(203)),
          as(at[at.length - 1], 443, 231, 160));
      else {
        (h({
          chu: ag === "pl" ? "Hướng dẫn võ công" : "Miêu tả chiêu thức",
          x: 443,
          y: 99,
          w: 394,
          vao: ao,
        }),
          (au = j(ao, "mkf-cam", 443, 131, 394, 125 - an)),
          h({ chu: "Chúc phúc lĩnh ngộ", x: 443, y: 261 - an, w: 394, vao: ao }),
          (aw = ay(293 - an)));
        let aR = as(at[at.length - 1], 443, 321 - an, an ? 107 : void 0);
        an && (aR.style.lineHeight = "1.15");
      }
    }
  }
  ak
    ? x(ao, "ln-gl-info", 407, 393, 418, 161)
    : aj
      ? x(ao, "dck-dk", 431, 444.25, 418, 134.5)
      : ao.append(r(q("div", "mkf-dk"), { x: 432, y: 406, w: 416, h: an ? 128 : 172 }));
  let az = ak ? 412 : aj ? 457 : 417,
    aA = o(ao, "", "mkf-vp-ten", ak ? 396 : 429, az, ak ? 118 : 100, 45),
    aB = c({ x: ak ? 425 : 449, y: az + 45, co: 60, vao: ao });
  a6(aB.el, () =>
    ai.view && ai.view.itemId > 0
      ? { id: ai.view.itemId, count: Math.max(ai.view.itemHave || 0, 1) }
      : null,
  );
  let aC = o(ao, "", "mkf-inter mkf-giua mkf-trang", ak ? 439.5 : 463, az + 90, 31, 15),
    aD = ak
      ? ["ĐK ngộ", "Tiêu hao", "Thành công"]
      : am
        ? ["Điều kiện", "Tiêu hao", "Thành công"]
        : aj || al
          ? ["Điều kiện ngộ", "Tiêu hao", "Thành công"]
          : ["Điều kiện ngộ", "Tiêu hao", "Thành công", "Chân khí tiêu hao"],
    aE = ak ? 422.5 : aj ? 458.5 : 418.5,
    aF = aD.map(
      (aS, aT) => (
        o(ao, aS, "mkf-ngoc", ak ? 506 : 530, aE + 40 * aT, 125, 27),
        ak
          ? (ao.append(r(q("div", "mkf-o-dien"), { x: 589, y: 421 + 40 * aT, w: 224, h: 30 })),
            o(ao, "", "mkf-slab-1", 599, aE + 40 * aT + 1, 204, 25))
          : o(ao, "", "mkf-slab-1", 660, aE + 40 * aT - 1, 185, 25)
      ),
    ),
    aG = i({
      kieu: "to",
      chu: am ? ai.t.start : "Bắt Đầu",
      x: ak ? 408 : aj ? 423 : 431,
      y: ak ? 565 : 598,
      w: aj ? 138 : 200,
      h: 65,
      khe: { x: 5 },
      vao: ao,
      onBam: () => ai.startBtn.click(),
    }),
    aH = i({
      kieu: "to",
      chu: "Tự động",
      x: ak ? 626 : aj ? 571 : 649,
      y: ak ? 565 : 598,
      w: aj ? 138 : 200,
      h: 65,
      khe: { x: 5 },
      vao: ao,
      onBam: () => ai.autoBtn.click(),
    }),
    aI = ag === "ck" ? ai.root.querySelector(".kf-ck-direct") : null,
    aJ = aI ? m({ chu: aI.textContent, x: 443, y: 545, vao: ao, onDoi: () => aI.click() }) : null,
    aK = aj
      ? i({
          kieu: "to",
          chu: "Lĩnh ngộ",
          x: 719,
          y: 598,
          w: 138,
          h: 65,
          khe: { x: 5 },
          vao: ao,
          onBam: () => ai.directBtn.click(),
        })
      : null,
    aL = ai.danBox
      ? m({ chu: ai.danLabel.textContent, x: 445, y: 541, vao: ao, onDoi: () => ai.danBox.click() })
      : null;
  aL && ((aL.el.dataset.vlTap = "1"), a7(aL.el, a9(ai.danLabel)));
  let aM = ai.buyBtn
      ? i({
          kieu: "nho",
          chu: ai.buyBtn.textContent,
          x: 742,
          y: 537,
          w: 96,
          vao: ao,
          onBam: () => ai.buyBtn.click(),
        })
      : null,
    aN = () => {
      (aL && (aL.datBat(ai.danOn), aL.datTat(ai.danBox.disabled)),
        aM &&
          (aM.datTat(ai.buyBtn.disabled),
          aM.classList.toggle("hidden", ai.buyBtn.classList.contains("hidden"))),
        aG.datTat(ai.startBtn.disabled),
        aH.datChu(ai.autoBtn.textContent),
        aH.datTat(ai.autoBtn.disabled),
        aK && aK.datTat(ai.directBtn.disabled),
        aJ && aJ.datBat(aI.classList.contains("is-on")));
    },
    aO = () => {
      let aS = ai.view;
      if (!aS) return;
      (au && (au.textContent = aS.desc || ""),
        av && av(aS.jiyuan || 0, aS.jiyuanMax || 0),
        aw(aS.lucky, aS.luckyMax),
        (aA.textContent = aS.itemName),
        aB.datDo({ hinh: a4(aS.itemIcon), tat: !aS.itemEnough, nhan: aS.itemName }),
        (aC.textContent = aS.itemHave > 0 ? String(aS.itemHave) : ""));
      let aT = (aU) => (aU.length > 1 ? aU[1] : { text: aU[0].text.replace(/^[^:]*:\s*/, "") });
      if (
        ((aj || ak || al ? [0, 1, 2] : [0, 1, 3, 2]).forEach((aU, aV) => {
          let aW = aT(aS.lines[aU] || [{ text: "" }]);
          ((aF[aV].textContent = am ? aW.text.replace(/^Lục Mạch /, "") : aW.text),
            (aF[aV].dataset.mau = aW.tone || ""),
            (aF[aV].style.whiteSpace = aW.text.includes("\x0a") ? "pre-line" : ""),
            aF[aV].classList.toggle("mkf-2d", aW.text.includes("\x0a")));
        }),
        ak)
      ) {
        let aU = /^(.*?)\s*Thành công:\s*(\S+)$/.exec((aS.lines[2] && aS.lines[2][0].text) || "");
        aF[2].textContent = aU ? aU[2] + "   ·   " + aU[1] : aF[2].textContent;
      }
      aN();
    },
    aP = () => {
      let aS = ai.visible;
      (aS && ao.classList.contains("hidden") && w(ao),
        ao.classList.toggle("hidden", !aS),
        aS && (ac(ao), aO()));
    };
  (z(ai, "open", aP),
    z(ai, "close", aP),
    z(ai, "finishClose", aP),
    z(ai, "show", aO),
    (ai.slider = (aS, aT) => {
      aT && aP();
      let aU = ["0px", "720px"].join("\x20");
      return A(
        [...ao.children]
          .filter((aV) => aV !== ap)
          .map((aV) =>
            aV.animate(
              aT
                ? [{ translate: aU }, { translate: "0px 0px" }]
                : [{ translate: "0px 0px" }, { translate: aU }],
              { duration: 1000, easing: "ease-in-out", fill: "both" },
            ),
          ),
      );
    }),
    (ai.float = (aS) => n(aS)));
  let aQ = new MutationObserver(aN);
  for (let aS of [ai.startBtn, ai.autoBtn, ai.directBtn, ai.danBox, ai.buyBtn])
    aS && aQ.observe(aS, { attributes: !0, childList: !0, characterData: !0, subtree: !0 });
  return ao;
}
function po(ad) {
  let af = !1;
  z(ad, "openTisu", () => {
    let ag = ad.tisu;
    if (af || !ag) return;
    af = !0;
    let ah = e({
        tieuDe: ag.win.querySelector(".kf-title-text").textContent,
        w: 500,
        h: 340,
        tieuDeW: 202,
        hoaVan: !1,
        ten: "mkf-ck-toc",
        onDong: () => ag.close(),
      }),
      ai = ah.x,
      aj = ah.y;
    ah.them(r(q("div", "mk-bang"), { x: ai + 20, y: aj + 39, w: 460, h: 211 }));
    let ak = c({ x: ai + 34, y: aj + 62, vao: ah.el });
    a6(ak.el, () => (ag.item ? { id: ag.item.id, count: Math.max(ag.have, 1) } : null));
    let al = o(ah.el, "", "mkf-cam", ai + 110, aj + 60, 360, 27),
      am = j(ah.el, "mkf-vang", ai + 110, aj + 92, 360, 90);
    am.style.whiteSpace = "pre-line";
    let an = j(ah.el, "mkf-xanh", ai + 34, aj + 190, 432, 40),
      ao = [
        [ag.oneBtn, 30],
        [ag.allBtn, 185],
        [ag.win.querySelector(".kf-ck-tisu-cancel"), 340],
      ].map(([ar, as]) => [
        ar,
        i({
          kieu: "nho",
          ct: ar.dataset.ct,
          chu: ar.textContent,
          x: ai + as,
          y: aj + 270,
          w: 130,
          khe: { x: 25 },
          vao: ah.el,
          onBam: () => ar.click(),
        }),
      ]),
      ap = () => {
        (ak.datDo({
          hinh: ag.item ? a4(ag.item.icon) : "",
          so: ag.have,
          tat: ag.have <= 0,
          nhan: ag.item ? ag.item.name : "",
        }),
          (al.textContent = ag.itemName.textContent));
        let ar = ag.win.querySelector(".kf-ck-tisu-k").textContent.split("\x0a");
        ((am.textContent = ag.vals.textContent
          .split("\x0a")
          .map((as, at) => (ar[at] || "") + "\x20" + as)
          .join("\x0a")),
          (an.textContent = ag.desc.textContent));
        for (let [as, at] of ao) at.datTat(as.disabled);
      },
      aq = () => {
        ag.visible ? (ah.hien(), ap()) : ah.an();
      };
    (z(ag, "open", aq), z(ag, "close", aq), z(ag, "show", ap), aq());
  });
}
function mn(ad, af) {
  let ag = !1;
  z(af, "askHidden", () => {
    let ah = af.hiddenPanel;
    if (ag || !ah) return;
    ag = !0;
    let ai = ah.text || D,
      aj = v({ ten: "mkf-an-bang", an: !0 }),
      ak = r(q("div", "mkf-che"), { x: 0, y: 0, w: 1280, h: 720 });
    (aj.append(ak),
      x(aj, "an-than", 409.25, 111.25, 461.5, 526.5),
      x(aj, "an-nen", 413, 90, 454, 546),
      Kn(aj, ak, 413, 90, 454));
    let al = r(q("div", "mkf-td"), { x: 518.5, y: 100, w: 243, h: 41 });
    (al.append(s("Kích hoạt thuộc tính ẩn", "tieu-de")), aj.append(al));
    let am = t(u(q("button", "mk-close"), 80, 80));
    ((am.type = "button"),
      am.setAttribute("aria-label", "Đóng"),
      r(am, { x: 827, y: 87 }),
      am.addEventListener("click", () => ah.close()),
      aj.append(am),
      h({ chu: ai.answer.replace(/:\s*$/, ""), x: 443, y: 151, w: 394, vao: aj }));
    let an = j(aj, "mkf-xanh", 443, 183, 394, 75);
    x(aj, "an-o", 432, 268, 416, 102);
    let ao = [c({ x: 506, y: 289, vao: aj }), c({ x: 714, y: 289, vao: aj })];
    ao.forEach((as, at) =>
      a6(as.el, () => {
        let au = ah.faces[at];
        return au && au.good ? { id: au.good.id, count: Math.max(au.have, 1) } : null;
      }),
    );
    let ap = [
      o(aj, "", "mkf-inter mkf-giua mkf-trang", 520, 324, 31, 15),
      o(aj, "", "mkf-inter mkf-giua mkf-trang", 728, 324, 31, 15),
    ];
    (j(aj, "mkf-cam", 433, 392, 414, 125).append(
      q("span", "mkf-cam", ai.cond),
      q("span", "mkf-xanh", ai.gain),
    ),
      x(aj, "an-ke", 433, 536.5, 414, 1),
      i({
        kieu: "to",
        ct: ah.activeBtn.dataset.ct,
        chu: ai.active,
        x: 540,
        y: 547,
        vao: aj,
        onBam: () => ah.activeBtn.click(),
      }));
    let aq = () => {
        ((an.textContent = ah.goodsText.textContent + "，" + ai.canActive),
          ah.faces.forEach((as, at) => {
            (ao[at].datDo({
              hinh: as.good ? a4(as.good.icon) : "",
              tat: as.have === 0,
              nhan: as.good ? as.good.name : "",
            }),
              (ap[at].textContent = as.have > 0 ? String(as.have) : ""));
          }));
      },
      ar = () => {
        let as = ah.visible;
        (as && aj.classList.contains("hidden") && w(aj),
          aj.classList.toggle("hidden", !as),
          as && (ac(aj), aq()));
      };
    (z(ah, "open", ar), z(ah, "close", ar), z(ah, "setGoods", aq), ar());
  });
}
export { Ua as dung, za as dungXem };
