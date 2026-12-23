import { v as e } from "./chunk-ENOQP7AN.js";
var A = "Xác nhận",
  O = "Hủy bỏ",
  s = [],
  h = !1;
function a(i, k, l) {
  let m = document.createElement(i);
  return ((m.className = k), l !== void 0 && (m.textContent = l), m);
}
function f(i, k, l) {
  return k
    ? [
        i,
        ...k
          .split("\x20")
          .filter(Boolean)
          .map((m) => m + l),
      ].join("\x20")
    : i;
}
function C(i) {
  let k = s[s.length - 1];
  if (!k || !k.keys) return;
  let l = i.code === "Enter" || i.code === "NumpadEnter" || i.key === "Enter",
    m = i.code === "Escape" || i.key === "Escape";
  (!l && !m) ||
    (i.preventDefault(),
    i.stopImmediatePropagation(),
    !i.repeat &&
      (i.key && I(i.key),
      l ? k.answer(0) : k.cancelIndex >= 0 ? k.answer(k.cancelIndex) : k.close()));
}
function I(i) {
  if (typeof window > "u" || typeof window.addEventListener != "function") return;
  let k = () => {
      typeof window.removeEventListener == "function" && window.removeEventListener("keyup", l, !0);
    },
    l = (m) => {
      m.key === i && (m.preventDefault(), m.stopImmediatePropagation(), k());
    };
  (window.addEventListener("keyup", l, !0), setTimeout(k, 2000));
}
function b() {
  for (let i of s) i.kit || e(i.node);
}
var v = null;
function P(i) {
  v = i;
}
function N() {
  return v !== null && v.dang();
}
function L(i) {
  typeof window > "u" ||
    typeof window.addEventListener != "function" ||
    (i && !h
      ? (window.addEventListener("keydown", C, !0), window.addEventListener("resize", b), (h = !0))
      : !i &&
        h &&
        typeof window.removeEventListener == "function" &&
        (window.removeEventListener("keydown", C, !0),
        window.removeEventListener("resize", b),
        (h = !1)));
}
function K(i) {
  let k = typeof document < "u" ? document.activeElement : null;
  k &&
    k !== document.body &&
    typeof k.blur == "function" &&
    !(typeof i.contains == "function" && i.contains(k)) &&
    k.blur();
}
function R(q) {
  let B = q.cls || "",
    F = q.root || document.getElementById("ui"),
    G = q.modal !== !1,
    H = q.buttons && q.buttons.length > 0 ? q.buttons : [{ label: A }],
    J = H.findIndex((W) => W.cancel);
  J < 0 && H.length > 1 && (J = H.length - 1);
  let M = N(),
    Q,
    S,
    T = null;
  if (M)
    ({ node: Q, layer: S } = v.dung({ opts: q, list: H, answer: (W) => V(W), cancelIndex: J }));
  else {
    ((Q = a("div", f("vl-alert", B, ""))),
      q.title &&
        (Q.classList.add("has-title"),
        Q.appendChild(a("div", f("vl-alert-title", B, "-title"), q.title))));
    let W = a("div", f("vl-alert-text", B, "-text")),
      X = q.text;
    if (X && typeof X == "object" && !Array.isArray(X)) W.appendChild(X);
    else {
      if (Array.isArray(X))
        for (let Y of X) {
          let Z = typeof Y == "string" ? { text: Y } : Y,
            a0 = a("div", f("vl-alert-line", B, "-line"), Z.text);
          (Z.cls && (a0.className += "\x20" + Z.cls), W.appendChild(a0));
        }
      else W.textContent = X == null ? "" : String(X);
    }
    (Q.appendChild(W),
      q.extra && Q.appendChild(q.extra),
      (T = a("div", f("vl-alert-buttons", B, "-buttons"))),
      Q.appendChild(T),
      (S = G ? a("div", f("vl-alert-veil", B, "-veil")) : Q),
      G && S.appendChild(Q));
  }
  let U = {
    node: Q,
    layer: S,
    isOpen: !0,
    kit: M,
    keys: q.keys !== !1,
    cancelIndex: J,
    close: () => V(-1),
    answer: (a1) => V(a1),
  };
  function V(a1) {
    if (!U.isOpen) return;
    ((U.isOpen = !1), S.parentNode && S.parentNode.removeChild(S));
    let a2 = s.indexOf(U);
    (a2 >= 0 && s.splice(a2, 1), s.length === 0 && L(!1));
    let a3 = a1 >= 0 ? H[a1] : null;
    (a3 && a3.run && a3.run(), q.onClose && q.onClose(a3 ? a1 : -1));
  }
  return (
    T &&
      (H.forEach((a1, a2) => {
        let a3 = a(
          "button",
          f("vl-alert-btn", B, "-btn") + (a1.cls ? "\x20" + a1.cls : ""),
          a1.label,
        );
        ((a3.type = "button"), a3.addEventListener("click", () => V(a2)), T.appendChild(a3));
      }),
      F.appendChild(S)),
    s.push(U),
    L(!0),
    K(Q),
    M || e(Q),
    U
  );
}
function z() {
  return s.length;
}
function D(i, k) {
  let l = a("div", "vl-pop-veil hidden");
  return (l.appendChild(k), i.appendChild(l), l);
}
function j(i) {
  typeof window > "u" ||
    typeof window.addEventListener != "function" ||
    window.addEventListener(
      "keydown",
      (k) => {
        let l = k.target,
          m =
            !!l &&
            (l.tagName === "INPUT" || l.tagName === "TEXTAREA" || l.isContentEditable === !0);
        i() && s.length === 0 && !m && k.stopImmediatePropagation();
      },
      !0,
    );
}
export { A as a, O as b, I as c, P as d, N as e, R as f, z as g, D as h, j as i };
