import {
  $a as c,
  R as e,
  S as h,
  T as i,
  Va as l,
  Xa as m,
  qa as n,
  ra as p,
  sa as s,
  ta as t,
  ua as u,
  va as L,
} from "./chunk-3TNL7DKS.js";
import {
  a as a0,
  b as a1,
  e as a2,
  f as a3,
  h as a4,
  i as a5,
  j as a6,
  k as a7,
  m as a8,
  n as a9,
  o as aa,
  s as ab,
  u as ac,
  w as ad,
} from "./chunk-OONJQ7AF.js";
import { a as ae, b as af } from "./chunk-XMENDNK5.js";
import { a as ag } from "./chunk-Q5AQQHQ5.js";
import { k as ah } from "./chunk-2RNPHYRH.js";
import { a as ai, b as aj } from "./chunk-ASOPM3FN.js";
import { a as ak, b as al } from "./chunk-TALRHGFH.js";
import { G as am } from "./chunk-LJXN6APE.js";
var K = Object.freeze({
    base: { [n]: [0, 0], [p]: [0, 46], [s]: [186, 0], [t]: [186, 46] },
    extra: {},
  }),
  qt = Object.freeze({
    base: { [n]: [0, 2], [p]: [0, 47], [s]: [186, 2], [t]: [186, 47] },
    extra: { 25: [94, 45], 26: [47, 45], 27: [140, 45], 28: [47, 5], 29: [140, 5] },
  }),
  et = 10;
function st(an) {
  return an >= u && an <= L;
}
var $ = class {
    constructor(an) {
      ((this.opts = an),
        (this.root = ak("div", "zq-gear")),
        (this.views = new Map()),
        (this.worn = new Map()),
        (this.badges = new Map()),
        (this.inlay = new Set()));
      for (let ao of Object.keys(an.layout.base)) this.addView(Number(ao), an.layout.base[ao]);
      (an.onUnequip || an.onEquip) && (this.root.classList.add("is-live"), this.bindZone());
    }
    ["addView"](an, ao) {
      let ap = ai("zq-gear-slot");
      ((ap.slot = an), a3(ap.root, ao[0], ao[1]));
      let aq = ak("div", "zq-gear-lv hidden"),
        ar = ak("span", "zq-gear-lv-num");
      return (
        aq.appendChild(ar),
        ap.root.appendChild(aq),
        this.badges.set(an, { box: aq, num: ar }),
        this.bindTip(ap),
        this.root.appendChild(ap.root),
        this.views.set(an, ap),
        ap
      );
    }
    ["bindTip"](an) {
      let ao = an.root;
      (ao.addEventListener("pointerenter", (ap) => {
        let aq = this.opts.items(),
          ar = this.worn.get(an.slot);
        aq &&
          ar &&
          (ap.pointerType !== "touch" || !this.live()) &&
          aq.tooltip.show(
            ar.id,
            () => aq.describe(this.worn.get(an.slot) || ar, "other"),
            ap.clientX,
            ap.clientY,
            { anchor: ao },
          );
      }),
        ao.addEventListener("contextmenu", (ap) => {
          let aq = this.opts.items(),
            ar = this.worn.get(an.slot);
          aq &&
            ar &&
            ap.pointerType === "touch" &&
            (ap.preventDefault(),
            aq.tooltip.show(
              ar.id,
              () => aq.describe(this.worn.get(an.slot) || ar, "other"),
              ap.clientX,
              ap.clientY,
              { anchor: ao },
            ));
        }),
        ao.addEventListener("pointermove", (ap) => {
          let aq = this.opts.items();
          aq && aq.tooltip.move(ap.clientX, ap.clientY);
        }),
        ao.addEventListener("pointerleave", () => this.hideTip()),
        ao.addEventListener("dragstart", (ap) => ap.preventDefault()));
    }
    ["live"]() {
      return !!(this.opts.onUnequip || this.opts.onEquip);
    }
    ["hideTip"]() {
      let an = this.opts.items();
      an && an.tooltip.hide();
    }
    ["bindZone"]() {
      let an = this.root;
      (an.addEventListener("dragover", (ao) => {
        let ap = this.opts.items();
        ap && ap.drag && ap.drag.from !== 0 && ao.preventDefault();
      }),
        an.addEventListener("drop", (ao) => {
          ao.preventDefault();
          let ap = this.opts.items(),
            aq = ap && ap.drag ? ap.drag.from : 0;
          aq !== 0 && ((ap.drag.from = 0), this.opts.onEquip && this.opts.onEquip(aq));
        }),
        an.addEventListener("click", (ao) => {
          let ap = this.opts.items(),
            aq = this.slotOf(ao.target);
          if (aq !== 0 && this.worn.has(aq)) {
            (this.hideTip(), this.opts.onUnequip && this.opts.onUnequip(aq));
            return;
          }
          let ar = ap && typeof ap.moving == "function" ? ap.moving() : 0;
          ar !== 0 && (ap.endMove(), this.opts.onEquip && this.opts.onEquip(ar));
        }));
    }
    ["slotOf"](an) {
      for (let ao = an; ao && ao !== this.root; ao = ao.parentNode)
        for (let [ap, aq] of this.views) if (aq.root === ao) return ap;
      return 0;
    }
    ["set"](an) {
      let ao = this.opts.layout;
      (this.worn.clear(), this.inlay.clear());
      for (let ar of an || []) st(ar.slot) && this.worn.set(ar.slot, ar);
      for (let [as, au] of [...this.views])
        !(as in ao.base) &&
          !this.worn.has(as) &&
          (au.root.remove(), this.views.delete(as), this.badges.delete(as));
      for (let av of this.worn.keys())
        this.views.has(av) || this.addView(av, ao.extra[av] || [0, 0]);
      let ap = this.opts.items(),
        aq = ap ? ap.store : null;
      for (let [aw, ax] of this.views) {
        let ay = this.worn.get(aw) || null,
          az = ay && ap ? ap.def(ay.id) : void 0;
        (aj(ax, az, az ? { count: 1, quality: ay.quality, bind: !1 } : null, {
          unfit: !!(az && aq && !ah(az, aq.level, aq.sex, aq.party)),
        }),
          (ax.root.draggable = !1));
        let aA = this.badges.get(aw),
          aB = az && Array.isArray(ay.stars) ? ay.stars : [];
        aA.box.classList.toggle("hidden", aB.length === 0);
        let aC = aB.filter((aD) => aD > 0).length >= et;
        (aA.box.classList.toggle("is-full", aC),
          aA.box.classList.toggle("is-top", aC && this.inlay.has(aw)),
          (aA.num.textContent = aC || aB.length === 0 ? "" : String(aB.length)));
      }
    }
    ["setInlay"](an) {
      this.inlay = new Set(an || []);
      for (let [ao, ap] of this.badges)
        ap.box.classList.toggle(
          "is-top",
          ap.box.classList.contains("is-full") && this.inlay.has(ao),
        );
    }
  },
  it = 175,
  nt = 174,
  ot = 222,
  ht = 4,
  at = ["", "#普通", "#优良", "#稀有", "#神级", "#传说"];
function rt(an, ao = Date.now()) {
  if (!an || !(an.end > 0)) return null;
  let ap = an.end - ao;
  if (ap <= 0) return { expired: !0, text: "Đã hết hạn" };
  let aq = Math.floor(ap / 3600000),
    ar = new Date(an.end),
    as = (au) => String(au).padStart(2, "0");
  return {
    expired: !1,
    text:
      "Còn " +
      Math.floor(aq / 24) +
      " ngày " +
      (aq % 24) +
      " giờ (hết hạn lúc " +
      as(ar.getDate()) +
      "/" +
      as(ar.getMonth() + 1) +
      "\x20" +
      as(ar.getHours()) +
      ":" +
      as(ar.getMinutes()) +
      ")",
  };
}
function lt(an, ao = Date.now()) {
  if (!an || !(an.end > 0)) return null;
  let ap = an.end - ao;
  return ap <= 0
    ? { text: "[Hết hạn]", tone: "zq-tag-gone" }
    : ap >= 86400000
      ? { text: "[" + Math.round(ap / 86400000) + " ngày]", tone: "" }
      : ap >= 3600000
        ? { text: "[còn " + Math.min(Math.round(ap / 3600000), 23) + " giờ]", tone: "zq-tag-soon" }
        : {
            text: "[còn " + Math.min(Math.max(Math.round(ap / 60000), 1), 59) + " phút]",
            tone: "zq-tag-soon",
          };
}
function Ct(an, ao = Date.now()) {
  if (!(an > 0)) return null;
  if (an <= ao) return { expired: !0, text: "Đã hết hạn" };
  let ap = new Date(an),
    aq = (ar) => String(ar).padStart(2, "0");
  return {
    expired: !1,
    text:
      "Thú cưỡi có hạn — hết hạn lúc " +
      aq(ap.getDate()) +
      "/" +
      aq(ap.getMonth() + 1) +
      "\x20" +
      aq(ap.getHours()) +
      ":" +
      aq(ap.getMinutes()),
  };
}
function dt(an, ao, ap) {
  let aq = an;
  for (; aq.lastChild;) aq = aq.lastChild;
  if (aq.nodeType !== 3 || !aq.data.endsWith(ao)) return;
  let ar = ak("span", ap),
    as = aq.splitText(aq.data.length - ao.length);
  (as.replaceWith(ar), ar.append(as));
}
function tt(an) {
  return a2(at[an] || "");
}
function Rt(an) {
  return an && an.quality > 1
    ? "Không dùng Tiến Cấp Phù: thú sẽ rớt về phẩm chất Thường, mất phẩm chất " +
        tt(an.quality) +
        ", ngộ tính, kỹ năng và điểm chúc phúc hiện có."
    : "";
}
var St =
    "Luyện cốt (bảng Luyện thú cưỡi, thẻ Luyện cốt) đưa thú lên bậc kế.<br><font color='#00ff00'>Tick «Sử dụng Tiến Cấp Phù»: mỗi lượt tốn 1 Tiến Cấp Phù (khoá hay không khoá đều được), thú lên bậc kế GIỮ phẩm chất, ngộ tính, kỹ năng.</font><br><font color='#ff0000'>Không tick: thú lên bản phẩm chất Thường, ngộ tính, kỹ năng và điểm chúc phúc gieo lại.</font><br>Thú phẩm chất cao hơn Thường mà không tick, game luôn hỏi lại trước khi nâng; hết Tiến Cấp Phù thì ô tick tự tắt, kiểm tra lại trước khi bấm Đồng ý.",
  Mt = 800;
function ct(an, ao = null) {
  let ap = an ? an.dream : 1,
    aq = an ? an.dreamSavvy : 1,
    ar = an ? an.dreamPot : 1,
    as = an ? an.dreamSkill : 1,
    au = an ? an.dreamPills : 1;
  return (
    "<font color='" +
    a0.GREEN +
    "\x27>" +
    a2("#总梦幻度越高，则坐骑为您加成的额外附加属性就会越高，最大可翻倍加成") +
    "</font><br><font color='" +
    a0.YELLOW +
    "\x27>" +
    a2("#总梦幻度：") +
    ap +
    "%<br>　　" +
    a2("#总梦幻度") +
    "=\x20" +
    a2("#悟性梦幻度") +
    "+" +
    a2("#四项潜力梦幻度") +
    "+" +
    a2("#技能梦幻度") +
    "+" +
    a2("#本坐骑使用梦幻丹颗数") +
    "*1%</font><br><font color='" +
    a0.BLUE +
    "\x27>" +
    a2("#坐骑悟性梦幻度：") +
    aq +
    "%<br>　　 " +
    a2("#当前悟性") +
    " / " +
    a2("#悟性最大值") +
    "  / 10 * 100%</font><br><font color='" +
    a0.BLUE +
    "\x27>" +
    a2("#四项潜力梦幻度：") +
    ar +
    "%<br>　　 " +
    a2("#四项潜力当前值之和") +
    " / " +
    a2("#四项潜力最大值之和") +
    "  / 3* 100%</font><br><font color='" +
    a0.BLUE +
    "\x27>" +
    a2("#坐骑技能梦幻度：") +
    as +
    "%<br>　　 " +
    a2("#当前技能数量") +
    " / " +
    a2("#最大技能数量") +
    "  / 10 *100%</font><br><font color='" +
    a0.BLUE +
    "\x27>" +
    a2("#梦幻丹追加比例：") +
    au +
    "%<br>　　" +
    a2("#本坐骑使用梦幻丹颗数：") +
    au +
    "</font><br>" +
    pt(ao)
  );
}
function pt(an) {
  let ao = !!(an && an.god),
    ap = ao ? a0.GREEN : a0.RED,
    aq = (ar) => String((ao && Number(ar)) || 0);
  return (
    "<font color='" +
    ap +
    "\x27>" +
    a2(ao ? "#梦幻神丹已激活" : "#梦幻神丹未激活") +
    "</font><br><font color='" +
    ap +
    "'>   " +
    a2("#攻击:+") +
    aq(an && an.godAtk) +
    "\x20" +
    a2("#防御:+") +
    aq(an && an.godDef) +
    "\x20" +
    a2("#血量上限:+") +
    aq(an && an.godHp) +
    "</font>"
  );
}
var Z = { cx: 286, cy: 63, boxW: 148, boxH: 84 },
  ft = 20,
  Q = { w: 105, h: 20, line: 20 },
  ut = 10,
  J = class extends ag {
    constructor(an, ao) {
      (super(an, {
        className: "zq-ride-win",
        title: a2("#我的坐骑"),
        skin: "panel",
        onClose: ao.onClose,
      }),
        (this.deps = ao),
        (this.mounts = []),
        (this.maxSlot = 0),
        (this.rideId = 0),
        (this.fightId = 0),
        (this.selected = 0),
        (this.info = null),
        (this.more = null),
        (this.avatarSeq = 0));
      let ap = ak("div", "zq-ride");
      ((this.ride = ap),
        ap.appendChild(a9("ride-ui", 0, 0)),
        (this.avatar = ak("div", "zq-avatar")),
        ap.appendChild(this.avatar),
        (this.count = a5("zq-white zq-noglow", 40, 6, a2("#携带数量") + " 0/0")),
        (this.list = a3(ak("div", "zq-list"), 5, 28, 142, 112)),
        (this.listBody = ak("div", "zq-list-body")),
        this.list.appendChild(this.listBody),
        ap.append(this.count, this.list),
        (this.scroll = new am({
          parent: ap,
          viewport: this.list,
          content: this.listBody,
          x: 148,
          y: 28,
          height: 112,
        })),
        (this.intro = a3(ak("div", "zq-intro"), 0, 144)),
        this.intro.append(
          a9("ride-text-a", 28, 0),
          a9("ride-text-b", 36, 103),
          a8(a5("zq-green zq-lead2", 10, 15, a2("Ride#属性加成描述", [a0.BLUE]), 138), 138, 180, 2),
        ),
        ap.appendChild(this.intro),
        (this.fightIntro = a3(ak("div", "zq-intro hidden"), 0, 144)),
        this.fightIntro.append(
          a9("ride-text-c", 36, 11),
          a8(
            a5("zq-green zq-lead2", 17, 30, a2("Ride#主被动技能描述", [a0.BLUE]), 124),
            124,
            154,
            2,
          ),
        ),
        ap.appendChild(this.fightIntro));
      let aq = a2("Ride#增加生命增加内力增加体力增加攻击增加防御增加暴击增加闪避增加", [a0.ORANGE]);
      ((this.labelLines = a6(aq)),
        (this.addLabels = a8(a5("zq-lead6", 15, 150, aq), 80, 165, 6)),
        (this.addValues = a8(a5("zq-orange zq-lead6", 80, 150), 80, 165, 6)),
        (this.dreamValues = a8(a5("zq-green zq-lead6", 120, 150), 80, 165, 6)),
        ao.tip.attach(
          this.dreamValues,
          () => "<font color='" + a0.WHITE + "\x27>" + a2("Ride#绿色属性描述") + "</font>",
        ),
        (this.superValues = a8(a5("zq-red zq-lead6", 120, 150), 80, 165, 6)),
        (this.superValues.style.pointerEvents = "none"),
        ap.append(this.addLabels, this.addValues, this.dreamValues, this.superValues),
        this.wireAddTips());
      let ar = [
        ["#名 称", 180, 130, "", ""],
        ["#等 级", 329, 130, "", "#坐骑的等级越高则将为您带来的属性加成也将越多"],
        ["#品 级", 180, 150, "quality", ""],
        ["#悟 性", 274, 150, "savvy", "#悟性值（1-100之间）越高，则坐骑升级时领悟新技能的几率越大"],
        ["#身 价", 329, 150, "", "#衡量坐骑优劣的综合评价值（与潜力值/悟性/技能数量有关）"],
      ];
      for (let [av, aw, ax, ay, az] of ar) {
        let aA = a5("zq-blue20", aw, ax, ay ? "<u>" + a2(av) + "</u>" : a2(av));
        (ay &&
          (aA.classList.add("zq-link"), aA.addEventListener("click", () => this.strengthen(ay))),
          az && ao.tip.attach(aA, () => "<font color='" + a0.WHITE + "\x27>" + a2(az) + "</font>"),
          ap.appendChild(aA));
      }
      if (
        ((this.baseLeft = a8(a5("zq-white zq-lead5", 218, 130), 110, 92, 5)),
        (this.baseRight = a8(a5("zq-white zq-lead5", 368, 130), 90, 92, 5)),
        (this.savvy = a5("zq-white", 302, 147)),
        ap.append(this.baseLeft, this.baseRight, this.savvy),
        (this.rideBtn = this.smallButton(
          a2("#骑 乘"),
          180,
          174,
          "#骑上该坐骑（骑上之后将会得到该坐骑带来的属性加成）",
          () => {
            this.info && this.info.status === h
              ? ao.onBreak(this.selected)
              : ao.onRide(this.selected);
          },
        )),
        (this.feedBtn = this.smallButton(
          a2("#驯 养"),
          235,
          174,
          "#通过训练可以让坐骑变得更加强大",
          () => ao.onFeed(),
        )),
        (this.showBtn = this.smallButton(
          a2("#出 战"),
          290,
          174,
          "#令该坐骑出战（出战后的坐骑将会与您并肩战斗）",
          () => {
            ao.onFight(this.selected, !(this.info && this.info.status === i));
          },
        )),
        (this.releaseBtn = this.smallButton(
          a2("#遣 散"),
          345,
          174,
          "#遣散后，该坐骑将会消失，空出一个槽位",
          () => ao.onRelease(this.selected),
        )),
        (this.timedLine = a5("zq-white zq-timed", 180, 110)),
        (this.moveBtn = a3(
          al(
            "it-btn zq-abs zq-move-exp hidden",
            "Chuyển exp",
            "",
            () => ao.onMoveExp && ao.onMoveExp(this.selected),
          ),
          340,
          240,
        )),
        this.deps.tip.attach(
          this.moveBtn,
          () =>
            '<font color="' +
            a0.WHITE +
            '">Chuyển exp con thú có hạn đã nhận sang một thú cưỡi thường</font>',
        ),
        ap.append(this.timedLine, this.moveBtn),
        (this.aohoaBtn = al(
          "it-btn zq-abs zq-row-btn zq-aohoa-open hidden",
          "Ảo hoá",
          "",
          () => ao.onAohoa && ao.onAohoa(),
        )),
        ao.tip.attach(
          this.aohoaBtn,
          () => "<font color='" + a0.WHITE + "'>Mở bảng ảo hoá thú cưỡi / thú chiến</font>",
        ),
        ap.appendChild(this.aohoaBtn),
        (this.rowBtns = [this.rideBtn, this.feedBtn, this.showBtn, this.releaseBtn, this.aohoaBtn]),
        (this.rowLabels = [
          [a2("#骑 乘"), a2("#收 回")],
          [a2("#驯 养")],
          [a2("#出 战"), a2("#隐 藏")],
          [a2("#遣 散")],
          ["Ảo hoá"],
        ]),
        ao.readOnly)
      ) {
        for (let aB of [this.rideBtn, this.feedBtn, this.showBtn, this.releaseBtn])
          aB.classList.add("hidden");
      }
      this.layoutRow();
      let as = a5("zq-blue20 zq-lead4", 180, 206, a2("#经　验") + "<br>" + a2("#出战潜力"));
      (ao.tip.attach(
        as,
        () =>
          "<font color='" +
          a0.WHITE +
          "\x27>" +
          a2("#达到升级所需的经验时，坐骑将会自动提升等级") +
          "<br></font><font color='" +
          a0.GREEN +
          "\x27>" +
          a2("#在与主人共同打怪战斗的过程中将会获得经验") +
          "</font>",
      ),
        ap.appendChild(as),
        (this.expBar = this.addBar(238, 212)),
        (this.fightBar = this.addBar(238, 227)),
        ap.appendChild(a9("ride-value-title", 180, 244)),
        (this.total = a3(ak("div", "zq-total"), 270, 246)),
        ap.appendChild(this.total));
      let au = [
        ["#攻击潜力", "attack", "#攻击潜力越高则每次坐骑升级后给主人带来的攻击加成也会越高"],
        ["#防御潜力", "defence", "#防御潜力越高则每次坐骑升级后给主人带来的防御加成也会越高"],
        ["#轻身潜力", "light", "#轻身潜力越高则每次坐骑升级后给主人带来的闪避，爆击加成也会越高"],
        [
          "#健体潜力",
          "health",
          "#健体潜力越高则每次坐骑升级后给主人带来的生命，内力，体力加成也会越高",
        ],
      ];
      ((this.potBars = []),
        au.forEach(([aC, aD, aE], aF) => {
          let aG = a5("zq-green zq-link", 180, 258 + aF * 18, "<u>" + a2(aC) + "</u>");
          (aG.addEventListener("click", () => this.strengthen(aD)),
            ao.tip.attach(
              aG,
              () =>
                "<font color='" +
                a0.WHITE +
                "\x27>" +
                a2(aE) +
                "<br></font><font color='" +
                a0.GREEN +
                "\x27>" +
                a2("#（可通过驯养功能提升本项资质）") +
                "</font>",
            ),
            ap.appendChild(aG),
            this.potBars.push(this.addBar(238, 262 + aF * 15)));
        }),
        (this.dream = ak("div", "zq-dream")),
        (this.dreamFill = ak("div", "zq-dream-fill")),
        this.dream.appendChild(this.dreamFill),
        ao.tip.attach(this.dream, () => this.dreamTip()),
        ap.appendChild(this.dream),
        (this.skills = a3(ak("div", "zq-skills"), 13, 325)),
        ap.appendChild(this.skills),
        (this.gear = new $({
          layout: K,
          items: ao.items || (() => null),
          onUnequip: (aC) => {
            this.selected > 0 && ao.onUnequip && ao.onUnequip(this.selected, aC);
          },
          onEquip: (aC) => {
            this.selected > 0 && ao.onEquip && ao.onEquip(this.selected, aC);
          },
        })),
        ap.appendChild(a3(this.gear.root, 175, 23)),
        this.body.appendChild(ap),
        this.setLeft("intro"),
        this.reset(),
        this.renderList());
    }
    ["setAohoa"](an) {
      (this.aohoaBtn.classList.toggle("hidden", !an || !!this.deps.readOnly), this.layoutRow());
    }
    ["layoutRow"]() {
      let an = [];
      this.rowBtns.forEach((ar, as) => {
        ar.classList.contains("hidden") ||
          an.push({
            b: ar,
            w: Math.ceil(Math.max(...this.rowLabels[as].map((au) => ae(au, 12)))) + 2 * ht,
          });
      });
      let ao = an.reduce((ar, as) => ar + as.w, 0),
        ap = an.length > 1 ? (ot - ao) / (an.length - 1) : 0,
        aq = it;
      for (let ar of an) (a3(ar.b, Math.round(aq), nt, ar.w), (aq += ar.w + ap));
    }
    ["smallButton"](an, ao, ap, aq, ar) {
      let as = a3(al("it-btn zq-abs zq-row-btn", an, "", ar), ao, ap);
      return (
        this.deps.tip.attach(as, () => "<font color='" + a0.WHITE + "\x27>" + a2(aq) + "</font>"),
        this.ride.appendChild(as),
        as
      );
    }
    ["addBar"](an, ao) {
      let ap = new aa(146, 5);
      return (a3(ap.root, an, ao), this.ride.appendChild(ap.root), ap);
    }
    ["wireAddTips"]() {
      let an = [
          "#与坐骑的健体潜力相关，潜力越高则加成越多",
          "#与坐骑的健体潜力相关，潜力越高则加成越多",
          "#与坐骑的健体潜力相关，潜力越高则加成越多",
          "#与坐骑的攻击潜力相关，潜力越高则加成越多",
          "#与坐骑的防御潜力相关，潜力越高则加成越多",
          "#与坐骑的轻身潜力相关，潜力越高则加成越多",
          "#与坐骑的轻身潜力相关，潜力越高则加成越多",
          "#坐骑品阶越高则增加攻击速度越多",
          "#坐骑品阶越高则增加移动速度越多",
        ],
        ao = (aq) => {
          let ar = this.addLabels.getBoundingClientRect();
          return Math.floor((aq.clientY - ar.top - 2) / 21);
        },
        ap = (aq) => {
          let ar = an[ao(aq)];
          ar
            ? this.deps.tip.show(
                "<font color='" + a0.WHITE + "\x27>" + a2(ar) + "</font>",
                aq.clientX,
                aq.clientY,
              )
            : this.deps.tip.hide();
        };
      (this.addLabels.addEventListener("pointermove", ap),
        this.addLabels.addEventListener("pointerleave", () => this.deps.tip.hide()));
    }
    ["strengthen"](an) {
      this.selected > 0 && !this.deps.readOnly && !this.timed() && this.deps.onStrengthen(an);
    }
    ["dreamTip"]() {
      return ct(
        this.info,
        this.info && this.more && this.more.id === this.info.id ? this.more : null,
      );
    }
    ["setList"](an, ao) {
      ((this.mounts = an),
        (this.maxSlot = ao),
        this.selected > 0 &&
          !an.some((ap) => ap.id === this.selected) &&
          ((this.selected = 0), (this.info = null)),
        this.renderList());
    }
    ["setRide"](an) {
      ((this.rideId = an), this.renderList());
    }
    ["setFight"](an) {
      this.fightId !== an && ((this.fightId = an), this.renderList());
    }
    ["renderList"]() {
      this.count.textContent = a2("#携带数量") + "\x20" + this.mounts.length + "/" + this.maxSlot;
      let an = this.listBody;
      an.textContent = "";
      let ao = (ap, aq, ar, as, au, av = null) => {
        let aw = ak("div", "zq-row" + (this.selected === au && au !== 0 ? " is-on" : ""));
        as && aw.appendChild(ak("span", "zq-row-state zq-art-ride-state-" + as));
        let ax = av ? av.text.split("\x20").join("\u00a0") : "",
          ay = ad(ak("span", "zq-row-name"), av ? ap + "\x20" + ax : ap);
        av && dt(ay, ax, "zq-row-tag " + av.tone);
        let az = ak("span", "zq-row-level", aq);
        ((ay.style.color = ar),
          (az.style.color = ar),
          aw.append(ay, az),
          aw.addEventListener("click", () => this.onRow(au)),
          an.appendChild(aw));
      };
      for (let ap of this.mounts)
        ao(
          ap.name,
          String(ap.grade),
          a1[ap.quality] || a1[0],
          ap.id === this.rideId ? "qi" : ap.id === this.fightId ? "zhan" : "",
          ap.id,
          lt(ap),
        );
      for (let aq = this.mounts.length; aq < this.maxSlot; aq++)
        ao(a2("Mount_MainCharRidePlaneMediator#空闲槽位"), "", a0.WHITE, "", -3 - aq);
      (this.maxSlot > 0 &&
        this.maxSlot < ut &&
        !this.deps.readOnly &&
        ao(a2("Mount_MainCharRidePlaneMediator#增加槽位"), "", a0.ORANGE_RED, "", -2),
        this.scroll.update(an.childElementCount * ft, !0));
    }
    ["onRow"](an) {
      (an > 0
        ? this.setLeft(an === this.fightId ? "fight" : "adds")
        : (this.hideButtons(), this.setLeft("intro")),
        this.pick(an),
        an === -2 && this.deps.onExtend());
    }
    ["pick"](an) {
      ((this.selected = an),
        (this.info = null),
        (this.more = null),
        this.reset(),
        this.renderList(),
        this.deps.onSelect(an));
    }
    ["select"](an) {
      this.mounts.some((ao) => ao.id === an) && this.pick(an);
    }
    ["selectDefault"]() {
      let an = (ap) => ap > 0 && this.mounts.some((aq) => aq.id === ap),
        ao =
          [this.selected, this.rideId, this.fightId].find(an) ||
          (this.mounts.length > 0 ? this.mounts[0].id : 0);
      ao > 0 ? this.pick(ao) : (this.reset(), this.hideButtons());
    }
    ["setLeft"](an) {
      (this.intro.classList.toggle("hidden", an !== "intro"),
        this.fightIntro.classList.toggle("hidden", an !== "fight"));
      for (let ao of [this.addLabels, this.addValues, this.dreamValues, this.superValues])
        ao.classList.toggle("hidden", an !== "adds");
    }
    ["setSuper"](an) {
      let ao = !!an && an.superType > 0,
        ap = [this.addLabels, this.addValues, this.dreamValues, this.superValues];
      if (ao) {
        let aq = an.adds.map(String),
          ar = an.dreams.map((au) => "+" + au),
          as = an.supers.map((au) => "+" + au);
        (a7(ap, [this.labelLines, aq, ar, as], 3, 162, 3),
          a4(this.superValues, "<font color='#ff0000'>" + as.join("<br>") + "</font>"));
        return;
      }
      (ap.forEach((au, av) => {
        ((au.style.left = [15, 80, 120, 120][av] + "px"),
          (au.style.width = "80px"),
          au.style.removeProperty("font-size"));
      }),
        a4(this.superValues, ""));
    }
    ["hideButtons"]() {
      for (let an of [this.rideBtn, this.feedBtn, this.showBtn, this.releaseBtn]) ac(an, !1);
      this.showTimed(null);
    }
    ["timed"]() {
      return rt(this.mounts.find((an) => an.id === this.selected));
    }
    ["showTimed"](an) {
      ((this.timedLine.textContent = an ? an.text : ""),
        this.timedLine.classList.toggle("zq-red", !!(an && an.expired)),
        this.moveBtn.classList.toggle("hidden", !an || !!this.deps.readOnly));
    }
    ["swapButtons"](an) {
      let ao = an === h,
        ap = an === i;
      ((this.rideBtn.textContent = a2(ao ? "#收 回" : "#骑 乘")),
        (this.showBtn.textContent = a2(ap ? "#隐 藏" : "#出 战")),
        ac(this.rideBtn, !ap),
        ac(this.feedBtn, !0),
        ac(this.showBtn, !ao),
        ac(this.releaseBtn, an === e));
      let aq = this.timed();
      (this.showTimed(aq),
        aq &&
          (ac(this.rideBtn, ao || !aq.expired),
          ac(this.feedBtn, !1),
          ac(this.showBtn, !1),
          ac(this.releaseBtn, aq.expired && an === e),
          ac(this.moveBtn, an === e)));
    }
    ["reset"]() {
      let an = "<font color='" + a0.ORANGE + "'>0<br>0<br>0<br>0<br>0<br>0<br>0<br>0<br>0</font>";
      (a4(this.addValues, an),
        a4(this.dreamValues, an),
        this.setSuper(null),
        this.setBaseLead(3),
        a4(this.baseLeft, "?<br>?"),
        a4(this.baseRight, "?<br>?"),
        (this.savvy.textContent = ""));
      for (let ao of [this.expBar, this.fightBar, ...this.potBars]) ao.setValue(1, 100);
      ((this.skills.textContent = ""),
        (this.total.textContent = ""),
        this.setDream(1),
        this.gear.set([]),
        this.avatarSeq++,
        m(this.avatar, null, Z));
    }
    ["setBaseLead"](an) {
      for (let ao of [this.baseLeft, this.baseRight])
        (ao.classList.toggle("zq-lead3", an === 3), ao.classList.toggle("zq-lead5", an === 5));
    }
    ["setGear"](an, ao) {
      an === this.selected && this.gear.set(ao);
    }
    ["setMore"](an) {
      an.id === this.selected && ((this.more = an), this.gear.setInlay(an.inlay));
    }
    ["setDream"](an) {
      this.dreamFill.style.width = (66 * Math.min(Math.max(an, 0), 100)) / 100 + "px";
    }
    ["setTotal"](an, ao) {
      this.total.textContent = "";
      let ap = (aq) => {
        for (let ar of String(Math.max(0, Math.trunc(aq))))
          this.total.appendChild(ak("span", "zq-digit zq-art-ride-value-" + ar));
      };
      (ap(an),
        ao > 0 &&
          (this.total.appendChild(ak("span", "zq-digit zq-digit-add zq-art-ride-value-add")),
          ap(ao)));
    }
    ["setInfo"](an) {
      if (an.id !== this.selected) return;
      if (
        ((this.info = an),
        this.swapButtons(an.status),
        this.setBaseLead(5),
        (this.baseLeft.textContent = ""),
        this.baseLeft.append(af(ak("span", ""), an.name, Q), "\x0a" + tt(an.quality)),
        an.skin)
      ) {
        let [as, au] = c(an.skin),
          av = af(ak("span", ""), as.text, Q);
        av.style.color = as.color;
        let aw = ak("span", "", "\x0a" + au.text);
        ((aw.style.color = au.color), this.baseLeft.append("\x0a", av, aw));
      }
      ((this.baseRight.textContent = ""),
        this.baseRight.append(ak("span", "", an.grade + a2("#级") + "\x0a" + an.cost)),
        (this.savvy.textContent = String(an.savvy)));
      let ao = Math.min(Math.max(an.expNow, 0), an.expMax);
      (this.expBar.setValue(ao, an.expMax), this.fightBar.setValue(an.fightNow, an.fightMax));
      let ap = 0,
        aq = 0;
      (an.pots.forEach((ax, ay) => {
        (this.potBars[ay].setValue(ax.now, ax.max, ax.extra), (ap += ax.now), (aq += ax.extra));
      }),
        this.setTotal(ap, aq),
        a4(this.addValues, an.adds.join("<br>")),
        a4(this.dreamValues, an.dreams.map((ax) => "+" + ax).join("<br>")),
        this.setSuper(an),
        this.setDream(an.dream),
        (this.skills.textContent = ""),
        an.skills.forEach((ax, ay) => {
          this.skills.appendChild(a3(ab(ax, this.deps.tip), 49 * ay, 0));
        }));
      let ar = ++this.avatarSeq;
      l(an.avatar).then((ax) => {
        ar === this.avatarSeq && m(this.avatar, ax, Z);
      });
    }
  };
export {
  qt as a,
  $ as b,
  rt as c,
  lt as d,
  Ct as e,
  tt as f,
  Rt as g,
  St as h,
  Mt as i,
  ct as j,
  J as k,
};
