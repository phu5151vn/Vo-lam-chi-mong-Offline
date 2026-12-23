import { e as f } from "./chunk-YHLXW6RY.js";
import { a, b as g, c as i } from "./chunk-6S6PL2M7.js";
import {
  a as l,
  b as n,
  i as o,
  j as p,
  k as r,
  l as s,
  m as t,
  n as u,
  o as x,
} from "./chunk-XED3VBF3.js";
import { a as J } from "./chunk-R5MHLD4X.js";
import { a as S } from "./chunk-22EERFU2.js";
var z = "Đang tải tập tin thiết lập bản đồ",
  F = "Chuẩn bị vào cảnh",
  I = { delayMs: 2000, fadeMs: 700, holdMs: 4000 },
  E = { text: "Đang liên kết kênh server", per: 70 },
  P = { text: "Đang yêu cầu vào map", per: 80 },
  W = 8000;
function X(T, V, Y) {
  return V >= 1
    ? T + " 100%   Toàn  100%"
    : T + "\x20" + Math.floor(V * 100) + "%   Toàn  " + Math.floor(Y * 100) + "%";
}
function B(T) {
  return new Promise((V) => {
    if (typeof Image != "function" || f(T)) {
      V();
      return;
    }
    let Y = new Image(),
      Z = setTimeout(V, W),
      a0 = () => {
        (clearTimeout(Z), V());
      };
    ((Y.onload = a0), (Y.onerror = a0), (Y.src = T));
  });
}
var H = r.bar.y,
  G = r.text.y + r.text.h,
  U = t.w;
function N(T) {
  let V = typeof window < "u" ? window.innerWidth : 1000,
    Y = typeof window < "u" ? window.innerHeight : 580,
    Z = Math.min(1, (V - 24) / U, (Y * 0.3) / (G - H));
  return (
    (T.style.left = "50%"),
    (T.style.top = Math.round(Y - Math.max(14, Y * 0.07) - G * Z) + "px"),
    (T.style.transform = Z < 1 ? "scale(" + Z + ")" : ""),
    Z
  );
}
async function te(T, V, Y = {}) {
  let Z = Date.now(),
    a0 = J() ? Q(T) : K(T, !!Y.overlay),
    a1 = -1,
    a2 = (a4) => {
      ((a4 = Math.max(0, Math.min(1, a4))), a0.update(a4, X(s, a4, Math.min(a1 / V.length, 1))));
    };
  for (let a4 of V) {
    (a1++, a2(0));
    try {
      await a4(a2);
    } catch {
      S.emit("notice", { type: 1, text: "Tải giao diện gặp lỗi, vẫn tiếp tục vào game" });
    }
    a2(1);
  }
  let a3 = (Y.holdMs || 0) - (Date.now() - Z);
  (a3 > 0 && (await new Promise((a5) => setTimeout(a5, a3))), a0.remove());
}
function R(T, V, Y, Z = "") {
  let a0 = g(a("div", "lg-abs lg-loading-bar", T), V, Y, t.w, t.h),
    [a1, a2, a3, a4] = t.win,
    a5 = g(a("div", "lg-abs lg-loading-track", a0), a1, a2, a3, a4),
    a6 = a("div", ("lg-loading-fill " + Z).trim(), a5),
    a7 = g(a("div", "lg-abs lg-loading-fill-img", a6), 0, 0, a3, a4);
  a("i", "lg-loading-glow", a6);
  let a8 = a("div", "lg-abs lg-loading-frame", a0);
  a8.style.inset = "0";
  function a9(aa) {
    let ab = u(aa);
    ((a8.style.backgroundImage = 'url("' + t.khung[ab] + "\x22)"),
      (a7.style.backgroundImage = 'url("' + t.day[ab] + "\x22)"));
  }
  return (
    a9(1),
    {
      skin: a9,
      set: (aa) => {
        a6.style.width = Math.max(0, Math.min(100, aa)) + "%";
      },
    }
  );
}
function K(T, V) {
  let Y = 1,
    Z = a("div", V ? "lg-boot lg-boot-overlay" : "lg-boot", T),
    a0 = a("div", "lg-boot-center", Z),
    a1 = null;
  V
    ? ((Y = N(a0)),
      (a1 = () => {
        ((Y = N(a0)), a2.skin(Y));
      }),
      typeof window < "u" && window.addEventListener("resize", a1))
    : (Z.classList.add("lg-boot-nen"),
      (Z.style.backgroundImage = 'url("' + o + "\x22)"),
      i(p, "lg-loading-logo", Z));
  let a2 = R(a0, r.bar.x, r.bar.y, "lg-boot-fill"),
    a3 = g(a("div", "lg-abs lg-boot-text", a0), r.text.x, r.text.y, r.text.w, r.text.h);
  return {
    update(a4, a5) {
      (a2.set(a4 * 100), (a3.textContent = a5));
    },
    remove() {
      (a1 && typeof window < "u" && window.removeEventListener("resize", a1), Z.remove());
    },
  };
}
var c = {
  view: null,
  cover: null,
  coverFill: null,
  coverText: null,
  st: { hien: !1, chu: "", ti: 0 },
};
function ne(T) {
  ((c.view = T), c.cover && (c.cover.remove(), (c.cover = null)), T.ve(c.st));
}
function L(T, V) {
  if (((c.st = V), c.view)) {
    c.view.ve(V);
    return;
  }
  if (!c.cover) {
    let Y = a("div", "lg-boot lg-loading-black hidden", T),
      Z = a("div", "", Y);
    ((Z.style.cssText =
      "position:absolute;left:12%;right:12%;bottom:22%;height:12px;border:2px solid #c9b36a;border-radius:8px;background:rgba(10,33,29,.9);overflow:hidden"),
      (c.coverFill = a("div", "", Z)),
      (c.coverFill.style.cssText = "height:100%;width:0;background:#5fc35f"),
      (c.coverText = a("div", "", Y)),
      (c.coverText.style.cssText =
        "position:absolute;left:0;right:0;bottom:11%;text-align:center;white-space:pre;font-family:var(--font-sans);font-size:18px;line-height:26px;color:#f4ed8a;text-shadow:0 0 3px #000,0 1px 2px #000"),
      (c.cover = Y));
  }
  ((c.coverFill.style.width = Math.round(Math.max(0, Math.min(1, Number(V.ti) || 0)) * 100) + "%"),
    (c.coverText.textContent = V.chu),
    c.cover.classList.toggle("hidden", !V.hien));
}
function Q(T) {
  return {
    update: (V, Y) => L(T, { hien: !0, chu: Y, ti: V }),
    remove: () => L(T, { hien: !1, chu: "", ti: 0 }),
  };
}
function oe(T) {
  return async (V) => {
    let Y = 0;
    await Promise.all(T.map((Z) => B(Z).then(() => V(++Y / T.length))));
  };
}
function ie(T) {
  let V = J() ? j(T) : q(T),
    Y = !1;
  function Z() {
    ((Y = !1), V.hide());
  }
  function a0(a6, a7) {
    (Y || ((Y = !0), V.show()), V.set(a6, a7));
  }
  let a1 = !1;
  (S.on("ui:enter", () => {
    ((a1 = !0), a0(E.text, E.per));
  }),
    S.on("xserver:target", () => {
      ((a1 = !0), a0(E.text, E.per));
    }),
    S.on("net:state", ({ state: a6 }) => {
      a1 && a6 === "open" && a0(P.text, P.per);
    }));
  let a2 = a("div", "t-tip-scene scene-tip hidden", T),
    a3 = 0,
    a4 = 0;
  function a5() {
    (clearTimeout(a3),
      clearTimeout(a4),
      (a3 = a4 = 0),
      a2.classList.add("hidden"),
      a2.classList.remove("scene-tip-run"));
  }
  (S.on("scene:loading", ({ progress: a6, stage: a7, per: a8, text: a9 }) => {
    ((a1 = !1),
      a5(),
      a0(
        a9 || (a7 === "config" ? z : F),
        Math.round(Math.max(0, Math.min(1, a8 === void 0 ? a6 : a8)) * 100),
      ));
  }),
    S.on("scene:reveal", () => {
      Y && Z();
    }),
    S.on("scene:load-failed", () => {
      (Y && Z(), a5());
    }),
    S.on("scene:enter", (a6) => {
      (Y && Z(), a5());
      let a7 = a6 && a6.name;
      a7 &&
        (a3 = setTimeout(() => {
          ((a2.textContent = "【\x20" + a7 + "\x20】"),
            a2.classList.remove("hidden"),
            a2.classList.add("scene-tip-run"),
            (a4 = setTimeout(a5, I.fadeMs * 2 + I.holdMs)));
        }, I.delayMs));
    }));
}
function j(T) {
  return {
    show() {},
    hide: () => L(T, { hien: !1, chu: "", ti: 0 }),
    set: (V, Y) => L(T, { hien: !0, chu: V + "\x20\x20" + Y + "%", ti: Y / 100 }),
  };
}
function q(T) {
  let V = a("div", "lg-loading hidden", T);
  ((V.style.backgroundImage = 'url("' + o + "\x22)"), B(o), B(p), i(p, "lg-loading-logo", V));
  let Y = a("div", "lg-stage", V),
    Z = R(Y, t.x, t.y),
    a0 = g(a("div", "lg-abs lg-loading-text", Y), x.x, x.y, x.w);
  function a1() {
    let a5 = typeof window < "u" ? window.innerWidth : l,
      a6 = typeof window < "u" ? window.innerHeight : n,
      a7 = Math.min(1, a5 / l, a6 / n);
    ((Y.style.transform = a7 < 1 ? "scale(" + a7 + ")" : ""), Z.skin(a7));
  }
  (typeof window < "u" && window.addEventListener("resize", a1), a1());
  function a2() {
    (Z.set(0), V.classList.remove("hidden"));
  }
  function a3() {
    V.classList.add("hidden");
  }
  function a4(a5, a6) {
    (Z.set(a6), (a0.textContent = a5 + "\x20\x20" + a6 + "%"));
  }
  return { show: a2, hide: a3, set: a4 };
}
export { te as a, ne as b, oe as c, ie as d };
