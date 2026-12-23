import { g as c } from "./chunk-4SVFHYZU.js";
import { c as d, d as e } from "./chunk-CLAKDWB6.js";
import "./chunk-JVBNFMXD.js";
import { a as g, d as h } from "./chunk-VQVEMPXV.js";
import { c as i, f as k } from "./chunk-6W54ZZM5.js";
import {
  A as l,
  G as m,
  I as n,
  J as o,
  N as p,
  P as r,
  W as s,
  r as t,
  s as u,
  v,
  w as x,
} from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import {
  d as y,
  e as A,
  i as B,
  j as D,
  k as E,
  n as G,
  u as H,
  v as I,
} from "./chunk-UXDGAFIX.js";
import { a as L } from "./chunk-AU4XV7PM.js";
import { a as M, b as N, g as O, l as P } from "./chunk-LZPSIOZB.js";
import "./chunk-HK34K3E6.js";
import "./chunk-M7UMLH45.js";
import { a as R } from "./chunk-SNXVMVMG.js";
import "./chunk-VCEALJVB.js";
import "./chunk-MCIXRWYT.js";
import "./chunk-IERPFVGK.js";
import "./chunk-OONJQ7AF.js";
import "./chunk-XMENDNK5.js";
import "./chunk-Q5AQQHQ5.js";
import "./chunk-Y43BGIS7.js";
import "./chunk-Y4HCLIUF.js";
import "./chunk-XJZTMF5B.js";
import { b as S } from "./chunk-VUCO5WI4.js";
import { c as T } from "./chunk-OIG7TE4W.js";
import "./chunk-7VKXULTS.js";
import "./chunk-G4B32ENP.js";
import "./chunk-6FNWBOG3.js";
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
import "./chunk-HROAJWRT.js";
import "./chunk-UHNAHVYH.js";
import "./chunk-KWP3NJEU.js";
import { m as V } from "./chunk-PI46AC43.js";
import "./chunk-77CHULEZ.js";
import "./chunk-NOBUJN2N.js";
import "./chunk-YHLXW6RY.js";
import { G as W } from "./chunk-LJXN6APE.js";
import "./chunk-OHRQIGPL.js";
import "./chunk-QFW2SN56.js";
import "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import { x as Y } from "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
function q(a0, a1, a2, a3, a4, a5) {
  let a6 = u(t("div", "msd-i msd-i-" + a1), { x: a2, y: a3, w: a4, h: a5 });
  return (a0.append(a6), a6);
}
function w(a0, a1, a2, a3, a4, a5, a6) {
  let a7 = u(t("div", "msd-t " + (a2 || ""), a1), { x: a3, y: a4, w: a5, h: a6 });
  return (a0.append(a7), a7);
}
function At(a0) {
  return String(a0 || "")
    .split(/<br\s*\/?>/i)
    .map((a1) =>
      a1
        .replace(/<[^>]*>/g, "")
        .replace(/&nbsp;/g, "\x20")
        .trim(),
    )
    .filter(Boolean)
    .join("\x0a");
}
var Nt = (a0) => (a0 > 0 ? Y("/res/data/ico_big/ico" + Math.floor(a0) + ".png") : ""),
  F = (a0) => String(a0).replace(/[\s:：]+$/, "");
function it(a0, a1, a2, a3, a4, a5, a6, a7, a8) {
  let a9 = v(x(t("button", a1, a2), a5, a6, a8));
  return (
    (a9.type = "button"),
    u(a9, { x: a3, y: a4, w: a5, h: a6 }),
    a9.addEventListener("click", () => a7()),
    a0.append(a9),
    a9
  );
}
function Bt(a0, a1) {
  let a2 = it(a0, "msd-nut msd-vuong", a1.dau, a1.x + 1, a1.y + 1, 45, 39, () => a1.go(1), {
      x: 4,
    }),
    a3 = u(t("button", "mhh-mui mhh-mui--trai"), { x: a1.x + 56, y: a1.y + 3 }),
    a4 = u(t("button", "mhh-mui mhh-mui--phai"), { x: a1.x + 183.5, y: a1.y + 3 });
  for (let [a7, a8] of [
    [a3, 2],
    [a4, 3],
  ])
    ((a7.type = "button"),
      x(a7, 17.5, 35, { x: 12 }),
      a7.addEventListener("click", () => a1.go(a8)),
      a0.append(a7));
  let a5 = it(a0, "msd-nut msd-vuong", a1.cuoi, a1.x + 212, a1.y + 1, 45, 39, () => a1.go(4), {
      x: 4,
    }),
    a6 = w(a0, "1/1", "msd-so msd-giua", a1.x + 88.5, a1.y + 10, 80, 22);
  return {
    dat(a9, aa) {
      a6.textContent = a9 + "/" + aa;
      for (let ab of [a2, a3]) ab.classList.toggle("is-tat", a9 <= 1);
      for (let ac of [a4, a5]) ac.classList.toggle("is-tat", a9 >= aa);
    },
  };
}
function Qt(a0) {
  let a1 = a0.game && a0.game.mentor;
  if (!a1) return;
  (a0.addStyle("css/m/hanh-ly.css"),
    a0.addStyle("css/m/thu-khoa.css"),
    a0.addStyle("css/m/cua-hang.css"),
    a0.addStyle("css/m/su-do.css"),
    g(a0));
  let a2 = !1,
    a3 = () => {
      if (a2 || !a1.ui()) return;
      ((a2 = !0), $t(a0, a1), Xt(a0, a1));
      let a4 = _t(a0, a1);
      (Wt(a0, a1),
        Pt(a0, a1, a4),
        (a1.hooks.lead = (a5) => {
          s({ tieuDe: a5.title, chu: a5.tip, dongY: a5.button, huy: a5.cancel, w: 450 }).then(
            (a6) => {
              a6 && a5.run();
            },
          );
        }));
    };
  (a3(), a0.bus.on("mentor:built", a3));
}
function Pt(a0, a1, a2) {
  let { api: a3 } = a1,
    a4 = a3.t,
    a5 = a1.ui(),
    a6 = a1.tab(),
    a7 = t("div", "msd msd-tab msd-tab2"),
    a8 = (ar, as, au) => {
      let av = t("div", ar, au);
      return (as.append(av), av);
    },
    a9 = a8("msd-t2-dau", a7);
  (a8("msd-t2 msd-ngoc msd-c-ten", a9, a4("#师徒名称")),
    a8("msd-t2 msd-ngoc msd-c-cap", a9, a4("#等级")),
    a8("msd-t2 msd-ngoc msd-c-hieu", a9, a4("#称号")));
  let aa = a8("mk-ds mk-bang msd-t2-ds", a7),
    ab = a8("msd-t2-view", aa),
    ac = a8("msd-t2-cot", ab),
    ad = new W({ parent: aa, viewport: ab, content: ac, x: 0, y: 0, height: 300 }),
    ae = a8("msd-t2 msd-vang msd-dong-chu msd-t2-note", a7),
    af = a8("msd-t2-nut", a7),
    ag = a8("msd-t2-nut", a7),
    ah = a8("msd-t2-menu hidden", a7),
    ai = 0,
    aj = () => {
      ((ai = 0),
        ah.classList.add("hidden"),
        ah.replaceChildren(),
        ac.querySelectorAll(".is-chon").forEach((ar) => ar.classList.remove("is-chon")));
    },
    ak = () => a3.state.members.type === y;
  function al(ar) {
    let as = a8(
      "msd-tab-dong msd-t2-dong" + (ar.online ? "" : " is-off") + (ai === ar.id ? " is-chon" : ""),
      ac,
    );
    (a8("msd-bg", as),
      ar.master && a8("msd-i msd-i-tab-su msd-t2-su", as),
      a8("msd-t2 msd-ten msd-c-ten", as, P(ar.name)),
      a8("msd-t2 msd-gt msd-so msd-c-cap", as, String(ar.level)));
    let au = !ak() && !ar.master,
      av = t("input", "msd-tieu-de msd-tieu-de2 msd-gt msd-c-hieu" + (au ? " is-sua" : ""));
    ((av.type = "text"),
      (av.maxLength = B),
      (av.autocomplete = "off"),
      (av.spellcheck = !1),
      (av.value = ar.title),
      (av.readOnly = !au),
      (av.tabIndex = au ? 0 : -1),
      au &&
        (av.addEventListener("focus", () => {
          av.value = "";
        }),
        av.addEventListener("input", () => {
          let aw = D(av.value);
          aw !== av.value && (av.value = aw);
        }),
        av.addEventListener("blur", () => {
          let aw = D(av.value.trim());
          if (aw === "") {
            av.value = ar.title;
            return;
          }
          a3.send(A.SetTitle, (ax) => ax.i32(ar.id).str(aw));
        }),
        av.addEventListener("keydown", (aw) => {
          (aw.stopPropagation(),
            aw.key === "Enter" ? av.blur() : aw.key === "Escape" && ((av.value = ""), av.blur()));
        }),
        av.addEventListener("keyup", (aw) => aw.stopPropagation())),
      as.append(av),
      (as.dataset.vlTap = "1"),
      as.addEventListener("click", (aw) => {
        if (aw.target === av && au) return;
        if (ai === ar.id) {
          aj();
          return;
        }
        if ((aj(), (ai = ar.id), as.classList.add("is-chon"), ar.id === a3.selfId())) return;
        let ax = a5.tab.menuItems(ar);
        ax.length > 0 &&
          (ah.replaceChildren(
            ...ax.map((ay) =>
              m({
                chu: ay.label,
                kieu: "nho",
                tat: !!ay.tat,
                h: 80,
                khe: { y: 10 },
                onBam: () => {
                  (aj(), ay.run());
                },
              }),
            ),
          ),
          ah.classList.remove("hidden"));
      }));
  }
  let am = (ar, as, au, av) =>
      m({ kieu: av || "nho", chu: ar, h: 80, vao: as, khe: { x: 10, y: 10 }, onBam: au }),
    an = am(
      "",
      af,
      () => {
        a5.finder.isOpen()
          ? a5.finder.close()
          : a3.send(A.Candidates, (ar) =>
              ar
                .u8(ak() ? 0 : 1)
                .i32(1)
                .u8(E),
            );
      },
      "nho-vang",
    ),
    ao = am(a4("#退出师门"), af, () => {
      O(
        a0.ui,
        a4("#提示"),
        [a4("#您确认要退出师门吗？")],
        [
          { label: M, run: () => a3.send(A.Leave) },
          { label: N, run: () => {} },
        ],
      );
    }),
    ap = am(a4("#发放"), af, () => a3.send(ak() ? A.TakeMedicine : A.CraftMedicine));
  (am(a4("#师徒声望商城"), ag, () => a5.shop.open()),
    am(
      "Nhận thưởng",
      ag,
      () => {
        ak() ? a2.hoiThuong() : a3.send(A.ClaimExp);
      },
      "nho-vang",
    ));
  function aq() {
    let ar = a3.state.members,
      as = ak();
    (an.datChu(a4(as ? "#拜师" : "#收徒")),
      ao.classList.toggle("hidden", !as),
      ao.datTat(ar.rows.length === 0),
      ap.classList.toggle("hidden", as),
      ap.datTat(ar.rows.length === 0),
      (ae.textContent = a4(as ? "#徒弟每天可领取次强身药剂" : "#师傅每天可发放次强身药剂")),
      (document.activeElement &&
        document.activeElement.classList &&
        document.activeElement.classList.contains("msd-tieu-de2") &&
        a7.contains(document.activeElement)) ||
        (aj(), ac.replaceChildren(), ar.rows.forEach(al), ad.update(ac.offsetHeight, !0)));
  }
  ((a5.tab.render = aq),
    (a6.view = a7),
    (a6.search = void 0),
    aq(),
    typeof a6.refresh == "function" && a6.refresh());
}
function _t(a0, a1) {
  let { api: a2 } = a1,
    a3 = a2.t,
    a4 = a1.ui().finder,
    a5 = a4.frame,
    a6 = l({
      tieuDe: a3("#我要拜师"),
      x: 146,
      y: 34,
      w: 988,
      h: 674,
      tieuDeW: 385,
      ten: "msd msd-fi",
      onDong: () => a5.onClose(),
    }),
    a7 = a6.el;
  (q(a7, "fi-nen", 164, 76, 952, 614),
    q(a7, "fi-nv", 210, 90, 321, 321).classList.add("msd-mo"),
    q(a7, "xh-buc", 243.5, 372.7, 253.4, 99.2));
  let a8 = u(t("div", "msd-hinh"), { x: 370.2 - 115 * 1.6, y: 416 - 260 * 1.6, w: 0, h: 0 });
  ((a8.style.transform = "scale(1.6)"), a8.append(a4.figure.node), a7.append(a8));
  let a9 = {};
  for (let aC = 0; aC < 6; aC++)
    ((a9[1 + aC] = [176.5, 88 + 72 * aC]), (a9[7 + aC] = [501.5, 88 + 72 * aC]));
  ((a9[14] = [267, 448]), (a9[13] = [339, 448]), (a9[G] = [411, 448]));
  let aa = u(t("div", "msd-trang-bi"), { x: 0, y: 0, w: 0, h: 0 });
  for (let [aD, [aE, aF]] of Object.entries(a9)) {
    let aG = Number(aD);
    q(a7, aG === G ? "fi-o-nhan-cuoi" : "xh-o-" + aG, aE, aF, 62, 62);
    let aH = a4.slots.get(aG);
    aH &&
      ((aH.root.style.left = aE + 2.2 + "px"),
      (aH.root.style.top = aF + 2.2 + "px"),
      aa.append(aH.root));
  }
  a7.append(aa);
  let ab = c(),
    ac = r({ x: 432, y: 88, cap: 1, vao: a7 });
  ((ac.el.dataset.vlTap = "1"),
    x(ac.el, 58, 57),
    ac.el.addEventListener("click", () => ab.hien(a4.star.counts)));
  let ad = w(a7, "", "msd-vang", 189, 597, 215);
  (m({
    kieu: "nho-vang",
    chu: a3("#TA的资料"),
    x: 464,
    y: 592,
    w: 100,
    h: 40,
    vao: a7,
    khe: { y: 5 },
    onBam: () => a4.profile(),
  }),
    w(a7, a3("#战斗力"), "msd-ngoc", 186, 645, 62));
  let ae = w(a7, "", "msd-so msd-cam msd-giua", 258, 647.5, 99.5, 22);
  w(a7, a3("#武功境界").trim(), "msd-ngoc", 382.5, 645, 45);
  let af = w(a7, "", "msd-so msd-cam msd-giua", 437.5, 647.5, 116.5, 22),
    ag = [
      [584, 200],
      [784, 80],
      [864, 120],
      [984, 120],
    ],
    ah = ag.map(([aI, aJ]) => w(a7, "", "msd-ngoc msd-giua", aI, 93.5, aJ)),
    ai = ["", "level", "count", "party"],
    aj = "",
    ak = [1, 2, 3].map((aI) =>
      it(
        a7,
        "msd-nut msd-mui",
        "",
        ag[aI][0] + ag[aI][1] - 20,
        106,
        16,
        8,
        () => {
          ((aj = ai[aI]), a4.sortBy(aj), aq());
        },
        { y: 14 },
      ),
    ),
    al = [];
  for (let aI = 0; aI < E; aI++) {
    let aJ = u(t("div", "msd-fi-dong"), { x: 584, y: 127 + 47 * aI, w: 520, h: 42 });
    aJ.dataset.vlTap = "1";
    let aK = ag.map(([aL, aM], aN) => {
      let aO = u(
        t("div", "msd-t msd-giua" + (aN === 1 || aN === 2 ? " msd-so msd-gt" : " msd-ten")),
        { x: aL - 584, y: aN === 1 || aN === 2 ? 10 : 7.5, w: aM },
      );
      return (aJ.append(aO), aO);
    });
    (aJ.addEventListener("click", () => {
      let aL = Number(aJ.dataset.id);
      aL && (a4.select(aL), aq());
    }),
      a7.append(aJ),
      al.push({ r: aJ, cells: aK }));
  }
  let am = Bt(a7, { x: 709, y: 602, dau: a3("#首页"), cuoi: a3("#尾页"), go: (aL) => a4.turn(aL) }),
    an = n({ chu: "", x: 584, y: 646, bat: !1, onDoi: () => a4.toggleAuto(), vao: a7 }),
    ao = m({
      kieu: "nho-vang",
      chu: "",
      x: 974,
      y: 638,
      w: 130,
      h: 40,
      vao: a7,
      khe: { y: 5 },
      onBam: () => a4.ask(),
    }),
    ap = null;
  function aq() {
    if (!a6.mo) return;
    let aL = a4.state(),
      aM = aL.type === 1;
    ((ad.textContent = a3(aM ? "#亲传弟子数" : "#上周在线时间")),
      (ah[0].textContent = a3("#姓名")),
      (ah[1].textContent = a3("#等级")),
      (ah[2].textContent = a3(aM ? "#徒弟数" : "#活跃度")),
      (ah[3].textContent = a3("#门派")),
      ak.forEach((aO, aP) => aO.classList.toggle("is-sang", aj === ai[aP + 1])),
      al.forEach((aO, aP) => {
        let aQ = aL.rows[aP];
        if ((aO.r.classList.toggle("hidden", !aQ), !aQ)) {
          aO.r.dataset.id = "";
          return;
        }
        ((aO.r.dataset.id = String(aQ.id)),
          aO.r.classList.toggle("is-chon", aQ.id === aL.selected),
          (aO.cells[0].textContent = P(aQ.name)),
          (aO.cells[1].textContent = String(aQ.level)),
          (aO.cells[2].textContent = aM ? aQ.have + "/" + aQ.slot : String(aQ.slot)),
          (aO.cells[3].textContent = S(aQ.party)));
      }),
      am.dat(aL.page, aL.pages),
      an.datChu(a3(aM ? "#自动同意玩家的收徒请求" : "#自动同意玩家的拜师请求")),
      an.datBat(!!a2.state.self.auto),
      ao.datChu(a3(aM ? "#拜师" : "#收徒")),
      ao.datTat(aL.selected === 0));
    let aN = ap && ap.id === aL.selected ? ap : null;
    ((ae.textContent = aN && aN.power >= 0 ? String(Math.round(aN.power)) : ""),
      (af.textContent = aN ? String(Math.round(aN.kungfu)) : ""),
      aN && ac.datCap(T(a4.star.counts) + 1));
  }
  let ar = !1;
  ((a5.isOpen = () => a6.mo),
    (a5.open = () => {
      ar || a6.hien();
    }),
    (a5.setTitle = (aL) => a6.tieuDe(aL)));
  let as = a5.onClose;
  a5.onClose = () => {
    (a6.an(), as && as());
  };
  let au = a4.show.bind(a4),
    av = !1;
  a4.show = (aL) => {
    if (av) {
      ((av = !1), (ar = !0));
      try {
        au(aL);
      } finally {
        ar = !1;
      }
      (aB(), ay.hien());
      return;
    }
    ((ap = null), au(aL), aq());
  };
  let aw = a4.setInfo.bind(a4);
  a4.setInfo = (aL) => {
    (aw(aL), aL.id === a4.state().selected && ((ap = aL), aq()));
  };
  let ax = a4.renderSelf.bind(a4);
  a4.renderSelf = () => {
    (ax(), aq(), aB());
  };
  let ay = l({
    tieuDe: "Nhận thưởng",
    x: 674,
    y: 212,
    w: 473,
    h: 292,
    tieuDeW: 309,
    ten: "msd msd-nt",
  });
  (q(ay.el, "nt-nen", 692, 254, 437, 232),
    w(ay.el, "Nhận thưởng EXP và Danh vọng", "msd-slab msd-giua", 795, 266, 231),
    w(ay.el, "Thưởng Danh vọng", "msd-nhan msd-giua", 744, 317, 140));
  let az = w(ay.el, "0", "msd-so msd-cam msd-giua", 894, 319.5, 183, 22);
  w(ay.el, "Thưởng kinh nghiệm", "msd-nhan msd-giua", 744, 361, 140);
  let aA = w(ay.el, "0", "msd-so msd-cam msd-giua", 894, 363.5, 183, 22);
  (m({
    kieu: "nho-vang",
    chu: "Nhận EXP",
    x: 746,
    y: 424,
    w: 150,
    h: 40,
    vao: ay.el,
    khe: { x: 30 },
    onBam: () => {
      (a4.claimExp(), aB());
    },
  }),
    m({
      kieu: "nho-vang",
      chu: "Nhận danh vọng",
      x: 926,
      y: 424,
      w: 150,
      h: 40,
      vao: ay.el,
      khe: { x: 30 },
      onBam: () => {
        (a4.claimPrestige(), aB());
      },
    }));
  function aB() {
    let aL = a4.state();
    ((aA.textContent = String(Math.round(aL.exp))), (az.textContent = String(aL.prestige)));
  }
  return {
    hoiThuong() {
      ((av = !0), a2.send(A.Candidates, (aL) => aL.u8(0).i32(1).u8(E)));
    },
  };
}
function Xt(a0, a1) {
  let { api: a2 } = a1,
    a3 = a2.t,
    a4 = a1.ui().rewards,
    a5 = a4.frame,
    a6 = l({
      tieuDe: "Nhận thưởng",
      x: 311,
      y: 34,
      w: 659,
      h: 673,
      tieuDeW: 385,
      ten: "msd msd-rw",
      onDong: () => a5.onClose(),
    }),
    a7 = a6.el;
  (q(a7, "rw-nen", 329, 76, 623, 613),
    w(
      a7,
      a3("#徒弟升级、出师、出师后每升级，您都将获得经验奖励。"),
      "msd-vang msd-giua msd-dong-chu",
      341,
      92,
      599,
    ),
    w(
      a7,
      At(
        a3(
          "getExpJiangLiPanel#温馨提示：请与徒弟们保持密切联系，您的关心不仅能给予他们升级的动力，也能给自己带来丰厚的收益。",
        ),
      ),
      "msd-cam msd-giua msd-dong-chu",
      341,
      130,
      599,
    ));
  let a8 = [
    [351, 200],
    [551, 80],
    [631, 156],
    [787, 143],
  ];
  (["#姓名", "#等级"].forEach((aj, ak) =>
    w(a7, a3(aj), "msd-ngoc msd-giua", a8[ak][0], 187.5, a8[ak][1]),
  ),
    w(a7, "Thưởng kinh nghiệm", "msd-ngoc msd-giua", a8[2][0], 187.5, a8[2][1]),
    w(a7, "Thưởng danh vọng", "msd-ngoc msd-giua", a8[3][0], 187.5, a8[3][1]));
  let a9 = 0,
    aa = k({
      x: 351,
      y: 221,
      w: 608,
      rong: 579,
      h: 277,
      dongCao: 42,
      khe: 5,
      kieu: "tron",
      vao: a7,
      veDong: (aj, ak, al) => {
        (al.classList.add("msd-rw-dong"),
          al.append(u(t("div", "msd-bg"), { x: 0, y: 0, w: 579, h: 42 })),
          al.classList.toggle("is-chon", aj.id === a9),
          (al.dataset.vlTap = "1"));
        let am = [P(aj.name), String(aj.level), String(aj.exp), String(aj.prestige)];
        (a8.forEach(([an, ao], ap) => {
          al.append(
            u(t("div", "msd-t msd-giua " + (ap === 0 ? "msd-ten" : "msd-so msd-gt"), am[ap]), {
              x: an - 351,
              y: ap === 0 ? 7.5 : 10,
              w: ao,
            }),
          );
        }),
          al.addEventListener("click", () => {
            ((a9 = aj.id),
              aa.rows.forEach((an, ao) => an.classList.toggle("is-chon", ao === ak)),
              ac.datTat(!1));
          }));
      },
    }),
    ab = Bt(a7, { x: 511, y: 508, dau: a3("#首页"), cuoi: a3("#尾页"), go: (aj) => a4.turn(aj) }),
    ac = m({
      kieu: "nho",
      chu: a3("#领取"),
      x: 800,
      y: 508,
      w: 130,
      h: 40,
      vao: a7,
      khe: { x: 10 },
      onBam: () => a9 && a4.claim(a9),
    });
  (ac.datTat(!0), w(a7, "Thưởng Danh vọng", "msd-nhan msd-giua", 371, 584, 125));
  let ad = w(a7, "0", "msd-so msd-cam msd-giua", 506, 586.5, 122, 22);
  w(a7, "Thưởng kinh nghiệm", "msd-nhan msd-giua", 653, 584, 136);
  let ae = w(a7, "0", "msd-so msd-cam msd-giua", 799, 586.5, 111, 22),
    af = a1.ui().finder;
  (m({
    kieu: "nho-vang",
    chu: "Nhận EXP",
    x: 475,
    y: 627,
    w: 150,
    h: 40,
    vao: a7,
    khe: { x: 15 },
    onBam: () => af.claimExp(),
  }),
    m({
      kieu: "nho-vang",
      chu: "Nhận danh vọng",
      x: 655,
      y: 627,
      w: 150,
      h: 40,
      vao: a7,
      khe: { x: 15 },
      onBam: () => af.claimPrestige(),
    }));
  function ag() {
    let aj = a4.state();
    (aj.rows.some((al) => al.id === a9) || (a9 = 0),
      ac.datTat(a9 === 0),
      aa.datDs(aj.rows, !1),
      ab.dat(aj.page, aj.pages));
    let ak = af.state();
    ((ad.textContent = String(ak.prestige)), (ae.textContent = String(Math.round(ak.exp))));
  }
  ((a5.isOpen = () => a6.mo), (a5.open = () => a6.hien()));
  let ah = a5.onClose;
  a5.onClose = () => {
    (a6.an(), ah && ah());
  };
  let ai = a4.show.bind(a4);
  a4.show = (aj) => {
    (ai(aj), ag());
  };
}
function $t(a0, a1) {
  let { api: a2 } = a1,
    a3 = a2.t,
    a4 = a1.ui().shop,
    a5 = a4.frame,
    { cuaSoHoi: a6, dongHop: a7 } = e(),
    a8 = l({
      tieuDe: a3("#师徒声望商城"),
      x: 217,
      y: 48,
      w: 845,
      h: 638,
      tieuDeW: 385,
      ten: "msd msd-shop",
      onDong: () => a5.onClose(),
    }),
    a9 = a8.el;
  q(a9, "sh-nen", 235, 90, 809, 577);
  let aa = k({
      x: 247,
      y: 102,
      w: 785,
      rong: 750,
      h: 487,
      dongCao: 130,
      khe: 10,
      kieu: "tron",
      vao: a9,
      veDong: (aj, ak, al) => ad(aj, al),
    }),
    ab = a3("#请勿囤积声望，声望会在每周一0点定时清空").replace(
      "Đứng tích điểmDanh",
      "Đừng tích điểm Danh",
    );
  (a8.them(u(t("div", "mdv-luu"), { x: 365, y: 594, w: 550, h: 27 })),
    a8.them(u(t("div", "mdv-luu-chu", ab), { x: 375, y: 594, w: 530, h: 27 })),
    a8.them(
      u(t("div", "mhl-nhan-tien mdv-nhan", a3("#师徒声望")), { x: 237, y: 637.5, w: 109, h: 27 }),
    ));
  let ac = o({ x: 356, y: 636, w: 154, h: 30, chu: "0", vao: a9 });
  ac.el.classList.add("mdv-so");
  function ad(aj, ak) {
    ak.append(
      u(t("div", "mdv-hang-nen"), { x: 0, y: 0, w: 750, h: 130 }),
      u(t("div", "mdv-ke"), { x: 490, y: 10, w: 1, h: 104 }),
    );
    let al = i({ x: 10, y: 10, hinh: Nt(aj.iconBig), nhan: aj.name, vao: ak });
    V(al.el, () => (aj.item > 0 ? { id: aj.item } : null));
    let am = (ao, ap, aq, ar, as, au) =>
      ak.append(u(t("div", ao, ap), { x: aq, y: ar, w: as, h: au }));
    (am("mdv-ten", aj.name, 80, 10, 410, 27),
      am("mdv-dung", aj.useDesc, 80, 37, 410, 27),
      am("mdv-mota", aj.desc, 80, 64, 410, 50),
      am("mhl-nhan-tien mdv-nhan", F(L["声望类型："]), 500, 11.5, 106, 27),
      ak.append(o({ x: 616, y: 10, w: 124, h: 30, chu: "Sư đồ" }).el),
      am("mhl-nhan-tien mdv-nhan", F(L["所需声望："]), 500, 46.5, 106, 27));
    let an = o({ x: 616, y: 45, w: 124, h: 30, chu: String(aj.price) }).el;
    (an.classList.add("mdv-so"),
      ak.append(an),
      ak.append(m({ kieu: "nho", chu: a3("#购买"), x: 616, y: 80, w: 124, onBam: () => ai(aj) })));
  }
  function ae() {
    a8.mo && (ac.datChu(String(a2.state.self.prestige)), aa.datDs(a4.rows(), !0), ah());
  }
  ((a5.isOpen = () => a8.mo),
    (a5.open = () => {
      (a8.hien(), ae());
    }),
    (a5.onClose = () => {
      (a8.an(), a7(), (ag = null));
    }));
  for (let aj of ["setList", "renderSelf", "bought"]) {
    let ak = a4[aj].bind(a4);
    a4[aj] = (...al) => {
      (ak(...al), aj === "setList" && aa.vs.setOffset(0), ae());
    };
  }
  let af = a4.closeAll.bind(a4);
  a4.closeAll = () => (a7(), (ag = null), af());
  let ag = null,
    ah = () => {};
  function ai(al) {
    let am = a3("#师徒声望");
    ag = al;
    let an = a6({
      tieuDe: a3("#购买道具"),
      x: 403,
      y: 77,
      w: 454,
      h: 534,
      tieuDeW: 268,
      ten: "mdv-mua",
      onDong: () => {
        ag = null;
      },
    });
    (d(an),
      an.el.firstChild.classList.add("mdv-che"),
      an.them(u(t("div", "mdv-mua-nen"), { x: 423, y: 128, w: 414, h: 351 })));
    let ao = i({ x: 435, y: 140, hinh: Nt(al.iconBig), nhan: al.name, vao: an.el });
    V(ao.el, () => (ag && ag.item > 0 ? { id: ag.item } : null));
    let ap = (aw, ax, ay, az, aA) => an.them(u(t("div", aA, aw), { x: ax, y: ay, w: az, h: 27 }));
    (ap("Tên vật phẩm", 503, 138, 110, "mch-hop-nhan"),
      ap(al.name, 624, 138, 195, "mdv-gt"),
      ap(F(L["声望类型："]), 503, 179, 110, "mch-hop-nhan"),
      ap(am, 624, 179, 195, "mdv-gt"),
      ap(F(L["所需声望："]), 503, 220, 110, "mch-hop-nhan"),
      ap(String(al.price), 629, 222, 190, "mdv-gt mdv-gt-so"),
      an.them(
        u(t("div", "mdv-mota mdv-mua-mota", al.useDesc), { x: 433, y: 267.5, w: 394, h: 54 }),
      ),
      ap(F(a3("#购买数量：")), 433, 347.5, 181, "mhl-nhan mdv-nhan-phai"));
    let aq = p({
      x: 624,
      y: 341.5,
      w: 93,
      khe: 10,
      min: 0,
      max: H,
      giaTri: 1,
      vao: an.el,
      onDoi: () => ah(),
    });
    (ap(F(a3("#总计将花费师徒声望：")), 433, 391.5, 181, "mhl-nhan mdv-nhan-phai"),
      ap(F(a3("#当前师徒声望剩余：")), 433, 430.5, 181, "mhl-nhan mdv-nhan-phai"));
    let ar = u(t("div", "mdv-gt mdv-gt-so"), { x: 629, y: 393, w: 190, h: 27 }),
      as = u(t("div", "mdv-gt mdv-gt-so"), { x: 629, y: 432, w: 190, h: 27 }),
      au = u(t("div", "mdv-thieu", a3("#很抱歉，您的") + am + a3("#不足")), {
        x: 503,
        y: 489,
        w: 275,
        h: 27,
      });
    an.them(ar, as, au);
    let av = m({
      kieu: "to",
      chu: a3("#购买"),
      x: 530,
      y: 526,
      w: 200,
      vao: an.el,
      onBam: () => {
        let aw = aq.giaTri,
          ax = ag;
        ((ag = null), a7(), ax && aw > 0 && a4.buy(ax.id, aw));
      },
    });
    ((ah = () => {
      if (!ag) return;
      let aw = I(ag.price, aq.giaTri, a2.state.self.prestige);
      ((ar.textContent = String(aw.total)),
        (as.textContent = String(a2.state.self.prestige)),
        au.classList.toggle("hidden", !aw.lack),
        av.datTat(aw.lack));
    }),
      ah(),
      an.hien());
  }
  a0.bus.on("net:state", ({ state: al }) => {
    al === "closed" && (a7(), (ag = null));
  });
}
function Wt(a0, a1) {
  let { api: a2 } = a1,
    a3 = a2.t,
    a4 = a1.ui().recommend;
  for (let a5 of [a4.masters, a4.disciples]) {
    let a6 = function () {
        let af = a5.state();
        af.last && ((ab.textContent = At(a5.intro(af.last))), ac.datDs(af.last.rows, !0));
      },
      a7 = a5.frame,
      a8 = a5.state().disciple,
      a9 = l({
        tieuDe: a3(a8 ? "#徒弟推荐" : "#师傅推荐"),
        x: 365,
        y: 160,
        w: 556,
        h: 378,
        tieuDeW: 327,
        ten: "msd msd-rc",
        onDong: () => a7.onClose(),
      }),
      aa = a9.el;
    q(aa, "rc-nen", 383, 197, 520, 273);
    let ab = w(aa, "", "msd-vang msd-giua msd-dong-chu msd-rc-dan", 448, 209, 390, 90),
      ac = k({
        x: 395,
        y: 300,
        w: 525,
        rong: 496,
        h: 158,
        dongCao: 74,
        khe: 10,
        kieu: "tron",
        vao: aa,
        veDong: (af, ag, ah) => {
          let ai = af.id === a5.state().selected;
          (ah.classList.toggle("is-chon", ai),
            ah.classList.add("msd-rc-dong"),
            (ah.dataset.vlTap = "1"),
            (ah.dataset.id = String(af.id)),
            q(ah, ai ? "rc-dong-chon" : "rc-dong", 0, 0, 496, 74),
            h(ah, 10, 10).datAnh(R(af.head)));
          let aj = (ak, al, am, an, ao, ap) => {
            (w(ah, ak, ai ? "msd-cam" : "msd-ngoc", am, an, ao),
              w(ah, ":\x20" + al, "msd-vang", am + 46, an, ap));
          };
          (aj(a3("#姓名"), P(af.name), 84, 10, 40, 160),
            aj(a3("#等级"), String(af.level), 264, 10, 40, 100),
            aj(a3("#门派"), S(af.party), 264, 37, 40, 100),
            m({
              kieu: ai ? "nho-vang" : "nho",
              chu: a3("#查看"),
              x: 406,
              y: 17,
              w: 80,
              h: 40,
              vao: ah,
              khe: { x: 8 },
              onBam: () => a0.bus.emit("look:open", { id: af.id }),
            }),
            ah.addEventListener("click", (ak) => {
              (ak.target.closest && ak.target.closest(".mk-nut")) || (a5.select(af.id), a6());
            }));
        },
      }),
      ad = m({
        kieu: "nho-vang",
        chu: a3(a8 ? "#收徒" : "#拜师"),
        x: 493,
        y: 478,
        w: 130,
        h: 40,
        vao: aa,
        khe: { x: 20 },
        onBam: () => a5.ask(),
      });
    (m({
      kieu: "nho",
      chu: a3("#取消"),
      x: 663,
      y: 478,
      w: 130,
      h: 40,
      vao: aa,
      khe: { x: 20 },
      onBam: () => a7.close(),
    }),
      ad.classList.add("mk-nut--rc"),
      (a7.isOpen = () => a9.mo),
      (a7.open = () => a9.hien()),
      (a7.onClose = () => a9.an()));
    let ae = a5.show.bind(a5);
    a5.show = (af) => {
      (ae(af), a6());
    };
  }
}
export { Qt as dung };
