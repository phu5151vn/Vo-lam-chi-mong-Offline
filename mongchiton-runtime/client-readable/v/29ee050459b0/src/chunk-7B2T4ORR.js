import { a as g } from "./chunk-22EERFU2.js";
import { H as n, J as o } from "./chunk-DUIZS5LM.js";
var h = new Array(500),
  l = 0,
  p = 0,
  S = [],
  k = (() => {
    let r = globalThis;
    if (!r.VLCM_BOOT) return !1;
    try {
      return r.localStorage.getItem("vlcm_log") !== "1";
    } catch {
      return !0;
    }
  })();
function v(r) {
  return r
    .map((u) => {
      if (u instanceof Error) return u.stack ? u.message + "\x0a" + u.stack : u.message;
      if (typeof u == "object" && u !== null)
        try {
          return JSON.stringify(u);
        } catch {
          return String(u);
        }
      return String(u);
    })
    .join("\x20");
}
function d(u, J, Q) {
  let V = { t: Date.now(), level: u, tag: J, msg: v(Q) };
  ((h[l] = V), (l = (l + 1) % 500), p < 500 && p++);
  let X = "[" + J + "]";
  switch (u) {
    case "debug":
      k || console.debug(X, ...Q);
      break;
    case "info":
      k || console.info(X, ...Q);
      break;
    case "warn":
      console.warn(X, ...Q);
      break;
    case "error":
      console.error(X, ...Q);
      break;
  }
  for (let Y of S)
    try {
      Y(V);
    } catch {}
}
var f = {
    debug(r, ...u) {
      d("debug", r, u);
    },
    info(r, ...u) {
      d("info", r, u);
    },
    warn(r, ...u) {
      d("warn", r, u);
    },
    error(r, ...u) {
      d("error", r, u);
    },
    get entries() {
      return p < 500 ? h.slice(0, p) : h.slice(l).concat(h.slice(0, l));
    },
    onEntry(r) {
      S.push(r);
    },
  },
  T = new Map(),
  m = new Set(),
  L = { text: "Mạng chập chờn, đang tải lại…" },
  M = /Failed to fetch|NetworkError|Load failed|quá \d+ giây/i,
  P = /HTTP [0-9]{3}/,
  s = 0,
  x = 0,
  A = 20,
  I = "/debug/client-error",
  j = 5,
  i = [],
  _ = 0,
  R = [1000, 3000, 8000],
  N = new WeakMap();
function B(u) {
  let J = u.getAttribute("src") || "";
  if (J === "" || /^(data|blob):/i.test(J)) return !1;
  let Q = N.get(u),
    V = Q && Q.src === J ? Q.n : 0;
  return V >= R.length
    ? !1
    : (N.set(u, { src: J, n: V + 1 }),
      setTimeout(() => {
        u.getAttribute("src") === J && (u.src = J);
      }, R[V]),
      !0);
}
var G = /(chrome|moz|safari-web)-extension:\/\//i,
  U = /ResizeObserver loop (limit exceeded|completed with undelivered notifications)/i,
  C =
    /bot\/|\bbot\b|\(\+http|spider|crawl|facebookexternalhit|meta-external|facebookcatalog|slurp|bingpreview|lighthouse|pagespeed|petalbot|bytespider|embedly/i,
  D =
    /^(?:[a-z0-9-]+\.)*(?:facebook\.net|facebook\.com|googletagmanager\.com|google-analytics\.com|googlesyndication\.com|doubleclick\.net|googleadservices\.com|tiktok\.com|clarity\.ms|hotjar\.com)$|adblock/i;
function H() {
  return typeof navigator < "u" && C.test(navigator.userAgent || "");
}
function Z(r) {
  try {
    return D.test(new URL(r, location.href).hostname) || /adblock/i.test(r);
  } catch {
    return !1;
  }
}
function K(r) {
  try {
    let u = Date.now();
    if ((u - x > 60000 && ((s = 0), (x = u)), s >= A)) return;
    let J = n(I);
    if (J === "") {
      (i.length < j && i.push(r),
        _ ||
          (_ = setInterval(() => {
            let Q = n(I);
            if (Q !== "") {
              for (clearInterval(_), _ = 0; i.length > 0 && s < A;) (s++, E(Q, i.shift()));
            }
          }, 2000)));
      return;
    }
    for (; i.length > 0 && s < A - 1;) (s++, E(J, i.shift()));
    (s++, E(J, r));
  } catch {}
}
var $ = "";
function F(r) {
  $ = typeof r == "string" ? r : "";
}
function E(u, J) {
  let Q = o(),
    V = Q.split
      ? { ...(J.extra || {}), build: Q.build, dataVersion: Q.dataVersion, server: Q.server }
      : J.extra;
  fetch(u, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...(Q.split ? { ...J, extra: V } : J), token: $ }),
    keepalive: !0,
  }).catch(() => {});
}
function q(r) {
  return String(r)
    .replace(/:?\s*https?:\/\/\S+/gi, "")
    .trim();
}
function z(r, u) {
  if (u && u.text) return u.text;
  let J = u !== void 0 ? String(u) : q(r).replace(/^UnhandledRejection:\s*/, "");
  return M.test(J) ? L.text : P.test(J) ? "" : "Lỗi: " + J;
}
function c(J, Q, V, X, Y) {
  try {
    let a0 = J + "|" + V,
      a1 = T.get(a0) || 0;
    if (
      (T.set(a0, a1 + 1),
      f.error("errors", "" + J + (Q ? "\x0a" + Q : "") + (V ? " @ " + V : "")),
      H())
    )
      return;
    if (a1 === 0 && Y !== null) {
      let a2 = z(J, Y);
      if (a2 !== "" && !m.has(a2)) {
        m.add(a2);
        try {
          g.emit("notice", { type: 1, text: a2 });
        } catch {}
      }
    }
    K({ message: J, stack: Q, url: V || location.href, extra: { ...X, count: a1 + 1 } });
  } catch {}
}
function W() {
  (window.addEventListener(
    "error",
    (r) => {
      try {
        if (r.target && r.target !== window) {
          if (
            (r.target.dataset && r.target.dataset.optional !== void 0) ||
            (r.target.tagName === "IMG" && B(r.target))
          )
            return;
          let u = r.target.src || r.target.href || "(unknown)";
          if (Z(u)) {
            f.debug("errors", "Bên thứ ba bị chặn, không báo: " + u);
            return;
          }
          c(
            "Không tải được tài nguyên: " + u,
            "",
            location.href,
            { tagName: r.target.tagName },
            "Không tải được một tài nguyên của trò chơi",
          );
        } else
          U.test(r.message || "")
            ? f.debug("errors", r.message)
            : c(r.message || "(không có thông điệp)", r.error?.stack || "", r.filename || "", {
                lineno: r.lineno,
                colno: r.colno,
              });
      } catch {}
    },
    !0,
  ),
    window.addEventListener("unhandledrejection", (u) => {
      try {
        let J = u.reason,
          Q = J instanceof Error ? J.message : typeof J == "string" ? J : JSON.stringify(J),
          V = (J instanceof Error && J.stack) || "";
        if (G.test(V)) {
          f.debug("errors", "UnhandledRejection từ tiện ích: " + Q);
          return;
        }
        c("UnhandledRejection: " + Q, V, "", { reason: String(J) });
      } catch {}
    }));
}
function tt(u, J, Q) {
  try {
    let V = u instanceof Error ? u.message : String(u),
      X = (u instanceof Error && u.stack) || "";
    c(V, X, "", J, Q);
  } catch {}
}
function et(u, J) {
  try {
    let Q = u instanceof Error ? u.message : String(u),
      V = (u instanceof Error && u.stack) || "";
    c(Q, V, "", J, null);
  } catch {}
}
function nt(r) {
  if (!m.has(r)) {
    m.add(r);
    try {
      g.emit("notice", { type: 1, text: r });
    } catch {}
  }
}
var rt = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",
  O = new Set();
function ot(r) {
  return /(^|\/)undefined(\?.*)?$/.test(String(r).trim());
}
function st(u, J) {
  try {
    let Q = new Error("img src undefined").stack || "",
      V = Q.split("\x0a").slice(2, 6).join("|");
    if (O.has(V)) return;
    (O.add(V),
      c('Hình đặt src "' + u + '" (bỏ qua, không gửi yêu cầu)', Q, "", { name: J || "" }, null));
  } catch {}
}
export { f as a, L as b, F as c, W as d, tt as e, et as f, nt as g, rt as h, ot as i, st as j };
