import { c as d, d as e, i as f, k as i, l as k, n as l, p as n } from "./chunk-WK56O7VB.js";
import { g as o } from "./chunk-APETKZ5O.js";
import { i as q } from "./chunk-ENOQP7AN.js";
import { t as r } from "./chunk-CHBC6OTK.js";
var h = Object.freeze({
  GOLD_LIGHT: "tc-c-gold-light",
  GOLD: "tc-c-gold",
  GOLD_DARK: "tc-c-gold-dark",
  PAPER: "tc-c-paper",
  PAPER_DIM: "tc-c-paper-dim",
  JADE: "tc-c-jade",
  GREY: "tc-c-grey",
  DANGER: "tc-c-danger",
  WARN: "tc-c-warn",
  LOW_LEVEL: "tc-c-low",
});
function y(u, v, w, x = !1, z = {}) {
  let B = d("div", "tc-text tc-fs-" + v + "\x20" + w + (x ? " t-bold" : ""), u);
  return (
    e(B, z.x || 0, z.y || 0),
    z.w !== void 0 &&
      ((B.style.width = z.w + "px"),
      (B.style.textAlign = z.align || "left"),
      B.classList.add("tc-wrap")),
    B
  );
}
function j(u, v, w) {
  if (((u.textContent = v), w)) {
    for (let x of [...u.classList]) x.startsWith("tc-c-") && u.classList.remove(x);
    u.classList.add(w);
  }
}
var G = 34;
function Z(u, v) {
  let w = d("div", "tc-window hidden " + v.className);
  ((w.style.width = v.w + "px"), (w.style.height = v.h + "px"));
  let z = e(d("div", "tc-window-head"), 0, 0, v.w, G);
  r(z, "title", { mode: "slice" });
  let B = d("div", "t-title tc-window-title", v.title);
  ((B.style.top = "9px"), z.appendChild(B));
  let E = e(d("div", "tc-window-body"), 0, G - 1, v.w, v.h - G + 1);
  (r(E, "canvas", { mode: "slice" }), w.append(E, z));
  let H = {
      root: w,
      body: E,
      head: z,
      get visible() {
        return !w.classList.contains("hidden");
      },
      open() {
        (n(w, !1), q(w));
      },
      close() {
        H.visible && (n(w, !0), v.onClose && v.onClose());
      },
    },
    I = Math.floor((G - 18) / 2),
    L = e(
      k({ skin: "closeButton" }, "Đóng", () => H.close()),
      v.w - 19 - I,
      I,
      19,
      18,
    );
  (L.classList.add("tc-close"), w.appendChild(L));
  let M = null;
  return (
    z.classList.add("tc-drag"),
    z.addEventListener("pointerdown", (Q) => {
      if (Q.button === 0) {
        let R = w.getBoundingClientRect();
        M = { dx: Q.clientX - R.left, dy: Q.clientY - R.top };
      }
    }),
    window.addEventListener("pointermove", (Q) => {
      M &&
        ((w.style.left = Math.max(0, Math.min(Q.clientX - M.dx, window.innerWidth - 60)) + "px"),
        (w.style.top = Math.max(0, Math.min(Q.clientY - M.dy, window.innerHeight - 30)) + "px"));
    }),
    window.addEventListener("pointerup", () => {
      M = null;
    }),
    u.appendChild(w),
    H
  );
}
function tt(u, v, w, z, B) {
  m.desk && v === 72 && (v = m.BH);
  let E = e(d("div", "tc-banner"), 0, 0, u, v);
  r(E, "canvas1", { mode: "slice" });
  let H = m.desk;
  E.append(
    y(w, 22, h.GOLD_LIGHT, !0, H ? { x: 16, y: 5 } : { x: 80, y: Math.round(v / 2 - 25) }),
    y(z, 12, h.PAPER, !1, H ? { x: 18, y: 33 } : { x: 82, y: Math.round(v / 2 + 4) }),
  );
  let I = H
      ? e(d("div", "tc-seal"), u - 78, 6, 60, 26)
      : e(d("div", "tc-seal"), u - 52 - 30, Math.round(v / 2 - 18), 60, 36),
    L = d("div", "tc-seal-main tc-fs-11 t-bold", B ? B[0] : ""),
    M = d("div", "tc-seal-sub tc-fs-9", B ? B[1] : "");
  return (
    I.append(L, M),
    n(I, !B),
    E.appendChild(I),
    {
      root: E,
      setSeal(Q, R) {
        ((L.textContent = Q), (M.textContent = R), n(I, !Q));
      },
    }
  );
}
function et(u, v, w) {
  let x = d("div", "tc-toggle");
  x.style.width = v + "px";
  let z = l(!1, (E) => w(E)),
    B = d("div", "tc-text tc-fs-12 tc-c-paper tc-toggle-label", u);
  return (
    x.append(z, B),
    B.addEventListener("click", () => {
      z.disabled || z.click();
    }),
    {
      root: x,
      get selected() {
        return z.dataset.on === "1";
      },
      set(E) {
        ((z.dataset.on = E ? "1" : "0"),
          z.classList.toggle("is-on", E),
          z.setAttribute("aria-checked", E ? "true" : "false"));
      },
      set enabled(E) {
        ((z.disabled = !E), x.classList.toggle("is-disabled", !E));
      },
    }
  );
}
var C = 52,
  m = { desk: !1, W: 584, H: 440, BH: 72, AW: 320, SW: 190, BW: 124 };
function nt(s) {
  Object.assign(
    m,
    s
      ? { desk: s, W: 504, H: 421, BH: 52, AW: 252, SW: 144, BW: 104 }
      : { desk: s, W: 584, H: 440, BH: 72, AW: 320, SW: 190, BW: 124 },
  );
}
var K = new Set(),
  O = "",
  J = new Set();
function st(s) {
  O = s || "";
  for (let u of K) u.syncFree();
}
function ot(z) {
  let B = d("div", "tc-action"),
    { AW: E, SW: H, BW: I } = m;
  ((B.style.width = E + "px"), (B.style.height = C + "px"));
  let M = f("backGroud", 0, 0, H, C),
    Q = m.desk,
    R = y("", 12, h.GOLD_LIGHT, !0, Q ? { x: 9, y: 4 } : { x: 6, y: 2 }),
    S = y("", 11, h.PAPER, !1, Q ? { x: 9, y: 19, w: H - 18 } : { x: 4, y: 16, w: H - 8 });
  S.classList.add("tc-clip2");
  let T = y("", 11, h.GOLD_LIGHT, !0, {
      x: H - (Q ? 92 : 86),
      y: Q ? 4 : 2,
      w: 80,
      align: "right",
    }),
    U = e(d("div", "tc-progress"), 6, C - 6, H - 12, 4),
    V = d("div", "tc-progress-fill");
  U.appendChild(V);
  let W = i("button", "KHỞI HÀNH", z);
  (W.classList.add("tc-start", "tc-fs-16", "t-bold"), e(W, E - I, 0, I, C));
  let X = e(d("div", "tc-free-tag tc-fs-9 t-bold"), 0, -8);
  B.append(M, R, S, T, U, W, X);
  let a0 = !1,
    a1 = {
      root: B,
      view: null,
      fire() {
        W.disabled || z();
      },
      syncFree() {
        ((X.textContent = O), n(X, !O || a0), (X.style.left = ""), (X.style.right = "4px"));
      },
      apply(a2, a3, a4, a5, a6, a7) {
        a0 = a2.isRunning;
        let a8 = a2.isRunning && a2.mode === a3;
        ((a1.view = {
          mode: a3,
          title: a4,
          text: a5,
          canStart: !!a6,
          mine: a8,
          running: a0,
          st: a2,
          unit: a7,
        }),
          (W.textContent = a0 ? "DỪNG LẠI" : "KHỞI HÀNH"),
          W.classList.toggle("is-stop", a0),
          (W.disabled = !(a0 || a6)));
        let a9, aa;
        (a8
          ? ((a9 = "Đang trợ chiến"), (aa = a2.statusText))
          : a0
            ? ((a9 = "Đang lo " + o(a2.mode)),
              (aa = a2.statusText || "Dừng việc đang làm rồi mới khởi hành ở đây."))
            : ((a9 = a4), (aa = a5)),
          j(R, a9, a0 ? h.JADE : h.GOLD_LIGHT),
          j(S, aa));
        let ab = a8 ? a2.runsDone : 0,
          ac = Math.max(a8 ? a2.runsPlanned : 0, ab),
          ad = !!a7 && ac > 0;
        (n(T, !ad),
          n(U, !ad),
          ad &&
            ((T.textContent = ab + "/" + ac + "\x20" + a7),
            (V.style.width = Math.round((H - 12) * Math.min(1, ab / ac)) + "px")),
          a1.syncFree());
      },
    };
  return (K.add(a1), J.add(a1), a1.syncFree(), a1);
}
function it(u, v, w, x, z) {
  let B = f("box", u, v, w, x);
  B.classList.add("tc-section");
  let E = y(z, 12, h.GOLD_LIGHT, !0, { x: 21, y: 5 });
  return (B.appendChild(E), { root: B, title: E });
}
function ct(s, u) {
  return f("box", 0, 0, s, u);
}
export {
  h as a,
  y as b,
  j as c,
  G as d,
  Z as e,
  tt as f,
  et as g,
  m as h,
  nt as i,
  J as j,
  st as k,
  ot as l,
  it as m,
  ct as n,
};
