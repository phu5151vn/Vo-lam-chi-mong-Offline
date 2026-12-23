var L = null,
  dt = new WeakMap(),
  F = new WeakMap(),
  Q = new WeakSet(),
  K = null,
  C = null;
function Vt(c) {
  C = c;
}
function ge() {
  let c = (L && L.clientWidth) || (typeof window < "u" && window.innerWidth) || 0,
    d = (L && L.clientHeight) || (typeof window < "u" && window.innerHeight) || 0;
  return { w: c, h: d };
}
function at(c) {
  let d = String(c || "").trim();
  return d.length >= 2 && (d[0] === "\x22" || d[0] === "\x27") && d[d.length - 1] === d[0]
    ? d.slice(1, -1)
    : d;
}
function N(d) {
  let g = d.dataset || {},
    h = g.place || "",
    m = g.placePair || "",
    v = 0,
    w = 0,
    x = !1,
    y = 0,
    B = 0,
    E = typeof getComputedStyle == "function" ? getComputedStyle(d) : null;
  return (
    E &&
      typeof E.getPropertyValue == "function" &&
      ((h = h || at(E.getPropertyValue("--vl-place"))),
      (m = m || at(E.getPropertyValue("--vl-pair"))),
      (v = Number.parseFloat(E.getPropertyValue("--vl-place-dx")) || 0),
      (w = Number.parseFloat(E.getPropertyValue("--vl-place-dy")) || 0),
      (x = at(E.getPropertyValue("--vl-place-reopen")) === "center"),
      (y = Number.parseFloat(E.getPropertyValue("--vl-pair-gap")) || 0),
      (B = Number.parseFloat(E.getPropertyValue("--vl-place-grow")) || 0)),
    { mode: h || "center", dx: v, dy: w, pair: m, recenter: x, gap: y, grow: B }
  );
}
function lt(c, d, g, h, l, m = l, u = 0) {
  return c === "pair-left"
    ? { x: d / 2 - u / 2 - h, y: g / 2 - l / 2 }
    : c === "pair-right"
      ? { x: d / 2 + u / 2, y: g / 2 - m / 2 }
      : { x: d / 2 - h / 2, y: g / 2 - l / 2 };
}
function H(d, g, h, m, v, w, x = !1) {
  let y = x ? Math.min(0, h - v) : 0,
    B = Math.max(0, h - v),
    E = Math.max(0, x ? m - 34 : m - w);
  return { x: Math.min(Math.max(d, y), B), y: Math.min(Math.max(g, 0), E) };
}
function we(d, g, h, l, m, u) {
  let v = Math.min(d + m, h) - Math.max(d, 0),
    w = Math.min(g + u, l) - Math.max(g, 0);
  return v >= 50 && w >= 50;
}
function ut(c, d, g, h, l = 0) {
  if (!(g > 0 && h > 0 && c > 0 && d > 0)) return 1;
  let m = Math.min((c - 4) / g, (d - 4) / h);
  if (g <= c && h <= d) {
    let u = Math.min(l, (c * 0.9) / g, (d * 0.82) / h);
    return u > 1 ? Math.floor(u * 1000) / 1000 : 1;
  }
  return Math.max(0.6, Math.floor(m * 1000) / 1000);
}
function Y(c) {
  return dt.get(c) || 1;
}
function mt(c) {
  return c !== 1 ? "scale(" + c + ")" : "none";
}
function J(c, d, g, h = 1) {
  let l = c.style;
  ((l.left = Math.round(d) + "px"),
    (l.top = Math.round(g) + "px"),
    (l.right = "auto"),
    (l.bottom = "auto"),
    (l.margin = "0"),
    (l.transform = mt(h)),
    (l.transformOrigin = h !== 1 ? "0 0" : ""),
    h !== 1 ? dt.set(c, h) : dt.delete(c));
  let m = F.get(c) || { left: "", top: "", moved: !1, w: 0, h: 0 };
  return (
    (m.left = l.left),
    (m.top = l.top),
    (m.w = c.offsetWidth || 0),
    (m.h = c.offsetHeight || 0),
    F.set(c, m),
    m
  );
}
function zt(c, d, g) {
  let h = c.style;
  ((h.left = Math.round(d) + "px"), (h.top = Math.round(g) + "px"));
  let i = F.get(c);
  i && ((i.left = h.left), (i.top = h.top));
}
function pt(c, d) {
  return (
    (c.style.left !== d.left || c.style.top !== d.top) &&
      ((d.moved = !0), (d.left = c.style.left), (d.top = c.style.top)),
    d.moved
  );
}
function tt(c) {
  return c.parentNode === L && !c.classList.contains("hidden") && c.style.display !== "none";
}
function ye(c, d) {
  if (typeof c.matches != "function") return null;
  for (let g of d) {
    if (g === c || !tt(g)) continue;
    let h = N(g);
    if (h.mode === "pair-left" && h.pair && c.matches(h.pair)) return g;
  }
  return null;
}
function xe(c) {
  if (!c.pair || !L || typeof L.querySelector != "function") return null;
  let d = null;
  try {
    d = L.querySelector(":scope > " + c.pair);
  } catch {
    d = null;
  }
  return d && tt(d) ? d : null;
}
function ht(E, G, a0) {
  if (!L || Q.has(E) || (C !== null && C(E))) return;
  let { w: a1, h: a2 } = ge();
  if (!(a1 > 0 && a2 > 0)) return;
  let a3 = N(E);
  if (a3.mode === "none") return;
  let a4 = F.get(E);
  if (!a4 && E.style.left && E.style.top) {
    Q.add(E);
    return;
  }
  let a5 = E.offsetWidth || 0,
    a6 = E.offsetHeight || 0,
    a7 = C === null ? ut(a1, a2, a5, a6, a3.grow) : 1,
    a8 = a5 * a7,
    a9 = a6 * a7,
    aa = a3.mode !== "pair-left" ? ye(E, G) : null;
  if (a4) {
    let ah = pt(E, a4),
      ai = Number.parseFloat(E.style.left) || 0,
      aj = Number.parseFloat(E.style.top) || 0,
      ak = !1;
    if (
      (a0 === "show"
        ? (ak =
            !(a3.mode === "pair-left" || aa !== null) &&
            !a3.recenter &&
            we(ai, aj, a1, a2, a8, a9) &&
            (ah || (a4.w === a8 && a4.h === a9)))
        : a0 === "resize"
          ? (ak = ah && !1)
          : (ak = ah),
      ak)
    ) {
      let al = H(ai, aj, a1, a2, a8, a9, ah);
      (al.x !== ai || al.y !== aj || Y(E) !== a7) && (J(E, al.x, al.y, a7).moved = ah);
      return;
    }
  }
  let ab = a3.mode === "pair-left" ? "pair-left" : "center",
    ac = a9,
    ad = a3.mode === "pair-left" ? a3.gap : 0;
  aa && ((ab = "pair-right"), (ac = (aa.offsetHeight || 0) * Y(aa) || a9), (ad = N(aa).gap));
  let af = lt(ab, a1, a2, a8, a9, ac, ad),
    ag = H(af.x + a3.dx, af.y + a3.dy, a1, a2, a8, a9);
  if (
    ((a4 = J(E, ag.x, ag.y, a7)),
    (a4.moved = !1),
    (E.offsetWidth || 0) !== a5 || (E.offsetHeight || 0) !== a6)
  ) {
    let am = C === null ? ut(a1, a2, E.offsetWidth || 0, E.offsetHeight || 0, a3.grow) : 1,
      an = (E.offsetWidth || 0) * am,
      ao = (E.offsetHeight || 0) * am,
      ap = lt(ab, a1, a2, an, ao, aa ? ac : ao, ad),
      aq = H(ap.x + a3.dx, ap.y + a3.dy, a1, a2, an, ao);
    J(E, aq.x, aq.y, am).moved = !1;
  }
  if (a3.mode === "pair-left" && a0 !== "size") {
    let ar = xe(a3);
    if (ar && !Q.has(ar) && N(ar).mode !== "none") {
      let as = C === null ? ut(a1, a2, ar.offsetWidth || 0, ar.offsetHeight || 0, N(ar).grow) : 1,
        au = (ar.offsetWidth || 0) * as,
        av = (ar.offsetHeight || 0) * as,
        aw = lt("pair-right", a1, a2, au, av, (E.offsetHeight || 0) * Y(E) || a9, a3.gap),
        ax = H(aw.x, aw.y, a1, a2, au, av),
        ay = F.get(ar);
      (a0 === "resize" && ay && pt(ar, ay), (J(ar, ax.x, ax.y, as).moved = !1));
    }
  }
}
function gt(c, d) {
  L && (ht(c, d, "show"), K && !Q.has(c) && K.observe(c));
}
function wt(c) {
  K && K.unobserve(c);
}
function ve(c) {
  for (let d of c) tt(d) && ht(d, c, "resize");
}
function Dt(c, d) {
  if (((L = c), typeof ResizeObserver == "function")) {
    let g = new Set(),
      h = () => {
        let l = d();
        for (let m of g) {
          let u = F.get(m);
          u &&
            tt(m) &&
            !pt(m, u) &&
            (u.w !== m.offsetWidth || u.h !== m.offsetHeight) &&
            ht(m, l, "size");
        }
        g.clear();
      };
    K = new ResizeObserver((l) => {
      g.size === 0 && requestAnimationFrame(h);
      for (let m of l) g.add(m.target);
    });
  }
  typeof window < "u" &&
    typeof window.addEventListener == "function" &&
    window.addEventListener("resize", () => ve(d()));
}
var be = 1.6,
  Me = 1.3,
  Qe = 2.2,
  St = 0.5,
  I = 4,
  Ne = 26,
  Se = 19,
  Xt = 640,
  ke = 8;
function kt(d) {
  let g = Math.max(1, d.w),
    h = Math.max(1, d.h),
    l = Math.min(d.availW / g, d.availH / h),
    m = (d.dip || be) / (d.scale > 0 ? d.scale : 1),
    u = d.max > 0 ? d.max : 1 / 0,
    v = Math.max(St, Math.min(l, m, u)),
    w = Math.floor(v * Math.max(1, d.textK || 1) * 1000) / 1000;
  return { k: w, base: v, fit: l, over: g * w > d.availW + 0.5 || h * w > d.availH + 0.5 };
}
function qt(c, d, g, h = "start") {
  if (g <= d) {
    let m = c + (d - g) / 2;
    return { at: m, lo: m, hi: m };
  }
  let l = c + d - g;
  return { at: h === "end" ? l : c, lo: l, hi: c };
}
function ot(c, d) {
  return Math.min(d.hi, Math.max(d.lo, c));
}
var W = !1,
  k = null,
  S = null,
  U = null,
  xt = 1,
  A = new Set(),
  Zt = [],
  vt = new WeakMap(),
  et = null,
  nt = null,
  bt = 0,
  Mt = "";
function Le(c) {
  return c.parentNode === k && !c.classList.contains("hidden") && c.style.display !== "none";
}
function Bt(c) {
  let d = String(c || "").trim();
  return d.length >= 2 && (d[0] === "\x22" || d[0] === "\x27") && d[d.length - 1] === d[0]
    ? d.slice(1, -1)
    : d;
}
function rt(c) {
  let d = getComputedStyle(c),
    g = Bt(d.getPropertyValue("--vl-mw"));
  g !== "fit" && g !== "float" && g !== "none" && (g = N(c).mode === "none" ? "none" : "fit");
  let h = Number.parseFloat(d.getPropertyValue("--vl-mw-max")) || 0;
  return { mode: g, max: h, hit: Bt(d.getPropertyValue("--vl-mw-hit")) };
}
var Nt = 0;
function V() {
  if (Nt > 0) return Nt;
  let c = Number.parseFloat(S ? S.style.getPropertyValue("--vl-scale") : "");
  return c > 0 ? c : 1;
}
function it() {
  let c = Number.parseFloat(S ? S.style.getPropertyValue("--vl-text-k") : "");
  return c >= 1 ? Math.min(c, 1.5) : 1;
}
function Lt() {
  let c = k.clientWidth || window.innerWidth,
    d = k.clientHeight || window.innerHeight,
    g = 0,
    h = 0;
  if (U) {
    let i = getComputedStyle(U);
    ((g = Number.parseFloat(i.paddingLeft) || 0), (h = Number.parseFloat(i.paddingTop) || 0));
  }
  return { x: g + I, y: h + I, w: Math.max(50, c - 2 * (g + I)), h: Math.max(50, d - h - 2 * I) };
}
function Oe(c, d) {
  let g = N(c);
  if (g.mode === "pair-left" && g.pair) {
    for (let h of d) if (h !== c && h.matches(g.pair)) return [c, h];
    return null;
  }
  for (let i of [...d].reverse()) {
    if (i === c) continue;
    let l = N(i);
    if (l.mode === "pair-left" && l.pair && c.matches(l.pair)) return [i, c];
  }
  return null;
}
function $t(d, g, h, l) {
  let m = d.style,
    v = Math.round(g) + "px",
    w = Math.round(h) + "px";
  (m.left !== v && (m.left = v),
    m.top !== w && (m.top = w),
    (m.right = "auto"),
    (m.bottom = "auto"),
    m.setProperty("margin", "0px", "important"),
    (m.transform = "none"),
    (m.transformOrigin = "0 0"));
  let x = String(l);
  if (m.scale !== x) {
    ((m.scale = x), m.setProperty("--vl-mw-k", x));
    let y = Math.min(1.8, Math.max(1, Ne / (Se * l * V())));
    m.setProperty("--vl-mw-close", String(Math.round(y * 100) / 100));
  }
}
function Ot(c, d) {
  for (let h of c.querySelectorAll(z)) (h.classList.add("vl-mw-close"), Gt(h));
  if (!d) return;
  let g = [];
  try {
    g = c.querySelectorAll(d);
  } catch {
    return;
  }
  for (let i of g) Gt(i);
}
function Gt(c) {
  c.classList.contains("vl-mw-hit") ||
    (c.classList.add("vl-mw-hit"),
    getComputedStyle(c).position === "static" && c.classList.add("vl-mw-rel"));
}
function Ee(c) {
  c.classList.remove("vl-mw-on", "vl-mw-back");
}
function jt() {
  if (!W || !k) return;
  ((bt = 0),
    (xt = it()),
    S.classList.toggle("vl-mw-compact", (k.clientHeight || window.innerHeight) <= Xt));
  let e = Math.round(1000 / V()) / 1000 + "px";
  S.style.getPropertyValue("--vl-mw-u") !== e && S.style.setProperty("--vl-mw-u", e);
  let a0 = Kt().filter((a8) => Le(a8)),
    a1 = new Map(),
    a2 = [];
  for (let a8 of a0) {
    let a9 = rt(a8);
    if (a9.mode === "none") {
      (Ee(a8), (a8.style.scale = ""));
      continue;
    }
    (a1.set(a8, a9), a2.push(a8));
  }
  let a3 = new Set(),
    a4 = [];
  for (let aa = a2.length - 1; aa >= 0; aa--) {
    let ab = a2[aa];
    if (a3.has(ab)) continue;
    let ac = Oe(ab, a2) || [ab];
    for (let ad of ac) a3.add(ad);
    if ((a4.push(ac), a1.get(ab).mode !== "float")) break;
  }
  for (let af of a2) (af.classList.add("vl-mw-on"), af.classList.toggle("vl-mw-back", !a3.has(af)));
  A = a3;
  let a5 = Lt(),
    a6 = V(),
    a7 = [];
  for (let ag of a4.reverse()) {
    let ah = ag.map((aw) => aw.offsetWidth || 0),
      ai = ag.map((aw) => aw.offsetHeight || 0),
      aj = ah.reduce((aw, ax) => aw + ax, 0),
      ak = Math.max(...ai);
    if (!(aj > 0 && ak > 0)) continue;
    let al = 0;
    for (let aw of ag) {
      let ax = a1.get(aw).max;
      ax > 0 && (al = al > 0 ? Math.min(al, ax) : ax);
    }
    let am = kt({ availW: a5.w, availH: a5.h, w: aj, h: ak, scale: a6, textK: xt, max: al }),
      an = am.k,
      ao = qt(a5.x, a5.w, aj * an, "end"),
      ap = qt(a5.y, a5.h, ak * an, "start"),
      aq = ag[0],
      ar = ao.at,
      as = ap.at,
      au = vt.get(aq);
    au && am.over ? ((ar = ot(au.x, ao)), (as = ot(au.y, ap))) : vt.delete(aq);
    let av = { els: ag, k: an, x: ao, y: ap, px: ar, py: as, widths: ah, over: am.over };
    (a7.push(av), Jt(av));
    for (let ay of ag) Ot(ay, a1.get(ay).hit);
  }
  ((Zt = a7), Ie());
}
function Jt(c) {
  let d = c.px;
  for (let g = 0; g < c.els.length; g++) ($t(c.els[g], d, c.py, c.k), (d += c.widths[g] * c.k));
}
function We(c) {
  return Zt.find((d) => d.els.includes(c)) || null;
}
function Ie() {
  let c = [...A].map((d) => d.className).join("|");
  if (c !== Mt) {
    if (((Mt = c), et)) {
      et.disconnect();
      for (let d of A) et.observe(d);
    }
    if (nt) {
      nt.disconnect();
      for (let g of A) nt.observe(g, { childList: !0, subtree: !0 });
    }
  }
}
function yt() {
  !W || bt || (bt = requestAnimationFrame(() => jt()));
}
function tn(c) {
  return c ? (W ? c.classList.contains("vl-mw-back") : Ut(c)) : !1;
}
function Et() {
  return W;
}
function en(m, v = null, x = {}) {
  if (!W || !k || !m) return;
  let B = (Array.isArray(m) ? m : [m]).filter((a5) => a5 && (a5.offsetWidth || 0) > 0);
  if (B.length === 0) return;
  let E = B.map((a5) => a5.offsetWidth || 0),
    G = E.reduce((a5, a6) => a5 + a6, 0),
    M = Math.max(...B.map((a5) => a5.offsetHeight || 0)),
    R = Lt(),
    T = kt({ availW: R.w, availH: R.h, w: G, h: M, scale: V(), textK: it(), dip: x.dip || Me }),
    a0 = Math.max(St, Math.floor(Math.min(Math.max(1, T.k), T.fit) * 1000) / 1000),
    a1 = G * a0,
    a2 = M * a0,
    a3,
    a4;
  (v
    ? ((a3 = v.right + I + a1 <= R.x + R.w ? v.right + I : v.left - I - a1), (a4 = v.top))
    : ((a3 = Number.parseFloat(B[0].style.left) || 0),
      (a4 = Number.parseFloat(B[0].style.top) || 0)),
    (a3 = Math.min(Math.max(a3, R.x), R.x + R.w - a1)),
    (a4 = Math.min(Math.max(a4, R.y), R.y + R.h - a2)));
  for (let a5 = 0; a5 < B.length; a5++) {
    let a6 = B[a5].style;
    ((a6.transformOrigin = "0 0"),
      (a6.scale = String(a0)),
      (a6.left = Math.round(a3) + "px"),
      (a6.top = Math.round(a4) + "px"),
      (a3 += E[a5] * a0));
  }
}
function nn(c) {
  if (!W || !k || !c) return;
  let d = c.style ? c.style.left : void 0;
  (d === "" || (typeof d == "string" && d.endsWith("%"))) && (c.style.left = "0px");
  let g = c.offsetWidth || 0,
    h = c.offsetHeight || 0;
  if (!(g > 0 && h > 0)) return;
  let l = Lt(),
    m = kt({ availW: l.w, availH: l.h, w: g, h: h, scale: V(), textK: it() }),
    u = Math.max(St, Math.floor(Math.min(m.k, m.fit) * 1000) / 1000);
  ($t(c, l.x + (l.w - g * u) / 2, l.y + (l.h - h * u) / 2, u), Ot(c, rt(c).hit));
}
var Pe = new Set(["BUTTON", "INPUT", "TEXTAREA", "SELECT", "A", "LABEL", "OPTION"]),
  Te = new Set(["button", "checkbox", "radio", "tab", "slider", "link", "menuitem"]),
  _e = new Set(["pointer", "grab", "grabbing"]);
function Re(c) {
  let d = c;
  for (; d && d.parentNode !== k;) d = d.parentNode;
  return d && d.nodeType === 1 ? d : null;
}
function Ce(c, d) {
  let g = "pan";
  for (let h = c; h && h !== d && h.nodeType === 1; h = h.parentNode) {
    if (h.classList.contains("vl-swipe")) return { kind: "control", scroller: null };
    let i = getComputedStyle(h);
    if (g === "pan") {
      if (Pe.has(h.tagName) || Te.has(h.getAttribute("role")) || _e.has(i.cursor)) g = "control";
      else {
        if (i.cursor === "move") return { kind: "head", scroller: null };
      }
    }
    if ((i.overflowY === "auto" || i.overflowY === "scroll") && h.scrollHeight > h.clientHeight + 1)
      return { kind: g, scroller: h };
  }
  return { kind: g, scroller: null };
}
function He() {
  let c = null,
    d = 0;
  k.addEventListener(
    "pointerdown",
    (l) => {
      if (!W || (l.button !== void 0 && l.button > 0)) return;
      let m = Re(l.target);
      if (!m || !A.has(m)) return;
      let v = Ce(l.target, m);
      v.kind === "head" && l.stopPropagation();
      let w = We(m),
        x = v.scroller && l.pointerType !== "touch" ? v.scroller : null;
      (!x && !(w && w.over && !v.scroller && v.kind !== "control")) ||
        (c = {
          id: l.pointerId,
          x0: l.clientX,
          y0: l.clientY,
          moved: !1,
          g: w,
          scroller: x,
          px: w ? w.px : 0,
          py: w ? w.py : 0,
          top: x ? x.scrollTop : 0,
          k: w ? w.k : 1,
        });
    },
    !0,
  );
  let g = (l) => {
      if (!c || l.pointerId !== c.id) return;
      let m = l.clientX - c.x0,
        u = l.clientY - c.y0;
      if (!c.moved && Math.hypot(m, u) < ke) return;
      if (((c.moved = !0), c.scroller)) {
        c.scroller.scrollTop = c.top - u / c.k;
        return;
      }
      let v = c.g;
      ((v.px = ot(c.px + m, v.x)),
        (v.py = ot(c.py + u, v.y)),
        vt.set(v.els[0], { x: v.px, y: v.py }),
        Jt(v));
    },
    h = (i) => {
      !c || i.pointerId !== c.id || (c.moved && (d = performance.now() + 400), (c = null));
    };
  (document.addEventListener("pointermove", g),
    document.addEventListener("pointerup", h),
    document.addEventListener("pointercancel", h),
    k.addEventListener(
      "click",
      (i) => {
        performance.now() < d && ((d = 0), i.stopPropagation(), i.preventDefault());
      },
      !0,
    ));
}
function on(c) {
  if (
    typeof document > "u" ||
    !document.documentElement ||
    !document.documentElement.classList.contains("vl-touch")
  )
    return !1;
  try {
    let d = new URLSearchParams(window.location.search);
    if (d.get("mw") === "0") return !1;
    let g = Number.parseFloat(d.get("vlscale") || "");
    Nt = g >= 0.3 && g <= 1 ? g : 0;
  } catch {}
  if (
    ((W = !0),
    (k = c),
    (S = document.documentElement),
    S.classList.add("vl-mw"),
    S.classList.toggle("vl-mw-compact", (k.clientHeight || window.innerHeight) <= Xt),
    S.style.setProperty("--vl-mw-u", Math.round(1000 / V()) / 1000 + "px"),
    (U = document.createElement("div")),
    (U.className = "vl-mw-probe"),
    document.body.append(U),
    Vt((h) => h.classList.contains("vl-mw-on") || rt(h).mode !== "none"),
    Yt(() => jt()),
    window.addEventListener("resize", yt),
    typeof MutationObserver == "function")
  ) {
    new MutationObserver(() => {
      (it() !== xt && (Mt = ""), yt());
    }).observe(S, { attributes: !0, attributeFilter: ["style", "class"] });
    let h = 0;
    nt = new MutationObserver(() => {
      h ||
        (h = requestAnimationFrame(() => {
          h = 0;
          for (let i of A) Ot(i, rt(i).hit);
        }));
    });
  }
  return (typeof ResizeObserver == "function" && (et = new ResizeObserver(() => yt())), He(), !0);
}
var Fe = 34,
  Qt = 'button, input, textarea, select, a, label, [contenteditable="true"], .vsb, [data-nodrag]';
function te(c) {
  if (c.drag === "off" || (c.mode === "none" && c.drag !== "on")) return !1;
  let d = c.band > 0 ? c.band : Fe;
  return (
    !c.blocked && c.offsetY >= 0 && c.offsetY < d && c.cursor !== "move" && c.cursor !== "pointer"
  );
}
function Ae(c, d) {
  return c || d === "on";
}
function Ve(c, d) {
  let g = (l) => {
      let m = d;
      for (; m && m.parentNode !== l;) m = m.parentNode;
      return m || null;
    },
    h = g(c);
  return h && h.classList && h.classList.contains("vl-pop-veil") ? g(h) : h;
}
function Wt(c) {
  let d = typeof getComputedStyle == "function" ? getComputedStyle(c) : null;
  return !d || typeof d.getPropertyValue != "function"
    ? { drag: "", band: 0 }
    : {
        drag: String(d.getPropertyValue("--vl-drag") || "").trim(),
        band: Number.parseFloat(d.getPropertyValue("--vl-drag-band")) || 0,
      };
}
function ee(d, g, h) {
  if (
    !h ||
    typeof h.clientY != "number" ||
    (h.button !== void 0 && h.button !== 0) ||
    Et() ||
    typeof getComputedStyle != "function" ||
    typeof g.getBoundingClientRect != "function"
  )
    return !1;
  let l = h.target;
  if (!l || l.nodeType !== 1 || (l.closest && l.closest(Qt))) return !1;
  for (let v = l; v && v !== d && v.nodeType === 1; v = v.parentNode) {
    let w = getComputedStyle(v).cursor;
    if (w === "move") return !0;
    if (w === "pointer") return !1;
    if (v === g) break;
  }
  let m = g.getBoundingClientRect(),
    u = g.offsetWidth > 0 ? m.width / g.offsetWidth : 1;
  return te({
    ...Wt(g),
    mode: N(g).mode,
    offsetY: ((h.clientY || 0) - m.top) / (u || 1),
    cursor: getComputedStyle(l).cursor,
    blocked: !1,
  });
}
function ne(c, d) {
  if (!c || typeof c.addEventListener != "function" || typeof window > "u") return;
  let g = null;
  (c.addEventListener("pointerdown", (m) => {
    let v = m.target;
    if (m.button !== 0 || Et() || (v && v.closest && v.closest(Qt))) return;
    let w = Ve(c, m.target);
    if (!w || !Ae(w.parentNode === c && d(w), Wt(w).drag)) return;
    let x = w.getBoundingClientRect(),
      y = w.offsetWidth > 0 ? x.width / w.offsetWidth : 1,
      B = Y(w);
    if (
      !te({
        ...Wt(w),
        mode: N(w).mode,
        offsetY: (m.clientY - x.top) / (y || 1),
        cursor:
          typeof getComputedStyle == "function" && v.nodeType === 1
            ? getComputedStyle(v).cursor
            : "",
        blocked: !1,
      })
    )
      return;
    let E = (y || 1) / B;
    ((g = {
      win: w,
      dx: (m.clientX - x.left) / E,
      dy: (m.clientY - x.top) / E,
      k: E || 1,
      own: B,
      id: m.pointerId,
    }),
      m.preventDefault());
  }),
    window.addEventListener("pointermove", (m) => {
      if (!g || m.pointerId !== g.id) return;
      let v = c.getBoundingClientRect(),
        x = c.clientWidth || 0,
        y = c.clientHeight || 0,
        B = (g.win.offsetWidth || 0) * g.own,
        E = (g.win.offsetHeight || 0) * g.own,
        G = (m.clientX - v.left) / g.k - g.dx,
        M = (m.clientY - v.top) / g.k - g.dy,
        R = H(G, M, x, y, B, E, !0),
        T = g.win.style;
      ((T.left = Math.round(R.x) + "px"),
        (T.top = Math.round(R.y) + "px"),
        (T.right = "auto"),
        (T.bottom = "auto"),
        (T.margin = "0"),
        (T.transform = mt(g.own)));
    }));
  let h = (i) => {
    g && (!i || i.pointerId === g.id) && (g = null);
  };
  (window.addEventListener("pointerup", h), window.addEventListener("pointercancel", h));
}
var Ft = 40,
  At = 54,
  Tt = new WeakSet(),
  ze = 2,
  De = At - Ft + 1,
  qe = 2000,
  p = null,
  f = [],
  It = new WeakMap(),
  st = null,
  ce = [],
  P = new WeakMap(),
  $ = new WeakMap(),
  ct = new WeakMap(),
  X = null,
  D = null,
  _t = null;
function Yt(c) {
  ce.push(c);
}
function ft() {
  for (let c of ce) c(f);
  for (let d of q.slice()) f.includes(d.owner) || (q.splice(q.indexOf(d), 1), d.fn());
}
function Kt() {
  return f;
}
var q = [];
function un(c) {
  for (let d = f.length - 1; d >= 0; d--) if (O(f[d]) && (!c || f[d].contains(c))) return f[d];
  return null;
}
function dn(c, d) {
  if (!c) return () => {};
  let g = { owner: c, fn: d };
  return (
    q.push(g),
    () => {
      let h = q.indexOf(g);
      h >= 0 && q.splice(h, 1);
    }
  );
}
function fe(c) {
  let d = It.get(c);
  if (d === void 0) {
    if (c.dataset && c.dataset.stack === "none") return (It.set(c, !1), !1);
    let g = Number.parseInt(getComputedStyle(c).zIndex, 10);
    if (Number.isNaN(g)) return !1;
    ((d = g >= Ft && g <= At), It.set(c, d));
  }
  return d;
}
function O(c) {
  return c.parentNode === p && !c.classList.contains("hidden") && c.style.display !== "none";
}
function Z() {
  return typeof performance < "u" && typeof performance.now == "function"
    ? performance.now()
    : Date.now();
}
function Pt(c) {
  return !!(c.dataset && c.dataset.stack === "modal");
}
function Be(c) {
  let d = $.get(c) || P.get(c);
  return d && d !== c && f.includes(d) ? d : null;
}
function oe(c) {
  let d = $.get(c);
  return d && d !== c && f.includes(d) ? d : null;
}
function ae(c, d) {
  let g = oe(c);
  for (let h = 0; g && h < 64; h++) {
    if (g === d) return !0;
    g = oe(g);
  }
  return !1;
}
function pn(c, d) {
  d && d !== c ? $.set(c, d) : $.delete(c);
}
function mn(c, d) {
  let g = (d || []).filter((h) => h && h !== c);
  g.length > 0 ? ct.set(c, g) : ct.delete(c);
}
function re(c) {
  let d = [],
    g = Be(c);
  g && d.push(g);
  for (let h of ct.get(c) || []) !d.includes(h) && f.includes(h) && d.push(h);
  return d;
}
function Rt(c, d) {
  let g = new Set([c]),
    h = re(c);
  for (let l = 0; h.length > 0 && l < 64; l++) {
    let m = [];
    for (let u of h) {
      if (u === d) return !0;
      g.has(u) || (g.add(u), m.push(...re(u)));
    }
    h = m;
  }
  return !1;
}
function le(c) {
  let d = D;
  if (
    !d ||
    !d.win ||
    d.win === c ||
    Z() - d.t > qe ||
    !f.includes(d.win) ||
    (ct.get(d.win) || []).includes(c)
  )
    return;
  let g = d.win;
  for (let h = 0; g && h < 64; h++) {
    let i = P.get(g);
    if (i === c) {
      P.delete(g);
      return;
    }
    g = i;
  }
  P.set(c, d.win);
}
function Ge(c) {
  let d = typeof c.className == "string" ? c.className : "";
  return /(^|[\s-])menu(\s|$)/.test(d) && Ye(c);
}
function Ye(c) {
  if (typeof getComputedStyle != "function") return !1;
  let d = Number.parseInt(getComputedStyle(c).zIndex, 10);
  return !Number.isNaN(d) && d > At;
}
function ue(c) {
  P.delete(c);
  for (let d of f) P.get(d) === c && P.delete(d);
}
function de(c, d = !1) {
  let g = [c];
  for (let u of f) u !== c && (d ? ae(u, c) : Rt(u, c)) && g.push(u);
  let h = g.slice(1),
    l = [c];
  for (; h.length > 0;) {
    let v = h.findIndex((w) => !h.some((x) => x !== w && Rt(w, x)));
    l.push(...h.splice(Math.max(0, v), 1));
  }
  let m = f.filter((w) => !l.includes(w)).concat(l);
  return (
    m.some(Pt) && (m = m.filter((w) => !Pt(w)).concat(m.filter(Pt))),
    m.every((w, x) => w === f[x]) ? !1 : (f.splice(0, f.length, ...m), !0)
  );
}
function pe() {
  if (!p) return null;
  for (let c of p.children) if (c.dataset && c.dataset.stackFloor && O(c)) return c;
  return null;
}
function me(c) {
  (f.push(c), pe() && Tt.add(c));
}
function j() {
  let c = pe(),
    d = [];
  if (c) {
    let l = Number.parseInt(getComputedStyle(c).zIndex, 10);
    for (let m of f)
      if (Tt.has(m) && Number.isFinite(l)) {
        d.push(m);
        let u = String(l + ze);
        m.style.zIndex !== u && (m.style.zIndex = u);
      }
  } else {
    for (let v of f) Tt.delete(v);
  }
  let g = d.length > 0 ? f.filter((w) => !d.includes(w)) : f,
    h = Math.max(0, g.length - De);
  for (let w = 0; w < g.length; w++) {
    let x = String(Ft + Math.max(0, w - h));
    g[w].style.zIndex !== x && (g[w].style.zIndex = x);
  }
  (h > 0 && ie(g, h + 1), ie(d, d.length));
}
function ie(c, d) {
  if (!(!p || typeof p.insertBefore != "function"))
    for (let g = 1; g < d; g++) {
      let h = c[g - 1],
        i = c[g];
      typeof h.compareDocumentPosition == "function" &&
        h.compareDocumentPosition(i) & 2 &&
        p.insertBefore(i, h.nextSibling);
    }
}
function he(c) {
  let d = f.indexOf(c);
  if (O(c)) d < 0 && fe(c) && (me(c), le(c), de(c), j(), gt(c, f), ft());
  else {
    if (d >= 0) {
      (f.splice(d, 1), ue(c), (c.style.zIndex = ""), j(), wt(c), ft());
      for (let g of f.slice())
        if ($.get(g) === c && O(g)) {
          let h = g.querySelector(z);
          h && h.click();
        }
    }
  }
}
function se(c) {
  c.nodeType === 1 &&
    (st && st.observe(c, { attributes: !0, attributeFilter: ["class", "style"] }), he(c));
}
function Ct(c, d, g = !1) {
  if (!p || !c || c.parentNode !== p || !O(c)) return;
  let h = f.indexOf(c);
  (h < 0 && !fe(c)) ||
    (h < 0 && me(c), d && le(c), !(!de(c, g) && h >= 0) && (j(), h < 0 && gt(c, f), ft()));
}
function hn(c) {
  (c && c === _t) || Ct(c, !0);
}
function Ut(c) {
  if (!p || !c) return !1;
  let d = f.indexOf(c);
  if (d < 0 || !O(c)) return !1;
  let g = (l) => (typeof l.getBoundingClientRect == "function" ? l.getBoundingClientRect() : null),
    h = g(c);
  for (let l = d + 1; l < f.length; l++) {
    let m = f[l];
    if (!O(m) || Rt(m, c)) continue;
    let u = g(m);
    if (
      !h ||
      !u ||
      (u.width > 0 &&
        u.height > 0 &&
        u.left < h.right &&
        u.right > h.left &&
        u.top < h.bottom &&
        u.bottom > h.top)
    )
      return !0;
  }
  return !1;
}
var z = '[class$="-close"], [class*="-close "]';
function Ke() {
  if (!p || p.classList.contains("it-mode-pick") || p.classList.contains("it-mode-picker"))
    return !1;
  for (let c = f.length - 1; c >= 0; c--) {
    let d = f[c];
    if (!O(d)) continue;
    let g = d.querySelector(z);
    if (g) return (g.click(), !0);
  }
  return !1;
}
var Ht = null;
function gn(c) {
  Ht = c;
}
function wn() {
  return Ht && Ht() ? !0 : Ke();
}
var Ue =
    ".eq-forge, .eq-synth, .eq-gem, .eq-repair, .am-refine, .am-inlay, .am-thanlong, .it-shop, .mch-cua-hang, .mch-sua, .it-depot, .sj-window, .pb-win-select, .sg-cannon, .mphao, .cp-reset, .tg-squirrel, .tg-gold, .tg-friend",
  Xe = ".tg-squirrel, .tg-gold, .tg-friend";
function yn(c) {
  if (!p) return 0;
  let d = !c || c.tay !== !1,
    g = 0;
  for (let h of f.slice()) {
    if (
      !O(h) ||
      typeof h.matches != "function" ||
      !h.matches(Ue) ||
      (h.dataset && h.dataset.giuKhiDi) ||
      (!d && h.matches(Xe))
    )
      continue;
    let i = h.querySelector(z);
    i && (i.click(), g++);
  }
  return g;
}
function xn() {
  if (!p) return 0;
  let c = 0;
  for (let d of f.slice().reverse()) {
    if (!O(d)) continue;
    let g = d.querySelector(z);
    g && (g.click(), c++);
  }
  return c;
}
function Ze() {
  let d = X,
    g = d.win.offsetLeft || 0,
    h = d.win.offsetTop || 0,
    l = g - d.x,
    m = h - d.y;
  if (!(!l && !m)) {
    ((d.x = g), (d.y = h));
    for (let u of f) {
      if (!ae(u, d.win) || !O(u)) continue;
      let v = Number.parseFloat(u.style.left),
        w = Number.parseFloat(u.style.top);
      Number.isFinite(v) &&
        Number.isFinite(w) &&
        /px$/.test(u.style.left) &&
        /px$/.test(u.style.top) &&
        zt(u, v + l, w + m);
    }
  }
}
function vn(c) {
  ((p = c),
    Dt(p, () => f),
    ne(p, (g) => f.includes(g)),
    p.addEventListener(
      "pointerdown",
      (g) => {
        let h = g.target;
        for (; h && h.parentNode !== p;) h = h.parentNode;
        if (h && f.includes(h)) {
          D = { win: h, t: Z() };
          let l = ee(p, h, g);
          (Ct(h, !1, l),
            (_t = h),
            setTimeout(() => {
              _t = null;
            }, 0),
            (X = l ? { win: h, x: h.offsetLeft || 0, y: h.offsetTop || 0 } : null));
          return;
        }
        let i = D;
        ((D = !!(h && i && i.win && f.includes(i.win) && Ge(h))
          ? { win: i.win, t: Z() }
          : { win: null, t: Z() }),
          h && Ct(h, !1));
      },
      !0,
    ));
  let d = p.ownerDocument || (typeof document < "u" ? document : null);
  if (d && typeof d.addEventListener == "function") {
    let g = () => {
      X = null;
    };
    (d.addEventListener("pointerup", g, !0),
      d.addEventListener("pointercancel", g, !0),
      d.addEventListener(
        "pointerdown",
        (h) => {
          (h.target && typeof p.contains == "function" && p.contains(h.target)) || (D = null);
        },
        !0,
      ),
      d.addEventListener(
        "keydown",
        (h) => {
          let i = h.target;
          for (; i && i.parentNode !== p;) i = i.parentNode;
          D = i && f.includes(i) ? { win: i, t: Z() } : null;
        },
        !0,
      ));
  }
  if (typeof MutationObserver == "function") {
    ((st = new MutationObserver((h) => {
      for (let l of h) {
        if (l.type === "attributes") {
          (he(l.target),
            l.target.dataset && l.target.dataset.stackFloor && j(),
            X && l.target === X.win && Ze());
          continue;
        }
        for (let m of l.addedNodes) se(m);
        for (let s of l.removedNodes) {
          let u = f.indexOf(s);
          u >= 0 && s.parentNode !== p && (f.splice(u, 1), ue(s), j(), wt(s), ft());
        }
      }
    })),
      st.observe(p, { childList: !0 }));
    for (let h of p.children) se(h);
  }
}
export {
  Y as a,
  mt as b,
  Yt as c,
  Kt as d,
  un as e,
  dn as f,
  pn as g,
  mn as h,
  hn as i,
  Ut as j,
  Ke as k,
  gn as l,
  wn as m,
  yn as n,
  xn as o,
  vn as p,
  Me as q,
  Qe as r,
  tn as s,
  Et as t,
  en as u,
  nn as v,
  on as w,
};
