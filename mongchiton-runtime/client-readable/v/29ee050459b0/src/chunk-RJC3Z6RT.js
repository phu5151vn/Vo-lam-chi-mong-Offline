import { a as d } from "./chunk-SNXVMVMG.js";
import { a as e } from "./chunk-4STKYQAT.js";
import { a as h, e as i } from "./chunk-OIG7TE4W.js";
import { G as l } from "./chunk-LJXN6APE.js";
import { i as n, u as p } from "./chunk-ENOQP7AN.js";
import { j as t, o as u, s as x, t as K } from "./chunk-CHBC6OTK.js";
var j = Object.freeze({ Info: 1980 }),
  z = Object.freeze({ Info: 1990 }),
  F = 0,
  v = 1;
function U(Q) {
  let a0 = {
    kind: Q.u8(),
    id: Q.i32(),
    head: Q.u8(),
    name: Q.str(),
    level: Q.u16(),
    party: Q.u8(),
    spouse: Q.str(),
    total: Q.f64(),
    rank: Q.u16(),
    pact_LvNum: Q.i32(),
    pact_SpouseNum: Q.i32(),
    pact_PointNum: Q.f64(),
    skillActNum: Q.i32(),
    nact_RouShen: Q.i32(),
    nact_DanTian: Q.i32(),
    nact_JingMai: Q.i32(),
    nact_AnQi: Q.i32(),
    nact_GongJian: Q.i32(),
    nact_DongXiao: Q.i32(),
    nact_CangJingGe: Q.i32(),
    nact_XiuWei: Q.i32(),
    nact_WuXingZhiRen: Q.i32(),
    equip_LvNum: Q.i32(),
    equip_StarNum: Q.i32(),
    equip_ShuXingNum: Q.i32(),
    equip_HuShenFuNum: Q.i32(),
    equip_EquipColorNum: Q.i32(),
    equip_StongNum: Q.f64(),
    equip_ZhanWenNum: Q.i32(),
    equip_YuPei: Q.i32(),
    mount_LvNum: Q.i32(),
    mount_PinJiNum: Q.i32(),
    mount_WuXingNum: Q.i32(),
    mount_JieDuanNum: Q.i32(),
    mount_SkillNum: Q.i32(),
    mount_MengHuanDuNum: Q.i32(),
    mount_PointNum: Q.i32(),
    nact_XiangLongShiBaZhang: Q.i32(),
    nact_DuGuJiuJian: Q.i32(),
    nact_YiJinJing: Q.i32(),
    nact_XiSuiJing: Q.i32(),
    wuxue_ShenZhaoJingNum: Q.i32(),
    nact_TaiXuan: Q.i32(),
    nact_ZiXia: Q.i32(),
    nact_JiuYinZhenJing: Q.i32(),
    nact_JiuYang: Q.i32(),
    wuxue_LiuMaiShenJianNum: Q.i32(),
    shenbingArr: [],
    shenbingNum: 0,
    playerActNum: 0,
    basicsActNum: 0,
    equipActNum: 0,
    mountActNum: 0,
    WuxueActNum: 0,
    body: 0,
    look: [],
  };
  for (let a1 = Q.u8(); a1 > 0 && !Q.bad; a1--) {
    let a2 = { id: Q.i32(), value: Q.i32() };
    a2.id !== 0 && !Q.bad && (a0.shenbingArr.push(a2), (a0.shenbingNum += a2.value));
  }
  a0.body = Q.i32();
  for (let a3 = Q.u8(); a3 > 0 && !Q.bad; a3--) a0.look.push({ kind: Q.u8(), avatar: Q.i32() });
  a0.sets = [];
  for (let a4 = Q.u8(); a4 > 0 && !Q.bad; a4--) a0.sets.push(Q.u8());
  if (((a0.slots = []), Q.left > 0)) {
    for (let a5 = Q.u8(); a5 > 0 && !Q.bad; a5--) a0.slots.push(Q.i32());
  }
  return (
    (a0.guild = Q.left > 0 ? Q.str() : ""),
    (a0.mountActNum =
      a0.mount_LvNum +
      a0.mount_JieDuanNum +
      a0.mount_MengHuanDuNum +
      a0.mount_PinJiNum +
      a0.mount_PointNum +
      a0.mount_SkillNum +
      a0.mount_WuXingNum),
    (a0.equipActNum =
      a0.equip_EquipColorNum +
      a0.equip_HuShenFuNum +
      a0.equip_LvNum +
      a0.equip_ShuXingNum +
      a0.equip_StarNum +
      a0.equip_StongNum +
      a0.equip_YuPei +
      a0.equip_ZhanWenNum),
    (a0.playerActNum = a0.pact_LvNum + a0.pact_PointNum + a0.pact_SpouseNum + a0.skillActNum),
    (a0.basicsActNum =
      a0.nact_RouShen +
      a0.nact_DanTian +
      a0.nact_JingMai +
      a0.nact_DongXiao +
      a0.nact_AnQi +
      a0.nact_GongJian +
      a0.nact_CangJingGe +
      a0.nact_XiuWei +
      a0.nact_WuXingZhiRen),
    (a0.WuxueActNum =
      a0.nact_XiangLongShiBaZhang +
      a0.nact_DuGuJiuJian +
      a0.nact_YiJinJing +
      a0.nact_XiSuiJing +
      a0.wuxue_ShenZhaoJingNum +
      a0.nact_TaiXuan +
      a0.nact_ZiXia +
      a0.nact_JiuYinZhenJing +
      a0.nact_JiuYang +
      a0.wuxue_LiuMaiShenJianNum),
    a0
  );
}
var y = Object.freeze({
    bg: [t.UI, "ui.zhandouli.ui"],
    line: [t.UI, "ui.zhandouli.line"],
    star: [t.UI, "ui.char.attribute.star.0"],
  }),
  m = Object.freeze({
    title: "title",
    canvas: "canvas_btn",
    close: "closeButton",
    open: "bottomButton",
    fold: "upButton",
    tip: "backGroud",
  }),
  A = 577,
  W = 439,
  X = 34,
  M = 32,
  Z = 35,
  H = 20,
  q = 173,
  P = 50,
  I = 388,
  C = 312;
function D(Q, a0) {
  if (!a0) return M;
  let a1 = Math.max(Q.left.length, Q.right.length, 1);
  return Z + 5 + a1 * H + 10;
}
var O = ["", "少林", "全真", "古墓", "桃花", "白驼", "明教"],
  G = "Phái: ",
  V = "Chưa vào bang";
function s(Q, a0 = "", a1 = "") {
  let a2 = document.createElement(Q);
  return (a0 && (a2.className = a0), a1 !== "" && (a2.textContent = a1), a2);
}
function o(Q, a0, a1, a2, a3) {
  return (
    (Q.style.left = a0 + "px"),
    (Q.style.top = a1 + "px"),
    a2 !== void 0 && (Q.style.width = a2 + "px"),
    a3 !== void 0 && (Q.style.height = a3 + "px"),
    Q
  );
}
function b(Q, a0) {
  return (a0.then((a1) => Q.classList.toggle("has-art", a1)), Q);
}
function R(Q, a0, a1) {
  let [a2, a3] = y[a0];
  return b(Q, u(Q, a2, a3, a1));
}
function B(Q, a0) {
  let a1 = (a2) => h[a2];
  return [
    {
      top: a1("人物战斗力："),
      value: Q.playerActNum,
      left: [a1("等级加成：") + Q.pact_LvNum, a1("配偶加成：") + Q.pact_SpouseNum],
      right: [a1("潜能点加成：") + Q.pact_PointNum, a1("武学层数：") + Q.skillActNum],
    },
    {
      top: a1("基础战斗力："),
      value: Q.basicsActNum,
      left: [
        a1("肉身加成：") + Q.nact_RouShen,
        a1("丹田加成：") + Q.nact_DanTian,
        a1("经脉加成：") + Q.nact_JingMai,
        a1("五行之刃加成：") + Q.nact_WuXingZhiRen,
      ],
      right: [
        a1("暗器加成：") + Q.nact_AnQi,
        a1("弓箭加成：") + Q.nact_GongJian,
        a1("洞箫加成：") + Q.nact_DongXiao,
        a1("修行加成") + ":\x20" + Q.nact_XiuWei,
      ],
    },
    {
      top: a1("装备战斗力："),
      value: Q.equipActNum,
      left: [
        a1("装备等级：") + Q.equip_LvNum,
        a1("装备星级：") + Q.equip_StarNum,
        a1("附加属性：") + Q.equip_ShuXingNum,
        a1("护身符加成：") + Q.equip_HuShenFuNum,
      ],
      right: [
        a1("装备颜色：") + Q.equip_EquipColorNum,
        a1("宝石加成：") + Q.equip_StongNum,
        a1("战纹加成：") + Q.equip_ZhanWenNum,
        a1("玉佩加成：") + Q.equip_YuPei,
      ],
    },
    {
      top: a1("坐骑战斗力："),
      value: Q.mountActNum,
      left: [
        a1("坐骑等级：") + Q.mount_LvNum,
        a1("坐骑品级：") + Q.mount_PinJiNum,
        a1("坐骑悟性：") + Q.mount_WuXingNum,
        a1("坐骑阶段：") + Q.mount_JieDuanNum,
      ],
      right: [
        a1("坐骑技能：") + Q.mount_SkillNum,
        a1("梦幻度：") + Q.mount_MengHuanDuNum,
        a1("潜能点：") + Q.mount_PointNum,
      ],
    },
    {
      top: a1("武学战斗力："),
      value: Q.WuxueActNum,
      left: [
        a1("降龙十八掌加成：") + Q.nact_XiangLongShiBaZhang,
        a1("独孤九剑加成：") + Q.nact_DuGuJiuJian,
        a1("六脉神剑加成：") + Q.wuxue_LiuMaiShenJianNum,
        a1("易筋经：") + Q.nact_YiJinJing,
      ],
      right: [
        a1("九阳神功加成：") + Q.nact_JiuYang,
        a1("洗髓经：") + Q.nact_XiSuiJing,
        a1("神照经加成：") + Q.wuxue_ShenZhaoJingNum,
        a1("太玄神功：") + Q.nact_TaiXuan,
        a1("紫霞神功加成：") + Q.nact_ZiXia,
        a1("九阴真经：") + Q.nact_JiuYinZhenJing,
      ],
    },
    {
      top: a1("神兵战斗力") + "：",
      value: Q.shenbingNum,
      left: Q.shenbingArr.map((a2) => a0(a2.id) + "：     " + a2.value),
      right: [],
    },
  ];
}
var Y = class {
  constructor(Q, a0) {
    ((this.env = a0), (this.info = null), (this.opened = 0), this.build(Q));
  }
  ["build"](Q) {
    let a0 = (this.root = s("div", "pw-window hidden"));
    ((a0.style.width = A + "px"),
      (a0.style.height = W + "px"),
      (this.bar = b(s("div", "pw-title"), Promise.resolve(!1))),
      K(this.bar, m.title, { mode: "slice" }).then((a7) =>
        this.bar.classList.toggle("has-art", a7),
      ),
      this.bar.append(s("span", "t-title pw-title-text", h["战斗力评定"])));
    let a1 = s("button", "pw-close", "Đóng");
    ((a1.type = "button"),
      a1.addEventListener("click", () => {
        (a1.blur(), this.close());
      }),
      b(a1, x(a1, m.close)),
      this.bar.append(a1));
    let a2 = (this.canvas = s("div", "pw-canvas"));
    (K(a2, m.canvas, { mode: "slice" }).then((a7) => a2.classList.toggle("has-art", a7)),
      o(a2, 0, X - 1, A, W - X + 1),
      a2.append(o(R(s("div", "pw-abs pw-bg"), "bg", { mode: "background" }), 10, 0)),
      (this.figure = new e()));
    let a3 = s("div", "pw-abs pw-figure");
    (a3.append(this.figure.node),
      a2.append(a3),
      (this.star = new i(Q)),
      a2.append(o(this.star.node, 120, 175)),
      (this.head = o(s("div", "pw-abs pw-head"), 60, 20, 60, 60)),
      a2.append(this.head));
    let a4 = (a7, a8, a9) => a2.append(o(s("div", "pw-abs pw-text pw-info", h[a7]), a8, a9)),
      a5 = (a7, a8, a9) => {
        let aa = o(s("div", "pw-abs pw-text pw-info"), a7, a8, a9);
        return (a2.append(aa), aa);
      };
    (a4("姓名：", 25, 90),
      (this.nameText = a5(60, 90, 150)),
      a4("等级：", 25, 105),
      (this.levelText = a5(60, 105, 100)),
      a2.append(o(s("div", "pw-abs pw-text pw-info", G), 25, 120)),
      (this.partyText = a5(60, 120, 150)),
      a4("帮派：", 25, 135),
      (this.guildText = a5(60, 135, 150)),
      a4("配偶：", 25, 150),
      (this.spouseText = a5(75, 150, 150)));
    let a6 = o(s("div", "pw-abs pw-sum"), 190, 20, 375);
    ((this.totalText = s("div", "pw-text pw-total")),
      (this.rankLabel = s("div", "pw-text pw-rank pw-rank-label", h["战力排名："])),
      (this.rankText = s("div", "pw-text pw-rank")),
      a6.append(
        s("div", "pw-text pw-total-label", h["综合战力评定："]),
        this.totalText,
        this.rankLabel,
        this.rankText,
      ),
      a2.append(a6),
      (this.sectionsView = o(s("div", "pw-abs pw-sections-view"), q, P, I, C)),
      (this.sections = s("div", "pw-sections")),
      this.sectionsView.append(this.sections),
      a2.append(this.sectionsView),
      (this.scroll = new l({
        parent: a2,
        viewport: this.sectionsView,
        content: this.sections,
        x: q + I,
        y: P,
        height: C,
      })),
      (this.tip = s("div", "pw-tip t-tip hidden", h["点击展开，战斗力加成项"])),
      K(this.tip, m.tip, { mode: "slice" }).then((a7) => this.tip.classList.toggle("has-art", a7)),
      a0.append(a2, this.bar),
      Q.append(a0, this.tip),
      a0.addEventListener("pointerdown", () => n(a0)),
      this.enableDrag());
  }
  get ["visible"]() {
    return !this.root.classList.contains("hidden");
  }
  ["open"]() {
    (this.root.classList.remove("hidden"), n(this.root));
  }
  ["close"]() {
    this.visible &&
      (this.root.classList.add("hidden"),
      this.hideTip(),
      this.star.hide(),
      this.env.onClose && this.env.onClose());
  }
  ["enableDrag"]() {
    let Q = null;
    (this.bar.addEventListener("pointerdown", (a1) => {
      a1.button !== 0 ||
        (a1.target && a1.target.tagName === "BUTTON") ||
        ((Q = { x: a1.clientX - this.root.offsetLeft, y: a1.clientY - this.root.offsetTop }),
        this.bar.setPointerCapture(a1.pointerId));
    }),
      this.bar.addEventListener("pointermove", (a1) => {
        Q &&
          ((this.root.style.left = Math.max(0, a1.clientX - Q.x) + "px"),
          (this.root.style.top = Math.max(0, a1.clientY - Q.y) + "px"));
      }));
    let a0 = () => {
      Q = null;
    };
    (this.bar.addEventListener("pointerup", a0), this.bar.addEventListener("pointercancel", a0));
  }
  ["setInfo"](Q) {
    ((this.info = Q),
      (this.opened = 0),
      (this.nameText.textContent = Q.name),
      (this.levelText.textContent = String(Q.level)),
      (this.partyText.textContent = h[O[Q.party] || ""] || ""),
      (this.guildText.textContent = Q.guild || V),
      (this.spouseText.textContent = Q.spouse),
      (this.totalText.textContent = String(Q.total)),
      (this.rankText.textContent = String(Q.rank)));
    let a0 = Q.kind === v;
    (this.rankLabel.classList.toggle("hidden", a0),
      this.rankText.classList.toggle("hidden", a0),
      (this.head.style.backgroundImage = Q.head > 0 ? 'url("' + d(Q.head) + "\x22)" : ""),
      this.star.set(Q.sets || []),
      this.figure.set("mid" + Q.body, Q.look),
      this.render());
  }
  ["refreshNames"]() {
    this.visible && this.info && this.render(!0);
  }
  ["toggle"](Q) {
    (this.hideTip(), (this.opened = this.opened === Q ? -1 : Q), this.render(!0));
  }
  ["render"](Q = !1) {
    let a0 = B(this.info, this.env.itemName);
    this.sections.textContent = "";
    let a1 = 0;
    (a0.forEach((a2, a3) => {
      let a4 = a3 === this.opened,
        a5 = o(s("div", "pw-abs pw-section"), 0, a1);
      ((a5.style.height = D(a2, a4) + "px"),
        (a1 += D(a2, a4)),
        a5.append(o(s("div", "pw-abs pw-text pw-sec-name", a2.top), 20, 5, 226)),
        a5.append(
          o(s("div", "pw-abs pw-text pw-sec-value", String(Math.trunc(a2.value))), 250, 5, 80),
        ));
      let a6 = o(R(s("button", "pw-abs pw-line"), "line", { mode: "background" }), 0, 2);
      a6.type = "button";
      let a7 = o(s("button", "pw-abs pw-arrow", a4 ? "Gập" : "Mở"), 365, 7, 19, 18);
      ((a7.type = "button"), b(a7, x(a7, a4 ? m.fold : m.open)));
      for (let a8 of [a6, a7])
        (a8.addEventListener("click", () => {
          (a8.blur(), this.toggle(a3));
        }),
          a8.addEventListener("pointerenter", (a9) => this.showTip(a9)),
          a8.addEventListener("pointerleave", () => this.hideTip()));
      if ((a6.addEventListener("pointermove", (a9) => this.moveTip(a9)), a5.append(a6, a7), a4)) {
        let a9 = Math.max(a2.left.length, a2.right.length, 1) * H,
          aa = o(s("div", "pw-abs pw-detail"), 0, Z);
        (aa.append(o(s("div", "pw-abs pw-text pw-lines", a2.left.join("\x0a")), 30, 5, 200, a9)),
          aa.append(o(s("div", "pw-abs pw-text pw-lines", a2.right.join("\x0a")), 230, 5, 158, a9)),
          a5.append(aa));
      }
      this.sections.append(a5);
    }),
      (this.sections.style.height = a1 + "px"),
      this.scroll.update(a1, Q));
  }
  ["showTip"](Q) {
    Q.pointerType !== "touch" && (this.tip.classList.remove("hidden"), this.moveTip(Q));
  }
  ["moveTip"](Q) {
    this.tip.classList.contains("hidden") ||
      ((this.tip.style.left = Q.clientX + 15 + "px"),
      (this.tip.style.top = Q.clientY + 12 + "px"),
      p(this.tip));
  }
  ["hideTip"]() {
    this.tip.classList.add("hidden");
  }
};
export { j as a, z as b, F as c, v as d, U as e, G as f, V as g, B as h, Y as i };
