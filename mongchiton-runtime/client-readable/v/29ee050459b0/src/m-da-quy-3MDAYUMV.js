import {
  a as c,
  b as d,
  c as e,
  d as f,
  e as g,
  f as h,
  g as i,
  h as m,
  i as n,
  j as o,
  k as p,
  l as s,
} from "./chunk-JCEIQVQC.js";
import { b as t, c as v } from "./chunk-6W54ZZM5.js";
import {
  A as y,
  C,
  D as G,
  E as I,
  G as J,
  I as M,
  O as Q,
  r as a0,
  s as a1,
  v as a2,
} from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { n as a3, q as a4 } from "./chunk-Q4RYJVDZ.js";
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
function U(a7) {
  let a8 = a7.inlay,
    a9 = a7.deps.items,
    aa = y({
      tieuDe: a5("#宝石镶嵌与取出"),
      x: 120,
      y: 130,
      w: 460,
      h: 447,
      tieuDeW: 300,
      ten: "mdq-kham mxl-cs",
      onDong: () => a8.close(),
    });
  d("mxl-bg mxl-i-kham-tl-nen", { x: 138, y: 170, w: 424, h: 304 }, "", aa.el);
  let ab = (ae, af) =>
    g(
      f(aa.el, 150, af, 400, 25),
      "<font color='" +
        c.cam +
        "\x27>" +
        a5(ae, ["</font><font color='" + c.vang + "\x27>"]) +
        "</font>",
    );
  (ab("StoneOptionSmallPanel#宝石镶嵌", 182), ab("StoneOptionSmallPanel#宝石取出", 212));
  let ac = f(aa.el, 150, 407, 400, 50, "is-giua");
  ((ac.style.color = c.xanh),
    ac.append(
      a0("div", "", a5("#宝石镶嵌与取出不消耗任何费用")),
      a0("div", "", a5("#成功率为100%")),
    ));
  let ad = a0("div", "mdq-nhom");
  return (
    aa.el.append(ad),
    J({ kieu: "to", chu: "Đồng ý", x: 145, y: 492, w: 200, vao: aa.el, onBam: () => a8.close() }),
    J({ kieu: "to", chu: "Hủy", x: 355, y: 492, w: 200, vao: aa.el, onBam: () => a8.close() }),
    {
      win: aa,
      ve: () => {
        let ae = a9.store.slots.get(a8.slot),
          af = ae && ae.gems ? ae.gems : [],
          ag = Math.max(a8.slots, af.length, 0);
        ad.textContent = "";
        for (let ah = 0; ah < 6; ah++) {
          let ai = 160 + ah * 65,
            aj = af[ah];
          if (ah >= ag) {
            v({ x: ai, y: 292, chuaMo: !0, vao: ad });
            continue;
          }
          let ak = aj ? a9.store.def(aj.id) : void 0;
          i({
            x: ai,
            y: 292,
            vao: ad,
            lay: () => ({ def: ak, inst: ak ? { count: 1, quality: 1, bind: !1 } : null }),
            onBam: ak
              ? () => {
                  (a9.tooltip.hide(), a8.store.gemRemove(a8.slot, a8.itemId, ah));
                }
              : void 0,
          }).ve();
        }
      },
    }
  );
}
function Z(a7) {
  let a8 = a0("div", "mdq-nhom");
  return (a7.append(a8), a8);
}
var D = (a7) =>
  String(a7)
    .replace(/\s*[:：]\s*$/, "")
    .trim();
function gt(a7) {
  a7.addStyle("css/m/da-quy.css");
  let a8 = !1,
    a9 = (aa) => {
      a8 || !aa || !aa.gem || !aa.inlay || !aa.topGem || ((a8 = !0), tt(aa), et(aa), st(aa));
    };
  (a9(a7.game.equip), a7.bus.on("equip:ready", a9));
}
function tt(a7) {
  let a8 = a7.gem,
    a9 = o(a8, () => nt(a7)),
    aa = p({
      ten: "mdq-cho-gem",
      tam: "gem",
      tamBox: { x: 64, y: 35, w: 544, h: 677 },
      vong: { x: 250, y: 288 },
      hop: { x: 465, y: 561 },
    });
  s(a7.deps.wait, aa, () => !!(a9.win() && a9.win().win.mo));
}
function nt(a7) {
  let a8 = a7.gem,
    a9 = a7.deps.store,
    aa = y({
      tieuDe: a5("#宝石工艺"),
      x: 64,
      y: 35,
      w: 544,
      h: 677,
      tieuDeW: 300,
      ten: "mdq-da-quy",
      onDong: () => a8.close(),
    }),
    ab = C({
      ds: [a5("#宝石合成"), a5("#宝石镶嵌与摘除")],
      x: 145.5,
      y: 67,
      buoc: 191,
      kieu: "ngang",
      vao: aa.el,
      onChon: (aq) => {
        if (a9.busy()) {
          ab.datChon(a8.tab);
          return;
        }
        a8.showTab(aq);
      },
    });
  (ab.nodes.forEach((aq) => {
    aq.style.width = "190px";
  }),
    G({ x: 84, y: 115, w: 504, h: 512, vao: aa.el }),
    t(aa.el, (aq, ar) => aq === "tui" && a8.tab === 0 && a8.putFromBag(ar)));
  let ac = Z(aa.el);
  (d("mdq-bg mdq-bg-ghep-da", { x: 93, y: 124, w: 486, h: 494 }, "", ac),
    g(
      f(ac, 104, 130, 457, 150),
      a5("StoneMakeCanvas#宝石合成说明", [c.cam]) +
        ("<br><font color='" +
          c.xanh +
          "\x27>" +
          a5("StoneMakeCanvas#六品宝石为最高品级宝石") +
          "</font>"),
    ),
    e(ac, "Đá ghép", 111, 300, 60),
    e(ac, "Kết quả", 115.5, 583, 51),
    d(
      "mdq-pill",
      { x: 327.5, y: 295, w: 121, h: 27 },
      a5("StoneMakeCanvas#合成结果").replace(/\\n|\n/g, "\x20"),
      ac,
    ),
    e(ac, a5("StoneMakeCanvas#合成成功"), 249, 327, 78),
    e(ac, a5("#退返"), 367.5, 327, 41),
    e(ac, a5("#剩余"), 465.5, 327, 45));
  let ad = {
      stone: i({ x: 111, y: 327, vao: ac, lay: () => m(a8.stoneFace), onBam: () => a8.onPut() }),
      next: i({ x: 111, y: 520, vao: ac, lay: () => m(a8.nextFace) }),
      res: [258, 358, 458].map((aq, ar) =>
        i({ x: aq, y: 354, vao: ac, lay: () => m(a8.results[ar]) }),
      ),
      all: i({ x: 508, y: 434, vao: ac, lay: () => m(a8.allFace) }),
    },
    ae = h(a5("StoneMakeCanvas#宝石合成需要真气", ["#ffffff"])).split("\x0a");
  (d("mdq-dong", { x: 208, y: 435.5, w: 105, h: 27 }, D(ae[0]), ac),
    d("mdq-dong", { x: 208, y: 474, w: 105, h: 27 }, D(ae[1]), ac));
  let af = d("mdq-so", { x: 318, y: 434, w: 172, h: 30 }, "", ac),
    ag = Q({ x: 318, y: 483.5, w: 172, h: 8, giaTri: 0, toiDa: 100, vao: ac });
  f(ac, 208, 525, 297, 50, "is-do").textContent = ae.slice(2).join("\x0a");
  let ah = e(ac, "", 488, 494, 80),
    ai = M({ chu: "", x: 208, y: 580, onDoi: () => a8.allCheck.root.click(), vao: ac }),
    aj = e(ac, "", 243, 582.5, 284);
  ai.el.style.pointerEvents = "auto";
  let ak = Z(aa.el);
  (d("mdq-bg mdq-bg-khamtach-sub", { x: 93, y: 124, w: 486, h: 258 }, "", ak),
    d("mdq-bg mdq-bg-khamtach-menu", { x: 102.5, y: 143.25, w: 187, h: 219.5 }, "", ak));
  let al = f(ak, 298, 145, 263, 150);
  (al.append(a0("div", "", "Khảm/ Tách đá quý:")),
    [
      "1.  Vào Hành lý chọn trang bị cần khảm.",
      "2.  Chọn trang bị, khung tùy chỉnh sẽ xuất hiện.",
      "3.  Chọn “Khảm” để khảm đá.",
    ].forEach((aq) => al.append(a0("div", "mdq-buoc", aq))));
  let am = f(ak, 104, 403, 377, 50);
  ([
    "Khảm/ Tách đá quý không mất Đồng và Chân khí.",
    "100% thành công, có thể đổi đá quý ngẫu nhiên.",
  ].forEach((aq) => am.append(a0("div", "mdq-li", aq))),
    d("mdq-ke", { x: 104, y: 472.8, w: 474, h: 0.5 }, "", ak));
  let an = f(ak, 104, 493, 440, 101);
  ((an.style.color = c.xanh),
    [
      ["mdq-li", "Khi ghép được 1 Đá quý cấp 6 sẽ đạt thành tựu:"],
      ["mdq-li is-con", "Ghép Đá quý [Loại 6] thưởng +20 HP; +20 Vàng khóa."],
      ["mdq-li", "Khảm đủ 5 Đá quý vào 1 trang bị sẽ đạt thành tựu:"],
      ["mdq-li is-con", "Khảm Đá quý [Mãn Dung] thưởng +10 HP; +10 Vàng khóa."],
    ].forEach(([aq, ar]) => an.append(a0("div", aq, ar))));
  let ao = J({
      kieu: "to",
      chu: a5("#开始合成"),
      x: 233,
      y: 637,
      w: 200,
      vao: aa.el,
      onBam: () => a8.onStart(),
    }),
    ap = () => {
      let aq = a8.tab;
      if (
        (ab.datChon(aq),
        ac.classList.toggle("hidden", aq !== 0),
        ak.classList.toggle("hidden", aq !== 1),
        ao.classList.toggle("hidden", aq !== 0),
        aq !== 0)
      )
        return;
      (ad.stone.ve(),
        ad.next.ve(),
        ad.res.forEach((as) => as.ve()),
        ad.all.ve(),
        (af.textContent = a8.zhenqi.textContent),
        ag.datGiaTri(parseInt(a8.rate.textContent, 10) || 0, 100));
      let ar = !a8.allBox.classList.contains("hidden");
      (ad.all.el.classList.toggle("hidden", !ar),
        ah.classList.toggle("hidden", !ar),
        (ah.textContent = a8.allState.textContent),
        ai.datTat(!ar),
        ai.datBat(a8.allCheck.on),
        (aj.textContent = ar
          ? a8.allLabel.textContent
          : a5("UI_MainCharStoneMediator#背包中同类型的非绑定宝石同时参与合成")),
        ao.datTat(a8.startBtn.disabled));
    };
  return (
    n(a8, () => {
      aa.mo && ap();
    }),
    { win: aa, ve: ap }
  );
}
function ot(a7) {
  let a8 = null,
    a9 = () => {
      (a8 && a8.ghost && a8.ghost.remove(), (a8 = null));
    };
  (document.addEventListener(
    "pointerdown",
    (ab) => {
      a9();
      let ac =
          ab.pointerType === "touch" && a7.visible && ab.target.closest
            ? ab.target.closest(".mhl-hanh-ly .mk-luoi .mk-o[data-slot]")
            : null,
        ad = ac ? Number(ac.dataset.slot) : 0;
      ad > 0 &&
        a7.accepts(ad) &&
        (a8 = { id: ab.pointerId, slot: ad, x: ab.clientX, y: ab.clientY, o: ac, ghost: null });
    },
    !0,
  ),
    document.addEventListener(
      "pointermove",
      (ab) => {
        if (!(!a8 || ab.pointerId !== a8.id)) {
          if (!a8.ghost) {
            if (Math.hypot(ab.clientX - a8.x, ab.clientY - a8.y) < 12) return;
            let ac = a8.o.getBoundingClientRect(),
              ad = document.createElement("div");
            ((ad.style.cssText =
              "position:fixed;z-index:99999;pointer-events:none;opacity:.85;width:" +
              ac.width +
              "px;height:" +
              ac.height +
              "px;background:" +
              getComputedStyle(a8.o.querySelector(".mk-o-hinh")).backgroundImage +
              " center/contain no-repeat"),
              document.body.append(ad),
              (a8.ghost = ad),
              a7.items.tooltip.hide());
          }
          ((a8.ghost.style.left = ab.clientX - a8.o.offsetWidth / 2 + "px"),
            (a8.ghost.style.top = ab.clientY - a8.o.offsetHeight / 2 + "px"));
        }
      },
      !0,
    ));
  let aa = (ab, ac) => {
    if (!a8 || ab.pointerId !== a8.id) return;
    let { ghost: ad, slot: ae } = a8;
    if ((a9(), !ad)) return;
    ab.stopPropagation();
    let af = document.querySelector(".mk-frame.mdq-kham:not(.hidden) .mk-cs"),
      ag = af ? af.getBoundingClientRect() : null;
    ac &&
      ag &&
      ab.clientX >= ag.left &&
      ab.clientX <= ag.right &&
      ab.clientY >= ag.top &&
      ab.clientY <= ag.bottom &&
      (a7.items.menu.hide(), a7.inlay(ae));
  };
  (document.addEventListener("pointerup", (ab) => aa(ab, !0), !0),
    document.addEventListener("pointercancel", (ab) => aa(ab, !1), !0));
}
function et(a7) {
  let a8 = a7.inlay;
  ot(a8);
  let a9 = { th: null, tl: null },
    aa = null;
  (a8.root.classList.add("mdq-an"),
    (a8.root.style.display = "none"),
    n(a8, () => {
      if (!a8.visible) return;
      let ac = a3.includes(a8.itemId) ? "tl" : "th";
      (a9[ac] || (a9[ac] = ac === "tl" ? U(a7) : at(a7)),
        aa && aa !== a9[ac] && aa.win.mo && aa.win.an(),
        (aa = a9[ac]),
        aa.win.mo || aa.win.hien(),
        aa.ve());
    }));
  let ab = a8.close.bind(a8);
  a8.close = (...ac) => {
    ab(...ac);
    for (let ad of Object.values(a9)) ad && ad.win.an();
  };
}
function at(a7) {
  let a8 = a7.inlay,
    a9 = a7.deps.items,
    aa = y({
      tieuDe: a5("#宝石镶嵌与取出"),
      x: 10,
      y: 166,
      w: 630,
      h: 395,
      tieuDeW: 385,
      ten: "mdq-kham",
      onDong: () => a8.close(),
    });
  (G({ x: 30, y: 210, w: 590, h: 331, vao: aa.el }),
    d("mdq-sub", { x: 40, y: 270, w: 570, h: 186 }, "", aa.el),
    I({ x: 50, y: 280, w: 550, h: 104, kieu: "toi", vao: aa.el }));
  let ab = (af, ag, ah) =>
    g(
      f(aa.el, 30, ag, 590, 25, "is-giua"),
      "<font color='" +
        c.cam +
        "\x27>" +
        a5(af, ["</font><font color='" + ah + "\x27>"]) +
        "</font>",
    );
  (ab("StoneOptionSmallPanel#宝石镶嵌", 216, "#74cfc2"),
    ab("StoneOptionSmallPanel#宝石取出", 241, c.ngoc));
  let ac = f(aa.el, 30, 396, 590, 50, "is-giua");
  ac.append(a0("div", "", a5("#宝石镶嵌与取出不消耗任何费用")));
  let ad = a0("div", "", a5("#成功率为100%"));
  ((ad.style.color = c.xanh), ac.append(ad));
  let ae = a0("div", "mdq-nhom");
  return (
    aa.el.append(ae),
    J({ kieu: "to", chu: "Đồng ý", x: 125, y: 466, w: 200, vao: aa.el, onBam: () => a8.close() }),
    J({ kieu: "to", chu: "Hủy Bỏ", x: 335, y: 466, w: 200, vao: aa.el, onBam: () => a8.close() }),
    {
      win: aa,
      ve: () => {
        let af = a9.store.slots.get(a8.slot),
          ag = af && af.gems ? af.gems : [],
          ah = Math.max(a8.slots, ag.length, 0),
          ai = Math.min(80, ah > 0 ? 520 / ah : 80);
        ae.textContent = "";
        for (let aj = 0; aj < ah; aj++) {
          let ak = ag[aj],
            al = ak ? a9.store.def(ak.id) : void 0,
            am = 325 - ((ah - 1) * ai + 60) / 2 + aj * ai;
          i({
            x: am,
            y: 302,
            vao: ae,
            lay: () => ({ def: al, inst: al ? { count: 1, quality: 1, bind: !1 } : null }),
            onBam: al
              ? () => {
                  (a9.tooltip.hide(), a8.store.gemRemove(a8.slot, a8.itemId, aj));
                }
              : void 0,
          }).ve();
        }
      },
    }
  );
}
function st(a7) {
  let a8 = a7.topGem,
    a9 = { co: !1, zhenqi: 0, rate: 0, material: "" },
    aa = a8.setCost.bind(a8);
  a8.setCost = (ad, ae, af) => {
    ((a9.co = !0), (a9.zhenqi = ad), (a9.rate = ae), (a9.material = af), aa(ad, ae, af));
  };
  let ab = o(a8, () => it(a7, a9)),
    ac = p({ ten: "mdq-cho-ti", tam: "", vong: { x: 226.25, y: 287.25 }, hop: { x: 137, y: 561 } });
  s(a7.deps.wait, ac, () => !!(ab.win() && ab.win().win.mo));
}
function it(a7, a8) {
  let a9 = a7.topGem,
    aa = y({
      tieuDe: a5("#顶级宝石合成"),
      x: 53,
      y: 77,
      w: 518,
      h: 592,
      tieuDeW: 342,
      ten: "mdq-ti",
      onDong: () => a9.close(),
    });
  (t(aa.el, (ah, ai) => ah === "tui" && a9.putFromBag(ai)),
    d("mdq-bg mdq-bg-ti-thuan", { x: 71, y: 114, w: 482, h: 472 }, "", aa.el));
  let ab = f(aa.el, 83, 137, 454, 125, "is-giua is-trang");
  h(a5("TopStonePanel#通过“纯净碧玺”可以将", ["#ffffff"]))
    .split("\x0a")
    .forEach((ah, ai) => {
      let aj = a0("div"),
        ak = ai === 0 ? /\[[^\]]*\]/.exec(ah) : null;
      if (ak) {
        aj.append(a0("span", "", ah.slice(0, ak.index)));
        let al = a0("span", "", ak[0]);
        ((al.style.color = c.xanh),
          aj.append(al, a0("span", "", ah.slice(ak.index + ak[0].length))));
      } else ((aj.textContent = ah), ai >= 2 && (aj.style.color = c.vang));
      ab.append(aj);
    });
  let ac = a1(a0("button", "mdq-nut-sub"), { x: 92, y: 301, w: 102, h: 35 });
  ((ac.type = "button"),
    a2(ac),
    ac.addEventListener("click", () => a9.onPut()),
    aa.el.append(ac),
    (e(aa.el, "Ghép đá quý cấp cao", 263, 295, 228).style.color = c.ngoc));
  let ad = {
      stone: i({ x: 113, y: 351, vao: aa.el, lay: () => m(a9.stoneFace), onBam: () => a9.onPut() }),
      next: i({ x: 113, y: 495, vao: aa.el, lay: () => m(a9.nextFace) }),
      jade: i({ x: 347, y: 327, vao: aa.el, lay: () => m(a9.jadeFace) }),
    },
    ae = [
      d("mdq-dong", { x: 231, y: 415, w: 120, h: 27 }, D(a5("#本次合成需要真气：")), aa.el),
      d("mdq-dong", { x: 231, y: 447, w: 120, h: 27 }, D(a5("#本次合成成功几率：")), aa.el),
      d("mdq-dong", { x: 231, y: 479, w: 120, h: 27 }, D(a5("#本次合成需要：")), aa.el),
    ],
    af = [415, 447, 479].map((ah) => d("mdq-gia-tri", { x: 351, y: ah, w: 172, h: 27 }, "", aa.el));
  (d(
    "mdq-ghi",
    { x: 217, y: 511, w: 320, h: 54 },
    h(a5("TopStonePanel#每种尊七品宝石均已自带+100加成属性")),
    aa.el,
  ),
    J({
      kieu: "to",
      chu: a5("#开始合成"),
      x: 212,
      y: 594,
      w: 200,
      vao: aa.el,
      onBam: () => a9.onStart(),
    }));
  let ag = () => {
    if (
      ((ac.textContent = a9.putBtn.textContent),
      ad.stone.ve(),
      ad.next.ve(),
      ad.jade.ve(),
      ae.forEach((ai) => ai.classList.toggle("hidden", !a8.co)),
      af.forEach((ai) => ai.classList.toggle("hidden", !a8.co)),
      !a8.co)
    )
      return;
    let ah = a7.deps.zhenqi();
    ((af[0].textContent = a6(a8.zhenqi)),
      af[0].classList.toggle("is-do", ah >= 0 && ah < a8.zhenqi),
      (af[1].textContent = a8.rate + "%"),
      (af[2].textContent = a8.material),
      af[2].classList.add("is-vang"),
      af[2].classList.toggle("is-do", a7.deps.items.store.countOf(a4.Jade) <= 0));
  };
  return (
    n(a9, () => {
      aa.mo && ag();
    }),
    { win: aa, ve: ag }
  );
}
export { gt as dung };
