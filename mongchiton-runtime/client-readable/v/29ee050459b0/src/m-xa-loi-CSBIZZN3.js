import { a as d, b as e, c as f, d as g, e as h, j as i, k as j } from "./chunk-JCEIQVQC.js";
import { c as k, d as l } from "./chunk-6W54ZZM5.js";
import { A as m, C as n, G as o, O as r, r as s } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import "./chunk-JTNDPBHK.js";
import { f as t } from "./chunk-LGHG2XPR.js";
import "./chunk-UVAPVEH3.js";
import "./chunk-2RNPHYRH.js";
import "./chunk-KBIIUWAQ.js";
import "./chunk-VJNV44KA.js";
import "./chunk-ASOPM3FN.js";
import "./chunk-QMGGJAR7.js";
import { a as v } from "./chunk-NR7G7JTR.js";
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
var z = [1, 2, 3];
function gn(w) {
  let x = s("div", "mdq-nhom");
  return (w.append(x), x);
}
var q = (w, x, y, A, B, C) => e("mxl-bg mxl-i-" + x, { x: y, y: A, w: B, h: C }, "", w),
  hn = (w) => String(w || "").replace(/<[^>]*$/, ""),
  on = (w) =>
    String(w).replace(
      /^(\s*<textformat[^>]*>)?\s*<font[^>]*>[^<]*(?:<br>)?<\/font>\s*(?:<br>)?/,
      "$1",
    ),
  en = (w) =>
    String(w)
      .replace(/<[^>]*>/g, "")
      .replace(/[\s:：]+$/, "")
      .trim();
function b(w, x) {
  let y = null,
    A = () => {
      y && y.def && w.tooltip.show(y.def.id, y.tip || (() => null), 0, 0, { anchor: B.el });
    },
    B = k({
      x: x.x,
      y: x.y,
      vao: x.vao,
      onGiu: A,
      onBam: () => {
        y ? A() : x.onTrong && x.onTrong();
      },
    });
  return {
    el: B.el,
    dat(C) {
      ((y = C && C.def ? C : null),
        B.datDo(
          y
            ? {
                hinh: v(y.def.icon),
                so: y.count > 1 ? y.count : "",
                nhan: y.def.name,
                chon: x.chon,
              }
            : { chon: x.chon },
        ),
        B.el.classList.toggle("mdq-xam", !!(y && y.gray)));
    },
    an(C) {
      B.el.classList.toggle("hidden", C);
    },
  };
}
function dn(w, x, y, A) {
  let B = w[x].bind(w);
  w[x] = (...C) => {
    y && y(...C);
    let D = B(...C);
    return (A(), D);
  };
}
function Hn(w) {
  (w.addStyle("css/m/da-quy.css"), w.addStyle("css/m/xa-loi.css"));
  let x = !1,
    y = (A) => {
      x || !A || ((x = !0), (A.chaoCho = []), Tn(w, A), Mn(w, A), qn(w, A));
    };
  (y(w.game.amulet), w.bus.on("amulet:ready", y));
}
function pn(w, x, y) {
  let A = x.setBusy.bind(x);
  x.setBusy = (B) => {
    (A(B),
      (x.busyM = !!B),
      B
        ? (y.hien("", 0, !1),
          Promise.resolve().then(() => {
            x.busyM && y.hien(w.refine.barText || "", 0, !1);
          }))
        : y.an());
  };
}
function kn(w, x) {
  let y = w.bar.show.bind(w.bar);
  w.bar.show = (A, B) => {
    y(A, B);
    for (let [C, D] of x) C.busyM && D.hien(A, B, !1);
  };
}
function Tn(w, x) {
  let y = x.refineWin;
  i(y.win, () => bn(w, x));
  let A = j({
    ten: "mxl-cho",
    tam: "xl",
    tamBox: { x: 14, y: 33, w: 630, h: 677 },
    vong: { x: 250, y: 288 },
    hop: { x: 465, y: 561 },
  });
  (pn(x, y, A), x.chaoCho.push([y, A]));
}
function bn(w, C) {
  let E = C.refineWin,
    F = C.t,
    H = w.game.items,
    K = m({
      tieuDe: E.win.titleText.textContent,
      x: 14,
      y: 33,
      w: 630,
      h: 675,
      tieuDeW: 300,
      ten: "mxl-cs mxl-cuong-hoa",
      onDong: () => E.win.close(),
    }),
    L = n({
      ds: z.map((a4) => E.tabButtons.get(a4).textContent),
      x: 66,
      y: 66,
      buoc: 175.5,
      kieu: "ngang",
      vao: K.el,
      onChon: (a4) => {
        (L.datChon(Math.max(0, z.indexOf(E.kind))), E.tabButtons.get(z[a4]).click());
      },
    });
  L.nodes.forEach((a4, a5) => {
    ((a4.style.width = "175px"), (a4.style.left = 66 + a5 * 175.5 + "px"));
  });
  let N = {},
    O = () => ({ placed: !1, faces: [], data: { cost: 0, ec: !1, need: 0, en: !1, rate: 0 } });
  z.forEach((a4) => {
    N[a4] = O();
  });
  let Q = {},
    R = (a4, a5, a6, a7) => e("mdq-so", { x: a5, y: a6, w: a7, h: 30 }, "", a4),
    S = (a4, a5) => h(a4, t(hn(a5), ["#ffffff", "#ffffff", "#ffffff", "#ffffff"])),
    U = (a4, a5) => h(a4, t(hn(a5), [d.cam, d.cam, d.cam, d.cam])),
    W = (a4, a5) => h(a4, t(hn(a5), [d.vang, d.vang, d.vang, d.vang]));
  function X(a4) {
    let a5 = gn(K.el);
    (q(a5, "nen-12", 32, 112, 594, 513),
      a4 === 1
        ? (q(a5, "cot", 44, 124, 94, 367),
          q(a5, "o-cong", 59.5, 183.5, 63, 119.5),
          q(a5, "mui-ten", 60, 324, 62, 54.5),
          q(a5, "o-ket-qua", 59.5, 392.5, 63, 88.5))
        : f(a5, "Kết quả", 65.5, 454, 51));
    let a6 = e("mdq-pill", { x: 289, y: 131, w: 184, h: 27 }, "", a5);
    e("mdq-pill", { x: 314.5, y: 228, w: 133, h: 27 }, "Hướng dẫn", a5);
    let a7 = g(a5, 158, 168, 446, 60, "is-trang mxl-j"),
      a8 = e("mxl-buoc", { x: 158, y: 262, w: 446, h: 84 }, "", a5),
      a9 = g(a5, 158, 366, 446, 125, "mxl-j");
    ((a9.style.color = d.cam),
      a4 === 1
        ? ((a6.textContent = en(F("#护身符进阶合成"))),
          S(a7, on(F("AmuletMakeCanvas#护身符进阶合成"))),
          W(a8, on(F("AmuletMakeCanvas#进阶合成步骤说明"))),
          U(a9, F("AmuletMakeCanvas#若进阶失败只回收聚灵珠和铜币")))
        : ((a6.textContent = en(F("SheliziMakeCanvas#舍利子进阶合成："))),
          S(a7, F("SheliziMakeCanvas#合成成功后您将获得更高级别舍利子")),
          W(a8, on(F("SheliziMakeCanvas#进阶合成步骤说明"))),
          U(a9, F("SheliziMakeCanvas#若进阶失败只回收聚灵珠和铜币不会"))),
      a7.classList.add("mxl-gioi"));
    let aa = (aj) => N[a4].faces[aj],
      ab = b(H, { x: 61, y: 185, vao: a5, onTrong: () => E.canvasOf(a4).putBtn.click() }),
      ac = b(H, { x: 61, y: 394, vao: a5 }),
      ad = b(H, { x: 79, y: 534, vao: a5 }),
      ae = e("mdq-nhan", { x: 64, y: 506, w: 88, h: 27 }, "", a5);
    e("mdq-dong", { x: 180, y: 507.5, w: 124, h: 27 }, "Tiền Đồng cần", a5);
    let af = e("mdq-dong", { x: 180, y: 542.5, w: 124, h: 27 }, "Tụ Linh Châu cần", a5);
    e("mdq-dong", { x: 180, y: 576, w: 124, h: 27 }, "Tỉ lệ thành công", a5);
    let ag = R(a5, 304, 506, 290),
      ah = R(a5, 304, 541, 290),
      ai = r({ x: 304, y: 585.5, w: 290, h: 8, giaTri: 0, toiDa: 100, vao: a5 });
    Q[a4] = {
      g: a5,
      ve() {
        let aj = N[a4],
          ak = aj.faces;
        ab.dat(ak[0]);
        let al = ak.length >= 3;
        (ac.an(!al), ac.dat(al ? ak[1] : null), ad.dat(ak.length >= 2 ? ak[ak.length - 1] : null));
        let am = C.defOf(9106);
        ((ae.textContent = am ? am.name : "Tụ Linh Châu"),
          (af.textContent = (am ? am.name : "Tụ Linh Châu") + " cần"),
          (ag.textContent = String(aj.data.cost)),
          ag.classList.toggle("is-do", aj.placed && !aj.data.ec),
          (ah.textContent = String(aj.data.need)),
          ah.classList.toggle("is-do", aj.placed && !aj.data.en),
          ai.datGiaTri(aj.data.rate, 100));
      },
    };
  }
  function Z() {
    let a4 = 3,
      a5 = gn(K.el);
    (q(a5, "nen-tai-tao", 32, 112, 594, 513),
      e("mdq-pill", { x: 314.5, y: 132, w: 133, h: 27 }, "Hướng dẫn", a5));
    let a6 = e("mxl-buoc", { x: 158, y: 170, w: 446, h: 84 }, "", a5);
    W(a6, on(F("ResetGestCanvas#武功类型重置步骤说明")));
    let a7 = g(a5, 158, 274, 446, 125, "mxl-j");
    ((a7.style.color = d.cam), U(a7, F("ResetGestCanvas#重置成功后舍利子加成的武功层数不变")));
    let a8 = b(H, { x: 61, y: 185, vao: a5, onTrong: () => E.canvasOf(a4).putBtn.click() }),
      a9 = b(H, { x: 68, y: 488, vao: a5 }),
      aa = b(H, { x: 165, y: 488, vao: a5 }),
      ab = e("mdq-nhan", { x: 34, y: 460, w: 128, h: 27 }, "", a5),
      ac = e("mdq-nhan", { x: 152, y: 460, w: 86, h: 27 }, "", a5);
    e("mdq-dong", { x: 258, y: 463.5, w: 124, h: 27 }, "Tiền Đồng cần", a5);
    let ad = e("mdq-dong", { x: 258, y: 498.5, w: 124, h: 27 }, "Đá Tinh Luyện cần", a5);
    e("mdq-dong", { x: 258, y: 532, w: 124, h: 27 }, "Tỉ lệ thành công", a5);
    let ae = e("mdq-dong", { x: 258, y: 570, w: 114, h: 27 }, "", a5),
      af = R(a5, 382, 462, 222),
      ag = R(a5, 382, 497, 222),
      ah = r({ x: 382, y: 541.5, w: 222, h: 8, giaTri: 0, toiDa: 100, vao: a5 }),
      ai = e("mdq-so is-giua", { x: 428, y: 563, w: 121, h: 40 }, "1", a5);
    ai.style.lineHeight = "40px";
    let aj = o({
        kieu: "tru",
        x: 373,
        y: 564,
        vao: a5,
        nhan: "Bớt Đá May Mắn",
        khe: { x: 8 },
        onBam: () => am(-1),
      }),
      ak = o({
        kieu: "cong",
        x: 559,
        y: 564,
        vao: a5,
        nhan: "Thêm Đá May Mắn",
        khe: { x: 8 },
        onBam: () => am(1),
      }),
      al = () => (E.luckOn ? E.luckValue() : 0);
    function am(ao) {
      let ap = al(),
        aq = Math.min(C.luckMax(), E.luckHave);
      ao > 0
        ? E.luckOn
          ? ap < aq && E.onLuckPick(ap + 1)
          : E.luckCheck.click()
        : E.luckOn && (ap <= 1 ? E.luckCheck.click() : E.onLuckPick(ap - 1));
    }
    Q[a4] = {
      g: a5,
      ve() {
        let ao = N[a4],
          ap = ao.faces;
        (a8.dat(ap[0]), a9.dat(ap[1]), aa.dat(ap[2]));
        let aq = C.defOf(1003),
          ar = C.defOf(1011);
        ((ab.textContent = aq ? aq.name : "Đá Tinh Luyện"),
          (ac.textContent = ar ? ar.name : "Đá May Mắn"),
          (ae.textContent = ar ? ar.name : "Đá May Mắn"),
          (ad.textContent = aq ? aq.name + " cần" : "Đá Tinh Luyện cần"),
          (af.textContent = String(ao.data.cost)),
          af.classList.toggle("is-do", ao.placed && !ao.data.ec),
          (ag.textContent = String(ao.data.need)),
          ag.classList.toggle("is-do", ao.placed && !ao.data.en),
          ah.datGiaTri(ao.data.rate, 100),
          (ai.textContent = String(al())),
          aj.datTat(al() <= 0),
          ak.datTat(E.luckOn && al() >= Math.min(C.luckMax(), E.luckHave)));
      },
    };
  }
  (X(1), X(2), Z());
  let a0 = o({
    kieu: "nho",
    chu: "Đặt vào",
    x: 54,
    y: 134,
    w: 74,
    h: 35,
    vao: K.el,
    onBam: () => E.canvasOf(E.kind || 1).putBtn.click(),
  });
  a0.classList.add("mxl-nut-dat");
  let a1 = o({
      kieu: "to",
      chu: "",
      x: 233,
      y: 633,
      w: 200,
      vao: K.el,
      onBam: () => E.canvasOf(E.kind || 1).startBtn.click(),
    }),
    a2 = () => {
      let a4 = E.kind || 1;
      (L.datChon(Math.max(0, z.indexOf(a4))),
        K.tieuDe(E.win.titleText.textContent),
        z.forEach((a6) => Q[a6].g.classList.toggle("hidden", a6 !== a4)),
        Q[a4].ve());
      let a5 = E.canvasOf(a4);
      (a0.datChu(a5.placed ? "Lấy ra" : "Đặt vào"), a1.datChu(a5.startBtn.textContent));
    };
  for (let a4 of ["setFaces", "setData", "showTab", "setLuckChecked", "setLuckHave"])
    dn(
      E,
      a4,
      a4 === "setFaces"
        ? (a5, a6, a7) => {
            ((N[a5].placed = a6),
              (N[a5].faces = a7.map((a8) => ({
                def: a8.def,
                count: a8.count,
                gray: a8.gray,
                tip: a8.tip,
              }))));
          }
        : a4 === "setData"
          ? (a5, a6, a7, a8, a9, aa) => {
              N[a5].data = { cost: a6, ec: a7, need: a8, en: a9, rate: aa };
            }
          : null,
      () => {
        K.mo && a2();
      },
    );
  let a3 = E.resetTab.bind(E);
  return (
    (E.resetTab = (a5) => {
      ((N[a5] = O()), a3(a5), K.mo && a2());
    }),
    { win: K, ve: a2 }
  );
}
function Mn(w, x) {
  let y = x.inlayWin;
  i(y.win, () => Ln(w, x));
}
function Ln(w, x) {
  let C = x.inlayWin,
    E = x.t,
    F = w.game.items,
    H = m({
      tieuDe: C.win.titleText.textContent,
      x: 76,
      y: 87,
      w: 485,
      h: 570,
      tieuDeW: 270,
      ten: "mxl-cs mxl-kham",
      onDong: () => C.win.close(),
    });
  q(H.el, "kham-nen", 75, 56, 487, 601);
  let K = { holder: null, max: 0, relics: [] },
    L = b(F, { x: 106, y: 136, vao: H.el }),
    N = e("mdq-dong", { x: 176, y: 136, w: 330, h: 27 }, "", H.el),
    O = e("mdq-dong", { x: 176, y: 163, w: 330, h: 27 }, "", H.el),
    Q = (a0, a1, a2) => {
      let a3 = e("mdq-dong", { x: 106, y: a0, w: 425, h: 27 }, "", H.el),
        a4 = s("span", "", en(a1) + " : "),
        a5 = s("span", "", a2);
      ((a5.style.color = d.vang), a3.append(a4, a5));
    };
  (Q(226, E("#镶嵌"), E("#将背包中的舍利子拖入本窗口")),
    Q(253, E("#取出"), E("#鼠标点击本窗口中的舍利子即可")));
  let R = g(H.el, 106, 401, 425, 54, "is-giua");
  ((R.style.color = d.xanh),
    R.append(
      s("div", "", E("#舍利子镶嵌与取出不消耗任何费用")),
      s("div", "", E("#成功几率为100%，镶嵌后舍利子绑定")),
    ),
    e("mdq-pill", { x: 263.5, y: 475, w: 110, h: 27 }, "Hiện có", H.el));
  let S = s("div", "mdq-nhom");
  H.el.append(S);
  let U = [],
    W = l({
      x: 126,
      y: 513,
      cot: 6,
      hang: 2,
      co: 60,
      buocX: 65.3,
      buocY: 64.6,
      tong: 0,
      vao: H.el,
      layDo: (a0) => {
        let a1 = U[a0] ? x.defOf(U[a0].inst.id) : null;
        return a1
          ? {
              hinh: v(a1.icon),
              so: U[a0].inst.count,
              pc: U[a0].inst.quality >= 2 ? U[a0].inst.quality : "",
              khoa: !!U[a0].inst.bind,
              nhan: a1.name,
            }
          : {};
      },
      onBam: (a0) => {
        U[a0] && x.askInlay(U[a0].slot);
      },
      onGiu: (a0) => {
        let a1 = U[a0],
          a2 = a1 ? x.defOf(a1.inst.id) : null;
        a2 &&
          F.tooltip.show(a2.id, () => F.describe(a1.inst, "bag"), 0, 0, {
            anchor: W.cells[a0 % 12].el,
          });
      },
    });
  function X() {
    let a0 = [];
    for (let [a1, a2] of F.store.slots) {
      let a3 = x.defOf(a2.id);
      a3 && a3.kind === 23 && a0.push({ slot: a1, inst: a2 });
    }
    (a0.sort((a4, a5) => a4.slot - a5.slot), (U = a0), W.datTong(a0.length));
  }
  let Z = () => {
    let a0 = K;
    L.dat(a0.holder ? { def: a0.holder.def, tip: a0.holder.tip } : null);
    let a1 = t(E("SheliziEnchasePanel#镶嵌舍利子"), [a0.max])
        .replace(/<[^>]*>/g, "\x0a")
        .split("\x0a")
        .map((a6) => a6.trim())
        .filter(Boolean),
      a2 = a1[0] || "",
      a3 = /^(.*?)([:：]?)\s*(\d+)\s*$/.exec(a2);
    ((N.textContent = ""),
      a3
        ? N.append(s("span", "", a3[1].trim() + " : "), s("span", "mxl-xanh", a3[3]))
        : (N.textContent = a2));
    let a4 = a1[1] || "",
      a5 = a4.indexOf("[");
    ((O.textContent = ""),
      a5 >= 0
        ? O.append(
            s("span", "", a4.slice(0, a5).trim() + " : "),
            s("span", "mxl-xanh", a4.slice(a5)),
          )
        : (O.textContent = a4),
      (S.textContent = ""));
    for (let a6 = 0; a6 < 6; a6++) {
      let a7 = 126 + a6 * 65.3;
      if (a6 < a0.relics.length) {
        let a8 = a0.relics[a6],
          a9 = b(F, { x: a7, y: 311, vao: S });
        (a9.dat({ def: a8.def, tip: a8.tip }),
          a9.el.addEventListener("click", () => C.hooks.remove(a6)));
      } else a6 < a0.max && k({ x: a7, y: 311, vao: S });
    }
    X();
  };
  return (
    dn(
      C,
      "update",
      (a0, a1, a2) => {
        K = { holder: a0, max: a1, relics: a2 };
      },
      () => {
        H.mo && Z();
      },
    ),
    F.onChange((a0) => {
      a0 === "bag" && H.mo && X();
    }),
    { win: H, ve: Z }
  );
}
function qn(w, x) {
  let y = x.thanLongWin;
  i(y.win, () => Dn(w, x));
  let A = j({ ten: "mxl-cho", tam: "", vong: { x: 244.75, y: 281.25 }, hop: { x: 155.5, y: 561 } });
  (pn(x, y, A), x.chaoCho.push([y, A]), kn(x, x.chaoCho));
}
function Dn(w, C) {
  let E = C.thanLongWin,
    F = C.t,
    H = w.game.items,
    K = m({
      tieuDe: E.win.titleText.textContent,
      x: 29,
      y: 83,
      w: 603,
      h: 568,
      tieuDeW: 377,
      ten: "mxl-cs mxl-than-long",
      onDong: () => E.win.close(),
    });
  (q(K.el, "tl-bg1", 48, 123, 565, 160),
    q(K.el, "tl-list", 49, 261, 563, 144),
    q(K.el, "tl-bg2", 49, 415, 563, 158));
  let L = { target: null, holder: null, pearl: null },
    N = b(H, { x: 86, y: 159, vao: K.el }),
    O = String(F("ShenLongFuLianZiPanel#属性加成"))
      .replace(/<[^>]*>/g, "\x0a")
      .split(/[;\n]/)
      .map((a7) => a7.trim())
      .filter(Boolean)
      .map((a7) => {
        let a8 = /^(.*?)\s*(\+\s*\d+.*)$/.exec(a7);
        return a8
          ? [a8[1].charAt(0).toUpperCase() + a8[1].slice(1), a8[2].replace(/\+\s*/, "+")]
          : [a7, ""];
      }),
    Q = [
      { nx: 222, vx: 397 },
      { nx: 417, vx: 592 },
    ];
  O.slice(0, 6).forEach(([a7, a8], a9) => {
    let aa = Q[a9 % 2],
      ab = 137.5 + Math.floor(a9 / 2) * 36;
    e("mdq-dong", { x: aa.nx, y: ab, w: 130, h: 27 }, a7, K.el);
    let ac = e("mdq-gia-tri", { x: aa.vx - 90, y: ab, w: 90, h: 27 }, a8, K.el);
  });
  let R = String(F("ShenLongFuLianZiPanel#炼制所需材料"))
      .replace(/<br\s*\/?>/gi, "\x0a")
      .replace(/<[^>]*>/g, "")
      .split("\x0a")
      .map((a7) => a7.trim())
      .filter(Boolean),
    S = (a7) => {
      let a8 = /^(.*?)\s*\*\s*(.*)$/.exec(a7);
      return a8
        ? [a8[1], "x\x20" + a8[2]]
        : (() => {
            let a9 = /^(.*?)[:：]\s*(.*)$/.exec(a7);
            return a9 ? [a9[1], a9[2]] : [a7, ""];
          })();
    },
    [U, W, X, Z, a0] = R;
  e("mdq-dong", { x: 59, y: 265.5, w: 300, h: 27 }, en(U || ""), K.el).textContent = U || "";
  let a1 = (a7, a8, a9, aa, ab, ac) => {
    if (!a7) return;
    let [ad, ae] = S(a7);
    e("mdq-dong", { x: a8, y: a9, w: 150, h: 27 }, ad, K.el);
    let af = e("mdq-gia-tri", { x: aa, y: a9, w: ab, h: 27 }, ae, K.el);
    ac && (af.style.textAlign = ac);
  };
  (a1(W, 59, 301.5, 215, 387),
    a1(X, 59, 337.5, 215, 105),
    a1(Z, 341, 337.5, 427, 175),
    a1(a0, 59, 373.5, 462.8, 139.3));
  let a2 = o({
    kieu: "nho-vang",
    chu: "",
    x: 133,
    y: 435,
    w: 128,
    h: 40,
    vao: K.el,
    onBam: () => E.putBtn.click(),
  });
  a2.classList.add("mxl-nut-vang");
  let a3 = o({ kieu: "nho-vang", chu: "", x: 401, y: 435, w: 128, h: 40, vao: K.el });
  (a3.classList.add("mxl-nut-vang", "mxl-nut-nhan"), (a3.tabIndex = -1));
  let a4 = b(H, { x: 167, y: 491, vao: K.el, chon: !0, onTrong: () => E.putBtn.click() }),
    a5 = b(H, { x: 435, y: 491, vao: K.el });
  o({
    kieu: "nho",
    chu: F("#开始炼制"),
    x: 266,
    y: 591,
    w: 130,
    h: 40,
    vao: K.el,
    onBam: () => E.hooks.start(),
  });
  let a6 = () => {
    (K.tieuDe(E.win.titleText.textContent),
      N.dat(L.target),
      a4.dat(L.holder),
      a5.dat(L.pearl),
      a5.el.classList.toggle("is-tat", !L.holder),
      a2.datChu(E.putBtn.textContent));
    let a7 = C.defOf(9106);
    a3.datChu(a7 ? a7.name : "Tụ Linh Châu");
  };
  return (
    dn(
      E,
      "update",
      (a7, a8, a9) => {
        L = { target: a7, holder: a8, pearl: a9 };
      },
      () => {
        K.mo && a6();
      },
    ),
    { win: K, ve: a6 }
  );
}
export { Hn as dung };
