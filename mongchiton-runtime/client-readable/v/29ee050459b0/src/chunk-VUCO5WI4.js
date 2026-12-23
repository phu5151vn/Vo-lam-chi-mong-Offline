import { e as k } from "./chunk-OHRQIGPL.js";
import { j as n, o, s as q, t as r } from "./chunk-CHBC6OTK.js";
import { A as t } from "./chunk-DUIZS5LM.js";
var j = Object.freeze({
    hudTitle: "ui.main.team.title",
    leader: "ui.main.team.leader.ico",
    aloof: "ui.team.text.aloof",
    tip: "ui.scene.team.tip",
  }),
  d = Object.freeze({
    1: "ui.login.select.char.ico.shaolin",
    2: "ui.login.select.char.ico.quanzhen",
    3: "ui.login.select.char.ico.gumu",
    4: "ui.login.select.char.ico.taohua",
    5: "ui.login.select.char.ico.baituoshan",
  }),
  g = Object.freeze({ 6: t("img/brand/login-ico-mingjiao.png") }),
  b = Object.freeze({
    1: "Thiếu Lâm",
    2: "Toàn Chân",
    3: "Cổ Mộ",
    4: "Đào Hoa",
    5: "Bạch Đà",
    6: "Minh Giáo",
  });
function h(v) {
  return b[v] || "";
}
function x(v, w = !1) {
  return "ui.login.head.head_" + String(v).split("").join("_") + (w ? "_40" : "");
}
function c(v, w) {
  return (
    w.then((y) => {
      y && v.classList.add("has-art");
    }),
    v
  );
}
function u(v, w, y, A, B) {
  let C = document.createElement("span");
  return ((C.className = "tm-art " + v), (C.textContent = A), c(C, o(C, w, y, B)));
}
function L(v, w, y) {
  return u(v, n.UI, w, y);
}
function N(v, w, y = !1) {
  let A = k(w);
  if (A) {
    let B = document.createElement("span");
    return (
      (B.className = "tm-art has-art " + v),
      Object.assign(B.style, {
        backgroundImage: 'url("' + A + "\x22)",
        backgroundSize: "100% 100%",
        backgroundRepeat: "no-repeat",
      }),
      B
    );
  }
  return u(v, n.LOGIN, x(w, y), "", { fit: !1 });
}
function z(v, w) {
  let y = d[w];
  if (!y) {
    let A = document.createElement("span");
    ((A.className = "tm-art " + v), (A.textContent = h(w)));
    let B = g[w];
    return (
      B &&
        (Object.assign(A.style, {
          backgroundImage: 'url("' + B + "\x22)",
          backgroundRepeat: "no-repeat",
          backgroundSize: "53px 59px",
          width: "53px",
          height: "59px",
        }),
        A.classList.add("has-art")),
      A
    );
  }
  return u(v, n.LOGIN, y, h(w));
}
function I(v, w) {
  return c(v, q(v, w));
}
function R(v, w) {
  return c(v, r(v, w));
}
export { j as a, h as b, L as c, N as d, z as e, I as f, R as g };
