import { a as j, c as n } from "./chunk-NYNBJRZB.js";
var b = Object.freeze({
    Catalog: 500,
    List: 501,
    Stats: 502,
    Player: 503,
    Vote: 504,
    AwardInfo: 505,
    AwardClaim: 506,
    Refresh: 507,
  }),
  h = Object.freeze({
    Catalog: 510,
    List: 511,
    Stats: 512,
    Player: 513,
    Vote: 514,
    AwardInfo: 515,
    Equip: 1780,
  }),
  l = 16,
  D = 0,
  L = 1,
  i = 1,
  d = 2,
  f = 1,
  x = 2,
  A = 4,
  p = [1, 2, 3, 61, 29, 62, 63, 64],
  O = ["Sơ", "Trung", "Cao", "Siêu"];
function E(q) {
  let u = q - 100,
    z = Math.floor(u / 10),
    F = (u % 10) - 1;
  return u > 0 && z >= 1 && z <= 3 && F >= 0 && F < p.length ? z : 0;
}
function R(o) {
  return E(o) ? p[((o - 100) % 10) - 1] : o;
}
function g(q, s) {
  let u = p.indexOf(q);
  return s > 0 && u >= 0 ? 100 + 10 * s + u + 1 : q;
}
var m = 8,
  _ = 16,
  C = 65535,
  I = 0,
  M = 1,
  w = 10;
function k(q) {
  let z = q.u32(),
    F = q.u8(),
    G = {
      hash: z,
      same: (F & i) !== 0,
      gm: (F & d) !== 0,
      version: q.u32(),
      hour: q.u8(),
      boards: null,
    };
  if (!G.same) {
    G.boards = [];
    for (let H = q.u8(); H > 0 && !q.bad; H--) {
      let J = q.u8(),
        Q = q.u8();
      G.boards.push({
        id: J,
        sameLevel: (Q & f) !== 0,
        sameKind: (Q & x) !== 0,
        instance: (Q & A) !== 0,
        hidden: (Q & m) !== 0,
        time: (Q & _) !== 0,
        name: q.str(),
        column: q.str(),
        rule: q.str(),
        ruleSame: q.str(),
      });
    }
  }
  return G;
}
function y(q) {
  let s = {
    type: q.u8(),
    scope: q.u8(),
    level: q.i32(),
    page: q.u8(),
    seq: q.u8(),
    version: q.u32(),
    same: !1,
    pages: 0,
    mine: 0,
    rows: [],
  };
  if (((s.same = (q.u8() & i) !== 0), !s.same)) {
    ((s.pages = q.u8()), (s.mine = q.u16()));
    for (let u = q.u8(); u > 0 && !q.bad; u--)
      s.rows.push({ id: q.i32(), name: q.str(), value: q.f64(), rank: q.u16(), guild: q.str() });
  }
  return s;
}
function B(q) {
  let s = [];
  for (let u = q.u8(); u > 0 && !q.bad; u--) s.push({ type: q.u8(), all: q.u16(), same: q.u16() });
  return s;
}
function N(o) {
  return { id: o.i32(), online: o.u8() === 1, like: o.i32(), dislike: o.i32() };
}
function P(q) {
  let u = { id: q.i32(), body: q.i32(), look: [], items: [], sets: [] };
  for (let z = q.u8(); z > 0 && !q.bad; z--) u.look.push({ kind: q.u8(), avatar: q.i32() });
  for (let F = q.u8(); F > 0 && !q.bad; F--) {
    let G = n(q);
    q.bad || u.items.push(G);
  }
  for (let H = q.u8(); H > 0 && !q.bad; H--) u.sets.push(q.u8());
  return (j(q, u.items, l), (u.vong = q.left >= 4 ? q.i32() : 0), u);
}
function V(o) {
  return { kind: o.u8(), id: o.i32(), like: o.i32(), dislike: o.i32() };
}
function v(q) {
  let s = { hash: q.u32(), same: !1, rows: null, status: [] };
  if (((s.same = (q.u8() & i) !== 0), !s.same)) {
    s.rows = [];
    for (let u = q.u16(); u > 0 && !q.bad; u--)
      s.rows.push({ type: q.u8(), top: q.u8(), item: q.i32(), count: q.i32() });
  }
  for (let z = q.u8(); z > 0 && !q.bad; z--)
    s.status.push({ type: q.u8(), top: q.u8(), status: q.u8() });
  return s;
}
function K(q, z, F, G, H, J, Q) {
  q.u8(z).u8(F).u8(G).u8(H).u32(J).str(Q);
}
export {
  b as a,
  h as b,
  l as c,
  D as d,
  L as e,
  O as f,
  E as g,
  R as h,
  g as i,
  C as j,
  I as k,
  M as l,
  w as m,
  k as n,
  y as o,
  B as p,
  N as q,
  P as r,
  V as s,
  v as t,
  K as u,
};
