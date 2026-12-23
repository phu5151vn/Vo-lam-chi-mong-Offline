import { c as i } from "./chunk-6XJ2E2W6.js";
var x = Object.freeze({ Sheet: 370, Add: 371, Reset: 372 }),
  l = Object.freeze({ Sheet: 380, Result: 381 }),
  R = 1,
  T = 2,
  h = 0,
  _ = 1,
  b = 2,
  c = 4;
function A(k) {
  return {
    level: k.u16(),
    exp: k.f64(),
    expNeed: k.f64(),
    hp: k.i32(),
    maxHp: k.i32(),
    maxMp: k.i32(),
    maxPp: k.i32(),
    atk: k.i32(),
    def: k.i32(),
    crit: k.i32(),
    dodge: k.i32(),
    attackSpeed: k.u16(),
    moveSpeed: k.u16(),
    free: k.i32(),
    points: [k.i32(), k.i32(), k.i32(), k.i32()],
    copper: k.f64(),
    ...a(k),
  };
}
function a(k) {
  let n = i(k, 4);
  return n ? { hp: n[0], maxHp: n[1], atk: n[2], def: n[3] } : {};
}
function g(k) {
  return { op: k.u8(), code: k.u8(), text: k.str() };
}
function m(k, n) {
  for (let o = 0; o < c; o++) k.i32(n[o] | 0);
}
var O = Object.freeze({ Head: 1200 }),
  S = Object.freeze({
    Info: 1210,
    Head: 1211,
    Fight: 1213,
    Sets: 1214,
    FightDetail: 1215,
    Potential: 1216,
  });
function E(k) {
  return k.u8() === 0 ? null : d(k, !0);
}
function d(k, q) {
  let v = [];
  for (let z = k.u8(); z > 0 && !k.bad; z--) v.push({ points: k.i32(), cap: k.i32() });
  let w = [];
  for (let B = k.u8(); B > 0 && !k.bad; B--) {
    let C = { id: k.i32(), used: k.i32(), limit: k.i32(), points: k.i32() };
    (q &&
      Object.assign(C, {
        min: k.i32(),
        max: k.i32(),
        inBag: k.i32(),
        canUse: k.i32(),
        lost: k.i32(),
      }),
      w.push(C));
  }
  let y = { sources: v, items: w, old: k.i32(), hidden: null, sets: 0, setsMax: 0 };
  if (k.bad || k.left <= 0) return y;
  if (!q) {
    for (let D of w) Object.assign(D, { min: k.i32(), max: k.i32() });
  }
  y.hidden = [];
  for (let F = k.u8(); F > 0 && !k.bad; F--) {
    let G = { on: k.u8() === 1 };
    y.hidden.push(q ? Object.assign(G, { up: k.i32(), down: k.i32(), need: k.i32() }) : G);
  }
  if (((y.sets = k.i32()), (y.setsMax = k.i32()), !q && !k.bad && k.left > 0)) {
    for (let I of y.hidden) Object.assign(I, { up: k.i32(), down: k.i32(), need: k.i32() });
  }
  return y;
}
function P(k) {
  let n = [];
  for (let o = k.u8(); o > 0 && !k.bad; o--) n.push(k.u8());
  return n;
}
function j(k) {
  if (k.left <= 0) return null;
  let o = [];
  for (let q = k.u8(); q > 0 && !k.bad; q--) {
    let u = [];
    for (let v = k.u8(); v > 0 && !k.bad; v--) u.push(k.i32() / 100);
    o.push(u);
  }
  return k.bad ? null : o;
}
function r(k) {
  let n = k.u32(),
    o = [];
  for (let q = 0; q < 8; q++) o.push(k.i32());
  return { id: n, values: o };
}
function H(k) {
  return {
    party: k.u8(),
    head: k.u8(),
    guild: k.str(),
    spouse: k.str(),
    achieve: k.i32(),
    qi: k.i32(),
    qiMax: k.i32(),
    mp: k.i32(),
    mpMax: k.i32(),
    pp: k.i32(),
    ppMax: k.i32(),
    prestige: k.i32(),
    flag: k.u8(),
  };
}
export {
  x as a,
  l as b,
  R as c,
  T as d,
  h as e,
  _ as f,
  b as g,
  c as h,
  A as i,
  g as j,
  m as k,
  O as l,
  S as m,
  E as n,
  d as o,
  P as p,
  j as q,
  r,
  H as s,
};
