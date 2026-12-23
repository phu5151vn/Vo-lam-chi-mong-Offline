import { r as c, s as e } from "./chunk-UM5DAVOV.js";
var i = !1;
function p(h) {
  !i && h && typeof h.addStyle == "function" && ((i = !0), h.addStyle("css/m/hao-huu.css"));
}
function u(j, k, m, q, r, v) {
  let w = e(c("div", "mhh-i mhh-i-" + k), { x: m, y: q, w: r, h: v });
  return (j.append(w), w);
}
function l(j, k, q, r, v, w, x) {
  let y = e(c("div", "mhh-t " + (q || ""), k), { x: r, y: v, w: w, h: x });
  return (j.append(y), y);
}
function f(j, k, m) {
  let o = e(c("div", "mhh-anh"), { x: k, y: m }),
    q = c("img");
  return (
    (q.alt = ""),
    (q.draggable = !1),
    o.append(q),
    j.append(o),
    {
      el: o,
      datAnh(r) {
        r ? (q.src = r) : q.removeAttribute("src");
      },
      datXam: (r) => o.classList.toggle("is-xam", !!r),
    }
  );
}
function g(h) {
  (h.addEventListener("keydown", (j) => j.stopPropagation()),
    h.addEventListener("keyup", (j) => j.stopPropagation()));
}
export { p as a, u as b, l as c, f as d, g as e };
