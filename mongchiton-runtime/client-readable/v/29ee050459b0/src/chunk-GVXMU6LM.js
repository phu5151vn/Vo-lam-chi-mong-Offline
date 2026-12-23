import { a as c } from "./chunk-JG3P4MPH.js";
var M = 15000,
  x = 38,
  H = 46,
  N = 56,
  C = { 1: 0, 2: 0, 3: 0, 4: 0 },
  E = new Set(),
  I = 0,
  L = !1,
  R = 0.4,
  T = 0.75,
  p = 3;
function q(j) {
  let w = j.el,
    y = w.parentElement,
    z = y && y.offsetWidth ? y.getBoundingClientRect().width / y.offsetWidth : 0;
  if (!z) return;
  let D = document.documentElement.clientHeight,
    F = () => (
      (w.style.transform = ""),
      (w.style.left = ""),
      (w.style.top = ""),
      w.getBoundingClientRect()
    ),
    J = (a1) => {
      let a2 = -1 / 0;
      for (let a3 of y.querySelectorAll("button, .mk-nut, .mk-the")) {
        let a4 = a3.getBoundingClientRect();
        a4.width > 4 &&
          !w.contains(a3) &&
          a3 !== w &&
          a4.left < a1.right &&
          a4.right > a1.left &&
          a4.bottom <= a1.bottom - 4 &&
          (a2 = Math.max(a2, a4.bottom));
      }
      return a2;
    },
    K = F();
  (w.classList.remove("is-tiny"), (K = F()));
  let P = (D - p - K.top) / K.height;
  P < T && (w.classList.add("is-tiny"), (K = F()), (P = (D - p - K.top) / K.height));
  let Q = -1 / 0,
    U = 1 / 0,
    V = [];
  for (let a1 of document.querySelectorAll(".mkh-nut")) {
    let a2 = a1.getBoundingClientRect();
    a2.width &&
      !y.contains(a1) &&
      a2.top < K.bottom &&
      a2.bottom > K.top &&
      (V.push(a2), a2.right <= K.left + 1 && (Q = Math.max(Q, a2.right)));
  }
  for (let a3 of V) a3.left >= Q && a3.left < U && a3.right > K.left && (U = a3.left);
  let W = Math.min(1, P),
    X = 0;
  if (U < 1 / 0 && K.right > U - p) {
    let a4 = (U - p - Math.max(Q, 0) - p) / K.width;
    a4 >= 0.7 && ((W = Math.min(W, a4)), (X = (U - p - K.width * W - K.left) / z));
  }
  W = Math.max(W, R);
  let Y = parseFloat(getComputedStyle(w).transform.split("(")[1]) || 1,
    Z = K.top;
  ((w.style.transform = "scale(" + Y * W + ")"),
    X && (w.style.left = "calc(" + getComputedStyle(w).left + " + " + X + "px)"));
  let a0 = Z + K.height * W - (D - p);
  if (a0 > 0) {
    let a5 = Math.min(a0, Math.max(0, Z - (J(K) + 1)));
    w.style.top = "calc(" + getComputedStyle(w).top + " - " + a5 / z + "px)";
  }
}
function k(d) {
  if (!d.el.isConnected) return;
  if (!d.win) {
    q(d);
    return;
  }
  let g = d.win.getBoundingClientRect(),
    h = d.win.offsetHeight ? g.height / d.win.offsetHeight : 1,
    i = document.documentElement.clientHeight,
    j = g.bottom + x * h <= i - N * h,
    l = g.top - H * h >= 0;
  (d.el.classList.toggle("is-top", !j && l),
    (d.el.style.top =
      !j && !l ? Math.max(0, d.win.offsetHeight - x - 8 - (g.bottom + x * h - i) / h) + "px" : ""));
}
function O(d, f) {
  if ((window.clearInterval(d.timer), (d.timer = 0), !f)) return;
  let g = () => {
    (k(d), d.draw());
    let h = Date.now();
    h - I >= M / 3 && ((I = h), d.bus.emit("watch:ask-counts"));
  };
  (g(), d.win || window.setTimeout(() => k(d), 700), (d.timer = window.setInterval(g, M)));
}
var S =
    typeof IntersectionObserver == "function"
      ? new IntersectionObserver((d) => {
          for (let f of d) {
            let g = $.get(f.target);
            g && O(g, f.isIntersecting);
          }
        })
      : null,
  $ = new Map();
function G(d) {
  let i = (B, D, F) => {
      let J = document.createElement(B);
      return ((J.className = D), F && (J.textContent = F), J);
    },
    j = i("button", "wt-tab " + (d.mobile ? "is-m is-m-" + d.mobile : "is-pc"));
  ((j.type = "button"),
    d.kind() === 3
      ? (j.dataset.ctAn = "tyvo.xemtran")
      : d.kind() === 4 && (j.dataset.ctAn = "xem.congthanh"));
  let l = i("u", "", "0"),
    r = i("span", "wt-on");
  r.append(i("em", "wt-dot"), l, "\x20" + c.countLabel);
  let v = i("i", "");
  v.append(r, i("span", "wt-offt", c.tabNone));
  let w = i("span", "wt-tx");
  w.append(i("b", "", c.open), v);
  let y = i("span", "wt-in");
  y.append(i("span", "wt-ic"), w, i("span", "wt-ch", "»"));
  let z = i("span", "wt-ring");
  (z.append(y), j.append(z), j.addEventListener("click", () => d.onBam()));
  let A = {
    el: j,
    win: d.win,
    bus: d.bus,
    timer: 0,
    draw() {
      let B = C[d.kind()] || 0;
      (j.classList.toggle("is-off", B <= 0),
        (l.textContent = String(B)),
        j.setAttribute(
          "aria-label",
          B > 0 ? c.open + ":\x20" + c.count(B) : c.open + ":\x20" + c.tabNone,
        ));
    },
  };
  if (
    (A.draw(),
    d.bus &&
      (E.add(A),
      d.bus.on("watch:counts", (B) => {
        (Object.assign(C, B), A.draw());
      }),
      S && ($.set(j, A), S.observe(j)),
      !L))
  ) {
    L = !0;
    let B = () => window.requestAnimationFrame(() => E.forEach(k));
    (document.addEventListener("pointerup", B, !0), window.addEventListener("resize", B));
  }
  return A;
}
export { G as a };
