import { c } from "./chunk-6W54ZZM5.js";
import { r as e, s as g, t as h } from "./chunk-UM5DAVOV.js";
import { e as i } from "./chunk-SQGTAHHV.js";
import { m as j } from "./chunk-PI46AC43.js";
import { F as n, G as o } from "./chunk-LJXN6APE.js";
function k(q, v, w, y, z, A) {
  let B = g(e("div", "mhd-i mhd-i-" + v), { x: w, y: y, w: z, h: A });
  return (q.append(B), B);
}
function T(q, v, w, y, z, A, B) {
  let C = /\bmhd-tieu(-nho)?\b/.test(w || ""),
    D = g(e("div", "mhd-t " + (w || ""), C ? "" : v), { x: y, y: z, w: A, h: B });
  return (C && D.append(h(v, "the-chon")), q.append(D), D);
}
function $(q) {
  let v = q.thanh || { x: q.w - 25, y: 0, w: 25, h: q.h },
    w = g(e("div", "mk-ds"), { x: q.x, y: q.y, w: Math.max(q.w, v.x + v.w), h: q.h }),
    y = g(e("div", "mk-abs"), {
      x: 0,
      y: 0,
      w: q.khongThanh ? q.w : Math.min(q.w, v.x - 4),
      h: q.h,
    });
  y.style.overflow = "hidden";
  let z = e("div", "mhd-cuon-noi");
  (y.append(z), w.append(y));
  let A = new o({ parent: w, viewport: y, content: z, x: v.x, y: v.y, height: v.h });
  ((A.node.style.width = v.w + "px"), q.khongThanh && (A.node.style.display = "none"));
  let B = A.update.bind(A);
  A.update = (D, E) => {
    (B(D, E), (A.node.style.height = v.h + "px"), n(A, v.h));
  };
  let C = {
    el: w,
    noi: z,
    vs: A,
    capNhat(D = !1) {
      A.update(z.offsetHeight || z.scrollHeight || 0, D);
    },
  };
  return (q.vao && q.vao.append(w), C);
}
function I(q, v, w, y, z, A = 60) {
  let B = c({
    x: w,
    y: y,
    co: A,
    hinh: v.icon > 0 ? "" + i + v.icon + ".jpg" : "",
    so: v.count > 0 ? v.count : "",
    khoa: !!v.bind,
    nhan: v.name,
    onBam: z,
  });
  return (j(B.el, () => v), q.append(B.el), B);
}
export { k as a, T as b, $ as c, I as d };
