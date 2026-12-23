import "./chunk-6W54ZZM5.js";
import { A as e, G as j, r as k, s as m } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { a as n, b as q, c as t, d as u, e as v, f as x, g as z } from "./chunk-VSM42VNX.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import { e as A } from "./chunk-6PMLH5F2.js";
import "./chunk-R5MHLD4X.js";
import "./chunk-QFW2SN56.js";
import "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import { A as B } from "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
function S(C) {
  C.addStyle("css/m/nap.css");
  let D = null;
  function E() {
    let F = e({ tieuDe: n, x: 210, y: 110, w: 860, h: 500, tieuDeW: 202 });
    return (
      F.el.classList.add("nap-m"),
      x.forEach((G, H) => {
        let I = 245 + H * 420,
          J = m(k("div", "mk-abs nap-m-the"), { x: I, y: 190, w: 370, h: 300 }),
          K = k("img", "nap-m-ico");
        ((K.src = B("img/brand/nap-the.webp")),
          (K.alt = ""),
          J.append(K, k("b", "nap-m-ten", G.name), k("span", "nap-m-host", G.host)),
          F.el.append(J),
          j({
            kieu: "nho-vang",
            chu: t,
            x: I + 20,
            y: 435,
            w: 150,
            vao: F.el,
            onBam: () => z(G.url),
          }));
        let L = j({
          kieu: "nho",
          chu: u,
          x: I + 190,
          y: 435,
          w: 160,
          vao: F.el,
          onBam: () => A(window, document, G.url, () => L.datChu(v), F.el),
        });
      }),
      F.el.append(m(k("p", "mk-abs nap-m-note", q), { x: 210, y: 506, w: 860, h: 40 })),
      F
    );
  }
  C.bus.on("nap:m", (F) => {
    ((D = D || E()), F.toggle && D.mo ? D.dong() : D.hien(), (F.done = !0));
  });
}
export { S as dung };
