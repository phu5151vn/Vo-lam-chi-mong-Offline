import { r as d, s as g } from "./chunk-UM5DAVOV.js";
var i = {
    fast: "nhanh",
    mid: "kha",
    busy: "dong",
    full: "day",
    closed: "bt",
    soon: "sap",
    bypass: "ip",
  },
  h = { 1: "nhanh", 2: "kha", 3: "dong", 4: "day" },
  r = { last: "vua", hot: "decu", new: "moi", inner: "noibo" },
  c = [
    ["nhanh", "Nhanh"],
    ["kha", "Khá"],
    ["dong", "Đông"],
    ["day", "Đầy"],
    ["bt", "Bảo trì"],
    ["sap", "Sắp mở"],
  ];
function u(j) {
  let q = d(
    "button",
    "mkm-the mkm-" + j.lop + (j.chon ? " is-chon" : "") + (j.tat ? " is-tat" : ""),
  );
  ((q.type = "button"), (q.dataset.vlTap = "1"), g(q, { x: j.x, y: j.y, w: j.w, h: j.h }));
  let v = d("div", "mkm-dong1");
  (v.append(d("span", "mkm-ten", j.ten), d("span", "mkm-tt", j.tt)),
    q.append(d("span", "mkm-cham"), v));
  let w = d("div", "mkm-duoi"),
    z = d("span", "mkm-nhan");
  for (let A of j.nhan || []) z.append(d("span", "mkm-n-" + A.lop, A.chu));
  return (
    w.append(z),
    q.append(w),
    (q.duoi = w),
    j.onBam && q.addEventListener("click", j.onBam),
    q
  );
}
function k(j, ...m) {
  j.duoi.prepend(...m);
}
function f(j) {
  let m = d("span", "mkm-nac");
  for (let p = 1; p <= 4; p++) m.append(d("i", p <= j ? "is-on" : ""));
  return m;
}
function x(j) {
  let m = d("span", "mkm-mat");
  return (j && (m.style.backgroundImage = "var(--mk-i-nv-p-" + j + ")"), m);
}
function l(j) {
  let m = g(d("div", "mkm-chu-thich"), j);
  for (let [q, s] of c) m.append(d("span", "mkm-" + q, s));
  return m;
}
function y(j, m, q) {
  let s = g(d("div", "mkm-goi-y"), j);
  return (s.append(m, d("b", "", "xanh"), q), s);
}
export { i as a, h as b, r as c, u as d, k as e, f, x as g, l as h, y as i };
