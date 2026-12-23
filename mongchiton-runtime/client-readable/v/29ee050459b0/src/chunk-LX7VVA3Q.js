import { c as d } from "./chunk-JXYCFMD2.js";
import { c as e } from "./chunk-6W54ZZM5.js";
import { r as i, s } from "./chunk-UM5DAVOV.js";
import { a as j } from "./chunk-NR7G7JTR.js";
import { m as k } from "./chunk-PI46AC43.js";
function D(v, w, x, y, z, A) {
  let B = s(i("div", "ttb-i ttb-i-" + w), { x: x, y: y, w: z, h: A });
  return (v.append(B), B);
}
function g(v, w, x, y, z, A, B) {
  let E = s(i("div", "ttb-t " + (x || ""), w), { x: y, y: z, w: A, h: B });
  return (v.append(E), E);
}
function q(v, w, x, y, z, A) {
  let B = d({ x: x, y: y, w: z, h: A, thanh: { x: z + 2, y: 0, w: 25, h: A }, vao: v });
  return (B.noi.classList.add("ttb-slab", ...w.split("\x20").filter(Boolean)), B);
}
var h = { "#ff9912": "#ffba2f", "#ffff00": "#ffba2f", "#00ff00": "#38ff26", "#ff0000": "#ff3a3a" };
function C(v, w, x = !1, y = !0) {
  v.textContent = "";
  for (let z of w) {
    let A = i("span", "", x ? z.text.replace(/\n/g, "\x20") : z.text),
      B = y ? h[(z.color || "").toLowerCase()] : "";
    (B && (A.style.color = B), v.append(A));
  }
}
function L(o, r) {
  let u = !1,
    v = () => {
      u ||
        ((u = !0),
        queueMicrotask(() => {
          ((u = !1), r());
        }));
    };
  return (
    new MutationObserver(v).observe(o, {
      subtree: !0,
      childList: !0,
      characterData: !0,
      attributes: !0,
    }),
    r(),
    v
  );
}
function M(v, w, x, y = 10, z) {
  let A = e({ x: w, y: x, khe: y, vao: v, co: z }),
    B = null;
  return (
    k(A.el, () => B),
    {
      o: A,
      dat(E, F, G = !1) {
        ((B = E
          ? {
              id: E.id,
              count: (F && F.count) || 1,
              quality: F && F.quality,
              bind: F ? F.bind : void 0,
              inst: F && F.stars ? F : void 0,
            }
          : null),
          A.datDo(
            E
              ? {
                  hinh: j(E.icon),
                  so: F ? F.count : 0,
                  pc: F ? F.quality : 0,
                  nhan: E.name,
                  tat: G,
                }
              : {},
          ));
      },
    }
  );
}
function O(o, u, v, w) {
  let x = () => {
    let y = u();
    (o.classList.toggle("ttb-an", y), y && !v.mo ? (v.hien(), w && w()) : !y && v.mo && v.an());
  };
  (new MutationObserver(x).observe(o, { attributes: !0, attributeFilter: ["class"] }), x());
}
export { D as a, g as b, q as c, C as d, L as e, M as f, O as g };
