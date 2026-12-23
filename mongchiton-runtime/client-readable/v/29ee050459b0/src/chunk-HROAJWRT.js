import { a as q } from "./chunk-22EERFU2.js";
var K = "Không dùng chức năng này trong server liên server",
  g = Object.freeze(["KeyQ", "KeyT", "KeyF", "KeyG", "KeyO", "KeyD", "KeyH", "KeyK", "KeyA"]),
  c = Object.freeze([
    "achieve:open",
    "title:open",
    "daily:open",
    "depot:open",
    "equip:repair-open",
    "feast:open",
    "gift:open",
    "guild:open",
    "shop:open",
    "mall:open",
    "mentor:open",
    "biguan:open",
    "task:open",
    "partytask:open",
    "partytask:flag-open",
    "prestige:open",
    "siege:open",
    "attr:reset-open",
    "social:add-friend",
    "social:send-flower",
    "arena:open",
    "arena:open-hoason",
  ]),
  S = "Thích khách không thể vào!",
  f = Object.freeze([
    "partytask:open",
    "partytask:flag-open",
    "siege:open",
    "arena:open",
    "arena:open-hoason",
    "biguan:open",
    "depot:open",
    "shop:open",
    "mall:open",
    "prestige:open",
    "feast:open",
    "mentor:open",
    "social:add-friend",
    "social:send-flower",
  ]),
  m = Object.freeze(["trochien", "biguan"]),
  d = Object.freeze(["KeyT"]),
  k = new Set(g),
  E = new Set(d),
  i = () => !1,
  l = () => !1,
  u = () => {},
  r = new Set(),
  h = () => !1,
  y = () => {},
  p = !1;
function w(v, z, A) {
  ((i = typeof v == "function" ? v : () => !1),
    (u = typeof z == "function" ? z : () => {}),
    (l = typeof A == "function" ? A : () => !1),
    _());
}
function D(s, v) {
  ((h = typeof s == "function" ? s : () => !1), (y = typeof v == "function" ? v : () => {}));
}
function x() {
  try {
    return !!h();
  } catch {
    return !1;
  }
}
function C() {
  return x() ? (y(S), !0) : !1;
}
function O() {
  try {
    return t() && !!l();
  } catch {
    return !1;
  }
}
function L(s) {
  return typeof s != "function" ? () => {} : (r.add(s), s(t()), () => r.delete(s));
}
function _() {
  let s = t();
  if (s !== p) {
    p = s;
    for (let v of r)
      try {
        v(s);
      } catch {}
  }
}
q.gate("meridian:open", (s) => (!s || !s.tab || s.tab === "meridian") && a());
var B = new Set(c),
  T = new Set(f);
for (let e of new Set([...c, ...f])) q.gate(e, () => (B.has(e) && a()) || (T.has(e) && C()));
function t() {
  try {
    return !!i();
  } catch {
    return !1;
  }
}
function a() {
  return t() ? (u(K), !0) : !1;
}
function j(s) {
  return !k.has(s) || (E.has(s) && O()) ? !1 : a();
}
export { m as a, w as b, D as c, x as d, C as e, L as f, _ as g, t as h, a as i, j };
