import { e as d } from "./chunk-6FNWBOG3.js";
import { m as e } from "./chunk-PI46AC43.js";
import { d as g } from "./chunk-77CHULEZ.js";
import { l as i } from "./chunk-LJXN6APE.js";
import { j as n, k, o, r, s as t, t as u } from "./chunk-CHBC6OTK.js";
import { x as w } from "./chunk-DUIZS5LM.js";
function j(x) {
  return [...(x.children || [])].flatMap((E) => [...(E.children || [])]);
}
function _(x, E) {
  let L = [];
  return (
    d(x, E).lines.forEach((M, Q) => {
      Q > 0 && L.push({ text: "\x0a" });
      for (let T of M) L.push({ text: T.t, color: T.c, u: T.u });
    }),
    L
  );
}
function s(x, E = "", L = "") {
  let M = document.createElement(x);
  return (E && (M.className = E), L !== "" && (M.textContent = L), M);
}
function l(x, E, L, M, Q) {
  let T = x.style;
  return (
    (T.position = "absolute"),
    (T.left = E + "px"),
    (T.top = L + "px"),
    M !== void 0 && (T.width = M + "px"),
    Q !== void 0 && (T.height = Q + "px"),
    x
  );
}
function D(x, E, L, M = "", Q) {
  let T = s("div", "mr-text t-label " + L, M);
  return (
    l(T, x + 2, E + 2),
    Q !== void 0 ? (T.style.width = Q - 4 + "px") : (T.style.whiteSpace = "nowrap"),
    T
  );
}
function H(x, E) {
  x.replaceChildren();
  for (let [L, M] of E)
    String(L)
      .split("\x0a")
      .forEach((Q, T) => {
        (T > 0 && x.appendChild(document.createElement("br")),
          Q !== "" && x.appendChild(s("span", M || "", Q)));
      });
}
function N(x, E, L, M) {
  let Q = s("img", "mr-img");
  return (
    (Q.alt = ""),
    (Q.draggable = !1),
    (Q.src = k((M && M.file) || n.UI, x, M)),
    l(Q, E, L),
    Q
  );
}
function O(x, E, L) {
  let M = s("img", "mr-img");
  return ((M.alt = ""), (M.draggable = !1), (M.src = x), l(M, E, L), M);
}
function P(x, E, L, M, Q) {
  let T = l(s("div", "mr-frame"), E, L, M, Q);
  return (u(T, x), T);
}
function R(x, E, L) {
  let M = l(s("div", "mr-line"), x, E, L, 2);
  return (o(M, n.UI, "ui.line", { mode: "background", fit: !1 }), M);
}
function q(x, E, L) {
  let M = s("button", "mr-btn t-btn mr-btn-" + x, E);
  return (
    (M.type = "button"),
    M.addEventListener("click", () => {
      (i(M), L());
    }),
    t(M, x),
    M
  );
}
function z(x, E, L) {
  let M = s("button", "mr-ibtn");
  return (
    (M.type = "button"),
    E && (x.skin !== "closeButton" && g(M, E), M.setAttribute("aria-label", E)),
    M.addEventListener("click", () => {
      (i(M), L());
    }),
    x.skin ? t(M, x.skin) : r(M, n.UI, x),
    M
  );
}
function F(x, E, L, M, Q) {
  let T = s("div", "mr-bar");
  T.style.width = E + "px";
  let U = s("div", "mr-bar-bg");
  o(U, n.UI, x, { mode: "background", fit: !1 });
  let V = s("div", "mr-bar-fill");
  ((V.style.left = M + "px"), (V.style.top = Q + "px"));
  let W = s("div", "mr-bar-num t-bar-num");
  return (
    T.append(U, V, W),
    {
      root: T,
      set(X, Y, Z) {
        let a0 = Y > 0 ? Math.max(0, Math.min(1, X / Y)) : 0;
        ((V.style.width = Math.round(L * a0) + "px"),
          (W.textContent = Z !== void 0 ? Z : X + "/" + Y));
      },
    }
  );
}
function G(x, E) {
  let L = s("button", "mr-check");
  ((L.type = "button"), L.setAttribute("role", "checkbox"));
  let M = () => {
    (L.classList.toggle("is-on", L.dataset.on === "1"),
      L.setAttribute("aria-checked", L.dataset.on === "1" ? "true" : "false"));
  };
  return (
    (L.dataset.on = x ? "1" : "0"),
    M(),
    L.addEventListener("click", () => {
      (L.blur(), (L.dataset.on = L.dataset.on === "1" ? "0" : "1"), M(), E(L.dataset.on === "1"));
    }),
    L
  );
}
function J(x) {
  let E = Math.round(Number(x) || 0),
    L = String(Math.abs(E)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return E < 0 ? "-" + L : L;
}
function I(x, E) {
  x.classList.toggle("hidden", E);
}
function A(x) {
  return x > 0 ? w("/res/data/ico_jpg/icon_" + x + ".jpg") : "";
}
function K() {
  let x = s("div", "mr-slot"),
    E = s("img", "mr-slot-icon hidden");
  ((E.alt = ""), (E.draggable = !1), x.appendChild(E));
  let L, M;
  return (
    e(x, () => (L && L.id ? { id: L.id } : null)),
    {
      root: x,
      set(Q, T) {
        (T || M) &&
          (M || ((M = s("div", "mr-slot-count")), x.appendChild(M)),
          (M.textContent = T ? String(T) : ""));
        let U = Q ? A(Q.icon) : "";
        (I(E, !U), U && E.getAttribute("src") !== U && (E.src = U), (L = Q));
      },
    }
  );
}
export {
  j as a,
  _ as b,
  s as c,
  l as d,
  D as e,
  H as f,
  N as g,
  O as h,
  P as i,
  R as j,
  q as k,
  z as l,
  F as m,
  G as n,
  J as o,
  I as p,
  A as q,
  K as r,
};
