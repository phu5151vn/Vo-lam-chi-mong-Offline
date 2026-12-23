import { c, d } from "./chunk-CLAKDWB6.js";
import "./chunk-JVBNFMXD.js";
import { c as e } from "./chunk-6W54ZZM5.js";
import { D as g, G as h, J as i, K as l, N as m, r as n, s as o } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { a as p } from "./chunk-WGU24QX6.js";
import "./chunk-PPRKYOM2.js";
import { A as q, k as r, s, v as t, w as u, x as y, z } from "./chunk-QOWQA7Q5.js";
import { g as F, h as J } from "./chunk-3OOPEHBK.js";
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
import "./chunk-HROAJWRT.js";
import "./chunk-UHNAHVYH.js";
import "./chunk-KWP3NJEU.js";
import { m as O } from "./chunk-PI46AC43.js";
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
import { x as Q } from "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
var K = {
  [F]: "/art/program526/skin/ui.tse/ui.ico.money.silver.png",
  [J]: "/art/program526/skin/ui.tse/ui.ico.money.lijin.png",
};
function x(R) {
  let V = R.game && R.game.mall;
  if (!V || !V.buyPanel || !V.store) return;
  (R.addStyle("css/m/hanh-ly.css"), R.addStyle("css/m/thu-khoa.css"));
  let { buyPanel: Z, store: a0 } = V,
    { cuaSoHoi: a1, dongHop: a2 } = d(),
    a3 = null,
    a4 = () => {},
    a5 = () => {
      ((a3 = null), (a4 = () => {}), a2());
    },
    a6 = (a7, a8, a9, aa, ab, ac = "") => {
      let ad = o(n("div", "mtk-mua-chu " + ac, a8), { x: a9, y: aa, w: ab, h: 27 });
      return (a7.them(ad), ad);
    };
  ((Z.show = (a7) => {
    a3 = a7;
    let a8 = R.game.flashshop,
      [a9, aa] = (V.win && V.win.visible) || (a8 && a8.isOpen()) ? [299, -12] : [0, 0],
      ab = a1({
        tieuDe: s,
        x: 90 + a9,
        y: 191 + aa,
        w: 454,
        h: 391,
        tieuDeW: 268,
        ten: "mtk-mua",
        onDong: () => {
          ((a3 = null), (a4 = () => {}));
        },
      });
    (c(ab), g({ x: 109 + a9, y: 241 + aa, w: 416, h: 141, vao: ab.el }));
    let ac = e({
      x: 120 + a9,
      y: 252 + aa,
      hinh: a7.iconBig > 0 ? Q("/res/data/ico_big/ico" + Math.floor(a7.iconBig) + ".png") : "",
      nhan: a7.name,
      vao: ab.el,
    });
    (O(ac.el, () => (a3 && a3.itemId > 0 ? { id: a3.itemId } : null)),
      a6(ab, "Tên vật phẩm", 190 + a9, 253.5 + aa, 100),
      i({ x: 290 + a9, y: 252 + aa, w: 224, h: 30, chu: a7.name, vao: ab.el }),
      a6(ab, "Giá vật phẩm", 190 + a9, 293.5 + aa, 100),
      i({ x: 290 + a9, y: 292 + aa, w: 224, h: 30, chu: a7.price, vao: ab.el }),
      a6(ab, "Số lượng mua", 190 + a9, 338 + aa, 100));
    let ad = m({
      x: 290 + a9,
      y: 332 + aa,
      w: 114,
      khe: 10,
      min: 0,
      max: p,
      giaTri: 1,
      vao: ab.el,
      onDoi: () => a4(),
    });
    (a6(ab, "Hiện có", 110 + a9, 402 + aa, 60),
      a6(ab, u[a7.money], 175 + a9, 402 + aa, 100, "mtk-vang"));
    let ae = l({
      x: (a7.money === J ? 275 : 230) + a9,
      y: 400 + aa,
      w: a7.money === J ? 140 : 185,
      h: 30,
      hinh: Q(K[a7.money] || K[F]),
      so: 0,
      vao: ab.el,
    });
    h({
      kieu: "nho",
      chu: t,
      x: 421 + a9,
      y: 395.5 + aa,
      w: 103,
      vao: ab.el,
      onBam: () => {
        (a5(), R.bus.emit("topup:open", {}));
      },
    }).classList.add("mtk-nap");
    let af = a6(ab, "", 110 + a9, 447 + aa, 414, "mtk-giua");
    a6(ab, a7.left >= 0 ? q(a7.left) : "", 110 + a9, 470 + aa, 414, "mtk-giua").classList.toggle(
      "hidden",
      a7.left < 0,
    );
    let ag = h({
      kieu: "to",
      chu: r,
      x: 217 + a9,
      y: 497 + aa,
      w: 200,
      vao: ab.el,
      onBam: () => {
        let ah = ad.giaTri,
          ai = a3;
        (a5(), ai && (ai.buy ? ai.buy(ah) : a0.buy(ai.rowId, ah)));
      },
    });
    ((a4 = () => {
      if (!a3) return;
      let ah = a0.balance(a3.money),
        ai = a3.price * ad.giaTri,
        aj = ai > ah;
      ((ae.el.lastElementChild.textContent = String(ah)),
        (af.textContent = aj ? z(a3.money) : y(a3.money) + ai),
        af.classList.toggle("mtk-do", aj),
        ag.datTat(aj || ad.giaTri < 1));
    }),
      a4(),
      ab.hien());
  }),
    (Z.close = a5),
    Object.defineProperty(Z, "visible", { get: () => a3 !== null, configurable: !0 }),
    Object.defineProperty(Z, "offer", { get: () => a3, configurable: !0 }),
    a0.onChange((a7) => {
      a7 === "wallet" ? a4() : a7 === "reset" && a5();
    }));
}
export { x as dung };
