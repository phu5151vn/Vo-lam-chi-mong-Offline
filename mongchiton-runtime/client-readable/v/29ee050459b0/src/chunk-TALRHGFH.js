import { d as e } from "./chunk-77CHULEZ.js";
function d(h, i = "", j = "") {
  let k = document.createElement(h);
  return (i && (k.className = i), j !== "" && (k.textContent = j), k);
}
function g(h, i, j, k) {
  let p = d("button", h, i);
  return (
    (p.type = "button"),
    j && e(p, j),
    p.addEventListener("click", () => {
      (p.blur(), k());
    }),
    p
  );
}
function m(h, i) {
  h.classList.toggle("hidden", i);
}
function l(h) {
  h.textContent = "";
}
var c = new Map();
function x(h, i) {
  if (
    h.dataset.icon === i ||
    ((h.dataset.icon = i),
    (h.style.backgroundImage = ""),
    h.classList.toggle("it-noicon", i === ""),
    i === "")
  )
    return;
  let j = (v) => {
      h.dataset.icon === i &&
        (v ? (h.style.backgroundImage = 'url("' + i + "\x22)") : h.classList.add("it-noicon"));
    },
    k = c.get(i);
  if (k === !0 || k === !1) {
    j(k);
    return;
  }
  if (Array.isArray(k)) {
    k.push(j);
    return;
  }
  if (typeof Image > "u") {
    j(!0);
    return;
  }
  let p = [j];
  c.set(i, p);
  let q = new Image(),
    u = (v) => {
      c.set(i, v);
      for (let w of p) w(v);
    };
  ((q.onload = () => u(!0)), (q.onerror = () => u(!1)), (q.src = i));
}
export { d as a, g as b, m as c, l as d, x as e };
