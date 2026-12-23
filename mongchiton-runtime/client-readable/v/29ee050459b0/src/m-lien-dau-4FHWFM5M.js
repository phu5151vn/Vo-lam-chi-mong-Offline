import { c as d } from "./chunk-JXYCFMD2.js";
import { f as e } from "./chunk-6W54ZZM5.js";
import {
  A as g,
  C as h,
  D as i,
  E as k,
  F as l,
  G as o,
  I as p,
  R as r,
  r as s,
  s as t,
  t as u,
  v,
  w,
  z as x,
} from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { f as B, k as C } from "./chunk-BOZASHNR.js";
import "./chunk-ELALRHQF.js";
import "./chunk-ZV2QBOJD.js";
import {
  A as L,
  D as P,
  E as T,
  F as a0,
  G as a1,
  H as a2,
  e as a3,
  h as a4,
  j as a5,
  k as a6,
  l as a7,
  m as a8,
  w as a9,
  x as aa,
  z as ab,
} from "./chunk-ZAK6VKNZ.js";
import { a as ac } from "./chunk-AGHFFY74.js";
import { e as ad, j as ae } from "./chunk-PV2JRICR.js";
import "./chunk-JCWZ3BKM.js";
import { a as af } from "./chunk-GVXMU6LM.js";
import "./chunk-JG3P4MPH.js";
import "./chunk-DJ2JPWI3.js";
import "./chunk-Y43BGIS7.js";
import "./chunk-LN5CHFOF.js";
import "./chunk-4VSFWX55.js";
import "./chunk-WYDR25XF.js";
import "./chunk-4STKYQAT.js";
import "./chunk-FFIQRTQH.js";
import "./chunk-OIG7TE4W.js";
import "./chunk-G4B32ENP.js";
import "./chunk-2RNPHYRH.js";
import "./chunk-KBIIUWAQ.js";
import "./chunk-NYNBJRZB.js";
import "./chunk-VJNV44KA.js";
import "./chunk-ASOPM3FN.js";
import "./chunk-QMGGJAR7.js";
import "./chunk-NR7G7JTR.js";
import "./chunk-TALRHGFH.js";
import "./chunk-HVJ2L7BF.js";
import "./chunk-ZSJPWQZ5.js";
import "./chunk-PZ2RIQ5K.js";
import "./chunk-SQGTAHHV.js";
import "./chunk-4R5XLBLK.js";
import "./chunk-KSZHFDRR.js";
import "./chunk-6KYLOUH7.js";
import "./chunk-6XJ2E2W6.js";
import "./chunk-HROAJWRT.js";
import "./chunk-UHNAHVYH.js";
import "./chunk-KWP3NJEU.js";
import "./chunk-PI46AC43.js";
import "./chunk-77CHULEZ.js";
import "./chunk-NOBUJN2N.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import "./chunk-XED3VBF3.js";
import { e as ag } from "./chunk-OHRQIGPL.js";
import "./chunk-R5MHLD4X.js";
import "./chunk-QFW2SN56.js";
import "./chunk-ENOQP7AN.js";
import { j as ah, k as ai } from "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-5LYL4IQS.js";
import "./chunk-WOT6VMZA.js";
var z = {
  vang: "#f4ed8a",
  cam: "#ffba2f",
  ngoc: "#73eebb",
  xanh: "#38ff26",
  lam: "#5ca8ff",
  do: "#ff3a3a",
  trang: "#ffffff",
};
function y(aj, ak, al, am, an, ao) {
  let ap = t(s("div", "mld-i mld-i-" + ak), { x: al, y: am, w: an, h: ao });
  return (aj.append(ap), ap);
}
function c(aj, ak, al, am, an, ao, ap) {
  let aq = t(s("div", "mld-t " + (al || ""), ak), { x: am, y: an, w: ao, h: ap });
  return (aj.append(aq), aq);
}
var N = (aj) =>
  String(aj || "")
    .replace(/[\s　]+/g, "\x20")
    .trim();
function Tt(aj, ak, al, am) {
  let an = v(w(s("button", "mk-close"), 80, 80));
  return (
    (an.type = "button"),
    an.setAttribute("aria-label", "Đóng"),
    t(an, { x: ak, y: al, w: 80, h: 80 }),
    an.addEventListener("click", am),
    aj.append(an),
    an
  );
}
function vt(aj, ak) {
  let al = g({
    ...aj,
    onDong: () => {
      (al.el.classList.remove("hidden"), ak.close());
    },
  });
  return al;
}
var Lt = (() => {
    let aj = {};
    for (let ak = 0; ak < 6; ak++)
      ((aj[1 + ak] = [115, 154 + 72 * ak]), (aj[7 + ak] = [440, 154 + 72 * ak]));
    return ((aj[13] = [278, 514]), (aj[14] = [206, 514]), (aj[16] = [350, 514]), aj);
  })(),
  F = class extends a2 {
    constructor(aj, ak, al) {
      (super(aj, ak, al), (this.pcWin = this.win));
      let am = (this.w = vt(
        {
          tieuDe: ak("#征服"),
          x: 86,
          y: 51,
          w: 1108,
          h: 625,
          tieuDeW: 385,
          ten: "mld-cq",
          ho: "chinh-phuc",
        },
        this,
      )).el;
      ((this.the = h({
        ds: [ak("#跨服论剑天下第一"), ak("#3V3跨服竞技场"), a1],
        x: 107,
        y: 84,
        chon: 1,
        vao: am,
        onChon: (aB) => {
          aB === 2
            ? (this.the.datChon(1), this.showTab(2))
            : aB === 0 && (this.the.datChon(1), this.showTab(0));
        },
      })),
        i({ x: 96, y: 132, w: 1088, h: 500, vao: am }),
        (this.watchTabM = af({
          bus: al.bus,
          kind: () => 1,
          onBam: () => al.watch && al.watch(1),
          mobile: "ld",
        })),
        am.append(this.watchTabM.el),
        c(am, ak("#LienDauGio"), "mld-cam mld-cq-gio", 832, 84, 310),
        y(am, "cq-nen", 104, 142, 1068, 514));
      let an = new ac(() => al.items()),
        [ao, ap, aq] = an.nodes;
      (ao.classList.add("mld-cq-hinh"), ap.classList.add("mld-cq-tb"));
      for (let [aB, aC] of an.views) {
        let aD = Lt[aB];
        aD &&
          (aC.root.classList.add("mld-o"),
          (aC.root.style.left = aD[0] + "px"),
          (aC.root.style.top = aD[1] + "px"));
      }
      (aq.classList.add("mld-o"), ap.append(aq), (this.frame = an));
      let ar = (this.titleImg = t(s("img", "mld-cq-danh-hieu hidden"), {
        x: 207,
        y: 170,
        w: 200,
        h: 35,
      }));
      ((ar.alt = ""),
        (ar.draggable = !1),
        (ar.src = ai(ah.SCENE, ab)),
        (this.offline = c(am, ak("#玩家不在线"), "mld-giua hidden", 182, 300, 250, 27)));
      let [as, au] = String(ak("#被崇拜次数:　　　被鄙视次数:")).split(/　+/),
        av = c(am, "", "mld-cam mld-giua", 166, 579, 141, 27),
        aw = c(am, "", "mld-cam mld-giua", 312, 579, 130, 27);
      ((this.likeText = s("span", "mld-vang", "0")),
        (this.dislikeText = s("span", "mld-vang", "0")),
        av.append(N(as) + "\x20", this.likeText),
        aw.append(N(au) + "\x20", this.dislikeText),
        am.append(ao, ap, ar),
        o({
          chu: N(ak("#崇拜一下")),
          kieu: "nho",
          x: 172,
          y: 611,
          w: 130,
          h: 40,
          khe: { x: 10 },
          onBam: () => this.vote(1),
          vao: am,
        }),
        o({
          chu: N(ak("#鄙视一下")),
          kieu: "nho",
          x: 312,
          y: 611,
          w: 130,
          h: 40,
          khe: { x: 10 },
          onBam: () => this.vote(0),
          vao: am,
        }),
        c(am, ak("#排名"), "mld-ngoc mld-giua", 547, 156.5, 96, 27),
        c(am, ak("#姓名"), "mld-ngoc mld-giua", 663, 156.5, 270, 27),
        c(am, ak("#本周曾获论剑声望本周曾获论剑声望"), "mld-ngoc mld-giua", 943, 156.5, 211, 27),
        (this.rows = []),
        (this.ds = e({
          x: 537,
          y: 190,
          w: 650,
          h: 235,
          dongCao: 43,
          khe: 5,
          kieu: "tron",
          vao: am,
          veDong: (aE, aF, aG) => {
            (aG.classList.add("mld-cq-dong"),
              c(aG, String(aE.rank), "mld-so mld-giua", 16, 10.5, 100, 22),
              c(aG, ad(aE.name), "mld-giua mld-cat", 116, 8, 290, 27),
              c(aG, String(aE.score), "mld-giua", 406, 8, 200, 27));
          },
          onChon: (aE) => this.pick(aE.id),
        })));
      let ax = (aE, aF, aG, aH) => {
        let aI = w(v(s("button", "mld-i mld-i-" + aE + " mld-nut-trang")), 17.5, 35, { x: 15 });
        ((aI.type = "button"),
          aI.setAttribute("aria-label", aG),
          t(aI, { x: aF, y: 445, w: 17.5, h: 35 }),
          aI.addEventListener("click", () => this.go(this.page + aH)),
          am.append(aI));
      };
      (ax("trang-truoc", 775, "Trang trước", -1),
        am.append(t(s("div", "mld-o-trang"), { x: 807.5, y: 447.5, w: 80, h: 30 })),
        (this.pageLabel = c(am, "1/1", "mld-so mld-ngoc mld-giua", 807.5, 451.5, 80, 22)),
        ax("trang-sau", 902.5, "Trang sau", 1),
        (this.rule1 = s("div", "")),
        ae(this.rule1, ak("JingjiChangPanel#论剑声望可用于声望商城购物，每周一7:00清空，请勿囤积")),
        (this.rule2 = s("div", "")),
        this.setMyRank(!1, 0),
        am.append(t(s("div", "mld-bc-nen"), { x: 553, y: 488, w: 621, h: 107 })));
      let ay = t(s("div", "mld-bc"), { x: 565, y: 494, w: 601, h: 59 }),
        az = (aE) => {
          let aF = p({
            chu: P[aE].t,
            x: 0,
            y: 0,
            khe: { x: 12 },
            onDoi: () => this.togglePick(aE),
            vao: ay,
          });
          return (
            aF.el.classList.add("mld-bc-tk"),
            aF.el.addEventListener("click", () => {
              let aG = this.pickLock();
              aG && al.notice(aG, 1);
            }),
            aF
          );
        };
      this.bcTicks = { [a9]: az(a9), [aa]: az(aa) };
      let aA = w(v(s("button", "mld-bc-hoi")), 59, 59, { x: 12 });
      ((aA.type = "button"),
        aA.setAttribute("aria-label", "Chú giải bắt cặp"),
        aA.addEventListener("click", () => this.moGiaiBatCap(aA)),
        ay.append(aA),
        am.append(ay),
        (this.bcHoi = aA),
        (this.bcDai = ay),
        (this.bcNote = c(am, "", "mld-bc-note", 565, 549, 594)),
        this.drawPick(),
        o({
          chu: ak("#声望商店购物"),
          kieu: "nho",
          x: 537,
          y: 611,
          w: 209,
          h: 40,
          khe: { x: 16 },
          onBam: () => al.shop(),
          vao: am,
        }),
        o({
          chu: ak("#跨服包裹与收益取回"),
          kieu: "nho",
          x: 762,
          y: 611,
          w: 222,
          h: 40,
          khe: { x: 16 },
          onBam: () => al.bag(),
          vao: am,
        }),
        o({
          chu: ak("#开始竞技"),
          kieu: "nho-vang",
          x: 1000,
          y: 611,
          w: 149,
          h: 40,
          khe: { x: 16 },
          onBam: () => al.start(),
          vao: am,
        }));
    }
    get ["visible"]() {
      return !!(this.w && this.w.mo) || !this.win.classList.contains("hidden");
    }
    ["open"]() {
      (this.pcWin.classList.add("hidden"),
        this.w.hien(),
        this.the.datChon(1),
        super.showTab(1, !0));
    }
    ["showTab"](aj, ak = !1) {
      if (aj === 1 && this.w && !this.pcWin.classList.contains("hidden")) {
        this.open();
        return;
      }
      super.showTab(aj, ak);
    }
    ["close"]() {
      (super.close(), this.w && (this.frame.hideTip(), this.w.an()));
    }
    ["toggle"]() {
      this.visible ? this.close() : this.open();
    }
    ["setRank"](aj) {
      if (
        ((this.pages = Math.max(1, aj.pages)),
        (this.rows = aj.rows),
        this.ds.datDs(aj.rows),
        (this.pageLabel.textContent = this.page + "/" + this.pages),
        aj.rows.length === 0)
      ) {
        (this.api.notice(this.t("#暂无数据")), this.clearDetail(!1), (this.picked = 0));
        return;
      }
      this.pick(aj.rows[0].id);
    }
    ["pick"](aj) {
      this.picked = aj;
      let ak = this.rows.findIndex((al) => al.id === aj);
      (this.ds.datChon(ak), this.clearDetail(!1), this.api.player(aj));
    }
    ["drawPick"]() {
      if ((super.drawPick(), !this.bcTicks)) return;
      let aj = !!this.pickLock();
      for (let al of [a9, aa]) {
        let am = this.bcTicks[al];
        (am.datBat((this.pk.flags & al) !== 0),
          am.datTat(aj),
          am.el.classList.toggle("hidden", !T(al)));
      }
      let ak = !T(a9) && !T(aa);
      (this.bcDai.classList.toggle("hidden", ak),
        this.bcNote.classList.toggle("hidden", ak),
        (this.bcNote.textContent = a0(this.pk.flags, this.pk.wait)));
    }
    ["moGiaiBatCap"](aj) {
      if (this.bcGiai) {
        this.bcGiai.an();
        return;
      }
      let ak = r({
        neo: aj,
        w: 560,
        onAn: () => {
          this.bcGiai = null;
        },
      });
      ak.hop.classList.add("mld-bc-giai");
      for (let am of [a9, aa])
        T(am) &&
          ak.noiDung.append(
            s("div", "mld-bc-giai-ten", P[am].t),
            s("div", "mld-bc-giai-mo", P[am].d),
          );
      let al = this.pickLock();
      (al && ak.noiDung.append(s("div", "mld-bc-giai-khoa", al)),
        ak.noiDung.append(
          s("div", "mk-chu-giai-ke"),
          this.rule1.cloneNode(!0),
          this.rule2.cloneNode(!0),
        ),
        ak.datCho(),
        (this.bcGiai = ak));
    }
    ["setMyRank"](aj, ak) {
      if (!this.w) {
        super.setMyRank(aj, ak);
        return;
      }
      let al = this.t(aj ? "#【已上榜】" : "#【未上榜】");
      ae(this.rule2, L, [z.vang, z.cam, al, z.cam, ak]);
    }
  },
  xt = { 1: "Thiếu Lâm", 2: "Toàn Chân", 3: "Cổ Mộ", 4: "Đào Hoa", 5: "Bạch Đà", 6: "Minh Giáo" },
  K = class {
    constructor(aj, ak, al) {
      ((this.t = ak), (this.reply = al), (this.timer = 0), (this.left = 0));
      let am = (this.win = x({ ten: "mld-bd", an: !0 }));
      y(am, "bd-nen", 396, 143, 450, 379);
      let an = t(s("div", "mld-tieu-de"), { x: 513, y: 141, w: 220, h: 41 });
      (an.append(u(ak("#竞技场报名"), "tieu-de")),
        am.append(an),
        Tt(am, 803, 128, () => {
          (this.reply(!1), this.close());
        }),
        y(am, "bd-khung", 419, 190, 406, 78),
        y(am, "bd-o", 429, 198, 60, 60),
        (this.head = t(s("div", "mld-bd-mat"), { x: 431, y: 200, w: 56, h: 56 })),
        am.append(this.head));
      let ao = (ar, as, au, av) => {
        let aw = c(am, "", "mld-cam mld-cat", as, au, av, 27),
          ax = s("span", "mld-vang");
        return (aw.append(ar + ":\x20", ax), ax);
      };
      ((this.leader = ao(ak("#队长"), 500.5, 196, 190)),
        (this.level = ao(ak("#等级"), 697, 196, 137)),
        (this.guild = ao(ak("#帮派"), 500.5, 233, 190)),
        (this.party = ao(ak("#门派"), 697, 233, 137)));
      let ap = d({ x: 427, y: 279, w: 400, h: 112, vao: am });
      (ap.noi.classList.add("mld-bd-loi"),
        ap.noi.append(
          s("div", "mld-cam", ak("#邀请您与他一起参与跨服竞技场")),
          s("div", "", ak("#报名后您将会随机遇到来自于其他区服玩家的战斗")),
          s(
            "div",
            "",
            ak("#在竞技场中您将获得声望与人物经验。声望可用于兑换声望商店中的装备与商城道具."),
          ),
          s(
            "div",
            "mld-do",
            ak(
              "#建议您打开“征服”面板，将需要进入竞技场的药品拖入跨服背包中，否则进入跨服后将无药可用.",
            ),
          ),
        ),
        (this.cuon = ap),
        c(am, ak("#请问您是否同意传送"), "mld-cam mld-giua", 434.5, 397, 196, 27));
      let aq = c(am, ak("#倒计时") + ":\x20", "mld-cam mld-giua", 640.5, 397, 167, 27);
      ((this.count = s("span", "mld-do mld-bd-dem", "15")),
        aq.append(this.count),
        o({
          chu: ak("#同意"),
          kieu: "vang",
          x: 416,
          y: 434,
          w: 200,
          h: 65,
          khe: { x: 10 },
          onBam: () => this.reply(!0),
          vao: am,
        }),
        o({
          chu: ak("#拒绝"),
          kieu: "to",
          x: 626,
          y: 434,
          w: 200,
          h: 65,
          khe: { x: 10 },
          onBam: () => this.reply(!1),
          vao: am,
        }),
        k({ x: 862, y: 190, w: 330, h: 230, kieu: "toi", vao: am }),
        l({ chu: ak("#队员列表"), x: 872, y: 198, w: 310, vao: am }),
        (this.list = t(s("div", "mld-bd-ds"), { x: 874, y: 232, w: 306, h: 180 })),
        am.append(this.list));
    }
    get ["visible"]() {
      return !this.win.classList.contains("hidden");
    }
    ["show"](aj) {
      (this.win.classList.remove("hidden"),
        this.timer || this.startTimer(),
        (this.head.style.backgroundImage = aj.head
          ? 'url("' +
            (ag(aj.head) ||
              ai(ah.LOGIN, "ui.login.head.head_" + String(aj.head).split("").join("_"))) +
            "\x22)"
          : ""),
        (this.leader.textContent = ad(aj.leader)),
        (this.level.textContent = String(aj.level)),
        (this.guild.textContent = aj.guild),
        (this.party.textContent = xt[aj.party] || ""),
        this.list.replaceChildren());
      for (let ak of aj.members) {
        let al =
            ak.state === a5
              ? ["mld-xanh", this.t("#同意")]
              : ak.state === a6
                ? ["mld-do", this.t("#拒绝")]
                : ["", this.t("ProcessionListRender#1")],
          am = s("div", "mld-bd-dong");
        (am.append(
          s("span", "mld-cat", ad(ak.name)),
          s("span", "", ak.level + "\x20" + this.t("#级")),
          s("span", "", xt[ak.party] || ""),
          s("span", al[0], al[1]),
        ),
          this.list.append(am));
      }
      this.cuon.capNhat(!0);
    }
    ["startTimer"]() {
      ((this.left = 15),
        (this.count.textContent = String(this.left)),
        (this.timer = window.setInterval(() => {
          (this.left--,
            (this.count.textContent = String(this.left)),
            this.left <= 0 && this.stopTimer());
        }, 1000)));
    }
    ["stopTimer"]() {
      this.timer && (window.clearInterval(this.timer), (this.timer = 0));
    }
    ["close"]() {
      (this.stopTimer(), this.win.classList.add("hidden"));
    }
  },
  kt = [
    [111, 96],
    [207, 172],
    [379, 173],
    [552, 173],
    [725, 174],
    [899, 140],
    [1039, 127],
  ],
  Ct = 4,
  U = class {
    constructor(aj, ak, al) {
      ((this.t = ak), (this.runs = [0, 0]));
      let am = g({
        tieuDe: ak("#竞技结果"),
        x: 86,
        y: 51,
        w: 1107,
        h: 659,
        tieuDeW: 385,
        dong: !1,
        ten: "mld-kq",
      });
      ((this.w = am), (this.win = am.el));
      let an = am.el;
      (y(an, "kq-nen", 104, 96, 1068, 598),
        (this.heads = kt.map(([ao, ap]) => c(an, "", "mld-ngoc mld-giua", ao, 108.5, ap, 27))),
        (this.list = t(s("div", "mk-abs"), { x: 0, y: 0, w: 0, h: 0 })),
        an.append(this.list),
        (this.yellow = c(an, "", "mld-kq-doi mld-cam mld-giua", 110, 400, 342, 33)),
        (this.blue = c(an, "", "mld-kq-doi mld-lam mld-giua", 827, 400, 342, 33)),
        (this.text = t(s("div", "mld-kq-loi"), { x: 124, y: 461, w: 1029, h: 150 })),
        an.append(this.text),
        o({
          chu: ak("#退出竞技"),
          kieu: "nho",
          x: 575,
          y: 645,
          w: 130,
          h: 40,
          vao: an,
          onBam: () => {
            (al(), this.close());
          },
        }));
    }
    get ["visible"]() {
      return this.w.mo;
    }
    ["show"](aj) {
      let ak = this.t;
      ([
        "#排名",
        "#角色名",
        "#所属队伍",
        aj.flagMap ? "#曾占领旗帜数" : "#胜负状态",
        "#胜率",
        "#击败玩家数",
        "#被击败次数",
      ].forEach((ar, as) => {
        this.heads[as].textContent = ak(ar);
      }),
        this.list.replaceChildren(),
        aj.rows.forEach((ar, as) => {
          let au = 2;
          aj.flagMap
            ? aj.yellow !== aj.blue && (au = (ar.team === a4) == aj.yellow > aj.blue ? 1 : 0)
            : aj.winner > 0 && (au = ar.team === aj.winner ? 1 : 0);
          let av = aj.flagMap
              ? String(ar.flags)
              : ak(au === 1 ? "#战胜" : au === 0 ? "#战败" : "#战平"),
            aw = 145 + 41 * as;
          (y(this.list, "kq-dong", 110, aw, 1056, 36),
            [
              String(as + 1),
              ad(ar.name),
              ak(ar.team === a4 ? "#黄队" : "#蓝队"),
              av,
              Math.floor(ar.rate / 100) + "%",
              String(ar.kills),
              String(ar.deaths),
            ].forEach((ax, ay) => {
              let [az, aA] = kt[ay];
              c(
                this.list,
                ax,
                "mld-giua mld-cat" +
                  (ay === 4 ? " mld-xanh" : "") +
                  (ay === 0 || ay === 2 ? " mld-so" : ""),
                az,
                aw + 4.5,
                aA,
                27,
              );
            }));
        }),
        this.dem(0, this.yellow, ak(aj.flagMap ? "#黄队最终占旗数" : "#黄队击败对手数"), aj.yellow),
        this.dem(1, this.blue, ak(aj.flagMap ? "#蓝队最终占旗数" : "#蓝队击败对手数"), aj.blue));
      let al = aj.reward,
        am,
        an;
      aj.mine === a8
        ? ([am, an] = [ak("JingjiResultPanel#恭喜，您所在队伍本次竞技胜利"), "mld-xanh"])
        : aj.mine === a7
          ? ([am, an] = [
              ak("JingjiResultPanel#很遗憾，您所在队伍本次竞技失败") + ak("#您额外获得安慰奖："),
              "mld-do",
            ])
          : ([am, an] = [ak("JingjiResultPanel#您所在队伍本次竞技战平"), "mld-trang"]);
      let [ao, ...ap] = String(am).split(/<br\s*\/?>/i);
      (this.text.replaceChildren(),
        this.text.append(s("div", "mld-kq-tieu " + an, ao)),
        ap.length > 0 && this.text.append(s("div", "", ap.join("\x20"))));
      let aq = (ar, as, au, av) => {
        let aw = s("div", "");
        (aw.append(
          ak(ar),
          s("span", "mld-xanh", String(as)),
          "(" + ak("#本场") + ")/ ",
          s("span", "mld-ngoc", String(au)),
          "(" + ak("#今日") + ")/ ",
          s("span", "mld-ngoc", String(av)),
          "(" + ak("#今日上限") + ")",
        ),
          this.text.append(aw));
      };
      (aq("#经验：", al.exp, al.expDay, al.expMax),
        aq("#真气：", al.zq, al.zqDay, al.zqMax),
        aq("#论剑声望：", al.sw, al.swDay, al.swMax),
        this.text.append(s("div", "", ak("#竞技收益已全部进入跨服包裹，返回原服后可领"))),
        this.w.hien());
    }
    ["dem"](aj, ak, al, am) {
      this.runs[aj] && (window.cancelAnimationFrame(this.runs[aj]), (this.runs[aj] = 0));
      let an = (ar) => {
        ak.textContent = al + "\x20" + ar;
      };
      if (!(am > 0)) {
        an(0);
        return;
      }
      let ao = (am / Ct) * 1000,
        ap = performance.now(),
        aq = (ar) => {
          let as = Math.min(Math.max((ar - ap) / ao, 0), 1);
          (an(as >= 1 ? am : Math.floor(am * Math.sqrt(1 - (as - 1) * (as - 1)))),
            (this.runs[aj] = as < 1 ? window.requestAnimationFrame(aq) : 0));
        };
      aq(ap);
    }
    ["close"]() {
      for (let aj = 0; aj < 2; aj++)
        this.runs[aj] && (window.cancelAnimationFrame(this.runs[aj]), (this.runs[aj] = 0));
      this.w.an();
    }
  },
  V = class extends C {
    constructor(aj, ak, al) {
      (super(aj, ak, al), this.win.remove());
      let am = (this.w = vt(
        { tieuDe: ak("#跨服包裹"), x: 156, y: 65, w: 411, h: 640, tieuDeW: 270, ten: "mld-tui" },
        this,
      ));
      this.win = am.el;
      let an = am.el;
      (y(an, "tui-nen", 171, 104, 381, 538),
        (this.info = t(s("div", "mld-tui-tin"), { x: 182, y: 112, w: 346, h: 105 })),
        an.append(this.info));
      let ao = t(s("div", "mk-abs"), { x: 0, y: 0, w: 0, h: 0 });
      for (let aq of this.views) {
        let ar = aq.slot - a3;
        (aq.root.classList.add("mld-o"),
          (aq.root.style.left = 177 + 62 * (ar % 6) + "px"),
          (aq.root.style.top = 236 + 62 * Math.floor(ar / 6) + "px"),
          ao.append(aq.root));
      }
      an.append(ao);
      let ap = t(s("div", "mld-t mld-xanh mld-tui-loi"), { x: 182, y: 591, w: 346, h: 42 });
      (ae(ap, ak("KuafuLunjianBackpack#本包裹将与跨服战场连通1")),
        an.append(ap),
        (this.batchBtn = o({
          chu: ak("#批量存取"),
          kieu: "nho",
          x: 207,
          y: 652,
          w: 150,
          h: 40,
          khe: { x: 10 },
          onBam: () => al.batch(),
          vao: an,
        })),
        (this.claimBtn = o({
          chu: ak("#领取收益"),
          kieu: "nho-vang",
          x: 367,
          y: 652,
          w: 150,
          h: 40,
          khe: { x: 10 },
          onBam: () => al.claim(),
          vao: an,
        })),
        this.syncButtons(),
        this.set({ line: 1, exp: 0, prestige: 0, copper: 0, zhenqi: 0, items: [] }));
    }
    ["setArena"](aj) {
      (super.setArena(aj), delete this.win.dataset.place);
    }
    ["set"](aj) {
      if ((super.set(aj), !this.info)) return;
      let ak = this.t;
      this.info.replaceChildren(s("div", "", ak("#跨服战场：") + ak("#战场") + aj.line));
      let al = [
        [ak("#所获经验："), aj.exp, "mld-xanh"],
        [ak("#所获声望："), aj.prestige, "mld-xanh"],
        [ak("#所获铜币："), aj.copper, "mld-xanh"],
        [ak("#所获真气："), aj.zhenqi, "mld-lam"],
      ];
      for (let [am, an, ao] of al)
        if (an > 0) {
          let ap = s("div", "", am);
          (ap.append(s("span", ao, String(an))), this.info.append(ap));
        }
    }
  },
  X = class extends B {
    constructor(aj, ak, al) {
      (super(aj, ak, al), this.node.remove());
      let am = (this.node = x({ ten: "mld-ht", full: !0, an: !0, z: 20 }));
      am.dataset.stack = "none";
      let an = w(v(s("button", "mld-i mld-i-ht-the mld-ht-the")), 100, 45);
      ((an.type = "button"),
        an.setAttribute("aria-label", "Thu gọn"),
        t(an, { x: 200, y: 87, w: 100, h: 45 }),
        an.addEventListener("click", () => {
          let ap = am.classList.toggle("is-folded");
          an.setAttribute("aria-label", ap ? "Mở" : "Thu gọn");
        }));
      let ao = t(s("div", "mld-ht-than"), { x: 0, y: 0, w: 0, h: 0 });
      (y(ao, "ht-nen", 100, 129, 300, 292),
        (this.cuon = d({ x: 112, y: 140, w: 280, h: 229, vao: ao })),
        (this.text = this.cuon.noi),
        this.text.classList.add("mld-ht-chu"),
        o({
          chu: ak("#打开跨服包裹"),
          kieu: "nho",
          x: 173,
          y: 376,
          w: 154,
          h: 40,
          onBam: al,
          vao: ao,
        }),
        am.append(an, ao));
    }
    ["set"](aj) {
      (super.set(aj), this.cuon.capNhat(!0));
    }
  },
  bt = { ConquerWindow: F, ConfirmPanel: K, ResultPanel: U, BagWindow: V, BattleHud: X };
function Pt(aj) {
  (aj.addStyle("css/m/lien-dau.css"),
    aj.bus.on("arena:m-lop", (ak) => {
      ((ak.da = !0), ak.ok(bt));
    }),
    aj.bus.emit("arena:m-san", bt));
}
export { V as MBag, K as MConfirm, F as MConquer, X as MHud, U as MResult, Pt as dung };
