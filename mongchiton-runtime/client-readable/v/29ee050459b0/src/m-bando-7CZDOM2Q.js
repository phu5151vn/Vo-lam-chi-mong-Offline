import { f as e } from "./chunk-6W54ZZM5.js";
import {
  A as f,
  C as g,
  D as h,
  G as i,
  I as j,
  r as k,
  s as l,
  t as m,
  u as n,
  w as o,
} from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import "./chunk-QFW2SN56.js";
import "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import { A as p } from "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
var D = { x: 304, y: 179, w: 592, h: 497 },
  q = { x: 228, y: 129, w: 824, h: 547 },
  w = { x: 916, y: 189, w: 260, h: 427, row: 43, gap: 5 },
  ft = 376,
  yt = 62,
  gt = { mob: "Điểm đánh quái" };
function wt(r) {
  return new Promise((t) => {
    let v = document.createElement("link");
    ((v.rel = "stylesheet"),
      (v.href = p(r)),
      (v.onload = () => t(!0)),
      (v.onerror = () => t(!1)),
      document.head.appendChild(v));
  });
}
function U(r, t, x, y) {
  let z = m(r, "nhan");
  return (
    l(z, { x: t, y: x, w: y }),
    (z.style.position = "absolute"),
    (z.style.textAlign = "center"),
    z
  );
}
function S(r, t, x, y) {
  let z = m(r, "the-chon");
  return (
    l(z, { x: t, y: x, w: y }),
    (z.style.position = "absolute"),
    (z.style.textAlign = "center"),
    z
  );
}
async function Lt(W) {
  let a0 = W.ui.querySelector(".wm-window");
  if (!a0) return;
  (await wt("css/m/bando.css"), (a0.style.display = "none"));
  let a1 = (aL) => a0.querySelector(aL),
    a2 = a1(".wm-close"),
    a3 = [...a0.querySelectorAll(".wm-tab")],
    a4 = a1(".wm-map-box"),
    a5 = a1(".wm-art-view"),
    a6 = a1(".wm-art"),
    a7 = [...a0.querySelectorAll(".wm-goto-input")],
    a8 = a1(".wm-goto .wm-btn"),
    a9 = a1(".wm-npc-list"),
    aa = [...a0.querySelectorAll(".wm-check")],
    ab = a1(".wm-scene-name"),
    ac = a1(".wm-tag"),
    ad = W.game;
  function ae(aL) {
    ad.banDoDi = (ad.banDoDi || 0) + 1;
    try {
      return aL();
    } finally {
      ad.banDoDi--;
    }
  }
  let af = f({
      tieuDe: "Bản đồ",
      x: 64,
      y: 38,
      w: 1152,
      h: 668,
      tieuDeW: 385,
      ten: "bdm",
      onDong: () => a2.click(),
    }),
    ag = af.el,
    ah = h({ x: 84, y: 119, w: 1112, h: 567, vao: ag }),
    ai = k("div", "bdm-nen bdm-nen-hien"),
    aj = k("div", "bdm-nen bdm-nen-gioi");
  ag.append(ai, aj);
  let ak = 0,
    al = g({
      ds: ["Hiện tại", "Thế giới"],
      x: 459.5,
      y: 71,
      kieu: "ngang",
      vao: ag,
      chon: 0,
      onChon: (aL) => {
        (al.datChon(aL), a3[aL].click(), aH());
      },
    }),
    am = k("div", "bdm-hien");
  (ag.append(am),
    am.append(
      S("Tìm tọa độ", 151, 137, 86),
      S("Hiển thị bộ lọc", 137, 315, 115),
      S("Hiện tại", 332, 137, 65),
      S("NPC ở khu vực hiện tại", 957, 137, 178),
      U("X", 116, 199, 10),
      U("Y", 201, 199, 10),
    ));
  let an = S("", 450, 140, 300),
    ao = k("div", "bdm-trang-thai");
  (l(ao, { x: 758, y: 143, w: 118 }), am.append(an, ao));
  let ap = [136, 221].map((aL) => {
    let aM = k("input", "bdm-nhap");
    return (
      (aM.type = "text"),
      (aM.inputMode = "numeric"),
      (aM.maxLength = 4),
      aM.addEventListener("input", () => {
        aM.value = aM.value.replace(/[^0-9]/g, "");
      }),
      (aM.autocomplete = "off"),
      l(aM, { x: aL, y: 198, w: 50, h: 30 }),
      o(aM, 50, 30, { x: 35 }),
      am.append(aM),
      aM
    );
  });
  for (let aL of ap)
    aL.addEventListener("keydown", (aM) => {
      (aM.stopPropagation(), aM.key === "Enter" && (aL.blur(), aq()));
    });
  function aq() {
    ap[0].value === "" ||
      ap[1].value === "" ||
      ((a7[0].value = ap[0].value), (a7[1].value = ap[1].value), ae(() => a8.click()));
  }
  i({
    chu: "Đến vị trí này",
    kieu: "nho",
    x: 114,
    y: 246,
    w: 160,
    h: 40,
    onBam: aq,
    vao: am,
    khe: { y: 20 },
  });
  let ar = aa.filter((aM) => aM.dataset.filter !== "player"),
    as = ar.map((aM, aN) => {
      let aO = ft + aN * yt,
        aP = gt[aM.dataset.filter] || aM.querySelector(".wm-check-label").textContent,
        aQ = j({
          chu: "",
          x: 114,
          y: aO,
          bat: aM.classList.contains("is-on"),
          khe: { y: 20 },
          onDoi: () => aM.click(),
        }),
        aR = U(aP, 149, aO + 2.5, 200);
      return (
        (aR.style.textAlign = "left"),
        aR.addEventListener("click", () => aQ.el.click()),
        am.append(aQ.el, aR),
        aQ
      );
    }),
    au = k("div", "bdm-map");
  (l(au, D), a4.classList.add("bdm-mapbox"), au.append(a4));
  let av = a1(".wm-ren");
  (av && (av.classList.add("bdm-ren"), au.append(av)), am.append(au));
  let aw = a4.querySelector("canvas"),
    ax = a4.querySelector(".wm-tip");
  (au.addEventListener(
    "click",
    () => {
      ad.banDoDi = (ad.banDoDi || 0) + 1;
    },
    !0,
  ),
    au.addEventListener("click", () => {
      ad.banDoDi--;
    }));
  let ay = () => {
    let aM = Number.parseFloat(aw.style.width) || aw.width || 1,
      aN = Number.parseFloat(aw.style.height) || aw.height || 1;
    ((a4.style.width = aM + "px"),
      (a4.style.height = aN + "px"),
      (a4.style.left = "0px"),
      (a4.style.top = "0px"),
      (a4.style.transform = "scale(" + D.w / aM + ",\x20" + D.h / aN + ")"),
      (ax.style.transformOrigin = "0 0"),
      (ax.style.transform = "scaleX(" + D.h / aN / (D.w / aM) + ")"));
  };
  (new MutationObserver(ay).observe(aw, {
    attributes: !0,
    attributeFilter: ["style", "width", "height"],
  }),
    ay());
  let az = 0,
    aA = [],
    aB = (aM, aN) => {
      let aO = aA.find((aP) => aP.id === aM);
      aO && aO.pc.dispatchEvent(new MouseEvent(aN ? "mouseenter" : "mouseleave"));
    },
    aC = e({
      x: w.x,
      y: w.y,
      w: w.w,
      h: w.h,
      dongCao: w.row,
      khe: w.gap,
      kieu: "tron",
      vao: am,
      veDong(aM, aN, aO) {
        (aO.classList.add("bdm-dong"),
          (aO.dataset.id = String(aM.id)),
          aO.append(k("span", "bdm-dong-trai", aM.sub), k("span", "bdm-dong-phai", aM.name)));
      },
      onChon(aM) {
        (aB(az, !1), (az = aM.id), aB(az, !0), aD.datTat(!1));
      },
    });
  aC.el.classList.add("bdm-ds");
  let aD = i({
      chu: "Tự động đến chỗ này",
      kieu: "nho-vang",
      x: 916,
      y: 626,
      w: 260,
      h: 40,
      tat: !0,
      vao: am,
      onBam: () => {
        let aM = aA.find((aN) => aN.id === az);
        aM && ae(() => aM.pc.click());
      },
    }),
    aE = () => {
      aA = [...a9.querySelectorAll(".wm-npc-row")]
        .filter((aN) => !aN.classList.contains("hidden"))
        .map((aN) => ({
          id: Number(aN.dataset.npc),
          name: aN.querySelector(".wm-row-name").textContent,
          sub: (aN.querySelector(".wm-row-sub") || { textContent: "" }).textContent,
          pc: aN,
        }));
      let aM = aA.findIndex((aN) => aN.id === az);
      (aM < 0 &&
        (aB(az, !1),
        (aM = aA.length > 0 ? 0 : -1),
        (az = aM === 0 ? aA[0].id : 0),
        aD.datTat(aM < 0)),
        aC.datDs(aA, !0),
        aC.datChon(aM));
    },
    aF = k("div", "bdm-gioi");
  (l(aF, q), aF.append(a5), ag.append(aF));
  let aG = () => {
    let aM = Math.min(q.w / a6.offsetWidth, q.h / a6.offsetHeight);
    ((a6.style.transform = "scale(" + aM + ")"),
      (a6.style.transformOrigin = "0 0"),
      (a6.style.position = "absolute"),
      (a6.style.left = (q.w - a6.offsetWidth * aM) / 2 + "px"),
      (a6.style.top = (q.h - a6.offsetHeight * aM) / 2 + "px"));
  };
  ((a5.style.display = "block"), (a5.style.position = "absolute"), (a5.style.inset = "0"), aG());
  function aH() {
    ((ak = a3[1].classList.contains("is-active") ? 1 : 0),
      al.datChon(ak),
      am.classList.toggle("hidden", ak !== 0),
      aF.classList.toggle("hidden", ak !== 1),
      ai.classList.toggle("hidden", ak !== 0),
      aj.classList.toggle("hidden", ak !== 1),
      ah.classList.toggle("hidden", ak !== 0),
      ak === 0 ? ay() : aG());
  }
  function aI() {
    (n(an, ab.textContent || ""),
      (ao.textContent = (ac.textContent || "").replace(/[【】]/g, "")),
      ao.classList.toggle("is-war", ac.classList.contains("is-war")));
  }
  function aJ() {
    (ar.forEach((aM, aN) => as[aN].datBat(aM.classList.contains("is-on"))), aE());
  }
  let aK = (aM, aN, aO) => {
    let aP = !1;
    new MutationObserver(() => {
      aP ||
        ((aP = !0),
        queueMicrotask(() => {
          ((aP = !1), aO());
        }));
    }).observe(aM, aN);
  };
  aK(a9, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["class"] }, aE);
  for (let aM of aa) aK(aM, { attributes: !0, attributeFilter: ["class"] }, aJ);
  for (let aN of a3) aK(aN, { attributes: !0, attributeFilter: ["class"] }, aH);
  (aK(ab, { childList: !0, characterData: !0, subtree: !0 }, aI),
    aK(
      ac,
      { childList: !0, characterData: !0, subtree: !0, attributes: !0, attributeFilter: ["class"] },
      aI,
    ),
    aK(a0, { attributes: !0, attributeFilter: ["class"] }, () => {
      let aO = !a0.classList.contains("hidden");
      aO !== af.mo &&
        (aO ? (aB(az, !1), (az = 0), aH(), aI(), aJ(), af.hien(), ay(), aG()) : af.an());
    }),
    aH(),
    aI(),
    aJ(),
    a0.classList.contains("hidden") || af.hien());
}
export { Lt as dung };
