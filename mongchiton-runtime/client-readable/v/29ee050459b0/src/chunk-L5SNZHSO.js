import { d as e } from "./chunk-26ITAE6M.js";
import { s as h } from "./chunk-DUIZS5LM.js";
var v = [0, 1500, 3000, 6000, 10000, 15000],
  T = 12000,
  w = 15000,
  y = 180 * 1000,
  S = 30000,
  E = 1800 * 1000,
  A = 1000,
  _ = "Kết nối lại thành công",
  b = "Mất kết nối với máy chủ, hãy đăng nhập lại",
  f = "Phiên đăng nhập hết hạn, hãy đăng nhập lại",
  x = "Tài khoản đang được dùng ở nơi khác",
  I = [
    "Gói đăng nhập sai định dạng",
    "Không tìm thấy nhân vật",
    "Chưa đăng nhập",
    x,
    "Bạn đăng nhập ở nơi khác, bị ngắt kết nối với server.",
  ];
function L(j) {
  return /tải lại trang|bản cập nhật|phiên bản client/i.test(String(j || ""));
}
var r = null,
  d = null;
function B(j) {
  d = typeof j == "function" ? j : null;
}
function P(j, l = !1) {
  return r !== null && r.soft(j, l);
}
function z() {
  return r !== null && r.wanted !== null && !r.kicked && !r.gaveUp;
}
var g = class {
  constructor(i) {
    ((this.env = i),
      (this.now = i.now || (() => Date.now())),
      (this.setTimer = i.setTimer || ((j, l) => setTimeout(j, l))),
      (this.clearTimer = i.clearTimer || ((j) => clearTimeout(j))),
      (this.notify = i.notify || (() => {})),
      (this.status = i.status || (() => {})),
      (this.endless = typeof i.endless == "function" ? i.endless : () => i.endless === !0),
      (this.wanted = null),
      (this.kicked = !1),
      (this.online = !1),
      (this.connecting = !1),
      (this.attempt = 0),
      (this.timer = null),
      (this.visible = !0),
      (this.frozen = !1),
      (this.lastIn = 0),
      (this.lastInAt = 0),
      (this.resumedAt = 0),
      (this.recovered = 0),
      (this.reconnecting = !1),
      (this.lostAt = 0),
      (this.gaveUp = !1),
      (this.needTicket = !1),
      (this.shown = !1));
  }
  ["enter"](i, j, l) {
    ((this.wanted = { token: i, roleId: j, url: l || "" }),
      (this.kicked = !1),
      (this.attempt = 0),
      (this.reconnecting = !1),
      (this.needTicket = !1),
      (this.gaveUp = !1));
  }
  ["onWelcome"]() {
    ((this.online = !0),
      (this.connecting = !1),
      (this.attempt = 0),
      this.cancelTimer(),
      (this.lastIn = this.env.inBytes()),
      (this.lastInAt = this.now()),
      (this.gaveUp = !1),
      this.reconnecting && ((this.reconnecting = !1), this.recovered++, this.notify(_, !1)),
      this.shown && ((this.shown = !1), this.status("back")));
  }
  ["onKick"]() {
    ((this.kicked = !0),
      (this.online = !1),
      (this.reconnecting = !1),
      this.cancelTimer(),
      this.shown && ((this.shown = !1), this.status("stop")));
  }
  ["soft"](i, j = !1) {
    return this.wanted === null || this.kicked || this.wanted.url
      ? !1
      : j
        ? !0
        : !this.reconnecting || this.online || !i || e(i) || L(i) || I.includes(i)
          ? !1
          : i !== f || (typeof this.env.canRelogin == "function" && this.env.canRelogin());
  }
  ["onSoftKick"](i) {
    ((this.online = !1), i === f && (this.needTicket = !0));
  }
  ["onState"](i, j) {
    i === "closed" &&
      ((this.online = !1),
      (this.connecting = !1),
      !(j || this.wanted === null || this.kicked || this.gaveUp || this.timer !== null) &&
        (this.reconnecting || (this.lostAt = this.now()), this.awake() && this.schedule()));
  }
  ["onVisible"](i) {
    ((this.visible = i), i && ((this.frozen = !1), this.resume()));
  }
  ["onFreeze"]() {
    this.frozen = !0;
  }
  ["onResume"]() {
    ((this.frozen = !1), this.resume());
  }
  ["awake"]() {
    return this.visible || !this.frozen;
  }
  ["resume"]() {
    ((this.resumedAt = this.now()),
      this.wanted !== null &&
        !this.kicked &&
        !this.gaveUp &&
        !this.online &&
        !this.connecting &&
        this.awake() &&
        (this.cancelTimer(),
        (this.attempt = 0),
        this.lostAt || (this.lostAt = this.now()),
        this.schedule()));
  }
  ["tick"]() {
    if (!this.online || !this.visible) return;
    let i = this.now(),
      j = this.env.inBytes();
    if (j !== this.lastIn) {
      ((this.lastIn = j), (this.lastInAt = i));
      return;
    }
    i - Math.max(this.lastInAt, this.resumedAt) > T &&
      ((this.online = !1),
      (this.attempt = 0),
      (this.lostAt = i),
      this.cancelTimer(),
      this.schedule());
  }
  ["cancelTimer"]() {
    this.timer !== null && (this.clearTimer(this.timer), (this.timer = null));
  }
  ["schedule"]() {
    if (this.gaveUp) return;
    let i,
      j = this.now() - this.lostAt;
    if (this.attempt < v.length) i = v[this.attempt++];
    else {
      if (this.endless()) i = w;
      else {
        if (j < E) i = j < y ? w : S;
        else {
          ((this.reconnecting = !1),
            (this.gaveUp = !0),
            (this.shown = !1),
            this.cancelTimer(),
            this.status("giveup"),
            this.notify(b, !0));
          return;
        }
      }
    }
    (this.shown || ((this.shown = !0), this.status("retry")),
      (this.timer = this.setTimer(() => {
        ((this.timer = null), this.run());
      }, i)));
  }
  ["run"]() {
    let i = this.wanted;
    if (!(i === null || this.kicked || this.online || this.connecting)) {
      if (((this.connecting = !0), (this.reconnecting = !0), this.env.drop(), this.needTicket)) {
        this.relog(i);
        return;
      }
      this.dial(i);
    }
  }
  ["relog"](i) {
    let j = () => {
        ((this.connecting = !1),
          this.wanted === i &&
            this.timer === null &&
            !this.online &&
            !this.kicked &&
            this.awake() &&
            this.schedule());
      },
      l;
    try {
      l = Promise.resolve(this.env.relogin());
    } catch (p) {
      l = Promise.reject(p);
    }
    l.then((q) => {
      this.wanted !== i ||
        this.kicked ||
        this.online ||
        (q && typeof q.token == "string" && q.token
          ? ((this.needTicket = !1), (i.token = q.token), this.dial(i))
          : q && typeof q.stop == "string"
            ? ((this.connecting = !1), this.onKick(), (this.env.stop || (() => {}))(q.stop || f))
            : j());
    }, j);
  }
  ["dial"](i) {
    let j;
    try {
      j = this.env.connect(i.token, i.roleId, i.url);
    } catch (l) {
      j = Promise.reject(l);
    }
    Promise.resolve(j).then(
      () => {},
      () => {
        ((this.connecting = !1),
          this.timer === null && !this.online && !this.kicked && this.awake() && this.schedule());
      },
    );
  }
};
function U(j) {
  if (!j || typeof j.request != "function") return () => {};
  let l = () => {},
    n = new Promise((o) => {
      l = o;
    });
  return (
    Promise.resolve(
      j.request("vlcm-giu-the-" + Math.random().toString(36).slice(2), () => n),
    ).catch(() => {}),
    () => l()
  );
}
function R(j, l) {
  let n = l.ws;
  (n && ((n.onmessage = null), (n.onclose = null), (n.onerror = null)),
    l.close(),
    (l.queue.length = 0),
    (j.loading = !0),
    (j.route = null),
    (j.autoAttack = !1),
    (j.pursueId = 0),
    (j.keyWalking = !1));
}
function D(j) {
  let { game: l, socket: q, bus: s } = j,
    u = j.doc || document,
    C = j.win || window,
    F = new g({
      connect: (J, K, M) => l.start(J, K, M, !0),
      drop: () => R(l, q),
      inBytes: () => q.stats.inBytes,
      now: () => performance.now(),
      notify: (J, K) => s.emit("notice", { type: K ? 1 : 0, text: J }),
      endless: j.endless !== void 0 ? j.endless : () => h.devKeep === !0,
      status: (J) => s.emit("net:relog", { state: J }),
      relogin: () => d(),
      canRelogin: () => d !== null,
      stop: (J) => s.emit("kick", { reason: J }),
    });
  r = F;
  let G = null,
    H = () => {
      G && (G(), (G = null));
    };
  return (
    s.on("ui:enter", ({ token: J, roleId: K }) => {
      (F.enter(J, K), (G = G || U(C.navigator && C.navigator.locks)));
    }),
    s.on("net:relog", ({ state: J }) => {
      J === "giveup" && H();
    }),
    s.on("xserver:target", ({ token: J, roleId: K, url: M }) => {
      (F.cancelTimer(), F.enter(J, K, M));
    }),
    s.on("self:info", () => F.onWelcome()),
    s.on("kick", () => {
      (F.onKick(), H());
    }),
    s.on("relog:kick", ({ reason: J }) => F.onSoftKick(J)),
    s.on("net:state", ({ state: J, expected: K }) => F.onState(J, K)),
    (F.visible = u.visibilityState !== "hidden"),
    u.addEventListener("visibilitychange", () => F.onVisible(u.visibilityState !== "hidden")),
    u.addEventListener("freeze", () => F.onFreeze()),
    u.addEventListener("resume", () => F.onResume()),
    C.addEventListener("pageshow", () => F.onVisible(u.visibilityState !== "hidden")),
    C.addEventListener("online", () => F.resume()),
    setInterval(() => F.tick(), A),
    F
  );
}
export { L as a, B as b, P as c, z as d, R as e, D as f };
