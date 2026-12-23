import {
  a as d,
  b as e,
  c as i,
  d as m,
  f as n,
  g as o,
  h as p,
  i as q,
  j as s,
  k as t,
  l as u,
} from "./chunk-JCEIQVQC.js";
import "./chunk-6W54ZZM5.js";
import {
  A as w,
  D as x,
  E as y,
  G as C,
  I as E,
  O as F,
  r as L,
  s as M,
  t as N,
  w as P,
  z as a0,
} from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { q as a1 } from "./chunk-Q4RYJVDZ.js";
import { a as a2, o as a3, p as a4 } from "./chunk-RDZLXQMG.js";
import { c as a5, k as a6 } from "./chunk-UVAPVEH3.js";
import "./chunk-2RNPHYRH.js";
import "./chunk-KBIIUWAQ.js";
import "./chunk-VJNV44KA.js";
import "./chunk-ASOPM3FN.js";
import "./chunk-QMGGJAR7.js";
import "./chunk-NR7G7JTR.js";
import "./chunk-TALRHGFH.js";
import "./chunk-PI46AC43.js";
import "./chunk-77CHULEZ.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import "./chunk-QFW2SN56.js";
import "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
var A = (a7) =>
  String(a7)
    .replace(/\s*[:：]\s*$/, "")
    .trim();
function U(a7) {
  let a8 = L("div", "mdq-nhom");
  return (a7.append(a8), a8);
}
function K(a7, a8, a9) {
  return (
    a8.forEach((aa, ab) => {
      let ac = L("div", "", aa);
      (a9[ab] && (ac.style.color = a9[ab]), a7.append(ac));
    }),
    a7
  );
}
function vn(a7) {
  a7.addStyle("css/m/da-quy.css");
  let a8 = !1,
    a9 = () => {
      let aa = a7.game.equip,
        ab = a7.game.gems;
      a8 || !aa || !aa.synth || !ab || !ab.material || !ab.expBox || ((a8 = !0), an(aa, ab));
    };
  (a9(), a7.bus.on("equip:ready", a9));
}
function an(a7, a8) {
  let a9 = a7.synth,
    aa = s(a9, () => en(a7, a8)),
    ab = t({
      ten: "mdq-cho-hop",
      tam: "hop",
      tamBox: { x: 64, y: 35, w: 544, h: 677 },
      vong: { x: 250, y: 288 },
      hop: { x: 455, y: 561 },
      chuDung: a2["终止批量合成"],
      onDung: () => a8.material.onBatch(),
    });
  (u(
    a7.deps.wait,
    ab,
    () => !!(aa.win() && aa.win().win.mo),
    () => a8.material.auto,
  ),
    q(a8.material, () => ab.mo && ab.datDung(a8.material.auto), "render"));
}
function en(a7, a8) {
  let a9 = a7.synth,
    aa = a7.deps.store,
    ab = a7.deps.items,
    ac = w({
      tieuDe: a5("#物品合成"),
      x: 64,
      y: 35,
      w: 544,
      h: 677,
      tieuDeW: 300,
      ten: "mdq-hop",
      onDong: () => a9.close(),
    }),
    ad = a9.pages
      .map((ah) => ah.tab.textContent)
      .map((ah, ai) => {
        let aj = M(L("button", "mdq-the"), { x: 110 + ai * 151, y: 74 });
        aj.type = "button";
        let ak = N(ah, "the");
        return (
          aj.append(ak),
          P(aj, 150, 63, { x: 1 }),
          aj.addEventListener("click", () => {
            aa.busy() || (a9.selectTab(ai), ag());
          }),
          ac.el.append(aj),
          { b: aj, c: ak }
        );
      }),
    ae = [U(ac.el), U(ac.el), U(ac.el)],
    af = [cn(a7, ac, ae[0]), hn(a7, a8.material, ae[1]), mn(a7, a8.expBox, ae[2])];
  function ag() {
    let ah = a9.page;
    (ad.forEach((ai, aj) => {
      (ai.b.classList.toggle("is-chon", aj === ah),
        (ai.c.className = "mk-chu mk-chu--the" + (aj === ah ? "-chon" : "")));
    }),
      ae.forEach((ai, aj) => ai.classList.toggle("hidden", aj !== ah)),
      af[ah] && af[ah]());
  }
  return (
    q(a9, () => ac.mo && ag()),
    q(a8.material, () => ac.mo && ag()),
    q(a8.expBox, () => ac.mo && ag()),
    { win: ac, ve: ag }
  );
}
function cn(a7, a8, a9) {
  let aa = a7.synth,
    ab = a7.deps.items.store;
  e("mdq-bg mdq-bg-hop-tc", { x: 82, y: 133, w: 508, h: 496 }, "", a9);
  let ac = n(a5("EquipSynthesizeCanvas#104", ["#ffffff"])).split("\x0a");
  K(m(a9, 104, 150, 457, 75), ac, [d.vang, d.cam, d.cam]);
  let ad = [a1.Upgrade, a1.StarCharm, a1.SoulCharm],
    ae = ["Đá Thăng Cấp", "Tinh Phù", "Hồn Phù"],
    af = [
      [235, 86],
      [341.5, 93],
      [451.5, 93],
    ].map(([aq, ar]) => i(a9, "", aq, 250, ar)),
    ag = i(a9, "", 115.5, 250, 51, 54),
    ah = {
      equip: o({ x: 111, y: 304, vao: a9, lay: () => p(aa.equipFace), onBam: () => aa.onPut() }),
      next: o({ x: 111, y: 520, vao: a9, lay: () => p(aa.nextFace) }),
      mat: [aa.stoneFace, aa.starFace, aa.soulFace].map((aq, ar) =>
        o({ x: [248, 358, 468][ar], y: 277, vao: a9, lay: () => p(aq) }),
      ),
    };
  (n(a5("EquipSynthesizeCanvas#3", ["#ffffff"]))
    .split("\x0a")
    .forEach((aq, ar) => {
      let as = aq.indexOf(":"),
        at = m(a9, 210, 347 + 27 * ar, 329, 27);
      at.style.whiteSpace = "nowrap";
      let au = L("span", "", as >= 0 ? aq.slice(0, as) : aq);
      ((au.style.color = d.cam),
        at.append(au, L("span", "", as >= 0 ? ":" + aq.slice(as + 1) : "")));
    }),
    e(
      "mdq-dong",
      { x: 208, y: 454.5, w: 105, h: 27 },
      a5("EquipStrengthenCanvas#本次操作消耗铜钱"),
      a9,
    ),
    e(
      "mdq-dong",
      { x: 208, y: 488, w: 105, h: 27 },
      a5("EquipStrengthenCanvas#本次操作成功几率"),
      a9,
    ),
    e(
      "mdq-dong",
      { x: 208, y: 520, w: 105, h: 27 },
      a5("EquipStrengthenCanvas#本次操作消耗材料"),
      a9,
    ));
  let ai = e("mdq-so", { x: 323, y: 453, w: 245, h: 30 }, "", a9),
    aj = F({ x: 323, y: 497.5, w: 245, h: 8, giaTri: 0, toiDa: 100, vao: a9 }),
    ak = e("mdq-gia-tri", { x: 323, y: 520, w: 245, h: 27 }, "", a9);
  ((ak.style.textAlign = "left"), ak.classList.add("is-vang"));
  let al = [
      [aa.starCheck, 208, "Dùng Tinh Phù."],
      [aa.soulCheck, 398, "Dùng Hồn Phù."],
    ].map(([aq, ar, as]) => {
      let at = E({ chu: "", x: ar, y: 567.5, onDoi: () => aq.root.click(), vao: a9 });
      return ((at.el.style.pointerEvents = "auto"), i(a9, as, ar + 35, 570, 102), at);
    }),
    am = C({
      kieu: "to",
      chu: a5("#开始合成"),
      x: 233,
      y: 637,
      w: 200,
      vao: a9,
      onBam: () => aa.onStart(),
    }),
    ao = sn(),
    ap = aa.onCharm.bind(aa);
  return (
    (aa.onCharm = (aq, ar, as, at, au) => {
      let av = aa.deps.notice,
        aw = "";
      aa.deps.notice = (ax) => {
        aw = ax;
      };
      try {
        ap(aq, ar, as, at, au);
      } finally {
        aa.deps.notice = av;
      }
      aw && (aq.on ? ao.hien(aw) : av(aw));
    }),
    () => {
      let aq = aa.slot !== 0 ? ab.slots.get(aa.slot) : null,
        ar = aa.info;
      ((ag.textContent = aa.putBtn.textContent.replace(/\s+/, "\x0a")),
        af.forEach((av, aw) => {
          let ax = ab.def(ad[aw]);
          av.textContent = ax ? ax.name : ae[aw];
        }),
        ah.equip.ve(),
        ah.next.ve(),
        ah.mat.forEach((av) => av.ve()));
      let as = ar ? ar.cost : 0,
        at = ar ? ar.count : 0,
        au = ar !== null && ab.countOf(a1.Upgrade) >= at;
      ((ai.textContent = a6(as)),
        (ai.style.color = ab.copper < as ? d.do : ""),
        aj.datGiaTri(ar ? ar.rate : 0, 100),
        (ak.textContent = aq
          ? n(a5("BaseSynthesize#生阶石数量", ["#ffffff", at]))
          : a5("#请先放入装备")),
        (ak.style.color = aq ? (au ? d.xanh : d.do) : ""),
        al[0].datBat(aa.starCheck.on),
        al[1].datBat(aa.soulCheck.on),
        am.datTat(aa.startBtn.disabled));
    }
  );
}
function sn() {
  let a7 = a0({ ten: "mdq-xn", an: !0, z: 56 });
  ((a7.dataset.stack = "none"),
    a7.append(L("div", "mdq-cho-bat")),
    y({ x: 340, y: 263, w: 600, h: 154, kieu: "toi", vao: a7 }));
  let a8 = e("mdq-chu-hop", { x: 369, y: 283, w: 543, h: 54 }, "", a7);
  return (
    C({
      kieu: "nho",
      chu: "Xác nhận",
      x: 560,
      y: 357,
      w: 160,
      vao: a7,
      onBam: () => a7.classList.add("hidden"),
    }),
    {
      hien(a9) {
        let aa = a9.indexOf(".\x20");
        (a8.replaceChildren(
          ...(aa < 0 ? [a9] : [a9.slice(0, aa + 1), a9.slice(aa + 2)]).map((ab, ac) =>
            L("div", ac ? "c-cam" : "", ab),
          ),
        ),
          a7.classList.remove("hidden"));
      },
    }
  );
}
function hn(a7, a8, a9) {
  e("mdq-bg mdq-bg-hop-nl", { x: 82, y: 133, w: 508, h: 496 }, "", a9);
  let aa = n(a2["MaterialSynthesizeCanvas#102"]).split("\x0a");
  (K(m(a9, 104, 152, 457, 125), aa, [d.vang, d.vang, d.cam, d.cam]),
    i(a9, "Nguyên liệu", 101.5, 304, 79),
    [226, 316, 406].forEach((ak) => i(a9, "Phụ liệu", ak, 304, 54)),
    i(a9, "May mắn", 491.5, 304, 63),
    i(a9, "Kết quả", 115.5, 580, 51));
  let ab = {
      main: o({ x: 111, y: 331, vao: a9, lay: () => p(a8.mainFace), onBam: () => a8.onPut() }),
      next: o({ x: 111, y: 520, vao: a9, lay: () => p(a8.nextFace) }),
      lucky: o({
        x: 493,
        y: 331,
        vao: a9,
        lay: () => p(a8.luckyFace),
        onBam: () => a8.check.root.click(),
      }),
    },
    ac = [223, 313, 403].map((ak) => o({ x: ak, y: 331, vao: a9, lay: () => rn(a8, ak) }));
  (K(m(a9, 210, 401, 284, 50), n(a2["MaterialSynthesizeCanvas#1"]).split("\x0a"), [d.vang, d.vang]),
    e("mdq-dong", { x: 209, y: 492.5, w: 105, h: 27 }, "Chân khí", a9),
    e("mdq-dong", { x: 209, y: 526, w: 105, h: 27 }, A(a2["MaterialSynthesizeCanvas#4"]), a9),
    e("mdq-dong", { x: 209, y: 564, w: 105, h: 27 }, "Đá May Mắn", a9));
  let ad = e("mdq-so", { x: 324, y: 491, w: 245, h: 30 }, "", a9),
    ae = F({ x: 324, y: 535.5, w: 245, h: 8, giaTri: 0, toiDa: 100, vao: a9 }),
    af = C({
      kieu: "tru",
      x: 324,
      y: 558,
      vao: a9,
      nhan: "Giảm Đá May Mắn",
      onBam: () => {
        a8.check.on && (a8.lucky > 1 ? a8.onPickLucky(a8.lucky - 1) : a8.check.root.click());
      },
    }),
    ag = e("mdq-so is-giua", { x: 379, y: 566.5, w: 135, h: 22 }, "1", a9);
  ag.style.lineHeight = "22px";
  let ah = C({
      kieu: "cong",
      x: 524,
      y: 558,
      vao: a9,
      nhan: "Tăng Đá May Mắn",
      onBam: () => {
        a8.check.on ? a8.lucky < a4 && a8.onPickLucky(a8.lucky + 1) : a8.check.root.click();
      },
    }),
    ai = C({
      kieu: "to",
      chu: a2["开始合成"],
      x: 84,
      y: 637,
      w: 200,
      vao: a9,
      onBam: () => a8.startPlay(),
    }),
    aj = C({ kieu: "to", chu: "", x: 388, y: 637, w: 200, vao: a9, onBam: () => a8.onBatch() });
  return () => {
    (ab.main.ve(), ab.next.ve(), ab.lucky.ve(), ac.forEach((al) => al.ve()));
    let ak = a8.info;
    ((ad.textContent = ak ? a6(ak.price) : "0"),
      ae.datGiaTri(ak ? Math.min(ak.rate + a8.luckyCount() * a3, 100) : 0, 100),
      (ag.textContent = a8.count.textContent),
      af.datTat(!a8.check.on),
      ah.datTat(a8.check.on && a8.lucky >= a4),
      ai.datTat(a8.startBtn.disabled),
      aj.datChu(a8.batchBtn.textContent),
      aj.datTat(a8.batchBtn.disabled));
  };
}
function rn(a7, a8) {
  let a9 = a7.subFace;
  if (!a9.def || !a9.inst) return {};
  let aa = [223, 313, 403].indexOf(a8),
    ab = a9.inst.count,
    ac = Math.min(ab, 3);
  return aa >= ac
    ? {}
    : {
        def: a9.def,
        inst: { ...a9.inst, count: aa === ac - 1 ? ab - (ac - 1) : 1 },
        xam: a9.root.classList.contains("eq-grey"),
      };
}
function mn(a7, a8, a9) {
  (x({ x: 84, y: 135, w: 504, h: 492, vao: a9 }),
    e("mdq-bg mdq-bg-hop-kn", { x: 93, y: 144, w: 487, h: 474 }, "", a9));
  let aa = n(a2["JingYanHeCanvas#经验盒合成说明"]).split("\x0a"),
    ab = m(a9, 104, 150, 464, 175);
  K(ab, aa, [d.vang, d.vang, d.cam, d.cam]);
  let ac = L(
    "div",
    "",
    n(a2["JingYanHeCanvas#五品经验盒为最高经验盒经验盒可增加人物或者圣兽经验"]),
  );
  ((ac.style.color = d.xanh), (ac.style.marginTop = "10px"), ab.append(ac));
  let ad = i(a9, "", 100, 346, 82, 54);
  (i(a9, "Kết quả", 115.5, 580, 51),
    e(
      "mdq-pill",
      { x: 327.5, y: 341, w: 121, h: 27 },
      a2["StoneMakeCanvas#合成结果"].replace(/\\n|\n/g, "\x20"),
      a9,
    ),
    i(a9, a2["StoneMakeCanvas#合成成功"], 249, 373, 78),
    i(a9, a2["退返"], 367.5, 373, 41),
    i(a9, a2["剩余"], 465.5, 373, 45));
  let ae = {
      main: o({ x: 111, y: 400, vao: a9, lay: () => p(a8.mainFace), onBam: () => a8.onPut() }),
      next: o({ x: 111, y: 520, vao: a9, lay: () => p(a8.nextFace) }),
      res: [258, 358, 458].map((aj, ak) => o({ x: aj, y: 400, vao: a9, lay: () => un(a8, ak) })),
    },
    af = n(
      a2[
        "JingYanHeCanvas#本次合成需要铜币：本次合成成功率：注意：本处合成为一次性批量合成您可以将经验盒拆分后再进行部分合成"
      ],
    ).split("\x0a");
  (e("mdq-dong", { x: 209, y: 491.5, w: 105, h: 27 }, A(af[0]), a9),
    e("mdq-dong", { x: 209, y: 525, w: 105, h: 27 }, A(af[1]), a9));
  let ag = e("mdq-so", { x: 324, y: 490, w: 245, h: 30 }, "", a9),
    ah = F({ x: 324, y: 534.5, w: 245, h: 8, giaTri: 0, toiDa: 100, vao: a9 });
  m(a9, 209, 557, 360, 50, "is-do").textContent = af.slice(2).join("");
  let ai = C({
    kieu: "to",
    chu: a2["开始合成"],
    x: 236,
    y: 637,
    w: 200,
    vao: a9,
    onBam: () => a8.onStart(),
  });
  return () => {
    (ae.main.ve(),
      ae.next.ve(),
      ae.res.forEach((ak) => ak.ve()),
      (ad.textContent = a8.putBtn.textContent.replace(/\s+/, "\x0a")));
    let aj = a8.info;
    ((ag.textContent = aj ? a6(aj.price) : "0"),
      ah.datGiaTri(aj ? aj.rate : 0, 100),
      ai.datTat(a8.startBtn.disabled));
  };
}
function un(a7, a8) {
  let a9 = a7.result[a8],
    aa = a9 && a9.count > 0 ? a7.items.store.def(a9.id) : void 0;
  return aa ? { def: aa, inst: { count: a9.count, quality: 1, bind: !1 } } : {};
}
export { vn as dung };
