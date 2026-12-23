import { a as c } from "./chunk-4R5XLBLK.js";
var x = [12, 11, 10, 9, 8],
  k = 15,
  E = 1,
  d,
  w = new Map();
function C(e, f) {
  let g = f + "|" + e,
    h = w.get(g);
  if (h === void 0) {
    if (d === void 0) {
      let j = typeof document < "u" ? document.createElement("canvas") : null;
      d = j && j.getContext ? j.getContext("2d") : null;
    }
    (d
      ? ((d.font = f + "px " + c), (h = Number(d.measureText(e).width) || 0))
      : (h = e.length * f * 0.5),
      w.set(g, h));
  }
  return h;
}
function N(e, f) {
  let g = [[]],
    h = (j, m) => {
      if (!(m.length >= f - 1))
        for (let p = j; p < e; p++) {
          let q = m.concat(p);
          (g.push(q), h(p + 1, q));
        }
    };
  return (h(1, []), g);
}
function P(f, g, j, q) {
  let u = null;
  for (let v of N(f.length, q)) {
    let z = [0, ...v, f.length],
      A = [],
      B = 0;
    for (let G = 0; G + 1 < z.length; G++) {
      let H = f.slice(z[G], z[G + 1]).join("");
      (A.push(H), (B = Math.max(B, C(H.trimEnd(), g))));
    }
    if (B + E > j) continue;
    let D = v.length > 0 && f[v[v.length - 1]].startsWith("(") ? 0 : 1,
      F = [A.length, D, B];
    (!u ||
      F[0] < u.score[0] ||
      (F[0] === u.score[0] && (F[1] < u.score[1] || (F[1] === u.score[1] && F[2] < u.score[2])))) &&
      (u = { lines: A, breaks: v, score: F });
  }
  return u;
}
function y(j, q) {
  let z = q.line || k,
    A = Math.max(q.h || z, 1),
    B = String(j).match(/[^ ]* |[^ ]+/g) || [""];
  for (let K of x) {
    let L = Math.max(1, Math.floor(A / K)),
      O = P(B, K, q.w, L);
    if (O) {
      let Q = O.lines.length > 1,
        R = Q ? Math.floor(A / O.lines.length) : z,
        S = R * O.lines.length,
        T = Q ? (q.top !== void 0 ? q.top : Math.round((z - S) / 2)) : 0;
      return { size: K, breaks: O.breaks, lines: O.lines, lh: R, top: T, fits: !0 };
    }
  }
  let D = x[x.length - 1],
    F = Math.max(1, Math.min(B.length, Math.floor(A / D))),
    G = [];
  for (let U = 1; U < F; U++) G.push(Math.round((U * B.length) / F));
  let H = [0, ...G, B.length],
    I = H.slice(1).map((V, W) => B.slice(H[W], V).join("")),
    J = F > 1 ? Math.floor(A / F) : z;
  return {
    size: D,
    breaks: G,
    lines: I,
    lh: J,
    top: F > 1 ? Math.round((z - J * F) / 2) : 0,
    fits: !1,
  };
}
function $(e, f, g, j) {
  let p = String(f ?? "");
  e.textContent = "";
  let q = y(p, g),
    u = j ? y(p, j) : q,
    v = (D) => D.size === x[0] && D.lines.length === 1;
  if (v(q) && v(u)) return ((e.textContent = p), e);
  let z = document.createElement("span");
  ((z.className = "vl-fit vl-fit-pc-" + q.size + " vl-fit-mw-" + u.size),
    z.style.setProperty("--vl-fit-lh-pc", q.lh + "px"),
    z.style.setProperty("--vl-fit-top-pc", q.top + "px"),
    z.style.setProperty("--vl-fit-lh-mw", u.lh + "px"),
    z.style.setProperty("--vl-fit-top-mw", u.top + "px"));
  let A = p.match(/[^ ]* |[^ ]+/g) || [""],
    B = "";
  return (
    A.forEach((D, F) => {
      let G = q.breaks.includes(F),
        H = u.breaks.includes(F);
      if (G || H) {
        (z.append(B), (B = ""));
        let I = document.createElement("br");
        ((I.className = (G ? "vl-br-pc" : "") + (G && H ? "\x20" : "") + (H ? "vl-br-mw" : "")),
          z.appendChild(I));
      }
      B += D;
    }),
    z.append(B),
    e.appendChild(z),
    e
  );
}
export { C as a, $ as b };
