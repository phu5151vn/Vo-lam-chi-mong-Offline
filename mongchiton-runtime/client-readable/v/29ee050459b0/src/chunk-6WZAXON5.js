import { m as e } from "./chunk-YHLXW6RY.js";
import { f as i } from "./chunk-QFW2SN56.js";
import { i as m, u as n } from "./chunk-ENOQP7AN.js";
import { j as o, k as p, o as r, s, t } from "./chunk-CHBC6OTK.js";
import { x as u } from "./chunk-DUIZS5LM.js";
var v = Object.freeze({
    lockBg: [o.UI, "ui.kongminglock.ui"],
    lockPrize: [o.UI, "ui.jiemiJiangpin.txt"],
    lockTreasure: [o.UI, "ui.mizangZhenpin.txt"],
    lockRare: [o.UI, "ui.huoyueZhenpin.txt"],
    squirrelBg: [o.UI, "ui.squirrel.ui"],
    squirrel: [o.UI, "ui.squirrel"],
    pineBlue: [o.UI, "ui.squirrel.pinecone.blue.up"],
    pineGreen: [o.UI, "ui.squirrel.pinecone.green.up"],
    pinePurple: [o.UI, "ui.squirrel.pinecone.purple.up"],
    pineGold: [o.UI, "ui.squirrel.pinecone.gold"],
    barBg: [o.UI, "ui.kungfu.exp.bg"],
    barGreen: [o.UI, "ui.main.color.green"],
    barRed: [o.UI, "ui.main.color.red"],
    slot: [o.UI, "ui.tiem.slot"],
    hot: [o.UI, "ui.squirrel.nonsuch"],
    giftMask: [o.UI, "ui.item.gift.mask"],
    packBg: [o.UI, "ui.aojianyouli.ui"],
    copper: [o.UI, "ui.ico.money.copper"],
    locked: [o.UI, "ui.ico.money.silver"],
    hammerBg: [o.UI, "ui.qianchuibailian.ui"],
  }),
  g = Object.freeze({
    title: "title",
    canvas: "canvas",
    canvasBtn: "canvas_btn",
    close: "closeButton",
    second: "secondButton",
    check: "checkBox",
    tip: "backGroud",
    box: "box",
    list: "list",
    drop: "bottomButton",
    pineBlue: "pinecone_blue",
    pineGreen: "pinecone_green",
    pinePurple: "pinecone_purple",
    forge: "qianchuibailian_xuliBtn",
    lead: "menuBg",
    alert: "alert",
    button: "button",
  }),
  H = Object.freeze({
    dig: { file: "res/data/mc/wabao.swf", frames: 30, w: 224, h: 189 },
    hammer: { file: "res/data/mc/qianchuibailian/qichui.swf", frames: 29, w: 175, h: 185 },
  }),
  S = 30,
  T = u("/res/data/ico_jpg/icon_"),
  $ = /^#[0-9a-f]{6}$/i,
  q = 34;
function l(D, F = "", J = "") {
  let K = document.createElement(D);
  return (F && (K.className = F), J !== "" && (K.textContent = J), K);
}
function tt(D, F, J, K, Q) {
  return (
    (D.style.left = F + "px"),
    (D.style.top = J + "px"),
    K !== void 0 && (D.style.width = K + "px"),
    Q !== void 0 && (D.style.height = Q + "px"),
    D
  );
}
var et = 2500;
function h(D, F) {
  D.classList.toggle("hidden", !!F);
}
function it(D, F) {
  D.disabled = !F;
}
function nt(D, F = []) {
  let J = String(D || "");
  return (
    F.forEach((K, Q) => {
      J = J.replace("$" + Q, () => String(K));
    }),
    J
  );
}
function j(D) {
  let F = [],
    J = [],
    K = /<\s*(\/?)\s*([a-zA-Z]+)([^>]*)>/g,
    Q = 0,
    V = (Y) => {
      if (Y !== "") {
        let Z = Y.replace(/&nbsp;/g, "\x20")
          .replace(/&lt;/g, "<")
          .replace(/&gt;/g, ">")
          .replace(/&amp;/g, "&");
        F.push({ text: Z, color: J.length > 0 ? J[J.length - 1] : null });
      }
    },
    W = String(D || "");
  for (let Y = K.exec(W); Y !== null; Y = K.exec(W)) {
    (V(W.slice(Q, Y.index)), (Q = Y.index + Y[0].length));
    let Z = Y[2].toLowerCase();
    if (Z === "br") V("\x0a");
    else {
      if (Z === "font") {
        if (Y[1] === "/") J.pop();
        else {
          let a0 = /color\s*=\s*["']?\s*([^"'\s>]+)/i.exec(Y[3]),
            a1 = J.length > 0 ? J[J.length - 1] : null,
            a2 = a0 ? (a0[1].startsWith("#") ? a0[1] : "#" + a0[1]) : "";
          J.push($.test(a2) ? a2.toLowerCase() : a1);
        }
      }
    }
  }
  return (V(W.slice(Q)), F);
}
function R(D, F) {
  D.textContent = "";
  for (let J of j(F)) {
    let K = document.createElement("span");
    ((K.textContent = J.text), J.color && (K.style.color = J.color), D.appendChild(K));
  }
  return D;
}
function I(D, F) {
  return (F.then((J) => D.classList.toggle("has-art", J)), D);
}
function X(D, F, J, K) {
  let Q = l("button", "tg-btn " + D, F);
  return (
    (Q.type = "button"),
    Q.addEventListener("click", () => {
      (Q.blur(), Q.disabled || K());
    }),
    I(Q, s(Q, J))
  );
}
function st(D, F, J, K) {
  let Q = X("tg-icon-btn " + D, J, F, K);
  return (Q.setAttribute("aria-label", J), Q);
}
function C(D, F, J) {
  let [K, Q] = v[F];
  return I(D, r(D, K, Q, J));
}
function y(D, F, J) {
  return I(D, t(D, F, J));
}
var f = null;
function A(D) {
  return (f || ((f = y(l("div", "tg-tip hidden"), g.tip, { mode: "slice" })), D.appendChild(f)), f);
}
function P() {
  f && h(f, !0);
}
function ot(D, F, J, K = {}) {
  let Q = K.dx === void 0 ? 4 : K.dx,
    V = K.dy === void 0 ? 4 : K.dy,
    W = (Y) => {
      let Z = A(D);
      ((Z.style.left = Y.clientX + Q + "px"), (Z.style.top = Y.clientY + V + "px"), n(Z));
    };
  (F.addEventListener("pointerenter", (Y) => {
    let Z = A(D);
    (R(Z, typeof J == "function" ? J() : J), h(Z, !1), W(Y));
  }),
    F.addEventListener("pointermove", W),
    F.addEventListener("pointerleave", P));
}
var k = new Map();
function G(D, F) {
  let J = (Y) => {
      Y && ((D.style.backgroundImage = 'url("' + F + "\x22)"), D.classList.add("has-icon"));
    },
    K = k.get(F);
  if (K === !0 || K === !1) {
    J(K);
    return;
  }
  if (Array.isArray(K)) {
    K.push(J);
    return;
  }
  if (typeof Image > "u") {
    J(!0);
    return;
  }
  let Q = [J];
  k.set(F, Q);
  let V = new Image(),
    W = (Y) => {
      k.set(F, Y);
      for (let Z of Q) Z(Y);
    };
  ((V.onload = () => W(!0)), (V.onerror = () => W(!1)), (V.src = F));
}
function rt(D, F = {}) {
  let J = l("div", "tg-abs tg-face");
  if (
    (J.append(l("span", "tg-face-name", D ? D.name : "")),
    D && D.icon > 0 && G(J, "" + T + D.icon + ".jpg"),
    F.quality >= 2 && F.quality <= 6)
  ) {
    let Q = l("div", "tg-face-light tg-q" + F.quality);
    (J.append(Q), e(Q, F.quality));
  }
  (F.count && J.append(l("span", "tg-face-count", String(F.count))),
    F.hot && J.append(C(l("div", "tg-face-hot"), "hot")));
  let K = null;
  return (
    (J.select = (V) => {
      (V && !K && (K = C(l("div", "tg-face-mask"), "giftMask")),
        K && (V ? J.append(K) : K.remove()),
        J.classList.toggle("is-selected", !!V));
    }),
    J
  );
}
function at(D, F, J, K) {
  (D.addEventListener("pointerenter", (Q) => {
    let V = F();
    V && V.tooltip && V.tooltip.show(J, K, Q.clientX, Q.clientY, { anchor: D });
  }),
    D.addEventListener("pointermove", (Q) => {
      let V = F();
      V && V.tooltip && V.tooltip.move(Q.clientX, Q.clientY);
    }),
    D.addEventListener("pointerleave", () => {
      let Q = F();
      Q && Q.tooltip && Q.tooltip.hide();
    }));
}
function ct(D) {
  let F = l("button", "tg-abs tg-check");
  ((F.type = "button"), F.setAttribute("role", "checkbox"));
  let J = {
    node: F,
    checked: !1,
    set(K) {
      ((J.checked = !!K),
        F.classList.toggle("is-checked", J.checked),
        F.setAttribute("aria-checked", J.checked ? "true" : "false"));
    },
  };
  return (
    F.addEventListener("click", () => {
      (F.blur(), J.set(!J.checked), D(J.checked));
    }),
    J.set(!1),
    J
  );
}
function lt(D, F, J, K = {}) {
  let Q = l("div", "tg-abs tg-bar");
  ((Q.style.width = F + "px"), (Q.style.height = J + "px"));
  let V = l("div", "tg-bar-fill"),
    [W, Y] = v[D];
  V.style.backgroundImage = 'url("' + p(W, Y) + "\x22)";
  let Z = l("div", "t-bar-num tg-bar-num");
  return (
    h(Z, !K.number),
    Q.append(V, Z),
    {
      node: Q,
      set(a0, a1) {
        let a2 = a1 > 0 ? Math.max(0, Math.min(a0, a1)) : 0;
        ((V.style.width = (a1 > 0 ? (a2 / a1) * F : 0) + "px"),
          (Z.textContent = K.percent
            ? (a1 > 0 ? Math.trunc((a0 / a1) * 100) : 0) + "%"
            : a0 + "/" + a1));
      },
    }
  );
}
var z = 60000,
  M = class {
    constructor(D, F) {
      ((this.movie = F),
        (this.node = l("img", "tg-abs tg-movie " + D)),
        (this.node.alt = ""),
        (this.node.draggable = !1),
        (this.node.width = F.w),
        (this.node.height = F.h),
        (this.brokenUntil = 0),
        this.node.addEventListener("error", () => {
          ((this.brokenUntil = Date.now() + z), this.stop(), h(this.node, !0));
        }),
        (this.timer = 0),
        (this.frame = 1));
    }
    ["isBroken"]() {
      return Date.now() < this.brokenUntil;
    }
    ["url"](D) {
      return p(this.movie.file, 0, { frame: D });
    }
    ["show"](D = 1) {
      if ((this.stop(), this.isBroken())) {
        h(this.node, !0);
        return;
      }
      ((this.frame = D), h(this.node, !1), (this.node.src = this.url(D)));
    }
    ["play"](D) {
      if ((this.stop(), this.isBroken())) {
        (h(this.node, !0), D && D());
        return;
      }
      ((this.frame = 1),
        h(this.node, !1),
        (this.node.src = this.url(1)),
        (this.timer = setInterval(
          () => {
            if ((this.frame++, this.frame > this.movie.frames)) {
              (this.stop(), D && D());
              return;
            }
            this.node.src = this.url(this.frame);
          },
          Math.round(1000 / S),
        )));
    }
    ["stop"]() {
      this.timer && (clearInterval(this.timer), (this.timer = 0));
    }
    ["hide"]() {
      (this.stop(), h(this.node, !0));
    }
  };
function pt(D, F) {
  return {
    close: i({
      root: D,
      cls: "tg-alert",
      text: R(l("div", "tg-alert-rich"), F.text),
      buttons: F.buttons,
    }).close,
  };
}
var N = class {
  constructor(D, F) {
    ((this.opts = F),
      (this.visible = !1),
      (this.root = l("div", "tg-window hidden " + (F.className || ""))));
    let J = this.root.style;
    ((J.width = F.width + "px"),
      (J.height = F.height + "px"),
      (this.bar = y(l("div", "tg-title"), g.title, { mode: "slice" })),
      (this.titleText = l("span", "t-title tg-title-text", F.title)),
      this.bar.append(this.titleText),
      this.bar.append(X("tg-close", "Đóng", g.close, () => this.close())),
      (this.canvas = y(l("div", "tg-canvas"), F.canvas || g.canvas, { mode: "slice" })),
      (this.canvas.style.top = q - 1 + "px"),
      (this.canvas.style.height = F.height - q + 1 + "px"),
      this.root.append(this.canvas, this.bar),
      D.append(this.root),
      this.root.addEventListener("pointerdown", () => m(this.root)),
      F.drag !== !1 && this.enableDrag());
  }
  ["setTitle"](D) {
    this.titleText.textContent = D;
  }
  ["open"]() {
    (this.visible ||
      ((this.visible = !0),
      this.root.classList.remove("hidden"),
      this.opts.onOpen && this.opts.onOpen()),
      m(this.root));
  }
  ["close"]() {
    this.visible &&
      ((this.visible = !1),
      this.root.classList.add("hidden"),
      P(),
      this.opts.onClose && this.opts.onClose());
  }
  ["enableDrag"]() {
    let D = !1,
      F = 0,
      J = 0;
    (this.bar.classList.add("is-drag"),
      this.bar.addEventListener("pointerdown", (Q) => {
        if (
          Q.button !== 0 ||
          (Q.target && Q.target.tagName === "BUTTON") ||
          (this.opts.canDrag && !this.opts.canDrag())
        )
          return;
        this.opts.onDragStart && this.opts.onDragStart();
        let V = this.root.getBoundingClientRect();
        ((D = !0),
          (F = Q.clientX - V.left),
          (J = Q.clientY - V.top),
          this.bar.setPointerCapture(Q.pointerId));
      }),
      this.bar.addEventListener("pointermove", (Q) => {
        if (!D) return;
        let V = this.root.style;
        ((V.left = Math.max(0, Q.clientX - F) + "px"), (V.top = Math.max(0, Q.clientY - J) + "px"));
      }));
    let K = (Q) => {
      D && ((D = !1), this.bar.releasePointerCapture(Q.pointerId));
    };
    (this.bar.addEventListener("pointerup", K), this.bar.addEventListener("pointercancel", K));
  }
};
export {
  g as a,
  H as b,
  l as c,
  tt as d,
  et as e,
  h as f,
  it as g,
  nt as h,
  R as i,
  X as j,
  st as k,
  C as l,
  y as m,
  ot as n,
  rt as o,
  at as p,
  ct as q,
  lt as r,
  M as s,
  pt as t,
  N as u,
};
