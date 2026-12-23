import { g as f } from "./chunk-4SVFHYZU.js";
import { c as g } from "./chunk-JXYCFMD2.js";
import { c as h, f as i } from "./chunk-6W54ZZM5.js";
import {
  A as k,
  C as n,
  E as o,
  G as r,
  M as s,
  O as t,
  R as u,
  W as x,
  r as a0,
  s as a1,
  t as a2,
  v as a3,
  w as a4,
  z as a5,
} from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import {
  b as a6,
  c,
  d as a7,
  f as a8,
  g as a9,
  h as aa,
  i as ab,
  j as ac,
} from "./chunk-SUFJHSJS.js";
import "./chunk-H6TBNS6R.js";
import { j as ad } from "./chunk-ASKQ7ZGO.js";
import { qa as ae, ra as af, sa as ag, ta as ah } from "./chunk-3TNL7DKS.js";
import "./chunk-AGHFFY74.js";
import { d as ai } from "./chunk-OONJQ7AF.js";
import "./chunk-XMENDNK5.js";
import "./chunk-Q5AQQHQ5.js";
import { c as aj, d as ak, e as al, f as am, k as an, l as ao, m as ap } from "./chunk-LN5CHFOF.js";
import { f as aq } from "./chunk-4VSFWX55.js";
import "./chunk-WYDR25XF.js";
import { a as ar } from "./chunk-4STKYQAT.js";
import "./chunk-FFIQRTQH.js";
import "./chunk-Y4HCLIUF.js";
import "./chunk-OIG7TE4W.js";
import "./chunk-7VKXULTS.js";
import "./chunk-G4B32ENP.js";
import "./chunk-U2XBSUAT.js";
import { k as as } from "./chunk-2RNPHYRH.js";
import "./chunk-KBIIUWAQ.js";
import "./chunk-NYNBJRZB.js";
import "./chunk-VJNV44KA.js";
import { a as au, b as av, c as aw } from "./chunk-ASOPM3FN.js";
import "./chunk-QMGGJAR7.js";
import { a as ax } from "./chunk-NR7G7JTR.js";
import "./chunk-TALRHGFH.js";
import "./chunk-ZSJPWQZ5.js";
import "./chunk-PZ2RIQ5K.js";
import "./chunk-SQGTAHHV.js";
import "./chunk-4R5XLBLK.js";
import "./chunk-6XJ2E2W6.js";
import "./chunk-UHNAHVYH.js";
import "./chunk-KWP3NJEU.js";
import { m as ay } from "./chunk-PI46AC43.js";
import "./chunk-77CHULEZ.js";
import "./chunk-NOBUJN2N.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import "./chunk-QFW2SN56.js";
import { j as az } from "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-5LYL4IQS.js";
import "./chunk-WOT6VMZA.js";
var b = (aA) => c["PlayerRankingListCanvas#" + aA],
  B = (aA) => c["RideRankingListCanvas#" + aA],
  vt = B("名称悟性")
    .split(/[:：]/)
    .map((aA) => aA.trim())
    .filter(Boolean),
  bt = 163,
  yt = 41.8,
  kt = 38,
  Tt = {
    1: [782.5, 159],
    2: [782.5, 231],
    3: [782.5, 303],
    4: [782.5, 375],
    5: [782.5, 447],
    6: [782.5, 519],
    7: [1107.5, 159],
    8: [1107.5, 231],
    9: [1107.5, 303],
    10: [1107.5, 375],
    11: [1107.5, 447],
    12: [1107.5, 519],
    14: [873, 519],
    13: [945, 519],
  },
  Bt = [1017, 519],
  Ct = { [ae]: [792, 169], [af]: [792, 261], [ag]: [1098, 169], [ah]: [1098, 261] };
function v(aA, aB, aC, aD, aE, aF) {
  let aG = a1(a0("div", "mxh-i mxh-i-" + aB), { x: aC, y: aD, w: aE, h: aF });
  return (aA.append(aG), aG);
}
function wt(aA, aB, aC) {
  let aD = a1(a0("div", "mxh-o-cham"), { x: aB - 5, y: aC - 5, w: 72, h: 72 });
  return (aA.append(aD), aD);
}
function p(aA, aB, aC, aD, aE, aF, aG) {
  let aH = a1(a0("div", "mxh-t " + (aC || ""), aB), { x: aD, y: aE, w: aF, h: aG });
  return (aA.append(aH), aH);
}
function y(aA) {
  let aB = a0("div", "mxh-nhom");
  return (aA.append(aB), aB);
}
function w(aA, aB, aC, aD, aE, aF, aG, aH, aI) {
  let aJ = a3(a4(a0("button", "mxh-nut mxh-i-" + aB, aC), aF, aG));
  return (
    (aJ.type = "button"),
    a1(aJ, { x: aD, y: aE, w: aF, h: aG }),
    aI &&
      (aJ.classList.add("mxh-nut-trang"),
      aJ.style.setProperty("--mxh-hl", aI[0]),
      aJ.style.setProperty("--mxh-hr", aI[1])),
    aJ.addEventListener("click", () => aH()),
    aA.append(aJ),
    aJ
  );
}
function Rt(aA) {
  return String(aA || "")
    .split(/<br\s*\/?>/i)
    .map((aB) =>
      aB
        .replace(/<[^>]*>/g, "")
        .replace(/&nbsp;/g, "\x20")
        .trim(),
    )
    .filter(Boolean);
}
var O = class {
    constructor(aA, aB, aC, aD) {
      ((this.items = aA),
        (this.worn = new Map()),
        (this.figure = new ar()),
        (this.figureBox = a1(a0("div", "mxh-hinh-nv"), { x: 976 - 115 * 1.6, y: 505 - 260 * 1.6 })),
        this.figureBox.append(this.figure.node),
        aC.append(this.figureBox),
        (this.cells = new Map()));
      let aE = { ...Tt, [aj]: Bt };
      for (let [aG, [aH, aI]] of Object.entries(aE)) {
        let aJ = Number(aG);
        aJ !== aj && v(aC, "o-" + aJ, aH, aI, 62, 62);
        let aK = au("mxh-o hidden");
        ((aK.root.style.left = aH + 1 + "px"),
          (aK.root.style.top = aI + 1 + "px"),
          aC.append(aK.root));
        let aL = { view: aK, it: null };
        (ay(wt(aC, aH, aI), () => (aL.it ? { id: aL.it.id, inst: aL.it } : null)),
          this.cells.set(aJ, aL));
      }
      ((this.counts = []), (this.bo = f()));
      let aF = a4(a0("button", "mxh-nut mxh-i-sao"), 58, 57);
      ((aF.type = "button"),
        a1(aF, { x: 1038, y: 159, w: 58, h: 57 }),
        aF.addEventListener("click", () => aD(this.bo, this.counts)),
        aC.append(aF),
        (this.star = aF));
    }
    ["hideTip"]() {
      this.bo.an();
      let aA = this.items();
      aA && aA.tooltip && aA.tooltip.hide();
    }
    ["clear"]() {
      (this.worn.clear(),
        this.figure.clear(),
        (this.vong = 0),
        this.hideTip(),
        (this.counts = []),
        this.render());
    }
    ["set"](aA) {
      this.worn.clear();
      for (let aB of aA.items) this.worn.set(aB.slot, aB);
      return (
        (this.counts = Array.isArray(aA.sets) ? aA.sets : []),
        this.render(),
        (this.vong = aA.vong || 0),
        this.paintVong(),
        this.figure.set("mid" + aA.body, aA.look)
      );
    }
    ["paintVong"]() {
      aq(this.figure, [this.vong || 0], !1);
    }
    ["render"]() {
      let aA = this.items();
      for (let [aB, aC] of this.cells) {
        let aD = this.worn.get(aB) || null,
          aE = aD && aA ? aA.def(aD.id) : void 0;
        ((aC.it = aE ? aD : null), aC.view.root.classList.toggle("hidden", !aE));
        let aF = aA ? aA.store : null,
          aG = !!(aE && aB !== aj && aF && !as(aE, aF.level, aF.sex, aF.party));
        (av(
          aC.view,
          aE,
          aE ? { count: 1, quality: aD.quality, bind: !1, dur: aD.dur, durMax: aD.durMax } : null,
          { unfit: aG },
        ),
          aw(aC.view, aE && aB !== aj ? aD : null));
      }
    }
  },
  _ = class {
    constructor(aA, aB) {
      ((this.items = aA), (this.mount = null), (this.gear = new Map()));
      for (let [aD, [aE, aF]] of Object.entries(Ct)) {
        v(aB, "tc-" + aD, aE, aF, 62, 62);
        let aG = au("mxh-o hidden");
        ((aG.root.style.left = aE + 1 + "px"), (aG.root.style.top = aF + 1 + "px"));
        let aH = a0("div", "zq-gear-lv hidden"),
          aI = a0("span", "zq-gear-lv-num");
        (aH.append(aI), aG.root.append(aH), aB.append(aG.root));
        let aJ = { view: aG, box: aH, num: aI, it: null };
        (ay(wt(aB, aE, aF), () => (aJ.it ? { id: aJ.it.id, inst: aJ.it } : null)),
          this.gear.set(Number(aD), aJ));
      }
      this.dreamFill = a1(a0("div", "mxh-mong"), { x: 883, y: 307, w: 0, h: 8 });
      let aC = a4(a0("button", "mxh-nut"), 197, 23);
      ((aC.type = "button"),
        a1(aC, { x: 877, y: 300, w: 197, h: 23 }),
        aC.addEventListener("click", () => {
          let aK = this.mount ? Rt(ad(this.mount, this.mount)) : [];
          aK.length > 0 &&
            u({
              neo: aC,
              w: 560,
              dong: aK.map((aL, aM) => ({ chu: aL, mau: aM === 0 ? "var(--mk-cam)" : void 0 })),
            });
        }),
        aB.append(this.dreamFill, aC),
        (this.bars = [
          [877, 408.5],
          [1071, 408.5],
          [877, 455],
          [1071, 455],
        ].map(([aK, aL]) => t({ x: aK, y: aL, w: 89, giaTri: 0, toiDa: 100, vao: aB }))),
        (this.skillBox = y(aB)));
    }
    ["set"](aA) {
      this.mount = aA;
      let aB = this.items(),
        aC = new Map((aA ? aA.gear : []).map((aE) => [aE.slot, aE]));
      for (let [aE, aF] of this.gear) {
        let aG = aC.get(aE) || null,
          aH = aG && aB ? aB.def(aG.id) : void 0;
        ((aF.it = aH ? aG : null), aF.view.root.classList.toggle("hidden", !aH));
        let aI = aB ? aB.store : null;
        av(aF.view, aH, aH ? { count: 1, quality: aG.quality, bind: !1 } : null, {
          unfit: !!(aH && aI && !as(aH, aI.level, aI.sex, aI.party)),
        });
        let aJ = aH && Array.isArray(aG.stars) ? aG.stars : [],
          aK = aJ.filter((aL) => aL > 0).length >= 10;
        (aF.box.classList.toggle("hidden", aJ.length === 0),
          aF.box.classList.toggle("is-full", aK),
          aF.box.classList.toggle("is-top", aK && !!(aA && aA.inlay && aA.inlay.includes(aE))),
          (aF.num.textContent = aK || aJ.length === 0 ? "" : String(aJ.length)));
      }
      let aD = aA ? Math.min(Math.max(aA.dream, 0), 100) : 0;
      ((this.dreamFill.style.width = (186 * aD) / 100 + "px"),
        this.bars.forEach((aL, aM) => {
          let aN = aA ? aA.pots[aM] : null;
          aL.datGiaTri(aN ? aN.now : 0, aN && aN.max > 0 ? aN.max : 100);
        }),
        (this.skillBox.textContent = ""),
        (aA ? aA.skills : []).slice(0, 10).forEach((aL, aM) => {
          let aN = ai(aL),
            aO = h({
              x: 792 + 77 * (aM % 5),
              y: 538 + 70 * Math.floor(aM / 5),
              co: 60,
              vao: this.skillBox,
              hinh: aN && aN.icon > 0 ? ax(aN.icon) : "",
              onBam: () =>
                aN &&
                u({
                  neo: aO.el,
                  w: 380,
                  dong: [
                    { chu: aN.name, mau: "var(--mk-cam)" },
                    { kieu: "mo-ta", chu: a8(aN.desc) },
                  ],
                }),
            });
        }));
    }
    ["hide"]() {}
  },
  S = class l extends ac {
    constructor(aA, aB, aC, aD = {}) {
      let aE = {
          ...aC,
          alert: (aG) => x({ chu: aG, huy: null, dongY: "Xác nhận" }),
          notice: (aG) => {
            aF && ((aF.loiTrong = { entry: aF.pageEntry, text: aG }), (aF.note.textContent = aG));
          },
        },
        aF = null;
      ((l.ctx = aA), super(aA.ui, aB, aE, aD), (aF = this));
    }
    ["build"](aA) {
      ((this.ctxM = l.ctx), (this.ui = aA));
      let aB = (this.mk = k({
        tieuDe: c["排行榜"],
        x: 80,
        y: 34,
        w: 1120,
        h: 674,
        tieuDeW: 385,
        ten: "mxh-cua-so" + (this.instance ? " mxh-dua-toc" : ""),
        onDong: () => this.closed(),
      })).el;
      ((this.bgNguoi = y(aB)),
        v(this.bgNguoi, "trai", 103, 81, 256, 412),
        (this.bgQuyTac = v(this.bgNguoi, "quy-tac", 100, 506, 262, 132)),
        v(this.bgNguoi, "bang", 372, 115, 808, 573),
        (this.bgDs = v(this.bgNguoi, "ds", 382, 125, 380, 553)),
        (this.bgPhai = v(this.bgNguoi, "phai", 772, 122, 398, 556)),
        (this.bgTc = y(aB)),
        v(this.bgTc, "nen-tc", 100, 67, 1080, 621));
      let aC = [this.instance ? c["江湖榜"] : c["RankingListPanel#江湖榜"], this.sameLabel(null)];
      (this.instance || aC.push(c["RankingListPanel#统计"]),
        (this.tabBar = n({
          ds: aC,
          x: 372,
          y: 67,
          kieu: "ngang",
          vao: aB,
          onChon: (aF) => {
            if (aF === 2) {
              this.toggleTotal();
              return;
            }
            (this.totalOpen && this.slideTotal(!1),
              this.setScope(aF === 1 ? al : ak),
              this.syncTabs());
          },
        })),
        (this.tabAll = this.tabBar.nodes[0]),
        (this.tabSame = this.tabBar.nodes[1]),
        this.instance &&
          ((this.mucBtns = am.map((aF, aG) => {
            let aH = r({
              chu: aF,
              kieu: "nho",
              x: 100 + aG * 68,
              y: 89,
              w: 58,
              h: 34,
              khe: { x: 10 },
              vao: aB,
              onBam: () => this.setMuc(aG),
            });
            return (aH.classList.add("mxh-muc-nut"), aH);
          })),
          this.syncMuc()),
        (this.dsBang = i({
          x: 116,
          y: this.instance ? 131 : 89,
          w: 238,
          h: this.instance ? 353 : 395,
          dongCao: 30,
          khe: 10,
          kieu: "tron",
          vao: aB,
          veDong: (aF, aG, aH) => {
            (aH.classList.add("mxh-bang-dong"),
              aH.append(a0("div", "mxh-i mxh-i-ink mxh-ink"), a0("span", "mxh-bang-chu", aF.name)),
              aH.classList.toggle("is-selected", aF.chon),
              (aH.dataset.vlTap = "1"),
              aH.addEventListener("click", () => aF.onBam()));
          },
        })),
        (this.boardList = this.dsBang.el.querySelector(".mk-ds-noi")),
        (this.boardScroll = { update() {} }),
        (this.trai = y(aB)));
      let aD = a1(a0("div", "mxh-t mxh-ngoc mxh-giua"), { x: 176.5, y: 516, w: 109, h: 27 });
      ((aD.textContent = "Quy tắc"),
        this.trai.append(aD),
        (this.ruleBox = g({ x: 110, y: 553, w: 238, h: 78, vao: this.trai, khongThanh: !0 })),
        this.ruleBox.el.classList.add("mxh-khong-thanh"),
        (this.rule = a0("div", "mxh-quy-tac")),
        this.ruleBox.noi.append(this.rule));
      let aE = s({
        x: 100,
        y: 648,
        w: 157,
        h: 40,
        toiDa: 14,
        khe: { x: 5, y: 30 },
        goiY: this.instance ? c["支持模糊搜索"] : c["RankingListPanel#支持模糊搜索"],
      });
      ((this.searchInput = aE.input),
        this.searchInput.addEventListener("keydown", (aF) => aF.stopPropagation()),
        this.trai.append(
          aE.el,
          r({
            chu: c["搜"],
            kieu: "nho",
            x: 262,
            y: 648,
            w: 100,
            h: 40,
            khe: { x: 5, y: 30 },
            onBam: () => this.submitSearch(),
          }),
        ),
        (this.note = p(aB, "", "mxh-nhac mxh-giua", 783, 123, 387, 25)),
        (this.gmBtn = r({
          chu: "Xếp lại",
          kieu: "nho",
          x: 860,
          y: 24,
          w: 110,
          h: 40,
          onBam: () => this.store.refreshNow(),
        })),
        this.gmBtn.classList.add("hidden"),
        aB.append(this.gmBtn),
        this.buildList(aB),
        this.buildPlayer(aB, aA),
        this.buildRide(aB),
        this.buildTotal(aB),
        (this.buffer = a1(a0("div", "mxh-cho hidden"), { x: 80, y: 90, w: 1120, h: 618 })),
        (this.bufferIcon = a0("div", "rk-buffer-icon")),
        this.buffer.append(this.bufferIcon),
        aB.append(this.buffer),
        (this.nameTip = a0("div", "hidden")),
        this.ve());
    }
    ["buildList"](aA) {
      let aB = (this.gList = y(aA));
      (p(aB, c["排名"], "mxh-ngoc mxh-giua", 382, 129.5, 80, 27),
        (this.colName = p(aB, b("姓名"), "mxh-ngoc mxh-giua", 462, 129.5, 135, 27)),
        (this.colValue = p(aB, "", "mxh-ngoc mxh-giua", 597, 129.5, 165, 27)),
        (this.colRank = this.colName),
        (this.rows = []));
      for (let aE = 0; aE < ap; aE++) {
        let aF = { node: null, cells: [], row: null },
          aG = a1(a0("div", "mxh-dong hidden"), { x: 382, y: bt + aE * yt, w: 380, h: kt });
        ((aG.dataset.vlTap = "1"), aG.addEventListener("click", (aH) => this.rowClick(aF.row, aH)));
        for (let [aH, aI, aJ] of [
          [0, 80, "mxh-so"],
          [80, 135, ""],
          [215, 165, "mxh-so"],
        ]) {
          let aK = a1(a0("span", "mxh-o " + aJ), { x: aH, y: 0, w: aI, h: kt });
          (aF.cells.push(aK), aG.append(aK));
        }
        ((aF.node = aG), this.rows.push(aF), aB.append(aG));
      }
      let aC = a1(a0("div", "mxh-t mxh-giua"), { x: 382, y: 593.5, w: 380, h: 27 });
      ((this.titleNote = a1(a0("div", "mxh-t mxh-cam mxh-giua mxh-ghi-danh-hieu hidden"), {
        x: 382,
        y: 607,
        w: 380,
        h: 18,
      })),
        (this.titleNote.style.cssText += "font-size:14px;line-height:18px;"),
        (this.mineBox = aC),
        aB.append(this.titleNote),
        (this.mineLabel = a0("span", "mxh-ngoc", b("您的当前排名") + "：")),
        (this.mineValue = a0("span", "mxh-vang", c["未上榜"])),
        aC.append(this.mineLabel, this.mineValue),
        aB.append(aC));
      let aD = "calc(var(--mk-hit, 40px) * .9)";
      ((this.firstBtn = w(aB, "vuong", b("首页"), 444, 639, 45, 39, () => this.setPage(1), [
        "calc(48px - " + aD + ")",
        "-3px",
      ])),
        (this.prevBtn = w(aB, "lui", "", 499, 641, 17.5, 35, () => this.setPage(this.page - 1), [
          "-7px",
          "calc(24.5px - " + aD + ")",
        ])),
        aB.append(a1(a0("div", "mxh-trang-o"), { x: 531.5, y: 643.5, w: 80, h: 30 })),
        (this.pageText = p(aB, "1/1", "mxh-so mxh-vang mxh-giua", 531.5, 647.5, 80, 22)),
        (this.nextBtn = w(aB, "toi", "", 626.5, 641, 17.5, 35, () => this.setPage(this.page + 1), [
          "calc(23.5px - " + aD + ")",
          "-6px",
        ])),
        (this.lastBtn = w(
          aB,
          "vuong",
          b("尾页"),
          655,
          639,
          45,
          39,
          () => this.setPage(this.pages),
          ["-5px", "calc(50px - " + aD + ")"],
        )));
    }
    ["buildPlayer"](aA, aB) {
      let aC = (this.gNguoi = y(aA));
      (v(aC, "nv-nen", 816, 161, 321, 321).classList.add("mxh-mo3"),
        v(aC, "buc", 849.5, 443.7, 253.4, 99.2),
        (this.frame = new O(
          () => (this.env.items ? this.env.items() : null),
          aB,
          aC,
          (aE, aF) => aE.hien(aF),
        )),
        (this.titleImg = a1(a0("div", "mxh-danh-hieu hidden"), {
          x: 866,
          y: 160,
          w: 200,
          h: 34.7,
        })),
        aC.append(this.titleImg),
        (this.detailState = a0("div", "hidden")));
      let aD = a1(a0("div", "mxh-off"), { x: 864, y: 314, w: 220, h: 37 });
      (aD.append(
        a1(a0("div", "mxh-t mxh-vang mxh-giua", c["PlayerRankingListCanvas#玩家不在线"]), {
          x: 0,
          y: 5,
          w: 220,
          h: 27,
        }),
      ),
        (this.detailState = aD),
        aD.classList.add("hidden"),
        aC.append(aD),
        (this.strip = this.dongNguoi(aC, 793, 592.5, 1160)),
        (this.likeBtn = w(aC, "thich", "", 783, 639, 45, 39, () => this.vote(ao))),
        this.likeBtn.setAttribute("aria-label", b("崇拜一下")),
        (this.likeText = p(aC, "0", "mxh-so mxh-cam mxh-giua", 828, 647.5, 81, 22)),
        (this.dislikeBtn = w(aC, "ghet", "", 918.5, 639, 45, 39, () => this.vote(an))),
        this.dislikeBtn.setAttribute("aria-label", b("鄙视一下")),
        (this.dislikeText = p(aC, "0", "mxh-so mxh-cam mxh-giua", 963.5, 647.5, 81, 22)));
    }
    ["dongNguoi"](aA, aB, aC, aD) {
      let aE = a1(a0("div", "mxh-t"), { x: aB, y: aC, h: 27 }),
        aF = a0("span", "mxh-xanh mxh-nho"),
        aG = a0("span", "mxh-so mxh-vang");
      aE.append(aF, aG);
      let aH = a1(a0("div", "mxh-t mxh-phai"), { x: aD - 200, y: aC, w: 200, h: 27 }),
        aI = a0("span", "mxh-xanh mxh-nho"),
        aJ = a0("span", "mxh-so mxh-vang");
      return (
        aH.append(aI, aJ),
        aA.append(aE, aH),
        {
          dat: (aK, aL, aM) => {
            ((aF.textContent = aK ? aK + ":\x20" : ""),
              (aG.textContent = aK ? String(aL) : ""),
              (aI.textContent = aM ? c["排名"] + ":\x20" : ""),
              (aJ.textContent = aM ? String(aM) : ""));
          },
        }
      );
    }
    ["buildRide"](aA) {
      let aB = (this.gTc = y(aA));
      ((this.rideDetail = aB),
        (this.rideFrameM = new _(() => (this.env.items ? this.env.items() : null), aB)));
      let aC = v(aB, "tc-off", 863, 224, 220, 37);
      (aC.append(
        a1(a0("div", "mxh-t mxh-vang mxh-giua", c["PlayerRankingListCanvas#玩家不在线"]), {
          x: 0,
          y: 5,
          w: 220,
          h: 27,
        }),
      ),
        (this.rideOff = aC),
        p(aB, vt[0] || "", "mxh-ngoc", 792, 352.5, 80, 27),
        (this.rideName = p(aB, "", "mxh-vang mxh-nho mxh-giua mxh-cat", 877, 352.5, 109, 27)),
        p(aB, vt[1] || "", "mxh-ngoc", 986, 352.5, 91, 27),
        (this.rideSavvy = p(aB, "", "mxh-so mxh-vang mxh-giua", 1082, 355, 78, 22)),
        [
          [B("攻击潜力"), 792, 399],
          [B("防御潜力"), 986, 399],
          [B("轻身潜力"), 792, 445.5],
          [B("健体潜力"), 986, 445.5],
        ].forEach(([aD, aE, aF]) => p(aB, aD, "mxh-ngoc", aE, aF, 80, 27)),
        (this.rideColLabel = p(aB, "", "mxh-ngoc mxh-cat", 792, 491.5, 85, 27)),
        (this.rideValue = p(aB, "", "mxh-so mxh-vang mxh-giua", 877, 494, 89, 22)),
        p(aB, c["排名"], "mxh-ngoc", 986, 491.5, 80, 27),
        (this.rideRank = p(aB, "", "mxh-so mxh-vang mxh-giua", 1071, 494, 89, 22)));
    }
    ["buildTotal"](aA) {
      let aB = (this.gTong = y(aA));
      v(aB, "tong", 382, 125, 788, 553);
      let aC = a1(a0("div", "mxh-giua mk-abs"), { x: 564, y: 144, w: 433, h: 33 });
      (aC.append(a2(c["RankingListPanel#统计"], "the-chon")), aB.append(aC));
      let aD = (c["RankingListTotalCanvas#全部排行榜名称"] + "\x0a" + c["神圣战斗力"]).split(
          "\x0a",
        ),
        aE = c["RankingListTotalCanvas#全部排行榜名称2"].split("\x0a");
      this.totalSides = [];
      for (let [aF, aG, aH] of [
        [382, a9, aD],
        [786, aa, aE],
      ]) {
        (p(aB, "Hạng mục", "mxh-ngoc mxh-giua", aF + 10, 217.5, 108, 27),
          p(aB, c["RankingListTotalCanvas#江湖榜"], "mxh-ngoc mxh-giua", aF + 138, 217.5, 108, 27),
          p(aB, c["RankingListTotalCanvas#同级榜"], "mxh-ngoc mxh-giua", aF + 266, 217.5, 108, 27));
        let aI = { types: [], cells: [] },
          aJ = 0;
        (aG.forEach((aK, aL) => {
          if (aK === 0) return;
          let aM = 274.4 + 45.9 * aJ++;
          (p(aB, (aH[aL] || "").trim(), "mxh-cam mxh-giua", aF, aM, 124.7, 27),
            aI.types.push(aK),
            aI.cells.push([
              p(aB, "", "mxh-so mxh-trang mxh-giua", aF + 138, aM + 2.5, 108, 22),
              p(aB, "", "mxh-so mxh-trang mxh-giua", aF + 266, aM + 2.5, 108, 22),
            ]));
        }),
          this.totalSides.push(aI));
      }
      this.total = aB;
    }
    ["setOpen"](aA) {
      if (aA) {
        let aB = this.open;
        (this.mk.hien(),
          (this.open = !0),
          !aB && this.env.sound && this.env.sound(!0),
          this.store.requestCatalog(),
          this.renderCatalog());
      } else this.open && (this.mk.an(), this.closed());
    }
    ["toggle"]() {
      if (this.open && az(this.mk.el)) {
        this.mk.hien();
        return;
      }
      this.setOpen(!this.open);
    }
    ["ve"]() {
      let aA = !!this.totalOpen,
        aB = !aA && this.isRide(this.store.board(this.type)),
        aC = (aD, aE) => aD.classList.toggle("hidden", !aE);
      (aC(this.bgNguoi, !aB),
        aC(this.bgPhai, !aA),
        aC(this.bgDs, !aA),
        this.dsBang.el.classList.toggle("mxh-khong-chon", aA),
        aC(this.bgTc, aB),
        aC(this.trai, !0),
        aC(this.note, !aA),
        aC(this.gList, !aA),
        aC(this.gNguoi, !aA && !aB),
        aC(this.gTc, aB),
        aC(this.gTong, aA),
        this.syncTabs());
    }
    ["syncMuc"]() {
      for (let [aA, aB] of (this.mucBtns || []).entries())
        (aB.classList.toggle("hidden", !this.coMuc(aA)),
          aB.classList.toggle("mk-nut--nho-vang", aA === this.muc),
          aB.classList.toggle("mk-nut--nho", aA !== this.muc));
    }
    ["syncTabs"]() {
      this.tabBar.datChon(this.totalOpen ? 2 : this.scope === al ? 1 : 0);
    }
    ["veDsBang"]() {
      (this.dsBang.datDs(
        this.boards().map((aA) => ({
          name: this.boardName(aA),
          chon: aA.id === this.type,
          onBam: () => this.setBoard(aA.id),
        })),
        !0,
      ),
        (this.boardList = this.dsBang.el.querySelector(".mk-ds-noi")));
    }
    ["renderCatalog"]() {
      let aA = this.boards();
      (aA.some((aB) => aB.id === this.type) ||
        ((this.type = aA.length > 0 ? aA[0].id : 0), (this.scope = ak), (this.page = 1)),
        this.syncMuc(),
        this.veDsBang(),
        this.nhacGio(),
        this.gmBtn.classList.toggle("hidden", !this.store.gm),
        this.renderBoard());
    }
    ["nhacGio"]() {
      let aA = this.store.hour;
      this.note.textContent = this.instance
        ? c["每日凌晨6点更新排行数据"].replace("6h", aA + "h")
        : c["RankingListPanel#0"].replace("06:00", String(aA).padStart(2, "0") + ":00");
    }
    ["renderBoard"]() {
      let aA = this.store.board(this.type),
        aB = this.isRide(aA);
      (this.tabBar.hien(1, !!aA && aA.sameLevel),
        this.tabBar.datChu(1, this.sameLabel(aA)),
        (this.rule.textContent = aA ? (this.scope === al ? aA.ruleSame : aA.rule) : ""),
        this.ruleBox.capNhat());
      let aC = !this.instance && this.scope === ak ? a6(this.type) : "";
      ((this.titleNote.textContent = aC),
        this.titleNote.classList.toggle("hidden", !aC),
        (this.mineBox.style.top = (aC ? 588 : 593.5) + "px"),
        (this.mineBox.style.lineHeight = aC ? "20px" : ""),
        (this.colValue.textContent = aA ? aA.column : ""),
        (this.colName.textContent = aB ? c["Rank_RankMediator#坐骑主人"] : b("姓名")),
        (this.rideColLabel.textContent = aA ? aA.column : ""),
        (this.mineLabel.textContent = aB ? c["您的当前排名："] : b("您的当前排名") + "："),
        (this.picked = 0),
        (this.pickedRow = null),
        this.clearDetail(),
        this.ve(),
        this.showPage(!0));
    }
    ["renderPage"](aA) {
      ((this.pageEntry = aA),
        super.renderPage(aA),
        !!aA && this.rows.every((aB) => aB.node.classList.contains("hidden"))
          ? this.loiTrong &&
            this.loiTrong.entry === aA &&
            (this.note.textContent = this.loiTrong.text)
          : this.nhacGio());
      for (let aB of this.rows)
        aB.node.className = aB.node.className.replace(/\brk-row\b/, "mxh-dong");
    }
    ["pick"](aA) {
      (super.pick(aA), aA && ((this.pickedRow = aA), this.veNguoi()));
    }
    ["clearDetail"]() {
      (super.clearDetail(),
        this.rideOff.classList.add("hidden"),
        this.rideFrameM.set(null),
        this.veNguoi());
    }
    ["veNguoi"]() {
      let aA = this.picked !== 0 ? this.pickedRow : null,
        aB = this.store.board(this.type),
        aC = aA ? this.rows.find((aE) => aE.row === aA) : null,
        aD = aC ? aC.cells[2].textContent : "";
      (this.strip.dat(aA && aB ? aB.column : "", aD, aA ? aA.rank : 0),
        (this.rideValue.textContent = aD),
        (this.rideRank.textContent = aA ? String(aA.rank) : ""));
    }
    ["ensureRideFrame"]() {
      return ((this.rideFrame = this.rideFrameM), this.rideFrame);
    }
    ["onRideView"](aA) {
      if (!this.open || aA.role !== this.picked || !this.isRide(this.store.board(this.type)))
        return;
      let aB = aA.mount;
      ((this.rideName.textContent = aB ? aB.name : ""),
        (this.rideSavvy.textContent = aB ? String(aB.savvy) : ""),
        this.ensureRideFrame().set(aB),
        this.rideOff.classList.toggle("hidden", !!aB),
        this.showTitle(!0),
        this.answered(aA.role, aA.online !== !1));
    }
    ["showRowMenu"](aA, aB) {
      if (!this.open) return;
      let aC = this.ctxM.bus,
        aD = a7(aA.row, aA.type, this.env.self().id, (aM, aN) => aC.emit(aM, aN), aA.instance, aB);
      if (aD.length === 0) return;
      let aE = a5({ ten: "mxh-thuc-don", z: 58 });
      aE.dataset.stack = "none";
      let aF = a1(a0("div", "mxh-che"), { x: -400, y: -400, w: 2080, h: 1520 });
      (aF.addEventListener("click", () => aE.remove()), aE.append(aF));
      let aG = this.rows.findIndex((aM) => aM.row === aA.row),
        aH = 45 + 50 * Math.min(aD.length, 4),
        aI = Math.min(Math.max(bt + Math.max(aG, 0) * yt + 1, 100), 720 - aH - 12),
        aJ = a1(a0("div", "mxh-menu"), { x: 768, y: aI, w: 150, h: aH }),
        aK = a1(a0("div", "mxh-menu-dau"), { x: 0, y: 0, w: 150, h: 35 });
      (aK.append(a1(a0("div", "mxh-t mxh-ngoc mxh-dam", "Khác"), { x: 56, y: 1, h: 33 })),
        aD.length > 4 &&
          aK.append(a1(a0("div", "mxh-i mxh-i-menu-mui"), { x: 131, y: 7, w: 10.8, h: 21.5 })),
        aJ.append(aK),
        aE.append(aJ));
      let aL = (aM, aN, aO) =>
        r({
          chu: aM.label,
          kieu: "nho",
          x: aN,
          y: aO,
          w: 130,
          h: 40,
          khe: { y: 10 },
          vao: aE,
          onBam: () => {
            (aE.remove(), aM.run());
          },
        });
      (aD.slice(0, 4).forEach((aM, aN) => aL(aM, 778, aI + 45 + 50 * aN)),
        aD.length > 4 &&
          (o({ x: 923, y: aI + 34, w: 150, h: 50 * (aD.length - 4) + 10, kieu: "toi", vao: aE }),
          aD.slice(4).forEach((aM, aN) => aL(aM, 933, aI + 44 + 50 * aN))));
    }
    ["slideTotal"](aA, aB = !1) {
      (super.slideTotal(aA, aB), this.mk && this.ve());
    }
    ["slideAward"]() {}
    ["onAward"]() {}
    ["toggleAward"]() {}
    ["renderTotal"](aA) {
      for (let aB of this.totalSides) {
        let [aC, aD] = ab(aB.types, aA).map((aE) => aE.split("\x0a"));
        aB.cells.forEach(([aE, aF], aG) => {
          ((aE.textContent = aC[aG] || ""), (aF.textContent = aD[aG] || ""));
        });
      }
    }
    ["hideAwardTip"]() {
      this.frame && this.frame.hideTip();
    }
  };
function Ut(aA) {
  let aB = aA.game && aA.game.rank;
  if (!aB) return;
  aA.addStyle("css/m/xep-hang.css");
  let aC = new S(aA, aB.store, aB.env),
    aD = new S(aA, aB.store, aB.env, { panel: "instance" });
  aB.gan(aC, aD);
}
export { S as MRankWindow, Ut as dung };
