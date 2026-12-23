import { f as e } from "./chunk-QFW2SN56.js";
import { i as h, u as i } from "./chunk-ENOQP7AN.js";
import { j, o as k, s as l, t as n } from "./chunk-CHBC6OTK.js";
import { x as o } from "./chunk-DUIZS5LM.js";
var O = Object.freeze({
    bg: [j.UI, "ui.curio.collect.ui"],
    text1: [j.UI, "ui.curio.collect.text.1"],
    text2: [j.UI, "ui.curio.collect.text.2"],
    barBg: [j.UI, "ui.char.attribute.accomplishment.colorBar.bg"],
    barFill: [j.UI, "ui.main.color.green"],
    open: [j.SKIN, "ui.button.sub.up"],
    closed: [j.SKIN, "ui.button.sum.up"],
  }),
  u = Object.freeze({
    title: "title",
    canvas: "canvas",
    close: "closeButton",
    small: "smallButton",
    alert: "alert",
    button: "button",
    tip: "toolTip",
  }),
  S = o("/res/data/ico_jpg/icon_"),
  A = /^#[0-9a-f]{6}$/i,
  v = 34;
function a(r, s = "", B = "") {
  let H = document.createElement(r);
  return (s && (H.className = s), B !== "" && (H.textContent = B), H);
}
function D(r, s, B, H, J) {
  return (
    (r.style.left = s + "px"),
    (r.style.top = B + "px"),
    H !== void 0 && (r.style.width = H + "px"),
    J !== void 0 && (r.style.height = J + "px"),
    r
  );
}
function F(r, s) {
  return ((r.textContent = ""), r.append(...s), r);
}
function Y(r, s = []) {
  let B = String(r || "");
  return (
    s.forEach((H, J) => {
      B = B.replace("$" + J, () => String(H));
    }),
    B
  );
}
function U(B) {
  let H = [],
    J = [],
    P = /<\s*(\/?)\s*([a-zA-Z]+)([^>]*)>/g,
    R = 0,
    V = (Z) => {
      if (Z !== "") {
        let a0 = Z.replace(/&nbsp;/g, "\x20")
          .replace(/&lt;/g, "<")
          .replace(/&gt;/g, ">")
          .replace(/&amp;/g, "&");
        H.push({ text: a0, color: J.length > 0 ? J[J.length - 1] : null });
      }
    },
    X = String(B || "");
  for (let Z = P.exec(X); Z !== null; Z = P.exec(X)) {
    (V(X.slice(R, Z.index)), (R = Z.index + Z[0].length));
    let a0 = Z[2].toLowerCase();
    if (a0 === "br") V("\x0a");
    else {
      if (a0 === "font") {
        if (Z[1] === "/") J.pop();
        else {
          let a1 = /color\s*=\s*["']?\s*([^"'\s>]+)/i.exec(Z[3]),
            a2 = J.length > 0 ? J[J.length - 1] : null;
          J.push(a1 && A.test(a1[1]) ? a1[1].toLowerCase() : a2);
        }
      }
    }
  }
  return (V(X.slice(R).replace(/<[^>]*$/, "")), H);
}
function T(r, s) {
  r.textContent = "";
  for (let B of U(s)) {
    let H = document.createElement("span");
    ((H.textContent = B.text), B.color && (H.style.color = B.color), r.appendChild(H));
  }
  return r;
}
function m(r, s) {
  return (s.then((B) => r.classList.toggle("has-art", B)), r);
}
function M(r, s, B, H) {
  let J = a("button", "sj-btn " + r, s);
  return (
    (J.type = "button"),
    J.addEventListener("click", () => {
      (J.blur(), J.disabled || H());
    }),
    m(J, l(J, B))
  );
}
function K(r, s, B) {
  let [H, J] = O[s];
  return m(r, k(r, H, J, B));
}
function g(r, s, B) {
  return m(r, n(r, s, B));
}
var x = new Map();
function N(B, H) {
  let J = (Z) => {
      Z && ((B.style.backgroundImage = 'url("' + H + "\x22)"), B.classList.add("has-icon"));
    },
    P = x.get(H);
  if (P === !0 || P === !1) {
    J(P);
    return;
  }
  if (Array.isArray(P)) {
    P.push(J);
    return;
  }
  let R = [J];
  x.set(H, R);
  let V = new Image(),
    X = (Z) => {
      x.set(H, Z);
      for (let a0 of R) a0(Z);
    };
  ((V.onload = () => X(!0)), (V.onerror = () => X(!1)), (V.src = H));
}
function W(r, s, B) {
  let H = a("div", "sj-abs sj-face");
  return (
    H.append(a("span", "sj-face-name", r)),
    s > 0 && N(H, "" + S + s + ".jpg"),
    H.append(a("span", "sj-face-count", String(B))),
    H
  );
}
var y = class {
  constructor(r, s) {
    ((this.opts = s), (this.visible = !1), (this.root = a("div", "sj-window hidden")));
    let t = this.root.style;
    ((t.width = s.width + "px"),
      (t.height = s.height + "px"),
      (t.marginLeft = -Math.round(s.width / 2) + "px"),
      (t.marginTop = -Math.round(s.height / 2) + "px"),
      (this.bar = g(a("div", "sj-title"), u.title, { mode: "slice" })),
      this.bar.append(a("span", "t-title sj-title-text", s.title)),
      this.bar.append(M("sj-close", "Đóng", u.close, () => this.close())),
      (this.canvas = g(a("div", "sj-canvas"), u.canvas, { mode: "slice" })),
      (this.canvas.style.top = v - 1 + "px"),
      (this.canvas.style.height = s.height - v + 1 + "px"),
      this.root.append(this.canvas, this.bar),
      r.append(this.root),
      this.root.addEventListener("pointerdown", () => h(this.root)),
      this.enableDrag());
  }
  ["open"]() {
    (this.visible ||
      ((this.visible = !0),
      this.root.classList.remove("hidden"),
      this.opts.onOpen && this.opts.onOpen()),
      h(this.root));
  }
  ["close"]() {
    this.visible &&
      ((this.visible = !1),
      this.root.classList.add("hidden"),
      this.opts.onClose && this.opts.onClose());
  }
  ["enableDrag"]() {
    let r = !1,
      s = 0,
      t = 0;
    (this.bar.addEventListener("pointerdown", (H) => {
      if (H.button !== 0 || (H.target && H.target.tagName === "BUTTON")) return;
      let J = this.root.getBoundingClientRect();
      ((r = !0),
        (s = H.clientX - J.left),
        (t = H.clientY - J.top),
        this.bar.setPointerCapture(H.pointerId));
    }),
      this.bar.addEventListener("pointermove", (H) => {
        if (!r) return;
        let J = this.root.style;
        ((J.marginLeft = "0"),
          (J.marginTop = "0"),
          (J.left = Math.max(0, H.clientX - s) + "px"),
          (J.top = Math.max(0, H.clientY - t) + "px"));
      }));
    let B = (H) => {
      r && ((r = !1), this.bar.releasePointerCapture(H.pointerId));
    };
    (this.bar.addEventListener("pointerup", B), this.bar.addEventListener("pointercancel", B));
  }
};
function z(r, s) {
  e({
    root: r,
    cls: "sj-alert",
    text: T(a("div", "sj-alert-rich"), s),
    buttons: [{ label: "Xác nhận" }],
  });
}
function G(r) {
  let s = g(a("div", "sj-tip hidden"), u.tip, { mode: "slice" });
  r.append(s);
  let B = () => s.classList.add("hidden");
  return (H, J) => {
    let P = (R) => {
      (T(s, J), s.classList.remove("hidden"));
      let V = s.offsetWidth || 0,
        X = s.offsetHeight || 0,
        Z = typeof window < "u" ? window.innerWidth : 0,
        a0 = typeof window < "u" ? window.innerHeight : 0,
        a1 = Z > 0 && R.clientX + V + 10 > Z ? R.clientX - V : R.clientX + 10,
        a2 = a0 > 0 && R.clientY + X + 10 > a0 ? R.clientY - X : R.clientY + 10;
      ((s.style.left = Math.max(0, a1) + "px"),
        (s.style.top = Math.max(0, a2) + "px"),
        i(s, H.getBoundingClientRect()));
    };
    (H.addEventListener("pointerenter", P),
      H.addEventListener("pointermove", P),
      H.addEventListener("pointerleave", B));
  };
}
function q(B) {
  let H = new Map();
  for (let J = B.u8(); J > 0 && !B.bad; J--) {
    let P = B.i32(),
      R = { state: B.u8(), got: new Map() };
    for (let V = B.u8(); V > 0 && !B.bad; V--) {
      let X = B.i32();
      R.got.set(X, B.i32());
    }
    H.set(P, R);
  }
  return H;
}
function Q(r) {
  return { id: r.i32(), points: [r.i16(), r.i16(), r.i16(), r.i16()] };
}
export {
  u as a,
  a as b,
  D as c,
  F as d,
  Y as e,
  U as f,
  T as g,
  M as h,
  K as i,
  W as j,
  y as k,
  z as l,
  G as m,
  q as n,
  Q as o,
};
