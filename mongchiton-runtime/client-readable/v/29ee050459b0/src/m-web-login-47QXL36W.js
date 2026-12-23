import { a as c, c as d, d as e, e as f, g, h } from "./chunk-WS2AYYTH.js";
import { a as i, f as j } from "./chunk-6W54ZZM5.js";
import { A as k, C as l, D as m, G as o, I as p, Y as q, r, s, z as t } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import {
  a as v,
  c as w,
  d as x,
  e as y,
  g as z,
  h as B,
  i as C,
  j as D,
  n as E,
  o as F,
} from "./chunk-MYGK2JZM.js";
import { d as G, e as I } from "./chunk-LWTARIF6.js";
import "./chunk-JL7FCIEX.js";
import "./chunk-6S6PL2M7.js";
import { O as J } from "./chunk-XED3VBF3.js";
import "./chunk-OHRQIGPL.js";
import "./chunk-QFW2SN56.js";
import "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import { c as K } from "./chunk-26ITAE6M.js";
import { a as L, b as M } from "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import { A as O, s as P } from "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
var tn = 64,
  nn = 128,
  en = "••••••••",
  ct = 20;
function Vt(Q) {
  return new Promise((R) => {
    let S = document.createElement("link");
    ((S.rel = "stylesheet"),
      (S.href = O(Q)),
      (S.onload = S.onerror = () => R()),
      document.head.appendChild(S));
  });
}
function on(Q, R, S, T) {
  let U = r("button", "mk-wl-nut");
  ((U.type = "button"), s(U, { x: Q, y: R - 16, w: 300, h: 105 }));
  let V = r("span", "mk-wl-nut-chu", S);
  (U.append(V), U.addEventListener("pointerdown", () => U.classList.add("is-an")));
  for (let W of ["pointerup", "pointercancel", "pointerleave"])
    U.addEventListener(W, () => U.classList.remove("is-an"));
  return (U.addEventListener("click", T), (U.datChu = (X) => (V.textContent = X)), U);
}
function gn(Q) {
  return Promise.all([Vt("css/m/web-login.css"), Vt("css/m/the-may.css")]).then(() => {
    (!Q.ui || Q.ui.isConnected) && sn(Q);
  });
}
function sn() {
  let a0 = null,
    a1 = r("div", "mk-wl-nen");
  (document.querySelector(".wl-ui") || document.body).prepend(a1);
  let a2 = t({ ten: "mk-wl-tuoi" }),
    a3 = s(r("img", "mk-wl-tuoi-anh"), { x: 20, y: 16, w: 230, h: 55 });
  ((a3.src = J.age.set[0][0]), (a3.alt = J.age.alt), a2.append(a3));
  let a4 = t({ ten: "mk-wl-logo" }),
    a5 = s(r("img", "mk-wl-logo-anh"), { x: 510, y: 6, w: 260, h: 200 });
  ((a5.src = J.logo.set[1][0]), (a5.alt = J.logo.alt), a4.append(a5));
  let a6 = k({
      tieuDe: "Đăng nhập",
      dong: !1,
      hoaVan: !1,
      x: 410,
      y: 190,
      w: 460,
      h: 436,
      tieuDeW: 260,
      ten: "mk-wl-dn",
      an: !0,
    }).el,
    a7 = s(r("div", "mk-wl-loi is-bao"), { x: 240, y: 696, w: 800, h: 24 }),
    a8 = r("form", "mk-wl-form");
  ((a8.noValidate = !0), a8.setAttribute("autocomplete", "on"));
  let a9 = (aY, aZ, b0, b1, b2, b3) => {
      let b4 = s(r("label", "mk-wl-o"), { x: 455, y: aY, w: 370, h: 86 }),
        b5 = r("input", "mk-wl-input");
      return (
        (b5.type = aZ),
        (b5.name = b0),
        (b5.autocomplete = b1),
        (b5.maxLength = b2),
        (b5.spellcheck = !1),
        (b5.placeholder = b3),
        b5.setAttribute("aria-label", b3),
        b5.setAttribute("autocapitalize", "none"),
        b5.setAttribute("autocorrect", "off"),
        b4.append(b5),
        a8.append(b4),
        b5
      );
    },
    aa = a9(258, "text", "username", "username", tn, "Tên tài khoản"),
    ab = a9(356, "password", "password", "current-password", nn, "Mật khẩu"),
    ac = s(r("div", "mk-wl-loi"), { x: 420, y: 506, w: 440, h: 28 });
  ac.setAttribute("role", "alert");
  let ad = null,
    ae = () =>
      !!ad && ad.account.toLowerCase() === aa.value.trim().toLowerCase() && ab.value === "",
    af = () => {
      ab.placeholder =
        ad && ad.account.toLowerCase() === aa.value.trim().toLowerCase() ? en : "Mật khẩu";
    };
  (aa.addEventListener("input", af), ab.addEventListener("input", af));
  let ag = p({
      chu: "Lưu mật khẩu",
      x: 455,
      y: 468,
      khe: { x: 20 },
      onDoi: (aY) => {
        (a0.doiGhiNho(aY), aY || (ad = null), af());
      },
    }),
    ah = o({
      chu: "Đăng ký",
      kieu: "nho",
      x: 695,
      y: 464,
      khe: { x: 20 },
      onBam: () => window.open(w, "_blank", "noopener,noreferrer"),
    }),
    ai = on(490, 540, "Đăng nhập", () => a8.requestSubmit()),
    aj = r("button");
  ((aj.type = "submit"),
    (aj.hidden = !0),
    a8.append(aj),
    a8.addEventListener("submit", async (aY) => {
      if ((aY.preventDefault(), a0.state.busy)) return;
      let aZ = aa.value.trim(),
        b0 = ab.value,
        b1 = ae();
      if (!aZ) {
        ac.textContent = E.noAccount;
        return;
      }
      if (!b0 && !b1) {
        ac.textContent = E.noPassword;
        return;
      }
      ((ac.textContent = ""),
        (a0.state.busy = !0),
        (ai.disabled = !0),
        ai.datChu("Đang đăng nhập..."));
      let b2 = await a0.dangNhap(aZ, b0, ag.bat, b1 ? ad : null, () => {
        ((a0.state.busy = !1), (ai.disabled = !1), ai.datChu("Đăng nhập"));
      });
      b2.ok ||
        (b1 && b2.forget && ((ad = null), af()),
        (ac.textContent = b2.error || "Đăng nhập thất bại, vui lòng thử lại sau."),
        K(b2) || (ab.value = ""));
    }),
    a6.append(a7, a8, ac, ag.el, ah, ai));
  let ak = !1,
    al = 0,
    am = () => document.activeElement === aa || document.activeElement === ab,
    an = () => {
      (clearTimeout(al),
        (al = setTimeout(
          () => {
            let aY = am() || ak;
            (a6.classList.toggle("is-go", aY), a4.classList.toggle("is-go", aY));
          },
          am() ? 0 : 350,
        )));
    };
  for (let aY of [aa, ab]) (aY.addEventListener("focus", an), aY.addEventListener("blur", an));
  a6.addEventListener("pointerdown", () => (ak = !0));
  for (let aZ of ["pointerup", "pointercancel"])
    window.addEventListener(aZ, () => {
      ak && ((ak = !1), an());
    });
  let ao = !1,
    ap = "dn",
    aq = 0,
    ar = (b0) => {
      (clearTimeout(aq),
        (aq = 0),
        (aw.hidden = b0 !== "pc"),
        b0 === "pc" && (aq = setTimeout(() => a0.doiGiaoDien(b0), 900)));
    },
    as = t({ ten: "mk-wl-gd", an: !0 }),
    au = s(r("span", "mk-wl-gd-nhan", "Giao diện"), { x: 245, y: 627, w: 160, h: 66 }),
    av = i({
      ds: [
        ["dt", "Điện thoại"],
        ["pc", "PC"],
      ],
      chon: "dt",
      x: 428,
      y: 627,
      w: 428,
      h: 66,
      flex: [3, 2],
      nhan: "Giao diện",
      onChon: ar,
    }),
    aw = s(r("div", "mk-wl-gd-bub"), { x: 872, y: 540, w: 392, h: 180 });
  ((aw.hidden = !0), aw.append(r("p", "", L), r("p", "", M)), as.append(au, av.el, aw));
  let ax = s(r("div", "mk-wl-gd-nhan mk-wl-gd-nhan--ds", "Giao diện"), {
      x: 92,
      y: 482,
      w: 214,
      h: 34,
    }),
    ay = i({
      ds: [
        ["dt", "Điện thoại"],
        ["pc", "PC"],
      ],
      chon: "dt",
      x: 92,
      y: 520,
      w: 214,
      h: 66,
      flex: [3, 2],
      nhan: "Giao diện",
      onChon: ar,
    }),
    az = () => {
      (aU(as, ao && ap === "dn"), (ax.hidden = ay.el.hidden = !(ao && ap === "ds")));
    },
    aA = t({ ten: "mk-wl-chan-khung", an: !0 }),
    aB = s(r("div", "mk-wl-chan", "GROWX - TEPAYLINK., JSC"), { x: 340, y: 687, w: 600, h: 27 }),
    aC = s(r("div", "mk-wl-ban"), { x: 40, y: 687, w: 300, h: 25 });
  aA.append(aB, aC);
  let aD = k({ tieuDe: "Chọn máy chủ", x: 70, y: 66, w: 1140, h: 620, tieuDeW: 327, dong: !1 });
  aD.el.classList.add("mk-wl-mc");
  let aE = r("div", "mk-abs mk-wl-the mkm-the-trai");
  (aD.el.append(aE), m({ x: 322, y: 128, w: 866, h: 452, vao: aD.el }));
  let aF = j({
    x: 332,
    y: 140,
    w: 854,
    h: 428,
    dongCao: 100,
    khe: 8,
    kieu: "tron",
    ds: [],
    vao: aD.el,
    caoDong: (b0) => (b0.cum ? aP + aQ * 2 + aS(b0.cum) * 100 + (aS(b0.cum) - 1) * 8 : 100),
    veDong: (b0, b1, b2) => {
      if (!b0.cum) {
        b0.cap.forEach((b5, b6) => b2.append(aT(b5, b6 * (aR + 8), 0, aR)));
        return;
      }
      let b3 = s(r("div", b0.cum.moi ? "mk-wl-cum mk-wl-cum-moi" : "mk-wl-cum"), {
          x: 0,
          y: 0,
          w: 825,
          h: aP + aQ * 2 + aS(b0.cum) * 100 + (aS(b0.cum) - 1) * 8,
        }),
        b4 = r("div", "mk-wl-cum-dau");
      (b4.append(r("b", "", b0.cum.tieuDe), r("span", "", " · " + b0.cum.phu)),
        b3.append(b4),
        b2.append(b3),
        b0.cum.may.forEach((b5, b6) =>
          b2.append(aT(b5, 12 + (b6 % 3) * (aR + 8), aP + aQ + Math.floor(b6 / 3) * 108, aR)),
        ));
    },
  });
  aF.el.classList.add("mk-wl-luoi");
  let aG = r("div", "mkm-trong-ds hidden", "Chưa có máy chủ nào mở.");
  (s(aG, { x: 322, y: 300, w: 866, h: 40 }), aD.el.append(aG), aD.el.append(h({ x: 100, y: 606 })));
  let aH = o({
      chu: "Làm mới",
      kieu: "nho",
      x: 1028,
      y: 602,
      w: 150,
      khe: { x: 18 },
      onBam: () => a0.lamMoi(),
    }),
    aI = s(r("div", "mk-wl-tk"), { x: 600, y: 604, w: 230, h: 35 }),
    aJ = r("span", "mk-wl-tk-ten");
  aI.append(aJ);
  let aK = o({
    chu: "Đổi tài khoản",
    kieu: "nho",
    x: 846,
    y: 602,
    w: 170,
    khe: { x: 18 },
    onBam: () => a0.dangXuat(),
  });
  aD.el.append(aI, aK, aH, ax, ay.el);
  let aL = s(r("div", "mk-wl-loi is-bao"), { x: 760, y: 2, w: 300, h: 50 });
  ((aL.style.fontSize = "16px"), (aL.style.lineHeight = "22px"), aD.el.append(aL));
  let aM = "",
    aN = null;
  function aO() {
    let b0 = a0.state,
      b1 = x(b0.servers),
      b2 = [],
      b3 = G(b0.servers, b0.last).filter((b6) => b6.id === b0.last || C(b6).length > 0);
    b3.length > 0 && b2.push({ ten: "Máy đã chơi", ds: b3, so: b3.length });
    let b4 = G(b0.servers, b0.last).filter((b6) => b6.recommended || b6.new);
    b4.length > 0 && b2.push({ ten: "Đề cử", ds: b4 });
    let b5 = new Map();
    for (let b6 of b1) {
      let b7 = Math.max(0, Math.floor(((b6.no || 0) - 1) / ct));
      (b5.has(b7) || b5.set(b7, []), b5.get(b7).push(b6));
    }
    for (let [b8, b9] of [...b5].sort((ba, bb) => ba[0] - bb[0]))
      b2.push({ ten: "S" + (b8 * ct + 1) + " – S" + (b8 + 1) * ct, ds: b9 });
    return b2;
  }
  let aP = 34,
    aQ = 8,
    aR = 261,
    aS = (b0) => Math.ceil(b0.may.length / 3);
  function aT(b0, b1, b2 = 0, b3 = aR) {
    let b4 = B(b0),
      b5 = C(b0),
      b6 = !!a0.state.picked && b0.id === a0.state.picked.id,
      b7 = D(b0, a0.state.last).map((ba) => ({ chu: ba.text, lop: d[ba.kind] || "moi" })),
      b8 = e({
        x: b1,
        y: b2,
        w: b3,
        h: 100,
        ten: I(b0),
        lop: c[b4.kind] || "nhanh",
        tt: b4.text,
        nhan: b7,
        chon: b6,
        tat: !b4.open,
      });
    (b8.classList.add("mk-wl-o-may"), b8.querySelector(".mkm-ten").classList.add("mk-wl-o-ten"));
    let b9 = [];
    if ((b4.bypass && b9.push(r("span", "mkm-chu-ip", z)), b4.kind === "closed"))
      b9.push(r("span", "mkm-gio", "Đang bảo trì"));
    else {
      if (b4.soon) b9.push(r("span", "mkm-gio", b0.note || "Máy chủ bản PC"));
      else {
        if (b5.length > 0) {
          let ba = b5[0];
          b9.push(
            g(ba.key),
            r(
              "span",
              "",
              ba.name +
                " · Cấp " +
                ba.level +
                " · " +
                ba.party +
                (b5.length > 1 ? " (+" + (b5.length - 1) + ")" : ""),
            ),
          );
        } else b9.push(r("span", "mkm-trong", b0.note || "Chưa có nhân vật"));
      }
    }
    return (
      f(b8, ...b9),
      b8.addEventListener("click", () => {
        if (!b4.open && !b4.soon) {
          q(F(b4), { giu: !0 });
          return;
        }
        (a0.chon(b0), b4.soon || a0.vao(b0, b8), aV());
      }),
      b8
    );
  }
  let aU = (b0, b1) => b0.classList.toggle("hidden", !b1);
  function aV() {
    let b0 = aO(),
      b1 = b0.findIndex((b3) => b3.ten === aM),
      b2 = b1 >= 0;
    if (b1 < 0) {
      let b3 = a0.state.picked;
      b1 =
        b0[0] && b0[0].so
          ? 0
          : Math.max(
              0,
              b0.findIndex((b4) => !!b3 && b4.ds.some((b5) => b5.id === b3.id)),
            );
    }
    ((aE.textContent = ""),
      (aN = b0.length
        ? l({
            ds: b0.map((b4) => b4.ten),
            x: 92,
            y: 130,
            kieu: "trai",
            chon: b1,
            vao: aE,
            onChon: (b4) => {
              ((aM = b0[b4].ten), aW(b0[b4].ds, !1));
            },
          })
        : null),
      aN &&
        aN.nodes.forEach((b4, b5) => {
          ((b4.style.width = "214px"),
            b0[b5].so && b4.append(r("span", "mkm-so", String(b0[b5].so))));
        }),
      (aM = b0[b1] ? b0[b1].ten : ""),
      aW(b0[b1] ? b0[b1].ds : [], b2),
      (aJ.textContent = a0.state.account),
      (aC.textContent = P.version || ""));
  }
  function aW(b0, b1) {
    let b2 = [],
      b3 = [],
      b4 = () => {
        for (let b7 = 0; b7 < b3.length; b7 += 3) b2.push({ cap: b3.slice(b7, b7 + 3) });
        b3 = [];
      };
    for (let b7 of y(b0, a0.state.servers))
      b7.gop || b7.moi ? (b4(), b2.push({ cum: b7 })) : b3.push(...b7.may);
    (b4(), aF.datDs(b2, b1), aG.classList.toggle("hidden", b0.length > 0));
    let b5 = a0.state.picked,
      b6 = b5
        ? b2.findIndex((b8) => (b8.cum ? b8.cum.may : b8.cap).some((b9) => b9.id === b5.id))
        : -1;
    b6 >= 0 && !b1 && aF.cuonToi(b6);
  }
  let aX = null;
  v({
    bao(b0, b1, b2) {
      (aX && aX.remove(),
        (aX = q(b0, {
          giu: !0,
          ms: b2 > 0 ? b2 : 12000,
          mau: b1 === "error" ? "rgb(255, 58, 58)" : b1 === "ok" ? "rgb(56, 255, 38)" : void 0,
        })));
    },
    noi(b0) {
      a0 = b0;
    },
    datGiaoDien(b0) {
      ((ao = !!b0), az());
    },
    hienDangNhap(b0, b1) {
      let b2 = a0.ghiNho();
      ((ad = b2.saved),
        ag.datBat(b2.on),
        (aa.value = b2.account),
        (ab.value = ""),
        af(),
        (ac.textContent = b0 || ""),
        (a7.textContent = b1 || ""),
        aD.el.classList.add("hidden"),
        a1.classList.remove("is-ds"),
        aU(a4, !0),
        aU(aA, !1),
        aU(a6, !0),
        (ap = "dn"),
        (aw.hidden = !0),
        av.datChon("dt"),
        az());
    },
    hienMayChu(b0) {
      ((aL.textContent = b0 || ""),
        aU(a6, !1),
        aU(a4, !1),
        aU(aA, !0),
        a1.classList.add("is-ds"),
        (ap = "ds"),
        ay.datChon("dt"),
        az(),
        aD.el.classList.contains("hidden") && ((aM = ""), aD.el.classList.remove("hidden")),
        aV());
    },
  });
}
export { gn as dung };
