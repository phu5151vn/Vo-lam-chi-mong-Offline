import { i as h, m as i } from "./chunk-XFIO246W.js";
import { E as l, a as n } from "./chunk-RPVXSAR3.js";
import { a as o } from "./chunk-AKQ5CMMW.js";
import {
  b as r,
  c as t,
  d as u,
  e as F,
  f as U,
  g as Z,
  h as a0,
  i as a1,
  k as a2,
  l as a3,
  m as a4,
  n as a5,
  p as a6,
  r as a7,
} from "./chunk-WK56O7VB.js";
import { a, c as a8, d as a9, e as aa, f as ab } from "./chunk-6FNWBOG3.js";
import { l as ac } from "./chunk-KSZHFDRR.js";
import { f as ad } from "./chunk-QFW2SN56.js";
import { x as ae } from "./chunk-DUIZS5LM.js";
var q = 400,
  _ = 1000,
  y = 395,
  T = 112,
  K = () =>
    typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches,
  Y = 1000,
  E = class {
    constructor(af) {
      ((this.opts = af),
        (this.auto = !1),
        (this.busy = !1),
        (this.timer = 0),
        (this.busyTimer = 0),
        (this.root = u(t("div", "mr-drawer hidden"), af.left ?? 0, af.top ?? 261, y, T)),
        this.root.append(a1("backGroud", 0, 0, y, T), a1("canvas1", 0, 0, y, T)),
        (this.anim = null),
        (this.closing = !1),
        (this.itemName = F(60, 5, "mr-c-orange")),
        (this.fee = F(140, 5, "mr-drawer-fee hidden", "", 232)),
        (this.slot = a7()),
        u(this.slot.root, 15, 28));
      let ag = u(t("div", "mr-drawer-zhufu"), 62, 21);
      (ag.appendChild(t("span", "t-label mr-c-orange", af.labels.zhufu)),
        (this.bar = a4("ui.kungfu.exp.bg", 120, 110, 4, 3)),
        ag.appendChild(this.bar.root),
        (this.tip = F(60, 41, "mr-c-red mr-drawer-tip", "", 251)),
        (this.need = u(t("div", "mr-drawer-need t-label mr-c-white"), 62, 90)));
      let ah = af.skin || "secondButton";
      ((this.startBtn = u(
        a2(ah, af.labels.start, () => this.start(!1)),
        313,
        24,
        64,
      )),
        (this.autoBtn = u(
          a2(ah, af.labels.auto, () => this.toggleAuto()),
          313,
          50,
          64,
        )));
      let ai = u(
        a3({ skin: "closeButton" }, "Đóng", () =>
          af.closeAsk ? af.closeAsk(() => this.close()) : this.close(),
        ),
        y - 19 - 2,
        2,
        19,
        18,
      );
      (this.root.append(
        this.itemName,
        this.fee,
        this.slot.root,
        ag,
        this.tip,
        this.need,
        this.startBtn,
        this.autoBtn,
        ai,
      ),
        af.labels.check &&
          ((this.check = u(
            a5(!1, (aj) => {
              (this.stopAuto(), af.onCheck && af.onCheck(aj));
            }),
            196,
            5,
          )),
          (this.checkLabel = F(217, 4, "mr-c-yellow", af.labels.check)),
          this.root.append(this.check, this.checkLabel)));
    }
    get ["visible"]() {
      return !this.root.classList.contains("hidden") && !this.closing;
    }
    ["canSlide"]() {
      return !K() && !!(this.root.offsetParent && this.root.animate);
    }
    ["makeSlide"]() {
      let af = this.root,
        ag = af.closest(".cp-window") || af.parentNode,
        ah = 0;
      for (let am = af; am && am !== ag; am = am.offsetParent) ah += am.offsetTop;
      let ai = 4,
        aj = Math.max(0, ag.offsetHeight - ah) + ai,
        ak = Math.max(0, T - ag.offsetHeight + ai + ah),
        al = af.animate(
          [
            { translate: "0px " + aj + "px", clipPath: "inset(0 0 " + (ak + aj) + "px 0)" },
            { translate: "0px 0px", clipPath: "inset(0 0 " + ak + "px 0)" },
          ],
          { duration: _, easing: "ease-in-out", fill: "both" },
        );
      return (
        (al.onfinish = () => {
          this.anim === al &&
            ((this.anim = null),
            al.cancel(),
            this.closing &&
              ((this.closing = !1), this.root.classList.remove("is-closing"), a6(this.root, !0)));
        }),
        (this.anim = al),
        al
      );
    }
    ["open"]() {
      this.setBusy(!1);
      let af = this.root.classList.contains("hidden");
      ((this.closing = !1),
        this.root.classList.remove("is-closing"),
        a6(this.root, !1),
        this.anim
          ? ((this.anim.playbackRate = 1), this.anim.play())
          : af && this.canSlide() && this.makeSlide());
    }
    ["close"]() {
      if (
        (this.askBox && this.askBox.isOpen && this.askBox.close(),
        (this.askBox = null),
        this.stopAuto(),
        this.setBusy(!1),
        this.stopAuto(),
        this.closing || this.root.classList.contains("hidden"))
      )
        return;
      if (!this.canSlide()) {
        (this.cancelSlide(), a6(this.root, !0));
        return;
      }
      ((this.closing = !0), this.root.classList.add("is-closing"));
      let af = this.anim;
      (af || ((af = this.makeSlide()), af.pause(), (af.currentTime = _)),
        (af.playbackRate = -1),
        af.play());
    }
    ["cancelSlide"]() {
      if (this.anim) {
        let af = this.anim;
        ((this.anim = null), af.cancel());
      }
      ((this.closing = !1), this.root.classList.remove("is-closing"));
    }
    ["setChecked"](af) {
      this.check &&
        ((this.check.dataset.on = af ? "1" : "0"),
        this.check.classList.toggle("is-on", af),
        this.check.setAttribute("aria-checked", af ? "true" : "false"));
    }
    ["showCheck"](af) {
      this.check && (a6(this.check, !af), a6(this.checkLabel, !af));
    }
    ["setItem"](af, ag) {
      ((this.itemName.textContent = ag || (af ? af.name : "")), this.slot.set(af));
    }
    ["setZhufu"](af, ag) {
      this.bar.set(af, ag);
    }
    ["setTip"](af) {
      U(this.tip, af);
    }
    ["setNeed"](af) {
      let ag = [[], []],
        ah = 0;
      for (let [ai, aj] of af)
        String(ai)
          .split("\x0a")
          .forEach((ak, al) => {
            ((ah = Math.min(1, ah + (al > 0 ? 1 : 0))), ak !== "" && ag[ah].push([ak, aj]));
          });
      this.need.replaceChildren();
      for (let ak of ag) {
        let al = t("span", "mr-drawer-need-cell");
        (U(al, ak), this.need.appendChild(al));
      }
    }
    ["setFee"](af) {
      (U(this.fee, af), a6(this.fee, af.length === 0));
    }
    ["setBusy"](af) {
      ((this.busy = af),
        (this.startBtn.disabled = af || this.auto),
        clearTimeout(this.busyTimer),
        (this.busyTimer = af ? setTimeout(() => this.afterResult(!0), Y) : 0));
    }
    ["setEnabled"](af) {
      ((this.enabled = af),
        (this.startBtn.disabled = !af || this.busy || this.auto),
        (this.autoBtn.disabled = !af),
        af || this.stopAuto());
    }
    ["start"](af) {
      if (!this.closing) {
        if (!af) {
          this.auto || this.opts.onStart();
          return;
        }
        this.busy || (this.setBusy(!0), this.opts.onStart() === !1 && this.afterResult(!0));
      }
    }
    ["say"](af) {
      this.opts.notify && af && this.opts.notify(0, af);
    }
    ["toggleAuto"]() {
      if (this.auto) {
        (this.stopAuto(),
          this.opts.sayOnStop || this.say(this.opts.autoText && this.opts.autoText.stop));
        return;
      }
      if (!(this.opts.beforeAuto && !this.opts.beforeAuto())) {
        if (this.opts.askAuto) {
          this.askBox = this.opts.askAuto(() => {
            !this.auto && this.visible && this.enabled !== !1 && this.beginAuto();
          });
          return;
        }
        this.beginAuto();
      }
    }
    ["beginAuto"]() {
      (this.say(this.opts.autoText && this.opts.autoText.start),
        (this.auto = !0),
        (this.autoBtn.textContent = this.opts.labels.stop),
        (this.startBtn.disabled = !0),
        this.start(!0));
    }
    ["stopAuto"]() {
      (clearTimeout(this.timer),
        (this.timer = 0),
        this.auto &&
          ((this.auto = !1),
          (this.autoBtn.textContent = this.opts.labels.auto),
          this.opts.sayOnStop && this.say(this.opts.autoText && this.opts.autoText.stop)),
        (this.startBtn.disabled = this.busy || this.enabled === !1));
    }
    ["afterResult"](af) {
      if ((this.setBusy(!1), clearTimeout(this.timer), !!this.auto)) {
        if (!af || !this.visible) {
          this.stopAuto();
          return;
        }
        this.timer = setTimeout(() => {
          this.auto && this.visible && this.start(!0);
        }, q);
      }
    }
  },
  z = [115, 35, 100, 28, 110, 63, 115, 33, 65, 76],
  Q = [305, 270, 225, 195, 165, 135, 102, 78, 46, 2],
  p = (af, ag) => "<font color='" + af + "\x27>" + ag + "</font>",
  P = (af) => String(af).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
function V(af, ag, ah) {
  let ai = [];
  return (
    af && af.feeZhenqi > 0 && ai.push(["Chân khí", P(af.feeZhenqi), ag < af.feeZhenqi]),
    af && af.feeCopper > 0 && ai.push(["Đồng", P(af.feeCopper), ah < af.feeCopper]),
    ai
  );
}
function X() {
  let af = n["JingJieshuoming#朝廷积弱铁骑犯境大侠郭靖为救百姓于水火邀天下英雄于少林寺商讨"]
    .normalize("NFC")
    .replace(/Tàng Kinh (Bí|Mật) Quyển/g, "Tàng Kinh Quyển");
  return "<textformat leading='3'>" + a9(a8(af, [a.ORANGE, a.WHITE])) + "</textformat>";
}
var J = class {
  constructor(af) {
    ((this.cx = af),
      (this.cfg = null),
      (this.st = null),
      (this.view = 0),
      (this.levelBtns = []),
      (this.helpWin = null));
    let ag = (this.root = t("div", "mr-page mr-jingjie hidden"));
    (ag.append(
      a1("box_transparence", 0, 0, 184, 365),
      a1("box_transparence", 183, 0, 221, 365),
      Z("ui.char.jingjie.bg1", 1, 2),
      Z("ui.char.jingjie.bg2", 184, 2),
    ),
      (this.btns = u(t("div", "mr-layer"), 0, 0)),
      (this.picture = a0(ae("/res/ui/jingjie/1.png"), 205, 10)),
      (this.helpBtn = u(
        a2("smallButton", n["境界说明"], () => this.openHelp()),
        105,
        8,
      )),
      (this.actBtn = u(
        a2("smallButton", n["开始领悟"], () => this.openDrawer()),
        310,
        222,
      )),
      (this.actBtn.dataset.ct = "jingjie.dotpha"),
      (this.attrMain = F(205, 280, "")),
      (this.attrSkill = F(300, 280, "")),
      (this.weilie = F(228, 7, "mr-c-red", n["境界-位列仙班已激活"], 170)),
      ac(this.weilie, () =>
        r(
          "<textformat leading='6'>" +
            p(
              a.WHITE,
              n["境界-位列仙班已激活"] +
                "<br>" +
                l.weilieGain +
                "<br>" +
                n[
                  "境界-位列仙班特技:10%的几率触发无敌状态效果3秒；人物防御属性提升20%、生命属性提升50%"
                ],
            ) +
            "</textformat>",
          a.WHITE,
        ),
      ),
      ag.append(
        this.btns,
        this.picture,
        this.helpBtn,
        this.actBtn,
        F(205, 260, "mr-c-green", n["本境界获得属性提升："]),
        this.attrMain,
        this.attrSkill,
        this.weilie,
      ),
      (this.drawer = new E({
        labels: {
          zhufu: n["突破祝福值："],
          start: n["开始突破"],
          auto: n["自动突破"],
          stop: n["停止突破"],
        },
        onStart: () => af.send.jingjie(i.Upgrade, this.st ? this.st.level + 1 : 1),
        notify: (ai, aj) => af.notify(ai, aj),
        autoText: { start: n["已开始自动领悟！"], stop: n["已停止自动领悟！"] },
        sayOnStop: !0,
        askAuto: (ai) => this.askAuto(ai),
        closeAsk: (ai) => this.askClose(ai),
      })),
      this.drawer.setTip([[l.zhufuTip, "mr-c-red"]]),
      ag.appendChild(this.drawer.root));
    let ah = af.bag ? af.bag() : null;
    ah &&
      ah.onChange &&
      ah.onChange((ai) => {
        ai === "bag" && this.drawer.visible && this.renderDrawer();
      });
  }
  ["setConfig"](af) {
    ((this.cfg = af), this.render());
  }
  ["setState"](af) {
    let ag = this.st && af.level !== this.st.level;
    ((this.st = af), ag && (this.view = 0), this.render());
  }
  ["onResult"](af) {
    af.act === i.Upgrade &&
      (this.drawer.afterResult(af.status === h.Fail),
      af.status === h.OK && (this.drawer.close(), this.render()));
  }
  ["closePanels"]() {
    (this.drawer.close(), this.helpWin && this.helpWin.close());
  }
  ["viewLevel"]() {
    if (this.view) return this.view;
    let af = this.cfg ? this.cfg.top : 10;
    return Math.min((this.st ? this.st.level : 0) + 1, af);
  }
  ["setView"](af) {
    this.cx.readOnly || ((this.view = af), this.drawer.close(), this.render());
  }
  ["openDrawer"]() {
    this.actBtn.disabled ||
      this.drawer.visible ||
      (this.drawer.open(), this.renderDrawer(), this.render());
  }
  ["askAuto"](af) {
    return ad({
      root: this.cx.ui,
      cls: "mr-alert mr-jj-auto",
      text: ab(
        t("div"),
        aa(
          a8(n["Dugujiujian_LingwuPanelMediator#您希望自动使用背包中的领悟道具领悟本阶招式1"], [
            a.RED,
            a.GREEN,
          ]),
        ),
        void 0,
        !0,
      ),
      buttons: [{ label: n["开始自动领悟"], run: af }, { label: n["取消"] }],
    });
  }
  ["askClose"](af) {
    let ag = () => {
        (af(), this.render());
      },
      ah = this.st ? this.st.zhufu : 0;
    if (ah <= 0) {
      ag();
      return;
    }
    let ai =
      a8(n["JingJieTuPoCanvas#境界突破祝福值重要提示境界突破失败将会增加一定幅度的祝福值祝"], [
        a.RED,
        a.GREEN,
        a.GREEN,
        a.RED,
        ah,
      ]).replace(/<s*$/, "") + "</textformat>";
    ad({
      root: this.cx.ui,
      cls: "mr-alert mr-jj-close",
      text: ab(t("div"), aa(ai), void 0, !0),
      buttons: [{ label: n["关闭面板"], run: ag }, { label: n["继续提升"] }],
    });
  }
  ["openHelp"]() {
    if (!this.helpWin) {
      let af = (this.helpWin = o(this.cx.ui, {
          kind: "panel_btn",
          title: n["境界说明"],
          w: 530,
          h: 257,
          className: "mr-jj-help",
        })),
        ag = F(20, 15, "");
      (ab(ag, aa(X())),
        af.body.append(
          ag,
          u(
            a2("secondButton", n["关闭"], () => af.close()),
            227,
            189,
          ),
        ));
    }
    this.helpWin.open();
  }
  ["levelTip"](af) {
    let ag = this.cfg && this.cfg.levels[af],
      ah = this.st;
    if (!ag || !ah) return "";
    let ai = ah.level,
      aj = ah.floor,
      ak = "" + n["境界名称："] + p(a.GREEN, ag.name) + "<br>" + n["境界状态："];
    return (
      (ak +=
        af < ai
          ? p(a.GREEN, n["已突破"])
          : af < aj
            ? p(a.YELLOW, n["尚未突破"])
            : p(a.RED, n["不可突破"])),
      (ak +=
        "<br>" +
        n["突破前提（副本）："] +
        (af < aj
          ? p(a.GREEN, n["已达成"])
          : p(a.RED, "" + n["通过藏经阁第"] + (af + 1) + n["层"]))),
      (ak +=
        "<br>" +
        n["突破前提（境界）："] +
        (af < ai + 1 || af === 0 ? p(a.GREEN, n["已达成"]) : p(a.RED, n["领悟上一境界"]))),
      (ak += "<br>" + p(a.BLUE50, n["突破方法："] + ag.desc)),
      ak
    );
  }
  ["actState"](af) {
    let ag = this.st,
      ah = ag.floor,
      ai = ag.level + 1;
    return ah >= af && (ah >= ai || ai - ah === 1)
      ? ai > af
        ? { label: n["已领悟"], enabled: !1 }
        : { label: n["开始领悟"], enabled: ai === af }
      : { label: n["未领悟"], enabled: !1 };
  }
  ["render"]() {
    let af = this.cfg,
      ag = this.st;
    if (!af || !ag) return;
    let ah = this.viewLevel(),
      ai = af.levels[ah - 1];
    if (!ai) return;
    let aj = !!this.cx.readOnly;
    (this.btns.replaceChildren(), (this.levelBtns = []));
    for (let al = 0; al < af.top && al < z.length; al++) {
      let am = ag.floor >= al + 1 ? (al < ag.level ? "a" : "b") : "c",
        an = u(
          a3({ button: "ui.char.jingjie.btn." + am }, "", () => this.setView(al + 1)),
          z[al],
          Q[al],
        );
      ((an.dataset.level = String(al + 1)),
        (an.dataset.kind = am),
        aj ? (an.style.pointerEvents = "none") : ac(an, () => r(this.levelTip(al), a.WHITE)),
        this.btns.appendChild(an),
        this.levelBtns.push(an));
    }
    ((this.picture.src = ae("/res/ui/jingjie/" + ah + ".png")),
      this.renderAttrs(ai),
      a6(this.weilie, !ag.weilie));
    let ak = aj ? { label: n["开始领悟"], enabled: !1 } : this.actState(ah);
    ((this.actBtn.textContent = ak.label),
      (this.actBtn.disabled = !(ag.open && ak.enabled) || this.drawer.visible),
      this.drawer.visible &&
        (ag.open && ak.enabled
          ? this.renderDrawer()
          : (this.drawer.close(), (this.actBtn.disabled = !0))));
  }
  ["renderAttrs"](af) {
    let ag = (ai) => "<textformat leading='1'><font color='#00ffff'>" + ai + "</font></textformat>";
    ab(
      this.attrMain,
      aa(
        ag(
          [
            n["攻击："] + "+" + af.atk,
            n["防御："] + "+" + af.def,
            n["生命："] + "+" + af.hp,
            n["内力："] + "+" + af.mp,
            n["体力："] + "+" + af.sp,
          ]
            .map((ai) => ai + "<br>")
            .join(""),
        ),
      ),
    );
    let ah = [
      [n["门派绝学："], af.attPhai],
      [n["江湖绝学："], af.attGiangHo],
      [n["其他绝学："], af.attOther],
    ]
      .filter(([, ai]) => ai !== 0)
      .map(([ai, aj]) => ai + "+" + aj + n["层"] + "<br>")
      .join("");
    ab(this.attrSkill, aa(ag(ah)));
  }
  ["itemOf"](af) {
    let ag = this.cfg && this.cfg.items && this.cfg.items.get(af);
    if (ag) return ag;
    let ah = this.cx.bag ? this.cx.bag() : null,
      ai = ah && ah.def ? ah.def(af) : null;
    return ai ? { id: af, name: ai.name, icon: ai.icon } : void 0;
  }
  ["countOf"](af) {
    let ag = this.cx.bag ? this.cx.bag() : null;
    return ag && ag.store ? ag.store.countOf(af) : this.cx.countItem(af);
  }
  ["renderDrawer"]() {
    let af = this.cfg,
      ag = this.st;
    if (!af || !ag) return;
    let ah = af.levels[ag.level];
    if (!ah) {
      this.drawer.setEnabled(!1);
      return;
    }
    let ai = this.itemOf(ah.itemId),
      aj = ai ? ai.name : "",
      ak = this.countOf(ah.itemId),
      al = ak >= 0 && ak < ah.itemCount;
    (this.drawer.setItem(ai, aj),
      this.drawer.slot.root.classList.toggle("mr-gray", al),
      this.drawer.setZhufu(ag.zhufu, ah.zhufuMax));
    let am = [];
    (V(ag, this.cx.zhenqi.now, this.cx.copper()).forEach(([an, ao, ap], aq) => {
      am.push(
        ["" + (aq ? " · " : "") + an + "\x20", "mr-c-white"],
        [ao, ap ? "mr-c-red" : "mr-c-green"],
      );
    }),
      this.drawer.setFee(am),
      this.drawer.setNeed([
        [n["本次提升需要："] + "\x20", "mr-c-white"],
        [aj + "\x20" + ah.itemCount + n["本"] + "\x0a", al ? "mr-c-red" : "mr-c-green"],
        [n["本次提升成功率："] + "\x20" + ah.prob / 100 + "%", "mr-c-white"],
      ]),
      this.drawer.setEnabled(!0));
  }
};
export { E as a, V as b, X as c, J as d };
