import { c as e } from "./chunk-6W54ZZM5.js";
import { A as f, D as g, G as h, r as i, s as l } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { a as n, b as o, c as p } from "./chunk-CVI4ACBE.js";
import { f as q, o as r, p as s } from "./chunk-Q4RYJVDZ.js";
import { a as t, c as w, e as y } from "./chunk-UVAPVEH3.js";
import "./chunk-DJ2JPWI3.js";
import { e as B } from "./chunk-OONJQ7AF.js";
import "./chunk-XMENDNK5.js";
import "./chunk-Q5AQQHQ5.js";
import "./chunk-U2XBSUAT.js";
import { n as C } from "./chunk-2RNPHYRH.js";
import "./chunk-KBIIUWAQ.js";
import "./chunk-VJNV44KA.js";
import "./chunk-ASOPM3FN.js";
import "./chunk-QMGGJAR7.js";
import { a as E } from "./chunk-NR7G7JTR.js";
import "./chunk-TALRHGFH.js";
import "./chunk-4R5XLBLK.js";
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
var x = {
    [t.white]: "#f4ed8a",
    "#ffd700": "#f4ed8a",
    "#87ceeb": "#f4ed8a",
    [t.yellow]: "#ffba2f",
    [t.green]: "#38ff26",
    [t.red]: "#ff3a3a",
  },
  P = /(color=.)(#[0-9a-f]{6})/gi;
function K(F) {
  return F.replace(/<br>(<font[^>]*>) {4}100%/, " <font color='" + x[t.green] + "'>100%")
    .replace(P, (H, I, J) => I + (x[J.toLowerCase()] || J))
    .replace(/ {4}/g, "•\x20");
}
var Z = {
  open: {
    nen: [["khai", 57, 81, 564, 533]],
    intro: [78, 89],
    info: [73, 217],
    nut: 634,
    o: [
      { x: 182.5, y: 512, chon: !0 },
      { x: 450.5, y: 512 },
    ],
    ten: [
      { x: 151.5, y: 480, w: 122 },
      { x: 410.5, y: 480, w: 140 },
    ],
  },
  spirit: {
    nen: [["linh", 57, 81, 564, 534]],
    intro: [78, 89],
    info: [74, 228],
    nut: 635,
    o: [{ x: 316, y: 513, chon: !0 }],
    ten: [{ x: 285, y: 481, w: 122 }],
  },
  wash: {
    nen: [
      ["tren", 57, 81, 563, 117],
      ["tay", 54, 157, 567, 296],
      ["duoi", 57, 464, 563, 151],
    ],
    intro: [67, 91],
    info: [68, 222],
    nut: 635,
    o: [{ x: 309, y: 515, chon: !0 }],
    ten: [{ x: 253, y: 483, w: 172 }],
  },
  expand: {
    nen: [
      ["tren", 57, 81, 563, 117],
      ["mo", 54, 157, 567, 296],
      ["duoi", 57, 464, 563, 151],
    ],
    intro: [67, 91],
    info: [68, 222],
    nut: 635,
    o: [{ x: 309, y: 515, chon: !0 }],
    ten: [{ x: 253, y: 483, w: 172 }],
  },
};
function rn(O) {
  let X = O.game && O.game.items,
    a0 = {};
  O.bus.emit("equip:m-noi", a0);
  let a1 = a0.store;
  if (!X || !a1) return;
  (O.addStyle("css/m/hanh-ly.css"), O.addStyle("css/m/than-binh.css"));
  let a2 = X.store,
    a3 = (ai, aj) =>
      X.tooltip.show(
        ai.id,
        () =>
          C(ai, null, {
            level: a2.level,
            sex: a2.sex,
            party: a2.party,
            desc: a2.desc(ai.id),
            where: "bag",
            nameOf: (ak) => a2.nameOf(ak),
            iconOf: (ak) => a2.iconOf(ak),
          }),
        0,
        0,
        { anchor: aj },
      );
  function a4(ai, aj) {
    let ak,
      al = e({
        ...ai,
        co: 60,
        vao: aj,
        onBam: () => ak && a3(ak, al.el),
        onGiu: () => ak && a3(ak, al.el),
      });
    return (
      (al.dat = (am, an, ao, ap = "") => {
        ((ak = am),
          al.datDo({
            hinh: am ? E(am.icon) : "",
            so: an > 1 ? an : "",
            pc: ap,
            chon: ai.chon,
            tat: !!am && ao,
            nhan: am ? am.name : "",
          }));
      }),
      al
    );
  }
  let a5 = (ai, aj, ak, al, am, an) => l(i("div", an, ai), { x: aj, y: ak, w: al, h: am }),
    a6 = null,
    a7 = {},
    a8 = "",
    a9 = 0;
  function aa() {
    a6 = f({
      tieuDe: "",
      x: 37,
      y: 35,
      w: 603,
      h: 677,
      tieuDeW: 300,
      ten: "mthb",
      onDong: () => ab(),
    });
    for (let ai of Object.keys(p)) {
      let aj = Z[ai],
        ak = i("div", "mk-abs mthb-bang hidden");
      for (let [ap, aq, ar, as, at] of aj.nen)
        ak.append(l(i("div", "mthb-nen mthb-nen-" + ap), { x: aq, y: ar, w: as, h: at }));
      let al = a5("", aj.intro[0], aj.intro[1], 529, 100, "mthb-chu");
      y(
        al,
        K(o(p[ai].intro)).replace(P, (au, av) => av + x[t.white]),
      );
      let am = a5("", aj.info[0], aj.info[1], 529, 225, "mthb-chu"),
        an = aj.o.map((au, av) => ({
          ten: a5("", aj.ten[av].x, aj.ten[av].y, aj.ten[av].w, 27, "mhl-nhan-tien"),
          o: a4(au, ak),
        })),
        ao = h({
          kieu: "to",
          chu: w(p[ai].start),
          x: 239,
          y: aj.nut,
          w: 200,
          vao: ak,
          onBam: () => a1.shenbingStart(p[ai].op, a9),
        });
      (ak.append(al, am, ...an.map((au) => au.ten)),
        a6.them(ak),
        (a7[ai] = { el: ak, loi: al, thongTin: am, mats: an, nut: ao }));
    }
  }
  function ab() {
    ((a9 = 0), X.tooltip.hide());
  }
  function ac(ai, aj) {
    a6 || aa();
    let ak = p[ai];
    ((a8 = ai), (a9 = aj.slot), a6.tieuDe(w(ak.title)));
    for (let [an, ao] of Object.entries(a7)) ao.el.classList.toggle("hidden", an !== ai);
    if ((a6.hien(), ai === "expand" && !s.includes(aj.itemId))) return;
    let al = a7[ai],
      am = [];
    (al.mats.forEach((ap, aq) => {
      let ar = aj.mats[aq],
        as = ar ? a2.def(ar.id) : void 0,
        at = ar ? a2.countOf(ar.id) : 0;
      if (((ap.ten.textContent = as ? as.name : ""), ap.o.dat(as, at, at <= 0), ar)) {
        let au =
          (aq === 0 ? "    " : "") +
          ak.cost(as ? as.name : "", ar.count) +
          (aq < al.mats.length - 1 ? ak.joiner : "");
        am.push(n(at >= ar.count ? t.green : t.red, au));
      }
    }),
      y(al.thongTin, K(ak.body(am.join("")))));
  }
  let ad = null,
    ae = 0;
  function af() {
    ((ad = f({
      tieuDe: w("#史诗开封"),
      x: 10,
      y: 168,
      w: 630,
      h: 394,
      tieuDeW: 385,
      ten: "mthb",
      onDong: () => {
        ((ae = 0), X.tooltip.hide());
      },
    })),
      g({ x: 30, y: 210, w: 590, h: 331, vao: ad.el }));
    let ai = l(i("div", "mthb-nen mthb-nen-bg9"), { x: 40, y: 220, w: 570, h: 152 });
    (ad.them(ai),
      (ad.nhan = [
        a5(w("#当前装备"), 138.5, 238, 122, 27, "mhl-nhan-tien"),
        a5(w("#开封材料"), 397.5, 238, 140, 27, "mhl-nhan-tien"),
      ]),
      ad.them(...ad.nhan),
      (ad.o = [a4({ x: 169.5, y: 270 }, ad.el), a4({ x: 437.5, y: 270 }, ad.el)]),
      (ad.attr = a5("", 44, 380, 566, 25, "mthb-chu")),
      (ad.desc = a5("", 44, 405, 566, 50, "mthb-chu")),
      ad.them(ad.attr, ad.desc),
      h({
        kieu: "to",
        chu: w("#开封"),
        x: 125,
        y: 466,
        w: 200,
        vao: ad.el,
        onBam: () => a1.shenbingStart(q.Legend, ae),
      }),
      h({
        kieu: "to",
        chu: B("#取消"),
        x: 335,
        y: 466,
        w: 200,
        vao: ad.el,
        onBam: () => ad.dong(),
      }));
  }
  function ag(ai) {
    (ad || af(), (ae = ai.slot), ad.hien());
    let aj = a2.slots.get(ai.slot),
      ak = aj ? a2.def(aj.id) : void 0;
    ad.o[0].dat(ak, 1, !1, aj && aj.quality >= 2 ? aj.quality : "");
    let al = ai.mats[0],
      am = al ? a2.def(al.id) : void 0,
      an = al ? a2.countOf(al.id) : 0;
    if ((ad.o[1].dat(am, an, !!al && an < al.count), al && al.id === r)) {
      let ao = ai.kind === 1 ? w("#攻击") : "";
      (y(
        ad.attr,
        n(x[t.white], w("#开封后增加属性") + ":\x20") +
          n(x[t.yellow], ao) +
          n(x[t.green], "+" + ai.value),
      ),
        y(
          ad.desc,
          n(
            x[t.green],
            w("#上古神兵都将可以进行开封，开封后进阶为史诗神兵，从而施放神兵内强大的能量。"),
          ),
        ));
    } else (y(ad.attr, ""), y(ad.desc, ""));
  }
  let ah = (ai) => Object.keys(p).find((aj) => p[aj].op === ai);
  a1.onChange((ai, aj) => {
    ai === "reset"
      ? (a6 && a6.dong(), ad && ad.dong())
      : ai === "shenbingInfo"
        ? aj.op === q.Legend
          ? ag(aj)
          : ah(aj.op) && ac(ah(aj.op), aj)
        : ai === "shenbingResult" &&
          (aj.op === q.Legend
            ? ad && ad.dong()
            : a6 && ah(aj.op) === a8 && (aj.status === 1 ? a6.dong() : (a9 = aj.slot)));
  });
}
export { rn as dung };
