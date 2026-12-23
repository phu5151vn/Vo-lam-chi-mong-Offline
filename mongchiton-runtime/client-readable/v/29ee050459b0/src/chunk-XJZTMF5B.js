import { f as h, g as i } from "./chunk-VUCO5WI4.js";
import { d as j } from "./chunk-77CHULEZ.js";
import { f as n } from "./chunk-QFW2SN56.js";
import { a as o, b as p } from "./chunk-ENOQP7AN.js";
function c(q, r = "", s = "") {
  let u = document.createElement(q);
  return (r && (u.className = r), s && (u.textContent = s), u);
}
function b(q, r, s) {
  let u = c("button", q, r);
  return (
    (u.type = "button"),
    u.addEventListener("mousedown", (v) => v.preventDefault()),
    u.addEventListener("click", s),
    u
  );
}
function L(q, r, s, u) {
  return h(b(q, s, u), r);
}
function g(q, r, s, u) {
  let v = b("tm-icon-btn " + q, s, u);
  return (r.startsWith("target-") && j(v, s), h(v, r));
}
function k(q, r) {
  ((q.disabled = !r), q.classList.toggle("is-off", !r));
}
function B(q, r, v) {
  let y = c("div", "tm-win hidden " + q),
    z = i(c("div", "tm-titlebar"), "title"),
    A = g("tm-close", "closeButton", "Đóng", v);
  z.append(c("span", "tm-title", r), A);
  let C = i(c("div", "tm-body"), "canvas");
  y.append(z, C);
  let D = null;
  return (
    z.addEventListener("pointerdown", (E) => {
      if (E.button !== 0 || E.target === A) return;
      let F = y.getBoundingClientRect();
      D = { dx: E.clientX - F.left, dy: E.clientY - F.top };
    }),
    window.addEventListener("pointermove", (E) => {
      D &&
        ((y.style.transform = p(o(y))),
        (y.style.left = Math.max(0, Math.min(E.clientX - D.dx, window.innerWidth - 60)) + "px"),
        (y.style.top = Math.max(0, Math.min(E.clientY - D.dy, window.innerHeight - 30)) + "px"));
    }),
    window.addEventListener("pointerup", () => {
      D = null;
    }),
    { win: y, body: C }
  );
}
function M(q, r, s, u, v) {
  let y = n({ root: q, cls: "tm-alert", text: r, extra: u, buttons: s, title: v });
  return { node: y.node, close: y.close };
}
export { c as a, b, L as c, g as d, k as e, B as f, M as g };
