import { a as g } from "./chunk-CHBC6OTK.js";
import { a as i, b as l, e as n, g as o } from "./chunk-7B2T4ORR.js";
import { a as r } from "./chunk-22EERFU2.js";
import { A as s, L as t, M as v, v as C, x as M } from "./chunk-DUIZS5LM.js";
import {
  e as Q,
  f as U,
  k as V,
  l as W,
  r as X,
  u as Y,
  v as Z,
  x as a0,
} from "./chunk-MHXCYSWN.js";
function H(a1) {
  let a2 = String(a1);
  if (a2.startsWith("/data/")) return { rel: a2.slice(6), plain: M(a2) };
  if (a2.startsWith("data/")) return { rel: a2.slice(5), plain: s(a2) };
  throw new Error('datafetch: đường dẫn phải bắt đầu bằng "data/" hoặc "/data/": ' + a2);
}
function y() {
  return Y() !== null && Z("data") && (!C || t);
}
function I() {
  if (V()) return y() ? "enc" : "plain";
  let a1 = () => W().then(() => (y() ? "enc" : "plain"));
  if (C) return t ? a1() : "plain";
  let a2 = X();
  return a2 === null ? "plain" : a2.then((a3) => (a3 && !V() ? a1() : y() ? "enc" : "plain"));
}
var f = !1,
  S = null;
function F() {
  return S !== null ? S : C && t;
}
async function _(a1) {
  let a2 = a1.slice().buffer;
  return a1.length < 2 || a1[0] !== 31 || a1[1] !== 139
    ? a2
    : new Response(
        new Blob([a2]).stream().pipeThrough(new DecompressionStream("gzip")),
      ).arrayBuffer();
}
function z(a1, a2) {
  return a2 === "arrayBuffer" ? a1 : JSON.parse(new TextDecoder().decode(a1));
}
function m(a1, a2) {
  let a3 = a2.as || "json";
  return a2.retry
    ? g(a1, { as: a3, what: a2.what, priority: a2.priority, quiet: a2.quiet })
    : fetch(a1).then((a4) =>
        a4.ok
          ? (a3 === "json" ? a4.json() : a4.arrayBuffer()).then((a5) => ({
              ok: !0,
              status: a4.status,
              data: a5,
            }))
          : { ok: !1, status: a4.status, data: null },
      );
}
function O(a1, a2, a3) {
  !f &&
    !a3.quiet &&
    ((f = !0),
    n(
      new Error("cấu hình mã hoá hỏng (" + a1 + "), không có đường trần"),
      { where: "datafetch", what: a2 },
      null,
    ));
}
async function R(a1, a2, a3) {
  let a4 = Y(),
    a5 = v(a0(U + a1)),
    a6 = "",
    a7 = null;
  try {
    let a9;
    if (a3.retry)
      a9 = await g(a5, {
        as: "arrayBuffer",
        what: a3.what,
        priority: a3.priority,
        quiet: a3.quiet,
      });
    else {
      let aa = await fetch(a5);
      a9 = aa.ok
        ? { ok: !0, status: aa.status, data: await aa.arrayBuffer() }
        : { ok: !1, status: aa.status, data: null };
    }
    if (a9.ok) {
      let ab = await _(Q(a4, a9.data));
      return { ok: !0, status: a9.status, data: z(ab, a3.as || "json"), enc: !0 };
    }
    if (((a6 = "HTTP " + a9.status), F()))
      return (O(a6, a1, a3), { ok: !1, status: a9.status, data: null });
  } catch (ac) {
    ((a6 = String(ac && ac.message ? ac.message : ac)), (a7 = ac));
  }
  if (F() && a7) throw (O(a6, a1, a3), a7);
  !f &&
    !a3.quiet &&
    ((f = !0),
    n(
      new Error("cấu hình mã hoá hỏng (" + a6 + "), thử đường trần"),
      { where: "datafetch", what: a1 },
      null,
    ));
  let a8 = await m(a2, a3);
  return (a8.ok && o(l.text), a8);
}
function J(a1, a2 = {}) {
  let { rel: a3, plain: a4 } = H(a1),
    a5 = I();
  return a5 === "plain"
    ? m(a4, a2)
    : a5 === "enc"
      ? R(a3, a4, a2)
      : a5.then((a6) => (a6 === "enc" ? R(a3, a4, a2) : m(a4, a2)));
}
function G(a1) {
  return J(a1, { as: "json" }).then((a2) => {
    if (!a2.ok) throw new Error("HTTP " + a2.status);
    return a2.data;
  });
}
var L = /^Không (nạp|tải) được dữ liệu /;
r.gate("notice", (a1) =>
  a1 && typeof a1.text == "string" && L.test(a1.text) ? (i.warn("net", a1.text), !0) : !1,
);
export { J as a, G as b };
