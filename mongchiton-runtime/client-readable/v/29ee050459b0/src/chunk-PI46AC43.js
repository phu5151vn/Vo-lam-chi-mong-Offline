import { g as d } from "./chunk-77CHULEZ.js";
var U = [300, 1000],
  X = 100,
  Y = 6,
  b = Object.freeze({ l: 0, r: 0, t: 0, b: 0 });
function M(g, l, o = b) {
  if (!(g > 0) || !(l > 0)) return 1;
  let p = g - 2 * Math.max(o.l, o.r, 0),
    y = l - Math.max(o.t, 0) - Math.max(o.b, 0);
  if (!(p > 0) || !(y > 0)) return 0.3;
  let a0 = Math.min(1, p / 1000, y / 480);
  return Math.max(0.3, Math.floor(a0 * 1000 + 0.000001) / 1000);
}
function O(e) {
  let g = Math.max(e.t, e.b),
    l = Math.max(e.l, e.r);
  return { l: g, r: g, t: 0, b: Math.min(l, e.b > 0 ? e.b : l) };
}
function W(g, p, y = b) {
  let a0 = p > g,
    a1 = M(g, p, y),
    a2 = a0 ? M(p, g, O(y)) : a1,
    a3 = a0,
    a4 = a3 ? a2 : a1;
  return {
    scale: a4,
    needRotate: a3,
    portrait: a0,
    layoutW: Math.round(g / a4),
    layoutH: Math.round(p / a4),
  };
}
function H(e) {
  let g = String(Math.round(e * 1000) / 1000);
  return (
    "width=device-width, initial-scale=" +
    g +
    ", minimum-scale=" +
    g +
    ", maximum-scale=" +
    g +
    ", user-scalable=no, viewport-fit=cover, interactive-widget=resizes-visual"
  );
}
function G(e, g) {
  return Math.max(1, (e > 0 ? e : 1) * g);
}
function f(e) {
  return (
    e != null && (e.tagName === "INPUT" || e.tagName === "TEXTAREA" || e.isContentEditable === !0)
  );
}
var S = class {
    constructor(e) {
      ((this.win = e.win),
        (this.doc = e.doc),
        (this.meta = e.meta),
        (this.box = e.box || null),
        (this.safe = e.safe || null),
        (this.rotation = e.rotation || null),
        (this.active = !!(e.active && e.meta)),
        (this.now = e.now || (() => Date.now())),
        (this.setTimer = e.setTimer || ((g, l) => setTimeout(g, l))),
        (this.warn = e.warn || (() => {})),
        (this.emulate = e.emulate > 0 && e.emulate <= 1 ? e.emulate : 0),
        (this.applied = 1),
        (this.pending = null),
        (this.misses = 0),
        (this.writes = []),
        (this.stable = null),
        (this.listeners = []),
        (this.state = {
          active: this.active,
          scale: 1,
          layoutW: 0,
          layoutH: 0,
          dipW: 0,
          dipH: 0,
          portrait: !1,
          needRotate: !1,
          rotated: !1,
          keyboard: !1,
          failed: !1,
        }));
    }
    ["start"]() {
      if (!this.active) return;
      let e = () => this.refresh();
      (this.win.addEventListener("resize", e),
        this.win.addEventListener("orientationchange", () => {
          e();
          for (let g of U) this.setTimer(e, g);
        }),
        this.win.addEventListener("pageshow", e),
        typeof this.doc.addEventListener == "function" &&
          this.doc.addEventListener("visibilitychange", () => {
            this.doc.visibilityState !== "hidden" && e();
          }),
        this.refresh());
    }
    ["onChange"](e) {
      this.listeners.push(e);
    }
    ["emit"]() {
      let e = JSON.stringify(this.state);
      if (e !== this.sent) {
        this.sent = e;
        for (let g of this.listeners) g(this.state);
      }
    }
    get ["scale"]() {
      return this.applied;
    }
    ["measure"]() {
      if (this.rotation !== null) return this.rotation.physical();
      let e = this.doc.documentElement,
        g = e && e.clientWidth > 0 ? e.clientWidth : this.win.innerWidth,
        l = e && e.clientHeight > 0 ? e.clientHeight : this.win.innerHeight;
      return { w: g, h: l };
    }
    ["frame"]() {
      let e = this.win;
      if (!this.active)
        return { w: e.innerWidth, h: e.innerHeight, ratio: e.devicePixelRatio || 1 };
      let g = this.box ? this.box() : null;
      return (
        (!g || !(g.w > 0) || !(g.h > 0)) &&
          ((g = this.measure()), this.state.rotated && (g = { w: g.h, h: g.w })),
        { w: g.w, h: g.h, ratio: G(e.devicePixelRatio || 1, this.applied) }
      );
    }
    ["setMeta"](e) {
      let g = this.misses > 0 ? ", shrink-to-fit=no" : "";
      this.meta.setAttribute("content", H(e) + g);
    }
    ["giveUp"](e) {
      (this.warn("bỏ tỉ lệ giao diện: " + e),
        (this.active = !1),
        (this.pending = null),
        (this.applied = 1),
        this.rotation !== null && this.rotation.set(!1, 0, 0),
        this.setMeta(1));
      let { w: g, h: l } = this.measure();
      ((this.state = {
        active: !1,
        scale: 1,
        layoutW: g,
        layoutH: l,
        dipW: g,
        dipH: l,
        portrait: l > g,
        needRotate: !1,
        rotated: !1,
        keyboard: !1,
        failed: !0,
      }),
        this.emit());
    }
    ["refresh"]() {
      if (!this.active) return;
      let n = this.now(),
        { w: a0, h: a1 } = this.measure();
      if (!(a0 > 0) || !(a1 > 0)) return;
      this.emulate > 0 && ((this.applied = this.emulate), (this.pending = null));
      let a2 = this.pending;
      if (a2) {
        let ab = a2.dipW / a2.scale;
        if (Math.abs(a0 - ab) <= Math.max(2, ab * 0.02))
          ((this.applied = a2.scale), (this.pending = null), (this.misses = 0));
        else {
          if (n - a2.at < 400) return;
          if (Math.abs(a0 - a2.fromW) <= 2) {
            if (((this.pending = null), ++this.misses >= 2)) {
              this.giveUp("trình duyệt không áp dụng thẻ viewport");
              return;
            }
          } else ((this.applied = a2.scale), (this.pending = null));
        }
      }
      let a3 = a0 * this.applied,
        a4 = a1 * this.applied,
        a5 = this.doc.activeElement,
        a6 = f(a5),
        a7 = this.stable;
      if (a6 && a7 && Math.abs(a3 - a7.dipW) <= 2 && a4 < a7.dipH - X) {
        ((this.state.keyboard = !0),
          (this.state.layoutW = this.state.rotated ? a1 : a0),
          (this.state.layoutH = this.state.rotated ? a0 : a1),
          this.emit());
        return;
      }
      (a6 &&
        a7 &&
        Math.abs(a3 - a7.dipW) > a7.dipW * 0.1 &&
        typeof a5.blur == "function" &&
        a5.blur(),
        (this.stable = { dipW: a3, dipH: a4 }));
      let a8 = b;
      if (this.safe) {
        let ac = this.safe();
        ac &&
          (a8 = {
            l: (ac.l || 0) * this.applied,
            r: (ac.r || 0) * this.applied,
            t: (ac.t || 0) * this.applied,
            b: (ac.b || 0) * this.applied,
          });
      }
      let a9 = W(a3, a4, a8);
      if (
        this.emulate === 0 &&
        this.pending === null &&
        Math.abs(a9.scale - this.applied) / this.applied > 0.012
      ) {
        if (((this.writes = this.writes.filter((ad) => n - ad < 3000)), this.writes.length >= Y)) {
          this.giveUp("tỉ lệ dao động liên tục");
          return;
        }
        (this.writes.push(n),
          this.setMeta(a9.scale),
          (this.pending = { scale: a9.scale, dipW: a3, fromW: a0, at: n }),
          this.setTimer(() => this.refresh(), 450));
      }
      let aa = a9.needRotate && this.rotation !== null;
      (this.rotation !== null && this.rotation.set(aa, a0, a1),
        (this.state = {
          active: !0,
          scale: this.pending ? this.pending.scale : this.applied,
          layoutW: aa ? a1 : a0,
          layoutH: aa ? a0 : a1,
          dipW: aa ? a4 : a3,
          dipH: aa ? a3 : a4,
          safe: a8,
          portrait: a9.portrait,
          needRotate: a9.needRotate && !aa,
          rotated: aa,
          keyboard: !1,
          failed: !1,
        }),
        this.emit());
    }
  },
  w = 500,
  _ = 350,
  F = 350,
  T = 10,
  B = 30,
  z = 80,
  L = 700,
  K = 800,
  V = 60,
  $ = 800,
  x = "vl-raw",
  q = 32;
function u(e, g) {
  return e === g || (e !== null && g !== null && typeof e.contains == "function" && e.contains(g));
}
var A = class {
    constructor(e) {
      ((this.root = e.root),
        (this.fire = e.fire),
        (this.now = e.now || (() => Date.now())),
        (this.setTimer = e.setTimer || ((g, l) => setTimeout(g, l))),
        (this.clearTimer = e.clearTimer || ((g) => clearTimeout(g))),
        (this.scale = e.scale || (() => 1)),
        (this.active = e.active || (() => null)),
        (this.showTip = e.showTip || (() => {})),
        (this.hideTip = e.hideTip || (() => {})),
        (this.onDebug = e.onDebug || (() => {})),
        (this.press = null),
        (this.longTimer = null),
        (this.prevTap = null),
        (this.lastTouchAt = -1000000000),
        (this.clickGuardUntil = 0),
        (this.nativeDblAt = -1000000000),
        (this.synthDblAt = -1000000000),
        (this.synthCtxAt = -1000000000),
        (this.deferred = []),
        (this.cancelledId = -1),
        (this.fingers = new Set()),
        (this.debugTimer = null),
        (this.extra = new Map()),
        (this.extraTap = null),
        (this.synthClickAt = -1000000000),
        (this.synthClickId = -1),
        (this.sink = null),
        (this.raw = new Set()));
    }
    ["isRaw"](e) {
      for (let g = e; g && g !== this.root; g = g.parentNode)
        if (g.classList && typeof g.classList.contains == "function" && g.classList.contains(x))
          return !0;
      return !1;
    }
    ["install"](g, l) {
      let n = (o, p) => g.addEventListener(o, p, !0);
      (n("pointerdown", (o) => this.pointerDown(o)),
        n("pointermove", (o) => this.pointerMove(o)),
        n("pointerup", (o) => this.pointerUp(o)),
        n("pointercancel", (o) => this.pointerCancel(o)),
        n("pointerout", (o) => this.pointerLeave(o)),
        n("pointerleave", (o) => this.pointerLeave(o)),
        n("click", (o) => this.click(o)),
        n("dblclick", (o) => this.dblClick(o)),
        n("contextmenu", (o) => this.contextMenu(o)),
        n("dragstart", (o) => this.dragStart(o)),
        l.addEventListener("contextmenu", (o) => this.contextMenuAfter(o)));
      for (let o of ["gesturestart", "gesturechange", "gestureend"])
        l.addEventListener(o, (p) => p.preventDefault(), { passive: !1 });
      l.addEventListener("visibilitychange", () => {
        l.visibilityState === "hidden" && this.reset();
      });
    }
    ["isTouch"](e) {
      return e.pointerType === "touch";
    }
    ["fromTouch"](e) {
      return e.pointerType === "touch"
        ? !0
        : e.pointerType === "mouse" || e.pointerType === "pen"
          ? !1
          : this.now() - this.lastTouchAt < K;
    }
    ["slop"](e) {
      let g = this.scale();
      return e / (g > 0 ? g : 1);
    }
    ["cancelLong"]() {
      this.longTimer !== null && (this.clearTimer(this.longTimer), (this.longTimer = null));
    }
    ["cancelDebug"]() {
      this.debugTimer !== null && (this.clearTimer(this.debugTimer), (this.debugTimer = null));
    }
    ["reset"]() {
      (this.cancelLong(),
        this.cancelDebug(),
        (this.press = null),
        (this.prevTap = null),
        this.fingers.clear(),
        this.raw.clear(),
        this.extra.clear(),
        (this.extraTap = null),
        this.flushHover(null, 0, 0),
        this.hideTip());
    }
    ["armDebug"]() {
      (this.cancelDebug(),
        this.fingers.size === 3 &&
          (this.debugTimer = this.setTimer(() => {
            ((this.debugTimer = null), this.fingers.size >= 3 && this.onDebug());
          }, $)));
    }
    ["pointerDown"](g) {
      if (!this.isTouch(g)) {
        this.deferred.length > 0 && this.flushHover(g.target, g.clientX, g.clientY);
        return;
      }
      let l = this.now();
      if (((this.lastTouchAt = l), this.isRaw(g.target))) {
        (g.isPrimary !== !1
          ? (this.extra.clear(),
            this.fingers.clear(),
            this.raw.clear(),
            (this.cancelledId = -1),
            (this.clickGuardUntil = 0),
            this.flushHover(g.target, g.clientX, g.clientY),
            this.hideTip(),
            (this.press = null))
          : this.press !== null && (this.press.multi = !0),
          this.cancelLong(),
          (this.prevTap = null),
          this.fingers.add(g.pointerId),
          this.raw.add(g.pointerId),
          this.armDebug(),
          this.blurOutside(g.target));
        return;
      }
      if (g.isPrimary === !1) {
        (g.stopImmediatePropagation(),
          this.fingers.add(g.pointerId),
          this.cancelLong(),
          this.press !== null && (this.press.multi = !0),
          (this.prevTap = null),
          this.armDebug(),
          this.blurOutside(g.target));
        let o = u(this.root, g.target);
        (this.extra.set(g.pointerId, {
          target: g.target,
          x: g.clientX,
          y: g.clientY,
          t: l,
          moved: !1,
          inUi: o,
        }),
          !o && this.sink !== null && this.sink("down", g));
        return;
      }
      (this.extra.clear(),
        this.fingers.clear(),
        this.raw.clear(),
        this.fingers.add(g.pointerId),
        this.cancelDebug(),
        this.cancelLong(),
        (this.cancelledId = -1),
        (this.clickGuardUntil = 0),
        this.flushHover(g.target, g.clientX, g.clientY),
        this.hideTip(),
        this.blurOutside(g.target));
      let n = u(this.root, g.target);
      ((this.press = {
        id: g.pointerId,
        target: g.target,
        x: g.clientX,
        y: g.clientY,
        t: l,
        moved: !1,
        long: !1,
        multi: !1,
        inUi: n,
      }),
        n &&
          !f(g.target) &&
          (this.longTimer = this.setTimer(() => {
            ((this.longTimer = null), this.longPress());
          }, w)));
    }
    ["block"](e) {
      for (let g = e; g; g = g.parentNode) if (g.parentNode === this.root) return g;
      return null;
    }
    ["blurOutside"](g) {
      let l = this.active();
      if (!f(l) || typeof l.blur != "function") return;
      let n = this.block(l),
        o = this.block(g);
      n !== null && o !== null && n !== o && l.blur();
    }
    ["pointerMove"](g) {
      if (!this.isTouch(g) || this.raw.has(g.pointerId)) return;
      if (g.isPrimary === !1) {
        g.stopImmediatePropagation();
        let a1 = this.extra.get(g.pointerId);
        if (a1 === void 0) return;
        if (!a1.moved) {
          let a2 = this.slop(T);
          a1.moved =
            (g.clientX - a1.x) * (g.clientX - a1.x) + (g.clientY - a1.y) * (g.clientY - a1.y) >
            a2 * a2;
        }
        !a1.inUi && this.sink !== null && this.sink("move", g);
        return;
      }
      let n = this.press;
      if (n === null || n.id !== g.pointerId || n.moved) return;
      let p = g.clientX - n.x,
        y = g.clientY - n.y,
        a0 = this.slop(T);
      p * p + y * y > a0 * a0 && ((n.moved = !0), this.cancelLong());
    }
    ["pointerUp"](g) {
      if (!this.isTouch(g)) return;
      let l = this.now();
      if (
        ((this.lastTouchAt = l),
        this.fingers.delete(g.pointerId),
        this.cancelDebug(),
        this.raw.delete(g.pointerId))
      )
        return;
      if (g.isPrimary === !1) {
        (g.stopImmediatePropagation(), this.extraUp(g, l, !1));
        return;
      }
      this.cancelLong();
      let n = this.press;
      if (((this.press = null), n === null || n.id !== g.pointerId)) return;
      if (n.long) {
        ((this.clickGuardUntil = l + L), (this.prevTap = null));
        return;
      }
      if (n.moved || n.multi || !n.inUi || l - n.t > _) {
        this.prevTap = null;
        return;
      }
      let o = this.prevTap,
        p = this.slop(B);
      o !== null &&
      l - o.t <= F &&
      (n.x - o.x) * (n.x - o.x) + (n.y - o.y) * (n.y - o.y) <= p * p &&
      (u(o.target, n.target) || u(n.target, o.target))
        ? ((this.prevTap = null),
          this.setTimer(() => {
            this.nativeDblAt < l &&
              ((this.synthDblAt = this.now()),
              this.fire(n.target, "dblclick", {
                clientX: n.x,
                clientY: n.y,
                button: 0,
                detail: 2,
              }));
          }, z))
        : (this.prevTap = { t: l, x: n.x, y: n.y, target: n.target });
    }
    ["pointerCancel"](e) {
      if (
        this.isTouch(e) &&
        (this.fingers.delete(e.pointerId), this.cancelDebug(), !this.raw.delete(e.pointerId))
      ) {
        if (e.isPrimary === !1) {
          (e.stopImmediatePropagation(), this.extraUp(e, this.now(), !0));
          return;
        }
        (this.cancelLong(),
          (this.cancelledId = e.pointerId),
          (this.press = null),
          (this.prevTap = null));
      }
    }
    ["extraUp"](g, l, n) {
      let o = this.extra.get(g.pointerId);
      if (o === void 0) return;
      if ((this.extra.delete(g.pointerId), !o.inUi)) {
        this.sink !== null && this.sink("up", g);
        return;
      }
      if (n || o.moved || l - o.t > _ || f(o.target)) return;
      let p = { target: o.target, x: o.x, y: o.y, t: l, id: g.pointerId, native: !1 };
      ((this.extraTap = p),
        this.setTimer(() => {
          (this.extraTap === p && (this.extraTap = null),
            !p.native &&
              p.target.isConnected !== !1 &&
              ((this.synthClickAt = this.now()),
              (this.synthClickId = p.id),
              this.fire(p.target, "click", {
                clientX: p.x,
                clientY: p.y,
                button: 0,
                detail: 1,
                pointerType: "touch",
              })));
        }, V));
    }
    ["pointerLeave"](e) {
      if (
        !(e.isTrusted === !1 || !this.isTouch(e)) &&
        !(this.raw.has(e.pointerId) || this.isRaw(e.target))
      ) {
        if (e.isPrimary === !1) {
          e.stopImmediatePropagation();
          return;
        }
        e.pointerId === this.cancelledId ||
          !u(this.root, e.target) ||
          (e.stopImmediatePropagation(),
          this.deferred.length >= q && this.flushHover(null, e.clientX, e.clientY),
          this.deferred.push({ type: e.type, target: e.target }));
      }
    }
    ["flushHover"](g, l, n) {
      if (this.deferred.length === 0) return;
      let o = this.deferred;
      this.deferred = [];
      for (let p of o)
        p.target.isConnected === !1 ||
          (g !== null && u(p.target, g)) ||
          this.fire(p.target, p.type, {
            clientX: l,
            clientY: n,
            pointerType: "touch",
            bubbles: p.type === "pointerout",
          });
    }
    ["longPress"]() {
      let e = this.press;
      if (e === null || e.moved || e.multi || e.long) return;
      ((e.long = !0),
        (this.prevTap = null),
        (this.synthCtxAt = this.now()),
        this.fire(e.target, "contextmenu", {
          clientX: e.x,
          clientY: e.y,
          button: 2,
          pointerType: "touch",
        }) || this.titleTip(e.target, e.x, e.y));
    }
    ["titleTip"](g, l, n) {
      for (let o = g; o && o !== this.root; o = o.parentNode) {
        let p = o.dataset ? o.dataset.vlTitle : o.vlTitle;
        if (typeof p == "string" && p !== "") return (this.showTip(p, l, n, d(o)), !0);
      }
      return !1;
    }
    ["contextMenu"](e) {
      if (e.isTrusted === !1 || !this.fromTouch(e) || f(e.target)) return;
      if (this.isRaw(e.target)) {
        (e.stopImmediatePropagation(), e.preventDefault());
        return;
      }
      let g = this.now(),
        l = this.press;
      if ((l !== null && l.long) || g - this.synthCtxAt < 1500) {
        (e.stopImmediatePropagation(), e.preventDefault());
        return;
      }
      (this.cancelLong(),
        (this.prevTap = null),
        l !== null ? (l.long = !0) : (this.clickGuardUntil = g + L));
    }
    ["contextMenuAfter"](e) {
      e.isTrusted === !1 ||
        !this.fromTouch(e) ||
        f(e.target) ||
        e.defaultPrevented ||
        (e.preventDefault(),
        u(this.root, e.target) && this.titleTip(e.target, e.clientX, e.clientY));
    }
    ["click"](e) {
      if (e.isTrusted === !1 || !this.fromTouch(e)) return;
      let g = this.now(),
        l = this.extraTap;
      if (l !== null && u(l.target, e.target) && (e.pointerId === void 0 || e.pointerId === l.id)) {
        l.native = !0;
        return;
      }
      if (
        g - this.synthClickAt < 400 &&
        e.pointerId !== void 0 &&
        e.pointerId === this.synthClickId
      ) {
        ((this.synthClickAt = -1000000000), e.stopImmediatePropagation(), e.preventDefault());
        return;
      }
      g < this.clickGuardUntil &&
        ((this.clickGuardUntil = 0), e.stopImmediatePropagation(), e.preventDefault());
    }
    ["dblClick"](e) {
      if (e.isTrusted === !1 || !this.fromTouch(e)) return;
      let g = this.now();
      ((this.nativeDblAt = g),
        g - this.synthDblAt < 600 && (e.stopImmediatePropagation(), e.preventDefault()));
    }
    ["dragStart"](e) {
      e.isTrusted !== !1 && this.fromTouch(e) && (this.cancelLong(), (this.prevTap = null));
    }
  },
  j = 450,
  J = w + 1500,
  P = 64,
  C = new Set(["pointerover", "pointerenter"]),
  Q = new Set(["mouseover", "mouseenter", "mousemove"]);
function ot(e, g = !0) {
  return (e && e.dataset && (e.dataset.vlTap = g ? "1" : "0"), e);
}
function k(e) {
  for (let g = e; g && typeof g.tagName == "string"; g = g.parentNode) {
    let l = g.dataset ? g.dataset.vlTap : void 0;
    if (l === "1") return !0;
    if (l === "0") return !1;
    if (g.tagName === "BUTTON") return !0;
  }
  return !1;
}
function Z(e) {
  for (let g = e; g && typeof g.tagName == "string"; g = g.parentNode)
    if (g.classList && typeof g.classList.contains == "function" && g.classList.contains(x))
      return !0;
  return !1;
}
var I = class {
    constructor(e = {}) {
      ((this.now = () => Date.now()),
        (this.setTimer = (g, l) => setTimeout(g, l)),
        (this.clearTimer = (g) => clearTimeout(g)),
        (this.scale = () => 1),
        (this.root = null),
        (this.replay = () => {}),
        this.configure(e),
        (this.press = null),
        (this.timer = null),
        (this.releasing = !1),
        (this.installed = !1),
        (this.mouseIn = null));
    }
    ["configure"](e) {
      for (let g of ["now", "setTimer", "clearTimer", "scale", "replay"])
        typeof e[g] == "function" && (this[g] = e[g]);
      e.root !== void 0 && (this.root = e.root);
    }
    ["install"](g, l = {}) {
      if (
        (this.configure({
          replay(p, y, a0) {
            let a1 = y.startsWith("pointer") ? g.PointerEvent : g.MouseEvent;
            p.dispatchEvent(new a1(y, { cancelable: !0, composed: !0, view: g, ...a0 }));
          },
          ...l,
        }),
        this.installed)
      )
        return;
      this.installed = !0;
      let n = (o, p) => g.addEventListener(o, p, !0);
      for (let o of [...C, ...Q]) n(o, (p) => this.hover(p));
      (n("pointerdown", (p) => this.pointerDown(p)),
        n("pointermove", (p) => this.pointerMove(p)),
        n("pointerup", (p) => this.pointerUp(p)),
        n("pointercancel", (p) => this.cancel(p)),
        n("dragstart", (p) => this.cancel(p)),
        n("contextmenu", (p) => this.contextMenu(p)),
        n("click", (p) => this.click(p)));
    }
    ["clearTimerNow"]() {
      this.timer !== null && (this.clearTimer(this.timer), (this.timer = null));
    }
    ["reset"]() {
      (this.clearTimerNow(), (this.press = null));
    }
    ["inUi"](e) {
      let g = this.root;
      return !g || g === e || (typeof g.contains == "function" && g.contains(e));
    }
    ["begin"](e) {
      let g = this.press;
      return g !== null && g.id === e.pointerId && !g.up
        ? g
        : (this.reset(),
          this.mouseOut(e.target, e.clientX, e.clientY),
          Z(e.target) || !this.inUi(e.target)
            ? null
            : ((this.press = {
                id: e.pointerId,
                target: e.target,
                x: e.clientX,
                y: e.clientY,
                t: this.now(),
                moved: !1,
                long: !1,
                up: !1,
                clicked: !1,
                dismissed: !1,
                held: [],
              }),
              this.press));
    }
    ["holding"]() {
      let e = this.press;
      return e === null || this.releasing || e.long || e.clicked
        ? !1
        : e.up || this.now() - e.t <= J;
    }
    ["hover"](e) {
      if (e.isTrusted === !1 || this.releasing) return;
      if (C.has(e.type)) {
        if (e.pointerType !== "touch") {
          (e.pointerType === "mouse" || e.pointerType === "pen") &&
            (this.reset(),
            e.type === "pointerover" && this.mouseOut(e.target, e.clientX, e.clientY));
          return;
        }
        if (e.isPrimary === !1) return;
        let l = e.type === "pointerover" ? this.begin(e) : this.press;
        if (l === null || l.id !== e.pointerId || l.up || !this.holding()) return;
        this.hold(l, e, { pointerId: e.pointerId, pointerType: "touch", isPrimary: !0 });
        return;
      }
      let g = this.press;
      g === null || !g.up || !this.holding() || this.hold(g, e, {});
    }
    ["hold"](e, g, l) {
      (g.stopImmediatePropagation(),
        !e.moved &&
          e.held.length < P &&
          e.held.push({
            kind: "event",
            type: g.type,
            target: g.target,
            init: {
              bubbles: g.bubbles,
              clientX: g.clientX,
              clientY: g.clientY,
              screenX: g.screenX,
              screenY: g.screenY,
              button: 0,
              buttons: 0,
              ...l,
            },
          }));
    }
    ["pointerDown"](e) {
      e.pointerType !== "touch" || e.isPrimary === !1 || e.isTrusted === !1 || this.begin(e);
    }
    ["pointerMove"](g) {
      let l = this.press;
      if (l === null || g.pointerType !== "touch" || g.pointerId !== l.id || l.up || l.moved)
        return;
      let n = this.scale(),
        p = T / (n > 0 ? n : 1),
        y = g.clientX - l.x,
        a0 = g.clientY - l.y;
      y * y + a0 * a0 > p * p && ((l.moved = !0), (l.held = []));
    }
    ["pointerUp"](e) {
      let g = this.press;
      if (!(
        g === null ||
        e.pointerType !== "touch" ||
        e.pointerId !== g.id ||
        e.isTrusted === !1
      )) {
        if (g.long) {
          this.reset();
          return;
        }
        ((g.up = !0),
          this.clearTimerNow(),
          (this.timer = this.setTimer(() => {
            ((this.timer = null),
              this.press === g && !g.clicked && ((this.press = null), this.release(g)));
          }, j)));
      }
    }
    ["cancel"](e) {
      let g = this.press;
      g !== null &&
        (e.type === "dragstart" || (e.pointerType === "touch" && e.pointerId === g.id)) &&
        this.reset();
    }
    ["contextMenu"](e) {
      let g = this.press;
      g === null ||
        g.up ||
        g.moved ||
        g.long ||
        (e.pointerType !== void 0 && e.pointerType !== "touch") ||
        ((g.long = !0),
        this.setTimer(() => {
          this.press === g && this.run(g, !0);
        }, 0));
    }
    ["click"](e) {
      let g = this.press;
      g === null ||
        !g.up ||
        g.clicked ||
        e.pointerType === "mouse" ||
        e.pointerType === "pen" ||
        ((g.clicked = !0),
        this.clearTimerNow(),
        this.setTimer(() => {
          (this.press === g && (this.press = null), this.release(g));
        }, 0));
    }
    ["release"](e) {
      if (e.moved || e.dismissed || k(e.target) || e.target.isConnected === !1) {
        e.held = [];
        return;
      }
      this.run(e);
    }
    ["run"](g, l = !1) {
      let n = g.held;
      ((g.held = []), (this.releasing = !0));
      try {
        let o = new Set();
        for (let p of n) {
          if (p.kind === "call") {
            p.fn();
            continue;
          }
          p.target.isConnected !== !1 &&
            (this.replay(p.target, p.type, p.init), p.type === "pointerenter" && o.add(p.target));
        }
        l && g.target.isConnected !== !1 && this.hoverChain(g, o);
      } finally {
        this.releasing = !1;
      }
    }
    ["hoverChain"](g, l) {
      let n = [];
      for (
        let a0 = g.target;
        a0 && a0 !== this.root && typeof a0.tagName == "string";
        a0 = a0.parentNode
      )
        n.unshift(a0);
      let p = { clientX: g.x, clientY: g.y, button: 0, buttons: 0 },
        y = { ...p, pointerId: g.id, pointerType: "touch", isPrimary: !0 };
      if (!l.has(g.target)) {
        this.replay(g.target, "pointerover", { ...y, bubbles: !0 });
        for (let a1 of n) l.has(a1) || this.replay(a1, "pointerenter", { ...y, bubbles: !1 });
      }
      this.replay(g.target, "mouseover", { ...p, bubbles: !0 });
      for (let a2 of n) this.replay(a2, "mouseenter", { ...p, bubbles: !1 });
      this.mouseIn = { over: g.target, enters: n };
    }
    ["mouseOut"](g, n, p) {
      let y = this.mouseIn;
      if (y === null) return;
      this.mouseIn = null;
      let a0 = (a2) => g && typeof a2.contains == "function" && a2.contains(g),
        a1 = { clientX: n, clientY: p, button: 0, buttons: 0 };
      this.releasing = !0;
      try {
        y.over !== null &&
          y.over !== g &&
          y.over.isConnected !== !1 &&
          this.replay(y.over, "mouseout", { ...a1, bubbles: !0 });
        for (let a2 of y.enters.slice().reverse())
          !a0(a2) && a2.isConnected !== !1 && this.replay(a2, "mouseleave", { ...a1, bubbles: !1 });
      } finally {
        this.releasing = !1;
      }
    }
    ["defer"](e) {
      let g = this.press;
      return this.holding()
        ? (!g.moved && g.held.length < P && g.held.push({ kind: "call", fn: e }), !0)
        : !1;
    }
    ["dismiss"]() {
      let e = this.press;
      e !== null && e.clicked && (e.dismissed = !0);
    }
  },
  lt = new I(),
  m = null,
  v = 3000,
  h = null,
  N = new WeakSet();
function ct(e) {
  m = e;
}
function ut() {
  return m;
}
function R(e) {
  !e ||
    N.has(e) ||
    typeof e.onChange != "function" ||
    (N.add(e),
    e.onChange((g) => {
      if (g !== "defs" || !h) return;
      let l = h;
      if (Date.now() - l.at > v) {
        h = null;
        return;
      }
      if (l.api() !== e || !e.def(l.it.id)) return;
      h = null;
      let o = l.node.vlItemTip ? l.node.vlItemTip.get() : l.it;
      D(l.node, o && o.id === l.it.id ? o : l.it, e);
    }));
}
function tt(e) {
  let g = typeof e.getBoundingClientRect == "function" ? e.getBoundingClientRect() : null;
  return g ? [g.left + g.width / 2, g.top + g.height / 2] : [0, 0];
}
function D(g, l, p, y) {
  if (!p.def(l.id)) return !1;
  let a0 = l.inst || {
      slot: 0,
      id: l.id,
      count: Math.max(l.count || 1, 1),
      quality: l.quality || 1,
      bind: l.bind,
      dur: 0,
      innate: 0,
      stars: [],
      opts: [],
      hours: l.hours,
    },
    [a1, a2] = y ? [y.clientX, y.clientY] : tt(g);
  return (
    p.tooltip.show(l.id, () => p.describe(a0, "bag"), a1, a2, {
      anchor: g,
      compare: p.compareFor ? p.compareFor(a0) : null,
    }),
    !0
  );
}
function pt(e, g, l = m) {
  return !l || !l.tooltip || !g || !(g.id > 0)
    ? !1
    : (R(l),
      D(e, g, l)
        ? ((h = null), !0)
        : ((h = { node: e, it: g, api: () => l, at: Date.now() }),
          typeof l.askDefs == "function" && l.askDefs([g.id]),
          !0));
}
function ft(e, g = m) {
  g && typeof g.askDefs == "function" && g.askDefs([...e].filter((l) => l > 0 && !g.def(l)));
}
function dt(g, l, o = () => m) {
  let p = g.vlItemTip;
  if (
    ((g.vlItemTip = { get: l, api: o }),
    g.dataset && (g.dataset.vlItemTip = "1"),
    p || typeof g.addEventListener != "function")
  )
    return;
  let y = () => g.vlItemTip,
    a0 = (a1) => {
      let a2 = y().get(),
        a3 = y().api();
      return !a3 || !a3.tooltip || !a2 || !(a2.id > 0)
        ? !1
        : (R(a3),
          D(g, a2, a3, a1)
            ? ((h = null), !0)
            : ((h = { node: g, it: a2, api: y().api, at: Date.now() }),
              typeof a3.askDefs == "function" && a3.askDefs([a2.id]),
              !0));
    };
  (g.addEventListener("pointerenter", (a1) => {
    if (a1.pointerType === "touch" && k(g)) {
      let a2 = y().get(),
        a3 = y().api();
      a3 &&
        a2 &&
        a2.id > 0 &&
        typeof a3.def == "function" &&
        !a3.def(a2.id) &&
        typeof a3.askDefs == "function" &&
        a3.askDefs([a2.id]);
      return;
    }
    a0(a1);
  }),
    g.addEventListener("contextmenu", (a1) => {
      a1.pointerType === "touch" && a0(a1) && a1.preventDefault();
    }),
    g.addEventListener("pointermove", (a1) => {
      let a2 = y().api();
      a2 && a2.tooltip && a2.tooltip.move(a1.clientX, a1.clientY);
    }),
    g.addEventListener("pointerleave", (a1) => {
      h && h.node === g && (!a1 || a1.pointerType === "mouse") && (h = null);
      let a2 = y().api();
      a2 && a2.tooltip && a2.tooltip.hide();
    }));
}
export {
  f as a,
  S as b,
  w as c,
  T as d,
  x as e,
  A as f,
  ot as g,
  lt as h,
  ct as i,
  ut as j,
  pt as k,
  ft as l,
  dt as m,
};
