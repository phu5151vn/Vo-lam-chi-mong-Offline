import { l as f } from "./chunk-YG7ZKKRG.js";
import {
  a as h,
  b as i,
  c as k,
  d as m,
  e as p,
  f as q,
  g as s,
  h as t,
  i as u,
  j as x,
  k as y,
  l as D,
  m as L,
  n as S,
  o as T,
  p as Z,
  q as a0,
  r as a1,
  s as a2,
  u as a3,
} from "./chunk-6WZAXON5.js";
var O = "#ff9912",
  V = "#1e90ff",
  g = "#00ff00",
  J = "#9933fa",
  C = "#ffffff",
  A = "#ffff00",
  nt = "#ff0000",
  E = "#fbf992",
  U = Object.freeze({
    3011: "TwitchGift_MsgReceivedProxy#经验金松果",
    3012: "TwitchGift_MsgReceivedProxy#真气金松果",
    3013: "TwitchGift_MsgReceivedProxy#秘籍金松果",
    3014: "TwitchGift_MsgReceivedProxy#宝石金松果",
    3015: "TwitchGift_MsgReceivedProxy#十星紫装金松果",
  }),
  P = Object.freeze({
    3100: {
      name: "#蓝榛子",
      color: V,
      stars: "#3-5星紫装",
      more: "SquirrelGiftPanel#兑换信息2",
      markX: 278,
    },
    3200: {
      name: "#绿榛子",
      color: g,
      stars: "#3-7星紫装",
      more: "SquirrelGiftPanel#兑换信息3",
      markX: 303,
    },
    3300: {
      name: "#紫榛子",
      color: J,
      stars: "#3-10星紫装",
      more: "SquirrelGiftPanel#兑换信息4",
      markX: 328,
    },
  }),
  o = (a4, a5) => "<font color='" + a4 + "\x27>" + a5 + "</font>",
  ht = ["#准备好榛子", "点显示宝贝按钮", "开始兑换", "停住礼品", "领取礼品"].join("→"),
  ot = [
    ["100   ", "#经验金榛子", "#内含16颗修为丹，其中八颗为：神武修为丹"],
    ["300   ", "#真气金榛子", "#内含16颗真气丹，其中八颗为：神武真气丹"],
    ["600   ", "#秘籍金榛子", "#内含16本完整秘籍，所有极品秘籍均可出现"],
    ["1000  ", "#宝石金榛子", "#内含16颗宝石，所有品级宝石均会出现多颗"],
    ["1500  ", "#满星金榛子", "#内含16件满星装备，其中至少4件满星武器"],
  ],
  at = [
    [89, 100, "#经验金榛子", "#内含16颗修为丹，其中八颗为：神武修为丹"],
    [108, 300, "#真气金榛子", "#内含16颗真气丹，其中八颗为：神武真气丹"],
    [150, 600, "#秘籍金榛子", "#内含16本完整秘籍，所有极品秘籍均可出现"],
    [209, 1000, "#宝石金榛子", "#内含16颗宝石，所有品级宝石均会出现多颗"],
    [277, 1500, "#10星紫装金榛子", "#内含16件10星紫装，其中至少4件10星紫武器"],
  ];
function Y(a4, a5) {
  let a6 = 0;
  if (a4 && a4.store && a4.store.slots) {
    for (let [a7, a8] of a4.store.slots) a7 >= 100 && a8 && a8.id === a5 && (a6 += a8.count);
  }
  return a6;
}
var F = class {
    constructor(a4, a5, a6) {
      ((this.ctx = a4), (this.env = a6), (this.gold = a5.gold || 0));
      let a7 = a6.t;
      this.win = new a3(a4.ui, {
        title: a7("#寻宝"),
        width: 392,
        height: 363,
        className: this.gold ? "tg-gold" : "tg-squirrel",
        onClose: () => this.onClose(),
      });
      let a8 = this.win.canvas;
      (a8.append(D(m(k("div", "tg-abs"), 10, 2), "squirrelBg")),
        (this.guo = m(
          k("div", "tg-abs tg-text tg-lead6" + (this.gold ? " tg-center tg-yellow" : "")),
          15,
          7,
          365,
          50,
        )));
      let a9 = m(
        k("div", "tg-abs tg-text tg-lead6" + (this.gold ? " tg-center" : "")),
        15,
        52,
        365,
        50,
      );
      (this.gold
        ? (u(
            this.guo,
            o(A, a7("#您打开的是【金榛子】兑奖界面") + "<br>") +
              o(A, a7("#该榛子内含：16颗修为丹，其中八颗为：神武修为丹")),
          ),
          u(
            a9,
            o(g, a7("#请点显示宝贝按钮开始兑奖，出现奖品后点“停”选中奖品") + "。<br>") +
              o(g, a7("#最后领取奖品到包裹中（请在兑奖前至少留出一个背包空格）")),
          ))
        : u(a9, o(g, a7("#寻宝流程") + "：<br>") + o(g, a7(ht))),
        (this.steps = a9),
        a8.append(this.guo, a9),
        (this.autoTake = !1),
        (this.autoStart = !1),
        (this.check1 = a0((ad) => {
          this.autoTake = ad;
        })),
        (this.check2 = a0((ad) => {
          this.autoStart = ad;
        })),
        m(this.check1.node, 22, 295),
        m(this.check2.node, 173, 295));
      let aa = m(k("div", "tg-abs tg-text tg-green", a7("#兑换后自动领走宝物")), 44, 297),
        ab = m(k("div", "tg-abs tg-text tg-green", a7("#领宝后自动开始下轮兑换")), 195, 297);
      a8.append(this.check1.node, aa, this.check2.node, ab);
      for (let ad of [this.check1.node, this.check2.node, aa, ab]) q(ad, !!this.gold);
      (a8.append(D(m(k("div", "tg-abs tg-squirrel-img"), 253, 103), "squirrel", { fit: !1 })),
        this.gold ||
          ((this.friendBtn = m(
            x("tg-abs tg-second", a7("#友好度"), h.second, () => a6.openFriend()),
            183,
            256,
          )),
          a8.append(this.friendBtn)),
        (this.showBtn = m(
          x("tg-abs tg-second", a7("#显示宝贝"), h.second, () => a6.send.open(this.giftType)),
          277,
          236,
        )),
        (this.startBtn = m(
          x("tg-abs tg-second", a7("#开始"), h.second, () => this.startSpin()),
          277,
          236,
        )),
        (this.stopBtn = m(
          x("tg-abs tg-second", a7("#停"), h.second, () => this.stopSpin()),
          277,
          236,
        )),
        (this.takeBtn = m(
          x("tg-abs tg-second", a7("#领宝"), h.second, () => this.take()),
          277,
          236,
        )));
      let ac = (ae) => "<font color='" + C + "\x27>" + ae + "</font>";
      if (
        (S(a4.ui, this.showBtn, ac(a7("#点击显示宝贝按钮后开始使用榛子兑换奖品"))),
        S(a4.ui, this.startBtn, ac(a7("#点击开始按钮后，将进入宝贝筛选流程"))),
        S(
          a4.ui,
          this.stopBtn,
          ac(a7(this.gold ? "GoldSquirrelGiftPanel#点击停按钮" : "SquirrelGiftPanel#点击停按钮")),
        ),
        S(a4.ui, this.takeBtn, ac(a7("#将奖品领取到您的包裹中，从而获得奖品"))),
        a8.append(this.showBtn, this.startBtn, this.stopBtn, this.takeBtn),
        (this.slots = m(k("div", "tg-abs"), 1, 4)),
        a8.append(this.slots),
        (this.pineBtns = {}),
        !this.gold)
      ) {
        let ae = [
          [3100, h.pineBlue, 280, "#用【蓝榛子】跟寻宝鼠兑奖"],
          [3200, h.pineGreen, 305, "#用【绿榛子】跟寻宝鼠兑奖"],
          [3300, h.pinePurple, 330, "#用【紫榛子】跟寻宝鼠兑奖"],
        ];
        for (let [af, ag, ah, ai] of ae) {
          let aj = m(
            y("tg-abs tg-pine", ag, a7(P[af].name), () => this.pick(af)),
            ah,
            198,
          );
          (S(a4.ui, aj, o(P[af].color, a7(ai))), (this.pineBtns[af] = aj), a8.append(aj));
        }
        ((this.mark = m(k("div", "tg-abs tg-pine-mark hidden"), 278, 198)), a8.append(this.mark));
      }
      ((this.shovelHost = m(k("div", "tg-abs"), 193, 138)),
        a8.append(this.shovelHost),
        (this.dig = new a2("hidden", i.dig)),
        m(this.dig.node, 192 - i.dig.w / 2, 210 - i.dig.h / 2),
        a8.append(this.dig.node),
        (this.giftType = this.gold || 0),
        (this.faces = []),
        (this.awards = []),
        (this.prize = null),
        (this.result = 0),
        (this.turns = 0),
        (this.lit = 0),
        (this.last = 0),
        (this.stopping = !1),
        (this.timer = 0),
        (this.wait = 0),
        (this.sent = !1),
        (this.nhanTimer = 0),
        this.setLingjiang());
    }
    get ["visible"]() {
      return this.win.visible;
    }
    ["face"](a4) {
      let a5 = this.env.items,
        a6 = a5() ? a5().def(a4.id) : void 0,
        a7 = T(a6, { count: a4.count, quality: a4.quality, hot: a4.hot });
      return (Z(a7, a5, a4.id, () => (a5() && a6 ? a5().describe(f(a4, a6)) : null)), a7);
    }
    ["stopTimers"]() {
      ((this.sent = !1),
        this.nhanTimer && (clearTimeout(this.nhanTimer), (this.nhanTimer = 0)),
        this.timer && (clearTimeout(this.timer), (this.timer = 0)),
        this.wait && (clearTimeout(this.wait), (this.wait = 0)));
    }
    ["clearSlots"]() {
      (this.stopTimers(),
        (this.slots.textContent = ""),
        (this.faces = []),
        (this.prize = null),
        this.dig.hide());
    }
    ["buttons"](a4, a5, a6, a7) {
      (s(this.startBtn, a4), s(this.takeBtn, a5), s(this.showBtn, a6), s(this.stopBtn, a7));
    }
    ["pineEnabled"](a4) {
      for (let a5 of Object.keys(this.pineBtns)) s(this.pineBtns[a5], a4);
    }
    ["setLingjiang"]() {
      (this.clearSlots(),
        (this.awards = []),
        s(this.startBtn, !1),
        q(this.startBtn, !0),
        q(this.showBtn, !1),
        s(this.showBtn, !0),
        q(this.stopBtn, !0),
        s(this.stopBtn, !1),
        s(this.takeBtn, !1),
        q(this.takeBtn, !0),
        this.pineEnabled(!0));
    }
    ["refreshShovel"]() {
      let a4 = this.env.items(),
        a5 = this.giftType,
        a6 = this.drawShovel();
      this.turns = 0;
      let a7 = this.env.t,
        a8 = P[a5];
      (!this.gold &&
        a8 &&
        (m(this.mark, a8.markX, 198),
        q(this.mark, a6 === 0),
        u(
          this.guo,
          "<font color='" +
            O +
            "\x27>" +
            a7("#送寻宝鼠一个") +
            o(a8.color, "【" + a7(a8.name) + "】") +
            "，" +
            a7("#有几率换到") +
            "：<br></font>" +
            o(J, a7(a8.stars)) +
            o(C, "，" + a7(a8.more)),
        )),
        this.pineEnabled(!0),
        a6 === 0
          ? (s(this.showBtn, !1), this.pineBtns[a5] && s(this.pineBtns[a5], !1))
          : s(this.showBtn, !0));
    }
    ["drawShovel"]() {
      let a4 = this.env.items(),
        a5 = this.giftType,
        a6 = Y(a4, a5),
        a7 = a4 ? a4.def(a5) : void 0;
      this.shovelHost.textContent = "";
      let a8 = T(a7, { count: a6 });
      return (
        a8.classList.toggle("tg-gray", a6 === 0),
        m(a8, 0, 0),
        a4 &&
          a7 &&
          Z(a8, this.env.items, a5, () =>
            a4.describe(
              f({ id: a5, pos: 0, quality: 1, count: a6, hot: !1, stars: 0, opts: [] }, a7),
            ),
          ),
        this.shovelHost.append(a8),
        a6
      );
    }
    ["onDefs"]() {
      let a4 = this.env.items();
      this.visible &&
        this.giftType &&
        a4 &&
        a4.def(this.giftType) &&
        !this.shovelHost.querySelector(".has-icon") &&
        this.drawShovel();
    }
    ["open"](a4) {
      if ((this.win.open(), this.setLingjiang(), this.gold))
        ((this.giftType = this.gold), u(this.guo, this.env.t(U[this.gold])));
      else {
        if (P[a4]) this.giftType = a4;
        else {
          let a5 = this.env.items();
          this.giftType = [3300, 3200, 3100].find((a6) => Y(a5, a6) > 0) || 3300;
        }
      }
      (this.refreshShovel(),
        this.gold || this.env.send.friend(),
        this.autoStart && this.env.send.open(this.giftType));
    }
    ["pick"](a4) {
      ((this.giftType = a4), this.refreshShovel(), this.env.send.friend());
    }
    ["setItems"](a4) {
      this.visible &&
        (this.refreshShovel(),
        (this.giftType = a4.box),
        this.clearSlots(),
        this.pineEnabled(!1),
        (this.awards = a4.awards),
        (this.result = a4.result),
        a4.awards.forEach((a5, a6) => {
          let a7 = this.face(a5);
          (this.slots.append(m(a7, 20 + (a6 % 4) * 38, 110 + Math.floor(a6 / 4) * 38)),
            this.faces.push(a7));
        }),
        q(this.showBtn, !0),
        q(this.startBtn, !1),
        this.gold && u(this.guo, this.env.t(U[this.gold])),
        this.autoStart || a4.resume ? this.startSpin() : this.buttons(!0, !1, !1, !1));
    }
    ["setLost"](a4) {
      this.visible &&
        ((this.giftType = a4.box),
        this.clearSlots(),
        (this.awards = []),
        (this.prize = a4.hit),
        this.slots.append(m(this.face(a4.hit), 192, 210)),
        this.pineEnabled(!1),
        q(this.showBtn, !0),
        s(this.startBtn, !1),
        q(this.startBtn, !0),
        s(this.stopBtn, !1),
        q(this.takeBtn, !1),
        this.buttons(!1, !0, !1, !1),
        this.gold && u(this.guo, this.env.t(U[this.gold])),
        this.autoStart && this.env.send.open(a4.box),
        this.onResult());
    }
    ["startSpin"]() {
      this.faces.length !== 0 &&
        (s(this.startBtn, !1),
        q(this.startBtn, !0),
        q(this.stopBtn, !1),
        this.buttons(!1, !1, !1, !0),
        (this.win.root.dataset.giuKhiDi = "1"),
        (this.stopping = !1),
        this.stopTimers(),
        (this.timer = setTimeout(() => this.turn(), 350)));
    }
    ["stopSpin"]() {
      (s(this.takeBtn, !0), q(this.takeBtn, !1), (this.stopping = !0));
    }
    ["turn"]() {
      ((this.timer = 0), this.turns++);
      let a4 = this.faces.length;
      if (a4 > 0) {
        this.faces[this.lit] && this.faces[this.lit].select(!1);
        let a5 = Math.floor(Math.random() * a4);
        for (; a4 > 1 && a5 === this.last;) a5 = Math.floor(Math.random() * a4);
        ((this.lit = a5), (this.last = a5), this.faces[a5].select(!0));
      }
      if (this.stopping) {
        this.showResult();
        return;
      }
      if (this.autoTake && this.turns > 10) {
        (s(this.stopBtn, !1),
          s(this.takeBtn, !0),
          q(this.takeBtn, !1),
          (this.timer = setTimeout(() => {
            ((this.timer = 0), this.showResult());
          }, 45)));
        return;
      }
      this.timer = setTimeout(() => this.turn(), 45);
    }
    ["showResult"]() {
      if (this.faces.length === 0) return;
      let a4 = this.awards[this.result - 1];
      (s(this.stopBtn, !1),
        this.faces[this.lit] && this.faces[this.lit].select(!1),
        this.faces[this.result - 1] && this.faces[this.result - 1].select(!0),
        a4 && ((this.prize = a4), this.slots.append(m(this.face(a4), 192, 210))),
        this.dig.play(() => this.dig.hide()),
        !this.gold && this.autoTake
          ? (this.wait = setTimeout(() => {
              ((this.wait = 0), this.onResult());
            }, 1000))
          : this.onResult());
    }
    ["onResult"]() {
      (this.buttons(!1, !this.sent, !1, !1), this.autoTake && this.take());
    }
    ["take"]() {
      !this.visible ||
        this.takeBtn.disabled ||
        ((this.sent = !0),
        this.env.send.receive(this.giftType),
        s(this.takeBtn, !1),
        clearTimeout(this.nhanTimer),
        (this.nhanTimer = setTimeout(() => {
          ((this.nhanTimer = 0), this.sent && this.visible && s(this.takeBtn, !0));
        }, p)),
        this.gold || this.env.send.friend());
    }
    ["onNext"](a4) {
      ((this.giftType = a4),
        this.visible &&
          (this.sent && this.setLingjiang(),
          this.refreshShovel(),
          this.autoStart && this.env.send.open(this.giftType)));
    }
    ["clear"]() {
      (s(this.startBtn, !1),
        s(this.takeBtn, !1),
        q(this.takeBtn, !0),
        this.stopTimers(),
        (this.faces = []),
        (this.awards = []));
    }
    ["onClose"]() {
      (delete this.win.root.dataset.giuKhiDi,
        this.stopTimers(),
        this.dig.hide(),
        (this.autoTake = !1),
        (this.autoStart = !1),
        this.check1.set(!1),
        this.check2.set(!1));
      let a4 = this.env.items();
      (a4 && a4.tooltip && a4.tooltip.hide(), this.env.send.check());
    }
  },
  Q = class {
    constructor(a4, a5) {
      this.env = a5;
      let a6 = a5.t;
      this.win = new a3(a4.ui, {
        title: a6("#寻宝鼠友好度"),
        width: 392,
        height: 363,
        className: "tg-friend",
      });
      let a7 = this.win.canvas,
        a8 = [
          ["#蓝榛子", 1, 20, "pineBlue"],
          ["#绿榛子", 2, 143, "pineGreen"],
          ["#紫榛子", 3, 268, "pinePurple"],
        ];
      for (let [ad, ae, af, ag] of a8) {
        let ah = m(k("div", "tg-abs tg-text tg-lead16"), af, 10);
        (u(
          ah,
          o(E, "            【" + a6(ad) + "】") + "<br>" + o(O, a6("#每颗增加友好度") + "：" + ae),
        ),
          a7.append(ah, D(m(k("div", "tg-abs"), af + 20, 10), ag)));
      }
      a7.append(L(m(k("div", "tg-abs"), 10, 60, 373, 190), h.box, { mode: "slice" }));
      let a9 = ot,
        aa = m(k("div", "tg-abs tg-text tg-lead8"), 16, 65);
      (u(
        aa,
        o(g, a6("#当与寻宝鼠友好度达到对应数值时，她会送您对应的金榛子") + "：") +
          "<br>" +
          o(E, "      " + a6("#幸运值") + "\t                       " + a6("#对应奖励") + "\x09") +
          "<br>" +
          a9.map(([ai, aj, ak]) => o(C, ai + a6(aj) + "     " + a6(ak)) + "<br>").join("") +
          o(g, a6("#当友好度达到1500时，可以领取总计：五颗不同的金榛子")) +
          "<br>",
      ),
        a7.append(aa));
      let ab = m(k("div", "tg-abs tg-text tg-lead8"), -50, 255);
      (u(ab, o(O, a6("#注意：友好度将在每晚24点固定清零，重新计数，请及时领走奖励"))),
        (this.points = m(k("div", "tg-abs tg-text tg-lead6"), 16, 255, 300, 50)),
        u(this.points, o(E, a6("#当前友好度") + "：       XX/1500")),
        a7.append(ab, this.points),
        a7.append(D(m(k("div", "tg-abs tg-friend-bar"), 75, 275), "barBg", { fit: !1 })),
        (this.bar = a1("barGreen", 205, 5)),
        a7.append(m(this.bar.node, 82, 278)),
        this.bar.set(0, 1500));
      let ac = at;
      for (let [ai, aj, ak, al] of ac) {
        let am = D(m(k("div", "tg-abs tg-friend-gold"), ai, 270), "pineGold");
        (S(
          a4.ui,
          am,
          o(O, "【" + a6(ak) + "】") +
            "<br>" +
            o(g, t(a6("SquirrelGiftYouhaoduPanel#与寻宝鼠的友好度"), [aj])) +
            "<br>" +
            o(nt, a6(al)) +
            "<br>" +
            o(V, "【" + a6("#双击金榛子可以打开兑奖界面") + "】") +
            "<br>",
          { dx: 15, dy: 25 },
        ),
          a7.append(am));
      }
      ((this.counts = m(k("div", "tg-abs tg-text tg-lead6"), 16, 295, 300, 50)),
        u(this.counts, o(E, a6("#可领数量") + "：     XX    XX    XX    XX    XX")),
        a7.append(this.counts),
        (this.claimBtn = m(
          x("tg-abs tg-second", a6("#领取金榛子"), h.second, () => a5.send.claim()),
          300,
          290,
        )),
        a7.append(this.claimBtn),
        (this.state = { points: 0, awards: [] }));
    }
    get ["visible"]() {
      return this.win.visible;
    }
    ["set"](a4, a5) {
      let a6 = this.env.t,
        a7 = (a8) => (a5[a8] === void 0 ? 0 : a5[a8]);
      ((this.state = { points: a4, awards: a5 }),
        u(this.points, o(g, a6("#当前友好度") + "：       " + a4 + "/1500")),
        this.bar.set(a4 % 1501, 1500),
        u(
          this.counts,
          o(
            g,
            a6("#可领数量") +
              "      " +
              a7(0) +
              "     " +
              a7(1) +
              "           " +
              a7(2) +
              "                 " +
              a7(3) +
              "                      " +
              a7(4),
          ),
        ));
    }
  };
export { ht as a, ot as b, at as c, Y as d, F as e, Q as f };
