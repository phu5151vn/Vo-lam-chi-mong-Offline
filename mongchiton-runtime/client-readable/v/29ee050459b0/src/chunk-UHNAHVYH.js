import { a as i } from "./chunk-KWP3NJEU.js";
import { e as j, g as k } from "./chunk-6SHQUPYJ.js";
var d = 3170,
  p = "Tính năng tạm khoá, vui lòng thử lại sau",
  e = new Set();
function m(o) {
  return e.has(o);
}
function T(q, t) {
  return (q && t && (q.dataset.ct = t), q);
}
var r = null;
function x(o) {
  return e.has(o) ? (r && r(), !0) : !1;
}
var a = null;
function f() {
  a || ((a = document.createElement("style")), (a.id = "ct-style"), document.head.appendChild(a));
  let q = a,
    t = [...e].map((u) => u.replace(/"/g, ""));
  ((q.textContent =
    t.map((u) => '[data-ct="' + u + "\x22]").join(",") +
    (e.size
      ? "{opacity:.4!important;filter:grayscale(1)!important;cursor:not-allowed!important}"
      : "") +
    (e.size
      ? t.map((u) => '[data-ct-an~="' + u + "\x22]").join(",") + "{display:none!important}"
      : "")),
    (document.documentElement.dataset.ctTat = [...e].join("\x20")));
}
function g(q) {
  let u = [];
  for (let v = q.u16(); v > 0 && !q.bad; v--) u.push(q.str());
  return u;
}
i({
  name: "congtac",
  init(q) {
    ((q.game.congTac = { tat: m }),
      q.socket.on(d, (u) => {
        let v = g(u);
        u.bad ||
          (e.clear(),
          v.forEach((w) => e.add(w)),
          f(),
          q.bus.emit("congtac:change", [...e]),
          e.has("giaodien.chon") && k(window) && j(window) && window.location.reload());
      }));
    let t = 0;
    ((r = () => {
      let u = Date.now();
      u - t > 1000 && ((t = u), q.bus.emit("notice", { type: 1, text: p }));
    }),
      document.addEventListener(
        "click",
        (u) => {
          if (!e.size) return;
          let v = u.target && u.target.closest ? u.target.closest("[data-ct]") : null;
          !v || !e.has(v.dataset.ct) || (u.preventDefault(), u.stopImmediatePropagation(), r());
        },
        !0,
      ));
  },
});
export { m as a, T as b, x as c };
