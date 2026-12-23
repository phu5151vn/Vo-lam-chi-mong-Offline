import { a as e, b as f, e as g, f as i } from "./chunk-7B2T4ORR.js";
import { x as k } from "./chunk-DUIZS5LM.js";
import {
  c as l,
  d as m,
  e as n,
  g as o,
  h as p,
  i as r,
  k as s,
  l as t,
  o as u,
  q as v,
  t as w,
  u as I,
  v as U,
  w as Y,
  x as a0,
} from "./chunk-MHXCYSWN.js";
var It = [6000, 10000, 20000],
  Et = 3,
  Tt = 45000;
function Rt(a1) {
  if (!a1) return 1;
  let a2 = String(a1.effectiveType || ""),
    a3 = Number(a1.rtt) || 0;
  return a2 === "slow-2g" || a2 === "2g" || a3 >= 800 ? 2.5 : a2 === "3g" || a3 >= 400 ? 1.5 : 1;
}
function At(a1, a2, a3) {
  let a4 = a1[Math.min(a2, a1.length) - 1];
  return Math.min(Math.round(a4 * a3), Math.max(a4, Tt));
}
var b = () => (typeof performance < "u" && performance.now ? performance.now() : Date.now()),
  z = 0,
  _t = { fail: 8, ok: 4, dead: 3, resfail: 8, resok: 4, resdead: 3 },
  ct = { fail: 0, ok: 0, dead: 0, resfail: 0, resok: 0, resdead: 0 };
function W(a1) {
  let a2 = { inflight: z };
  try {
    let a3 = typeof navigator < "u" ? navigator.connection : null;
    a3 && (a2.net = { type: a3.effectiveType, rtt: a3.rtt, down: a3.downlink });
  } catch {}
  try {
    let a4 = /[?&]o=(\d{1,2})(?:&|$)/.exec(typeof location < "u" ? location.search : "");
    a2.khe = a4 ? Number(a4[1]) : 0;
  } catch {}
  try {
    let a5 = typeof location < "u" ? new URL(a1, location.href).href : a1,
      a6 =
        typeof performance < "u" && performance.getEntriesByName
          ? performance.getEntriesByName(a5)
          : [];
    a6.length > 0 && (a2.proto = a6[a6.length - 1].nextHopProtocol || "");
  } catch {}
  try {
    a2.vis = typeof document < "u" ? document.visibilityState : "";
  } catch {}
  return a2;
}
function K(a1, a2) {
  return (
    String(a2).startsWith("res ") && (a1 = "res" + a1),
    ct[a1] >= _t[a1] ? !1 : (ct[a1]++, !0)
  );
}
async function ut(a1, a2) {
  let a3 = a2.what || a1,
    a4 = a2.tries || Et,
    a5 = a2.timeoutsMs || (a2.timeoutMs ? [a2.timeoutMs] : It),
    a6 =
      a2.timeoutMs || a2.timeoutsMs ? 1 : Rt(typeof navigator < "u" ? navigator.connection : null),
    a7 = a2.fetchImpl || fetch,
    a8 = a2.signal || null,
    a9 = () => Object.assign(new Error(a3 + ": đã huỷ"), { name: "AbortError" }),
    aa = b(),
    ab = [],
    ac = null;
  z++;
  try {
    for (let ad = 1; ad <= a4; ad++) {
      if (a8 && a8.aborted) throw a9();
      let ae = At(a5, ad, a6),
        af = typeof AbortController == "function" ? new AbortController() : null,
        ag = 0,
        ah = null,
        ai = new Promise((al, am) => {
          ((ag = setTimeout(() => {
            (af && af.abort(),
              am(
                new Error(
                  a3 +
                    ": quá " +
                    Math.round(ae / 1000) +
                    " giây chưa tải xong (lượt " +
                    ad +
                    "/" +
                    a4 +
                    ")",
                ),
              ));
          }, ae)),
            a8 &&
              ((ah = () => {
                (af && af.abort(), am(a9()));
              }),
              a8.addEventListener("abort", ah, { once: !0 })));
        }),
        aj = b(),
        ak = {};
      (af && (ak.signal = af.signal), a2.priority && (ak.priority = a2.priority));
      try {
        let al = await Promise.race([
          (async () => {
            let am = await a7(a1, Object.keys(ak).length > 0 ? ak : void 0);
            if (!am.ok) return { ok: !1, status: am.status, data: null };
            let an = a2.as === "json" ? await am.json() : await am.arrayBuffer();
            return { ok: !0, status: am.status, data: an };
          })(),
          ai,
        ]);
        return (
          clearTimeout(ag),
          a8 && ah && a8.removeEventListener("abort", ah),
          ad > 1 &&
            !a2.quiet &&
            K("ok", a3) &&
            i(
              new Error(
                a3 + ": tải xong ở lượt " + ad + "/" + a4 + " sau " + Math.round(b() - aa) + " ms",
              ),
              {
                where: "fetchRetry",
                what: a3,
                url: a1,
                outcome: "ok",
                try: ad,
                ms: Math.round(b() - aj),
                totalMs: Math.round(b() - aa),
                failedMs: ab,
                ...W(a1),
              },
            ),
          al
        );
      } catch (am) {
        if ((clearTimeout(ag), a8 && ah && a8.removeEventListener("abort", ah), a8 && a8.aborted))
          throw a9();
        ac = am;
        let an = Math.round(b() - aj);
        (ab.push(an),
          e.warn("net", a3 + ":\x20" + (am && am.message ? am.message : am)),
          ad === 1 &&
            !a2.quiet &&
            K("fail", a3) &&
            g(
              am,
              {
                where: "fetchRetry",
                what: a3,
                url: a1,
                try: ad,
                outcome: "fail",
                ms: an,
                ...W(a1),
              },
              f,
            ));
      }
    }
    throw (
      !a2.quiet &&
        K("dead", a3) &&
        i(new Error(a3 + ": hết " + a4 + " lượt, " + Math.round(b() - aa) + " ms"), {
          where: "fetchRetry",
          what: a3,
          url: a1,
          outcome: "dead",
          totalMs: Math.round(b() - aa),
          failedMs: ab,
          ...W(a1),
        }),
      ac || new Error(a3 + ": không tải được")
    );
  } finally {
    z--;
  }
}
function $(a1) {
  return String(a1)
    .replace(/^\/+/, "")
    .replace(/^res\//i, "");
}
var ft = !1;
function j(a1) {
  return k("/res/" + $(a1));
}
function fe(a1) {
  return P(a1);
}
function P(a1) {
  let a2 = w($(a1));
  return a2 !== "" && U(a2);
}
function le(a1) {
  return F(w($(a1)));
}
async function F(a1) {
  for (let a2 = 0; a2 < 4; a2++) {
    if (a1 === "") return "plain";
    if (U(a1) && I()) return "enc";
    if (!u(a1)) return "plain";
    await Promise.race([t(), v()]);
  }
  return (await t(), U(a1) && I() ? "enc" : "plain");
}
var jt = [10000, 20000];
async function lt(a1, a2, a3) {
  if (a3.timed)
    return ut(a1, {
      as: "arrayBuffer",
      what: "res " + a2,
      tries: 2,
      timeoutsMs: jt,
      signal: a3.signal,
      priority: a3.priority,
    });
  let a4 = await fetch(a1, { signal: a3.signal });
  return a4.ok
    ? { ok: !0, status: a4.status, data: await a4.arrayBuffer() }
    : { ok: !1, status: a4.status, data: null };
}
async function Pt(a1, a2 = {}) {
  let a3 = $(a1),
    a4 = I();
  if (a4 && P(a3)) {
    let a6 = k("/" + a0(a3)),
      a7 = "";
    try {
      let a8 = await lt(a6, a3, a2);
      if (a8.ok) return { ok: !0, status: a8.status, data: n(a4, a8.data), enc: !0 };
      a7 = "HTTP " + a8.status;
    } catch (a9) {
      if (a9 && a9.name === "AbortError") throw a9;
      a7 = String(a9 && a9.message ? a9.message : a9);
    }
    ft ||
      ((ft = !0),
      g(
        new Error("tài nguyên mã hoá hỏng (" + a7 + "), thử đường trần"),
        { where: "resfetch", what: a3 },
        { text: "Mạng chập chờn, đang tải lại…" },
      ));
  }
  let a5 = await lt(j(a3), a3, a2);
  return a5.ok
    ? { ok: !0, status: a5.status, data: new Uint8Array(a5.data) }
    : { ok: !1, status: a5.status, data: null };
}
function Ot(a1) {
  let a2 = a1.toLowerCase();
  return a2.endsWith(".jpg") || a2.endsWith(".jpeg")
    ? "image/jpeg"
    : a2.endsWith(".png")
      ? "image/png"
      : a2.endsWith(".bgm")
        ? "audio/mpeg"
        : "application/octet-stream";
}
async function Bt(a1, a2 = {}) {
  let a3 = await Pt(a1, a2);
  return a3.ok ? new Blob([a3.data], { type: Ot($(a1)) }) : null;
}
var Ut = 24,
  x = new Map();
function Ct(a1) {
  let a2 = $(a1);
  if (!P(a2)) return Promise.resolve(j(a2));
  let a3 = r() + "|" + a2.toLowerCase(),
    a4 = x.get(a3);
  if (a4 === void 0) {
    if (
      ((a4 = Bt(a2)
        .then(
          (a5) => (a5 ? URL.createObjectURL(a5) : ""),
          () => "",
        )
        .then((a5) => (a5 === "" ? (x.delete(a3), j(a2)) : a5))),
      x.set(a3, a4),
      x.size > Ut)
    ) {
      let [a5, a6] = x.entries().next().value;
      (x.delete(a5),
        a6.then((a7) => {
          a7.startsWith("blob:") && setTimeout(() => URL.revokeObjectURL(a7), 10000);
        }));
    }
  } else (x.delete(a3), x.set(a3, a4));
  return a4;
}
var dt = new WeakMap();
function de(a1, a2) {
  let a3 = $(a2);
  if ((dt.set(a1, a3), !P(a3))) {
    a1.src = j(a3);
    return;
  }
  Ct(a3).then((a4) => {
    dt.get(a1) === a3 && (a1.src = a4);
  });
}
var Lt = Object.freeze({
    SKIN: "program526/skin/skin.tse",
    UI: "program526/skin/ui.tse",
    LOGIN: "program526/skin/loginui.tse",
    SCENE: "program526/skin/sceneRes.tse",
  }),
  Nt = new Set([
    "ui.panel.canvas.bg",
    "ui.panel.canvas.noBtn.bg",
    "ui.sceondPanel.canvas.bg",
    "ui.secondPanel.canvas.noBtn.bg",
  ]),
  O = new Map();
function G(a1) {
  return String(a1).split("/").map(encodeURIComponent).join("/");
}
function q(a1, a2, a3) {
  let a4 = "/art/" + G(a1) + "/" + encodeURIComponent(String(a2)) + ".png",
    a5 = [];
  return (
    a3 &&
      (a3.frame > 1 && a5.push("frame=" + Math.floor(a3.frame)),
      a3.state && a3.state !== "up" && a5.push("state=" + encodeURIComponent(a3.state)),
      Number.isInteger(a3.tick) && a3.tick >= 0 && a5.push("tick=" + a3.tick),
      a3.version && a5.push("Ver=" + encodeURIComponent(a3.version))),
    a5.length && (a4 += "?" + a5.join("&")),
    k(a4)
  );
}
function gt(a1, a2) {
  let a3 = new Map(),
    a4 = Array.isArray(a2.images) ? a2.images : [];
  for (let a5 of a4) a5.name && !a3.has(a5.name) && a3.set(a5.name, a5);
  for (let a6 of a4) {
    let a7 = String(a6.id);
    a3.has(a7) || a3.set(a7, a6);
  }
  return { file: a1, version: a2.version || "", images: a4, get: (a8) => a3.get(String(a8)) };
}
function mt(a1) {
  let a2 = new Map();
  for (let a3 of (a1 && a1.components) || []) a2.has(a3.name) || a2.set(a3.name, a3.parts || []);
  return a2;
}
function wt(a1) {
  let a2 = O.get(a1);
  return (
    a2 ||
      ((a2 = $t(a1, "/art/" + G(a1) + "/index.json")
        .catch((a3) => {
          throw new Error("không nạp được danh sách hình của " + a1 + "\x20(" + a3.message + ")");
        })
        .then((a3) => gt(a1, a3))),
      a2.catch(() => O.delete(a1)),
      O.set(a1, a2)),
    a2
  );
}
async function Wt(a1, a2) {
  let a3 = kt() && o(a1, String(a2)) ? await ne(a1) : await wt(a1),
    a4 = a3.get(a2);
  if (!(!a4 || a4.error)) return { entry: a4, version: a3.version };
}
function Q(a1, a2, a3) {
  return {
    top: Math.max(0, a3.y),
    right: Math.max(0, a1 - a3.x - a3.w),
    bottom: Math.max(0, a2 - a3.y - a3.h),
    left: Math.max(0, a3.x),
  };
}
function Kt(a1, a2, a3, a4) {
  let a5 = Q(a2, a3, a4),
    a6 = a5.top + "\x20" + a5.right + "\x20" + a5.bottom + "\x20" + a5.left + " fill",
    a7 = a5.top + "px " + a5.right + "px " + a5.bottom + "px " + a5.left + "px";
  return "" + (a1 ? 'url("' + a1 + '") ' : "") + a6 + " / " + a7 + " / 0 stretch";
}
function zt(a1, a2, a3, a4 = {}) {
  let a5 = a3.name || a3.id,
    a6 = q(a2, a5, a4),
    a7 = a4.grid || a3.grid,
    a8 = a4.mode && a4.mode !== "auto" ? a4.mode : a7 ? "slice" : "background",
    a9 = a1.style;
  if (a8 === "slice" && a7) {
    let aa = Q(a3.w, a3.h, a7);
    ((a9.boxSizing = "border-box"),
      (a9.borderStyle = "solid"),
      (a9.borderColor = "transparent"),
      (a9.borderWidth = a4.inset
        ? aa.top + "px " + aa.right + "px " + aa.bottom + "px " + aa.left + "px"
        : "0"),
      (a9.borderImage = Kt(a6, a3.w, a3.h, a7)));
    let ab = a2 === Lt.SKIN && Nt.has(a5);
    (a1.classList.toggle("vl-body2", ab),
      ab ? a9.setProperty("--vl-body2", a9.borderImage) : a9.removeProperty("--vl-body2"),
      (a9.minWidth = aa.left + aa.right + "px"),
      (a9.minHeight = aa.top + aa.bottom + "px"),
      (a9.backgroundImage = ""));
    return;
  }
  ((a9.borderImage = ""),
    a1.classList.remove("vl-body2"),
    a9.removeProperty("--vl-body2"),
    (a9.backgroundImage = 'url("' + a6 + "\x22)"),
    (a9.backgroundRepeat = "no-repeat"),
    a4.fit === !1
      ? (a9.backgroundSize = "100% 100%")
      : ((a9.backgroundSize = a3.w + "px " + a3.h + "px"),
        (a9.width = a3.w + "px"),
        (a9.height = a3.h + "px")));
}
function Ft(a1, a2, a3, a4 = {}) {
  return B(a1, Ht(a1, a2, a3, a4));
}
async function Ht(a1, a2, a3, a4) {
  try {
    let a5 = await Wt(a2, a3);
    return a5
      ? (zt(a1, a2, a5.entry, { ...a4, version: a5.version }), !0)
      : (e.warn("art", "không có hình " + a3 + " trong " + a2), !1);
  } catch (a6) {
    return (e.warn("art", a6.message), !1);
  }
}
var Dt = 8000,
  X = new Set(),
  H = new Map(),
  yt = new Set(),
  Jt = [];
function B(a1, a2) {
  let a3 = { el: a1, p: a2 };
  X.add(a3);
  let a4 = () => X.delete(a3);
  return (a2.then(a4, a4), a2);
}
function qt(a1) {
  let a2 = H.get(a1);
  return (
    a2 ||
      ((a2 = new Promise((a3) => {
        let a4 = new Image();
        ((a4.onload = () => {
          (Jt.push(a4), yt.add(a1), a3(!0));
        }),
          (a4.onerror = () => {
            (H.delete(a1), a3(!1));
          }),
          (a4.src = a1));
      })),
      H.set(a1, a2)),
    a2
  );
}
function bt(a1, a2 = new Set()) {
  let a3 = a1.style;
  if (a3) {
    let a4 = typeof getComputedStyle == "function" ? getComputedStyle(a1) : null,
      a5 = a4
        ? (a4.backgroundImage || "") + "\x20" + (a4.borderImageSource || "")
        : Object.values(a3).join("\x20");
    for (let a6 of a5.matchAll(/url\("([^"]+)"\)/g)) a2.add(a6[1]);
  }
  for (let a7 of a1.children || []) bt(a7, a2);
  return a2;
}
function xt(a1) {
  return [...X].filter((a2) => a1.contains(a2.el)).map((a2) => a2.p);
}
function V(a1, a2 = new Set()) {
  let a3 = [...bt(a1)].filter((a4) => a4.includes("/art/") && !yt.has(a4) && !a2.has(a4));
  return a3.length
    ? (a3.forEach((a4) => a2.add(a4)),
      Promise.all([...a3.map(qt), ...xt(a1)]).then(() => V(a1, a2) || void 0))
    : null;
}
function Xt(a1) {
  let a2 = xt(a1);
  return Promise.all(a2).then(() => (a2.length ? Xt(a1) : V(a1) || void 0));
}
function ye(a1) {
  let a2 = V(a1);
  if (!a2) return (a1.classList.remove("hidden"), () => {});
  let a3 = !0,
    a4 = () => {
      a3 && ((a3 = !1), clearTimeout(a5), a1.classList.remove("hidden"));
    },
    a5 = setTimeout(a4, Dt);
  return (
    a2.then(a4),
    () => {
      ((a3 = !1), clearTimeout(a5));
    }
  );
}
var d = "art-button",
  pt = !1;
function Gt() {
  if (pt) return;
  pt = !0;
  let a1 = document.createElement("style");
  ((a1.dataset.art = "button"),
    (a1.textContent =
      "\x0a." +
      d +
      " { background-color: transparent; cursor: pointer; }\n." +
      d +
      ".art-slice { border-image-source: var(--art-up); }\n." +
      d +
      ".art-slice:hover { border-image-source: var(--art-over, var(--art-up)); }\n." +
      d +
      ".art-slice:active, ." +
      d +
      ".art-slice.is-down { border-image-source: var(--art-down, var(--art-over, var(--art-up))); }\n." +
      d +
      ".art-plain { background-image: var(--art-up); }\n." +
      d +
      ".art-plain:hover { background-image: var(--art-over, var(--art-up)); }\n." +
      d +
      ".art-plain:active, ." +
      d +
      ".art-plain.is-down { background-image: var(--art-down, var(--art-over, var(--art-up))); }\n." +
      d +
      ":disabled, ." +
      d +
      ".is-disabled { filter: grayscale(1); cursor: default; pointer-events: none; }\n"),
    document.head.appendChild(a1));
}
function Qt(a1, a2, a3, a4 = {}) {
  return B(a1, Vt(a1, a2, a3, a4));
}
async function Vt(a1, a2, a3, a4) {
  try {
    let a5 = await wt(a2),
      a6 = a3.button || a3.up,
      a7 = a5.get(a6);
    if (!a7 || a7.error) return (e.warn("art", "không có hình " + a6 + " trong " + a2), !1);
    let a8 = a5.version,
      a9 = {};
    if (a3.button) {
      let ad = a7.states || ["up"];
      for (let ae of ["up", "over", "down"])
        ad.includes(ae) && (a9[ae] = q(a2, a3.button, { state: ae, version: a8 }));
    } else
      for (let af of ["up", "over", "down"]) {
        let ag = a3[af] && a5.get(a3[af]);
        ag && !ag.error && (a9[af] = q(a2, a3[af], { version: a8 }));
      }
    Gt();
    let aa = a4.grid || a7.grid,
      ab = a4.mode === "slice" || (a4.mode !== "background" && !!aa),
      ac = a1.style;
    (a1.classList.add(d),
      a1.classList.toggle("art-slice", ab && !!aa),
      a1.classList.toggle("art-plain", !(ab && aa)));
    for (let ah of ["up", "over", "down"])
      a9[ah]
        ? (ac.setProperty("--art-" + ah, 'url("' + a9[ah] + "\x22)"),
          ah !== "up" && (new Image().src = a9[ah]))
        : ac.removeProperty("--art-" + ah);
    if (ab && aa) {
      let ai = Q(a7.w, a7.h, aa);
      ((ac.boxSizing = "border-box"),
        (ac.borderStyle = "solid"),
        (ac.borderColor = "transparent"),
        (ac.borderWidth = a4.inset
          ? ai.top + "px " + ai.right + "px " + ai.bottom + "px " + ai.left + "px"
          : "0"),
        (ac.borderImageSlice =
          ai.top + "\x20" + ai.right + "\x20" + ai.bottom + "\x20" + ai.left + " fill"),
        (ac.borderImageWidth =
          ai.top + "px " + ai.right + "px " + ai.bottom + "px " + ai.left + "px"),
        (ac.borderImageOutset = "0"),
        (ac.borderImageRepeat = "stretch"),
        (ac.minWidth = ai.left + ai.right + "px"),
        (ac.minHeight = ai.top + ai.bottom + "px"));
    } else
      ((ac.backgroundRepeat = "no-repeat"),
        (ac.borderStyle = "none"),
        a4.fit === !1
          ? (ac.backgroundSize = "100% 100%")
          : ((ac.backgroundSize = a7.w + "px " + a7.h + "px"),
            (ac.width = a7.w + "px"),
            (ac.height = a7.h + "px")));
    return !0;
  } catch (aj) {
    return (e.warn("art", aj.message), !1);
  }
}
var M = null;
function Yt() {
  return (
    M ||
      ((M = $t(null, "/art/skin.json")
        .catch((a1) => {
          throw new Error("không nạp được bảng thành phần giao diện (" + a1.message + ")");
        })
        .then(mt)),
      M.catch(() => {
        M = null;
      })),
    M
  );
}
function be(a1, a2, a3 = {}) {
  return B(a1, Zt(a1, a2, a3));
}
async function Zt(a1, a2, a3) {
  try {
    let a4 = await vt(a2),
      a5 = (a9) => a4 && a4.find((aa) => aa.part === a9 && aa.file),
      a6 = a5("upImage");
    if (!a6) return (e.warn("art", "thành phần " + a2 + " không có hình trong SWF"), !1);
    let a7 = a5("overImage"),
      a8 = a5("downImage");
    return Qt(
      a1,
      a6.file,
      {
        up: a6.name,
        over: a7 && a7.file === a6.file ? a7.name : void 0,
        down: a8 && a8.file === a6.file ? a8.name : void 0,
      },
      { mode: a6.grid ? "slice" : "background", ...a3, grid: a6.grid },
    );
  } catch (a9) {
    return (e.warn("art", a9.message), !1);
  }
}
function xe(a1, a2, a3 = {}) {
  return B(a1, te(a1, a2, a3));
}
async function te(a1, a2, a3) {
  try {
    let a4 = await vt(a2),
      a5 = a4 && a4.find((a6) => a6.part === "backgroundImage" && a6.file);
    return a5
      ? Ft(a1, a5.file, a5.name, { ...a3, grid: a3.grid || a5.grid })
      : (e.warn("art", "thành phần " + a2 + " không có ảnh nền trong SWF"), !1);
  } catch (a6) {
    return (e.warn("art", a6.message), !1);
  }
}
async function ee(a1) {
  if (a1.length >= 2 && a1[0] === 31 && a1[1] === 139 && typeof DecompressionStream == "function") {
    let a2 = new Blob([a1]).stream().pipeThrough(new DecompressionStream("gzip"));
    return JSON.parse(await new Response(a2).text());
  }
  return JSON.parse(new TextDecoder().decode(a1));
}
async function $t(a1, a2) {
  if ((await F("art")) === "enc") {
    let a3 = I(),
      a4 = a1 === null ? null : m(a1);
    if (a1 !== null && !a4) return ht(a2);
    let a5 =
      a1 === null
        ? a0(l + "skin.json")
        : Y(a4.file, a4.rest ? a4.rest + "/index.json" : "index.json");
    try {
      let a6 = await fetch(k("/" + a5));
      if (a6.ok && a3) return await ee(n(a3, await a6.arrayBuffer()));
    } catch {}
  }
  return ht(a2);
}
async function ht(a1) {
  let a2 = await fetch(k(a1));
  if (!a2.ok) throw new Error("HTTP " + a2.status);
  return a2.json();
}
function kt() {
  return u("art") && !s();
}
var D = new Map();
p(() => {
  (O.clear(), (M = null));
});
function ne(a1) {
  let a2 = D.get(a1);
  return (
    a2 ||
      ((a2 = fetch(k("/art/" + G(a1) + "/index.json"))
        .then((a3) => {
          if (!a3.ok)
            throw new Error(
              "không nạp được danh sách hình của " + a1 + " (HTTP " + a3.status + ")",
            );
          return a3.json();
        })
        .then((a3) => gt(a1, a3))),
      a2.catch(() => D.delete(a1)),
      D.set(a1, a2)),
    a2
  );
}
var J = null;
async function vt(a1) {
  if (kt()) {
    J ||
      (J = fetch(k("/art/skin.json"))
        .then((a3) => (a3.ok ? a3.json() : { components: [] }))
        .then(mt, () => new Map()));
    let a2 = (await J).get(a1);
    if (a2) return a2;
  }
  return (await Yt()).get(a1);
}
export {
  ut as a,
  j as b,
  fe as c,
  P as d,
  le as e,
  F as f,
  Pt as g,
  Bt as h,
  de as i,
  Lt as j,
  q as k,
  wt as l,
  Wt as m,
  zt as n,
  Ft as o,
  Xt as p,
  ye as q,
  Qt as r,
  be as s,
  xe as t,
};
