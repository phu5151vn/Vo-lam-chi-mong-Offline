import "./chunk-6W54ZZM5.js";
import { A as c, G as d, r as f, s as h, t as i } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { a as j } from "./chunk-GWQED2RM.js";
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
var x = 140,
  y = 371;
function k(m) {
  let q = m.game && m.game.flowerM;
  if (!q) return;
  m.addStyle("css/m/hon-nhan.css");
  let v = c({
      tieuDe: j["赠送鲜花"],
      x: 82,
      y: 219,
      w: 522,
      h: 337,
      tieuDeW: 300,
      ten: "hn-win",
      onDong: () => q.pc.huy(),
    }),
    z = v.el;
  z.append(h(f("div", "hn-i hn-i-th-nen"), { x: 102, y: 262, w: 482, h: 199 }));
  let A = h(f("div", "hn-t hn-giua hn-chu-18"), { x: 193, y: 273.5, w: 80, h: 27 });
  (A.append(i(String(j["LargessFlowerPanel#受赠人"]).replace(/[:：]\s*$/, ""), "the-chon")),
    z.append(A));
  let B = h(f("div", "hn-t hn-ngoc hn-giua hn-cat hn-nhe"), { x: 288, y: 273.5, w: 94, h: 27 });
  (z.append(B),
    z.append(h(f("div", "hn-t hn-vang hn-giua hn-nhieu"), { x: 154, y: 312, w: 377, h: 27 })),
    (z.lastChild.textContent = j["LargessFlowerPanel#0"]));
  let C = d({
      chu: j["LargessFlowerPanel#选择花朵"],
      kieu: "to",
      x: 98,
      y: 471,
      w: 150,
      h: 65,
      vao: z,
      khe: { x: 20 },
      onBam: () => q.pc.pick(),
    }),
    D = d({
      chu: j["LargessFlowerPanel#赠出"],
      kieu: "vang",
      x: 268,
      y: 471,
      w: 150,
      h: 65,
      vao: z,
      khe: { x: 20 },
      onBam: () => q.pc.submit(),
    });
  d({
    chu: j["LargessFlowerPanel#取消"],
    kieu: "to",
    x: 438,
    y: 471,
    w: 150,
    h: 65,
    vao: z,
    khe: { x: 20 },
    onBam: () => q.pc.huy(),
  });
  let E = !1;
  (q.gan({
    mo(F) {
      if (!E) {
        let G = q.pc.box;
        ((G.className = "hn-hoa-box"), h(G, { x: x, y: y, w: 410, h: 60 }), z.append(G), (E = !0));
      }
      ((B.textContent = F), v.hien());
    },
    an: () => v.an(),
    isOpen: () => v.mo,
    ve: (F) => D.datTat(F === 0),
  }),
    D.datTat(!0));
}
export { k as dung };
