import { f as c } from "./chunk-6W54ZZM5.js";
import {
  A as d,
  D as e,
  F as f,
  G as g,
  I as i,
  r as k,
  s as l,
  t as m,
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
import { A as n } from "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
var A = { x: 229, y: 170, w: 500, h: 402, row: 43, gap: 5 },
  X = { x: 749, y: 212, w: 280, h: 212 },
  Q = { x: 899, y: 430, w: 130, h: 40 },
  T = { x: 883, y: 497, w: 146, h: 31, row: 36 },
  Z = 5;
function R(p) {
  return new Promise((q) => {
    let r = document.createElement("link");
    ((r.rel = "stylesheet"),
      (r.href = n(p)),
      (r.onload = () => q(!0)),
      (r.onerror = () => q(!1)),
      document.head.appendChild(r));
  });
}
function j(p, q, r, u) {
  let v = m(p, "nhan");
  return (l(v, { x: q, y: r, w: u }), (v.style.position = "absolute"), v);
}
function N(p, q, r, u) {
  let v = k("span", "pbm-cot " + q, p);
  return ((v.style.left = r + "px"), (v.style.width = u + "px"), v);
}
function tt(p) {
  let q = p.querySelector(".pb-col-name"),
    r = q.querySelector("span");
  return {
    pc: p,
    chon: p.classList.contains("is-selected"),
    ten: q.firstChild ? q.firstChild.textContent : "",
    tag: r ? r.textContent : "",
    mauTag: r ? r.style.color : "",
    cap: p.querySelector(".pb-col-level").textContent.replace(/cấp$/, ""),
    nhom: p.querySelector(".pb-col-team").textContent,
    lan: p.querySelector(".pb-col-count").textContent.replace(/lần$/, ""),
  };
}
function Y(p, q, r) {
  let u = !1;
  new MutationObserver(() => {
    u ||
      ((u = !0),
      queueMicrotask(() => {
        ((u = !1), r());
      }));
  }).observe(p, q);
}
function et(u, x) {
  let G = (af) => x.querySelector(af),
    M = d({
      tieuDe: "Truyền tống phó bản",
      x: 199,
      y: 77,
      w: 870,
      h: 575,
      tieuDeW: 385,
      ten: "pbm",
      onDong: () => G(".pb-close").click(),
    }),
    O = M.el;
  (e({ x: 219, y: 122, w: 830, h: 510, vao: O }), O.append(k("div", "pbm-nen")));
  for (let [af, ag, ah] of [
    ["Tên", 239, 180],
    ["Cấp", 439, 80],
    ["Nhóm", 558.5, 41],
    ["Số lần", 658.5, 41],
  ]) {
    let ai = k("div", "pbm-dau", af);
    (l(ai, { x: ag, y: 136.5, w: ah }), O.append(ai));
  }
  let P = c({
    x: A.x,
    y: A.y,
    w: A.w,
    h: A.h,
    dongCao: A.row,
    khe: A.gap,
    kieu: "tron",
    vao: O,
    veDong(aj, ak, al) {
      ((al.cuonToi = () => P.cuonToi(ak)),
        al.classList.add("pbm-dong"),
        al.classList.toggle("is-chon", aj.chon));
      let am = N(aj.ten, "pbm-ten", 10, 90),
        an = N(aj.tag, "pbm-tag", 100, 100);
      (aj.mauTag && !aj.chon && (an.style.color = aj.mauTag),
        al.append(
          am,
          an,
          N(aj.cap, "pbm-so", 200, 100),
          N(aj.nhom, "pbm-nhom", 300, 100),
          N(aj.lan, "pbm-so", 400, 100),
        ),
        al.addEventListener("click", () => aj.pc.click()));
    },
  });
  P.el.classList.add("pbm-ds");
  let S = i({
      chu: "",
      x: 229,
      y: 590,
      khe: { x: 40 },
      bat: !1,
      onDoi: () => G(".pb-check").click(),
      vao: O,
    }),
    a0 = j(G(".pb-check-label").textContent, 264, 592.5, 300);
  (a0.addEventListener("click", () => S.el.click()), O.append(a0));
  let a1 = g({
    chu: G(".pb-rank-btn").textContent,
    kieu: "nho",
    x: 599,
    y: 582,
    w: 130,
    h: 40,
    vao: O,
    khe: { x: 20 },
    onBam: () => G(".pb-rank-btn").click(),
  });
  O.append(l(k("div", "pbm-do-kho", "Độ khó phó bản"), { x: 838, y: 137, w: 103 }));
  let a2 = [];
  for (let aj = 0; aj < Z; aj++) {
    let ak = k("span", "pbm-sao");
    ((ak.style.left = 821 + aj * 29 + "px"), a2.push(ak), O.append(ak));
  }
  let a3 = c({
    x: X.x,
    y: X.y,
    w: X.w,
    h: X.h,
    dongCao: 1,
    kieu: "tron",
    ds: [],
    vao: O,
    veDong() {},
  });
  a3.el.classList.add("pbm-info");
  let a4 = a3.el.querySelector(".mk-ds-noi"),
    a5 = () => {
      let al = (G(".pb-stars").textContent.match(/★/g) || []).length;
      (a2.forEach((ap, aq) => ap.classList.toggle("is-tat", aq >= al)), (a4.textContent = ""));
      let am = [...x.querySelectorAll(".pb-info-reward")],
        an = G(".pb-info-des"),
        ao = k("div", "pbm-noi");
      if (am.length || an) {
        let ap = f({ chu: "Thưởng qua ải", x: 0, y: 0, w: 245 });
        ((ap.el.style.position = "relative"), ao.append(ap.el));
        for (let ar of am) {
          let as = ar.querySelector(".pb-link"),
            at = k("div", "pbm-thuong"),
            au = k("button", "pbm-link", as.textContent);
          ((au.type = "button"),
            (au.dataset.vlTap = "1"),
            au.addEventListener("click", (av) =>
              as.dispatchEvent(
                new MouseEvent("click", { bubbles: !0, clientX: av.clientX, clientY: av.clientY }),
              ),
            ),
            at.append(
              au,
              k(
                "span",
                "pbm-so-luong",
                ar.textContent.slice(as.textContent.length).replace("×", "x"),
              ),
            ),
            ao.append(at));
        }
        let aq = f({ chu: "Hướng dẫn", x: 0, y: 0, w: 245 });
        ((aq.el.style.position = "relative"),
          (aq.el.style.marginTop = "6px"),
          ao.append(aq.el, k("div", "pbm-des", an ? an.textContent : "")));
      }
      (a4.append(ao), a3.vs.update(ao.offsetHeight));
    };
  O.append(j("Trạng thái", 747, 547, 146));
  let a6 = k("button", "pbm-o");
  ((a6.type = "button"), l(a6, { x: 747, y: 579, w: 146, h: 31 }));
  let a7 = k("span", "pbm-o-chu", "");
  (a6.append(a7, k("i", "pbm-o-mui")), O.append(a6));
  let a8 = k("div", "pbm-menu hidden");
  (l(a8, { x: 747, y: 612, w: 146, h: 76 }),
    [...x.querySelectorAll(".pb-mode-item")].map((al, am) => {
      let an = k("button", "pbm-menu-dong", al.textContent);
      return (
        (an.type = "button"),
        (an.style.top = am * 36 + 3 + "px"),
        an.addEventListener("click", () => {
          (al.click(), a8.classList.add("hidden"));
        }),
        a8.append(an),
        an
      );
    }),
    O.append(a8),
    a6.addEventListener("click", () => {
      (ad(), a8.classList.toggle("hidden"));
    }),
    g({
      chu: G(".pb-uy-btn").textContent,
      kieu: "nho",
      ...Q,
      vao: O,
      onBam: () => G(".pb-uy-btn").click(),
    }).classList.add("pbm-uy-btn"));
  let a9 = g({
    chu: G(".pb-enter-btn").textContent,
    kieu: "vang",
    x: 898,
    y: 547,
    w: 131,
    h: 65,
    vao: O,
    onBam: () => G(".pb-enter-btn").click(),
  });
  O.append(j("Độ khó", 749, T.y + 4, 120));
  let aa = k("button", "pbm-o pbm-muc-o");
  ((aa.type = "button"), l(aa, { x: T.x, y: T.y, w: T.w, h: T.h }));
  let ab = k("span", "pbm-o-chu", "");
  (aa.append(ab, k("i", "pbm-o-mui")), O.append(aa));
  let ac = k("div", "pbm-menu pbm-muc-menu hidden");
  O.append(ac);
  let ad = () => {
    ac.classList.add("hidden");
    let al = G(".pb-muc-menu");
    al && !al.classList.contains("hidden") && G(".pb-muc-btn").click();
  };
  aa.addEventListener("click", () => {
    if (!ac.classList.contains("hidden")) {
      ad();
      return;
    }
    (a8.classList.add("hidden"),
      G(".pb-muc-menu").classList.contains("hidden") && G(".pb-muc-btn").click());
    let al = [...x.querySelectorAll(".pb-muc-item")],
      am =
        parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--mk-hit")) || 40,
      an = Math.max(T.row, Math.ceil(am * 0.85));
    (ac.style.setProperty("--pbm-buoc", an + "px"),
      ac.replaceChildren(
        ...al.map((ap, aq) => {
          let ar = ap.classList.contains("is-locked"),
            as = k(
              "button",
              "pbm-menu-dong pbm-muc-dong" + (ar ? " is-khoa" : ""),
              ar ? ap.textContent + " · cấp " + ap.dataset.minLevel : ap.textContent,
            );
          return (
            (as.type = "button"),
            (as.style.top = aq * an + 3 + (an - T.row) / 2 + "px"),
            as.addEventListener("click", () => {
              (ap.click(), ar || ac.classList.add("hidden"));
            }),
            as
          );
        }),
      ));
    let ao = al.length * an + 4;
    (l(ac, { x: T.x, y: T.y - ao - 2, w: T.w, h: ao }), ac.classList.remove("hidden"));
  });
  function ae() {
    if (!!x.classList.contains("hidden")) {
      (M.an(), a8.classList.add("hidden"), ac.classList.add("hidden"));
      return;
    }
    let al = [...G(".pb-list").children].map(tt);
    (P.datDs(al, !0),
      P.datChon(al.findIndex((am) => am.chon)),
      S.datBat(G(".pb-check").classList.contains("is-on")),
      a1.datTat(G(".pb-rank-btn").disabled || G(".pb-rank-btn").classList.contains("is-disabled")),
      (a7.textContent = G(".pb-mode-value").textContent),
      (ab.textContent = G(".pb-muc-value").textContent),
      G(".pb-muc-menu").classList.contains("hidden") && ac.classList.add("hidden"),
      a9.datTat(G(".pb-enter-btn").disabled),
      a5(),
      M.mo || (a8.classList.add("hidden"), M.hien()));
  }
  (Y(
    x,
    {
      childList: !0,
      subtree: !0,
      characterData: !0,
      attributes: !0,
      attributeFilter: ["class", "disabled"],
    },
    ae,
  ),
    ae());
}
function nt(r, u) {
  let x = (a9) => u.querySelector(a9),
    G = d({
      tieuDe: "Ủy thác phó bản",
      x: 300,
      y: 76,
      w: 680,
      h: 560,
      tieuDeW: 300,
      ten: "uym",
      onDong: () => x(".pb-close").click(),
    }),
    H = G.el;
  e({ x: 320, y: 126, w: 640, h: 508, vao: H });
  let M = k("div", "uym-cot");
  (l(M, { x: 330, y: 134, w: 620, h: 410 }), H.append(M));
  let O = g({
      kieu: "tru",
      x: 450,
      y: 325,
      vao: H,
      khe: { x: 10 },
      nhan: "Bớt một lượt",
      onBam: () => x(".pb-uy-minus").click(),
    }),
    P = k("div", "uym-so", "1");
  l(P, { x: 500, y: 320, w: 60, h: 39 });
  let S = g({
      kieu: "cong",
      x: 565,
      y: 325,
      vao: H,
      khe: { x: 10 },
      nhan: "Thêm một lượt",
      onBam: () => x(".pb-uy-plus").click(),
    }),
    a0 = k("div", "uym-con");
  (l(a0, { x: 630, y: 324, w: 320, h: 34 }), H.append(P, a0));
  let a1 = k("div", "uym-nhan uym-abs", "Số lượt");
  (l(a1, { x: 330, y: 324, w: 110, h: 34 }), H.append(a1));
  let a2 = g({
      chu: "Ủy thác",
      kieu: "vang",
      x: 790,
      y: 556,
      w: 160,
      h: 62,
      vao: H,
      onBam: () => x(".pb-uy-go").click(),
    }),
    a3 = g({
      chu: "Huỷ ủy thác",
      kieu: "nho",
      x: 590,
      y: 566,
      w: 170,
      h: 40,
      vao: H,
      khe: { x: 20 },
      onBam: () => x(".pb-uy-cancel").click(),
    }),
    a4 = g({
      chu: "Nhận thưởng",
      kieu: "vang",
      x: 790,
      y: 556,
      w: 160,
      h: 62,
      vao: H,
      onBam: () => x(".pb-uy-claim").click(),
    }),
    a5 = k("div", "uym-note");
  (l(a5, { x: 330, y: 552, w: 440, h: 70 }), H.append(a5));
  let a6 = (a9, aa) => a9.classList.toggle("hidden", !aa),
    a7 = (a9, aa) => a9.datTat(!aa || aa.disabled);
  function a8() {
    if (u.classList.contains("hidden")) {
      G.an();
      return;
    }
    let a9 = k("div", "uym-hero"),
      aa = x(".uy2-hero");
    aa &&
      ((a9.style.backgroundImage = aa.style.backgroundImage),
      a9.append(
        k("div", "uym-ten", aa.querySelector(".pb-uy-head").textContent),
        k("div", "uym-phu", aa.querySelector(".pb-uy-sub").textContent),
      ));
    let ab = [a9],
      ac = [...u.querySelectorAll(".pb-uy-muc-btn")];
    if (ac.length) {
      let ah = k("div", "uym-hang");
      ah.append(k("div", "uym-nhan", "Mức độ"));
      for (let ai of ac) {
        let aj = k(
          "button",
          "uym-mb" +
            (ai.classList.contains("is-on") ? " is-on" : "") +
            (ai.classList.contains("is-locked") ? " is-khoa" : ""),
          ai.textContent,
        );
        ((aj.type = "button"), aj.addEventListener("click", () => ai.click()), ah.append(aj));
      }
      ab.push(ah);
    }
    for (let ak of x(".pb-uy-wrap").children) {
      let al = ["pb-uy-time", "pb-uy-label", "pb-uy-text"].find((am) => ak.classList.contains(am));
      al &&
        !ak.classList.contains("pb-uy-row") &&
        ab.push(
          k(
            "div",
            "uym-dong " +
              al.replace("pb-uy-", "uym-") +
              (ak.classList.contains("is-done") ? " is-xong" : ""),
            ak.textContent,
          ),
        );
    }
    let ad = k("div", "uym-luoi");
    for (let am of u.querySelectorAll(".pb-uy-reward")) {
      let an = k("button", "uym-o");
      ((an.type = "button"), (an.dataset.vlTap = "1"));
      let ao = k("div", "uym-ico");
      ((ao.style.backgroundImage = am.querySelector(".uy2-ico").style.backgroundImage),
        an.append(ao, k("span", "uym-sl", am.querySelector(".uy2-num").textContent)));
      let ap = k("div", "uym-tenvp", am.dataset.name),
        aq = k("div", "uym-vp");
      (an.addEventListener("click", (ar) =>
        am.dispatchEvent(
          new MouseEvent("click", { bubbles: !0, clientX: ar.clientX, clientY: ar.clientY }),
        ),
      ),
        aq.append(an, ap),
        ad.append(aq));
    }
    (ad.children.length && ab.push(ad), M.replaceChildren(...ab));
    let ae = x(".pb-uy-note");
    ((a5.textContent = ae ? ae.textContent : ""), a6(a5, !!ae));
    let af = x(".pb-uy-count");
    for (let ar of [a1, O, P, S, a0, a2]) a6(ar, !!af);
    af &&
      ((P.textContent = x(".pb-uy-n").textContent),
      (a0.textContent = af.lastChild.textContent.trim()),
      a7(O, x(".pb-uy-minus")),
      a7(S, x(".pb-uy-plus")),
      a7(a2, x(".pb-uy-go")));
    let ag = x(".pb-uy-claim");
    (a6(a4, !!ag),
      a6(a3, !!ag && !x(".pb-uy-cancel").classList.contains("hidden")),
      ag && a7(a4, ag),
      G.mo || G.hien());
  }
  (Y(
    u,
    {
      childList: !0,
      subtree: !0,
      characterData: !0,
      attributes: !0,
      attributeFilter: ["class", "disabled"],
    },
    a8,
  ),
    a8());
}
function ot(q, r) {
  let u = (E) => r.querySelector(E),
    v = d({
      tieuDe: "Phó bản lệnh",
      x: 386,
      y: 212,
      w: 530,
      h: 364,
      tieuDeW: 309,
      ten: "plm",
      onDong: () => u(".pb-close").click(),
    }),
    x = v.el;
  x.append(k("div", "plm-nen"));
  let B = k("div", "plm-do");
  l(B, { x: 440, y: 276, w: 422 });
  let C = k("div", "plm-vang");
  (l(C, { x: 456, y: 343, w: 390 }),
    x.append(B, C),
    g({
      chu: u(".pb-lenh-ok").textContent,
      kieu: "vang",
      x: 551,
      y: 491,
      w: 200,
      h: 65,
      vao: x,
      onBam: () => u(".pb-lenh-ok").click(),
    }));
  function D() {
    if (!!r.classList.contains("hidden")) {
      v.an();
      return;
    }
    let E = u(".pb-lenh-head").textContent,
      G = E.indexOf("Lần này");
    ((B.textContent = G > 0 ? E.slice(0, G).trim() : E),
      (C.textContent = [
        G > 0 ? E.slice(G).trim() : "",
        u(".pb-lenh-note").textContent,
        u(".pb-lenh-ask").textContent,
      ]
        .filter(Boolean)
        .join("\x20")),
      v.mo || v.hien());
  }
  (Y(
    r,
    { childList: !0, subtree: !0, characterData: !0, attributes: !0, attributeFilter: ["class"] },
    D,
  ),
    D());
}
var st = {
    text: ".pb-revive-text > div",
    tip: ".pb-revive-tip",
    item: ".pb-revive-item",
    here: ".pb-revive-here",
    town: ".pb-revive-town",
  },
  ct = {
    text: ".pk-rv-text > div",
    tip: ".pk-rv-tip",
    item: ".pk-rv-item",
    here: ".pk-rv-here",
    town: ".pk-rv-town",
    close: ".pk-rv-close",
  };
function J(q, r, u) {
  let x = (P) => r.querySelector(P),
    B = d({
      tieuDe: "Hồi sinh",
      x: 450,
      y: 190,
      w: 380,
      h: 340,
      tieuDeW: 202,
      dong: !!u.close,
      ten: u.close ? "hsm hsm-pk" : "hsm hsm-pb",
      onDong: u.close ? () => x(u.close).click() : void 0,
    }),
    E = B.el;
  E.prepend(k("div", "mk-che"));
  let G = k("div", "hsm-item");
  l(G, { x: 590, y: 245, w: 100, h: 60 });
  let H = k("div", "hsm-loi");
  l(H, { x: 480, y: 318, w: 320 });
  let I = k("div", "hsm-tip");
  (l(I, { x: 480, y: 425, w: 320 }), E.append(G, H, I));
  let L = g({
      chu: x(u.here).textContent,
      kieu: "nho-vang",
      x: 470,
      y: 462,
      w: 160,
      h: 40,
      vao: E,
      khe: { x: 10 },
      onBam: () => x(u.here).click(),
    }),
    M = g({
      chu: x(u.town).textContent,
      kieu: "nho",
      x: 650,
      y: 462,
      w: 160,
      h: 40,
      vao: E,
      khe: { x: 10 },
      onBam: () => x(u.town).click(),
    });
  function O() {
    if (r.classList.contains("hidden")) {
      B.an();
      return;
    }
    (H.replaceChildren(...[...r.querySelectorAll(u.text)].map((S) => k("div", "", S.textContent))),
      (I.textContent = x(u.tip).textContent));
    let P = x(u.item);
    ((G.style.backgroundImage =
      P.tagName === "IMG" ? 'url("' + P.src + "\x22)" : getComputedStyle(P).backgroundImage),
      G.classList.toggle("is-off", P.classList.contains("is-off")),
      G.classList.toggle("hidden", P.classList.contains("hidden")),
      L.classList.toggle("hidden", x(u.here).classList.contains("hidden")),
      l(M, { x: x(u.here).classList.contains("hidden") ? 560 : 650 }),
      L.datTat(x(u.here).disabled),
      M.datChu(x(u.town).textContent),
      B.mo || B.hien());
  }
  (Y(
    r,
    {
      childList: !0,
      subtree: !0,
      characterData: !0,
      attributes: !0,
      attributeFilter: ["class", "disabled", "src"],
    },
    O,
  ),
    O());
}
async function lt(p) {
  await R("css/m/bando.css");
  let q = (u, v) => {
      let x = p.ui.querySelector(u);
      if (x) {
        v(x);
        return;
      }
      let y = new MutationObserver(() => {
        let B = p.ui.querySelector(u);
        B && (y.disconnect(), v(B));
      });
      y.observe(p.ui, { childList: !0 });
    },
    r = (u) => (
      (u.style.display = "none"),
      u.parentElement &&
        u.parentElement.classList.contains("vl-pop-veil") &&
        (u.parentElement.style.display = "none"),
      u
    );
  (q(".pb-list-win", (u) => et(p, r(u))),
    q(".pb-lenh", (u) => ot(p, r(u))),
    q(".pb-uy-win", (u) => nt(p, r(u))),
    q(".pb-revive", (u) => J(p, r(u), st)),
    q(".pk-revive", (u) => J(p, r(u), ct)));
}
export { lt as dung };
