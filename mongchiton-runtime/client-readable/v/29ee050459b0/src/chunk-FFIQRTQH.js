import {
  d as c,
  e as d,
  f as e,
  g as f,
  h as i,
  i as k,
  j as l,
  k as m,
  l as n,
  m as o,
  n as p,
} from "./chunk-NOBUJN2N.js";
var D = "stand",
  M = "walk",
  z = "attack",
  Q = "mount_attack",
  _t = "injured",
  et = "death",
  nt = "sit",
  V = "jump",
  ot = 7,
  rt = 26;
function xt(r) {
  for (let s = 0; s < r.length; s++) if (r[s].kind === rt) return r[s].avatar;
  return 0;
}
var T = 0,
  N = 1,
  A = 2,
  J = 3,
  y = 4,
  Y = 5,
  h = 6,
  g = 7,
  X = 8,
  it = [-100, 0, 22, -21, -23, -22, 29, 29],
  st = [-100, 0, 22, 21, 24, 23, 29, 29];
function ct(r) {
  return r === 3 || r === 4 || r === 5;
}
function Z(r) {
  let s = [];
  for (let u = 0; u < X; u++) s.push(u);
  return (s.sort((x, E) => r[x] - r[E] || x - E), Uint8Array.from(s));
}
var at = Z(it),
  Ot = Z(st);
function Tt(r) {
  return ct(r) ? Ot : at;
}
function mt(r) {
  return r === D || r === M || r === nt;
}
var j = 0,
  At = 1,
  $ = 2;
function tt(r) {
  return r === h || r === g;
}
function Nt(r, s) {
  if (tt(r)) return D;
  if (r === T) {
    if (s === V) return M;
    if (s === z) return Q;
  }
  return s;
}
function ht(r, s, u) {
  return r === T && s === Q ? z : u && r === N && s === V ? M : r === N || r === T ? D : "";
}
function Pt(r, s, u) {
  return tt(r) || s === et ? 0 : u;
}
var ft = -18;
function Et(r, s) {
  return r === h && s ? ft : 0;
}
var ut = {
    mid777837122: {
      stand: [
        [0, 30],
        [0, 0],
        [0, 0],
        [0, 0],
        [0, 0],
      ],
      injured: [
        [0, 15],
        [10, -6],
        [20, 0],
        [16, 8],
        [0, 0],
      ],
      attack: [
        [0, 12],
        [36, -18],
        [52, 0],
        [42, 18],
        [0, 10],
      ],
    },
  },
  q = new WeakMap();
function Rt(x, E, K, L) {
  let P = ut[x.slice(x.lastIndexOf("/") + 1)];
  if (!P || !P[E] || !L) return L;
  let R = q.get(L);
  if (!R) {
    let [a0, a1] = P[E][K > 4 ? 8 - K : K];
    ((R = Object.create(L, { tx: { value: L.tx - (K > 4 ? -a0 : a0) }, ty: { value: L.ty - a1 } })),
      q.set(L, R));
  }
  return R;
}
function lt(r) {
  return /^mid\d+$/.test(r) ? "midm" + r.slice(3) : "";
}
function dt(r) {
  for (let s = 0; s < r.length; s++) if (r[s].kind === l) return r[s].avatar;
  return 0;
}
function kt(r, s) {
  let u = dt(s || []);
  return u > 0 ? "mid" + u : r;
}
function Kt() {
  return { files: new Array(X).fill(""), onMount: !1, riding: !1, sitting: !1, mount: 0 };
}
function Lt(a0, a1, a2, a3, a4, a5, a6, a7) {
  (a6 === void 0 && (a6 = j), a7 === void 0 && (a7 = 0));
  let a8 = 0,
    a9 = 0,
    aa = 0,
    ab = 0,
    ac = 0,
    ad = 0,
    ae = 0,
    af = "",
    ag = "",
    ah = 0;
  for (let an = 0; an < a0.length; an++) {
    let ao = a0[an].avatar;
    switch (a0[an].kind) {
      case d:
        a8 = ao;
        break;
      case c:
        a9 = ao;
        break;
      case i:
        aa = ao;
        break;
      case e:
        ab = ao;
        break;
      case f:
        ac = ao;
        break;
      case k:
        ad = ao;
        break;
      case ot:
        ae = ao;
        break;
      case m:
        af = ao > 0 ? "clothes/mid" + ao : af;
        break;
      case n:
        af = ao > 0 ? "clothes/midf" + ao : af;
        break;
      case o:
        ao > 0 && ((ag = "clothes/mid"), (ah = ao));
        break;
      case p:
        ao > 0 && ((ag = "clothes/midf"), (ah = ao));
        break;
      default:
        break;
    }
  }
  let ai = a6 !== j && !a2,
    aj = a5.files;
  if (a7 > 0) {
    let ap = a8 > 0 && a3;
    return (
      (aj[T] = ap && a6 !== $ ? "clothes/mid" + a8 : ""),
      (aj[N] = ap ? (ai ? "clothes/mid" : "clothes/midm") + a7 : ""),
      (aj[A] = ap && !ai ? af : ""),
      (aj[J] = ""),
      (aj[y] = ""),
      (aj[Y] = ""),
      (aj[h] = ""),
      (aj[g] = ""),
      (a5.onMount = a8 > 0),
      (a5.riding = ap),
      (a5.sitting = !1),
      (a5.mount = a8),
      a5
    );
  }
  let ak = ae > 0 && !a2 && a4 && !ai,
    al = a8 > 0 && !a2 && !ak && a3,
    am = al && !ai ? lt(a1) : "";
  return (
    (aj[T] = al && a6 !== $ ? "clothes/mid" + a8 : ""),
    (aj[N] = am ? "clothes/" + am : ""),
    al
      ? (aj[A] = ai ? "" : ag ? ag + ah : af)
      : ag
        ? (aj[A] = !ak && !ai ? ag + (ah + 1) : "")
        : (aj[A] = a9 > 0 && !ak && !ai ? "clothes/mid" + a9 : ""),
    (aj[J] = aa > 0 && !ak && !ai ? (al ? "clothes/midm" : "clothes/mid") + aa : ""),
    (aj[y] = ab > 0 ? "clothes/mid" + ab : ""),
    (aj[Y] = ac > 0 ? "clothes/mid" + ac : ""),
    (aj[h] = ad > 0 ? "effect/eid" + ad : ""),
    (aj[g] = ak ? "effect/eid" + ae : ""),
    (a5.onMount = a8 > 0),
    (a5.riding = al),
    (a5.sitting = ak),
    (a5.mount = a8),
    a5
  );
}
export {
  D as a,
  M as b,
  z as c,
  _t as d,
  et as e,
  nt as f,
  V as g,
  ot as h,
  xt as i,
  T as j,
  N as k,
  A as l,
  J as m,
  X as n,
  Tt as o,
  mt as p,
  j as q,
  At as r,
  $ as s,
  tt as t,
  Nt as u,
  ht as v,
  Pt as w,
  Et as x,
  Rt as y,
  lt as z,
  dt as A,
  kt as B,
  Kt as C,
  Lt as D,
};
