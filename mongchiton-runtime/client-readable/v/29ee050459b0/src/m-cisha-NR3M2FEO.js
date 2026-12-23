import { a as c } from "./chunk-6P7HJFO6.js";
import "./chunk-IZOPCCMW.js";
import { c as d, d as e } from "./chunk-ARWIQ32L.js";
import { c as g, d as h } from "./chunk-CLAKDWB6.js";
import "./chunk-JVBNFMXD.js";
import { c as j } from "./chunk-6W54ZZM5.js";
import {
  A as k,
  C as l,
  D as m,
  G as n,
  J as o,
  N as p,
  V as r,
  r as t,
  s as u,
  v,
  w,
} from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import {
  A as B,
  B as C,
  C as D,
  E as I,
  a as M,
  p as N,
  u as O,
  v as P,
  w as Q,
  x as R,
  y as S,
  z,
} from "./chunk-UKXS7PXZ.js";
import "./chunk-7TBP35M4.js";
import { b as T, c as V } from "./chunk-VN7XARSE.js";
import "./chunk-QOWQA7Q5.js";
import "./chunk-3OOPEHBK.js";
import "./chunk-CFPO2GHV.js";
import "./chunk-VCEALJVB.js";
import "./chunk-MCIXRWYT.js";
import "./chunk-IERPFVGK.js";
import "./chunk-OONJQ7AF.js";
import "./chunk-XMENDNK5.js";
import "./chunk-Q5AQQHQ5.js";
import "./chunk-Y43BGIS7.js";
import "./chunk-U2XBSUAT.js";
import "./chunk-2RNPHYRH.js";
import "./chunk-KBIIUWAQ.js";
import "./chunk-NYNBJRZB.js";
import "./chunk-VJNV44KA.js";
import "./chunk-ASOPM3FN.js";
import "./chunk-QMGGJAR7.js";
import "./chunk-NR7G7JTR.js";
import "./chunk-TALRHGFH.js";
import "./chunk-4R5XLBLK.js";
import { h as X, i as Y } from "./chunk-HROAJWRT.js";
import "./chunk-UHNAHVYH.js";
import "./chunk-KWP3NJEU.js";
import { m as a0 } from "./chunk-PI46AC43.js";
import { d as a1 } from "./chunk-77CHULEZ.js";
import "./chunk-2VQ6R7QO.js";
import "./chunk-NOBUJN2N.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import "./chunk-QFW2SN56.js";
import "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import { x as a2 } from "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
var Xn = 20303,
  E = [5, 10, 15, 20],
  jn = 32767,
  Dn = 5,
  Bn = (a3) =>
    a3 && a3.icon > 0 ? a2("/res/data/ico_jpg/icon_" + Math.floor(a3.icon) + ".jpg") : "";
function J(a3, a4, a5, a6, a7, a8, a9 = 27) {
  let aa = u(t("div", "csm-t " + (a5 || ""), a4), { x: a6, y: a7, w: a8, h: a9 });
  return (a3.append(aa), aa);
}
function L(a3) {
  let a4 = k({ hoaVan: !1, tieuDeW: 385, dong: !1, ...a3 });
  return (g(a4), a4);
}
function ee(a3) {
  let a4 = a3.game && a3.game.cishaM;
  if (!a4 || !a4.panels) return;
  (a3.addStyle("css/m/hanh-ly.css"),
    a3.addStyle("css/m/nguyen-bao.css"),
    a3.addStyle("css/m/cisha.css"));
  let { env: a5, on: a6 } = a4,
    a7 = {},
    a8 = 0,
    a9 = [],
    aa = { rows: [], silver: 0, page: 1, perPage: E[E.length - 1], far: !1 },
    ab = null,
    ac = (aE) => !!a7[aE] && a7[aE].w.mo,
    ad = (aE) => n({ kieu: "vang", ...aE });
  function ae(aE, aF, aG) {
    if (!a7[aE]) {
      let aH = aF.cuaSo({ onDong: () => !aF.silent && a6.sound(!1) });
      ((a7[aE] = { w: aH, silent: !!aF.silent }), aG(a7[aE], aH));
    }
    return a7[aE];
  }
  function af(aE) {
    let aF = a7[aE],
      aG = aF.w.mo;
    (aF.w.hien(), !aG && !aF.silent && a6.sound(!0));
  }
  function ag(aE) {
    a7[aE] && a7[aE].w.dong();
  }
  function ah(aE) {
    return ac(aE)
      ? !1
      : aE === "order" || aE === "reward"
        ? X()
          ? (a6.notice(M["暂无数据"]), !0)
          : !1
        : Y();
  }
  function ai(aE) {
    if (ah("order")) return;
    (ae(
      "order",
      {
        cuaSo: (aF) =>
          L({ tieuDe: M["刺杀密令"], x: 300, y: 90, w: 680, h: 520, ten: "csm csm-order", ...aF }),
      },
      (aF, aG) => {
        m({ x: 320, y: 160, w: 640, h: 100, vao: aG.el });
        let aH = u(t("div", "csm-t csm-xanh"), { x: 340, y: 168, w: 600, h: 84 });
        (aH.append(
          t("div", "csm-lead", M["别说大姐不帮你，要看你敢不敢去！"]),
          t("div", "csm-lead", M["拿人钱财替人消灾，你帮我杀了..."]),
        ),
          aG.them(aH),
          m({ x: 320, y: 272, w: 640, h: 200, vao: aG.el }),
          (aF.body = u(t("div", "csm-order-body"), { x: 340, y: 280, w: 600, h: 184 })),
          aG.them(aF.body));
        let aI = ad({
          kieu: "vang",
          chu: M["五元宝刷新目标"],
          x: 330,
          y: 495,
          w: 300,
          vao: aG.el,
          onBam: () => a6.refreshTarget(),
        });
        (a1(aI, M["玩家消耗5元宝可以刷新刺杀信息。"]),
          n({
            kieu: "to",
            chu: M["退出"],
            x: 830,
            y: 495,
            w: 120,
            vao: aG.el,
            onBam: () => aG.dong(),
          }),
          n({
            kieu: "to",
            chu: N.CANCEL,
            x: 645,
            y: 495,
            w: 170,
            vao: aG.el,
            onBam: () => a6.cancelTask(),
          }));
      },
    ).body.replaceChildren(
      ...O(aE).map((aF) => {
        let aG = t("div", "csm-dong");
        return (
          aG.append(t("span", "csm-nhan", aF.label), t("span", "csm-tri", aF.value.trim())),
          aG
        );
      }),
    ),
      af("order"));
  }
  function aj(aE, aF = null, aG = !1) {
    let aH = aG ? "explainGT" : "explain",
      aI = ae(
        aH,
        {
          silent: !0,
          cuaSo: (aK) =>
            L({
              tieuDe: M["刺杀说明"],
              x: 240,
              y: 40,
              w: 800,
              h: 640,
              ten: aG ? "csm csm-explain-gt" : "csm csm-explain",
              dong: !0,
              ...aK,
            }),
        },
        (aK, aL) => {
          (aG && aL.el.insertBefore(t("div", "mk-che"), aL.el.firstChild),
            m({ x: 260, y: 100, w: 760, h: 410, vao: aL.el }),
            (aK.cuon = c({ x: 275, y: 110, w: 730, h: 390, thanh: !0 })),
            aL.them(aK.cuon.el),
            (aK.accept = n({
              kieu: "vang",
              chu: M["领取任务"],
              x: 540,
              y: 530,
              w: 200,
              vao: aL.el,
              onBam: () => ak(aL),
            })));
        },
      );
    aI.accept.classList.toggle("hidden", !aE);
    let aJ = aI.cuon.noi;
    (aJ.replaceChildren(...R().map((aK) => t("div", "csm-dan", aK.trim()))),
      aF && aJ.append(...aF.clues.map((aK) => t("div", "csm-tin", P(aK.kind, aK.text)))),
      af(aH),
      aI.cuon.capNhat(!0));
  }
  function ak(aE) {
    if (a5.sceneId() === Xn) {
      a6.notice(S);
      return;
    }
    (aE.dong(), ag("intro"), a6.goNpc());
  }
  function al(aE, aF) {
    let aG = ae(
      "intro",
      {
        cuaSo: (aH) =>
          L({
            tieuDe: M["刺杀说明"],
            x: 240,
            y: 40,
            w: 800,
            h: 640,
            ten: "csm csm-intro",
            dong: !0,
            ...aH,
          }),
      },
      (aH, aI) => {
        (m({ x: 260, y: 100, w: 760, h: 410, vao: aI.el }),
          (aH.cuon = c({ x: 275, y: 110, w: 730, h: 390, thanh: !0 })),
          aI.them(aH.cuon.el),
          ad({ chu: M["领取任务"], x: 300, y: 530, w: 200, vao: aI.el, onBam: () => ak(aI) }),
          n({
            kieu: "to",
            chu: M["地下钱庄"],
            x: 540,
            y: 530,
            w: 200,
            vao: aI.el,
            onBam: () => a6.openBank(),
          }),
          n({
            kieu: "to",
            chu: D.GUIDE,
            x: 780,
            y: 530,
            w: 200,
            vao: aI.el,
            onBam: () => aj(!0, null, !0),
          }));
      },
    );
    ((ab = { intro: aE, st: aF }),
      a5.askDefs([aE.silverItem]),
      am(),
      af("intro"),
      aG.cuon.capNhat(!0));
  }
  function am() {
    let aE = a7.intro;
    if (!aE || !ab) return;
    let aF = I(ab.intro, ab.st),
      aG = (aK, aL) => t("div", "csm-dan" + (aK ? "\x20" + aK : ""), aL),
      aH = a5.itemDef(aF.prize.item),
      aI = t("div", "csm-intro-thuong"),
      aJ = j({
        x: 0,
        y: 0,
        hinh: Bn(aH),
        so: aF.prize.count,
        hienMot: !0,
        nhan: aH ? aH.name : String(aF.prize.item),
        khe: 30,
      });
    (a0(aJ.el, () => ({ id: aF.prize.item, count: aF.prize.count })),
      aI.append(aJ.el, ...aF.prizeLines.map((aK) => aG("", aK))),
      aE.cuon.noi.replaceChildren(
        aG("csm-xanh", aF.lead),
        aG("csm-vang", D.COND),
        ...aF.cond.map((aK) => aG("", aK)),
        ...(aF.noLeft ? [aG("csm-do", aF.noLeft)] : []),
        aG("csm-vang", D.PLACE),
        aG("", aF.where),
        aG("csm-vang", D.PRIZE),
        aI,
      ),
      aE.cuon.capNhat(!0));
  }
  function ao() {
    return ac("intro") ? (ag("intro"), !0) : !1;
  }
  function ap(aE, aF = null) {
    return ac("explain") ? (ag("explain"), !1) : (aj(aE, aF), !0);
  }
  function aq(aE) {
    if (ah("reward")) return;
    let aF = ae(
      "reward",
      {
        cuaSo: (aG) =>
          L({
            tieuDe: M["刺杀成功"],
            x: 320,
            y: 120,
            w: 640,
            h: 420,
            ten: "csm csm-reward",
            ...aG,
          }),
      },
      (aG, aH) => {
        (m({ x: 340, y: 190, w: 600, h: 230, vao: aH.el }),
          (aG.text = J(aH.el, "", "csm-trang", 360, 205, 560, 100)),
          J(aH.el, M["碎银子：可以在地下钱庄兑换相应数额的金票"], "csm-vang", 360, 330, 560, 60),
          ad({
            chu: M["确定领取"],
            x: 540,
            y: 445,
            w: 200,
            vao: aH.el,
            onBam: () => {
              (aH.dong(), a6.claim());
            },
          }));
      },
    );
    ((aF.text.textContent = Q(aE)), af("reward"));
  }
  function ar(aE) {
    if (aE.length > 0 && ah("avenge")) return;
    let aF = ae(
      "avenge",
      {
        cuaSo: (aG) =>
          L({
            tieuDe: M["复仇成功"],
            x: 290,
            y: 100,
            w: 700,
            h: 520,
            ten: "csm csm-avenge",
            ...aG,
          }),
      },
      (aG, aH) => {
        (m({ x: 310, y: 170, w: 660, h: 90, vao: aH.el }),
          J(
            aH.el,
            M["手刃仇人，复仇成功的玩家，可以在以下道具中任选一样，作为你的奖励。"],
            "csm-xanh",
            330,
            178,
            620,
            74,
          ),
          m({ x: 310, y: 272, w: 660, h: 160, vao: aH.el }),
          (aG.grid = u(t("div", "csm-grid"), { x: 330, y: 282, w: 620, h: 140 })),
          aH.them(aG.grid),
          ad({
            chu: M["领取"],
            x: 380,
            y: 455,
            w: 200,
            vao: aH.el,
            onBam: () => {
              if (a8 !== 0) {
                let aJ = a8;
                (aH.dong(), a6.avenge(aJ));
              }
            },
          }));
        let aI = n({
          kieu: "to",
          chu: M["1元宝刷新"],
          x: 620,
          y: 455,
          w: 280,
          vao: aH.el,
          onBam: () => a6.refreshAvenge(),
        });
        a1(aI, M["点击后元宝刷新后，将扣除元宝，同时刷新复仇奖励"]);
      },
    );
    if (aE.length === 0) {
      aF.w.dong();
      return;
    }
    ((a8 = aE[0].id), (a9 = aE), a5.askDefs(aE.map((aG) => aG.item)), as(), af("avenge"));
  }
  function as() {
    let aE = a7.avenge;
    if (!aE || a9.length === 0) return;
    let aF = a9.map((aG, aH) => {
      let aI = a5.itemDef(aG.item),
        aJ = j({
          x: (aH % Dn) * 124,
          y: Math.floor(aH / Dn) * 70,
          hinh: Bn(aI),
          so: aG.count,
          hienMot: !0,
          nhan: aI ? aI.name : String(aG.item),
          chon: aG.id === a8,
          khe: 30,
          onBam: () => {
            ((a8 = aG.id), aF.forEach((aK, aL) => aK.datChon(a9[aL].id === a8)));
          },
        });
      return (
        (aJ.el.dataset.row = String(aG.id)),
        a0(aJ.el, () => ({ id: aG.item, count: aG.count })),
        aJ
      );
    });
    aE.grid.replaceChildren(...aF.map((aG) => aG.el));
  }
  function at() {
    (ac("intro") && am(), ac("bank") && az(), ac("avenge") && as());
  }
  let au = h(),
    av = null;
  function aw(aE) {
    if (ah("bank")) return;
    let aF = !ac("bank"),
      aG = ae("bank", { cuaSo: () => null }, (aH) => ax(aH));
    return (
      (aa.rows = aE.rows),
      (aa.silver = aE.silver),
      (aa.far = !!aE.far),
      a5.askDefs(aE.rows.map((aH) => aH.item)),
      aF && (aa.perPage = E[E.length - 1]),
      (aa.page = 1),
      af("bank"),
      az(),
      av && av.row && ((av.silver = aE.silver), av.refresh()),
      aG
    );
  }
  function ax(aE) {
    let { w: aF, ds: aG } = d({
      tieuDe: M["地下钱庄"],
      ten: "csm csm-bank",
      onDong: () => {
        (a6.sound(!1), aA(), aG.datDs([]));
      },
      veDong: ay,
    });
    ((aE.w = aF),
      (aE.ds = aG),
      l({ ds: [M["常用类"]], x: 119, y: 72, vao: aF.el, chon: 0, onChon: () => {} }),
      aF.them(
        u(t("div", "mnb-ghi", M["兑换的物品有时间期限，请注意尽早使用。"]), {
          x: 240,
          y: 587,
          w: 800,
          h: 27,
        }),
      ));
    let aH = t("div", "mnb-trang");
    (aF.them(aH),
      aH.append(u(t("div", "mhl-nhan-tien", M["每页显示"]), { x: 109, y: 639.5, w: 80, h: 27 })));
    let aI = u(t("button", "mnb-moi"), { x: 194, y: 638, w: 90, h: 30 });
    ((aI.type = "button"),
      aI.setAttribute("aria-label", M["每页显示"]),
      (aE.moiSo = t("span", "", "")),
      aI.append(aE.moiSo, t("i", "mnb-xo")),
      w(aI, 90, 30),
      v(aI),
      aI.addEventListener("click", () =>
        r({
          neo: aI,
          w: 90,
          chon: E.indexOf(aa.perPage),
          ds: E.map((aK) => ({
            chu: String(aK),
            onBam: () => {
              ((aa.perPage = aK), (aa.page = 1), az());
            },
          })),
        }),
      ),
      aH.append(aI));
    let aJ = (aK, aL, aM, aN) => {
      let aO = u(t("button", "mhl-mui " + aK), { x: aL, y: 634, w: 17.5, h: 35 });
      return (
        (aO.type = "button"),
        aO.setAttribute("aria-label", aN),
        w(aO, 17.5, 35, { x: 15 }),
        aO.addEventListener("click", () => {
          ((aa.page += aM), az());
        }),
        aH.append(aO),
        aO
      );
    };
    ((aE.truoc = aJ("mhl-mui-trai", 568, -1, M["上页"])),
      (aE.sau = aJ("mhl-mui-phai", 695.5, 1, M["下页"])),
      (aE.soTrang = u(t("div", "mhl-trang-o"), { x: 600.5, y: 636.5, w: 80, h: 30 })),
      aH.append(aE.soTrang));
  }
  function ay(aE, aF, aG) {
    aE.forEach((aH, aI) => {
      let aJ = e({
        j: aI,
        id: aH.id,
        ten: z(aH, a5.itemDef(aH.item)),
        iconBig: (a5.itemDef(aH.item) || {}).iconBig || 0,
        tip: () => B(aH),
        gioiHan: null,
        gia: aH.silver,
        tien: 0,
        chuMua: M["兑换"],
        tat: !1,
        vang: !1,
        onMua: () => (aa.far ? a6.notice(C) : aB(aH)),
      });
      ((aJ.querySelector(".mnb-gia-nhan").textContent = M["需要碎银子："]),
        (aJ.querySelector(".mnb-xu").style.display = "none"),
        aG.append(aJ));
    });
  }
  function az() {
    let aE = a7.bank;
    if (!aE || !aE.w.mo) return;
    let aF = T(aa.rows, aa.page, aa.perPage);
    ((aa.page = aF.page), (aE.soTrang.textContent = aF.page + "/" + aF.total));
    let aG = V(aF.page, aF.total);
    ((aE.truoc.disabled = !aG.prev),
      (aE.sau.disabled = !aG.next),
      (aE.moiSo.textContent = String(aa.perPage)));
    let aH = [];
    for (let aI = 0; aI < aF.rows.length; aI += 3) aH.push(aF.rows.slice(aI, aI + 3));
    aE.ds.datDs(aH);
  }
  function aA() {
    (av && ((av.row = null), (av = null)), au.dongHop());
  }
  function aB(aE) {
    let aF = au.cuaSoHoi({
      tieuDe: M["物品兑换"],
      x: 413,
      y: 150,
      w: 454,
      h: 391,
      tieuDeW: 268,
      ten: "mtk-mua csm-mua",
      onDong: () => {
        av = null;
      },
    });
    g(aF);
    let aG = { row: aE, silver: aa.silver, refresh: () => {} };
    ((av = aG), m({ x: 432, y: 200, w: 416, h: 141, vao: aF.el }));
    let aH = a5.itemDef(aE.item),
      aI = j({
        x: 443,
        y: 211,
        hinh:
          aH && aH.iconBig > 0 ? a2("/res/data/ico_big/ico" + Math.floor(aH.iconBig) + ".png") : "",
        nhan: z(aE, aH),
        vao: aF.el,
      });
    a0(aI.el, () => B(aG.row));
    let aJ = (aP, aQ, aR, aS, aT = "") => {
      let aU = u(t("div", "mtk-mua-chu " + aT, aP), { x: aQ + 323, y: aR + -41, w: aS, h: 27 });
      return (aF.them(aU), aU);
    };
    (o({ x: 513, y: 211, w: 324, h: 30, chu: z(aE, aH), vao: aF.el }),
      aJ(M["需要碎银子："], 190, 293.5, 100),
      o({ x: 613, y: 251, w: 224, h: 30, chu: aE.silver, vao: aF.el }),
      aJ(M["兑换数量："], 110, 338, 175));
    let aK = p({
      x: 613,
      y: 291,
      w: 114,
      khe: 10,
      min: 0,
      max: 999999,
      giaTri: 1,
      vao: aF.el,
      onDoi: () => aG.refresh(),
    });
    aJ(M["您的碎银子："], 110, 402, 175);
    let aL = o({ x: 613, y: 355, w: 224, h: 30, chu: aG.silver, vao: aF.el }),
      aM = aJ("", 110, 447, 414, "mtk-giua"),
      aN = aJ(M["您的碎银子不足"], 110, 470, 414, "mtk-giua mtk-do"),
      aO = n({
        kieu: "to",
        chu: M["兑换"],
        x: 540,
        y: 456,
        w: 200,
        vao: aF.el,
        onBam: () => {
          let aP = aG.row;
          if (!aP) return;
          let aQ = Math.min(aK.giaTri, jn);
          (aA(), a6.exchange(aP.id, aQ));
        },
      });
    ((aG.refresh = () => {
      if (!aG.row) return;
      let aP = aG.row.silver * aK.giaTri;
      ((aM.textContent = M["总共需花费："] + "\x20" + aP), aL.datChu(aG.silver));
      let aQ = aP > aG.silver;
      (aN.classList.toggle("hidden", !aQ), aO.datTat(aQ));
    }),
      aG.refresh(),
      aF.hien());
  }
  function aC(aE) {
    ag(aE);
  }
  function aD() {
    for (let aE of Object.keys(a7)) ag(aE);
    aA();
  }
  Object.assign(a4.panels, {
    showOrder: ai,
    showExplain: aj,
    toggleExplain: ap,
    showReward: aq,
    showAvenge: ar,
    renderAvenge: as,
    onDefs: at,
    showBank: aw,
    isOpen: ac,
    close: aC,
    closeAll: aD,
    showIntro: al,
    closeIntroIfOpen: ao,
  });
}
export { ee as dung };
