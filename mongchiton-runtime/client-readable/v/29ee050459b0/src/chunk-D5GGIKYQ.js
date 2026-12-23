import { u as c } from "./chunk-NOBUJN2N.js";
var cn = "vlcm_pad_v2:",
  Tt = /^[A-Za-z0-9:_.-]{1,48}$/,
  $ = Object.freeze({
    joy: { anchor: "bl", x: 140, y: 96, size: 132, alpha: 0.85, on: !0 },
    attack: { anchor: "br", x: 70, y: 110, size: 72, alpha: 0.92, on: !0 },
    s0: { anchor: "br", x: 70, y: 216, size: 48, alpha: 0.92, on: !0 },
    s1: { anchor: "br", x: 120, y: 204, size: 48, alpha: 0.92, on: !0 },
    s2: { anchor: "br", x: 158, y: 169, size: 48, alpha: 0.92, on: !0 },
    s3: { anchor: "br", x: 175, y: 121, size: 48, alpha: 0.92, on: !0 },
    s4: { anchor: "br", x: 168, y: 70, size: 48, alpha: 0.92, on: !0 },
    jump: { anchor: "br", x: 236, y: 90, size: 56, alpha: 0.92, on: !0 },
    pk: { anchor: "br", x: 216, y: 160, size: 46, alpha: 0.92, on: !0 },
    tab: { anchor: "br", x: 22, y: 168, size: 44, alpha: 0.92, on: !0 },
    p0: { anchor: "br", x: 322, y: 52, size: 44, alpha: 0.92, on: !0 },
    p1: { anchor: "br", x: 292, y: 98, size: 44, alpha: 0.92, on: !0 },
    pages: { anchor: "br", x: 110, y: 22, size: 44, alpha: 0.9, on: !0 },
    chain: { anchor: "br", x: 226, y: 26, size: 48, alpha: 0.92, on: !0 },
    bag: { anchor: "br", x: 214, y: 226, size: 44, alpha: 0.92, on: !1 },
    auto: { anchor: "br", x: 278, y: 24, size: 44, alpha: 0.92, on: !0 },
    grid: { anchor: "tr", x: 168, y: 98, size: 44, alpha: 0.92, on: !0 },
    tc: { anchor: "tr", x: 220, y: 98, size: 52, alpha: 0.95, on: !0 },
    mail: { anchor: "tr", x: 360, y: 40, size: 44, alpha: 0.92, on: !1 },
    chat: { anchor: "tr", x: 272, y: 98, size: 44, alpha: 0.9, on: !1 },
    pick: { anchor: "tr", x: 324, y: 98, size: 44, alpha: 0.9, on: !1 },
    buff: { anchor: "tr", x: 376, y: 98, size: 44, alpha: 0.9, on: !1 },
    ride: { anchor: "tr", x: 428, y: 98, size: 44, alpha: 0.9, on: !1 },
    eye: { anchor: "tr", x: 480, y: 98, size: 44, alpha: 0.85, on: !1 },
    fly: { anchor: "bl", x: 26, y: 130, size: 44, alpha: 0.9, on: !1 },
    sit: { anchor: "bl", x: 26, y: 78, size: 44, alpha: 0.9, on: !1 },
    act: { anchor: "bl", x: 26, y: 26, size: 44, alpha: 0.9, on: !1 },
    m0: { anchor: "bl", x: 67, y: 170, size: 44, alpha: 0.9, on: !0 },
    m1: { anchor: "bl", x: 111, y: 196, size: 44, alpha: 0.9, on: !0 },
    m2: { anchor: "bl", x: 163, y: 198, size: 44, alpha: 0.9, on: !0 },
    m3: { anchor: "bl", x: 209, y: 174, size: 44, alpha: 0.9, on: !0 },
    m4: { anchor: "bl", x: 238, y: 132, size: 44, alpha: 0.9, on: !0 },
  }),
  an = Object.freeze(["tc", "chain"]),
  sn = 52,
  Pt = Object.freeze(["joy", "attack", "grid"]),
  St = Object.freeze({
    skills: Object.freeze([
      "attack",
      "s0",
      "s1",
      "s2",
      "s3",
      "s4",
      "jump",
      "pk",
      "chain",
      "tab",
      "p0",
      "p1",
      "pages",
      "bag",
      "auto",
    ]),
    top: Object.freeze(["grid", "tc", "mail", "chat", "pick", "buff", "ride", "eye"]),
    left: Object.freeze(["fly", "sit", "act"]),
    mount: Object.freeze(["m0", "m1", "m2", "m3", "m4"]),
    joy: Object.freeze(["joy"]),
  });
function Yn(d) {
  if (st(d)) return "top";
  for (let e of Object.keys(St)) if (St[e].includes(d)) return e;
  return "";
}
var Ct = Object.freeze([
    { id: "self", scale: !0 },
    { id: "map", scale: !0 },
    { id: "target", scale: !0 },
    { id: "quest", scale: !1 },
    { id: "chat", scale: !1 },
  ]),
  un = Object.freeze(Ct.map((d) => d.id)),
  fn = 0.7,
  ln = 1.4,
  pn = 0.3,
  q = 2000,
  Jn = Object.freeze({ pages: 4 }),
  Vn = 5;
function Nt(d) {
  return d.length === 2 && d[0] === "m" && d[1] >= "0" && d[1] <= "4" ? d.charCodeAt(1) - 48 : -1;
}
var at = Object.freeze(Object.keys($)),
  Lt = Object.freeze({
    s5: 48,
    s6: 48,
    s7: 48,
    s8: 48,
    s9: 48,
    lock: 44,
    counter: 46,
    spage: 44,
    pgsw: 44,
    back: 44,
    pkf: 48,
    kc: 48,
    tuchoi: 44,
  }),
  Wn = Object.freeze(Object.keys(Lt)),
  Zn = 10;
function hn(d) {
  return $[d] ? $[d].size : Lt[d] || 44;
}
function st(d) {
  return typeof d == "string" && d.startsWith("g:");
}
function qn(d) {
  return typeof d == "string" && Tt.test(d) ? "g:" + d : "";
}
function $n(d) {
  return st(d) || (at.includes(d) && !Pt.includes(d) && Nt(d) < 0);
}
function Qn(d) {
  return d.length === 2 && d[0] === "s" && d[1] >= "0" && d.charCodeAt(1) - 48 < 5
    ? d.charCodeAt(1) - 48
    : -1;
}
function vn(d, e) {
  let f = (d * 5 + e) % 20;
  return f < 10 ? { bar: f, extra: -1 } : { bar: -1, extra: f - 10 };
}
function P(d, e, f) {
  return d < e ? e : d > f ? f : d;
}
function dn() {
  let d = {};
  for (let e of at) {
    let f = $[e];
    d[e] = { anchor: f.anchor, x: f.x, y: f.y, scale: 1, alpha: f.alpha, on: f.on };
  }
  return d;
}
function xn() {
  let d = {};
  for (let e of un) d[e] = { dx: 0, dy: 0, scale: 1, alpha: 1 };
  return d;
}
var yn = [26, 78, 130, 182, 234],
  mn = 196;
function ct(d, e) {
  ((e.anchor === "bl" || e.anchor === "br" || e.anchor === "tl" || e.anchor === "tr") &&
    (d.anchor = e.anchor),
    Number.isFinite(e.x) &&
      Number.isFinite(e.y) &&
      ((d.x = P(Math.round(e.x), 20, 4000)), (d.y = P(Math.round(e.y), 20, 4000))),
    Number.isFinite(e.scale) && (d.scale = P(e.scale, 0.6, 1.7)),
    Number.isFinite(e.alpha) && (d.alpha = P(e.alpha, 0.25, 1)),
    typeof e.on == "boolean" && (d.on = e.on));
}
function gn(g) {
  let h = [],
    k = [];
  for (let l = 0; l < 3; l++) {
    let m = dn(),
      p = g && Array.isArray(g.presets) && g.presets[l] ? g.presets[l] : null;
    if (p && typeof p == "object") {
      for (let z of at) {
        let A = p[z];
        if (A && typeof A == "object") {
          let D = Nt(z);
          if (D >= 0 && A.anchor === "bl" && A.x === yn[D] && A.y === mn) {
            ct(m[z], { scale: A.scale, alpha: A.alpha, on: A.on });
            continue;
          }
          ct(m[z], A);
        }
      }
      let y = 0;
      for (let E of Object.keys(p)) {
        let F = p[E];
        if (y >= 24 || !st(E) || !Tt.test(E.slice(2)) || !F || typeof F != "object") continue;
        let G = { anchor: "tr", x: 220, y: 150, scale: 1, alpha: 0.92, on: !0 };
        (ct(G, F), (m[E] = G), y++);
      }
    }
    if (p && typeof p == "object") {
      for (let I of an)
        if (!p[I] || typeof p[I] != "object") {
          let J = m[I];
          J.on =
            J.on &&
            !Object.keys(m).some(
              (K) =>
                K !== I &&
                m[K].on &&
                m[K].anchor === J.anchor &&
                Math.hypot(m[K].x - J.x, m[K].y - J.y) < sn,
            );
        }
    }
    for (let K of Pt) m[K].on = !0;
    h.push(m);
    let r = xn(),
      w =
        g && Array.isArray(g.blocks) && g.blocks[l] && typeof g.blocks[l] == "object"
          ? g.blocks[l]
          : null;
    if (w)
      for (let L of Ct) {
        let N = w[L.id];
        if (!N || typeof N != "object") continue;
        let O = r[L.id];
        (Number.isFinite(N.dx) &&
          Number.isFinite(N.dy) &&
          ((O.dx = P(Math.round(N.dx), -q, q)), (O.dy = P(Math.round(N.dy), -q, q))),
          L.scale && Number.isFinite(N.scale) && (O.scale = P(N.scale, fn, ln)),
          Number.isFinite(N.alpha) && (O.alpha = P(N.alpha, pn, 1)));
      }
    k.push(r);
  }
  return { presets: h, blocks: k };
}
function it(d, e = 0) {
  return cn + (d || "") + (e > 0 ? "#" + e : "");
}
function It(d, e) {
  try {
    let f = d ? d.getItem(e) : null;
    return f ? JSON.parse(f) : null;
  } catch {
    return null;
  }
}
function te(d, e, f = 0) {
  let g = f > 0 ? It(d, it(e, f)) : null;
  return (g || (g = It(d, it(e))), gn(g));
}
function ne(d, e, f, g = 0) {
  try {
    if (d)
      return (d.setItem(it(e, g), JSON.stringify({ presets: f.presets, blocks: f.blocks })), !0);
  } catch {}
  return !1;
}
function ee(d, e, f) {
  let g = hn(d);
  return Math.max(d === "pages" ? 36 : 44, Math.round(g * e.scale * f));
}
function bn(d, e) {
  return (d.anchor[1] === "l") !== (e && d.anchor[0] === "b");
}
function oe(d, e, f, g, h) {
  return ((h.x = bn(d, g) ? d.x : e - d.x), (h.y = d.anchor[0] === "t" ? d.y : f - d.y), h);
}
function re(e, f, g, h, k, l) {
  ((f = P(f, 20, Math.max(20, h - 20))), (g = P(g, 20, Math.max(20, k - 20))));
  let m = f < h / 2,
    p = g < k / 2;
  ((e.anchor = (p ? "t" : "b") + (m !== (l && !p) ? "l" : "r")),
    (e.x = Math.round(m ? f : h - f)),
    (e.y = Math.round(p ? g : k - g)));
}
function ce(g, h, k, l, m) {
  let p = -1 / 0,
    r = 1 / 0,
    u = -1 / 0,
    w = 1 / 0;
  for (let x of g)
    ((p = Math.max(p, 20 - x.x)),
      (r = Math.min(r, Math.max(20, l - 20) - x.x)),
      (u = Math.max(u, 20 - x.y)),
      (w = Math.min(w, Math.max(20, m - 20) - x.y)));
  return { dx: p > r ? 0 : P(h, p, r), dy: u > w ? 0 : P(k, u, w) };
}
var kn = 520,
  zt = 16,
  En = 96,
  Rt = 100,
  An = 0.7;
function v(d, e) {
  let f = d - e;
  return Math.abs(Math.atan2(Math.sin(f), Math.cos(f)));
}
var Q = 6000,
  On = 0.35;
function ut(d, e) {
  let f = d.pk;
  return e.kind === c && f !== void 0 && f !== null && (f.sameTeam(e) || f.sameGuild(e));
}
function _n(d) {
  let e = d.r;
  return !e || !(e.width > 0) || typeof d.camX != "number"
    ? null
    : { x0: d.camX, y0: d.camY, x1: d.camX + e.width, y1: d.camY + e.height };
}
function nt(d, e) {
  let f = _n(d);
  return f === null || (e.px >= f.x0 && e.px <= f.x1 && e.py >= f.y0 && e.py <= f.y1);
}
function ft(g, h) {
  let k = g.main;
  if (!k || !g.chars) return null;
  let l = h.pkMucTieu || null,
    m = null,
    p = null,
    r = 1 / 0,
    w = 1 / 0,
    y = !1;
  for (let z of g.chars.values()) {
    if (
      z === k ||
      z.dead ||
      !h.canAttack(z) ||
      !nt(g, z) ||
      (typeof h.noAutoPick == "function" && h.noAutoPick(z))
    )
      continue;
    let A = Math.hypot(z.px - k.px, z.py - k.py);
    if (z.kind === c) {
      if (l !== null && l.tru(z)) continue;
      let D = l !== null && l.uu(z);
      ((D && !y) || (D === y && A < r)) && ((r = A), (m = z), (y = D));
    } else A < w && ((w = A), (p = z));
  }
  return m || p;
}
function se(h, l, m, p, r, w = null, y = -1) {
  let z = h.main;
  if (!z || !h.chars) return null;
  let E = Math.max(m, kn),
    F = p !== 0 || r !== 0,
    G = !F && y >= 0,
    I = F ? Math.atan2(r, p) : G ? (((y & 7) * 45 + 90) * Math.PI) / 180 : 0,
    J = null,
    K = 1 / 0;
  for (let N of h.chars.values()) {
    if (
      N === z ||
      !l.canAttack(N) ||
      ut(l, N) ||
      (typeof l.noAutoPick == "function" && l.noAutoPick(N))
    )
      continue;
    if (N.kind === c && w !== null && N.id !== w.engageId) {
      let Y = w.hitMe.get(N.id);
      if (Y === void 0 || w.now - Y > Q) continue;
    }
    let T = N.px - z.px,
      V = N.py - z.py,
      W = Math.hypot(T, V);
    if (W > E) continue;
    let X = W;
    if (
      (F
        ? (X *= 0.35 + (v(Math.atan2(V, T), I) / Math.PI) * 1.6)
        : G && (X *= 0.8 + (v(Math.atan2(V, T), I) / Math.PI) * 0.4),
      w !== null)
    ) {
      let Z = w.hitMe.get(N.id),
        a0 = Z !== void 0 && w.now - Z <= Q;
      (a0 && (X *= 0.35), N.id === w.engageId && (X *= 0.6));
      let a1 = w.byOther.get(N.id);
      !a0 && a1 !== void 0 && w.now - a1 <= Q && N.maxHp > 0 && N.hp / N.maxHp < On && (X *= 2.5);
    }
    X < K && ((K = X), (J = N));
  }
  return J;
}
function ue(h, k, l, m, p = 0) {
  let r = h.main;
  if (!r || !h.chars) return null;
  let w = Math.max(m * 1.4, 220),
    y = null,
    z = 1 / 0;
  for (let A of h.chars.values()) {
    if (
      (p !== 0 && A.kind !== p) ||
      A === r ||
      A.isSelf ||
      A.dead ||
      ut(k, A) ||
      (p === 0 && !k.canAttack(A))
    )
      continue;
    let D = A.px - r.px,
      E = A.py - r.py,
      F = Math.hypot(D, E);
    if (F > w) continue;
    let G = v(Math.atan2(E, D), l);
    if (G > An) continue;
    let I = G * 260 + F * 0.5;
    I < z && ((z = I), (y = A));
  }
  return y;
}
var Mn = 640;
function fe(h, l, m, p, r, w = 0) {
  let y = h.main;
  if (!y || !h.chars) return null;
  let z = m !== 0 || p !== 0,
    D = z ? Math.atan2(p, m) : 0,
    E = l.pk,
    F = null,
    G = 1 / 0;
  for (let I of h.chars.values()) {
    if (
      I.kind !== c ||
      I === y ||
      I.isSelf ||
      I.dead ||
      I.id === w ||
      ut(l, I) ||
      (l.pkMucTieu && l.pkMucTieu.tru(I))
    )
      continue;
    let J = I.px - y.px,
      K = I.py - y.py,
      L = Math.hypot(J, K);
    if (L > Mn) continue;
    let N = L + 40;
    if ((z && (N *= 0.35 + (v(Math.atan2(K, J), D) / Math.PI) * 1.6), r !== null)) {
      let R = r.hitMe.get(I.id);
      R !== void 0 && r.now - R <= Q * 2 && (N *= 0.3);
    }
    ((l.pkMucTieu ? l.pkMucTieu.uu(I) : E && E.hate(I.id) > 0) && (N *= 0.5),
      N < G && ((G = N), (F = I)));
  }
  return F;
}
function le(d, e) {
  let f = Math.min(1, Math.max(0, (d - zt) / (En - zt)));
  return Rt + f * Math.max(0, e - Rt);
}
var U = 144,
  Dt = new Float32Array(U),
  Gt = new Float32Array(U);
for (let t = 0; t < U; t++)
  ((Dt[t] = Math.cos((t * 2 * Math.PI) / U)), (Gt[t] = Math.sin((t * 2 * Math.PI) / U)));
var Sn = 9231615,
  In = 7929760,
  Tn = 16768110,
  Pn = 16734800,
  Cn = 16765550,
  jt = 7923455;
function tt(d, e, f, g, h, k) {
  let l = g / 2;
  (d.fillRect(e - l - 1, f - l - 1, g + 2, g + 2, 0, k * 0.5),
    d.fillRect(e - l, f - l, g, g, h, k));
}
function B(g, h, k, l, m, p, r, u, w) {
  for (let x = 0; x < U; x += u) tt(g, h + Dt[x] * l, k + Gt[x] * m, w, p, r);
}
function pe(d, e, f, g) {
  B(d, e, f, 26, 13, g, 0.95, 6, 3);
}
function he(g, h, k, l, m, p) {
  let r = l - h,
    w = m - k,
    x = Math.hypot(r, w);
  if (!(x < 150))
    for (let y = 0; y < 4; y++) {
      let z = (52 + y * 14) / x;
      tt(g, h + r * z, k - 18 + w * z, 3 + y, p, 0.95);
    }
}
function de() {
  return {
    on: !1,
    cancel: !1,
    kind: "",
    x: 0,
    y: 0,
    ok: !1,
    moved: !1,
    max: 0,
    range: 0,
    cand: null,
  };
}
function xe(h, k, l) {
  if (!k.on || k.cancel || !l) return;
  let m = l.px,
    p = l.py;
  if (k.kind === "jump") {
    B(h, m, p, k.max, k.max, Sn, 0.45, 2, 3);
    let r = k.ok ? (k.moved ? Tn : In) : Pn,
      w = (m + k.x) / 2,
      y = (p + k.y) / 2 - 120;
    for (let z = 1; z < 30; z++) {
      if (z % 3 === 0) continue;
      let A = z / 30,
        D = (1 - A) * (1 - A),
        E = 2 * A * (1 - A),
        F = A * A;
      tt(h, D * m + E * w + F * k.x, D * (p - 20) + E * y + F * k.y, 4, r, 0.95);
    }
    for (let G = -2; G <= 2; G++) {
      let I = 20 * Math.sqrt(1 - ((G * 4) / 11) * ((G * 4) / 11));
      h.fillRect(k.x - I, k.y + G * 4 - 2, I * 2, 4, r, 0.25);
    }
    B(h, k.x, k.y, 20, 11, r, 0.95, 6, 3);
  } else {
    if (k.kind === "skill") {
      B(h, m, p, k.range, k.range, Cn, 0.6, k.range > 150 ? 2 : 4, 3);
      let J = k.cand;
      if (J) {
        let K = J.px - m,
          L = J.py - 14 - (p - 18),
          N = Math.max(2, Math.min(60, Math.round(Math.hypot(K, L) / 9)));
        for (let O = 1; O < N; O++) tt(h, m + (K * O) / N, p - 18 + (L * O) / N, 3, jt, 0.95);
        B(h, J.px, J.py, 22, 11, jt, 0.95, 6, 3);
      }
    }
  }
}
var et = 4,
  j = 10,
  H = 8,
  Nn = 100,
  ht = 350,
  Ft = 1500,
  Ln = 3000,
  zn = 300,
  Yt = 50000,
  dt = 0,
  xt = 1,
  Jt = 4,
  Rn = 3,
  Kt = 3,
  jn = 1500,
  lt = 3000,
  M = Object.freeze({
    USER: "user",
    NO_TARGET: "none",
    DEAD: "dead",
    BLOCKED: "blocked",
    NO_MP: "mp",
    SCENE: "scene",
    SELF: "self",
    EMPTY: "empty",
    AUTO: "auto",
  }),
  Xt = Object.freeze({
    on: "Chuỗi chiêu %: bắt đầu",
    off: "Chuỗi chiêu: đã dừng",
    needTarget: "Cần chọn mục tiêu mới có thể xuất chiêu",
    lost: "Mất mục tiêu: chuỗi chiêu dừng",
    dead: "Mục tiêu đã ngã: chuỗi chiêu dừng",
    mp: "Điểm NL không đủ: chuỗi chiêu dừng",
    empty: "Chuỗi chiêu % chưa có chiêu nào",
    auto: "Đang Tự Đánh: chuỗi chiêu dừng",
    autoOff: "Đã tắt Tự Đánh để chạy chuỗi chiêu",
  }),
  Dn = Object.freeze({
    off: "PK: đã tắt",
    onTim: "đánh người chơi trong màn hình trước",
    onCham: "chỉ đánh mục tiêu bạn chạm chọn",
    onNhay: "tự nhảy",
    onPhim: "xoay kỹ năng ở mười ô phím tắt",
    onCu: "xoay mọi kỹ năng phím tắt",
    onCombo: "ra chiêu theo trang combo %",
    trongPhim:
      "Mười ô phím tắt chưa có kỹ năng tấn công: PK chỉ Đánh Thường. Gán ở Võ Công › Cài đặt phím tắt",
    trongCombo: "Trang combo % chưa có chiêu: PK chỉ Đánh Thường. Cài ở Võ Công › Cài đặt combo",
    chamChon: "PK: tự tìm mục tiêu đang tắt, hãy chạm chọn người cần đánh",
    auto: "Đang Tự Đánh: PK đã tắt",
    autoOff: "Đã tắt Tự Đánh để bật PK",
  });
function Gn(d) {
  let e = d && d.def;
  return !!e && e.id !== Yt && (e.mode === xt || (e.mode === dt && (e.flags & Jt) !== 0));
}
var Un = Object.freeze([52006, 52007]);
function Fn(d, e, f, g) {
  return !(f > 0) || !(g > 0) || e * 100 >= g * f ? 0 : d.find((h) => Un.includes(h)) || 0;
}
function wt(d, e = null) {
  let f = [];
  for (let g = 0; g < 10; g++) f.push(d(g) | 0);
  for (let h = 0; e && h < 10; h++) f.push(e("padX" + h) | 0);
  return f;
}
function pt(d, e) {
  return d < 3 && e < H
    ? "padC" + (d * H + e)
    : "padCE" + (d < 3 ? d * (j - H) + (e - H) : 3 * (j - H) + e);
}
function Kn(d, e) {
  return Math.max(ht, Math.max(0, d("padCG" + e) | 0) * 1000);
}
function Xn(d) {
  return !!(d && d.def) && (d.def.mode === dt || d.def.mode === xt) && d.def.id !== Yt;
}
function wn(d) {
  let e = [];
  for (let f of Array.isArray(d) ? d : []) {
    let g = Number(f);
    Number.isInteger(g) && g > 0 && g <= 999999 && !e.includes(g) && e.length < j && e.push(g);
  }
  for (; e.length < j;) e.push(0);
  return e;
}
function Bt(d, e, f) {
  let g = d.length;
  for (let h = 0; h < g; h++) {
    let i = (e + h) % g;
    if (f(d[i])) return i;
  }
  return -1;
}
function Ht(d, e, f) {
  let g = d.map((k, l) => l).sort((k, l) => d[k].sentAt - d[l].sentAt || k - l),
    h = [];
  for (let k of g) {
    let l = d[k];
    if (!(l.grp && h.includes(l.grp))) {
      if (f(l)) return k;
      l.grp && l.def.cdOwn > 0 && e < l.cdEnd && e >= l.sentAt + l.def.cdOwn && h.push(l.grp);
    }
  }
  return -1;
}
function ke(h) {
  let { game: l, scene: m, bus: p, combat: r } = h,
    w = h.notice || ((aI, aJ = 1) => p.emit("notice", { type: aJ, text: aI })),
    y = h.full === !0,
    E = y ? "pkfull" : "pkchain",
    N = y ? { ...Xt, ...Dn } : Xt,
    X = {
      on: !1,
      chain: 0,
      ptr: 0,
      rounds: 0,
      casts: 0,
      last: 0,
      reason: "",
      nextAt: 0,
      waitUntil: 0,
    },
    a0 = { k: null, at: 0, cdEnd: 0, heard: -1 },
    a1 = [],
    a2 = [],
    a3 = { on: !1, chain: 0, reason: "" },
    a4 = { chain: 0, slot: 0, id: 0 },
    a5 = null,
    a6 = null,
    a7 = { n: 0, at: 0, restUntil: 0 },
    a8 = -1,
    a9 = !1,
    aa = !1,
    ab = (aI) => !!(l.congTac && l.congTac.tat(aI)),
    ac = () => ab("nutpk.nguon"),
    ad = () => y && !ac() && h.opt("padPkSrc") === 1,
    ae = () => ab("nutpk.tunhay") || h.opt("padPkJump") !== 0,
    af = () => ab("nutpk.tutim") || h.opt("padPkFind") !== 0,
    ag = () => l.nowMs || 0,
    ah = () => l.skillBar || null,
    ai = () => (l.skills && l.skills.model ? l.skills.model.mp : 0);
  function aj() {
    let aI = h.opt("padChain") | 0;
    return aI >= 0 && aI < et ? aI : 0;
  }
  X.chain = aj();
  function ak(aI) {
    let aJ = [];
    for (let aK = 0; aK < j; aK++) aJ.push(h.opt(pt(aI, aK)) | 0);
    return aJ;
  }
  let al = (aI) => {
    let aJ = ah() && ah().bar ? ah().bar[aI] : null;
    return aJ && aJ.known ? aJ.known.def.id : 0;
  };
  function am(aI) {
    ((a1.length = 0), (a2.length = 0));
    let aJ = ah();
    if (!aJ || typeof aJ.known != "function") return a1;
    if (y && !ad()) {
      let aK = wt(al, ac() ? h.opt : null);
      for (let aL = 0; aL < aK.length; aL++) {
        let aM = aK[aL] > 0 ? aJ.known(aK[aL]) : null;
        Gn(aM) && !a1.includes(aM) && (a1.push(aM), a2.push(aL));
      }
      return a1;
    }
    for (let aN = 0; aN < j; aN++) {
      let aO = h.opt(pt(aI, aN)) | 0,
        aP = aO > 0 ? aJ.known(aO) : null;
      Xn(aP) && (a1.push(aP), a2.push(aN));
    }
    return a1;
  }
  function ao() {
    (a1.length === 0 &&
      !a9 &&
      w(ad() ? N.trongCombo.replace("%", String(X.chain + 1)) : N.trongPhim),
      (a9 = a1.length === 0));
  }
  function ap() {
    let aI = aj();
    aI !== X.chain && ((X.chain = aI), (X.ptr = 0));
  }
  function aq() {
    ((a3.on = X.on), (a3.chain = X.chain), (a3.reason = X.reason), p.emit(E + ":state", a3));
  }
  function ar(aI, aJ, aK) {
    let aL = Math.max(aK.def.range, 1) * 25,
      aM = aJ.px - aI.px,
      aN = aJ.py - aI.py;
    return aM * aM + aN * aN <= aL * aL;
  }
  function as() {
    if (!af()) {
      let aN = l.tapTarget || null;
      return (
        aN && aN.dead && (l.tapTarget = null),
        aN && !aN.dead && m.target && m.chars.get(aN.id) === aN && l.canAttack(aN) ? aN : null
      );
    }
    let aI = m.target,
      aJ = !!aI && !aI.dead && l.canAttack(aI),
      aK = l.pkMucTieu || null,
      aL = aI === a6 && aI !== null && aI.kind === c;
    if (aJ && aI.kind === c && (aI !== a6 || (nt(m, aI) && !(aK !== null && aK.tru(aI))))) {
      if (aL && aK !== null && !aK.uu(aI)) {
        let aO = ft(m, l);
        if (aO && aO !== aI && aO.kind === c && aK.uu(aO)) return aO;
      }
      return aI;
    }
    let aM = ft(m, l);
    return aM && (aM.kind === c || !aJ || (aI === a6 && !nt(m, aI)))
      ? aM
      : aJ && !(aL && aK !== null && aK.tru(aI))
        ? aI
        : null;
  }
  function au(aI, aJ, aK) {
    let aL = l.jump;
    if (typeof h.jump != "function" || !aL || !aL.state || aK.kind !== c) return;
    a7.n > 0 && aI - a7.at > jn && ((a7.n = 0), (a7.restUntil = a7.at + lt));
    let aM = aL.state;
    if (aI < a7.restUntil || !l.canAct || !aM.permit || (!aM.free && aM.pp < (aL.cost || 0)))
      return;
    if (typeof aL.isFlying == "function" && aL.isFlying(aJ)) {
      let aO = aL.flights && typeof aL.flights.get == "function" ? aL.flights.get(aJ.id) : void 0;
      a7.n > 0 &&
        a7.n < Kt &&
        aM.second &&
        aO &&
        !aO.second &&
        aL.progress(aJ, aI) >= 0.5 &&
        h.jump() &&
        (a7.n++, (a7.at = aI));
      return;
    }
    let aN = ah();
    if (!(r.busy(aJ) || (aN && typeof aN.pending == "function" && aN.pending()) || aE(aI))) {
      if (a7.n >= Kt) {
        ((a7.n = 0), (a7.restUntil = aI + lt));
        return;
      }
      h.jump() ? (a7.n++, (a7.at = aI)) : ((a7.n = 0), (a7.restUntil = aI + lt));
    }
  }
  function av() {
    if (y && !af()) return as();
    let aI = m.target;
    if (aI && !aI.dead && l.canAttack(aI)) return aI;
    if (y) return as();
    let aJ = l.hitSkill && typeof l.hitSkill.reachPx == "function" ? l.hitSkill.reachPx() : 75;
    return typeof r.pick == "function" ? r.pick(aJ) : null;
  }
  function aw(aI, aJ) {
    return X.on ? ((X.on = !1), (X.reason = aI), aJ && w(aJ), aq(), !0) : !1;
  }
  function ax() {
    return (
      ap(),
      "PK: bật — " +
        [
          af() ? N.onTim : N.onCham,
          ...(ae() ? [N.onNhay] : []),
          ad() ? N.onCombo.replace("%", String(X.chain + 1)) : ac() ? N.onCu : N.onPhim,
        ].join(",\x20")
    );
  }
  function ay(aI) {
    if (
      (Number.isInteger(aI) && aI >= 0 && aI < et && aI !== X.chain && az(aI), !m.main || !l.canAct)
    )
      return !1;
    if (!y && am(X.chain).length === 0) return (p.emit(E + ":open", { chain: X.chain }), !1);
    y && l.pkMucTieu && l.pkMucTieu.taiSan();
    let aJ = av();
    if (!aJ && !y) {
      let aM = m.target,
        aN = aM && typeof l.noHitReason == "function" ? l.noHitReason(aM) : "";
      return (w(aN || N.needTarget, aN ? 1 : 5), !1);
    }
    let aK = y && !!aJ && m.target !== aJ;
    aJ && m.target !== aJ && l.setTarget(aJ);
    let aL = l.auto;
    return (
      (a8 = -1),
      aL &&
        aL.state &&
        aL.state.isStart &&
        typeof aL.stop == "function" &&
        (aL.stop(), (a8 = ag()), w(N.autoOff)),
      (X.on = !0),
      (X.reason = ""),
      (a5 = aJ),
      (X.ptr = 0),
      (X.rounds = 0),
      (X.casts = 0),
      (X.last = 0),
      (X.nextAt = 0),
      (X.waitUntil = 0),
      (a0.k = null),
      (a6 = aK ? aJ : null),
      (a7.n = 0),
      (a7.restUntil = 0),
      w(y ? ax() : N.on.replace("%", String(X.chain + 1))),
      y && ((aa = !1), (a9 = !1), am(X.chain), ao()),
      aq(),
      aG(ag()),
      !0
    );
  }
  function az(aI) {
    return !Number.isInteger(aI) || aI < 0 || aI >= et
      ? !1
      : (aI !== aj() && h.setOpt("padChain", aI), (X.chain = aI), (X.ptr = 0), aq(), !0);
  }
  function aA(aI, aJ) {
    if (!Number.isInteger(aI) || aI < 0 || aI >= et) return !1;
    let aK = wn(aJ),
      aL = ak(aI);
    for (let aM = 0; aM < j; aM++) aK[aM] !== aL[aM] && h.setOpt(pt(aI, aM), aK[aM]);
    return (aI === X.chain && (X.ptr = 0), aq(), !0);
  }
  function aB(aI, aJ, aK, aL, aM) {
    if (aJ < aI.cdEnd || aJ - aI.sentAt < zn || aI.mpCost > ai()) return !1;
    let aN = aI.def.mode === xt || (aI.def.mode === dt && (aI.def.flags & Jt) !== 0);
    return !(aM && aN && aL && !ar(aK, aL, aI));
  }
  let aC = { nowMs: 0, main: null, t: null, steering: !1 },
    aD = (aI) => aB(aI, aC.nowMs, aC.main, aC.t, aC.steering);
  function aE(aI) {
    let aJ = a0.k;
    if (aJ === null) return !1;
    let aK = aJ.sentAt >= a0.at ? aJ.sentAt : -1;
    if (aK < 0) {
      if (aI - a0.at > Ft) return ((a0.k = null), !1);
      let aL = ah();
      return aL && typeof aL.pending == "function" && aL.pending() ? !0 : ((a0.k = null), !1);
    }
    return aJ.cdEnd !== a0.cdEnd || a0.heard >= aK || aI - aK > Ft ? ((a0.k = null), !1) : !0;
  }
  function aF(aI, aJ, aK) {
    let aL = l.auto && l.auto.state && l.auto.state.cfg,
      aM = ah(),
      aN = Fn(wt(al), aJ.hp, aJ.maxHp, aL ? aL.hpCount | 0 : 0),
      aO = aN && aM && typeof aM.known == "function" ? aM.known(aN) : null,
      aP = aO ? aO.cdEnd : 0;
    return !aO || !aD(aO) || !r.castKnown(aO, aK, -1)
      ? !1
      : (X.casts++,
        (X.last = aN),
        (X.waitUntil = aI + ht),
        (a0.k = aO),
        (a0.at = aI),
        (a0.cdEnd = aP),
        !0);
  }
  function aG(aI) {
    if (!X.on || aI < X.nextAt) return;
    X.nextAt = aI + Nn;
    let aJ = m.main;
    if (!aJ || aJ.dead) {
      aw(M.SELF, "");
      return;
    }
    let aK = l.auto;
    if (aK && aK.state && aK.state.isStart) {
      if (a8 >= 0 && aI - a8 < Ln) return;
      aw(M.AUTO, N.auto);
      return;
    }
    a8 = -1;
    let aL = m.target;
    if (y) {
      if (((aL = as()), !aL)) {
        !af() && !aa && ((aa = !0), w(N.chamChon));
        return;
      }
      ((aa = !1), ap(), aL !== m.target && ((a6 = aL), l.setTarget(aL)));
    }
    if (!aL) {
      (a5 !== null && a5.dead ? aw(M.DEAD, N.dead) : aw(M.NO_TARGET, N.lost), (a5 = null));
      return;
    }
    if (((a5 = aL), aL.dead)) {
      aw(M.DEAD, N.dead);
      return;
    }
    if (!l.canAttack(aL)) {
      let aR = typeof l.noHitReason == "function" ? l.noHitReason(aL) : "";
      aw(aR ? M.BLOCKED : M.NO_TARGET, aR || N.lost);
      return;
    }
    if (am(X.chain).length === 0 && !y) {
      aw(M.EMPTY, N.empty.replace("%", String(X.chain + 1)));
      return;
    }
    let aM = ai(),
      aN = a1.every((aS) => aS.mpCost > aM);
    if (!y && aN) {
      aw(M.NO_MP, N.mp);
      return;
    }
    y && (ao(), ae() && au(aI, aJ, aL));
    let aO = !y || ad(),
      aP = ah();
    if (
      !l.canAct ||
      r.busy(aJ) ||
      (aP && typeof aP.pending == "function" && aP.pending()) ||
      aI < X.waitUntil ||
      aE(aI) ||
      (X.ptr >= a1.length && (X.ptr = 0),
      (aC.nowMs = aI),
      (aC.main = aJ),
      (aC.t = aL),
      (aC.steering = h.steering()),
      !aO && !ac() && aF(aI, aJ, aL))
    )
      return;
    let aQ = aO ? Bt(a1, X.ptr, aD) : Ht(a1, aI, aD);
    if (aQ >= 0) {
      let aS = a1[aQ],
        aT = aS.cdEnd;
      r.castKnown(aS, aL, -1) &&
        (aQ + 1 >= a1.length && X.rounds++,
        (X.ptr = (aQ + 1) % a1.length),
        X.casts++,
        (X.last = aS.def.id),
        (X.waitUntil = aI + (aO ? Kn(h.opt, X.chain) : ht)),
        (a0.k = aS),
        (a0.at = aI),
        (a0.cdEnd = aT),
        (a4.chain = X.chain),
        (a4.slot = a2[aQ]),
        (a4.id = aS.def.id),
        p.emit(E + ":cast", a4));
      return;
    }
    (!aO || (y && aN) || h.opt("padChainBasic") === 1) &&
      !l.autoAttack &&
      l.hitSkill &&
      !(typeof l.hitSkill.cooling == "function" && l.hitSkill.cooling()) &&
      r.attack(aL, !0);
  }
  function aH(aI) {
    let aJ = m.main,
      aK = m.target;
    if (!X.on || !aJ || !aK || am(X.chain).length === 0) return -1;
    ((aC.nowMs = aI), (aC.main = aJ), (aC.t = aK), (aC.steering = h.steering()));
    let aL = y ? Ht(a1, aI, aD) : Bt(a1, X.ptr < a1.length ? X.ptr : 0, aD);
    return aL >= 0 ? a2[aL] : -1;
  }
  return (
    p.on("scene:enter", () => aw(M.SCENE, "")),
    p.on("combat:swing", (aI) => {
      a0.k !== null && aI && l.self && aI.attackerId === l.self.id && (a0.heard = ag());
    }),
    p.on("skill:fail", (aI) => {
      (a0.k !== null && (a0.heard = ag()),
        X.on &&
          !y &&
          aI &&
          aI.reason === Rn &&
          a1.some((aJ) => aJ.def.id === aI.id) &&
          aw(M.NO_MP, N.mp));
    }),
    p.on(E + ":toggle", (aI) => {
      let aJ = aI && Number.isInteger(aI.chain) ? aI.chain : -1;
      X.on && (aJ < 0 || aJ === X.chain) ? aw(M.USER, N.off) : ay(aJ >= 0 ? aJ : void 0);
    }),
    p.on("settings:changed", (aI) => {
      if (!y) {
        if (aI && aI.key === "padChain") {
          let aJ = aj();
          aJ !== X.chain && ((X.chain = aJ), (X.ptr = 0), aq());
        } else
          aI &&
            typeof aI.key == "string" &&
            aI.key.startsWith("padC") &&
            aI.key !== "padChainBasic" &&
            aq();
      }
    }),
    {
      state: X,
      ids: ak,
      set: aA,
      select: az,
      start: ay,
      stop: () => aw(M.USER, N.off),
      toggle(aI) {
        return (p.emit(E + ":toggle", { chain: Number.isInteger(aI) ? aI : -1 }), X.on);
      },
      update: aG,
      nextSlot: aH,
      learned(aI) {
        return am(Number.isInteger(aI) ? aI : X.chain).map((aJ) => aJ.def.id);
      },
    }
  );
}
var Bn = Object.freeze([Object.freeze([88001, 88002, 88003])]);
function ot(d, e) {
  for (let f of Bn)
    if (f.includes(d)) {
      for (let g = f.length - 1; g >= 0; g--) if (e(f[g])) return f[g];
    }
  return d;
}
function Hn(d, e) {
  let f = new Set();
  return d.map((g) => {
    if (!(g > 0) || !e(g)) return g;
    let h = ot(g, e);
    return f.has(h) ? 0 : (f.add(h), h);
  });
}
function Vt(d, e) {
  let f = [];
  for (let g = 0; g < 10; g++) {
    let h = d.bar[g];
    f.push(h && h.known ? h.known.def.id : 0);
  }
  for (let i = 0; i < 10; i++) f.push(e("padX" + i) | 0);
  return f;
}
var Wt = (d) => (e) => !!d.known(e),
  Zt = (d) => !!(d && d.bar && typeof d.known == "function" && typeof d.place == "function");
function Ae(e, f, g) {
  if (!Zt(e)) return 0;
  let h = Vt(e, f),
    k = Hn(h, Wt(e)),
    l = 0;
  for (let m = 0; m < 10; m++) h[m] > 0 && k[m] === 0 && (e.clear(m + 1), l++);
  for (let p = 0; p < 10; p++) {
    let r = k[p] > 0 && k[p] !== h[p] ? e.known(k[p]) : null;
    r && !(r.slot >= 1 && r.slot <= 10) && (e.place(k[p], p + 1), l++);
  }
  for (let u = 0; u < 10; u++) k[10 + u] !== h[10 + u] && (g("padX" + u, k[10 + u]), l++);
  return l;
}
function Oe(g, h, k, l, m) {
  if (!Zt(g)) return;
  let p = Wt(g),
    r = m > 0 ? ot(m, p) : 0,
    w = (z) => r > 0 && z > 0 && p(z) && ot(z, p) === r,
    x = Vt(g, h),
    y = m > 0 ? g.known(m) : null;
  for (let z = 0; z < 20; z++)
    z === l ||
      !w(x[z]) ||
      (l < 10 && z < 10 && y && y.slot === z + 1) ||
      (z < 10 ? g.clear(z + 1) : k("padX" + (z - 10), 0));
  l >= 10 ? k("padX" + (l - 10), m) : m > 0 ? g.place(m, l + 1) : g.clear(l + 1);
}
function _e(d) {
  let e = new Set(d.map((f) => f.def.id));
  return d.filter((f) => ot(f.def.id, (g) => e.has(g)) === f.def.id);
}
export {
  Yn as a,
  Ct as b,
  fn as c,
  ln as d,
  pn as e,
  Jn as f,
  Vn as g,
  at as h,
  Wn as i,
  Zn as j,
  st as k,
  qn as l,
  $n as m,
  Qn as n,
  vn as o,
  dn as p,
  xn as q,
  te as r,
  ne as s,
  ee as t,
  bn as u,
  oe as v,
  re as w,
  ce as x,
  kn as y,
  zt as z,
  se as A,
  ue as B,
  Mn as C,
  fe as D,
  le as E,
  pe as F,
  he as G,
  de as H,
  xe as I,
  et as J,
  j as K,
  pt as L,
  Xn as M,
  ke as N,
  Ae as O,
  Oe as P,
  _e as Q,
};
