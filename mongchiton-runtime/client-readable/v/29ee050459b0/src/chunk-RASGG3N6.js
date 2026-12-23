import { a as d } from "./chunk-WKYB46DC.js";
import { a as g, b as i, c as l, h as n, k as p } from "./chunk-Q6UOY3MJ.js";
import { a as r, b as s, c as t, d as u, e as x, f as B } from "./chunk-7ANFNOD6.js";
import { a as C } from "./chunk-4STKYQAT.js";
import { e as E } from "./chunk-OIG7TE4W.js";
import { a as N } from "./chunk-7VKXULTS.js";
import { a as a0, b as a1, d as a2 } from "./chunk-G4B32ENP.js";
import { a as a3, b as a4, c as a5, d as a6, e as a7, f as a8 } from "./chunk-6FNWBOG3.js";
import { i as a9 } from "./chunk-ENOQP7AN.js";
var J = (aa, ab) => aa > 0 && !(ab > 0),
  Q = ["无", "少林派", "全真教", "古墓派", "桃花岛", "白驼山", "明教"],
  $ = [
    { y: 237, key: "进攻型" },
    { y: 262, key: "防御型" },
    { y: 289, key: "轻身型" },
    { y: 314, key: "健体型" },
  ],
  j = [374, 352, 330, 308],
  P = [238, 263, 289, 314, 340],
  S = 16,
  A = [234, 256, 278, 300, 322],
  Z = [380, 358, 336, 314],
  K = 17;
function tt(aa) {
  return aa > 999999999999
    ? Math.trunc(aa / 1000000000000) + "VIP"
    : aa > 99999999
      ? Math.trunc(aa / 100000000) + "TT"
      : String(aa);
}
function a(aa, ab) {
  return a7(a5(N["Attribute#" + aa], ab));
}
function O(aa, ab = P, ac = S) {
  [...aa.children].forEach((ad, ae) => {
    let af = ab[ae];
    (ad.classList.toggle("hidden", af === void 0),
      af !== void 0 &&
        ((ad.style.top = af + "px"),
        (ad.style.height = ac + "px"),
        (ad.style.lineHeight = ac + "px")));
  });
}
var z = class {
  constructor(aa, ab, ac, ad) {
    ((this.plan = ab),
      (this.tip = ac),
      (this.actions = ad),
      (this.sheet = null),
      (this.info = null),
      (this.name = ""),
      (this.busy = !1),
      (this.pot = null),
      (this.root = a0("div", "cp-window cp-char hidden")));
    let ae = a0("div", "cp-title cp-skin");
    (ae.appendChild(a0("span", "cp-title-text", N["人物属性"])),
      ae.appendChild(a1("cp-close", "", "", () => this.close())),
      this.root.appendChild(ae));
    let af = a0("div", "cp-body cp-skin");
    af.appendChild(a0("div", "cp-menu-bar"));
    let ag = a0("div", "cp-menu");
    (ag.appendChild(a1("cp-menu-btn is-down", N["基础"], "", () => {})), af.appendChild(ag));
    let ah = a0("div", "cp-page");
    ((this.page = ah),
      (this.flag = new g(ah)),
      ah.appendChild(a0("div", "cp-bar-bg cp-bar-bg-exp")),
      ah.appendChild(a0("div", "cp-bar-bg cp-bar-bg-qi")),
      this.buildHeader(ah),
      this.buildBars(ah),
      (this.figure = new C()),
      ah.appendChild(this.figure.node),
      (this.equipHost = a0("div", "cp-equip")),
      ah.appendChild(this.equipHost),
      this.buildCombat(ah),
      this.buildPoints(ah),
      this.buildNguon(ah),
      (this.star = new E(aa)),
      this.star.node.classList.add("cp-star"),
      ah.appendChild(this.star.node),
      (this.other = new l(ah, ac, {
        onShop: () => this.actions.onShop(),
        onDetail: () => (this.actions.onDetail ? this.actions.onDetail() : void 0),
      })),
      (this.otherButton = this.other.makeButton(
        "",
        () => (this.sheet ? this.sheet.level : 0),
        (ai) => this.actions.onNotice && this.actions.onNotice(ai),
      )),
      ah.appendChild(this.otherButton),
      d(ah, 305, 234, 90, 130),
      af.appendChild(ah),
      this.root.appendChild(af),
      aa.appendChild(this.root));
  }
  ["field"](aa, ab, ac, ad) {
    let ae = a0("div", "cp-tf " + ab);
    return ((ae.style.left = ac + "px"), (ae.style.top = ad + "px"), aa.appendChild(ae), ae);
  }
  ["hotText"](aa, ab, ac) {
    let ad = Object.keys(ac),
      ae = new Set(),
      af = a4 + ab.leading;
    aa.textContent = "";
    for (let ag of ab.lines) {
      let ah = a0("div", "lan-line");
      ((ah.style.height = af + "px"), (ah.style.lineHeight = af + "px"));
      for (let ai of ag) {
        let aj = ai.t;
        for (; aj !== "";) {
          let ak = -1,
            al = "";
          for (let ao of ad) {
            let ap = ae.has(ao) ? -1 : aj.indexOf(ao);
            ap >= 0 && (ak < 0 || ap < ak) && ((ak = ap), (al = ao));
          }
          let am = ak < 0 ? aj : aj.slice(0, ak);
          if (am !== "") {
            let aq = a0("span", "", am);
            ((aq.style.color = ai.c), ah.appendChild(aq));
          }
          if (ak < 0) break;
          ae.add(al);
          let an = a0("span", "cp-hot", al);
          ((an.style.color = ai.c),
            this.tip.attach(an, "follow", ac[al]),
            ah.appendChild(an),
            (aj = aj.slice(ak + al.length)));
        }
      }
      aa.appendChild(ah);
    }
  }
  ["buildHeader"](aa) {
    let ab = this.field(aa, "cp-base-title", 20, 4);
    this.hotText(ab, a7(N["Attribute#人物基本属性标题"], a3.BLUE20), {
      [N["帮派"]]: () => a("帮派提示信息", [a3.GREEN, a3.RED]),
      [N["配偶"]]: () => a("配偶提示信息", [a3.GREEN, a3.RED]),
      [N["当前经验"]]: () => a("当前经验提示信息", [a3.YELLOW, a3.GREEN]),
      [N["需要真气"]]: () => a("在线打坐，离线闭关均可以获得真气", [a3.YELLOW, a3.GREEN]),
    });
    let ac = this.field(aa, "cp-col", 50, 4);
    ((this.nameValue = a0("div", "lan-line cp-name")),
      (this.guildValue = a0("div", "lan-line")),
      ac.appendChild(this.nameValue),
      ac.appendChild(this.guildValue));
    let ad = this.field(aa, "cp-col", 190, 4);
    ((this.levelValue = a0("div", "lan-line")),
      (this.spouseValue = a0("div", "lan-line")),
      ad.appendChild(this.levelValue),
      ad.appendChild(this.spouseValue));
    let ae = this.field(aa, "cp-col", 329, 4);
    ((this.partyValue = a0("div", "lan-line")),
      (this.achieveValue = a0("div", "lan-line")),
      ae.appendChild(this.partyValue),
      ae.appendChild(this.achieveValue));
  }
  ["buildBars"](aa) {
    ((this.expBar = new B(x, 99, 5, {
      percent: !0,
      curTip: N["当前经验"],
      maxTip: N["本级经验"],
      tip: a5(N["Attribute#经验获得途径"], [a3.YELLOW, a3.GREEN]),
    })),
      this.expBar.root.classList.add("cp-exp-bar"),
      this.tip.attach(this.expBar.root, "bar", () => this.expBar.tipText()),
      aa.appendChild(this.expBar.root),
      (this.qiBar = new B(x, 99, 5, {
        percent: !0,
        curTip: N["当前真气"],
        maxTip: N["修炼上限"],
        tip: a5(N["Attribute#真气获得途径"], [a3.YELLOW, a3.GREEN]),
      })),
      this.qiBar.root.classList.add("cp-qi-bar"),
      this.tip.attach(this.qiBar.root, "bar", () => this.qiBar.tipText()),
      aa.appendChild(this.qiBar.root));
    let ab = a0("div", "cp-bars");
    for (let ae = 0; ae < 3; ae++)
      ab.appendChild(a0("div", "cp-bar-bg cp-bar-bg-wide cp-bar-bg" + ae));
    ((this.hpBar = new B(r, 156, 5)),
      (this.mpBar = new B(s, 156, 5)),
      (this.ppBar = new B(u, 156, 5)),
      [this.hpBar, this.mpBar, this.ppBar].forEach((af, ag) => {
        ((af.root.style.left = "6px"),
          (af.root.style.top = 3 + 15 * ag + "px"),
          ab.appendChild(af.root));
      }));
    let ac = this.field(ab, "cp-hp-title", -30, -5),
      ad = [a3.WHITE];
    (this.hotText(
      ac,
      { lines: a7(a6(N["Attribute#生命内力体力"]), a3.BLUE20).lines, leading: 0 },
      {
        [N["生命"]]: () => a("生命为0将会死亡复活", ad),
        [N["内力"]]: () => a("使用武功攻击时将会消耗内力", ad),
        [N["体力"]]: () => a("使用轻功跳跃时将会消耗体力", ad),
      },
    ),
      aa.appendChild(ab));
  }
  ["buildCombat"](aa) {
    aa.appendChild(a0("div", "cp-fight-title"));
    let ab = [a3.WHITE],
      ac = this.field(aa, "cp-skill-title", 256, 82);
    (this.hotText(ac, a7(a5(N["Attribute#攻击防御暴击闪避"], [a3.GREEN]), a3.GOLD), {
      [N["攻　　击"]]: () => a("攻击值越高则战斗中造成的伤害越大", ab),
      [N["防　　御"]]: () => a("防御值越高则战斗中受到的伤害越小", ab),
      [N["暴　　击"]]: () => a("爆击值越高则战斗中出现爆击的几率越大", ab),
      [N["闪　　避"]]: () => a("闪避值越高则战斗中出现闪避的几率越大", ab),
      [N["攻击速度"]]: () => a("攻击速度值越高则出招的速度就会越快", ab),
      [N["移动速度"]]: () => a("移动速度值越高则跑动或跳跃时的速度就会越快", ab),
    }),
      (this.skillValue = this.field(aa, "cp-skill-value", 326, 82)),
      this.tip.attach(this.skillValue, "follow", () => this.skillTip()));
  }
  ["buildPoints"](aa) {
    let ab = [a3.RED, a3.GREEN],
      ac = this.field(aa, "cp-point-title", 227, 0),
      ad = a7(a6(N["Attribute#进攻型防御型轻身型健体型潜能点"]), a3.ORANGE).lines;
    (this.hotText(
      ac,
      { lines: ad, leading: 10 },
      {
        [N["进攻型"]]: () => a("进攻型加点将提高您的攻击力", ab),
        [N["防御型"]]: () => a("防御型加点将提高您的防御力", ab),
        [N["轻身型"]]: () => a("轻身型加点将提高您的闪避和爆击能力", ab),
        [N["健体型"]]: () => a("健体型加点将提高生命，内力与体力值", ab),
        [N["Attribute#潜能点"]]: () => a("人物升级后将获得一定数量的潜能点", ab),
      },
    ),
      O(ac),
      (this.pointTitle = ac),
      (this.pointValue = this.field(aa, "cp-point-value", 268, 0)));
    let ae = "将未确定分配的1个点数还原到潜能点上",
      af = "将全部未确定分配的点数还原到潜能点上",
      ag = [
        ["将剩余的潜能点全部分配到进攻型", ae, "", af],
        ["将剩余的潜能点全部分配到防御型", "将1点潜能点分配到防御型", ae, af],
        ["将剩余的潜能点全部分配到轻身型", ae, "", af],
        ["将剩余的潜能点全部分配到健体型", ae + "2", "", af + "2"],
      ],
      ah = ["cp-b-all", "cp-b-add", "cp-b-sub", "cp-b-back"],
      ai = [
        (aj) => this.plan.giveAll(aj),
        (aj) => this.plan.give(aj, 1),
        (aj) => this.plan.take(aj, 1),
        (aj) => this.plan.takeAll(aj),
      ];
    ((this.pointButtons = $.map((aj, ak) =>
      ah.map((al, am) => {
        let an = a1("cp-btn " + al, "", "", () => {
          !this.busy && ai[am](ak) && this.renderPoints();
        });
        return (
          (an.style.left = j[am] + "px"),
          (an.style.top = aj.y + "px"),
          ag[ak][am] &&
            this.tip.attach(an, "button", () =>
              a7(a5(N["Attribute#" + ag[ak][am]], ab), "#000000"),
            ),
          aa.appendChild(an),
          an
        );
      }),
    )),
      (this.okButton = a1("cp-text-btn cp-ok", N["确定"], "", () => {
        this.busy || this.actions.onConfirm();
      })),
      this.tip.attach(this.okButton, "button", () =>
        a7(a5(N["Attribute#分配潜能点之后，点确定按钮让分配方案生效"], [a3.WHITE]), "#000000"),
      ),
      (this.autoButton = a1("cp-text-btn cp-auto", N["推荐"], "", () => {
        !this.busy && this.plan.recommend() && this.renderPoints();
      })),
      this.tip.attach(this.autoButton, "button", () =>
        a7(a5(N["Attribute#推荐新手"], [a3.WHITE]), "#000000"),
      ),
      aa.appendChild(this.okButton),
      aa.appendChild(this.autoButton));
  }
  ["skillTip"]() {
    let aa = this.sheet;
    if (!aa) return null;
    let ab = [
      ["攻　　击", aa.atk],
      ["防　　御", aa.def],
      ["暴　　击", aa.crit],
      ["闪　　避", aa.dodge],
      ["攻击速度", aa.attackSpeed],
      ["移动速度", aa.moveSpeed],
    ];
    return a7(ab.map(([ac, ad]) => N[ac] + "：" + ad).join("<br>"));
  }
  get ["visible"]() {
    return !this.root.classList.contains("hidden");
  }
  ["open"]() {
    (a2(this.root, !1), a9(this.root), this.render());
  }
  ["close"]() {
    (this.other.hideNow(),
      this.tip.hide(),
      this.star.hide(),
      a2(this.root, !0),
      this.actions.onClosed && this.actions.onClosed());
  }
  ["setName"](aa) {
    ((this.name = aa), (this.nameValue.textContent = aa));
  }
  ["setSheet"](aa) {
    ((this.sheet = aa), this.render());
  }
  ["setInfo"](aa) {
    ((this.info = aa), this.render());
  }
  ["setBusy"](aa) {
    this.busy = aa;
  }
  ["renderPoints"]() {
    let aa = this.plan,
      ab = [0, 1, 2, 3].map((ac) => String(aa.base[ac] + aa.add[ac]));
    (ab.push(String(aa.left), ""),
      a8(this.pointValue, {
        lines: ab.map((ac) => (ac === "" ? [] : [{ t: ac, c: a3.ORANGE }])),
        leading: 10,
      }),
      this.pinRows());
  }
  ["pinRows"]() {
    let aa = this.pot !== null;
    (O(this.pointTitle, aa ? A : P, aa ? K : S), O(this.pointValue, aa ? A : P, aa ? K : S));
  }
  ["buildNguon"](aa) {
    let ab = a0("div", "cp-tn-khoi");
    (ab.appendChild(a0("div", "cp-tn-td", "Thuộc tính")),
      ab.appendChild(a0("div", "cp-tn-o")),
      aa.insertBefore(ab, this.pointTitle),
      (this.tnNut = a0("div", "cp-tn-nut")),
      (this.tnThanh = a0("div", "tn-tk")),
      (this.tnTong = a0("div", "cp-tn-tong")),
      this.tnTong.appendChild(this.tnThanh),
      (this.tnBtn = a1(
        "cp-tn-nguon",
        "Nguồn tiềm năng",
        "",
        () => this.actions.onNguon && this.actions.onNguon(),
      )),
      this.tip.attach(this.tnBtn, "button", () =>
        a7(
          "<font color='" +
            a3.WHITE +
            "'>Xem điểm tiềm năng đến từ đâu, mỗi nguồn tối đa bao nhiêu</font>",
          "#000000",
        ),
      ),
      this.tnTong.setAttribute("role", "img"),
      aa.append(this.tnNut, this.tnTong, this.tnBtn));
  }
  ["setPotential"](aa) {
    let ab = aa != null,
      ac = ab !== (this.pot !== null);
    ((this.pot = ab ? aa : null),
      ac && this.layoutNguon(ab),
      ab && p(this.tnThanh, n(aa, { level: this.sheet ? this.sheet.level : 0 })));
  }
  ["layoutNguon"](aa) {
    (this.page.classList.toggle("cp-tn-on", aa),
      $.forEach((ab, ac) =>
        this.pointButtons[ac].forEach((ad, ae) => {
          ((ad.style.left = (aa ? Z[ae] : j[ae]) + "px"),
            (ad.style.top = (aa ? A[ac] : ab.y) + "px"));
        }),
      ),
      (this.pointValue.style.left = aa ? "267px" : ""),
      (this.pointValue.style.width = aa ? "44px" : ""),
      (aa ? this.tnNut : this.page).append(this.okButton, this.autoButton),
      this.renderPoints());
  }
  ["setNguonOpen"](aa) {
    (this.tnBtn.classList.toggle("mo", aa), this.tnBtn.setAttribute("aria-expanded", String(aa)));
  }
  ["render"]() {
    let aa = this.sheet;
    if (!aa || !this.visible) return;
    let ab = this.info;
    ((this.levelValue.textContent = String(aa.level)),
      (this.guildValue.textContent = ab ? ab.guild : ""),
      (this.spouseValue.textContent = ab ? ab.spouse : ""),
      (this.partyValue.textContent = (ab && N[Q[ab.party]]) || ""),
      (this.achieveValue.textContent = ab ? String(ab.achieve) : ""),
      this.flag.set(ab ? ab.flag : 0),
      J(aa.level, aa.expNeed)
        ? (this.expBar.setType(t), this.expBar.setValue(0, 0))
        : (this.expBar.setType(x), this.expBar.setValue(aa.exp, aa.expNeed)),
      this.qiBar.setValue(ab ? ab.qi : 0, ab ? ab.qiMax : 0),
      this.hpBar.setValue(Math.floor(aa.hp), Math.floor(aa.maxHp)),
      this.mpBar.setValue(ab ? ab.mp : aa.maxMp, ab ? ab.mpMax : aa.maxMp),
      this.ppBar.setValue(ab ? ab.pp : aa.maxPp, ab ? ab.ppMax : aa.maxPp));
    let ac = [aa.atk, aa.def, aa.crit, aa.dodge, aa.attackSpeed, aa.moveSpeed];
    (a8(this.skillValue, {
      lines: ac.map((ad, ae) => [{ t: tt(ad), c: ae >= 4 ? a3.GREEN : a3.WHITE }]),
      leading: 6,
    }),
      this.renderPoints(),
      this.other.setValues(ab ? ab.prestige : 0),
      aa.level < i && this.other.hideNow(),
      this.pot && p(this.tnThanh, n(this.pot, { level: aa.level })));
  }
};
export { Q as a, tt as b, z as c };
