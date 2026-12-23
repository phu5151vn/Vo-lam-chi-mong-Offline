import { a as e, b } from "./chunk-XMENDNK5.js";
import { a as h } from "./chunk-U2XBSUAT.js";
import { a as i, b as j } from "./chunk-ASOPM3FN.js";
import { a as l, b as n, e as o } from "./chunk-TALRHGFH.js";
import { u as p } from "./chunk-ENOQP7AN.js";
import { t as r } from "./chunk-CHBC6OTK.js";
import { x as s } from "./chunk-DUIZS5LM.js";
var q = Object.freeze({
    WHITE: "#ffffff",
    ORANGE: "#ff9912",
    GREEN: "#00ff00",
    RED: "#ff0000",
    YELLOW: "#ffff00",
    BLUE: "#1e90ff",
    BLUE20: "#b0e0e6",
    BLUE50: "#87ceeb",
    ORANGE_RED: "#ff4500",
  }),
  C = ["#ffffff", "#ffffff", "#1e90ff", "#00ff00", "#9933fa", "#ff9912", "#ff9912"],
  _ = /^#[0-9a-f]{6}$/i,
  N = {},
  d = new Map();
function V(t) {
  ((N = (t && t.text) || {}), d.clear());
  for (let u of (t && t.skills) || []) d.set(u.id, u);
}
function Z(t) {
  return d.get(t);
}
function J(u, F = []) {
  let G = N[u];
  if (typeof G != "string") return "";
  if (F.length === 0) return G;
  let H = new Set();
  return G.replace(/\$(\d+)/g, (K, U) => {
    let a0 = Number(U);
    return a0 >= F.length || H.has(a0) ? K : (H.add(a0), String(F[a0]));
  });
}
function g(u, F, G, H, K) {
  return (
    (u.style.left = F + "px"),
    (u.style.top = G + "px"),
    H !== void 0 && (u.style.width = H + "px"),
    K !== void 0 && (u.style.height = K + "px"),
    u
  );
}
function I(F) {
  let G = [],
    H = [],
    K = 0,
    U = "",
    a0 = /<\s*(\/?)\s*([a-zA-Z]+)([^>]*)>/g,
    a1 = String(F || ""),
    a2 = 0,
    a3 = (a4) => {
      if (a4 !== "") {
        let a5 = a4
          .replace(/&nbsp;/g, "\x20")
          .replace(/&lt;/g, "<")
          .replace(/&gt;/g, ">")
          .replace(/&amp;/g, "&");
        G.push({ text: a5, color: H.length > 0 ? H[H.length - 1] : "", underline: K > 0, link: U });
      }
    };
  for (let a4 = a0.exec(a1); a4 !== null; a4 = a0.exec(a1)) {
    (a3(a1.slice(a2, a4.index)), (a2 = a4.index + a4[0].length));
    let a5 = a4[2].toLowerCase(),
      a6 = a4[1] === "/";
    if (a5 === "br") a3("\x0a");
    else {
      if (a5 === "font") {
        if (a6) H.pop();
        else {
          let a7 = /color\s*=\s*["']?\s*(#[0-9a-fA-F]{6})/i.exec(a4[3]);
          H.push(a7 ? a7[1].toLowerCase() : H.length > 0 ? H[H.length - 1] : "");
        }
      } else {
        if (a5 === "u") K += a6 ? -1 : 1;
        else {
          if (a5 === "a") {
            if (a6) U = "";
            else {
              let a8 = /href\s*=\s*["']event:([^"']*)["']/i.exec(a4[3]);
              U = a8 ? a8[1] : "";
            }
          }
        }
      }
    }
  }
  return (a3(a1.slice(a2)), G);
}
function P(u, F) {
  u.textContent = "";
  for (let G of I(F)) {
    let H = l("span", "", G.text);
    (G.color && _.test(G.color) && (H.style.color = G.color),
      G.underline && H.classList.add("zq-u"),
      G.link && (H.classList.add("zq-link"), (H.dataset.link = G.link)),
      u.appendChild(H));
  }
  return u;
}
function Q(u, F, G, H = "", K) {
  let U = g(l("div", "zq-t " + u), F, G, K);
  return (K !== void 0 && U.classList.add("zq-wrap"), H !== "" && P(U, H), U);
}
function tt(t) {
  return String(t)
    .replace(/<br\s*\/?>/gi, "|")
    .replace(/<[^>]*>/g, "")
    .split("|");
}
function et(u, F, G, H, K = 3) {
  let U = (a2) => F.map((a3) => Math.ceil(Math.max(0, ...a3.map((a4) => e(a4, a2)))) + 1),
    a0 = 8;
  for (let a2 of [12, 11, 10, 9, 8])
    if (((a0 = a2), U(a2).reduce((a3, a4) => a3 + a4, 0) + K * (u.length - 1) <= H)) break;
  let a1 = G;
  U(a0).forEach((a3, a4) => {
    ((u[a4].style.left = a1 - 2 + "px"),
      (u[a4].style.width = a3 + 4 + "px"),
      a0 < 12 ? (u[a4].style.fontSize = a0 + "px") : u[a4].style.removeProperty("font-size"),
      (a1 += a3 + K));
  });
}
function it(u, F, G) {
  let H = u.map((a1) => Math.max(1, ...a1.map((a2) => a2.length)) + 0.5),
    K = H.reduce((a1, a2) => a1 + a2, 0),
    U = Math.max(9, Math.min(14, Math.floor((G / (K * 0.62)) * 10) / 10)),
    a0 = F;
  return H.map((a1) => {
    let a2 = (G * a1) / K,
      a3 = { x: a0, w: a2, size: U };
    return ((a0 += a2), a3);
  });
}
var T = 15;
function W(u, F = 0, G = T) {
  return Math.max(1, Math.floor((u - 2 - G) / (G + F)) + 1);
}
function st(u, F, G, H = 0, K = T) {
  return (
    (u.style.width = F + "px"),
    (u.style.height = 4 + W(G, H, K) * (K + H) + "px"),
    u.classList.add("zq-fit"),
    u
  );
}
function ot(u, F, G) {
  return g(l("div", "zq-art zq-art-" + u), F, G);
}
var A = 16,
  M = class {
    constructor(u, F, G = !1) {
      ((this.w = u),
        (this.percent = G),
        (this.root = l("div", "zq-bar")),
        (this.root.style.width = u + "px"),
        (this.root.style.height = F + "px"),
        (this.fill = l("div", "zq-bar-fill")),
        (this.num = l("div", "zq-bar-num", "0/0")),
        (this.num.style.top = (F - A) / 2 - 1 + "px"),
        this.root.append(this.fill, this.num));
    }
    ["setValue"](u, F, G = 0) {
      if (this.percent) {
        let K = Math.trunc((u / F) * 100);
        this.num.textContent = (Number.isFinite(K) ? K : 0) + "%";
      } else {
        let U = G > 0 ? "+" + G : "";
        this.num.textContent = u + U + "/" + F + U;
      }
      let H = !(u <= F && F !== 0);
      this.fill.style.width = (H ? this.w : Math.max(0, (u / F) * this.w)) + "px";
    }
  },
  O = class {
    constructor(t) {
      ((this.root = l("div", "zq-tip hidden")),
        (this.body = l("div", "zq-tip-text")),
        this.root.appendChild(this.body),
        t.appendChild(this.root),
        r(this.root, "backGroud").then((u) => this.root.classList.toggle("has-art", u)));
    }
    ["show"](u, F, G) {
      (P(this.body, u),
        this.root.classList.remove("hidden"),
        h(this.root, () => this.hide()),
        this.move(F, G));
    }
    ["move"](u, F) {
      if (this.root.classList.contains("hidden")) return;
      let G = this.root.offsetWidth || 0,
        H = this.root.offsetHeight || 0,
        K = (typeof window < "u" ? window.innerWidth : 0) - G,
        U = (typeof window < "u" ? window.innerHeight : 0) - H,
        a0 = u + 15,
        a1 = F + 25;
      (K > 0 && a0 > K && (a0 = Math.max(0, u - G)),
        U > 0 && a1 > U && (a1 = Math.max(0, F - H)),
        (this.root.style.left = a0 + "px"),
        (this.root.style.top = a1 + "px"),
        p(this.root));
    }
    ["hide"]() {
      this.root.classList.add("hidden");
    }
    ["attach"](u, F) {
      let G = () => (typeof F == "function" ? F() : F);
      (u.addEventListener("pointerenter", (H) => {
        let K = G();
        K && this.show(K, H.clientX, H.clientY);
      }),
        u.addEventListener("pointermove", (H) => this.move(H.clientX, H.clientY)),
        u.addEventListener("pointerleave", () => this.hide()));
    }
  },
  S = class {
    constructor(u, F) {
      ((this.items = F),
        (this.view = i("zq-face " + u)),
        (this.root = this.view.root),
        (this.id = 0),
        this.root.addEventListener("pointerenter", (G) => {
          let H = this.items();
          H &&
            this.id > 0 &&
            H.def(this.id) &&
            H.tooltip.show(
              this.id,
              () => H.describe({ id: this.id, count: 1, quality: 1 }),
              G.clientX,
              G.clientY,
              { anchor: this.root },
            );
        }),
        this.root.addEventListener("pointermove", (G) => {
          let H = this.items();
          H && H.tooltip.move(G.clientX, G.clientY);
        }),
        this.root.addEventListener("pointerleave", () => {
          let G = this.items();
          G && G.tooltip.hide();
        }));
    }
    ["set"](u, F, G) {
      let H = this.items(),
        K = H && u > 0 ? H.def(u) : void 0;
      ((this.id = K ? u : 0),
        H && u > 0 && !K && typeof H.askDefs == "function"
          ? ((this.want = { id: u, count: F, grey: G }),
            !this.hooked &&
              typeof H.onChange == "function" &&
              ((this.hooked = !0),
              H.onChange((U) => {
                let a0 = this.want;
                U === "defs" &&
                  a0 &&
                  H.def(a0.id) &&
                  ((this.want = null), this.set(a0.id, a0.count, a0.grey));
              })),
            H.askDefs([u]))
          : (this.want = null),
        j(this.view, K, K ? { count: F, quality: 1, bind: !1 } : null),
        (this.root.draggable = !1),
        this.root.classList.toggle("zq-grey", !!K && G));
    }
  },
  R = class {
    constructor(u, F) {
      ((this.on = !1),
        (this.root = n("zq-check " + u, "", "", () => {
          (this.set(!this.on), F(this.on));
        })));
    }
    ["set"](t) {
      ((this.on = !!t), this.root.classList.toggle("is-on", this.on));
    }
  };
function nt(u, F) {
  let G = d.get(u),
    H = l("div", "zq-skill"),
    K = l("div", "zq-skill-icon");
  if ((H.appendChild(K), G)) {
    o(K, G.icon > 0 ? s("/res/data/ico_jpg/icon_" + G.icon + ".jpg") : "");
    let U = F.skillBar && F.skillBar();
    U && U.bindTip
      ? U.bindTip(H, () => ({ skill: { id: u, isLearn: 1, level: 1 } }))
      : F.attach(
          H,
          "<font color='" +
            q.ORANGE +
            "\x27>" +
            G.name +
            "</font><br><font color='" +
            q.WHITE +
            "\x27>" +
            G.desc +
            "</font>",
        );
  }
  return H;
}
var Y = 35,
  D = 24;
function rt(u, F, G) {
  ((u.textContent = ""),
    F.forEach((K, U) => u.appendChild(g(K, (U % G.cols) * G.dx, Math.floor(U / G.cols) * G.dy))));
  let H = F.length > G.cols * G.rows;
  if (
    (u.classList.toggle("zq-skills-more", H),
    (u.style.width = H ? (G.cols - 1) * G.dx + Y + "px" : ""),
    (u.style.height = H ? (G.rows - 1) * G.dy + Y + "px" : ""),
    (u.scrollTop = 0),
    (u.skillPager = H ? { dy: G.dy, last: Math.ceil(F.length / G.cols) - G.rows } : null),
    H && !u.skillPagerOn)
  ) {
    u.skillPagerOn = !0;
    let K = (a1) => {
      let a2 = u.skillPager;
      if (a2) {
        let a3 = Math.min(Math.max(Math.round(u.scrollTop / a2.dy) + a1, 0), a2.last);
        u.scrollTop = a3 * a2.dy;
      }
    };
    u.addEventListener(
      "wheel",
      (a1) => {
        u.skillPager && a1.deltaY && (a1.preventDefault(), K(Math.sign(a1.deltaY)));
      },
      { passive: !1 },
    );
    let U = null;
    (u.addEventListener("pointerdown", (a1) => {
      U = a1.pointerType === "touch" && u.skillPager ? a1.clientY : null;
    }),
      u.addEventListener("pointermove", (a1) => {
        U !== null &&
          Math.abs(a1.clientY - U) >= D &&
          (K(a1.clientY < U ? 1 : -1), (U = a1.clientY));
      }));
    let a0 = () => {
      U = null;
    };
    (u.addEventListener("pointerup", a0), u.addEventListener("pointercancel", a0));
  }
}
function lt(t, u) {
  t.disabled = !u;
}
function ct() {
  return [...d.values()].sort((t, u) => t.id - u.id);
}
function X(t, u) {
  return b(t, u, { w: 92, h: 20, line: 20 }, { w: 92, h: 32, line: 32 });
}
function at(u, F) {
  let G = l("div", "zq-row" + (F.on ? " is-on" : ""));
  F.riding && G.appendChild(l("span", "zq-row-state zq-art-ride-state-qi"));
  let H = C[u.quality] || C[0],
    K = X(l("span", "zq-row-name"), u.name),
    U = l("span", "zq-row-level", String(u.grade));
  return (
    (K.style.color = H),
    (U.style.color = H),
    G.append(K, U),
    G.addEventListener("click", F.onClick),
    G
  );
}
var B = class {
  constructor(u, F) {
    ((this.on = !1),
      (this.root = n("zq-radio", "", "", () => F())),
      (this.label = l("span", "zq-radio-text", u)),
      this.root.appendChild(this.label));
  }
  get ["text"]() {
    return this.label.textContent;
  }
  ["set"](t) {
    ((this.on = !!t), this.root.classList.toggle("is-on", this.on));
  }
};
export {
  q as a,
  C as b,
  V as c,
  Z as d,
  J as e,
  g as f,
  I as g,
  P as h,
  Q as i,
  tt as j,
  et as k,
  it as l,
  st as m,
  ot as n,
  M as o,
  O as p,
  S as q,
  R as r,
  nt as s,
  rt as t,
  lt as u,
  ct as v,
  X as w,
  at as x,
  B as y,
};
