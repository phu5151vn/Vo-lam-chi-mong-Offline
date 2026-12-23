import { n as c, o as d } from "./chunk-UM5DAVOV.js";
var H = [
    { id: "joy", x: 217, y: 383, w: 190, h: 190, ax: "l" },
    { id: "auto", x: 20, y: 132, w: 60, h: 60, ax: "l" },
    { id: "tuchoi", x: 20, y: 214, w: 60, h: 67, ax: "l" },
    { id: "jump", x: 20, y: 296, w: 60, h: 60, ax: "l" },
    { id: "act", x: 444, y: 588, w: 60, h: 60, ax: "c" },
    { id: "sit", x: 522, y: 588, w: 60, h: 60, ax: "c" },
    { id: "buff", x: 920, y: 312, w: 50, h: 50, ax: "r", tat: 1 },
    { id: "pick", x: 1060, y: 242, w: 50, h: 50, ax: "r" },
    { id: "ride", x: 1130, y: 242, w: 50, h: 50, ax: "r" },
    { id: "lock", x: 953, y: 477, w: 50, h: 50, ax: "r", cum: 1 },
    { id: "kc", x: 1190, y: 297, w: 74, h: 74, ax: "r" },
    { id: "s0", x: 1112, y: 555, w: 106, h: 106, ax: "r", cum: 1, o10: 1 },
    { id: "s1", x: 1015, y: 635, w: 74, h: 74, ax: "r", cum: 1, o10: 1 },
    { id: "s2", x: 1015, y: 550, w: 74, h: 74, ax: "r", cum: 1, o10: 1 },
    { id: "s3", x: 1100, y: 465, w: 74, h: 74, ax: "r", cum: 1, o10: 1 },
    { id: "s4", x: 1185, y: 465, w: 74, h: 74, ax: "r", cum: 1, o10: 1 },
    { id: "s5", x: 930, y: 635, w: 74, h: 74, ax: "r", cum: 1, o10: 1 },
    { id: "s6", x: 930, y: 550, w: 74, h: 74, ax: "r", cum: 1, o10: 1 },
    { id: "s7", x: 1015, y: 465, w: 74, h: 74, ax: "r", cum: 1, o10: 1 },
    { id: "s8", x: 1100, y: 380, w: 74, h: 74, ax: "r", cum: 1, o10: 1 },
    { id: "s9", x: 1185, y: 380, w: 74, h: 74, ax: "r", cum: 1, o10: 1 },
    { id: "tab", x: 1035, y: 392, w: 50, h: 50, ax: "r", cum: 1 },
    { id: "pk", x: 934, y: 467, w: 50, h: 50, ax: "r", tat: 1 },
    { id: "chain", x: 1100, y: 561, w: 106, h: 106, ax: "r", cum: 1, combo: 1 },
    { id: "spage", x: 1220, y: 545, w: 30, h: 30, ax: "r", cum: 1 },
    { id: "pkf", x: 824, y: 412, w: 74, h: 74, ax: "r", cum: 1 },
    { id: "m0", x: 365, y: 343, w: 50, h: 50, ax: "l" },
    { id: "m1", x: 409, y: 396, w: 50, h: 50, ax: "l" },
    { id: "m2", x: 422, y: 449, w: 50, h: 50, ax: "l" },
    { id: "m3", x: 413, y: 502, w: 50, h: 50, ax: "l" },
    { id: "m4", x: 375, y: 555, w: 50, h: 50, ax: "l" },
  ],
  ft = { x: 1200, y: 242, w: 50, h: 50 },
  I = { an: [], thuoc: [] },
  D = "vlcm_mhud_zeplin_v1",
  Z = D + "_946",
  K = {
    joy: 5,
    auto: 5,
    jump: 6,
    buff: 5,
    ride: 5,
    pick: 5,
    lock: 6,
    kc: 6,
    tab: 6,
    pkf: 6,
    act: 5,
    sit: 5,
    s0: 6,
    s1: 6,
    s2: 6,
    s3: 6,
    s4: 6,
    s5: 6,
    s6: 6,
    s7: 6,
    s8: 6,
    s9: 6,
    chain: 6,
    spage: 6,
  },
  T = 1280,
  R = 720;
function tt(f, g, h, k) {
  let m = f.x + f.w / 2,
    n = f.y + f.h / 2,
    p = g.k / (h * k),
    r = f.ax === "r" ? (T - m) * p : f.ax === "c" ? (g.ex + m) * p : m * p;
  return { anchor: "b" + (f.ax === "r" ? "r" : "l"), x: Math.round(r), y: Math.round((R - n) * p) };
}
function et(f, g, h, k) {
  if (!(f > 0 || g > 0)) return null;
  let m = ((Number(k) % 360) + 360) % 360,
    n = f > g ? "l" : g > f ? "r" : m === 90 ? "l" : m === 270 ? "r" : "";
  if (!n) return null;
  let p = Math.max(f, g),
    r = Math.round(ot * h * 100) / 100;
  return { sl: r, sr: r, cam: n, D: (f === g ? nt : 1) * p, G: p };
}
var ot = 10,
  nt = 0.8,
  it = 4,
  $ = 85,
  st = 1;
function at(f, g, h, i) {
  let k = 0;
  g === h.cam && f.t < i / 2 + $ && f.b > i / 2 - $ && (k = h.D + it);
  for (let l of [f.t, i - f.b])
    l < h.G &&
      (k = Math.max(
        k,
        h.G - Math.sqrt(Math.max(0, (h.G + st) ** 2 - (h.G - Math.max(0, l)) ** 2)),
      ));
  return Math.max(0, k - f.e);
}
var ct = [
  {
    ben: "l",
    hud: [".mkh-nv", ".mkh-pk", ".mkh-nvu", ".mkh-i-tuoi"],
    pad: ["auto", "tuchoi", "jump"],
  },
  { ben: "l", pad: ["joy", "m0", "m1", "m2", "m3", "m4"] },
  { ben: "l", hud: [".mkh-info"] },
  { ben: "r", hud: [".mkh-bd", ".mkh-buff", ".mkh-sub", ".mkh-i-sub-mui"] },
  {
    ben: "r",
    hud: [".mkh-i-nguoi", ".mkh-i-luoi", ".mkh-bd-maintip"],
    pad: H.filter((f) => f.ax === "r").map((f) => f.id),
  },
  { ben: "r", hud: [".mkh-luoi"] },
];
function Q(f, g) {
  return (g > f - rt && (q = g), q > 0 ? Math.min(f, q) : f);
}
var rt = 80,
  q = 0;
function dt(f) {
  let g = j ? getComputedStyle(j) : null,
    h = document.getElementById("ui"),
    i = h ? h.getBoundingClientRect() : { width: 0, height: 0 },
    k = window.visualViewport,
    l = screen.orientation;
  return [
    f.style.getPropertyValue("--vl-scale"),
    g ? g.paddingLeft + g.paddingRight + g.paddingBottom : "",
    l ? l.angle : window.orientation,
    i.width,
    i.height,
    k ? k.width + "x" + Q(i.height, k.height) : "",
    f.classList.contains("vl-rot"),
  ].join("|");
}
var X = null,
  j = null;
function ut(f, g) {
  j ||
    ((j = document.createElement("div")),
    (j.style.cssText =
      "position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;padding:0 env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)"),
    document.body.appendChild(j));
  let h = getComputedStyle(j),
    k = screen.orientation,
    l = k && Number.isFinite(k.angle) ? k.angle : window.orientation,
    m = f.classList.contains("vl-rot")
      ? null
      : et(parseFloat(h.paddingLeft) || 0, parseFloat(h.paddingRight) || 0, g, l),
    n = f.style;
  return (
    m
      ? ((m.sb = parseFloat(h.paddingBottom) || 0),
        (m.S = Number.parseFloat(n.getPropertyValue("--vl-scale")) || 1),
        n.setProperty("--mkh-sl", m.sl + "px"),
        n.setProperty("--mkh-sr", m.sr + "px"),
        n.setProperty("--mkh-dx", (m.sl - m.sr) / 2 + "px"))
      : (n.removeProperty("--mkh-sl"), n.removeProperty("--mkh-sr"), n.removeProperty("--mkh-dx")),
    (X = m),
    m
  );
}
function lt(g, h, n) {
  let r = new Map(),
    u = document.querySelector(".mk-frame.mkh"),
    x = document.getElementById("ui"),
    C = h.k;
  for (let G of ct) {
    let J = u ? (G.hud || []).map((Y) => u.querySelector(":scope > " + Y)).filter(Boolean) : [],
      N = 0;
    if (g && x) {
      let { width: Y, height: a0 } = x.getBoundingClientRect(),
        a1 = g.S,
        a2 = window.visualViewport,
        a3 = a2 ? Math.min(Y, a2.width) : Y,
        a4 = a2 ? Q(a0, a2.height) : a0,
        a5 = h.y - h.ey * C,
        a6 = G.ben === "l" ? g.sl : g.sr,
        a7 = (a8, a9, aa) => {
          let ab = G.ben === "r" ? a8 - (Y - a3) : a8;
          N = Math.max(N, at({ e: ab * a1, t: a9 * a1, b: aa * a1 }, G.ben, g, a4 * a1) / a1);
        };
      for (let a8 of J)
        for (let a9 of a8.style.width
          ? [a8]
          : a8.classList.contains("mkh-luoi")
            ? [...a8.children]
            : []) {
          let aa = a9.style,
            ab = parseFloat(aa.width),
            ac = parseFloat(aa.height),
            ad = parseFloat(G.ben === "r" ? aa.right : aa.left);
          if (!(ab > 0 && ac > 0) || !Number.isFinite(ad) || aa.left.includes("calc")) continue;
          let ae =
            aa.bottom !== "" ? a0 - (parseFloat(aa.bottom) + ac) * C : a5 + parseFloat(aa.top) * C;
          a7(a6 + ad * C, ae, ae + ac * C);
        }
      for (let af of G.pad || []) {
        let ag = n(af);
        if (!ag) continue;
        let ah = a0 - g.sb - (R - ag.y - ag.h) * C;
        a7(a6 + (G.ben === "r" ? T - ag.x - ag.w : ag.x) * C, ah - ag.h * C, ah);
      }
    }
    let V = (Math.round((N / C) * 100) / 100) * (G.ben === "r" ? -1 : 1);
    for (let ai of J)
      V
        ? (ai.style.setProperty("--mkh-doi", V + "px"), (ai.dataset.mkhDoi = String(V)))
        : (ai.style.removeProperty("--mkh-doi"), delete ai.dataset.mkhDoi);
    for (let aj of G.pad || []) r.set(aj, V);
  }
  return r;
}
function ht(f, g, h, k, m) {
  let n = (k * m) / h.k,
    p = R - f.y * n,
    r;
  return (
    f.anchor[1] === "r" ? (r = T - f.x * n) : (r = g.ax === "c" ? f.x * n - h.ex : f.x * n),
    { x: Math.round(r - g.w / 2), y: Math.round(p - g.h / 2) }
  );
}
function pt(r) {
  let { pad: u, html: x, ctx: C } = r;
  if (!u) return null;
  let G = (() => {
      try {
        return window.localStorage;
      } catch {
        return null;
      }
    })(),
    J = new Map(H.map((ah) => [ah.id, ah])),
    N = [{}, {}, {}];
  try {
    let ah = G && JSON.parse(G.getItem(D) || "null");
    if (Array.isArray(ah) && ah.length === 3) {
      N = ah.map((ai) => (ai && typeof ai == "object" ? ai : {}));
      for (let ai of N)
        for (let [aj, ak] of Object.entries(K))
          ai[aj] && ai[aj].v !== ak && (delete ai[aj].x, delete ai[aj].y);
    }
  } catch {}
  try {
    if (G && !G.getItem(Z)) {
      let al = H.filter((am) => am.o10).map((am) => am.id);
      for (let am of N)
        (al.every((an) => am[an] && am[an].on === !1) && al.forEach((an) => delete am[an].on),
          am.chain && am.chain.on === !1 && delete am.chain.on);
      (G.getItem(D) && G.setItem(D, JSON.stringify(N)), G.setItem(Z, "1"));
    }
  } catch {}
  let V = () => Math.max(0, Math.min(2, u.opt("padPreset") | 0)),
    Y = !1,
    a0 = !1,
    a1 = !1,
    a2 = !1,
    a3 = null,
    a4 = new Set(),
    a5 = "",
    a6 = (an) => {
      let ao = u.ctl[an];
      return !!ao && !ao.el.classList.contains("is-empty") && !ao.el.classList.contains("is-out");
    };
  function a7() {
    let an = getComputedStyle(x),
      ao = parseFloat(an.getPropertyValue("--vl-fit")) || 1;
    return {
      u: 1 / ((C.mobile && typeof C.mobile.scale == "function" ? C.mobile.scale() : 1) || 1),
      fit: ao,
    };
  }
  let a8 = new Map();
  function a9() {
    let an = ag(),
      { u: ao, fit: ap } = a7(),
      aq = {},
      ar = N[V()],
      as = !a2,
      au = I.thuoc.filter((ax) => !as || a6(ax));
    ((a5 = I.thuoc.map(a6).join()), (a4 = new Set()));
    let av = new Set(),
      aw = (ax) => {
        let ay = ar[ax.id] || {},
          az = {
            ...ax,
            x: Number.isFinite(ay.x) ? ay.x : ax.x,
            y: Number.isFinite(ay.y) ? ay.y : ax.y,
          };
        if (!as) return az;
        let aA = au.indexOf(ax.id);
        return (
          I.thuoc.includes(ax.id)
            ? (a4.add(ax.id), aA < 0 && av.add(ax.id))
            : a1 && I.an.includes(ax.id) && (a4.add(ax.id), av.add(ax.id)),
          az
        );
      };
    a8 = lt(X, an, (ax) => aw(J.get(ax)));
    for (let ax of H) {
      let ay = ar[ax.id] || {},
        az = aw(ax);
      az.x += a8.get(ax.id) || 0;
      let aA = tt(az, an, ao, ap),
        aB = (ax.cum && Y) || av.has(ax.id) || !!ax.tat || (ax.o10 && a0) || (ax.combo && !a0);
      aq[ax.id] = {
        ...aA,
        scale: Number.isFinite(ay.scale) ? ay.scale : 1,
        alpha: Number.isFinite(ay.alpha) ? ay.alpha : 1,
        on: !aB && ay.on !== !1,
      };
    }
    ((a3 = { ctl: aq, joy: !0, dups: [] }), u.usePage(a3));
    for (let aC of H) {
      let aD = u.ctl[aC.id];
      aD &&
        (a8.get(aC.id)
          ? (aD.el.dataset.mkhDoi = String(a8.get(aC.id)))
          : delete aD.el.dataset.mkhDoi);
    }
    aa();
  }
  function aa() {
    for (let an of H) {
      let ao = u.ctl[an.id];
      if (!ao) continue;
      let ap = a3 && a3.ctl[an.id];
      (ao.el.style.setProperty("--mz", String(an.w * (ap ? ap.scale : 1))),
        ao.el.classList.add("mkh-dk", "mkh-dk-" + an.id),
        /^s[0-9]$/.test(an.id) && (ao.el.dataset.mkhSo = String((Number(an.id[1]) + 1) % 10)));
    }
  }
  function ab() {
    if (!a3) return !1;
    let an = ag(),
      { u: ao, fit: ap } = a7(),
      aq = {};
    for (let ar of H) {
      let as = a3.ctl[ar.id];
      if (!as) continue;
      if (a4.has(ar.id)) {
        N[V()][ar.id] && (aq[ar.id] = N[V()][ar.id]);
        continue;
      }
      let au = ht(as, ar, an, ao, ap);
      ((au.x -= a8.get(ar.id) || 0),
        (aq[ar.id] = {
          x: au.x,
          y: au.y,
          scale: as.scale,
          alpha: as.alpha,
          on:
            (ar.cum && Y) || (ar.o10 && a0) || (ar.combo && !a0)
              ? (N[V()][ar.id] || {}).on !== !1
              : as.on !== !1,
        }),
        K[ar.id] && (aq[ar.id].v = K[ar.id]),
        (I.thuoc.includes(ar.id) || I.an.includes(ar.id) || ar.id === "act" || ar.id === "sit") &&
          Math.abs(au.x - ar.x) <= 2 &&
          Math.abs(au.y - ar.y) <= 2 &&
          (delete aq[ar.id].x, delete aq[ar.id].y));
    }
    N[V()] = aq;
    try {
      G && G.setItem(D, JSON.stringify(N));
    } catch {}
    return (aa(), !0);
  }
  u.setPageHooks({
    save: ab,
    reset() {
      ((N[V()] = {}), ac(), a9());
    },
  });
  function ac() {
    try {
      G && G.setItem(D, JSON.stringify(N));
    } catch {}
  }
  (C.bus.on("settings:changed", (an) => {
    (an && an.key === "padPreset" && a9(),
      an && an.key === "padPage" && (u.opt("padPage") | 0) !== 0 && u.setOpt("padPage", 0));
  }),
    (u.opt("padPage") | 0) !== 0 && u.setOpt("padPage", 0),
    C.bus.on("pad:chuyen-cum", () => {
      ((a0 = !a0),
        !a0 && C.game && C.game.pkChain && C.game.pkChain.state.on && C.game.pkChain.stop(),
        a9());
    }));
  let ad = 0;
  (C.bus.on("pad:editing", (an) => {
    let ao = a2;
    ((a2 = !!(an && an.on)),
      a2 !== ao && (a1 || a5.includes("false")) && a9(),
      clearInterval(ad),
      an && an.on ? (ad = setInterval(aa, 300)) : aa());
  }),
    C.mobile &&
      typeof C.mobile.onChange == "function" &&
      C.mobile.onChange(() => requestAnimationFrame(a9)),
    d(() => a9()));
  let ae = "",
    af = () =>
      requestAnimationFrame(() => {
        let an = dt(x);
        an !== ae && ((ae = an), a9());
      });
  if (
    (window.addEventListener("orientationchange", af),
    window.addEventListener("resize", af),
    window.visualViewport && window.visualViewport.addEventListener("resize", af),
    screen.orientation &&
      typeof screen.orientation.addEventListener == "function" &&
      screen.orientation.addEventListener("change", af),
    typeof MutationObserver == "function" &&
      new MutationObserver(af).observe(x, { attributes: !0, attributeFilter: ["style", "class"] }),
    u.setMenu(r.menu),
    typeof MutationObserver == "function")
  ) {
    let an = new MutationObserver(() => {
      I.thuoc.map(a6).join() !== a5 && a9();
    });
    for (let ao of I.thuoc)
      u.ctl[ao] && an.observe(u.ctl[ao].el, { attributes: !0, attributeFilter: ["class"] });
  }
  return (
    a9(),
    {
      dung: a9,
      get luoi() {
        return Y;
      },
      datLuoi(ap) {
        ((Y = !!ap), r.onLuoi(Y), a9());
      },
      get gap() {
        return a1;
      },
      datGap(ap) {
        a1 !== !!ap && ((a1 = !!ap), a9());
      },
    }
  );
  function ag() {
    let ap = c(),
      aq = ut(x, ap.k);
    if (!aq) return ap;
    let ar = document.getElementById("ui"),
      as = ar ? ar.getBoundingClientRect().width : window.innerWidth;
    return { ...ap, ex: Math.round((((as - aq.sl - aq.sr) / ap.k - T) / 2) * 100) / 100 };
  }
}
export { H as a, ft as b, pt as c };
