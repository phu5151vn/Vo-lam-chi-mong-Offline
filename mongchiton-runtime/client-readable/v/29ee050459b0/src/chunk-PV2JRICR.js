import { a as d } from "./chunk-DJ2JPWI3.js";
import { a as e, b as f } from "./chunk-ENOQP7AN.js";
function p(i, j = "", k = "") {
  let l = document.createElement(i);
  return (j && (l.className = j), k && (l.textContent = k), l);
}
function b(i, j, k) {
  let l = p("button", i, j);
  return (
    (l.type = "button"),
    l.addEventListener("click", () => {
      (l.blur(), k());
    }),
    l
  );
}
function w(i, j) {
  ((i.disabled = !j), i.classList.toggle("is-off", !j));
}
function C(i, j, k) {
  return ((i.style.left = j + "px"), (i.style.top = k + "px"), i);
}
function R(i) {
  let j = String(i || "");
  return j.charAt(0) === "[" && j.indexOf("]") !== -1 ? j.split("]")[1] : j;
}
var g = null;
function N(i) {
  let j = i.getBoundingClientRect();
  g = { left: j.left, top: j.top, at: Date.now() };
}
function A(i) {
  let j = g;
  ((g = null),
    !(!j || Date.now() - j.at > 600) &&
      ((i.style.transform = f(e(i))),
      (i.style.left = j.left + "px"),
      (i.style.top = j.top + "px")));
}
function E(i, j) {
  let k = null;
  (j.addEventListener("pointerdown", (l) => {
    if (l.button !== 0 || (l.target && l.target.tagName === "BUTTON")) return;
    let m = i.getBoundingClientRect();
    k = { dx: l.clientX - m.left, dy: l.clientY - m.top };
  }),
    window.addEventListener("pointermove", (l) => {
      k &&
        ((i.style.transform = f(e(i))),
        (i.style.left = Math.max(0, Math.min(l.clientX - k.dx, window.innerWidth - 60)) + "px"),
        (i.style.top = Math.max(0, Math.min(l.clientY - k.dy, window.innerHeight - 30)) + "px"));
    }),
    window.addEventListener("pointerup", () => {
      k = null;
    }));
}
function B(j, k, l, m, q = {}) {
  let r = p("div", "ar-win ar-win-" + j + " hidden " + k),
    v = p("div", "ar-titlebar");
  if ((v.append(p("span", "ar-title", l)), m)) {
    let z = b("ar-close", "", m);
    (z.setAttribute("aria-label", "Đóng"), v.append(z));
  }
  let y = p("div", "ar-body");
  return (
    r.append(v, y),
    q.drag !== !1 && E(r, v),
    { win: r, body: y, day: (D) => d(y, j === "panel-btn" ? "pan" : "sec", D) }
  );
}
function O(i) {
  return (j) => (i && typeof i[j] == "string" ? i[j] : "");
}
function T(j, k, q = []) {
  j.replaceChildren();
  let v = (H) =>
      H.replace(/\$(\d+)/g, (I, J) => (q[Number(J)] !== void 0 ? String(q[Number(J)]) : I)),
    y = [],
    z = /<\s*(\/?)\s*([a-zA-Z]+)([^>]*)>/g,
    D = String(k || ""),
    F = 0,
    G = (H) => {
      if (H === "") return;
      let I = p("span", "", v(H)),
        J = y[y.length - 1];
      (J && (I.style.color = J), j.append(I));
    };
  for (let H = z.exec(D); H; H = z.exec(D)) {
    (G(D.slice(F, H.index)), (F = H.index + H[0].length));
    let I = H[2].toLowerCase();
    if (I === "br") j.append(p("br"));
    else {
      if (I === "font" && H[1] === "/") y.pop();
      else {
        if (I === "font") {
          let J = /color\s*=\s*['"]?\s*([^'"\s>]+)/i.exec(H[3]),
            K = J ? v(J[1]) : "";
          y.push(/^#[0-9a-fA-F]{6}$/.test(K) ? K : y[y.length - 1] || "");
        }
      }
    }
  }
  return (G(D.slice(F)), j);
}
var U = Object.freeze({
  WHITE: "#ffffff",
  GREEN: "#00ff00",
  RED: "#ff0000",
  YELLOW: "#ffff00",
  ORANGE: "#ff9912",
  BLUE: "#1e90ff",
  BLUE50: "#87ceeb",
  SKY_BLUE: "#00ffff",
  PURPLE: "#9933fa",
  PURPLE50: "#da70d6",
  GRAY: "#5c5c5c",
});
export { p as a, b, w as c, C as d, R as e, N as f, A as g, B as h, O as i, T as j, U as k };
