import { a as l, e as n } from "./chunk-SQGTAHHV.js";
import { m as o } from "./chunk-PI46AC43.js";
import { o as p, r as q, s as r, t } from "./chunk-CHBC6OTK.js";
function c(w, B = "", C = "") {
  let E = document.createElement(w);
  return (B && (E.className = B), C !== "" && (E.textContent = C), E);
}
function g(w, B, C, E, F) {
  return (
    (w.style.left = B + "px"),
    (w.style.top = C + "px"),
    E !== void 0 && (w.style.width = E + "px"),
    F !== void 0 && (w.style.height = F + "px"),
    w
  );
}
function y(w, B, C, E, F) {
  return g(c("div", "dl-abs " + w, B), C, E, F);
}
function s(w, B) {
  return (B.then((C) => w.classList.toggle("has-art", C)), w);
}
function O(w, B, C, E) {
  let F = c("button", "dl-btn " + w, B);
  return (
    (F.type = "button"),
    F.addEventListener("click", () => {
      (F.blur(), F.disabled || E());
    }),
    s(F, r(F, C))
  );
}
function N(w, B, C) {
  let [E, F] = l[B];
  return s(w, p(w, E, F, C));
}
function h(w, B) {
  return s(w, t(w, B));
}
function b(w, B) {
  return s(w, q(w, B.file, { up: B.up, over: B.over, down: B.down }));
}
var f = new Map();
function T(w, B) {
  let C = (Q) => {
      Q && ((w.style.backgroundImage = 'url("' + B + "\x22)"), w.classList.add("has-icon"));
    },
    E = f.get(B);
  if (E === !0 || E === !1) {
    C(E);
    return;
  }
  if (Array.isArray(E)) {
    E.push(C);
    return;
  }
  let F = [C];
  f.set(B, F);
  let J = new Image(),
    K = (Q) => {
      f.set(B, Q);
      for (let S of F) S(Q);
    };
  ((J.onload = () => K(!0)), (J.onerror = () => K(!1)), (J.src = B));
}
function k(w, B = {}) {
  let C = B.slot === !1 ? c("div", "dl-item") : N(c("div", "dl-item"), "slot");
  o(C, () => w);
  let E = c("div", "dl-item-icon", w.name);
  return (
    C.append(E),
    w.icon > 0 && T(E, "" + n + w.icon + ".jpg"),
    w.count > 0 && C.append(c("span", "dl-item-count", String(w.count))),
    C
  );
}
function v(w, B) {
  return ((w.textContent = ""), w.append(...B), w);
}
var L = Object.freeze({
    SignInfo: 530,
    SignCheck: 531,
    SignClaim: 532,
    OnlineInfo: 533,
    LoginClaim: 534,
    BoxClaim: 535,
    ActiveInfo: 536,
    ActiveCheck: 537,
    ChestClaim: 538,
    BenefitInfo: 539,
    CodeCheck: 540,
    CodeRedeem: 541,
    PendingTake: 542,
    Affiche: 543,
  }),
  D = Object.freeze({
    Sign: 550,
    Online: 551,
    Box: 552,
    Active: 553,
    Benefit: 554,
    Code: 555,
    CodeDone: 556,
    Pending: 557,
    Hint: 558,
    Affiche: 559,
    Open: 560,
  }),
  H = 1,
  P = 2,
  G = 1,
  j = 2,
  M = 4,
  Y = 8,
  $ = 16,
  z = 1,
  R = 2,
  V = 100;
export {
  c as a,
  g as b,
  y as c,
  O as d,
  N as e,
  h as f,
  b as g,
  k as h,
  v as i,
  L as j,
  D as k,
  H as l,
  P as m,
  G as n,
  j as o,
  M as p,
  Y as q,
  $ as r,
  z as s,
  R as t,
  V as u,
};
