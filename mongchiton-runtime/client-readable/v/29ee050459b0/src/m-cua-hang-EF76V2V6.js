import { b as d, c as e, d as f } from "./chunk-CLAKDWB6.js";
import "./chunk-JVBNFMXD.js";
import { c as g, f as h } from "./chunk-6W54ZZM5.js";
import { A as i, C as l, D as m, G as n, N as o, r, s as p, w as s } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { a as t, b, c as v } from "./chunk-FW6LZYJ2.js";
import "./chunk-HESLJQPC.js";
import "./chunk-7OQ5SQ62.js";
import "./chunk-DJ2JPWI3.js";
import "./chunk-VCEALJVB.js";
import "./chunk-MCIXRWYT.js";
import "./chunk-IERPFVGK.js";
import "./chunk-OONJQ7AF.js";
import "./chunk-XMENDNK5.js";
import "./chunk-Q5AQQHQ5.js";
import "./chunk-Y43BGIS7.js";
import "./chunk-U2XBSUAT.js";
import { a as w, c as A, n as B } from "./chunk-2RNPHYRH.js";
import "./chunk-KBIIUWAQ.js";
import "./chunk-NYNBJRZB.js";
import "./chunk-VJNV44KA.js";
import "./chunk-ASOPM3FN.js";
import "./chunk-QMGGJAR7.js";
import { a as E } from "./chunk-NR7G7JTR.js";
import "./chunk-TALRHGFH.js";
import "./chunk-4R5XLBLK.js";
import "./chunk-HROAJWRT.js";
import "./chunk-UHNAHVYH.js";
import "./chunk-KWP3NJEU.js";
import { m as G } from "./chunk-PI46AC43.js";
import "./chunk-77CHULEZ.js";
import "./chunk-NOBUJN2N.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import "./chunk-QFW2SN56.js";
import "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import { x as H } from "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
var uo = H("/art/program526/skin/ui.tse/ui.ico.money.copper.png"),
  $ = 267,
  z = 70,
  lo = [0, 277],
  po = 70,
  J = 10,
  V = (L) => {
    let O = Math.floor(L),
      S = String(O).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return L > O ? S + ",5" : S;
  };
function wo(O) {
  let S = O.game && O.game.items,
    T = S && S.shop;
  if (!S || !T || !S.prompt) return;
  (O.addStyle("css/m/hanh-ly.css"),
    O.addStyle("css/m/thu-khoa.css"),
    O.addStyle("css/m/cua-hang.css"));
  let a0 = S.store,
    a1 = S.prompt,
    { cuaSoHoi: a2, dongHop: a3 } = f(),
    a4 = i({
      tieuDe: "Giao dịch",
      x: 12,
      y: 29,
      w: 628,
      h: 679,
      tieuDeW: 300,
      ten: "mch-cua-hang",
      onDong: () => T.close(),
    }),
    a5 = null,
    a6 = "";
  m({ x: 32, y: 111, w: 588, h: 517, vao: a4.el });
  let a7 = h({
      x: 42,
      y: 121,
      w: 573,
      h: 497,
      dongCao: po,
      khe: J,
      kieu: "tron",
      vao: a4.el,
      veDong: (al, am, an) => al.forEach((ap, aq) => an.append(ac(ap, aq))),
    }),
    a8 = n({ kieu: "nho", chu: "Bán", x: 66, y: 648, w: 150, vao: a4.el, onBam: () => aa("sell") }),
    a9 = n({
      kieu: "nho-vang",
      chu: "Mua",
      x: 256,
      y: 648,
      w: 150,
      vao: a4.el,
      onBam: () => aa("buy"),
    });
  n({
    kieu: "nho",
    chu: "Sửa đồ",
    x: 446,
    y: 648,
    w: 150,
    vao: a4.el,
    onBam: () => T.ui.repair && T.ui.repair(),
  });
  function aa(al) {
    let am = O.ui.classList.contains("it-mode-" + al);
    (T.ui.setMode(am ? "" : al), ab());
  }
  function ab() {
    (a9.classList.toggle("is-an", O.ui.classList.contains("it-mode-buy")),
      a8.classList.toggle("is-an", O.ui.classList.contains("it-mode-sell")));
  }
  typeof MutationObserver == "function" &&
    new MutationObserver(ab).observe(O.ui, { attributes: !0, attributeFilter: ["class"] });
  function ac(al, am) {
    let an = a0.def(al.id),
      ap = p(r("div", "mch-o"), { x: lo[am], y: 0, w: $, h: z });
    ((ap.dataset.vlTap = "1"), s(ap, $, z, { x: 0, y: J }));
    let aq = !!an && T.actions.unfit(an);
    (g({
      x: 5,
      y: 5,
      hinh: an ? E(an.icon) : "",
      nhan: an ? an.name : "",
      vao: ap,
    }).el.classList.toggle("mhl-unfit", aq),
      ap.append(
        p(r("div", "mch-ten", an ? an.name : ""), { x: 85, y: 5, w: 177, h: 27 }),
        p(r("div", "mhl-nhan-tien", "Đồng"), { x: 85, y: 36.5, w: 45, h: 27 }),
      ));
    let ar = p(r("span", "mch-xu"), { x: 135, y: 43, w: 20, h: 14 });
    return (
      (ar.style.backgroundImage = 'url("' + uo + "\x22)"),
      ap.append(ar, p(r("div", "mch-gia", String(al.price)), { x: 160, y: 39, w: 100, h: 22 })),
      ap.addEventListener("click", () => ad(al)),
      ap.addEventListener("contextmenu", (as) => {
        (as.preventDefault(), ae(al, ap));
      }),
      ap
    );
  }
  function ad(al) {
    (S.tooltip.hide(),
      T.buy(al),
      a0.bus && typeof a0.bus.emit == "function" && a0.bus.emit("shop:item", { id: al.id }));
  }
  function ae(al, am) {
    let an = {
      slot: a0.shop ? a0.shop.items.indexOf(al) : -1,
      id: al.id,
      count: 1,
      quality: 1,
      dur: 0,
      innate: 0,
      stars: [],
      opts: [],
      typeTip: 0,
    };
    S.tooltip.show(
      al.id,
      () => {
        let ap = a0.def(al.id);
        return !ap || !a0.shop
          ? null
          : B(ap, an, {
              level: a0.level,
              sex: a0.sex,
              party: a0.party,
              desc: a0.desc(al.id),
              where: "bag",
            });
      },
      0,
      0,
      {
        anchor: am,
        actions: [{ label: "Mua", action: () => T.buy(al) }],
        compare: S.compareFor ? S.compareFor(an) : null,
      },
    );
  }
  function af() {
    let al = a0.shop,
      am = al
        ? al.shopType === t
          ? b.map((aq) => A[aq])
          : v[al.shopType]
            ? [v[al.shopType]]
            : []
        : [],
      an = al && al.shopType === t ? Math.max(0, b.indexOf(T.party)) : 0,
      ap = am.join("|");
    (ap !== a6 &&
      ((a6 = ap),
      a5 && a5.nodes.forEach((aq) => aq.remove()),
      (a5 = l({
        ds: am,
        x: 32,
        y: 61,
        buoc: 147.3,
        vao: a4.el,
        chon: an,
        onChon: (aq) => {
          a0.shop && a0.shop.shopType === t && ((T.party = b[aq]), T.render(), a7.vs.setOffset(0));
        },
      })),
      a5.nodes.forEach((aq) => {
        aq.style.width = "146.3px";
      })),
      a5 && a5.datChon(an));
  }
  function ag() {
    if (!a4.mo) return;
    af();
    let al = T.buildList(),
      am = [];
    for (let an = 0; an < al.length; an += 2) am.push(al.slice(an, an + 2));
    a7.datDs(am, !0);
  }
  T.open = () => {
    ((T.visible = !0), a4.hien(), a7.vs.setOffset(0));
  };
  let ah = T.afterClose.bind(T);
  T.afterClose = () => {
    (a4.an(), a3(), ah());
  };
  let ai = T.render.bind(T);
  ((T.render = () => {
    (ai(), ag());
  }),
    a0.onChange((al) => {
      al === "shop" && !a0.shop && a3();
    }));
  let aj = a1.hide.bind(a1);
  a1.hide = () => {
    (a3(), aj());
  };
  let ak = a1.trade.bind(a1);
  ((a1.trade = (al) => {
    if (!al || !al.def) {
      ak(al);
      return;
    }
    let am = a2({ tieuDe: al.title, x: 409, y: 226, w: 444, h: 320, tieuDeW: 268, ten: "mch-hop" });
    (e(am), am.them(p(r("div", "mch-hop-nen"), { x: 439, y: 280, w: 394, h: 151 })));
    let an = g({ x: 439, y: 312, hinh: E(al.def.icon), nhan: al.name, vao: am.el });
    G(an.el, () => ({ id: al.def.id }));
    let ap = d(am, al.name, "mhl-trai mch-hop-ten", 449, 280, 374, 27);
    ap.style.color = al.color && al.color !== w[1] ? al.color : "";
    for (let [ax, ay] of [
      ["Giá", 313.5],
      ["Tổng", 353.5],
      ["Số lượng", 398],
    ])
      am.them(p(r("div", "mch-hop-nhan", ax), { x: 509, y: ay, w: 70, h: 27 }));
    let aq = (az) => {
        let aA = p(r("div", "mch-hop-so"), { x: 589, y: az, w: 233, h: 22 });
        return (am.them(aA), aA);
      },
      ar = (az, aA, aB) => {
        if (((az.textContent = V(aA)), aB > 0)) {
          let aC = r("span", "mch-hop-thue", " + " + V(aB));
          az.append(aC);
        }
      },
      as = aq(316),
      at = aq(356);
    ar(as, al.price, al.tax ? al.tax(1) : 0);
    let au = Math.max(1, Math.floor(al.max)),
      av = (az) => ar(at, al.total(az), al.tax ? al.tax(az) : 0),
      aw = o({
        x: 579,
        y: 392,
        w: 132,
        khe: 10,
        min: 1,
        max: au,
        giaTri: Math.min(au, Math.max(1, Math.floor(al.value || 1))),
        vao: am.el,
        onDoi: av,
      });
    (s(aw.el.children[1], 132, 39, { x: 10, y: 40 }),
      av(aw.giaTri),
      n({
        kieu: "to",
        chu: "Đồng ý",
        x: 425,
        y: 461,
        w: 200,
        vao: am.el,
        onBam: () => {
          let az = aw.giaTri;
          (a3(), al.onOk(az));
        },
      }),
      n({ kieu: "to", chu: "Hủy", x: 635, y: 461, w: 200, vao: am.el, onBam: () => a3() }),
      am.hien());
  }),
    a0.onChange((al) => {
      (al === "defs" || al === "self") && ag();
    }));
}
export { wo as dung };
