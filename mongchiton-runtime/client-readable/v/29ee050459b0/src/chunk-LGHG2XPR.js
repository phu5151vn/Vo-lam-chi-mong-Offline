import { i as e, l as h } from "./chunk-YHLXW6RY.js";
import { f as i } from "./chunk-QFW2SN56.js";
import { i as j } from "./chunk-ENOQP7AN.js";
import { j as n, k as o, o as r, s, t } from "./chunk-CHBC6OTK.js";
import { x as z } from "./chunk-DUIZS5LM.js";
var m = Object.freeze({
    refineBg: [n.UI, "ui.amulet.sarira.refine.ui"],
    resetBg: [n.UI, "ui.amulet.kungfu.reset.ui"],
    inlayBg: [n.UI, "ui.amulet.sarira.option.ui"],
    thanLongBg: [n.UI, "ui.amulet.shenlong.ui"],
    textPearl: [n.UI, "ui.amulet.text.julingzhu"],
    textRefine: [n.UI, "ui.amulet.text.jinglianshi"],
    textLuck: [n.UI, "ui.amulet.text.luckstone"],
    slot: [n.UI, "ui.tiem.slot"],
    checkOn: [n.SKIN, "ui.checkBox.select"],
    checkOff: [n.SKIN, "ui.checkBox.unSelect"],
    bar: [n.UI, "ui.loadingbar.small"],
  }),
  p = Object.freeze({
    title: "title",
    canvasBtn: "canvas_btn",
    secondTitle: "sceond_title",
    secondCanvas: "second_canvas",
    close: "closeButton",
    second: "secondButton",
    small: "smallButton",
    tab: "tabBarButton",
    alert: "alert",
    button: "button",
    drop: "bottomButton",
    list: "backGroud",
  }),
  k = z("/res/data/ico_jpg/icon_"),
  _ = /^#[0-9a-f]{6}$/i;
function l(D, K = "", P = "") {
  let S = document.createElement(D);
  return (K && (S.className = K), P !== "" && (S.textContent = P), S);
}
function A(D, K, P, S, V) {
  return (
    (D.style.left = K + "px"),
    (D.style.top = P + "px"),
    S !== void 0 && (D.style.width = S + "px"),
    V !== void 0 && (D.style.height = V + "px"),
    D
  );
}
function F(D, K) {
  return ((D.textContent = ""), D.append(...K), D);
}
function G(D, K) {
  D.classList.toggle("hidden", K);
}
function H(D, K = []) {
  let P = String(D || "");
  return (
    K.forEach((S, V) => {
      P = P.replace("$" + V, () => String(S));
    }),
    P
  );
}
function O(D) {
  let K = [],
    P = [],
    V = /<\s*(\/?)\s*([a-zA-Z]+)([^>]*)>/g,
    W = 0,
    X = (a0) => {
      if (a0 !== "") {
        let a1 = a0
          .replace(/&nbsp;/g, "\x20")
          .replace(/&lt;/g, "<")
          .replace(/&gt;/g, ">")
          .replace(/&amp;/g, "&");
        K.push({ text: a1, color: P.length > 0 ? P[P.length - 1] : null });
      }
    },
    Y = String(D || "");
  for (let a0 = V.exec(Y); a0 !== null; a0 = V.exec(Y)) {
    (X(Y.slice(W, a0.index)), (W = a0.index + a0[0].length));
    let a1 = a0[2].toLowerCase();
    if (a1 === "br") X("\x0a");
    else {
      if (a1 === "font") {
        if (a0[1] === "/") P.pop();
        else {
          let a2 = /color\s*=\s*["']?\s*([^"'\s>]+)/i.exec(a0[3]),
            a3 = P.length > 0 ? P[P.length - 1] : null;
          P.push(a2 && _.test(a2[1]) ? a2[1].toLowerCase() : a3);
        }
      }
    }
  }
  return (X(Y.slice(W).replace(/<[^>]*$/, "")), K);
}
function U(D, K) {
  D.textContent = "";
  for (let P of O(K)) {
    let S = document.createElement("span");
    ((S.textContent = P.text), P.color && (S.style.color = P.color), D.appendChild(S));
  }
  return D;
}
function Z(D, K, P, S, V) {
  return A(U(l("div", "am-abs " + D), K), P, S, V);
}
function g(D, K) {
  return (K.then((P) => D.classList.toggle("has-art", P)), D);
}
function N(D, K, P, S) {
  let V = l("button", "am-btn " + D, K);
  return (
    (V.type = "button"),
    V.addEventListener("click", () => {
      (V.blur(), V.disabled || S());
    }),
    g(V, s(V, P))
  );
}
function q(D, K, P) {
  let [S, V] = m[K];
  return g(D, r(D, S, V, P));
}
function B(D, K, P) {
  return g(D, t(D, K, P));
}
var x = new Map();
function $(D, K) {
  let P = (Y) => {
      Y && ((D.style.backgroundImage = 'url("' + K + "\x22)"), D.classList.add("has-icon"));
    },
    S = x.get(K);
  if (S === !0 || S === !1) {
    P(S);
    return;
  }
  if (Array.isArray(S)) {
    S.push(P);
    return;
  }
  let V = [P];
  x.set(K, V);
  let W = new Image(),
    X = (Y) => {
      x.set(K, Y);
      for (let a0 of V) a0(Y);
    };
  ((W.onload = () => X(!0)), (W.onerror = () => X(!1)), (W.src = K));
}
function J(D, K = {}) {
  let P = l("div", "am-abs am-face" + (K.gray ? " am-gray" : ""));
  return (
    D &&
      (P.append(l("span", "am-face-name", D.name)),
      D.icon > 0 && $(P, "" + k + D.icon + ".jpg"),
      K.count !== void 0 && P.append(l("span", "am-face-count", String(K.count)))),
    P
  );
}
var R = {
    panel_btn: { title: p.title, body: p.canvasBtn, head: 34, textY: 7 },
    sceondPanel: { title: p.secondTitle, body: p.secondCanvas, head: 25, textY: 2 },
  },
  E = class {
    constructor(D, K) {
      ((this.opts = K), (this.visible = !1));
      let P = R[K.kind];
      this.root = l("div", "am-window " + K.className + " hidden");
      let S = this.root.style;
      ((S.width = K.width + "px"),
        (S.height = K.height + "px"),
        (S.marginLeft = -Math.round(K.width / 2) + "px"),
        (S.marginTop = -Math.round(K.height / 2) + "px"),
        (this.bar = B(l("div", "am-title"), P.title, { mode: "slice" })),
        (this.bar.style.height = P.head + "px"),
        (this.titleText = l("span", "t-title am-title-text", K.title)),
        (this.titleText.style.top = P.textY + 2 + "px"),
        this.bar.append(this.titleText));
      let V = Math.floor((P.head - 18) / 2),
        W = N("am-close", "Đóng", p.close, () => this.close());
      ((W.style.top = V + "px"),
        (W.style.right = V + "px"),
        this.bar.append(W),
        (this.canvas = B(l("div", "am-canvas"), P.body, { mode: "slice" })),
        (this.canvas.style.top = P.head - 1 + "px"),
        (this.canvas.style.height = K.height - P.head + 1 + "px"),
        this.root.append(this.canvas, this.bar),
        D.append(this.root),
        this.root.addEventListener("pointerdown", () => j(this.root)),
        this.enableDrag());
    }
    ["setTitle"](D) {
      this.titleText.textContent = D;
    }
    ["open"]() {
      (this.visible ||
        ((this.visible = !0),
        this.root.classList.remove("hidden"),
        this.opts.onOpen && this.opts.onOpen()),
        j(this.root));
    }
    ["close"]() {
      this.visible &&
        ((this.visible = !1),
        this.root.classList.add("hidden"),
        this.opts.onClose && this.opts.onClose());
    }
    ["enableDrag"]() {
      let D = !1,
        K = 0,
        P = 0;
      (this.bar.addEventListener("pointerdown", (V) => {
        if (V.button !== 0 || (V.target && V.target.tagName === "BUTTON")) return;
        let W = this.root.getBoundingClientRect();
        ((D = !0),
          (K = V.clientX - W.left),
          (P = V.clientY - W.top),
          this.bar.setPointerCapture(V.pointerId));
      }),
        this.bar.addEventListener("pointermove", (V) => {
          if (!D) return;
          let W = this.root.style;
          ((W.marginLeft = "0"),
            (W.marginTop = "0"),
            (W.left = Math.max(0, V.clientX - K) + "px"),
            (W.top = Math.max(0, V.clientY - P) + "px"));
        }));
      let S = (V) => {
        D && ((D = !1), this.bar.releasePointerCapture(V.pointerId));
      };
      (this.bar.addEventListener("pointerup", S), this.bar.addEventListener("pointercancel", S));
    }
  };
function Q(D, K) {
  return {
    close: i({
      root: D,
      cls: "am-alert",
      title: K.title,
      text: U(l("div", "am-alert-rich"), K.text),
      buttons: K.buttons,
    }).close,
  };
}
var w = class {
    constructor(D) {
      ((this.root = l("div", "am-buffer hidden")),
        (this.icon = l("div", "am-buffer-icon")),
        this.root.append(this.icon),
        D.append(this.root));
    }
    ["show"]() {
      (this.root.classList.remove("hidden"), e(this.icon));
    }
    ["hide"]() {
      (this.root.classList.add("hidden"), h(this.icon));
    }
  },
  M = class {
    constructor(D) {
      ((this.root = l("div", "am-bar hidden")),
        (this.text = l("div", "am-bar-text")),
        (this.img = l("div", "am-bar-img")),
        this.root.append(this.text, this.img),
        D.append(this.root),
        (this.timer = 0));
    }
    ["show"](D, K) {
      this.hide();
      let P = Math.max(1, Math.floor(K / 500)),
        S = 0,
        [V, W] = m.bar;
      ((this.text.textContent = D),
        (this.img.style.backgroundImage = 'url("' + o(V, W, { frame: 1 }) + "\x22)"),
        this.root.classList.remove("hidden"),
        (this.timer = setInterval(() => {
          S++;
          let X = Math.ceil((100 / P) * S);
          X >= 100
            ? this.hide()
            : (this.img.style.backgroundImage = 'url("' + o(V, W, { frame: X }) + "\x22)");
        }, 500)));
    }
    ["hide"]() {
      (this.timer !== 0 && (clearInterval(this.timer), (this.timer = 0)),
        this.root.classList.add("hidden"));
    }
  };
export {
  p as a,
  l as b,
  A as c,
  F as d,
  G as e,
  H as f,
  U as g,
  Z as h,
  N as i,
  q as j,
  B as k,
  J as l,
  E as m,
  Q as n,
  w as o,
  M as p,
};
