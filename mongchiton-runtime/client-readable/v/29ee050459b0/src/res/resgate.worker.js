import { b as i, e as j } from "../chunk-MHXCYSWN.js";
import "../chunk-WOT6VMZA.js";
var S = 16,
  T = { priority: "low" },
  b = { priority: "high" },
  M = 16,
  r = null,
  l = [],
  c = 0,
  h = [],
  y = [],
  p = 0;
function x() {
  p = 0;
  let k = h,
    m = y;
  ((h = []), (y = []), self.postMessage({ results: k }, m));
}
function f(k, m, n) {
  ((k.ms = performance.now() - n), h.push(k), m && y.push(m), p || (p = setTimeout(x, M)));
}
async function A(q) {
  let { id: v, url: z, plain: B, k: C, g: D } = q,
    E = q.hi ? b : T,
    F = performance.now(),
    G = "";
  try {
    (!r || r.hex !== C || r.key.gen !== D) && (r = { hex: C, key: i(C, D) });
    let I = await fetch(z, E);
    if (I.ok) {
      let J = await I.arrayBuffer(),
        K = j(r.key, J);
      f(
        { id: v, ok: !0, status: I.status, buf: J, off: K.byteOffset, len: K.byteLength, enc: !0 },
        J,
        F,
      );
      return;
    }
    G = "HTTP " + I.status;
  } catch (N) {
    G = String(N && N.message ? N.message : N);
  }
  try {
    let O = await fetch(B, E);
    if (!O.ok) {
      f({ id: v, ok: !1, status: O.status, enc: !1, why: G }, null, F);
      return;
    }
    let P = await O.arrayBuffer();
    f(
      { id: v, ok: !0, status: O.status, buf: P, off: 0, len: P.byteLength, enc: !1, why: G },
      P,
      F,
    );
  } catch (Q) {
    f(
      {
        id: v,
        ok: !1,
        status: 0,
        enc: !1,
        why: G + ";\x20" + String(Q && Q.message ? Q.message : Q),
      },
      null,
      F,
    );
  }
}
function L() {
  for (; c < S && l.length > 0;)
    (c++,
      A(l.shift()).finally(() => {
        (c--, L());
      }));
}
self.addEventListener("message", (k) => {
  k.data && typeof k.data.url == "string" && (l.push(k.data), L());
});
