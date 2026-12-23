import { a as e } from "./chunk-XJZTMF5B.js";
import { l as i } from "./chunk-PI46AC43.js";
import { d as n } from "./chunk-77CHULEZ.js";
import { x as o } from "./chunk-DUIZS5LM.js";
function I(p) {
  return { id: p.i32(), skill1: p.i32(), skill2: p.i32(), good1: p.i32(), good2: p.i32() };
}
function O(p) {
  return { at: p.f64(), who: p.u8(), id: p.i32(), text: p.str() };
}
function h(p) {
  let q = {
    spouseId: p.i32(),
    spouseName: p.str(),
    jade: p.i32(),
    showJade: p.i32(),
    favor: p.i32(),
    flags: p.u8(),
    cooldownMs: p.i32(),
    skills: [],
    husbandName: "",
    wifeName: "",
    marriedAt: 0,
  };
  for (let r = p.u8(); r > 0; r--) q.skills.push(p.i32());
  return (
    (q.husbandName = p.str()),
    (q.wifeName = p.str()),
    (q.marriedAt = p.f64()),
    (q.head = p.u8()),
    q
  );
}
function N(p) {
  let q = { jade: p.i32(), tag: p.u8(), spouse: null };
  return (
    q.tag === 2 &&
      (q.spouse = {
        id: p.i32(),
        name: p.str(),
        level: p.u16(),
        party: p.u8(),
        head: p.u8(),
        guild: p.str(),
        spouseName: p.str(),
        exp: p.f64(),
        expNeed: p.f64(),
        hp: p.i32(),
        maxHp: p.i32(),
        atk: p.i32(),
        def: p.i32(),
        crit: p.f64(),
        dodge: p.f64(),
        showJade: p.i32(),
        sceneId: p.i32(),
        sceneName: p.str(),
        points: [p.f64(), p.f64(), p.f64(), p.f64()],
      }),
    q
  );
}
var T = Object.freeze({
  white: "wd-c-white",
  red: "wd-c-red",
  yellow: "wd-c-yellow",
  green: "wd-c-green",
  orange: "wd-c-orange",
  purple: "wd-c-purple",
  blue: "wd-c-blue",
  blue20: "wd-c-blue20",
});
function f(p) {
  return o("/res/data/ico_jpg/icon_" + p + ".jpg");
}
function v(p) {
  return p > 0 ? o("/res/data/ico_big/ico" + p + ".png") : "";
}
function P(q, y = [], z = "") {
  let A = e("div", "wd-rich");
  for (let B of String(q || "").split(/<br\s*\/?>/i)) {
    let C = /color='\s*\$(\d+)/.exec(B),
      G = B.replace(/<[^>]*>/g, "").replace(/^"+|"+;?$/g, "");
    if (G.trim() === "" && !/\S/.test(B.replace(/<[^>]*>/g, ""))) continue;
    let K = (C && y[Number(C[1])]) || z;
    A.append(e("div", "wd-line" + (K ? "\x20" + K : ""), G));
  }
  return A;
}
var c = { skill: null, items: null };
function F(p) {
  Object.assign(c, p);
}
function H(p) {
  let q = c.items && c.items();
  q && i(p, q);
}
var S = 1500;
function m(p) {
  let q = -1000000000;
  p.addEventListener("pointerdown", (y) => {
    y.pointerType === "touch" && (q = performance.now());
  });
  let s = () => performance.now() - q < S;
  for (let y of ["mouseenter", "mouseleave"])
    p.addEventListener(y, (z) => {
      s() && !z.vlHold && z.stopImmediatePropagation();
    });
  return s;
}
function x(p) {
  p.addEventListener("contextmenu", (q) => {
    q.preventDefault();
    let r = new MouseEvent("mouseenter", { clientX: q.clientX, clientY: q.clientY });
    ((r.vlHold = !0), p.dispatchEvent(r));
  });
}
function D(p, q, s = null) {
  p.dataset.vlItemTip = "1";
  let y = m(p),
    z = (A) => {
      let B = c.items && c.items();
      if (!B || !B.tooltip) return !1;
      if (!B.def(q)) return (i([q], B), !1);
      let C = {
        slot: 0,
        id: q,
        count: 1,
        quality: 1,
        bind: !!s,
        dur: 0,
        innate: 0,
        stars: [],
        opts: [],
        couple: s,
      };
      return (
        B.tooltip.show(
          q,
          () => {
            let G = B.describe(C, "bag");
            return (G && !s && (G.lines = G.lines.filter((K) => K.tone !== "bind")), G);
          },
          A.clientX,
          A.clientY,
          { anchor: p, compare: B.compareFor ? B.compareFor(C) : null },
        ),
        !0
      );
    };
  (p.addEventListener("mouseenter", (A) => {
    z(A);
  }),
    p.addEventListener("mousemove", (A) => {
      let B = c.items && c.items();
      B && B.tooltip && B.tooltip.move(A.clientX, A.clientY);
    }),
    p.addEventListener("mouseleave", () => {
      let A = c.items && c.items();
      A && A.tooltip && A.tooltip.anchor === p && A.tooltip.hide();
    }),
    p.addEventListener("click", (A) => {
      y() && z(A);
    }),
    x(p));
}
function w(p, q) {
  if (c.skill && (m(p), c.skill(p, q.id))) {
    ((p.dataset.vlSkillTip = String(q.id)), x(p));
    return;
  }
  n(p, q.descr ? q.name + "\x0a" + q.descr : q.name || "");
}
function J(p) {
  return { husband: p.husbandName || "", wife: p.wifeName || "", at: p.marriedAt || 0 };
}
function g(p, q, s = null) {
  let y = e("div", "wd-slot");
  if (p && p.icon) {
    let z = e("img", "wd-slot-icon");
    ((z.alt = p.name || ""),
      (z.draggable = !1),
      (z.src = f(p.icon)),
      y.append(z),
      p.id > 0 && (q ? D(y, p.id, s) : w(y, p)));
  }
  return y;
}
function k(p, q) {
  let s = e("div", "wd-jade-row " + p);
  function y(z) {
    ((s.textContent = ""),
      z &&
        [z.jade, z.skill1, z.skill2, z.good1, z.good2].forEach((A, B) => {
          let C = g(A, B === 0 || B >= 3);
          ((C.style.left = q[B] + "px"), s.append(C));
        }));
  }
  return { node: s, set: y };
}
function j(p, q, r) {
  return ((p.style.left = q + "px"), (p.style.top = r + "px"), p);
}
export {
  I as a,
  O as b,
  h as c,
  N as d,
  T as e,
  v as f,
  P as g,
  F as h,
  H as i,
  J as j,
  g as k,
  k as l,
  j as m,
};
