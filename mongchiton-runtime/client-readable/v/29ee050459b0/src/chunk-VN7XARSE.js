import {
  a as h,
  b as i,
  g as j,
  h as n,
  i as o,
  j as q,
  k as s,
  l as t,
  m as v,
  n as y,
} from "./chunk-3OOPEHBK.js";
var k = 400,
  M = class {
    constructor(z, A, B = () => Date.now()) {
      ((this.socket = z),
        (this.bus = A),
        (this.now = B),
        (this.wallet = { gold: 0, locked: 0, known: !1 }),
        (this.tabs = new Map()),
        (this.limits = new Map()),
        (this.listeners = []),
        z.on(i.Wallet, (C) => {
          let D = y(C);
          C.bad ||
            ((this.wallet = { gold: D.gold, locked: D.locked, known: !0 }),
            this.bus.emit("wallet:state", { gold: D.gold, locked: D.locked }),
            this.emit("wallet"));
        }),
        z.on(i.List, (C) => {
          let D = q(C);
          if (C.bad) return;
          let E = this.tabs.get(D.tab) || { hash: 0, rows: [], askedAt: 0 };
          (D.full
            ? ((E.rows = D.rows), (E.hash = D.hash))
            : E.hash !== D.hash && ((E.hash = 0), (E.rows = [])),
            this.tabs.set(D.tab, E),
            this.emit("list", D.tab));
        }),
        z.on(i.Buy, (C) => {
          let D = v(C);
          if (C.bad || !D.ok) return;
          let E = D.kind === 2 ? n : j;
          (this.bus.emit("mall:bought", { itemId: D.itemId, count: D.count, money: E }),
            this.emit("bought", D));
        }),
        z.on(i.Limits, (C) => {
          let D = t(C);
          if (C.bad) return;
          let E = new Map();
          for (let F of D.rows)
            E.set(F.id, { limit: F.limit, bought: Math.min(Math.max(F.bought, 0), F.limit) });
          (this.limits.set(D.tab, { resetAt: this.now() + D.resetIn * 1000, rows: E }),
            this.emit("limits", D.tab));
        }),
        z.on(i.Quote, (C) => {
          let D = s(C);
          C.bad || this.emit("quote", D);
        }));
    }
    ["onChange"](z) {
      this.listeners.push(z);
    }
    ["emit"](z, A) {
      for (let B of this.listeners) B(z, A);
    }
    ["reset"]() {
      ((this.wallet = { gold: 0, locked: 0, known: !1 }),
        this.tabs.clear(),
        this.limits.clear(),
        this.emit("reset"));
    }
    ["balance"](z) {
      return z === n ? this.wallet.locked : z === j ? this.wallet.gold : 0;
    }
    ["balanceOfTab"](z) {
      return this.balance(o(z));
    }
    ["rows"](z) {
      let A = this.tabs.get(z);
      return A ? A.rows : [];
    }
    ["limitOf"](z, A) {
      let B = this.limits.get(z),
        C = B ? B.rows.get(A) : void 0;
      return C
        ? {
            limit: C.limit,
            bought: C.bought,
            left: Math.max(C.limit - C.bought, 0),
            resetIn: Math.max(B.resetAt - this.now(), 0),
          }
        : null;
    }
    ["loaded"](z) {
      let A = this.tabs.get(z);
      return !!A && A.hash !== 0;
    }
    ["row"](z) {
      for (let [A, B] of this.tabs) {
        let C = B.rows.find((D) => D.id === z);
        if (C) return { tab: A, row: C };
      }
      return null;
    }
    ["requestList"](z) {
      let A = this.tabs.get(z) || { hash: 0, rows: [], askedAt: 0 },
        B = this.now();
      if (A.askedAt !== 0 && B - A.askedAt < k) return !1;
      ((A.askedAt = B), this.tabs.set(z, A));
      let C = A.hash;
      return (this.socket.send(h.List, (D) => D.u8(z).u32(C)), !0);
    }
    ["buy"](z, A) {
      this.socket.send(h.Buy, (B) => B.i32(z).i32(A));
    }
    ["quote"](z, A = 0) {
      let B = Math.min(Math.max(Math.floor(Number(A) || 0), 0), 255);
      this.socket.send(h.Quote, (C) => C.i32(z).u8(B));
    }
  };
function x(z, A, B) {
  let C = Math.ceil(z.length / B),
    D = Math.min(Math.max(A, 1), Math.max(C, 1)),
    E = (D - 1) * B;
  return { rows: z.slice(E, E + B), page: D, total: C };
}
function p(z, A) {
  return A <= 1
    ? { prev: !1, next: !1 }
    : z === A
      ? { prev: !0, next: !1 }
      : { prev: z !== 1, next: !0 };
}
export { M as a, x as b, p as c };
