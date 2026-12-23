import { a as c } from "./chunk-5LYL4IQS.js";
var E = [
    null,
    [0, 32, 64, 96, 128, 160, 192, 224, 256, 288, 320, 352, 384, 416, 448],
    [0, 32, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320, 384],
    [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320],
  ],
  _ = [
    null,
    [0, 32, 48, 56, 64, 80, 96, 112, 128, 144, 160, 176, 192, 224, 256],
    [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160],
    [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160],
  ],
  T = [[11025, 12000, 8000], null, [22050, 24000, 16000], [44100, 48000, 32000]];
function w(d, g) {
  if (g + 4 > d.length || d[g] !== 255 || (d[g + 1] & 224) !== 224) return null;
  let h = (d[g + 1] >> 3) & 3,
    j = (d[g + 1] >> 1) & 3,
    m = d[g + 2] >> 4,
    p = (d[g + 2] >> 2) & 3;
  if (h === 1 || j === 0 || m === 0 || m === 15 || p === 3) return null;
  let q = 4 - j,
    z = h === 3,
    A = (z ? E : _)[q][m],
    G = T[h][p],
    H = (d[g + 2] >> 1) & 1,
    J,
    K;
  return (
    q === 1
      ? ((J = (Math.floor((12000 * A) / G) + H) * 4), (K = 384))
      : q === 2 || z
        ? ((J = Math.floor((144000 * A) / G) + H), (K = 1152))
        : ((J = Math.floor((72000 * A) / G) + H), (K = 576)),
    {
      version: z ? 1 : h === 2 ? 2 : 2.5,
      layer: q,
      kbps: A,
      rate: G,
      size: J,
      samples: K,
      channels: d[g + 3] >> 6 === 3 ? 1 : 2,
    }
  );
}
function U(d) {
  return d.length < 10 || d[0] !== 73 || d[1] !== 68 || d[2] !== 51
    ? 0
    : 10 +
        (((d[6] & 127) << 21) | ((d[7] & 127) << 14) | ((d[8] & 127) << 7) | (d[9] & 127)) +
        (d[5] & 16 ? 10 : 0);
}
function k(d, f = 0) {
  let g = U(d),
    h = w(d, g);
  if (!h) return null;
  let i = {
      start: g,
      frames: 0,
      samples: 0,
      rate: h.rate,
      channels: h.channels,
      version: h.version,
      layer: h.layer,
      kbpsMin: h.kbps,
      kbpsMax: h.kbps,
      tail: 0,
      truncated: !1,
    },
    j = g;
  for (; j < d.length;) {
    let m = w(d, j);
    if (!m || m.rate !== h.rate || m.layer !== h.layer) break;
    if (j + m.size > d.length) {
      i.truncated = !0;
      break;
    }
    if (
      (i.frames++,
      (i.samples += m.samples),
      m.kbps < i.kbpsMin && (i.kbpsMin = m.kbps),
      m.kbps > i.kbpsMax && (i.kbpsMax = m.kbps),
      (j += m.size),
      f > 0 && i.frames >= f)
    )
      break;
  }
  return ((i.tail = d.length - j), i);
}
var W = 0,
  D = 14,
  I = 56,
  N = 76,
  O = 2,
  v = [
    "PCM",
    "ADPCM",
    "MP3",
    "PCM-LE",
    "Nellymoser16",
    "Nellymoser8",
    "Nellymoser",
    "",
    "",
    "",
    "",
    "Speex",
  ],
  B = [5512, 11025, 22050, 44100],
  F = new TextDecoder();
function P(d) {
  return ArrayBuffer.isView(d)
    ? new Uint8Array(d.buffer, d.byteOffset, d.byteLength)
    : new Uint8Array(d);
}
function M(d) {
  return d.length < 8 || d[1] !== 87 || d[2] !== 83
    ? ""
    : d[0] === 70
      ? "FWS"
      : d[0] === 67
        ? "CWS"
        : d[0] === 90
          ? "ZWS"
          : "";
}
async function C(d) {
  let g = new DecompressionStream("deflate"),
    h = g.writable.getWriter();
  (h.write(d).catch(() => {}), h.close().catch(() => {}));
  let i = g.readable.getReader(),
    j = [],
    m = 0;
  try {
    for (;;) {
      let { done: u, value: x } = await i.read();
      if (u) break;
      (j.push(x), (m += x.length));
    }
  } catch (z) {
    if (m === 0) throw z;
  }
  let p = new Uint8Array(m),
    q = 0;
  for (let A of j) (p.set(A, q), (q += A.length));
  return p;
}
async function $(j) {
  let q = P(j),
    z = M(q);
  if ((z || ((q = c(q)), (z = M(q))), !z))
    throw new Error("không phải SWF (kể cả sau khi giải XOR)");
  if (z === "ZWS") throw new Error("SWF nén LZMA (ZWS) chưa được hỗ trợ");
  let G = q[3],
    H = (q[4] | (q[5] << 8) | (q[6] << 16) | (q[7] << 24)) >>> 0,
    J = z === "CWS" ? await C(q.subarray(8)) : q.subarray(8);
  if (J.length + 8 < H)
    throw new Error("SWF bị cụt: có " + (J.length + 8) + " byte, tiêu đề ghi " + H);
  let K = new DataView(J.buffer, J.byteOffset, J.byteLength),
    L = [],
    Q = new Map(),
    V = Math.ceil((5 + (J[0] >> 3) * 4) / 8) + 4;
  for (; V + 2 <= J.length;) {
    let Z = K.getUint16(V, !0);
    V += 2;
    let a0 = Z >> 6,
      a1 = Z & 63;
    if (a1 === 63) {
      if (V + 4 > J.length) break;
      ((a1 = K.getUint32(V, !0)), (V += 4));
    }
    let a2 = V + a1;
    if (a2 > J.length) throw new Error("tag " + a0 + " ở vị trí " + V + " dài quá cuối file");
    if (a0 === D && a1 >= 7) L.push(R(J, K, V, a2));
    else {
      if (a0 === N || a0 === I) {
        let a3 = V + 2;
        for (let a4 = K.getUint16(V, !0); a4 > 0 && a3 + 2 < a2; a4--) {
          let a5 = K.getUint16(a3, !0);
          a3 += 2;
          let a6 = a3;
          for (; a6 < a2 && J[a6] !== 0;) a6++;
          (Q.set(a5, F.decode(J.subarray(a3, a6))), (a3 = a6 + 1));
        }
      }
    }
    if (((V = a2), a0 === W)) break;
  }
  let X = new Set();
  for (let a7 of L) ((a7.name = Q.get(a7.charId) || ""), X.add(a7.charId));
  let Y = [];
  for (let [a8, a9] of Q) X.has(a8) || Y.push(a9);
  return { version: G, body: J, sounds: L, otherSymbols: Y };
}
function R(d, f, g, h) {
  let i = f.getUint16(g, !0),
    j = d[g + 2],
    m = j >> 4,
    p = {
      name: "",
      charId: i,
      format: m,
      formatName: v[m] || "#" + m,
      rate: B[(j >> 2) & 3],
      channels: (j & 1) + 1,
      sampleCount: f.getUint32(g + 3, !0),
      seekSamples: 0,
      streamSamples: 0,
      offset: g + 7,
      length: h - (g + 7),
      playable: !1,
    };
  if (m === O && p.length > 2) {
    ((p.seekSamples = Math.max(0, f.getInt16(g + 7, !0))), (p.offset += 2), (p.length -= 2));
    let q = k(d.subarray(p.offset, p.offset + p.length));
    q &&
      q.frames > 0 &&
      ((p.rate = q.rate),
      (p.channels = q.channels),
      (p.streamSamples = q.samples),
      (p.playable = !0));
  }
  return p;
}
export { $ as a };
