import { J as d } from "./chunk-NOBUJN2N.js";
var L = Object.freeze({ Cast: 200, Slot: 201, Upgrade: 1201, Mental: 1402, QuickItem: 1403 }),
  r = Object.freeze({
    Defs: 210,
    State: 211,
    Mp: 212,
    Cd: 213,
    Cast: 214,
    Fail: 215,
    Sub: 216,
    Knock: 217,
    Proc: 218,
    BuffFx: 219,
    Up: 1212,
    Extra: 1400,
    Train: 1401,
    QuickBar: 1404,
    Mental: 1405,
    Append: 1406,
  }),
  I = 10,
  _ = 0,
  S = 1,
  s = 2,
  p = 3,
  n = 4;
function K(f) {
  return !!f && f.mode === _ && (f.flags & n) !== 0;
}
var x = 1,
  A = 2,
  E = 3,
  O = 1,
  C = 0,
  a = 1,
  T = 2,
  i = 3;
for (let [t, o] of Object.entries(L)) d[o] = "C.Skill" + t;
for (let [t, o] of Object.entries(r)) d[o] = "S.Skill" + t;
export {
  L as a,
  r as b,
  I as c,
  S as d,
  s as e,
  p as f,
  K as g,
  x as h,
  A as i,
  E as j,
  O as k,
  C as l,
  a as m,
  T as n,
  i as o,
};
