import {
  B as d,
  C as e,
  D as f,
  a as g,
  j as h,
  k as i,
  l,
  m,
  n,
  o,
  u as p,
  w as q,
  x as r,
  y as s,
} from "./chunk-FFIQRTQH.js";
import { a as t } from "./chunk-G4B32ENP.js";
import { a as u } from "./chunk-ZSJPWQZ5.js";
import { c as v, g as x, k, m as F } from "./chunk-CHBC6OTK.js";
var D = 115,
  K = 260,
  U = 0,
  z = [h, i, l, m],
  L = new Map();
function G(M, Q, V, Y = 0) {
  let Z = M + "|" + Q + "|" + V + "|" + Y,
    a0 = L.get(Z);
  return (a0 || ((a0 = J(M, Q, V, Y).catch(() => null)), L.set(Z, a0)), a0);
}
async function J(M, Q, V, Z) {
  let a0 = "res/data/avatar/" + M + ".tse",
    a1 = M.slice(M.lastIndexOf("/") + 1) + "." + Q,
    a2 = v(a0),
    a3 = a2
      ? Promise.resolve(null)
      : F(a0, a1).then(
          (aa) => (
            aa && typeof Image < "u" && (new Image().src = k(a0, a1, { version: aa.version })),
            aa
          ),
        ),
    [a4, a5, a6] = await Promise.all([x(a0), import("./tse-decode-RNBD37CC.js"), a3]);
  if (!a4.ok || (!a2 && !a6)) return null;
  let { statuses: a7 } = await a5.decodeTseBuffer(a4.data),
    a8 = a7.find((aa) => aa.name === Q),
    a9 =
      a8 && a8.parts
        ? a8.parts[V * a8.frameCount + Math.max(0, Math.min(Z, a8.frameCount - 1))]
        : null;
  if (!a9 || !(a9.w > 0) || !(a9.h > 0)) return null;
  if (a2) {
    let aa = await u(a8, a9);
    return aa
      ? {
          url: aa,
          sheetW: a9.w,
          sheetH: a9.h,
          sx: 0,
          sy: 0,
          w: a9.w,
          h: a9.h,
          tx: a9.tx,
          ty: a9.ty,
          flip: !!a9.flip,
        }
      : null;
  }
  return {
    url: k(a0, a1, { version: a6.version }),
    sheetW: a6.entry.w,
    sheetH: a6.entry.h,
    sx: a9.sx,
    sy: a9.sy,
    w: a9.w,
    h: a9.h,
    tx: a9.tx,
    ty: a9.ty,
    flip: !!a9.flip,
  };
}
var j = class {
  constructor(M = {}) {
    ((this.centerX = M.centerX ?? D),
      (this.bottomY = M.bottomY ?? K),
      (this.middleY = M.middleY),
      (this.topY = M.topY),
      (this.frame = M.frame || 0),
      (this.status = M.status || g),
      (this.parts = M.parts || z),
      (this.node = t("div", M.className ? "cp-figure " + M.className : "cp-figure")),
      (this.key = ""),
      (this.token = 0),
      (this.vong = null),
      (this.vongKey = ""));
  }
  ["clear"]() {
    ((this.key = ""),
      this.token++,
      (this.node.textContent = ""),
      (this.vong = null),
      (this.vongKey = ""));
  }
  ["setVong"](M) {
    (this.vong && this.vong.remove(), (this.vong = M), M && this.node.prepend(M));
  }
  async ["set"](M, Q, V = !0, Z = 0) {
    M = Z > 0 ? "mid" + Z : d(M, Q);
    let a0 = f(Q || [], M, !1, V, !1, e(), void 0, Z),
      a1 = a0.files;
    a1[i] === "" && (a1[i] = "clothes/" + M);
    let a2 = this.parts.map((ab) => a1[ab]).join("|");
    if (a2 === this.key) return;
    this.key = a2;
    let a3 = ++this.token,
      a4 = o(U),
      a5 = [];
    for (let ab = 0; ab < n; ab++) {
      let ac = a4[ab];
      if (!this.parts.includes(ac) || a1[ac] === "") continue;
      let ad = p(ac, this.status),
        ae = q(ac, ad, U);
      a5.push(
        G(a1[ac], ad, ae, this.frame).then((af) => ({
          t: ac,
          fr: ac === h ? s(a1[ac], ad, ae, af) : af,
        })),
      );
    }
    let a6 = await Promise.all(a5);
    if (a3 !== this.token) return;
    if (a0.riding && a6.some((af) => af.fr === null && (af.t === i || af.t === h))) {
      ((this.key = ""), await this.set(M, Q, !1, Z));
      return;
    }
    let a7 = a6.filter((af) => af.fr !== null),
      a8 = 0,
      a9 = 1 / 0;
    for (let af of a7)
      ((a8 = Math.max(a8, r(af.t, a0.onMount) - af.fr.ty + af.fr.h)),
        (a9 = Math.min(a9, r(af.t, a0.onMount) - af.fr.ty)));
    let aa = this.bottomY;
    (a7.length > 0 && this.middleY !== void 0
      ? (aa = this.middleY + (a8 - a9) / 2)
      : a7.length > 0 && this.topY !== void 0 && (aa = this.topY + (a8 - a9)),
      (this.node.textContent = ""),
      this.vong && this.node.appendChild(this.vong));
    for (let ag of a7) {
      let ah = ag.fr,
        ai = t("div", "cp-figure-part"),
        aj = ai.style;
      ((aj.left = this.centerX - ah.tx + "px"),
        (aj.top = Math.round(aa) - a8 + r(ag.t, a0.onMount) - ah.ty + "px"),
        (aj.width = ah.w + "px"),
        (aj.height = ah.h + "px"),
        (aj.backgroundImage = 'url("' + ah.url + "\x22)"),
        (aj.backgroundSize = ah.sheetW + "px " + ah.sheetH + "px"),
        (aj.backgroundPosition = -ah.sx + "px " + -ah.sy + "px"),
        ah.flip && (aj.transform = "scaleX(-1)"),
        this.node.appendChild(ai));
    }
  }
};
export { j as a };
