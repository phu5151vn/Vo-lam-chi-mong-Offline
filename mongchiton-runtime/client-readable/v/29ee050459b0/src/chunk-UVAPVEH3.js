import { n as e } from "./chunk-2RNPHYRH.js";
import { a as f, b as h } from "./chunk-ASOPM3FN.js";
import { a as i, b as j, c as o } from "./chunk-TALRHGFH.js";
import { i as r, l as s } from "./chunk-YHLXW6RY.js";
var S = Object.freeze({
    white: "#ffffff",
    orange: "#ff9912",
    green: "#00ff00",
    red: "#ff0000",
    yellow: "#ffff00",
    blue: "#1e90ff",
    purple: "#9933fa",
  }),
  q = /^#[0-9a-f]{6}$/i,
  y = {};
function T(t) {
  y = t || {};
}
function B(D, E = []) {
  let F = y[D];
  if (typeof F != "string") return "";
  for (let G = 0; G < E.length; G++) F = F.replace("$" + G, String(E[G]));
  return F;
}
function L(D) {
  let E = [],
    F = [],
    G = /<\s*(\/?)\s*([a-zA-Z]+)([^>]*)>/g,
    H = String(D || "").replace(/\\n/g, "\x0a"),
    I = 0,
    J = (K) => {
      K !== "" && E.push({ text: K, color: F.length > 0 ? F[F.length - 1] : "" });
    };
  for (let K = G.exec(H); K !== null; K = G.exec(H)) {
    (J(H.slice(I, K.index)), (I = K.index + K[0].length));
    let N = K[2].toLowerCase();
    if (N === "br") J("\x0a");
    else {
      if (N === "font") {
        if (K[1] === "/") F.pop();
        else {
          let O = /color\s*=\s*["']?\s*(#[0-9a-fA-F]{6})/i.exec(K[3]);
          F.push(O ? O[1].toLowerCase() : F.length > 0 ? F[F.length - 1] : "");
        }
      }
    }
  }
  return (J(H.slice(I)), E);
}
function b(D, E) {
  D.textContent = "";
  for (let F of L(E)) {
    let G = i("span", "", F.text);
    (F.color && q.test(F.color) && (G.style.color = F.color), D.appendChild(G));
  }
}
function k(D, E) {
  let F = i("div", "eq-rich " + D);
  return (b(F, E), F);
}
var v = class {
    constructor(D, E) {
      ((this.items = E),
        (this.view = f("eq-face " + D)),
        (this.root = this.view.root),
        (this.def = void 0),
        (this.inst = null),
        this.root.addEventListener("pointerenter", (F) => {
          this.def &&
            E.tooltip.show(this.def.id, () => this.describe(), F.clientX, F.clientY, {
              anchor: this.root,
            });
        }),
        this.root.addEventListener("pointermove", (F) => E.tooltip.move(F.clientX, F.clientY)),
        this.root.addEventListener("pointerleave", () => E.tooltip.hide()));
    }
    ["describe"]() {
      let D = this.items.store;
      if (!this.def) return null;
      let E = this.inst && this.inst.stars ? this.inst : null;
      return e(this.def, E, {
        level: D.level,
        sex: D.sex,
        party: D.party,
        desc: D.desc(this.def.id),
        where: "bag",
        nameOf: (F) => D.nameOf(F),
        iconOf: (F) => D.iconOf(F),
      });
    }
    ["set"](D, E, F = !1) {
      ((this.def = D),
        (this.inst = E),
        h(this.view, D, E),
        (this.root.draggable = !1),
        this.root.classList.toggle("eq-grey", !!D && F));
    }
    ["setMaterial"](D, E = 1) {
      let F = this.items.store,
        G = F.def(D),
        H = F.countOf(D);
      this.set(G, G ? { count: H, quality: 1, bind: !1 } : null, H < E);
    }
  },
  w = class {
    constructor(D, E) {
      ((this.on = !1),
        (this.root = j("eq-check " + D, "", "", () => {
          (this.set(!this.on), E(this.on));
        })));
    }
    ["set"](t) {
      ((this.on = !!t), this.root.classList.toggle("is-on", this.on));
    }
  };
function A(D, E) {
  let F = D.classList.contains("hidden");
  if (
    (D.dataset.top0 === void 0 && (D.dataset.top0 = D.style.top),
    D.classList.remove("eq-c-up"),
    (D.style.top = D.dataset.top0),
    o(D, !F),
    !F || typeof window > "u" || typeof D.getBoundingClientRect != "function")
  )
    return;
  let G = D.getBoundingClientRect();
  G.height > 0 &&
    G.bottom > window.innerHeight &&
    D.offsetHeight > 0 &&
    (D.classList.add("eq-c-up"), (D.style.top = Math.max(E.offsetTop - D.offsetHeight, 0) + "px"));
}
var C = class {
  constructor(D) {
    ((this.root = i("div", "eq-wait hidden")), (this.text = i("div", "eq-wait-text")));
    let E = i("div", "eq-wait-bar");
    ((this.clip = i("div", "eq-wait-clip")),
      this.clip.appendChild(i("div", "eq-wait-fill")),
      E.appendChild(this.clip),
      this.root.append(this.text, E),
      D.appendChild(this.root),
      (this.anim = null));
  }
  ["show"](D, E) {
    ((this.text.textContent = D),
      o(this.root, !1),
      this.stop(),
      E > 0 &&
        typeof this.clip.animate == "function" &&
        (this.anim = this.clip.animate([{ width: "0px" }, { width: "156.75px" }], {
          duration: E,
          easing: "linear",
          fill: "forwards",
        })));
  }
  ["stop"]() {
    this.anim && (this.anim.cancel(), (this.anim = null));
  }
  ["hide"]() {
    (this.stop(), o(this.root, !0));
  }
};
function M(t) {
  return String(Math.floor(t)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}
function X() {
  let t = i("div", "eq-cover hidden");
  return (t.appendChild(i("div", "eq-cover-icon")), t);
}
function z(t, D) {
  (o(t, D), D ? s(t.firstChild) : r(t.firstChild));
}
export {
  S as a,
  T as b,
  B as c,
  L as d,
  b as e,
  k as f,
  v as g,
  w as h,
  A as i,
  C as j,
  M as k,
  X as l,
  z as m,
};
