function M(d) {
  let f;
  ArrayBuffer.isView(d)
    ? (f = new Uint8Array(d.buffer.slice(d.byteOffset, d.byteOffset + d.byteLength)))
    : (f = new Uint8Array(d.slice(0)));
  let g = 0;
  for (; g < f.length;) {
    let h = Math.min(g + 39, f.length);
    for (let i = g; i < h; i++) f[i] ^= 121;
    g += 336;
  }
  return f;
}
async function k(d) {
  let h = new DecompressionStream("deflate"),
    j = h.writable.getWriter(),
    l = h.readable.getReader();
  (j.write(d).catch(() => {}), j.close().catch(() => {}));
  let m = [],
    p = 0;
  try {
    for (;;) {
      let { done: v, value: w } = await l.read();
      if (v) break;
      (m.push(w), (p += w.length));
    }
  } catch (x) {
    if (m.length === 0) throw x;
  }
  let q = new Uint8Array(p),
    r = 0;
  for (let y of m) (q.set(y, r), (r += y.length));
  return q;
}
async function X(d) {
  let f = String.fromCharCode(d[0], d[1], d[2]);
  if (f === "FWS") return { version: d[3], body: d.subarray(8) };
  if (f === "CWS") {
    let g = await k(d.subarray(8));
    return { version: d[3], body: g };
  }
  throw new Error('Không phải SWF, header="' + f + "\x22");
}
function W(d) {
  let f = d[0] >> 3;
  return Math.ceil((5 + f * 4) / 8) + 4;
}
function* K(d, f, h) {
  let j = new DataView(d.buffer, d.byteOffset, d.byteLength),
    l = f;
  for (; l + 2 <= h;) {
    let m = j.getUint16(l, !0);
    l += 2;
    let p = m >> 6,
      q = m & 63;
    if (q === 63) {
      if (l + 4 > h) break;
      ((q = j.getUint32(l, !0)), (l += 4));
    }
    if (l + q > h) break;
    if ((yield { code: p, start: l, end: l + q }, (l += q), p === 0)) return;
  }
}
var A = new TextDecoder();
function S(d, f) {
  let g = f;
  for (; g < d.length && d[g] !== 0;) g++;
  return { text: A.decode(d.subarray(f, g)), next: g + 1 };
}
function b(d, f) {
  let g = 0,
    h = 0;
  for (; f < d.length;) {
    let i = d[f++];
    if (((g |= (i & 127) << h), !(i & 128))) break;
    h += 7;
  }
  return { value: g >>> 0, next: f };
}
function L(d, h) {
  let j = h.start;
  (h.code === 82 && ((j += 4), (j = S(d, j).next)), (j += 4));
  let l = b(d, j);
  j = l.next;
  let m = l.value;
  for (let w = 1; w < m; w++) ((l = b(d, j)), (j = l.next));
  ((l = b(d, j)), (j = l.next));
  let p = l.value;
  for (let y = 1; y < p; y++) ((l = b(d, j)), (j = l.next));
  ((l = b(d, j)), (j = l.next));
  let q = l.value;
  (q > 1 && (j += (q - 1) * 8), (l = b(d, j)), (j = l.next));
  let r = l.value,
    v = [];
  for (let z = 1; z < r; z++) {
    ((l = b(d, j)), (j = l.next));
    let B = l.value;
    if (j + B > d.length) break;
    (v.push(A.decode(d.subarray(j, j + B))), (j += B));
  }
  return v;
}
function U(d) {
  let f = d;
  f.length > 4 &&
    f[0] === 255 &&
    f[1] === 217 &&
    f[2] === 255 &&
    f[3] === 216 &&
    (f = f.subarray(4));
  for (let g = 1; g < f.length - 4; g++)
    if (f[g] === 255 && f[g + 1] === 217 && f[g + 2] === 255 && f[g + 3] === 216) {
      let h = new Uint8Array(f.length - 4);
      (h.set(f.subarray(0, g)), h.set(f.subarray(g + 4), g), (f = h));
      break;
    }
  return f;
}
function D(d) {
  let f = 0;
  for (; f < d.length - 8;) {
    if (d[f] !== 255) {
      f++;
      continue;
    }
    let g = d[f + 1];
    if (g >= 192 && g <= 207 && g !== 196 && g !== 200 && g !== 204) {
      let i = (d[f + 5] << 8) | d[f + 6];
      return { width: (d[f + 7] << 8) | d[f + 8], height: i };
    }
    if (g === 216 || g === 217) {
      f += 2;
      continue;
    }
    if (f + 3 >= d.length) break;
    let h = (d[f + 2] << 8) | d[f + 3];
    f += 2 + h;
  }
  return null;
}
function O(d) {
  let f = new Map(),
    g = /(\w+)="([^"]*)"/g,
    h;
  for (; (h = g.exec(d)) !== null;) f.set(h[1], h[2]);
  return ((g.lastIndex = 0), f);
}
function T(j, q) {
  let z = [],
    B = /<s\s([^>]+)>([\s\S]*?)<\/s>/g,
    F;
  for (; (F = B.exec(j)) !== null;) {
    let G = O(F[1]),
      H = G.get("k") || "",
      J = parseInt(G.get("t") || "100", 10),
      N = parseInt(G.get("f") || "1", 10);
    if (!H || !q.has(H)) continue;
    let P = F[2],
      Q = new Map(),
      V = /<p\s([^/]+)\/>/g,
      Y;
    for (; (Y = V.exec(P)) !== null;) {
      let a2 = O(Y[1]),
        a3 = parseInt(a2.get("a") || "0", 10),
        a4 = parseInt(a2.get("f") || "0", 10),
        a5 = parseInt(a2.get("sx") || "0", 10),
        a6 = parseInt(a2.get("sy") || "0", 10),
        a7 = parseInt(a2.get("w") || "0", 10),
        a8 = parseInt(a2.get("h") || "0", 10),
        a9 = parseInt(a2.get("tx") || "0", 10) + parseInt(a2.get("ox") || "0", 10),
        aa = parseInt(a2.get("ty") || "0", 10) + parseInt(a2.get("oy") || "0", 10);
      Q.set(a3 + "_" + a4, {
        angle: a3,
        frameIdx: a4,
        sx: a5,
        sy: a6,
        w: a7,
        h: a8,
        tx: a9,
        ty: aa,
        flip: !1,
      });
    }
    let Z = [7, 6, 5];
    for (let ab = 0; ab < 3; ab++) {
      let ac = ab + 1,
        ad = Z[ab];
      for (let ae = 0; ae < N; ae++) {
        let af = ac + "_" + ae;
        if (Q.has(af)) continue;
        let ag = Q.get(ad + "_" + ae);
        ag &&
          Q.set(af, {
            angle: ac,
            frameIdx: ae,
            sx: ag.sx,
            sy: ag.sy,
            w: ag.w,
            h: ag.h,
            tx: ag.w - ag.tx,
            ty: ag.ty,
            flip: !0,
          });
      }
    }
    let a0 = new Array(8 * N).fill(null);
    for (let ah of Q.values())
      ah.angle < 8 && ah.frameIdx < N && (a0[ah.angle * N + ah.frameIdx] = ah);
    let a1 = q.get(H);
    z.push({ name: H, time: J, frameCount: N, parts: a0, jpeg: a1.jpeg, alpha: a1.alphaRaw });
  }
  return z;
}
function $(j, q) {
  let v = [],
    z = /<status\s([^/]+)\/>/g,
    B;
  for (; (B = z.exec(j)) !== null;) {
    let C = O(B[1]),
      F = C.get("type") || "",
      G = parseInt(C.get("frame") || "1", 10),
      H = parseInt(C.get("time") || "100", 10),
      J = parseInt(C.get("width") || "0", 10),
      N = parseInt(C.get("height") || "0", 10),
      P = parseInt(C.get("tx") || "0", 10),
      Q = parseInt(C.get("ty") || "0", 10);
    if (!F || !q.has(F)) continue;
    let V = [0, -1, -1, -1, 4, 3, 2, 1],
      Y = new Array(8 * G).fill(null);
    for (let a1 of [0, 4, 5, 6, 7]) {
      let a2 = V[a1];
      for (let a3 = 0; a3 < G; a3++)
        Y[a1 * G + a3] = {
          angle: a1,
          frameIdx: a3,
          sx: a3 * J,
          sy: a2 * N,
          w: J,
          h: N,
          tx: P,
          ty: Q,
          flip: !1,
        };
    }
    let Z = [1, 2, 3];
    for (let a4 = 0; a4 < 3; a4++) {
      let a5 = a4 + 1,
        a6 = Z[a4];
      for (let a7 = 0; a7 < G; a7++) {
        let a8 = a7;
        Y[a5 * G + a7] = {
          angle: a5,
          frameIdx: a7,
          sx: a8 * J,
          sy: a6 * N,
          w: J,
          h: N,
          tx: J - P,
          ty: Q,
          flip: !0,
        };
      }
    }
    let a0 = q.get(F);
    v.push({ name: F, time: H, frameCount: G, parts: Y, jpeg: a0.jpeg, alpha: a0.alphaRaw });
  }
  return v;
}
async function E(d) {
  let j = M(d),
    { body: m } = await X(j),
    q = new DataView(m.buffer, m.byteOffset, m.byteLength),
    v = W(m),
    z = new Map(),
    B = new Map(),
    C = null;
  for (let N of K(m, v, m.length)) {
    if (N.code === 35) {
      let P = q.getUint16(N.start, !0),
        Q = q.getUint32(N.start + 2, !0),
        V = N.start + 6,
        Y = m.subarray(V, V + Q),
        Z = V + Q;
      z.set(P, { jpeg: U(Y), alphaRaw: Z < N.end ? m.subarray(Z, N.end) : null });
      continue;
    }
    if (N.code === 36) {
      let a0 = q.getUint16(N.start, !0);
      z.set(a0, { jpeg: null, alphaRaw: null, lossless2: m.subarray(N.start, N.end) });
      continue;
    }
    if (N.code === 21) {
      let a1 = q.getUint16(N.start, !0),
        a2 = m.subarray(N.start + 2, N.end);
      z.set(a1, { jpeg: U(a2), alphaRaw: null });
      continue;
    }
    if (N.code === 76 || N.code === 56) {
      let a3 = q.getUint16(N.start, !0),
        a4 = N.start + 2;
      for (let a5 = 0; a5 < a3; a5++) {
        let a6 = q.getUint16(a4, !0);
        a4 += 2;
        let a7 = S(m, a4);
        ((a4 = a7.next), B.set(a6, a7.text));
      }
      continue;
    }
    (N.code === 82 || N.code === 72) && C === null && (C = N);
  }
  let F = "",
    G = !1;
  if (C) {
    let a8 = L(m, C);
    for (let a9 of a8) {
      if (a9.startsWith("<r>") || a9.startsWith("<r ")) {
        F = a9;
        break;
      }
      if (a9.includes("<status")) {
        ((F = a9), (G = !0));
        break;
      }
    }
  }
  if (!F) throw new Error("Không tìm thấy XML frame trong file");
  let H = new Map();
  for (let [aa, ab] of B) {
    let ac = ab.indexOf(".");
    if (ac < 0) continue;
    let ad = ab.substring(ac + 1);
    if (!ad || ad === ab) continue;
    let ae = z.get(aa);
    ae && H.set(ad, ae);
  }
  let I;
  if ((G ? (I = $(F, H)) : (I = T(F, H)), I.length === 0))
    throw new Error("Không tìm thấy trạng thái hợp lệ");
  let J = I.map(async (af) => {
    if (af.alpha && af.alpha.length > 0)
      try {
        af.alpha = await k(af.alpha);
      } catch {
        af.alpha = null;
      }
  });
  return (await Promise.all(J), { statuses: I, isOldFormat: G });
}
export { M as a, U as b, D as c, E as d };
