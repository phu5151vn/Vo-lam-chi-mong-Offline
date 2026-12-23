import { c } from "./chunk-JXYCFMD2.js";
import "./chunk-6W54ZZM5.js";
import {
  A as e,
  G as f,
  R as h,
  r as i,
  s as j,
  t as l,
  v as m,
  w as n,
} from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { b as o } from "./chunk-RAAEFEA7.js";
import { b as q, e as r } from "./chunk-MOHWK6DE.js";
import "./chunk-M7UMLH45.js";
import "./chunk-XJZTMF5B.js";
import "./chunk-VUCO5WI4.js";
import "./chunk-GWQED2RM.js";
import "./chunk-I2U25YQQ.js";
import "./chunk-PLARAXIY.js";
import "./chunk-PZ2RIQ5K.js";
import "./chunk-SQGTAHHV.js";
import "./chunk-PI46AC43.js";
import "./chunk-77CHULEZ.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import "./chunk-OHRQIGPL.js";
import "./chunk-QFW2SN56.js";
import "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
var R = 10,
  k = (s) => q(s).flatMap((t) => String(t).split(/<br\s*\/?>/i));
function A(s, u, v) {
  s.style.removeProperty("font-size");
  let w = getComputedStyle(s),
    x = document.createElement("canvas").getContext("2d"),
    y = parseFloat(w.fontSize) || 18;
  for (
    ;
    y > 13 &&
    ((x.font = w.fontWeight + "\x20" + y + "px " + w.fontFamily), !(x.measureText(v).width <= u));
    y -= 0.5
  );
  s.style.fontSize = y + "px";
}
function E(s, v, w, x, y) {
  let C = j(i("div", "hn-t"), { x: w, y: x, h: 27 }),
    D = l(v, "hn-vang");
  return (C.append(D), s.append(C), A(D, y, v), C);
}
function p(v, w, x, y, C, D, G = "") {
  let H = j(i("div", "hn-t " + w, G), { x: x, y: y, w: C, h: D });
  return (v.append(H), H);
}
function B(s, t) {
  s.addEventListener("contextmenu", (u) => {
    (u.preventDefault(), h({ neo: s, dong: t().map((v) => ({ chu: v, kieu: "mo-ta" })) }));
  });
}
function nn(s) {
  let t = s.game && s.game.feastM;
  t &&
    (s.addStyle("css/m/hon-nhan.css"),
    t.khiCo((u) => {
      (U(s, t.api, u.gifts), V(t.api, u.give), Y(t.api, u.dine));
    }));
}
function U(v, w, G) {
  let H = w.t,
    J = null,
    K = null,
    Q = null,
    W = null,
    X = null,
    Z = null,
    a0 = [],
    a1 = { page: 1, pages: 1 };
  function a2() {
    J = e({ tieuDe: H("#红包列表"), x: 367, y: 53, w: 510, h: 655, tieuDeW: 288, ten: "hn-win" });
    let a6 = J.el;
    (a6.append(j(i("div", "hn-i hn-i-hb-nen"), { x: 367, y: 53, w: 510, h: 645 })),
      p(a6, "hn-ngoc hn-giua", 407, 103.5, 180, 27, H("#宾客名称")),
      p(a6, "hn-ngoc hn-giua", 607, 103.5, 80, 27, H("#等级")),
      p(a6, "hn-ngoc hn-giua", 737, 103.5, 70, 27, H("#红包数额")),
      (K = j(i("div", "mk-abs"), { x: 397, y: 135, w: 450, h: 350 })),
      a6.append(K));
    let a7 = (a9, aa, ab, ac) => {
      let ad = m(
        n(j(i("button", "hn-mui " + a9), { x: aa, y: 496, w: 17.5, h: 35 }), 17.5, 35, { x: 16 }),
      );
      return (
        (ad.type = "button"),
        ad.setAttribute("aria-label", ac),
        ad.addEventListener("click", () => a4(ab)),
        a6.append(ad),
        ad
      );
    };
    ((W = a7("", 549, -1, H("#上一页"))),
      (X = a7("hn-mui--phai", 676.5, 1, H("#下一页"))),
      (Q = p(a6, "hn-so hn-ngoc hn-giua hn-hb-dem", 582.5, 502, 79.5, 25.8)),
      (Z = p(a6, "hn-slab hn-c-trang hn-cat", 702, 501, 150, 25)),
      [
        [H("#总参与人次"), 398, 543, 545.5],
        [H("#总红包收益"), 397, 577, 579.5],
        [H("#剩余未领取"), 397, 610.8, 613.3],
      ].forEach(([a9, aa, ab, ac]) => {
        (E(a6, a9, aa, ab, 140), a0.push(p(a6, "hn-so hn-vang", 547, ac, 290, 22)));
      }));
    let a8 = f({
      chu: H("#领取"),
      kieu: "nho-vang",
      x: 545,
      y: 658,
      w: 149,
      h: 40,
      vao: a6,
      onBam: () => {
        (J.an(), w.send(1165));
      },
    });
    (B(a8, () => [H("#婚宴结束后结婚双方可各自领走一半红包")]),
      p(
        a6,
        "hn-slab hn-c-do hn-do-nho",
        397,
        487,
        140,
        54,
        H("#婚宴结束后结婚双方可各自领走一半红包"),
      ));
  }
  function a3(a6) {
    ((Q.textContent = a1.page + "/" + a1.pages),
      (W.disabled = !(a1.page > 1)),
      (X.disabled = !(a1.page < a1.pages)),
      K.replaceChildren(),
      a6.rows.slice(0, R).forEach((a7, a8) => {
        let a9 = j(i("div", "hn-hb-dong"), { x: 0, y: a8 * 35, w: 450, h: 35 });
        ((a9.dataset.vlTap = "1"),
          a9.append(
            j(i("div", "hn-hb-cot"), { x: 0, y: 0, w: 200, h: 35 }),
            j(i("div", "hn-hb-cot"), { x: 200, y: 1.5, w: 100, h: 32 }),
          ),
          p(a9, "hn-giua hn-cat " + (a7.online ? "hn-ngoc" : "hn-c-xam"), 6, 4, 188, 27, a7.name),
          p(a9, "hn-so hn-ngoc hn-giua", 200, 6.5, 100, 22, String(a7.level)),
          a9.append(j(i("div", "hn-xu"), { x: 311, y: 10.5, w: 20, h: 14 })),
          p(a9, "hn-so hn-vang", 341, 6.5, 105, 22, String(a7.copper)),
          a9.addEventListener("click", (aa) => o(v, a7, aa.clientX, aa.clientY)),
          K.append(a9));
      }),
      (Z.textContent = a6.name),
      [a6.count, a6.sum, a6.mine].forEach((a7, a8) => (a0[a8].textContent = String(a7))));
  }
  function a4(a6) {
    let a7 = a1.page + a6;
    a7 >= 1 && a7 <= a1.pages && ((a1.page = a7), w.send(1161, (a8) => a8.u8(a7)));
  }
  let a5 = () => !!J && J.mo;
  ((G.isOpen = a5),
    (G.open = () => {
      J || a2();
      let a6 = !J.mo;
      (J.hien(),
        a6 &&
          ((a1.page = 1),
          (a1.pages = 1),
          a3({ name: "", count: 0, sum: 0, mine: 0, rows: [] }),
          w.send(1161, (a7) => a7.u8(1))));
    }),
    (G.close = () => J && J.an()),
    (G.toggle = () => (a5() ? G.close() : G.open())),
    (G.update = (a6) => {
      !a5() || a6.page !== a1.page || ((a1.pages = Math.max(a6.pages, 1)), a3(a6));
    }));
}
function V(v, w) {
  let C = v.t,
    D = null,
    G = null,
    H = null,
    J = null,
    K = null,
    Q = 0;
  function S() {
    D = e({ tieuDe: C("#参加婚宴"), x: 367, y: 53, w: 510, h: 568, tieuDeW: 288, ten: "hn-win" });
    let W = D.el;
    (W.append(j(i("div", "hn-i hn-i-lx-nen"), { x: 386, y: 88, w: 472, h: 474 })),
      (G = p(W, "hn-slab hn-c-trang hn-giua hn-cat", 408, 107.5, 430, 25)),
      (H = j(i("div", "hn-i"), { x: 521, y: 160, w: 201, h: 127.9 })),
      W.append(H));
    let X = p(W, "hn-slab hn-ngoc hn-nhieu", 429, 314, 388, 106);
    ((X.textContent = k(C("MarriageGiveCashGiftPanel#赠送红包")).join("\x20")),
      E(W, C("#今日累计赠出红包数"), 407, 460, 175),
      (J = p(W, "hn-so hn-vang", 596, 462.5, 140, 22)),
      E(
        W,
        C("#请输入您要赠送的红包铜钱数额")
          .replace(/^\s*Nhập\s+/i, "")
          .replace(/^./, (a0) => a0.toUpperCase()),
        407,
        509,
        175,
      ),
      (K = j(i("input", "hn-o-so"), { x: 587, y: 508, w: 152, h: 30 })),
      (K.type = "text"),
      (K.inputMode = "numeric"),
      (K.maxLength = 10),
      (K.autocomplete = "off"),
      K.addEventListener("input", () => {
        K.value = K.value.replace(/[^0-9]/g, "");
      }),
      W.append(K),
      f({
        chu: "Nhập",
        kieu: "nho",
        x: 743,
        y: 502.5,
        w: 94,
        h: 40,
        khe: { x: 4 },
        vao: W,
        onBam: () => {
          (K.focus(), K.select());
        },
      }));
    let Z = f({
      chu: C("#送上红包"),
      kieu: "nho-vang",
      x: 545,
      y: 571,
      w: 149,
      h: 40,
      vao: W,
      onBam: () => {
        let a0 = Math.min(Number(K.value) || 0, 900000000);
        Q > 0 && (v.send(1163, (a1) => a1.i32(Q).i32(a0)), v.closeTablePanels());
      },
    });
    B(Z, () => k(C("MarriageGiveCashGiftPanel#红包信息1")));
  }
  ((w.isOpen = () => !!D && D.mo),
    (w.close = () => D && D.an()),
    (w.show = (W) => {
      (v.closeTablePanels(),
        D || S(),
        (Q = W.feastId),
        (G.textContent = W.name),
        (H.className = "hn-i hn-i-tc-anh-" + Math.min(Math.max(W.type || 1, 1), 3)),
        (J.textContent = String(W.gifts)),
        (K.value = String(W.minCopper)),
        D.hien());
    }));
}
function Y(v, w) {
  let C = v.t,
    D = null,
    G = null,
    H = null,
    J = null,
    K = null,
    Q = null,
    S = 0;
  function W() {
    D = e({ tieuDe: C("#参加婚宴"), x: 367, y: 166, w: 510, h: 412, tieuDeW: 288, ten: "hn-win" });
    let X = D.el;
    (X.append(j(i("div", "hn-i hn-i-dt-nen"), { x: 386, y: 201, w: 472, h: 297 })),
      (G = p(X, "hn-vang hn-nhe hn-giua", 400, 220.5, 444, 27)),
      (J = c({ x: 412, y: 276, w: 422, h: 87, vao: X })),
      J.noi.classList.add("hn-slab", "hn-giua"),
      (H = i("div", "hn-doan hn-mot-dong hn-c-trang")),
      J.noi.append(H));
    for (let a0 of k(C("MarriageDinePanel#婚宴信息"))) J.noi.append(i("div", "hn-vang", a0));
    for (let a1 of k(C("MarriageDinePanel#婚宴信息2"))) J.noi.append(i("div", "hn-xanh", a1));
    (E(X, C("#今日食用婚宴所获得经验"), 427, 396, 210),
      E(X, C("#今日食用婚宴所获得真气"), 427, 435, 210),
      (K = p(X, "hn-so hn-cam", 646, 399, 130, 22)),
      (Q = p(X, "hn-so hn-cam", 646, 440, 130, 22)));
    let Z = f({
      chu: C("#食用餐桌上的菜肴"),
      kieu: "nho-vang",
      x: 545,
      y: 518,
      w: 149,
      h: 40,
      vao: X,
      onBam: () => {
        let a2 = S;
        (v.closeTablePanels(), v.send(1164, (a3) => a3.i32(a2)));
      },
    });
    A(Z, 135, C("#食用餐桌上的菜肴"));
  }
  ((w.isOpen = () => !!D && D.mo),
    (w.close = () => D && D.an()),
    (w.show = (X) => {
      (v.closeTablePanels(),
        D || W(),
        r(D.el, X.sys),
        (S = X.tableId),
        (G.textContent = C("#本餐桌上现在食物人数") + ":\x20" + X.left),
        (H.textContent = X.name),
        (K.textContent = String(X.exp)),
        (Q.textContent = String(X.zhenqi)),
        D.hien(),
        A(H, H.clientWidth, X.name),
        J.capNhat());
    }));
}
export { nn as dung };
