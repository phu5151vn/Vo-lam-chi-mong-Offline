import { C as e, K as f } from "./chunk-QMGGJAR7.js";
import { a as i } from "./chunk-NR7G7JTR.js";
import { a as j, e as l } from "./chunk-TALRHGFH.js";
import { m as n } from "./chunk-YHLXW6RY.js";
function A(q) {
  let r = j("div", "it-slot " + q),
    s = j("div", "it-icon"),
    v = j("span", "it-count"),
    w = j("div", "it-cd"),
    z = j("div", "it-light");
  return (
    r.appendChild(s),
    r.appendChild(z),
    r.appendChild(v),
    r.appendChild(j("div", "it-redmask")),
    r.appendChild(j("div", "it-mark")),
    r.appendChild(w),
    { root: r, icon: s, light: z, count: v, cd: w, cdAnim: null, slot: 0 }
  );
}
function B(q, v, w, z = {}) {
  let C = q.root,
    D = !!v;
  C.classList.toggle("it-filled", D);
  let E = D && w ? w.quality : 0;
  for (let I = 2; I <= 6; I++) C.classList.toggle("it-q" + I, E === I);
  n(q.light, E);
  let F = z.mark !== !1,
    G = F && D && !!z.unfit;
  (C.classList.toggle("it-unfit", G),
    C.classList.toggle("it-bound", !!(F && D && w && w.bind && !G)),
    C.classList.toggle(
      "it-broken",
      !!((z.broken ?? F) && D && w && v.kind === e && w.durMax > 0 && w.dur <= 0),
    ),
    C.classList.toggle("it-expired", D && f(w)),
    (C.draggable = D && !!w),
    l(q.icon, D ? i(v.icon) : ""),
    (q.count.textContent = D && w && w.count > 1 ? String(w.count) : ""));
  let H = (D && z.cooldownLeft) || 0;
  if (
    (q.cdAnim && (q.cdAnim.cancel(), (q.cdAnim = null)), H > 0 && typeof q.cd.animate == "function")
  ) {
    let J = Math.max(z.cooldownTotal || H, H);
    q.cdAnim = q.cd.animate(y((1 - H / J) * 360), { duration: H, easing: "linear" });
  }
}
var b = 10;
function P(q, s) {
  let v = s && Array.isArray(s.stars) ? s.stars : [],
    w = q.lv;
  if (!w) {
    if (v.length === 0) return;
    let D = j("div", "it-lv"),
      E = j("span", "it-lv-num");
    (D.appendChild(E), q.root.insertBefore(D, q.cd), (w = q.lv = { box: D, num: E }));
  }
  let z = s && s.star11 ? 1 : 0;
  for (let F of v) F > 0 && z++;
  let C = z >= b;
  (w.box.classList.toggle("hidden", v.length === 0),
    w.box.classList.toggle("is-full", C),
    w.box.classList.toggle("is-top", C && !!(s && s.gemTop)),
    (w.num.textContent = C || v.length === 0 ? "" : String(v.length)));
}
var k = 6;
function x(q) {
  let r = Math.min(Math.max(q, 0), 360),
    s = Math.tan((r * Math.PI) / 180),
    v,
    w;
  r < 45 || r >= 315
    ? ((v = 50 + 50 * s), (w = 0))
    : r < 135
      ? ((v = 100), (w = 50 - 50 / s))
      : r < 225
        ? ((v = 50 - 50 * s), (w = 100))
        : ((v = 0), (w = 50 + 50 / s));
  let z = L(v) + "%\x20" + L(w) + "%",
    C = (D, E, F) => (r < D ? E + "%\x20" + F + "%" : z);
  return (
    "polygon(50% 50%, " +
    z +
    ",\x20" +
    C(45, 100, 0) +
    ",\x20" +
    C(135, 100, 100) +
    ",\x20" +
    C(225, 0, 100) +
    ",\x20" +
    C(315, 0, 0) +
    ", 50% 0%)"
  );
}
function L(o) {
  return Math.round(o * 100) / 100;
}
function y(q) {
  let r = Math.min(Math.max(q, 0), 359),
    s = [];
  for (let v = r; v < 360; v += k) s.push({ clipPath: x(v), offset: (v - r) / (360 - r) });
  return (s.push({ clipPath: x(360), offset: 1 }), s);
}
export { A as a, B as b, P as c, y as d };
