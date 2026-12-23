import { a as d, b as e, j as g } from "./chunk-ASKQ7ZGO.js";
import {
  D as h,
  Va as k,
  Xa as m,
  ja as n,
  ka as o,
  la as s,
  ma as t,
  na as u,
  oa as w,
  pa as E,
  wa as N,
} from "./chunk-3TNL7DKS.js";
import {
  a as a0,
  b as a1,
  d as a2,
  e as a3,
  f as a4,
  h as a5,
  i as a6,
  n as a7,
  o as a8,
  q as a9,
  r as aa,
  s as ab,
  t as ac,
  u as ad,
  v as af,
  x as ag,
  y as ah,
} from "./chunk-OONJQ7AF.js";
import { b as ai } from "./chunk-XMENDNK5.js";
import { a as aj } from "./chunk-Q5AQQHQ5.js";
import { a as ak, b as al, e as am } from "./chunk-TALRHGFH.js";
import { g as an } from "./chunk-PI46AC43.js";
import { G as ao } from "./chunk-LJXN6APE.js";
import { a as ap, b as aq, f as ar } from "./chunk-QFW2SN56.js";
import { i as as, v as au } from "./chunk-ENOQP7AN.js";
import { x as av } from "./chunk-DUIZS5LM.js";
var xt = 423,
  Y = 20,
  V = 63,
  Ct = [200612, 200613],
  $ = class extends aj {
    constructor(aw, ax, ay) {
      (super(aw, {
        className: "zq-dan-win " + ay.cls,
        title: ay.title,
        skin: "panel",
        onClose: () => this.closed(),
      }),
        (this.deps = ax),
        (this.kind = ay.kind),
        (this.afterClose = ay.onClose || null),
        (this.selected = 0),
        (this.data = null),
        (this.avatarSeq = 0),
        (this.avatarBox = { cx: 296, cy: ay.avatarCy, boxW: 148, boxH: 84 }));
      let az = ak("div", "zq-dan");
      ((this.pane = az),
        az.appendChild(a7(ay.bg, 10, 22)),
        (this.avatar = ak("div", "zq-avatar")),
        az.appendChild(this.avatar),
        (this.count = a6("zq-white", 50, 28)),
        (this.listView = a4(ak("div", "zq-dan-list"), 15, 50, 142, 112)),
        (this.listBody = ak("div", "zq-dan-list-body")),
        this.listView.appendChild(this.listBody),
        az.append(this.count, this.listView),
        (this.scroll = new ao({
          parent: az,
          viewport: this.listView,
          content: this.listBody,
          x: 158,
          y: 50,
          height: 112,
        })),
        (this.gear = new e({ layout: d, items: ax.items })),
        az.appendChild(a4(this.gear.root, 185, 45)),
        (this.dream = ak("div", "zq-dream")),
        (this.dreamFill = ak("div", "zq-dream-fill")),
        this.dream.appendChild(this.dreamFill),
        ax.tip.attach(this.dream, () => g(this.data)),
        az.appendChild(this.dream),
        az.append(a6("zq-blue50", 198, 152, a3("#名称")), a6("zq-blue50", 338, 152, a3("#等级"))),
        (this.rideName = a6("zq-white", 230, 152)),
        (this.rideName.style.width = "108px"),
        (this.level = a6("zq-white", 368, 152)),
        az.append(this.rideName, this.level),
        this.body.appendChild(az),
        this.setDream(1));
    }
    ["label"](aw, ax, ay, az) {
      let aA = a6(aw, ax, ay, az);
      return (this.pane.appendChild(aA), aA);
    }
    ["closed"]() {
      (this.deps.tip.hide(), this.gear.hideTip(), this.afterClose && this.afterClose());
    }
    ["setDream"](aw) {
      this.dreamFill.style.width = (66 * Math.min(Math.max(aw, 0), 100)) / 100 + "px";
    }
    ["countText"](aw) {
      return aw;
    }
    ["defaultPick"](aw) {
      return aw.length > 0 ? aw[0].id : 0;
    }
    ["show"]() {
      let aw = !this.visible;
      (this.open(), aw && ((this.selected = 0), this.added()));
    }
    ["added"]() {
      this.loadList();
    }
    ["loadList"]() {
      let { list: aw, maxSlot: ax } = this.deps.mounts();
      (this.reset(), (this.count.textContent = this.countText(aw.length + "/" + ax)));
      let ay = this.defaultPick(aw);
      ((this.selected = 0),
        this.renderList(),
        this.scroll.update(aw.length * Y),
        ay > 0 && this.pick(ay, !1));
    }
    ["renderList"]() {
      let { list: aw, rideId: ax } = this.deps.mounts();
      this.listBody.textContent = "";
      for (let ay of aw)
        this.listBody.appendChild(
          ag(ay, {
            riding: ay.id === ax,
            on: ay.id === this.selected,
            onClick: () => this.pick(ay.id, !0),
          }),
        );
      this.listBody.style.height = aw.length * Y + "px";
    }
    ["pick"](aw, ax) {
      (ax && this.reset(),
        (this.selected = aw),
        (this.data = null),
        this.renderList(),
        this.deps.show(this.kind, aw));
    }
    ["mountsChanged"]() {
      if (!this.visible) return;
      let { list: aw, maxSlot: ax } = this.deps.mounts();
      if (
        ((this.count.textContent = this.countText(aw.length + "/" + ax)),
        this.selected > 0 && !aw.some((ay) => ay.id === this.selected))
      ) {
        this.loadList();
        return;
      }
      (this.renderList(), this.scroll.update(aw.length * Y, !0));
    }
    ["reselect"](aw) {
      let { list: ax } = this.deps.mounts();
      ax.some((ay) => ay.id === aw) && ((this.selected = aw), this.renderList());
    }
    ["reset"]() {
      (this.gear.set([]),
        (this.rideName.textContent = ""),
        (this.level.textContent = ""),
        (this.data = null));
    }
    ["onDan"](aw) {
      if (!this.visible || aw.kind !== this.kind || aw.id !== this.selected) return !1;
      ((this.data = aw),
        ai(this.rideName, aw.name, { w: 103, h: 20 }),
        (this.level.textContent = String(aw.grade)),
        this.gear.set(aw.gear),
        this.setDream(aw.dream));
      let ax = ++this.avatarSeq;
      return (
        m(this.avatar, null, this.avatarBox),
        k(aw.avatar).then((ay) => {
          ax === this.avatarSeq && m(this.avatar, ay, this.avatarBox);
        }),
        !0
      );
    }
  },
  Z = class extends aj {
    constructor(aw, ax, ay) {
      (super(aw, {
        className: "zq-dan-win zq-skill-list-win",
        title: a3("#坐骑技能大全"),
        skin: "panel",
        onClose: () => ax.hide(),
      }),
        (this.tip = ax),
        (this.onPick = ay),
        (this.host = aw),
        this.body.appendChild(a4(ak("div", "zq-box"), 10, 2, 402, 385)),
        (this.view = a4(ak("div", "zq-skill-list"), 13, 4, 400, 380)),
        (this.rows = ak("div", "zq-skill-list-body")),
        this.view.appendChild(this.rows),
        this.body.appendChild(this.view),
        (this.scroll = new ao({
          parent: this.body,
          viewport: this.view,
          content: this.rows,
          x: 398,
          y: 4,
          height: 380,
        })));
    }
    ["showSkills"](aw) {
      ((this.rows.textContent = ""),
        aw.forEach((ay, az) => {
          let aA = a4(ak("div", "zq-skill-row"), 3, V * az),
            aB = a4(ab(ay.id, this.tip), 15, 13),
            aC = "";
          ay.tuijian === 1
            ? (aC = "<font color='" + a0.GREEN + "'>【" + a3("#推荐骑乘坐骑学习") + "】</font>")
            : ay.tuijian === 2 &&
              (aC = "<font color='" + a0.YELLOW + "'>【" + a3("#推荐出战坐骑学习") + "】</font>");
          let aD = a3(ay.useway === 1 ? "#主动技能" : "#被动技能"),
            aE = a6(
              "zq-white zq-lead2",
              64,
              5,
              "<font color='" +
                a0.BLUE +
                "'>【" +
                ay.name +
                "】</font>【" +
                aD +
                "】" +
                aC +
                "<br>" +
                ay.desc,
              260,
            ),
            aF = a4(
              al("it-btn zq-abs", a3("#选择"), "", () => this.onPick(ay.id)),
              340,
              20,
            );
          (aA.append(a7("slot", 13, 11), aB, aE, aF, a4(ak("div", "zq-line"), 0, 61, 380)),
            this.rows.appendChild(aA));
        }),
        (this.rows.style.height = aw.length * V + "px"),
        this.scroll.update(aw.length * V));
      let ax =
        this.host && this.host.clientWidth > 0
          ? this.host.clientWidth
          : typeof window < "u"
            ? window.innerWidth
            : 0;
      ((this.root.style.left = Math.max(0, Math.round((ax - xt) / 2)) + "px"),
        (this.root.style.top = "0px"),
        this.open());
    }
  },
  j = class extends $ {
    constructor(aw, ax) {
      (super(aw, ax, {
        kind: n,
        cls: "zq-dan-skill",
        title: a3("#坐骑技能重置"),
        bg: "ride-skill-reset",
        avatarCy: 85,
        onClose: () => this.list.close(),
      }),
        (this.skill = 0),
        (this.newSkill = 0),
        (this.itemId = N.Skill),
        (this.count.textContent = a3("#携带数量 0/0")),
        this.label("zq-orange", 20, 4, a3("RideSkillResetPanel#0")),
        this.label("zq-orange", 20, 176, a3("RideSkillResetPanel#1")),
        this.label("zq-orange", 20, 254, a3("RideSkillResetPanel#2")),
        this.label("zq-green", 20, 363, a3("RideSkillResetPanel#技能丹仅限【麒麟】以上坐骑使用")),
        (this.skills = a4(ak("div", "zq-skills"), 23, 205)),
        (this.newFace = a4(ak("div", "zq-skills"), 22, 280)),
        (this.desc = a6("zq-white zq-lead8", 78, 286, "", 323)),
        this.pane.append(
          this.skills,
          this.newFace,
          this.desc,
          a4(
            al("it-btn zq-abs", a3("RideSkillResetPanel#查阅"), "", () => this.lookUp()),
            21,
            322,
          ),
          a4(
            al("it-btn2 zq-abs", a3("RideSkillResetPanel#确定重置"), "", () => this.confirm()),
            324,
            359,
          ),
        ),
        (this.list = new Z(aw, ax.tip, (ay) => this.setNewSkill(ay))));
    }
    ["setItem"](aw) {
      this.itemId = aw;
    }
    ["itemName"]() {
      let aw = this.deps.items(),
        ax = aw ? aw.def(this.itemId) : void 0;
      return ax ? ax.name : "";
    }
    ["reset"]() {
      (super.reset(), (this.skills.textContent = ""), (this.skill = 0), this.setNewSkill(0));
    }
    ["onDan"](aw) {
      return super.onDan(aw)
        ? (ac(
            this.skills,
            aw.skills.map((ax) => {
              let ay = ab(ax, this.deps.tip);
              return (
                ay.classList.add("zq-skill-pick"),
                ay.addEventListener("click", () => this.selectSkill(ax, ay)),
                an(ay),
                ay
              );
            }),
            { cols: 8, dx: 49, dy: 40, rows: 1 },
          ),
          !0)
        : !1;
    }
    ["selectSkill"](aw, ax) {
      this.skill = aw;
      for (let ay of this.skills.children) ay.classList.toggle("is-on", ay === ax);
    }
    ["lookUp"]() {
      this.list.showSkills(af().filter((aw) => !Ct.includes(aw.id)));
    }
    ["setNewSkill"](aw) {
      let ax = aw > 0 ? a2(aw) : void 0;
      if (((this.newSkill = ax ? aw : 0), (this.newFace.textContent = ""), !ax)) {
        this.desc.textContent = "";
        return;
      }
      (this.newFace.appendChild(ab(aw, this.deps.tip)),
        a5(
          this.desc,
          "【" +
            ax.name +
            "】  【" +
            a3(ax.useway === 1 ? "#主动技能" : "#被动技能") +
            "】<br>" +
            ax.desc,
        ));
    }
    ["confirm"]() {
      let aw = a2(this.skill),
        ax = a2(this.newSkill);
      if (!aw || !ax || this.selected <= 0) return;
      let ay = this.selected,
        az = a3("RideSkillResetPanel#KyNangDon", [
          this.rideName.textContent,
          aw.name,
          ax.name,
          this.itemName(),
        ]);
      this.deps.dialogs.alert(az, () => this.deps.resetSkill(ay, aw.id, ax.id, this.itemId), {
        ok: a3("RideSkillResetPanel#确定重置"),
        cancel: a3("RideSkillResetPanel#我再想想"),
        lead: 6,
      });
    }
  },
  yt = [
    [t, "RideQianNengDanPanel#进攻潜力", 213],
    [u, "RideQianNengDanPanel#防御潜力", 231],
    [E, "RideQianNengDanPanel#轻身潜力", 250],
    [w, "RideQianNengDanPanel#健体潜力", 268],
  ],
  Lt = { [t]: "#进攻", [u]: "#防御", [w]: "#健体", [E]: "#轻身" },
  X = class extends $ {
    constructor(aw, ax) {
      (super(aw, ax, {
        kind: o,
        cls: "zq-dan-pot",
        title: a3("#坐骑潜能丹"),
        bg: "ride-qianneng",
        avatarCy: 80,
      }),
        (this.type = t),
        (this.valueTotal = 0),
        (this.count.textContent = a3("RideQianNengDanPanel#0")),
        this.pane.append(a7("ride-value-title", 29, 194), a7("ride-value-title", 29, 311)),
        this.label("zq-orange", 20, 4, a3("RideQianNengDanPanel#1")),
        this.label("zq-orange", 20, 176, a3("RideQianNengDanPanel#2")),
        this.label("zq-orange", 20, 292, a3("RideQianNengDanPanel#3")),
        this.label("zq-green", 20, 363, a3("RideQianNengDanPanel#4")),
        (this.bars = {}),
        (this.radios = {}));
      for (let [ay, az, aA] of yt) {
        let aB = new ah(a3(az), () => this.check(ay));
        (this.pane.appendChild(a4(aB.root, 29, aA)), (this.radios[ay] = aB));
        let aC = new a8(156, 5);
        (this.pane.appendChild(a4(aC.root, 108, aA + 6 - (ay === E || ay === w ? 1 : 0))),
          (this.bars[ay] = aC));
      }
      ((this.preview = new a8(156, 5)),
        this.pane.appendChild(a4(this.preview.root, 108, 335)),
        (this.addTitle = this.label("zq-green", 48, 328, a3("RideQianNengDanPanel#攻击潜力"))),
        (this.total = a4(ak("div", "zq-total"), 122, 196)),
        (this.totalNext = a4(ak("div", "zq-total"), 122, 314)),
        this.pane.append(
          this.total,
          this.totalNext,
          a4(
            al("it-btn2 zq-abs", a3("RideQianNengDanPanel#增加潜能"), "", () => this.confirm()),
            328,
            360,
          ),
        ),
        this.setRadio(t));
    }
    ["countText"](aw) {
      return a3("RideQianNengDanPanel#携带数量 ") + aw;
    }
    ["setRadio"](aw) {
      this.type = aw;
      for (let [ax, ay] of Object.entries(this.radios)) ay.set(Number(ax) === aw);
      this.addTitle.textContent = this.radios[aw].text;
    }
    ["reset"]() {
      (super.reset(),
        this.radios && this.setRadio(t),
        this.avatarSeq++,
        m(this.avatar, null, this.avatarBox));
    }
    ["digits"](aw, ax, ay) {
      aw.textContent = "";
      let az = (aA) => {
        for (let aB of String(Math.max(0, Math.trunc(aA))))
          aw.appendChild(ak("span", "zq-digit zq-art-ride-value-" + aB));
      };
      (az(ax),
        ay !== null &&
          (aw.appendChild(ak("span", "zq-digit zq-digit-add zq-art-ride-value-add")), az(ay)));
    }
    ["onDan"](aw) {
      if (!super.onDan(aw)) return !1;
      let ax = 0,
        ay = 0;
      for (let az of [t, u, E, w]) {
        let aA = aw.pots[az];
        (this.bars[az].setValue(aA.now, aA.max, aA.extra), (ax += aA.now), (ay += aA.extra));
      }
      return (
        (this.valueTotal = ax),
        this.digits(this.total, ax, ay !== 0 ? ay : null),
        this.digits(this.totalNext, ax, ay !== 0 ? ay : null),
        this.check(this.type),
        !0
      );
    }
    ["check"](aw) {
      this.setRadio(aw);
      let ax = this.data;
      if (!ax) return;
      let ay = ax.pots[aw],
        az = 0;
      for (let aB of Object.keys(ax.pots)) az += ax.pots[aB].extra;
      let aA = ay.add + ay.extra;
      (this.preview.setValue(ay.now, ay.max, aA),
        aA !== 0 && this.digits(this.totalNext, this.valueTotal, ay.add + az));
    }
    ["confirm"]() {
      let aw = this.data;
      if (this.selected <= 0 || !aw) return;
      let ax = this.selected,
        ay = this.type,
        az = aw.pots[ay].add,
        aA = this.deps.items(),
        aB = aA ? aA.def(N.Pot) : void 0,
        { list: aC } = this.deps.mounts(),
        aD = aC.find((aF) => aF.id === ax),
        aE = a3("Mount_MainCharRideQiannengdanPanelMediator#您确认要将坐骑", [
          aD ? aD.name : aw.name,
          a3(Lt[ay]),
          az,
          az,
          aB ? aB.name : "",
        ]);
      this.deps.dialogs.alert(aE, () => this.deps.potPill(ax, N.Pot, ay));
    }
  },
  J = class extends $ {
    constructor(aw, ax) {
      (super(aw, ax, {
        kind: s,
        cls: "zq-dan-dream",
        title: a3("#坐骑梦幻丹"),
        bg: "ride-menghuandan",
        avatarCy: 80,
      }),
        this.label("zq-orange", 20, 4, a3("#1.请选择您需要增加梦幻度的坐骑")),
        (this.twoTip = this.label("zq-white", 20, 176, "")),
        (this.threeTip = this.label("zq-white", 20, 270, "")),
        this.label("zq-green", 20, 348, a3("#坐骑梦幻丹仅限【狮子】以上坐骑使用")),
        this.label("zq-green", 20, 363, a3("#坐骑进阶后使用梦幻丹提升的梦幻度保留")),
        this.pane.appendChild(
          a4(
            al("it-btn2 zq-abs", a3("#增加梦幻度"), "", () => {
              this.selected > 0 && ax.dreamPill(this.selected);
            }),
            283,
            359,
          ),
        ));
    }
    ["countText"](aw) {
      return a3("#携带数量") + "\x20" + aw;
    }
    ["statLines"](aw) {
      return (
        a3("#生命") +
        "+" +
        aw[0] +
        "，" +
        a3("#内力") +
        "+" +
        aw[1] +
        "，" +
        a3("#体力") +
        "+" +
        aw[2] +
        "，" +
        a3("#攻击") +
        "+" +
        aw[3] +
        "，" +
        a3("#防御") +
        "+" +
        aw[4] +
        "<br>" +
        a3("#暴击") +
        "+" +
        aw[5] +
        "，" +
        a3("#闪避") +
        "+" +
        aw[6] +
        "，" +
        a3("#攻速") +
        "+" +
        aw[7] +
        "，" +
        a3("#移速") +
        "+" +
        aw[8]
      );
    }
    ["onDan"](aw) {
      return super.onDan(aw)
        ? (a5(
            this.twoTip,
            "<font color='" +
              a0.ORANGE +
              "\x27>" +
              a3("#2：当前选中坐骑：") +
              "<font color='" +
              a0.YELLOW +
              "\x27>" +
              aw.name +
              "(" +
              aw.grade +
              a3("#级") +
              ")</font>        " +
              a3("#梦幻度：") +
              "<font color='" +
              a0.YELLOW +
              "'> " +
              aw.dream +
              "</font><br>" +
              a3("#当前梦幻度为您带来加成：") +
              "<br></font>" +
              this.statLines(aw.dreamNow),
          ),
          a5(
            this.threeTip,
            "<font color='" +
              a0.ORANGE +
              "\x27>" +
              a3("#3：使用一颗梦幻丹后，将为您额外带来加成：") +
              "<br></font>" +
              this.statLines(aw.dreamNext),
          ),
          !0)
        : !1;
    }
  },
  bt = class {
    constructor(aw, ax) {
      ((this.skill = new j(aw, ax)),
        (this.pot = new X(aw, ax)),
        (this.dream = new J(aw, ax)),
        (this.byKind = { [n]: this.skill, [o]: this.pot, [s]: this.dream }));
    }
    ["all"]() {
      return [this.skill, this.pot, this.dream];
    }
    ["openFor"](aw) {
      return aw === N.Skill
        ? (this.skill.visible ? this.skill.raise() : (this.skill.setItem(aw), this.skill.show()),
          !0)
        : aw === N.Pot
          ? (this.pot.visible && this.pot.close(), this.pot.show(), !0)
          : aw === N.Dream
            ? (this.dream.visible ? this.dream.raise() : this.dream.show(), !0)
            : !1;
    }
    ["onDan"](aw) {
      let ax = this.byKind[aw.kind];
      ax &&
        (ax.visible &&
          aw.id !== ax.selected &&
          !ax.deps.mounts().list.some((ay) => ay.id === ax.selected) &&
          ax.reselect(aw.id),
        ax.onDan(aw));
    }
    ["onDone"](aw, ax) {
      let ay = this.byKind[aw];
      !ay ||
        !ay.visible ||
        (ax !== ay.selected && ay.reselect(ax), ay.selected > 0 && ay.deps.show(aw, ay.selected));
    }
    ["mountsChanged"]() {
      for (let aw of this.all()) aw.mountsChanged();
    }
    ["closeAll"]() {
      for (let aw of this.all()) aw.visible && aw.close();
    }
  },
  Rt = "#ffd700",
  St = "#9933fa";
function qt(aw) {
  return String(aw || "").replace(/\s*\([^)]*\)\s*$/, "");
}
function $t(aw, ax) {
  let ay = qt(ax);
  if (!aw || aw.count <= 0) return a3("UpgradeAssembledSkillCanvas#只有[赤焰魔狮]以上");
  if (aw.count >= h)
    return a3("UpgradeAssembledSkillCanvas#龙鳞圣兽拥有四项组合技同时生效的使用能力", [
      ay,
      aw.count,
    ]);
  let az = a3("UpgradeAssembledSkillCanvas#当前坐骑拥有组合技能", [ay, aw.count]);
  return aw.nextName
    ? az +
        "<br><font color='" +
        St +
        "\x27>" +
        a3("UpgradeAssembledSkillCanvas#下阶坐骑拥有组合技能", [qt(aw.nextName), aw.nextCount]) +
        "</font>"
    : az;
}
var zt = [53008, 53010, 53012, 52001, 52002, 52003, 52004, 52005, 53019, 53021, 53023, 53025];
function ae(aw) {
  zt.splice(0, zt.length, ...aw);
}
function Et() {
  return [
    "在您将已掌握的武学技能图标拖入到骑乘的组合技能栏后，您在打怪或PK过程中，",
    "您所骑乘的坐骑就会自动配合您主动使用这些武学来攻击敌人。 您所拖入的武学必",
    "须是特别类武学；组合技命中敌人后，并不会造成攻击伤害，但会附加特殊武学的",
    "特殊效果。例如：【大金刚力】的击退效果，【点穴截脉】的定身效果，【五毒奇",
    "经】的中毒效果，【吸星大法】的吸血效果，【化功大法】的封内力效果，【绵骨",
    "大法】的封体力效果，【脱袍裂甲】的封防御力效果，【白手格刃】的封攻击力效果。",
    "您放入的武学技能越多，则将同时附加给敌人的负面效果也就会越多。",
  ]
    .map((aw) => a3("#" + aw))
    .join("\x20")
    .replace(/ {2,}/g, "\x20");
}
function Nt(aw, ax) {
  let ay = aw && aw.known ? aw.known(ax) : null;
  return { id: ax, isLearn: ay ? 1 : 0, level: (ay && ay.level) || 0 };
}
function Tt(aw, ax) {
  let ay = aw && aw.def ? aw.def(ax) : null;
  return ay && ay.icon > 0 ? av("/res/data/ico_jpg/icon_" + ay.icon + ".jpg") : "";
}
function kt(aw, ax, ay, az = !1) {
  let aA = ak("div", "zq-combo-strip"),
    aB = 47 * ax;
  ((aA.style.width = (az ? aB + 39 * ax : 180 * ax) + "px"),
    (aA.style.height = (az ? aB + 39 * ax : 39 * ax) + "px"));
  let aC = [];
  for (let aD = 0; aD < h; aD++) {
    let aE = az ? (aD % 2) * aB : aD * aB,
      aF = az ? (aD >> 1) * aB : 0,
      aG = a4(ak("div", "zq-combo-cell"), aE, aF, 39 * ax, 39 * ax);
    ((aG.style.backgroundSize = 180 * ax + "px " + 39 * ax + "px"),
      (aG.style.backgroundPosition = -aD * aB + "px 0"));
    let aH = ak("div", "zq-combo-icon"),
      aI = ak("div", "zq-combo-lv"),
      aJ = ak("div", "zq-combo-lock");
    (aG.append(aH, aI, aJ), aA.appendChild(aG));
    let aK = { cell: aG, icon: aH, lv: aI, lock: aJ, id: 0 };
    aC.push(aK);
    let aL = aw.bar();
    (aL &&
      aL.bindTip &&
      aL.bindTip(aG, () => (aK.id > 0 ? { skill: { id: aK.id, ...Nt(aL, aK.id) } } : null)),
      ay && ay(aD, aG));
  }
  return {
    root: aA,
    set(aM, aN) {
      let aO = aw.bar();
      aC.forEach((aP, aQ) => {
        let aR = !!aM && aQ < aM.count,
          aS = (aR && aM.skills[aQ]) || 0;
        ((aP.id = aS),
          aP.lock.classList.toggle("hidden", aR),
          aP.cell.classList.toggle("is-set", aS > 0),
          am(aP.icon, aS > 0 ? Tt(aO, aS) : ""),
          (aP.lv.textContent = aS > 0 && aN && aO && aO.levelText ? aO.levelText(aS) : ""));
      });
    },
  };
}
function re(aw, ax = 1, ay = !1) {
  let az = kt(aw, ax, void 0, ay);
  return (az.root.classList.add("is-view"), az);
}
function Dt(aw, ax, ay) {
  let az = a6(
    "zq-title14",
    aw,
    ax,
    "<font color='" + Rt + "\x27>" + a3("#组合技能") + "</font>",
    ay,
  );
  return (az.classList.add("zq-tc"), (az.style.position = "absolute"), az);
}
var wt = class {
    constructor(aw, ax, ay) {
      this.deps = ay;
      let az = 1;
      ((this.title = Dt(0, ax, 400)), (this.lead = a6("zq-yellow zq-tc", 0, ax + 19, "", 400)));
      let aA = a6("zq-orange", 12, ax + 38, a3("#请放入要组合的技能")),
        aB = a6("zq-green zq-combo-link", 290, ax + 38, "<u>" + a3("#组合技能说明") + "</u>");
      (aB.addEventListener("click", () => ay.guide(Et(), a3("#坐骑组合技能说明"))),
        (this.strip = kt(ay, az, (aD, aE) => this.bindCell(aD, aE))),
        a4(this.strip.root, 14, ax + 60));
      let aC = a6(
        "zq-green",
        214,
        ax + 58,
        a3("UpgradeAssembledSkillCanvas#坐骑组合技触发说明"),
        186,
      );
      (aw.append(this.title, this.lead, aA, aB, this.strip.root, aC), (this.current = null));
    }
    ["bindCell"](aw, ax) {
      let ay = () => this.deps.bar(),
        az = () => !!this.current && aw < this.current.count;
      (ax.addEventListener("dragover", (aA) => {
        let aB = ay();
        az() && aB && aB.dragSkill && aB.dragSkill() !== 0 && aA.preventDefault();
      }),
        ax.addEventListener("drop", (aA) => {
          aA.preventDefault();
          let aB = ay(),
            aC = aB && aB.takeDrop ? aB.takeDrop() : 0;
          aC && this.place(aw, aC);
        }),
        ax.addEventListener("mouseup", () => {
          let aA = ay();
          if (aA && aA.dragSkill && aA.dragSkill() !== 0) {
            let aB = aA.takeDrop();
            aB && this.place(aw, aB);
          }
        }),
        ax.addEventListener("click", () => {
          if (!az()) return;
          if (this.current.skills[aw]) {
            this.send(aw, 0);
            return;
          }
          let aA = ay(),
            aB = aA && aA.picked ? aA.picked() : 0;
          aB && (aA.clearPick && aA.clearPick(), this.place(aw, aB));
        }));
    }
    ["place"](aw, ax) {
      !this.current ||
        aw >= this.current.count ||
        this.current.skills[aw] === ax ||
        this.send(aw, ax);
    }
    ["send"](aw, ax) {
      let ay = this.deps.mount();
      ay && this.deps.send(ay.id, aw + 1, ax);
    }
    ["render"]() {
      let aw = this.deps.mount(),
        ax = aw ? this.deps.combo(aw.id) : null;
      ((this.current = ax), a5(this.lead, $t(ax, aw ? aw.name : "")), this.strip.set(ax, !0));
    }
  },
  Pt = 25,
  At = 34,
  v = class {
    constructor(aw, ax) {
      if (
        ((this.shade = ak("div", "zq-shade hidden")),
        (this.root = ak("div", "zq-dialog zq-dialog-" + ax.kind + "\x20" + ax.cls)),
        (this.root.style.width = ax.w + "px"),
        (this.root.style.height = ax.h + "px"),
        (this.root.style.marginLeft = -Math.round(ax.w / 2) + "px"),
        (this.root.style.marginTop = -Math.round(ax.h / 2) + "px"),
        (this.onClose = null),
        ax.kind === "menu")
      )
        ((this.body = ak("div", "zq-dialog-body zq-dialog-menu-body")),
          this.root.appendChild(this.body));
      else {
        let ay = ax.kind === "second",
          az = ak("div", ay ? "it-prompt-head it-skin" : "it-head it-skin");
        (az.appendChild(ak("span", ay ? "it-prompt-title" : "it-title-text", ax.title || "")),
          az.appendChild(al("it-close", "Đóng", "", () => this.close())),
          (this.body = ak("div", "zq-dialog-body it-skin")),
          (this.body.style.top = (ay ? Pt : At) - 1 + "px"),
          this.root.append(az, this.body));
      }
      (this.shade.appendChild(this.root), aw.appendChild(this.shade));
    }
    ["open"]() {
      (this.shade.classList.remove("hidden"), as(this.shade), au(this.root));
    }
    ["close"]() {
      if (this.shade.classList.contains("hidden")) return;
      this.shade.classList.add("hidden");
      let aw = this.onClose;
      ((this.onClose = null), aw && aw());
    }
    get ["visible"]() {
      return !this.shade.classList.contains("hidden");
    }
  },
  gt = class {
    constructor(aw) {
      ((this.root = aw), (this.made = {}), (this.alertBox = null));
    }
    ["closeAll"]() {
      this.alertBox && (this.alertBox.close(), (this.alertBox = null));
      for (let aw of Object.values(this.made)) ((aw.onClose = null), aw.close());
    }
    ["alert"](aw, ax, ay = {}) {
      this.alertBox && this.alertBox.close();
      let az = ak("div", "zq-alert-rich" + (ay.lead ? " zq-lead" + ay.lead : ""));
      (a5(az, aw),
        (this.alertBox = ar({
          root: this.root,
          cls: "zq-alert",
          text: az,
          buttons: [{ label: ay.ok || ap, run: ax }, { label: ay.cancel || aq }],
        })));
    }
    ["guide"](aw, ax) {
      this.alertBox && this.alertBox.close();
      let ay = ak("div", "zq-alert-rich zq-lead4");
      (a5(ay, aw),
        (this.alertBox = ar({
          root: this.root,
          cls: "zq-alert zq-guide",
          title: ax,
          text: ay,
          buttons: [{ label: ap }],
        })));
    }
    ["pickMount"](aw, ax) {
      this.alertBox && this.alertBox.close();
      let ay = ak("div", "zq-alert-rich zq-pick");
      ay.append(ak("div", "zq-pick-head", "Chọn thú cưỡi nhận exp:"));
      for (let az of aw) {
        let aA = ak("div", "zq-row zq-pick-row", az.name + " (cấp " + az.grade + ")");
        (aA.addEventListener("click", () => {
          (this.alertBox && (this.alertBox.close(), (this.alertBox = null)), ax(az.id));
        }),
          ay.appendChild(aA));
      }
      this.alertBox = ar({ root: this.root, cls: "zq-alert", text: ay, buttons: [{ label: aq }] });
    }
    ["release"](aw, ax) {
      let ay = this.made.release;
      (ay ||
        ((ay = new v(this.root, {
          cls: "zq-release",
          title: a3("#坐骑放生"),
          w: 254,
          h: 236,
          kind: "second",
        })),
        (ay.ask = a6("zq-white", 12, 8, "", 230)),
        (ay.warn = a6("zq-orange zq-lead3", 12, 35, a3("ReleaseRidePanel#放生后"), 230)),
        ay.body.append(a7("ride-release", 6, 2), ay.ask, ay.warn),
        (ay.ok = a4(
          al("it-btn2 zq-abs", a3("#确定"), "", () => {
            let az = ay.run;
            (ay.close(), az && az());
          }),
          36,
          183,
        )),
        ay.body.append(
          ay.ok,
          a4(
            al("it-btn2 zq-abs", a3("#取消"), "", () => ay.close()),
            158,
            183,
          ),
        ),
        (this.made.release = ay)),
        (ay.run = aw),
        a5(
          ay.ask,
          a3("#您希望将该坐骑放生吗？") + (ax ? "<br>" + ax.name + " - cấp " + ax.grade : ""),
        ),
        (ay.warn.style.top = ax ? "52px" : "35px"),
        ay.open());
    }
    ["skillStudy"](aw, ax, ay) {
      let az = this.made.study;
      (az ||
        ((az = new v(this.root, {
          cls: "zq-study",
          title: a3("RideSkillStudyPanel#学习坐骑技能"),
          w: 254,
          h: 210,
          kind: "second",
        })),
        (az.face = new a9("zq-study-face", aw)),
        a4(az.face.root, 18, 42),
        az.body.append(
          a7("ride-skill-study", 6, 33),
          a6("zq-white", 15, 15, a3("RideSkillStudyPanel#坐骑学习技能")),
          a6("zq-green", 60, 44, a3("RideSkillStudyPanel#确定坐骑学习技能")),
          a6("zq-orange zq-lead2", 10, 88, a3("RideSkillStudyPanel#坐骑技能学习面板注意1")),
          az.face.root,
          a4(
            al("it-btn2 zq-abs", a3("#确定"), "", () => {
              let aA = az.run;
              (az.close(), aA && aA());
            }),
            30,
            156,
          ),
          al("it-btn2 zq-abs zq-study-cancel", a3("#取消"), "", () => az.close()),
        ),
        (this.made.study = az)),
        az.face.set(ax, 1, !1),
        (az.run = ay),
        az.open());
    }
    ["levelLess"](aw, ax, ay) {
      let az = this.made.levelLess;
      (az ||
        ((az = new v(this.root, {
          cls: "zq-levelless",
          title: a3("#等级不足"),
          w: 228,
          h: 160,
          kind: "second",
        })),
        (az.name = a6("zq-white", 16, 10)),
        (az.note = a6("", 16, 40, "", 200)),
        az.body.append(
          a7("level-deficiency", 6, 2),
          az.name,
          az.note,
          a4(
            al("it-btn2 zq-abs", a3("#继续进阶"), "", () => {
              let aA = az.run;
              (az.close(), aA && aA());
            }),
            30,
            105,
          ),
          al("it-btn2 zq-abs zq-levelless-cancel", a3("#取消"), "", () => az.close()),
        ),
        (this.made.levelLess = az)),
        (az.name.textContent = a3("#成功进阶后的新坐骑：") + aw),
        a5(
          az.note,
          "<font color='" +
            a0.GREEN +
            "\x27>" +
            a3("UpgradeLevelLessPanel#坐骑进阶提醒", [ax, a0.GREEN]),
        ),
        (az.run = ay),
        az.open());
    }
    ["noCharm"](aw, ax = "") {
      let ay = this.made.noCharm;
      if (!ay) {
        ((ay = new v(this.root, { cls: "zq-nocharm", w: 0, h: 0, kind: "menu" })),
          (ay.root.style.width = ""),
          (ay.root.style.height = ""),
          (ay.root.style.marginLeft = ""),
          (ay.root.style.marginTop = ""));
        let az = a6(
          "zq-lead6 zq-nocharm-text",
          5,
          15,
          "<font color='" +
            a0.YELLOW +
            "\x27>" +
            a3("#您的坐骑在炼骨进阶时将承受着极大的痛苦：") +
            "</font><br><font color='" +
            a0.RED +
            "\x27>" +
            a3("#如果您没有放入进阶符的话，坐骑的悟性，技能，品级均会重新生成。") +
            "</font><br><font color='" +
            a0.GREEN +
            "\x27>" +
            a3("#如果您放入了进阶符，则坐骑的悟性，技能，品级均保持不变进阶。") +
            "</font><br><br><font color='" +
            a0.RED +
            "\x27>" +
            a3("#您当前选择没有使用进阶符，您确认这样操作吗？") +
            "</font><br>",
        );
        ay.check = new aa("zq-nocharm-check", () => {});
        let aA = (aD) => {
            let aE = ay.run;
            ((ay.run = null), ay.close(), aE && aE(aD, ay.check.on));
          },
          aB = ak("div", "zq-nocharm-buttons");
        aB.append(
          al("it-btn2", a3("#确定"), "", () => aA(!0)),
          al("it-btn2 zq-dialog-close", a3("#取消"), "", () => aA(!1)),
        );
        let aC = ak("div", "zq-nocharm-checkrow");
        (aC.append(ay.check.root, ak("span", "zq-white", a3("#下次不弹出本提示"))),
          (ay.loss = ak("div", "zq-red zq-nocharm-loss")),
          (ay.checkRow = aC),
          ay.body.append(az, ay.loss, aB, aC),
          (this.made.noCharm = ay));
      }
      ((ay.loss.textContent = ax),
        ay.loss.classList.toggle("hidden", !ax),
        ay.checkRow.classList.toggle("hidden", !!ax),
        ay.check.set(!1),
        (ay.run = aw),
        ay.open());
    }
    ["feedTip"](aw) {
      let ax = this.made.feedTip;
      (ax ||
        ((ax = new v(this.root, {
          cls: "zq-feedtip",
          title: a3("#坐骑驯养"),
          w: 314,
          h: 285,
          kind: "panel-btn",
        })),
        ax.body.append(
          a6("zq-white", 20, 10, a3("RideFeedTipPanel#炼骨进阶提示")),
          a4(ak("div", "zq-line"), 10, 79, 295),
          a6("zq-green", 20, 89, a3("RideFeedTipPanel#祝福值提示")),
          a4(ak("div", "zq-line"), 10, 143, 295),
          a6("zq-red", 60, 153, a3("RideFeedTipPanel#特别公告1")),
          a7("ride-exclamation", 22, 170),
          a4(
            al("it-btn2 zq-abs", a3("#我明白了"), "", () => ax.close()),
            30,
            220,
          ),
          al("it-btn2 zq-abs zq-feedtip-go", a3("#继续进阶"), "", () => {
            let ay = ax.run;
            ((ax.run = null), ax.close(), ay && ay());
          }),
        ),
        (this.made.feedTip = ax)),
        (ax.run = aw || null),
        ax.open());
    }
    ["godBone"](aw) {
      let ax = this.made.godBone;
      (ax ||
        ((ax = new v(this.root, {
          cls: "zq-godbone",
          title: a3("#神奇炼骨丹"),
          w: 363,
          h: 411,
          kind: "panel",
        })),
        ax.body.append(
          a6(
            "zq-white zq-lead5",
            15,
            10,
            a3("ShenQiLianGuDanPanel#神奇炼骨丹活动说明1", [
              a0.GREEN,
              a0.RED,
              a0.YELLOW,
              a0.WHITE,
              a0.RED,
              a0.RED,
            ]),
          ),
          a4(ak("div", "zq-line"), 10, 205, 342),
          a7("ride-exclamation", 23, 252),
          a4(ak("div", "zq-line"), 10, 325, 342),
          a4(
            al("it-btn2 zq-abs", a3("#立即使用"), "", () => {
              let ay = ax.run;
              ((ax.run = null), ax.close(), ay && ay());
            }),
            50,
            335,
          ),
          al("it-btn2 zq-abs zq-godbone-later", a3("#稍后使用"), "", () => ax.close()),
        ),
        (this.made.godBone = ax)),
        (ax.run = aw),
        ax.open());
    }
    ["shenQiZiZhi"](aw) {
      let ax = this.made.shenQiZiZhi;
      (ax ||
        ((ax = new v(this.root, { cls: "zq-shenqizizhi", w: 365, h: 360, kind: "panel" })),
        ax.body.append(
          a6(
            "zq-white zq-lead5",
            15,
            10,
            a3("ShenQiZiZhiDan#神奇资质丹活动说明", [
              a0.GREEN,
              a0.RED,
              a0.YELLOW,
              a0.ORANGE,
              "#9933fa",
              a0.WHITE,
              a0.RED,
            ]),
          ),
          ...[48, 176, 207, 256].map((ay) => a4(ak("div", "zq-line"), 10, ay, 344)),
          a4(
            al("it-btn2 zq-abs", a3("#立即使用"), "", () => {
              let ay = ax.run;
              ((ax.run = null), ax.close(), ay && ay());
            }),
            50,
            290,
          ),
          al("it-btn2 zq-abs zq-shenqizizhi-later", a3("#稍后使用"), "", () => ax.close()),
        ),
        (this.made.shenQiZiZhi = ax)),
        (ax.run = aw),
        ax.open());
    }
  },
  Ot = ["#青龙", "#白虎", "#朱雀", "#玄武"],
  _t = ["#兑换青龙", "#兑换白虎", "#兑换朱雀", "#兑换玄武"],
  Bt = ["#青龙(圣兽)", "#白虎(圣兽)", "#朱雀(圣兽)", "#玄武(圣兽)"],
  It = 100,
  Mt = 8888,
  tt = 36,
  Ft = 108;
function Gt(aw) {
  return a3(Bt[aw - 1]);
}
function Qt(aw) {
  return av("/res/ui/sishenshou/" + aw + ".png");
}
function Ut(aw, ax) {
  return [0, 1, 2, 3].map((ay) => {
    let az = aw && aw.items[ay];
    if (!az || !(az.item > 0)) return { item: 0, need: 0, have: 0, ok: !1 };
    let aA = ax(az.item);
    return { item: az.item, need: az.need, have: aA, ok: aA >= az.need };
  });
}
function Kt(aw) {
  let ax = aw && aw.items[0] ? aw.items[0].need : Mt,
    ay = aw ? aw.dream : It;
  return a3("RideJiaohuanShenshouPanel#选择坐骑框内的，该坐骑的总梦幻度达到%，", [
    a3("#龙鳞圣兽（传说）"),
    ay,
    ax,
    a3("#圣兽"),
  ]);
}
var et = class {
    constructor(aw) {
      ((this.deps = aw),
        (this.mounts = []),
        (this.selected = 0),
        (this.info = null),
        (this.view = 1));
    }
    ["countOf"](aw) {
      let ax = this.deps.items();
      return ax && ax.store ? ax.store.countOf(aw) : 0;
    }
    ["slots"]() {
      return Ut(this.info && this.info.id === this.selected ? this.info : null, (aw) =>
        this.countOf(aw),
      );
    }
    ["setList"](aw, ax) {
      ((this.mounts = aw || []),
        ax &&
          (this.mounts.some((ay) => ay.id === this.selected)
            ? this.drawList()
            : this.select(this.mounts.length ? this.mounts[0].id : 0)));
    }
    ["select"](aw) {
      ((this.selected = aw),
        (this.info = null),
        this.drawList(),
        this.drawInfo(),
        aw > 0 && this.deps.info(aw));
    }
    ["setInfo"](aw) {
      aw && aw.id === this.selected && ((this.info = aw), this.drawInfo());
    }
    ["done"](aw, ax) {
      ax && this.mounts.some((ay) => ay.id === aw) && this.select(aw);
    }
    ["show"](aw) {
      aw !== this.view && ((this.view = aw), this.drawAvatar());
    }
    ["change"](aw) {
      let ax = this.slots()[aw - 1];
      this.selected > 0 && ax && ax.ok && this.deps.change(this.selected, aw);
    }
    ["reset"]() {
      ((this.selected = 0), (this.info = null));
    }
    ["drawList"]() {}
    ["drawInfo"]() {}
    ["drawAvatar"]() {}
  },
  vt = class extends aj {
    constructor(aw, ax) {
      (super(aw, {
        className: "zq-super-win",
        title: a3("#坐骑驯养"),
        skin: "panel",
        onClose: () => this.closed(),
      }),
        (this.deps = ax));
      let ay = new et(ax);
      ((ay.drawList = () => this.drawList()),
        (ay.drawInfo = () => this.drawInfo()),
        (ay.drawAvatar = () => this.drawAvatar()),
        (this.core = ay));
      let az = ak("div", "zq-super");
      (az.appendChild(a7("super-ui", 10, 2)),
        (this.pic = a4(ak("img", "zq-super-pic"), 160, 0, 206, 130)),
        (this.pic.alt = ""),
        (this.pic.draggable = !1),
        (this.name = a6("zq-orange zq-13 zq-super-name", 148, 5)),
        (this.list = a4(ak("div", "zq-list zq-super-list"), 11, 4, 105, Ft)),
        (this.listBody = ak("div", "zq-list-body zq-super-body")),
        this.list.appendChild(this.listBody),
        (this.guide = a6("zq-orange zq-super-guide", 14, 120, "", 118)),
        az.append(this.pic, this.name, this.list, this.guide),
        (this.scroll = new ao({
          parent: az,
          viewport: this.list,
          content: this.listBody,
          x: 117,
          y: 3,
          height: 110,
        })));
      let aA = a4(ak("div", "zq-super-c1"), 142, 129),
        aB = [10, 72, 130, 193],
        aC = [0, 61, 121, 182],
        aD = [12, 74, 135, 196];
      ((this.faces = []), (this.changes = []));
      for (let aE = 1; aE <= 4; aE++) {
        let aF = al("it-btn2 zq-abs zq-super-namebtn", a3(Ot[aE - 1]), "", () => ay.show(aE));
        ((aF.dataset.n = String(aE)),
          aA.appendChild(a4(aF, aB[aE - 1], 6)),
          aA.appendChild(a7("slot", 15 + aC[aE - 1], 33)));
        let aG = new a9("zq-super-face", ax.items);
        (a4(aG.root, 15 + aC[aE - 1] + 2, 35), aA.appendChild(aG.root), this.faces.push(aG));
        let aH = al("it-btn zq-abs zq-super-change", a3(_t[aE - 1]), "", () => ay.change(aE));
        ((aH.dataset.n = String(aE)),
          ad(aH, !1),
          aA.appendChild(a4(aH, aD[aE - 1], 75)),
          this.changes.push(aH));
      }
      (az.appendChild(aA), this.body.appendChild(az), this.drawAvatar(), this.drawInfo());
    }
    ["toggle"](aw) {
      if (this.visible) {
        this.close();
        return;
      }
      (this.open(), this.deps.sound && this.deps.sound(!0), this.core.setList(aw, !0));
    }
    ["setList"](aw) {
      this.core.setList(aw, this.visible);
    }
    ["closed"]() {
      (this.core.reset(), this.deps.sound && this.deps.sound(!1));
    }
    ["drawList"]() {
      let aw = this.core;
      this.listBody.textContent = "";
      for (let ax of aw.mounts) {
        let ay = ak("div", "zq-row zq-super-row" + (ax.id === aw.selected ? " is-on" : ""));
        ay.dataset.id = String(ax.id);
        let az = a1[ax.quality] || a0.WHITE,
          aA = ai(ak("span", "zq-super-rname"), ax.name, { w: 82, h: tt - 4, line: tt }),
          aB = ak("span", "zq-super-rlv", String(ax.grade));
        ((aA.style.color = az),
          (aB.style.color = az),
          ay.append(aA, aB),
          ay.addEventListener("click", () => aw.select(ax.id)),
          this.listBody.appendChild(ay));
      }
      this.scroll.update(aw.mounts.length * tt, !0);
    }
    ["drawInfo"]() {
      (this.core.slots().forEach((aw, ax) => {
        (this.faces[ax].set(aw.item, aw.have, !1), ad(this.changes[ax], aw.ok));
      }),
        a5(this.guide, Kt(this.core.info)));
    }
    ["drawAvatar"]() {
      let aw = this.core.view;
      (a5(this.name, Gt(aw)), (this.pic.src = Qt(aw)));
    }
    ["refresh"]() {
      this.visible && this.drawInfo();
    }
  };
export {
  bt as a,
  gt as b,
  $t as c,
  zt as d,
  ae as e,
  Et as f,
  Nt as g,
  Tt as h,
  re as i,
  Dt as j,
  wt as k,
  Ot as l,
  _t as m,
  Gt as n,
  Qt as o,
  Kt as p,
  et as q,
  vt as r,
};
