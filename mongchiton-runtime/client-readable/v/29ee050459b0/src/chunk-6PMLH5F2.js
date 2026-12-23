import { a as e } from "./chunk-R5MHLD4X.js";
import { m as g } from "./chunk-6SHQUPYJ.js";
var u = "Nếu Discord không mở, hãy sao chép link và mở bằng trình duyệt / app Discord",
  m = "Sao chép link";
function f(i) {
  if (typeof i != "string" || !/^https:\/\/discord\.gg\/[A-Za-z0-9-]{2,64}$/.test(i)) return null;
  try {
    return new URL(i);
  } catch {
    return null;
  }
}
function b(i, j, k = 0) {
  let p = f(i);
  if (!p) return null;
  let q = g.test(j || "");
  return /Android/i.test(j || "")
    ? {
        platform: "android",
        newTab: !1,
        inApp: q,
        url:
          "intent://" +
          p.host +
          p.pathname +
          "#Intent;scheme=https;package=com.discord;S.browser_fallback_url=" +
          encodeURIComponent(i) +
          ";end",
      }
    : /iPhone|iPad|iPod/i.test(j || "") || (/Macintosh/i.test(j || "") && k > 1)
      ? { platform: "ios", url: i, newTab: !1, inApp: q }
      : { platform: "pc", url: i, newTab: !0, inApp: q };
}
function T(i, j = {}) {
  let k = j.win || window,
    p = k.navigator || {},
    q = b(i, p.userAgent || "", p.maxTouchPoints || 0);
  return q
    ? (q.newTab ? k.open(q.url, "_blank", "noopener") : (k.location.href = q.url),
      q.inApp && j.ui && h(j.ui, i, k, j.bus),
      q)
    : null;
}
function h(j, k, q, v) {
  j.querySelector(".ev-discord-note")?.remove();
  let w = j.ownerDocument || document;
  if (e()) {
    let C = { link: k, win: q, doc: w, done: !1 };
    if ((v?.emit("discord:m", C), C.done)) return;
  }
  let y = w.createElement("div");
  y.className = "hud-tip ev-discord-note";
  let z = w.createElement("span");
  z.textContent = u;
  let A = w.createElement("button");
  ((A.type = "button"), (A.className = "vl-alert-btn ev-discord-copy"), (A.textContent = m));
  let B = w.createElement("button");
  ((B.type = "button"),
    (B.className = "ev-discord-close"),
    B.setAttribute("aria-label", "Đóng"),
    (B.textContent = "×"),
    B.addEventListener("click", () => y.remove()),
    A.addEventListener("click", () =>
      x(
        q,
        w,
        k,
        () => {
          A.textContent = "Đã sao chép";
        },
        y,
      ),
    ),
    y.append(z, A, B),
    j.append(y));
}
function x(j, k, p, q, v = k.body) {
  let w = j.navigator || {},
    y = () => {
      let z = k.createElement("textarea");
      ((z.value = p),
        v.append(z),
        z.select(),
        k.execCommand && k.execCommand("copy") && q(),
        z.remove());
    };
  w.clipboard && j.isSecureContext !== !1 ? w.clipboard.writeText(p).then(q, y) : y();
}
export { u as a, m as b, f as c, T as d, x as e };
