import { a as j } from "./chunk-JG3P4MPH.js";
var x = Object.freeze({ List: 1720, Go: 1721, Follow: 1722 }),
  l = Object.freeze({ List: 1730, Start: 1731, Viewers: 1732, End: 1733 }),
  d = 1,
  h = 2,
  m = 4,
  S = 3,
  g = 1,
  E = 2,
  M = 20,
  i = 1,
  a = 2;
function T(k) {
  let o = { kind: k.u8(), rows: [], sched: null };
  for (let q = k.u16(); q > 0 && !k.bad; q--)
    o.rows.push({
      id: k.i32(),
      name: k.str(),
      fighters: k.u16(),
      viewers: k.u16(),
      cap: k.u16(),
      yellow: k.u8(),
      blue: k.u8(),
      left: -1,
      partyY: 0,
      nY: 0,
      partyB: 0,
      nB: 0,
      sword: "",
    });
  if (!k.bad && k.left > 0) {
    o.sched = { state: k.u8(), secs: k.u32(), hhmm: k.u16() };
    for (let s of o.rows)
      Object.assign(s, {
        left: k.u32(),
        partyY: k.u8(),
        nY: k.u8(),
        partyB: k.u8(),
        nB: k.u8(),
        sword: k.str(),
      });
  }
  return o;
}
function w(k, o) {
  let q = String(k || "")
    .split(",\x20")
    .filter(Boolean);
  return { name: q[0] || "", mates: Math.max(0, (o || q.length) - 1) };
}
function u(k) {
  let o = Math.max(0, Math.floor(k));
  return String(Math.floor(o / 3600)).padStart(2, "0") + ":" + p(o % 3600);
}
function c(k) {
  return String(Math.floor(k / 60) % 24).padStart(2, "0") + ":" + String(k % 60).padStart(2, "0");
}
function _(k, q, s) {
  if (!q || q.state === a) return "";
  let v = u(q.secs - s);
  return q.state === i ? j.openNow(k, v) : j.nextOpen(k, c(q.hhmm), v);
}
function C(k, q, v) {
  let y = Math.max(1, Math.ceil(k.length / v)),
    z = Math.min(Math.max(1, q), y);
  return { page: z, pages: y, rows: k.slice((z - 1) * v, z * v), from: (z - 1) * v };
}
function H(k) {
  let o = {
    kind: k.u8(),
    key: k.i32(),
    sceneId: k.i32(),
    follow: k.u32(),
    x: k.i16(),
    y: k.i16(),
    first: k.u8() === 1,
    choices: [],
  };
  for (let q = k.u16(); q > 0 && !k.bad; q--)
    o.choices.push({ id: k.u32(), name: k.str(), team: k.u8() });
  return o;
}
function O(k) {
  let o = { total: k.u16(), names: [] };
  for (let q = k.u16(); q > 0 && !k.bad; q--) o.names.push(k.str());
  return o;
}
function A(k) {
  return { reason: k.u8(), text: k.str(), seconds: k.u8() };
}
function L(k) {
  let o = String(k || ""),
    q = o.indexOf(" VS ");
  return q < 0 ? [o, ""] : [o.slice(0, q), o.slice(q + 4)];
}
function b(k) {
  let o = String(k || ""),
    q = o.indexOf(":\x20");
  return q < 0 ? ["", o] : [o.slice(0, q), o.slice(q + 2)];
}
function W(k, q, s) {
  if (k.length === 0) return 0;
  let v = k.findIndex((y) => y.id === q);
  return v < 0 ? k[0].id : k[(v + s + k.length) % k.length].id;
}
function p(k) {
  let o = Math.max(0, Math.floor(k));
  return String(Math.floor(o / 60)).padStart(2, "0") + ":" + String(o % 60).padStart(2, "0");
}
export {
  x as a,
  l as b,
  d as c,
  h as d,
  m as e,
  S as f,
  g,
  E as h,
  M as i,
  T as j,
  w as k,
  _ as l,
  C as m,
  H as n,
  O as o,
  A as p,
  L as q,
  b as r,
  W as s,
  p as t,
};
