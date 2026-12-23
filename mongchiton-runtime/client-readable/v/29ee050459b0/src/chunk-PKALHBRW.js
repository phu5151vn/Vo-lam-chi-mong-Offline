import { b as c } from "./chunk-L5SNZHSO.js";
import { b as d, c as e, e as f, f as g, g as h, h as i, j, k } from "./chunk-IWQNA37Y.js";
import { a as l } from "./chunk-4R5XLBLK.js";
import { d as m, e as n } from "./chunk-KLCTYK7L.js";
import {
  a as o,
  b as p,
  c as r,
  d as s,
  e as t,
  f as u,
  g as v,
  h as w,
  k as x,
  l as y,
  m as A,
  n as B,
  o as C,
} from "./chunk-LWTARIF6.js";
import { a as D, b as E, f as F, g as G } from "./chunk-6S6PL2M7.js";
import {
  D as K,
  E as L,
  M,
  N as P,
  O as Q,
  P as R,
  a as S,
  b as T,
  c as U,
  d as V,
  e as Y,
  f as Z,
  g as a0,
  h as a1,
  p as a2,
  x as a3,
} from "./chunk-XED3VBF3.js";
import { a as a4 } from "./chunk-R5MHLD4X.js";
import { a as a5 } from "./chunk-7B2T4ORR.js";
import {
  a as a6,
  b as a7,
  c as a8,
  d as a9,
  e as aa,
  f as ab,
  g as ac,
  h as ad,
  i as af,
  j as ag,
} from "./chunk-ZLX4FFQG.js";
import { c as ah, d as aj, e as ak, f as al, g as am } from "./chunk-26ITAE6M.js";
import { i as ao, j as ap, k as aq, v as ar } from "./chunk-6SHQUPYJ.js";
import { a as au } from "./chunk-22EERFU2.js";
import {
  A as av,
  d as aw,
  f as ax,
  g as ay,
  h as az,
  j as aA,
  l as aB,
  n as aC,
  o as aD,
  q as aE,
  r as aF,
  s as aG,
  t as aH,
  u as aI,
} from "./chunk-DUIZS5LM.js";
var xs = { lobby: { x: 8, y: 6, w: 236 }, account: { x: 8, y: 6, w: 236 } },
  Co = 230,
  Ro = 64,
  _o = 220,
  Lo = 84,
  Fo = 250,
  Po = [1, 0.85, 0.7, 0.6],
  Do = 130,
  lt = class {
    constructor(aJ, aK, aL) {
      ((this.art = aL), (this.node = D("div", "lg-brand hidden " + aK, aJ)));
      let aM = D("img", "lg-brand-img", this.node);
      ((aM.alt = aL.alt),
        (aM.draggable = !1),
        (aM.decoding = "async"),
        aL.set.length > 1 &&
          aM.setAttribute("srcset", aL.set.map(([aN, aO]) => aN + "\x20" + aO + "w").join(",\x20")),
        (aM.src = aL.set[0][0]),
        (this.img = aM),
        (this.shown = !1),
        (this.rect = null));
    }
    ["place"](aJ, aK, aL) {
      let aM = (aL * this.art.h) / this.art.w,
        aN = this.node.style;
      ((aN.left = Math.round(aJ) + "px"),
        (aN.top = Math.round(aK) + "px"),
        (aN.width = Math.round(aL) + "px"),
        (aN.height = Math.round(aM) + "px"),
        (this.rect = { x: aJ, y: aK, w: aL, h: aM }),
        this.art.set.length > 1 && this.img.setAttribute("sizes", Math.round(aL) + "px"));
    }
    ["show"](aJ) {
      ((this.shown = aJ), this.node.classList.toggle("hidden", !aJ));
    }
  },
  $e = class extends lt {
    constructor(aJ, aK) {
      (super(aJ, aK, Q.logo), this.node.setAttribute("aria-hidden", "true"));
    }
  },
  ct = class extends lt {
    constructor(aJ, aK) {
      (super(aJ, "lg-notice18 " + aK, Q.age), this.node.setAttribute("role", "note"));
    }
  };
function bs(aJ, aK) {
  let aL = typeof aK == "number" ? { left: aJ.w / 2, right: aJ.w / 2, top: aK, bottom: aJ.h } : aK,
    aM = Q.logo.w / Q.logo.h,
    aN = aL.top,
    aO = Math.max(4, aN * 0.06),
    aP = Math.min(Co, aN - aO * 2),
    aQ = aP * aM,
    aR = Math.min(aJ.w * 0.42, 360);
  if ((aQ > aR && ((aQ = aR), (aP = aQ / aM)), aP >= Ro))
    return { x: (aJ.w - aQ) / 2, y: Math.max(aO, (aN - aP) / 2), w: aQ };
  let aS = aL.left,
    aT = aJ.w - aL.right,
    aU = Math.max(aS, aT),
    aV = Math.max(Lo, Math.min(_o, aU - 16, aJ.h * 0.24 * aM));
  return {
    x: aS >= aT ? Math.max(4, (aS - aV) / 2) : Math.min(aJ.w - aV - 4, aL.right + (aT - aV) / 2),
    y: 6,
    w: aV,
  };
}
function ks(aJ) {
  return xs[aJ] || xs.lobby;
}
function Bo(aJ, aK) {
  let aL = Math.min(aJ.x + aJ.w, aK.right) - Math.max(aJ.x, aK.left),
    aM = Math.min(aJ.y + aJ.h, aK.bottom) - Math.max(aJ.y, aK.top);
  return aL > 0 && aM > 0 ? aL * aM : 0;
}
var qo = new Set(["INPUT", "BUTTON", "LABEL", "TEXTAREA", "SELECT"]),
  Eo = [
    "lg-brand",
    "lg-account",
    "lg-portal-panel",
    "lg-channel-frame",
    "lg-role-row",
    "lg-head-frame",
    "lg-role-text",
    "lg-recover",
    "lg-btn",
    "lg-text-btn",
    "lg-boot-fill",
    "lg-boot-text",
    "lg-alert",
    "lg-head",
  ];
function Oo(aJ) {
  let aK = aJ.childNodes || [];
  for (let aL = 0; aL < aK.length; aL++) {
    let aM = aK[aL];
    if (aM && aM.nodeType === 3 && String(aM.nodeValue || "").trim() !== "") return !0;
  }
  return !1;
}
function ut(aJ, aK, aL, aM = []) {
  let aN = aJ && aJ.children ? aJ.children : [];
  for (let aO = 0; aO < aN.length; aO++) {
    let aP = aN[aO];
    if (
      !aP ||
      aP === aK ||
      (Array.isArray(aK) && aK.includes(aP)) ||
      (aP.classList && (aP.classList.contains("hidden") || aP.classList.contains("lg-fig")))
    )
      continue;
    if (
      qo.has(aP.tagName) ||
      (aP.classList &&
        !aP.classList.contains("mk-frame") &&
        Eo.some((aQ) => aP.classList.contains(aQ))) ||
      (aP.tagName === "IMG" && String(aP.alt || "").trim() !== "") ||
      Oo(aP)
    ) {
      let aQ = aL(aP);
      aQ && aM.push(aQ);
      continue;
    }
    ut(aP, aK, aL, aM);
  }
  return aM;
}
function Ss(aJ, aK) {
  let aL = Q.age,
    aM = 6,
    aN = Math.min(Fo, aJ.w * 0.32),
    aO = aK.filter((aS) => aS && aS.right > aS.left && aS.bottom > aS.top),
    aP = null,
    aQ = (aS, aT) => [
      { x: aM, y: aM },
      { x: aM, y: aJ.h - aT - aM },
      { x: aJ.w - aS - aM, y: aJ.h - aT - aM },
      { x: aJ.w - aS - aM, y: aM },
    ],
    aR = (aS, aT) => [
      { x: (aJ.w - aS) / 2, y: aJ.h - aT - aM },
      { x: (aJ.w - aS) / 2, y: aM },
    ];
  for (let aS of [aQ, aR])
    for (let aT of Po) {
      let aU = Math.max(Do, aN * aT),
        aV = (aU * aL.h) / aL.w;
      for (let aW of aS(aU, aV)) {
        let aX = { x: Math.max(0, aW.x), y: Math.max(0, aW.y), w: aU, h: aV },
          aY = 0;
        for (let b0 of aO) aY += Bo(aX, b0);
        if (aY === 0) return { x: aX.x, y: aX.y, w: aU };
        let aZ = aY / (aU * aV);
        (aP === null || aZ < aP.share - 0.000001) && (aP = { x: aX.x, y: aX.y, w: aU, share: aZ });
      }
    }
  return { x: aP.x, y: aP.y, w: aP.w };
}
var zt = "vlcm_dev_card",
  Io = /^[0-9a-f]{32}$/,
  Go = /^[a-z0-9_]{2,24}$/;
function As(aJ) {
  if (!aJ || typeof aJ != "object" || aJ.v !== 1) return null;
  let aK = (aL, aM, aN) => Number.isInteger(aL) && aL >= aM && aL <= aN;
  return typeof aJ.token != "string" ||
    !Io.test(aJ.token) ||
    typeof aJ.account != "string" ||
    !Go.test(aJ.account) ||
    !aK(aJ.server, 0, 2147483647) ||
    !aK(aJ.channel, 0, 255) ||
    !aK(aJ.roleId, 0, 2147483647)
    ? null
    : {
        v: 1,
        token: aJ.token,
        server: aJ.server,
        account: aJ.account,
        channel: aJ.channel,
        roleId: aJ.roleId,
        afk: aJ.afk === 1 ? 1 : 0,
        t: Number.isFinite(aJ.t) ? aJ.t : 0,
      };
}
function Kt(aJ) {
  if (!aJ) return null;
  try {
    return As(JSON.parse(aJ.getItem(zt) || "null"));
  } catch {
    return null;
  }
}
function Ms(aJ, aK) {
  try {
    aJ && aJ.setItem(zt, JSON.stringify(aK));
  } catch {}
}
function Ts(aJ, aK) {
  try {
    let aL = aJ ? Kt(aJ) : null;
    aJ && (!aK || !aL || aL.token === aK) && aJ.removeItem(zt);
  } catch {}
}
function Vt(aJ, aK = Uo()) {
  let aL = Kt(aJ.session);
  if (aL) return aL;
  let aM = Kt(aJ.local);
  return aM && (!aK || aK === aM.account) ? aM : null;
}
function Uo(aJ = typeof document < "u" ? document : null) {
  try {
    let aK =
      aJ && typeof aJ.cookie == "string"
        ? new RegExp("(?:^|;\\s*)" + ax(No) + "=([^;]*)").exec(aJ.cookie)
        : null;
    return aK ? decodeURIComponent(aK[1]).toLowerCase() : "";
  } catch {
    return "";
  }
}
var No = "vlcm_wl_acct";
function $t(aJ, aK) {
  (Ts(aJ.session, aK), Ts(aJ.local, aK));
}
var z = null;
function ht(aJ, aK) {
  Ht(aJ, aK);
}
function Cs(aJ) {
  z &&
    Number.isInteger(aJ) &&
    aJ >= 0 &&
    aJ <= 255 &&
    ((z.card.channel = aJ), (z.card.roleId = 0), ft());
}
var Wt = !1;
function ft() {
  z && ((z.card.t = Date.now()), Ms(z.stores.session, z.card), Ms(z.stores.local, z.card));
}
function Ht(aJ, aK) {
  let aL = As({
    v: 1,
    token: aK.token,
    server: aK.server | 0,
    account: String(aK.account || "").toLowerCase(),
    channel: aK.channel | 0,
    roleId: aK.roleId | 0,
    afk: 0,
    t: 0,
  });
  ((z = aL ? { stores: aJ, card: aL } : null), ft());
}
function Xt(aJ) {
  Wt = !!aJ;
}
function Ti() {
  let aJ = Wt;
  return ((Wt = !1), aJ);
}
(au.on("self:channel", (aJ) => {
  z &&
    aJ &&
    Number.isInteger(aJ.id) &&
    aJ.id > 0 &&
    aJ.id <= 255 &&
    aJ.id !== z.card.channel &&
    ((z.card.channel = aJ.id), ft());
}),
  au.on("auto:state", (aJ) => {
    let aK = aJ && aJ.on ? 1 : 0;
    z && z.card.afk !== aK && ((z.card.afk = aK), ft());
  }));
var mt =
    "\nvarying vec2 vUv;\nvoid main() {\nvUv = uv;\ngl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);\n}",
  dt =
    "\nfloat hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }\nfloat noise(vec2 p) {\nvec2 i = floor(p); vec2 f = fract(p);\nf = f * f * (3.0 - 2.0 * f);\nreturn mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);\n}",
  Rs =
    "\nuniform sampler2D uMap;\nuniform vec4 uCrop;\nuniform vec4 uView;\nuniform vec2 uPar;\nuniform float uWrap;\nuniform float uAlpha;\nuniform vec3 uTint;\nuniform float uTime;\nuniform vec4 uWater;\nuniform vec4 uBoat;\nuniform float uFade;\nuniform sampler2D uStamp;\nuniform vec4 uStampRect;\nuniform vec2 uStampPx;\nuniform float uStampOn;\nuniform float uStampBlend;\nvarying vec2 vUv;\n" +
    dt +
    "\nvoid main() {\nvec2 s = vec2(vUv.x, 1.0 - vUv.y);\nfloat depth = 0.25 + s.y * s.y;\nvec2 q = uView.xy + (s - 0.5) * uView.zw + uPar * depth;\nvec2 p = uCrop.xy + q * uCrop.zw;\nfloat wet = 0.0;\nif (uWater.y > 0.0) {\nwet = smoothstep(uWater.x, uWater.x + 0.03, p.y);\nfloat boat = smoothstep(uBoat.x - 0.02, uBoat.x, p.x) * (1.0 - smoothstep(uBoat.y, uBoat.y + 0.02, p.x)) * smoothstep(uBoat.z - 0.03, uBoat.z, p.y);\nwet *= (1.0 - boat) * uWater.y;\nfloat far = max(p.y - uWater.x, 0.004);\np.x += (sin(p.y * 260.0 / (0.2 + far * 4.0) - uTime * 1.6) * 0.0011 + sin(p.x * 90.0 + uTime * 0.9) * 0.0006) * wet;\np.y += sin(p.x * 140.0 - uTime * 1.2) * 0.0007 * wet;\n}\nif (uWrap > 0.5) {\np.x = fract(p.x);\n}\nvec4 c = texture2D(uMap, vec2(p.x, 1.0 - clamp(p.y, 0.0, 1.0)));\nif (uStampOn > 0.5) {\nvec2 sq = (p - uStampRect.xy) / uStampRect.zw;\nif (sq.x >= 0.0 && sq.x <= 1.0 && sq.y >= 0.0 && sq.y <= 1.0) {\nvec4 st = texture2D(uStamp, vec2(sq.x, 1.0 - sq.y));\nfloat edge = min(min(sq.x, 1.0 - sq.x) * uStampPx.x, min(sq.y, 1.0 - sq.y) * uStampPx.y);\nc.rgb = mix(c.rgb, st.rgb, smoothstep(0.0, uStampBlend, edge));\n}\n}\nif (wet > 0.0) {\nfloat g = noise(vec2(p.x * 900.0, p.y * 2400.0 - uTime * 0.6));\nfloat lum = dot(c.rgb, vec3(0.3, 0.59, 0.11));\nc.rgb += pow(g, 14.0) * wet * (0.35 + lum) * vec3(1.0, 0.92, 0.75);\n}\nfloat a = uAlpha * (uFade > 0.0 ? 1.0 - smoothstep(1.0 - uFade, 1.0, vUv.y) : 1.0);\ngl_FragColor = vec4(c.rgb * uTint, a);\n}",
  _s =
    "\nuniform float uTime;\nuniform float uSeed;\nuniform float uAlpha;\nuniform vec3 uLit;\nuniform vec3 uShade;\nuniform vec2 uPan;\nuniform float uScale;\nuniform float uDive;\nuniform float uOct;\nuniform float uCover;\nuniform vec2 uAspect;\nvarying vec2 vUv;\n" +
    dt +
    "\nfloat fbm(vec2 p) {\nfloat v = 0.0;\nfloat a = 0.5;\nfor (int i = 0; i < 6; i++) {\nif (float(i) >= uOct) {\nbreak;\n}\nv += a * noise(p);\np = p * 2.03 + vec2(1.7, 9.2);\na *= 0.5;\n}\nreturn v;\n}\nvoid main() {\nvec2 c = (vUv - 0.5) * uAspect / uDive;\nvec2 p = c * uScale + vec2(uSeed, uSeed * 0.37) + uPan;\np.x += uTime * 0.035;\nfloat warp = fbm(p * 0.6 + vec2(uTime * 0.02, -uTime * 0.013));\nfloat d = fbm(p + warp * 0.9);\nfloat lit = clamp((d - fbm(p + warp * 0.9 + vec2(0.06, 0.09))) * 6.0 + 0.55, 0.0, 1.0);\nfloat band = smoothstep(0.0, 0.08, vUv.y) * (1.0 - smoothstep(0.45, 1.0, vUv.y));\nband = mix(band, 1.0, uCover);\nfloat a = smoothstep(0.38 - uCover * 0.25, 0.78, d) * band * uAlpha;\ngl_FragColor = vec4(mix(uShade, uLit, lit), a);\n}",
  pt =
    "\nuniform vec3 uColor;\nuniform float uPower;\nuniform float uSquash;\nuniform float uRing;\nvarying vec2 vUv;\nvoid main() {\nvec2 d = (vUv - 0.5) * 2.0;\nd.y /= max(uSquash, 0.05);\nfloat r = length(d);\nfloat a = pow(max(0.0, 1.0 - r), 2.2);\nif (uRing > 0.0) {\na += uRing * exp(-pow((r - 0.62) * 9.0, 2.0)) * 0.8;\n}\na *= uPower;\ngl_FragColor = vec4(uColor * a, a);\n}",
  Ls =
    "\nattribute vec4 aSeed;\nuniform float uTime;\nuniform vec3 uBox;\nuniform float uMode;\nuniform float uSize;\nuniform float uScale;\nuniform float uBurst;\nvarying float vFade;\nvarying float vAng;\nvarying float vFlip;\nfloat wrap(float v, float h) { return mod(v + h, 2.0 * h) - h; }\nvoid main() {\nvec3 p = position * uBox;\nvAng = 0.0;\nvFlip = 1.0;\nfloat t = uTime;\nif (uMode < 0.5) {\np.y = wrap(p.y - t * (0.6 + aSeed.y * 1.4) * uBox.y * 0.25, uBox.y);\np.x = wrap(p.x + t * 0.35 + sin(t * (0.4 + aSeed.w) + aSeed.x * 6.283) * 0.6, uBox.x);\nvFade = 0.55 + 0.45 * aSeed.z;\n} else if (uMode < 1.5) {\np.y = wrap(p.y - t * (0.35 + aSeed.y * 0.55) * uBox.y * 0.22, uBox.y);\np.x = wrap(p.x + t * (0.55 + aSeed.w * 0.6) + sin(t * (0.7 + aSeed.w) + aSeed.x * 6.283) * 0.7, uBox.x);\np.z += sin(t * 0.5 + aSeed.y * 6.283) * 0.4;\nvAng = t * (0.8 + aSeed.y * 2.2) + aSeed.x * 6.283;\nvFlip = cos(t * (1.2 + aSeed.z * 2.5) + aSeed.x * 12.0);\nvFade = 0.6 + 0.4 * aSeed.z;\n} else if (uMode < 2.5) {\np.x += sin(t * (0.2 + aSeed.w * 0.3) + aSeed.x * 6.283) * 0.5;\np.y = wrap(p.y + t * 0.06 * uBox.y + sin(t * 0.5 + aSeed.y * 6.283) * 0.25, uBox.y);\nfloat tw = sin(t * (1.2 + aSeed.z * 3.0) + aSeed.x * 30.0);\nvFade = 0.25 + 0.75 * tw * tw;\n} else if (uMode < 3.5) {\nfloat life = fract(t * (0.07 + aSeed.y * 0.1) + aSeed.x);\nfloat ang = aSeed.x * 6.283 + t * (aSeed.w - 0.5) * 0.8;\nfloat r = 0.18 + aSeed.z * 0.32;\nfloat burst = uBurst < 1.6 ? (1.0 - uBurst / 1.6) : 0.0;\nr += burst * burst * (0.4 + aSeed.y * 0.6);\np = vec3(cos(ang) * r, -0.42 + life * 0.95, sin(ang) * r * 0.5);\nfloat tw = sin(t * (2.0 + aSeed.w * 4.0) + aSeed.x * 50.0);\nvFade = sin(3.1416 * life) * (0.35 + 0.65 * tw * tw) + burst * 0.8;\n} else {\nfloat life = fract(t * (0.12 + aSeed.y * 0.2) + aSeed.x);\np = vec3(position.x, position.y + life * (1.5 + aSeed.z * 2.0), 0.0);\np.x += sin(life * 6.283 * (1.0 + aSeed.w) + aSeed.x * 6.283) * 0.35 * life;\nvFade = (1.0 - life) * (0.5 + 0.5 * sin(t * 9.0 + aSeed.x * 40.0));\n}\nvec4 mv = modelViewMatrix * vec4(p, 1.0);\ngl_Position = projectionMatrix * mv;\nfloat persp = uMode > 3.5 ? 1.0 : max(1.0, -mv.z);\ngl_PointSize = uSize * (0.5 + aSeed.z) * uScale / persp;\n}",
  Fs =
    "\nuniform vec3 uColor;\nuniform float uMode;\nuniform float uAlpha;\nvarying float vFade;\nvarying float vAng;\nvarying float vFlip;\nvoid main() {\nvec2 pc = gl_PointCoord - 0.5;\nfloat a;\nvec3 col = uColor;\nif (uMode > 0.5 && uMode < 1.5) {\nfloat cs = cos(vAng);\nfloat sn = sin(vAng);\npc = vec2(cs * pc.x - sn * pc.y, sn * pc.x + cs * pc.y);\npc.x /= max(abs(vFlip), 0.15);\nfloat d = length(vec2(pc.x * 2.1, pc.y * 1.15 + pc.x * pc.x * 1.6));\nfloat notch = smoothstep(0.05, 0.0, abs(pc.x)) * smoothstep(0.32, 0.46, pc.y);\na = smoothstep(0.5, 0.36, d) * (1.0 - notch);\ncol = mix(vec3(1.0, 0.97, 0.96), uColor, smoothstep(0.05, 0.45, d)) * (0.75 + 0.25 * abs(vFlip));\n} else if (uMode > 2.5 && uMode < 3.5) {\nfloat core = exp(-dot(pc, pc) * 60.0);\nfloat flare = exp(-abs(pc.x) * 34.0) * exp(-abs(pc.y) * 5.0) + exp(-abs(pc.y) * 34.0) * exp(-abs(pc.x) * 5.0);\na = core + flare * 0.45;\ncol = mix(uColor, vec3(1.0), core);\n} else {\nfloat d = length(pc) * 2.0;\na = max(0.0, 1.0 - d);\na *= a;\n}\ngl_FragColor = vec4(col, a * vFade * uAlpha);\n}",
  Ps =
    "\nuniform sampler2D uMap;\nuniform float uTime;\nuniform float uReveal;\nuniform float uAlpha;\nuniform float uSway;\nuniform vec3 uRim;\nuniform vec3 uEdge;\nuniform vec2 uLight;\nuniform float uAura;\nvarying vec2 vUv;\n" +
    dt +
    "\nvoid main() {\nvec2 uv = vUv;\nfloat feet = 0.14;\nuv.y = feet + (uv.y - feet) / (1.0 + 0.007 * sin(uTime * 1.7));\nfloat side = smoothstep(0.05, 0.22, abs(uv.x - 0.5));\nfloat low = 1.0 - smoothstep(0.12, 0.7, uv.y);\nfloat w = uSway * side * (0.3 + 0.7 * low);\nuv.x += (sin(uv.y * 9.0 - uTime * 1.9) * 0.006 + sin(uv.y * 23.0 - uTime * 3.1) * 0.0022) * w;\nuv.y += sin(uv.x * 7.0 - uTime * 1.4) * 0.003 * w;\nvec4 c = texture2D(uMap, uv);\nfloat toward = texture2D(uMap, uv + uLight * 0.014).a;\nfloat rim = c.a * (1.0 - toward);\nfloat g = 0.0;\nfor (int i = 0; i < 8; i++) {\nfloat an = float(i) * 0.7853982;\ng += texture2D(uMap, uv + vec2(cos(an), sin(an)) * 0.02).a;\n}\ng *= 0.125;\nfloat n = noise(vUv * 9.0) * 0.6 + noise(vUv * 27.0) * 0.4;\nfloat th = 1.0 - uReveal;\nfloat vis = smoothstep(th, th + 0.035, n);\nfloat edge = (1.0 - smoothstep(0.0, 0.07, abs(n - th))) * step(0.001, th) * step(th, 0.999);\nfloat body = c.a * vis;\nvec3 col = c.rgb * 1.04 + uRim * rim * 1.7;\nvec3 rgb = col * body + uEdge * edge * c.a * 2.2 + uRim * g * (1.0 - c.a) * uAura * uReveal;\ngl_FragColor = vec4(rgb * uAlpha, body * uAlpha);\n}",
  Ds =
    "\nuniform sampler2D uMap;\nuniform float uAlpha;\nuniform vec3 uTint;\nvarying vec2 vUv;\nvoid main() {\nvec4 c = texture2D(uMap, vUv);\ngl_FragColor = vec4(c.rgb * uTint * c.a * uAlpha, c.a * uAlpha);\n}",
  Bs =
    "\nuniform sampler2D uMap;\nuniform sampler2D uMap2;\nuniform float uMix;\nuniform float uAlpha;\nuniform vec3 uTint;\nvarying vec2 vUv;\nvoid main() {\nvec4 c = mix(texture2D(uMap, vUv), texture2D(uMap2, vUv), uMix);\ngl_FragColor = vec4(c.rgb * uTint * c.a * uAlpha, c.a * uAlpha);\n}",
  qs =
    "\nuniform sampler2D uMap;\nuniform float uReveal;\nuniform float uAlpha;\nvarying vec2 vUv;\n" +
    dt +
    "\nvoid main() {\nvec4 c = texture2D(uMap, vUv);\nfloat edge = 1.0 - vUv.y + (noise(vUv * vec2(12.0, 30.0)) - 0.5) * 0.12;\nfloat m = smoothstep(edge - 0.08, edge, uReveal * 1.15);\nfloat a = c.a * m * uAlpha;\ngl_FragColor = vec4(c.rgb * a, a);\n}",
  Es =
    "\nuniform sampler2D uMap;\nuniform float uAlpha;\nuniform float uSel;\nuniform float uTime;\nuniform float uFlash;\nvarying vec2 vUv;\nvoid main() {\nvec4 c = texture2D(uMap, vUv);\nfloat x = vUv.x - vUv.y * 0.3 - (fract(uTime * 0.28) * 2.2 - 0.6);\nfloat band = 1.0 - smoothstep(0.0, 0.09, abs(x));\nvec3 rgb = c.rgb * (1.0 + uFlash) + band * uSel * 0.4 * vec3(1.0, 0.95, 0.8);\nfloat a = c.a * uAlpha;\ngl_FragColor = vec4(rgb * a, a);\n}",
  Os =
    "\nuniform sampler2D uMap;\nuniform vec2 uTexel;\nuniform float uThreshold;\nvarying vec2 vUv;\nvoid main() {\nvec3 c = texture2D(uMap, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture2D(uMap, vUv + uTexel * vec2(1.0, -1.0)).rgb\n+ texture2D(uMap, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture2D(uMap, vUv + uTexel * vec2(1.0, 1.0)).rgb;\nc *= 0.25;\nfloat l = dot(c, vec3(0.2126, 0.7152, 0.0722));\ngl_FragColor = vec4(c * smoothstep(uThreshold, 1.0, l), 1.0);\n}",
  Is =
    "\nuniform sampler2D uMap;\nuniform vec2 uDir;\nvarying vec2 vUv;\nvoid main() {\nvec3 s = texture2D(uMap, vUv).rgb * 0.227027;\ns += (texture2D(uMap, vUv + uDir * 1.3846).rgb + texture2D(uMap, vUv - uDir * 1.3846).rgb) * 0.3162162;\ns += (texture2D(uMap, vUv + uDir * 3.2308).rgb + texture2D(uMap, vUv - uDir * 3.2308).rgb) * 0.0702703;\ngl_FragColor = vec4(s, 1.0);\n}",
  Gs =
    "\nuniform sampler2D uMap;\nuniform vec2 uLight;\nuniform float uSamples;\nuniform float uDensity;\nuniform float uDecay;\nuniform float uWeight;\nvarying vec2 vUv;\nvoid main() {\nvec2 tc = vUv;\nvec2 delta = (tc - uLight) * uDensity / uSamples;\nfloat illum = 1.0;\nvec3 sum = vec3(0.0);\nfor (int i = 0; i < 48; i++) {\nif (float(i) >= uSamples) {\nbreak;\n}\ntc -= delta;\nsum += texture2D(uMap, tc).rgb * illum * uWeight;\nillum *= uDecay;\n}\ngl_FragColor = vec4(sum, 1.0);\n}",
  Us =
    "\nuniform sampler2D uSharp;\nuniform sampler2D uSoft;\nuniform float uBlur;\nvarying vec2 vUv;\nvoid main() {\nvec3 a = texture2D(uSharp, vUv).rgb;\nvec3 b = texture2D(uSoft, vUv).rgb;\ngl_FragColor = vec4(mix(a, b, uBlur), 1.0);\n}",
  Ns =
    "\nuniform sampler2D uScene;\nuniform sampler2D uBloom;\nuniform sampler2D uRays;\nuniform float uBloomK;\nuniform float uRaysK;\nuniform vec3 uRayColor;\nuniform vec3 uGain;\nuniform vec3 uLift;\nuniform float uDim;\nuniform float uVig;\nuniform float uFlash;\nuniform float uGrain;\nuniform float uTime;\nuniform float uAspect;\nuniform vec2 uTexel;\nuniform float uSharp;\nvarying vec2 vUv;\nfloat hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }\nvoid main() {\nvec3 c = texture2D(uScene, vUv).rgb;\nvec3 n = texture2D(uScene, vUv + vec2(0.0, uTexel.y)).rgb;\nvec3 s = texture2D(uScene, vUv - vec2(0.0, uTexel.y)).rgb;\nvec3 e = texture2D(uScene, vUv + vec2(uTexel.x, 0.0)).rgb;\nvec3 w = texture2D(uScene, vUv - vec2(uTexel.x, 0.0)).rgb;\nvec3 lo = min(c, min(min(n, s), min(e, w)));\nvec3 hi = max(c, max(max(n, s), max(e, w)));\nc = clamp(c + (c * 4.0 - n - s - e - w) * uSharp * 0.25, lo, hi);\nc += texture2D(uBloom, vUv).rgb * uBloomK;\nc += texture2D(uRays, vUv).rgb * uRayColor * uRaysK;\nc = c * uGain + uLift;\nc *= 1.0 - uDim;\nvec2 d = (vUv - 0.5) * vec2(uAspect, 1.0);\nc *= mix(1.0, smoothstep(1.2, 0.3, length(d)), uVig);\nc += uFlash;\nc += (hash(vUv * 731.0 + fract(uTime) * 17.0) - 0.5) * uGrain;\ngl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);\n}",
  Ko = 9,
  Wo = ["login", "servers", "loading", "lobby", "channels"],
  jt = 45,
  He = 10,
  Xe = 0.8,
  Ks = -1.2,
  zo = 30,
  Vo = 2600,
  $o = 900,
  Yt = 1700,
  Ho = 10000,
  Xo = 4000,
  jo = 1300,
  Yo = "16px " + l,
  Qo = "12px " + l,
  ee = {
    login: {
      world: "temple",
      zoom: 1.04,
      blur: 0,
      dim: 0,
      rays: 0.6,
      bloom: 0.35,
      figure: "feature",
      plates: !1,
      light: "warm",
    },
    servers: {
      world: "snow",
      zoom: 1.1,
      blur: 0.78,
      dim: 0.06,
      rays: 0.5,
      bloom: 0.4,
      figure: "server",
      plates: !0,
      light: "cold",
    },
    loading: {
      world: "river",
      zoom: 1.03,
      blur: 0,
      dim: 0,
      rays: 0.5,
      bloom: 0.35,
      figure: "",
      plates: !1,
      light: "dusk",
      push: 0.12,
      pushMs: 9000,
    },
    lobby: {
      world: "river",
      zoom: 1.06,
      blur: 0.9,
      dim: 0.3,
      rays: 0.35,
      bloom: 0.3,
      figure: "",
      plates: !1,
      light: "dusk",
    },
    channels: {
      world: "snow",
      zoom: 1.1,
      blur: 0.78,
      dim: 0.12,
      rays: 0.5,
      bloom: 0.4,
      figure: "",
      plates: !1,
      light: "cold",
    },
  },
  Jo = {
    warm: {
      gain: [1.06, 1, 0.9],
      lift: [0.015, 0.008, 0],
      rim: [1, 0.78, 0.42],
      ray: [1, 0.82, 0.5],
      lit: [1, 0.94, 0.82],
      shade: [0.46, 0.43, 0.5],
      mote: [1, 0.8, 0.45],
      petal: [1, 0.62, 0.74],
      edge: [1, 0.7, 0.3],
      sparkle: [1, 0.85, 0.55],
    },
    cold: {
      gain: [0.92, 1, 1.08],
      lift: [0, 0.01, 0.03],
      rim: [0.55, 0.82, 1],
      ray: [0.6, 0.85, 1],
      lit: [0.86, 0.93, 1],
      shade: [0.22, 0.3, 0.42],
      mote: [0.6, 0.85, 1],
      petal: [0.85, 0.9, 1],
      edge: [0.5, 0.85, 1],
      sparkle: [0.7, 0.9, 1],
    },
    dusk: {
      gain: [1.04, 1, 0.95],
      lift: [0.005, 0.01, 0.02],
      rim: [1, 0.86, 0.6],
      ray: [1, 0.86, 0.58],
      lit: [0.96, 0.9, 0.8],
      shade: [0.28, 0.34, 0.38],
      mote: [1, 0.86, 0.5],
      petal: [1, 0.7, 0.78],
      edge: [1, 0.8, 0.45],
      sparkle: [1, 0.9, 0.6],
    },
  },
  Qt = {
    temple: { petals: 1, snow: 0, motes: 0.6, clouds: 1, embers: 0, water: 0 },
    snow: { petals: 0, snow: 1, motes: 0.3, clouds: 0.7, embers: 1, water: 0 },
    river: { petals: 0.45, snow: 0, motes: 1, clouds: 0.3, embers: 0, water: 1 },
  },
  vt = ["temple", "snow", "river"];
function zs(aJ = {}) {
  let aK = aJ.dpr > 0 ? aJ.dpr : 1,
    aL = Math.min(aJ.width || 1920, aJ.height || 1080) < 600,
    aM = (aJ.cores > 0 && aJ.cores <= 4) || (aJ.memGB > 0 && aJ.memGB <= 3),
    aN = !!aJ.touch || aL;
  aJ.force === "high"
    ? ((aM = !1), (aN = !1))
    : aJ.force === "mid"
      ? ((aM = !1), (aN = !0))
      : aJ.force === "low" && ((aM = !0), (aN = !0));
  let aO;
  (aN
    ? (aO = aM
        ? {
            tier: "low",
            pixelRatio: 1,
            snow: 120,
            petals: 60,
            motes: 24,
            sparkles: 30,
            embers: 12,
            fog: 1,
            octaves: 3,
            post: !1,
            dof: !1,
            bloom: !1,
            rays: !1,
            raySamples: 0,
          }
        : {
            tier: "mid",
            pixelRatio: Math.min(aK, 1.5),
            snow: 260,
            petals: 120,
            motes: 50,
            sparkles: 50,
            embers: 24,
            fog: 2,
            octaves: 4,
            post: !0,
            dof: !0,
            bloom: !0,
            rays: !0,
            raySamples: 24,
          })
    : (aO = aM
        ? {
            tier: "mid",
            pixelRatio: Math.min(aK, 2),
            snow: 300,
            petals: 140,
            motes: 60,
            sparkles: 60,
            embers: 30,
            fog: 2,
            octaves: 4,
            post: !0,
            dof: !0,
            bloom: !0,
            rays: !0,
            raySamples: 24,
          }
        : {
            tier: "high",
            pixelRatio: Math.min(aK, 2),
            snow: 700,
            petals: 260,
            motes: 120,
            sparkles: 90,
            embers: 40,
            fog: 2,
            octaves: 5,
            post: !0,
            dof: !0,
            bloom: !0,
            rays: !0,
            raySamples: 40,
          }),
    (aO.touch = !!aJ.touch || aL),
    (aO.pinned = !!aJ.force));
  let aP = !!aJ.saveData || /^(slow-2g|2g|3g)$/.test(aJ.net || ""),
    aQ = aJ.memGB >= 6 && aJ.cores >= 8;
  return (
    (aO.lite =
      aJ.force === "high"
        ? !!aJ.saveData
        : aP ||
          aO.tier === "low" ||
          (aJ.memGB > 0 && aJ.memGB <= 2) ||
          ((!!aJ.touch || aL) && !aQ)),
    (aO.animate = !aJ.reducedMotion),
    aO.animate ||
      ((aO.snow = 0), (aO.petals = 0), (aO.motes = 0), (aO.sparkles = 0), (aO.embers = 0)),
    aO
  );
}
function ae(aJ, aK, aL) {
  return Math.max(aK, Math.min(aL, aJ));
}
function J(aJ, aK, aL) {
  let aM = ae((aL - aJ) / (aK - aJ), 0, 1);
  return aM * aM * (3 - 2 * aM);
}
function _e(aJ) {
  return aJ < 0.5 ? 4 * aJ * aJ * aJ : 1 - Math.pow(-2 * aJ + 2, 3) / 2;
}
function se(aJ, aK, aL) {
  return aJ + (aK - aJ) * aL;
}
function Jt(aJ) {
  let aK = ee[aJ],
    aL = Jo[aK.light],
    aM = { blur: aK.blur, dim: aK.dim, rays: aK.rays, bloom: aK.bloom };
  for (let aN of Object.keys(aL)) aM[aN] = aL[aN].slice();
  return aM;
}
function Vs(aJ, aK, aL, aM) {
  for (let aN of Object.keys(aK))
    if (Array.isArray(aK[aN])) {
      aM[aN] = aM[aN] || [0, 0, 0];
      for (let aO = 0; aO < 3; aO++) aM[aN][aO] = se(aJ[aN][aO], aK[aN][aO], aL);
    } else aM[aN] = se(aJ[aN], aK[aN], aL);
  return aM;
}
function Ws(aJ) {
  return Vs(aJ, aJ, 0, {});
}
var gt = class {
    constructor(aJ, aK, aL) {
      ((this.T = aJ),
        (this.opts = aL),
        (this.q = { ...aL.quality }),
        (this.art = aL.art),
        (this.disposed = !1),
        (this.step = "login"),
        (this.world = ee.login.world),
        (this.time = 0),
        (this.lastMs = 0),
        (this.nowMs = 0),
        (this.drift = 0),
        (this.stepTime = 0),
        (this.pointer = { x: 0, y: 0 }),
        (this.tilt = { x: 0, y: 0 }),
        (this.sway = { x: 0, y: 0 }),
        (this.view = { w: 1, h: 1 }),
        (this.dirty = !0),
        (this.settleUntil = 0),
        (this.frames = 0),
        (this.textures = []),
        (this.disposables = []),
        (this.plates = []),
        (this.selectedId = 0),
        (this.platesK = 0),
        (this.exitK = 0),
        (this.trans = null),
        (this.views = {}),
        (this.viewTween = null),
        (this.look = Jt("login")),
        (this.lookFrom = Ws(this.look)),
        (this.lookTo = Jt("login")),
        (this.lookK = 1),
        (this.lookMs = Yt),
        (this.feature = (aL.feature && aL.feature.length ? aL.feature : ["gumu"]).slice()),
        (this.featureIdx = 0),
        (this.featureT = 0),
        (this.fig = { key: "", k: 0, stand: 0, burst: 99 }),
        (this.noticeShown = !1),
        (this.bodyTex = new Map()),
        (this.wenziTex = new Map()),
        (this.flagTex = null),
        (this.renderer = new aJ.WebGLRenderer({
          canvas: aK,
          antialias: !1,
          alpha: !1,
          depth: !1,
          stencil: !1,
          powerPreference: "high-performance",
        })),
        this.renderer.setPixelRatio(this.q.pixelRatio));
      let aM = this.renderer.capabilities;
      ((this.aniso =
        aM && typeof aM.getMaxAnisotropy == "function"
          ? Math.max(1, Math.min(8, aM.getMaxAnisotropy()))
          : 1),
        "outputColorSpace" in this.renderer &&
          aJ.LinearSRGBColorSpace &&
          (this.renderer.outputColorSpace = aJ.LinearSRGBColorSpace),
        this.renderer.setClearColor(new aJ.Color(329741), 1),
        (this.bg = new aJ.Scene()),
        (this.fg = new aJ.Scene()),
        (this.flat = new aJ.OrthographicCamera(-1, 1, 1, -1, 0, 10)),
        this.flat.position.set(0, 0, 5),
        (this.camera = new aJ.PerspectiveCamera(jt, 1, 0.1, 200)),
        this.camera.position.set(0, 0, He),
        (this.loader = new aJ.TextureLoader()),
        (this.raycaster = new aJ.Raycaster()),
        this.build(),
        this.q.post && this.buildPost());
    }
    ["track"](aJ) {
      return (this.disposables.push(aJ), aJ);
    }
    ["texture"](aJ, aK, aL = !0, aM = null) {
      let aN = this.T,
        aO = this.loader.load(
          aJ,
          () => {
            ((aO.userData = { ...(aO.userData || {}), ready: !0 }),
              (this.dirty = !0),
              aK && aK(aO));
          },
          void 0,
          aM ? (aP) => aM(aP) : void 0,
        );
      return (
        (aO.magFilter = aN.LinearFilter),
        (aO.generateMipmaps = aL),
        (aO.minFilter = aL ? aN.LinearMipmapLinearFilter : aN.LinearFilter),
        (aO.anisotropy = aL ? this.aniso : 1),
        this.textures.push(aO),
        aO
      );
    }
    ["shader"](aJ, aK, aL = {}, aM = mt) {
      let aN = this.T;
      return this.track(
        new aN.ShaderMaterial({
          vertexShader: aM,
          fragmentShader: aJ,
          uniforms: aK,
          transparent: !0,
          depthWrite: !1,
          depthTest: !1,
          ...aL,
        }),
      );
    }
    ["quad"](aJ, aK, aL, aM = 2, aN = 2) {
      let aO = this.T,
        aP = new aO.Mesh(this.track(new aO.PlaneGeometry(aM, aN)), aK);
      return ((aP.renderOrder = aL), (aP.frustumCulled = !1), aJ.add(aP), aP);
    }
    ["build"]() {
      let aJ = this.T,
        aK = (aP) => new aJ.Vector3(aP[0], aP[1], aP[2]);
      ((this.worlds = {}),
        vt.forEach((aP, aQ) => {
          let aR = this.art.worlds[aP],
            aS = (aU, aV, aW) =>
              this.quad(
                this.bg,
                this.shader(Rs, {
                  uMap: { value: null },
                  uCrop: { value: new aJ.Vector4(0, 0, 1, 1) },
                  uView: { value: new aJ.Vector4(0.5, 0.5, 1, 1) },
                  uPar: { value: new aJ.Vector2(0, 0) },
                  uWrap: { value: aR.wrap ? 1 : 0 },
                  uAlpha: { value: 0 },
                  uTint: { value: aK(aV) },
                  uTime: { value: 0 },
                  uWater: { value: new aJ.Vector4(0, 0, 0, 0) },
                  uBoat: { value: new aJ.Vector4(0, 0, 0, 0) },
                  uFade: { value: aU },
                  uStamp: { value: null },
                  uStampRect: { value: new aJ.Vector4(0, 0, 0, 0) },
                  uStampPx: { value: new aJ.Vector2(1, 1) },
                  uStampOn: { value: 0 },
                  uStampBlend: { value: 1 },
                }),
                aW,
              ),
            aT = {
              key: aP,
              art: aR,
              tex: null,
              ready: !1,
              mesh: aS(0, [1, 1, 1], aQ * 2),
              near: null,
              alpha: 0,
            };
          (aP === "snow" && (aT.near = aS(0.45, [0.36, 0.44, 0.53], aQ * 2 + 1)),
            (aT.mesh.visible = !1),
            aT.near && (aT.near.visible = !1),
            (this.worlds[aP] = aT));
        }));
      let aL = (aP, aQ, aR, aS, aT, aU) => {
        let aV = this.quad(
          this.bg,
          this.shader(
            pt,
            {
              uColor: { value: new aJ.Color(aP) },
              uPower: { value: 1 },
              uSquash: { value: 1 },
              uRing: { value: 0 },
            },
            { blending: aJ.AdditiveBlending },
          ),
          aQ,
          1,
          1,
        );
        return ((aV.visible = !1), { mesh: aV, world: aR, at: aS, size: aT, power: aU });
      };
      ((this.fire = aL(
        16747050,
        7,
        "snow",
        "fire",
        0.16,
        (aP) => 0.75 + 0.25 * Math.sin(aP * 11) * Math.sin(aP * 7.3 + 1.3),
      )),
        (this.beam = aL(5814527, 7, "snow", "beam", 0.3, (aP) => 0.55 + 0.2 * Math.sin(aP * 1.4))),
        (this.glows = [
          this.fire,
          this.beam,
          aL(16765578, 7, "temple", "sun", 0.5, (aP) => 0.2 + 0.05 * Math.sin(aP * 0.7)),
          aL(16760944, 7, "river", "sun", 0.4, (aP) => 0.12 + 0.04 * Math.sin(aP * 0.6 + 1)),
        ]));
      let aM = (aP, aQ, aR, aS) => {
        let aT = this.quad(
          this.bg,
          this.shader(_s, {
            uTime: { value: 0 },
            uSeed: { value: aP },
            uAlpha: { value: 0 },
            uLit: { value: aK([1, 1, 1]) },
            uShade: { value: aK([0.4, 0.4, 0.45]) },
            uPan: { value: new aJ.Vector2(0, 0) },
            uScale: { value: aR },
            uDive: { value: 1 },
            uOct: { value: this.q.octaves },
            uCover: { value: 0 },
            uAspect: { value: new aJ.Vector2(1, 1) },
          }),
          aQ,
        );
        return ((aT.userData = { band: aS }), aT);
      };
      ((this.clouds = [aM(1.7, 6, 2.2, [0, 0.62])]),
        this.q.fog > 1 && this.clouds.push(aM(5.3, 9, 3.1, [0, 0.4])),
        (this.veil = aM(9.1, 12, 2.6, [0, 1])),
        (this.veil.material.uniforms.uCover.value = 1),
        (this.veil.visible = !1),
        (this.embers = this.points(
          this.bg,
          this.q.embers,
          4,
          16752704,
          30,
          aJ.AdditiveBlending,
          8,
        )),
        (this.motes = this.points(this.fg, this.q.motes, 2, 16765056, 70, aJ.AdditiveBlending, 0)),
        (this.snow = this.points(this.fg, this.q.snow, 0, 16777215, 40, aJ.NormalBlending, 20)),
        (this.petals = this.points(
          this.fg,
          this.q.petals,
          1,
          16752824,
          120,
          aJ.NormalBlending,
          21,
        )),
        (this.figure = new aJ.Group()),
        (this.figure.visible = !1),
        this.fg.add(this.figure));
      let aN = { premultipliedAlpha: !0 },
        aO = (aP, aQ, aR, aS) => {
          let aT = new aJ.Mesh(
            this.track(new aJ.PlaneGeometry(1, 1)),
            this.shader(aP, aQ, aS ? { blending: aS } : aN),
          );
          return ((aT.renderOrder = aR), (aT.frustumCulled = !1), this.figure.add(aT), aT);
        };
      ((this.flags = [0, 1].map((aP) =>
        aO(
          Bs,
          {
            uMap: { value: null },
            uMap2: { value: null },
            uMix: { value: 0 },
            uAlpha: { value: 0 },
            uTint: { value: aK([0.82, 0.82, 0.86]) },
          },
          1,
        ),
      )),
        (this.ring = aO(
          pt,
          {
            uColor: { value: new aJ.Color(16762992) },
            uPower: { value: 0 },
            uSquash: { value: 0.28 },
            uRing: { value: 1 },
          },
          2,
          aJ.AdditiveBlending,
        )),
        (this.standMesh = aO(
          Ds,
          { uMap: { value: null }, uAlpha: { value: 0 }, uTint: { value: aK([1, 1, 1]) } },
          3,
        )),
        (this.figureMesh = aO(
          Ps,
          {
            uMap: { value: null },
            uTime: { value: 0 },
            uReveal: { value: 0 },
            uAlpha: { value: 1 },
            uSway: { value: this.q.animate ? 1 : 0 },
            uRim: { value: aK([1, 0.8, 0.5]) },
            uEdge: { value: aK([1, 0.7, 0.3]) },
            uLight: { value: new aJ.Vector2(0.7, 0.7) },
            uAura: { value: 0.35 },
          },
          4,
        )),
        (this.wenziMesh = aO(
          qs,
          { uMap: { value: null }, uReveal: { value: 0 }, uAlpha: { value: 0 } },
          5,
        )),
        (this.sparkles = this.points(
          this.figure,
          this.q.sparkles,
          3,
          16769184,
          180,
          aJ.AdditiveBlending,
          6,
        )),
        (this.plateGroup = new aJ.Group()),
        (this.plateGroup.visible = !1),
        this.fg.add(this.plateGroup),
        (this.plateGeo = this.track(new aJ.PlaneGeometry(1, 1))),
        (this.plateGlow = new aJ.Mesh(
          this.track(new aJ.PlaneGeometry(1, 1)),
          this.shader(
            pt,
            {
              uColor: { value: new aJ.Color(8378623) },
              uPower: { value: 0 },
              uSquash: { value: 0.42 },
              uRing: { value: 0 },
            },
            { blending: aJ.AdditiveBlending },
          ),
        )),
        (this.plateGlow.renderOrder = 7),
        (this.plateGlow.frustumCulled = !1),
        this.plateGroup.add(this.plateGlow));
    }
    ["points"](aJ, aK, aL, aM, aN, aO, aP) {
      let aQ = this.T;
      if (!(aK > 0)) return null;
      let aR = new Float32Array(aK * 3),
        aS = new Float32Array(aK * 4),
        aT = 12345 + aL * 977,
        aU = () => ((aT = (aT * 1664525 + 1013904223) >>> 0), aT / 4294967296);
      for (let aY = 0; aY < aK; aY++)
        ((aR[aY * 3] = (aU() * 2 - 1) * (aL === 4 ? 0.5 : 1)),
          (aR[aY * 3 + 1] = (aU() * 2 - 1) * (aL === 4 ? 0.15 : 1)),
          (aR[aY * 3 + 2] = aL === 4 ? 0 : aU() * 2 - 1),
          aS.set([aU(), aU(), aU(), aU()], aY * 4));
      let aV = this.track(new aQ.BufferGeometry());
      (aV.setAttribute("position", new aQ.BufferAttribute(aR, 3)),
        aV.setAttribute("aSeed", new aQ.BufferAttribute(aS, 4)));
      let aW = this.shader(
          Fs,
          {
            uTime: { value: 0 },
            uBox: { value: new aQ.Vector3(1, 1, 1) },
            uMode: { value: aL },
            uSize: { value: aN },
            uScale: { value: 1 },
            uBurst: { value: 99 },
            uColor: { value: new aQ.Color(aM) },
            uAlpha: { value: aL === 3 ? 1 : 0 },
          },
          { blending: aO },
          Ls,
        ),
        aX = new aQ.Points(aV, aW);
      return (
        (aX.frustumCulled = !1),
        (aX.renderOrder = aP),
        (aX.userData = { count: aK, mode: aL }),
        aJ.add(aX),
        aX
      );
    }
    ["buildPost"]() {
      let aJ = this.T,
        aK = () => new aJ.WebGLRenderTarget(4, 4, { depthBuffer: !1, stencilBuffer: !1 });
      this.rt = { a: aK(), b: aK(), q1: aK(), q2: aK(), q3: aK() };
      let aL = (aM, aN) =>
        new aJ.ShaderMaterial({
          vertexShader: mt,
          fragmentShader: aM,
          uniforms: aN,
          depthWrite: !1,
          depthTest: !1,
        });
      ((this.pp = {
        blur: aL(Is, { uMap: { value: null }, uDir: { value: new aJ.Vector2(0, 0) } }),
        dof: aL(Us, { uSharp: { value: null }, uSoft: { value: null }, uBlur: { value: 0 } }),
        bright: aL(Os, {
          uMap: { value: null },
          uTexel: { value: new aJ.Vector2(0, 0) },
          uThreshold: { value: 0.78 },
        }),
        rays: aL(Gs, {
          uMap: { value: null },
          uLight: { value: new aJ.Vector2(0.5, 0.8) },
          uSamples: { value: this.q.raySamples || 24 },
          uDensity: { value: 0.85 },
          uDecay: { value: 0.955 },
          uWeight: { value: 0.045 },
        }),
        final: aL(Ns, {
          uScene: { value: null },
          uBloom: { value: null },
          uRays: { value: null },
          uBloomK: { value: 0 },
          uRaysK: { value: 0 },
          uRayColor: { value: new aJ.Vector3(1, 1, 1) },
          uGain: { value: new aJ.Vector3(1, 1, 1) },
          uLift: { value: new aJ.Vector3(0, 0, 0) },
          uDim: { value: 0 },
          uVig: { value: 0.6 },
          uFlash: { value: 0 },
          uGrain: { value: this.q.tier === "high" ? 0.012 : 0.008 },
          uTime: { value: 0 },
          uAspect: { value: 1 },
          uTexel: { value: new aJ.Vector2(0, 0) },
          uSharp: { value: this.q.tier === "high" ? 0.35 : 0.25 },
        }),
      }),
        (this.post = new aJ.Scene()),
        (this.postQuad = new aJ.Mesh(new aJ.PlaneGeometry(2, 2), this.pp.final)),
        (this.postQuad.frustumCulled = !1),
        this.post.add(this.postQuad),
        this.sizePost());
    }
    ["sizePost"]() {
      if (!this.rt) return;
      let aJ = Math.max(1, Math.round(this.view.w * this.q.pixelRatio)),
        aK = Math.max(1, Math.round(this.view.h * this.q.pixelRatio));
      (this.rt.a.setSize(aJ, aK), this.rt.b.setSize(aJ, aK));
      let aL = Math.max(1, Math.round(aJ / 4)),
        aM = Math.max(1, Math.round(aK / 4));
      for (let aN of [this.rt.q1, this.rt.q2, this.rt.q3]) aN.setSize(aL, aM);
      this.postSize = { w: aJ, h: aK, qw: aL, qh: aM };
    }
    ["disposePost"]() {
      if (this.rt) {
        for (let aJ of Object.values(this.rt)) aJ.dispose();
        for (let aK of Object.values(this.pp)) aK.dispose();
        (this.postQuad.geometry.dispose(), (this.rt = null), (this.pp = null), (this.post = null));
      }
    }
    ["loadWorld"](aJ) {
      let aK = this.worlds[aJ];
      if (aK.tex) return;
      let aL = this.q.lite && aK.art.lite ? aK.art.lite : null;
      aK.url = aL ? aL.url : aK.art.url;
      let aM = !aL && aK.art.notice ? aK.art.erase : null,
        aN = aM ? 2 : 1,
        aO = () => {
          if (!(--aN > 0)) {
            aK.ready = !0;
            for (let aP of vt) this.loadWorld(aP);
          }
        };
      if (((aK.tex = this.texture(aK.url, aO)), aM)) {
        let aP = aK.mesh.material.uniforms;
        ((aP.uStamp.value = this.texture(aM.url, aO, !1, () => {
          ((aP.uStampOn.value = 0), aO());
        })),
          aP.uStampRect.value.set(
            aM.x / aK.art.w,
            aM.y / aK.art.h,
            aM.w / aK.art.w,
            aM.h / aK.art.h,
          ),
          aP.uStampPx.value.set(aM.w, aM.h),
          (aP.uStampBlend.value = aM.blend || 1),
          (aP.uStampOn.value = 1));
      }
      (aK.art.wrap && (aK.tex.wrapS = this.T.RepeatWrapping),
        (aK.tex.wrapT = this.T.ClampToEdgeWrapping),
        (aK.mesh.material.uniforms.uMap.value = aK.tex),
        aK.near && (aK.near.material.uniforms.uMap.value = aK.tex));
    }
    ["partyTexture"](aJ) {
      return (
        this.bodyTex.has(aJ) ||
          (this.bodyTex.set(aJ, this.texture(this.opts.bodyArt(aJ))),
          this.opts.wenziArt && this.wenziTex.set(aJ, this.texture(this.opts.wenziArt(aJ)))),
        this.bodyTex.get(aJ)
      );
    }
    ["loadFlags"]() {
      if (this.flagTex || !this.opts.flagFrame || !this.art.flags) return;
      let aJ = this.art.flags,
        aK = this.q.animate && this.q.tier !== "low" ? Math.floor(aJ.frames / aJ.every) : 1;
      this.flagTex = [];
      for (let aL = 0; aL < aK; aL++)
        this.flagTex.push(this.texture(this.opts.flagFrame(0, 1 + aL * aJ.every), null, !1));
      this.standTex ||
        ((this.standTex = this.texture(this.art.stand.url)),
        (this.standMesh.material.uniforms.uMap.value = this.standTex));
    }
    ["extent"](aJ) {
      let aK = Math.tan((jt * Math.PI) / 360) * (He - aJ);
      return { halfW: aK * (this.view.w / this.view.h), halfH: aK };
    }
    get ["portrait"]() {
      return this.view.h > this.view.w;
    }
    ["resize"](aJ, aK) {
      ((this.view = { w: Math.max(1, aJ), h: Math.max(1, aK) }),
        this.renderer.setSize(this.view.w, this.view.h, !1),
        (this.camera.aspect = this.view.w / this.view.h),
        this.camera.updateProjectionMatrix(),
        this.sizePost());
      let aL = this.view.w / this.view.h;
      for (let aO of [...this.clouds, this.veil]) {
        let [aP, aQ] = aO.userData.band;
        (aO.scale.set(1, aQ - aP, 1),
          (aO.position.y = -1 + (aP + aQ)),
          aO.material.uniforms.uAspect.value.set(aL, aQ - aP));
      }
      let aM = (this.view.h / 600) * this.q.pixelRatio;
      for (let aR of [this.snow, this.petals, this.motes, this.sparkles, this.embers])
        aR && (aR.material.uniforms.uScale.value = aM);
      let aN = (aS, aT, aU) => {
        if (aS) {
          let aV = this.extent(aT);
          ((aS.position.z = aT),
            aS.material.uniforms.uBox.value.set(aV.halfW * 1.25, aV.halfH * 1.2, aU));
        }
      };
      (aN(this.snow, 1, 4),
        aN(this.petals, 0, 3),
        aN(this.motes, -3, 3),
        this.layoutPlates(),
        this.layoutFigure(),
        (this.dirty = !0));
    }
    ["layoutFigure"]() {
      let aJ = this.extent(Ks),
        aK,
        aL,
        aM;
      (this.portrait
        ? ((aK = Math.min(aJ.halfW * 2 * 1.25, aJ.halfH * 1.3)),
          (aL = 0),
          (aM = aJ.halfH * 0.95 - aK * 0.08 - aK * (this.art.figure.feet - 0.08)))
        : ((aK = Math.min(aJ.halfH * 1.62, (630 * 2 * aJ.halfH) / this.view.h)),
          (aL = -aJ.halfW * 0.6),
          (aM = -aJ.halfH * 0.72)),
        (this.figLayout = { size: aK, x: aL, feet: aM }),
        this.figure.position.set(aL, aM, Ks));
      let aN = this.art.figure;
      (this.figureMesh.scale.set(aK, aK, 1),
        this.figureMesh.position.set(0, aK * (aN.feet - 0.5), 0));
      let aO = this.art.stand,
        aP = aK * 0.95;
      (this.standMesh.scale.set(aP, aP, 1),
        this.standMesh.position.set(0, aP * (aO.top - 0.5) - aP * 0.03, -0.01),
        this.ring.scale.set(aP * 0.9, aP * 0.9, 1),
        this.ring.position.set(0, -aP * 0.02, -0.02));
      let aQ = aK * 0.2;
      (this.wenziMesh.scale.set(aQ * (35 / 90), aQ, 1),
        this.wenziMesh.position.set(-aK * 0.26, aK * 0.62, 0.01));
      let aR = this.art.flags || { w: 107, h: 120 },
        aS = aK * 0.34;
      (this.flags.forEach((aT, aU) => {
        (aT.scale.set((aU ? -1 : 1) * aS * (aR.w / aR.h), aS, 1),
          aT.position.set((aU ? 1 : -1) * aK * 0.3, aS * 0.5 + aK * 0.04, -0.3),
          (aT.visible = !this.portrait));
      }),
        this.sparkles &&
          (this.sparkles.scale.set(aK * 0.75, aK * 0.75, aK * 0.75),
          this.sparkles.position.set(0, aK * 0.42, 0.1)));
    }
    ["degrade"]() {
      if (this.q.pixelRatio > 1)
        return (this.setPixelRatio(Math.max(1, this.q.pixelRatio - 0.25)), "pixelRatio");
      if (this.q.dof) return ((this.q.dof = !1), "dof");
      let aJ = [this.snow, this.petals, this.motes, this.sparkles, this.embers].filter(Boolean);
      if (aJ.reduce((aK, aL) => aK + aL.userData.count, 0) > 160) {
        for (let aK of aJ)
          ((aK.userData.count = Math.max(8, Math.floor(aK.userData.count / 2))),
            aK.geometry.setDrawRange(0, aK.userData.count));
        return "particles";
      }
      if (this.q.rays) return ((this.q.rays = !1), "rays");
      if (this.q.post)
        return ((this.q.post = !1), (this.q.bloom = !1), this.disposePost(), "bloom");
      if (this.clouds.length > 1) {
        let aL = this.clouds.pop();
        return (this.bg.remove(aL), "fog");
      }
      return this.q.touch && this.q.pixelRatio > 0.75
        ? (this.setPixelRatio(0.75), "pixelRatio")
        : "";
    }
    ["setPixelRatio"](aJ) {
      ((this.q.pixelRatio = aJ),
        this.renderer.setPixelRatio(aJ),
        this.renderer.setSize(this.view.w, this.view.h, !1),
        this.sizePost(),
        this.resize(this.view.w, this.view.h));
    }
    ["setPointer"](aJ, aK) {
      this.pointer = { x: ae(aJ, -1, 1), y: ae(aK, -1, 1) };
    }
    ["setTilt"](aJ, aK) {
      this.tilt = { x: ae(aJ, -1, 1), y: ae(aK, -1, 1) };
    }
    ["setFeature"](aJ) {
      Array.isArray(aJ) &&
        aJ.length > 0 &&
        ((this.feature = aJ.slice()), (this.featureIdx = 0), (this.featureT = 0));
    }
    ["shotView"](aJ) {
      let aK = ee[aJ],
        aL = this.art.worlds[aK.world],
        aM = this.portrait ? aL.focusTall : aL.focus,
        aN = aM.x;
      if (aJ === "servers" && aL.beam) {
        let aO = this.fraction(aL, aK.zoom);
        aN = aL.beam.x / aL.w - this.drift + (0.5 - (this.portrait ? 0.5 : 0.3)) * aO.fx;
      }
      return { cx: aN, cy: aM.y, zoom: aK.zoom };
    }
    ["setStep"](aJ) {
      if (!ee[aJ] || this.step === aJ) return;
      let aK = this.step;
      ((this.step = aJ), (this.stepTime = 0));
      let aL = ee[aJ].world,
        aM = this.shotView(aJ),
        aN = aL !== this.world ? (this.q.animate ? Vo : $o) : Yt;
      if (
        ((this.lookFrom = Ws(this.look)),
        (this.lookTo = Jt(aJ)),
        (this.lookK = 0),
        (this.lookMs = aN),
        aL !== this.world)
      )
        ((this.views[aL] = { ...aM }),
          (this.viewTween = null),
          (this.trans = { from: this.world, to: aL, p: 0, ms: aN, wait: 0 }),
          (this.world = aL),
          this.loadWorld(aL));
      else {
        let aO = this.views[aL] || aM;
        this.viewTween = { world: aL, from: { ...aO }, to: aM, k: 0, ms: Yt };
      }
      (aJ === "loading" && aK === "servers" && (this.exitK = 0.0001),
        aJ === "servers" && ((this.exitK = 0), (this.platesK = 0)),
        this.settle(aN + 600));
    }
    ["settle"](aJ) {
      ((this.settleUntil = Math.max(this.settleUntil, Math.max(this.lastMs, this.nowMs) + aJ)),
        (this.dirty = !0));
    }
    ["needsFrame"](aJ) {
      return (
        (this.nowMs = aJ),
        this.q.animate || this.dirty || !!this.trans || aJ < this.settleUntil
      );
    }
    ["setServers"](aJ, aK) {
      let aL = this.T;
      for (let aN of this.plates)
        (this.plateGroup.remove(aN.mesh), aN.tex.dispose(), aN.mesh.material.dispose());
      this.plates = [];
      let aM =
        this.opts.createCanvas ||
        ((aO, aP) => {
          let aQ = document.createElement("canvas");
          return ((aQ.width = aO), (aQ.height = aP), aQ);
        });
      for (let aO of aJ.slice(0, Ko)) {
        let aP = this.q.pixelRatio > 1.25 ? 3 : 2,
          aQ = aM(this.art.plate.w * aP, this.art.plate.h * aP),
          aR = new aL.CanvasTexture(aQ);
        ((aR.minFilter = aL.LinearFilter), (aR.generateMipmaps = !1));
        let aS = new aL.ShaderMaterial({
            vertexShader: mt,
            fragmentShader: Es,
            transparent: !0,
            depthWrite: !1,
            depthTest: !1,
            premultipliedAlpha: !0,
            uniforms: {
              uMap: { value: aR },
              uAlpha: { value: 0 },
              uSel: { value: 0 },
              uTime: { value: 0 },
              uFlash: { value: 0 },
            },
          }),
          aT = new aL.Mesh(this.plateGeo, aS);
        ((aT.renderOrder = 8),
          (aT.frustumCulled = !1),
          (aT.userData = { serverId: aO.id }),
          this.plateGroup.add(aT));
        let aU = { id: aO.id, mesh: aT, tex: aR, canvas: aQ, data: aO, k: 0 };
        (this.plates.push(aU), this.paintPlate(aU, !1));
      }
      ((this.selectedId = aK),
        this.opts.plates !== !1 && this.loadPlateArt(),
        this.layoutPlates(),
        this.settle(1200));
    }
    ["loadPlateArt"]() {
      if (this.plateArt || this.plateArtPending) return;
      let aJ =
        this.opts.loadImage ||
        ((aK) =>
          new Promise((aL, aM) => {
            let aN = new Image();
            ((aN.crossOrigin = "anonymous"),
              (aN.onload = () => aL(aN)),
              (aN.onerror = () => aM(new Error("không nạp được " + aK))),
              (aN.src = aK));
          }));
      ((this.plateArtPending = !0),
        Promise.all([aJ(this.art.plate.up), aJ(this.art.plate.down)])
          .then(([aK, aL]) => {
            if (!this.disposed) {
              this.plateArt = { up: aK, down: aL };
              for (let aM of this.plates) this.paintPlate(aM, aM.id === this.selectedId);
              this.dirty = !0;
            }
          })
          .catch(() => {
            this.plateArtPending = !1;
          }));
    }
    ["paintPlate"](aJ, aK) {
      let aL = aJ.canvas.getContext && aJ.canvas.getContext("2d");
      if (!aL) return;
      let aM = aJ.canvas.width,
        aN = aJ.canvas.height;
      (aL.clearRect(0, 0, aM, aN),
        this.plateArt && aL.drawImage(aK ? this.plateArt.down : this.plateArt.up, 0, 0, aM, aN),
        aL.save());
      let aO = aM / this.art.plate.w;
      (aL.scale(aO, aO),
        (aL.textAlign = "center"),
        (aL.textBaseline = "middle"),
        (aL.shadowColor = "#000e07"),
        (aL.shadowBlur = 3),
        (aL.font = Yo),
        (aL.fillStyle = aJ.data.color),
        aL.fillText(
          aJ.data.name + "（" + aJ.data.status + "）",
          this.art.plate.w / 2,
          aJ.data.sub ? 17 : 22,
          this.art.plate.w - 16,
        ),
        aJ.data.sub &&
          ((aL.font = Qo),
          (aL.fillStyle = "#ffffff"),
          aL.fillText(aJ.data.sub, this.art.plate.w / 2, 34, this.art.plate.w - 16)),
        aL.restore(),
        (aJ.painted = aK),
        (aJ.tex.needsUpdate = !0));
    }
    ["layoutPlates"]() {
      let aJ = this.plates.length;
      if (aJ === 0) return;
      let aK = this.extent(Xe),
        aL = this.art.plate.h / this.art.plate.w,
        aM = aK.halfH * 2 * 0.72,
        aN = aK.halfW * 0.35,
        aO = aJ > 1 ? Math.min(aM / (aJ - 1), aN * aL * 1.25) : 0,
        aP = Math.min(aN * aL, aJ > 1 ? aO / 0.95 : aN * aL),
        aQ = aP / aL,
        aR = aK.halfW * 0.63 + (0.6 * 0.35 * (Xe + 1.2 + 20)) / (He + 20);
      this.plates.forEach((aS, aT) => {
        let aU = aT - (aJ - 1) / 2,
          aV = aJ > 1 ? (aU / (aJ - 1)) * 1.2 : 0;
        ((aS.w = aQ),
          (aS.h = aP),
          (aS.home = {
            x: aR - (1 - Math.cos(aV)) * aK.halfW * 0.25,
            y: -aU * aO,
            z: Xe - (1 - Math.cos(aV)) * 2,
            ry: -aV * 0.45,
          }));
      });
    }
    get ["plateBox"]() {
      if (
        this.step !== "servers" ||
        this.portrait ||
        this.plates.length === 0 ||
        this.opts.plates === !1
      )
        return null;
      let aJ = Xe + 1.2,
        aK = null,
        aL = this.camera.clone(),
        aM = this.T.Vector3;
      for (let [aO, aP] of [
        [0, 0],
        [-1, -1],
        [-1, 1],
        [1, -1],
        [1, 1],
      ]) {
        (aL.position.set(aO * 0.6 * 0.35, aP * 0.6 * 0.25, He),
          aL.lookAt(0, 0, -20),
          aL.updateMatrixWorld(!0));
        for (let aQ of this.plates) {
          let aR = (aQ.w * 1.18) / 2,
            aS = (aQ.h * 1.18) / 2;
          for (let [aT, aU] of [
            [-aR, -aS],
            [aR, -aS],
            [-aR, aS],
            [aR, aS],
          ]) {
            let aV = new aM(aQ.home.x + aT, aQ.home.y + aU, aJ).project(aL),
              aW = (0.5 + aV.x / 2) * this.view.w,
              aX = (0.5 - aV.y / 2) * this.view.h;
            aK = aK
              ? {
                  left: Math.min(aK.left, aW),
                  right: Math.max(aK.right, aW),
                  top: Math.min(aK.top, aX),
                  bottom: Math.max(aK.bottom, aX),
                }
              : { left: aW, right: aW, top: aX, bottom: aX };
          }
        }
      }
      let aN = 12;
      return { left: aK.left - aN, right: aK.right + aN, top: aK.top - aN, bottom: aK.bottom + aN };
    }
    ["select"](aJ) {
      if (this.selectedId !== aJ) {
        this.selectedId = aJ;
        for (let aK of this.plates)
          aK.painted !== (aK.id === aJ) && this.paintPlate(aK, aK.id === aJ);
        this.settle(1500);
      }
    }
    ["pick"](aJ, aK) {
      if (this.step !== "servers" || this.plates.length === 0 || this.portrait) return 0;
      this.raycaster.setFromCamera(new this.T.Vector2(aJ, aK), this.camera);
      let aL = this.raycaster.intersectObjects(
        this.plates.map((aM) => aM.mesh),
        !1,
      );
      return (aL.length > 0 && aL[0].object.userData && aL[0].object.userData.serverId) || 0;
    }
    ["fraction"](aJ, aK) {
      let aL = aJ.crop[2] - aJ.crop[0],
        aM = aJ.crop[3] - aJ.crop[1],
        aN = aL / aM,
        aO = this.view.w / this.view.h,
        aP = 1,
        aQ = 1;
      return (aO > aN ? (aQ = aN / aO) : (aP = aO / aN), { fx: aP / aK, fy: aQ / aK });
    }
    ["placeWorld"](aJ, aK, aL) {
      let aM = aJ.art,
        aN = this.views[aJ.key] || this.shotView(Wo.find((aW) => ee[aW].world === aJ.key));
      this.views[aJ.key] = aN;
      let aO = Math.max(1.02, aN.zoom * aK);
      this.q.animate && (aO *= 1 + 0.012 * Math.sin(this.time * 0.15 + vt.indexOf(aJ.key)));
      let aP = this.fraction(aM, aO),
        aQ = 0.012,
        aR = (aW, aX) => (aX / 2 + aQ >= 0.5 ? 0.5 : ae(aW, aX / 2 + aQ, 1 - aX / 2 - aQ)),
        aS = aN.cx + (aM.wrap ? this.drift : 0);
      aS = aM.wrap ? aS - Math.floor(aS) : aR(aS, aP.fx);
      let aT = aR(aN.cy, aP.fy),
        aU = aJ.mesh.material.uniforms,
        aV = [
          aM.crop[0] / aM.w,
          aM.crop[1] / aM.h,
          (aM.crop[2] - aM.crop[0]) / aM.w,
          (aM.crop[3] - aM.crop[1]) / aM.h,
        ];
      if (
        (aU.uCrop.value.set(aV[0], aV[1], aV[2], aV[3]),
        aU.uView.value.set(aS, aT, aP.fx, aP.fy),
        aU.uPar.value.set(-this.sway.x * 0.008, this.sway.y * 0.005),
        (aU.uAlpha.value = aL),
        (aU.uTime.value = this.time),
        aM.water &&
          (aU.uWater.value.set(aM.water.y / aM.h, Qt[aJ.key].water, 0, 0),
          aU.uBoat.value.set(aM.boat.x0 / aM.w, aM.boat.x1 / aM.w, aM.boat.y0 / aM.h, 0)),
        (aJ.mesh.visible = aL > 0.001 && aJ.ready),
        aJ.near)
      ) {
        let aW = aJ.near.material.uniforms;
        (aJ.near.scale.set(1, 0.55, 1),
          (aJ.near.position.y = -1 + 0.55 - 0.06),
          aW.uCrop.value.set(0, 0.58, 1, 0.42));
        let aX = this.view.w / this.view.h / 0.55,
          aY = aM.w / (aM.h * 0.42);
        (aW.uView.value.set((aS * 1.6 + 0.18) % 1, 0.5, aX / aY / (aO * 0.77), 1),
          aW.uPar.value.set(-this.sway.x * 0.02, 0),
          (aW.uAlpha.value = aL * 0.92),
          (aJ.near.visible = aJ.mesh.visible));
      }
      return { cx: aS, cy: aT, fx: aP.fx, fy: aP.fy };
    }
    ["imageToScreen"](aJ, aK, aL, aM) {
      let aN = aJ.art,
        aO = (aK - aN.crop[0]) / (aN.crop[2] - aN.crop[0]),
        aP = (aL - aN.crop[1]) / (aN.crop[3] - aN.crop[1]),
        aQ = aO - aM.cx;
      return (
        aN.wrap && (aQ -= Math.round(aQ)),
        { x: aQ / aM.fx + 0.5, y: (aP - aM.cy) / aM.fy + 0.5 }
      );
    }
    ["frame"](aJ) {
      if (this.disposed) return;
      let aK = this.lastMs ? ae((aJ - this.lastMs) / 1000, 0, 0.1) : 0;
      this.lastMs = aJ;
      let aL = this.q.animate ? aK : 0,
        aM = 1 - Math.exp(-aK * 3);
      ((this.time += aL),
        (this.drift += (aL * zo) / this.art.worlds.snow.w),
        (this.stepTime += aK),
        this.loadWorld(this.world));
      let aN = this.trans,
        aO = 1;
      if (aN) {
        let b0 = aN.p + (aK * 1000) / aN.ms;
        (b0 >= 0.5 &&
          aN.p <= 0.5 &&
          !this.worlds[aN.to].ready &&
          aN.wait < Xo &&
          ((aN.wait += aK * 1000), (b0 = 0.5)),
          (aN.p = Math.min(1, b0)),
          (aO = aN.p),
          aN.p >= 1 && (this.trans = null));
      }
      if (
        ((this.lookK = Math.min(1, this.lookK + (aK * 1000) / this.lookMs)),
        Vs(this.lookFrom, this.lookTo, _e(aN ? J(0.25, 0.75, aO) : this.lookK), this.look),
        this.viewTween)
      ) {
        let b1 = this.viewTween;
        b1.k = Math.min(1, b1.k + (aK * 1000) / b1.ms);
        let b2 = _e(b1.k);
        ((this.views[b1.world] = {
          cx: se(b1.from.cx, b1.to.cx, b2),
          cy: se(b1.from.cy, b1.to.cy, b2),
          zoom: se(b1.from.zoom, b1.to.zoom, b2),
        }),
          b1.k >= 1 && (this.viewTween = null));
      }
      ((this.sway.x += ((this.pointer.x + this.tilt.x) * 0.6 - this.sway.x) * aM),
        (this.sway.y += ((this.pointer.y + this.tilt.y) * 0.35 - this.sway.y) * aM));
      let aP = aN && this.q.animate ? 1 : 0,
        aQ = aN ? J(0.05, 0.42, aO) * (1 - J(0.58, 0.97, aO)) * (this.q.animate ? 1 : 0.6) : 0,
        aR = aN ? (aO < 0.5 ? 1 - J(0.08, 0.36, aO) : J(0.62, 0.92, aO)) : 1,
        aS = null;
      for (let b3 of vt) {
        let b4 = this.worlds[b3],
          b5 = 0,
          b6 = 1;
        if (
          (aN && b3 === aN.from && b3 !== aN.to
            ? ((b5 = 1 - J(0.42, 0.58, aO)),
              (b6 = 1 + aP * 0.55 * Math.pow(Math.min(1, aO / 0.5), 2)))
            : b3 === this.world &&
              ((b5 = aN ? J(0.42, 0.58, aO) : 1),
              (b6 =
                aN && aO > 0.4
                  ? 1 + aP * 0.4 * (1 - _e(ae((aO - 0.4) / 0.6, 0, 1)))
                  : aN
                    ? 1 + aP * 0.4
                    : 1)),
          b3 === this.world &&
            this.step === "loading" &&
            (b6 *= 1 + ee.loading.push * J(0, 1, this.stepTime / (ee.loading.pushMs / 1000))),
          b5 > 0)
        ) {
          let b7 = this.placeWorld(b4, b6, b5);
          b3 === this.world && (aS = b7);
        } else ((b4.mesh.visible = !1), b4.near && (b4.near.visible = !1));
      }
      aS || (aS = this.placeWorld(this.worlds[this.world], 1, 0));
      let aT = this.worlds[this.world],
        aU = this.worldFx(aN, aO);
      for (let b8 of this.glows) {
        let b9 = this.worlds[b8.world],
          ba = b9.mesh.visible ? b9.mesh.material.uniforms.uAlpha.value : 0;
        if (((b8.mesh.visible = ba > 0.01), !b8.mesh.visible)) continue;
        let bb = b9.mesh.material.uniforms.uView.value,
          bc = this.imageToScreen(b9, b9.art[b8.at].x, b9.art[b8.at].y, {
            cx: bb.x,
            cy: bb.y,
            fx: bb.z,
            fy: bb.w,
          }),
          bd = (2 * b8.size) / bb.w;
        (b8.mesh.scale.set(bd * (this.view.h / this.view.w), bd, 1),
          b8.mesh.position.set(bc.x * 2 - 1, 1 - bc.y * 2, 0),
          (b8.mesh.material.uniforms.uPower.value = b8.power(this.time) * ba),
          (b8.screen = bc));
      }
      let aV = this.worlds[this.world],
        aW = aV.mesh.material.uniforms.uView.value,
        aX = this.imageToScreen(aV, aV.art.sun.x, aV.art.sun.y, {
          cx: aW.x,
          cy: aW.y,
          fx: aW.z,
          fy: aW.w,
        });
      this.sun = aX;
      for (let be of this.clouds) {
        let bf = be.material.uniforms;
        ((bf.uTime.value = this.time),
          (bf.uAlpha.value = aU.clouds),
          bf.uLit.value.set(...this.look.lit),
          bf.uShade.value.set(...this.look.shade),
          bf.uPan.value.set(-this.sway.x * 0.15 + (aT.art.wrap ? this.drift * 3 : 0), 0),
          (bf.uOct.value = this.q.octaves));
      }
      if (((this.veil.visible = aQ > 0.002), this.veil.visible)) {
        let bg = this.veil.material.uniforms;
        ((bg.uTime.value = this.time),
          (bg.uAlpha.value = aQ),
          (bg.uDive.value = 1 + (aN ? aO : 0) * 3.2 * (aP ? 1 : 0.2)),
          bg.uLit.value.set(...this.look.lit.map((bh) => bh * 0.8)),
          bg.uShade.value.set(...this.look.shade.map((bh, bi) => se(bh, this.look.lit[bi], 0.3))),
          (bg.uOct.value = Math.min(this.q.octaves, 4)));
      }
      if (this.embers) {
        let bh = this.embers.material.uniforms;
        if (
          ((bh.uTime.value = this.time),
          (bh.uAlpha.value = aU.embers),
          (this.embers.visible = aU.embers > 0.01 && this.fire.mesh.visible),
          this.embers.visible)
        ) {
          this.embers.position.set(this.fire.mesh.position.x, this.fire.mesh.position.y, 0);
          let bi = this.fire.mesh.scale.y * 0.35;
          this.embers.scale.set(bi * (this.view.h / this.view.w), bi, 1);
        }
      }
      let aY = aN && this.q.animate ? Math.sin(Math.PI * aO) : 0;
      ((this.camera.fov = jt - 13 * aY),
        this.camera.updateProjectionMatrix(),
        this.camera.position.set(this.sway.x * 0.35, this.sway.y * 0.25, He - 2.5 * aY),
        this.camera.lookAt(0, 0, -20));
      for (let [bj, bk, bl] of [
        [this.petals, "petals", "petal"],
        [this.snow, "snow", null],
        [this.motes, "motes", "mote"],
      ]) {
        if (!bj) continue;
        let bm = bj.material.uniforms;
        ((bm.uTime.value = this.time),
          (bm.uAlpha.value = aU[bk]),
          bl && bm.uColor.value.setRGB(...this.look[bl]),
          (bj.visible = aU[bk] > 0.01));
      }
      let aZ = this.noticeOnScreen(aN);
      ((this.noticeWait = aZ === this.noticeShown ? 0 : (this.noticeWait || 0) + aK),
        (this.noticeWait >= 0.4 || (!this.q.animate && aZ !== this.noticeShown)) &&
          ((this.noticeShown = aZ), (this.noticeWait = 0)),
        this.updateFigure(aK, aR),
        this.updatePlates(aK),
        this.render(aQ),
        this.frames++,
        (this.dirty = !1));
    }
    ["noticeOnScreen"](aJ) {
      let aK = this.worlds[this.world],
        aL = aK.art.erase ? null : aK.art.notice;
      if (
        aJ ||
        !aL ||
        !aK.ready ||
        !aK.mesh.visible ||
        this.look.blur > 0.15 ||
        this.look.dim > 0.15
      )
        return !1;
      let aM = aK.mesh.material.uniforms.uView.value,
        aN = { cx: aM.x, cy: aM.y, fx: aM.z, fy: aM.w },
        aO = this.imageToScreen(aK, aL.x, aL.y, aN),
        aP = this.imageToScreen(aK, aL.x + aL.w, aL.y + aL.h, aN);
      return (
        (this.noticeBox = {
          left: aO.x * this.view.w,
          top: aO.y * this.view.h,
          right: aP.x * this.view.w,
          bottom: aP.y * this.view.h,
        }),
        aO.x >= -0.01 &&
          aO.y >= -0.01 &&
          aP.x <= 1.01 &&
          aP.y <= 1.01 &&
          (aP.y - aO.y) * this.view.h >= 20
      );
    }
    ["worldFx"](aJ, aK) {
      let aL = Qt[this.world];
      if (!aJ) return aL;
      let aM = Qt[aJ.from],
        aN = J(0.35, 0.65, aK),
        aO = {};
      for (let aP of Object.keys(aL)) aO[aP] = se(aM[aP], aL[aP], aN);
      return aO;
    }
    ["figureWant"]() {
      let aJ = ee[this.step];
      if (aJ.figure === "feature") return this.feature[this.featureIdx % this.feature.length] || "";
      if (aJ.figure === "server") {
        let aK = this.plates.find((aL) => aL.id === this.selectedId);
        return aK && aK.data.party ? aK.data.party : "";
      }
      return "";
    }
    ["updateFigure"](aJ, aK) {
      let aL = this.fig;
      ee[this.step].figure === "feature" &&
        this.q.animate &&
        aL.k >= 1 &&
        ((this.featureT += aJ * 1000),
        this.featureT >= Ho &&
          this.feature.length > 1 &&
          ((this.featureT = 0), (this.featureIdx = (this.featureIdx + 1) % this.feature.length)));
      let aM = this.figureWant();
      if (aM !== aL.key) {
        if (
          ((aL.k = this.q.animate ? Math.max(0, aL.k - aJ / 0.7) : 0),
          aL.k <= 0 && ((aL.key = aM), aM))
        ) {
          let aZ = this.partyTexture(aM);
          ((this.figureMesh.material.uniforms.uMap.value = aZ),
            (this.wenziMesh.material.uniforms.uMap.value = this.wenziTex.get(aM) || null),
            this.loadFlags());
        }
      } else {
        if (aM) {
          let b0 = this.bodyTex.get(aM);
          b0 &&
            b0.userData &&
            b0.userData.ready &&
            (aL.k <= 0 && (aL.burst = 0),
            (aL.k = this.q.animate ? Math.min(1, aL.k + aJ / 1.1) : 1));
        }
      }
      aL.burst += aJ;
      let aN = ee[this.step].figure && (aM || aL.key) ? 1 : 0;
      aL.stand = this.q.animate ? aL.stand + (aN - aL.stand) * (1 - Math.exp(-aJ * 3)) : aN;
      let aO = Math.min(aK, 1),
        aP = Math.max(aL.stand, aL.k) * aO;
      if (((this.figure.visible = aP > 0.01), !this.figure.visible)) return;
      let aQ = _e(aL.k),
        aR = this.look,
        aS = this.figureMesh.material.uniforms;
      ((aS.uTime.value = this.time),
        (aS.uReveal.value = aQ),
        (aS.uAlpha.value = aO),
        aS.uRim.value.set(...aR.rim),
        aS.uEdge.value.set(...aR.edge));
      let aT = this.portrait ? 0.5 : 0.22,
        aU = (this.sun ? this.sun.x : 0.8) - aT,
        aV = -((this.sun ? this.sun.y : 0.2) - 0.45),
        aW = Math.hypot(aU, aV) || 1;
      ((aU /= aW),
        (aV /= aW),
        aS.uLight.value.set(aU, aV),
        (this.figureMesh.visible = aL.key !== "" && aS.uMap.value !== null));
      let aX = this.standMesh.material.uniforms;
      ((aX.uAlpha.value = aL.stand * aO),
        (this.standMesh.visible = !!aX.uMap.value),
        (this.ring.material.uniforms.uPower.value =
          aL.stand * aO * (0.55 + 0.25 * Math.sin(this.time * 2.1))),
        this.ring.material.uniforms.uColor.value.setRGB(...aR.rim));
      let aY = this.wenziMesh.material.uniforms;
      ((aY.uReveal.value = J(0.35, 1, aL.k)),
        (aY.uAlpha.value = aO),
        (this.wenziMesh.visible = !!aY.uMap.value && aL.key !== ""));
      for (let b1 of this.flags)
        b1.visible = !this.portrait && !!(this.flagTex && this.flagTex.length);
      if (this.flagTex && this.flagTex.length) {
        let b2 = this.flagTex.length,
          b3 = (this.art.flags.fps || 30) / this.art.flags.every;
        this.flags.forEach((b4, b5) => {
          let b6 = this.time * b3 + b5 * Math.floor(b2 / 2),
            b7 = Math.floor(b6) % b2,
            b8 = b4.material.uniforms;
          ((b8.uMap.value = this.flagTex[b7]),
            (b8.uMap2.value = this.flagTex[(b7 + 1) % b2]),
            (b8.uMix.value = b6 - Math.floor(b6)),
            (b8.uAlpha.value = aL.stand * aO),
            b8.uTint.value.set(...aR.gain.map((b9, ba) => b9 * 0.75 + aR.rim[ba] * 0.12)));
        });
      }
      if (this.sparkles) {
        let b4 = this.sparkles.material.uniforms;
        ((b4.uTime.value = this.time),
          (b4.uBurst.value = aL.burst),
          (b4.uAlpha.value = Math.max(aQ, aL.burst < 1.6 ? 1 : 0) * aO),
          b4.uColor.value.setRGB(...aR.sparkle));
      }
    }
    ["updatePlates"](aJ) {
      let aK = 1 - Math.exp(-aJ * 3),
        aL = this.step === "servers",
        aM = this.trans,
        aN = !aM || aM.p > 0.6,
        aO =
          aL && aN && !this.portrait && this.plates.length > 0 && this.opts.plates !== !1 ? 1 : 0;
      this.exitK > 0
        ? (this.exitK = Math.min(1, this.exitK + (aJ * 1000) / jo))
        : (this.platesK = Math.min(1, Math.max(0, this.platesK + (aO ? aJ / 1.4 : -aJ / 0.6))));
      let aP = this.exitK > 0 && this.exitK < 1;
      if (
        ((this.plateGroup.visible =
          this.plates.length > 0 &&
          this.opts.plates !== !1 &&
          !this.portrait &&
          (aP || this.platesK > 0.01)),
        !this.plateGroup.visible)
      ) {
        this.plateGlow.material.uniforms.uPower.value = 0;
        return;
      }
      let aQ = _e(this.exitK),
        aR = this.plates.length,
        aS = null;
      this.plates.forEach((aU, aV) => {
        let aW = aU.id === this.selectedId ? 1 : 0;
        aU.k += (aW - aU.k) * aK;
        let aX =
            aP || this.exitK >= 1
              ? 1
              : _e(ae(this.platesK * 1.5 - (aV / Math.max(1, aR)) * 0.5, 0, 1)),
          aY = this.q.animate ? Math.sin(this.time * 1.3 + aV * 0.9) * 0.03 : 0,
          aZ = 1 + aU.k * 0.18,
          b0 = aU.mesh.material.uniforms,
          b1 = aU.home.x,
          b2 = aU.home.y - (1 - aX) * 5 + aY,
          b3 = aU.home.z + aU.k * 1.2,
          b4 = aZ,
          b5 = aX * (0.72 + 0.28 * aU.k),
          b6 = 0;
        (this.exitK > 0 &&
          (aW
            ? ((b1 = se(b1, 0, aQ)),
              (b2 = se(b2, 0.1, aQ)),
              (b3 = se(b3, Xe + 3.5, aQ)),
              (b4 = aZ * (1 + aQ * 0.25)),
              (b5 *= 1 - J(0.35, 0.8, this.exitK)),
              (b6 = aQ * 1.2))
            : ((b2 -= aQ * 6), (b5 *= 1 - J(0, 0.6, this.exitK)))),
          aU.mesh.scale.set(aU.w * b4, aU.h * b4, 1),
          aU.mesh.position.set(b1, b2, b3),
          (aU.mesh.rotation.y = aU.home.ry * (1 - aU.k) + (1 - aX) * 1.1),
          (b0.uAlpha.value = b5),
          (b0.uSel.value = aU.k),
          (b0.uTime.value = this.time),
          (b0.uFlash.value = b6),
          (aU.mesh.visible = b5 > 0.002),
          aW && (aS = aU.mesh));
      });
      let aT = this.plateGlow.material.uniforms;
      (aS
        ? (this.plateGlow.position.set(aS.position.x, aS.position.y, aS.position.z - 0.05),
          this.plateGlow.scale.set(aS.scale.x * 1.5, aS.scale.y * 2.6, 1),
          (aT.uPower.value =
            aS.material.uniforms.uAlpha.value * (0.55 + 0.2 * Math.sin(this.time * 2.4)) +
            aS.material.uniforms.uFlash.value * 0.45 * aS.material.uniforms.uAlpha.value),
          aT.uColor.value.setRGB(...this.look.rim))
        : (aT.uPower.value = 0),
        this.exitK >= 1 && (this.platesK = 0));
    }
    ["render"](aJ) {
      let aK = this.renderer,
        aL = this.look;
      if (!this.q.post || !this.rt) {
        (aK.setRenderTarget(null),
          (aK.autoClear = !0),
          aK.render(this.bg, this.flat),
          (aK.autoClear = !1),
          aK.render(this.fg, this.camera),
          (aK.autoClear = !0));
        return;
      }
      let aM = this.pp,
        aN = this.rt,
        aO = this.postSize,
        aP = (aV, aW) => {
          ((this.postQuad.material = aV), aK.setRenderTarget(aW), aK.render(this.post, this.flat));
        },
        aQ = this.q.dof ? aL.blur : 0;
      if (((aK.autoClear = !0), aQ > 0.01)) {
        (aK.setRenderTarget(aN.a),
          aK.render(this.bg, this.flat),
          (aM.blur.uniforms.uMap.value = aN.a.texture),
          aM.blur.uniforms.uDir.value.set(1.5 / aO.w, 0),
          aP(aM.blur, aN.q1));
        for (let [aV, aW, aX, aY] of [
          [aN.q1, aN.q2, 0, 1],
          [aN.q2, aN.q1, 1, 0],
          [aN.q1, aN.q2, 0, 1],
        ])
          ((aM.blur.uniforms.uMap.value = aV.texture),
            aM.blur.uniforms.uDir.value.set((aX * 1.6) / aO.qw, (aY * 1.6) / aO.qh),
            aP(aM.blur, aW));
        ((aM.dof.uniforms.uSharp.value = aN.a.texture),
          (aM.dof.uniforms.uSoft.value = aN.q2.texture),
          (aM.dof.uniforms.uBlur.value = Math.min(1, aQ)),
          aP(aM.dof, aN.b));
      } else (aK.setRenderTarget(aN.b), aK.render(this.bg, this.flat));
      ((aK.autoClear = !1),
        aK.setRenderTarget(aN.b),
        aK.render(this.fg, this.camera),
        (aK.autoClear = !0));
      let aR = this.q.bloom && aL.bloom > 0.01,
        aS = this.q.rays && aL.rays > 0.01;
      if (
        ((aR || aS) &&
          ((aM.bright.uniforms.uMap.value = aN.b.texture),
          aM.bright.uniforms.uTexel.value.set(1 / aO.w, 1 / aO.h),
          aP(aM.bright, aN.q1)),
        aS &&
          ((aM.rays.uniforms.uMap.value = aN.q1.texture),
          aM.rays.uniforms.uLight.value.set(
            this.sun ? this.sun.x : 0.5,
            this.sun ? 1 - this.sun.y : 0.8,
          ),
          aP(aM.rays, aN.q3)),
        aR)
      ) {
        for (let [aZ, b0, b1, b2] of [
          [aN.q1, aN.q2, 1, 0],
          [aN.q2, aN.q1, 0, 1],
        ])
          ((aM.blur.uniforms.uMap.value = aZ.texture),
            aM.blur.uniforms.uDir.value.set((b1 * 1.4) / aO.qw, (b2 * 1.4) / aO.qh),
            aP(aM.blur, b0));
      }
      let aT = aM.final.uniforms;
      ((aT.uScene.value = aN.b.texture),
        (aT.uBloom.value = aN.q1.texture),
        (aT.uRays.value = aN.q3.texture),
        (aT.uBloomK.value = aR ? aL.bloom : 0));
      let aU = this.sun ? Math.max(0, Math.hypot(this.sun.x - 0.5, this.sun.y - 0.5) - 0.7) : 0;
      ((aT.uRaysK.value = aS ? aL.rays * Math.max(0, 1 - aU * 1.5) : 0),
        aT.uRayColor.value.set(...aL.ray),
        aT.uGain.value.set(...aL.gain),
        aT.uLift.value.set(...aL.lift),
        (aT.uDim.value = aL.dim),
        (aT.uFlash.value = aJ * aJ * 0.025),
        (aT.uTime.value = this.time),
        (aT.uAspect.value = this.view.w / this.view.h),
        aT.uTexel.value.set(1 / aO.w, 1 / aO.h),
        aP(aM.final, null));
    }
    ["stats"]() {
      let aJ = (aK) => (aK ? aK.userData.count : 0);
      return {
        frames: this.frames,
        pixelRatio: this.q.pixelRatio,
        tier: this.q.tier,
        step: this.step,
        world: this.world,
        lite: !!this.q.lite,
        snow: aJ(this.snow),
        petals: aJ(this.petals),
        motes: aJ(this.motes),
        sparkles: aJ(this.sparkles),
        embers: aJ(this.embers),
        fog: this.clouds.length,
        plates: this.plates.length,
        post: !!(this.q.post && this.rt),
        dof: !!this.q.dof,
        bloom: !!(this.q.post && this.q.bloom),
        rays: !!(this.q.post && this.q.rays),
      };
    }
    ["dispose"]() {
      if (!this.disposed) {
        this.disposed = !0;
        for (let aJ of this.plates) (aJ.tex.dispose(), aJ.mesh.material.dispose());
        ((this.plates = []), this.disposePost());
        for (let aK of this.textures) aK.dispose();
        for (let aL of this.disposables) aL.dispose();
        ((this.textures = []),
          (this.disposables = []),
          this.bodyTex.clear(),
          this.wenziTex.clear(),
          this.renderer.dispose(),
          typeof this.renderer.forceContextLoss == "function" && this.renderer.forceContextLoss());
      }
    }
  },
  Zo = new URL("../vendor/three/three.module.min.js", import.meta.url).href,
  ei = 24,
  ti = 90;
function Zt(aJ) {
  try {
    let aK = /[?&]login3d=(high|mid|low|off)(?![\w-])/.exec(
      (aJ && aJ.location && aJ.location.search) || "",
    );
    return aK ? aK[1] : "";
  } catch {
    return "";
  }
}
function ni(aJ) {
  try {
    let aK = aJ.createElement("canvas"),
      aL = aK.getContext && aK.getContext("webgl2");
    if (!aL) return !1;
    let aM = ar(aL),
      aN = aL.getExtension && aL.getExtension("WEBGL_lose_context");
    return (aN && aN.loseContext(), aM ? "soft" : !0);
  } catch {
    return !1;
  }
}
function $s(aJ, aK = {}) {
  let aL = aK.win || (typeof window < "u" ? window : null),
    aM = aK.doc || (typeof document < "u" ? document : null),
    aN = aK.loadThree || (() => import(Zo)),
    aO = {
      mode: "pending",
      scene: null,
      canvas: null,
      step: "login",
      servers: null,
      selected: 0,
      feature: null,
      raf: 0,
      running: !1,
      disposed: !1,
      slow: 0,
      lastFrameAt: 0,
      intervalSum: 0,
      intervalCount: 0,
      costSum: 0,
      degraded: [],
      tilt0: null,
      reason: "",
      notice: !1,
    },
    aP = [],
    aQ = (b0, b1, b2, b3) => {
      b0 &&
        typeof b0.addEventListener == "function" &&
        (b0.addEventListener(b1, b2, b3), aP.push(() => b0.removeEventListener(b1, b2, b3)));
    };
  function aR(b0) {
    ((aO.notice = b0), aK.onNotice && aK.onNotice(b0));
  }
  function aS(b0) {
    if (aO.mode !== "static") {
      if ((aO.notice && aR(!1), aX(), aO.scene)) {
        try {
          aO.scene.dispose();
        } catch (b1) {
          a5.warn("login3d", "giải phóng cảnh lỗi:", b1);
        }
        aO.scene = null;
      }
      (aO.canvas && (aO.canvas.remove(), (aO.canvas = null)),
        (aO.mode = "static"),
        (aO.reason = b0),
        a5.info("login3d", "dùng nền tĩnh: " + b0),
        aK.onMode && aK.onMode("static"));
    }
  }
  function aT() {
    let b0 = (aL && aL.innerWidth) || aJ.clientWidth || 1000,
      b1 = (aL && aL.innerHeight) || aJ.clientHeight || 580;
    return { w: b0, h: b1 };
  }
  function aU(b0) {
    if (((aO.raf = 0), !aO.running || !aO.scene)) return;
    if ((aV(), !aO.scene.needsFrame(b0))) {
      aO.lastFrameAt = 0;
      return;
    }
    let b1 = aL.performance && aL.performance.now ? aL.performance.now() : b0;
    try {
      aO.scene.frame(b0);
    } catch (b2) {
      (a5.error("login3d", "lỗi khi vẽ cảnh:", b2), aS("lỗi khi vẽ cảnh"));
      return;
    }
    if (
      ((aO.costSum += (aL.performance && aL.performance.now ? aL.performance.now() : b0) - b1),
      aO.scene.noticeShown !== aO.notice && aR(aO.scene.noticeShown),
      aO.lastFrameAt)
    ) {
      let b3 = b0 - aO.lastFrameAt;
      if (
        b3 < 500 &&
        ((aO.intervalSum += b3),
        aO.intervalCount++,
        (aO.slow = b3 > ei ? aO.slow + 1 : Math.max(0, aO.slow - 2)),
        aO.slow >= ti && !aO.scene.q.pinned)
      ) {
        aO.slow = 0;
        let b4 = aO.scene.degrade();
        b4 && (aO.degraded.push(b4), a5.info("login3d", "máy không giữ được khung hình, hạ " + b4));
      }
    }
    aO.lastFrameAt = b0;
  }
  function aV() {
    aO.running &&
      !aO.raf &&
      aL &&
      typeof aL.requestAnimationFrame == "function" &&
      (aO.raf = aL.requestAnimationFrame(aU));
  }
  function aW() {
    aO.disposed ||
      !aO.scene ||
      (aM && aM.hidden) ||
      ((aO.running = !0), (aO.lastFrameAt = 0), aV());
  }
  function aX() {
    ((aO.running = !1),
      aO.raf &&
        aL &&
        typeof aL.cancelAnimationFrame == "function" &&
        aL.cancelAnimationFrame(aO.raf),
      (aO.raf = 0));
  }
  function aY() {
    let b0 = aO.scene;
    b0 &&
      (aO.feature && b0.setFeature(aO.feature),
      aO.servers && b0.setServers(aO.servers, aO.selected),
      b0.setStep(aO.step));
  }
  function aZ(b0) {
    (aQ(aL, "resize", () => {
      if (aO.scene) {
        let b1 = aT();
        aO.scene.resize(b1.w, b1.h);
      }
    }),
      aQ(aM, "visibilitychange", () => (aM.hidden ? aX() : aW())),
      aQ(
        aL,
        "pointermove",
        (b1) => {
          if (aO.scene && b1.pointerType !== "touch") {
            let b2 = aT();
            aO.scene.setPointer((b1.clientX / b2.w) * 2 - 1, 1 - (b1.clientY / b2.h) * 2);
          }
        },
        { passive: !0 },
      ),
      aQ(
        aL,
        "deviceorientation",
        (b1) => {
          !aO.scene ||
            typeof b1.gamma != "number" ||
            typeof b1.beta != "number" ||
            (aO.tilt0 || (aO.tilt0 = { g: b1.gamma, b: b1.beta }),
            aO.scene.setTilt((b1.gamma - aO.tilt0.g) / 25, -(b1.beta - aO.tilt0.b) / 25));
        },
        { passive: !0 },
      ),
      aQ(b0, "click", (b1) => {
        if (!aO.scene || !aK.onPick) return;
        let b2 = aT(),
          b3 = aO.scene.pick((b1.clientX / b2.w) * 2 - 1, 1 - (b1.clientY / b2.h) * 2);
        b3 && aK.onPick(b3);
      }),
      aQ(b0, "webglcontextlost", (b1) => {
        (typeof b1.preventDefault == "function" && b1.preventDefault(), aS("mất ngữ cảnh WebGL"));
      }));
  }
  return {
    ready: (async () => {
      if (aK.disabled || !aL || !aM || Zt(aL) === "off") return (aS("cảnh 3D bị tắt"), aO.mode);
      let b0 = ni(aM);
      if (!b0) return (aS("máy không có WebGL2"), aO.mode);
      if (b0 === "soft" && !Zt(aL)) return (aS("máy vẽ bằng phần mềm"), aO.mode);
      let b1 = null;
      try {
        b1 = await aN();
      } catch {
        return (aS("chưa nạp được three.js"), aO.mode);
      }
      if (aO.disposed || aO.mode === "static") return aO.mode;
      let b2 = aL.navigator || {},
        b3 = Zt(aL),
        b4 = zs({
          force: b3,
          dpr: aL.devicePixelRatio,
          touch: (b2.maxTouchPoints || 0) > 0,
          cores: b2.hardwareConcurrency,
          memGB: b2.deviceMemory,
          reducedMotion: !!(
            aL.matchMedia && aL.matchMedia("(prefers-reduced-motion: reduce)").matches
          ),
          saveData: !!(b2.connection && b2.connection.saveData),
          net: (b2.connection && b2.connection.effectiveType) || "",
          width: aL.innerWidth,
          height: aL.innerHeight,
        }),
        b5 = aM.createElement("canvas");
      ((b5.className = "lg-stage3d"),
        b5.setAttribute("aria-hidden", "true"),
        b5.style && ((b5.style.width = "100%"), (b5.style.height = "100%")),
        aJ.insertBefore(b5, aJ.firstChild));
      try {
        aO.scene = new gt(b1, b5, {
          art: aK.art || M,
          quality: b4,
          bodyArt: K,
          wenziArt: L,
          feature: R,
          flagFrame: aK.flags === !1 ? void 0 : P,
          plates: aK.plates !== !1,
          createCanvas: aK.createCanvas,
          loadImage: aK.loadImage,
        });
      } catch (b7) {
        return (
          a5.warn("login3d", "không dựng được cảnh 3D:", b7),
          b5.remove(),
          aS("không dựng được cảnh 3D"),
          aO.mode
        );
      }
      ((aO.canvas = b5), (aO.mode = "3d"));
      let b6 = aT();
      return (
        aO.scene.resize(b6.w, b6.h),
        aZ(b5),
        aY(),
        a5.info(
          "login3d",
          "cảnh 3D sẵn sàng: mức " +
            b4.tier +
            ", tỉ lệ điểm ảnh " +
            b4.pixelRatio +
            ", hậu kỳ " +
            (b4.post ? "bật" : "tắt") +
            ", tranh " +
            (b4.lite ? "nhẹ" : "đầy đủ") +
            ",\x20" +
            b4.petals +
            " cánh hoa, " +
            b4.snow +
            " hạt tuyết, chuyển động " +
            (b4.animate ? "bật" : "tắt"),
        ),
        aK.onMode && aK.onMode("3d"),
        aW(),
        aO.mode
      );
    })(),
    get mode() {
      return aO.mode;
    },
    get noticeShown() {
      return aO.mode === "3d" && aO.notice;
    },
    get noticeRect() {
      return aO.mode === "3d" && aO.notice && aO.scene && aO.scene.noticeBox
        ? aO.scene.noticeBox
        : null;
    },
    get plateBox() {
      return aO.mode === "3d" && aO.scene ? aO.scene.plateBox : null;
    },
    get reason() {
      return aO.reason;
    },
    setStep(b0) {
      ((aO.step = b0), aO.scene && aO.scene.setStep(b0));
    },
    setServers(b0, b1) {
      ((aO.servers = b0), (aO.selected = b1), aO.scene && aO.scene.setServers(b0, b1));
    },
    setFeature(b0) {
      let b1 = b0 && R.includes(b0) ? [b0, ...R.filter((b2) => b2 !== b0)] : R.slice();
      ((aO.feature = b1), aO.scene && aO.scene.setFeature(b1));
    },
    get scene() {
      return aO.scene;
    },
    get step() {
      return aO.step;
    },
    select(b0) {
      ((aO.selected = b0), aO.scene && aO.scene.select(b0));
    },
    stats() {
      let b0 = aO.intervalCount;
      return {
        mode: aO.mode,
        reason: aO.reason,
        degraded: aO.degraded.slice(),
        fps: b0 > 0 ? Math.round((1000 * b0) / aO.intervalSum) : 0,
        frameCostMs:
          aO.scene && aO.scene.frames > 0
            ? Math.round((aO.costSum / aO.scene.frames) * 100) / 100
            : 0,
        ...(aO.scene ? aO.scene.stats() : {}),
      };
    },
    dispose() {
      if (!aO.disposed) {
        ((aO.disposed = !0), aX());
        for (let b0 of aP.splice(0)) b0();
        (aO.scene && (aO.scene.dispose(), (aO.scene = null)),
          aO.canvas && (aO.canvas.remove(), (aO.canvas = null)));
      }
    },
  };
}
var on = {},
  so = () => {},
  si = new Promise((aJ) => {
    so = aJ;
  });
function or(aJ, aK) {
  ((on[aJ] = aK), so());
}
function oi(aJ, aK) {
  return !a4() || on[aJ] ? null : Promise.race([si, new Promise((aL) => setTimeout(aL, aK))]);
}
function ii(aJ, aK) {
  return (a4() && on[aJ]) || aK;
}
var Le = "vlcm_last_account",
  je = "vlcm_remember",
  fe = "vlcm_saved_login",
  Hs = "vlcm_last_server",
  en = "vlcm_last_game_server",
  Xs = "vlcm_ticket_used",
  js = "vlcm_game_addr",
  Ys = "vlcm_o_cong",
  Qs = "vlcm_last_party",
  ri = 2800,
  ai = "Đang vào máy chủ…",
  li = "Thử lại",
  ci = "Về trang chọn máy chủ",
  ui = 8000,
  tn = 380,
  hi = 500,
  nn = 4,
  Js = !1,
  fi = 40,
  mi = 3000,
  di = aq() ? 120 * 1000 : 600 * 1000,
  N = "#ff0000",
  pi = "Tính năng xóa nhân vật đang tạm đóng",
  vi = 0.94;
function gi(aJ, aK) {
  let aL = aJ && aJ.clientWidth > 0 ? aJ.clientWidth : aK.innerWidth,
    aM = aJ && aJ.clientHeight > 0 ? aJ.clientHeight : aK.innerHeight,
    aN = aK.document,
    aO = !!(aN && aN.documentElement && aN.documentElement.classList.contains("vl-rot")),
    aP = 0,
    aQ = aK.visualViewport;
  !aO &&
    aQ &&
    aQ.width > 0 &&
    aQ.height > 0 &&
    ((aP = Math.max(0, aQ.offsetTop || 0)),
    (aL = Math.min(aL, aQ.width)),
    (aM = Math.min(aM - aP, aQ.height)));
  let aR = aN && typeof aN.querySelector == "function" ? aN.querySelector(".vl-safe-probe") : null;
  if (aR && typeof aK.getComputedStyle == "function") {
    let aS = aK.getComputedStyle(aR),
      aT = (aY) => parseFloat(aY) || 0,
      [aU, aV, aW, aX] = [
        aT(aS.paddingTop),
        aT(aS.paddingRight),
        aT(aS.paddingBottom),
        aT(aS.paddingLeft),
      ];
    ((aL -= 2 * (aO ? Math.max(aU, aW) : Math.max(aX, aV))),
      (aM -= aO ? aV : aU),
      (aP += aO ? aV : aU));
  }
  return { w: aL, h: aM, top: aP };
}
function wi(aJ) {
  return !(aJ.w > 0) || !(aJ.h > 0) ? 1 : Math.min(1, Math.min(aJ.w / S, aJ.h / T) * vi);
}
var oe = { dsKenh: [], dsNv: [], nhac: "" };
function Zs(aJ, aK) {
  let aL = Number(aJ.count);
  return {
    id: aK,
    ten: String(aJ.name || ""),
    so: Number.isFinite(aL) && aL >= 0 ? aL : -1,
    tt: Number(aJ.status) | 0,
    day: d(aJ),
  };
}
var eo = "Chưa có nhân vật — cần tạo nhân vật trước";
function to(aJ, aK, aL, aM, aN = "", aO = [], aP = "") {
  let aQ = (aV) => !d(aV) && !(aV.mobile && aM === !1),
    aR = aJ.find((aV) => rn(aV) === aK) || null;
  if (aR && aQ(aR) && !aN) return { row: aR, nhac: "" };
  let aS = aR ? aR.name : "Kênh đã chọn",
    aT =
      aN ||
      (aR
        ? aR.mobile && aM === !1
          ? e(aS, aP)
          : aS + " đã đầy hoặc tạm đóng"
        : aS + " không còn");
  if (!aL) return { row: null, nhac: aT + ", hãy chọn kênh khác" };
  let aU = an(
    aJ.filter((aV) => aV !== aR),
    aM,
    aO,
  );
  return aU
    ? { row: aU, nhac: aT + ", đã vào " + aU.name }
    : { row: null, nhac: aT + ", không còn kênh nào vào được" };
}
var rn = (aJ) => (aJ.channel !== void 0 ? aJ.channel : aJ.id);
function an(aJ, aK, aL = []) {
  let aM = aJ.length ? aJ[0].server : void 0,
    aN = (aP) =>
      Number.isFinite(aP.count) && aP.count >= 0 ? aP.count : 1000000000 + (Number(aP.status) | 0),
    aO = null;
  for (let aP of aJ)
    aP.server === aM &&
      !d(aP) &&
      !(aP.mobile && aK === !1) &&
      !aL.includes(rn(aP)) &&
      (!aO || aN(aP) < aN(aO)) &&
      (aO = aP);
  return aO;
}
function yi(aJ, aK, aL, aM, aN, aO = "", aP = [], aQ = "") {
  if (aK > 0) return to(aJ, aK, aM, aN, aO, aP, aQ);
  if (aK === 0 && aL > 0 && !aP.includes(aL) && aJ.some((aS) => rn(aS) === aL))
    return to(aJ, aL, !0, aN, aO, aP, aQ);
  let aR = an(aJ, aN, aP);
  return aR
    ? { row: aR, nhac: aO ? aO + ", đã vào " + aR.name : "" }
    : {
        row: null,
        nhac: (aO ? aO + ",\x20" : "") + "Các kênh đều đầy hoặc tạm đóng, hãy chọn kênh khác",
      };
}
function no(aJ) {
  return !aJ || !aJ.name ? "" : aJ.label ? aJ.label + "\x20" + aJ.name : String(aJ.name);
}
function wt(aJ, aK, aL = 0) {
  if (!Array.isArray(aK) || aK.length < 2) return aJ.map((aO) => ({ ...aO, channel: aO.id }));
  let aM = aK.slice().sort((aO, aP) => (aP.id === aL) - (aO.id === aL)),
    aN = [];
  for (let aO of aM)
    for (let aP of aJ)
      aN.push({ ...aP, name: aO.name + " - " + aP.name, channel: aP.id, server: aO.id });
  return aN;
}
var yt = { x: 0, stopped: !1 },
  sn = class {
    constructor(aJ) {
      ((this.node = D("div", "lg-bg", aJ)),
        (this.node.style.backgroundImage = 'url("' + a1 + "\x22)"),
        (this.band = D("div", "lg-bg-band", this.node)),
        (this.band.style.backgroundImage = 'url("' + U + "\x22)"),
        (this.band.style.height = Y + "px"),
        (this.band.style.marginTop = -Y / 2 + "px"),
        (this.frame = 0),
        (this.startAt = 0),
        (this.x0 = V - (typeof window < "u" ? window.innerWidth || S : S)),
        this.setX(this.x0));
    }
    ["setX"](aJ) {
      let aK = ((Math.floor(aJ) % V) + V) % V;
      (aK !== yt.x || !this.band.style.backgroundPositionX) &&
        ((yt.x = aK), (this.band.style.backgroundPositionX = aK + "px"));
    }
    ["start"]() {
      if (this.frame || typeof requestAnimationFrame != "function") return;
      yt.stopped = !1;
      let aJ = (aK) => {
        (this.startAt || (this.startAt = aK + a0),
          aK > this.startAt && this.setX(this.x0 + ((aK - this.startAt) * Z) / 1000),
          (this.frame = requestAnimationFrame(aJ)));
      };
      this.frame = requestAnimationFrame(aJ);
    }
    ["stop"]() {
      (this.frame && (cancelAnimationFrame(this.frame), (this.frame = 0)), (yt.stopped = !0));
    }
  };
function ir(aJ, aK = {}) {
  let aL = aK.api || al,
    aM = aK.gameApi || ak,
    aN = null,
    aO = "",
    aP = aK.storage !== void 0 ? aK.storage : typeof localStorage < "u" ? ay(localStorage) : null,
    aQ = aw ? aF(aP) : null,
    aR = aQ ? aQ.kenh : 0,
    aS = aB(),
    aT = aS,
    aU = aQ ? aQ.nv : 0,
    aV = aQ && !aU ? aQ.nvTen : "",
    aW = "",
    aX = 0,
    aY = 0,
    aZ = 0,
    b0 = [],
    b1 = { want: 0, dau: !1 };
  function b2() {
    ((aQ = aF(aP)), (aR = aQ.kenh), (aU = aQ.nv), (aV = aU ? "" : aQ.nvTen));
  }
  let b3 = D("div", "lg-screen hidden", aJ),
    b4 = new sn(b3),
    b5 = D("div", "lg-stage", b3),
    b6 = D("div", "lg-portal hidden", b3),
    b7 = D("div", "lg-portal-box", b6),
    b8 = D("div", "lg-cho hidden", b3),
    b9 = D("div", "lg-cho-text", b8);
  ((b9.textContent = ai), b9.setAttribute("role", "status"));
  let ba = D("div", "lg-cho-btns hidden", b8),
    bb = F(li, a2, ba, () => {}),
    bc = F(ci, a2, ba, () => {});
  (bb.classList.add("lg-cho-btn"), bc.classList.add("lg-cho-btn"));
  let bd = D("div", "lg-alerts", b3),
    bf = new $e(b3, "lg-brand-portal"),
    bg = new $e(b5, "lg-brand-stage"),
    bh = new ct(b3, "lg-notice-corner"),
    bi = new m(b3, window, { asset: av }),
    bj = !1,
    bk = "",
    bl = null;
  function bm() {
    let cK = typeof window < "u" ? window.innerWidth : S,
      cL = typeof window < "u" ? window.innerHeight : T,
      cM =
        typeof document < "u" &&
        document.documentElement &&
        document.documentElement.classList.contains("vl-touch"),
      cN = cM ? gi(aJ, window) : null,
      cO = cN ? wi(cN) : Math.min(1, cK / S, cL / T);
    ((b5.style.transform = cO < 1 ? "scale(" + cO + ")" : ""),
      (b5.style.top = cN && cN.h > 0 ? Math.round(cN.top + cN.h / 2) + "px" : ""));
    let cP = Math.min(cM ? 1.5 : 1, (cK - 12) / tn, (cL - 12) / hi);
    ((b7.style.transform = Math.abs(cP - 1) > 0.01 ? "scale(" + Math.max(0.5, cP) + ")" : ""),
      bu());
  }
  function bp(cK) {
    if (!cK || typeof cK.getBoundingClientRect != "function") return null;
    let cL = cK.getBoundingClientRect();
    return cL && cL.width > 0 && cL.height > 0
      ? { left: cL.left, top: cL.top, right: cL.left + cL.width, bottom: cL.top + cL.height }
      : null;
  }
  function bq() {
    let cK = [];
    return (ut(b3, bh.node, bp, cK), cK);
  }
  function br() {
    let cK = [];
    ut(b3, [bh.node, bi.node], bp, cK);
    let cL = bl && bl.plateBox;
    cL && cK.push(cL);
    let cM =
      typeof document < "u" && typeof document.querySelector == "function"
        ? bp(document.querySelector(".audio-btn"))
        : null;
    return (cM && cK.push(cM), cK);
  }
  function bu() {
    let cK = typeof window < "u" ? { w: window.innerWidth, h: window.innerHeight } : { w: S, h: T },
      cL = typeof window < "u" ? window.visualViewport : null;
    cL &&
      cL.height > 0 &&
      typeof document < "u" &&
      document.documentElement.classList.contains("vl-touch") &&
      !document.documentElement.classList.contains("vl-rot") &&
      (cK.h = Math.min(cK.h, (cL.offsetTop || 0) + cL.height));
    let cM = bk === "portal";
    if (cM) {
      let cO = bp(b7) || {
          left: cK.w / 2 - tn / 2,
          right: cK.w / 2 + tn / 2,
          top: cK.h * 0.25,
          bottom: cK.h * 0.75,
        },
        cP = bs(cK, cO);
      bf.place(cP.x, cP.y, cP.w);
    }
    if ((bf.show(cM), bk === "lobby" || bk === "account")) {
      let cQ = ks(bk);
      bg.place(cQ.x, cQ.y, cQ.w);
    }
    (bg.show(bk === "lobby" || bk === "account"),
      bi.update(cM, cK, br(), document.documentElement.classList.contains("vl-touch")));
    let cN = bj;
    if (cN) {
      let cR = bq(),
        cS = bl && bl.noticeShown ? bl.noticeRect : null;
      if (
        ((cN = !(
          cS &&
          !cR.some(
            (cT) =>
              cT.left < cS.right && cT.right > cS.left && cT.top < cS.bottom && cT.bottom > cS.top,
          )
        )),
        cN)
      ) {
        let cT = Ss(cK, cR);
        bh.place(cT.x, cT.y, cT.w);
      }
    }
    bh.show(cN);
  }
  let bv = 0;
  function bw() {
    (bu(),
      !bv &&
        typeof requestAnimationFrame == "function" &&
        (bv = requestAnimationFrame(() => {
          ((bv = 0), bu());
        })));
  }
  function bx(cK) {
    ((bk = cK), bw());
  }
  (typeof window < "u" &&
    (window.addEventListener("resize", bm),
    window.visualViewport &&
      typeof window.visualViewport.addEventListener == "function" &&
      window.visualViewport.addEventListener("resize", bm)),
    bm());
  let by = {
    token: "",
    channel: null,
    roles: [],
    panel: null,
    recover: null,
    busy: !1,
    entered: !1,
    roleDelete: !1,
    account: "",
    session: "",
    accountName: "",
    server: null,
    wallet: null,
    walletShown: !1,
    phoneOK: !0,
    phoneWhy: "",
    playAfk: 0,
  };
  function bz(cK) {
    (b6.classList.toggle("hidden", !cK),
      cK && bx("portal"),
      b5.classList.toggle("hidden", cK),
      typeof document < "u" &&
        document.documentElement &&
        document.documentElement.classList &&
        document.documentElement.classList.toggle("vl-login-open", cK));
  }
  function bA(cK, cL) {
    try {
      aP && aP.setItem(cK, String(cL));
    } catch (cM) {
      a5.warn("login", "không ghi nhớ được " + cK + ":", cM);
    }
  }
  function bB(cK) {
    try {
      return (aP && aP.getItem(cK)) || "";
    } catch {
      return "";
    }
  }
  function bC(cK) {
    try {
      aP && typeof aP.removeItem == "function" ? aP.removeItem(cK) : aP && aP.setItem(cK, "");
    } catch (cL) {
      a5.warn("login", "không xoá được " + cK + ":", cL);
    }
  }
  function bD() {
    let cK = null;
    try {
      cK = JSON.parse(bB(fe) || "null");
    } catch {
      cK = null;
    }
    let cL = aK.now ? aK.now() : Date.now();
    return !cK ||
      typeof cK.account != "string" ||
      cK.account === "" ||
      typeof cK.token != "string" ||
      !/^[0-9a-f]{64}$/.test(cK.token) ||
      (typeof cK.expires == "number" && cK.expires * 1000 <= cL)
      ? null
      : cK;
  }
  function bE(cK) {
    let cL = bD();
    (bC(fe), cK && cL && aN && aN.forget(cL.token));
  }
  function bF(cK) {
    if (cK) {
      bA(je, "1");
      return;
    }
    (bC(je), bC(Le), bE(!0));
  }
  function bG(cK, cL) {
    try {
      let cM = typeof window < "u" ? window.PasswordCredential : void 0,
        cN = typeof navigator < "u" ? navigator.credentials : void 0;
      typeof cM == "function" &&
        cN &&
        typeof cN.store == "function" &&
        cN.store(new cM({ id: cK, password: cL, name: cK })).catch(() => {});
    } catch {}
  }
  function bH(cK, cL = {}) {
    return (bN(), G(bd, { lines: Array.isArray(cK) ? cK : [cK], ...cL }));
  }
  function bI(cK) {
    return (
      bN(),
      by.recover && (by.recover.destroy(), (by.recover = null)),
      by.panel && by.panel.destroy(),
      (by.panel = cK()),
      bw(),
      by.panel
    );
  }
  async function bJ(cK) {
    if (by.busy) return null;
    by.busy = !0;
    try {
      return await cK();
    } finally {
      by.busy = !1;
    }
  }
  let bK = 0,
    bL = null;
  function bM() {
    (b8.classList.remove("hidden"),
      ba.classList.add("hidden"),
      clearTimeout(bK),
      (bK = setTimeout(
        () => ba.classList.remove("hidden"),
        aK.choNutMs !== void 0 ? aK.choNutMs : ui,
      )));
  }
  function bN() {
    (clearTimeout(bK),
      (bK = 0),
      (bL = null),
      b8.classList.add("hidden"),
      ba.classList.add("hidden"));
  }
  (bb.addEventListener("click", () => {
    bL && (bM(), bL());
  }),
    bc.addEventListener("click", () => {
      (bN(), ck(w.none));
    }));
  function bO(cK) {
    return new Promise((cL) => {
      let cM = 0,
        cN = () => {
          let cO = ++cM;
          Promise.resolve(cK()).then((cP) => {
            (cO === cM || !(cP && cP.network)) && ((bL = null), cL(cP));
          });
        };
      ((bL = cN), cN());
    });
  }
  function bP(cK) {
    bl && bl.setStep(cK);
  }
  async function bQ() {
    if ((bN(), !aK.boot)) return;
    let cK = !!(bl && bl.mode === "3d"),
      cL = cK && !aO ? (aK.bootMinMs !== void 0 ? aK.bootMinMs : ri) : 0;
    try {
      await aK.boot(cK, cL);
    } catch (cM) {
      a5.warn("login", "màn hình tải hỏng:", cM);
    }
  }
  function bR(cK, cL) {
    (bz(!0), bP("login"));
    let cM = bB(je) === "1",
      cN = cM ? bD() : null,
      cO = { account: cL || (cM ? bB(Le) : ""), remember: cM, savedAccount: cN ? cN.account : "" },
      cP = bI(() => new o(b7, cO, (cQ, cR, cS) => bS(cQ, cR, cS, cP), bF));
    (cK && cP.setError(cK), cP.focus());
  }
  async function bS(cK, cL, cM, cN) {
    let cO = cM && cM.saved ? bD() : null;
    if (cM && cM.saved && !cO) {
      (bC(fe), cN.forgetSaved(), cN.setError("Vui lòng nhập mật khẩu"), cN.focus());
      return;
    }
    let cP = !!(cM && cM.remember);
    cN.setBusy(!0);
    let cQ = await bJ(() => (cO ? aN.loginSaved(cK, cO.token) : aN.login(cK, cL, cP)));
    if ((cN.setBusy(!1), !(!cQ || by.panel !== cN))) {
      if (!cQ.ok) {
        (cO && cQ.forget && (bC(fe), cN.forgetSaved()),
          cN.setError(cQ.error || "Đăng nhập thất bại, vui lòng thử lại sau."),
          ah(cQ) || cN.clearPassword(),
          cN.focus());
        return;
      }
      if (cP) {
        (bA(je, "1"), bA(Le, cK));
        let cR = cQ.remember;
        if (!cO && cR && typeof cR.token == "string" && /^[0-9a-f]{64}$/.test(cR.token)) {
          let cS = bD();
          (bA(
            fe,
            JSON.stringify({ account: cK, token: cR.token, expires: Number(cR.expires) || 0 }),
          ),
            cS && cS.token !== cR.token && aN && aN.forget(cS.token));
        }
        cO || bG(cK, cL);
      } else (bC(je), bC(Le), bE(!0));
      ((by.session = cQ.session),
        (by.accountName = (cQ.account && cQ.account.name) || cK),
        (by.wallet = null),
        a5.info("login", "đã đăng nhập ở máy API"),
        aN.wallet(by.session).then((cT) => {
          cT && cT.ok && cT.enabled && cT.wallet && (by.wallet = cT.wallet);
        }),
        bU());
    }
  }
  function bT(cK) {
    ((by.session = ""),
      bR(cK || "Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại.", by.accountName));
  }
  async function bU() {
    let cK = await bJ(() => aN.servers(by.session));
    if (!cK) return;
    if (!cK.ok) {
      cK.httpStatus === 401
        ? bT(cK.error)
        : bH(cK.error || "Không lấy được danh sách máy chủ, hãy thử lại", { color: N });
      return;
    }
    by.accountName && au.emit("login:tk", { account: by.accountName });
    let cL = Array.isArray(cK.servers) ? cK.servers : [],
      cM = cK.last || Number(bB(en)) || 0;
    bz(!0);
    let cN = bI(
      () =>
        new v(
          b7,
          { servers: cL, last: cM, notice: cK.notice || "", account: by.accountName },
          {
            onEnter: bV,
            onSelect: (cO) => bl && bl.select(cO.id),
            onRefresh: bU,
            onLogout: () =>
              n(() => {
                (aN.logout(by.session), bC(fe), (by.session = ""), bR(""));
              }),
          },
        ),
    );
    (bl &&
      (bl.setServers(
        s(cL, cM).map((cO) => {
          let cP = r(cO),
            cQ = cO.roles && cO.roles[0];
          return {
            id: cO.id,
            name: t(cO),
            status: cP.text,
            color: cP.color,
            sub: u(cO),
            party: cQ ? a3(cQ.party).key : "",
          };
        }),
        cN.selected ? cN.selected.sv.id : 0,
      ),
      bl.setStep("servers")),
      cN.focus());
  }
  async function bV(cK) {
    if (r(cK).soon) {
      bH(p(cK));
      return;
    }
    let cL = await bJ(async () => {
      let cM = await aN.ticket(by.session, cK.id);
      if (!cM.ok) return { step: "ticket", ...cM };
      let cN = aM(cM.server.http),
        cO = await cN.loginTicket(cM.ticket);
      return { step: "game", game: cN, server: cM.server, ...cO };
    });
    if (cL) {
      if (!cL.ok) {
        if (cL.step === "ticket" && cL.httpStatus === 401) {
          bT(cL.error);
          return;
        }
        bH(cL.error || "Không thể vào, hãy refresh hoặc đăng nhập lại", {
          color: N,
          onClose: cL.step === "ticket" ? bU : void 0,
        });
        return;
      }
      ((aL = cL.game),
        (aG.game = cL.server.http),
        (aG.ws = cL.server.ws),
        (by.server = { id: cL.server.id, name: cL.server.name }),
        (aG.tenMay = no(cL.server)),
        (by.token = cL.token),
        (by.account = cL.account || ""),
        bA(en, cL.server.id),
        a5.info(
          "login",
          "vào máy chủ " + cL.server.id + ":\x20" + (cL.channels || []).length + " kênh",
        ),
        au.emit("login:account", { account: cL.account, debug: cL.debug === !0 }),
        cq(),
        bz(!1),
        bI(() => null),
        bx(""),
        bP("loading"),
        await bQ(),
        c0(cL, []));
    }
  }
  function bW(cK) {
    if (by.entered) return;
    let cL = "";
    try {
      cL = (aP && aP.getItem(Le)) || "";
    } catch {
      cL = "";
    }
    (bP("lobby"), bx("account"));
    let cM = bI(() => new f(b5, cL, (cN) => bX(cN, cM)));
    (cK && cM.setError(cK), cM.focus());
  }
  async function bX(cK, cL) {
    cL.setBusy(!0);
    let cM = await bJ(() => aL.login(cK));
    if ((cL.setBusy(!1), !cM)) return;
    if (!cM.ok) {
      cL.setError(cM.error || "Đăng nhập thất bại, hãy thử lại");
      return;
    }
    try {
      aP && aP.setItem(Le, cK);
    } catch (cO) {
      a5.warn("login", "không ghi nhớ được tên tài khoản:", cO);
    }
    ((by.token = cM.token), (by.account = cM.account || ""));
    let cN = Array.isArray(cM.servers) ? cM.servers : [];
    (a5.info(
      "login",
      "đăng nhập: " +
        cM.account +
        ",\x20" +
        cM.channels.length +
        " kênh, " +
        cN.length +
        " máy chủ gốc",
    ),
      au.emit("login:account", { account: cM.account, debug: cM.debug === !0 }),
      cq(),
      c0(cM, cN));
  }
  function bY() {
    try {
      return (aP && Number(aP.getItem(Hs))) || 0;
    } catch {
      return 0;
    }
  }
  let bZ = null;
  function c0(cK, cL, cM = !1) {
    ((bZ = { res: cK, servers: cL }), au.emit("login:man", { man: "chon-kenh" }));
    let cN = bZ,
      cO = cM ? null : oi("ChannelPanel", 6000);
    if (cO) {
      cO.then(() => bZ === cN && c0(cK, cL, !0));
      return;
    }
    ((by.phoneOK = cK.phoneOK !== !1),
      (by.phoneWhy = typeof cK.phoneWhy == "string" ? cK.phoneWhy : ""));
    let cP = wt(cK.channels || [], cL, bY());
    if (cP.length === 0) {
      bH("Không thể vào, hãy refresh hoặc đăng nhập lại", { color: N });
      return;
    }
    let cQ = "";
    if (aw) {
      oe.dsKenh = cP.map((cU) => Zs(cU, cU.channel !== void 0 ? cU.channel : cU.id));
      let cS = aS;
      aS = !1;
      let cT = aR;
      if (((aR = 0), cT > 0 || cS)) {
        let cU = yi(
          cP,
          cT,
          aX,
          cT > 0 ? !!(aQ && aQ.kenhKhac) : !0,
          by.phoneOK,
          aW,
          b0,
          by.phoneWhy,
        );
        if (((aW = ""), (oe.nhac = cU.nhac), cU.row)) {
          ((b1 = { want: cT, dau: cS }), c1(cU.row, !0));
          return;
        }
        cQ = cU.nhac;
      }
    }
    if (cP.length === 1 && Js) {
      c1(cP[0]);
      return;
    }
    (bP(aO ? "channels" : "lobby"), bx("lobby"));
    let cR = bI(
      () =>
        new (ii("ChannelPanel", g))(b5, cP, c1, {
          phoneOK: by.phoneOK,
          onBlocked: (cV) => bH(e(cV.name, by.phoneWhy), { color: N }),
          tenMay: aG.tenMay,
          taiKhoan: by.account,
          vuaChoi: aY,
        }),
    );
    if ((cQ && bH(cQ, { color: N }), (aN || aO) && cR.setBack))
      cR.setBack(() => (aO ? ck("", !1) : bU()));
    else {
      if (aN || aO) {
        let cV = F("Đổi máy chủ", a2, cR.node, () => (aO ? ck("", !1) : bU()));
        (cV.classList.add("lg-abs"), E(cV, 662, 476));
      }
    }
  }
  async function c1(cK, cL = !1) {
    let cM = cK.channel !== void 0 ? cK.channel : cK.id,
      cN = await bJ(() =>
        cK.server ? aL.selectChannel(by.token, cM, cK.server) : aL.selectChannel(by.token, cM),
      );
    if (cN) {
      if (!cN.ok) {
        if (aw && cL === !0 && !ah(cN) && bZ) {
          (b0.push(cM),
            (aW =
              String(cN.error || "").replace(/, hãy chọn kênh khác$/, "") ||
              String(cK.name || "Kênh") + " không vào được"),
            (aR = b1.want),
            (aS = b1.dau),
            c0(bZ.res, bZ.servers, !0));
          return;
        }
        bH(cN.error || "Không thể vào, hãy refresh hoặc đăng nhập lại", { color: N });
        return;
      }
      if (cK.server)
        try {
          aP && aP.setItem(Hs, String(cK.server));
        } catch (cO) {
          a5.warn("login", "không ghi nhớ được máy chủ đã chọn:", cO);
        }
      ((by.channel = cN.channel),
        cm && cN.channel && Cs(cN.channel.id),
        aO && cN.channel && aa(cN.channel.id),
        c4(cN.roles || [], cN));
    }
  }
  function c2(cK, cL = {}) {
    return k.hoi ? k.hoi(cK, cL) : bH(cK, cL);
  }
  function c3() {
    bZ && (wt(bZ.res.channels || [], bZ.servers, bY()).length > 1 || !Js)
      ? (by.panel && by.panel.destroy(), c0(bZ.res, bZ.servers))
      : aO
        ? ck("", !1)
        : aN && bU();
  }
  async function c4(cK, cL) {
    (cL && (by.roleDelete = cL.roleDelete === !0), (by.roles = cK.slice(0, nn)));
    let cM = "";
    if (aw) {
      oe.dsNv = by.roles.map((cQ) => ({
        id: cQ.id,
        ten: String(cQ.name || ""),
        cap: cQ.level | 0,
      }));
      let cO = aT;
      aT = !1;
      let cP = aV && by.roles.find((cQ) => String(cQ.name || "") === aV);
      if (((aV = ""), cP && aU <= 0 && (aU = cP.id), aU <= 0 && cO && by.roles.length > 0)) {
        cd(by.roles.find((cQ) => aZ > 0 && cQ.id === aZ) || by.roles[0]);
        return;
      }
      if (aU > 0) {
        let cQ = by.roles.find((cR) => cR.id === aU);
        if (((aU = 0), cQ)) {
          cd(cQ);
          return;
        }
        ((cM = "Nhân vật đã chọn cho ô không còn ở máy chủ này, hãy chọn nhân vật khác"),
          (oe.nhac = cM));
      }
    }
    if (
      (aw && by.roles.length === 0 && (oe.nhac = eo),
      au.emit("login:man", { man: "chon-nv" }),
      by.roles.length === 0)
    ) {
      c6(!1);
      return;
    }
    let cN = k.lay("chon", h);
    (cN instanceof Promise && (cN = await cN),
      bI(
        () =>
          new cN(b5, by.roles, {
            now: aK.now,
            onBack: c3,
            onEnter: cd,
            onCreate: () => c6(!0),
            onDelete: c9,
            onRecover: cb,
          }),
      ).focus(),
      cM && c2(cM, { color: N }));
  }
  async function c5() {
    let cK = await bJ(() => aL.roleList(by.token));
    cK && cK.ok
      ? c4(cK.roles || [], cK)
      : cK && c2(cK.error || "Kết nối thất bại, hãy thử lại", { color: N });
  }
  async function c6(cK) {
    let cL = k.lay("tao", i);
    cL instanceof Promise && (cL = await cL);
    let cM = bI(
      () =>
        new cL(b5, {
          canReturn: cK,
          onBack: () => c4(by.roles),
          onLeave: c3,
          onAlert: (cN) => c2(cN, { color: N }),
          onRandomName: () => c7(cM),
          onCreate: (cN) => c8(cN),
        }),
    );
    return (c7(cM), cM);
  }
  async function c7(cK) {
    let cL = await aL.randomName(by.token);
    cL.ok && by.panel === cK && cK.setName(cL.name);
  }
  async function c8(cK) {
    let cL = await bJ(() => aL.createRole(by.token, cK.name, cK.party, cK.head));
    if (cL) {
      if (!cL.ok) {
        c2(cL.error || "Tạo nhân vật có thao tác không hợp lệ, hãy liên hệ nhóm vận hành", {
          color: N,
        });
        return;
      }
      cd(cL.role);
    }
  }
  function c9(cK) {
    if (!by.roleDelete) {
      c2(pi, { color: N });
      return;
    }
    let cL = a3(cK.party);
    c2(["Đồng ý xóa nhân vật không?", cK.name, cL.name + "  cấp " + cK.level], {
      color: N,
      confirm: !0,
      role: cK,
      onClose: (cM) => {
        cM && ca(cK);
      },
    });
  }
  async function ca(cK) {
    let cL = await bJ(() => aL.deleteRole(by.token, cK.id));
    cL && (cL.ok ? c5() : c2(cL.error || "Xóa nhân vật thất bại", { color: N, onClose: c5 }));
  }
  async function cb() {
    if (by.roles.length >= nn) {
      c2("Danh sách nhân vật đã đầy");
      return;
    }
    let cK = await bJ(() => aL.deletedRoles(by.token));
    if (!cK) return;
    if (!cK.ok) {
      c2(cK.error || "Không có nhân vật xóa trong 30 ngày");
      return;
    }
    by.recover && by.recover.destroy();
    let cL = k.lay("phucHoi", j);
    (cL instanceof Promise && (cL = await cL),
      (by.recover = new cL(b5, cK.roles || [], {
        onClose: () => {
          (by.recover.destroy(), (by.recover = null));
        },
        onRestore: (cM) =>
          c2("Xác định khôi phục nhân vật?", {
            confirm: !0,
            onClose: (cN) => {
              cN && cc(cM);
            },
          }),
      })));
  }
  async function cc(cK) {
    let cL = await bJ(() => aL.restoreRole(by.token, cK.id));
    cL &&
      (cL.ok
        ? c2("Khôi phục nhân vật thành công", { onClose: c5 })
        : c2(cL.error || "Khôi phục nhân vật thất bại", { onClose: c5 }));
  }
  function cd(cK) {
    by.entered ||
      ((by.entered = !0),
      oe.nhac === eo && (oe.nhac = ""),
      bA(Qs, a3(cK.party).key),
      (bj = !1),
      bx(""),
      b4.stop(),
      bI(() => null),
      a5.info(
        "login",
        "vào game: nhân vật " + cK.id + " ở " + (by.channel ? by.channel.name : "kênh mặc định"),
      ),
      bl && (bl.dispose(), (bl = null), b4.node.classList.remove("hidden")),
      cm &&
        Ht(cp(), {
          token: by.token,
          server: by.server ? by.server.id : 0,
          account: by.account,
          channel: by.channel ? by.channel.id : 0,
          roleId: cK.id,
        }),
      aO &&
        (a9(aP, {
          account: by.account,
          server: by.server ? by.server.id : 0,
          channel: by.channel ? by.channel.id : 0,
          roleId: cK.id,
          afk: by.playAfk,
        }),
        (by.playAfk = 0),
        cG(),
        cE && c(cF)),
      au.emit("ui:enter", {
        token: by.token,
        roleId: cK.id,
        channel: by.channel,
        wsUrl: aG.ws || aG.game ? aI() : void 0,
      }));
  }
  (au.on("scene:reveal", () => {
    by.entered && b3.classList.add("hidden");
  }),
    au.on("bench:login", async (cK) => {
      if (!cK || !cK.account || by.entered) return;
      let cL = typeof cK.fail == "function" ? cK.fail : () => {},
        cM = await aL.login(cK.account);
      if (!cM.ok) {
        cL(cM.error || "đăng nhập thất bại");
        return;
      }
      ((by.token = cM.token),
        au.emit("login:account", { account: cM.account, debug: cM.debug === !0 }));
      let cN = wt(cM.channels || [], Array.isArray(cM.servers) ? cM.servers : [], 0);
      if (cN.length === 0) {
        cL("server không có kênh nào");
        return;
      }
      let cO = (cK.server && cN.find((cS) => cS.server === cK.server)) || cN[0],
        cP = cO.channel !== void 0 ? cO.channel : cO.id,
        cQ = await (cK.server && cO.server
          ? aL.selectChannel(by.token, cP, cO.server)
          : aL.selectChannel(by.token, cP));
      if (!cQ.ok) {
        cL(cQ.error || "không chọn được kênh");
        return;
      }
      by.channel = cQ.channel;
      let cR = (cQ.roles || [])[cK.roleIndex | 0];
      if (!cR) {
        let cS = await aL.createRole(by.token, cK.roleName || "BenchPc", cK.party | 0, void 0);
        if (!cS.ok) {
          cL(cS.error || "không tạo được nhân vật");
          return;
        }
        cR = cS.role;
      }
      cd(cR);
    }),
    au.on("scene:enter", () => {
      if (
        by.entered &&
        (b3.classList.add("hidden"), by.wallet && by.wallet.tpoint > 0 && !by.walletShown)
      ) {
        by.walletShown = !0;
        let cK = "Bạn hiện có: TPoint ví " + by.wallet.tpoint;
        (au.emit("notice", { type: 23, text: cK }), au.emit("notice", { type: 24, text: cK }));
      }
    }),
    au.on("account:left", (cK) => {
      let cL = !!(cK && cK.mode === "logout"),
        cM = {
          token: by.token,
          server: by.server ? by.server.id : 0,
          account: by.account,
          channel: by.channel ? by.channel.id : 0,
          roleId: 0,
        };
      if (cL) {
        if ((cm && $t(cp(), by.token), a8(aP), aO)) {
          (cj(aO) || ag(aP), ck(w.logout));
          return;
        }
        aN && by.session && (aN.logout(by.session), bC(fe));
      } else (cm && ht(cp(), cM), aO && a9(aP, { ...cM, afk: 0 }));
      let cN = cf();
      aK.navigate
        ? aK.navigate(cN ? cN.href : "", !0)
        : cN && typeof cN.reload == "function" && cN.reload();
    }));
  function cf() {
    return aK.location || (typeof location < "u" ? location : null);
  }
  function cg() {
    if (aK.session !== void 0) return aK.session;
    try {
      return typeof sessionStorage < "u" ? ay(sessionStorage) : null;
    } catch {
      return null;
    }
  }
  function ch() {
    try {
      let cK = cg();
      return (cK && cK.getItem(Ys)) || "";
    } catch {
      return "";
    }
  }
  function cj(cK) {
    let cL = cf();
    try {
      return !!cL && new URL(cK, cL.href).origin === new URL(cL.href).origin;
    } catch {
      return !1;
    }
  }
  function ck(cK, cL = !0) {
    bN();
    let cM = cf(),
      cN = aw ? ch() : "",
      cO = az(y(cN ? cN + "/" : aO, cK, cM ? cM.href : ""));
    (cK && aw && aB() && (cO = cO.replace(/([?&]o=\d+)/, "$1&tu=1")),
      a5.info("login", "về trang chọn máy chủ: " + (cK || "đổi máy chủ")));
    let cP = aK.location ? cM : cl() || cM;
    aK.navigate
      ? aK.navigate(cO, cL)
      : cP && typeof cP.replace == "function" && (cL ? cP.replace(cO) : cP.assign(cO));
  }
  function cl() {
    try {
      let cK = window.top;
      return cK !== window &&
        cK.location.origin === location.origin &&
        /\/mobile\/?$/.test(cK.location.pathname)
        ? cK.location
        : null;
    } catch {
      return null;
    }
  }
  let cm = !1;
  function cp() {
    return { session: cg(), local: aP };
  }
  function cq() {
    cm &&
      ht(cp(), {
        token: by.token,
        server: by.server ? by.server.id : 0,
        account: by.account,
        channel: 0,
        roleId: 0,
      });
  }
  function cr(cK) {
    return new Promise((cL) => setTimeout(cL, cK));
  }
  async function cu(cK, cL, cM, cN) {
    let cO = null;
    for (
      let cR = 0;
      (cO = await bJ(() => cK.resume(cL.token, cL.channel))), !(!cO || !cO.network || cR >= fi);
      cR++
    )
      await cr(mi);
    if (!cO) return !1;
    if (!cO.ok)
      return cO.network || cO.httpStatus === 403 || cO.httpStatus === 429
        ? (bH(cO.error || "Kết nối thất bại, hãy thử lại", { color: N, onClose: cN }), !0)
        : ($t(cp(), cL.token), !1);
    ((aL = cK),
      (by.token = cO.token),
      (by.account = cO.account || ""),
      (by.server = { id: cO.server || cL.server, name: "" }),
      a5.info(
        "login",
        "vào lại bằng thẻ phiên của máy dev: " + (cO.channels || []).length + " kênh",
      ),
      au.emit("login:account", { account: cO.account, debug: cO.debug === !0 }),
      bI(() => null),
      bx(""),
      cM && (await bQ()),
      ht(cp(), {
        token: by.token,
        server: by.server.id,
        account: by.account,
        channel: cL.channel,
        roleId: cL.roleId,
      }));
    let cP =
      cL.channel > 0 && cO.channel === cL.channel
        ? (cO.channels || []).find((cS) => cS.id === cL.channel)
        : null;
    if (!cP || (cP.mobile && cO.phoneOK === !1))
      return (c0(cO, cM ? [] : Array.isArray(cO.servers) ? cO.servers : []), !0);
    by.channel = { id: cP.id, name: cP.name };
    let cQ = cL.roleId > 0 ? (cO.roles || []).find((cS) => cS.id === cL.roleId) : null;
    return cQ ? (Xt(cL.afk === 1), cd(cQ), !0) : (c4(cO.roles || [], cO), !0);
  }
  function cv(cK) {
    aw && cK && !ah(cK) && aj(cK.error) && au.emit("login:man", { man: "tu-choi" });
  }
  function cw(cK, cL = w.gone) {
    bH(
      [
        cK || "Vé vào máy chủ đã hết hạn hoặc đã được dùng.",
        "Hãy chọn máy chủ lại ở trang chọn máy chủ.",
      ],
      { color: N, onClose: () => ck(cL) },
    );
  }
  function cx(cK, cL) {
    let cM = cg();
    if (!(!cM || !cK || !(cL > 0)))
      try {
        cM.setItem(js, A(cK, cL));
      } catch (cN) {
        a5.warn("login", "không cất được máy chủ của tab game:", cN);
      }
  }
  function cy(cK, ...cL) {
    return cL.find((cM) => Number.isInteger(cM) && cM > 0) || (cK > 999 ? cK - 999 : cK);
  }
  async function cz(cK, cL, cM = !1) {
    let cN = aK.portal || am(cK.api);
    cB = cN;
    let cO = aw ? a7(aP) : null,
      cP = ac(aP, aK.now ? aK.now() : Date.now()) || (await cD(cN, cO));
    if (!cP) return (a8(aP), ck(w.expired), null);
    if (cL && cP.account.toLowerCase() !== cL.username.toLowerCase()) return (ck(w.none), null);
    let cQ = a7(aP),
      cR = await bJ(() => bO(() => cN.servers(cP.session)));
    if (!cR) return null;
    if (!cR.ok) {
      if (cR.httpStatus === 401) {
        if ((ag(aP), !cM && aw && (await cD(cN, cO)))) return cz(cK, cL, !0);
        ck(w.expired);
      } else
        bH(cR.error || "Kết nối thất bại, hãy thử lại", { color: N, onClose: () => ck(w.none) });
      return null;
    }
    af(aP, aK.now ? aK.now() : Date.now());
    let cS = Array.isArray(cR.servers) ? cR.servers : [],
      cT = cL ? cL.srv : cQ && cQ.account === cP.account.toLowerCase() ? cy(cQ.server) : 0,
      cU = cT > 0 ? cS.find((cW) => cy(cW.id, cW.no) === cT) : null;
    if (!cU)
      return (
        bH(["Server không tồn tại.", "Hãy chọn máy chủ lại ở trang chọn máy chủ."], {
          color: N,
          onClose: () => ck(w.gone),
        }),
        null
      );
    let cV = await bJ(() => bO(() => cN.ticket(cP.session, cU.id)));
    return cV
      ? cV.ok
        ? (af(aP, aK.now ? aK.now() : Date.now()),
          {
            ticket: cV.ticket,
            server: cU.id,
            no: cy(cU.id, cU.no),
            wallet: 0,
            where: cV.server || null,
          })
        : (cV.httpStatus === 401 ? (ag(aP), ck(w.expired)) : (cv(cV), cw(cV.error)), null)
      : null;
  }
  async function cA(cK, cL) {
    by.playAfk = cL.afk;
    let cM = !!aw && aR === aD,
      cN = cM ? an(wt(cK.channels || [], []), cK.phoneOK !== !1, b0) : null,
      cO = aR > 0 ? aR : cM ? (cN ? cN.id : 0) : cL.channel,
      cP = aU > 0 ? aU : cL.roleId,
      cQ = aV;
    ((aV = ""), (aR = 0), (aU = 0), (aS = aT = !1));
    let cR = cO > 0 ? (cK.channels || []).find((cU) => cU.id === cO) : null;
    if (!cR || (cR.mobile && cK.phoneOK === !1) || (aw && d(cR))) {
      (aw && (cO > 0 || cM) && ((aR = cM ? aD : cO), (aS = !0), (aU = cP), (aV = cQ)), c0(cK, []));
      return;
    }
    let cS = await bJ(() => aL.selectChannel(by.token, cR.id));
    if (!cS || !cS.ok || !cS.channel) {
      (aw &&
        cS &&
        !cS.ok &&
        !ah(cS) &&
        (b0.push(cR.id),
        (aR = cM ? aD : cO),
        (aS = !0),
        (aU = cP),
        (aV = cQ),
        (aW =
          String(cS.error || "").replace(/, hãy chọn kênh khác$/, "") ||
          cR.name + " không vào được")),
        c0(cK, []),
        aw && ah(cS) && au.emit("login:man", { man: "loi-mang" }));
      return;
    }
    ((by.channel = cS.channel), aa(cS.channel.id));
    let cT =
      (cQ && (cS.roles || []).find((cU) => String(cU.name || "") === cQ)) ||
      (cP > 0 ? (cS.roles || []).find((cU) => cU.id === cP) : null);
    if (!cT) {
      ((aU = aw ? cP : 0), c4(cS.roles || [], cS));
      return;
    }
    (aw &&
      ((oe.dsKenh = (cK.channels || []).map((cU) => Zs(cU, cU.id))),
      (oe.dsNv = (cS.roles || [])
        .slice(0, nn)
        .map((cU) => ({ id: cU.id, ten: String(cU.name || ""), cap: cU.level | 0 }))),
      (oe.nhac = "")),
      Xt(cL.afk === 1),
      cd(cT));
  }
  let cB = null,
    cC = 0;
  async function cD(cK, cL) {
    let cM = aw ? bD() : null;
    if (!cM) return null;
    let cN = await bJ(() => cK.loginSaved(cM.account, cM.token));
    if (!cN || !cN.ok || typeof cN.session != "string" || !/^[0-9a-f]{32}$/.test(cN.session))
      return (cN && cN.forget && bC(fe), null);
    a5.info("login", "ô\x20" + aw + ": hết phiên Web Login, đã vào lại bằng mã ghi nhớ của ô");
    let cO = (cN.account && cN.account.name) || cM.account;
    if (
      (ad(aP, { session: cN.session, account: cO }, cN.keep === !0),
      cL && cL.account === cO.toLowerCase())
    )
      try {
        aP.setItem(a6, JSON.stringify(cL));
      } catch {}
    return ac(aP, aK.now ? aK.now() : Date.now());
  }
  let cE = "";
  async function cF() {
    let cK = aK.now ? aK.now() : Date.now(),
      cL = ac(aP, cK);
    if (!cL || !by.server) return { stop: "" };
    let cM = await (cB || (cB = aK.portal || am(cE))).ticket(cL.session, by.server.id);
    if (!cM || !cM.ok)
      return cM && cM.httpStatus === 401
        ? (ag(aP), { stop: "" })
        : cM && aj(cM.error)
          ? { stop: cM.error }
          : { wait: !0 };
    af(aP, cK);
    let cN = await aL.loginTicket(cM.ticket);
    if (!cN || !cN.ok) return cN && aj(cN.error) ? { stop: cN.error } : { wait: !0 };
    let cO = a7(aP),
      cP = cO ? (cN.channels || []).find((cQ) => cQ.id === cO.channel) : null;
    if (cP) {
      let cQ = await aL.selectChannel(cN.token, cP.id);
      if (!cQ || !cQ.ok) return cQ && aj(cQ.error) ? { stop: cQ.error } : { wait: !0 };
    }
    return (
      (by.token = cN.token),
      a5.info("login", "tự nối lại: máy chủ đã quên mã phiên, đã xin vé mới bằng phiên Web Login"),
      { token: cN.token }
    );
  }
  function cG() {
    let cK = !1;
    try {
      cK = !!aP && !!aP.getItem(ab);
    } catch {
      cK = !1;
    }
    if (!cK) return;
    let cL = ac(aP, aK.now ? aK.now() : Date.now());
    cC ||
      !cL ||
      !cB ||
      typeof setInterval != "function" ||
      (cC = setInterval(async () => {
        let cM = ac(aP, aK.now ? aK.now() : Date.now());
        if (!cM) {
          (clearInterval(cC), (cC = 0));
          return;
        }
        let cN = await cB.wallet(cM.session);
        cN && cN.ok
          ? af(aP, aK.now ? aK.now() : Date.now())
          : cN && cN.httpStatus === 401 && (ag(aP), clearInterval(cC), (cC = 0));
      }, di));
  }
  function cH(cK, cL, cM) {
    let cN = new URLSearchParams(String(cK || "").replace(/^#/, ""));
    try {
      let cQ = cN.get("oc");
      cQ && aP && (aP.setItem(aC, JSON.stringify(aE(JSON.parse(cQ)))), b2());
    } catch (cR) {
      a5.warn("login", "lựa chọn của ô trong vé sai dạng:", cR);
    }
    let cO = cN.get("og") || "",
      cP = cf();
    try {
      cM &&
        cO &&
        cP &&
        cO !== cP.origin &&
        aA(cP.origin, cL.frameOrigins).includes(cO) &&
        cM.setItem(Ys, cO);
    } catch {}
  }
  async function cI(cK) {
    ((aO = cK.portal), (cE = cK.api || ""));
    let cL = cf(),
      cM = x(cL ? cL.hash : ""),
      cN = cg(),
      cO = "";
    try {
      cO = (cN && cN.getItem(js)) || "";
    } catch {
      cO = "";
    }
    let cP = C(cL ? cL.search : "") || C(cO);
    aw && cM && cH(cL ? cL.hash : "", cK, cN);
    let cQ = cL ? B(cL.pathname, cL.search) : "";
    if (cL && (cL.hash || cQ !== cL.pathname + cL.search))
      try {
        (aK.history || history).replaceState(null, "", cQ);
      } catch (cY) {
        a5.warn("login", "không xoá được vé khỏi thanh địa chỉ:", cY);
      }
    if ((bP("channels"), bM(), !cM && cm && cK.server >= 0)) {
      let cZ = Vt(cp());
      if (
        cZ &&
        ((aG.game = cK.game || ""),
        (aG.ws = ""),
        await cu(aM(cK.game || ""), cZ, !0, () => ck(w.none)))
      )
        return;
    }
    let cR = !1;
    try {
      cR = !!cN && cN.getItem(Xs) === "1";
    } catch {
      cR = !1;
    }
    let cS = null;
    if (!cM) {
      if (!cR && !cP && (aK.location || !cl()) && !(aw && a7(aP))) {
        ck(w.none);
        return;
      }
      if (!cK.api) {
        cR ? cw("Trang game đã được tải lại nên vé vào máy chủ không còn.", w.reload) : ck(w.none);
        return;
      }
      if (((cS = await cz(cK, cP)), !cS)) return;
      cM = cS;
    }
    try {
      cN && cN.setItem(Xs, "1");
    } catch {}
    let cT;
    if (cK.server >= 0) {
      let d0 = [cK.server, ...(cK.servers || [])];
      if (cM.server >= 0 && !d0.includes(cM.server)) {
        cw("Vé này dành cho máy chủ khác.");
        return;
      }
      ((cT = aM(cK.game || "")), (aG.game = cK.game || ""), (aG.ws = ""));
    } else {
      if (cK.api) {
        let d1 = cS ? cS.where : null;
        if (d1) {
          if (!d1.http) {
            cw();
            return;
          }
        } else {
          let d2 = aK.portal || am(cK.api);
          cB = d2;
          let d3 = await bJ(() => bO(() => d2.resolve(cM.ticket)));
          if (!d3 || !d3.ok || !d3.server || !d3.server.http) {
            cw(d3 && d3.error);
            return;
          }
          d1 = d3.server;
        }
        ((cT = aM(d1.http)),
          (aG.game = d1.http),
          (aG.ws = d1.ws || ""),
          (aG.tenMay = no(d1)),
          (cM.no = cM.no || (Number.isInteger(d1.no) ? d1.no : 0)));
      } else ((cT = aM(cK.game || "")), (aG.game = cK.game || ""), (aG.ws = ""));
    }
    let cU = await bJ(() => bO(() => cT.loginTicket(cM.ticket)));
    if (!cU || !cU.ok) {
      (cv(cU), cw(cU && cU.error));
      return;
    }
    ((aL = cT),
      (by.token = cU.token),
      (by.account = cU.account || ""),
      (by.server = { id: cU.server || cM.server, name: "" }),
      (by.wallet = cM.wallet > 0 ? { tpoint: cM.wallet, tpointBonus: 0 } : null),
      cM.server >= 0 && bA(en, cM.server),
      a5.info(
        "login",
        "vào máy chủ " +
          cM.server +
          " từ trang chọn máy chủ: " +
          (cU.channels || []).length +
          " kênh",
      ),
      au.emit("login:account", { account: cU.account, debug: cU.debug === !0 }),
      cq(),
      cx(cU.account, cy(cM.server, cM.no)),
      bI(() => null),
      bx(""),
      await bQ());
    let cV = cS ? a7(aP) : null;
    if (cV && cV.account === String(cU.account || "").toLowerCase() && cV.server === by.server.id) {
      await cA(cU, cV);
      return;
    }
    let cW = a7(aP),
      cX =
        !!cW && cW.account === String(cU.account || "").toLowerCase() && cW.server === by.server.id;
    ((aY = cX ? cW.channel | 0 : 0),
      aw && ((aX = aY), (aZ = cX ? cW.roleId | 0 : 0)),
      a9(aP, { account: by.account, server: by.server.id }),
      c0(cU, []));
  }
  function cJ(cK) {
    if (cK && cK.blockMobile && ap()) {
      a5.warn("login", "blockMobile: máy cảm ứng, không cho đăng nhập");
      let cM = () => bH(ao, { onClose: cM });
      cM();
      return;
    }
    if (cK && cK.failed) {
      (a5.warn("login", "không nạp được vlcm.client.json"),
        bP("lobby"),
        bH(["Không tải được dữ liệu trò chơi.", "Kiểm tra mạng rồi bấm Xác nhận để tải lại."], {
          onClose: () => location.reload(),
        }));
      return;
    }
    let cL = cK && typeof cK.api == "string" ? cK.api : "";
    ((cm = !!(cK && cK.devKeep === !0)),
      cK && cK.portal
        ? cI(cK)
        : aK.portal || cL
          ? ((aN = aK.portal || am(cL)), bR(""))
          : (cK && cK.game && (aL = aM(cK.game)),
            bP("lobby"),
            Promise.resolve(aK.boot ? aK.boot(!1) : null)
              .catch(() => {})
              .then(async () => {
                let cN = cm ? Vt(cp()) : null;
                (!cN || !(await cu(aL, cN, !1, () => bW("")))) && bW("");
              })));
  }
  return {
    node: b3,
    get stage() {
      return bl;
    },
    start() {
      (b3.classList.remove("hidden"), (bj = !0), b4.start());
      let cK = aK.stage !== void 0 ? aK.stage : $s;
      if (
        (cK &&
          ((bl = cK(b3, {
            onNotice: () => bu(),
            onMode: (cL) => {
              (bu(),
                b4.node.classList.toggle("hidden", cL === "3d"),
                cL === "3d" ? b4.stop() : by.entered || b4.start());
            },
            onPick: (cL) => {
              by.panel instanceof v &&
                by.panel.selectById(cL) &&
                bl &&
                (bl.select(cL),
                by.panel.selected && by.panel.selected.status.soon && by.panel.enter());
            },
          })),
          typeof bl.setFeature == "function" && bl.setFeature(bB(Qs)),
          typeof window < "u" && (window.vlcmLoginStage = bl)),
        aK.config === void 0 && aK.api && !aK.portal)
      ) {
        (bP("lobby"), bW(""));
        return;
      }
      Promise.resolve(aK.config !== void 0 ? aK.config : aH()).then(cJ, () => cJ(null));
    },
  };
}
export { Ti as a, or as b, js as c, oe as d, ir as e };
