import "./chunk-6W54ZZM5.js";
import { A as d, k as e, n as f, o as g, r as h } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { a as i, b as j, c as k, d as l, f as m, g as n, h as o } from "./chunk-T3Z43LLB.js";
import { j as p } from "./chunk-6QIUWBRJ.js";
import "./chunk-WK56O7VB.js";
import "./chunk-6FNWBOG3.js";
import "./chunk-PI46AC43.js";
import { d as q } from "./chunk-77CHULEZ.js";
import { c as r, g as s } from "./chunk-APETKZ5O.js";
import "./chunk-NOBUJN2N.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import "./chunk-QFW2SN56.js";
import "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import { A as t } from "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
var st = (u) => new URL(t("img/brand/" + u), document.baseURI).href,
  mt = (u) => st("m-bd-" + u + ".webp"),
  St = {
    nt: "m-ev-tro-chien.webp",
    pb: "m-hanh-dong-nut.webp",
    tr: "m-hanh-dong-tu-danh.webp",
    nv: "m-hanh-dong-tam-phap.webp",
    st: "m-hanh-dong-chinh-tu-danh.webp",
    sl: "m-hanh-dong-tim-tri-thuong.webp",
    goi: "m-ev-nap-tich.webp",
    thu: "m-ev-thu.webp",
    hp: "m-tro-chien-huy-hieu.webp",
  },
  At = [
    {
      label: "Nhật Trình",
      mode: r.NHAT_TRINH,
      art: "nt",
      map: "xiangyangcheng",
      sub: "Một nút cả ngày",
    },
    { label: "Phó bản", mode: r.PHO_BAN, art: "pb", map: "lianzhan", sub: "Tự vượt các phó bản" },
    {
      label: "Train quái",
      mode: r.TRAIN,
      art: "tr",
      map: "zhongnanshan",
      sub: "Treo máy nhiều bãi",
    },
    { label: "Vận tiêu", mode: r.VAN_TIEU, gly: "vt", map: "niujiacun", sub: "Áp tiêu cá nhân" },
    {
      label: "Nhiệm vụ",
      mode: r.NHIEM_VU,
      art: "nv",
      map: "cangjingge",
      sub: "Ngày · tuần · chính · phụ",
    },
    {
      label: "Sát Trận",
      mode: r.SAT_TRAN,
      art: "st",
      map: "shizizhen",
      sub: "Auto PK · liên trảm",
    },
    { label: "Truy kích", mode: r.TRUY_KICH, gly: "tk", map: "jueqinggu", sub: "Dí đánh kẻ thù" },
    {
      label: "Săn lùng",
      mode: r.SAN_LUNG,
      art: "sl",
      map: "xiangyangzhanchang",
      sub: "Sóc · Boss · Mông Cổ",
    },
  ],
  Pt = [
    { label: "Tổng quát", gly: "tq", sub: "Giao chiến" },
    { label: "Ân Oán", gly: "ao", sub: "Sổ thù" },
    { label: "Hành Trang", gly: "ht", sub: "Dọn túi" },
    { label: "Hiển thị", gly: "hi", sub: "Zoom · lag" },
    { label: "Gói Trợ Chiến", short: "Gói", art: "goi", sub: "Premium · VIP", goi: !0 },
  ];
function x(u, v, w) {
  let y = document.createElement(u);
  return (v && (y.className = v), w !== void 0 && (y.textContent = w), y);
}
function ot(u) {
  let v = x("i", "tcs-ic" + (u.art ? " is-art" : " is-gly"));
  return (
    (v.style.backgroundImage =
      'url("' + (u.art ? st(St[u.art]) : st("m-tc-gly-" + u.gly + ".svg")) + "\x22)"),
    v
  );
}
function Ht(v) {
  let F = x("div", "tcs is-mobile"),
    G = { isRunning: !1, mode: 0, statusText: "", runsDone: 0, runsPlanned: 0 },
    H = !1,
    I = 0,
    L = x("div", "tcs-top"),
    P = x("button", "tcs-hp");
  ((P.type = "button"), (P.dataset.tab = "Hộ Pháp"));
  let Q = x("i", "tcs-hp-badge");
  Q.style.backgroundImage = 'url("' + st(St.hp) + "\x22)";
  let R = x("b", "tcs-hp-title", "Hộ Vệ Tập Sự"),
    S = x("span", "tcs-hp-level", "Hộ Pháp · Cấp 1"),
    U = x("span", "tcs-hp-bar"),
    X = x("i");
  U.append(X);
  let Y = x("span", "tcs-hp-tx");
  (Y.append(R, S, U), P.append(Q, Y), P.addEventListener("click", () => v.open("Hộ Pháp")));
  let Z = x("div", "tcs-runline"),
    a0 = x("button", "tcs-stop", "DỪNG TẤT CẢ");
  a0.type = "button";
  let a1 = x("div", "tcs-msg hidden");
  (a1.setAttribute("role", "status"), L.append(P, Z, a1, a0));
  let a2 = x("div", "tcs-grid"),
    a3 = At.map((aa) => {
      let ab = x("div", "tcs-card");
      ((ab.dataset.tab = aa.label),
        ab.style.setProperty("--tcs-map", 'url("' + mt(aa.map) + "\x22)"));
      let ac = x("b", "tcs-name", aa.label),
        ad = x("span", "tcs-x"),
        ae = x("span", "tcs-tx");
      ae.append(ac);
      let af = x("div", "tcs-hd");
      af.append(ot(aa), ae);
      let ag = x("div", "tcs-prog"),
        ah = x("i");
      ag.append(ah);
      let ai = x("span", "tcs-state"),
        aj = x("div", "tcs-sw");
      (aj.setAttribute("role", "switch"), (aj.dataset.job = aa.label));
      let ak = x("b", "", "TẮT");
      aj.append(ak, x("i"));
      let al = x("div", "tcs-ft");
      return (
        al.append(ai, aj),
        ab.append(af, ad, ag, al),
        ab.addEventListener("click", (am) => {
          am.target.closest(".tcs-sw") ? a8(aa) : v.open(aa.label);
        }),
        a2.append(ab),
        { job: aa, card: ab, xl: ad, fill: ah, state: ai, sw: aj, swTx: ak }
      );
    }),
    a4 = x("div", "tcs-dock"),
    a5 = Pt.map((aa) => {
      let ab = x("button", "tcs-dk");
      ((ab.type = "button"), (ab.dataset.tab = aa.label));
      let ac = x("span", "tcs-tx");
      return (
        ac.append(x("b", "tcs-name", aa.short || aa.label), x("span", "tcs-sub", aa.sub)),
        ab.append(ot(aa), ac),
        ab.addEventListener("click", () => v.open(aa.label)),
        a4.append(ab),
        { d: aa, b: ab }
      );
    });
  F.append(L, a2, a4);
  function a6(aa) {
    ((a1.textContent = aa),
      a1.classList.remove("hidden"),
      Z.classList.add("hidden"),
      clearTimeout(I),
      (I = setTimeout(() => {
        (a1.classList.add("hidden"), Z.classList.remove("hidden"));
      }, 4500)));
  }
  let a7 = (aa) => [...p].find((ab) => ab.view && ab.view.mode === aa) || null;
  function a8(aa) {
    let ab = a7(aa.mode);
    if (G.isRunning && G.mode === aa.mode) {
      ab && ab.fire();
      return;
    }
    if (G.isRunning) {
      a6("Đang lo " + s(G.mode) + ": tắt việc đó trước rồi mới bật " + aa.label + ".");
      return;
    }
    let ac = v.lockText(aa.label);
    if (ac) {
      a6(aa.label + ":\x20" + ac + ". Bấm thẻ để xem gói.");
      return;
    }
    if (!ab || !ab.view) {
      a6("Đang tải thông tin của " + aa.label + ", thử lại sau giây lát.");
      return;
    }
    if (!ab.view.canStart) {
      a6(aa.label + ":\x20" + ab.view.title + ".\x20" + ab.view.text);
      return;
    }
    ab.fire();
  }
  a0.addEventListener("click", () => {
    if (!G.isRunning) return;
    let aa = a7(G.mode) || [...p][0];
    aa && aa.fire();
  });
  function a9() {
    let aa = G.isRunning;
    for (let ab of a3) {
      let ac = a7(ab.job.mode),
        ad = ac && ac.view,
        ae = aa && G.mode === ab.job.mode,
        af = v.lockText(ab.job.label),
        ag = ab.job.sub;
      (ae
        ? (ag = G.statusText || "Đang trợ chiến")
        : af
          ? (ag = af)
          : ad && (ag = ad.title + (ad.text ? " · " + ad.text : "")),
        (ab.xl.textContent = ag),
        (ab.xl.title = ag),
        ab.card.classList.toggle("is-run", ae),
        ab.card.classList.toggle("is-lock", !!af),
        ab.card.classList.toggle("is-warn", !ae && !!ad && !ad.canStart),
        ab.sw.classList.toggle("is-on", ae),
        ab.sw.setAttribute("aria-checked", ae ? "true" : "false"),
        ab.sw.classList.toggle("is-block", !ae && (aa || !!af || !ad || !ad.canStart)),
        (ab.swTx.textContent = ae ? "BẬT" : "TẮT"));
      let ah = Math.max(ae ? G.runsPlanned : 0, ae ? G.runsDone : 0),
        ai = ad && ad.unit ? "\x20" + ad.unit : "";
      ((ab.state.textContent = ae ? (ah > 0 ? G.runsDone + "/" + ah + ai : "Chạy") : "Nghỉ"),
        ab.xl.classList.toggle("is-gold", !ae && !!af),
        (ab.fill.style.width =
          ae && ah > 0 ? Math.round(100 * Math.min(1, G.runsDone / ah)) + "%" : ""),
        ab.fill.parentElement.classList.toggle("is-anim", ae && ah <= 0));
    }
    for (let aj of a5)
      (aj.b.classList.toggle("hidden", !!aj.d.goi && !H),
        aj.b.classList.toggle("is-lock", !!v.lockText(aj.d.label)));
    ((Z.textContent = aa ? "Đang chạy: " + s(G.mode) : "Đang nghỉ ngơi"),
      Z.classList.toggle("is-run", aa),
      (a0.disabled = !aa));
  }
  return {
    root: F,
    refresh: a9,
    setStatus(aa) {
      ((G = aa), a9());
    },
    setGoiOn(aa) {
      ((H = !!aa), a9());
    },
    setHoPhap(aa, ab, ac) {
      ((R.textContent = ab),
        (S.textContent = "Hộ Pháp · Cấp " + aa),
        ac !== void 0 && (X.style.width = Math.round(100 * Math.max(0, Math.min(1, ac))) + "%"));
    },
    cardOf(aa) {
      if (aa === "Hộ Pháp") return P;
      let ab = a3.find((ad) => ad.job.label === aa);
      if (ab) return ab.card;
      let ac = a5.find((ad) => ad.d.label === aa);
      return ac ? ac.b : null;
    },
    say: a6,
  };
}
var Et = [{ art: "thu" }, { art: "pb" }, { gly: "vt" }, { art: "nv" }, { art: "tr" }],
  pt = null;
function Mt(u) {
  pt =
    pt ||
    fetch(t("data/m-bando.json"))
      .then((w) => w.json())
      .catch(() => ({ scenes: {} }));
  let v = () =>
    pt.then((w) => {
      for (let y of u.querySelectorAll(".tc-scard[data-scene]:not([data-bd])")) {
        let A = w.scenes && w.scenes[y.dataset.scene];
        ((y.dataset.bd = A || "-"),
          A && w.maps && w.maps[A] && y.style.setProperty("--tcs-map", 'url("' + mt(A) + "\x22)"));
      }
    });
  new MutationObserver(v).observe(u, { childList: !0, subtree: !0 });
}
var ut = 584,
  Dt = 380,
  qt = 24,
  Bt = 10,
  Rt = 20,
  $ = (u) => parseFloat(u) || 0,
  _t = {
    [m.PHO_BAN]: [
      [".tc-view", "Chọn phó bản"],
      [".tc-toggle", "Tuỳ chọn"],
    ],
    [m.SAT_TRAN]: [[".tc-thecard", "Chọn thế"]],
    [m.NHIEM_VU]: [[".tc-nvcard", "Vòng ngày · tuần"]],
  },
  It =
    ".tc-unlocks,.tc-layer,.tc-view,.tc-chip,.tc-pcard,.tc-scard,.tc-ecard,.tc-nvcard,.tc-ntrow,.mr-frame",
  $t = ".tc-stepper,.mr-btn,.mr-ibtn,.mr-slot";
function ct(u, v = 0, w = 0) {
  return { n: u, x: $(u.style.left) + v, y: $(u.style.top) + w };
}
var gt = (u) =>
  u.matches(".tc-banner,.tc-rule,.vsb") || (u.matches(".mr-frame") && !u.children.length);
function z(u, ...v) {
  let w = h("div", "mtc-r " + u);
  return (w.append(...v), w);
}
function D(u, v) {
  let w = h("div", u);
  return (w.append(...v), w);
}
function Ut(u) {
  let v = u.find((F) => F.n.matches(".tc-zoom-hit"));
  if (!v) return null;
  let w = (F) => u.filter((G) => G.n.matches(F)).map((G) => G.n),
    [y, A] = w(".mr-ibtn"),
    C = D("mtc-truot", [...w(".tc-progress"), v.n]);
  return [
    z(
      "mtc-tp",
      D("tx", w(".tc-text:not(.tc-fs-26)")),
      D("rg", [...w(".tc-fs-26"), ...w(".mr-btn")]),
      D("mtc-tp-dong", [y, C, A]),
    ),
  ];
}
function ft(v, w) {
  v.sort((H, I) => H.y - I.y || H.x - I.x);
  let y = [],
    A = 0,
    C = null,
    F = 0,
    G = () => {
      if (!y.length) return;
      let H = y;
      y = [];
      let I = H.filter((P) => P.n.matches(".tc-text")),
        J = H.filter((P) => P.n.matches($t) || P.n.matches("input")),
        K = H.filter((P) => P.n.matches(".tc-radio")),
        L = H.find((P) => P.n.matches(".tc-toggle"));
      if (K.length && L && L.n.querySelector(".tc-toggle-label").textContent) {
        ((y = [L]), G(), (y = H.filter((P) => P !== L)), G());
        return;
      }
      let N = null;
      if (K.length) {
        if (C && C.matches(".mtc-seg") && !I.length) {
          (C.querySelector(".sgs").append(...K.map((P) => P.n)), (F = A));
          return;
        }
        N = z(
          "mtc-seg",
          ...(I.length
            ? [
                D(
                  "tx",
                  I.map((P) => P.n),
                ),
              ]
            : []),
          D(
            "sgs",
            K.map((P) => P.n),
          ),
        );
      } else {
        if (L && L.n.querySelector(".tc-toggle-label").textContent)
          ((N = L.n),
            N.classList.add("mtc-sw"),
            N.append(...H.filter((P) => P !== L).map((P) => (P.n.classList.add("mtc-kem"), P.n))));
        else {
          if (L) N = z("mtc-win", ...H.sort((P, Q) => P.x - Q.x).map((P) => P.n));
          else {
            if (H.some((P) => P.n.matches("input")))
              N = D(
                "mtc-ip",
                H.sort((P, Q) => P.x - Q.x).map((P) => P.n),
              );
            else {
              if (!J.length && !I.length) N = z("mtc-kv", ...H.map((P) => P.n));
              else {
                if (J.length) {
                  let P = Math.min(...J.map((U) => U.x)),
                    Q = Math.max(...J.map((U) => U.x)),
                    R = I.filter((U) => U.x > P && U.x < Q),
                    S = I.filter((U) => !R.includes(U));
                  N = z(
                    "mtc-bt",
                    D(
                      "tx",
                      S.map((U) => U.n),
                    ),
                    D(
                      "rg",
                      [...J, ...R].sort((U, W) => U.x - W.x).map((U) => U.n),
                    ),
                  );
                } else {
                  if (I.length === 1) {
                    let U = I[0].n;
                    if (C && C.matches(".mtc-seg, .mtc-bt") && A - F <= Rt) {
                      (U.classList.add("mtc-phu"), (C.querySelector(".tx") || C).append(U));
                      return;
                    }
                    (U.classList.add("mtc-nt"), (N = U));
                  } else
                    N = z(
                      "mtc-kv",
                      D(
                        "tx",
                        I.slice(0, -1).map((W) => W.n),
                      ),
                      D("rt", [I[I.length - 1].n]),
                    );
                }
              }
            }
          }
        }
      }
      (w.push(N), (C = N), (F = A));
    };
  for (let H of v) {
    if (H.n.matches(".tc-progress")) {
      if ((G(), C && C.matches(".mtc-nt"))) {
        let I = z("mtc-kv", D("tx", [C]), H.n);
        ((w[w.length - 1] = I), (C = I));
      } else C && C.matches(".mtc-kv") ? C.append(H.n) : ((C = z("mtc-kv", H.n)), w.push(C));
      F = H.y;
      continue;
    }
    if (H.n.matches(It)) {
      (G(), w.push(H.n), (C = null));
      continue;
    }
    (y.length && H.y - A > Bt && G(), y.length || (A = H.y), y.push(H));
  }
  G();
}
function Gt(v, F) {
  let G = [],
    H = [],
    I = [],
    J = [...v.children];
  for (let W of J)
    if (W.matches(".tc-pagetab")) {
      I.push(W);
      let X = W.nextElementSibling,
        Y = [...X.children].filter((Z) => !gt(Z));
      (G.push({
        the: !0,
        x: $(X.style.left),
        y: $(X.style.top) + G.length,
        w: 0,
        h: 0,
        ten: W.textContent,
        items: Y.map((Z) => ct(Z, $(X.style.left), $(X.style.top))),
        dau: [],
      }),
        I.push(X, ...[...X.children].filter(gt)));
    }
  let K = new Set(I);
  for (let Z of J)
    if (Z.matches(".tc-section") && Z.firstElementChild) {
      let a0 = ct(Z),
        a1 = Z.querySelector(":scope > .tc-text"),
        a2 = [...Z.children].filter((a3) => a3 !== a1);
      (I.push(Z),
        (a1.textContent || a2.length) &&
          G.push({
            x: a0.x,
            y: a0.y,
            w: $(Z.style.width),
            h: $(Z.style.height),
            tieuDe: a1,
            items: a2.map((a3) => ct(a3, a0.x, a0.y)),
            dau: [],
          }));
    }
  let L = G.filter((a3) => !a3.the);
  for (let a3 of J) {
    if (K.has(a3) || a3.matches(".tc-section") || a3.matches(".tc-action")) continue;
    if (gt(a3)) {
      I.push(a3);
      continue;
    }
    let a4 = ct(a3),
      a5 = L.filter(
        (a6) => a4.x >= a6.x - 1 && a4.y >= a6.y - 1 && a4.x < a6.x + a6.w && a4.y < a6.y + a6.h,
      ).sort((a6, a7) => a6.w * a6.h - a7.w * a7.h)[0];
    (a5 ? a5.items : H).push(a4);
  }
  let N = G.length ? G.slice().sort((a6, a7) => a6.y - a7.y)[0] : null,
    P = (a6) => a6.y < Dt && (!N || a6.y < N.y || (N.x > ut / 4 && a6.x < N.x)),
    Q = [];
  ft(H.filter(P), Q);
  let R = (a6) => (a6.x >= ut / 3 && a6.w < ut * 0.7 ? 1 : 0);
  G.sort((a6, a7) => R(a6) - R(a7) || a6.y - a7.y);
  for (let a6 of G) {
    let a7 = a6.the
        ? []
        : a6.items.filter(
            (ab) => ab.y - a6.y < qt && !ab.n.matches(".tc-toggle") && !ab.n.matches(It),
          ),
      a8 = a6.tieuDe || h("div", "tc-text", a6.ten);
    (a8.classList.add("mtc-hd-ten"), Q.push(D("mtc-hd", [a8, ...a7.map((ab) => ab.n)])));
    let a9 = a6.items.filter((ab) => !a7.includes(ab)),
      aa = Ut(a9);
    aa ? Q.push(...aa) : ft(a9, Q);
  }
  let S = H.filter((ab) => !P(ab)),
    U = !!v.querySelector(":scope > .tc-action")
      ? S.filter((ab) => ab.n.matches(".mr-btn")).map((ab) => ab.n)
      : [];
  if (
    (ft(
      S.filter((ab) => !U.includes(ab.n)),
      Q,
    ),
    F === m.HO_PHAP)
  ) {
    let ab = Q.findIndex((ac) => ac.matches(".mtc-nt"));
    ab >= 0 &&
      Q[ab + 1].matches(".mtc-nt") &&
      (Q[ab + 1].classList.add("mtc-phu"),
      Q.splice(ab, 2, z("mtc-hero", h("i", "mtc-huy-hieu"), D("tx", [Q[ab], Q[ab + 1]]))));
  }
  if (F === m.TRAIN) {
    let ac = Q.find((ae) => ae.matches(".tc-view") && ae.querySelector(".tc-frow")),
      ad = h("button", "mr-btn mtc-mo-map", "Chọn bản đồ");
    ((ad.type = "button"),
      ad.addEventListener("click", () => {
        ad.textContent = ac.classList.toggle("is-mo") ? "Thu gọn" : "Chọn bản đồ";
      }),
      ac.addEventListener("click", () => {
        (ac.classList.remove("is-mo"), (ad.textContent = "Chọn bản đồ"));
      }),
      Q.splice(Q.indexOf(ac) + 1, 0, ad));
  }
  for (let [ae, af] of _t[F] || []) {
    let ag = Q.findIndex((ah) => ah.matches(ae));
    ag >= 0 && Q.splice(ag, 0, D("mtc-hd", [h("div", "tc-text mtc-hd-ten", af)]));
  }
  for (let ah of I) ah.classList.add("mtc-bo");
  return (
    v.replaceChildren(...I.filter((ai) => ai.parentElement === v), ...Q),
    v.classList.toggle(
      "mtc-2cot",
      Q.some((ai, aj) => ai.matches(".mtc-sw") && Q[aj + 1] && Q[aj + 1].matches(".mtc-sw")) &&
        !Q.some((ai) => ai.matches(".tc-nvcard")),
    ),
    v.classList.toggle(
      "mtc-co-map",
      Q.some((ai) => ai.matches(".mtc-mo-map")),
    ),
    U
  );
}
function Nt(u) {
  let v = (y) => {
      let A = y.matches(".tc-bag-mark") ? "left" : "width",
        C = y.style[A],
        F = $(y.parentElement.style.width);
      C.endsWith("px") && F > 0 && (y.style[A] = ($(C) / F) * 100 + "%");
    },
    w = ".tc-progress-fill,.tc-bag-mark";
  (u.querySelectorAll(w).forEach(v),
    new MutationObserver((y) => {
      for (let A of y) A.target.matches(w) && v(A.target);
    }).observe(u, { subtree: !0, attributes: !0, attributeFilter: ["style"] }));
}
function te(u) {
  (u.addStyle("css/m/tro-chien.css"),
    u.bus.on("trochien:m", (v) => {
      v.panel || (v.panel = Vt(v.opts));
    }));
}
function Vt(v) {
  let G = d({
      tieuDe: "Trợ Chiến",
      x: 89,
      y: 43,
      w: 1102,
      h: 646,
      hoaVan: !1,
      ten: "mtc",
      onDong: () => v.onClose && v.onClose(),
    }),
    Y = G.el,
    a0 = new Image();
  ((a0.onerror = () => G.nutDong && G.nutDong.classList.add("mtc-x-chu")), (a0.src = e("dong")));
  let a1 = h("div", "mtc-may");
  G.cs.append(a1);
  let a2 = (aG) => {
    ((a1.style.width = G.w / aG.u + "px"),
      (a1.style.height = G.h / aG.u + "px"),
      (a1.style.transform = "scale(" + aG.u + ")"));
  };
  (a2(f()), g(a2));
  let a3 = h("div", "mtc-bar");
  a3.dataset.keo = "";
  let a4 = h("div", "mtc-pill mtc-free hidden"),
    a5 = h("div", "mtc-pill mtc-goi-badge hidden");
  a5.addEventListener("click", () => aF.showTab(m.GOI));
  let a6 = h("button", "mtc-back hidden", "‹ Quay lại");
  ((a6.type = "button"), a6.addEventListener("click", () => aF.showSanh()));
  let a7 = h("span", "mtc-ten-trang hidden"),
    a8 = h("button", "mtc-help");
  ((a8.type = "button"),
    a8.setAttribute("aria-label", "Xem chú thích thẻ và lời giới thiệu Trợ Chiến"),
    a8.append(h("i", "", "?")),
    a3.append(G.cs.querySelector(".mk-cs-tieu-de"), a4, a5, a6, a7, h("span", "mtc-gian"), a8),
    a1.append(a3),
    a8.addEventListener("click", () => {
      if (an.classList.toggle("hidden")) return;
      let aG = ar >= 0 ? n[ar] : null,
        aH = aG && aC.get(aG.label),
        aI = aH && aH.tab.root.querySelector(".tc-banner"),
        aJ = aI && aI.querySelector(".tc-seal:not(.hidden)");
      ((ao.textContent =
        (aG ? aG.label : "") +
        (aJ ? " · " + [...aJ.children].map((aK) => aK.textContent).join("\x20") : "")),
        (ap.textContent =
          (aI && aI.children[1] && aI.children[1].textContent) || (aG ? aG.sub : "")));
    }));
  let a9 = h("div", "mtc-bd hidden"),
    aa = !0,
    ab = Ht({ open: (aG) => aF.showTab(aG), lockText: (aG) => o(av, aw, { label: aG }) }),
    ac = () => {
      (ab.root.classList.toggle("hidden", !aa),
        a9.classList.toggle("hidden", aa),
        a6.classList.toggle("hidden", aa),
        a7.classList.toggle("hidden", aa),
        aF.tickGoi(),
        aa && an.classList.add("hidden"));
    };
  a1.append(ab.root, a9);
  let ad = h("div", "mtc-railw"),
    ae = h("div", "mtc-rail");
  ad.append(ae);
  let af = h("div", "mtc-ct"),
    ag = h("div", "mtc-pgw"),
    ah = h("div", "mtc-cuon");
  ag.append(ah);
  let ai = h("div", "mtc-chan hidden");
  (af.append(ag, ai), a9.append(ad, af));
  let aj = l(() => aF.showTab(m.GOI));
  (aj.root.classList.add("mtc-nhac"), ai.append(aj.root));
  let ak = (aG, aH) => {
      let aI = () => {
        (aH.classList.toggle("mt", aG.scrollTop > 2),
          aH.classList.toggle("mb", aG.scrollTop + aG.clientHeight < aG.scrollHeight - 2));
      };
      return (
        aG.addEventListener("scroll", aI, { passive: !0 }),
        new ResizeObserver(aI).observe(aG),
        aI
      );
    },
    al = ak(ah, ag),
    am = ak(ae, ad),
    an = h("div", "mtc-pop hidden"),
    ao = h("b"),
    ap = h("div"),
    aq = h("button", "mr-btn", "Xem lại giới thiệu");
  ((aq.type = "button"),
    aq.addEventListener("click", () => {
      (an.classList.add("hidden"), v.onHelp && v.onHelp());
    }),
    an.append(ao, ap, aq),
    a1.append(an),
    ah.addEventListener("click", (aG) => {
      let aH = aG.target,
        aI = aH.closest(".mtc-sw,.tc-ntrow,.tc-nvcard");
      if (aI && !aH.closest("button,input,.tc-toggle-label,.tc-stepper")) {
        let aJ = aI.querySelector(".mr-check");
        aJ && !aJ.disabled && aJ.click();
      }
    }));
  let ar = -1,
    as = r.NONE,
    au = !0,
    av = null,
    aw = 0,
    ax = () => !!(av && av.on),
    ay = n.findIndex((aG) => aG.goi),
    az = n.map((aG, aH) => {
      let aI = h("button", "mtc-hang" + (aG.locked ? " is-khoa" : ""));
      aI.type = "button";
      let aJ = h("span", "mtc-khoa hidden");
      return (
        aI.append(h("span", "mtc-hang-ten", aG.label), aJ, h("i", "mtc-cham")),
        aI.addEventListener("click", () => {
          aG.locked || aE(aH, !0);
        }),
        (aI.dataset.vlTap = "1"),
        ae.append(aI),
        { row: aI, khoa: aJ }
      );
    });
  function aA() {
    (n.forEach((aG, aH) => {
      let aI = az[aH];
      aI.row.classList.toggle("hidden", !!aG.goi && !ax());
      let aJ = o(av, aw, aG).replace("Cần gói ", "");
      ((aI.khoa.textContent = aJ === "Premium" ? "P" : aJ),
        aI.khoa.classList.toggle("hidden", !aJ),
        aI.khoa.classList.toggle("la-vip", aJ === "VIP"),
        aI.row.classList.toggle("is-can-goi", !!aJ),
        aI.row.classList.toggle("is-chon", aH === ar));
      let aK = !aG.locked && aG.mode > 0 && aG.mode === as;
      aI.row.classList.toggle("is-chay", aK || (!!aG.hero && !au));
    }),
      aj.set(ar >= 0 ? o(av, aw, n[ar]) : ""),
      aD());
  }
  function aB(aG) {
    let aH = az[aG] && az[aG].row;
    !aH ||
      aH.classList.contains("hidden") ||
      (aH.offsetTop - 28 < ae.scrollTop
        ? (ae.scrollTop = Math.max(0, aH.offsetTop - 28))
        : aH.offsetTop + aH.offsetHeight + 28 > ae.scrollTop + ae.clientHeight &&
          (ae.scrollTop = aH.offsetTop + aH.offsetHeight + 28 - ae.clientHeight),
      am());
  }
  let aC = new Map();
  function aD() {
    let aG = aC.get(ar >= 0 ? n[ar].label : "");
    (ai.classList.toggle("hidden", !(aG && aG.chan) && aj.root.classList.contains("hidden")), al());
  }
  function aE(aG, aH) {
    if (
      aG < 0 ||
      aG >= n.length ||
      n[aG].locked ||
      (n[aG].goi && !ax()) ||
      (aH && aG === ar && !aa)
    )
      return;
    ((ar = aG),
      (aa = !1),
      (a7.textContent = n[aG].label),
      ac(),
      an.classList.add("hidden"),
      aB(aG));
    let aI = n[aG].label,
      aJ = null;
    for (let [aK, aL] of aC) {
      let aM = aK === aI;
      (aL.tab.root.classList.toggle("hidden", !aM),
        aL.chan && aL.chan.classList.toggle("hidden", !aM),
        aM && (aJ = aL));
    }
    (aA(),
      (ah.scrollTop = 0),
      aJ && aJ.tab.onShow && aJ.tab.onShow(),
      aI !== "Tổng quát" && v.onTabOpen(aI));
  }
  let aF = {
    win: {
      root: Y,
      get visible() {
        return G.mo;
      },
      open: () => G.hien(),
      close: () => G.dong(),
    },
    get visible() {
      return G.mo;
    },
    open() {
      (G.hien(), aB(ar), al());
    },
    close() {
      G.dong();
    },
    showSanh() {
      ((aa = !0), ac(), ab.refresh());
    },
    get inSanh() {
      return aa;
    },
    refreshSanh() {
      aa && ab.refresh();
    },
    addTab(aG, aH) {
      let aI = aH.root,
        aJ = aI.querySelector(":scope > .tc-action"),
        aK = aI.classList.contains("tc-goi") ? [] : Gt(aI, aG),
        aL = null;
      (aJ &&
        ((aL = h("div", "mtc-chan-hop hidden")),
        aJ.append(...aK),
        aL.append(aJ),
        ai.append(aL),
        Nt(aJ)),
        Nt(aI),
        aG === m.TRAIN && Mt(aI),
        aG === "Nhật Trình" &&
          aI.querySelectorAll(".tc-ntrow").forEach((aM, aN) => Et[aN] && aM.append(ot(Et[aN]))),
        new ResizeObserver(al).observe(aI),
        ah.append(aI),
        aI.classList.add("hidden"),
        aC.set(aG, { tab: aH, chan: aL }));
    },
    showTab(aG) {
      let aH = n.findIndex((aI) => aI.label === aG && !aI.locked);
      aE(aH >= 0 ? aH : n.findIndex((aI) => aI.label === "Tổng quát"), !1);
    },
    rowOf(aG) {
      let aH = n.findIndex((aI) => aI.label === aG);
      return aa && ab.cardOf(aG) ? ab.cardOf(aG) : (aB(aH), aH >= 0 && az[aH] ? az[aH].row : null);
    },
    helpButton: a8,
    get currentTab() {
      return ar >= 0 ? n[ar].label : "Tổng quát";
    },
    setStatus(aG) {
      ((as = aG.isRunning ? aG.mode : r.NONE), (au = !aG.isRunning), ab.setStatus(aG), aA());
      for (let aH of aC.values()) aH.tab.setStatus && aH.tab.setStatus(aG);
    },
    setFree(aG, aH, aI) {
      ((a4.textContent = aH ? "MIỄN PHÍ ĐẾN " + aH : "TẠM MIỄN PHÍ"),
        q(
          a4,
          aI || "Trợ Chiến đang trong thời gian miễn phí thử nghiệm. Hết thời hạn sẽ tính phí.",
        ),
        a4.classList.toggle("hidden", !aG));
    },
    setGoi(aG, aH) {
      ((av = aG),
        (aw = aH),
        ab.setGoiOn(ax()),
        aA(),
        aF.tickGoi(),
        !ax() && ar === ay && aF.showTab("Tổng quát"));
    },
    get goiTier() {
      return aw;
    },
    tickGoi() {
      (a5.classList.toggle("hidden", !ax()),
        ax() &&
          ((a5.textContent = aa ? k(av, !au) : j(av, i(av, !au).tier).ten), q(a5, k(av, !au))));
    },
    setHoPhap(aG, aH, aI) {
      ab.setHoPhap(aG, aH, aI);
    },
  };
  return (ac(), aA(), aF);
}
export { te as dung };
