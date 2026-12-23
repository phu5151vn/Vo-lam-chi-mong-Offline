import { a as c, b as d, e, f, g } from "./chunk-LX7VVA3Q.js";
import "./chunk-JXYCFMD2.js";
import "./chunk-6W54ZZM5.js";
import {
  A as h,
  D as k,
  E as l,
  G as m,
  I as n,
  O as o,
  R as q,
  r,
  s,
  w as t,
} from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { a as u, b as w, c as y, d as B } from "./chunk-7D223E5J.js";
import { l as C } from "./chunk-YG7ZKKRG.js";
import { c as D, h as E, l as G } from "./chunk-6WZAXON5.js";
import "./chunk-NR7G7JTR.js";
import "./chunk-PZ2RIQ5K.js";
import "./chunk-SQGTAHHV.js";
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
var it = {
    "#ff9912": "#ffba2f",
    "#ffff00": "#f4ed8a",
    "#00ff00": "#38ff26",
    "#ff0000": "#ff3a3a",
    "#1e90ff": "#5ca8ff",
    "#9933fa": "#e02fff",
    "#ffffff": "#ffba2f",
    "#fbf992": "#f4ed8a",
  },
  ct = (I) => {
    let L = document.createElement("i");
    return ((L.style.color = I), L.style.color);
  },
  ft = new Map(Object.entries(it).map(([I, L]) => [ct(I), L]));
function ut(I, L) {
  I.textContent = "";
  for (let N of L.children) {
    let S = r("span", "", N.textContent),
      U = ft.get(N.style.color);
    (U && (S.style.color = U), I.append(S));
  }
}
function yt(I) {
  (I.bus.on("twitchgift:squirrel", (L) => ot(I, L, !1)),
    I.bus.on("twitchgift:gold", (L) => ot(I, L, !0)),
    I.bus.on("twitchgift:friend", (L) => dt(I, L)));
}
function ot(I, U, V) {
  (I.addStyle("css/m/ttb.css"), I.addStyle("css/m/tb.css"));
  let W = U.env.t,
    a0 = h({
      tieuDe: W("#寻宝"),
      x: V ? 29 : 28,
      y: 83,
      w: V ? 603 : 605,
      h: 568,
      tieuDeW: 300,
      hoaVan: V,
      ten: V ? "tb tb-vang" : "tb tb-chinh",
      neCan: !0,
      onDong: () => U.win.close(),
    }),
    a1 = a0.el;
  if (V)
    (l({ x: 49, y: 130, w: 563, h: 150, kieu: "toi", vao: a1 }),
      k({ x: 49, y: 298, w: 253, h: 253, vao: a1 }),
      l({ x: 416, y: 298, w: 196, h: 187, kieu: "toi", vao: a1 }),
      c(a1, "tb-bieu-tuong", 412, 286, 197, 197),
      [449, 494, 539].forEach((ag, ah) => {
        let ai = f(a1, ag, 439, 5, 40);
        (ai.dat(void 0, null), ai.o.el.classList.toggle("ttb-sang-nho", ah === 0));
      }));
  else {
    let ag = c(a0.cs, "tb-nen-chinh", 0, -15, 605, 583);
    (a0.cs.prepend(ag), d(a1, W("#寻宝流程"), "ttb-giua tb-vien", 249, 118, 163, 27));
    let ah = s(r("div", "tb-buoc"), { x: 76, y: 166, w: 489, h: 27 });
    (W(u)
      .split("→")
      .forEach((ai, aj) => {
        (aj > 0 && ah.append(r("span", "tb-mui", "→")), ah.append(r("span", "", ai)));
      }),
      a1.append(ah));
  }
  let a2 = G(s(D("div", "tb-soc"), { x: 429, y: 293, w: 157.6, h: 154.9 }), "squirrel", {
    fit: !1,
  });
  a1.append(a2);
  let a3 = V ? r("div") : d(a1, "", "ttb-cam tb-wrap", 69, 224, 523, 54),
    a4 = null,
    a5 = null,
    a6 = null;
  (V &&
    ((a4 = d(a1, "", "ttb-vang ttb-giua tb-wrap", 73, 135, 516, 27)),
    (a5 = d(a1, "", "ttb-xanh ttb-giua tb-wrap", 73, 162, 516, 27)),
    (a6 = d(a1, "", "ttb-cam ttb-giua tb-wrap", 73, 194, 516, 81))),
    d(a1, "Thông", "ttb-nhan ttb-giua", 327, 288, 60, 27),
    d(a1, "Quà", "ttb-nhan ttb-giua", 327, 397, 60, 27));
  let a7 = f(a1, 327, 315, 1),
    a8 = f(a1, 327, 424, 1),
    a9 = [];
  for (let ai = 0; ai < 16; ai++) {
    let aj = 54 + 61 * (ai % 4),
      ak = 303 + 61 * Math.floor(ai / 4),
      al = f(a1, aj, ak, 1),
      am = G(s(D("div", "tb-hot hidden"), { x: aj + 2, y: ak + 2 }), "hot");
    (a1.append(am), a9.push({ o: al, hot: am, sig: "" }));
  }
  let aa = {};
  V ||
    [
      [3100, 449],
      [3200, 494],
      [3300, 539],
    ].forEach(([an, ao]) => {
      let ap = f(a1, ao, 439, 5, 40);
      ((ap.o.el.dataset.vlTap = "1"),
        ap.o.el.addEventListener("click", () => U.pineBtns[an].click()),
        (aa[an] = ap));
    });
  let ab = () =>
      [U.showBtn, U.startBtn, U.stopBtn, U.takeBtn]
        .filter((an) => !an.classList.contains("hidden"))
        .pop(),
    ac = m({
      kieu: "to",
      x: 413,
      y: 490,
      vao: a1,
      onBam: () => {
        let an = ab();
        an && an.click();
      },
    }),
    ad = null,
    ae = null;
  (V ||
    (m({
      kieu: "nho",
      chu: W("#友好度"),
      x: 49,
      y: 591,
      vao: a1,
      khe: { x: 20 },
      onBam: () => U.friendBtn.click(),
    }),
    (ad = n({
      chu: W("#兑换后自动领走宝物"),
      x: 189,
      y: 595,
      vao: a1,
      onDoi: () => U.check1.node.click(),
    })),
    (ae = n({
      chu: W("#领宝后自动开始下轮兑换"),
      x: 400,
      y: 595,
      vao: a1,
      onDoi: () => U.check2.node.click(),
    })),
    ad.el.classList.add("tb-tick"),
    ae.el.classList.add("tb-tick")),
    U.dig.node.classList.add("ttb-bua"),
    s(U.dig.node, { x: 245, y: 454 - 94.5 }),
    a1.append(U.dig.node));
  function af() {
    let an = U.env.items(),
      ao = ab();
    if ((ac.datChu(ao ? ao.textContent : ""), ac.datTat(!ao || ao.disabled), V)) {
      let av = U.guo.textContent.split("\x0a");
      ((a4.textContent = ""),
        (av[0] || "").split(/(\[[^\]]*\])/).forEach((aw) => {
          let ax = r("span", "", aw);
          (/^\[/.test(aw) && (ax.style.color = "#38ff26"), a4.append(ax));
        }),
        (a5.textContent = av.slice(1).join("\x20")),
        (a6.textContent = U.steps.textContent));
    } else ut(a3, U.guo);
    let ap = U.faces.findIndex((aw) => aw.classList.contains("is-selected"));
    a9.forEach((aw, ax) => {
      let ay = U.awards[ax],
        az = ay && an ? an.def(ay.id) : void 0,
        aA = ay
          ? ay.id + ":" + ay.count + ":" + ay.quality + ":" + ay.stars + ":" + (az ? 1 : 0)
          : "";
      (aA !== aw.sig &&
        ((aw.sig = aA),
        aw.o.dat(az, ay && az ? C(ay, az) : null),
        aw.hot.classList.toggle("hidden", !(ay && ay.hot))),
        aw.o.o.el.classList.toggle("ttb-sang", ap === ax));
    });
    let aq = U.prize,
      ar = aq && an ? an.def(aq.id) : void 0;
    a8.dat(ar, aq && ar ? C(aq, ar) : null);
    let as = U.giftType,
      at = an && as ? an.def(as) : void 0,
      au = B(an, as);
    a7.dat(at, at ? { count: au > 0 ? au : 1, quality: 1 } : null, au <= 0);
    for (let [aw, ax] of Object.entries(aa)) {
      let ay = an ? an.def(Number(aw)) : void 0;
      (ax.dat(ay, ay ? { count: 1, quality: 1 } : null, U.pineBtns[aw].disabled),
        ax.o.el.classList.toggle(
          "ttb-sang-nho",
          Number(aw) === as && !U.mark.classList.contains("hidden"),
        ));
    }
    ad && (ad.datBat(U.check1.checked), ae.datBat(U.check2.checked));
  }
  return (g(U.win.root, () => U.visible, a0, af), e(U.win.root, af), a0);
}
function dt(I, U) {
  (I.addStyle("css/m/ttb.css"), I.addStyle("css/m/tb.css"));
  let V = U.env.t,
    W = h({
      tieuDe: V("#寻宝鼠友好度").replace("hão hữu", "hảo hữu"),
      x: 252,
      y: 94,
      w: 756,
      h: 528,
      tieuDeW: 300,
      hoaVan: !1,
      ten: "tb tb-hh",
      onDong: () => U.win.close(),
    }),
    a0 = W.el;
  (a0.insertBefore(r("div", "mk-che tb-den"), a0.firstChild),
    W.cs.prepend(c(W.cs, "tb-nen-hh", 0, 0, 756, 528)),
    c(a0, "tb-hop-cao", 268, 140, 116, 459),
    c(a0, "tb-thong", 278, 161, 96, 419),
    c(a0, "tb-tablet", 398, 141, 590, 306),
    c(a0, "tb-bang", 408, 150, 570, 290),
    c(a0, "tb-hop-rong", 398, 459, 590, 143));
  let a1 = () => I.game.items,
    a2 = [
      [3100, "#蓝榛子", "tb-lam", 163, 190, 1],
      [3200, "#绿榛子", "ttb-xanh", 306, 333, 2],
      [3300, "#紫榛子", "ttb-tim", 449, 476, 3],
    ],
    a3 = [];
  for (let [aa, ab, ac, ad, ae, af] of a2)
    (d(a0, V(ab), ac + " ttb-giua", 278, ad, 96, 27),
      a3.push([aa, f(a0, 300, ae, 1)]),
      d(a0, "", "ttb-cam ttb-giua tb-wrap tb-cong", 278, ad + 87, 96, 46).append(
        r("span", "", V("#每颗增加友好度") + "\x20"),
        r("span", "tb-so20", "+" + af),
      ));
  d(a0, "", "ttb-vang tb-nho18", 408, 153, 570, 27).append(
    ...lt(V("#当与寻宝鼠友好度达到对应数值时，她会送您对应的金榛子"), [
      ["Sóc Báu", "#ffba2f"],
      ["Thông vàng", "#ffba2f"],
    ]),
  );
  let a4 = [
    [408, 120, V("#幸运值")],
    [528, 150, "Thông Vàng"],
    [678, 300, V("#对应奖励")],
  ];
  for (let [ag, ah, ai] of a4) d(a0, ai, "ttb-ngoc ttb-giua", ag, 194.5, ah, 27);
  (w.forEach(([aj, ak, al], am) => {
    let an = 226 + 36 * am;
    (d(a0, aj.trim(), "ttb-so ttb-giua", 408, an + 7, 120, 22),
      d(a0, ht(V(ak)), "ttb-vang ttb-giua tb-nho18", 528, an + 4.5, 150, 27),
      d(a0, V(al), "ttb-vang ttb-giua tb-nho16", 684, an + 4.5, 288, 27));
  }),
    d(
      a0,
      V("#当友好度达到1500时，可以领取总计：五颗不同的金榛子"),
      "ttb-xanh tb-nho18",
      408,
      416,
      570,
      27,
    ),
    d(a0, V("#当前友好度") + ":", "ttb-ngoc", 408, 469, 135, 27));
  let a5 = d(a0, "", "ttb-so ttb-xanh", 551, 471.5, 166, 22);
  (d(
    a0,
    V("#注意：友好度将在每晚24点固定清零，重新计数，请及时领走奖励").trim(),
    "ttb-cam ttb-giua tb-nho18",
    725,
    469,
    253,
    27,
  ),
    d(a0, V("#可领数量"), "ttb-ngoc", 408, 524, 100, 27));
  let a6 = o({ x: 488, y: 506, w: 406, h: 8, chu: "khong", vao: a0 }),
    a7 = [],
    a8 = null;
  (y.forEach(([, aj, ak, al], am) => {
    let an = [509, 542, 598, 717, 881][am],
      ao = G(s(D("div", "tb-qua-vang"), { x: an, y: 499.4 }), "pineGold");
    (t(ao, 17, 22, { x: 14, y: 20 }),
      (ao.dataset.vlTap = "1"),
      ao.addEventListener("click", () => {
        (a8 && a8.an(),
          (a8 = q({
            neo: ao,
            dong: [
              { chu: "[" + V(ak) + "]", mau: "#ffba2f" },
              { chu: E(V("SquirrelGiftYouhaoduPanel#与寻宝鼠的友好度"), [aj]), mau: "#38ff26" },
              { chu: V(al), mau: "#ff3a3a" },
              { chu: "[" + V("#双击金榛子可以打开兑奖界面") + "]", mau: "#5ca8ff" },
            ],
          })));
      }),
      a0.append(ao),
      a7.push(d(a0, "0", "ttb-so ttb-xanh ttb-giua", an + 3, 526.5, 11, 22)));
  }),
    m({
      kieu: "nho",
      chu: V("#领取金榛子"),
      x: 628,
      y: 552,
      vao: a0,
      onBam: () => U.claimBtn.click(),
    }));
  function a9() {
    let { points: aj, awards: ak } = U.state;
    ((a5.textContent = aj + "/1500"),
      a6.datGiaTri(aj % 1501, 1500),
      a7.forEach((al, am) => {
        al.textContent = String(ak[am] === void 0 ? 0 : ak[am]);
      }));
    for (let [al, am] of a3) {
      let an = a1() ? a1().def(al) : void 0;
      am.dat(an, an ? { count: 1, quality: 1 } : null);
    }
  }
  return (g(U.win.root, () => U.visible, W, a9), e(U.win.root, a9), W);
}
function ht(I) {
  let L =
    I.replace(/^Thông vàng\s*/i, "")
      .replace(/^\((.*)\)$/, "$1")
      .trim() || I;
  return L.charAt(0).toUpperCase() + L.slice(1);
}
function lt(I, L) {
  let N = new RegExp(
    "(" + L.map(([S]) => S.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")",
    "i",
  );
  return I.split(N)
    .filter(Boolean)
    .map((S) => {
      let U = r("span", "", S),
        V = L.find(([W]) => W.toLowerCase() === S.toLowerCase());
      return (V && (U.style.color = V[1]), U);
    });
}
export { yt as dung };
