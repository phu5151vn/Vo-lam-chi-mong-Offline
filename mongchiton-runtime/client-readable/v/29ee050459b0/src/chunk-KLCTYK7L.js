import { a as d } from "./chunk-6S6PL2M7.js";
import { f as e } from "./chunk-QFW2SN56.js";
import { j as h } from "./chunk-6SHQUPYJ.js";
import { d as i, g as j, k as l } from "./chunk-DUIZS5LM.js";
var $ = "http://151.158.65.42/eflashdir0918/launcher/VLCM-Launcher-Dev.exe",
  C = "https://cdn-mct.tepaylink.vn/launcher/VLCM-Launcher.exe",
  A = /(^|\.)(mongchiton\.vn|idmct\.tpl\.vn|tepaylink\.vn)$/i;
function m(n, o = Date.now()) {
  return A.test(n || "") ? C + "?ver=" + Math.floor(o / 3600000) : $;
}
function _(n = globalThis) {
  return !!(
    n &&
    ((n.chrome && n.chrome.webview) ||
      /VLCMLauncher/i.test((n.navigator && n.navigator.userAgent) || ""))
  );
}
function E(n = globalThis) {
  return !_(n) && !h(n) && m((n.location && n.location.hostname) || "") !== "";
}
function H(n = window) {
  let o = m(n.location.hostname);
  return (o && n.open(o, "_blank", "noopener"), o);
}
var f = "img/brand/nut-launcher-",
  D = "Launcher dành cho máy tính Windows";
function P(n = globalThis) {
  let o = (n.navigator && n.navigator.userAgent) || "";
  return /Windows/i.test(o) && !/Phone|Mobile|Android/i.test(o);
}
var u = 8,
  L = 0.36,
  I = [290, 250, 210, 180, 150, 130],
  R = (o, p, q, x, z, B) =>
    o < z.right + B && o + q > z.left - B && p < z.bottom + B && p + x > z.top - B;
function V(p, q = {}) {
  let x = (q.obstacles || []).filter((G) => G && G.right > G.left && G.bottom > G.top),
    z;
  if (q.touch) z = { x: 24, y: 130, w: Math.min(200, p.w * 0.45) };
  else {
    let G = Math.min(290, p.w * 0.24);
    z = { x: p.w - G - 30, y: 24, w: G };
  }
  let B = (J, M, N) => !x.some((Q) => R(J, M, N, N * L, Q, u / 2));
  if (B(z.x, z.y, z.w)) return z;
  let F = null;
  for (let J of I) {
    let M = Math.min(J, z.w);
    if (!(F && M === F.w)) {
      for (let N = u; N + M * L <= p.h - u; N += u)
        for (let Q = u; Q + M <= p.w - u; Q += u) {
          let S = Math.hypot(Q - z.x, N - z.y) + (z.w - M) * 3;
          (!F || S < F.cost) && B(Q, N, M) && (F = { x: Q, y: N, w: M, cost: S });
        }
    }
  }
  return F || z;
}
var T = class {
  constructor(o, p = window, q = {}) {
    ((this.win = p),
      (this.opt = q),
      (this.node = d("div", "lg-launcher hidden", o)),
      (this.pc = this.make("pc", "Tải Launcher cho PC (có Auto)", () => this.onPc())),
      (this.url = m((p.location && p.location.hostname) || "")));
  }
  ["make"](p, q, t) {
    let x = d("button", "lg-launcher-btn lg-launcher-" + p, this.node);
    x.type = "button";
    let z = this.opt.asset || ((F) => F);
    (x.setAttribute("aria-label", q), (x.title = q));
    let B = d("img", "lg-launcher-img", x);
    return (
      (B.alt = ""),
      (B.draggable = !1),
      (B.decoding = "async"),
      (B.srcset = z("" + f + p + ".png") + " 1x, " + z("" + f + p + "@2x.png") + " 2x"),
      (B.src = z("" + f + p + ".png")),
      x.addEventListener("click", t),
      x
    );
  }
  ["onPc"]() {
    P(this.win) ? this.download() : this.say(D, !0);
  }
  ["download"]() {
    this.win.open(this.url, "_blank", "noopener");
  }
  ["say"](o, p) {
    if (this.opt.say) {
      this.opt.say(o, p ? () => this.download() : null);
      return;
    }
    let q = p
      ? [
          { label: "Vẫn tải", cls: "lg-launcher-go", run: () => this.download() },
          { label: "Đóng", cls: "lg-launcher-close", cancel: !0 },
        ]
      : [{ label: "Đóng", cls: "lg-launcher-close" }];
    e({
      root: this.node.parentElement || void 0,
      cls: "lg-alert lg-launcher-alert",
      text: [o],
      buttons: q,
    });
  }
  ["update"](p, q, t = [], x = !1) {
    let z = p && E(this.win);
    if ((this.node.classList.toggle("hidden", !z), !z)) return;
    let B = V(q, { touch: x, obstacles: t }),
      F = this.node.style;
    ((F.left = Math.round(B.x) + "px"),
      (F.top = Math.round(B.y) + "px"),
      (F.width = Math.round(B.w) + "px"));
  }
};
function O() {
  try {
    l(
      window.parent !== window ? window.parent : null,
      [location.origin, ...(location.ancestorOrigins || [])],
      { lenh: "doi-tk" },
    );
  } catch {}
}
function K(p, q = i) {
  if (!q || typeof document > "u") {
    p();
    return;
  }
  document.getElementById("hoi-doi-tk")?.remove();
  let z = document.createElement("div");
  ((z.id = "hoi-doi-tk"),
    (z.style.cssText =
      "position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.6);padding:12px;box-sizing:border-box"));
  let B = document.createElement("div");
  (B.setAttribute("role", "dialog"),
    B.setAttribute("aria-modal", "true"),
    B.setAttribute("aria-labelledby", "hoi-doi-tk-td"),
    (B.style.cssText =
      "max-width:420px;max-height:100%;overflow:auto;background:#2a1d14;color:#f3e6c8;border:2px solid #b98a3e;border-radius:8px;padding:14px 16px;font-family:var(--font-sans);font-size:var(--fs-14);line-height:1.45;box-sizing:border-box"));
  let F = document.createElement("h2");
  ((F.id = "hoi-doi-tk-td"),
    (F.textContent = "Đổi tài khoản ở ô " + q + "?"),
    (F.style.cssText = "margin:0 0 8px;font-size:var(--fs-16);color:#ffd77a"));
  let G = document.createElement("p");
  ((G.textContent =
    "Ô\x20" +
    q +
    " sẽ về trạng thái trống và mã ghi nhớ đăng nhập của ô này bị bỏ; lần sau phải gõ lại tài khoản và mật khẩu. Các ô khác, nhân vật và đồ trên máy chủ không bị đụng."),
    (G.style.cssText = "margin:0 0 12px"));
  let J = document.createElement("div");
  J.style.cssText = "display:flex;gap:10px;justify-content:flex-end";
  let M = (W, X) => {
      let Y = document.createElement("button");
      return (
        (Y.type = "button"),
        (Y.textContent = W),
        (Y.style.cssText =
          "min-width:96px;min-height:38px;padding:6px 14px;border-radius:6px;border:1px solid #b98a3e;font:inherit;cursor:pointer;" +
          (X ? "background:#b3412b;color:#fff" : "background:#4a3523;color:#f3e6c8")),
        J.appendChild(Y),
        Y
      );
    },
    N = M("Huỷ", !1),
    Q = M("Đổi tài khoản", !0);
  (B.append(F, G, J), z.appendChild(B), document.body.appendChild(z));
  let S = () => {
    (window.removeEventListener("keydown", U, !0), z.remove());
  };
  function U(W) {
    W.key === "Escape" && (W.preventDefault(), W.stopPropagation(), S());
  }
  (window.addEventListener("keydown", U, !0),
    z.addEventListener("click", (W) => {
      W.target === z && S();
    }),
    N.addEventListener("click", S),
    Q.addEventListener("click", () => {
      (S(), O());
      try {
        j(localStorage).removeItem("vlcm_last_account");
      } catch {}
      p();
    }),
    N.focus());
}
export { m as a, E as b, H as c, T as d, K as e };
