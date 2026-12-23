import {
  a as e,
  b as h,
  c as l,
  d as m,
  e as n,
  f as o,
  g as p,
  h as r,
  i as s,
  j as t,
  k as u,
  l as w,
  m as C,
  n as J,
  o as K,
  p as N,
  q as W,
  u as a0,
  v as a1,
  w as a2,
} from "./chunk-ANTIP6EH.js";
import { c as a3, f as a4 } from "./chunk-6W54ZZM5.js";
import {
  A as a5,
  C as a6,
  D as a7,
  E as a8,
  G as a9,
  M as aa,
  R as ab,
  r as ac,
  s as ad,
  t as ae,
  w as af,
} from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { a as ag } from "./chunk-44FOJDOK.js";
import {
  W as ah,
  X as ai,
  Y as aj,
  Z as ak,
  _ as al,
  n as am,
  o as an,
  p as ao,
  q as ap,
  r as aq,
  s as ar,
  t as as,
  va as au,
} from "./chunk-W452CKSA.js";
import "./chunk-HK34K3E6.js";
import "./chunk-M7UMLH45.js";
import { d as av, e as aw } from "./chunk-F5NKVFOB.js";
import { l as ax } from "./chunk-PLARAXIY.js";
import { i as ay } from "./chunk-KSZHFDRR.js";
import "./chunk-6KYLOUH7.js";
import "./chunk-6XJ2E2W6.js";
import "./chunk-HROAJWRT.js";
import "./chunk-UHNAHVYH.js";
import "./chunk-KWP3NJEU.js";
import { l as az, m as aA } from "./chunk-PI46AC43.js";
import "./chunk-77CHULEZ.js";
import "./chunk-NOBUJN2N.js";
import "./chunk-YHLXW6RY.js";
import { e as aB } from "./chunk-LJXN6APE.js";
import "./chunk-XED3VBF3.js";
import "./chunk-OHRQIGPL.js";
import "./chunk-R5MHLD4X.js";
import "./chunk-QFW2SN56.js";
import { i as aC } from "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
var Et = 4;
function At(aD, aE) {
  aD.style.backgroundImage = aE ? 'url("' + aE + "\x22)" : "";
}
var I = class {
    constructor(aD) {
      this.env = aD;
      let aE = aD.store;
      ((this.lookId = 0), (this.editing = !1));
      let aF = a5({
        tieuDe: ai("帮会"),
        x: 86,
        y: 51,
        w: 1108,
        h: 625,
        tieuDeW: 385,
        ten: "mbh-info",
        onDong: () => this.onClose(),
      });
      ((this.win = aF),
        (this.p = n(aF, { onOpen: () => this.refresh(), onClose: () => this.onClose() })));
      let aG = aF.el;
      (a7({ x: 94, y: 87, w: 1088, h: 579, vao: aG }), e(aG, "nen-info", 294, 97, 900, 559));
      let aH = (aL, aM) => () => (this.isOwn() ? aM() : aD.say(aL)),
        aI = [
          ["帮会列表", () => aD.toggle("list")],
          [
            "帮会旗帜",
            aH(ai("Banghui_BanghuiInfoPanelMediator#您不能查看其他帮会的旗帜信息"), () =>
              aD.actions.openFlag(),
            ),
          ],
          [
            "帮会武学",
            aH(ai("Banghui_BanghuiInfoPanelMediator#您不能查看其他帮会的帮会武学"), () =>
              aD.toggle("kungfu"),
            ),
          ],
          ["帮会任务", aH(ai("您不能查看其他帮会的帮会任务"), () => aD.actions.openPanel("task"))],
          [
            "帮会贡献",
            aH(ai("Banghui_BanghuiInfoPanelMediator#您不能查看其他帮会的帮会贡献"), () =>
              aD.toggle("contribute"),
            ),
          ],
          ["襄阳归属", () => aD.actions.openPanel("xiangyang")],
          [
            "帮会见闻",
            aH(ai("Banghui_BanghuiInfoPanelMediator#您不能查看其他帮会的帮会见闻"), () =>
              aD.toggle("news"),
            ),
          ],
          [
            "成员信息",
            aH(ai("Banghui_BanghuiInfoPanelMediator#您不能查看其他帮会的成员信息"), () =>
              aD.toggle("members"),
            ),
          ],
        ],
        aJ = a6({
          ds: aI.map((aL) => ai(aL[0])),
          x: 104,
          y: 97,
          kieu: "trai",
          chon: -1,
          vao: aG,
          onChon: (aL) => {
            (aJ.datChon(-1), aI[aL][1]());
          },
        });
      ((aJ.nodes[3].dataset.nav = "帮会任务"),
        (this.flag = ac("img", "mbh-co hidden")),
        ad(this.flag, { x: 370.5, y: 117, w: 122, h: 122 }),
        (this.flag.alt = ""),
        (this.flag.draggable = !1),
        aG.append(this.flag),
        h(aG, ai("帮旗名称"), "mbh-ngoc", 324, 244.5, 90, 27),
        (this.flagName = h(aG, "", "mbh-so mbh-vang mbh-giua mbh-cat", 419, 247, 120, 22)),
        h(aG, ai("帮旗等级"), "mbh-ngoc", 324, 272.5, 90, 27),
        (this.flagLv = h(aG, "", "mbh-so mbh-vang mbh-giua", 419, 275, 120, 22)),
        h(aG, ai("加成属性"), "mbh-ngoc", 324, 312.5, 90, 27),
        (this.buff = af(
          ad(ac("div", "mbh-buff hidden"), { x: 502, y: 308, w: 36, h: 36 }),
          36,
          36,
        )),
        (this.buff.dataset.vlTap = "1"),
        this.buff.addEventListener("click", () => {
          let aL = this.more();
          aL &&
            aL.buffName &&
            ab({
              neo: this.buff,
              dong: [
                { chu: aL.buffName, mau: "var(--mk-cam)" },
                ...String(aL.buffDesc || "")
                  .split("\x0a")
                  .map((aM) => ({ chu: aM, kieu: "mo-ta" })),
              ],
            });
        }),
        aG.append(this.buff),
        h(aG, "Thông tin bang hội", "mbh-ngoc mbh-giua", 369.5, 376, 124, 27),
        aj("PartyPanel#帮会信息").forEach((aL, aM) =>
          h(aG, aL.replace(/[:：]\s*$/, ""), "mbh-ngoc", 324, 414.9 + 32.7 * aM, 90, 27),
        ),
        (this.facts = Array.from({ length: 7 }, (aL, aM) =>
          h(aG, "", "mbh-so mbh-vang mbh-giua mbh-cat", 419, 417.4 + 32.7 * aM, 120, 22),
        )),
        h(aG, "Thông tin bang hội", "mbh-vang", 589, 122, 585, 27),
        (this.noticeArea = s({ x: 590, y: 160, w: 553, h: 152, vao: aG })),
        (this.notice = ac("div", "mbh-thong-bao")),
        this.noticeArea.noi.append(this.notice),
        (this.editor = ac("textarea", "mbh-o-go mbh-thong-bao hidden")),
        (this.editor.maxLength = 800),
        ad(this.editor, { x: 590, y: 160, w: 553, h: 152 }),
        aG.append(this.editor),
        (this.modify = a9({
          kieu: "nho",
          chu: ai("修改"),
          x: 1020,
          y: 317,
          w: 122,
          h: 40,
          vao: aG,
          onBam: () => {
            this.editing
              ? this.stopEdit(!0)
              : ((this.editing = !0),
                (this.editor.value = this.notice.textContent),
                this.render(),
                this.editor.focus());
          },
        })),
        (this.rongyu = a9({
          kieu: "nho",
          chu: ai("帮派荣誉"),
          x: 589,
          y: 317,
          w: 122,
          h: 40,
          vao: aG,
          onBam: () => aD.actions.openPanel("rongyu"),
        })),
        h(aG, "Xếp hạng thành viên", "mbh-vang", 589, 372, 553, 27));
      let aK = [
        [589, 153, "角色名"],
        [742, 70, "等级"],
        [812, 110, "帮中职务"],
        [922, 110, "帮中称号"],
        [1032, 110, "本帮贡献"],
      ];
      (aK.forEach(([aL, aM, aN]) => h(aG, ai(aN), "mbh-ngoc mbh-giua", aL, 413.5, aM, 27)),
        (this.officers = []));
      for (let aL = 0; aL < 5; aL++) {
        let aM = 445 + 36 * aL,
          aN = aL === 4 ? "-cuoi" : "";
        (aL === 0
          ? e(aG, "sq-dau", 589, aM, 553, 36)
          : (e(aG, "o-ten" + aN, 589, aM, 153, 36),
            e(aG, "o-cap", 742, aM, 70, 36),
            e(aG, "o-chuc" + aN, 812, aM, 110, 36),
            e(aG, "o-so" + aN, 922, aM, 110, 36),
            e(aG, "o-so" + aN, 1032, aM, 110, 36)),
          this.officers.push(
            aK.map(([aO, aP]) =>
              h(aG, "", "mbh-vang mbh-giua mbh-cat", aO + 4, aM + 4.5, aP - 8, 27),
            ),
          ));
      }
      (aE.on("info", () => this.visible && this.render()),
        aE.on("peek", () => this.visible && this.render()),
        aE.on("self", () => this.visible && this.render()),
        this.theoDoiManCon());
    }
    ["theoDoiManCon"]() {
      let aD = this.win.el.parentElement;
      if (!aD || typeof MutationObserver != "function") return;
      let aE = this.win.el,
        aF =
          ".mbh-ds, .mbh-news, .mbh-kf, .mbh-tv, .mcb-ch, .mcb-cb, .mcb-tro-giup, .vtm-win, .mct-chinh";
      ((this.nenAn = !1),
        (this.manCon = new Set()),
        new MutationObserver((aG) => {
          for (let aH of aG) {
            let aI = aH.target;
            aI.parentElement !== aD ||
              aI === aE ||
              !aI.matches(aF) ||
              (aI.classList.contains("hidden")
                ? this.manCon.delete(aI)
                : /(^|\s)hidden(\s|$)/.test(aH.oldValue || "") &&
                  this.visible &&
                  (this.manCon.add(aI), (aE.style.display = "none"), (this.nenAn = !0)));
          }
          this.nenAn && (!this.visible || this.manCon.size === 0) && this.hienLai();
        }).observe(aD, {
          attributes: !0,
          attributeFilter: ["class"],
          attributeOldValue: !0,
          subtree: !0,
        }));
    }
    ["hienLai"]() {
      ((this.win.el.style.display = ""),
        this.nenAn && this.visible && aC(this.win.el),
        (this.nenAn = !1),
        this.manCon.clear());
    }
    get ["visible"]() {
      return this.p.visible;
    }
    get ["needs"]() {
      return this.isOwn() ? ["info"] : [];
    }
    ["isOwn"]() {
      let aD = this.env.store.self;
      return aD.id !== 0 && (this.lookId === 0 || this.lookId === aD.id);
    }
    ["data"]() {
      let aD = this.env.store;
      return this.isOwn()
        ? aD.info
        : aD.peek && aD.peek.found && aD.peek.id === this.lookId
          ? aD.peek
          : null;
    }
    ["more"]() {
      let aD = this.env.store;
      return aD.more.get(this.isOwn() ? aD.self.id : this.lookId) || null;
    }
    ["look"](aD) {
      ((this.lookId = aD),
        (this.editing = !1),
        this.hienLai(),
        this.p.visible && this.refresh(),
        this.p.open());
    }
    ["close"]() {
      this.p.close();
    }
    ["onClose"]() {
      ((this.editing = !1), this.hienLai(), this.env.watch());
    }
    ["refresh"]() {
      let aD = this.env.store;
      if (this.isOwn()) ((this.lookId = aD.self.id), this.env.watch());
      else {
        aD.askPeek(this.lookId);
        let aE = this.lookId;
        setTimeout(() => {
          this.p.visible && this.lookId === aE && !this.data() && aD.askPeek(aE);
        }, 700);
      }
      this.render();
    }
    ["stopEdit"](aD) {
      ((this.editing = !1),
        aD &&
          (this.isOwn()
            ? this.env.actions.setNotice(this.editor.value)
            : this.env.say(ai("Banghui_BanghuiInfoPanelMediator#您不能修改其他公会的公告"))),
        this.render());
    }
    ["render"]() {
      let aD = this.env.store,
        aE = this.data(),
        aF = this.more(),
        aG = this.isOwn(),
        aH = aE ? aE.level : 0;
      ((this.flagName.textContent = aF ? aF.flagName : aE ? aE.name : ""),
        l(this.flagName),
        (this.flagLv.textContent = aE ? aH + "\x20" + ai("等级") : ""),
        this.flag.classList.toggle("hidden", !(aF && aF.flagImg > 0)),
        aF && aF.flagImg > 0 && aw(this.flag, aF.flagImg),
        this.buff.classList.toggle("hidden", !(aF && aF.buffIcon > 0)),
        At(this.buff, aF && aF.buffIcon > 0 ? av(aF.buffIcon) : ""),
        this.modify.datTat(!(aG && aD.self.rank === an)),
        this.modify.datChu(this.editing ? ai("确定") : ai("修改")),
        this.editor.classList.toggle("hidden", !this.editing),
        this.noticeArea.el.classList.toggle("hidden", this.editing),
        (this.notice.textContent =
          aE && aE.notice ? aE.notice : ai("帮主很懒，什么话都没写，大家一起鄙视他")),
        this.noticeArea.capNhat());
      let aI = aE
        ? [
            al(aE.name),
            ag(aE.createdAt),
            al(aE.leader),
            String(aH),
            String(aE.members),
            String(aE.totalLevel),
            String(aF ? aF.bossWeek : 0),
          ]
        : [];
      (this.facts.forEach((aK, aL) => (aK.textContent = aI[aL] || "")), l(this.facts[0]));
      let aJ = aE ? aE.officers : [];
      (this.officers.forEach((aK, aL) => {
        let aM = aJ[aL],
          aN = aM
            ? [al(aM.name), String(aM.level), as(aM.rank), aM.title, String(aM.contrib)]
            : ["", "", "", "", ""];
        aK.forEach((aO, aP) => (aO.textContent = aN[aP]));
      }),
        this.rongyu.classList.toggle("hidden", aG || !aE));
    }
  },
  E = class {
    constructor(aD) {
      this.env = aD;
      let aE = aD.store;
      this.tab = "log";
      let aF = a5({
        tieuDe: ai("帮会见闻"),
        x: 152,
        y: 32,
        w: 939,
        h: 680,
        tieuDeW: 385,
        ten: "mbh-news",
        onDong: () => aD.watch(),
      });
      this.p = n(aF, {
        onOpen: () => {
          (aD.watch(), this.render());
        },
        onClose: () => aD.watch(),
      });
      let aG = aF.el;
      (e(aG, "nen-tt", 172, 72, 899, 620),
        (this.tabLog = a9({
          kieu: "nho",
          chu: ai("帮会见闻"),
          x: 195,
          y: 92.5,
          w: 126,
          h: 40,
          vao: aG,
          onBam: () => this.pick("log"),
        })),
        (this.tabChat = a9({
          kieu: "nho",
          chu: ai("帮聊查询"),
          x: 922,
          y: 92.5,
          w: 126,
          h: 40,
          vao: aG,
          onBam: () => this.pick("chat"),
        })),
        (this.area = s({ x: 194, y: 177, w: 850, h: 482, vao: aG })),
        aE.on("log", () => this.p.visible && this.render()),
        aE.on("chat", () => this.p.visible && this.render()));
    }
    get ["needs"]() {
      return ["log"];
    }
    ["pick"](aD) {
      ((this.tab = aD), this.render());
    }
    ["render"]() {
      let aD = this.env.store;
      (this.tabLog.classList.toggle("mbh-the-chon", this.tab === "log"),
        this.tabChat.classList.toggle("mbh-the-chon", this.tab === "chat"));
      let aE = this.area.noi;
      aE.textContent = "";
      let aF = (aH) => {
          let aI = new Date(aH);
          return aI.getHours() + ":" + aI.getMinutes() + ":" + aI.getSeconds();
        },
        aG = (aH, aI) => {
          let aJ = ac("div", "mbh-tt-dong");
          aJ.append(ac("div", "mbh-tt-gio", aH ? aF(aH) : ""));
          let aK = ac("div", "mbh-tt-chu");
          for (let [aL, aM, aN] of aI) {
            let aO = ac("span", aL, aN ? "" : aM);
            (aN && aB(aO, aM, [ax()]), aK.append(aO));
          }
          (aJ.append(aK), aE.append(aJ));
        };
      if (this.tab === "log") {
        let aH = aD.log ? [...aD.log.lines].reverse() : [];
        for (let aI of aH) aG(aI.at, [["mbh-xanh-la", aI.text]]);
      } else {
        for (let aJ of aD.chat)
          aG(aJ.at, [
            ["mbh-vang", aJ.name],
            ["mbh-xanh-la", ai("说：") + aJ.text, !0],
          ]);
      }
      this.area.capNhat();
    }
  },
  A = class {
    constructor(aD) {
      this.env = aD;
      let aE = a5({
        tieuDe: ai("帮会武学"),
        x: 161,
        y: 25,
        w: 939,
        h: 680,
        tieuDeW: 385,
        ten: "mbh-kf",
      });
      this.p = n(aE, { onOpen: () => this.render() });
      let aF = aE.el;
      (a7({ x: 181, y: 65, w: 899, h: 620, vao: aF }),
        a8({ x: 191, y: 74, w: 880, h: 601, kieu: "toi", vao: aF }),
        (this.area = s({
          x: 201,
          y: 84,
          w: 868,
          h: 576,
          thanhY: 10,
          thanhH: 560,
          thanh: !0,
          vao: aF,
        })),
        aD.store.on("self", () => this.p.visible && this.render()),
        aD.bus.on("skill:learned", () => this.p.visible && this.render()));
    }
    ["skills"]() {
      let aD = this.env.game.skills;
      return !aD || !aD.model
        ? []
        : [...aD.model.defs.values()].filter((aE) => aE.tab === Et).sort((aE, aF) => aE.id - aF.id);
    }
    ["render"]() {
      let aD = this.env,
        aE = aD.game.skills ? aD.game.skills.model : null,
        aF = aD.game.items,
        aG = aD.game.attr ? aD.game.attr.level : 1,
        aH = this.skills();
      az(aH.map((aJ) => aJ.book));
      let aI = this.area.noi;
      ((aI.textContent = ""),
        aH.forEach((aJ) => {
          let aK = ac("div", "mbh-kf-dong"),
            aL = !!(aE && aE.known.has(aJ.id)),
            aM = a3({ x: 10, y: 10, hinh: av(aJ.icon), nhan: aJ.name });
          (aM.el.classList.toggle("mbh-xam-anh", !aL), aK.append(aM.el));
          let aN = ad(ac("div", "mbh-kf-chu"), { x: 80, y: 10, w: 350, h: 108 });
          aN.append(ac("div", "mbh-vang", "[" + aJ.name + "]"));
          let aO = ac("div", "");
          if (
            (aO.append(
              ac("span", "mbh-xanh", ai("效果说明") + ":\x20"),
              ac("span", "mbh-trang", aJ.desc || ""),
            ),
            aN.append(aO),
            aK.append(aN),
            aL)
          )
            (aK.append(
              ad(ac("div", "mbh-kf-dk mbh-cam", ai("可在主操作栏的武功面板中提升或使用")), {
                x: 445,
                y: 26.5,
                w: 238,
                h: 50,
              }),
            ),
              aK.append(ad(ac("div", "mbh-kf-ok"), { x: 726, y: 22, w: 74, h: 53 })));
          else {
            let aP = aF && aF.store ? aF.store.countOf(aJ.book) : 0,
              aQ =
                aF && aF.store && typeof aF.store.def == "function" ? aF.store.def(aJ.book) : null,
              aR = (aU, aV, aW, aX, aY) => {
                let aZ = ad(ac("div", "mbh-kf-o"), { x: 440, y: aU, w: 252, h: 25 });
                (aZ.append(
                  ac("span", "mbh-cam", ai(aV)),
                  ac("span", "mbh-so " + (aX ? "mbh-xanh" : "mbh-do"), String(aW)),
                ),
                  (aZ.lastChild.style.maxWidth = aY + "px"),
                  aK.append(aZ));
              };
            (aR(10, "需要等级", aJ.needLevel, aG >= aJ.needLevel, 55),
              aR(50, "需要秘籍", aQ ? aQ.name : "", aP > 0, 145),
              aR(90, "需要帮贡", aJ.bangGong, aJ.bangGong <= aD.store.self.gong, 55));
            let aS = a3({
              x: 734,
              y: 10,
              hinh: av(aJ.bookIcon || (aQ ? aQ.icon : 0)),
              nhan: aQ ? aQ.name : "",
            });
            (aS.el.classList.add("mbh-kf-sach"),
              aS.el.classList.toggle("mbh-xam-anh", aP === 0),
              aA(aS.el, () => (aJ.book > 0 ? { id: aJ.book, count: Math.max(aP, 1) } : null)),
              aK.append(aS.el));
            let aT = a9({
              kieu: "nho",
              chu: ai("学习"),
              x: 702,
              y: 75,
              w: 124,
              h: 40,
              onBam: () => aD.actions.learnSkill(aJ),
            });
            (aT.classList.add("mbh-kf-hoc"), aK.append(aT));
          }
          aI.append(aK);
        }),
        this.area.capNhat());
    }
  },
  St = [
    ["成员名称", 110, 120, "name", !1],
    ["等级", 230, 50, "level", !0],
    ["职务", 280, 120, "rank", !1],
    ["帮中昵称", 400, 120, "title", !1],
    ["武功层数", 520, 80, "kungfu", !0],
    ["经脉进度", 600, 140, "jingmai", !0],
    ["成就进度", 740, 140, "chengjiu", !0],
    ["城战声望", 880, 140, "shengwang", !0],
    ["本周BOSS", 1020, 143, "boss", !0],
  ],
  y = (aD) => Number(aD) || 0,
  O = class {
    constructor(aD) {
      this.env = aD;
      let aE = aD.store;
      ((this.selected = 0),
        (this.sortKey = ""),
        (this.per = 10),
        (this.filter = 2),
        (this.pageNo = 1));
      let aF = a5({
        tieuDe: ai("成员信息管理"),
        x: 86,
        y: 51,
        w: 1108,
        h: 625,
        tieuDeW: 385,
        ten: "mbh-tv",
        onDong: () => aD.watch(),
      });
      this.p = n(aF, {
        onOpen: () => {
          ((this.pageNo = 1), aD.watch(), this.render());
        },
        onClose: () => aD.watch(),
      });
      let aG = aF.el;
      (e(aG, "nen-tv", 94, 87, 1088, 579),
        (this.bang = C({
          vao: aG,
          cols: St,
          x0: 110,
          onSort: (aH) => {
            ((this.sortKey = aH), (this.selected = 0), this.render());
          },
        })),
        (this.area = a4({
          x: 110,
          y: 143,
          w: this.bang.w,
          h: 405,
          dongCao: 36,
          khe: 5,
          vao: aG,
          veDong: (aH, aI, aJ) => this.veDong(aH, aJ),
        })),
        this.area.el.classList.add("mbh-vuot"),
        h(aG, ai("每页"), "mbh-nhan", 113, 571.5, 40, 27),
        u({
          vao: aG,
          x: 155,
          y: 570,
          w: 90,
          ds: au().map((aH) => ({ id: aH.id, text: String(aH.id) })),
          chon: 10,
          onChon: (aH) => {
            ((this.per = aH), (this.pageNo = 1), this.render());
          },
        }),
        h(aG, ai("显示"), "mbh-nhan", 306, 571.5, 40, 27),
        u({
          vao: aG,
          x: 348,
          y: 570,
          w: 128,
          chon: 2,
          ds: [
            { id: 2, text: ai("所有") },
            { id: 1, text: ai("在线") },
            { id: 0, text: ai("离线") },
          ],
          onChon: (aH) => {
            ((this.filter = aH), (this.pageNo = 1), this.render());
          },
        }),
        (this.auto = m({
          chu: ai("自动同意任意玩家向本帮发出的入帮申请"),
          x: 957,
          y: 569,
          phai: !0,
          vao: aG,
          onDoi: (aH) => aD.actions.setAutoJoin(aH),
        })),
        h(aG, ah, "mbh-500", 490, 571.5, 330, 27),
        a9({
          kieu: "nho",
          chu: ai("添加成员"),
          x: 113,
          y: 611,
          w: 122,
          h: 40,
          vao: aG,
          onBam: () => aD.open("search"),
        }),
        (this.remove = a9({
          kieu: "nho",
          chu: ai("开除出帮"),
          x: 294,
          y: 611,
          w: 122,
          h: 40,
          vao: aG,
          onBam: () => {
            let aH = this.row();
            aH &&
              aD.alert.ask(
                ai("您确认开除玩家") + ":\x20" + aH.name + "?",
                () => aD.actions.kick(aH.id),
                ai("开除"),
                ai("取消"),
              );
          },
        })),
        (this.pager = w(
          aG,
          475,
          613.5,
          () => this.turn(-1),
          () => this.turn(1),
          127.5,
          !0,
        )),
        (this.gmBots = a9({
          kieu: "nho",
          chu: "Thêm 10 bot",
          x: 679,
          y: 611,
          w: 122,
          h: 40,
          vao: aG,
          onBam: () => aD.actions.gm("guild bot 10"),
        })),
        a9({
          kieu: "nho",
          chu: ai("解散帮会"),
          x: 860,
          y: 611,
          w: 122,
          h: 40,
          vao: aG,
          onBam: () =>
            aD.alert.ask(
              [ai("您确认要解散帮会吗？"), { text: ai("解散后，将无法恢复!"), cls: "c-red" }],
              () => aD.actions.disband(),
              ai("解散"),
              ai("取消"),
            ),
        }),
        a9({
          kieu: "nho",
          chu: ai("退出本帮"),
          x: 1041,
          y: 611,
          w: 122,
          h: 40,
          vao: aG,
          onBam: () =>
            aD.alert.ask(
              [ai("您确认要退出帮会吗？"), ai("退出帮会后将不再享受帮旗带来的属性加成")],
              () => aD.actions.leave(),
              ai("退出"),
              ai("取消"),
            ),
        }),
        aE.on("members", () => this.p.visible && this.render()),
        aE.on("self", () => this.p.visible && this.render()));
    }
    get ["needs"]() {
      return ["members"];
    }
    ["all"]() {
      let aD = this.env.store.members,
        aE = (aD ? aD.list : []).filter(
          (aF) => this.filter === 2 || (this.filter === 1) === aF.online,
        );
      if (this.sortKey) {
        let aF = this.sortKey;
        aE.sort((aG, aH) => y(aH[aF]) - y(aG[aF]));
      }
      return aE;
    }
    ["pages"]() {
      return Math.max(1, Math.ceil(this.all().length / this.per));
    }
    ["turn"](aD) {
      ((this.pageNo = Math.min(this.pages(), Math.max(1, this.pageNo + aD))),
        (this.selected = 0),
        this.render());
    }
    ["rows"]() {
      return (
        (this.pageNo = Math.min(this.pages(), Math.max(1, this.pageNo))),
        this.all().slice((this.pageNo - 1) * this.per, this.pageNo * this.per)
      );
    }
    ["row"]() {
      let aD = this.rows();
      return aD.find((aE) => aE.id === this.selected) || aD[0] || null;
    }
    ["openMenu"](aD, aE) {
      let aF = this.env,
        aG = "Banghui_BanghuiMemberListPanelMediator#",
        aH = (aJ) => () => aF.actions.setRank(aD.id, aJ),
        aI = K(aE);
      p({
        neo: aI,
        w: 128,
        ds: [
          { chu: ai(aG + "查看资料"), onBam: () => aF.actions.lookPlayer(aD.id) },
          { chu: ai(aG + "加为好友"), onBam: () => aF.actions.addFriend(aD.name) },
          {
            chu: ai(aG + "更改职务"),
            onBam: () => {
              if (aF.store.self.rank !== an) {
                aF.say(ai(aG + "只有帮主有权限更改职务"));
                return;
              }
              p({
                neo: { x: aI.x + 134, y: aI.y, w: 1, h: 1 },
                w: 128,
                ds: [
                  {
                    chu: ai(aG + "禅让帮主"),
                    onBam: () => aF.alert.ask(ai(aG + "确认将帮主禅让给", aD.name), aH(an)),
                  },
                  { chu: ai(aG + "任命副帮主"), onBam: aH(ao) },
                  { chu: ai(aG + "任命大长老"), onBam: aH(ap) },
                  { chu: ai(aG + "任命大师兄"), onBam: aH(aq) },
                  { chu: ai(aG + "任命大师姐"), onBam: aH(ar) },
                  { chu: ai(aG + "任命帮众"), onBam: aH(am) },
                ],
              });
            },
          },
          {
            chu: ai(aG + "更改称号"),
            onBam: () =>
              aF.store.self.rank !== am
                ? aF.panels.title.show(aD)
                : aF.say(ai(aG + "您的权限不足")),
          },
        ],
      });
    }
    ["veDong"](aD, aE) {
      (aE.classList.add("mbh-dong"),
        aE.classList.toggle("mbh-chon", aD.id === this.selected),
        aE.classList.toggle("mbh-roi-mang", !aD.online));
      let aF = "mbh-so mbh-vang-to";
      (J(aE, St, 110, [
        [al(aD.name), "mbh-vang"],
        [String(aD.level), "mbh-so mbh-ngoc"],
        [as(aD.rank), "mbh-vang"],
        [al(aD.title), "mbh-vang"],
        [String(y(aD.kungfu)), aF],
        [String(y(aD.jingmai)), aF],
        [String(y(aD.chengjiu)), aF],
        [String(y(aD.shengwang)), aF],
        [String(y(aD.boss)), aF],
      ]),
        (aE.dataset.vlTap = "1"),
        (aE.onclick = (aG) => {
          ((this.selected = aD.id), this.render(), this.openMenu(aD, aG));
        }));
    }
    ["render"]() {
      let aD = this.env.store,
        aE = aD.members;
      (this.gmBots.classList.toggle("hidden", !this.env.gm),
        this.auto.datBat(aE ? !!aE.autoJoin : !1),
        this.auto.datTat(aD.self.rank !== an));
      let aF = this.rows();
      (aF.length > 0 && !aF.some((aG) => aG.id === this.selected) && (this.selected = aF[0].id),
        this.bang.datSort(this.sortKey),
        this.area.datDs(aF, !0),
        this.remove.datTat(aF.length === 0),
        this.pager.dat(this.pageNo, this.pages()));
    }
  },
  _ = class {
    constructor(aD) {
      this.env = aD;
      let aE = aD.store;
      ((this.selected = 0), (this.key = ""));
      let aF = o({
        x: 353,
        y: 55,
        w: 536,
        h: 592,
        nen: "nen-xt",
        dong: { x: 845, y: 60 },
        onDong: () => this.reset(),
      });
      this.p = n(aF, { onClose: () => this.reset() });
      let aG = aF.el,
        aH = ad(ac("div", "mbh-tieu-de"), { x: 353, y: 67.5, w: 536, h: 45 });
      (aH.append(ae(ai("查询玩家"), "tieu-de")),
        aG.append(aH),
        h(aG, ai("SearchPlayerPanel#玩家名"), "mbh-nhan", 400, 155.5, 100, 27),
        (this.input = ac("input", "mbh-o-go")),
        (this.input.type = "text"),
        (this.input.maxLength = 12),
        (this.input.autocomplete = "off"),
        this.input.addEventListener("keydown", (aI) => aI.key === "Enter" && this.search(1)),
        t(aG, this.input, 507, 154, 208, 30),
        a9({
          kieu: "nho",
          chu: "Tìm",
          x: 725,
          y: 149,
          w: 96,
          h: 40,
          vao: aG,
          onBam: () => this.search(1),
        }),
        e(aG, "xt-dau-1", 385, 222, 200, 36),
        e(aG, "xt-dau-2", 585, 222, 100, 36),
        e(aG, "xt-dau-3", 685, 222, 173, 36),
        h(aG, ai("名字"), "mbh-ngoc mbh-giua", 395, 226.5, 180, 27),
        h(aG, ai("等级"), "mbh-ngoc mbh-giua", 595, 226.5, 80, 27),
        h(aG, ai("门派"), "mbh-ngoc mbh-giua", 685, 226.5, 173, 27),
        (this.rows = []));
      for (let aI = 0; aI < 5; aI++) {
        let aJ = 269 + 48 * aI,
          aK = ac("button", "mbh-xt-dong mbh-i mbh-i-xt-dong");
        ((aK.type = "button"), ad(aK, { x: 385, y: aJ, w: 473, h: 43 }));
        let aL = h(aK, "", "mbh-giua mbh-cat", 0, 8, 200, 27),
          aM = h(aK, "", "mbh-so mbh-giua", 200, 10.5, 100, 22),
          aN = h(aK, "", "mbh-giua mbh-cat", 300, 8, 173, 27);
        (aK.addEventListener("click", () => {
          let aO = this.result();
          aO[aI] && ((this.selected = aO[aI].id), this.render());
        }),
          aG.append(aK),
          this.rows.push({ r: aK, ten: aL, cap: aM, phai: aN }));
      }
      ((this.pager = w(
        aG,
        549,
        524,
        () => this.search(Math.max(1, this.page() - 1)),
        () => this.search(this.page() + 1),
      )),
        (this.look = a9({
          kieu: "nho",
          chu: ai("AddFriendPanel#查看资料"),
          x: 374,
          y: 599,
          w: 148,
          h: 40,
          khe: { x: 24 },
          vao: aG,
          onBam: () => this.selected && aD.actions.lookPlayer(this.selected),
        })),
        (this.invite = a9({
          kieu: "nho-vang",
          chu: ai("SearchPlayerPanel#邀请入帮"),
          x: 546,
          y: 599,
          w: 149,
          h: 40,
          khe: { x: 24 },
          vao: aG,
          onBam: () => {
            let aO = this.row();
            aO && aD.actions.invite(aO.name);
          },
        })),
        a9({
          kieu: "nho",
          chu: ai("取消"),
          x: 719,
          y: 599,
          w: 149,
          h: 40,
          khe: { x: 24 },
          vao: aG,
          onBam: () => this.p.close(),
        }),
        aE.on("search", (aO) => {
          this.p.visible && aO.name === this.key && this.render();
        }),
        this.render());
    }
    ["result"]() {
      let aD = this.env.store.search;
      return aD && this.key !== "" && aD.name === this.key ? aD.rows : [];
    }
    ["page"]() {
      let aD = this.env.store.search;
      return aD && aD.name === this.key ? aD.page : 1;
    }
    ["row"]() {
      let aD = this.result();
      return aD.find((aE) => aE.id === this.selected) || aD[0] || null;
    }
    ["search"](aD) {
      let aE = this.input.value;
      if (aE === "") {
        this.env.alert.tell(ai("SearchPlayerPanel#请输入名字"));
        return;
      }
      ((this.key = aE.trim()), (this.selected = 0), this.env.store.askSearch(this.key, aD));
    }
    ["reset"]() {
      ((this.key = ""), (this.selected = 0), (this.input.value = ""), this.render());
    }
    ["render"]() {
      let aD = this.result();
      (aD.length > 0 && !aD.some((aE) => aE.id === this.selected) && (this.selected = aD[0].id),
        this.rows.forEach((aE, aF) => {
          let aG = aD[aF];
          (aE.r.classList.toggle("hidden", !aG),
            aE.r.classList.toggle("mbh-i-xt-dong-chon", !!aG && aG.id === this.selected),
            (aE.ten.textContent = aG ? aG.name : ""),
            (aE.cap.textContent = aG ? String(aG.level) : ""),
            (aE.phai.textContent = aG ? ak(aG.party) : ""));
        }),
        this.look.datTat(aD.length === 0),
        this.invite.datTat(aD.length === 0),
        this.pager.dat(this.page(), 1 / 0),
        (this.pager.so.textContent = String(aD.length === 0 && this.key === "" ? 1 : this.page())));
    }
  },
  R = class {
    constructor(aD) {
      ((this.env = aD), (this.id = 0));
      let aE = o({
        x: 413,
        y: 196.6,
        w: 454,
        h: 338,
        nen: "pop-nho",
        tieuDe: ai("更改称号"),
        tieuDeW: 268,
        dong: { x: 822, y: 162 },
      });
      this.p = n(aE);
      let aF = aE.el;
      (a7({ x: 434.7, y: 245, w: 414, h: 182, vao: aF }),
        (this.head = a3({ x: 450.4, y: 278.9 })),
        aF.append(this.head.el));
      let aG = ai("Party_changeChenghaoPanel#昵称等级门派")
        .replace(/<[^>]*>/g, "")
        .match(/\S+[:：]/g) || ["Tên:", "Cấp:", "Phái:"];
      (h(aF, aG[0], "mbh-ngoc", 546.4, 262.4, 40, 27),
        (this.name = h(aF, "", "mbh-xanh mbh-cat", 583.4, 262.4, 250, 27)),
        h(aF, aG[1], "mbh-ngoc", 546.4, 300.9, 40, 27),
        (this.level = h(aF, "", "mbh-xanh", 580.4, 300.9, 30, 27)),
        h(aF, aG[2], "mbh-ngoc", 611.4, 300.9, 49, 27),
        (this.party = h(aF, "", "mbh-xanh mbh-cat", 652, 300.9, 180, 27)),
        h(aF, ai("Party_changeChenghaoPanel#称号更改为").trim(), "mbh-ngoc", 546.4, 340.9, 64, 27),
        (this.input = aa({
          x: 610.4,
          y: 339.4,
          w: 228,
          h: 30,
          toiDa: 12,
          vao: aF,
          onXong: () => this.submit(),
        })),
        h(
          aF,
          ai("Party_changeChenghaoPanel#帮中昵称最多六个字"),
          "mbh-do-tuoi mbh-giua",
          440,
          391,
          400,
          26,
        ),
        a9({
          kieu: "to",
          chu: ai("ApplicationJoinPartyPanel#查看资料"),
          x: 434.6,
          y: 453.5,
          w: 200,
          h: 65,
          khe: { x: 10 },
          vao: aF,
          onBam: () => aD.actions.lookPlayer(this.id),
        }),
        a9({
          kieu: "to",
          chu: ai("Party_changeChenghaoPanel#变更称号"),
          x: 644.6,
          y: 453.5,
          w: 200,
          h: 65,
          khe: { x: 10 },
          vao: aF,
          onBam: () => this.submit(),
        }));
    }
    ["show"](aD) {
      ((this.id = aD.id),
        this.head.datDo({ hinh: ay(aD.head) || "" }),
        (this.name.textContent = aD.name),
        (this.level.textContent = String(aD.level)),
        (this.party.textContent = ak(aD.party)),
        this.input.datGiaTri(aD.title || ""),
        this.p.open());
    }
    ["submit"]() {
      (this.env.actions.setTitle(this.id, this.input.giaTri), this.p.close());
    }
  };
function ie(aD) {
  let aE = aD.game && aD.game.guild,
    aF = aE && aE.env;
  if (aF) {
    (aD.addStyle("css/m/bang-hoi.css"), aD.addStyle("css/m/co-bang.css"));
    for (let aG of [
      "info",
      "list",
      "create",
      "members",
      "search",
      "title",
      "kungfu",
      "news",
      "contribute",
      "copper",
      "token",
    ]) {
      let aH = aF.panels[aG];
      aH && aH.p && aH.p.visible && aH.p.close();
    }
    ((aF.alert = r()),
      (aF.panels.info = new I(aF)),
      (aF.panels.list = new N(aF)),
      (aF.panels.create = new W(aF)),
      (aF.panels.members = new O(aF)),
      (aF.panels.search = new _(aF)),
      (aF.panels.title = new R(aF)),
      (aF.panels.kungfu = new A(aF)),
      (aF.panels.news = new E(aF)),
      (aF.panels.contribute = new a0(aF)),
      (aF.panels.copper = new a1(aF)),
      (aF.panels.token = new a2(aF)),
      aF.panels.list.render());
  }
}
export { ie as dung };
