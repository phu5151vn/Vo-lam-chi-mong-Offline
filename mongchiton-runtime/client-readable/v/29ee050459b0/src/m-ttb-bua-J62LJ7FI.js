import { a as e, b as i, e as j, f as l, g as n } from "./chunk-LX7VVA3Q.js";
import { c as o } from "./chunk-CLAKDWB6.js";
import "./chunk-JVBNFMXD.js";
import "./chunk-JXYCFMD2.js";
import "./chunk-6W54ZZM5.js";
import { A as p, G as q, r, s } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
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
import "./chunk-PZ2RIQ5K.js";
import "./chunk-SQGTAHHV.js";
import "./chunk-4R5XLBLK.js";
import "./chunk-HROAJWRT.js";
import "./chunk-UHNAHVYH.js";
import "./chunk-KWP3NJEU.js";
import "./chunk-PI46AC43.js";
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
import "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
function T(x) {
  let z = {};
  (x.bus.emit("luckycard:m-noi", z),
    z.api ? v(x, z.api) : x.bus.on("luckycard:ready", (A) => v(x, A)));
}
function v(x, z) {
  x.addStyle("css/m/ttb.css");
  let A = z.t,
    E = p({
      tieuDe: A("#属性打造卡"),
      x: 399,
      y: 164,
      w: 450,
      h: 257,
      tieuDeW: 250,
      ten: "ttb-bua",
      onDong: () => z.win.close(),
    }),
    F = E.el;
  ((F.dataset.stack = "modal"), o(E), e(F, "bua-o", 441.5, 201, 134, 128));
  let G = l(F, 478.5, 211, 0),
    H = q({
      kieu: "nho-vang",
      x: 452,
      y: 279,
      w: 113,
      h: 40,
      khe: { y: 8 },
      vao: F,
      onBam: () => z.onPut(),
    }),
    I = i(F, "", "ttb-bua-chu", 587.5, 213.5, 219, 101),
    J = s(r("div", "ttb-ke"), { x: 425, y: 336.5, w: 398, h: 1 });
  (F.append(J), q({ kieu: "to", chu: A("#确定"), x: 524, y: 347, vao: F, onBam: () => z.onOk() }));
  function K() {
    let M = z.items(),
      N = z.equip.slot > 0 && M ? M.store.slots.get(z.equip.slot) : null;
    (G.dat(N ? M.def(z.equip.id) : void 0, N), H.datChu(z.putBtn.textContent));
    let O = z.win.canvas.querySelector(".lk-guide");
    I.textContent = O ? O.textContent : "";
  }
  let L = () => F.classList.toggle("ttb-bua-lui", E.mo && x.ui.classList.contains("it-mode-pick"));
  (new MutationObserver(L).observe(x.ui, { attributes: !0, attributeFilter: ["class"] }),
    n(
      z.win.root,
      () => z.win.visible,
      E,
      () => {
        (K(), L());
      },
    ),
    j(z.win.root, K));
}
export { T as dung };
