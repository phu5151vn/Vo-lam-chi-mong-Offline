import "./chunk-6W54ZZM5.js";
import { A as e, r as f } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { a, b as g, c as j } from "./chunk-LNPW7HKV.js";
import "./chunk-KSZHFDRR.js";
import "./chunk-6KYLOUH7.js";
import "./chunk-6XJ2E2W6.js";
import "./chunk-HROAJWRT.js";
import "./chunk-UHNAHVYH.js";
import "./chunk-KWP3NJEU.js";
import "./chunk-PI46AC43.js";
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
function h(k) {
  let { bus: l } = k;
  (k.addStyle("css/cam-nang.css"), k.addStyle("css/m/cam-nang.css"));
  let m = null,
    p = null,
    q = null;
  function u() {
    let v = {};
    if ((l.emit("cam-nang:m-data", v), !v.model))
      throw new Error("cam-nang:m-data: hệ thống Cẩm nang không trả lời (pc-guides.js)");
    ((q = v.xem), (m = e({ tieuDe: j, x: 20, w: a.W, h: a.H, hoaVan: !1, ten: "cnang-m" })));
    let w = f("div", "cnang-m-back");
    ((w.style.cssText = a.back),
      m.cs.prepend(w, f("div", "cnang-m-fr")),
      (p = g(m.cs, a, v.model, {
        xem: (x) => {
          (m.an(), q(x));
        },
      })));
  }
  l.on("cam-nang:open", () => {
    (m || u(), p.draw(), m.hien());
  });
}
export { h as dung };
