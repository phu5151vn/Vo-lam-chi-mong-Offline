import { a as d, b as e, e as g, f as h, g as i } from "./chunk-LX7VVA3Q.js";
import "./chunk-JXYCFMD2.js";
import "./chunk-6W54ZZM5.js";
import { A as m, G as n, I as p, r, s, t } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { a as u, h as w } from "./chunk-RDZLXQMG.js";
import { d as x } from "./chunk-UVAPVEH3.js";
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
var W = 6;
function V(y) {
  let B = {};
  y.bus.emit("gems:m-noi", B);
  let D = (F) => F && F.card && _(y, F.card);
  B.ui ? D(B.ui) : y.bus.on("gems:ready", D);
}
var l = (y) =>
  x(y)
    .map((B) => B.text)
    .join("");
function _(y, B) {
  y.addStyle("css/m/ttb.css");
  let D = m({
      tieuDe: u["梦幻属性卡"],
      x: 64,
      y: 35,
      w: 544,
      h: 677,
      tieuDeW: 385,
      ten: "ttb-the",
      onDong: () => B.close(),
    }),
    F = D.el;
  d(F, "the-tab", 189, 67, 295, 50);
  let J = s(r("div", "ttb-t ttb-giua"), { x: 189, y: 78, w: 295, h: 33 });
  (J.append(t(u["附加属性数值梦幻重置"], "the")), F.append(J), d(F, "the-nen", 84, 115, 504, 515));
  let K = n({
      kieu: "nho-vang",
      x: 104.5,
      y: 135,
      w: 113,
      h: 40,
      khe: { y: 20 },
      vao: F,
      onBam: () => B.onPut(),
    }),
    L = h(F, 132, 198);
  e(
    F,
    l(u["FujiaShuxingChongzhiCanvas#梦幻属性卡可以重置紫装附加属性数值到满值"]),
    "ttb-xanh ttb-giua",
    252.5,
    132,
    303,
    27,
  );
  let Q = e(
    F,
    l(u["FujiaShuxingChongzhiCanvas#1：请放入一件紫色装备"]),
    "ttb-trang",
    244,
    164,
    320,
    81,
  );
  Q.style.whiteSpace = "pre-line";
  let R = [];
  for (let a3 = 0; a3 < W; a3++) {
    let a4 = {
      ten: e(F, "", "ttb-tim ttb-giua", 252, 258.5, 117, 27),
      max: e(F, "", "ttb-xanh ttb-giua", 409, 258.5, 82, 27),
      tick: p({
        chu: "",
        x: 531,
        y: 257,
        khe: { y: 5 },
        vao: F,
        onDoi: () => {
          (B.onPick(a3 + 1), a2());
        },
      }),
    };
    (a4.tick.el.classList.add("ttb-tick"),
      a4.tick.el.style.setProperty("--mk-w", "30px"),
      R.push(a4));
  }
  (e(
    F,
    l(u["FujiaShuxingChongzhiCanvas#您所选定的属性"]),
    "ttb-cam ttb-giua ttb-nho",
    154,
    470,
    371,
    27,
  ),
    e(F, "Cần có", "ttb-nhan ttb-giua", 132, 502, 60, 27));
  let U = h(F, 132, 529),
    X = l(u["FujiaShuxingChongzhiCanvas#本次操作消耗材料"])
      .split("\x0a")
      .map((a5) => a5.replace(/[:：]\s*$/, "").trim());
  (e(F, X[0] || "", "ttb-ngoc", 246, 506.5, 150, 27),
    e(F, X[1] || "", "ttb-ngoc", 246, 542.5, 150, 27),
    e(F, X[2] || "", "ttb-ngoc", 246, 578.5, 112, 27));
  let Y = e(F, "", "ttb-xanh ttb-giua", 404, 506.5, 164, 27);
  e(F, "100%", "ttb-xanh ttb-phai", 358, 542.5, 200, 27);
  let Z = e(F, "", "ttb-tim", 363, 578.5, 143, 27),
    a0 = e(F, "", "ttb-cam ttb-giua", 511, 578.5, 56, 27),
    a1 = n({ kieu: "to", x: 233, y: 637, vao: F, onBam: () => B.onStart() });
  function a2() {
    let a5 = B.items.store;
    (K.datChu(B.putBtn.textContent), L.dat(B.equipFace.def, B.equipFace.inst));
    let a6 = B.slot !== 0 ? B.rows : [],
      a7 = a6.length > 5 ? 31 : 37;
    R.forEach((ac, ad) => {
      let ae = a6[ad],
        af = 258.5 + ad * a7;
      for (let ah of [ac.ten, ac.max])
        ((ah.style.top = af + "px"), (ah.style.display = ae ? "" : "none"));
      ac.tick.el.style.top = af - 1.5 + "px";
      let ag = ae && ae.val >= ae.max;
      ((ac.tick.el.style.display = ae && !ag ? "" : "none"),
        ac.tick.datBat(B.pick === ad + 1),
        ae &&
          ((ac.ten.textContent = B.attrName(ae.type) + "\x20+" + ae.val),
          (ac.max.textContent = ag
            ? u["【梦幻满值】"]
            : u["FujiaShuxingChongzhiCanvas#最大可提升至+"] + ae.max),
          ac.max.classList.toggle("ttb-xanh", !ag),
          ac.max.classList.toggle("ttb-cam", ag)));
    });
    let a8 = a5.countOf(w) > 0,
      a9 = a5.def(w);
    (U.dat(a9, a9 ? { count: 1, quality: 1 } : null, !a8),
      (Y.textContent = u["梦幻属性卡1张"]),
      Y.classList.toggle("ttb-xanh", a8),
      Y.classList.toggle("ttb-do", !a8));
    let aa = B.pick > 0 ? a6[B.pick - 1] : void 0;
    ((Z.textContent = aa ? B.attrName(aa.type) + "\x20+" + aa.max : ""),
      (a0.textContent = aa ? u["【梦幻满值】"] : ""));
    let ab = !B.cover.classList.contains("hidden");
    (a1.datChu(B.startBtn.textContent), a1.datTat(B.startBtn.disabled || ab), K.datTat(ab));
  }
  (i(B.root, () => B.visible, D, a2), g(B.root, a2));
}
export { V as dung };
