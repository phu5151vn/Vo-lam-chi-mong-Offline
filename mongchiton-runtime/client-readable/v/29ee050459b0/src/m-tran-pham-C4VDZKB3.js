import { c as e, d as f } from "./chunk-ARWIQ32L.js";
import "./chunk-6W54ZZM5.js";
import { J as h, W as i, r as j, s as l } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import {
  a as m,
  b as n,
  c as o,
  d as r,
  e as s,
  f as t,
  g as u,
  h as w,
  i as x,
  j as z,
  k as C,
  l as D,
} from "./chunk-DGQ2H26O.js";
import "./chunk-PPRKYOM2.js";
import "./chunk-VN7XARSE.js";
import { k as F, q as G, r as J } from "./chunk-QOWQA7Q5.js";
import "./chunk-3OOPEHBK.js";
import "./chunk-LZPSIOZB.js";
import "./chunk-HK34K3E6.js";
import "./chunk-M7UMLH45.js";
import "./chunk-XJZTMF5B.js";
import "./chunk-VUCO5WI4.js";
import "./chunk-KSZHFDRR.js";
import "./chunk-6KYLOUH7.js";
import "./chunk-6XJ2E2W6.js";
import "./chunk-HROAJWRT.js";
import "./chunk-UHNAHVYH.js";
import "./chunk-KWP3NJEU.js";
import { l as K } from "./chunk-PI46AC43.js";
import "./chunk-77CHULEZ.js";
import "./chunk-NOBUJN2N.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import "./chunk-XED3VBF3.js";
import "./chunk-OHRQIGPL.js";
import "./chunk-R5MHLD4X.js";
import "./chunk-QFW2SN56.js";
import "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
function Q(O) {
  let P = O.game && O.game.flashshop;
  if (!P || !P.frame || typeof P.rows != "function") return;
  (O.addStyle("css/m/hanh-ly.css"), O.addStyle("css/m/nguyen-bao.css"));
  let S = P.frame,
    V = S.onClose,
    { w: W, ds: X } = e({ tieuDe: n, ten: "mtp-tran-pham", onDong: () => S.onClose(), veDong: a0 });
  (W.them(l(j("div", "mnb-ghi", o), { x: 240, y: 587, w: 800, h: 27 })),
    W.them(l(j("div", "mhl-nhan-tien", r.trim()), { x: 109, y: 639.5, w: 200, h: 27 })));
  let Z = h({ x: 314, y: 636.5, w: 120, h: 30, chu: "", vao: W.el });
  function a0(a4, a5, a6) {
    a4.forEach((a7, a8) => {
      let a9 = a7.origin > a7.price,
        aa = a7.left <= 0,
        ab = a7.perRole > 0 && a7.roleLeft <= 0,
        ac = w(a7),
        ad =
          a7.total > 0
            ? [t(a7.total - a7.left, a7.total), G(P.resetMs())]
            : ac
              ? [x(a7.roleLeft, a7.perRole, !0)]
              : [u(a7.saleLeft, a7.saleTotal)];
      (a7.total > 0 && a7.saleTotal > 0 && ad.push(u(a7.saleLeft, a7.saleTotal)),
        a7.perRole > 0 && !ac && ad.push(x(a7.roleLeft, a7.perRole)),
        a6.append(
          f({
            j: a8,
            id: a7.id,
            ten: a7.hours > 0 ? a7.name + "\x20(" + C(a7.hours) + ")" : a7.name,
            iconBig: a7.iconBig,
            tip: () => (a7.item > 0 ? { id: a7.item, hours: a7.hours } : null),
            gioiHan: ad,
            giam: a9,
            goc: a7.origin,
            gia: a7.price,
            tien: a7.money,
            chuMua: aa ? s : ab ? J : F,
            tat: aa || ab,
            vang: a9,
            onMua: () => P.buy(a7),
          }),
        ));
    });
  }
  function a1() {
    let a4 = P.resetMs();
    Z.datChu(D(a4 / 1000));
    let a5 = new Set(
      P.rows()
        .filter((a6) => a6.total > 0)
        .map((a6) => String(a6.id)),
    );
    X.el.querySelectorAll(".mnb-lam-moi").forEach((a6) => {
      let a7 = a6.closest(".mnb-the");
      a7 && a5.has(a7.dataset.row) && (a6.textContent = G(a4));
    });
  }
  let a2 = 0;
  ((S.isOpen = () => W.mo),
    (S.open = () => {
      (W.hien(), clearInterval(a2), (a2 = setInterval(a1, 1000)), a1());
    }));
  let a3 = null;
  ((S.onClose = () => {
    (a3 && (a3.dong(), (a3 = null)), W.an(), clearInterval(a2), (a2 = 0), X.datDs([]), V && V());
  }),
    (P.render = () => {
      if (!W.mo) return;
      let a4 = P.rows(),
        a5 = [];
      for (let a6 = 0; a6 < a4.length; a6 += 3) a5.push(a4.slice(a6, a6 + 3));
      (X.datDs(a5, !0), K(a4.map((a7) => a7.item)), a1());
    }),
    (P.ask = (a4, a5, a6 = n) => {
      if (!(a5 > 0)) return;
      a3 && a3.dong();
      let a7 = i({ tieuDe: a6, chu: z(a4, a5), dongY: m["确定"], huy: m["取消"] });
      ((a3 = a7),
        a7.then((a8) => {
          (a3 === a7 && (a3 = null), a8 && P.send(a4, a5));
        }));
    }));
}
export { Q as dung };
