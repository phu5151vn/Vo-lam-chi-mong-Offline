import { c as l, d as n, e as o, f as p, g as q, h as r } from "./chunk-3OOPEHBK.js";
var O = "Cửa hàng nguyên bảo",
  f = Object.freeze([
    { tab: l, label: "Thông dụng" },
    { tab: p, label: "Bảo thạch" },
    { tab: n, label: "Hoạt động" },
    { tab: o, label: "TPoint khoá" },
  ]),
  b = "Mỗi trang",
  P = "",
  L = Object.freeze([5, 10, 15, 20]),
  C = Object.freeze([9, 12, 15]),
  m = "Trước",
  A = "Sau",
  M = "Giá",
  N = "Gốc",
  I = "Mua",
  B = "Nạp thẻ",
  G = "TPoint",
  R = "Tpoint khóa hiện có",
  U = "TPoint khóa là do hệ thống tặng, dùng để mua vật phẩm khóa trong cửa hàng.";
function S(s, v) {
  return "Hôm nay đã mua: " + s + "/" + v;
}
function Y(v) {
  let w = Math.max(Math.ceil(v / 1000), 0),
    x = Math.floor(w / 3600),
    E = Math.floor((w % 3600) / 60),
    F = w % 60,
    J = (Q) => (Q < 10 ? "0" + Q : String(Q));
  return "Làm mới sau: " + J(x) + ":" + J(E) + ":" + J(F);
}
var $ = "Hết lượt",
  D = "Mua đạo cụ",
  y = "Giá：",
  d = "Số lượng mua：",
  k = "Nạp",
  a = Object.freeze({ [q]: "Tpoint", [r]: "TPoint khoá" });
function H(s) {
  return a[s] + " cần dùng：";
}
function K(s) {
  return a[s] + " hiện có：";
}
function z(s) {
  return "Không đủ " + a[s] + ", hãy nạp thẻ";
}
function j(s) {
  return "Còn có thể mua [" + s + "]\x20";
}
function W(v) {
  let w = [],
    E = [],
    F = /<\s*(\/?)\s*([a-zA-Z]+)([^>]*)>/g,
    J = 0,
    Q = (X) => {
      if (X === "") return;
      let Z = X.replace(/&nbsp;/g, "\x20")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&amp;/g, "&");
      w.push({ text: Z, color: E.length > 0 ? E[E.length - 1] : null });
    },
    V = String(v || "");
  for (let X = F.exec(V); X !== null; X = F.exec(V)) {
    (Q(V.slice(J, X.index)), (J = X.index + X[0].length));
    let Z = X[2].toLowerCase();
    if (Z === "br") Q("\x0a");
    else {
      if (Z === "font") {
        if (X[1] === "/") E.pop();
        else {
          let a0 = /color\s*=\s*["']?\s*(#[0-9a-fA-F]{6})/i.exec(X[3]);
          E.push(a0 ? a0[1].toLowerCase() : E.length > 0 ? E[E.length - 1] : null);
        }
      }
    }
  }
  return (Q(V.slice(J)), w);
}
export {
  O as a,
  f as b,
  b as c,
  P as d,
  L as e,
  C as f,
  m as g,
  A as h,
  M as i,
  N as j,
  I as k,
  B as l,
  G as m,
  R as n,
  U as o,
  S as p,
  Y as q,
  $ as r,
  D as s,
  y as t,
  d as u,
  k as v,
  a as w,
  H as x,
  K as y,
  z,
  j as A,
  W as B,
};
