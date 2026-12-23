import { c } from "./chunk-6W54ZZM5.js";
import { G as d, r as e, s as i, z as n } from "./chunk-UM5DAVOV.js";
import { d as o } from "./chunk-UVAPVEH3.js";
import { a as q } from "./chunk-NR7G7JTR.js";
import { m as s } from "./chunk-PI46AC43.js";
var w = Object.freeze({
  cam: "#ffba2f",
  xanh: "#38ff26",
  vang: "#f4ed8a",
  ngoc: "#73eebb",
  do: "#ff3a3a",
});
function r(u, v, A, G) {
  let H = i(e("div", u, A), v);
  return (G && G.append(H), H);
}
function B(u, v, A, G, H, I = 27) {
  return r("mdq-nhan", { x: A, y: G, w: H, h: I }, v, u);
}
function C(u, v, A, G, H, I = "") {
  return r("mdq-doan " + I, { x: v, y: A, w: G, h: H }, "", u);
}
function D(u, v, A = {}) {
  u.textContent = "";
  for (let G of o(v)) {
    let H = e("span", "", A.bo ? G.text.replace(A.bo, "") : G.text),
      I = G.color && ((A.doiMau && A.doiMau[G.color]) || G.color);
    (I && (H.style.color = I), u.append(H));
  }
  return u;
}
function k(t) {
  return o(t)
    .map((u) => u.text)
    .join("");
}
function M(t) {
  let u = c({ x: t.x, y: t.y, onBam: t.onBam, vao: t.vao });
  return (
    s(u.el, () => {
      let v = t.lay();
      return v.def
        ? {
            id: v.def.id,
            count: v.inst ? v.inst.count : 1,
            inst: v.inst && v.inst.stars ? v.inst : void 0,
          }
        : null;
    }),
    {
      el: u.el,
      ve() {
        let v = t.lay(),
          A = v.def,
          G = v.inst;
        (u.datDo(
          A
            ? {
                hinh: q(A.icon),
                so: G ? G.count : 1,
                pc: G && G.quality >= 2 ? G.quality : "",
                khoa: !!(G && G.bind),
                nhan: A.name,
              }
            : {},
        ),
          u.el.classList.toggle("mdq-xam", !!(A && v.xam)));
      },
    }
  );
}
function j(t) {
  return { def: t.def, inst: t.inst, xam: t.root.classList.contains("eq-grey") };
}
function T(u, v, A = "render") {
  let G = u[A].bind(u);
  u[A] = (...H) => {
    let I = G(...H);
    return (v(), I);
  };
}
function z(u, v) {
  let A = null,
    G = () => (A || (A = v()), A);
  (u.root.classList.add("mdq-an"), (u.root.style.display = "none"));
  let H = u.open.bind(u);
  u.open = (...J) => {
    H(...J);
    let K = G();
    (K.win.hien(), K.ve());
  };
  let I = u.close.bind(u);
  return (
    (u.close = (...J) => {
      (I(...J), A && A.win.an());
    }),
    { win: () => A }
  );
}
function E(u) {
  let v = n({ ten: "mdq-cho " + u.ten, an: !0 });
  if (((v.dataset.stack = "none"), v.append(e("div", "mdq-cho-bat")), u.tam)) {
    let L = u.tamBox;
    r("mdq-cho-tam is-" + u.tam, { x: L.x - 0.75, y: L.y - 7.5, w: L.w + 1.5, h: L.h + 15 }, "", v);
  }
  (r("mdq-cho-vong", { x: u.vong.x, y: u.vong.y, w: 171.5, h: 171.5 }, "", v),
    r("mdq-cho-khung", { x: u.hop.x, y: u.hop.y }, "", v));
  let A = r("mdq-cho-chu", { x: u.hop.x, y: u.hop.y + 4, w: 350, h: 27 }, "", v),
    G = r("mdq-cho-thanh", { x: u.hop.x + 24, y: u.hop.y + 35.5 }, "", v),
    H = e("div", "mdq-cho-day");
  G.append(H);
  let I = d({
    kieu: "vang",
    chu: u.chuDung || "Dừng",
    x: 531,
    y: 637,
    w: 200,
    vao: v,
    onBam: () => u.onDung && u.onDung(),
  });
  I.classList.add("hidden");
  let J = null,
    K = document.documentElement;
  return {
    el: v,
    get mo() {
      return !v.classList.contains("hidden");
    },
    hien(N, O, P) {
      ((A.textContent = N || ""),
        v.classList.remove("hidden"),
        I.classList.toggle("hidden", !P),
        K.classList.add("mdq-cho-on"),
        J && J.cancel(),
        (J = null),
        O > 0 && typeof H.animate == "function"
          ? (J = H.animate([{ width: "0px" }, { width: "300px" }], {
              duration: O,
              easing: "linear",
              fill: "forwards",
            }))
          : (H.style.width = "0px"));
    },
    datDung(N) {
      I.classList.toggle("hidden", !N);
    },
    an() {
      (v.classList.add("hidden"), K.classList.remove("mdq-cho-on"), J && (J.cancel(), (J = null)));
    },
  };
}
function F(u, v, A, G) {
  let H = u.show.bind(u),
    I = u.hide.bind(u);
  ((u.show = (J, K) => {
    (H(J, K), A() && v.hien(J, K, G ? G() : !1));
  }),
    (u.hide = () => {
      (I(), v.an());
    }));
}
export {
  w as a,
  r as b,
  B as c,
  C as d,
  D as e,
  k as f,
  M as g,
  j as h,
  T as i,
  z as j,
  E as k,
  F as l,
};
