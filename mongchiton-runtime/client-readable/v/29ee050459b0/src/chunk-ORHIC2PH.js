import { b as j } from "./chunk-6KYLOUH7.js";
import { a } from "./chunk-UHNAHVYH.js";
import { A as k } from "./chunk-DUIZS5LM.js";
var f = 900000,
  m = new Map(),
  O = 8,
  w = 4,
  D = 120,
  G = 80,
  g = new Set(),
  u = new Set(),
  d = new Map();
function H() {
  return j("data/qixuan.json")
    .then((l) => {
      for (let [o, q] of Object.entries((l && l.items) || {}))
        Number(q) >= f && m.set(Number(o), Number(q));
      for (let r of (l && l.dong) || []) g.add(r);
      for (let [v, y] of Object.entries((l && l.boxes) || {})) d.set(Number(v), y);
    })
    .catch(() => {});
}
function h(l) {
  return a("sukien.xemtruochieuung") ? 0 : m.get(l) || 0;
}
function M(l) {
  return (d.get(l) || []).map((o) => ({ item: o, effect: h(o) })).filter((o) => o.effect > 0);
}
function x(l) {
  return g.has(l) && !a("hieuung.hoathinh");
}
function p(l) {
  return k("img/brand/khoi-khi-dong-" + l + ".webp");
}
function s(l, o) {
  let q = document.createElement("span");
  return (
    (q.className = o + " it-fx-dong"),
    (q.dataset.effect = String(l)),
    (q.style.backgroundImage = 'url("' + p(l) + "\x22)"),
    q
  );
}
function _(l, q = "it-fx-img") {
  let v = x(l);
  if (v && u.has(l)) return s(l, q);
  let y = document.createElement("img");
  if (
    ((y.className = q),
    (y.alt = ""),
    (y.draggable = !1),
    (y.src = k("img/brand/khoi-khi-" + l + ".webp")),
    y.addEventListener("error", () => {
      (y.closest(".it-tip-fx") || y).remove();
    }),
    v)
  ) {
    let z = new Image();
    ((z.onload = () => {
      (u.add(l), y.replaceWith(s(l, q)));
    }),
      (z.src = p(l)));
  }
  return y;
}
export { f as a, O as b, w as c, D as d, G as e, H as f, h as g, M as h, x as i, p as j, _ as k };
