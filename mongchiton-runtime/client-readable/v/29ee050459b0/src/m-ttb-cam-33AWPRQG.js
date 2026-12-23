import { a as i, b as j, c as k, d, e as m, f as n, g as o } from "./chunk-LX7VVA3Q.js";
import "./chunk-JXYCFMD2.js";
import "./chunk-6W54ZZM5.js";
import { A as p, C as q, G as r } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { c, d as s } from "./chunk-UVAPVEH3.js";
import "./chunk-2RNPHYRH.js";
import "./chunk-KBIIUWAQ.js";
import "./chunk-VJNV44KA.js";
import "./chunk-ASOPM3FN.js";
import "./chunk-QMGGJAR7.js";
import "./chunk-NR7G7JTR.js";
import "./chunk-TALRHGFH.js";
import "./chunk-PZ2RIQ5K.js";
import "./chunk-SQGTAHHV.js";
import "./chunk-PI46AC43.js";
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
function J(u) {
  let v = {};
  u.bus.emit("equip:m-noi", v);
  let w = (x) => x && x.orange && G(u, x.orange);
  v.ui ? w(v.ui) : u.bus.on("equip:ready", w);
}
function G(w, z) {
  w.addStyle("css/m/ttb.css");
  let A = p({
      tieuDe: c("#装备炼制"),
      x: 64,
      y: 35,
      w: 544,
      h: 677,
      tieuDeW: 300,
      ten: "ttb-cam",
      onDong: () => z.close(),
    }),
    B = A.el;
  i(B, "cam-nen", 93, 139, 504, 492);
  let H = q({
    ds: ["", ""],
    x: 102,
    y: 76,
    buoc: 239,
    vao: B,
    onChon: (a4) => {
      (z.cover.classList.contains("hidden") && z.showTab(a4), a3());
    },
  });
  ((H.nodes[1].style.width = "223px"),
    H.nodes.forEach((a4) => {
      (a4.classList.add("ttb-tab"), a4.style.setProperty("--mk-khe-y", "0px"));
    }));
  let I = k(B, "", 113, 154, 457, 50),
    K = k(B, "", 238, 239, 341, 125),
    M = j(B, "", "ttb-giua ttb-sum", 150, 450, 390, 27),
    Q = r({
      kieu: "nho",
      x: 111,
      y: 235,
      w: 102,
      h: 35,
      khe: { y: 15 },
      vao: B,
      onBam: () => z.onPut(),
    }),
    T = n(B, 132, 285),
    U = j(B, "", "ttb-nhan ttb-giua", 127, 508, 70, 27),
    V = n(B, 132, 535),
    X = j(B, "", "ttb-ngoc", 217, 529.5, 114, 27),
    Z = j(B, "", "ttb-so ttb-giua", 341, 531, 222, 22),
    a0 = j(B, "", "ttb-ngoc", 217, 564.5, 115, 27),
    a1 = j(B, "", "ttb-so ttb-giua", 342, 566, 221, 22),
    a2 = r({ kieu: "to", x: 233, y: 637, vao: B, onBam: () => z.onStart() });
  function a3() {
    let a4 = z.def;
    (H.datChon(z.tab),
      H.datChu(0, c("#橙装打造")),
      H.datChu(1, c("#橙装属性重置")),
      d(I.noi, s(a4.notes()), !0),
      d(K.noi, s(a4.steps())),
      I.capNhat(!0),
      K.capNhat(!0),
      d(M, s(a4.sum()), !0, !1),
      Q.datChu(z.putBtn.textContent));
    let a5 = z.items.store;
    (T.dat(z.equipFace.def, z.equipFace.inst), (U.textContent = z.tab === 0 ? "Tinh luyện" : ""));
    let a6 = a5.countOf(a4.material),
      a7 = a5.def(a4.material);
    V.dat(a7, a7 ? { count: a6, quality: 1 } : null, a6 <= 0);
    let a8 = s(c(a4.cost, ["", a5.nameOf(a4.material), "", 100]))
        .map((ab) => ab.text)
        .join("")
        .split("\x0a"),
      a9 = (ab, ac, ad) => {
        let ae = (ab || "").indexOf(":");
        ((ac.textContent = ae < 0 ? ab || "" : ab.slice(0, ae)),
          (ad.textContent = ae < 0 ? "" : ab.slice(ae + 1).trim()));
      };
    (a9(a8[0], X, Z), a9(a8[1], a0, a1));
    let aa = !z.cover.classList.contains("hidden");
    (a2.datChu(z.startBtn.textContent), a2.datTat(z.startBtn.disabled || aa), Q.datTat(aa));
  }
  (o(z.root, () => z.visible, A, a3), m(z.root, a3));
}
export { J as dung };
