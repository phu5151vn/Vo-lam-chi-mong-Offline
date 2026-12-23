import { c as e } from "./chunk-6W54ZZM5.js";
import { A as g, D as h, G as i } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { a as j } from "./chunk-SNXVMVMG.js";
import { a as m } from "./chunk-7VKXULTS.js";
import "./chunk-G4B32ENP.js";
import "./chunk-6FNWBOG3.js";
import "./chunk-77CHULEZ.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import { c as n, d } from "./chunk-OHRQIGPL.js";
import "./chunk-QFW2SN56.js";
import "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
function k(q) {
  let w = {};
  q.bus.emit("attr:m-noi", w);
  let y = w.picker;
  if (!y) return;
  (q.addStyle("css/m/kenh.css"), y.root.classList.add("mad-an"));
  let z = g({
    tieuDe: m["请选择头像"],
    w: 520,
    h: 330,
    tieuDeW: 300,
    ten: "mad-anh",
    onDong: () => y.close(),
  });
  h({ x: z.x + 20, y: z.y + 40, w: z.w - 40, h: 220, vao: z.el });
  let A = [],
    B = 0;
  for (let G = 0; G < 10; G++)
    A.push(
      e({
        x: z.x + 40 + (G % 5) * 90,
        y: z.y + 60 + Math.floor(G / 5) * 100,
        co: 80,
        khe: 10,
        vao: z.el,
        onBam: () => y.pick(B * 10 + G),
      }),
    );
  let C = -1,
    D = () => A.forEach((H, I) => H.datDo({ hinh: j(d(C, B * 10 + I)) })),
    E = i({
      chu: "1 / 2",
      kieu: "nho",
      x: z.x + z.w / 2 - 65,
      y: z.y + 272,
      vao: z.el,
      onBam: () => {
        ((B = 1 - B), E.datChu(B + 1 + " / " + n / 10), D());
      },
    }),
    F = () => {
      y.visible && !z.mo
        ? (y.sex !== C && ((C = y.sex), (B = 0), E.datChu("1 / 2"), D()), z.hien())
        : !y.visible && z.mo && z.an();
    };
  (new MutationObserver(F).observe(y.root, { attributes: !0, attributeFilter: ["class"] }), F());
}
export { k as dung };
