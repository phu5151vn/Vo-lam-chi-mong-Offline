import { a as e } from "./chunk-UHNAHVYH.js";
var i = 2147483647;
function a(j) {
  let k = Math.abs(j);
  if (!(k > i) || e("chiso.sogon")) return String(j);
  let [l, m] = k >= 1000000000000 ? [1000000000000, " nghìn tỷ"] : [1000000000, " tỷ"],
    q = Math.floor((k / l) * 10) / 10,
    v = (Number.isInteger(q) ? String(q) : q.toFixed(1)).replace(".", ",");
  return (j < 0 ? "-" : "") + v + m;
}
function g(j, k) {
  let l = (Math.abs(j) > i || Math.abs(k) > i) && !e("chiso.sogon");
  return a(Math.floor(j)) + "/" + (l ? "\x0a" : "") + a(Math.floor(k));
}
function x(j, k) {
  if (j.bad || j.left < 8 * k) return null;
  let l = [];
  for (let m = 0; m < k; m++) l.push(j.i64());
  return l;
}
var u = 60,
  p = 61,
  h = 62,
  f = 63;
function O(j) {
  let k = {},
    l = !1;
  for (let q = j.length - 1; q >= 0; q--) {
    let v = j[q].kind;
    v >= u && v <= f && ((k[v] = j[q].avatar), j.splice(q, 1), (l = !0));
  }
  if (!l) return null;
  let m = (w, y) => (k[w] | 0) * 4294967296 + ((k[y] | 0) >>> 0);
  return { hp: m(u, p), maxHp: m(h, f) };
}
export { a, g as b, x as c, O as d };
