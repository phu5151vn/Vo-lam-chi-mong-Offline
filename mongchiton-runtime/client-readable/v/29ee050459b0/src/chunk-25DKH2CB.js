var O = class {
  constructor(c, d) {
    ((this.win = c),
      (this.doc = d),
      (this.on = !1),
      (this.sw = 0),
      (this.sh = 0),
      (this.installed = !1),
      (this.nativeW = () => {
        let f = d.documentElement;
        return f && f.clientWidth > 0 ? f.clientWidth : c.innerWidth;
      }),
      (this.nativeH = () => {
        let f = d.documentElement;
        return f && f.clientHeight > 0 ? f.clientHeight : c.innerHeight;
      }));
  }
  ["physical"]() {
    return { w: this.nativeW(), h: this.nativeH() };
  }
  ["install"]() {
    if (this.installed) return;
    this.installed = !0;
    let j = this,
      k = this.win,
      q = this.doc,
      r = (M, N) => {
        let P = M ? Object.getOwnPropertyDescriptor(M, N) : void 0;
        return P && typeof P.get == "function" && P.configurable ? P : null;
      },
      s = (M, N, P, Q) => {
        let R = r(M, N),
          S = r(M, P);
        if (!(!R || !S))
          try {
            (Object.defineProperty(M, N, {
              configurable: !0,
              enumerable: R.enumerable,
              get() {
                return j.on && !(Q && this.isTrusted === !1) ? S.get.call(this) : R.get.call(this);
              },
            }),
              Object.defineProperty(M, P, {
                configurable: !0,
                enumerable: S.enumerable,
                get() {
                  return j.on && !(Q && this.isTrusted === !1)
                    ? j.sw - R.get.call(this)
                    : S.get.call(this);
                },
              }));
          } catch {}
      },
      u = k.MouseEvent ? k.MouseEvent.prototype : null;
    (s(u, "clientX", "clientY", !0), s(u, "pageX", "pageY", !0), s(u, "x", "y", !0));
    let z = k.Touch ? k.Touch.prototype : null;
    (s(z, "clientX", "clientY", !1), s(z, "pageX", "pageY", !1));
    let A = k.Element ? k.Element.prototype : null;
    if (A && typeof A.getBoundingClientRect == "function") {
      let M = A.getBoundingClientRect,
        N = k.DOMRect;
      try {
        A.getBoundingClientRect = function () {
          let P = M.call(this);
          if (!j.on) return P;
          let Q = P.top,
            R = j.sw - P.right;
          return typeof N == "function"
            ? new N(Q, R, P.height, P.width)
            : {
                x: Q,
                y: R,
                left: Q,
                top: R,
                width: P.height,
                height: P.width,
                right: Q + P.height,
                bottom: R + P.width,
              };
        };
      } catch {}
    }
    let B = k.Document ? k.Document.prototype : null;
    for (let P of ["elementFromPoint", "elementsFromPoint"]) {
      if (!B || typeof B[P] != "function") continue;
      let Q = B[P];
      try {
        B[P] = function (R, S) {
          return j.on ? Q.call(this, j.sw - S, R) : Q.call(this, R, S);
        };
      } catch {}
    }
    let C =
        Object.getOwnPropertyDescriptor(k, "innerWidth") ||
        r(k.Window ? k.Window.prototype : null, "innerWidth"),
      D =
        Object.getOwnPropertyDescriptor(k, "innerHeight") ||
        r(k.Window ? k.Window.prototype : null, "innerHeight"),
      E = q.documentElement,
      F = r(A, "clientWidth"),
      G = r(A, "clientHeight"),
      I = C && typeof C.get == "function" ? () => C.get.call(k) : null,
      J = D && typeof D.get == "function" ? () => D.get.call(k) : null,
      K = F ? () => F.get.call(E) : null,
      L = G ? () => G.get.call(E) : null;
    if (I && J)
      try {
        (Object.defineProperty(k, "innerWidth", {
          configurable: !0,
          get: () => (j.on ? J() : I()),
        }),
          Object.defineProperty(k, "innerHeight", {
            configurable: !0,
            get: () => (j.on ? I() : J()),
          }));
      } catch {}
    if (K && L && E)
      try {
        (Object.defineProperty(E, "clientWidth", {
          configurable: !0,
          get: () => (j.on ? L() : K()),
        }),
          Object.defineProperty(E, "clientHeight", {
            configurable: !0,
            get: () => (j.on ? K() : L()),
          }),
          (this.nativeW = () => (K() > 0 ? K() : I ? I() : 0)),
          (this.nativeH = () => (L() > 0 ? L() : J ? J() : 0)));
      } catch {}
  }
  ["set"](d, f, g) {
    if (d === this.on && (!d || (f === this.sw && g === this.sh))) return !1;
    ((this.on = d), (this.sw = d ? f : 0), (this.sh = d ? g : 0));
    let i = this.doc.body,
      j = this.doc.documentElement;
    (i &&
      i.style &&
      (d
        ? ((i.style.position = "absolute"),
          (i.style.left = "0"),
          (i.style.top = "0"),
          (i.style.width = g + "px"),
          (i.style.height = f + "px"),
          (i.style.transformOrigin = "0 0"),
          (i.style.transform = "translateX(" + f + "px) rotate(90deg)"))
        : ((i.style.position = ""),
          (i.style.left = ""),
          (i.style.top = ""),
          (i.style.width = ""),
          (i.style.height = ""),
          (i.style.transformOrigin = ""),
          (i.style.transform = ""))),
      j && j.classList && j.classList.toggle("vl-rot", d));
    let k = this.win;
    return (
      typeof k.Event == "function" &&
        typeof k.dispatchEvent == "function" &&
        typeof k.setTimeout == "function" &&
        k.setTimeout(() => k.dispatchEvent(new k.Event("resize")), 0),
      !0
    );
  }
};
export { O as a };
