import { f as c } from "./chunk-QFW2SN56.js";
import { t as d } from "./chunk-ENOQP7AN.js";
import { a as e } from "./chunk-22EERFU2.js";
var se = 30,
  re = 30000,
  lt = 15,
  ct = 18,
  ce = 100,
  V = [
    { id: 0, label: "Thường" },
    { id: 1, label: "Thế giới" },
  ],
  J,
  u,
  F,
  C,
  q,
  Z,
  y,
  at = 0,
  It = !1,
  Ot = 0,
  M = { onSubmit: null, onMessage: null, system: null, outgoing: [], links: [] };
function le(f) {
  for (let h of M.outgoing) f = h(f);
  return f;
}
function dt(f, j, k = []) {
  let m = [];
  for (let p of [...k, ...M.links])
    for (let r of j.matchAll(p.pattern)) m.push({ at: r.index, m: r, kind: p });
  m.sort((v, w) => v.at - w.at);
  let n = 0,
    o = (v) => {
      if (v > n) {
        let w = document.createElement("span");
        ((w.textContent = j.slice(n, v)), f.appendChild(w));
      }
    };
  for (let v of m) {
    if (v.at < n) continue;
    let w = v.kind.node(v.m);
    w && (o(v.at), f.appendChild(w), (n = v.at + v.m[0].length));
  }
  o(j.length);
}
function _(f, h) {
  let j = document.createElement(f);
  return ((j.className = h), j);
}
function Nt(f, j, k) {
  let m = Math.max(0, f - 2 * ct);
  if (!(j > f + 1) || m <= 0) return { show: !1, top: ct, height: m };
  let n = Math.max(8, Math.min(m, Math.round((f / j) * m))),
    o = j - f,
    p = o > 0 ? Math.max(0, Math.min(1, k / o)) : 0;
  return { show: !0, top: ct + Math.round((m - n) * p), height: n };
}
var ae = 3;
function Ht() {
  let f = Math.round((u.scrollTop || 0) / lt) * lt;
  f !== u.scrollTop && (u.scrollTop = f);
}
function B() {
  if (!Z || !u) return;
  let f = Nt(u.clientHeight || 0, u.scrollHeight || 0, u.scrollTop || 0);
  (Z.classList.toggle("hidden", !f.show),
    (y.style.top = f.top + "px"),
    (y.style.height = f.height + "px"));
}
function he() {
  u && ((u.scrollTop = u.scrollHeight), B());
}
function Ve(f) {
  F &&
    (F.appendChild(f),
    F.classList.remove("hidden"),
    (F.scrollTop = F.scrollHeight),
    clearTimeout(Ot),
    (Ot = setTimeout(() => {
      (F.replaceChildren(), F.classList.add("hidden"));
    }, re)));
}
function fe() {
  Z = _("div", "chat-scroll hidden");
  let f = _("button", "chat-scroll-up"),
    j = _("button", "chat-scroll-down");
  ((y = _("div", "chat-scroll-slip")),
    (f.type = "button"),
    (j.type = "button"),
    f.setAttribute("aria-label", "Cuộn lên"),
    j.setAttribute("aria-label", "Cuộn xuống"),
    Z.append(_("div", "chat-scroll-track"), f, j, y));
  let k = 0,
    m = () => {
      (clearInterval(k), (k = 0));
    },
    n = (r) => (x) => {
      if (x.button !== void 0 && x.button !== 0) return;
      let z = () => {
        ((u.scrollTop += r * lt), B());
      };
      (z(), m(), (k = setInterval(z, ce)));
    };
  for (let [r, v] of [
    [f, -1],
    [j, 1],
  ])
    (r.addEventListener("pointerdown", n(v)),
      r.addEventListener("pointerup", m),
      r.addEventListener("pointerleave", m),
      r.addEventListener("pointercancel", m),
      r.addEventListener("click", () => r.blur()));
  let o = null;
  (y.addEventListener("pointerdown", (x) => {
    (x.button !== void 0 && x.button !== 0) ||
      ((o = { y: x.clientY, top: u.scrollTop }),
      y.classList.add("is-down"),
      typeof y.setPointerCapture == "function" &&
        x.pointerId !== void 0 &&
        y.setPointerCapture(x.pointerId));
  }),
    y.addEventListener("pointermove", (x) => {
      if (!o) return;
      let z = u.clientHeight || 0,
        E = Nt(z, u.scrollHeight || 0, 0),
        G = z - 2 * ct - E.height;
      G > 0 && ((u.scrollTop = o.top + ((x.clientY - o.y) / G) * (u.scrollHeight - z)), Ht(), B());
    }));
  let p = () => {
    ((o = null), y.classList.remove("is-down"));
  };
  return (y.addEventListener("pointerup", p), y.addEventListener("pointercancel", p), Z);
}
function tn(f) {
  ((J = _("div", "chat-panel hidden")),
    (F = _("div", "chat-horn hidden")),
    (u = _("div", "chat-log")),
    (q = _("div", "chat-tabs")));
  let h = _("div", "chat-input-row");
  ((C = _("input", "chat-input")),
    (C.type = "text"),
    (C.maxLength = 90),
    (C.autocomplete = "off"),
    C.setAttribute("enterkeyhint", "send"),
    h.append(C),
    J.append(_("div", "chat-bg"), F, fe(), u, q, h),
    f.appendChild(J),
    u.addEventListener("scroll", B),
    typeof window < "u" &&
      typeof window.addEventListener == "function" &&
      (window.addEventListener(
        "wheel",
        (j) => {
          if (J.classList.contains("hidden")) return;
          let k = u.getBoundingClientRect();
          j.clientX >= k.left &&
            j.clientX < k.right &&
            j.clientY >= k.top &&
            j.clientY < k.bottom &&
            ((u.scrollTop += Math.sign(j.deltaY) * ae * lt), Ht(), B());
        },
        { passive: !0 },
      ),
      window.addEventListener("resize", B)));
  for (let j of V) q.appendChild(kt(j));
  (C.addEventListener("keydown", (k) => {
    k.key === "Enter"
      ? (k.stopPropagation(), pe(C.value) && (C.value = ""))
      : k.key === "Escape" && (k.stopPropagation(), C.blur());
  }),
    e.on("chat", (k) => {
      if (M.onMessage && M.onMessage(k)) return;
      let { channel: m, name: n, text: o } = k,
        p = V.find((r) => r.id === m)?.label ?? "Kênh " + m;
      ue("『" + p + "』\x20", n, "\x20：", { rich: String(o) });
    }),
    document.addEventListener("keydown", (k) => {
      It && k.key === "Enter" && document.activeElement !== C && (k.preventDefault(), C.focus());
    }));
}
function pe(f) {
  let h = le(String(f).trim());
  if (!h) return !1;
  let j = V.find((k) => k.id === at);
  return (
    (M.onSubmit && M.onSubmit(h)) ||
      (j && j.send ? j.send(h) : e.emit("ui:chat", { channel: at, text: h })),
    !0
  );
}
function en() {
  ((It = !0), J.classList.remove("hidden"), B());
}
function kt(f) {
  let h = document.createElement("button");
  return (
    (h.type = "button"),
    (h.className = "chat-tab" + (f.id === at ? " active" : "")),
    (h.textContent = f.label),
    (h.dataset.ch = f.id),
    h.addEventListener("click", () => de(f.id)),
    h
  );
}
function ue(...f) {
  let h = document.createElement("div");
  h.className = "chat-line";
  for (let j of f) {
    let k = document.createElement("span");
    (typeof j == "string" ? (k.textContent = j) : dt(k, j.rich), h.appendChild(k));
  }
  for (u.appendChild(h); u.children.length > se;) u.removeChild(u.firstChild);
  he();
}
function de(f) {
  ((at = f),
    q.querySelectorAll(".chat-tab").forEach((h) => {
      h.classList.toggle("active", Number(h.dataset.ch) === f);
    }));
}
function nn(f) {
  V.some((h) => h.id === f.id) || (V.push(f), q && (M.onSubmit || q.appendChild(kt(f))));
}
function At(f) {
  let h = 0,
    j = () => {
      ((h = 0), f());
    },
    k = () => {
      typeof requestAnimationFrame != "function" ? f() : h || (h = requestAnimationFrame(j));
    };
  return (
    (k.huy = () => {
      h && (cancelAnimationFrame(h), (h = 0));
    }),
    k
  );
}
function sn(f) {
  if (typeof requestAnimationFrame != "function") {
    f.blur();
    return;
  }
  f.__boTieuDiem ||
    (f.__boTieuDiem = requestAnimationFrame(() => {
      ((f.__boTieuDiem = 0), document.activeElement === f && f.blur());
    }));
}
var mt = "vlcm_an_tb_",
  K = 0,
  gt = new Set();
function me() {
  try {
    let f = window.localStorage.getItem(mt + K);
    return f ? new Set(JSON.parse(f)) : new Set();
  } catch {
    return gt;
  }
}
var ln = () => K,
  wt = (f) => gt.has(f);
function an() {
  try {
    return window.localStorage.getItem(mt + "goiy_" + K) === "1";
  } catch {
    return !0;
  }
}
function hn() {
  try {
    window.localStorage.setItem(mt + "goiy_" + K, "1");
  } catch {}
}
e.on("self:info", (f) => {
  let h = f && f.id > 0 ? f.id : 0;
  h !== K && ((K = h), (gt = me()), e.emit("an-tb:doi", {}));
});
var Ft = { on: !1 },
  ge = 3,
  Bt = 4,
  we = 5,
  Yt = 6,
  ve = 7,
  Xt = 8,
  xe = 22,
  Te = 23,
  Le = 24,
  Ut = 26,
  Ee = 25,
  be = "Lệnh GM",
  Ce = 10,
  ye = 40000,
  Wt = 5000,
  Rt = 100,
  Dt = 5,
  _e = 2,
  Me = 40,
  Se = 4,
  Oe = 250,
  vt = 3700,
  Ie = 8000,
  xt = 5,
  ht = 26,
  Ne = 4,
  He = 3000,
  ke = 55,
  Tt = 5,
  Ae = 10,
  Fe = 60,
  We = 4,
  Re = 1500,
  zt = 500,
  De = { vaoDanhSach: !1 },
  ze = new Set([Bt, Yt, Ut, Xt]),
  Pe =
    "#game, .vl-stick, .vl-joy, .vl-pad-cancel, .vl-ctl-attack, .vl-ctl-skill, .vl-ctl-jump, .vl-ctl-fly, .vl-ctl-chain, .vl-ctl-tab, .vl-ctl-lock, .vl-ctl-counter, .vl-ctl-auto, .vl-ctl-mount",
  Ge = 3000;
function g(f, h) {
  let j = document.createElement("div");
  return ((j.className = f), h && h.appendChild(j), j);
}
function tt() {
  let f = typeof document < "u" ? document.documentElement : null;
  if (!f || !f.classList || !f.classList.contains("vl-touch")) return 1;
  let h = Number.parseFloat(f.style.getPropertyValue("--vl-text-k"));
  return h > 0 ? h : 1;
}
function D() {
  let f = typeof document < "u" ? document.documentElement : null;
  return !!(f && f.classList && f.classList.contains("vl-touch"));
}
var Be = 0.82,
  Pt = 12;
function Ye(f, h) {
  let j = (h * Be) / 1.5 / tt();
  if (!(j > 0)) return;
  f.style.whiteSpace = "nowrap";
  for (let m = 36; m >= Pt; m--)
    if (
      ((f.style.fontSize = m + "px"),
      (f.style.lineHeight = Math.round(m * 1.14) + "px"),
      Math.max(f.offsetWidth, f.scrollWidth) <= j)
    )
      return;
  let k = (Pt * j) / Math.max(f.offsetWidth, f.scrollWidth);
  for (let n = 0; n < 4; n++) {
    ((f.style.fontSize = k + "px"), (f.style.lineHeight = Math.round(k * 1.14 * 10) / 10 + "px"));
    let o = Math.max(f.offsetWidth, f.scrollWidth);
    if (o <= j) return;
    k *= (j / o) * 0.99;
  }
}
function Xe(f, h) {
  if (!h) {
    f.remove();
    return;
  }
  (f.classList.add("tip-out"), setTimeout(() => f.remove(), Oe));
}
var Gt = () => {};
function xn(f) {
  let m = 0,
    n = 0,
    o = 0;
  typeof document < "u" &&
    document.addEventListener(
      "pointerdown",
      (aI) => {
        m = Date.now();
        let aJ = aI && aI.target;
        (aJ && typeof aJ.closest == "function" && aJ.closest(Pe)) || (n = m);
      },
      !0,
    );
  function p(aI, aJ) {
    return aI.beQuan
      ? !1
      : aI.noi === !0
        ? !0
        : aI.tuBao
          ? !1
          : aI.tuCo
            ? aJ - o <= zt
            : aI.srv && ze.has(aI.type)
              ? !1
              : aJ - (aI.srv ? n : m) <= Re;
  }
  let r = g("tip-right hidden", f),
    G = g("tip-right-body t-sys-tip", r),
    I = [],
    P = 0;
  function a0(aI, aJ) {
    aJ.includes("ξ") ? dt(aI, aJ) : (aI.textContent = aJ);
  }
  function a1(aI, aJ = !0, aK = !1) {
    let aL = D() ? 0 : Ce;
    for (I.push({ text: aI, noi: aJ, tuCo: aK, at: Date.now() }); I.length > aL + 1;) I.shift();
    G.textContent = "";
    for (let aM of I) a0(g("tip-right-line" + (aM.noi ? "" : " tip-tu-co"), G), aM.text);
    (r.classList.remove("hidden"),
      r.classList.add("tip-right-fade"),
      r.classList.toggle("tip-lai"),
      clearTimeout(P),
      (P = setTimeout(() => {
        ((I.length = 0), (G.textContent = ""), r.classList.add("hidden"));
      }, ye)));
  }
  function a2(aI) {
    I.forEach((aJ, aK) => {
      if (aJ.tuCo && !aJ.noi && aI - aJ.at <= zt) {
        aJ.noi = !0;
        let aL = G.children[aK];
        aL && aL.classList.remove("tip-tu-co");
      }
    });
  }
  let a3 = g("tip-roll hidden", f),
    a4 = g("tip-roll-strip", a3),
    a5 = g("tip-center-up t-tip-center-up hidden", f),
    a6 = g("tip-switch", f),
    a7 = g("tip-center", f),
    a8 = g("tip-foot", f),
    a9 = [];
  function aa(aI, aJ) {
    return aI.lift + Rt * Math.min(1, Math.max(0, aJ - aI.at) / Wt);
  }
  function ab(aI, aJ) {
    let aK = a9.indexOf(aI);
    (aK >= 0 && a9.splice(aK, 1), clearTimeout(aI.timer), Xe(aI.el, aJ));
  }
  function ac() {
    let aI = tt(),
      aJ = a6.offsetTop + ht * aI + We;
    return Math.max(Me, (a8.offsetTop - aJ) / aI - Rt);
  }
  function ad(aI) {
    let aJ = Number.parseFloat(getComputedStyle(aI[0].firstChild).lineHeight) || 16,
      aK = Math.max(1, Math.floor((f.clientHeight - a8.offsetTop - Se) / tt() / aJ));
    for (let aL of aI) {
      let aM = aL.firstChild.style;
      ((aM.display = "-webkit-box"),
        (aM.webkitBoxOrient = "vertical"),
        (aM.webkitLineClamp = String(aK)),
        (aM.overflow = "hidden"));
    }
  }
  let af = [],
    ag = At(ai);
  function ah(aI, aJ = !0) {
    (af.push({ text: aI, noi: aJ }), af.length > Dt && af.shift(), ag());
  }
  function ai() {
    let aI = af.splice(0).map(({ text: aM, noi: aN }) => {
      let aO = g("tip-foot-line" + (aN ? "" : " tip-tu-co"), a8),
        aP = g("tip-foot-rise t-tip-foot", aO);
      return ((aP.textContent = aM), aO);
    });
    D() && aI.length && ad(aI);
    let aJ = aI.map((aM) => aM.offsetHeight || ht),
      aK = aI.length === 0 ? 0 : ac(),
      aL = Date.now();
    aI.forEach((aM, aN) => {
      let aO = aJ[aN],
        aP = a9[a9.length - 1];
      if (aP) {
        let aR = aP.h + _e - aa(aP, aL);
        if (aR > 0) {
          for (let aS of a9) ((aS.lift += aR), (aS.el.style.top = -aS.lift + "px"));
        }
      }
      let aQ = { el: aM, at: aL, lift: 0, h: aO, timer: 0 };
      for (
        aQ.timer = setTimeout(() => ab(aQ, !1), Wt), a9.push(aQ);
        a9.length > Dt || (a9.length > 1 && a9[0].lift > aK);
      )
        ab(a9[0], !0);
    });
  }
  function aj() {
    let aI = [...a6.children].filter((aK) => !aK.classList.contains("tip-out")),
      aJ = 0;
    for (let aK = aI.length - 1; aK >= 0; aK--) {
      let aL = aI[aK];
      (aK < aI.length - 1 && (aJ -= Math.max(ht, (aL.offsetHeight || 0) + 2)),
        (aL.style.top = aJ + "px"));
    }
    aI.length > 1 &&
      D() &&
      a6.offsetTop + (Number.parseFloat(aI[0].style.top) || 0) * tt() < Ne &&
      (aI[0].remove(), aj());
  }
  function ak(aI, aJ = !0, aK = !1) {
    for (; a6.children.length >= xt;) a6.firstChild.remove();
    let aL = a6.children.length === 0,
      aM = g(
        "tip-switch-line t-tip-switch" +
          (aL && !D() ? " tip-switch-rise" : "") +
          (aJ ? "" : " tip-tu-co") +
          (aK ? " tip-switch-lau" : ""),
        a6,
      );
    ((aM.textContent = aI),
      aj(),
      setTimeout(
        () => {
          (aM.remove(), aj());
        },
        aK ? Ie : vt,
      ));
  }
  Gt = (aI) => {
    if (D() && wt("loa")) return;
    for (al ||= g("tip-switch tip-loa", f); al.children.length >= xt;) al.firstChild.remove();
    let aJ = g("tip-switch-line t-tip-switch t-tip-loa", al);
    (aI(aJ),
      am(),
      setTimeout(() => {
        (aJ.remove(), am());
      }, vt));
  };
  let al = null;
  function am() {
    if (!al) return;
    let aI = tt(),
      aJ = a5.classList.contains("hidden")
        ? 0
        : Math.max(0, (a5.offsetTop + a5.offsetHeight * aI - al.offsetTop) / aI + 2);
    for (let aK of al.children)
      ((aK.style.top = aJ + "px"), (aJ += Math.max(ht, (aK.offsetHeight || 0) + 2)));
  }
  Gt = (aI) => {
    for (al ||= g("tip-switch tip-loa", f); al.children.length >= xt;) al.firstChild.remove();
    let aJ = g("tip-switch-line t-tip-switch t-tip-loa", al);
    (aI(aJ),
      am(),
      setTimeout(() => {
        (aJ.remove(), am());
      }, vt));
  };
  let ao = [],
    ap = !1;
  function aq() {
    if (ao.length === 0) {
      ap = !1;
      return;
    }
    let aI = ao.shift(),
      aJ = g("tip-center-line t-tip-center" + (aI.noi ? "" : " tip-tu-co"), a7);
    ((aJ.textContent = aI.text),
      D() && Ye(aJ, a7.offsetWidth || window.innerWidth),
      (ap = !0),
      setTimeout(() => {
        (aJ.remove(), aq());
      }, He));
  }
  function ar(aI, aJ = !0) {
    (ao.push({ text: aI, noi: aJ }), ap || aq());
  }
  function as(aI, aJ = !0) {
    ((a5.textContent = aI),
      a5.classList.toggle("tip-tu-co", !aJ),
      a5.classList.toggle("hidden", aI === ""),
      am());
  }
  let au = [],
    av = [],
    aw = 0,
    ax = 0,
    ay = 0;
  function az(aI) {
    let aJ = ax ? Math.min(0.25, (aI - ax) / 1000) : 0;
    for (
      ax = aI, aw -= ke * aJ;
      au.length && aw + au[0].x + (au[0].w = au[0].el.offsetWidth || au[0].w) < 0 && au[0].w > 0;
    )
      au.shift().el.remove();
    aB();
    for (let aK = 1; aK < au.length; aK++) {
      let aL = au[aK - 1],
        aM = aL.x + (aL.w = aL.el.offsetWidth || aL.w) + Tt;
      aL.w > 0 && au[aK].x < aM && ((au[aK].x = aM), (au[aK].el.style.left = aM + "px"));
    }
    if (au.length === 0) {
      ((ay = 0), a3.classList.add("hidden"));
      return;
    }
    ((a4.style.transform = "translateX(" + aw + "px)"), (ay = requestAnimationFrame(az)));
  }
  function aA() {
    return (a3.offsetWidth || Math.max(window.innerWidth * 0.55, 200)) - aw;
  }
  function aB() {
    for (; av.length && au.length < Ae;) {
      let aI = au[au.length - 1];
      if (aI && !(aI.w > 0 && aI.x + aI.w + Tt <= aA())) return;
      aD(av.shift().text);
    }
  }
  function aC(aI, aJ) {
    let aK = av.length;
    if (aJ) {
      for (aK = 0; aK < av.length && av[aK].uu;) aK++;
    }
    if ((av.splice(aK, 0, { text: aI, uu: aJ }), av.length > Fe)) {
      let aL = av.findIndex((aM) => !aM.uu);
      av.splice(aL < 0 ? 0 : aL, 1);
    }
    (aB(),
      (a4.style.transform = "translateX(" + aw + "px)"),
      ay || ((ax = 0), (ay = requestAnimationFrame(az))));
  }
  function aD(aI) {
    let aJ = a3.offsetWidth || Math.max(window.innerWidth * 0.55, 200);
    au.length === 0 && (a3.classList.remove("hidden"), (aw = a3.offsetWidth || aJ));
    let aK = g("tip-roll-item t-tip-roll", a4);
    a0(aK, aI);
    let aL = aA(),
      aM = au[au.length - 1],
      aN = aM ? Math.max(aL, aM.x + (aM.el.offsetWidth || aM.w) + Tt) : aL;
    ((aK.style.left = aN + "px"), au.push({ el: aK, x: aN, w: aK.offsetWidth || 0 }));
  }
  function aE(aI, aJ) {
    (typeof M.system == "function" && M.system({ label: be, text: aJ, error: aI === 1 })) || a1(aJ);
  }
  function aF(aI) {
    c({
      title: "",
      text: aI.replace(/<br\s*\/?>/gi, "\x0a").replace(/<[^>]*>/g, ""),
      cls: "notice-alert",
      root: f,
    });
  }
  function aG(aI) {
    typeof M.system == "function" && M.system({ label: "", text: aI, error: !1 });
  }
  let aH = { text: "", at: 0, type: -1, cap: !1 };
  e.on("notice", (aI) => {
    let { type: aJ, text: aK, gm: aL } = aI;
    if (typeof aK != "string" || Ft.on) return;
    let aM = Date.now(),
      aN = p(aI, aM);
    aN && aI.srv && ((o = aM), a2(aM));
    let aO = (aS) => D() && wt(aS) && !/bảo trì/i.test(aK);
    if (aJ === Xt) {
      (as(aO("ghim") ? "" : aK, aN), aj());
      return;
    }
    if (aK === "") return;
    if (aL && (aJ === 0 || aJ === 1)) {
      aE(aJ, aK);
      return;
    }
    let aP = De.vaoDanhSach && !aI.gap,
      aQ = () =>
        e.emit("notice:phai", {
          type: aJ,
          text: aK,
          noi: aN,
          tuCo: !!aI.tuCo,
          beQuan: !!aI.beQuan,
          loai: aI.loai,
          so: aI.so,
        }),
      aR = () => {
        if (aK === aH.text && aJ !== aH.type && !aH.cap && aM - aH.at <= Ge) {
          aH.cap = !0;
          return;
        }
        ((aH.text = aK), (aH.at = aM), (aH.type = aJ), (aH.cap = !1), aQ());
      };
    switch (aJ) {
      case Bt:
        (aO("chay") || aC(aK, !!aI.uuTien), aR());
        break;
      case Yt:
        (aO("vang") || ak(aK, aN), aP && aR());
        break;
      case Ut:
        (ak(aK, !0, !0), aR());
        break;
      case ve:
        aO("do") || ar(aK, aN);
        break;
      case xe:
        (aO("chan") || ah(aK, aN), aP && aQ());
        break;
      case we:
      case Te:
      case Ee:
        (aO("phai") || a1(aK, aN, !!aI.tuCo), aQ());
        break;
      case ge:
        aF(aK);
        break;
      case Le:
        aO("chat") ? aQ() : aG(aK);
        break;
      default:
        (aO("chan0") || (ah(aK, aN), D() || a1(aK, aN)), aQ());
        break;
    }
  });
}
var Q = 18,
  Lt = 18,
  Kt = 36,
  Ue = 20,
  $t = 10,
  $e = 500,
  qe = 33,
  Ke = 8,
  Qe = 0.25,
  je = 0.95,
  Je = 0.02;
function En(f, h = f.height) {
  let j = Math.max(1, h - 2 * Q),
    k = f.range > 0 ? Math.min(j, Math.max(Kt, (f.height / (f.height + f.range)) * j)) : 20;
  ((f.slip.style.height = k + "px"), (f.slipTravel = Math.max(0, j - k)), f.setOffset(f.offset));
}
var qt = class {
  constructor(f) {
    ((this.content = f.content),
      (this.horizontal = !!f.horizontal),
      (this.vuot = !!f.vuot),
      (this.fling = 0),
      (this.onScroll = f.onScroll || null),
      (this.viewport = f.viewport),
      (this.height = f.height),
      (this.range = 0),
      (this.offset = 0),
      (this.slipTravel = 0),
      (this.holdTimer = 0),
      (this.repeatTimer = 0));
    let h = document.createElement("div");
    ((h.className = this.horizontal ? "vsb vsb-h hidden" : "vsb hidden"),
      (h.style.left = f.x + "px"),
      (h.style.top = f.y + "px"),
      (h.style.height = f.height + "px"));
    let j = document.createElement("div");
    if (
      ((j.className = "vsb-track"),
      (this.up = this.button("vsb-up", "Cuộn lên", -1)),
      (this.down = this.button("vsb-down", "Cuộn xuống", 1)),
      (this.slip = document.createElement("div")),
      (this.slip.className = "vsb-slip"),
      (this.slip.style.top = Q + "px"),
      (this.slip.style.height = Lt + "px"),
      h.append(j, this.up, this.down, this.slip),
      f.parent.append(h),
      (this.node = h),
      f.viewport.addEventListener("wheel", (k) => {
        if ((this.refit(), this.range <= 0)) return;
        k.preventDefault && k.preventDefault();
        let m = this.horizontal && !k.deltaY ? k.deltaX : k.deltaY;
        this.wheel(m > 0 ? 1 : -1);
      }),
      this.slip.addEventListener("pointerdown", (k) => this.startDrag(k)),
      h.addEventListener("pointerdown", (k) => {
        (k.target === h || k.target === j) && this.startSwipe(k);
      }),
      f.viewport.classList && f.viewport.classList.add("vl-swipe"),
      f.viewport.addEventListener("pointerdown", (k) => this.startSwipe(k)),
      d() && typeof ResizeObserver == "function")
    ) {
      let k = new ResizeObserver(() => this.refit());
      (k.observe(f.viewport), k.observe(f.content));
    }
  }
  ["button"](f, h, j) {
    let k = document.createElement("button");
    ((k.type = "button"), (k.className = f), k.setAttribute("aria-label", h));
    let m = () => this.stopHold();
    return (
      k.addEventListener("pointerdown", (n) => {
        (n.preventDefault && n.preventDefault(),
          this.refit(),
          this.step(j * $t),
          this.stopHold(),
          (this.holdTimer = setTimeout(() => {
            this.repeatTimer = setInterval(() => this.step(j * $t), qe);
          }, $e)));
      }),
      k.addEventListener("pointerup", m),
      k.addEventListener("pointerleave", m),
      k.addEventListener("pointercancel", m),
      k
    );
  }
  ["stopHold"]() {
    (clearTimeout(this.holdTimer),
      clearInterval(this.repeatTimer),
      (this.holdTimer = 0),
      (this.repeatTimer = 0));
  }
  get ["visible"]() {
    return this.range > 0;
  }
  ["update"](f, j = !1) {
    let k = j ? this.offset : 0;
    if (((this.declared = f), d())) {
      let n = (this.horizontal ? this.viewport.clientWidth : this.viewport.clientHeight) || 0;
      n > 0 && n !== this.height && ((this.height = n), (this.node.style.height = n + "px"));
      let o = this.horizontal
        ? Math.max(this.content.offsetWidth || 0, this.content.scrollWidth || 0)
        : Math.max(this.content.offsetHeight || 0, this.content.scrollHeight || 0);
      o > f && (f = o);
    }
    ((this.range = Math.max(0, Math.ceil(f) - this.height)),
      this.node.classList.toggle("hidden", this.range <= 0),
      this.viewport.style &&
        ((this.viewport.style.touchAction =
          this.canSwipe() && this.range > 0 ? (this.horizontal ? "pan-y" : "none") : ""),
        (this.node.style.touchAction = this.canSwipe() ? "none" : "")));
    let m = Lt;
    (this.range > 0 &&
      ((m = Math.max(1, (this.height / f) * (this.height - Lt - 2 * Q))),
      d() && (m = Math.min(Math.max(m, Kt), Math.max(1, this.height - 2 * Q)))),
      (this.slip.style.height = m + "px"),
      (this.slipTravel = Math.max(0, this.height - m - 2 * Q)),
      this.setOffset(k));
  }
  ["refit"]() {
    if (!d() || this.declared === void 0) return;
    let f = this.horizontal
        ? Math.max(this.declared, this.content.offsetWidth || 0, this.content.scrollWidth || 0)
        : Math.max(this.declared, this.content.offsetHeight || 0, this.content.scrollHeight || 0),
      h = (this.horizontal ? this.viewport.clientWidth : this.viewport.clientHeight) || this.height;
    Math.max(0, Math.ceil(f) - h) !== this.range && this.update(this.declared, !0);
  }
  ["wheel"](f) {
    this.step(f * Ue);
  }
  ["step"](f) {
    (this.stopFling(), this.setOffset(this.offset + f));
  }
  ["setOffset"](f) {
    ((this.offset = Math.max(0, Math.min(this.range, Math.round(f)))),
      (this.content.style[this.horizontal ? "left" : "top"] = -this.offset + "px"));
    let h = this.range > 0 ? this.offset / this.range : 0;
    ((this.slip.style.top = Q + this.slipTravel * h + "px"),
      this.onScroll && this.onScroll(this.offset));
  }
  ["startSwipe"](f) {
    this.refit();
    let j = this.fling !== 0;
    if ((this.stopFling(), !this.canSwipe() || this.range <= 0 || (f.button || 0) > 0)) return;
    let k = f.pointerId,
      m = (P) => (this.horizontal ? P.clientX : P.clientY) || 0,
      n = m(f),
      o = this.offset,
      p = this.viewport.getBoundingClientRect(),
      [r, t] = this.horizontal
        ? [p.width, this.viewport.offsetWidth]
        : [p.height, this.viewport.offsetHeight],
      x = r > 0 && t > 0 ? r / t : 1,
      z = !1,
      G = [[performance.now(), n]],
      H = (P) => {
        if (P.pointerId !== k) return;
        let T = m(P) - n;
        (!z && Math.abs(T) < Ke) ||
          ((z = !0),
          G.push([performance.now(), m(P)]),
          G.length > 6 && G.shift(),
          this.setOffset(o - T / x));
      },
      I = (P) => {
        (P.stopPropagation(), P.preventDefault());
      },
      O = (P) => {
        if (
          P.pointerId === k &&
          (document.removeEventListener("pointermove", H),
          document.removeEventListener("pointerup", O),
          document.removeEventListener("pointercancel", O),
          (z || j) &&
            (this.viewport.addEventListener("click", I, !0),
            setTimeout(() => this.viewport.removeEventListener("click", I, !0), 400)),
          z && P.type === "pointerup")
        ) {
          let U = performance.now(),
            a0 = G.filter((a1) => U - a1[0] <= 100);
          if (a0.length >= 2) {
            let a1 = a0[0],
              a2 = a0[a0.length - 1],
              a3 = a2[0] > a1[0] ? (a2[1] - a1[1]) / (a2[0] - a1[0]) : 0;
            Math.abs(a3) >= Qe && this.startFling(-a3 / x);
          }
        }
      };
    (document.addEventListener("pointermove", H),
      document.addEventListener("pointerup", O),
      document.addEventListener("pointercancel", O));
  }
  ["canSwipe"]() {
    return d() || this.vuot;
  }
  ["startFling"](f) {
    this.stopFling();
    let h = performance.now(),
      j = (k) => {
        let m = Math.min(50, k - h);
        h = k;
        let n = this.offset;
        if (
          (this.setOffset(this.offset + f * m),
          (f *= Math.pow(je, m / 16)),
          Math.abs(f) < Je || this.offset === n)
        ) {
          this.fling = 0;
          return;
        }
        this.fling = requestAnimationFrame(j);
      };
    this.fling = requestAnimationFrame(j);
  }
  ["stopFling"]() {
    this.fling && (cancelAnimationFrame(this.fling), (this.fling = 0));
  }
  ["startDrag"](f) {
    if ((this.stopFling(), this.range <= 0 || this.slipTravel <= 0)) return;
    (f.preventDefault && f.preventDefault(), this.slip.classList.add("is-down"));
    let j = (x) => (this.horizontal ? x.clientX : x.clientY) || 0,
      k = j(f),
      m = this.offset,
      n = this.node.getBoundingClientRect(),
      o = this.horizontal ? n.width : n.height,
      p = this.canSwipe() && o > 0 && this.node.offsetHeight > 0 ? o / this.node.offsetHeight : 1,
      r = (x) => {
        let z = (j(x) - k) / p;
        this.setOffset(m + (z / this.slipTravel) * this.range);
      },
      t = () => {
        (document.removeEventListener("pointermove", r),
          document.removeEventListener("pointerup", t),
          document.removeEventListener("pointercancel", t),
          this.slip.classList.remove("is-down"));
      };
    (document.addEventListener("pointermove", r),
      document.addEventListener("pointerup", t),
      document.addEventListener("pointercancel", t));
  }
};
export {
  Ft as a,
  se as b,
  M as c,
  le as d,
  dt as e,
  B as f,
  Ve as g,
  tn as h,
  en as i,
  nn as j,
  At as k,
  sn as l,
  ln as m,
  wt as n,
  an as o,
  hn as p,
  ge as q,
  Bt as r,
  we as s,
  Yt as t,
  ve as u,
  Xt as v,
  xe as w,
  Te as x,
  Le as y,
  Ee as z,
  De as A,
  xn as B,
  Kt as C,
  Ue as D,
  $t as E,
  En as F,
  qt as G,
};
