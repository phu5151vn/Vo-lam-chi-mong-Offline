function u(c) {
  if (!c) return "none";
  let f = c.navigator;
  return f && f.wakeLock && typeof f.wakeLock.request == "function"
    ? "ok"
    : c.isSecureContext === !1
      ? "insecure"
      : "none";
}
var r = class {
  constructor(c) {
    ((this.nav = c.nav),
      (this.visible = c.visible),
      (this.now = c.now || (() => Date.now())),
      (this.setTimer = c.setTimer || ((f, g) => setTimeout(f, g))),
      (this.clearTimer = c.clearTimer || ((f) => clearTimeout(f))),
      (this.warn = c.warn || (() => {})),
      (this.supported = !!(
        this.nav &&
        this.nav.wakeLock &&
        typeof this.nav.wakeLock.request == "function"
      )),
      (this.wanted = !0),
      (this.inGame = !1),
      (this.sentinel = null),
      (this.pending = !1),
      (this.failedAt = 0),
      (this.timer = null),
      (this.warned = !1),
      (this.granted = 0));
  }
  ["want"]() {
    return this.supported && this.wanted && this.inGame && this.visible();
  }
  get ["active"]() {
    return this.sentinel !== null;
  }
  ["setWanted"](c) {
    ((this.wanted = !!c), (this.failedAt = 0), this.update());
  }
  ["setInGame"](c) {
    ((this.inGame = !!c), (this.failedAt = 0), this.update());
  }
  ["onVisible"]() {
    ((this.failedAt = 0), this.update());
  }
  ["onTap"]() {
    this.failedAt !== 0 &&
      this.sentinel === null &&
      this.now() - this.failedAt >= 5000 &&
      ((this.failedAt = 0), this.update());
  }
  ["update"]() {
    if (this.want()) {
      this.sentinel === null && !this.pending && this.failedAt === 0 && this.request();
      return;
    }
    (this.timer !== null && (this.clearTimer(this.timer), (this.timer = null)), this.drop());
  }
  ["drop"]() {
    let c = this.sentinel;
    c !== null &&
      ((this.sentinel = null),
      Promise.resolve()
        .then(() => c.release())
        .catch(() => {}));
  }
  ["request"]() {
    this.pending = !0;
    let c;
    try {
      c = Promise.resolve(this.nav.wakeLock.request("screen"));
    } catch (f) {
      c = Promise.reject(f);
    }
    c.then(
      (g) => {
        if (((this.pending = !1), !!g)) {
          if ((this.granted++, !this.want())) {
            Promise.resolve()
              .then(() => g.release())
              .catch(() => {});
            return;
          }
          ((this.sentinel = g),
            typeof g.addEventListener == "function" &&
              g.addEventListener("release", () => this.onReleased(g)));
        }
      },
      (g) => {
        ((this.pending = !1),
          (this.failedAt = Math.max(1, this.now())),
          this.warned ||
            ((this.warned = !0),
            this.warn("không giữ sáng được màn hình: " + ((g && g.name) || g))));
      },
    );
  }
  ["onReleased"](c) {
    this.sentinel === c &&
      ((this.sentinel = null),
      this.want() &&
        this.timer === null &&
        (this.timer = this.setTimer(() => {
          ((this.timer = null), this.update());
        }, 1000)));
  }
};
function d(c) {
  let { win: f, doc: g, bus: i, game: j } = c;
  if (u(f) !== "ok") return null;
  let k = new r({
      nav: f.navigator,
      visible: () => g.visibilityState !== "hidden",
      now: () => Date.now(),
      warn: c.warn,
    }),
    m = () => {
      let p = j && j.settings,
        q = p && typeof p.get == "function" ? p.get("mobWake") : void 0;
      return typeof q == "number" ? q !== 0 : !0;
    };
  return (
    i.on("settings:changed", (o) => {
      o && o.key === "mobWake" && k.setWanted(o.value !== 0);
    }),
    i.on("scene:enter", () => {
      ((k.wanted = m()), k.setInGame(!0));
    }),
    i.on("net:state", (o) => {
      o && o.state === "closed" && k.setInGame(!1);
    }),
    i.on("kick", () => k.setInGame(!1)),
    g.addEventListener("visibilitychange", () => k.onVisible()),
    typeof f.addEventListener == "function" && f.addEventListener("pageshow", () => k.onVisible()),
    g.addEventListener("pointerup", () => k.onTap(), { capture: !0, passive: !0 }),
    k
  );
}
export { u as a, r as b, d as c };
