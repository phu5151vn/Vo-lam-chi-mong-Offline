import { i as j, n as l, p as r } from "./chunk-XFIO246W.js";
import { F as t, a as u } from "./chunk-RPVXSAR3.js";
import { a as D } from "./chunk-AKQ5CMMW.js";
import {
  c as E,
  d as F,
  e,
  f as H,
  g as J,
  i as K,
  j as L,
  k as M,
  n as O,
  o as Q,
  r as S,
} from "./chunk-WK56O7VB.js";
import { a as V, c as W, e as X, f as Y } from "./chunk-6FNWBOG3.js";
import { d as Z } from "./chunk-77CHULEZ.js";
import { f as a0 } from "./chunk-QFW2SN56.js";
import { i as a1, s as a2 } from "./chunk-ENOQP7AN.js";
var m = 1015,
  R = 15000,
  _ = class {
    constructor(a3) {
      ((this.cx = a3),
        (this.st = null),
        (this.busy = !1),
        (this.timer = 0),
        (this.win = D(a3.ui, {
          kind: "panel_btn",
          title: t.title,
          w: 340,
          h: 337,
          className: "mr-biguan",
          onClose: () => {
            (clearInterval(this.timer), (this.timer = 0), this.confirm.close());
          },
        })),
        (this.confirm = new B(a3, (a7) => this.send(a7))));
      let a4 = this.win.body;
      ((this.hour = e(144, 56, "mr-c-white mr-center", "0", 29)),
        (this.minute = e(210, 56, "mr-c-white mr-center", "0", 29)),
        (this.exp = e(138, 165, "mr-c-white")),
        (this.zhenqi = e(138, 195, "mr-c-white")),
        (this.note = e(45, 80, "mr-c-orange", "", 285)),
        (this.claim = F(
          M("secondButton", t.claim, () => this.ask(!1)),
          110,
          273,
        )),
        (this.claim2 = M("secondButton", t.claimDouble, () => this.ask(!0))),
        (this.claim.dataset.ct = this.claim2.dataset.ct = "biguan.nhan"),
        (this.claim2.style.position = "absolute"),
        (this.claim2.style.right = "15px"),
        (this.claim2.style.top = "273px"));
      let a5 = F(
          M("secondButton", t.buy, () => a3.buyItem(m)),
          15,
          273,
        ),
        a6 = F(
          O(!0, () => {}),
          23,
          12,
        );
      ((a6.disabled = !0),
        Z(a6, t.autoLocked),
        a6.classList.add("mr-biguan-auto"),
        a4.append(
          a6,
          e(45, 11, "mr-c-orange mr-biguan-line", t.autoOpen),
          e(45, 30, "mr-c-green mr-biguan-line", t.autoNote),
          a5,
          L(10, 51, 320),
          K("box", 10, 120, 320, 108),
          e(45, 56, "mr-c-white", t.time),
          K("countBg", 138, 55, 37, 19),
          K("countBg", 204, 55, 37, 19),
          this.hour,
          e(178, 56, "mr-c-white", t.hour),
          this.minute,
          e(244, 56, "mr-c-white", t.minute),
          e(32, 235, "mr-c-blue", t.tip),
          e(45, 134, "mr-c-white", t.gain),
          K("countBg", 135, 164, 70, 19),
          K("countBg", 135, 194, 70, 19),
          e(45, 165, "mr-c-white", t.exp),
          this.exp,
          e(45, 195, "mr-c-white", t.zhenqi),
          this.zhenqi,
          this.note,
          this.claim,
          this.claim2,
        ));
    }
    get ["visible"]() {
      return this.win.visible;
    }
    ["open"]() {
      ((this.busy = !1),
        this.win.open(),
        this.cx.request.biguan(),
        clearInterval(this.timer),
        (this.timer = setInterval(() => this.cx.request.biguan(), R)),
        this.render());
    }
    ["close"]() {
      this.win.close();
    }
    ["toggle"]() {
      this.visible && a2(this.win.root)
        ? a1(this.win.root)
        : this.visible
          ? this.close()
          : this.open();
    }
    ["setState"](a3) {
      ((this.st = a3), this.render());
    }
    ["onResult"](a3) {
      if (((this.busy = !1), this.render(), a3 && a3.status === j.OK)) {
        let a4 =
          a3.act === l.ClaimDouble
            ? "Biguan_MsgReceivedProxy#领取双倍闭关收益成功"
            : "Biguan_MsgReceivedProxy#领取闭关收益成功";
        a0({ root: this.cx.ui, cls: "mr-alert", text: W(u[a4], [a3.a, a3.b]) });
      }
    }
    ["ask"](a3) {
      let a4 = this.st;
      this.busy ||
        !a4 ||
        this.confirm.show(a3, a3 ? a4.exp * 2 : a4.exp, a3 ? a4.zhenqi * 2 : a4.zhenqi);
    }
    ["send"](a3) {
      this.busy ||
        ((this.busy = !0),
        this.render(),
        this.cx.send.biguan(a3),
        setTimeout(() => {
          this.busy && ((this.busy = !1), this.render());
        }, 3000));
    }
    ["render"]() {
      let a3 = this.st;
      if (!this.visible || !a3) return;
      ((this.hour.textContent = String(Math.floor(a3.sec / 3600))),
        (this.minute.textContent = String(Math.floor((a3.sec % 3600) / 60))),
        (this.exp.textContent = Q(a3.exp)),
        (this.zhenqi.textContent = Q(a3.zhenqi)),
        H(this.note, [[a3.sec >= r ? t.full : t.note, ""]]));
      let a4 = a3.exp <= 0 && a3.zhenqi <= 0;
      ((this.claim.disabled = this.busy || a4), (this.claim2.disabled = this.busy || a4));
    }
  };
function z(a3) {
  let a4 = a3.bag ? a3.bag() : null;
  return !a4 || !a4.store
    ? { count: -1, def: void 0 }
    : { count: a4.store.countOf(m), def: a4.def(m) };
}
var B = class {
  constructor(a3, a4) {
    ((this.cx = a3),
      (this.claim = a4),
      (this.double = !1),
      (this.watching = !1),
      (this.win = D(a3.ui, {
        kind: "panel_btn",
        title: u["AffirmancePanel#闭关设定与收益"],
        w: 273,
        h: 260,
        className: "mr-biguan-confirm",
      })));
    let a5 = this.win.body;
    ((this.tip = F(E("div", "mr-bq-tip mr-wrap"), 22, 12, 232)),
      (this.tip1 = e(133, 80, "mr-c-blue")),
      (this.slot = S()),
      F(this.slot.root, 40, 87),
      (this.exp = e(189, 114, "mr-c-white mr-center", "", 58)),
      (this.zhenqi = e(189, 142, "mr-c-white mr-center", "", 58)));
    let a6 = F(
      M("smallButton", u["AffirmancePanel#购买"], () => a3.buyItem(m)),
      40,
      135,
    );
    (a6.classList.add("mr-bq-buy"),
      (this.ok = F(
        M("secondButton", "", () => this.confirm()),
        30,
        195,
      )),
      this.ok.classList.add("mr-bq-ok"),
      (this.ok.dataset.ct = "biguan.nhan"));
    let a7 = M("secondButton", u["AffirmancePanel#我再想想"], () => this.close());
    ((a7.style.position = "absolute"),
      (a7.style.right = "30px"),
      (a7.style.top = "195px"),
      a7.classList.add("mr-bq-cancel"),
      a5.append(
        J("ui.biguan.affirmance.ui", 10, 2),
        this.tip,
        this.tip1,
        e(100, 115, "mr-c-white", u["AffirmancePanel#人物经验值"]),
        this.exp,
        e(100, 143, "mr-c-white", u["AffirmancePanel#人物真气储量"]),
        this.zhenqi,
        this.slot.root,
        a6,
        this.ok,
        a7,
      ));
  }
  get ["visible"]() {
    return this.win.visible;
  }
  ["show"](a3, a4, a5) {
    this.double = a3;
    let a6 = u[a3 ? "AffirmancePanel#消耗一个闭关令符" : "AffirmancePanel#确认领取单倍闭关收益"];
    (Y(this.tip, X(W(a6, [V.ORANGE, V.GREEN]), V.WHITE), void 0, !0),
      (this.tip1.textContent =
        u[a3 ? "AffirmancePanel#双倍收益如下" : "AffirmancePanel#单倍收益如下"]),
      (this.ok.textContent = u[a3 ? "AffirmancePanel#领取双倍" : "AffirmancePanel#领取单倍"]),
      (this.exp.textContent = String(a4)),
      (this.zhenqi.textContent = String(a5)),
      this.paintCharm(),
      this.watch(),
      this.visible && a1(this.win.root),
      this.win.open());
  }
  ["watch"]() {
    let a3 = this.cx.bag ? this.cx.bag() : null;
    this.watching ||
      !a3 ||
      !a3.onChange ||
      ((this.watching = !0),
      a3.onChange((a4) => {
        (a4 === "bag" || a4 === "defs") && this.visible && this.paintCharm();
      }));
  }
  ["paintCharm"]() {
    let { count: a3, def: a4 } = z(this.cx);
    (this.slot.set({ id: m, name: a4 ? a4.name : "", icon: a4 ? a4.icon : 0 }),
      this.slot.root.classList.toggle("mr-gray", a3 === 0));
  }
  ["confirm"]() {
    let a3 = this.double;
    if ((this.close(), a3 && z(this.cx).count === 0)) {
      a0({
        root: this.cx.ui,
        cls: "mr-alert",
        title: u["Biguan_BiguanMediator#闭关收益领取"],
        text: u["Biguan_BiguanMediator#您的背包中没有闭关令符"].replace("Khômg", "Không"),
      });
      return;
    }
    this.claim(a3 ? l.ClaimDouble : l.Claim);
  }
  ["close"]() {
    this.win.close();
  }
};
export { m as a, _ as b };
