import { B as e } from "./chunk-QOWQA7Q5.js";
import { g, h } from "./chunk-3OOPEHBK.js";
import { x as i } from "./chunk-DUIZS5LM.js";
var M = Object.freeze({ [g]: "mall-ico-gold", [h]: "mall-ico-locked" });
function f(j, k = "", l = "") {
  let m = document.createElement(j);
  return (k && (m.className = k), l !== "" && (m.textContent = l), m);
}
function y(j, k, l) {
  return ((j.style.left = k + "px"), (j.style.top = l + "px"), j);
}
function C(j, k, l) {
  let m = f("button", j, k);
  return (
    (m.type = "button"),
    m.addEventListener("click", () => {
      (m.blur(), l());
    }),
    m
  );
}
function O(j, k) {
  j.classList.toggle("hidden", k);
}
function x(j) {
  j.textContent = "";
}
function L(j, k) {
  j.style.backgroundImage =
    k > 0 ? 'url("' + i("/res/data/ico_big/ico" + Math.floor(k) + ".png") + "\x22)" : "";
}
function w(j, k) {
  x(j);
  for (let l of e(k)) {
    let m = f("span", "", l.text);
    (l.color && (m.style.color = l.color), j.appendChild(m));
  }
}
function N(j, k) {
  let m = !1,
    q = 0,
    r = 0;
  (j.addEventListener("pointerdown", (v) => {
    if (v.button !== 0 || (v.target && v.target.tagName === "BUTTON")) return;
    let z = k.getBoundingClientRect();
    ((m = !0), (q = v.clientX - z.left), (r = v.clientY - z.top), j.setPointerCapture(v.pointerId));
  }),
    j.addEventListener("pointermove", (v) => {
      if (!m) return;
      let z = k.getBoundingClientRect(),
        A = Math.max(0, window.innerWidth - z.width),
        B = Math.max(0, window.innerHeight - 40);
      ((k.style.left = Math.min(Math.max(v.clientX - q, 0), A) + "px"),
        (k.style.top = Math.min(Math.max(v.clientY - r, 0), B) + "px"),
        (k.style.margin = "0"));
    }));
  let u = (v) => {
    m && ((m = !1), j.releasePointerCapture(v.pointerId));
  };
  (j.addEventListener("pointerup", u), j.addEventListener("pointercancel", u));
}
export { M as a, f as b, y as c, C as d, O as e, x as f, L as g, w as h, N as i };
