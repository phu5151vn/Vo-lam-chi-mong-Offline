import { h as e, k as i } from "./chunk-6SHQUPYJ.js";
import { d as l } from "./chunk-DUIZS5LM.js";
import { j as n } from "./chunk-MHXCYSWN.js";
var g,
  d,
  L = Math.random().toString(36).slice(2, 12) + Date.now().toString(36);
function K(o = globalThis) {
  let r = String((o.navigator && o.navigator.userAgent) || "");
  return /\bElectron\//.test(r)
    ? "electron"
    : o.cefQuery || o.CefSharp || o.cefSharp
      ? "cef"
      : o.__vlcmLauncher === 1
        ? "vlcm-launcher"
        : o.chrome && o.chrome.webview
          ? "webview2"
          : "";
}
function B(r) {
  let u = r.document && r.document.documentElement,
    v = u && u.dataset ? u.dataset.vlUi : "";
  return v ? v === "touch" : e(r).touchPrimary;
}
function I(u = globalThis) {
  if (u === globalThis && g !== void 0) return g;
  let v = "";
  try {
    let z = u.document,
      F = z && typeof z.createElement == "function" ? z.createElement("canvas") : null,
      Q = F ? F.getContext("webgl") || F.getContext("experimental-webgl") : null;
    if (Q) {
      let X = Q.getExtension("WEBGL_debug_renderer_info");
      v = String(
        (X && Q.getParameter(X.UNMASKED_RENDERER_WEBGL)) || Q.getParameter(Q.RENDERER) || "",
      ).slice(0, 160);
      let Y = Q.getExtension("WEBGL_lose_context");
      Y && Y.loseContext();
    }
  } catch {
    v = "";
  }
  return (u === globalThis && (g = v), v);
}
function S(u = globalThis) {
  if (u === globalThis && d) return { ...d };
  let v = u.navigator || {},
    z = (Z) => {
      try {
        return typeof u.matchMedia == "function" && u.matchMedia(Z).matches === !0;
      } catch {
        return !1;
      }
    },
    F = u.screen || {},
    Q = !1;
  try {
    Q = new URLSearchParams(u.location ? u.location.search : "").get("mobile") === "1";
  } catch {
    Q = !1;
  }
  let X = v.userAgentData && typeof v.userAgentData == "object" ? v.userAgentData : null,
    Y = {
      mtp: Number(v.maxTouchPoints) || 0,
      touch: "ontouchstart" in u || typeof u.TouchEvent == "function",
      coarse: z("(pointer: coarse)"),
      hoverNone: z("(hover: none)"),
      anyFine: z("(any-pointer: fine)"),
      anyHover: z("(any-hover: hover)"),
      sw: Number(F.width) || 0,
      sh: Number(F.height) || 0,
      dpr: Number(u.devicePixelRatio) || 0,
      ori: String((F.orientation && F.orientation.type) || ""),
      plat: String(v.platform || ""),
      uad: !!X,
      gpu: I(u),
      touchUI: B(u),
      forced: Q,
      emb: K(u),
      tab: L,
    };
  return (
    X && ((Y.uadMobile = X.mobile === !0), (Y.uadPlat = String(X.platform || ""))),
    u === globalThis && (d = Y),
    { ...Y }
  );
}
function V(o = globalThis) {
  try {
    return JSON.stringify(S(o));
  } catch {
    return "";
  }
}
function h() {
  try {
    return S();
  } catch {
    return;
  }
}
var k = "Kết nối thất bại, hãy thử lại";
function y(o) {
  if (o && o.ok) {
    let r = n(o.res);
    r && console.error("[resenc] khoá tài nguyên hỏng:", r);
  }
  return o;
}
var U = 15000;
async function s(u, v, z, F) {
  let Q = typeof AbortController == "function" ? new AbortController() : null,
    X = Q ? setTimeout(() => Q.abort(), U) : 0;
  try {
    let Y = {};
    (z !== void 0 && (Y["Content-Type"] = "application/json"),
      F && (Y.Authorization = "Bearer " + F));
    let Z = await fetch(v, {
        method: u,
        headers: Y,
        body: z === void 0 ? void 0 : JSON.stringify(z),
        cache: "no-store",
        signal: Q ? Q.signal : void 0,
      }),
      a0 = await Z.json();
    return a0 && typeof a0 == "object"
      ? ((a0.httpStatus = Z.status),
        (Z.status === 429 || Z.status === 503) &&
          Z.headers &&
          (a0.retryAfter = Number(Z.headers.get("Retry-After")) || 0),
        a0)
      : { ok: !1, error: k };
  } catch {
    return { ok: !1, error: k, network: !0 };
  } finally {
    clearTimeout(X);
  }
}
function tt(o) {
  let r = o ? o.httpStatus | 0 : 0;
  return (
    !o ||
    o.network === !0 ||
    r === 0 ||
    r === 429 ||
    r >= 500 ||
    /bảo trì/i.test(String(o.error || ""))
  );
}
function et(o) {
  return /bị (khóa|khoá)/i.test(String(o || ""));
}
var x = "vlcm_login_cho:",
  N = 15000,
  $ = 5 * 60000,
  m = 10 * 60000,
  T = m + N,
  E = new Map();
function M(o) {
  try {
    return JSON.parse(globalThis.localStorage.getItem(x + o)) || null;
  } catch {
    return E.get(o) || null;
  }
}
function C(o, r) {
  E.set(o, r);
  try {
    globalThis.localStorage.setItem(x + o, JSON.stringify(r));
  } catch {}
}
function p(o) {
  E.delete(o);
  try {
    globalThis.localStorage.removeItem(x + o);
  } catch {}
}
function J(r, u, v = Math.random()) {
  return Math.max(Math.min(u * 1000, m), Math.min(N * 2 ** r, $)) + v * N;
}
function H(o) {
  let r = Math.ceil(o / 1000);
  return r < 60
    ? r + " giây"
    : Math.floor(r / 60) + " phút" + (r % 60 ? "\x20" + (r % 60) + " giây" : "");
}
function R(o, r) {
  return (
    (r ? "Đăng nhập sai quá nhiều lần" : "Đăng nhập quá nhanh") +
    ". Vui lòng chờ " +
    H(o) +
    " rồi thử lại."
  );
}
var f = " dong",
  _ = 3000,
  j = 30000;
function W(r, u, v = Math.random()) {
  return Math.max(Math.min(u * 1000, m), Math.min(_ * 2 ** r, j)) + v * _;
}
function P(o) {
  return o.network === !0 || o.cho === !0 || (o.httpStatus | 0) >= 500;
}
function D(o, r) {
  return (
    (r ? "Chưa kết nối được tới máy chủ đăng nhập" : "Máy chủ đăng nhập đang đông người") +
    ". Vui lòng chờ " +
    H(o) +
    " rồi thử lại."
  );
}
async function G(z, F) {
  let Q = String(z || "")
      .trim()
      .toLowerCase(),
    X = M(Q),
    Y = Date.now();
  if ((X && !(X.den - Y <= T) && (p(Q), (X = null)), X && Y < X.den))
    return { ok: !1, httpStatus: 429, error: R(X.den - Y, X.khoa) };
  let Z = M(f);
  if ((Z && !(Z.den - Y <= T) && (p(f), (Z = null)), Z && Y < Z.den + Math.random() * _))
    return { ok: !1, httpStatus: 503, cho: !0, error: D(Math.max(Z.den - Y, 1000), Z.mang) };
  let a0 = await F();
  if (P(a0)) {
    let a1 = Z ? (Y < Z.den ? Z.lan : Y - Z.den < m ? Z.lan + 1 : 0) : 0,
      a2 = W(a1, a0.retryAfter || 0),
      a3 = M(f),
      a4 = Math.max(Y + a2, a3 && a3.den - Y <= T ? a3.den : 0);
    (C(f, { den: a4, lan: a1, mang: a0.network === !0 }),
      (a0.error = D(a4 - Y, a0.network === !0)));
  } else {
    if (a0.httpStatus === 429) {
      let a5 = X && Y - X.den < m ? X.lan + 1 : 0,
        a6 = J(a5, a0.retryAfter || 0),
        a7 = /tạm kh[oó]a/i.test(String(a0.error || ""));
      (C(Q, { den: Y + a6, lan: a5, khoa: a7 }), (a0.error = R(a6, a7)));
    } else X && !a0.network && p(Q);
  }
  return (Z && !P(a0) && p(f), a0);
}
function q(o = "") {
  let r = (u, v) => s("POST", o + u, v);
  return {
    base: o,
    login: (u) => r("/api/login", { account: u, hints: h() }).then(y),
    loginTicket: (u) => r("/api/login", { ticket: u, hints: h() }).then(y),
    resume: (u, v) => r("/api/session/resume", { token: u, channel: v, hints: h() }).then(y),
    selectChannel: (u, v, z) =>
      r(
        "/api/channel/select",
        z ? { token: u, channel: v, server: z, hints: h() } : { token: u, channel: v, hints: h() },
      ),
    roleList: (u) => r("/api/role/list", { token: u }),
    randomName: (u) => r("/api/role/random-name", { token: u }),
    createRole: (u, v, z, F) => r("/api/role/create", { token: u, name: v, party: z, head: F }),
    deleteRole: (u, v) => r("/api/role/delete", { token: u, roleId: v }),
    deletedRoles: (u) => r("/api/role/deleted", { token: u }),
    restoreRole: (u, v) => r("/api/role/restore", { token: u, roleId: v }),
  };
}
var nt = q("");
function ot(r, u = l) {
  let v = { ...(u ? { o: u } : {}), ...(i() ? { dt: !0 } : {}) };
  return {
    base: r,
    login: (z, F, Q) =>
      G(z, () =>
        s(
          "POST",
          r + "/login",
          Q ? { account: z, password: F, remember: !0, ...v } : { account: z, password: F, ...v },
        ),
      ),
    loginSaved: (z, F) => G(z, () => s("POST", r + "/login", { account: z, token: F, ...v })),
    forget: (z) => s("POST", r + "/forget", { token: z }),
    servers: (z) => s("GET", r + "/servers", void 0, z),
    ticket: (z, F) => s("POST", r + "/ticket", { server: F }, z),
    wallet: (z) => s("GET", r + "/wallet", void 0, z),
    logout: (z) => s("POST", r + "/logout", {}, z),
    resolve: (z) => s("POST", r + "/resolve", { ticket: z }),
    goiY: () => s("GET", r + "/dev/goi-y"),
  };
}
export { K as a, V as b, tt as c, et as d, q as e, nt as f, ot as g };
