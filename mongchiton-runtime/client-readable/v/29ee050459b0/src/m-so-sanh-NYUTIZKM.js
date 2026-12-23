import { c as f } from "./chunk-2JZK73XR.js";
import "./chunk-4SVFHYZU.js";
import "./chunk-6W54ZZM5.js";
import { A as g, C as j, D as k, r, s as l } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import "./chunk-4GUBAJLP.js";
import "./chunk-RASGG3N6.js";
import "./chunk-WKYB46DC.js";
import "./chunk-OB2HLUMW.js";
import "./chunk-Q6UOY3MJ.js";
import "./chunk-7ANFNOD6.js";
import "./chunk-4STKYQAT.js";
import "./chunk-FFIQRTQH.js";
import "./chunk-F5NKVFOB.js";
import "./chunk-Y4HCLIUF.js";
import "./chunk-OIG7TE4W.js";
import "./chunk-7VKXULTS.js";
import "./chunk-G4B32ENP.js";
import "./chunk-6FNWBOG3.js";
import "./chunk-NYNBJRZB.js";
import "./chunk-VJNV44KA.js";
import "./chunk-ASOPM3FN.js";
import "./chunk-QMGGJAR7.js";
import "./chunk-NR7G7JTR.js";
import "./chunk-TALRHGFH.js";
import "./chunk-ZSJPWQZ5.js";
import "./chunk-6XJ2E2W6.js";
import "./chunk-HROAJWRT.js";
import "./chunk-UHNAHVYH.js";
import "./chunk-KWP3NJEU.js";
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
import "./chunk-5LYL4IQS.js";
import "./chunk-WOT6VMZA.js";
function b(p) {
  let q = p.game && p.game.compare,
    v = q && q.window;
  if (!v) return;
  (p.addStyle("css/m/so-sanh.css"), v.root.classList.add("mss-an"));
  let w = g({
    tieuDe: "So sánh",
    x: 86,
    y: 51,
    w: 1108,
    h: 625,
    tieuDeW: 385,
    ten: "mss",
    onDong: () => v.close(),
  });
  k({ x: 96, y: 132, w: 1088, h: 534, vao: w.el });
  let x = j({
      ds: ["Lực chiến", "Trang bị"],
      x: 104,
      y: 142,
      kieu: "trai",
      vao: w.el,
      onChon: (A) => v.setTab(A === 1 ? "equip" : "power"),
    }),
    y = l(r("div", "mss-noi"), { x: 300, y: 144, w: 870, h: 516 });
  (v.view.setLayout(""),
    v.view.root.classList.add("cmp--m"),
    y.append(v.view.root),
    w.them(y),
    f(v, "setTab", () => x.datChon(v.view.tab === "equip" ? 1 : 0)));
  function z() {
    v.visible && !w.mo
      ? (x.datChon(v.view.tab === "equip" ? 1 : 0), w.hien())
      : !v.visible && w.mo && w.an();
  }
  (new MutationObserver(z).observe(v.root, { attributes: !0, attributeFilter: ["class"] }),
    f(v, "open", () => {
      (z(), w.hien());
    }),
    z());
}
export { b as dung };
