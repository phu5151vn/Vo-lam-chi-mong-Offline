import {
  b as c,
  c as e,
  f,
  g as h,
  h as i,
  i as k,
  j as l,
  k as m,
  l as n,
  m as o,
  n as p,
  o as q,
} from "./chunk-MYGK2JZM.js";
import { a as r } from "./chunk-25DKH2CB.js";
import { b as s, d as t, e as u } from "./chunk-KLCTYK7L.js";
import { b as w, e as x, h as y, i as A, j as C } from "./chunk-LWTARIF6.js";
import "./chunk-JL7FCIEX.js";
import "./chunk-6S6PL2M7.js";
import { c as E, d as F } from "./chunk-6PMLH5F2.js";
import { O as L } from "./chunk-XED3VBF3.js";
import "./chunk-OHRQIGPL.js";
import "./chunk-R5MHLD4X.js";
import "./chunk-QFW2SN56.js";
import "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import { g as M, h as O, i as R, j as S } from "./chunk-ZLX4FFQG.js";
import { c as T, g as U } from "./chunk-26ITAE6M.js";
import {
  a as V,
  b as a0,
  c as a1,
  d as a2,
  e as a3,
  g as a4,
  h as a5,
  i as a6,
  j as a7,
  l as a8,
  v as a9,
} from "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import {
  A as aa,
  f as ab,
  g as ac,
  h as ad,
  j as af,
  k as ag,
  l as ah,
  r as ai,
  s as aj,
  t as ak,
} from "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
var go = new URL("../vendor/three/three.module.min.js", import.meta.url).href,
  Ve = 26,
  vo = 90,
  D = ["shaolin", "taohua", "quanzhen", "gumu"],
  wo = { shaolin: 1026 / 1389, taohua: 762 / 1218, quanzhen: 1063 / 1180, gumu: 903 / 1278 },
  yo = { shaolin: 0.9, taohua: 1, quanzhen: 1, gumu: 0.9 },
  We = { shaolin: 0.04, taohua: 0, quanzhen: 0, gumu: 0.04 },
  ut = { shaolin: 0, gumu: 0, taohua: 1, quanzhen: 1 },
  Ge = { shaolin: 0.7, gumu: 0.7, taohua: 1, quanzhen: 1 },
  ze = { wide: 0.38, tall: 0.5 },
  bo = 1.06,
  xo = 1.3,
  ko = 64,
  So = {
    shaolin: { rim: [1, 0.78, 0.48], glow: [1, 0.62, 0.32] },
    quanzhen: { rim: [0.86, 0.94, 1], glow: [0.62, 0.82, 1] },
    gumu: { rim: [1, 0.8, 0.5], glow: [1, 0.58, 0.36] },
    taohua: { rim: [1, 0.86, 0.9], glow: [1, 0.62, 0.72] },
  },
  Lo = (al) => aa("img/brand/" + al),
  nt = {
    bg: { pc: "web-bg-pc", mobile: "web-bg-mobile", formats: ["avif", "webp", "jpg"] },
    cloud: "web-cloud",
    hero: (al, am) => "web-hero-" + al + (am ? "-m" : ""),
    title: (al) => "web-title-" + al,
    face: (al) => "web-face-" + al,
  };
function Ao(al = {}) {
  let am = !!al.touch || Math.min(al.width || 1920, al.height || 1080) < 600,
    ap = (al.cores > 0 && al.cores <= 4) || (al.memGB > 0 && al.memGB <= 3),
    aq = al.dpr || 1,
    ar;
  return (
    al.force === "low" || (am && ap)
      ? (ar = {
          tier: "low",
          pixelRatio: Math.min(aq, 1.25),
          petals: 36,
          motes: 18,
          mist: 1,
          rays: !1,
          cloud: !1,
        })
      : al.force === "mid" || am || ap
        ? (ar = {
            tier: "mid",
            pixelRatio: Math.min(aq, 2),
            petals: 70,
            motes: 30,
            mist: 2,
            rays: !0,
            cloud: !0,
          })
        : (ar = {
            tier: "high",
            pixelRatio: Math.min(aq, 2),
            petals: 130,
            motes: 56,
            mist: 2,
            rays: !0,
            cloud: !0,
          }),
    (ar.small = ar.tier === "low" || Math.max(al.width || 1920, al.height || 1080) * aq < 1300),
    (ar.animate = !al.reducedMotion),
    ar.animate || ((ar.petals = 0), (ar.motes = 0)),
    ar
  );
}
var zt = (al) => Math.max(0, Math.min(1, al)),
  It = (al) => 1 - Math.pow(1 - zt(al), 3),
  Mo = (al) => {
    let am = zt(al);
    return am < 0.5 ? 4 * am * am * am : 1 - Math.pow(-2 * am + 2, 3) / 2;
  },
  Ot = (al, am, ap) => al + (am - al) * ap,
  Ht = (al, am, ap) => [Ot(al[0], am[0], ap), Ot(al[1], am[1], ap), Ot(al[2], am[2], ap)],
  lt = { fade: 1.3, dolly: 3.4, hero: 0.5, title: 1.7 },
  To = 1.25,
  Co = 1.1,
  Ue = 0.15,
  Y = class {
    constructor(al, am = "") {
      ((this.q = al),
        (this.t = 0),
        (this.introAt = null),
        (this.phase = 0),
        (this.phaseTo = 0),
        (this.burst = 0),
        (this.pointer = { x: 0, y: 0, tx: 0, ty: 0, active: !1 }),
        (this.favorite = D.includes(am) ? am : ""),
        (this.heroes = D.map((ap, aq) => ({ key: ap, delay: aq * Ue, enter: 0 }))),
        (this.titles = D.map((ap, aq) => ({ key: ap, delay: aq * Ue, enter: 0 }))),
        (this.ready = new Set()),
        (this.sway = !1));
    }
    ["start"]() {
      if (
        this.introAt === null &&
        ((this.introAt = this.q.animate ? this.t : this.t - 10), !this.q.animate)
      ) {
        for (let al of [...this.heroes, ...this.titles]) al.enter = 1;
      }
    }
    get ["intro"]() {
      return this.introAt === null ? 0 : this.t - this.introAt;
    }
    ["setPointer"](al, am) {
      ((this.pointer.tx = Math.max(-1, Math.min(1, al))),
        (this.pointer.ty = Math.max(-1, Math.min(1, am))),
        (this.pointer.active = !0));
    }
    ["update"](al) {
      this.t += al;
      let am = this.pointer,
        ap = 1 - Math.exp(-al * 2.2),
        aq = am.active || !this.sway ? 0 : 1,
        ar = am.tx + aq * 0.35 * Math.sin(this.t * 0.11),
        as = am.ty + aq * 0.2 * Math.sin(this.t * 0.083 + 1.3);
      ((am.x += (ar - am.x) * ap),
        (am.y += (as - am.y) * ap),
        (this.phase += (this.phaseTo - this.phase) * (1 - Math.exp(-al * 1.1))),
        (this.burst *= Math.exp(-al * 1.8)));
      let au = this.intro,
        av = this.introAt !== null;
      for (let aw of [this.heroes, this.titles]) {
        let ax = aw === this.titles,
          ay = ax ? lt.title : lt.hero;
        for (let az of aw)
          av &&
            this.ready.has(az.key) &&
            au >= ay + az.delay &&
            (az.enter = Math.min(1, az.enter + al / (ax ? Co : To)));
      }
    }
    get ["busy"]() {
      let al = this.pointer,
        am = (ap) => this.ready.has(ap.key) && ap.enter < 1;
      return (
        this.intro < lt.dolly + 0.2 ||
        Math.abs(this.phaseTo - this.phase) > 0.002 ||
        this.burst > 0.01 ||
        this.heroes.some(am) ||
        this.titles.some(am) ||
        Math.abs(al.tx - al.x) > 0.002 ||
        Math.abs(al.ty - al.y) > 0.002
      );
    }
    ["camera"]() {
      let al = this.intro,
        am = Mo(this.phase),
        ap = It(al / lt.dolly);
      return {
        zoom: 1 + 0.12 * (1 - ap) + 0.045 * am + 0.03 * this.burst,
        tilt: -0.07 * (1 - ap) + 0.025 * am,
        fade: this.introAt === null ? 1 : 1 - It(al / lt.fade),
        phase: am,
      };
    }
    static ["look"](al, am) {
      let ap = am ? zt(al.enter) : It(al.enter);
      return {
        alpha: am ? Math.min(1, al.enter * 3) : ap,
        blur: (1 - ap) * (am ? 0 : 4.5),
        dx: am ? 0 : -(1 - ap) * 0.09,
        scale: am ? 1 : 1.035 - 0.035 * ap,
        reveal: am ? ap : 1,
      };
    }
  };
function Ro(al, am = {}, ap = "") {
  if (al.hidden)
    return D.map((ay) => {
      let az = { x: al.x, y: al.y + al.h, w: 0, h: 0 };
      return {
        key: ay,
        ...az,
        title: null,
        glow: { ...az },
        layer: ut[ay],
        depth: Ge[ay],
        favorite: !1,
      };
    });
  let aq = al.portrait ? ze.tall : ze.wide,
    ar = D.map((ay) => {
      let az = yo[ay] * (ay === ap ? bo : 1),
        aA = (am.heroes && am.heroes[ay]) || wo[ay];
      return { key: ay, h: az, w: az * aA, aspect: aA };
    }),
    as = Array.isArray(al.zones) && al.zones.length === 2,
    au = as ? al.zones : [al],
    av = (as ? [ar.slice(0, 2), ar.slice(2)] : [ar]).map((ay, az) => {
      let aA = [ay[0].w / 2];
      for (let aD = 1; aD < ay.length; aD++)
        aA.push(aA[aD - 1] + ((ay[aD - 1].w + ay[aD].w) / 2) * (1 - aq));
      let aB = aA[aA.length - 1] + ay[ay.length - 1].w / 2,
        aC = Math.max(...ay.map((aE) => aE.h + We[aE.key]));
      return { g: ay, centers: aA, total: aB, fit: Math.min(au[az].h / aC, au[az].w / aB) };
    }),
    aw = Math.max(1, Math.min(...av.map((ay) => ay.fit))),
    ax = [];
  if (
    (av.forEach((ay, az) => {
      let aA = au[az],
        aB = aA.x + (aA.w - ay.total * aw) / 2,
        aC = aA.y + aA.h;
      ay.g.forEach((aD, aE) => {
        let aF = aD.h * aw,
          aG = aD.w * aw,
          aH = aB + ay.centers[aE] * aw - aG / 2,
          aI = aC - We[aD.key] * aw - aF,
          aJ = (am.titles && am.titles[aD.key]) || 3.4,
          aK = Math.min(aG * (1 - aq) * 0.95, 320),
          aL = { x: aH + aG / 2 - aK / 2, y: aI + aF - aK / aJ - aF * 0.01, w: aK, h: aK / aJ },
          aM = { x: aH + aG / 2 - aF * 0.62, y: aI + aF - aF * 1.02, w: aF * 1.24, h: aF };
        ax.push({
          key: aD.key,
          x: aH,
          y: aI,
          w: aG,
          h: aF,
          title: aL,
          glow: aM,
          layer: ut[aD.key],
          depth: Ge[aD.key],
          favorite: aD.key === ap,
        });
      });
    }),
    ax.some((ay) => ay.title.w < ko))
  ) {
    for (let ay of ax) ay.title = null;
  }
  return ax;
}
function Ut(al, am, ap, aq, ar) {
  let as = al.w,
    au = al.h,
    av = !!am.portrait,
    aw = 1.1,
    ax = ap.bg || 1.22,
    ay = as * aw,
    az = ay / ax;
  (az < au * aw && ((az = au * aw), (ay = az * ax)), (ay *= aq.zoom), (az *= aq.zoom));
  let aA = (av ? 0.5 : 0.47) + aq.tilt,
    aB = av ? 0.5 : 0.5 + 0.02 * aq.phase,
    aC = as / 2 - aB * ay - ar.x * as * 0.008,
    aD = au / 2 - aA * az + ar.y * au * 0.006;
  ((aC = Math.min(0, Math.max(as - ay, aC))), (aD = Math.min(0, Math.max(au - az, aD))));
  let aE = { x: aC, y: aD, w: ay, h: az },
    aF = Ro(am, ap, ap.favorite || ""),
    aG = Math.min(...aF.map((aN) => aN.x)),
    aH = Math.max(...aF.map((aN) => aN.x + aN.w)),
    aI = Math.min(...aF.map((aN) => aN.y)),
    aJ = Math.max(...aF.map((aN) => aN.y + aN.h)),
    aK = { x: aG, y: aI, w: aH - aG, h: aJ - aI },
    aL = as * 1.35,
    aM = av
      ? { x: -as * 0.18 - ar.x * as * 0.03, y: am.y + am.h - aL * 0.22, w: aL, h: aL * 0.427 }
      : {
          x: -as * 0.15 - ar.x * as * 0.03,
          y: au - aL * 0.19 + ar.y * au * 0.01,
          w: aL,
          h: aL * 0.427,
        };
  return { bg: aE, heroes: aF, group: aK, cloud: aM, portrait: av };
}
function qe(al, am, ap) {
  return { x: ap.x * al.w * 0.012 * am.depth, y: -ap.y * al.h * 0.008 * am.depth };
}
function qt(al, am, ap, aq) {
  let ar = {},
    as = {};
  for (let [au, av] of am) ar[au] = av.aspect;
  for (let [aw, ax] of ap) as[aw] = ax.aspect;
  return { bg: al, heroes: ar, titles: as, favorite: aq };
}
var X = "";
function Eo(al, am, ap, aq) {
  let ar = X && ap.includes(X) ? [X, ...ap.filter((as) => as !== X)] : ap;
  return new Promise((as, au) => {
    let av = 0,
      aw = () => {
        if (av >= ar.length) {
          au(new Error("không nạp được " + am));
          return;
        }
        let ax = ar[av++],
          ay = new Image();
        ((ay.crossOrigin = "anonymous"),
          (ay.decoding = "async"),
          aq && (ay.fetchPriority = aq),
          (ay.onload = () => {
            !X && ax !== "jpg" && (X = ax);
            let az = () => as(ay);
            typeof ay.decode == "function" ? ay.decode().then(az, az) : az();
          }),
          (ay.onerror = aw),
          (ay.src = Lo(am + "." + ax)));
      };
    aw();
  });
}
var Vt = class {
    constructor(al, am) {
      ((this.doc = al), (this.q = am), (this.cache = new Map()));
    }
    ["get"](al, am = ["avif", "webp"], ap = "") {
      if (!this.cache.has(al)) {
        let aq = Eo(this.doc, al, am, ap);
        (aq.catch(() => {}), this.cache.set(al, aq));
      }
      return this.cache.get(al);
    }
    ["bg"](al) {
      let am = nt.bg;
      return this.get(al ? am.mobile : am.pc, am.formats, "high");
    }
    ["hero"](al, am) {
      return this.get(nt.hero(al, this.q.small), void 0, am);
    }
    ["title"](al, am) {
      return this.get(nt.title(al), void 0, am);
    }
  },
  _o =
    "\nuniform vec4 uRect;\nuniform vec2 uView;\nvarying vec2 vUv;\nvarying vec2 vScr;\nvoid main() {\nvUv = uv;\nvec2 p = vec2(uRect.x + uv.x * uRect.z, uRect.y + (1.0 - uv.y) * uRect.w);\nvScr = vec2(p.x / uView.x, 1.0 - p.y / uView.y);\ngl_Position = vec4(vScr * 2.0 - 1.0, 0.0, 1.0);\n}",
  Po =
    "\nprecision highp float;\nuniform sampler2D uMap;\nuniform sampler2D uNoise;\nuniform vec2 uPointer, uSun, uAspect;\nuniform float uTime, uPhase, uPar, uRays, uBurst;\nuniform vec3 uSunColor;\nvarying vec2 vUv;\nvarying vec2 vScr;\nvoid main() {\nvec2 uv = vUv;\nfloat lumB = dot(texture2D(uMap, uv, 6.0).rgb, vec3(0.3, 0.59, 0.11));\nfloat side = pow(abs(uv.x - 0.5) * 2.0, 2.0);\nfloat depth = clamp(0.5 * (1.0 - uv.y) + 0.3 * side + 1.1 * (0.76 - lumB), 0.0, 1.0);\nuv += uPointer * (depth - 0.35) * uPar;\nvec3 c = texture2D(uMap, uv, 0.35 + depth * 0.8).rgb;\nfloat l = dot(c, vec3(0.299, 0.587, 0.114));\nc = mix(vec3(l), c, 1.1);\nc = (c - 0.5) * 1.18 + 0.43;\nvec3 shade = mix(vec3(0.84, 0.94, 1.0), vec3(0.9, 0.82, 0.95), uPhase);\nvec3 light = mix(vec3(1.07, 1.0, 0.86), vec3(1.12, 0.9, 0.74), uPhase);\nc *= mix(shade, light, smoothstep(0.15, 0.85, l));\nc *= 0.95 - 0.1 * uPhase;\nvec2 d = (vScr - uSun) * uAspect;\nfloat r = length(d);\nfloat far = 1.0 - depth * 0.7;\nc += uSunColor * (0.1 * exp(-r * 3.0) + 0.09 * exp(-r * 10.0)) * far * (1.0 + uBurst * 2.5);\nfloat ang = atan(d.y, d.x) / 6.2832 * 7.0;\nfloat ray = texture2D(uNoise, vec2(ang, uTime * 0.012)).r * texture2D(uNoise, vec2(ang * 1.7 + 0.3, -uTime * 0.008)).g;\nc += uSunColor * smoothstep(0.2, 0.55, ray) * exp(-r * 2.2) * far * uRays * 0.13;\ngl_FragColor = vec4(c, 1.0);\n}",
  Fo =
    "\nprecision highp float;\nuniform sampler2D uNoise;\nuniform float uTime, uAlpha, uSpeed, uSeed;\nuniform vec3 uColor;\nvarying vec2 vUv;\nvoid main() {\nvec2 p = vec2(vUv.x * 1.6 + uTime * uSpeed + uSeed, vUv.y * 0.55 + uSeed * 0.37);\nfloat n = texture2D(uNoise, p).r * 0.62 + texture2D(uNoise, p * 2.1 + vec2(uTime * uSpeed * 1.6, uSeed)).g * 0.38;\nfloat edge = smoothstep(0.0, 0.45, vUv.y) * smoothstep(1.0, 0.5, vUv.y) * smoothstep(0.0, 0.1, vUv.x) * smoothstep(1.0, 0.9, vUv.x);\nfloat a = smoothstep(0.32, 0.78, n) * edge * uAlpha;\ngl_FragColor = vec4(uColor * a, a);\n}",
  Do =
    "\nprecision highp float;\nuniform vec3 uColor;\nuniform float uPower;\nvarying vec2 vUv;\nvoid main() {\nvec2 q = (vUv - vec2(0.5, 0.55)) * vec2(2.0, 2.2);\nfloat d = dot(q, q);\nfloat a = (exp(-d * 2.4) * 0.8 + exp(-d * 9.0) * 0.4) * uPower;\ngl_FragColor = vec4(uColor * a, 0.0);\n}",
  No =
    "\nprecision highp float;\nuniform sampler2D uMap;\nuniform float uAlpha, uBlur, uBreath;\nuniform vec2 uTexel, uLight;\nuniform vec3 uRim;\nvarying vec2 vUv;\nvoid main() {\nvec4 c = texture2D(uMap, vUv, uBlur);\nif (c.a < 0.003) { discard; }\nfloat aL = texture2D(uMap, vUv + uLight * uTexel * 3.5, uBlur).a;\nfloat rim = smoothstep(0.15, 0.9, c.a - aL) * c.a;\nvec3 col = c.rgb;\nfloat l = dot(col, vec3(0.299, 0.587, 0.114));\ncol = mix(col, col * vec3(1.03, 0.99, 0.93), 0.7);\ncol = (col - 0.5 * c.a) * 1.04 + 0.5 * c.a;\ncol += uRim * rim * 0.32;\ncol *= mix(0.86, 1.04, smoothstep(0.0, 0.7, vUv.y));\ngl_FragColor = vec4(col, c.a) * uAlpha;\n}",
  Bo =
    "\nprecision highp float;\nuniform sampler2D uMap;\nuniform float uAlpha, uReveal, uTime;\nvarying vec2 vUv;\nvoid main() {\nvec4 c = texture2D(uMap, vUv);\nfloat x = vUv.x + (vUv.y - 0.5) * 0.12;\nfloat m = smoothstep(uReveal * 1.25 + 0.02, uReveal * 1.25 - 0.16, x);\nfloat g = smoothstep(0.08, 0.0, abs(x - fract(uTime * 0.12) * 3.0 + 1.0));\nvec3 col = c.rgb + vec3(1.0, 0.9, 0.6) * g * 0.35 * c.a;\ngl_FragColor = vec4(col, c.a) * m * uAlpha;\n}",
  Io =
    "\nprecision highp float;\nuniform sampler2D uMap;\nuniform float uAlpha, uTime;\nuniform vec3 uTint;\nvarying vec2 vUv;\nvoid main() {\nvec2 uv = vUv + vec2(sin(uTime * 0.05) * 0.03, sin(uTime * 0.07 + 1.0) * 0.01);\nvec4 c = texture2D(uMap, uv);\nfloat edge = smoothstep(0.0, 0.08, uv.x) * smoothstep(1.0, 0.92, uv.x);\ngl_FragColor = vec4(c.rgb * uTint, c.a) * uAlpha * edge;\n}",
  Oo =
    "\nprecision highp float;\nuniform vec2 uAspect;\nuniform float uVignette, uFade, uFlash;\nvarying vec2 vUv;\nvoid main() {\nvec2 q = (vUv - 0.5) * vec2(uAspect.x / max(uAspect.x, uAspect.y), uAspect.y / max(uAspect.x, uAspect.y)) * 2.0;\nfloat v = smoothstep(0.55, 1.45, length(q)) * uVignette;\nfloat a = clamp(1.0 - (1.0 - v) * (1.0 - uFade), 0.0, 1.0);\nvec3 dark = vec3(0.13, 0.07, 0.04);\nfloat f = uFlash;\ngl_FragColor = vec4(dark * a * (1.0 - f) + vec3(1.0, 0.94, 0.82) * f, 1.0 - (1.0 - a) * (1.0 - f));\n}",
  Ho =
    "\nattribute vec4 aSeed;\nuniform vec2 uView, uPointer;\nuniform float uTime, uPR, uScale, uRise, uFade;\nvarying float vRot, vFlip, vAlpha, vSoft;\nvoid main() {\nfloat z = aSeed.x;\nfloat pad = 80.0 * uScale;\nfloat W = uView.x + pad * 2.0;\nfloat H = uView.y + pad * 2.0;\nfloat t = uTime + aSeed.w * 97.0;\nfloat fall = mix(16.0, 62.0, z) * uScale;\nfloat wind = mix(10.0, 44.0, z) * uScale * (1.0 - uRise);\nfloat x = mod(aSeed.y * W + t * wind + sin(t * (0.5 + aSeed.z) + aSeed.w * 6.0) * 28.0 * uScale, W) - pad;\nfloat y = mod(aSeed.z * H + t * fall, H) - pad;\ny = mix(y, uView.y - y, uRise);\nx += uPointer.x * mix(6.0, 46.0, z * z) * uScale;\ny -= uPointer.y * mix(3.0, 24.0, z * z) * uScale;\ngl_Position = vec4(x / uView.x * 2.0 - 1.0, 1.0 - y / uView.y * 2.0, 0.0, 1.0);\nfloat size = mix(6.0, 22.0, z * z) * uScale;\nvSoft = mix(0.1, 0.03, z);\nif (z > 0.94) { size *= 2.4; vSoft = 0.32; }\ngl_PointSize = size * uPR;\nvRot = t * (0.7 + aSeed.z * 1.4) + aSeed.w * 6.28;\nvFlip = cos(t * (1.1 + aSeed.y) + aSeed.z * 6.0);\nvAlpha = mix(0.5, 0.95, z) * uFade * (0.75 + 0.25 * sin(t * 2.3 + aSeed.y * 9.0));\n}",
  Vo =
    "\nprecision highp float;\nvarying float vRot, vFlip, vAlpha, vSoft;\nvoid main() {\nvec2 p = gl_PointCoord - 0.5;\nfloat cs = cos(vRot), sn = sin(vRot);\np = mat2(cs, -sn, sn, cs) * p;\np.x /= max(0.22, abs(vFlip));\nvec2 q = p * vec2(2.5, 1.55);\nfloat d = length(q + vec2(0.0, 0.08));\nfloat notch = smoothstep(0.07, 0.0, abs(p.x)) * smoothstep(0.18, 0.34, p.y);\nfloat a = smoothstep(0.5, 0.5 - vSoft - 0.04, d) * (1.0 - notch) * vAlpha;\nif (a < 0.004) { discard; }\nvec3 col = mix(vec3(0.98, 0.66, 0.76), vec3(1.0, 0.93, 0.95), smoothstep(0.45, 0.0, d));\ncol *= 0.88 + 0.12 * abs(vFlip);\ngl_FragColor = vec4(col * a, a);\n}",
  Wo =
    "\nprecision highp float;\nuniform vec3 uColor;\nvarying float vRot, vFlip, vAlpha, vSoft;\nvoid main() {\nfloat d = length(gl_PointCoord - 0.5) * 2.0;\nfloat a = (smoothstep(1.0, 0.0, d) * 0.5 + smoothstep(0.35, 0.0, d) * 0.7) * vAlpha;\ngl_FragColor = vec4(uColor * a, 0.0);\n}";
function $e(al) {
  let am = al >>> 0 || 1;
  return () => (
    (am ^= am << 13),
    (am ^= am >>> 17),
    (am ^= am << 5),
    ((am >>> 0) % 100000) / 100000
  );
}
function Go(al = 128) {
  let am = new Uint8Array(al * al * 4),
    ap = (as) => {
      let au = $e(as),
        av = [4, 8, 16, 32].map((ax) => ({ n: ax, v: Array.from({ length: ax * ax }, au) })),
        aw = new Float32Array(al * al);
      for (let ax = 0; ax < al; ax++)
        for (let ay = 0; ay < al; ay++) {
          let az = 0,
            aA = 0.5,
            aB = 0;
          for (let aC of av) {
            let aD = (ay / al) * aC.n,
              aE = (ax / al) * aC.n,
              aF = Math.floor(aD),
              aG = Math.floor(aE),
              aH = aD - aF,
              aI = aE - aG,
              aJ = aH * aH * (3 - 2 * aH),
              aK = aI * aI * (3 - 2 * aI),
              aL = (aO, aP) => aC.v[(aP % aC.n) * aC.n + (aO % aC.n)],
              aM = aL(aF, aG) + (aL(aF + 1, aG) - aL(aF, aG)) * aJ,
              aN = aL(aF, aG + 1) + (aL(aF + 1, aG + 1) - aL(aF, aG + 1)) * aJ;
            ((az += aA * (aM + (aN - aM) * aK)), (aB += aA), (aA *= 0.5));
          }
          aw[ax * al + ay] = az / aB;
        }
      return aw;
    },
    aq = ap(7),
    ar = ap(29);
  for (let as = 0; as < al * al; as++)
    ((am[as * 4] = Math.round(aq[as] * 255)),
      (am[as * 4 + 1] = Math.round(ar[as] * 255)),
      (am[as * 4 + 3] = 255));
  return { data: am, size: al };
}
var Wt = class {
    constructor(al, am, ap, aq, ar) {
      ((this.T = al),
        (this.q = ap),
        (this.dir = aq),
        (this.art = ar),
        (this.view = { w: 1, h: 1 }),
        (this.box = null),
        (this.disposables = []),
        (this.heroTex = new Map()),
        (this.titleTex = new Map()),
        (this.frames = 0),
        (this.renderer = new al.WebGLRenderer({
          canvas: am,
          antialias: !1,
          alpha: !1,
          depth: !1,
          stencil: !1,
          powerPreference: "high-performance",
        })),
        "outputColorSpace" in this.renderer &&
          al.LinearSRGBColorSpace &&
          (this.renderer.outputColorSpace = al.LinearSRGBColorSpace),
        this.renderer.setPixelRatio(ap.pixelRatio),
        this.renderer.setClearColor(new al.Color(2759184), 1),
        (this.scene = new al.Scene()),
        (this.camera = new al.OrthographicCamera(-1, 1, 1, -1, 0, 1)),
        this.build());
    }
    ["track"](al) {
      return (this.disposables.push(al), al);
    }
    ["texture"](al, am) {
      let ap = this.T,
        aq = this.track(new ap.Texture(al));
      return (
        (aq.premultiplyAlpha = !!am),
        (aq.generateMipmaps = !0),
        (aq.minFilter = ap.LinearMipmapLinearFilter),
        (aq.magFilter = ap.LinearFilter),
        (aq.anisotropy = Math.min(4, this.renderer.capabilities.getMaxAnisotropy())),
        (aq.needsUpdate = !0),
        this.renderer.initTexture(aq),
        aq
      );
    }
    ["rect"](al, am, ap, aq = {}) {
      let ar = this.T,
        as = { uRect: { value: new ar.Vector4(0, 0, 1, 1) }, uView: this.viewU, ...am },
        au = this.track(
          new ar.ShaderMaterial({
            vertexShader: _o,
            fragmentShader: al,
            uniforms: as,
            transparent: aq.opaque !== !0,
            depthTest: !1,
            depthWrite: !1,
            blending: aq.additive ? ar.AdditiveBlending : ar.NormalBlending,
            premultipliedAlpha: !0,
          }),
        ),
        av = new ar.Mesh(this.geo, au);
      return (
        (av.frustumCulled = !1),
        (av.renderOrder = ap),
        this.scene.add(av),
        { mesh: av, u: as }
      );
    }
    ["build"]() {
      let al = this.T,
        am = this.q;
      ((this.geo = this.track(new al.PlaneGeometry(1, 1))),
        (this.viewU = { value: new al.Vector2(1, 1) }));
      let ap = Go(128),
        aq = this.track(new al.DataTexture(ap.data, ap.size, ap.size, al.RGBAFormat));
      ((aq.wrapS = al.RepeatWrapping),
        (aq.wrapT = al.RepeatWrapping),
        (aq.magFilter = al.LinearFilter),
        (aq.minFilter = al.LinearMipmapLinearFilter),
        (aq.generateMipmaps = !0),
        (aq.needsUpdate = !0),
        (this.noise = aq));
      let ar = this.texture(this.art.bg, !1);
      ((this.bgAspect = this.art.bg.naturalWidth / this.art.bg.naturalHeight),
        (this.bg = this.rect(
          Po,
          {
            uMap: { value: ar },
            uNoise: { value: aq },
            uPointer: { value: new al.Vector2() },
            uSun: { value: new al.Vector2(0.6, 0.8) },
            uAspect: { value: new al.Vector2(1, 1) },
            uTime: { value: 0 },
            uPhase: { value: 0 },
            uPar: { value: 0.022 },
            uRays: { value: am.rays ? 1 : 0 },
            uBurst: { value: 0 },
            uSunColor: { value: new al.Vector3(1, 0.86, 0.62) },
          },
          0,
          { opaque: !0 },
        )),
        (this.mists = []));
      let as = [
        { order: 1, alpha: 0.42, speed: 0.006, seed: 1.3, far: !0 },
        { order: 5, alpha: 0.5, speed: 0.011, seed: 4.1, far: !1 },
      ];
      for (let au of as.slice(0, am.mist)) {
        let av = this.rect(
          Fo,
          {
            uNoise: { value: aq },
            uTime: { value: 0 },
            uAlpha: { value: au.alpha },
            uSpeed: { value: au.speed },
            uSeed: { value: au.seed },
            uColor: { value: new al.Vector3(1, 0.95, 0.86) },
          },
          au.order,
        );
        ((av.def = au), this.mists.push(av));
      }
      ((this.glowSlots = D.map((aw) =>
        this.rect(
          Do,
          { uColor: { value: new al.Vector3(1, 0.7, 0.4) }, uPower: { value: 0.5 } },
          2 + 0.01 * ut[aw],
          { additive: !0 },
        ),
      )),
        (this.heroSlots = D.map((aw, ax) =>
          this.rect(
            No,
            {
              uMap: { value: null },
              uAlpha: { value: 0 },
              uBlur: { value: 0 },
              uBreath: { value: 0 },
              uTexel: { value: new al.Vector2(0.001, 0.001) },
              uLight: { value: new al.Vector2(0.7, 0.7) },
              uRim: { value: new al.Vector3(1, 0.8, 0.5) },
            },
            3 + ut[aw] * 0.2 + ax * 0.01,
          ),
        )),
        (this.titleSlots = D.map((aw, ax) =>
          this.rect(
            Bo,
            {
              uMap: { value: null },
              uAlpha: { value: 0 },
              uReveal: { value: 0 },
              uTime: { value: 0 },
            },
            4 + ax * 0.01,
          ),
        )),
        (this.cloud = null),
        am.cloud &&
          this.art.cloud &&
          (this.cloud = this.rect(
            Io,
            {
              uMap: { value: this.texture(this.art.cloud, !0) },
              uAlpha: { value: 0.5 },
              uTime: { value: 0 },
              uTint: { value: new al.Vector3(1, 0.97, 0.9) },
            },
            6,
          )),
        (this.petals = this.particles(am.petals, Vo, !1, 11)),
        (this.motes = this.particles(am.motes, Wo, !0, 23, {
          uColor: { value: new al.Vector3(1, 0.8, 0.42) },
        })),
        (this.shade = this.rect(
          Oo,
          {
            uAspect: { value: new al.Vector2(1, 1) },
            uVignette: { value: 0.42 },
            uFade: { value: 1 },
            uFlash: { value: 0 },
          },
          9,
        )),
        this.shade.u.uRect.value.set(0, 0, 1, 1));
      for (let aw of [...this.glowSlots, ...this.heroSlots, ...this.titleSlots])
        aw.mesh.visible = !1;
    }
    ["particles"](al, am, ap, aq, ar = {}) {
      if (!al) return null;
      let as = this.T,
        au = $e(aq * 131 + al),
        av = this.track(new as.BufferGeometry());
      av.setAttribute("position", new as.BufferAttribute(new Float32Array(al * 3), 3));
      let aw = new Float32Array(al * 4);
      for (let aA = 0; aA < al; aA++) aw.set([au(), au(), au(), au()], aA * 4);
      av.setAttribute("aSeed", new as.BufferAttribute(aw, 4));
      let ax = {
          uView: this.viewU,
          uPointer: { value: new as.Vector2() },
          uTime: { value: 0 },
          uPR: { value: 1 },
          uScale: { value: 1 },
          uRise: { value: ap ? 1 : 0 },
          uFade: { value: 1 },
          ...ar,
        },
        ay = this.track(
          new as.ShaderMaterial({
            vertexShader: Ho,
            fragmentShader: am,
            uniforms: ax,
            transparent: !0,
            depthTest: !1,
            depthWrite: !1,
            blending: ap ? as.AdditiveBlending : as.NormalBlending,
            premultipliedAlpha: !0,
          }),
        ),
        az = new as.Points(av, ay);
      return (
        (az.frustumCulled = !1),
        (az.renderOrder = ap ? 7.5 : 7),
        this.scene.add(az),
        { pts: az, u: ax, clock: 0 }
      );
    }
    ["setBg"](al) {
      let am = this.bg.u.uMap.value;
      ((this.bg.u.uMap.value = this.texture(al, !1)),
        (this.bgAspect = al.naturalWidth / al.naturalHeight),
        am && am.dispose());
    }
    ["addHero"](al, am) {
      this.heroTex.has(al) ||
        this.heroTex.set(al, {
          tex: this.texture(am, !0),
          aspect: am.naturalWidth / am.naturalHeight,
          w: am.naturalWidth,
          h: am.naturalHeight,
        });
    }
    ["addTitle"](al, am) {
      this.titleTex.has(al) ||
        this.titleTex.set(al, {
          tex: this.texture(am, !0),
          aspect: am.naturalWidth / am.naturalHeight,
        });
    }
    ["resize"](al, am, ap) {
      ((this.view = { w: Math.max(1, al), h: Math.max(1, am) }),
        (this.box = ap),
        this.renderer.setSize(this.view.w, this.view.h, !1),
        this.viewU.value.set(this.view.w, this.view.h),
        this.shade.u.uAspect.value.set(this.view.w, this.view.h),
        this.bg.u.uAspect.value.set(this.view.w / this.view.h, 1));
      let aq = this.renderer.getPixelRatio();
      for (let ar of [this.petals, this.motes])
        ar &&
          ((ar.u.uPR.value = aq),
          (ar.u.uScale.value = Math.max(
            0.7,
            Math.min(1.6, Math.min(this.view.w, this.view.h * 1.4) / 900),
          )));
    }
    ["frame"](al) {
      let am = this.dir;
      am.update(al);
      let ap = am.t,
        aq = am.camera(),
        ar = this.box || { x: 0, y: 0, w: this.view.w * 0.6, h: this.view.h },
        as = Ut(
          this.view,
          ar,
          qt(this.bgAspect, this.heroTex, this.titleTex, am.favorite),
          aq,
          am.pointer,
        ),
        au = (az, aA) => az.u.uRect.value.set(aA.x, aA.y, aA.w, aA.h),
        av = aq.phase;
      au(this.bg, as.bg);
      let aw = this.bg.u;
      (aw.uPointer.value.set(am.pointer.x, am.pointer.y),
        (aw.uTime.value = ap),
        (aw.uPhase.value = av),
        (aw.uBurst.value = am.burst),
        aw.uSun.value.set(
          as.portrait ? 0.62 : 0.66 - 0.06 * av,
          as.portrait ? 0.86 : 0.84 - 0.1 * av,
        ),
        aw.uSunColor.value.set(...Ht([1, 0.86, 0.62], [1, 0.62, 0.4], av)));
      let ax = Ht([1, 0.95, 0.86], [1, 0.84, 0.76], av);
      for (let az of this.mists) {
        let aA = az.def.far,
          aB = this.view.w,
          aC = this.view.h,
          aD = aA
            ? {
                x: -aB * 0.2 - am.pointer.x * aB * 0.01,
                y: aC * (as.portrait ? 0.22 : 0.36),
                w: aB * 1.4,
                h: aC * 0.42,
              }
            : {
                x: -aB * 0.2 - am.pointer.x * aB * 0.025,
                y: as.group.y + as.group.h * 0.72,
                w: aB * 1.4,
                h: Math.max(aC * 0.34, as.group.h * 0.4),
              };
        (au(az, aD), (az.u.uTime.value = ap), az.u.uColor.value.set(...ax));
      }
      (as.heroes.forEach((aE, aF) => {
        let aG = am.heroes[aF],
          aH = this.heroTex.get(aE.key),
          aI = this.heroSlots[aF],
          aJ = this.glowSlots[aF],
          aK = this.titleTex.get(aE.key),
          aL = this.titleSlots[aF],
          aM = !!(aH && aG.enter > 0);
        if (((aI.mesh.visible = aM), (aJ.mesh.visible = aM), (aL.mesh.visible = !1), !aM)) return;
        let aN = Y.look(aG, !1),
          aO = qe(this.view, aE, am.pointer),
          aP = aE.h * aN.scale,
          aQ = aE.w * aN.scale,
          aR = aE.x + aE.w / 2 + aO.x + aN.dx * aQ,
          aS = Math.sin(ap * 1.25 + aF) * 0.004,
          aT = aE.y + aE.h + aO.y - aP * (1 + aS) + Math.sin(ap * 0.7 + aF) * aP * 0.004;
        (aI.u.uRect.value.set(aR - aQ / 2, aT, aQ, aP * (1 + aS)),
          (aI.u.uMap.value = aH.tex),
          (aI.u.uAlpha.value = aN.alpha),
          (aI.u.uBlur.value = aN.blur),
          aI.u.uTexel.value.set(1 / aH.w, 1 / aH.h),
          aI.u.uLight.value.set(as.portrait ? 0.4 : 0.75, 0.8));
        let aU = So[aE.key];
        if (
          (aI.u.uRim.value
            .set(aU.rim[0], aU.rim[1], aU.rim[2])
            .multiplyScalar(aE.favorite ? xo : 1),
          aJ.u.uRect.value.set(aE.glow.x + aO.x, aE.glow.y + aO.y, aE.glow.w, aE.glow.h),
          aJ.u.uColor.value.set(...aU.glow),
          (aJ.u.uPower.value =
            aN.alpha *
            (0.22 + 0.05 * Math.sin(ap * 1.1 + aF) + 0.2 * am.burst) *
            (aE.favorite ? 1.3 : 1)),
          aK && aE.title && am.titles[aF].enter > 0)
        ) {
          let aV = Y.look(am.titles[aF], !0),
            aW = aE.title.w / aK.aspect;
          ((aL.mesh.visible = !0),
            aL.u.uRect.value.set(
              aE.title.x + aO.x,
              aE.title.y + aE.title.h - aW + aO.y,
              aE.title.w,
              aW,
            ),
            (aL.u.uMap.value = aK.tex),
            (aL.u.uAlpha.value = aV.alpha),
            (aL.u.uReveal.value = aV.reveal),
            (aL.u.uTime.value = ap));
        }
      }),
        this.cloud &&
          (au(this.cloud, as.cloud),
          (this.cloud.u.uTime.value = ap),
          (this.cloud.u.uAlpha.value = (as.portrait ? 0.32 : 0.5) * (1 - aq.fade)),
          this.cloud.u.uTint.value.set(...Ht([1, 0.97, 0.9], [1, 0.86, 0.78], av))));
      for (let aE of [this.petals, this.motes])
        aE &&
          ((aE.clock += al * (1 + 2.6 * am.burst)),
          (aE.u.uTime.value = aE.clock),
          aE.u.uPointer.value.set(am.pointer.x, am.pointer.y),
          (aE.u.uFade.value = 1 - aq.fade));
      let ay = this.shade.u;
      ((ay.uFade.value = aq.fade),
        (ay.uFlash.value = Math.min(0.55, am.burst * 0.6)),
        (ay.uVignette.value = 0.4 + 0.12 * av),
        this.shade.u.uRect.value.set(0, 0, this.view.w, this.view.h),
        this.renderer.render(this.scene, this.camera),
        this.frames++);
    }
    ["dispose"]() {
      for (let al of this.disposables) al && typeof al.dispose == "function" && al.dispose();
      ((this.disposables = []),
        this.renderer.dispose(),
        typeof this.renderer.forceContextLoss == "function" && this.renderer.forceContextLoss());
    }
  },
  Gt = class {
    constructor(al, am) {
      ((this.doc = al),
        (this.root = al.createElement("div")),
        (this.root.className = "pt-still"),
        this.root.setAttribute("aria-hidden", "true"));
      let ap = (aq, ar) => {
        let as = al.createElement(aq);
        return ((as.className = ar), this.root.appendChild(as), as);
      };
      ((this.bg = ap("img", "pt-still-bg")),
        (this.glows = D.map(() => ap("div", "pt-still-glow"))),
        (this.heroes = D.map((aq) => {
          let ar = ap("img", "pt-still-hero");
          return ((ar.dataset.sect = aq), (ar.style.zIndex = String(1 + ut[aq])), ar);
        })),
        (this.titles = D.map((aq) => {
          let ar = ap("img", "pt-still-title");
          return ((ar.dataset.sect = aq), (ar.style.zIndex = "3"), ar);
        })));
      for (let aq of [this.bg, ...this.heroes, ...this.titles])
        ((aq.alt = ""), (aq.draggable = !1), (aq.style.opacity = "0"));
      (am.insertBefore(this.root, am.firstChild),
        (this.heroImg = new Map()),
        (this.titleImg = new Map()),
        (this.bgAspect = 0));
    }
    ["setBg"](al) {
      ((this.bg.src = al.src),
        (this.bgAspect = al.naturalWidth / al.naturalHeight),
        this.root.classList.add("on"));
    }
    ["render"](al, am, ap) {
      if (!this.bgAspect) return;
      let aq = al.camera(),
        ar = Ut(
          am,
          ap,
          qt(this.bgAspect, this.heroImg, this.titleImg, al.favorite),
          aq,
          al.pointer,
        ),
        as = (av, aw, ax = "") => {
          ((av.style.left = aw.x.toFixed(1) + "px"),
            (av.style.top = aw.y.toFixed(1) + "px"),
            (av.style.width = aw.w.toFixed(1) + "px"),
            (av.style.height = aw.h.toFixed(1) + "px"),
            (av.style.transform = ax));
        };
      (as(this.bg, ar.bg), (this.bg.style.opacity = (1 - aq.fade).toFixed(3)));
      let au = aq.phase;
      ((this.bg.style.filter =
        "saturate(1.1) contrast(1.1) sepia(" +
        (0.06 + 0.12 * au).toFixed(3) +
        ") brightness(" +
        (1 - 0.08 * au).toFixed(3) +
        ")"),
        ar.heroes.forEach((av, aw) => {
          let ax = this.heroes[aw],
            ay = this.glows[aw],
            az = al.heroes[aw],
            aA = this.heroImg.get(av.key);
          if (!aA || az.enter <= 0) {
            ((ax.style.opacity = "0"),
              (ay.style.opacity = "0"),
              (this.titles[aw].style.opacity = "0"));
            return;
          }
          ax.dataset.loaded !== av.key && ((ax.src = aA.img.src), (ax.dataset.loaded = av.key));
          let aB = Y.look(az, !1),
            aC = qe(am, av, al.pointer),
            aD = av.h * aB.scale,
            aE = av.w * aB.scale,
            aF = av.x + av.w / 2 + aC.x + aB.dx * aE;
          (as(ax, { x: aF - aE / 2, y: av.y + av.h + aC.y - aD, w: aE, h: aD }),
            (ax.style.opacity = aB.alpha.toFixed(3)),
            (ax.style.filter = aB.blur > 0.05 ? "blur(" + (aB.blur * 1.6).toFixed(1) + "px)" : ""),
            as(ay, { x: av.glow.x + aC.x, y: av.glow.y + aC.y, w: av.glow.w, h: av.glow.h }),
            (ay.style.opacity = (aB.alpha * 0.7 * (av.favorite ? 1.25 : 1)).toFixed(3)));
          let aG = this.titles[aw],
            aH = this.titleImg.get(av.key),
            aI = al.titles[aw];
          if (aH && av.title && aI.enter > 0) {
            aG.dataset.loaded !== av.key && ((aG.src = aH.img.src), (aG.dataset.loaded = av.key));
            let aJ = Y.look(aI, !0),
              aK = av.title.w / aH.aspect;
            (as(aG, {
              x: av.title.x + aC.x,
              y: av.title.y + av.title.h - aK + aC.y,
              w: av.title.w,
              h: aK,
            }),
              (aG.style.opacity = aJ.alpha.toFixed(3)));
            let aL = ((1 - aJ.reveal) * 100).toFixed(1);
            aG.style.clipPath = aJ.reveal < 1 ? "inset(0 " + aL + "% 0 0)" : "";
          } else aG.style.opacity = "0";
        }));
    }
  };
function zo(al) {
  try {
    let am = /[?&]login3d=(high|mid|low|off)(?![\w-])/.exec(al.location.search || "");
    return am ? am[1] : "";
  } catch {
    return "";
  }
}
function Uo(al) {
  try {
    let am = al.createElement("canvas"),
      ap = am.getContext && am.getContext("webgl2");
    if (!ap) return !1;
    let aq = a9(ap),
      ar = ap.getExtension && ap.getExtension("WEBGL_lose_context");
    return (ar && ar.loseContext(), aq ? "soft" : !0);
  } catch {
    return !1;
  }
}
function je(al, am = {}) {
  let ap = am.win || window,
    aq = am.doc || document,
    ar = zo(ap),
    as = ap.navigator || {},
    au = Ao({
      dpr: ap.devicePixelRatio || 1,
      width: ap.innerWidth,
      height: ap.innerHeight,
      touch: (as.maxTouchPoints || 0) > 0,
      cores: as.hardwareConcurrency || 0,
      memGB: as.deviceMemory || 0,
      force: ar,
      reducedMotion: !!(ap.matchMedia && ap.matchMedia("(prefers-reduced-motion: reduce)").matches),
    }),
    av = D.includes(am.party) ? am.party : "",
    aw = new Y(au, av),
    ax = new Vt(aq, au),
    ay = new Gt(aq, al),
    az = aq.createElement("canvas");
  ((az.className = "pt-canvas"), az.setAttribute("aria-hidden", "true"), al.appendChild(az));
  let aA = {
      mode: "loading",
      scene: null,
      raf: 0,
      last: 0,
      slow: 0,
      fps: 0,
      frames: 0,
      step: "login",
      disposed: !1,
      reason: "",
      bg: null,
      cloud: null,
      ready: !1,
      three: null,
      t0: (ap.performance || Date).now(),
    },
    aB = () => ({ w: Math.max(1, ap.innerWidth), h: Math.max(1, ap.innerHeight) }),
    aC = () => {
      let aT = aB(),
        aU = null;
      try {
        aU = am.heroBox ? am.heroBox() : null;
      } catch {
        aU = null;
      }
      return (
        aU ||
        (aT.h > aT.w
          ? { x: 0, y: aT.h * 0.16, w: aT.w, h: aT.h * 0.3, portrait: !0 }
          : { x: 0, y: aT.h * 0.2, w: aT.w * 0.6, h: aT.h * 0.78 })
      );
    },
    aD = aC(),
    aE = (aT, aU = "") => {
      ((aA.mode = aT), (aA.reason = aU), am.onMode && am.onMode(aT, aU));
    },
    aF = (aT, aU = "low") =>
      Promise.all([ax.hero(aT, aU), ax.title(aT, aU).catch(() => null)]).then(
        ([aV, aW]) => (
          ay.heroImg.has(aT) ||
            ay.heroImg.set(aT, { img: aV, aspect: aV.naturalWidth / aV.naturalHeight }),
          aW &&
            !ay.titleImg.has(aT) &&
            ay.titleImg.set(aT, { img: aW, aspect: aW.naturalWidth / aW.naturalHeight }),
          aA.scene && (aA.scene.addHero(aT, aV), aW && aA.scene.addTitle(aT, aW)),
          aw.ready.add(aT),
          aM(),
          aT
        ),
      ),
    aG = ax
      .bg(aB().h > aB().w)
      .then(
        (aT) => (
          (aA.bg = aT),
          (aA.bgPortrait = aB().h > aB().w),
          (aA.stillAt = Math.round(performance.now())),
          ay.setBg(aT),
          aw.start(),
          aM(),
          aT
        ),
      );
  aG.catch(() => aE("static", "không nạp được tranh nền"));
  let aH = av || "taohua";
  (aF(aH, "high").catch(() => {}),
    aG.then(
      () => {
        for (let aT of D) aT !== aH && aF(aT).catch(() => {});
      },
      () => {},
    ));
  let aI = au.cloud
      ? aG
          .then(() => ax.get(nt.cloud, void 0, "low"))
          .then(
            (aT) => ((aA.cloud = aT), aT),
            () => null,
          )
      : Promise.resolve(null),
    aJ = (aT) => {
      if (aA.scene) {
        try {
          aA.scene.dispose();
        } catch {}
        aA.scene = null;
      }
      (az.remove(),
        ay.root.classList.remove("pt-still-off"),
        ay.render(aw, aB(), aD),
        aE("static", aT),
        aM());
    },
    aK = () => {
      ((aD = aC()), aA.scene && aA.scene.resize(ap.innerWidth, ap.innerHeight, aD));
      let aT = ap.innerHeight > ap.innerWidth;
      (aA.bg &&
        aT !== aA.bgPortrait &&
        ((aA.bgPortrait = aT),
        ax.bg(aT).then(
          (aU) => {
            aA.disposed ||
              aA.bgPortrait !== aT ||
              aU === aA.bg ||
              ((aA.bg = aU), ay.setBg(aU), aA.scene && aA.scene.setBg(aU), aM());
          },
          () => {},
        )),
        aM());
    },
    aL = (aT) => {
      if (((aA.raf = 0), aA.disposed)) return;
      if (aq.hidden) {
        aA.last = 0;
        return;
      }
      let aU = au.animate ? (aA.last ? Math.min(0.1, (aT - aA.last) / 1000) : 1 / 60) : 0;
      aA.last = aT;
      let aV = performance.now();
      if (aA.scene) {
        try {
          aA.scene.frame(aU);
        } catch (aX) {
          aJ("lỗi khi vẽ: " + (aX && aX.message));
          return;
        }
        aA.ready ||
          ((aA.ready = !0),
          (aA.readyAt = Math.round(performance.now())),
          az.classList.add("on"),
          ap.setTimeout(() => {
            aA.scene && ay.root.classList.add("pt-still-off");
          }, 900));
      } else (aw.update(aU), ay.render(aw, aB(), aD));
      let aW = performance.now() - aV;
      if (
        (aA.frames++,
        (aA.fps = aA.fps * 0.95 + (aU > 0 ? 1 / aU : 60) * 0.05),
        aA.scene && !ar && (aU * 1000 > Ve || aW > Ve))
      ) {
        if (++aA.slow > vo) {
          aA.slow = 0;
          let aY = aA.scene.renderer.getPixelRatio();
          aY > 0.76 && (aA.scene.renderer.setPixelRatio(Math.max(0.75, aY - 0.25)), aK());
        }
      } else aA.slow = Math.max(0, aA.slow - 1);
      au.animate && (aA.scene || aw.busy) && (aA.raf = ap.requestAnimationFrame(aL));
    };
  function aM() {
    !aA.raf &&
      !aA.disposed &&
      !aq.hidden &&
      (aA.scene || aA.bg) &&
      (aA.raf = ap.requestAnimationFrame(aL));
  }
  let aN = (aT) => {
      aT.pointerType !== "touch" &&
        (aw.setPointer(
          (aT.clientX / ap.innerWidth) * 2 - 1,
          -((aT.clientY / ap.innerHeight) * 2 - 1),
        ),
        aM());
    },
    aO = (aT) => {
      aT.gamma !== null &&
        aT.beta !== null &&
        aT.gamma !== void 0 &&
        (aw.setPointer((aT.gamma || 0) / 25, ((aT.beta || 0) - 50) / -30), aM());
    },
    aP = () => {
      (aq.hidden && (aw.burst = 0), aM());
    };
  (ap.addEventListener("resize", aK),
    ap.addEventListener("pointermove", aN, { passive: !0 }),
    ap.addEventListener("deviceorientation", aO, { passive: !0 }),
    aq.addEventListener("visibilitychange", aP));
  let aQ = ar === "off" ? !1 : Uo(aq),
    aR = aQ === "soft" && !ar;
  if (!aQ || aR)
    aJ(ar === "off" ? "?login3d=off" : aR ? "máy vẽ bằng phần mềm" : "không có WebGL2");
  else {
    let aT = (am.loadThree || (() => import(go)))();
    Promise.all([aT, aG, aI]).then(
      ([aU, aV, aW]) => {
        if (!aA.disposed) {
          try {
            ((aA.scene = new Wt(aU, az, au, aw, { bg: aV, cloud: aW })), (aw.sway = !0));
            for (let [aX, aY] of ay.heroImg) aA.scene.addHero(aX, aY.img);
            for (let [aZ, b0] of ay.titleImg) aA.scene.addTitle(aZ, b0.img);
            (aA.scene.resize(ap.innerWidth, ap.innerHeight, aD),
              az.addEventListener(
                "webglcontextlost",
                (b1) => {
                  (b1.preventDefault(), aJ("mất ngữ cảnh WebGL"));
                },
                { once: !0 },
              ));
          } catch (b1) {
            aJ("không dựng được cảnh 3D: " + (b1 && b1.message));
            return;
          }
          (aE("3d"), aM(), au.animate || aA.scene.frame(0));
        }
      },
      (aU) => {
        !aA.disposed &&
          aA.mode === "loading" &&
          aJ("không nạp được three.js: " + (aU && aU.message));
      },
    );
  }
  let aS = () =>
    Ut(aB(), aD, qt(ay.bgAspect || 1.22, ay.heroImg, ay.titleImg, aw.favorite), aw.camera(), {
      x: 0,
      y: 0,
    }).heroes.map((aU, aV) => ({
      key: aU.key,
      x: aU.x,
      y: aU.y,
      w: aU.w,
      h: aU.h,
      enter: aw.heroes[aV].enter,
      ready: aw.ready.has(aU.key),
      favorite: aU.favorite,
      title: aU.title ? { x: aU.title.x, y: aU.title.y, w: aU.title.w, h: aU.title.h } : null,
    }));
  return {
    get mode() {
      return aA.mode;
    },
    get scene() {
      return aA.scene;
    },
    setStep(aU) {
      aU === aA.step ||
        (aU !== "login" && aU !== "servers") ||
        ((aA.step = aU),
        (aw.phaseTo = aU === "servers" ? 1 : 0),
        au.animate || (aw.phase = aw.phaseTo),
        ap.setTimeout(aK, 50),
        aM(),
        au.animate ||
          ap.setTimeout(() => (aA.scene ? aA.scene.frame(0) : ay.render(aw, aB(), aD)), 400));
    },
    burst() {
      au.animate && ((aw.burst = 1), aM());
    },
    relayout() {
      aK();
    },
    stats() {
      return {
        mode: aA.mode,
        reason: aA.reason,
        tier: au.tier,
        fps: Math.round(aA.fps),
        frames: aA.frames,
        ready: aA.ready,
        pixelRatio: aA.scene ? aA.scene.renderer.getPixelRatio() : 0,
        step: aA.step,
        favorite: aw.favorite,
        small: au.small,
        heroes: aS(),
        petals: au.petals,
        motes: au.motes,
        format: X,
        stillAt: aA.stillAt || 0,
        readyAt: aA.readyAt || 0,
      };
    },
    dispose() {
      ((aA.disposed = !0),
        aA.raf && ap.cancelAnimationFrame(aA.raf),
        ap.removeEventListener("resize", aK),
        ap.removeEventListener("pointermove", aN),
        ap.removeEventListener("deviceorientation", aO),
        aq.removeEventListener("visibilitychange", aP),
        aA.scene && (aA.scene.dispose(), (aA.scene = null)));
    },
  };
}
var dt = "vlcm_last_account",
  J = "vlcm_remember",
  ft = "vlcm_saved_login",
  oo = "vlcm_last_game_server",
  ht = "vlcm_play_mobile",
  qo = "vlcm_last_party",
  Ke = "vlcm_wl_acct";
function At(al) {
  try {
    document.cookie = al
      ? ab(Ke) +
        "=" +
        encodeURIComponent(String(al).toLowerCase()) +
        "; path=/; max-age=31536000; SameSite=Lax"
      : ab(Ke) + "=; path=/; max-age=0; SameSite=Lax";
  } catch {}
}
var $o = 64,
  jo = 128,
  Ko = "••••••••",
  Q = document,
  Z = window.VLCM_WL || {
    moc() {},
    bao() {},
    xong() {},
    loi() {
      return !1;
    },
  },
  P = (() => {
    try {
      return ac(window.localStorage);
    } catch {
      return null;
    }
  })();
function I(al) {
  try {
    return (P && P.getItem(al)) || "";
  } catch {
    return "";
  }
}
function st(al, am) {
  try {
    P && P.setItem(al, String(am));
  } catch {}
}
function G(al) {
  try {
    P && P.removeItem(al);
  } catch {}
}
function d(al, am, ap, aq) {
  let ar = Q.createElement(al);
  return (
    am && (ar.className = am),
    aq !== void 0 && (ar.textContent = aq),
    ap && ap.appendChild(ar),
    ar
  );
}
function no(al, am) {
  if (!Kt) return null;
  let ap = d("button", ("pt-btn pt-btn-soft pt-discord " + am).trim(), al);
  ap.type = "button";
  let aq = d("img", "pt-discord-mark", ap);
  return (
    (aq.alt = ""),
    (aq.draggable = !1),
    (aq.src = aa("img/brand/discord-mark.svg")),
    ap.append(Q.createTextNode("Discord")),
    ap.addEventListener("click", () => F(Kt, { ui: Q.body })),
    ap
  );
}
function so(al, am, ap, aq) {
  let ar = d("img", ap, aq);
  return (
    (ar.alt = am),
    (ar.decoding = "async"),
    (ar.draggable = !1),
    al.length > 1 &&
      ar.setAttribute("srcset", al.map(([as, au]) => as + "\x20" + au + "w").join(",\x20")),
    (ar.src = al[0][0]),
    ar
  );
}
function mt() {
  let al = null;
  try {
    al = JSON.parse(I(ft) || "null");
  } catch {
    al = null;
  }
  return !al ||
    typeof al.account != "string" ||
    !al.account ||
    typeof al.token != "string" ||
    !/^[0-9a-f]{64}$/.test(al.token) ||
    (typeof al.expires == "number" && al.expires * 1000 <= Date.now())
    ? null
    : al;
}
var z = d("div", "pt-root", Q.body),
  Xe = d("div", "pt-stage", z),
  H = d("div", "pt-layout", z),
  Qt = d("header", "pt-brand", H),
  tt = so(L.logo.set, L.logo.alt, "pt-logo", Qt);
tt.setAttribute(
  "sizes",
  "(orientation: landscape) and (max-height: 560px) 120px, (max-width: 700px) 130px, (orientation: portrait) 130px, 240px",
);
var gt = so(L.age.set, L.age.alt, "pt-age", Qt);
(gt.setAttribute("role", "note"), d("h1", "pt-title", Qt, "Võ Lâm Chân Mệnh"));
var v = d("main", "pt-card", H),
  it = d("div", "pt-toast hidden", z);
(it.setAttribute("role", "status"), it.setAttribute("aria-live", "polite"));
var Ye = s(window)
    ? new t(z, window, {
        asset: aa,
        say: (al, am) =>
          Zt(
            "Tải Launcher",
            [al],
            [...(am ? [{ label: "Vẫn tải", primary: !0, onClick: am }] : []), { label: "Đóng" }],
          ),
      })
    : null,
  Je = (al) => {
    let am = al && al.getBoundingClientRect();
    return am && am.width > 0 && am.height > 0
      ? { left: am.left, top: am.top, right: am.right, bottom: am.bottom }
      : null;
  };
function Xo() {
  let al = Q.documentElement.classList.contains("vl-touch"),
    am = { w: z.offsetWidth || window.innerWidth, h: z.offsetHeight || window.innerHeight },
    ap = v.offsetWidth
      ? {
          left: v.offsetLeft,
          top: v.offsetTop,
          right: v.offsetLeft + v.offsetWidth,
          bottom: v.offsetTop + v.offsetHeight,
        }
      : null,
    aq = al ? [] : [Je(tt), Je(gt), ap].filter(Boolean);
  Ye && Ye.update(!ah() && !!_, am, aq, al);
}
var Mt = () => requestAnimationFrame(() => requestAnimationFrame(Xo));
(window.addEventListener("resize", Mt),
  tt.addEventListener("load", Mt),
  typeof ResizeObserver == "function" && new ResizeObserver(Mt).observe(v));
var Qe = 0;
function B(al, am = "info", ap = 6000) {
  if (N) {
    N.bao(al, am, ap);
    return;
  }
  ((it.textContent = al),
    (it.className = "pt-toast pt-toast-" + am),
    clearTimeout(Qe),
    ap > 0 && (Qe = setTimeout(() => it.classList.add("hidden"), ap)));
}
function Zt(al, am, ap) {
  let aq = d("div", "pt-shade", z),
    ar = d("div", "pt-dialog", aq);
  (ar.setAttribute("role", "dialog"),
    ar.setAttribute("aria-modal", "true"),
    d("h2", "pt-dialog-title", ar, al));
  for (let aw of am) d("p", "pt-dialog-text", ar, aw);
  let as = d("div", "pt-dialog-actions", ar),
    au = () => aq.remove();
  for (let ax of ap) {
    let ay = ax.href
      ? d("a", "pt-btn " + (ax.primary ? "pt-btn-main" : "pt-btn-soft"), as, ax.label)
      : d("button", "pt-btn " + (ax.primary ? "pt-btn-main" : "pt-btn-soft"), as, ax.label);
    (ax.href
      ? ((ay.href = ax.href), (ay.target = "_blank"), (ay.rel = "noopener"))
      : (ay.type = "button"),
      ay.addEventListener("click", () => {
        (au(), ax.onClick && ax.onClick());
      }));
  }
  aq.addEventListener("click", (az) => {
    az.target === aq && au();
  });
  let av = as.querySelector("a, button");
  return (av && av.focus(), au);
}
var W = null;
function Yo(al) {
  return Math.min(880, Math.max(al - 520, 640), al - 36);
}
var Jo = 153;
function te() {
  let al = (am) => typeof window.matchMedia == "function" && window.matchMedia(am).matches;
  return al("(orientation: portrait), (max-width: 700px)")
    ? "portrait"
    : al("(orientation: landscape) and (max-height: 560px)")
      ? "landscape"
      : "pc";
}
var kt = (al) => {
    let am = al.getBoundingClientRect();
    return am.height > 0 ? am.bottom : 0;
  },
  Ze = (al) => {
    let am = al.getBoundingClientRect();
    return am.width > 0 ? am.right : 0;
  };
function io() {
  (H.classList.remove("pt-grid2", "pt-pack"), $t());
  let al = v.querySelector(".pt-grid");
  if (te() !== "pc" || !v.offsetWidth || !al || !v.classList.contains("pt-card-servers")) return;
  let am = () =>
    al.scrollHeight > al.clientHeight + 1 ||
    [...al.querySelectorAll(".pt-server")].some((ap) => ap.scrollHeight > ap.clientHeight + 1);
  (am() && (H.classList.add("pt-grid2"), $t()), am() && (H.classList.add("pt-pack"), $t()));
}
function to() {
  return v.scrollHeight + (v.offsetHeight - v.clientHeight);
}
function $t() {
  if (
    ((v.style.top = ""),
    (v.style.maxHeight = ""),
    v.classList.remove("pt-card-scroll"),
    H.classList.remove("pt-tight", "pt-tight2"),
    te() !== "pc" || !v.offsetWidth)
  )
    return;
  let al = window.innerHeight,
    am = () => ({ clear: Math.max(kt(tt), kt(gt)) + 8, right: Math.max(Ze(tt), Ze(gt)) + 8 }),
    { clear: ap, right: aq } = am(),
    ar = H.classList.contains("pt-pack") ? 70 : 0,
    as = () => Math.max(ar, v.offsetLeft < aq && v.offsetTop < ap ? ap : 0);
  if (v.offsetTop >= as()) return;
  for (let ax of ["pt-tight", "pt-tight2"]) {
    if (to() <= al - 14 - as() + 1) break;
    if ((H.classList.add(ax), ({ clear: ap, right: aq } = am()), v.offsetTop >= as())) return;
  }
  let au = as(),
    av = al - 14 - au;
  (to() > av + 1 && v.classList.add("pt-card-scroll"),
    v.offsetHeight > av && (v.style.maxHeight = Math.max(260, av) + "px"));
  let aw = au - v.offsetTop;
  aw > 0 && (v.style.top = aw + "px");
}
function Qo() {
  io();
  let al = window.innerWidth,
    am = window.innerHeight,
    ap = { left: v.offsetLeft, top: v.offsetTop, width: v.offsetWidth, height: v.offsetHeight };
  if (!ap.width) return null;
  let aq = Math.max(kt(tt), kt(gt), am * 0.1) + 6,
    ar = al * 0.014,
    as = te(),
    au = as === "portrait",
    av = as === "landscape";
  if (au) return { x: ar, y: aq, w: al - ar * 2, h: Math.max(80, ap.top - aq - 4), portrait: !0 };
  if (!av) {
    let aw = Math.max(ap.width, Yo(al)) / 2;
    if (al / 2 - aw - 12 - ar < Jo) {
      if (v.classList.contains("pt-card-servers"))
        return {
          x: ar,
          y: aq,
          w: Math.max(60, al - ar * 2),
          h: Math.max(80, am - aq - am * 0.012),
          portrait: !1,
          hidden: !0,
        };
      aw = ap.width / 2;
    }
    let ax = {
        x: ar,
        y: aq,
        w: Math.max(60, al / 2 - aw - 12 - ar),
        h: Math.max(80, am - aq - am * 0.012),
      },
      ay = { x: al / 2 + aw + 12, y: aq, w: Math.max(60, al - ar - (al / 2 + aw + 12)), h: ax.h };
    return { x: ax.x, y: aq, w: ay.x + ay.w - ax.x, h: ax.h, portrait: !1, zones: [ax, ay] };
  }
  return {
    x: ar,
    y: aq,
    w: Math.max(120, ap.left - 8 - ar * 2),
    h: Math.max(80, am - aq - am * 0.012),
    portrait: !1,
  };
}
function Zo() {
  ((W = je(Xe, {
    onMode: (am) => Xe.classList.toggle("pt-static", am === "static"),
    heroBox: Qo,
    party: I(qo),
  })),
    (window.vlcmPortalScene = W));
  let al = () => {
    (io(), W && W.relayout());
  };
  (tt.addEventListener("load", al),
    window.addEventListener("resize", al),
    typeof ResizeObserver == "function" && new ResizeObserver(al).observe(v));
}
function ao(al) {
  (Mt(), W && W.setStep(al));
}
var _ = null,
  Kt = "",
  ro = !1,
  g = {
    session: "",
    account: "",
    wallet: 0,
    servers: [],
    last: 0,
    picked: null,
    busy: !1,
    version: "",
  },
  Tt = null,
  eo = !1,
  co = [],
  at = () => a4(window);
function lo(al) {
  if (((Tt = al), !al && a3(window) && at())) {
    location.reload();
    return;
  }
  let am = al && at();
  N && N.datGiaoDien && N.datGiaoDien(am);
  for (let ap of co) ap.classList.toggle("hidden", !am);
}
function tn() {
  Tt !== null ||
    eo ||
    !_ ||
    !at() ||
    ((eo = !0),
    _.servers("").then(
      (al) => lo(!(al && al.ok && al.giaoDienChon === !1)),
      () => {},
    ));
}
function uo(al) {
  let am = d("div", "pt-row pt-giaodien hidden", al);
  d("span", "pt-giaodien-nhan", am, "Giao diện");
  for (let [ap, aq] of [
    ["dt", "Điện thoại"],
    ["pc", "PC"],
  ]) {
    let ar = d("button", "pt-btn pt-btn-soft pt-giaodien-nut", am, aq);
    ((ar.type = "button"),
      ar.classList.toggle("on", ap === "pc"),
      ar.addEventListener("click", () => ap === "dt" && a2("dt")));
  }
  return (
    d("p", "pt-giaodien-ghi", am, V + "\x20" + a0),
    co.push(am),
    am.classList.toggle("hidden", !(Tt && at())),
    am
  );
}
function St(al, ...am) {
  g.busy = al;
  for (let ap of am) ap && ((ap.disabled = al), ap.classList.toggle("pt-busy", al));
}
var Xt = !1,
  Lt = !1,
  Yt = null;
function ee(al) {
  ah() &&
    Yt &&
    Yt.then((am) =>
      ag(window.parent, af(location.origin, am && am.frameOrigins), {
        lenh: "trang-thai",
        ...(g.session && g.account ? { taiKhoan: g.account } : {}),
        ...al,
      }),
    ).catch(() => {});
}
function Ct(al = "", am = "") {
  ao("login");
  let ap = Xt && !al && I(J) === "1" ? mt() : null;
  if (((Xt = !1), ap)) {
    Jt(ap.account, "", !0, ap, () => {}).then((aF) => {
      aF.ok ||
        (ee({ man: "web-login", maHet: aF.forget === !0 }),
        Ct(aF.error || "Đăng nhập thất bại, vui lòng thử lại sau."));
    });
    return;
  }
  if (((Lt = !1), tn(), N)) {
    N.hienDangNhap(al, am);
    return;
  }
  (v.replaceChildren(),
    (v.className = "pt-card pt-card-login"),
    d("h2", "pt-card-title", v, "Đăng nhập"),
    d("p", "pt-card-sub", v, "Dùng tài khoản game của bạn để vào Võ Lâm Chân Mệnh."),
    am && d("p", "pt-note", v, am));
  let aq = d("form", "pt-form", v);
  ((aq.noValidate = !0), aq.setAttribute("autocomplete", "on"));
  let ar = (aF, aG, aH, aI, aJ) => {
      let aK = d("label", "pt-field", aq);
      d("span", "pt-label", aK, aF);
      let aL = d("input", "pt-input", aK);
      return (
        (aL.type = aG),
        (aL.name = aH),
        (aL.autocomplete = aI),
        (aL.maxLength = aJ),
        (aL.spellcheck = !1),
        aL.setAttribute("autocapitalize", "none"),
        aL.setAttribute("autocorrect", "off"),
        aL
      );
    },
    as = ar("Tài khoản", "text", "username", "username", $o),
    au = ar("Mật khẩu", "password", "password", "current-password", jo),
    av = I(J) === "1",
    aw = av ? mt() : null;
  as.value = g.account || (av ? I(dt) : "");
  let ax = () =>
      !!aw && aw.account.toLowerCase() === as.value.trim().toLowerCase() && au.value === "",
    ay = () => {
      au.placeholder =
        ax() || (aw && aw.account.toLowerCase() === as.value.trim().toLowerCase()) ? Ko : "";
    },
    az = d("div", "pt-row", aq),
    aA = d("button", "pt-check", az);
  ((aA.type = "button"),
    aA.setAttribute("role", "checkbox"),
    d("span", "pt-check-box", aA).setAttribute("aria-hidden", "true"),
    d("span", "pt-check-text", aA, "Lưu mật khẩu"));
  let aB = () => {
    (aA.setAttribute("aria-checked", av ? "true" : "false"), aA.classList.toggle("on", av));
  };
  (aB(),
    aA.addEventListener("click", () => {
      ((av = !av), aB(), ho(av), av || (aw = null), ay());
    }));
  let aC = d("p", "pt-error", aq, al);
  aC.setAttribute("role", "alert");
  let aD = d("button", "pt-btn pt-btn-main pt-btn-wide", aq, "Đăng nhập");
  ((aD.type = "submit"), aq.insertBefore(aD, az));
  let aE = d("a", "pt-btn pt-btn-soft pt-btn-wide pt-register", aq, "Đăng ký");
  ((aE.href = e),
    (aE.target = "_blank"),
    (aE.rel = "noopener noreferrer"),
    no(aq, "pt-btn-wide"),
    aq.before(uo(v)),
    ro &&
      _.goiY().then((aF) => {
        let aG = aF.ok && Array.isArray(aF.items) ? aF.items : [];
        if (!aG.length || !v.contains(aq)) return;
        let aH = d("div", "pt-note pt-goi-y", v);
        d("p", "", aH, "Tài khoản TOP lực chiến (chỉ máy dev):");
        for (let aI of aG) {
          let aJ = d(
            "button",
            "pt-btn pt-btn-soft pt-btn-wide",
            aH,
            aI.account +
              " · " +
              aI.name +
              " · " +
              aI.server +
              " · LC " +
              Number(aI.power).toLocaleString("vi-VN"),
          );
          ((aJ.type = "button"),
            aJ.addEventListener("click", () => {
              ((as.value = String(aI.account)), (au.value = "dev"), aq.requestSubmit());
            }));
        }
      }),
    as.addEventListener("input", ay),
    au.addEventListener("input", ay),
    ay(),
    aq.addEventListener("submit", async (aF) => {
      if ((aF.preventDefault(), g.busy)) return;
      let aG = as.value.trim(),
        aH = au.value,
        aI = ax();
      if (!aG) {
        ((aC.textContent = p.noAccount), as.focus());
        return;
      }
      if (!aH && !aI) {
        ((aC.textContent = p.noPassword), au.focus());
        return;
      }
      ((aC.textContent = ""), St(!0, aD), (aD.textContent = "Đang đăng nhập..."));
      let aJ = await Jt(aG, aH, av, aI ? aw : null, () => {
        (St(!1, aD), (aD.textContent = "Đăng nhập"));
      });
      aJ.ok ||
        (aI && aJ.forget && ((aw = null), ay()),
        (aC.textContent = aJ.error || "Đăng nhập thất bại, vui lòng thử lại sau."),
        T(aJ) || (au.value = ""),
        au.focus());
    }),
    (as.value ? au : as).focus());
}
async function Jt(al, am, ap, aq, ar) {
  let as = !!aq,
    au = as ? await _.loginSaved(al, aq.token) : await _.login(al, am, ap);
  if ((ar(), !au.ok)) return (as && au.forget && G(ft), au);
  if (ap) {
    (st(J, "1"), st(dt, al));
    let av = au.remember;
    if (!as && av && typeof av.token == "string" && /^[0-9a-f]{64}$/.test(av.token)) {
      let aw = mt();
      (st(ft, JSON.stringify({ account: al, token: av.token, expires: Number(av.expires) || 0 })),
        aw && aw.token !== av.token && _.forget(aw.token));
    }
    as || en(al, am);
  } else (G(J), G(dt));
  return (
    (g.session = au.session),
    (g.account = (au.account && au.account.name) || al),
    (g.wallet = 0),
    /^[0-9a-f]{32}$/.test(au.session)
      ? O(P, { session: au.session, account: g.account }, au.keep === !0)
      : S(P),
    At(au.keep === !0 ? g.account : ""),
    _.wallet(g.session).then((ax) => {
      ax &&
        ax.ok &&
        ax.enabled &&
        ax.wallet &&
        Number(ax.wallet.tpoint) > 0 &&
        (g.wallet = Number(ax.wallet.tpoint));
    }),
    vt(!0),
    au
  );
}
function ho(al) {
  if (al) {
    st(J, "1");
    return;
  }
  (G(J), G(dt));
  let am = mt();
  (G(ft), am && _ && _.forget(am.token));
}
function en(al, am) {
  try {
    let ap = window.PasswordCredential;
    typeof ap == "function" &&
      navigator.credentials &&
      typeof navigator.credentials.store == "function" &&
      navigator.credentials.store(new ap({ id: al, password: am, name: al })).catch(() => {});
  } catch {}
}
function po(al) {
  ((g.session = ""), S(P), At(""), Ct("", al || n));
}
async function vt(al = !1) {
  let am = await _.servers(g.session);
  if (!am.ok) {
    if (am.httpStatus === 401) po(am.error);
    else {
      let as = am.error || "Không lấy được danh sách máy chủ, hãy thử lại";
      Z.loi(as) || B(as, "error");
    }
    return;
  }
  (R(P),
    at() && lo(am.giaoDienChon !== !1),
    ee({ man: "web-login" }),
    (g.servers = Array.isArray(am.servers) ? am.servers : []));
  let ap = am.last || Number(I(oo)) || 0,
    aq = g.servers.find((au) => au.id === ap);
  g.last = aq ? aq.id : 0;
  let ar = g.picked && g.servers.find((au) => au.id === g.picked.id);
  if (((g.picked = ar || m(g.servers, g.last)), nn(am.notice || ""), Lt)) {
    Lt = !1;
    let au = ai(P).sv;
    if (
      ((g.picked = g.servers.find((av) => av.id === au) || g.picked), g.picked && i(g.picked).open)
    ) {
      pt(g.picked, null);
      return;
    }
  }
  (al && B(p.success, "ok", 2500),
    am.clientVersion &&
      aj.version &&
      am.clientVersion !== aj.version &&
      B("Trang đã có bản mới. Hãy tải lại trang để cập nhật.", "info", 0),
    ao("servers"));
}
function oe() {
  u(on);
}
function on() {
  (_.logout(g.session), G(ft), S(P), At(""), (g.session = ""), (g.picked = null), Ct());
}
function nn(al) {
  if (N) {
    N.hienMayChu(al);
    return;
  }
  (v.replaceChildren(), (v.className = "pt-card pt-card-servers"));
  let am = d("div", "pt-head", v),
    ap = d("div", "pt-who", am);
  (d("span", "pt-who-label", ap, "Tài khoản"), d("strong", "pt-who-name", ap, g.account));
  let aq = d("button", "pt-link", am, "Đổi tài khoản");
  ((aq.type = "button"),
    aq.addEventListener("click", oe),
    d("h2", "pt-card-title", v, "Chọn máy chủ"),
    al && d("p", "pt-notice", v, al));
  let ar = d("div", "pt-list pt-grid", v);
  (ar.setAttribute("role", "listbox"), ar.setAttribute("aria-label", "Danh sách máy chủ"));
  let as = f(g.servers),
    au = as.length,
    av = Math.max(
      0,
      as.findIndex((aK) =>
        aK.some((aL) => aL.may.some((aM) => !!g.picked && aM.id === g.picked.id)),
      ),
    ),
    aw = [],
    ax = d("div", "pt-pager", v),
    ay = d("button", "pt-btn pt-btn-soft pt-page-btn", ax, "Trang trước"),
    az = d("span", "pt-page-label", ax);
  az.setAttribute("aria-live", "polite");
  let aA = d("button", "pt-btn pt-btn-soft pt-page-btn", ax, "Trang sau");
  ((ay.type = "button"), (aA.type = "button"), ax.classList.toggle("hidden", au <= 1));
  let aB = d("div", "pt-row pt-mobile-row hidden", v),
    aC = d("button", "pt-check", aB);
  ((aC.type = "button"),
    aC.setAttribute("role", "checkbox"),
    d("span", "pt-check-box", aC).setAttribute("aria-hidden", "true"),
    d("span", "pt-check-text", aC, "Chơi bằng điện thoại"));
  let aD = () => {
    let aK = I(ht) === "1";
    (aC.setAttribute("aria-checked", aK ? "true" : "false"), aC.classList.toggle("on", aK));
  };
  (aD(),
    aC.addEventListener("click", () => {
      (I(ht) === "1" ? G(ht) : st(ht, "1"), aD());
    }),
    ar.before(uo(v)));
  let aE = d("div", "pt-actions", v),
    aF = d("button", "pt-btn pt-btn-soft", aE, "Làm mới");
  ((aF.type = "button"), aF.addEventListener("click", () => vt()), no(aE, ""));
  let aG = d("button", "pt-btn pt-btn-main pt-btn-enter", aE, "Vào game");
  ((aG.type = "button"), aG.addEventListener("click", () => pt(g.picked, aG)));
  let aH = () => {
      for (let aM of aw) {
        let aN = !!g.picked && aM.sv.id === g.picked.id;
        (aM.node.classList.toggle("on", aN),
          aM.node.setAttribute("aria-selected", aN ? "true" : "false"));
      }
      let aK = g.picked ? i(g.picked) : null;
      ((aG.disabled = !aK || (!aK.open && !aK.soon)),
        (aG.textContent = g.picked ? "Vào " + (g.picked.label || "game") : "Vào game"));
      let aL = g.picked;
      (aB.classList.add("hidden"),
        mo(A(aL)).then((aO) => aB.classList.toggle("hidden", !aO || g.picked !== aL)),
        (az.textContent = av + 1 + "/" + au),
        (ay.disabled = av <= 0),
        (aA.disabled = av >= au - 1));
    },
    aI = () => {
      (ar.replaceChildren(), (aw = []));
      for (let aK of as[av]) {
        let aL = ar;
        if (aK.gop || aK.moi) {
          let aM = d("section", aK.moi ? "pt-cum pt-cum-moi" : "pt-cum", ar),
            aN = d("div", "pt-cum-dau", aM);
          (aK.gop &&
            (aN.innerHTML =
              '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><path d="M6.5 10v4.5a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2V10"/></svg>'),
            d("b", "", aN, aK.tieuDe),
            d("span", "pt-cum-phu", aN, " · " + aK.phu),
            (aL = d("div", "pt-cum-luoi", aM)));
        }
        for (let aO of aK.may) aw.push(sn(aL, aO));
      }
      g.servers.length === 0 && d("p", "pt-empty", ar, "Chưa có máy chủ nào mở.");
      for (let aP of aw)
        (aP.node.addEventListener("click", () => {
          ((g.picked = aP.sv), aH(), i(aP.sv).soon && ne(aP.sv));
        }),
          aP.node.addEventListener("dblclick", () => pt(aP.sv, aG)),
          aP.node.addEventListener("keydown", (aQ) => {
            aQ.key === "Enter" && (aQ.preventDefault(), pt(aP.sv, aG));
          }));
      aH();
    };
  (ay.addEventListener("click", () => {
    ((av = Math.max(0, av - 1)), aI());
  }),
    aA.addEventListener("click", () => {
      ((av = Math.min(au - 1, av + 1)), aI());
    }),
    aI());
  let aJ = aw.find((aK) => g.picked && aK.sv.id === g.picked.id);
  aJ && typeof aJ.node.scrollIntoView == "function" && aJ.node.scrollIntoView({ block: "nearest" });
}
function fo(al) {
  return new URL("mobile", al).href;
}
var jt = new Map();
function mo(al) {
  return al
    ? (jt.has(al) ||
        jt.set(
          al,
          fetch(fo(al), { method: "HEAD", cache: "no-store" }).then(
            (am) => am.ok,
            () => !1,
          ),
        ),
      jt.get(al))
    : Promise.resolve(!1);
}
function sn(al, am) {
  let ap = i(am),
    aq = d("button", "pt-server", al);
  ((aq.type = "button"), aq.setAttribute("role", "option"));
  let ar = k(am),
    as = d("span", "pt-face", aq);
  (as.setAttribute("aria-hidden", "true"),
    ar.length > 0
      ? ((as.textContent = ar[0].party
          .split("\x20")
          .map((aA) => aA[0])
          .join("")),
        as.classList.add("has", "pt-face-" + ar[0].key),
        an(as, ar[0].key))
      : (as.textContent = am.no ? String(am.no) : ""));
  let au = d("span", "pt-server-main", aq),
    av = d("span", "pt-server-top", au);
  (am.label && d("span", "pt-server-label", av, am.label),
    d("span", "pt-server-name", av, am.name));
  let aw = l(am, g.last),
    ax = d("span", "pt-server-tags", av);
  for (let aA of aw) d("span", "pt-tag pt-tag-" + aA.kind, ax, aA.text);
  let ay = d("span", "pt-server-sub", au),
    az;
  if (ar.length > 0) {
    let aB = ar[0];
    az =
      aB.name +
      " · Cấp " +
      aB.level +
      " · " +
      aB.party +
      (ar.length > 1 ? " · +" + (ar.length - 1) + " nhân vật" : "");
  } else az = am.note || (ap.soon ? "Máy chủ bản PC" : "Chưa có nhân vật");
  return (
    ap.bypass ? (d("span", "pt-sub-ip", ay, h), ay.append(" · " + az)) : ay.append(az),
    d("span", "pt-status pt-status-" + ap.kind, aq, ap.text),
    (aq.title =
      [am.label, am.name].filter(Boolean).join("\x20") +
      " · " +
      ap.text +
      (aw.length ? " · " + aw.map((aC) => aC.text).join(",\x20") : "") +
      " · " +
      ay.textContent),
    { sv: am, node: aq }
  );
}
function ne(al) {
  Zt(x(al), [w(al, 200).join("\x20")], [{ label: "Đã hiểu", primary: !0 }]);
}
function an(al, am) {
  let ap = nt.face(am),
    aq = d("picture", "pt-face-pic"),
    ar = d("source", "", aq);
  ((ar.type = "image/avif"), (ar.srcset = aa("img/brand/" + ap + ".avif")));
  let as = d("img", "", aq);
  ((as.alt = ""),
    (as.decoding = "async"),
    (as.draggable = !1),
    as.addEventListener(
      "load",
      () => {
        ((al.textContent = ""), al.appendChild(aq), al.classList.add("pic"));
      },
      { once: !0 },
    ),
    (as.src = aa("img/brand/" + ap + ".webp")));
}
async function pt(al, am) {
  if (!al || g.busy) return;
  let ap = i(al);
  if (ap.soon) {
    ne(al);
    return;
  }
  if (!ap.open) {
    B(q(ap), "error");
    return;
  }
  let aq = A(al);
  if (!aq) {
    B("Máy chủ này chưa có địa chỉ trang game.", "error");
    return;
  }
  W && W.burst();
  let ar = null,
    as = ah(),
    au = !as && a8(window);
  try {
    ar = as || au ? null : window.open("", "_blank");
  } catch {
    ar = null;
  }
  if (ar)
    try {
      ((ar.opener = null), (ar.document.title = "Đang vào " + x(al)));
      let aB = ar.document.createElement("p");
      ((aB.textContent = "Đang vào " + x(al) + "..."),
        (aB.style.cssText =
          "font: 16px sans-serif; color: #8a5a20; text-align: center; margin-top: 40vh"),
        ar.document.body.appendChild(aB));
    } catch {}
  St(!0, am);
  let av = await _.ticket(g.session, al.id);
  if ((St(!1, am), !av.ok)) {
    if ((ar && ar.close(), av.httpStatus === 401)) {
      po(av.error);
      return;
    }
    (B(av.error || "Không thể vào máy chủ, hãy thử lại", "error"), vt());
    return;
  }
  R(P);
  let aw = A(av.server || al) || aq;
  I(ht) === "1" && (await mo(aw)) && (aw = fo(aw));
  let ax = /[?&]mobile=([01])(&|#|$)/.exec(location.search),
    ay = !ax && Tt !== !1 && at() ? a1() : "";
  (ax || ay) &&
    (aw += (aw.includes("?") ? "&" : "?") + "mobile=" + (ax ? ax[1] : ay === "pc" ? "0" : "1"));
  let az = av.server && av.server.id ? av.server : al,
    aA = C(aw, { ticket: av.ticket, server: az.id, no: az.no, wallet: g.wallet });
  if ((st(oo, al.id), (g.last = al.id), as)) {
    let aC = encodeURIComponent(JSON.stringify(ai(P)));
    location.replace(
      C(ad(aw), { ticket: av.ticket, server: az.id, no: az.no, wallet: g.wallet }) +
        "&oc=" +
        aC +
        "&og=" +
        encodeURIComponent(location.origin),
    );
    return;
  }
  if (au) {
    location.replace(aA);
    return;
  }
  if (ar && !ar.closed) {
    (ar.location.replace(aA),
      B("Đã mở " + x(al) + " ở thẻ mới. Trang này vẫn mở để chọn máy chủ khác.", "ok"));
    return;
  }
  Zt(
    x(al),
    ["Trình duyệt vừa chặn mở thẻ mới.", 'Bấm "Mở game" để vào máy chủ (trong vòng một phút).'],
    [
      {
        label: "Mở game",
        primary: !0,
        href: aA,
        onClick: () => B("Đã mở " + x(al) + " ở thẻ mới.", "ok"),
      },
      { label: "Đóng" },
    ],
  );
}
var rn = a5(window).touchPrimary,
  N = null;
async function cn(al) {
  let am = await al.catch(() => null);
  if (!am || !am.api || (am.blockMobile && a7())) return !1;
  let ap = Q.documentElement;
  (ap.classList.add("vl-touch", "wl-phone"), (H.style.display = "none"));
  let aq = d("div", "wl-ui");
  ((aq.style.cssText =
    "position:absolute;inset:0;overflow:hidden;background:#120a05;isolation:isolate"),
    z.insertBefore(aq, it));
  let ar = new r(window, Q);
  ar.install();
  let as = () => {
    let aw = ar.physical();
    ar.set(aw.w < aw.h, aw.w, aw.h);
  };
  (as(), window.addEventListener("resize", as), Z.moc("khung"));
  let au = "quá hạn 10 giây",
    av = import("./m-WGMV26CR.js")
      .then((aw) => aw.khoiDong({ ui: aq, trang: "web-login" }))
      .then(
        () => new Promise(() => {}),
        (aw) => (console.error("[portal] bộ khung điện thoại:", aw), (au = String(aw)), null),
      );
  return (
    (N = await Promise.race([c(10000), av])),
    N
      ? (N.noi({
          state: g,
          ghiNho: () => {
            let aw = I(J) === "1";
            return { on: aw, saved: aw ? mt() : null, account: g.account || (aw ? I(dt) : "") };
          },
          doiGhiNho: ho,
          dangNhap: Jt,
          dangXuat: oe,
          lamMoi: () => vt(),
          chon: (aw) => {
            ((g.picked = aw), i(aw).soon && ne(aw));
          },
          vao: (aw, ax) => pt(aw, ax),
          doiGiaoDien: a2,
        }),
        !0)
      : (Z.bao("khung điện thoại không dùng được: " + au),
        window.removeEventListener("resize", as),
        ar.set(!1, 0, 0),
        ap.classList.remove("vl-touch", "wl-phone"),
        (H.style.display = ""),
        aq.remove(),
        !1)
  );
}
async function ln() {
  if (Z.cu) return;
  Z.moc("module");
  let al = ak();
  ((Xt = Lt = ah() && new URLSearchParams(location.search).get("tu") === "1"),
    ah() && ((Yt = al), ee({ man: "web-login" })),
    (rn && (await cn(al))) || Zo());
  let am = o(location.hash),
    ap = location.hash.replace(/^#/, "") === y.logout;
  if (location.hash)
    try {
      history.replaceState(null, "", location.pathname + location.search);
    } catch {}
  let aq = await al;
  if (((Kt = E(aq.discord) ? aq.discord : ""), (ro = aq.devGoiY === !0), aq.blockMobile && a7())) {
    ((v.className = "pt-card pt-blocked-mobile"), d("p", "pt-note", v, a6));
    return;
  }
  if (!aq.api) {
    ((v.className = "pt-card"),
      d(
        "p",
        "pt-error",
        v,
        'Trang chọn máy chủ chưa được nối với máy đăng nhập (thiếu "api" trong vlcm.client.json).',
      ));
    return;
  }
  _ = U(aq.api);
  let ar = M(P);
  if (ar && ap) {
    ((g.session = ar.session), oe(), B(am, "info", 0));
    return;
  }
  if (ar) {
    ((g.session = ar.session),
      (g.account = ar.account),
      ar.at || At(ar.account),
      _.wallet(g.session).then((as) => {
        as &&
          as.ok &&
          as.enabled &&
          as.wallet &&
          Number(as.wallet.tpoint) > 0 &&
          (g.wallet = Number(as.wallet.tpoint));
      }),
      am && B(am, "info", 0),
      await vt());
    return;
  }
  Ct("", am);
}
ln()
  .catch((al) => {
    console.error("[portal] lỗi khởi động:", al);
    let am = "Không mở được trang chọn máy chủ, hãy tải lại trang.";
    Z.loi(am) || B(am, "error", 0);
  })
  .finally(() => Z.xong());
