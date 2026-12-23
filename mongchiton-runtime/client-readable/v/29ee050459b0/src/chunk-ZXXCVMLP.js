import { l as g } from "./chunk-YG7ZKKRG.js";
import {
  a as h,
  c as i,
  d as j,
  e as k,
  f as n,
  g as q,
  j as r,
  l as s,
  o as t,
  p as x,
  q as y,
  u as z,
} from "./chunk-6WZAXON5.js";
var R = Object.freeze({
    7004: { title: "#成就福袋", mark: "lockPrize", start: "#开始", take: "#领奖", auto: !0 },
    9180: { title: "#无量秘藏", mark: "lockTreasure", start: "#开启", take: "#领取", auto: !1 },
    9221: { title: "#紫金宝箱", mark: "lockRare", start: "#开启", take: "#领取", auto: !1 },
    9222: { title: "#钻石宝箱", mark: "lockRare", start: "#开启", take: "#领取", auto: !1 },
  }),
  O = { tao: null };
function _(A) {
  return A < 5
    ? [A * 54, 0]
    : A < 9
      ? [216, (A - 4) * 52 - (A === 8 ? 1 : 0)]
      : A < 13
        ? [(12 - A) * 54, 207]
        : [0, (16 - A) * 52];
}
function E(A, C) {
  return A === 64 + C
    ? -1
    : A < 8
      ? 250 - A * 30
      : A > 48 + C + 6 && A < 64 + C
        ? (A - (48 + C + 6) + 1) * 50
        : 45;
}
var S = class {
  constructor(A, C, D) {
    ((this.boxId = C), (this.env = D));
    let F = R[C];
    this.kind = F;
    let G = D.t;
    this.win = new z(A.ui, {
      title: G(F.title),
      width: 289,
      height: 305,
      className: "tg-lock",
      onClose: () => this.onClose(),
    });
    let H = this.win.canvas;
    (H.append(s(j(i("div", "tg-abs"), 10, 2), "lockBg"), s(j(i("div", "tg-abs"), 90, 82), F.mark)),
      (this.startBtn = j(
        r("tg-abs tg-second", G(F.start), h.second, () => this.start()),
        156,
        90,
      )),
      (this.takeBtn = j(
        r("tg-abs tg-second", G(F.take), h.second, () => this.take()),
        156,
        120,
      )),
      q(this.startBtn, !1),
      q(this.takeBtn, !1),
      H.append(this.startBtn, this.takeBtn),
      (this.autoTake = !1),
      (this.autoStart = !1),
      (this.check1 = y((K) => {
        this.autoTake = K;
      })),
      (this.check2 = y((K) => {
        this.autoStart = K;
      })),
      j(this.check1.node, 91, 147),
      j(this.check2.node, 91, 167));
    let I = j(i("div", "tg-abs tg-text tg-orange", G("#开奖后自动领奖")), 115, 149),
      J = j(i("div", "tg-abs tg-text tg-orange", G("#领奖后自动开始")), 115, 169);
    H.append(this.check1.node, I, this.check2.node, J);
    for (let K of [this.check1.node, this.check2.node, I, J]) n(K, !F.auto);
    ((this.slots = j(i("div", "tg-abs tg-lock-slots"), 20, 11)),
      H.append(this.slots),
      (this.faces = []),
      (this.awards = []),
      (this.result = 0),
      (this.playing = !1),
      (this.spinning = !1),
      (this.sd = 0),
      (this.ti = 0),
      (this.timer = 0),
      (this.nhanTimer = 0),
      (this.lit = -1));
  }
  get ["visible"]() {
    return this.win.visible;
  }
  ["show"]() {
    this.win.open();
  }
  ["face"](A) {
    let C = this.env.items,
      D = C() ? C().def(A.id) : void 0,
      F = t(D, { count: A.count, quality: A.quality, hot: A.hot });
    return (x(F, C, A.id, () => (C() && D ? C().describe(g(A, D)) : null)), F);
  }
  ["clearSlots"]() {
    (this.stopTimer(), (this.slots.textContent = ""), (this.faces = []), (this.lit = -1));
  }
  ["buttons"](A, C) {
    (clearTimeout(this.nhanTimer), (this.nhanTimer = 0), q(this.startBtn, A), q(this.takeBtn, C));
  }
  ["setItems"](A) {
    if (!(!this.visible || (this.playing && !A.resume))) {
      if (
        ((this.playing = !1),
        (this.spinning = !1),
        this.clearSlots(),
        (this.awards = A.awards),
        (this.result = A.result),
        (this.sd = 0),
        (this.ti = 0),
        A.awards.forEach((C, D) => {
          let F = this.face(C),
            [G, H] = _(D);
          (this.slots.append(j(F, G, H)), this.faces.push(F));
        }),
        A.resume)
      ) {
        this.buttons(!1, !1);
        return;
      }
      (this.buttons(!0, !1), this.autoStart && this.start());
    }
  }
  ["setLost"](A) {
    this.playing ||
      !this.visible ||
      (this.clearSlots(),
      (this.awards = []),
      this.slots.append(j(this.face(A.hit), 78, 92)),
      (this.spinning = !1),
      this.onResult(),
      this.autoStart && this.start(),
      this.buttons(!0, !1));
  }
  ["start"]() {
    this.visible && ((this.playing = !0), this.env.send.roll(this.boxId), this.buttons(!1, !1));
  }
  ["take"]() {
    !this.visible ||
      this.takeBtn.disabled ||
      (this.env.send.receive(this.boxId),
      this.buttons(!1, !1),
      (this.nhanTimer = setTimeout(() => {
        ((this.nhanTimer = 0), this.visible && this.buttons(!1, !0));
      }, k)));
  }
  ["onRoll"](A, C = 0) {
    if (!A) {
      (this.buttons(!1, !0), (this.playing = !1));
      return;
    }
    (C > 0 && (this.result = this.awards.findIndex((D) => D.pos === C) + 1),
      !(this.faces.length === 0 || this.result <= 0) &&
        ((this.playing = !0),
        q(this.startBtn, !1),
        (this.spinning = !0),
        this.stopTimer(),
        (this.timer = setTimeout(() => this.turn(), 350))));
  }
  ["turn"]() {
    if (((this.timer = 0), this.faces.length === 0)) return;
    (this.ti > this.faces.length - 1 && (this.ti = 0),
      this.lit >= 0 && this.faces[this.lit] && this.faces[this.lit].classList.remove("tg-glow"),
      this.faces[this.ti].classList.add("tg-glow"),
      (this.lit = this.ti),
      this.ti++,
      this.sd++);
    let A = E(this.sd, this.result);
    if (A < 0) {
      this.showResult();
      return;
    }
    this.timer = setTimeout(() => this.turn(), A);
  }
  ["showResult"]() {
    let A = this.awards[this.result - 1];
    (A && this.slots.append(j(this.face(A), 78, 92)), (this.spinning = !1), this.onResult());
  }
  ["onResult"]() {
    ((this.playing = !1),
      this.buttons(!1, !0),
      this.autoTake && this.take(),
      this.visible || this.env.send.check());
  }
  ["clear"]() {
    (this.buttons(!1, !1),
      this.stopTimer(),
      (this.faces = []),
      (this.awards = []),
      (this.playing = !1));
  }
  ["stopTimer"]() {
    this.timer && (clearTimeout(this.timer), (this.timer = 0));
  }
  ["onClose"]() {
    (this.stopTimer(),
      (this.autoTake = !1),
      (this.autoStart = !1),
      this.check1.set(!1),
      this.check2.set(!1),
      (this.playing = !1));
    let A = this.env.items();
    (A && A.tooltip && A.tooltip.hide(),
      this.boxId !== 7004 && this.env.send.check(),
      (this.spinning = !1));
  }
};
export { R as a, O as b, _ as c, S as d };
