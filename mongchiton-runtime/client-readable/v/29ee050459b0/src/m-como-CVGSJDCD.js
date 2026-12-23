import { f as c } from "./chunk-6W54ZZM5.js";
import { A, G as e, W as f, r as g, s as h, t as i } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import { a as k, b as l } from "./chunk-QFW2SN56.js";
import "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import { A as m } from "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
var Q = 5,
  V = 3,
  M = 42,
  R = 47,
  I = V * R - (R - M),
  j = 275,
  Z = 194,
  tt = 10;
function et(n) {
  return new Promise((p) => {
    let r = document.createElement("link");
    ((r.rel = "stylesheet"),
      (r.href = m(n)),
      (r.onload = () => p(!0)),
      (r.onerror = () => p(!1)),
      document.head.appendChild(r));
  });
}
function F(p, r) {
  let s = !1;
  new MutationObserver(() => {
    s ||
      ((s = !0),
      queueMicrotask(() => {
        ((s = !1), r());
      }));
  }).observe(p, {
    childList: !0,
    subtree: !0,
    characterData: !0,
    attributes: !0,
    attributeFilter: ["class", "disabled", "style"],
  });
}
function u(p, r, s) {
  return h(g("div", p, r), s);
}
function J(n, p) {
  return (
    n.replaceChildren(
      ...String(p)
        .split(/(\d+)/)
        .filter(Boolean)
        .map((r) => (/^\d+$/.test(r) ? g("span", "cmo-so", r) : r)),
    ),
    n
  );
}
function nt(p) {
  let r = (H) => p.querySelector(H),
    s = A({
      tieuDe: r(".pb-title").textContent,
      x: 199,
      y: 77,
      w: 870,
      h: 575,
      tieuDeW: 385,
      ten: "cmo",
      onDong: () => r(".pb-close").click(),
    }),
    v = s.el;
  v.append(g("div", "cmo-nen"), g("div", "cmo-ke"));
  let [w, z] = r(".pb-list-head").textContent.split(/\s{2,}/);
  v.append(
    u("cmo-dau", w, { x: 239, y: 136.5, w: 280 }),
    u("cmo-dau", z || "", { x: 539, y: 136.5, w: 180 }),
  );
  let B = c({
    x: 229,
    y: 170,
    w: 500,
    h: 395,
    dongCao: 43,
    khe: 5,
    kieu: "tron",
    vao: v,
    veDong(H, K, L) {
      (L.classList.add("cmo-dong"),
        L.classList.toggle("is-chon", H.chon),
        L.append(
          u("cmo-cot cmo-ten", H.ten, { x: 0, w: 300 }),
          J(u("cmo-cot", "", { x: 300, w: 200 }), H.cap),
        ),
        L.addEventListener("click", () => H.pc.click()));
    },
  });
  (B.el.classList.add("cmo-ds"),
    v.append(u("cmo-quy-tac", r(".pb-como-rule-label").textContent, { x: 771, y: 153, w: 236 })));
  let C = c({
    x: 752,
    y: 195,
    w: 303,
    h: 355,
    dongCao: 1,
    kieu: "tron",
    ds: [],
    vao: v,
    veDong() {},
  });
  C.el.classList.add("cmo-loi");
  let D = C.el.querySelector(".mk-ds-noi"),
    E = r(".pb-como-enter");
  e({
    chu: E.textContent,
    kieu: "nho-vang",
    x: 540,
    y: 582,
    w: 200,
    h: 40,
    vao: v,
    onBam: () => E.click(),
  });
  function G() {
    if (p.classList.contains("hidden")) {
      s.an();
      return;
    }
    let H = [...r(".pb-como-list").children].map((L) => ({
      pc: L,
      chon: L.classList.contains("is-selected"),
      ten: L.querySelector(".pb-como-name").textContent,
      cap: (L.querySelector(".pb-como-grade").textContent.match(/\d+/g) || [])
        .map((N) => "Cấp " + N)
        .join(" - "),
    }));
    (B.datDs(H, !0), B.datChon(H.findIndex((L) => L.chon)));
    let K = r(".pb-como-info .pb-info-des");
    (D.replaceChildren(g("div", "cmo-loi-chu", K ? K.textContent : "")),
      C.vs.update(D.firstChild.offsetHeight),
      s.mo || s.hien());
  }
  (F(p, G), G());
}
function ot(p) {
  let z = (ak) => p.querySelector(ak),
    D = A({
      tieuDe: z(".pb-title").textContent,
      x: 163,
      y: 147,
      w: 562,
      h: 473,
      tieuDeW: 300,
      ten: "rum",
      onDong: () => z(".pb-close").click(),
    }),
    G = D.el;
  G.append(g("div", "rum-nen"));
  let a0 = u("rum-dai-dien", "", { x: 218, y: 211, w: 51, h: 51 });
  G.append(a0);
  let a1 = {};
  for (let [ak, al, am, an, ao] of [
    ["leader", ".pb-ask-l1", 300, 209, 195],
    ["level", ".pb-ask-l2", 500, 209, 180],
    ["guild", ".pb-ask-l3", 300, 236, 195],
    ["party", ".pb-ask-l4", 500, 236, 180],
  ]) {
    let ap = u("rum-truong", "", { x: am, y: an, w: ao });
    (ap.append(g("span", "rum-nhan-tt", z(al).textContent)),
      (a1[ak] = ap.appendChild(g("span", "rum-gia-tri"))),
      G.append(ap));
  }
  let a2 = G.appendChild(u("rum-moi", "", { x: 182, y: 293, w: 524 })),
    a3 = G.appendChild(u("rum-ten-pb", "", { x: 367, y: 338, w: 154 }));
  for (let [aq, ar, as, at] of [
    ["Cấp", 213, 375, 50],
    ["Số lần", 213, 410, 50],
    ["Trạng thái", 447, 376.5, 75],
    ["Thưởng", 447, 410, 70],
  ]) {
    let au = i(aq, "cmo-nhan");
    (h(au, { x: ar, y: as, w: at }), (au.style.position = "absolute"), G.append(au));
  }
  let a4 = G.appendChild(u("rum-gia-tri rum-so", "", { x: 264, y: 375, w: 154 })),
    a5 = G.appendChild(u("rum-gia-tri rum-so", "", { x: 264, y: 410, w: 154 })),
    a6 = [];
  for (let av = 0; av < Q; av++)
    a6.push(G.appendChild(u("rum-sao", "", { x: 527 + av * 30.75, y: 411.7 })));
  let a7 = g("button", "rum-kieu");
  ((a7.type = "button"), h(a7, { x: 528, y: 375, w: 147, h: 30 }));
  let a8 = a7.appendChild(g("span", "rum-kieu-chu"));
  a7.append(g("i", "rum-mui"));
  let a9 = h(g("div", "rum-menu hidden"), { x: 528, y: 407, w: 147 });
  for (let aw of p.querySelectorAll(".pb-ask-mode-menu .pb-mode-item")) {
    let ax = a9.appendChild(g("button", "rum-menu-dong", aw.textContent));
    ((ax.type = "button"),
      ax.addEventListener("click", () => {
        (aw.click(), a9.classList.add("hidden"));
      }));
  }
  (a7.addEventListener("click", () => a9.classList.toggle("hidden")),
    G.append(a7, a9),
    G.appendChild(u("rum-hoi", z(".pb-ask-question").textContent, { x: 241, y: 478, w: 250 })));
  let aa = z(".pb-ask-count-label").textContent.replace("：", ":\x20"),
    ab = G.appendChild(u("rum-dem", "", { x: 583, y: 478, w: 120 })),
    ac = e({
      chu: z(".pb-ask-agree").textContent,
      kieu: "vang",
      x: 270,
      y: 535,
      w: 150,
      h: 65,
      vao: G,
      onBam: () => z(".pb-ask-agree").click(),
    });
  e({
    chu: z(".pb-ask-refuse").textContent,
    kieu: "to",
    x: 460,
    y: 535,
    w: 150,
    h: 65,
    vao: G,
    onBam: () => z(".pb-ask-refuse").click(),
  });
  let ad = g("div", "rum-doi");
  ((ad.style.height = j + I + tt - Z + "px"), G.append(ad, g("div", "rum-doi-tieu-de")));
  let ae = i(p.querySelector(".pb-ask-side .pb-title").textContent, "tieu-de");
  (G.append(h(ae, { x: 830, y: 177, w: 268 })), ae.classList.add("rum-doi-chu"));
  let af = [
    [747, 140],
    [887, 50],
    [937, 110],
    [1047, 100],
  ];
  z(".pb-ask-list-head")
    .textContent.split(/\s{2,}/)
    .forEach((ay, az) => G.append(u("rum-dau", ay, { x: af[az][0], y: 238.5, w: af[az][1] })));
  let ag = c({
    x: 747,
    y: j,
    w: 410,
    h: I,
    dongCao: M,
    khe: R - M,
    kieu: "tron",
    rong: 400,
    vao: G,
    thanh: { x: 385, y: 0, h: I },
    veDong(ay, az, aA) {
      (aA.classList.add("rum-dong"),
        ay.forEach((aB, aC) =>
          aA.append(u("rum-c rum-c" + (aC + 1), aB.chu, { x: af[aC][0] - 747, w: af[aC][1] })),
        ),
        ay[3].st && aA.lastChild.classList.add("rum-st" + ay[3].st));
    },
  });
  ag.el.classList.add("rum-ds");
  let ah = "",
    ai = null;
  function aj() {
    if (p.classList.contains("hidden")) {
      ((ah = ""), (ai = null), D.an(), a9.classList.add("hidden"));
      return;
    }
    a0.style.backgroundImage = z(".pb-ask-head").style.backgroundImage;
    for (let aE of Object.keys(a1)) a1[aE].textContent = z(".pb-ask-" + aE).textContent;
    let ay = z(".pb-ask-invite").firstChild;
    ay !== ai && ((ai = ay), (ah = ""));
    let az = z(".pb-ask-invite").textContent;
    ((a2.textContent = az), (a3.textContent = (/【(.*)】/.exec(az) || ["", ""])[1]));
    let aA = [...z(".pb-ask-info").children].map((aF) => aF.textContent);
    ((a4.textContent = aA[0] || ""), (a5.textContent = aA[1] || ""));
    let aB = ((aA[2] || "").match(/★/g) || []).length;
    (a6.forEach((aF, aG) => aF.classList.toggle("is-tat", aG >= aB)),
      (a8.textContent = z(".pb-ask-mode-value").textContent),
      (a7.disabled = z(".pb-ask-mode-btn").disabled),
      J(ab, aa + z(".pb-ask-count").textContent),
      ac.datTat(z(".pb-ask-agree").disabled));
    let aC = [...p.querySelectorAll(".pb-ask-row")].map((aF) => {
        let aG = /pb-ask-st(\d+)/.exec(aF.querySelector(".pb-ask-c4").className);
        return [
          aF.querySelector(".pb-ask-c1").textContent,
          aF.querySelector(".pb-ask-c2").textContent.replace(/cấp$/, ""),
          aF.querySelector(".pb-ask-c3").textContent,
          aF.querySelector(".pb-ask-c4").textContent,
        ].map((aH, aI) => ({ chu: aH, st: aI === 3 && aG ? aG[1] : "" }));
      }),
      aD = JSON.stringify(aC);
    (aD !== ah && (ag.datDs(aC, ah !== ""), (ah = aD)),
      D.mo || (a9.classList.add("hidden"), D.hien()));
  }
  (F(p, aj), aj());
}
async function it(p) {
  await et("css/m/como.css");
  let r = (w, x) => {
      let z = p.ui.querySelector(w);
      if (z) {
        x(z);
        return;
      }
      let B = new MutationObserver(() => {
        let C = p.ui.querySelector(w);
        C && (B.disconnect(), x(C));
      });
      B.observe(p.ui, { childList: !0 });
    },
    s = (w) => (w.classList.add("cmo-an"), w);
  (r(".pb-como-win", (w) => nt(s(w))), r(".pb-ask", (w) => ot(s(w))));
  let v = !1;
  p.bus.on("instance:como-confirm", (w) => {
    ((w.handled = !0),
      !v &&
        ((v = !0),
        f({ chu: w.lines.join("\x0a"), dongY: k, huy: l, nutDongY: "vang" }).then((x) => {
          ((v = !1), x && w.go());
        })));
  });
}
export { it as dung };
