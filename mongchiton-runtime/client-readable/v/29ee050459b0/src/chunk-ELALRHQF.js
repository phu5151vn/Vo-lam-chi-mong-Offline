import { d } from "./chunk-JCWZ3BKM.js";
import {
  A as e,
  C as f,
  D as h,
  a as i,
  b as k,
  c as l,
  e as m,
  f as n,
  g as o,
  i as p,
  j as q,
  k as r,
  l as s,
  n as t,
  o as u,
  p as w,
  q as x,
  r as y,
  s as B,
  t as E,
  u as F,
  v as G,
  w as I,
  x as J,
  y as L,
  z as M,
} from "./chunk-FFIQRTQH.js";
import { c as N } from "./chunk-HVJ2L7BF.js";
import {
  a as P,
  c as R,
  d as S,
  e as T,
  f as V,
  j as Y,
  m as Z,
  p as a0,
  u as a1,
  w as a2,
} from "./chunk-4R5XLBLK.js";
import { o as a3, p as a4, u as a5, v as a6, w as a7 } from "./chunk-NOBUJN2N.js";
import { x as a8 } from "./chunk-DUIZS5LM.js";
var Ks = 1024,
  ls = 256,
  Gs = 4096,
  Ws = 4,
  Xs = 48 * 1024 * 1024,
  zs = 4,
  rs = 1000,
  js = 2000,
  Js = 0.25,
  $s = 500,
  Vs = 30000,
  qs = 10000,
  St = 2,
  Tt = 1;
function us(a9) {
  return ps(a9 * ht);
}
function ps(a9) {
  return Math.ceil(a9 * 1.4) + St * 2 + 2;
}
var ht = 1,
  Zs = Object.freeze({}),
  C = new Float32Array(0),
  Et = new Float32Array(0);
function as(a9, aa, ab, ac, ad, ae, af) {
  let ag = Math.max((af - 1) / 2, 0),
    ah = Math.floor(ag),
    aj = ag - ah,
    ak = 1 / Math.max(af, 1);
  for (let al = 0; al < ab; al++) {
    let am = al * ae;
    for (let an = 0; an < ac; an++) {
      let ao = 0,
        ap = Math.max(an - ah, 0),
        aq = Math.min(an + ah, ac - 1);
      for (let ar = ap; ar <= aq; ar++) ao += a9[am + ar * ad];
      (aj > 0 &&
        (an - ah - 1 >= 0 && (ao += a9[am + (an - ah - 1) * ad] * aj),
        an + ah + 1 < ac && (ao += a9[am + (an + ah + 1) * ad] * aj)),
        (aa[am + an * ad] = ao * ak));
    }
  }
}
function fs(a9, aa, ab, ac, ad, ae, af, ag, ah) {
  let aj = aa * ab;
  if (ah > 0 && af > 0) {
    C.length < aj && ((C = new Float32Array(aj)), (Et = new Float32Array(aj)));
    for (let ak = 0; ak < aj; ak++) C[ak] = a9[ak * 4 + 3] / 255;
    (as(C, Et, ab, aa, 1, aa, ag), as(Et, C, aa, ab, aa, 1, ag));
  }
  for (let al = 0; al < aj; al++) {
    let am = al * 4,
      an = a9[am + 3] / 255,
      ao = 0;
    (ah > 0 && af > 0 && (ao = Math.min(C[al] * ah, 1) * af * (1 - an)),
      (a9[am] = Math.round(a9[am] * an + ac * ao)),
      (a9[am + 1] = Math.round(a9[am + 1] * an + ad * ao)),
      (a9[am + 2] = Math.round(a9[am + 2] * an + ae * ao)),
      (a9[am + 3] = Math.round((an + ao) * 255)));
  }
}
function Qs(a9) {
  let aa = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(a9);
  if (!aa) return null;
  let ab = aa[1];
  ab.length === 3 && (ab = ab[0] + ab[0] + ab[1] + ab[1] + ab[2] + ab[2]);
  let ac = parseInt(ab, 16);
  return [(ac >> 16) & 255, (ac >> 8) & 255, ac & 255];
}
var cs = class {
    constructor(a9, aa = {}) {
      ((this._renderer = a9),
        (this._budget = aa.budgetBytes > 0 ? aa.budgetBytes : Xs),
        (this._byStyle = new WeakMap()),
        (this._byKey = new Map()),
        (this._canvas = new OffscreenCanvas(512, 64)),
        (this._ctx = this._canvas.getContext("2d", { willReadFrequently: !0 })),
        (this._scale = 0),
        (this._size = 0),
        (this._pages = []),
        (this._maxPages = 1),
        (this._noPage = { tex: null, shelves: [], curY: 0, count: 0, live: 0 }),
        (this._empty = { tex: null, sx: 0, sy: 0, w: 0, h: 0, page: this._noPage, stamp: 0 }),
        (this.rebuilds = 0),
        (this.deferred = 0),
        (this._ticked = !1),
        (this._now = 0),
        (this._spent = 0),
        (this._resetAt = -1 / 0),
        (this._fullUntil = -1 / 0),
        (this._trimAt = 0),
        this._build(this._wantScale()),
        a9.onRestored(() => {
          ((this._pages.length = 0), this._build(this._wantScale()));
        }));
    }
    get ["_tex"]() {
      return this._pages.length > 0 ? this._pages[0].tex : null;
    }
    get ["pages"]() {
      return this._pages.length;
    }
    ["_wantScale"]() {
      let a9 = this._renderer.dpr;
      return a9 > 0 ? a9 : 1;
    }
    ["tick"](a9) {
      ((this._ticked = !0),
        (this._now = a9),
        (this._spent = 0),
        a9 - this._trimAt >= qs && ((this._trimAt = a9), this._trim()));
    }
    ["trimIdle"]() {
      this._trim(rs);
    }
    ["_trim"](a9 = Vs) {
      if (!(this._pages.length < 2)) {
        this._census(this._now - a9);
        for (let aa = this._pages.length - 1; aa >= 1; aa--) {
          let ab = this._pages[aa];
          ab.live === 0 && (this._recycle(ab), ab.tex.destroy(), this._pages.splice(aa, 1));
        }
      }
    }
    ["_build"](a9) {
      let aa = Math.min(Math.ceil((Ks * a9) / ls) * ls, Gs);
      if (this._pages.length === 0 || aa !== this._size) {
        for (let ab of this._pages) ab.tex.destroy();
        ((this._pages.length = 0),
          (this._size = aa),
          (this._maxPages = Math.max(1, Math.min(Ws, Math.floor(this._budget / (aa * aa * 4))))));
      }
      ((this._scale = a9), this._pages.length === 0 && this._addPage());
      for (let ac of this._pages) ((ac.tex.width = aa / a9), (ac.tex.height = aa / a9));
      ((this._empty.tex = this._pages[0].tex), this._reset());
    }
    ["_addPage"]() {
      let a9 = this._size,
        aa = this._renderer.createTexture(
          { width: a9, height: a9, data: new Uint8Array(a9 * a9 * 4) },
          { sharp: !1 },
        );
      ((aa.snap = !0), (aa.width = a9 / this._scale), (aa.height = a9 / this._scale));
      let ab = { tex: aa, shelves: [], curY: 0, count: 0, live: 0 };
      return (this._pages.push(ab), ab);
    }
    ["_reset"]() {
      for (let a9 of this._byKey.values()) a9.map.clear();
      for (let aa of this._pages) ((aa.shelves.length = 0), (aa.curY = 0));
    }
    ["_recycle"](a9) {
      for (let aa of this._byKey.values())
        for (let [ab, ac] of aa.map) ac.page === a9 && aa.map.delete(ab);
      ((a9.shelves.length = 0), (a9.curY = 0));
    }
    ["_census"](a9) {
      for (let aa of this._pages) ((aa.count = 0), (aa.live = 0));
      for (let ab of this._byKey.values())
        for (let ac of ab.map.values()) (ac.page.count++, ac.stamp >= a9 && ac.page.live++);
    }
    ["_allocIn"](a9, aa, ab) {
      let ac = this._size;
      for (let ae of a9.shelves)
        if (ae.h >= ab && ae.h <= ab * 2 && ae.x + aa <= ac) {
          let af = ae.x;
          return ((ae.x += aa + Tt), { page: a9, x: af, y: ae.y });
        }
      if (a9.curY + ab > ac) return null;
      let ad = { y: a9.curY, h: ab, x: aa + Tt };
      return (a9.shelves.push(ad), (a9.curY += ab + Tt), { page: a9, x: 0, y: ad.y });
    }
    ["_alloc"](a9, aa) {
      for (let ab of this._pages) {
        let ac = this._allocIn(ab, a9, aa);
        if (ac !== null) return ac;
      }
      return null;
    }
    ["_makeRoom"](a9, aa) {
      if (this._pages.length < this._maxPages) return this._allocIn(this._addPage(), a9, aa);
      if (!this._ticked) return (this.rebuilds++, this._reset(), this._alloc(a9, aa));
      let ab = this._now;
      if (ab < this._fullUntil) return null;
      this._census(ab - rs);
      let ac = this._pages[0];
      for (let ae of this._pages) ae.live < ac.live && (ac = ae);
      let ad = ac.live === 0;
      return ad || (ac.count - ac.live >= ac.count * Js && ab - this._resetAt >= js)
        ? (ad || (this._resetAt = ab),
          this.rebuilds++,
          this._recycle(ac),
          this._allocIn(ac, a9, aa))
        : ((this._fullUntil = ab + $s), null);
    }
    ["setTextScale"](a9) {
      ((a9 = a9 > 0 ? a9 : 1),
        a9 !== ht &&
          ((ht = a9),
          this._byKey.clear(),
          (this._byStyle = new WeakMap()),
          this._reset(),
          this.rebuilds++));
    }
    ["_entry"](a9) {
      let aa = (a9.size || 12) * ht,
        ab = a9.color || "#fff",
        ac = a9.stroke === void 0 ? "#000" : a9.stroke,
        ad = !!a9.bold,
        ae = a9.font || P,
        af = a9.glow || (a9.strokeWidth >= 3 ? S : R),
        ag =
          aa +
          "|" +
          ab +
          "|" +
          ac +
          "|" +
          ad +
          "|" +
          af.alpha +
          "|" +
          af.blur +
          "|" +
          af.strength +
          "|" +
          ae,
        ah = this._byKey.get(ag);
      return (
        ah === void 0 &&
          ((ah = {
            size: aa,
            color: ab,
            stroke: ac,
            bold: ad,
            family: ae,
            glow: af,
            rgb: null,
            map: new Map(),
          }),
          this._byKey.set(ag, ah)),
        this._byStyle.set(a9, ah),
        ah
      );
    }
    ["_glowColor"](a9) {
      if (a9.rgb === null) {
        let aa = Qs(a9.stroke);
        if (aa === null) {
          let ab = this._ctx;
          (ab.clearRect(0, 0, 1, 1), (ab.fillStyle = a9.stroke), ab.fillRect(0, 0, 1, 1));
          let ac = ab.getImageData(0, 0, 1, 1).data;
          aa = [ac[0], ac[1], ac[2]];
        }
        a9.rgb = aa;
      }
      return a9.rgb;
    }
    ["get"](a9, aa = Zs) {
      let ab = this._wantScale();
      ab !== this._scale && this._build(ab);
      let ac = this._byStyle.get(aa);
      ac === void 0 && (ac = this._entry(aa));
      let ad = ac.map.get(a9);
      if (ad === void 0) {
        if (((ad = this._rasterize(a9, ac)), ad === null)) return (this.deferred++, this._empty);
        ac.map.set(a9, ad);
      }
      return ((ad.stamp = this._now), ad);
    }
    ["_rasterize"](a9, aa) {
      let ab = this._ticked;
      if (ab && this._spent >= zs) return null;
      let ac = ab ? performance.now() : 0,
        ad = this._scale,
        ae = "" + (aa.bold ? "bold " : "") + aa.size * ad + "px " + aa.family,
        af = this._ctx;
      af.font = ae;
      let ag = Math.ceil(af.measureText(a9).width / ad) + St * 2 + 2,
        ah = ps(aa.size),
        aj = Math.ceil(ag * ad),
        ak = Math.ceil(ah * ad);
      if (aj > this._size || ak > this._size) return this._empty;
      let al = this._alloc(aj, ak);
      if (al === null && ((al = this._makeRoom(aj, ak)), al === null)) return null;
      let am = this._canvas;
      ((am.width < aj || am.height < ak) &&
        ((am.width = Math.max(am.width, Math.ceil(aj / 256) * 256)),
        (am.height = Math.max(am.height, Math.ceil(ak / 64) * 64)),
        (af = this._ctx = am.getContext("2d", { willReadFrequently: !0 }))),
        af.clearRect(0, 0, aj, ak),
        (af.font = ae),
        (af.textBaseline = "top"),
        (af.fillStyle = aa.color));
      let an = Math.round((St + 1) * ad);
      af.fillText(a9, an, an);
      let ao = new Uint8Array(af.getImageData(0, 0, aj, ak).data.buffer);
      if (aa.stroke) {
        let aq = this._glowColor(aa),
          ar = aa.glow;
        fs(ao, aj, ak, aq[0], aq[1], aq[2], ar.alpha, ar.blur * ad, ar.strength);
      } else fs(ao, aj, ak, 0, 0, 0, 0, 0, 0);
      let ap = al.page;
      return (
        this._renderer.updateTexture(ap.tex, { width: aj, height: ak, data: ao }, al.x, al.y),
        ab && (this._spent += performance.now() - ac),
        { tex: ap.tex, sx: al.x / ad, sy: al.y / ad, w: ag, h: ah, page: ap, stamp: 0 }
      );
    }
  },
  ti = 0,
  Pt = 1,
  Rt = 2,
  ds = Object.freeze({
    [Pt]: {
      text: "PC",
      style: Object.freeze({ size: 10, color: "#87ceeb", stroke: "#300b00", bold: !1, glow: R }),
    },
    [Rt]: {
      text: "ĐT",
      style: Object.freeze({ size: 10, color: "#ffa54f", stroke: "#300b00", bold: !1, glow: R }),
    },
  }),
  si = 4;
function $i(a9) {
  let aa = ti;
  for (let ab = a9.length - 1; ab >= 0; ab--)
    if (a9[ab].kind === a3) {
      let ac = a9[ab].avatar;
      ((ac === Pt || ac === Rt) && (aa = ac), a9.splice(ab, 1));
    }
  return aa;
}
function Vi(a9) {
  return a9 && a9.touchPrimary ? Rt : Pt;
}
function ys(a9, aa, ab, ac, ad, ae) {
  return { x: a9 - (aa >> 1) - ad + si, y: ab + ac - ae };
}
var bs = 7,
  z = 30,
  ii = 2,
  ei = a8("/art/program526/skin/sceneRes.tse/");
function te(a9) {
  let aa = 0;
  for (let ab = a9.length - 1; ab >= 0; ab--)
    if (a9[ab].kind === a4) {
      let ac = a9[ab].avatar;
      (Number.isInteger(ac) && ac >= 1 && ac <= bs && (aa = ac), a9.splice(ab, 1));
    }
  return aa;
}
function As(a9, aa, ab) {
  return { x: a9 - ii - z, y: Math.round(aa + (ab - z) / 2) };
}
function hi(a9) {
  return ei + ("ui.jingjie.j" + a9 + ".png");
}
var ni = 0,
  ms = 1,
  _s = 2,
  xs = new WeakMap();
function ks(a9, aa) {
  if (
    !(aa >= 1 && aa <= bs) ||
    typeof Image != "function" ||
    !a9 ||
    typeof a9.createTexture != "function"
  )
    return null;
  let ab = xs.get(a9);
  ab ||
    ((ab = new Map()),
    xs.set(a9, ab),
    typeof a9.onRestored == "function" && a9.onRestored(() => ab.clear()));
  let ac = ab.get(aa);
  if (!ac) {
    ((ac = { state: ni, tex: null }), ab.set(aa, ac));
    let ad = ac,
      ae = new Image();
    ((ae.onload = () => {
      try {
        ((ad.tex = a9.createTexture(ae, { premultiplied: !1 })), (ad.state = ms));
      } catch {
        ad.state = _s;
      }
    }),
      (ae.onerror = () => {
        ad.state = _s;
      }),
      (ae.src = hi(aa)));
  }
  return ac.state === ms ? ac.tex : null;
}
var nt = 6,
  ee = 2,
  gt = 4,
  ws = 10,
  oi = 0.25,
  li = 0.75,
  ri = 0.268,
  ai = 0.5,
  fi = [1, 1, 0, -1, -1, -1, 0, 1],
  ci = [0, 1, 1, 1, 0, -1, -1, -1],
  he = 0.9962,
  ui = 0.866,
  ne = 100,
  oe = 220,
  le = 50,
  pi = 7;
function K(a9, aa, ab) {
  let ac = (Math.atan2(aa, a9) * 180) / Math.PI - 90;
  if (((ac = ((ac % 360) + 360) % 360), ab >= 0)) {
    let ad = Math.abs(ac - (ab & 7) * 45) % 360;
    if ((ad > 180 && (ad = 360 - ad), ad <= 22.5 + pi)) return ab & 7;
  }
  return Math.round(ac / 45) & 7;
}
var Ms = class {
    constructor() {
      ((this.pts = new Int16Array((nt + ws * 2 + 4) * 2)),
        (this.n = 0),
        (this.tx = 0),
        (this.ty = 0),
        (this.exact = !1),
        (this.side = 0),
        (this.sideUx = 0),
        (this.sideUy = 0),
        (this.dist = null),
        (this.par = null),
        (this.seen = null),
        (this.heap = null),
        (this.chain = null),
        (this.stamp = 0),
        (this.bx = 0),
        (this.by = 0));
    }
    ["line"](a9, aa, ab, ac, ad, ae, af) {
      let ag = this.pts,
        ah = aa,
        aj = ab,
        ak = ae;
      ((ag[ak * 2] = ah), (ag[ak * 2 + 1] = aj), ak++);
      let al = Math.abs(ac - aa),
        am = Math.abs(ad - ab),
        an = ac > aa ? 1 : -1,
        ao = ad > ab ? 1 : -1,
        ap = al - am;
      ((this.bx = 0), (this.by = 0));
      let aq = 0;
      for (; (ah !== ac || aj !== ad) && aq < af && ak * 2 < ag.length;) {
        let ar = ap * 2,
          au = ah,
          av = aj,
          aw = ap;
        if (
          (ar > -am && ((aw -= am), (au += an)),
          ar < al && ((aw += al), (av += ao)),
          !a9.canStep(ah, aj, au, av))
        ) {
          ((this.bx = au - ah), (this.by = av - aj));
          break;
        }
        ((ap = aw), (ah = au), (aj = av), (ag[ak * 2] = ah), (ag[ak * 2 + 1] = aj), ak++, aq++);
      }
      return ((this.n = ak), ah === ac && aj === ad);
    }
    ["start"](a9, aa, ab, ac, ad, ae, af) {
      let ag = ac + ae * nt * 25,
        ah = ad + af * nt * 25;
      return this.line(a9, aa, ab, Math.round(ag / 25), Math.round(ah / 25), 0, nt + 2) &&
        this.n >= 2
        ? ((this.exact = !0), (this.tx = ag), (this.ty = ah), this.n)
        : this.bend(a9, aa, ab, ae, af);
    }
    ["bend"](a9, aa, ab, ac, ad) {
      ((this.exact = !1),
        this.detour(a9, aa, ab, ac, ad) || ((this.n = 1), (this.pts[0] = aa), (this.pts[1] = ab)));
      let ae = this.n - 1;
      return ((this.tx = this.pts[ae * 2] * 25), (this.ty = this.pts[ae * 2 + 1] * 25), this.n);
    }
    ["detour"](a9, aa, ab, ac, ad) {
      let ae = ws,
        af = ae * 2 + 1,
        ag = ae * 10;
      (this.dist === null &&
        ((this.dist = new Int32Array(af * af)),
        (this.par = new Int16Array(af * af)),
        (this.seen = new Uint32Array(af * af)),
        (this.heap = new Int32Array(af * af * 8)),
        (this.chain = new Int16Array(af * af))),
        this.side !== 0 && this.sideUx * ac + this.sideUy * ad < ui && (this.side = 0));
      let ah = this.dist,
        aj = this.par,
        ak = this.seen,
        al = this.heap;
      ((this.stamp = (this.stamp + 1) >>> 0), this.stamp === 0 && (ak.fill(0), (this.stamp = 1)));
      let am = this.stamp,
        an = ae * af + ae;
      ((ah[an] = 0), (aj[an] = -1), (ak[an] = am));
      let ao = 0;
      al[ao++] = an;
      let ap = -1,
        aq = 0,
        ar = 0,
        au = 0,
        av = this.side;
      for (; ao > 0;) {
        let aC = al[0],
          aD = al[--ao];
        if (ao > 0) {
          let aK = 0;
          for (;;) {
            let aL = aK * 2 + 1;
            if (aL >= ao) break;
            let aM = aL + 1 < ao && al[aL + 1] < al[aL] ? aL + 1 : aL;
            if (al[aM] >= aD) break;
            ((al[aK] = al[aM]), (aK = aM));
          }
          al[aK] = aD;
        }
        let aE = aC & 1023,
          aF = aC >> 10;
        if (aF !== ah[aE]) continue;
        let aG = (aE % af) - ae,
          aH = (aE - (aE % af)) / af - ae;
        if (aF > 0) {
          let aN = aG * ac + aH * ad,
            aO = aH * ac - aG * ad,
            aP = aN - ri * Math.abs(aO);
          if (aN >= li && aP >= ai && aN >= (oi * aF) / 10) {
            let aQ = ap < 0 || aP > aq + 0.05;
            (!aQ &&
              aP > aq - 0.05 &&
              (aF !== ar
                ? (aQ = aF < ar)
                : av !== 0 && Math.sign(aO) !== Math.sign(au)
                  ? (aQ = Math.sign(aO) === av)
                  : (aQ = Math.abs(aO) < Math.abs(au))),
              aQ && ((ap = aE), (aq = aP), (ar = aF), (au = aO)));
          }
        }
        let aI = aa + aG,
          aJ = ab + aH;
        for (let aR = 0; aR < 8; aR++) {
          let aS = fi[aR],
            aT = ci[aR],
            aU = aG + aS,
            aV = aH + aT,
            aW = aF + (aS !== 0 && aT !== 0 ? 14 : 10);
          if (aW > ag || aU < -ae || aU > ae || aV < -ae || aV > ae) continue;
          let aX = (aV + ae) * af + aU + ae;
          if ((ak[aX] === am && ah[aX] <= aW) || !a9.canStep(aI, aJ, aI + aS, aJ + aT)) continue;
          ((ak[aX] = am), (ah[aX] = aW), (aj[aX] = aE));
          let aY = aW * 1024 + aX,
            aZ = ao++;
          for (; aZ > 0;) {
            let b0 = (aZ - 1) >> 1;
            if (al[b0] <= aY) break;
            ((al[aZ] = al[b0]), (aZ = b0));
          }
          al[aZ] = aY;
        }
      }
      if (ap < 0) return !1;
      Math.abs(au) >= 1 && ((this.side = Math.sign(au)), (this.sideUx = ac), (this.sideUy = ad));
      let aw = this.chain,
        ax = 0;
      for (let b1 = ap; b1 !== -1; b1 = aj[b1]) aw[ax++] = b1;
      let ay = aa,
        az = ab,
        aA = 1;
      ((this.pts[0] = aa), (this.pts[1] = ab));
      let aB = ax - 1;
      for (; aB > 0;) {
        let b2 = 0,
          b3 = 0,
          b4 = 0;
        for (; b2 < aB; b2++) {
          let b5 = aw[b2];
          if (
            ((b3 = aa + (b5 % af) - ae),
            (b4 = ab + (b5 - (b5 % af)) / af - ae),
            b2 === aB - 1 || this.clear(a9, ay, az, b3, b4))
          )
            break;
        }
        (this.line(a9, ay, az, b3, b4, aA - 1, af * 2),
          (aA = this.n),
          (ay = b3),
          (az = b4),
          (aB = b2));
      }
      return ((this.n = aA), aA >= 2);
    }
    ["clear"](a9, aa, ab, ac, ad) {
      let ae = aa,
        af = ab,
        ag = Math.abs(ac - aa),
        ah = Math.abs(ad - ab),
        aj = ac > aa ? 1 : -1,
        ak = ad > ab ? 1 : -1,
        al = ag - ah;
      for (; ae !== ac || af !== ad;) {
        let am = al * 2,
          an = ae,
          ao = af;
        if (
          (am > -ah && ((al -= ah), (an += aj)),
          am < ag && ((al += ag), (ao += ak)),
          !a9.canStep(ae, af, an, ao))
        )
          return !1;
        ((ae = an), (af = ao));
      }
      return !0;
    }
    ["extend"](a9, aa, ab, ac, ad) {
      if (!this.exact) return this.start(a9, aa, ab, aa * 25, ab * 25, ac, ad);
      let ae = this.tx + ac * gt * 25,
        af = this.ty + ad * gt * 25;
      return this.line(a9, aa, ab, Math.round(ae / 25), Math.round(af / 25), 0, gt + 2) &&
        this.n >= 2
        ? ((this.tx = ae), (this.ty = af), this.n)
        : this.bend(a9, aa, ab, ac, ad);
    }
    ["take"]() {
      return this.pts.slice(0, this.n * 2);
    }
  },
  di = 50,
  Dt = 32,
  yi = 0.55 * 25;
function mi(a9, aa, ab, ac, ad, ae) {
  let af = ad - ab,
    ag = ae - ac,
    ah = af * af + ag * ag,
    aj = ah > 0 ? ((a9 - ab) * af + (aa - ac) * ag) / ah : 0;
  return ((aj = aj < 0 ? 0 : aj > 1 ? 1 : aj), Math.hypot(a9 - ab - af * aj, aa - ac - ag * aj));
}
var ot = class {
  constructor() {
    ((this.on = !1),
      (this.stepping = !1),
      (this.path = null),
      (this.lx = 0),
      (this.ly = 0),
      (this.sx = 0),
      (this.sy = 0),
      (this.vx = 0),
      (this.vy = 0),
      (this.x0 = 0),
      (this.y0 = 0),
      (this.x1 = 0),
      (this.y1 = 0),
      (this.total = 0),
      (this.dir = 0),
      (this.wp = new Float64Array(Dt * 2)),
      (this.wl = new Float64Array(Dt)),
      (this.wn = 0),
      (this.wi = 0));
  }
};
function Bt(a9, aa, ab) {
  let ac = a9.path;
  if (ac === null) return 0;
  let ad = 0;
  for (let ae = a9.pi; ae * 2 < ac.length; ae++) {
    let af = ac[ae * 2] * 25,
      ag = ac[ae * 2 + 1] * 25;
    ((ad += Math.hypot(af - aa, ag - ab)), (aa = af), (ab = ag));
  }
  return ad;
}
function Ts(a9, aa, ab, ac, ad, ae = !1) {
  (aa.stepping
    ? ((aa.lx = a9.px), (aa.ly = a9.py), ad || ((aa.vx = a9.px), (aa.vy = a9.py)))
    : ad
      ? ((aa.vx = a9.px), (aa.vy = a9.py))
      : ((aa.lx = aa.vx = a9.px), (aa.ly = aa.vy = a9.py)),
    (aa.path = a9.path),
    (aa.x0 = aa.vx),
    (aa.y0 = aa.vy),
    (aa.x1 = ab),
    (aa.y1 = ac),
    (aa.total = aa.stepping && ad ? Bt(a9, aa.sx, aa.sy) : Bt(a9, aa.lx, aa.ly)),
    (aa.on = a9.path !== null && aa.total > 0),
    (aa.wn = 0),
    (aa.wi = 0),
    ae && aa.on && _i(a9, aa));
}
function _i(a9, aa) {
  let ab = a9.path,
    ac = aa.wp,
    ad = ab.length / 2 - 1,
    ae = 1;
  ((ac[0] = aa.x0), (ac[1] = aa.y0));
  let af = aa.x0,
    ag = aa.y0,
    ah = a9.pi;
  for (let ak = a9.pi + 1; ak <= ad && ae < Dt - 1; ak++) {
    let al = ak === ad ? aa.x1 : ab[ak * 2] * 25,
      am = ak === ad ? aa.y1 : ab[ak * 2 + 1] * 25,
      an = !0;
    for (let ao = ah; ao < ak; ao++)
      if (mi(ab[ao * 2] * 25, ab[ao * 2 + 1] * 25, af, ag, al, am) > yi) {
        an = !1;
        break;
      }
    an ||
      ((af = ab[(ak - 1) * 2] * 25),
      (ag = ab[(ak - 1) * 2 + 1] * 25),
      (ac[ae * 2] = af),
      (ac[ae * 2 + 1] = ag),
      ae++,
      (ah = ak));
  }
  ((ac[ae * 2] = aa.x1), (ac[ae * 2 + 1] = aa.y1), ae++);
  let aj = aa.wl;
  aj[0] = 0;
  for (let ap = 1; ap < ae; ap++)
    aj[ap] = aj[ap - 1] + Math.hypot(ac[ap * 2] - ac[ap * 2 - 2], ac[ap * 2 + 1] - ac[ap * 2 - 1]);
  ae <= 2 ||
    !(aj[ae - 1] > 0) ||
    ((aa.wn = ae), (aa.wi = 0), (aa.dir = K(ac[2] - ac[0], ac[3] - ac[1], aa.dir)));
}
function Es(a9, aa, ab) {
  if (a9.path !== aa.path) {
    ((aa.on = !1), a9.stepPath(ab));
    return;
  }
  ((aa.vx = a9.px),
    (aa.vy = a9.py),
    (a9.px = aa.sx = aa.lx),
    (a9.py = aa.sy = aa.ly),
    (aa.stepping = !0));
  try {
    let ag = a9.speed * ab,
      ah = a9.path;
    if ((a9.stepPath(ab), a9.path !== ah && a9.path !== null && aa.on && aa.path === a9.path)) {
      let aj = ag - Math.hypot(a9.px - aa.sx, a9.py - aa.sy);
      aj > 0.01 && a9.speed > 0 && a9.stepPath(aj / a9.speed);
    }
  } finally {
    aa.stepping = !1;
  }
  if (!aa.on) {
    a9.path !== null && ((a9.px = aa.vx), (a9.py = aa.vy));
    return;
  }
  if (a9.path === null) {
    aa.on = !1;
    return;
  }
  ((aa.lx = a9.px), (aa.ly = a9.py));
  let ac = aa.total > 0 ? Math.min(1, Math.max(0, 1 - Bt(a9, aa.lx, aa.ly) / aa.total)) : 1,
    ad,
    ae;
  if (aa.wn > 0) {
    let ak = aa.wp,
      al = aa.wl,
      am = ac * al[aa.wn - 1],
      an = aa.wi;
    for (; an < aa.wn - 2 && al[an + 1] < am;) an++;
    an !== aa.wi &&
      ((aa.wi = an),
      (aa.dir = K(ak[an * 2 + 2] - ak[an * 2], ak[an * 2 + 3] - ak[an * 2 + 1], aa.dir)));
    let ao = al[an + 1] - al[an],
      ap = ao > 0 ? Math.min(1, Math.max(0, (am - al[an]) / ao)) : 1;
    ((ad = ak[an * 2] + (ak[an * 2 + 2] - ak[an * 2]) * ap),
      (ae = ak[an * 2 + 1] + (ak[an * 2 + 3] - ak[an * 2 + 1]) * ap));
  } else ((ad = aa.x0 + (aa.x1 - aa.x0) * ac), (ae = aa.y0 + (aa.y1 - aa.y0) * ac));
  let af = di;
  if (ad - aa.lx > af || aa.lx - ad > af || ae - aa.ly > af || aa.ly - ae > af) {
    aa.on = !1;
    return;
  }
  ((aa.vx = ad), (aa.vy = ae), (a9.px = ad), (a9.py = ae), (a9.dir = aa.dir));
}
var Ss = new WeakMap();
function Ps(a9, aa) {
  if (typeof Image != "function" || !a9 || typeof a9.createTexture != "function") return null;
  let ab = Ss.get(a9);
  ab ||
    ((ab = new Map()),
    Ss.set(a9, ab),
    typeof a9.onRestored == "function" && a9.onRestored(() => ab.clear()));
  let ac = ab.get(aa);
  if (!ac) {
    ((ac = { state: 0, tex: null }), ab.set(aa, ac));
    let ad = ac,
      ae = new Image();
    ((ae.onload = () => {
      try {
        ((ad.tex = a9.createTexture(ae, { premultiplied: !1 })), (ad.state = 1));
      } catch {
        ad.state = 2;
      }
    }),
      (ae.onerror = () => {
        ad.state = 2;
      }),
      (ae.src = aa));
  }
  return ac.state === 1 ? ac.tex : null;
}
var xi = 300,
  Rs = 75,
  bi = 1.6,
  Ai = 3000,
  lt = 60,
  rt = 3,
  ki = 2,
  wi = 0,
  Mi = 0.4,
  Ti = 16711680,
  Ei = 500,
  Si = 6,
  Pi = 4,
  gs = 3,
  at = 350,
  Ds = 280,
  Ri = Math.cos(Math.PI / 4),
  Bs = 100,
  Is = 300,
  gi = 2,
  Di = 3,
  Bi = 4,
  Os = 5,
  Ii = 10,
  Oi = 17,
  vi = 26,
  Li = 25,
  Ni = 7;
function vs(a9, aa) {
  return w(a9) || aa === k;
}
function Ls(a9, aa) {
  return Math.floor(Math.random() * (aa - a9 + 1)) + a9;
}
var Fi = 14,
  Yi = "effect",
  Hi = "eid2501",
  Ui = 100,
  It = 15,
  Lt = new Set();
function Se(a9) {
  for (let aa of a9) Lt.add(aa);
}
function Ns(a9, aa) {
  let ab = Math.min(Math.max(a9, 0), 1);
  return Math.min(1, 2 * (aa === 0 ? 1 - ab : ab));
}
var Ci = 17,
  Fs = 8000,
  O = 2,
  Ys = 2,
  Hs = 0,
  Us = 0.3,
  j = 20,
  Ot = 900,
  Ki = { [a5]: T, [a6]: Y },
  Gi = V,
  vt = [],
  Wi = f(),
  ft = class {
    constructor(a9) {
      ((this.type = a9),
        (this.res = null),
        (this.key = ""),
        (this.owned = !1),
        (this.want = ""),
        (this.name = ""),
        (this.time = 100),
        (this.frames = 0),
        (this.frame = 0),
        (this.frameAt = 0),
        (this.seenReady = !1),
        (this.oy = 0));
    }
  },
  Cs = class {
    constructor(a9, aa) {
      ((this.id = a9),
        (this.kind = aa),
        (this.name = ""),
        (this.cfgId = 0),
        (this.level = 1),
        (this.hp = 1),
        (this.maxHp = 1),
        (this.dead = !1),
        (this.isSelf = !1),
        (this.tx = 0),
        (this.ty = 0),
        (this.px = 0),
        (this.py = 0),
        (this.dir = 0),
        (this.path = null),
        (this.pi = 0),
        (this.speed = 160),
        (this.baseSpeed = 160),
        (this.onTile = null),
        (this.onArrive = null),
        (this.glide = null),
        (this.status = i),
        (this.once = !1),
        (this.store = null),
        (this.sleeping = !1),
        (this.sleepFile = ""),
        (this.culled = !1),
        (this.keep = !1),
        (this.bodyPart = new ft(r)),
        (this.slots = null),
        (this.composite = !1),
        (this.composeDirty = !1),
        (this.onMount = !1),
        (this.riding = !1),
        (this.sitting = !1),
        (this.sitBroken = !1),
        (this.jumping = !1),
        (this.jumpWear = x),
        (this.lift = 0),
        (this.preMount = null),
        (this.preBody = null),
        (this.preMountId = 0),
        (this.preBodyOf = null),
        (this.preRideFile = ""),
        (this.preJump = null),
        (this.canRide = !1),
        (this.blank = null),
        (this._body = null),
        (this.clothesId = 0),
        (this.clothesRes = null),
        (this.clothesOn = !1),
        (this._cikeBody = 0),
        (this._look = vt),
        (this.scale = 1),
        (this.animNow = 0),
        (this.headY = 96),
        (this.headTarget = 96),
        (this.headKnown = !1),
        (this.headDirty = !0),
        (this.headDir = -1),
        (this.bodyW = 50),
        (this.alpha = 1),
        (this.removeAt = 0),
        (this.corpseMs = 0),
        (this.hpShownUntil = aa === a6 ? 0 : 1 / 0),
        (this.barFrom = 1),
        (this.barTo = 1),
        (this.barAt = 0),
        (this.sayText = ""),
        (this.sayAt = 0),
        (this.sayParts = null),
        (this.sayStyle = null),
        (this.sayMs = Fs),
        (this.sayBack = !0),
        (this.kneelUntil = 0),
        (this.kneelDir = -1),
        (this.noPick = !1),
        (this.noHit = !1),
        (this.noBar = !1),
        (this.mobType = 0),
        (this.pixelHit = !1),
        (this.gm = !1),
        (this.device = 0),
        (this.realm = 0),
        (this.langba = 0),
        (this.pkPeace = !1),
        (this.shownName = ""),
        (this.shownFrom = ""),
        (this.shownLevel = -1),
        (this.shownFlags = -1),
        (this.barY = 0),
        (this.nameY = 0),
        (this.nameTop = 0),
        (this.headTop = 0),
        (this.kbAt = 0),
        (this.kbX0 = 0),
        (this.kbY0 = 0),
        (this.kbX1 = 0),
        (this.kbY1 = 0),
        (this.kbOff = 0),
        (this.kbH = 0),
        (this.slAt = 0),
        (this.slMs = 0),
        (this.slX0 = 0),
        (this.slY0 = 0),
        (this.slX1 = 0),
        (this.slY1 = 0),
        (this.talk = ""),
        (this.title = ""),
        (this.nameStyle = null));
    }
    get ["moving"]() {
      return this.path !== null;
    }
    get ["body"]() {
      return this._body;
    }
    set ["body"](a9) {
      (a9 && this.pixelHit && (a9.keepAlpha = !0),
        a9 !== this._body && ((this._body = a9), (this.composeDirty = !0), (this.headKnown = !1)));
    }
    get ["look"]() {
      return this._look;
    }
    set ["look"](a9) {
      ((this._look = a9 || vt), (this.sitBroken = !1), (this.composeDirty = !0));
    }
    get ["cikeBody"]() {
      return this._cikeBody;
    }
    set ["cikeBody"](a9) {
      let aa = a9 > 0 ? a9 | 0 : 0;
      aa !== this._cikeBody && ((this._cikeBody = aa), (this.composeDirty = !0));
    }
    get ["cike"]() {
      return this._cikeBody > 0;
    }
    get ["frame"]() {
      return this.bodyPart.frame;
    }
    ["attach"](a9) {
      this.store !== a9 &&
        (this.blank !== null && (this.store.release(this.blank), (this.blank = null)),
        this.dropClothes(),
        (this.store = a9),
        (this.composeDirty = !0));
    }
    ["dispose"]() {
      let a9 = this.slots;
      if (a9 !== null) {
        for (let aa = 0; aa < t; aa++) a9[aa] !== null && this.dropPart(a9[aa]);
      }
      (this.dropPart(this.bodyPart),
        this.dropPreload(),
        this.dropClothes(),
        this.blank !== null && (this.store.release(this.blank), (this.blank = null)),
        (this.composite = !1),
        (this.riding = !1),
        (this.composeDirty = !0));
    }
    ["setTile"](a9, aa) {
      ((this.slAt = 0),
        (this.tx = a9),
        (this.ty = aa),
        (this.px = a9 * 25),
        (this.py = aa * 25),
        (this.path = null),
        (this.pi = 0),
        this.status === k && this.setStatus(i, 0));
    }
    ["walk"](a9, aa, ab) {
      if (a9.length < 4) return;
      (this.glide !== null && (this.glide.on = !1),
        (this.slAt = 0),
        (this.baseSpeed = aa),
        (this.speed = aa));
      let ac = 1;
      if (ab) {
        let ad = -1;
        for (let ae = 0; ae * 2 < a9.length; ae++)
          if (a9[ae * 2] === this.tx && a9[ae * 2 + 1] === this.ty) {
            ad = ae;
            break;
          }
        if (ad >= 0) ac = ad + 1;
        else {
          let af = a9[0] * 25 - this.px,
            ag = a9[1] * 25 - this.py,
            ah = Math.hypot(af, ag);
          ah > xi
            ? ((this.px = a9[0] * 25), (this.py = a9[1] * 25), (this.tx = a9[0]), (this.ty = a9[1]))
            : ah > Rs && (this.speed = aa * bi);
        }
        if (
          ac * 2 >= a9.length &&
          ((ac = a9.length / 2 - 1), this.px === a9[ac * 2] * 25 && this.py === a9[ac * 2 + 1] * 25)
        ) {
          this.stop();
          return;
        }
      } else
        this.path !== null &&
          this.pi * 2 < this.path.length &&
          this.path[this.pi * 2] === a9[0] &&
          this.path[this.pi * 2 + 1] === a9[1] &&
          (this.px !== a9[0] * 25 || this.py !== a9[1] * 25) &&
          (ac = 0);
      if (
        ((this.path = a9),
        (this.pi = ac),
        this.sitting && ((this.sitBroken = !0), (this.composeDirty = !0)),
        !this.dead && this.status !== k && !this.once && this.setStatus(k, 0),
        ab && this.kind === a5 && !this.isSelf)
      ) {
        let aj = this.glide || (this.glide = new ot()),
          ak = a9[a9.length - 2] * 25,
          al = a9[a9.length - 1] * 25;
        ((aj.dir = K(ak - this.px, al - this.py, this.dir)), Ts(this, aj, ak, al, !1, !0));
      }
    }
    ["stop"]() {
      ((this.path = null),
        (this.pi = 0),
        (this.px = this.tx * 25),
        (this.py = this.ty * 25),
        this.status === k && this.setStatus(i, 0));
    }
    ["stopAt"](a9, aa, ab) {
      if (this.path) {
        for (let ad = this.pi; ad * 2 < this.path.length; ad++)
          if (this.path[ad * 2] === a9 && this.path[ad * 2 + 1] === aa) {
            ((this.path = this.path.slice(0, (ad + 1) * 2)), (this.finalDir = ab));
            return;
          }
      }
      let ac = Math.hypot(a9 * 25 - this.px, aa * 25 - this.py);
      if (ac > 1 && ac <= Rs) {
        ((this.path = new Int16Array([this.tx, this.ty, a9, aa])),
          (this.pi = 1),
          (this.finalDir = ab));
        return;
      }
      (this.setTile(a9, aa), ab < 8 && (this.dir = ab));
    }
    ["setStatus"](a9, aa, ab = !1) {
      if (
        ((this.status = a9),
        (this.once = ab),
        (this.headDirty = !0),
        this.resolvePart(this.bodyPart, aa, !0),
        this.composite)
      ) {
        let ac = this.slots;
        for (let ad = 0; ad < t; ad++) {
          let ae = ac[ad];
          ae !== null && ae.res !== null && ad !== r && this.resolvePart(ae, aa, !0);
        }
      }
    }
    ["startJump"](a9, aa) {
      ((this.path = null),
        (this.pi = 0),
        (this.jumping = !0),
        (this.jumpWear = a9 ? B : y),
        this.sitting && (this.sitBroken = !0),
        this.recompose(aa),
        this.dead || this.setStatus(o, aa));
    }
    ["endJump"](a9) {
      this.jumping &&
        ((this.jumping = !1),
        (this.jumpWear = x),
        (this.lift = 0),
        this.recompose(a9),
        !this.dead && this.status === o && this.setStatus(this.path ? k : i, a9));
    }
    ["face"](a9, aa) {
      (a9 !== this.tx || aa !== this.ty) && (this.dir = d(a9 - this.tx, aa - this.ty));
    }
    ["die"](a9, aa, ab = !1) {
      ((this.dead = !0),
        (this.hp = 0),
        (this.path = null),
        (this.composeDirty = !0),
        this.setStatus(m, a9, !1),
        (this.removeAt = aa ? a9 + (this.corpseMs > 0 ? this.corpseMs : Ai) : 0),
        ab && this.knockBack(a9, Math.random() * Math.PI * 2, Ls(Bs, Is), Ls(Bs, Is)));
    }
    ["knockBack"](a9, aa, ab, ac) {
      let ad = Math.cos(aa);
      ((this.path = null),
        (this.pi = 0),
        (this.kbAt = a9 > 0 ? a9 : 1),
        (this.kbX0 = this.px),
        (this.kbY0 = this.py),
        (this.kbX1 = this.px + ab * ad),
        (this.kbY1 = this.py + ab * Math.sin(aa) * Ri),
        (this.kbOff = (ab / 10) * ad),
        (this.kbH = ac));
    }
    ["stepKnockBack"](a9) {
      let aa = a9 - this.kbAt,
        ab = this.kbX1 + this.kbOff,
        ac = this.kbY1 - this.kbH / 10;
      if (aa < at) {
        let ad = aa / at - 1,
          ae = Math.sqrt(1 - ad * ad);
        ((this.px = this.kbX0 + (ab - this.kbX0) * ae),
          (this.py = this.kbY0 + (ac - this.kbY0) * ae));
        let af = ab !== this.kbX0 ? ae * ae : ae;
        this.lift = this.py - (this.kbY0 + (this.kbY1 - this.kbH - this.kbY0) * af);
      } else {
        if (aa < at + Ds) {
          let ag = (aa - at) / Ds,
            ah = 1 - Math.sqrt(1 - ag * ag);
          ((this.px = ab + (this.kbX1 - ab) * ah),
            (this.py = ac + (this.kbY1 - ac) * ah),
            (this.lift = this.py - (this.kbY1 - this.kbH + this.kbH * ah)));
        } else ((this.px = this.kbX1), (this.py = this.kbY1), (this.lift = 0), (this.kbAt = 0));
      }
    }
    ["slideTo"](a9, aa, ab, ac) {
      ((this.path = null),
        (this.pi = 0),
        this.glide !== null && (this.glide.on = !1),
        (this.tx = a9),
        (this.ty = aa));
      let ad = a9 * 25,
        ae = aa * 25,
        af = Math.hypot(ad - this.px, ae - this.py);
      if ((this.status === k && this.setStatus(i, ac), af < 1 || !(ab > 0))) {
        ((this.px = ad), (this.py = ae), (this.slAt = 0));
        return;
      }
      ((this.slAt = ac > 0 ? ac : 1),
        (this.slMs = (af / ab) * 1000),
        (this.slX0 = this.px),
        (this.slY0 = this.py),
        (this.slX1 = ad),
        (this.slY1 = ae));
    }
    ["stepSlide"](a9) {
      let aa = Math.min(1, (a9 - this.slAt) / this.slMs),
        ab = aa >= 1 ? 1 : 1 - Math.pow(2, -10 * aa);
      ((this.px = this.slX0 + (this.slX1 - this.slX0) * ab),
        (this.py = this.slY0 + (this.slY1 - this.slY0) * ab),
        aa >= 1 && (this.slAt = 0));
    }
    ["revive"](a9, aa, ab, ac) {
      ((this.dead = !1),
        (this.hp = ab),
        (this.alpha = 1),
        (this.removeAt = 0),
        (this.corpseMs = 0),
        (this.kbAt = 0),
        (this.lift = 0),
        (this.composeDirty = !0),
        this.setTile(a9, aa),
        this.setStatus(i, ac));
    }
    ["update"](a9, aa) {
      (this.kbAt > 0
        ? this.stepKnockBack(a9)
        : this.slAt > 0
          ? this.stepSlide(a9)
          : this.path && this.stepWalk(aa),
        this.preMount !== null && !this.canRide && this.rideReady() && (this.composeDirty = !0),
        this.clothesRes !== null &&
          !this.clothesOn &&
          this.clothesRes.ready &&
          (this.composeDirty = !0));
      let ab = this.preJump;
      (ab !== null &&
        ab.ready &&
        this.jumping &&
        !this.dead &&
        this.canRide &&
        this.bodyPart.key !== "" &&
        this.bodyPart.res !== ab &&
        (this.composeDirty = !0),
        this.composeDirty && this.recompose(a9));
      let ac = this.curBody();
      if (
        (ac !== null && ac.ready
          ? this.blank !== null && (this.store.release(this.blank), (this.blank = null))
          : this.blank === null &&
            this.store !== null &&
            (this.blank = this.store.acquire(Yi, Hi, Ui)),
        this.kneelUntil > 0 &&
          a9 >= this.kneelUntil &&
          ((this.kneelUntil = 0),
          this.kneelDir >= 0 && this.path === null && (this.dir = this.kneelDir),
          (this.kneelDir = -1)),
        this.sitting || this.kneelUntil > 0
          ? this.status === i && this.path === null && this.setStatus(n, a9)
          : this.status === n && this.setStatus(this.path ? k : i, a9),
        this.stepAnimation(a9),
        (this.headDirty || this.dir !== this.headDir) && this.measureHead(),
        this.headY !== this.headTarget)
      ) {
        let ad = this.headTarget - this.headY;
        this.headY = Math.abs(ad) < 0.5 ? this.headTarget : this.headY + ad * Math.min(1, aa * Fi);
      }
    }
    ["stepWalk"](a9) {
      let aa = this.glide;
      aa !== null && aa.on ? Es(this, aa, a9) : this.stepPath(a9);
    }
    ["walkFacing"](a9, aa, ab) {
      let ac = d(aa, ab),
        ad = this.dir,
        ae = (this.pi + 1) * 2;
      return ac === ad || ae >= a9.length || (((ac - ad) & 7) !== 1 && ((ad - ac) & 7) !== 1)
        ? ac
        : K((a9[ae] - this.tx) * 25, (a9[ae + 1] - this.ty) * 25, ad) === ad
          ? ad
          : ac;
    }
    ["stepPath"](a9) {
      let aa = this.path,
        ab = this.speed * a9,
        ac = 0;
      for (; ab > 0 && this.pi * 2 < aa.length;) {
        let ad = aa[this.pi * 2],
          ae = aa[this.pi * 2 + 1],
          af = ad * 25 - this.px,
          ag = ae * 25 - this.py,
          ah = Math.hypot(af, ag);
        if (
          (ah > 0.01 &&
            (this.dir = this.kind === a5 && !this.isSelf ? this.walkFacing(aa, af, ag) : d(af, ag)),
          ah > ab)
        ) {
          ((this.px += (af / ah) * ab), (this.py += (ag / ah) * ab));
          break;
        }
        if (
          ((ab -= ah),
          (this.px = ad * 25),
          (this.py = ae * 25),
          (this.tx = ad),
          (this.ty = ae),
          this.pi++,
          this.speed !== this.baseSpeed && (this.speed = this.baseSpeed),
          this.onTile && (this.onTile(this), this.path !== aa))
        ) {
          if (this.path === null || this.px !== ad * 25 || this.py !== ae * 25 || ++ac > 4) return;
          aa = this.path;
        }
      }
      this.pi * 2 >= aa.length &&
        ((this.path = null),
        (this.pi = 0),
        this.finalDir !== void 0 && this.finalDir < 8 && (this.dir = this.finalDir),
        (this.finalDir = void 0),
        this.status === k && this.setStatus(i, 0),
        this.onArrive && this.onArrive(this));
    }
    ["rideReady"]() {
      let a9 = this.preMount,
        aa = this.preBody;
      return a9 !== null && a9.ready && (aa === null || aa.ready || aa.failed);
    }
    ["curBody"]() {
      return this.clothesOn ? this.clothesRes : this._body;
    }
    ["dropClothes"]() {
      (this.clothesRes !== null && this.store !== null && this.store.release(this.clothesRes),
        (this.clothesRes = null),
        (this.clothesId = 0),
        (this.clothesOn = !1));
    }
    ["dropPreload"]() {
      let a9 = this.store;
      (a9 !== null &&
        (this.preMount !== null && a9.release(this.preMount),
        this.preBody !== null && a9.release(this.preBody),
        this.preJump !== null && a9.release(this.preJump)),
        (this.preMount = null),
        (this.preBody = null),
        (this.preJump = null),
        (this.preMountId = 0),
        (this.preBodyOf = null),
        (this.preRideFile = ""),
        (this.canRide = !1));
    }
    ["dropPart"](a9) {
      (a9.owned && a9.res !== null && this.store !== null && this.store.release(a9.res),
        (a9.res = null),
        (a9.owned = !1),
        (a9.key = ""),
        (a9.want = ""),
        (a9.name = ""),
        (a9.frames = 0),
        (a9.seenReady = !1));
    }
    ["setPartRes"](a9, aa, ab) {
      let ac = a9.type === r ? this.curBody() : null;
      if (!(a9.key === aa && (aa !== "" || a9.res === ac))) {
        if ((this.dropPart(a9), aa === "")) a9.res = ac;
        else {
          if (ab !== null) ((a9.res = ab), (a9.key = aa));
          else {
            let ad = aa.indexOf("/");
            ((a9.res = this.store.acquire(
              aa.slice(0, ad),
              aa.slice(ad + 1),
              this.isSelf ? Ot : It,
            )),
              this.pixelHit && a9.res && (a9.res.keepAlpha = !0),
              (a9.owned = !0),
              (a9.key = aa));
          }
        }
      }
    }
    ["recompose"](a9) {
      ((this.composeDirty = !1), (this.headDirty = !0));
      let aa = this.store,
        ab = this._cikeBody,
        ac = ab > 0 ? 0 : p(this._look),
        ad = aa === null || ab > 0 ? 0 : ac > 0 ? ac : e(this._look);
      (ad !== this.clothesId &&
        (this.dropClothes(),
        ad > 0 &&
          ((this.clothesRes = aa.acquire("clothes", "mid" + ad, this.isSelf ? Ot : It)),
          this.pixelHit && this.clothesRes && (this.clothesRes.keepAlpha = !0),
          (this.clothesId = ad))),
        (this.clothesOn = this.clothesRes !== null && this.clothesRes.ready));
      let ae = this.curBody(),
        af = ae !== null ? ae.file : "",
        ag = ac > 0 ? vt : this._look,
        ah = h(ag, af, this.dead, !1, !this.sitBroken, Wi, this.jumpWear, ab);
      if (((this.onMount = ah.onMount), (this.sitting = ah.sitting), aa === null)) {
        ((this.riding = !1),
          this.setPartRes(this.bodyPart, "", null),
          this.resolvePart(this.bodyPart, a9, !1));
        return;
      }
      let aj = ab > 0 ? "mid" + ab : af;
      if (
        (ah.mount !== this.preMountId || ae !== this.preBodyOf || aj !== this.preRideFile) &&
        (this.dropPreload(), ah.mount > 0)
      ) {
        let ao = this.isSelf ? Ot : It,
          ap = M(aj);
        ((this.preRideFile = aj),
          (this.preMount = aa.acquire("clothes", "mid" + ah.mount, ao)),
          this.preMount && (this.preMount.keepAlpha = !0),
          (this.preBody = ap ? aa.acquire("clothes", ap, ao) : null),
          (this.preJump = ab > 0 ? aa.acquire("clothes", aj, ao) : null),
          (this.preMountId = ah.mount),
          (this.preBodyOf = ae));
      }
      ((this.canRide = this.rideReady()),
        this.canRide &&
          (h(ag, aj, this.dead, !0, !this.sitBroken, ah, this.jumpWear, ab),
          (this.preBody === null || this.preBody.failed) && (ah.files[r] = "")));
      let ak = this.preBody;
      if (ab > 0 && ah.files[r] === "clothes/" + aj) {
        let aq = this.preJump;
        aq !== null && aq.ready ? (ak = aq) : (ah.files[r] = "clothes/" + M(aj));
      }
      this.riding = ah.riding;
      let al = ah.files,
        am = !1;
      for (let ar = 0; ar < t; ar++)
        if (ar !== r && al[ar] !== "") {
          am = !0;
          break;
        }
      (am &&
        this.slots === null &&
        ((this.slots = new Array(t).fill(null)), (this.slots[r] = this.bodyPart)),
        (this.composite = am),
        ab > 0 && al[r] === ""
          ? this.dropPart(this.bodyPart)
          : this.setPartRes(this.bodyPart, al[r], ak),
        this.resolvePart(this.bodyPart, a9, !1));
      let an = this.slots;
      if (an !== null)
        for (let au = 0; au < t; au++) {
          if (au === r) continue;
          let av = an[au];
          if (al[au] === "") {
            av !== null && this.dropPart(av);
            continue;
          }
          (av === null && (av = an[au] = new ft(au)),
            this.setPartRes(av, al[au], au === q ? this.preMount : null),
            (av.oy = J(au, ah.onMount)),
            this.resolvePart(av, a9, !1));
        }
    }
    ["resolvePart"](a9, aa, ab) {
      let ac = a9.res,
        ad = F(a9.type, this.status),
        ae = ad !== a9.want,
        af = a9.name === "";
      ((a9.want = ad), (a9.seenReady = ac !== null && ac.ready));
      let ag = "",
        ah;
      if (a9.seenReady) {
        if (((ah = ac.status(ad)), ah)) ag = ad;
        else {
          let al = G(a9.type, ad, this._cikeBody > 0 && this.jumping);
          (al === l && !ac.status(l) && (al = i),
            (ah = al ? ac.status(al) : void 0),
            ah && (ag = al));
        }
      }
      if (ag === "") {
        ((a9.name = ""), (a9.frames = 0), ab && ((a9.frame = 0), (a9.frameAt = aa)));
        return;
      }
      ((this.headDirty = !0),
        (a9.name = ag),
        (a9.time = Math.max(ah.time, 16)),
        (a9.frames = ah.frames));
      let aj = this.bodyPart,
        ak = vs(ad, ag);
      ((ab ? ae || !ak : ae || af) &&
        (!ab && a9 !== aj && aj.name !== "" && aj.frames === a9.frames && aj.time === a9.time
          ? ((a9.frame = aj.frame), (a9.frameAt = aj.frameAt))
          : ((a9.frame = 0), (a9.frameAt = aa))),
        a9.frame >= a9.frames && (a9.frame = ak ? 0 : a9.frames - 1));
    }
    ["stepPart"](a9, aa) {
      let ab = a9.res;
      if (
        ab === null ||
        (ab.ready !== a9.seenReady && this.resolvePart(a9, aa, !1), a9.frames === 0)
      )
        return !1;
      a9.frameAt === 0 && (a9.frameAt = aa);
      let ac = a9.time;
      if (aa - a9.frameAt < ac) return !1;
      let ad = vs(a9.want, a9.name);
      do
        if (((a9.frameAt += ac), a9.frame++, a9.frame >= a9.frames)) {
          if (!ad) return ((a9.frame = a9.frames - 1), (a9.frameAt = aa), !0);
          a9.frame = 0;
        }
      while (aa - a9.frameAt >= ac);
      return !1;
    }
    ["stepAnimation"](a9) {
      this.animNow = a9;
      let aa = this.stepPart(this.bodyPart, a9);
      if (this.composite) {
        let ab = this.slots;
        for (let ac = 0; ac < t; ac++) {
          let ad = ab[ac];
          ad !== null && ac !== r && this.stepPart(ad, a9);
        }
      }
      aa &&
        this.status !== m &&
        !(this.jumping && this.status === o) &&
        this.setStatus(this.path ? k : i, a9);
    }
    ["measureHead"]() {
      ((this.headDirty = !1), (this.headDir = this.dir));
      let a9 = 0,
        aa = !1,
        ab = this.composite ? this.slots : null;
      for (let ac = 0; ac < t; ac++) {
        let ad = ab !== null ? ab[ac] : ac === r ? this.bodyPart : null;
        if (ad === null || ad.name === "" || E(ac)) continue;
        let ae = ad.res,
          af = w(ad.want) || ae.frame(i, this.viewDir(), 0) === null ? ad.name : i,
          ag = I(ac, af, this.viewDir());
        for (let ah = 0; ah < 16; ah++) {
          let aj = ae.frame(af, ag, ah);
          if (
            aj === null ||
            (ac === q && (aj = L(ae.file, af, ag, aj)),
            aj.ty - ad.oy > a9 && (a9 = aj.ty - ad.oy),
            ac === r && (this.bodyW = aj.w * this.scale),
            (aa = !0),
            ah + 1 >= ad.frames && af === ad.name)
          )
            break;
        }
      }
      aa &&
        ((a9 *= this.scale),
        (this.headTarget = a9),
        this.headKnown || ((this.headY = a9), (this.headKnown = !0)));
    }
    ["viewDir"]() {
      return this.kind === a7 && this.mobType === Os ? 0 : this.dir;
    }
    ["partFrame"](a9) {
      if (a9.name === "") return null;
      let aa = I(a9.type, a9.name, this.viewDir()),
        ab = a9.res.frame(a9.name, aa, a9.frame);
      return a9.type === q ? L(a9.res.file, a9.name, aa, ab) : ab;
    }
    ["currentFrame"]() {
      let a9 = this.bodyPart,
        aa = a9.res;
      return aa === null || !aa.ready
        ? null
        : this.partFrame(a9) || aa.frame(i, this.viewDir(), 0) || aa.frame(i, 0, 0);
    }
    ["draw"](a9, aa, ab) {
      let ac = Math.round(this.px),
        ad = Math.round(this.py),
        ae = ad - Math.round(this.lift),
        af = this.alpha * (ab ? 0.5 : 1);
      if (aa && aa.tex) {
        let aj = this.scale;
        a9.draw(
          aa.tex,
          aa.sx,
          aa.sy,
          aa.w,
          aa.h,
          ac - aa.tx * aj,
          ad - aa.ty * aj,
          aa.w * aj,
          aa.h * aj,
          af * 0.8,
          !1,
          0,
          16777215,
        );
      }
      let ag = this.scale,
        ah = !1;
      if (this.composite) {
        let ak = this.slots,
          al = u(this.viewDir());
        for (let am = 0; am < t; am++) {
          let an = al[am],
            ao = ak[an];
          if (ao === null || ao.res === null) continue;
          let ap = an === r ? this.currentFrame() : this.partFrame(ao);
          if (ap === null || ap.tex === null) continue;
          let aq = an === q ? ad : ae;
          if (an === s && ao.frames > 1 && Lt.size > 0 && w(ao.name) && Lt.has(ao.res.file)) {
            let ar = ao.res.frame(
              ao.name,
              I(an, ao.name, this.viewDir()),
              (ao.frame + 1) % ao.frames,
            );
            if (ar !== null && ar.tex !== null) {
              let au = (this.animNow - ao.frameAt) / ao.time;
              (a9.draw(
                ap.tex,
                ap.sx,
                ap.sy,
                ap.w,
                ap.h,
                ac - ap.tx * ag,
                aq + (ao.oy - ap.ty) * ag,
                ap.w * ag,
                ap.h * ag,
                af * Ns(au, 0),
                ap.flip,
                0,
                16777215,
              ),
                a9.draw(
                  ar.tex,
                  ar.sx,
                  ar.sy,
                  ar.w,
                  ar.h,
                  ac - ar.tx * ag,
                  aq + (ao.oy - ar.ty) * ag,
                  ar.w * ag,
                  ar.h * ag,
                  af * Ns(au, 1),
                  ar.flip,
                  0,
                  16777215,
                ));
              continue;
            }
          }
          (a9.draw(
            ap.tex,
            ap.sx,
            ap.sy,
            ap.w,
            ap.h,
            ac - ap.tx * ag,
            aq + (ao.oy - ap.ty) * ag,
            ap.w * ag,
            ap.h * ag,
            af,
            ap.flip,
            0,
            16777215,
          ),
            an === r && (ah = !0));
        }
      } else {
        let av = this.currentFrame();
        av !== null &&
          av.tex !== null &&
          (a9.draw(
            av.tex,
            av.sx,
            av.sy,
            av.w,
            av.h,
            ac - av.tx * ag,
            ae - av.ty * ag,
            av.w * ag,
            av.h * ag,
            af,
            av.flip,
            0,
            16777215,
          ),
          (ah = !0));
      }
      if (!ah && !this.dead && this.blank !== null && this.blank.ready) {
        let aw = this.blank.frame(i, 0, 0);
        aw &&
          aw.tex &&
          a9.draw(
            aw.tex,
            aw.sx,
            aw.sy,
            aw.w,
            aw.h,
            ac - aw.tx * ag,
            ae - aw.ty * ag,
            aw.w * ag,
            aw.h * ag,
            af,
            !1,
            0,
            16777215,
          );
      }
    }
    ["ghostParts"](a9, aa = !1) {
      let ab = !1;
      if (!this.composite) {
        let ae = this.currentFrame();
        return (ae !== null && ae.tex !== null && (ab = a9.add(ae, -ae.tx, -ae.ty, !1)), ab);
      }
      let ac = this.slots,
        ad = u(this.viewDir());
      for (let af = 0; af < t; af++) {
        let ag = ad[af],
          ah = ac[ag];
        if (ah === null || ah.res === null || E(ag) || (aa && ag !== r)) continue;
        let aj = ag === r ? this.currentFrame() : this.partFrame(ah);
        aj === null ||
          aj.tex === null ||
          (a9.add(aj, -aj.tx, ah.oy - aj.ty, ag === q) && (ab = !0));
      }
      return ab;
    }
    ["drawOverhead"](a9, aa, ab, ac, ad = 0) {
      if (this.dead || this.alpha < 1) return;
      let ae = this.headTop - this.nameTop;
      (this.layoutHead(), (this.headTop = this.nameTop + Math.min(ae, 0)));
      let af = Math.round(this.px);
      if (this.hasBar()) {
        let ag = Math.round(lt * this.barRatio(ab));
        (a9.fillRect(af - lt / 2, this.barY, lt, rt, wi, Mi),
          a9.fillRect(af - lt / 2, this.barY, ag, rt, Ti, 1));
      }
      if (this.name) {
        let ah =
            this.nameStyle ||
            (this.isSelf
              ? Gi
              : this.kind === a7
                ? this.mobType === Os
                  ? a1
                  : a2(this.level, ad)
                : Ki[this.kind]),
          aj = aa.get(this.headName(), ah);
        if (aj) {
          if (
            (a9.draw(
              aj.tex,
              aj.sx,
              aj.sy,
              aj.w,
              aj.h,
              af - (aj.w >> 1),
              this.nameY,
              aj.w,
              aj.h,
              1,
              !1,
              0,
              16777215,
            ),
            this.kind === a5 &&
              aj.w > 0 &&
              (this.device !== 0 || this.realm !== 0) &&
              this._cikeBody === 0)
          ) {
            let ak = af - (aj.w >> 1) + gs;
            (this.device !== 0 && (ak = this.drawDeviceTag(a9, aa, af, aj, ak)),
              this.realm !== 0 && this.drawRealm(a9, ak, aj));
          }
          if (this.title !== "" && this.kind === a6) {
            let al = aa.get(this.title, Z);
            al &&
              a9.draw(
                al.tex,
                al.sx,
                al.sy,
                al.w,
                al.h,
                af - (al.w >> 1),
                this.nameTop,
                al.w,
                al.h,
                1,
                !1,
                0,
                16777215,
              );
          }
        }
      }
      this.sayText !== "" && this.drawTalk(a9, aa, ab, af);
    }
    ["say"](a9, aa, ab = null, ac = Fs, ad = !0) {
      let ae = a9.search(/[\r\n]/);
      ((this.sayText = ae < 0 ? a9 : a9.slice(0, ae)),
        (this.sayParts = null),
        (this.sayAt = aa),
        (this.sayStyle = ab),
        (this.sayMs = ac),
        (this.sayBack = ad));
    }
    ["kneel"](a9, aa) {
      (this.kneelUntil === 0 && (this.kneelDir = this.dir),
        (this.kneelUntil = a9),
        (this.dir = aa & 7));
    }
    ["drawDeviceTag"](a9, aa, ab, ac, ad) {
      let ae = ds[this.device],
        af = ae ? aa.get(ae.text, ae.style) : null;
      if (!af || !af.w) return ad;
      let ag = ys(ab, ac.w, this.nameY, ac.h, af.w, af.h);
      return (
        a9.draw(af.tex, af.sx, af.sy, af.w, af.h, ag.x, ag.y, af.w, af.h, 1, !1, 0, 16777215),
        Math.min(ad, ag.x + gs)
      );
    }
    ["drawRealm"](a9, aa, ab) {
      let ac = ks(a9, this.realm);
      if (!ac) return;
      let ad = As(aa, this.nameY, ab.h);
      a9.draw(ac, 0, 0, ac.width, ac.height, ad.x, ad.y, z, z, 1, !1, 0, 16777215);
    }
    ["drawTalk"](a9, aa, ab, ac) {
      if (ab - this.sayAt > this.sayMs) {
        this.sayText = "";
        return;
      }
      if (this.sayParts) {
        this.drawTalkParts(a9, aa, ac);
        return;
      }
      let ad = aa.get(this.sayText, this.sayStyle || a0);
      if (!ad || !ad.w) return;
      let ae = ad.w + O * 2,
        af = ad.h + O * 2,
        ag = this.headTop - Ys - af;
      (this.sayBack && a9.fillRect(ac - (ae >> 1), ag, ae, af, Hs, Us),
        a9.draw(
          ad.tex,
          ad.sx,
          ad.sy,
          ad.w,
          ad.h,
          ac - (ae >> 1) + O,
          ag + O,
          ad.w,
          ad.h,
          1,
          !1,
          0,
          16777215,
        ));
    }
    ["drawTalkParts"](a9, aa, ab) {
      let ac = this.sayStyle || a0,
        ad = [],
        ae = 0,
        af = j;
      for (let al of this.sayParts)
        if (typeof al == "string") {
          if (al.trim() === "") {
            ae += al.length * 4;
            continue;
          }
          let am = aa.get(al, ac);
          if (!am || !am.w) return;
          (ad.push({ label: am, x: ae }), (ae += am.w), (af = Math.max(af, am.h)));
        } else (ad.push({ tex: Ps(a9, al.url), x: ae }), (ae += j));
      let ag = ae + O * 2,
        ah = af + O * 2,
        aj = ab - (ag >> 1) + O,
        ak = this.headTop - Ys - ah + O;
      this.sayBack && a9.fillRect(ab - (ag >> 1), ak - O, ag, ah, Hs, Us);
      for (let an of ad)
        if (an.label) {
          let ao = an.label;
          a9.draw(
            ao.tex,
            ao.sx,
            ao.sy,
            ao.w,
            ao.h,
            aj + an.x,
            ak + ((af - ao.h) >> 1),
            ao.w,
            ao.h,
            1,
            !1,
            0,
            16777215,
          );
        } else
          an.tex &&
            a9.draw(
              an.tex,
              0,
              0,
              an.tex.width,
              an.tex.height,
              aj + an.x,
              ak + ((af - j) >> 1),
              j,
              j,
              1,
              !1,
              0,
              16777215,
            );
    }
    ["hasBar"]() {
      return this.kind !== a6 && this.maxHp > 0 && !this.noBar && this._cikeBody === 0;
    }
    ["layoutHead"]() {
      let a9 = Math.round(this.py - this.lift - this.headY) - Si;
      if (((this.barY = a9 - rt), this.hasBar() && (a9 -= rt + ki), this.name)) {
        let aa = this.nameStyle;
        ((this.nameY = a9 - us(aa !== null && aa.size ? aa.size : 12) + Pi),
          (this.nameTop = this.title !== "" && this.kind === a6 ? this.nameY - Ci : this.nameY));
      } else ((this.nameY = a9), (this.nameTop = a9));
      this.headTop = this.nameTop;
    }
    ["barRatio"](a9) {
      let aa = Math.max(0, Math.min(1, this.hp / this.maxHp)),
        ab = (a9 - this.barAt) / Ei,
        ac = ab >= 1 ? this.barTo : this.barFrom + (this.barTo - this.barFrom) * ab * (2 - ab);
      return (
        aa !== this.barTo && ((this.barFrom = ac), (this.barTo = aa), (this.barAt = a9), (ab = 0)),
        ab < 1 &&
          (ac =
            this.barFrom + (this.barTo - this.barFrom) * Math.max(ab, 0) * (2 - Math.max(ab, 0))),
        ac
      );
    }
    ["headName"]() {
      let a9 = this.kind === a7 ? this.mobType : this.gm && this._cikeBody === 0 ? 1 : 0;
      if (
        this.shownFrom !== this.name ||
        this.shownLevel !== this.level ||
        this.shownFlags !== a9
      ) {
        ((this.shownFrom = this.name), (this.shownLevel = this.level), (this.shownFlags = a9));
        let aa = this.name;
        (this.kind === a7
          ? (a9 !== vi && a9 !== Li && a9 !== Ni && (aa += "[LV" + this.level + "]"),
            a9 === gi
              ? (aa = "【Tinh anh】" + aa)
              : a9 === Di || a9 === Ii || a9 === Oi
                ? (aa = "【BOSS】" + aa)
                : a9 === Bi && (aa = "【Có thể bắt】" + aa))
          : this.kind === a5 && (aa = (a9 === 1 ? N : "") + aa),
          (this.shownName = aa));
      }
      return this.shownName;
    }
    ["hit"](a9, aa) {
      let ab = Math.round(this.px),
        ac = Math.round(this.py),
        ad = ac - Math.round(this.lift),
        ae = !1,
        af = this.composite ? this.slots : null;
      for (let ag = 0; ag < t; ag++) {
        if (E(ag)) continue;
        let ah = null,
          aj = 0;
        if (
          (ag === r
            ? (ah = this.currentFrame())
            : af !== null &&
              af[ag] !== null &&
              af[ag].res !== null &&
              ((ah = this.partFrame(af[ag])), (aj = af[ag].oy)),
          ah === null)
        )
          continue;
        ae = !0;
        let ak = this.scale,
          al = ab - ah.tx * ak,
          am = (ag === q ? ac : ad) + (aj - ah.ty) * ak;
        if (a9 >= al && a9 < al + ah.w * ak && aa >= am && aa < am + ah.h * ak) {
          if ((!this.pixelHit && ag !== q) || !ah.alpha) return !0;
          let an = Math.floor((a9 - al) / ak),
            ao = Math.floor((aa - am) / ak),
            ap = ah.flip ? ah.sx + ah.w - 1 - an : ah.sx + an;
          if (ah.alpha[(ah.sy + ao) * ah.aw + ap] !== 0) return !0;
        }
      }
      return (
        !ae &&
        a9 >= ab - 20 * this.scale &&
        a9 < ab + 20 * this.scale &&
        aa >= ad - 80 * this.scale &&
        aa < ad + 5
      );
    }
  };
export {
  cs as a,
  $i as b,
  Vi as c,
  te as d,
  ee as e,
  he as f,
  ui as g,
  ne as h,
  oe as i,
  le as j,
  K as k,
  Ms as l,
  ot as m,
  Ts as n,
  Se as o,
  Cs as p,
};
