var Y = ".vres";
if (new Uint8Array(new Uint32Array([1]).buffer)[0] !== 1)
  throw new Error("resenc: chỉ chạy trên máy little-endian");
var oe = new Uint32Array([
  1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221,
  3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580,
  3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986,
  2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895,
  666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037,
  2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344,
  430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779,
  1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298,
]);
function X(c) {
  let f = c.length,
    h = ((f + 9 + 63) >> 6) << 6,
    i = new Uint8Array(h);
  (i.set(c), (i[f] = 128));
  let j = f * 8,
    k = new DataView(i.buffer);
  (k.setUint32(h - 8, Math.floor(j / 4294967296), !1), k.setUint32(h - 4, j >>> 0, !1));
  let l = new Uint32Array([
      1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225,
    ]),
    u = new Uint32Array(64);
  for (let S = 0; S < h; S += 64) {
    for (let a7 = 0; a7 < 16; a7++) u[a7] = k.getUint32(S + a7 * 4, !1);
    for (let a8 = 16; a8 < 64; a8++) {
      let a9 = u[a8 - 15],
        aa = u[a8 - 2],
        ab = ((a9 >>> 7) | (a9 << 25)) ^ ((a9 >>> 18) | (a9 << 14)) ^ (a9 >>> 3),
        ac = ((aa >>> 17) | (aa << 15)) ^ ((aa >>> 19) | (aa << 13)) ^ (aa >>> 10);
      u[a8] = (u[a8 - 16] + ab + u[a8 - 7] + ac) | 0;
    }
    let W = l[0],
      a0 = l[1],
      a1 = l[2],
      a2 = l[3],
      a3 = l[4],
      a4 = l[5],
      a5 = l[6],
      a6 = l[7];
    for (let ad = 0; ad < 64; ad++) {
      let af = ((a3 >>> 6) | (a3 << 26)) ^ ((a3 >>> 11) | (a3 << 21)) ^ ((a3 >>> 25) | (a3 << 7)),
        ag = (a3 & a4) ^ (~a3 & a5),
        ah = (a6 + af + ag + oe[ad] + u[ad]) | 0,
        ai = ((W >>> 2) | (W << 30)) ^ ((W >>> 13) | (W << 19)) ^ ((W >>> 22) | (W << 10)),
        aj = (W & a0) ^ (W & a1) ^ (a0 & a1),
        ak = (ai + aj) | 0;
      ((a6 = a5),
        (a5 = a4),
        (a4 = a3),
        (a3 = (a2 + ah) | 0),
        (a2 = a1),
        (a1 = a0),
        (a0 = W),
        (W = (ah + ak) | 0));
    }
    ((l[0] += W),
      (l[1] += a0),
      (l[2] += a1),
      (l[3] += a2),
      (l[4] += a3),
      (l[5] += a4),
      (l[6] += a5),
      (l[7] += a6));
  }
  let x = new Uint8Array(32),
    O = new DataView(x.buffer);
  for (let al = 0; al < 8; al++) O.setUint32(al * 4, l[al], !1);
  return x;
}
var M = new TextEncoder();
function N(...c) {
  let d = 0;
  for (let h of c) d += h.length;
  let f = new Uint8Array(d),
    g = 0;
  for (let i of c) (f.set(i, g), (g += i.length));
  return f;
}
function G(c) {
  let d = "";
  for (let f of c) d += (f < 16 ? "0" : "") + f.toString(16);
  return d;
}
function B(c) {
  return String(c)
    .replace(/\\/g, "/")
    .replace(/^\/+/, "")
    .replace(/^res\//i, "")
    .toLowerCase()
    .replace(/\.mp3$/, ".bgm");
}
function se(a0, a1, a2, a3, a4) {
  let a5 = a0[0] | 0,
    a6 = a0[1] | 0,
    a7 = a0[2] | 0,
    a8 = a0[3] | 0,
    a9 = a0[4] | 0,
    aa = a0[5] | 0,
    ab = a0[6] | 0,
    ac = a0[7] | 0,
    ad = a1[0] | 0,
    af = a1[1] | 0,
    ag = a1[2] | 0,
    ah = a3.length,
    ai = (a3.byteOffset & 3) === 0 ? new Int32Array(a3.buffer, a3.byteOffset, ah >>> 2) : null,
    aj = new Int32Array(16),
    ak = new Uint8Array(aj.buffer),
    al = a2 | 0;
  for (let am = 0; am < ah; am += 64) {
    let an = 1634760805,
      ao = 857760878,
      ap = 2036477234,
      aq = 1797285236,
      ar = a5,
      as = a6,
      at = a7,
      au = a8,
      av = a9,
      aw = aa,
      ax = ab,
      ay = ac,
      az = al,
      aA = ad,
      aB = af,
      aC = ag;
    for (let aD = 0; aD < a4; aD += 2)
      ((an = (an + ar) | 0),
        (az ^= an),
        (az = (az << 16) | (az >>> 16)),
        (av = (av + az) | 0),
        (ar ^= av),
        (ar = (ar << 12) | (ar >>> 20)),
        (an = (an + ar) | 0),
        (az ^= an),
        (az = (az << 8) | (az >>> 24)),
        (av = (av + az) | 0),
        (ar ^= av),
        (ar = (ar << 7) | (ar >>> 25)),
        (ao = (ao + as) | 0),
        (aA ^= ao),
        (aA = (aA << 16) | (aA >>> 16)),
        (aw = (aw + aA) | 0),
        (as ^= aw),
        (as = (as << 12) | (as >>> 20)),
        (ao = (ao + as) | 0),
        (aA ^= ao),
        (aA = (aA << 8) | (aA >>> 24)),
        (aw = (aw + aA) | 0),
        (as ^= aw),
        (as = (as << 7) | (as >>> 25)),
        (ap = (ap + at) | 0),
        (aB ^= ap),
        (aB = (aB << 16) | (aB >>> 16)),
        (ax = (ax + aB) | 0),
        (at ^= ax),
        (at = (at << 12) | (at >>> 20)),
        (ap = (ap + at) | 0),
        (aB ^= ap),
        (aB = (aB << 8) | (aB >>> 24)),
        (ax = (ax + aB) | 0),
        (at ^= ax),
        (at = (at << 7) | (at >>> 25)),
        (aq = (aq + au) | 0),
        (aC ^= aq),
        (aC = (aC << 16) | (aC >>> 16)),
        (ay = (ay + aC) | 0),
        (au ^= ay),
        (au = (au << 12) | (au >>> 20)),
        (aq = (aq + au) | 0),
        (aC ^= aq),
        (aC = (aC << 8) | (aC >>> 24)),
        (ay = (ay + aC) | 0),
        (au ^= ay),
        (au = (au << 7) | (au >>> 25)),
        (an = (an + as) | 0),
        (aC ^= an),
        (aC = (aC << 16) | (aC >>> 16)),
        (ax = (ax + aC) | 0),
        (as ^= ax),
        (as = (as << 12) | (as >>> 20)),
        (an = (an + as) | 0),
        (aC ^= an),
        (aC = (aC << 8) | (aC >>> 24)),
        (ax = (ax + aC) | 0),
        (as ^= ax),
        (as = (as << 7) | (as >>> 25)),
        (ao = (ao + at) | 0),
        (az ^= ao),
        (az = (az << 16) | (az >>> 16)),
        (ay = (ay + az) | 0),
        (at ^= ay),
        (at = (at << 12) | (at >>> 20)),
        (ao = (ao + at) | 0),
        (az ^= ao),
        (az = (az << 8) | (az >>> 24)),
        (ay = (ay + az) | 0),
        (at ^= ay),
        (at = (at << 7) | (at >>> 25)),
        (ap = (ap + au) | 0),
        (aA ^= ap),
        (aA = (aA << 16) | (aA >>> 16)),
        (av = (av + aA) | 0),
        (au ^= av),
        (au = (au << 12) | (au >>> 20)),
        (ap = (ap + au) | 0),
        (aA ^= ap),
        (aA = (aA << 8) | (aA >>> 24)),
        (av = (av + aA) | 0),
        (au ^= av),
        (au = (au << 7) | (au >>> 25)),
        (aq = (aq + ar) | 0),
        (aB ^= aq),
        (aB = (aB << 16) | (aB >>> 16)),
        (aw = (aw + aB) | 0),
        (ar ^= aw),
        (ar = (ar << 12) | (ar >>> 20)),
        (aq = (aq + ar) | 0),
        (aB ^= aq),
        (aB = (aB << 8) | (aB >>> 24)),
        (aw = (aw + aB) | 0),
        (ar ^= aw),
        (ar = (ar << 7) | (ar >>> 25)));
    if (
      ((an = (an + 1634760805) | 0),
      (ao = (ao + 857760878) | 0),
      (ap = (ap + 2036477234) | 0),
      (aq = (aq + 1797285236) | 0),
      (ar = (ar + a5) | 0),
      (as = (as + a6) | 0),
      (at = (at + a7) | 0),
      (au = (au + a8) | 0),
      (av = (av + a9) | 0),
      (aw = (aw + aa) | 0),
      (ax = (ax + ab) | 0),
      (ay = (ay + ac) | 0),
      (az = (az + al) | 0),
      (aA = (aA + ad) | 0),
      (aB = (aB + af) | 0),
      (aC = (aC + ag) | 0),
      ai !== null && am + 64 <= ah)
    ) {
      let aE = am >>> 2;
      ((ai[aE] ^= an),
        (ai[aE + 1] ^= ao),
        (ai[aE + 2] ^= ap),
        (ai[aE + 3] ^= aq),
        (ai[aE + 4] ^= ar),
        (ai[aE + 5] ^= as),
        (ai[aE + 6] ^= at),
        (ai[aE + 7] ^= au),
        (ai[aE + 8] ^= av),
        (ai[aE + 9] ^= aw),
        (ai[aE + 10] ^= ax),
        (ai[aE + 11] ^= ay),
        (ai[aE + 12] ^= az),
        (ai[aE + 13] ^= aA),
        (ai[aE + 14] ^= aB),
        (ai[aE + 15] ^= aC));
    } else {
      ((aj[0] = an),
        (aj[1] = ao),
        (aj[2] = ap),
        (aj[3] = aq),
        (aj[4] = ar),
        (aj[5] = as),
        (aj[6] = at),
        (aj[7] = au),
        (aj[8] = av),
        (aj[9] = aw),
        (aj[10] = ax),
        (aj[11] = ay),
        (aj[12] = az),
        (aj[13] = aA),
        (aj[14] = aB),
        (aj[15] = aC));
      let aF = Math.min(64, ah - am);
      for (let aG = 0; aG < aF; aG++) a3[am + aG] ^= ak[aG];
    }
    al = (al + 1) | 0;
  }
}
function ce(c, d) {
  if (typeof c != "string" || !/^[0-9a-f]{64}$/i.test(c))
    throw new Error("resenc: khoá phải là 64 ký tự hex");
  if (!Number.isInteger(d) || d < 1 || d > 255) throw new Error("resenc: thế hệ khoá 1..255");
  let f = new Uint8Array(32);
  for (let i = 0; i < 32; i++) f[i] = parseInt(c.substr(i * 2, 2), 16);
  let g = X(N(M.encode("vlcm-res-kid"), f)),
    h = new DataView(g.buffer).getUint32(0, !0);
  return { raw: f, words: new Uint32Array(f.slice().buffer), gen: d, kid: h, names: new Map() };
}
function ae(c, d) {
  let f = B(d),
    g = c.names.get(f);
  if (g === void 0) {
    let h = G(X(N(c.raw, M.encode("n"), M.encode(f))).subarray(0, 16));
    ((g = h.slice(0, 2) + "/" + h.slice(2) + Y),
      c.names.size > 20000 && c.names.clear(),
      c.names.set(f, g));
  }
  return g;
}
var le = "@art/";
function ie(c, d, f) {
  let g = "a\x00" + d + "\x00" + f,
    h = c.names.get(g);
  if (h === void 0) {
    let i = G(X(N(c.raw, M.encode("af"), M.encode(d))).subarray(0, 16)),
      j = G(
        X(N(c.raw, M.encode("al"), M.encode(d), new Uint8Array(1), M.encode(f))).subarray(0, 16),
      );
    ((h = "a/" + i + "/" + j + Y), c.names.size > 20000 && c.names.clear(), c.names.set(g, h));
  }
  return h;
}
function be(c) {
  let d = String(c).split("/");
  for (let f = 0; f < d.length; f++) {
    let g = d[f].toLowerCase();
    if (g.endsWith(".swf") || g.endsWith(".tse"))
      return { file: d.slice(0, f + 1).join("/"), rest: d.slice(f + 1).join("/") };
  }
  return null;
}
function de(c, d) {
  let f = d instanceof Uint8Array ? d : new Uint8Array(d);
  if (f.length < 28) throw new Error("resenc: file quá ngắn");
  let g = new DataView(f.buffer, f.byteOffset, 28);
  if (g.getUint32(0, !0) !== 826626646) throw new Error("resenc: không phải file .vres");
  let h = f[4];
  if (h !== 8 && h !== 12 && h !== 20) throw new Error("resenc: số vòng lạ " + h);
  if (f[5] !== c.gen || g.getUint32(8, !0) !== c.kid)
    throw new Error("resenc: khoá không khớp (thế hệ " + f[5] + ")");
  let i = new Uint32Array(f.slice(12, 24).buffer),
    j = f.subarray(28),
    k = g.getUint32(24, !0);
  return (se(c.words, i, 0, k === 4294967295 || k >= j.length ? j : j.subarray(0, k), h), j);
}
var J = "@data/",
  Q = Object.freeze({
    avatar: Object.freeze(["data/avatar/"]),
    map: Object.freeze(["data/map1/", "smallmap/"]),
    bgm: Object.freeze(["data/sound/bgsound"]),
    data: Object.freeze([J]),
    ico: Object.freeze(["data/ico_big/", "data/ico_jpg/"]),
    ui: Object.freeze(["ui/"]),
    sfx: Object.freeze(["data/sound/sound.tse"]),
    art: Object.freeze(["@art/"]),
  }),
  fe = Object.freeze({
    "program526/skin/skin.tse": Object.freeze([
      "ui.button.up",
      "ui.button.over",
      "ui.button.down",
      "ui.button.close.up",
      "ui.button.close.over",
      "ui.button.close.down",
      "ui.panel.canvas.bg",
      "ui.panel.title.bg",
      "ui.alert.bg",
    ]),
    "program526/skin/ui.tse": Object.freeze([
      "ui.main.map.button.sound.open.up",
      "ui.main.map.button.sound.open.over",
      "ui.main.map.button.sound.open.down",
      "ui.main.map.button.sound.close.up",
      "ui.main.map.button.sound.close.over",
      "ui.main.map.button.sound.close.down",
    ]),
  });
function pe(c, d) {
  let f = fe[c];
  return !!f && f.includes(String(d));
}
var ue = Object.freeze([
    "data/sound/bgsound3319.",
    J + "boot.json",
    "ui/login/",
    "ui/xingxiang_",
    "ui/wenzi_",
  ]),
  m = null,
  q = new Set();
function we(c) {
  return (q.add(c), () => q.delete(c));
}
var Z = 0;
function he() {
  return Z;
}
function xe(c) {
  if (ee() !== c) {
    Z++;
    for (let d of q)
      try {
        d();
      } catch (f) {
        console.error("[resenc]", f);
      }
  }
}
function ee() {
  return m ? m.hex + "/" + m.key.gen + "/" + [...m.types].join(",") : "";
}
function ge(c) {
  let d = ee(),
    f = "";
  if (!c || typeof c != "object") m = null;
  else
    try {
      let g = ce(String(c.k || ""), Number(c.g)),
        h = new Set(
          (Array.isArray(c.t) ? c.t : []).filter((i) => Object.prototype.hasOwnProperty.call(Q, i)),
        );
      m = { key: g, types: h, hex: String(c.k).toLowerCase() };
    } catch (i) {
      ((m = null), (f = String(i && i.message ? i.message : i)));
    }
  (($ = !0), xe(d));
  for (let j of te.splice(0)) j();
  return f;
}
var $ = !1,
  te = [],
  ne = null;
function me() {
  return $;
}
function ye() {
  return $ ? Promise.resolve() : new Promise((c) => te.push(c));
}
function Ae(c) {
  ne = Promise.resolve(c).then(
    (d) => d === !0,
    () => !1,
  );
}
var _ = null,
  F = !1,
  re = Promise.resolve();
function Ee(c) {
  ((F = !0),
    (re = Promise.resolve(c)
      .then(
        (d) => {
          _ = new Set(Array.isArray(d) ? d.map(String) : []);
        },
        () => {
          _ = new Set();
        },
      )
      .finally(() => {
        F = !1;
      })));
}
function Ue(c) {
  return $ ? !1 : F ? !0 : _ !== null && (_.has(c) || _.has("*"));
}
function je() {
  return $ || !F;
}
function ke() {
  return re;
}
function Oe() {
  return ne;
}
function Se() {
  return m ? { k: m.hex, g: m.key.gen } : null;
}
function ve(c) {
  let d = B(c);
  if (ue.some((f) => d.startsWith(f))) return "";
  for (let [f, g] of Object.entries(Q)) for (let h of g) if (d.startsWith(h)) return f;
  return "";
}
function He() {
  return m ? m.key : null;
}
function ze(c) {
  return m !== null && m.types.has(c);
}
function De(c, d) {
  if (!m) throw new Error("resenc: chưa có khoá");
  return "rese/" + m.key.gen + "/" + ie(m.key, c, d);
}
function Pe(c) {
  if (!m) throw new Error("resenc: chưa có khoá");
  return "rese/" + m.key.gen + "/" + ae(m.key, c);
}
export {
  X as a,
  ce as b,
  le as c,
  be as d,
  de as e,
  J as f,
  pe as g,
  we as h,
  he as i,
  ge as j,
  me as k,
  ye as l,
  Ae as m,
  Ee as n,
  Ue as o,
  je as p,
  ke as q,
  Oe as r,
  Se as s,
  ve as t,
  He as u,
  ze as v,
  De as w,
  Pe as x,
};
