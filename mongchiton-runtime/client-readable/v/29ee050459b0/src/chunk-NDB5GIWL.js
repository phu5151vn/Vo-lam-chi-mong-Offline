import { d as h } from "./chunk-77CHULEZ.js";
import { k as i, l as j } from "./chunk-CHBC6OTK.js";
import { x as k } from "./chunk-DUIZS5LM.js";
function l(n, o = "", y = "") {
  let z = document.createElement(n);
  return (o && (z.className = o), y !== "" && (z.textContent = y), z);
}
function M(n, o, y = "") {
  let z = l("div", "kf-abs " + o, y);
  return (n.appendChild(z), z);
}
function L(n, o, y, z) {
  let A = l("button", o, y);
  return (
    (A.type = "button"),
    A.addEventListener("click", () => {
      (A.blur(), A.disabled || z());
    }),
    n.appendChild(A),
    A
  );
}
function a(n, o) {
  n.classList.toggle("hidden", o);
}
function w(n) {
  let o = Math.round(Number(n) || 0),
    y = String(Math.abs(o)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return o < 0 ? "-" + y : y;
}
function g(n) {
  return k("/res/data/ico_jpg/icon_" + n + ".jpg");
}
function I(n, o) {
  let y = l("div", "kf-slot " + o),
    z = l("img");
  ((z.alt = ""),
    (z.draggable = !1),
    z.addEventListener("error", () => a(z, !0)),
    y.appendChild(z),
    n.appendChild(y));
  let A = -1;
  return {
    node: y,
    noTitle: !1,
    set(B, C, D) {
      (h(y, this.noTitle ? "" : C),
        z.classList.toggle("kf-gray", !!D),
        B !== A && ((A = B), a(z, !(B > 0)), B > 0 && (z.src = g(B))));
    },
  };
}
function q(o, y) {
  let z = l("div", "kf-bar " + y),
    A = l("div", "kf-bar-track"),
    B = l("div", "kf-bar-fill"),
    C = l("div", "kf-bar-num");
  return (
    A.append(B, C),
    z.appendChild(A),
    o.appendChild(z),
    {
      node: z,
      set(D, E) {
        let F = Math.max(0, Math.min(D, E));
        ((B.style.width = (E > 0 ? Math.round((F / E) * 132) : 0) + "px"),
          (C.textContent = F + "/" + E));
      },
    }
  );
}
var x = 30;
function v(y, z, A, B) {
  let C = [];
  if (z && !z.error && z.live && z.live.ticks > 1) {
    for (let E = 0; E < z.live.ticks; E++) C.push(i(y, 0, { tick: E, version: A }));
    return { urls: C, frameMs: Math.round(1000 / x), live: z.live };
  }
  let D = z && z.frames > 1 ? z.frames : 1;
  for (let F = 1; F <= D; F += B.hold) C.push(i(y, 0, { frame: F, version: A }));
  return { urls: C, frameMs: Math.round((1000 * B.hold) / B.fps), live: null };
}
function b(y, z, A) {
  let B = A || z,
    C = (B && B.x) || 0,
    D = (B && B.y) || 0,
    E = !!(A && z && (A.w !== z.w || A.h !== z.h));
  ((y.style.marginLeft = C ? C + "px" : ""),
    (y.style.marginTop = D ? D + "px" : ""),
    (y.style.width = E ? A.w + "px" : ""),
    (y.style.height = E ? A.h + "px" : ""));
}
var m = class {
  constructor(n, o, r, y) {
    ((this.img = l("img", o)),
      (this.img.alt = ""),
      (this.img.draggable = !1),
      this.img.addEventListener("error", () => a(this.img, !0)),
      n.appendChild(this.img),
      (this.timing = r),
      (this.onFrame = y),
      (this.hold = 1),
      (this.file = ""),
      (this.urls = []),
      (this.pre = []),
      (this.index = 0),
      (this.timer = 0),
      (this.seq = 0));
  }
  ["play"](n) {
    if (this.file === n && this.timer) return;
    (this.stop(), (this.file = n));
    let o = ++this.seq;
    (a(this.img, !1),
      (this.img.src = i(n, 0)),
      j(n)
        .then((r) => {
          if (o !== this.seq) return;
          let y = r.get(0),
            z = v(n, y, r.version, this.timing);
          ((this.urls = z.urls),
            (this.index = 0),
            (this.hold = z.live ? 1 : this.timing.hold),
            b(this.img, y, z.live),
            z.live && (this.img.src = this.urls[0]),
            this.fire(),
            this.urls.length > 1 &&
              ((this.pre =
                typeof Image > "u"
                  ? []
                  : this.urls.map((A) => {
                      let B = new Image();
                      return ((B.src = A), B);
                    })),
              (this.timer = setInterval(() => this.step(), z.frameMs))));
        })
        .catch(() => {}));
  }
  ["step"]() {
    let n = (this.index + 1) % this.urls.length;
    (this.pre[n] && !this.pre[n].complete) ||
      ((this.index = n), (this.img.src = this.urls[n]), this.fire());
  }
  ["fire"]() {
    this.onFrame && this.onFrame(this.index * this.hold + 1);
  }
  ["stop"]() {
    (this.seq++, this.timer && (clearInterval(this.timer), (this.timer = 0)));
  }
};
export { l as a, M as b, L as c, a as d, w as e, g as f, I as g, q as h, m as i };
