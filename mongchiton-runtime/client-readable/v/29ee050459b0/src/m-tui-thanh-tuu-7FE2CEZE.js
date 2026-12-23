import { a as h, b as i } from "./chunk-GA4TJT5L.js";
import { c as j } from "./chunk-6W54ZZM5.js";
import { A as l, G as m, I as n, r as o, s, t } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { a as u, b as z, c as A, d as E } from "./chunk-ZXXCVMLP.js";
import "./chunk-H6TBNS6R.js";
import { l as F } from "./chunk-YG7ZKKRG.js";
import "./chunk-6WZAXON5.js";
import { e as G } from "./chunk-SQGTAHHV.js";
import { m as H } from "./chunk-PI46AC43.js";
import "./chunk-77CHULEZ.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import "./chunk-QFW2SN56.js";
import "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
var O = 195.5,
  q = 61,
  r = { x: 316.5, y: 301.5 };
function P(J) {
  let [K, L] = A(J);
  return { x: O + Math.round(K / 54) * q, y: O + Math.round(L / 52) * q };
}
var c = class {
  constructor(J, K, L) {
    ((this.boxId = K), (this.env = L));
    let M = L.t,
      Q = u[K],
      R = l({
        tieuDe: M(Q.title),
        x: 165,
        y: 138,
        w: 364,
        h: 443,
        tieuDeW: 219,
        ten: "mtt mtt-tui",
        onDong: () => this.onClose(),
        neCan: !0,
      });
    ((this.cs = R),
      (this.win = {
        get visible() {
          return R.mo;
        },
        open: () => R.hien(),
        close: () => R.dong(),
      }),
      i(R.el, "tui-nen", 165, 138, 364, 443),
      (this.slots = s(o("div", "mtt-pane"), { x: 0, y: 0 })),
      R.el.append(this.slots),
      (this.startBtn = m({
        chu: M(Q.start),
        kieu: "nho",
        x: 260,
        y: 386,
        w: 82,
        h: 48,
        tat: !0,
        khe: { x: 10 },
        vao: R.el,
        onBam: () => this.start(),
      })),
      (this.takeBtn = m({
        chu: M(Q.take),
        kieu: "nho",
        x: 352,
        y: 386,
        w: 82,
        h: 48,
        tat: !0,
        khe: { x: 10 },
        vao: R.el,
        onBam: () => this.take(),
      })),
      (this.autoTake = !1),
      (this.autoStart = !1));
    let U = (V, W, X) => {
      let Y = n({ x: V, y: 529, chu: W, vao: R.el, khe: { x: 10 }, onDoi: X });
      return (
        Y.el.classList.add("mtt-tick"),
        Y.el.querySelector(".mk-tick-chu").replaceChildren(t(W, "mtt-nhan")),
        { set: (Z) => Y.datBat(Z) }
      );
    };
    ((this.check1 = U(185, M("#开奖后自动领奖"), (V) => {
      this.autoTake = V;
    })),
      (this.check2 = U(321, M("#领奖后自动开始"), (V) => {
        this.autoStart = V;
      })),
      Q.auto ||
        R.el.querySelectorAll(".mtt-tick").forEach((V) => {
          V.style.display = "none";
        }),
      (this.faces = []),
      (this.awards = []),
      (this.result = 0),
      (this.playing = !1),
      (this.spinning = !1),
      (this.sd = 0),
      (this.ti = 0),
      (this.timer = 0),
      (this.lit = -1));
  }
  ["face"](J, K, L) {
    let M = this.env.items,
      Q = M() ? M().def(J.id) : void 0,
      R = Q && Q.icon > 0 ? "" + G + Q.icon + ".jpg" : "",
      U = j({
        x: K,
        y: L,
        co: 60,
        hinh: R,
        so: J.count > 1 ? J.count : "",
        pc: J.quality,
        nhan: Q ? Q.name : "",
        vao: this.slots,
      });
    return (
      H(U.el, () => ({ id: J.id, count: J.count, quality: J.quality, inst: Q ? F(J, Q) : void 0 })),
      U.el
    );
  }
  ["clearSlots"]() {
    (this.stopTimer(), (this.slots.textContent = ""), (this.faces = []), (this.lit = -1));
  }
  ["setItems"](J) {
    if (!(!this.visible || (this.playing && !J.resume))) {
      if (
        ((this.playing = !1),
        (this.spinning = !1),
        this.clearSlots(),
        (this.awards = J.awards),
        (this.result = J.result),
        (this.sd = 0),
        (this.ti = 0),
        J.awards.forEach((K, L) => {
          let M = P(L);
          this.faces.push(this.face(K, M.x, M.y));
        }),
        J.resume)
      ) {
        this.buttons(!1, !1);
        return;
      }
      (this.buttons(!0, !1), this.autoStart && this.start());
    }
  }
  ["setLost"](J) {
    this.playing ||
      !this.visible ||
      (this.clearSlots(),
      (this.awards = []),
      this.face(J.hit, r.x, r.y),
      (this.spinning = !1),
      this.onResult(),
      this.autoStart && this.start(),
      this.buttons(!0, !1));
  }
  ["showResult"]() {
    let J = this.awards[this.result - 1];
    (J && this.face(J, r.x, r.y), (this.spinning = !1), this.onResult());
  }
  ["onClose"]() {
    (this.stopTimer(),
      (this.autoTake = !1),
      (this.autoStart = !1),
      this.check1.set(!1),
      this.check2.set(!1),
      (this.playing = !1));
    let J = this.env.items();
    (J && J.tooltip && J.tooltip.hide(), (this.spinning = !1));
  }
};
Object.setPrototypeOf(c.prototype, E.prototype);
function N(J) {
  (J.addStyle(h), (z.tao = (K, L, M) => new c(K, L, M)));
}
export { N as dung, P as oZeplin };
