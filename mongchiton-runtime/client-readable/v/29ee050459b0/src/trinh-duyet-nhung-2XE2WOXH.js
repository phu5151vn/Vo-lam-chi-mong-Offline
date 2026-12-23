import { e } from "./chunk-6PMLH5F2.js";
import "./chunk-R5MHLD4X.js";
import { n as f } from "./chunk-6SHQUPYJ.js";
import { A as g } from "./chunk-DUIZS5LM.js";
import "./chunk-WOT6VMZA.js";
var S = "vlcm.inapp.skip",
  v = "vlcm.inapp.step",
  A = 1500,
  D = ["t", "ticket", "token", "access_token", "session", "sid", "code", "w", "username"],
  a = {
    tieuDe: "Mở bằng trình duyệt",
    than: (h) =>
      "Bạn đang mở game trong ứng dụng " +
      h +
      " nên không xoay ngang được. Mở bằng trình duyệt để chơi màn ngang, toàn màn hình.",
    chrome: "Mở bằng Chrome",
    macDinh: "Mở bằng trình duyệt",
    saoChep: "Sao chép link",
    daChep: "Đã sao chép",
    tiep: "Chơi tiếp tại đây",
    hong: "Không tự mở được trình duyệt. Bấm «Sao chép link» rồi dán vào Chrome.",
    ios1: (h) =>
      h ? "Bấm nút ⋯ ở góc trên bên phải" : "Bấm nút ⋯ của ứng dụng (thường ở góc trên bên phải)",
    ios2: "Chọn «Mở bằng trình duyệt» / «Mở trong Safari»",
  },
  N = ["Facebook", "Facebook Lite", "Messenger", "Instagram"];
function w(h, i = 0) {
  let j = f(h);
  return j
    ? /Android/i.test(h)
      ? { app: j, os: "android" }
      : /iPhone|iPad|iPod/i.test(h) || (/Macintosh/i.test(h) && i > 1)
        ? { app: j, os: "ios" }
        : null
    : null;
}
function T(h) {
  let i = new URL(h);
  i.hash = "";
  for (let j of D) i.searchParams.delete(j);
  return i.href;
}
function B(h) {
  let i = T(h),
    j = new URL(i),
    l = j.host + j.pathname + j.search,
    m = j.protocol.replace(":", "");
  return {
    link: i,
    chrome:
      "intent://" +
      l +
      "#Intent;scheme=" +
      m +
      ";package=com.android.chrome;S.browser_fallback_url=" +
      encodeURIComponent(i) +
      ";end",
    macDinh:
      "intent://" +
      l +
      "#Intent;scheme=" +
      m +
      ";action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;end",
  };
}
function b(h, i) {
  try {
    return h.sessionStorage ? h.sessionStorage.getItem(i) : null;
  } catch {
    return null;
  }
}
function P(h, i, j) {
  try {
    h.sessionStorage && h.sessionStorage.setItem(i, j);
  } catch {}
}
function _(h) {
  let i = (p, q, u) => {
      let z = h.createElement("div");
      return ((z.className = p), q && (z.textContent = q), u.append(z), z);
    },
    j = h.createElement("div");
  ((j.className = "vl-inapp-guide"),
    j.setAttribute("role", "img"),
    j.setAttribute("aria-label", "Bấm nút ba chấm rồi chọn Mở bằng trình duyệt"));
  let l = i("vl-inapp-bar", "", j);
  (i("vl-inapp-x", "×", l),
    i("vl-inapp-url", "trang game", l),
    i("vl-inapp-dots", "⋯", l),
    i("vl-inapp-arrow", "", j));
  let m = i("vl-inapp-menu", "", j);
  return (i("vl-inapp-menu-on", "Mở bằng trình duyệt", m), i("", "Sao chép liên kết", m), j);
}
function y(h, i, j, l) {
  let m = h.createElement("button");
  return (
    (m.type = "button"),
    (m.className = "mk-nut mk-nut--nho vl-inapp-btn " + i),
    (m.textContent = j),
    m.addEventListener("click", (p) => {
      (p.stopPropagation(), l(p));
    }),
    m
  );
}
function $(j = {}) {
  let q = j.win || window,
    z = j.doc || document,
    F = q.navigator || {},
    H = w(F.userAgent || "", F.maxTouchPoints || 0);
  if (!H || b(q, S) === "1" || z.documentElement.querySelector(".vl-inapp")) return null;
  let J = B(q.location.href),
    K = z.createElement("div");
  ((K.className = "vl-inapp mk-hop-meo vl-inapp--" + H.os),
    K.setAttribute("role", "dialog"),
    K.setAttribute("aria-label", a.tieuDe));
  let O = z.createElement("div");
  ((O.className = "vl-inapp-title"), (O.textContent = a.tieuDe));
  let Q = z.createElement("div");
  ((Q.className = "vl-inapp-text"), (Q.textContent = a.than(H.app)));
  let R = z.createElement("div");
  ((R.className = "vl-inapp-note hidden"), (R.textContent = a.hong));
  let U = z.createElement("div");
  U.className = "vl-inapp-row";
  let V = y(z, "vl-inapp-copy", a.saoChep, () =>
      e(
        q,
        z,
        J.link,
        () => {
          V.textContent = a.daChep;
        },
        K,
      ),
    ),
    W = () => {
      (P(q, S, "1"), K.remove());
    },
    X = y(z, "vl-inapp-stay", a.tiep, W);
  if ((K.append(O, Q), H.os === "android")) {
    let Y = b(q, v) === "chrome",
      Z = !1,
      a0 = () => {
        Z = !0;
      };
    (z.addEventListener("visibilitychange", () => {
      z.visibilityState === "hidden" && a0();
    }),
      q.addEventListener("pagehide", a0),
      q.addEventListener("blur", a0));
    let a1 = () => {
        (R.classList.remove("hidden"), a3.classList.add("hidden"));
      },
      a2 = () => {
        ((Z = !1),
          (q.location.href = J.macDinh),
          q.setTimeout(() => {
            Z || a1();
          }, A));
      },
      a3 = y(z, "vl-inapp-open", Y ? a.macDinh : a.chrome, () => {
        if (b(q, v) === "chrome") {
          a2();
          return;
        }
        (P(q, v, "chrome"),
          (Z = !1),
          (q.location.href = J.chrome),
          q.setTimeout(() => {
            Z || ((a3.textContent = a.macDinh), a2());
          }, A));
      });
    U.append(a3, V);
  } else {
    let a4 = z.createElement("ol");
    a4.className = "vl-inapp-steps";
    for (let a5 of [a.ios1(N.includes(H.app)), a.ios2]) {
      let a6 = z.createElement("li");
      ((a6.textContent = a5), a4.append(a6));
    }
    (K.append(_(z), a4), U.append(V));
  }
  return (U.append(X), K.append(R, U), z.documentElement.append(K), K);
}
function G() {
  return w(navigator.userAgent || "", navigator.maxTouchPoints || 0)
    ? new Promise((h) => {
        let i = document.createElement("link");
        ((i.rel = "stylesheet"),
          (i.href = g("css/m/trinh-duyet-nhung.css")),
          (i.onload = i.onerror = () => h()),
          document.head.appendChild(i));
      }).then(() => {
        $();
      })
    : Promise.resolve();
}
export {
  S as SKIP_KEY,
  v as STEP_KEY,
  a as TEXT,
  A as WAIT_MS,
  G as dung,
  B as inAppLinks,
  w as inAppPlan,
  T as safeLink,
  $ as showInAppPrompt,
};
