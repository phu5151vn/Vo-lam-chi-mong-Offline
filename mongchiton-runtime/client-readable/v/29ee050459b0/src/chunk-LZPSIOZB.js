import { a as d } from "./chunk-M7UMLH45.js";
import { a as e, b as i, c as k, d as l, e as n } from "./chunk-XJZTMF5B.js";
import { f as o, g as p } from "./chunk-VUCO5WI4.js";
import { d as r } from "./chunk-77CHULEZ.js";
import { f as t } from "./chunk-QFW2SN56.js";
import { a as u, b as v, i as H } from "./chunk-ENOQP7AN.js";
import { p as N } from "./chunk-CHBC6OTK.js";
var I = "Xác nhận",
  K = "Hủy bỏ",
  M = Object.freeze({
    panel: ["title", "canvas"],
    panel_btn: ["title", "canvas_btn"],
    sceondPanel_btn: ["sceond_title", "second_canvas_btn"],
  });
function m(P, R, U) {
  return ((P.style.left = R + "px"), (P.style.top = U + "px"), P);
}
function Y(P, R, U, V) {
  return m(e("div", "mt-text " + P, R), U, V);
}
function j(P, R, U, V = "panel_btn") {
  let W = M[V],
    X = e("div", "tm-win mt-win hidden " + R + (V === "sceondPanel_btn" ? " mt-second" : "")),
    Z = p(e("div", "tm-titlebar"), W[0]),
    a0 = e("span", "tm-title", U),
    a1 = {
      win: X,
      body: p(e("div", "tm-body"), W[1]),
      onClose: null,
      isOpen: () => !X.classList.contains("hidden"),
      open() {
        (X.classList.remove("hidden"), H(X));
      },
      close() {
        return a1.isOpen() ? (X.classList.add("hidden"), a1.onClose && a1.onClose(), !0) : !1;
      },
      setTitle(a4) {
        a0.textContent = a4;
      },
    },
    a2 = l("tm-close", "closeButton", "Đóng", () => a1.close());
  (Z.append(a0, a2), X.append(Z, a1.body));
  let a3 = null;
  return (
    Z.addEventListener("pointerdown", (a4) => {
      if (a4.button !== 0 || a4.target === a2) return;
      let a5 = X.getBoundingClientRect();
      a3 = { dx: a4.clientX - a5.left, dy: a4.clientY - a5.top };
    }),
    window.addEventListener("pointermove", (a4) => {
      a3 && O(X, a4.clientX - a3.dx, a4.clientY - a3.dy);
    }),
    window.addEventListener("pointerup", () => {
      a3 = null;
    }),
    P.append(X),
    N(X),
    d(X),
    a1
  );
}
function O(P, R, U) {
  ((P.style.transform = v(u(P))),
    (P.style.right = "auto"),
    (P.style.left = Math.max(0, Math.min(R, window.innerWidth - 60)) + "px"),
    (P.style.top = Math.max(0, Math.min(U, window.innerHeight - 30)) + "px"));
}
function z(P, R, U, V) {
  let W = t({ root: P, cls: "tm-alert mt-alert", title: R, text: U, buttons: V });
  return { node: W.node, close: W.close };
}
function D(P) {
  return e("div", "mt-art " + P);
}
function E(P, R, U, V) {
  return l(P, R, U, V);
}
function F(P, R) {
  let U = i("mt-sort", "", R);
  return (r(U, P), o(U, "changeButton"));
}
function q(P, R) {
  let U = e("div", "mt-pager"),
    V = m(
      k("tm-small", "smallButton", P.first, () => R(1)),
      0,
      0,
    ),
    W = m(
      E("mt-page-btn", "previousButton", "Trang trước", () => R(2)),
      42,
      0,
    ),
    X = m(e("div", "mt-text mt-page-count", "1/1"), 64, P.countDy || 0),
    Z = m(
      E("mt-page-btn", "nextButton", "Trang sau", () => R(3)),
      112,
      0,
    ),
    a0 = m(
      k("tm-small", "smallButton", P.last, () => R(4)),
      112 + P.gap,
      0,
    );
  return (
    U.append(V, W, X, Z, a0),
    {
      node: U,
      set(a1, a2) {
        ((X.textContent = a1 + "/" + a2),
          n(V, a1 !== 1),
          n(W, a1 !== 1),
          n(Z, a1 !== a2),
          n(a0, a1 !== a2));
      },
    }
  );
}
function G(P, R, U) {
  let V = P;
  return (
    U === 1 ? (V = 1) : U === 2 ? (V -= 1) : U === 3 ? (V += 1) : U === 4 && (V = R),
    Math.max(1, Math.min(V, Math.max(1, R)))
  );
}
function J(P) {
  let R = String(P || "");
  return R.charAt(0) === "[" && R.indexOf("]") !== -1 ? R.split("]")[1] : R;
}
function S(P) {
  return String(P || "")
    .split(/<br\s*\/?>/i)
    .map((R) => R.replace(/<[^>]*>/g, ""));
}
function Q(P, R) {
  let U = e("div", "mt-text mt-block " + P);
  for (let V of S(R)) U.append(e("div", "mt-line", V));
  return U;
}
export {
  I as a,
  K as b,
  m as c,
  Y as d,
  j as e,
  O as f,
  z as g,
  D as h,
  F as i,
  q as j,
  G as k,
  J as l,
  Q as m,
};
