import { a as e, n as f } from "./chunk-PLARAXIY.js";
import { a as i, b as j, r as l, u as n } from "./chunk-ENOQP7AN.js";
function s(p, q = "", r = "") {
  let v = document.createElement(p);
  return (q && (v.className = q), r && (v.textContent = r), v);
}
function y(p, q, r) {
  let v = s("button", p, q);
  return ((v.type = "button"), v.addEventListener("click", r), v);
}
function k(p, q) {
  for (let r = p; r; r = r.parentNode) if (r.classList && r.classList.contains(q)) return !0;
  return !1;
}
var c = null,
  u = { open: null, close: null };
function g() {
  (c && (c.remove(), (c = null)), u.close && u.close());
}
function B(q, r, v, z, A) {
  if ((g(), z.length === 0 || (u.open && u.open(z, r, v, A)))) return;
  let D = s("div", "sx-menu sx-frame");
  for (let F of z)
    D.append(
      y("sx-menu-item", F.label, (G) => {
        (G.stopPropagation(), g(), F.run());
      }),
    );
  let E = z.length * 20 + 8;
  ((D.style.left = Math.max(0, Math.min(r, window.innerWidth - 110)) + "px"),
    (D.style.top = Math.max(0, v - E) + "px"),
    q.append(D),
    n(D, null, { dip: l }),
    (c = D));
}
function C(q, v, z) {
  let A = s("div", "sx-win hidden " + q),
    D = s("div", "sx-titlebar sx-frame"),
    E = s("span", "sx-title", v),
    F = y("sx-close", "Đóng", z);
  (f(F, e), D.append(E, F));
  let G = s("div", "sx-body sx-frame");
  A.append(D, G);
  let H = null;
  return (
    D.addEventListener("pointerdown", (I) => {
      if (I.button !== 0 || I.target === F) return;
      let J = A.getBoundingClientRect();
      H = { dx: I.clientX - J.left, dy: I.clientY - J.top };
    }),
    window.addEventListener("pointermove", (I) => {
      H &&
        ((A.style.transform = j(i(A))),
        (A.style.left = Math.max(0, Math.min(I.clientX - H.dx, window.innerWidth - 60)) + "px"),
        (A.style.top = Math.max(0, Math.min(I.clientY - H.dy, window.innerHeight - 30)) + "px"));
    }),
    window.addEventListener("pointerup", () => {
      H = null;
    }),
    { win: A, body: G, title: E }
  );
}
export { s as a, y as b, k as c, u as d, g as e, B as f, C as g };
