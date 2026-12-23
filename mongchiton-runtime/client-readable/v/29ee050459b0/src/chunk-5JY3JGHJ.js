import { e, f as h, h as i } from "./chunk-FMDU6NXA.js";
import { a as n, b as o, c as p, l as q } from "./chunk-Q6UOY3MJ.js";
import { a as r, b as s, c as t, d as u, e as v, f as A } from "./chunk-7ANFNOD6.js";
import { f as B } from "./chunk-4VSFWX55.js";
import { a as H } from "./chunk-WYDR25XF.js";
import { a as S } from "./chunk-4STKYQAT.js";
import { e as T } from "./chunk-Y4HCLIUF.js";
import { a as V, e as a0 } from "./chunk-OIG7TE4W.js";
import { a, b as a1, d as a2 } from "./chunk-G4B32ENP.js";
import { a as a3, e as a4, f as a5 } from "./chunk-6FNWBOG3.js";
import { a as a6, b as a7, c as a8 } from "./chunk-ASOPM3FN.js";
import { i as a9 } from "./chunk-ENOQP7AN.js";
var d = Object.freeze({
    人物属性: "Thuộc tính",
    基础: "Cơ bản",
    查看: "Xem tin",
    查看信息: "Xem tin",
    "攻\u3000\u3000击": "Tấn công",
    "防\u3000\u3000御": "Phòng thủ",
    "暴\u3000\u3000击": "Bạo kích",
    "闪\u3000\u3000避": "Né tránh",
    攻击速度: "Tốc độ đánh",
    移动速度: "Tốc độ chạy",
    生命上限: "Sinh lực",
    内力上限: "Nội lực",
    体力上限: "Thể lực",
    等级在60级以上的玩家将拥有更多战斗属性:
      "Người chơi trên cấp 60 sẽ có thêm nhiều thuộc tính chiến đấu",
    无: "(không)",
    少林派: "Thiếu Lâm",
    全真教: "Toàn Chân",
    古墓派: "Cổ Mộ",
    桃花岛: "Đào Hoa",
    白驼山: "Bạch Đà",
    明教: "Minh Giáo",
    "很抱歉，不能查看自己": "Không thể xem chính mình",
    角色: "Nhân vật",
    功法: "Công pháp",
    兵器: "Binh khí",
    "很抱歉，未开启功能": "Tính năng hiện chưa mở",
    "很抱歉，只有14级以上玩家才可以获得暗器":
      "Người chơi cấp 14 trở lên mới có thể nhận được Ám Khí",
    坐骑: "Thú cưỡi",
    "OtherPlayerAttributeCanvas#其他玩家基本属性标题":
      "<textformat leading='0'>Tên:                                          Cấp:                                    Phái:<br>Bang:                               Phối ngẫu:                          Thành tựu:<br>Kinh nghiệm:                                    Chân khí:",
    "OtherPlayerAttributeCanvas#生命内力体力":
      "<textformat leading='2'>SL<br>NL<br>TL</textformat>",
    "OtherPlayerAttributeCanvas#武功境界经脉进度":
      "<textformat leading='10'>Võ học<br>Kinh mạch<br>Rèn luyện<br><u><a href='event:'>Thành tựu</a></u></textformat>",
    "OtherPlayerAttributeCanvas#密聊": "Tán     gẫu",
    "OtherPlayerAttributeCanvas#交易": "Giao  dịch ",
    "OtherPlayerAttributeCanvas#加友": "Thêm  bạn ",
    "OtherPlayerAttributeCanvas#组队": "Tổ      Đội",
    "OtherPlayerAttributeCanvas#崇拜一下": "Ấn    thích ",
    "OtherPlayerAttributeCanvas#鄙视一下": "Ấn   Ghét",
  }),
  C = [],
  y = null;
function ut(aa) {
  let ab = C.findIndex((ac) => ac.key === aa.key);
  (ab >= 0 ? (C[ab] = aa) : C.push(aa), C.sort((ac, ad) => ac.page - ad.page), y && y.added());
}
function L() {
  return C;
}
function ft(aa, ab, ac) {
  y && y.deliver(aa, ab, ac);
}
function mt(aa) {
  y = aa;
}
var ot = 30000,
  et = ["char", "kungfu", "weapon"],
  at = { char: "角色", kungfu: "功法", weapon: "兵器" },
  M = class {
    constructor(aa, ab) {
      ((this.body = aa),
        (this.opt = ab),
        (this.now = ab.now || (() => Date.now())),
        (this.info = null),
        (this.tab = "char"),
        (this.active = null),
        (this.items = new Map()),
        (this.got = new Map()));
      let ac = a("div", "lk-tabs");
      this.tabButtons = {};
      for (let ad of et) {
        let ae = a1("lk-tab", d[at[ad]], "", () => this.selectTab(ad));
        ((this.tabButtons[ad] = ae), ac.appendChild(ae));
      }
      (aa.appendChild(ac), (this.bar = ac), (this.menus = { char: ab.charMenu }));
      for (let af of ["kungfu", "weapon"]) {
        let ag = a("div", "cp-menu lk-menu hidden");
        ((this.menus[af] = ag), aa.appendChild(ag));
      }
      this.sync();
    }
    ["visible"](aa) {
      let ab = this.info;
      return !!ab && i(ab, aa.page) && ab.level >= aa.level;
    }
    ["permitted"](aa) {
      let ab = this.info;
      return !!ab && i(ab, aa.page);
    }
    ["item"](aa) {
      let ab = this.items.get(aa.key);
      return (
        ab ||
          ((ab = {
            button:
              aa.tab === "bar"
                ? a1("lk-tab lk-tab-bar", aa.label, "", () => this.ask(aa, 0, !0))
                : a1("cp-menu-btn lk-page-btn", aa.label, "", () => this.select(aa)),
            view: null,
            wrap: null,
          }),
          this.items.set(aa.key, ab)),
        ab
      );
    }
    ["view"](aa) {
      let ab = this.item(aa);
      if (!ab.view) {
        ab.view = aa.create({ ask: (ad) => this.ask(aa, ad, !0) });
        let ac = aa.host ? a("div", aa.host + " lk-host") : ab.view.root;
        (ac !== ab.view.root && ac.appendChild(ab.view.root),
          (ab.wrap = ac),
          a2(ab.view.root, !0),
          ab.view.root.classList.add("lk-wait"),
          this.body.appendChild(ac));
      }
      return ab.view;
    }
    ["sync"]() {
      let aa = L(),
        ab = { char: 0, kungfu: 0, weapon: 0 },
        ac = !1;
      for (let ad of aa) {
        let ae = this.item(ad);
        if (ad.tab === "bar") {
          (this.bar.appendChild(ae.button), a2(ae.button, !this.visible(ad)));
          continue;
        }
        let af = this.menus[ad.tab];
        if (!af) continue;
        ad.tab === "char" ? af.insertBefore(ae.button, this.opt.tail) : af.appendChild(ae.button);
        let ag = this.visible(ad);
        (a2(ae.button, !ag),
          ag && ab[ad.tab]++,
          ad.tab === "kungfu" && this.permitted(ad) && (ac = !0));
      }
      (a2(this.tabButtons.kungfu, !ac),
        this.active && !this.visible(this.active) && this.select(null),
        this.tab === "kungfu" && !ac && this.selectTab("char"),
        this.paintTabs());
    }
    ["paintTabs"]() {
      for (let aa of et)
        (this.tabButtons[aa].classList.toggle("is-down", aa === this.tab),
          a2(this.menus[aa], aa !== this.tab));
    }
    ["selectTab"](aa) {
      if (aa === "char") {
        ((this.tab = "char"), this.paintTabs(), this.select(null));
        return;
      }
      let ab = L().find((ac) => ac.tab === aa && this.visible(ac));
      if (!ab) {
        this.belowLevel(aa);
        return;
      }
      ((this.tab = aa), this.paintTabs(), this.select(ab));
    }
    ["belowLevel"](aa) {
      let ab = L().find((ac) => ac.tab === aa && this.permitted(ac));
      ab
        ? ab.low
          ? this.opt.notice(ab.low)
          : this.info && this.opt.ask(ab, ab.arg ? ab.arg() : 0)
        : this.opt.notice(d["很抱歉，未开启功能"]);
    }
    ["select"](aa) {
      if (aa && !this.visible(aa)) return;
      let ab = this.active;
      if (ab && ab !== aa) {
        let ae = this.items.get(ab.key);
        ae && ae.view && (a2(ae.view.root, !0), ae.view.setActive && ae.view.setActive(!1));
      }
      ((this.active = aa),
        a2(this.opt.basePage, !!aa),
        this.opt.baseBtn.classList.toggle("is-down", !aa));
      for (let [af, ag] of this.items) ag.button.classList.toggle("is-down", !!aa && af === aa.key);
      if (!aa) {
        this.tab !== "char" && ((this.tab = "char"), this.paintTabs());
        return;
      }
      aa.tab !== this.tab && ((this.tab = aa.tab), this.paintTabs());
      let ac = this.view(aa);
      (a2(ac.root, !1), ac.setActive && ac.setActive(!0));
      let ad = this.got.get(aa.key);
      (!ad || !this.info || ad.id !== this.info.id || this.now() - ad.at > ot) &&
        this.ask(aa, aa.arg ? aa.arg() : 0, !1);
    }
    ["ask"](aa, ab, ac) {
      this.info &&
        (ac || this.got.set(aa.key, { id: this.info.id, at: this.now() }), this.opt.ask(aa, ab));
    }
    ["deliver"](aa, ab, ac) {
      let ad = L().find((af) => af.key === aa);
      if (!ad || !this.info || ab !== this.info.id) return !1;
      this.got.set(aa, { id: ab, at: this.now() });
      let ae = this.view(ad);
      return (ae.show(ac, this.info), ae.root.classList.remove("lk-wait"), !0);
    }
    ["refused"](aa) {
      let ab = this.active,
        ac = ab && this.items.get(ab.key);
      ab &&
        ab.denied === aa &&
        ac &&
        ac.view &&
        ac.view.root.classList.contains("lk-wait") &&
        this.select(null);
    }
    ["setInfo"](aa) {
      let ab = !this.info || this.info.id !== aa.id;
      (ab && this.reset(),
        (this.info = aa),
        this.sync(),
        ab && this.active && this.ask(this.active, this.active.arg ? this.active.arg() : 0, !1));
    }
    ["reset"]() {
      this.got.clear();
      for (let aa of this.items.values())
        aa.view && (aa.view.clear(), aa.view.root.classList.add("lk-wait"));
    }
    ["close"]() {
      (this.select(null), (this.tab = "char"), this.paintTabs(), this.reset(), (this.info = null));
    }
  },
  ht = (aa, ab) => aa > 0 && !(ab > 0),
  rt = ["无", "少林派", "全真教", "古墓派", "桃花岛", "白驼山", "明教"],
  O = (aa) => d["OtherPlayerAttributeCanvas#" + aa];
function lt(aa) {
  return aa > 99999999 ? Math.trunc(aa / 100000000) + "TT" : String(aa);
}
var st = class {
  constructor(aa, ab, ac, ad) {
    ((this.items = ab),
      (this.tip = ac),
      (this.act = ad),
      (this.info = null),
      (this.root = a("div", "cp-window lk-win hidden")));
    let ae = a("div", "cp-title cp-skin lk-title");
    (ae.appendChild(a("span", "cp-title-text", d["人物属性"])),
      ae.appendChild(a1("cp-close", "", "", () => this.close())),
      this.root.appendChild(ae),
      this.enableDrag(ae));
    let af = a("div", "cp-body cp-skin");
    af.appendChild(a("div", "cp-menu-bar"));
    let ag = a("div", "cp-menu"),
      ah = a1("cp-menu-btn is-down", d["基础"], "", () => this.tabs.select(null)),
      ai = a1(
        "cp-menu-btn lk-power-btn",
        V["查看战斗力"],
        "",
        () => this.act.onPower && this.act.onPower(),
      ),
      aj = a1(
        "cp-menu-btn lk-compare-btn",
        "So sánh",
        "",
        () => this.act.onCompare && this.act.onCompare(),
      );
    (ag.append(ah, ai, aj),
      af.appendChild(ag),
      (this.awayNote = a("div", "lk-away hidden")),
      af.appendChild(this.awayNote));
    let ak = a("div", "cp-page lk-page");
    ((this.page = ak),
      (this.flag = new n(ak)),
      this.buildBars(ak),
      this.buildHeader(ak),
      (this.figure = new S()),
      ak.appendChild(this.figure.node),
      this.buildEquip(ak),
      this.buildCombat(ak),
      this.buildProgress(ak),
      this.buildButtons(ak),
      (this.star = new a0(aa)),
      this.star.node.classList.add("cp-star"),
      ak.appendChild(this.star.node),
      (this.detail = new T(aa)),
      (this.other = new p(ak, ac, { onShop: () => {}, onDetail: () => this.detail.toggle() })),
      (this.otherButton = this.other.makeButton(
        "lk-other-btn",
        () => o,
        (am) => this.act.onNotice && this.act.onNotice(am),
      )),
      ak.appendChild(this.otherButton),
      (this.pot = null),
      (this.nguon = new q(aa, {
        own: !1,
        tip: ac,
        items: () => this.items,
        neo: () => this.root,
        tieuDe: "Nguồn tiềm năng",
        onDong: () => this.nguonBtn.classList.remove("mo"),
      })),
      (this.nguonBtn = a1("cp-btn2 lk-btn-nguon lk-tn-nguon", "Nguồn tiềm năng", "", () => {
        (this.nguon.toggle(), this.nguonBtn.classList.toggle("mo", this.nguon.visible));
      })),
      ak.appendChild(this.nguonBtn));
    let al = this.other.root.querySelector(".cp-other-shop");
    (al && (al.disabled = !0),
      af.appendChild(ak),
      (this.tabs = new M(af, {
        basePage: ak,
        baseBtn: ah,
        charMenu: ag,
        tail: ai,
        ask: (am, an) => this.act.onAsk && this.act.onAsk(am, an),
        notice: (am) => this.act.onNotice && this.act.onNotice(am),
      })),
      this.root.appendChild(af),
      this.root.addEventListener("pointerdown", () => a9(this.root)),
      aa.appendChild(this.root));
  }
  ["field"](aa, ab, ac, ad) {
    let ae = a("div", "cp-tf " + ab);
    return ((ae.style.left = ac + "px"), (ae.style.top = ad + "px"), aa.appendChild(ae), ae);
  }
  ["enableDrag"](aa) {
    let ab = !1,
      ac = 0,
      ad = 0;
    (aa.addEventListener("pointerdown", (af) => {
      if (af.button !== 0 || (af.target && af.target.tagName === "BUTTON")) return;
      let ag = this.root.getBoundingClientRect();
      ((ab = !0),
        (ac = af.clientX - ag.left),
        (ad = af.clientY - ag.top),
        aa.setPointerCapture(af.pointerId));
    }),
      aa.addEventListener("pointermove", (af) => {
        if (!ab) return;
        let ag = this.root.getBoundingClientRect(),
          ah = Math.min(Math.max(af.clientX - ac, 0), Math.max(0, window.innerWidth - ag.width)),
          ai = Math.min(Math.max(af.clientY - ad, 0), Math.max(0, window.innerHeight - 40));
        ((this.root.style.left = ah + "px"), (this.root.style.top = ai + "px"));
      }));
    let ae = (af) => {
      ab && ((ab = !1), aa.releasePointerCapture(af.pointerId));
    };
    (aa.addEventListener("pointerup", ae), aa.addEventListener("pointercancel", ae));
  }
  ["buildHeader"](aa) {
    let ab = a4(O("其他玩家基本属性标题"), a3.BLUE20).lines.map((ap) =>
        ap
          .map((aq) => aq.t)
          .join("")
          .split(/\s{2,}/)
          .map((aq) => aq.trim())
          .filter(Boolean),
      ),
      ac = a("div", "cp-tf lk-head");
    ((ac.style.left = "20px"), (ac.style.top = "4px"));
    let ad = (ap, aq) => a("span", "lk-hl " + aq, ap || ""),
      ae = (ap) => a("span", "lk-hv " + ap),
      af = (ap) => {
        let aq = a("div", "lk-hrow"),
          ar = a("div", "lk-hab"),
          as = a("div", "lk-hc lk-hc-a"),
          au = a("div", "lk-hc lk-hc-b"),
          av = [ae("lk-hv1"), ae("lk-hv2"), ae("lk-hv3")];
        return (
          as.append(ad(ap[0], "lk-hl1"), av[0], ad(ap[1], "lk-hl2")),
          au.append(av[1], ad(ap[2], "lk-hl3")),
          ar.append(as, au),
          aq.append(ar, av[2]),
          ac.appendChild(aq),
          av
        );
      },
      [ag, ah, ai] = [ab[0] || [], ab[1] || [], ab[2] || []];
    (([this.nameValue, this.levelValue, this.partyValue] = af(ag)),
      ([this.guildValue, this.spouseValue, this.achieveValue] = af(ah)),
      this.nameValue.classList.add("cp-name"));
    let aj = a("div", "lk-hrow lk-hrow-bar"),
      ak = () => {
        let ap = a("div", "lk-hbar");
        ap.appendChild(a("div", "cp-bar-bg"));
        let aq = new A(v, 99, 5, { percent: !0 });
        return (ap.appendChild(aq.root), [ap, aq]);
      },
      [al, am] = ak(),
      [an, ao] = ak();
    ((this.expBar = am),
      (this.qiBar = ao),
      aj.append(ad(ai[0], "lk-hl1 lk-hc-exp"), al, ad(ai[1], "lk-hl3 lk-hc-qi"), an),
      ac.appendChild(aj),
      aa.appendChild(ac));
  }
  ["buildBars"](aa) {
    let ab = a("div", "cp-bars");
    for (let ac = 0; ac < 3; ac++)
      ab.appendChild(a("div", "cp-bar-bg cp-bar-bg-wide cp-bar-bg" + ac));
    ((this.hpBar = new A(r, 156, 7)),
      (this.mpBar = new A(s, 156, 7)),
      (this.ppBar = new A(u, 156, 7)),
      [this.hpBar, this.mpBar, this.ppBar].forEach((ad, ae) => {
        ((ad.root.style.left = "6px"),
          (ad.root.style.top = 3 + 15 * ae + "px"),
          ab.appendChild(ad.root));
      }),
      a5(this.field(ab, "cp-hp-title", -30, -5), a4(O("生命内力体力"), a3.BLUE20)),
      aa.appendChild(ab));
  }
  ["buildEquip"](aa) {
    let ab = a("div", "lk-equip");
    ((this.slotViews = new Map()), (this.worn = new Map()));
    for (let ad of Object.keys(H)) {
      let ae = Number(ad),
        af = a6("it-eslot lk-eslot");
      ((af.slot = ae),
        (af.root.style.left = H[ae][0] + "px"),
        (af.root.style.top = H[ae][1] + "px"),
        this.bindTip(af),
        ab.appendChild(af.root),
        this.slotViews.set(ae, af));
    }
    aa.appendChild(ab);
    let ac = a6("it-eslot lk-jade");
    ((ac.slot = e), this.bindTip(ac), aa.appendChild(ac.root), this.slotViews.set(e, ac));
  }
  ["bindTip"](aa) {
    let ab = this.items;
    if (!ab) return;
    let ac = aa.root;
    (ac.addEventListener("pointerenter", (ad) => {
      let ae = this.worn.get(aa.slot);
      ae &&
        ab.tooltip.show(
          ae.id,
          () => ab.describe(this.worn.get(aa.slot) || ae, "other", this.info ? this.info.name : ""),
          ad.clientX,
          ad.clientY,
          { anchor: ac },
        );
    }),
      ac.addEventListener("pointermove", (ad) => ab.tooltip.move(ad.clientX, ad.clientY)),
      ac.addEventListener("pointerleave", () => {
        ab.tooltip.anchor === ac && ab.tooltip.hide();
      }),
      ac.addEventListener("dragstart", (ad) => ad.preventDefault()));
  }
  ["buildCombat"](aa) {
    aa.appendChild(a("div", "cp-fight-title"));
    let ab =
      "<textformat leading='5'>" +
      ["攻　　击", "防　　御", "暴　　击", "闪　　避"].map((ac) => d[ac]).join("<br>") +
      "<br><font color='" +
      a3.GREEN +
      "\x27>" +
      d["攻击速度"] +
      "<br>" +
      d["移动速度"] +
      "</font></textformat>";
    (a5(this.field(aa, "lk-skill-title", 253, 82), a4(ab, a3.ORANGE)),
      (this.skillValue = this.field(aa, "cp-skill-value", 323, 82)),
      this.tip.attach(this.skillValue, "follow", () => this.skillTip()));
  }
  ["buildProgress"](aa) {
    let ab = this.field(aa, "lk-progress-title", 230, 207);
    a5(ab, a4(O("武功境界经脉进度"), a3.ORANGE));
    for (let ac of Array.from(ab.children))
      for (let ad of Array.from(ac.children))
        ad.style.textDecoration === "underline" &&
          (ad.classList.add("lk-link"), ad.addEventListener("click", () => this.act.onAchieve()));
    ((this.kungfuBar = new A(v, 100, 5)),
      (this.meridianBar = new A(v, 100, 5)),
      (this.liantiBar = new A(v, 100, 5)),
      (this.achieveBar = new A(v, 100, 5)),
      [
        [this.kungfuBar, 215],
        [this.meridianBar, 240],
        [this.liantiBar, 266],
        [this.achieveBar, 291],
      ].forEach(([ae, af]) => {
        ((ae.root.style.left = "290px"), (ae.root.style.top = af + "px"), aa.appendChild(ae.root));
      }),
      this.liantiBar.root.classList.add("lk-lianti-bar"),
      (this.liantiRow = ab.children[2]));
    for (let ae of [this.liantiBar.root, this.liantiRow])
      this.tip.attach(ae, "follow", () =>
        this.info && this.info.lianti && this.info.lianti.on ? a4(ct(this.info.lianti)) : null,
      );
    this.renderLianti(null);
  }
  ["renderLianti"](aa) {
    let ab = !!(aa && aa.on);
    ((this.liantiRow.style.display = ab ? "" : "none"),
      a2(this.liantiBar.root, !ab),
      (this.achieveBar.root.style.top = (ab ? 291 : 266) + "px"),
      ab
        ? (this.liantiBar.setValue(aa.pct, 100),
          (this.liantiBar.num.textContent = "Cấp " + aa.level + " · " + aa.pct + "%"))
        : this.liantiBar.setValue(0, 0));
  }
  ["buildButtons"](aa) {
    let ab = this.act,
      ac = (ad, ae, af) => aa.appendChild(a1("cp-btn2 " + ad, O(ae), "", af));
    (ac("lk-btn-like", "崇拜一下", () => ab.onLike()),
      ac("lk-btn-dislike", "鄙视一下", () => ab.onDislike()));
  }
  ["skillTip"]() {
    let aa = this.info;
    if (!aa) return null;
    let ab = [
      ["生命上限", aa.maxHp],
      ["内力上限", aa.mpMax],
      ["体力上限", aa.ppMax],
      ["攻　　击", aa.atk],
      ["防　　御", aa.def],
      ["暴　　击", aa.crit],
      ["闪　　避", aa.dodge],
      ["攻击速度", aa.attackSpeed],
      ["移动速度", aa.moveSpeed],
    ];
    return a4(ab.map(([ac, ad]) => d[ac] + "：" + ad).join("<br>"));
  }
  get ["visible"]() {
    return !this.root.classList.contains("hidden");
  }
  ["open"]() {
    (this.tabs.close(), this.clear(), a2(this.root, !1), a9(this.root));
  }
  ["close"]() {
    this.visible &&
      (this.other.hideNow(),
      this.detail.close(),
      this.nguon.close(),
      this.tip.hide(),
      this.items && this.items.tooltip.hide(),
      a2(this.root, !0),
      this.tabs.close(),
      this.act.onClose());
  }
  ["clear"]() {
    ((this.info = null), this.worn.clear());
    for (let aa of [
      this.nameValue,
      this.guildValue,
      this.levelValue,
      this.spouseValue,
      this.partyValue,
      this.achieveValue,
      this.skillValue,
    ])
      aa.textContent = "";
    for (let ab of [
      this.expBar,
      this.qiBar,
      this.hpBar,
      this.mpBar,
      this.ppBar,
      this.kungfuBar,
      this.meridianBar,
      this.achieveBar,
    ])
      ab.setValue(0, 0);
    (this.renderLianti(null),
      this.figure.clear(),
      this.flag.set(0),
      (this.awayNote.textContent = ""),
      a2(this.awayNote, !0),
      this.renderEquip(),
      this.other.hideNow(),
      this.other.setValues(0),
      this.other.setFight([0, 0, 0, 0, 0, 0, 0, 0]),
      this.setDetail([]),
      this.setPotential(null));
  }
  ["setPotential"](aa) {
    ((this.pot = aa || null),
      this.root.classList.toggle("lk-tn-on", !!this.pot),
      this.nguon.set(this.pot, this.info ? this.info.level : 0),
      this.pot || this.nguonBtn.classList.remove("mo"));
  }
  ["setDetail"](aa) {
    (this.other.setDetail(aa), this.detail.set(aa));
  }
  ["setInfo"](aa) {
    ((this.info = aa), this.worn.clear());
    for (let ab of aa.items) this.worn.set(ab.slot, ab);
    (this.star.set(aa.sets || []), this.setPotential(null), this.render(), this.tabs.setInfo(aa));
  }
  ["renderEquip"]() {
    let aa = [];
    for (let [ab, ac] of this.slotViews) {
      let ad = this.worn.get(ab) || null,
        ae = ad && this.items ? this.items.def(ad.id) : void 0;
      (ad && this.items && !ae && aa.push(ad.id),
        a7(ac, ae, ad, { mark: !1 }),
        a8(ac, ad),
        (ac.root.draggable = !1),
        ab === e && a2(ac.root, !ad));
    }
    aa.length > 0 && typeof this.items.askDefs == "function" && this.items.askDefs(aa);
  }
  ["render"]() {
    let aa = this.info;
    if (!aa) return;
    ((this.nameValue.textContent = aa.name),
      (this.guildValue.textContent = aa.guild),
      (this.levelValue.textContent = String(aa.level)),
      (this.spouseValue.textContent = aa.spouse),
      (this.partyValue.textContent = d[rt[aa.party]] || ""),
      (this.achieveValue.textContent = String(aa.achieve)),
      this.flag.set(aa.flag),
      ht(aa.level, aa.expNeed)
        ? (this.expBar.setType(t), this.expBar.setValue(0, 0))
        : (this.expBar.setType(v), this.expBar.setValue(aa.exp, aa.expNeed)),
      this.qiBar.setValue(aa.qi, aa.qiMax),
      this.hpBar.setValue(Math.floor(aa.hp), Math.floor(aa.maxHp)),
      this.mpBar.setValue(Math.floor(aa.mp), Math.floor(aa.mpMax)),
      this.ppBar.setValue(Math.floor(aa.pp), Math.floor(aa.ppMax)));
    let ab = [aa.atk, aa.def, aa.crit, aa.dodge, aa.attackSpeed, aa.moveSpeed];
    (a5(this.skillValue, {
      lines: ab.map((ac, ad) => [{ t: lt(ac), c: ad >= 4 ? a3.GREEN : a3.WHITE }]),
      leading: 5,
    }),
      this.kungfuBar.setValue(aa.kungfu, aa.kungfuMax),
      this.meridianBar.setValue(aa.meridian, aa.meridianMax),
      this.achieveBar.setValue(aa.achieve, aa.achieveMax),
      this.renderLianti(aa.lianti),
      this.other.setValues(aa.prestige),
      this.renderEquip(),
      this.figure.set("mid" + aa.body, aa.look),
      this.paintVong(),
      this.renderAway(aa));
  }
  ["paintVong"]() {
    this.info && B(this.figure, [this.info.vong || 0], !1);
  }
  ["renderAway"](aa) {
    let ab = pt(aa.away, aa.seen),
      ac = aa.seen > 0 && ab.length > 2 ? 2 : 0;
    (this.awayNote.replaceChildren(
      ...ab.map((ad, ae) => a("div", ae >= ab.length - ac ? "lk-away-time" : "lk-away-head", ad)),
    ),
      a2(this.awayNote, ab.length === 0));
  }
};
function ct(aa) {
  return "Rèn luyện cấp " + aa.level + ",\x20" + aa.pct + "%";
}
function pt(aa, ab) {
  if (aa !== h.Offline && aa !== h.Xserver) return [];
  let ac = aa === h.Xserver ? ["Đang ở", "Liên Server"] : ["Đang offline"],
    ad = new Date(ab);
  if (ab > 0 && !Number.isNaN(ad.getTime())) {
    let ae = (af) => String(af).padStart(2, "0");
    ac.push(
      "lần cuối lúc",
      ae(ad.getHours()) + ":" + ae(ad.getMinutes()),
      ae(ad.getDate()) + "/" + ae(ad.getMonth() + 1) + "/" + ad.getFullYear(),
    );
  }
  return ac;
}
export { d as a, ut as b, L as c, ft as d, mt as e, st as f, ct as g };
