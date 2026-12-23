import { b as e, e as f, f as h, g as i, j as l, k as m, l as n } from "./chunk-CHBC6OTK.js";
import { e as o, h as p, i as r, j as s } from "./chunk-7B2T4ORR.js";
import { g as t } from "./chunk-6SHQUPYJ.js";
import {
  I as u,
  K as w,
  L as y,
  v as N,
  w as O,
  x as S,
  y as a0,
  z as a1,
} from "./chunk-DUIZS5LM.js";
import {
  e as a2,
  g as a3,
  h as a4,
  m as a5,
  n as a6,
  o as a7,
  p as a8,
  q as a9,
  s as aa,
  t as ab,
  u as ac,
  v as ad,
  w as af,
  x as ag,
} from "./chunk-MHXCYSWN.js";
var In = 1500,
  qt = /^[0-9A-Za-z._-]{1,32}$/,
  Ue = null;
function On() {
  if (N) return (a6(y ? ["*"] : []), Promise.resolve(qt.test(O) ? O : ""));
  let ah;
  try {
    ((ah = fetch(w("boot.json")).then((ai) => (ai.ok ? ai.json() : null))),
      a5(ah.then((ai) => !!(ai && ai.dataEnc))),
      a6(ah.then((ai) => (ai && Array.isArray(ai.resEnc) ? ai.resEnc : []))));
  } catch {
    return Promise.resolve("");
  }
  return ah
    .then((ai) =>
      ai && typeof ai.clientBuild == "string" && qt.test(ai.clientBuild) ? ai.clientBuild : "",
    )
    .catch(() => "");
}
function Be() {
  return (Ue || (Ue = On()), Promise.race([Ue, new Promise((ah) => setTimeout(() => ah(""), In))]));
}
function Cr(ah, ai) {
  return ai ? ah + (ah.includes("?") ? "&" : "?") + "b=" + encodeURIComponent(ai) : ah;
}
function En() {
  try {
    let ah = globalThis.localStorage,
      ai = ah.getItem("vlcm_did");
    if (!ai) {
      let aj = new Uint8Array(12);
      (globalThis.crypto.getRandomValues(aj),
        (ai = Array.from(aj, (ak) => ak.toString(16).padStart(2, "0")).join("")),
        ah.setItem("vlcm_did", ai));
    }
    return ai;
  } catch {
    return "";
  }
}
function _r(ah) {
  let ai = En();
  return ai ? ah + (ah.includes("?") ? "&" : "?") + "d=" + ai : ah;
}
typeof location < "u" && typeof fetch == "function" && Be();
var L = null,
  qe = !1,
  Pn = 0,
  V = new Map(),
  re = !1;
function Dt(ah) {
  ((qe = !0), L && (L.terminate(), (L = null)));
  for (let ai of V.values()) ai(null);
  (V.clear(),
    re ||
      ((re = !0),
      o(new Error("cổng ảnh: worker không chạy được (" + ah + "), tải ở luồng chính"), {
        where: "resgate",
      })));
}
function Cn() {
  if (L || qe) return L;
  if (typeof Worker != "function") return ((qe = !0), null);
  try {
    L = u(new URL("./res/resgate.worker.js", import.meta.url));
  } catch (ah) {
    return (Dt(String(ah && ah.message ? ah.message : ah)), null);
  }
  return (
    (L.onmessage = (ai) => {
      for (let aj of (ai.data && ai.data.results) || []) {
        let ak = V.get(aj.id);
        ak && (V.delete(aj.id), ak(aj));
      }
    }),
    (L.onerror = (ai) => {
      (ai && ai.preventDefault && ai.preventDefault(), Dt((ai && ai.message) || "lỗi"));
    }),
    L
  );
}
function zt(ah, ai = !1) {
  return De(S("/" + ag(ah)), e(ah), ah, ai);
}
function De(ah, ai, aj = ah, ak = !1) {
  let al = aa(),
    am = al ? Cn() : null;
  if (!am) return Promise.resolve(null);
  let ao = ++Pn;
  return new Promise((ap) => {
    (V.set(ao, (aq) => {
      if (!aq) {
        ap(null);
        return;
      }
      let as = aq.ok && aq.buf ? new Uint8Array(aq.buf, aq.off, aq.len) : null;
      (aq.why &&
        !re &&
        ((re = !0),
        o(
          new Error("tài nguyên mã hoá hỏng (" + aq.why + "), thử đường trần"),
          { where: "resgate", what: aj },
          { text: "Mạng chập chờn, đang tải lại…" },
        )),
        ap({
          ok: !!as,
          status: aq.status,
          data: as,
          enc: !!aq.enc,
          why: aq.why,
          workerMs: aq.ms || 0,
        }));
    }),
      am.postMessage({ id: ao, url: ah, plain: ai, k: al.k, g: al.g, hi: ak }));
  });
}
var Qt = new Set(["ico", "ui", "map"]),
  nt = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",
  _n = "R0lGODlhAQABAIAAAAAAAP",
  g = globalThis,
  Yt = t(g),
  Un = Yt ? 600 : 2000,
  Bn = (Yt ? 16 : 48) << 20,
  oe = 6,
  qn = 30000,
  Dn = Object.freeze({
    "--res-ui-shu": "ui/xiangyangzhanchang/shu.png",
    "--res-ui-qz-up": "ui/button/mengzhiqianzhuang_up.png",
    "--res-ui-qz-over": "ui/button/mengzhiqianzhuang_over.png",
    "--res-ui-qz-down": "ui/button/mengzhiqianzhuang_down.png",
    "--res-ui-zp-up": "ui/button/20170510/zhenpinshangdian_up.png",
    "--res-ui-zp-over": "ui/button/20170510/zhenpinshangdian_over.png",
    "--res-ui-zp-down": "ui/button/20170510/zhenpinshangdian_down.png",
    "--res-ico-2446": "data/ico_big/ico2446.png",
    "--res-ui-world": "ui/world.jpg",
    "--res-ui-party-help": "ui/partyHelpBg.png",
  }),
  k = new Map(),
  ge = 0,
  Xt = new Map(),
  zn = 0,
  G = new Map(),
  Zt = new Map(),
  M = [],
  E = [],
  b = [],
  R = 0,
  d = {
    hits: 0,
    loads: 0,
    fails: 0,
    evicted: 0,
    waits: 0,
    maxQueue: 0,
    loadMs: 0,
    loadMaxMs: 0,
    cpuMs: 0,
    workerMs: 0,
    hiN: 0,
    hiWaitMs: 0,
    hiRunMs: 0,
    hiRunMax: 0,
  };
function Wn(ah) {
  let ai = ah.toLowerCase();
  return ai.endsWith(".png") ? "image/png" : ai.endsWith(".gif") ? "image/gif" : "image/jpeg";
}
function Hn() {
  for (; k.size > 0 && (k.size > Un || ge > Bn);) {
    let [ah, ai] = k.entries().next().value;
    (k.delete(ah),
      (ge -= ai.bytes),
      d.evicted++,
      setTimeout(() => URL.revokeObjectURL(ai.url), 10000));
  }
}
function rt(ah) {
  let ai = Xt.get(ah);
  if (ai) return (d.hits++, ai.url);
  let aj = k.get(ah);
  return aj ? (k.delete(ah), k.set(ah, aj), d.hits++, aj.url) : "";
}
var Wt = 2,
  Nn = 6,
  fe = 0,
  ze = !1;
function me() {
  for (; R < oe + Nn && E.length > 0;) (R++, E.pop().run("hi"));
  for (; R < oe && M.length > 0;) (R++, M.pop().run(!1));
  if (b.length > 0 && M.length === 0 && E.length === 0 && R < oe && fe < Wt && !ze) {
    ze = !0;
    let ah = () => {
      for (ze = !1; M.length === 0 && b.length > 0 && R < oe && fe < Wt;)
        (R++, fe++, b.pop().run(!0));
    };
    typeof g.requestIdleCallback == "function"
      ? g.requestIdleCallback(ah, { timeout: 1000 })
      : setTimeout(ah, 0);
  }
}
var Z = new Map(),
  $n = 500,
  We = 0;
function Jt(ah) {
  let ai = ah.trim().split(/[\s>+~]+/),
    aj = ai[ai.length - 1].match(dn);
  if (!aj) return "";
  let ak = aj[0].replace(/\\(.)/g, "$1");
  return ak[0] === "." ? ak.slice(1) : ak;
}
function jn(ah, ai) {
  let aj = new Map();
  for (let am of ah)
    if (!ai.has(am)) {
      for (let ao of Z.get(am.k) || [])
        for (let ap of ao.tests) {
          let aq = Jt(ap);
          if (aq) {
            let as = aj.get(aq);
            as ? as.push([am, ap]) : aj.set(aq, [[am, ap]]);
          }
        }
    }
  if (aj.size === 0) return;
  let ak = (au, av) => {
      if (au.getClientRects().length !== 0) {
        for (let [aw, ax] of av)
          try {
            !ai.has(aw) && au.matches(ax) && ai.add(aw);
          } catch {}
      }
    },
    al = document.getElementsByTagName("*");
  for (let au = 0; au < al.length; au++) {
    let av = al[au],
      aw = av.classList;
    for (let ax = 0; ax < aw.length; ax++) {
      let ay = aj.get(aw[ax]);
      ay && ak(av, ay);
    }
    if (av.id) {
      let az = aj.get("#" + av.id);
      az && ak(av, az);
    }
  }
}
function ot(ah, ai) {
  if (!G.has(ah)) return;
  let aj = Z.get(ah) || [];
  (aj.push(ai), Z.set(ah, aj));
}
function en(ah) {
  return !!ah && ah.isConnected && ah.getClientRects().length > 0;
}
var ye = [],
  we = new Set(),
  Ke = new Set(),
  z = [];
function Gr(ah) {
  ah && !z.includes(ah) && z.push(ah);
}
function Fn() {
  let ah = new Set();
  for (let ai of z)
    for (let aj of ai.querySelectorAll("[class],[id]"))
      (aj.classList.forEach((ak) => ah.add(ak)), aj.id && ah.add("#" + aj.id));
  return ah;
}
function Kn(ah, ai, aj) {
  return ai && ai !== !0 && z.some((ak) => ak.contains(ai))
    ? !0
    : ah.tests.some((ak) => {
        let al = Jt(ak);
        return (
          (!al || aj.has(al)) &&
          z.some((am) => {
            try {
              return !!am.querySelector(ak);
            } catch {
              return !1;
            }
          })
        );
      });
}
function tn(ah, ai) {
  (ye.push([ah, ai]), ye.length === 1 && queueMicrotask(Vn));
}
function Vn() {
  let ah = ye;
  ye = [];
  let ai = !1;
  for (let [aj, ak] of ah) G.has(aj) && en(ak) && (we.add(aj), (ai = rn(aj, "hi") || ai));
  ai && me();
}
function nn() {
  We ||
    (b.length === 0 && M.length === 0) ||
    (We = setTimeout(() => {
      ((We = 0), document.documentElement.getBoundingClientRect());
      let ah = b.concat(M),
        ai = new Set();
      for (let ak of ah) {
        let al = Z.get(ak.k);
        al && al.some((am) => en(am.el)) && ai.add(ak);
      }
      let aj = performance.now();
      if (
        (jn(ah, ai),
        (d.shownChecks = (d.shownChecks || 0) + ah.length),
        (d.shownMs = (d.shownMs || 0) + performance.now() - aj),
        ai.size > 0)
      ) {
        for (let am of [b, M])
          for (let ao = am.length - 1; ao >= 0; ao--)
            ai.has(am[ao]) && E.unshift(am.splice(ao, 1)[0]);
        ((d.shownMoved = (d.shownMoved || 0) + ai.size), me());
      }
      nn();
    }, $n));
}
function rn(ah, ai) {
  for (let aj of ai === "hi" ? [b, M] : [b]) {
    let ak = aj.findIndex((al) => al.k === ah);
    if (ak >= 0) return ((ai === "hi" ? E : M).push(aj.splice(ak, 1)[0]), !0);
  }
  return !1;
}
function on(ah) {
  let ai = k.get(ah);
  ai && (k.delete(ah), (ge -= ai.bytes), Xt.set(ah, ai), (zn += ai.bytes));
}
function Gn(ah, ai = "", aj = !1) {
  return (
    aj !== "hi" && we.has(ai)
      ? (aj = "hi")
      : (aj === "soon" || (aj === !0 && Ke.has(ai))) && (aj = !1),
    new Promise((ak) => {
      let al = performance.now(),
        am = (ao) => {
          let ap = performance.now();
          ah(ao)
            .then(ak, () => ak(null))
            .finally(() => {
              if (ao === "hi") {
                let aq = performance.now();
                (d.hiN++,
                  (d.hiWaitMs += ap - al),
                  (d.hiRunMs += aq - ap),
                  (d.hiRunMax = Math.max(d.hiRunMax, aq - ap)));
              }
              (R--, ao === !0 && fe--, me());
            });
        };
      ((aj === "hi" ? E : aj ? b : M).push({ k: ai, run: am }),
        aj !== "hi" && nn(),
        (d.maxQueue = Math.max(d.maxQueue, M.length + b.length + E.length)),
        me());
    })
  );
}
function ue(ah) {
  return ah.kind === "res" ? e(ah.rel) : ah.url;
}
async function Qn(ah) {
  let ai = ac();
  if (ai)
    try {
      let ak = await fetch(S("/" + af(ah.file, ah.leaf)));
      if (ak.ok) return { ok: !0, status: ak.status, data: a2(ai, await ak.arrayBuffer()) };
    } catch {}
  let aj = await fetch(ah.url);
  return aj.ok
    ? { ok: !0, status: aj.status, data: new Uint8Array(await aj.arrayBuffer()) }
    : { ok: !1, status: aj.status, data: null };
}
async function sn(ah, ai = !1) {
  d.loads++;
  let aj = performance.now(),
    ak = await Gn(
      async (am) => {
        let ao = am === "hi",
          ap =
            ah.kind === "res"
              ? await zt(ah.rel, ao)
              : await De(S("/" + af(ah.file, ah.leaf)), ah.url, ah.file + "/" + ah.leaf, ao);
        return ap ? ((d.workerMs += ap.workerMs || 0), ap) : ah.kind === "res" ? i(ah.rel) : Qn(ah);
      },
      ah.k,
      ai,
    ),
    al = performance.now() - aj;
  return (
    (d.loadMs += al),
    (d.loadMaxMs = Math.max(d.loadMaxMs, al)),
    !ak || !ak.ok ? (d.fails++, Zt.set(ah.k, performance.now()), null) : ak.data
  );
}
async function Yn(ah, ai) {
  let aj = await sn(ah, ai);
  if (!aj) return "";
  let ak = performance.now(),
    al = URL.createObjectURL(
      new Blob([aj], { type: ah.kind === "art" ? "image/png" : Wn(ah.rel) }),
    );
  return (
    k.set(ah.k, { url: al, bytes: aj.byteLength }),
    (ge += aj.byteLength),
    Hn(),
    (d.cpuMs += performance.now() - ak),
    al
  );
}
function cn(ah) {
  return ah.kind === "res" ? f(ah.rel) : h("art");
}
function st(ah, ai = !1) {
  let aj = typeof ah == "string" ? fn(ah) : ah,
    ak = rt(aj.k);
  if (ak) return Promise.resolve(ak);
  let al = G.get(aj.k);
  if (al) return (ai !== !0 && ((ai === "hi" ? we : Ke).add(aj.k), rn(aj.k, ai)), al);
  let am = Zt.get(aj.k);
  return am !== void 0 && performance.now() - am < qn
    ? Promise.resolve(ue(aj))
    : (d.waits++,
      (al = cn(aj)
        .then((ao) => (ao === "enc" ? Yn(aj, ai) : ""))
        .then(
          (ao) => ao || ue(aj),
          () => ue(aj),
        )
        .finally(() => {
          (G.delete(aj.k), Z.delete(aj.k), we.delete(aj.k), Ke.delete(aj.k));
        })),
      G.set(aj.k, al),
      al);
}
async function ln(ah) {
  let ai = T(ah);
  if (ai && (await cn(ai)) === "enc") return sn(ai);
  let aj = await fetch(ah);
  return aj.ok ? new Uint8Array(await aj.arrayBuffer()) : null;
}
function fn(ah) {
  return { k: "r:" + ah.toLowerCase(), kind: "res", rel: ah, url: e(ah) };
}
function Xn(ah) {
  let ai = ah.slice(ah.lastIndexOf("/") + 1).replace(/\.png$/, "");
  return (
    (ai = ai
      .replace(/@t\d+$/, "")
      .replace(/@(over|down)$/, "")
      .replace(/@\d+$/, "")),
    ai
  );
}
function T(ah) {
  if (ah.indexOf("art/") >= 0) {
    let ak = a1(ah);
    if (ak && !ak.skin)
      return !(ad("art") || a7("art")) || a3(ak.file, Xn(ak.leaf))
        ? null
        : {
            k: "a:" + ak.file + "\x00" + ak.leaf,
            kind: "art",
            url: ah,
            file: ak.file,
            leaf: ak.leaf,
          };
  }
  let ai = a0(ah);
  if (ai === "") return null;
  let aj = ab(ai);
  return Qt.has(aj) && (ad(aj) || a7(aj)) ? fn(ai) : null;
}
function Qr(ah) {
  let ai = I(ah) ? T(ah) : null;
  return !!ai && !rt(ai.k) && a7(ai.kind === "art" ? "art" : ab(ai.rel));
}
function Q(ah) {
  return rt(ah.k);
}
function I(ah) {
  return typeof ah == "string" && (ah.indexOf("res/") >= 0 || ah.indexOf("art/") >= 0);
}
var v = new WeakMap(),
  Ve = null,
  se = null,
  Ge = null,
  Qe = null,
  Zn = /^(https?:)?\/\//i;
function ie(ah, ai) {
  if (ah.crossOrigin === null && typeof ai == "string" && Zn.test(ai)) {
    let aj = !1;
    try {
      aj = new URL(ai, document.baseURI).origin !== g.location.origin;
    } catch {
      aj = !1;
    }
    aj && (ah.crossOrigin = "anonymous");
  }
  Ve.set.call(ah, ai);
}
function Ht(ah, ai) {
  let aj = String(ai);
  if (r(aj)) {
    (v.delete(ah), s(aj, ah.id || ah.className || ""), ie(ah, p));
    return;
  }
  let ak = I(aj) ? T(aj) : null;
  if (ak === null) {
    (v.delete(ah), ie(ah, ai));
    return;
  }
  let al = performance.now(),
    am = { value: aj };
  v.set(ah, am);
  let ao = Q(ak);
  if (ao) {
    (ie(ah, ao), (d.cpuMs += performance.now() - al));
    return;
  }
  (Qe.call(ah, "src"),
    (am.wait = st(ak).then((ap) => {
      if (v.get(ah) === am) {
        let aq = performance.now();
        (ie(ah, ap), (d.cpuMs += performance.now() - aq));
      }
    })),
    ot(ak.k, { el: ah, tests: [] }),
    tn(ak.k, ah),
    (d.cpuMs += performance.now() - al));
}
var W = /url\(\s*(['"]?)([^'")]*)\1\s*\)/g,
  Me = new WeakMap();
function ae(ah, ai, aj) {
  let ak = Me.get(ah);
  if (!ak) {
    if (aj === null) return;
    ((ak = new Map()), Me.set(ah, ak));
  }
  aj === null ? ak.delete(ai) : ak.set(ai, aj);
}
function Y(ah, ai, aj, ak) {
  if (typeof aj != "string" || aj.indexOf("url(") < 0 || !I(aj)) {
    (ae(ah, ai, null), ak(aj));
    return;
  }
  let al = performance.now();
  try {
    Jn(ah, ai, aj, ak);
  } finally {
    d.cpuMs += performance.now() - al;
  }
}
function Jn(ah, ai, aj, ak) {
  let al = [],
    am = aj.replace(W, (av, aw, ax) => {
      let ay = T(ax);
      return ay === null ? av : (al.push(ay), 'url("' + (Q(ay) || nt) + "\x22)");
    });
  if (al.length === 0) {
    (ae(ah, ai, null), ak(aj));
    return;
  }
  let ao = al.filter((av) => Q(av) === "");
  if (ao.length === 0) {
    (ae(ah, ai, null), ak(am));
    return;
  }
  let ap = {};
  (ae(ah, ai, ap), ak(am));
  let aq = de;
  Promise.all(ao.map((av) => st(av, aq))).then(() => (aq ? tr(au) : au()));
  let as = it.get(ah);
  if (as) {
    for (let av of ao) (ot(av.k, { el: as, tests: [] }), tn(av.k, as));
  }
  function au() {
    let aw = Me.get(ah);
    if (!aw || aw.get(ai) !== ap) return;
    aw.delete(ai);
    let ax = "";
    try {
      ax = ai === "cssText" ? ah.cssText : ah.getPropertyValue(ai);
    } catch {
      ax = "";
    }
    if (ax.indexOf(_n) < 0) return;
    let ay = performance.now();
    (ak(
      aj.replace(W, (az, aA, aB) => {
        let aC = T(aB);
        return aC === null ? az : 'url("' + (Q(aC) || ue(aC)) + "\x22)";
      }),
    ),
      (d.cpuMs += performance.now() - ay));
  }
}
var er = 250,
  He = [],
  Ne = 0;
function tr(ah) {
  (He.push(ah),
    Ne ||
      (Ne = setTimeout(() => {
        Ne = 0;
        let ai = He;
        He = [];
        for (let aj of ai) aj();
      }, er)));
}
function nr(ah) {
  let ai = ah.replace(/[A-Z]/g, (aj) => "-" + aj.toLowerCase());
  return ai.startsWith("webkit-") ? "-" + ai : ai;
}
var rr = [
    "background",
    "backgroundImage",
    "borderImage",
    "borderImageSource",
    "cursor",
    "listStyleImage",
    "content",
    "maskImage",
    "webkitMaskImage",
  ],
  x = null,
  un = null,
  an = new WeakSet(),
  it = new WeakMap(),
  Ye = 0;
function Nt(ah) {
  an.add(ah);
  for (let ai of rr) {
    let aj = nr(ai);
    try {
      Object.defineProperty(ah, ai, {
        configurable: !0,
        enumerable: !0,
        get() {
          return un.call(this, aj);
        },
        set(ak) {
          (Ye++, Y(this, aj, ak, (al) => x.call(this, aj, al == null ? "" : String(al), "")));
        },
      });
    } catch {}
  }
}
var he = null,
  ce = !1;
function Xe(ah) {
  let ai = Ge.call(ah, "style");
  if (!ai || ai.indexOf("url(") < 0 || !I(ai)) return;
  let aj = ah.style;
  if (aj) {
    it.set(aj, ah);
    for (let ak = 0; ak < aj.length; ak++) {
      let al = aj[ak],
        am = aj.getPropertyValue(al);
      if (am.indexOf("url(") >= 0 && I(am)) {
        let ao = aj.getPropertyPriority(al);
        Y(aj, al, am, (ap) => x.call(aj, al, ap, ao));
      }
    }
  }
}
function hn(ah) {
  if (ah.nodeType === 1 && (Xe(ah), ah.firstElementChild)) {
    for (let ai of ah.querySelectorAll('[style*="url("]')) Xe(ai);
  }
}
function or(ah) {
  for (let ai of ah)
    if (ai.type === "attributes") Xe(ai.target);
    else {
      for (let aj of ai.addedNodes) hn(aj);
    }
}
function sr() {
  for (let ah of [...Qt, "art"]) if (ad(ah) || a7(ah)) return !0;
  return !1;
}
var Ze = !1;
function $e() {
  if (((Ze = sr()), !he)) return;
  let ah = Ze;
  ah && !ce
    ? ((ce = !0),
      he.observe(document, {
        subtree: !0,
        childList: !0,
        attributes: !0,
        attributeFilter: ["style"],
      }),
      document.body && hn(document.body))
    : !ah && ce && ((ce = !1), he.disconnect());
}
var ke = !1,
  $t = "";
function q(ah, ai) {
  for (let aj = ah; aj; aj = Object.getPrototypeOf(aj)) {
    let ak = Object.getOwnPropertyDescriptor(aj, ai);
    if (ak) return { owner: aj, d: ak };
  }
  return null;
}
function ir() {
  if (
    ke ||
    typeof g.HTMLImageElement != "function" ||
    typeof g.HTMLElement != "function" ||
    typeof g.Element != "function" ||
    typeof document > "u"
  )
    return;
  let ah = q(g.HTMLImageElement.prototype, "src"),
    ai = q(g.HTMLElement.prototype, "style"),
    aj = document.createElement("div").style,
    ak = Object.getPrototypeOf(aj),
    al = q(ak, "setProperty"),
    am = q(ak, "getPropertyValue");
  if (
    !ah ||
    typeof ah.d.set != "function" ||
    !ai ||
    typeof ai.d.get != "function" ||
    !al ||
    typeof al.d.value != "function" ||
    !am ||
    typeof am.d.value != "function"
  )
    return;
  ((ke = !0),
    (Ve = ah.d),
    (x = al.d.value),
    (un = am.d.value),
    Object.defineProperty(g.HTMLImageElement.prototype, "src", {
      configurable: !0,
      enumerable: ah.d.enumerable,
      get() {
        let au = v.get(this);
        if (au)
          try {
            return new URL(au.value, document.baseURI).href;
          } catch {
            return au.value;
          }
        return Ve.get.call(this);
      },
      set(au) {
        Ht(this, au);
      },
    }));
  let ao = g.HTMLImageElement.prototype.decode;
  typeof ao == "function" &&
    (g.HTMLImageElement.prototype.decode = function () {
      let au = v.get(this);
      return au && au.wait ? au.wait.then(() => ao.call(this)) : ao.call(this);
    });
  let ap = g.Element.prototype;
  ((se = ap.setAttribute),
    (Ge = ap.getAttribute),
    (Qe = ap.removeAttribute),
    (ap.setAttribute = function (au, av) {
      if (typeof au == "string") {
        let aw = au.toLowerCase();
        if (aw === "src" && this instanceof g.HTMLImageElement) {
          Ht(this, av);
          return;
        }
        if (aw === "style" && this.style) {
          Y(this.style, "cssText", String(av), (ax) => se.call(this, "style", ax));
          return;
        }
        if (aw === "href" && this instanceof g.HTMLLinkElement) {
          (Kt(this, av), se.call(this, au, av), Ft(this));
          return;
        }
      }
      se.call(this, au, av);
    }),
    (ap.getAttribute = function (au) {
      if (
        this instanceof g.HTMLImageElement &&
        typeof au == "string" &&
        au.toLowerCase() === "src"
      ) {
        let av = v.get(this);
        if (av) return av.value;
      }
      return Ge.call(this, au);
    }),
    (ap.removeAttribute = function (au) {
      if (typeof au == "string") {
        let av = au.toLowerCase();
        av === "src" ? v.delete(this) : av === "style" && this.style && Me.delete(this.style);
      }
      Qe.call(this, au);
    }));
  let aq = typeof g.HTMLLinkElement == "function" ? q(g.HTMLLinkElement.prototype, "href") : null;
  aq &&
    typeof aq.d.set == "function" &&
    Object.defineProperty(aq.owner, "href", {
      configurable: !0,
      enumerable: aq.d.enumerable,
      get: aq.d.get,
      set(au) {
        (Kt(this, au), aq.d.set.call(this, au), Ft(this));
      },
    });
  let as = q(ak, "cssText");
  if (as && typeof as.d.set == "function") {
    let au = as.d;
    Object.defineProperty(as.owner, "cssText", {
      configurable: !0,
      enumerable: au.enumerable,
      get: au.get,
      set(av) {
        Y(this, "cssText", av, (aw) => au.set.call(this, aw));
      },
    });
  }
  if (
    ((al.owner.setProperty = function (av, aw, ax) {
      if (typeof aw != "string" || typeof av != "string") return x.call(this, av, aw, ax);
      let ay = av.startsWith("--") ? av : av.toLowerCase();
      Y(this, ay, aw, (az) => x.call(this, av, az, ax === void 0 ? "" : ax));
    }),
    Nt(aj),
    (Ye = 0),
    (aj.backgroundImage = "none"),
    Ye > 0 && aj.getPropertyValue("background-image") === "none")
  ) {
    $t = "accessor";
    let av = ai.d.get;
    Object.defineProperty(g.HTMLElement.prototype, "style", {
      configurable: !0,
      enumerable: ai.d.enumerable,
      get() {
        let aw = av.call(this);
        return (Ze && aw && !an.has(aw) && (Nt(aw), it.set(aw, this)), aw);
      },
      set(aw) {
        av.call(this).cssText = aw;
      },
    });
  } else
    typeof g.MutationObserver == "function" &&
      (($t = "observer"), (he = new g.MutationObserver(or)));
  ($e(),
    typeof location < "u" && typeof fetch == "function" && Be(),
    a9().then(() => {
      ($e(), Fe());
    }),
    jt(),
    Fe(),
    a4(() => {
      ($e(), jt(), Fe());
    }));
}
function jt() {
  if (!ke) return;
  let ah = document.documentElement.style;
  for (let [ai, aj] of Object.entries(Dn)) ah.setProperty(ai, 'url("' + S("/res/" + aj) + "\x22)");
}
function cr(ah) {
  if (ah.indexOf("url(") < 0 || !I(ah)) return !1;
  for (let ai of ah.matchAll(W)) if (T(ai[2]) !== null) return !0;
  return !1;
}
function lr(ah) {
  let ai = !0;
  return {
    out: ah.replace(W, (aj, ak, al) => {
      let am = T(al);
      if (am === null) return aj;
      let ao = Q(am);
      return (ao ? on(am.k) : (ai = !1), 'url("' + (ao || nt) + "\x22)");
    }),
    ready: ai,
  };
}
function fr(ah) {
  let ai = "";
  for (let aj = 0; aj < ah.length;) {
    let ak = ah[aj];
    if (ak === "\x5c") ((ai += ah.slice(aj, aj + 2)), (aj += 2));
    else {
      if (ak === "[" || ak === ":") {
        if (ak === ":") {
          for (aj += ah[aj + 1] === ":" ? 2 : 1; aj < ah.length && /[\w-]/.test(ah[aj]);) aj++;
          if (ah[aj] !== "(") continue;
        }
        let al = ah[aj],
          am = al === "[" ? "]" : ")";
        for (let ao = 0; aj < ah.length; aj++)
          if (ah[aj] === al) ao++;
          else {
            if (ah[aj] === am && --ao === 0) {
              aj++;
              break;
            }
          }
      } else ((ai += ak), aj++);
    }
  }
  return ai
    .split(",")
    .map((ap) => ((ap = ap.trim()), ap === "" || /[>+~]$/.test(ap) ? (ap + "\x20*").trim() : ap));
}
var de = !1,
  dn = /[.#](?:\\.|[\w-])+/g,
  J = new Map(),
  Je = 0,
  D = null;
function pn(ah, ai) {
  for (let aj of ah.tests)
    try {
      for (let ak of ai) {
        if (ak.nodeType === 1 && ak.matches(aj)) return ak;
        let al = ak.querySelector(aj);
        if (al) return al;
      }
    } catch {
      return !0;
    }
  return null;
}
var be = [];
function gn(ah, ai) {
  (be.push([ah, ai]), be.length === 1 && queueMicrotask(ur));
}
function ur() {
  let ah = be;
  be = [];
  let ai = ah.map(
      ([, ak]) => ak !== !0 && !!ak && ak.isConnected && ak.getClientRects().length > 0,
    ),
    aj = z.length > 0 && !ai.every(Boolean) ? Fn() : null;
  ah.forEach(([ak, al], am) => ar(ak, al, ai[am] ? "hi" : aj && Kn(ak, al, aj) ? "soon" : !0));
}
function ar(ah, ai = null, aj = !0) {
  if (!ah.done) {
    if (((ah.done = !0), ah.held)) {
      Je--;
      for (let ak of ah.keys) {
        let al = J.get(ak);
        al && (al.delete(ah), al.size === 0 && J.delete(ak));
      }
    }
    de = aj;
    try {
      for (let [am, ao, ap] of ah.props) {
        ah.style.setProperty(am, ao, ap);
        for (let aq of ao.matchAll(W)) {
          let as = T(aq[2]);
          as !== null &&
            (st(as, de).then(() => on(as.k)),
            ot(as.k, { el: ai && ai !== !0 ? ai : null, tests: ah.tests }));
        }
      }
    } finally {
      de = !1;
    }
    (P.released++, Je === 0 && D && (D.disconnect(), (D = null)));
  }
}
var Ae = new Set(),
  Se = new Set(),
  et = 0,
  hr = 64;
function dr(ah) {
  let ai = performance.now(),
    aj = (ak) => {
      ak.id && Ae.add("#" + ak.id);
      let al = ak.classList;
      if (al) {
        for (let am = 0; am < al.length; am++) Ae.add("." + al[am]);
      }
    };
  for (let ak of ah) {
    if (ak.type === "attributes") {
      (aj(ak.target), Se.add(ak.target));
      continue;
    }
    for (let al of ak.addedNodes)
      if (al.nodeType === 1 && (aj(al), Se.add(al), al.firstElementChild)) {
        for (let am of al.querySelectorAll("[class],[id]")) aj(am);
      }
  }
  (et || (et = setTimeout(pr, 50)), (P.mutMs += performance.now() - ai));
}
function pr() {
  et = 0;
  let ah = performance.now(),
    ai = [...Se].filter((al) => al.isConnected);
  ai.length > hr && (ai = [document]);
  let aj = [...Ae];
  (Ae.clear(), Se.clear());
  let ak = new Set();
  for (let al of aj) {
    let am = J.get(al);
    if (am) {
      for (let ao of [...am])
        if (!ak.has(ao)) {
          ak.add(ao);
          let ap = pn(ao, ai);
          ap && gn(ao, ap);
        }
    }
  }
  P.flushMs += performance.now() - ah;
}
function gr(ah, ai, aj) {
  let ak = typeof aj == "string" ? fr(aj) : [],
    al = new Set(),
    am = ak.length === 0;
  for (let aq of ak) {
    let as = aq.match(dn);
    as ? as.forEach((au) => al.add(au.replace(/\\(.)/g, "$1"))) : (am = !0);
  }
  let ao = { style: ah, props: ai, tests: ak, keys: am ? [] : [...al], held: !1, done: !1 },
    ap = am ? !0 : pn(ao, [document]);
  if (ap) {
    gn(ao, ap);
    return;
  }
  ((ao.held = !0), Je++, P.held++);
  for (let au of ao.keys) {
    let av = J.get(au);
    (av || ((av = new Set()), J.set(au, av)), av.add(ao));
  }
  !D &&
    typeof g.MutationObserver == "function" &&
    ((D = new g.MutationObserver(dr)),
    D.observe(document, {
      subtree: !0,
      childList: !0,
      attributes: !0,
      attributeFilter: ["class", "id"],
    }));
}
function mr(ah) {
  let ai = new Map();
  for (let aj of ah)
    if (!(!aj.style || typeof aj.selectorText != "string"))
      for (let ak of (aj.style.getPropertyValue("animation-name") || "").split(",")) {
        let al = ak.trim();
        al &&
          al !== "none" &&
          ai.set(al, ai.has(al) ? ai.get(al) + ",\x20" + aj.selectorText : aj.selectorText);
      }
  return ai;
}
function mn(ah, ai) {
  let aj = null;
  for (let ak of ah) {
    if (ak.cssRules) {
      let ao;
      (typeof ak.name == "string" &&
        typeof CSSKeyframesRule < "u" &&
        ak instanceof CSSKeyframesRule &&
        ((aj = aj || mr(ah)), (ao = aj.get(ak.name))),
        mn(ak.cssRules, ao));
    }
    let al = ak.style;
    if (!al) continue;
    let am = null;
    for (let ap = 0; ap < al.length; ap++) {
      let aq = al[ap],
        as = al.getPropertyValue(aq);
      if (!cr(as)) continue;
      let au = al.getPropertyPriority(aq),
        av = lr(as);
      (x.call(al, aq, av.out, au), av.ready || (am || (am = [])).push([aq, as, au]));
    }
    am && gr(al, am, ai !== void 0 ? ai : ak.selectorText);
  }
}
var P = { sheets: 0, ms: 0, held: 0, released: 0, mutMs: 0, flushMs: 0 };
function yn(ah) {
  let ai = null;
  try {
    ai = ah && ah.cssRules;
  } catch {
    return;
  }
  if (ai) {
    let aj = performance.now();
    (mn(ai), P.sheets++, (P.ms += performance.now() - aj));
  }
}
function Le() {
  return ad("art") ? "on" : a8() ? (a7("art") ? "on" : "off") : "wait";
}
var ee = new Map();
function wn(ah) {
  ee.has(ah) || (ee.set(ah, ah.media), (ah.media = "not all"));
}
var Re = new Map();
function Mn(ah) {
  if (Re.has(ah) || !X(ah)) return;
  let ai = performance.now(),
    aj = [],
    ak = (al) => {
      for (let am of al) {
        am.cssRules && ak(am.cssRules);
        let ao = am.style;
        if (ao)
          for (let ap = 0; ap < ao.length; ap++) {
            let aq = ao[ap],
              as = ao.getPropertyValue(aq);
            if (as.indexOf("url(") >= 0 && I(as)) {
              let au = ao.getPropertyPriority(aq);
              (aj.push([ao, aq, as, au]),
                x.call(
                  ao,
                  aq,
                  as.replace(W, (av, aw, ax) => (I(ax) ? 'url("' + nt + "\x22)" : av)),
                  au,
                ));
            }
          }
      }
    };
  (ak(ah.sheet.cssRules), Re.set(ah, aj), (P.ms += performance.now() - ai));
}
function ve(ah) {
  let ai = Re.get(ah);
  if (ai) {
    Re.delete(ah);
    for (let [aj, ak, al, am] of ai) x.call(aj, ak, al, am);
  }
}
function Ft(ah) {
  String(ah.rel).toLowerCase() === "stylesheet" &&
    !ah.isConnected &&
    !H.has(ah) &&
    Le() !== "off" &&
    wn(ah);
}
function Kt(ah, ai) {
  if (!(
    ah.crossOrigin !== null ||
    ah.hasAttribute("data-no-cors") ||
    String(ah.rel).toLowerCase() !== "stylesheet"
  ))
    try {
      new URL(String(ai), document.baseURI).origin !== location.origin &&
        (ah.crossOrigin = "anonymous");
    } catch {}
}
var Vt = !1;
function kn(ah) {
  (H.add(ah),
    ve(ah),
    pe(ah),
    Vt ||
      ((Vt = !0),
      o(new Error("CSS ở nguồn khác không đọc được luật (CDN thiếu CORS): " + ah.href), {
        where: "style",
      })));
}
function Yr(ah) {
  ah.sheet && !X(ah) && kn(ah);
}
function Xr() {
  let ah = 0;
  for (let ai of ee.keys()) ai.isConnected && ai.sheet && ah++;
  return ah;
}
function pe(ah) {
  let ai = ee.get(ah);
  ai !== void 0 && (ee.delete(ah), (ah.media = ai));
}
function X(ah) {
  try {
    return !!(ah.sheet && ah.sheet.cssRules);
  } catch {
    return !1;
  }
}
var H = new WeakSet(),
  le = new WeakSet();
function tt(ah, ai) {
  if (!(ah.rel !== "stylesheet" || H.has(ah))) {
    if (ai === "off") {
      (ve(ah), pe(ah));
      return;
    }
    if (ah.sheet && !X(ah)) {
      kn(ah);
      return;
    }
    if (X(ah)) {
      (ai === "on" ? (ve(ah), H.add(ah), yn(ah.sheet)) : Mn(ah), pe(ah));
      return;
    }
    (wn(ah),
      !le.has(ah) &&
        !X(ah) &&
        (le.add(ah),
        ah.addEventListener(
          "load",
          () => {
            (le.delete(ah), tt(ah, Le()));
          },
          { once: !0 },
        ),
        ah.addEventListener(
          "error",
          () => {
            (le.delete(ah), pe(ah));
          },
          { once: !0 },
        )));
  }
}
function Gt(ah, ai) {
  if (!H.has(ah)) {
    if (ai === "wait") {
      Mn(ah);
      return;
    }
    (ve(ah), ai === "on" && (H.add(ah), yn(ah.sheet)));
  }
}
var je = null;
function Fe() {
  if (!ke || typeof document > "u") return;
  let ah = Le();
  for (let ai of document.querySelectorAll('link[rel="stylesheet"]')) tt(ai, ah);
  for (let aj of document.querySelectorAll("style")) Gt(aj, ah);
  ah !== "off" &&
    !je &&
    typeof g.MutationObserver == "function" &&
    ((je = new g.MutationObserver((ak) => {
      let al = Le();
      for (let am of ak)
        for (let ao of am.addedNodes)
          ao.tagName === "LINK" ? tt(ao, al) : ao.tagName === "STYLE" && Gt(ao, al);
    })),
    je.observe(document.head || document.documentElement, { childList: !0 }));
}
ir();
var Te = 30,
  yr = 120,
  wr = new Map([["cycle_stage", { ticks: 24, loopFrom: 12 }]]);
function to(ah) {
  return dt(ah, "program526/skin/skin.tse", "cycle_stage", { mode: "tick" });
}
var ct = new Map(),
  bn = new Map(),
  Mr = new Map(),
  Rn = new Set();
function vn(ah, ai, aj = "auto") {
  let ak = ah + "|" + ai + "|" + aj,
    al = ct.get(ak);
  return (
    al ||
      ((al = Promise.resolve()
        .then(() => n(ah))
        .then((am) => {
          let ao = am.get(ai);
          if (!ao || ao.error) return null;
          let ap = ao.frames > 1 ? ao.frames : 1,
            aq = ao.live ? wr.get(ao.name) : null,
            as = aq
              ? aq.ticks
              : ao.live && ao.live.ticks > 1 && ao.live.ticks <= yr
                ? ao.live.ticks
                : 0,
            au = aj === "auto" ? (ap > 1 ? "frame" : as ? "tick" : "") : aj,
            av = [];
          if (au === "frame" && ap > 1) {
            for (let aw = 1; aw <= ap; aw++) av.push(m(ah, ai, { frame: aw, version: am.version }));
            return {
              urls: av,
              mode: "frame",
              entry: ao,
              box: { x: ao.x || 0, y: ao.y || 0, w: ao.w, h: ao.h },
            };
          }
          if (au === "tick" && as) {
            for (let ay = 0; ay < as; ay++) av.push(m(ah, ai, { tick: ay, version: am.version }));
            let ax = ao.live;
            return {
              urls: av,
              mode: "tick",
              entry: ao,
              box: { x: ax.x, y: ax.y, w: ax.w, h: ax.h },
              loopFrom: aq ? aq.loopFrom : 0,
            };
          }
          return null;
        })
        .catch(() => (ct.delete(ak), null))),
      ct.set(ak, al)),
    al
  );
}
function kr(ah) {
  let ai = bn.get(ah);
  if (!ai) {
    let aj = new Image();
    ((aj.decoding = "async"),
      (aj.src = ah),
      Mr.set(ah, aj),
      (ai = (
        typeof aj.decode == "function"
          ? aj.decode()
          : new Promise((ak, al) => {
              ((aj.onload = () => ak()), (aj.onerror = al));
            })
      )
        .then(
          () => !0,
          () => aj.complete && aj.naturalWidth > 0,
        )
        .then((ak) => {
          ak && Rn.add(ah);
        })),
      bn.set(ah, ai));
  }
  return ai;
}
function no(ah) {
  return !!ah && ah.urls.every((ai) => Rn.has(ai));
}
var C = new Map(),
  te = new WeakMap(),
  ne = new WeakMap(),
  br = 1,
  ut = 0,
  A = null;
function Ar() {
  return (
    !A &&
      typeof IntersectionObserver == "function" &&
      (A = new IntersectionObserver((ah) => {
        for (let ai of ah) {
          let aj = ai.target,
            ak = C.get(aj);
          if (ak) ak.visible = ai.isIntersecting;
          else {
            if (ai.isIntersecting && aj.isConnected !== !1 && te.has(aj)) {
              let al = te.get(aj);
              (te.delete(aj), (al.visible = !0), C.set(aj, al), at());
            }
          }
        }
      })),
    A
  );
}
function Ie(ah, ai) {
  ah.tagName === "IMG" ? (ah.src = ai) : (ah.style.backgroundImage = 'url("' + ai + "\x22)");
}
var Sr = 48,
  Lr = 1000 / 15,
  An = 0,
  Sn = 0;
function Ln(ah) {
  ut = 0;
  let ai = An <= Sr || ah - Sn >= Lr - 1;
  ai && (Sn = ah);
  let aj = 0;
  for (let ak of C.values()) {
    if (ak.node.isConnected === !1) {
      (C.delete(ak.node),
        ak.loop
          ? (te.set(ak.node, ak), A && (A.unobserve(ak.node), A.observe(ak.node)))
          : A && A.unobserve(ak.node));
      continue;
    }
    let al = ak.urls.length,
      am = Math.max(0, Math.floor((ah - ak.start) / ak.frameMs)),
      ao = !1;
    (ak.loop
      ? (am = am < al ? am : ak.loopFrom + ((am - ak.loopFrom) % (al - ak.loopFrom)))
      : am >= al - 1 && ((am = al - 1), (ao = !0)),
      ak.visible && aj++,
      am !== ak.shown && ((ak.visible && ai) || ao) && ((ak.shown = am), Ie(ak.node, ak.urls[am])),
      ao && (ht(ak.node), ak.onDone && ak.onDone()));
  }
  ((An = aj), at());
}
function at() {
  !ut &&
    C.size > 0 &&
    (ut =
      typeof requestAnimationFrame == "function"
        ? requestAnimationFrame(Ln)
        : setTimeout(() => Ln(performance.now()), 1000 / Te));
}
function ht(ah) {
  (C.delete(ah) || te.delete(ah)) && A && A.unobserve(ah);
}
function dt(ah, ai, aj, ak = {}) {
  let al = ak.loop !== !1,
    am = ai + "|" + aj + "|" + (ak.mode || "auto") + "|" + (ak.fps || Te),
    ao = ne.get(ah);
  if (al && ao && ao.loop && ao.key === am) return ao.plan;
  let ap = br++;
  ht(ah);
  let aq = Math.max(0, ak.from || 0);
  Ie(ah, m(ai, aj, aq > 0 ? { frame: aq + 1 } : void 0));
  let as = Rr(ah, ai, aj, ak, ap, aq);
  return (ne.set(ah, { seq: ap, key: am, loop: al, plan: as }), as);
}
async function Rr(ah, ai, aj, ak, al, am) {
  let ao = () => {
      let av = ne.get(ah);
      return !!(av && av.seq === al);
    },
    ap = await vn(ai, aj, ak.mode || "auto");
  if (!ao()) return ap;
  if (!ap) return (ne.delete(ah), ak.onDone && ak.onDone(), null);
  let aq = Math.min(ap.urls.length - 1, am);
  if ((Ie(ah, ap.urls[aq]), await Promise.all(ap.urls.map(kr)), !ao())) return ap;
  let as = 1000 / (ak.fps || Te);
  C.set(ah, {
    node: ah,
    urls: ap.urls,
    loopFrom: ap.loopFrom || 0,
    frameMs: as,
    start: performance.now() - aq * as,
    shown: aq,
    loop: ak.loop !== !1,
    onDone: ak.onDone,
    visible: !0,
    seq: al,
  });
  let au = Ar();
  return (au && au.observe(ah), at(), ap);
}
function xn(ah, ai) {
  (ne.delete(ah),
    ht(ah),
    ai && ai.file && ai.name !== void 0 && Ie(ah, m(ai.file, ai.name, { frame: ai.frame || 1 })));
}
var lt = new Map(),
  xe = null;
function vr(ah, ai, aj) {
  if (!xe) {
    xe = new Uint32Array(256);
    for (let al = 0; al < 256; al++) {
      let am = al;
      for (let ao = 0; ao < 8; ao++) am = am & 1 ? 3988292384 ^ (am >>> 1) : am >>> 1;
      xe[al] = am >>> 0;
    }
  }
  let ak = 4294967295;
  for (let ap = ai; ap < aj; ap++) ak = xe[(ak ^ ah[ap]) & 255] ^ (ak >>> 8);
  return (ak ^ 4294967295) >>> 0;
}
function xr(ah) {
  let ai = [137, 80, 78, 71, 13, 10, 26, 10];
  if (ah.length < 8 || ai.some((am, ao) => ah[ao] !== am)) return null;
  let aj = [],
    ak = new DataView(ah.buffer, ah.byteOffset, ah.byteLength),
    al = 8;
  for (; al + 12 <= ah.length;) {
    let am = ak.getUint32(al),
      ao = String.fromCharCode(ah[al + 4], ah[al + 5], ah[al + 6], ah[al + 7]);
    if (al + 12 + am > ah.length) return null;
    if (
      (aj.push({ type: ao, data: ah.subarray(al + 8, al + 8 + am) }),
      (al += 12 + am),
      ao === "IEND")
    )
      break;
  }
  return aj;
}
function ft(ah, ai) {
  if (!ah || !ai) return ah === ai;
  if (ah.length !== ai.length) return !1;
  for (let aj = 0; aj < ah.length; aj++) if (ah[aj] !== ai[aj]) return !1;
  return !0;
}
function Tr(ah, ai, aj) {
  let ak = ah.map(xr);
  if (ak.length === 0 || ak.some((aB) => !aB)) return null;
  let al = (aB, aC) => {
      let aD = aB.find((aE) => aE.type === aC);
      return aD ? aD.data : null;
    },
    am = al(ak[0], "IHDR"),
    ao = al(ak[0], "PLTE"),
    ap = al(ak[0], "tRNS");
  if (!am || am.length !== 13) return null;
  for (let aB of ak)
    if (
      !ft(al(aB, "IHDR"), am) ||
      !ft(al(aB, "PLTE"), ao) ||
      !ft(al(aB, "tRNS"), ap) ||
      !aB.some((aC) => aC.type === "IDAT")
    )
      return null;
  let aq = [{ type: "IHDR", data: am }],
    as = (aC) => [(aC >>> 24) & 255, (aC >>> 16) & 255, (aC >>> 8) & 255, aC & 255];
  (aq.push({ type: "acTL", data: new Uint8Array([...as(ak.length), ...as(0)]) }),
    ao && aq.push({ type: "PLTE", data: ao }),
    ap && aq.push({ type: "tRNS", data: ap }));
  let au = am.subarray(0, 4),
    av = am.subarray(4, 8),
    aw = 0;
  (ak.forEach((aC, aD) => {
    aq.push({
      type: "fcTL",
      data: new Uint8Array([
        ...as(aw++),
        ...au,
        ...av,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        (ai >>> 8) & 255,
        ai & 255,
        (aj >>> 8) & 255,
        aj & 255,
        0,
        0,
      ]),
    });
    for (let aE of aC)
      if (aE.type === "IDAT") {
        if (aD === 0) aq.push(aE);
        else {
          let aF = new Uint8Array(4 + aE.data.length);
          (aF.set(as(aw++), 0), aF.set(aE.data, 4), aq.push({ type: "fdAT", data: aF }));
        }
      }
  }),
    aq.push({ type: "IEND", data: new Uint8Array(0) }));
  let ax = 8;
  for (let aC of aq) ax += 12 + aC.data.length;
  let ay = new Uint8Array(ax);
  ay.set([137, 80, 78, 71, 13, 10, 26, 10], 0);
  let az = new DataView(ay.buffer),
    aA = 8;
  for (let aD of aq) {
    az.setUint32(aA, aD.data.length);
    for (let aE = 0; aE < 4; aE++) ay[aA + 4 + aE] = aD.type.charCodeAt(aE);
    (ay.set(aD.data, aA + 8),
      az.setUint32(aA + 8 + aD.data.length, vr(ay, aA + 4, aA + 8 + aD.data.length)),
      (aA += 12 + aD.data.length));
  }
  return ay;
}
function Tn(ah, ai, aj = "auto") {
  let ak = ah + "|" + ai + "|" + aj,
    al = lt.get(ak);
  return (
    al ||
      ((al = Ir(ah, ai, aj)
        .catch(() => null)
        .then((am) => (am || lt.delete(ak), am))),
      lt.set(ak, al)),
    al
  );
}
async function Ir(ah, ai, aj) {
  if (
    typeof Blob != "function" ||
    typeof URL > "u" ||
    typeof URL.createObjectURL != "function" ||
    typeof fetch != "function"
  )
    return null;
  let ak = await vn(ah, ai, aj);
  if (!ak) return null;
  let al = await Promise.all(
      ak.urls.map(async (ao) => {
        let ap = await ln(ao);
        if (!ap) throw new Error("không tải được " + ao);
        return ap;
      }),
    ),
    am = Tr(al, 1, Te);
  return am ? URL.createObjectURL(new Blob([am], { type: "image/png" })) : null;
}
var Or = Object.freeze({ 4: "ui.item.light3", 5: "ui.item.light4", 6: "ui.item.shishi.mc" });
function io(ah, ai) {
  let aj = Or[ai] || "";
  ah.dataset.light !== aj &&
    ((ah.dataset.light = aj),
    xn(ah),
    (ah.style.backgroundImage = ""),
    aj &&
      Tn(l.UI, aj).then((ak) => {
        ah.dataset.light === aj &&
          (ak ? (ah.style.backgroundImage = 'url("' + ak + "\x22)") : dt(ah, l.UI, aj));
      }));
}
export {
  Be as a,
  Cr as b,
  _r as c,
  Gr as d,
  Qr as e,
  Yr as f,
  Xr as g,
  Te as h,
  to as i,
  no as j,
  dt as k,
  xn as l,
  io as m,
};
