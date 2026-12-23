var i = Object.freeze([3100, 3200, 3300]),
  u = Object.freeze([3011, 3012, 3013, 3014, 3015]),
  O = Object.freeze([7004, 9180, 9221, 9222]),
  P = 18,
  N = 2;
function p(f) {
  let g = {
    id: f.i32(),
    pos: f.i32(),
    quality: f.u8(),
    count: f.i16(),
    hot: f.u8() === 1,
    stars: f.u8(),
    opts: [],
  };
  for (let h = f.u8(); h > 0 && !f.bad; h--) g.opts.push({ type: f.u8(), val: f.i32() });
  return ((g.bind = f.u8() === 1), g);
}
function S(f) {
  let g = f.u8(),
    h = f.u8(),
    j = h === 1,
    k = h === 2,
    l = [];
  for (let w = f.u8(); w > 0 && !f.bad; w--) l.push(p(f));
  let m = p(f),
    q = f.i32(),
    v = m.pos > 0 ? l.findIndex((y) => y.pos === m.pos) + 1 : 0;
  return { panel: g, unclaimed: j, resume: k, awards: l, hit: m, result: v, box: q };
}
function a(e) {
  return { effect: e.u8() === 1, box: e.i32(), pos: e.i32() };
}
function I(f) {
  let g = { points: f.i32(), awards: [] };
  for (let h = f.u8(); h > 0 && !f.bad; h--) g.awards.push(f.i16());
  return g;
}
function L(f) {
  let g = {
    box: f.i32(),
    slot: f.i16(),
    level: f.i16(),
    copper: f.i32(),
    locked: f.i32(),
    items: [],
  };
  for (let h = f.u8(); h > 0 && !f.bad; h--)
    g.items.push({ id: f.i32(), count: f.i32(), quality: f.u8(), bind: f.u8() === 1 });
  return g;
}
function U(f) {
  let g = { box: f.i32(), slot: f.i16(), items: [] };
  for (let h = f.u8(); h > 0 && !f.bad; h--)
    g.items.push({ id: f.i32(), count: f.i32(), bind: f.u8() === 1 });
  return g;
}
function d(e) {
  return { rate: e.i16(), text: e.str() };
}
function R(f) {
  let g = f.u8() === 1,
    h = g && f.u8() === 1,
    j = h ? f.i16() : 0;
  return { accepted: g, win: h, slot: j };
}
function T(f, g) {
  let h = g && g.durability > 0 ? g.durability : 0;
  return {
    slot: f.pos,
    id: f.id,
    count: f.count,
    quality: f.quality,
    bind: f.bind,
    dur: h,
    innate: 0,
    stars: new Array(f.stars).fill(1),
    opts: f.opts.map((j) => ({ type: j.type, val: j.val })),
    durMax: h,
    gems: [],
    cvType: 0,
    cvVal: 0,
    ascend: 0,
  };
}
export {
  i as a,
  u as b,
  P as c,
  N as d,
  S as e,
  a as f,
  I as g,
  L as h,
  U as i,
  d as j,
  R as k,
  T as l,
};
