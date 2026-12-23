import { a as e, b as f, c as g, e as h, f as j, g as k } from "./chunk-LX7VVA3Q.js";
import "./chunk-JXYCFMD2.js";
import "./chunk-6W54ZZM5.js";
import { A as m, G as n, O as o, V as p, r, s, w as t } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { d as u } from "./chunk-UVAPVEH3.js";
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
import { f as v } from "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
var Y = "QianchuiBailianPanel#宝剑锋从磨砺出，梅花香自苦寒来";
function M(w) {
  w.bus.on("twitchgift:hammer", (y) => $(w, y));
}
function $(H, J) {
  H.addStyle("css/m/ttb.css");
  let K = J.env.t,
    R = m({
      tieuDe: K("#千锤百炼"),
      x: 53,
      y: 77,
      w: 518,
      h: 592,
      tieuDeW: 300,
      ten: "ttb-chuy",
      onDong: () => J.win.close(),
    }),
    V = J.env.confirm;
  J.env.confirm = (ad, ae) => {
    let af = V(ad, ae);
    return (v(R.el, () => af && af.close()), af);
  };
  let X = R.el;
  e(X, "chuy-nen", 73, 116, 478, 468);
  let Z = f(
    X,
    u(K(Y))
      .map((ad) => ad.text)
      .join(""),
    "ttb-trang ttb-giua ttb-slab",
    83,
    144,
    458,
    75,
  );
  (J.movie.node.classList.add("ttb-bua"),
    s(J.movie.node, { x: 188 - 87.5, y: 361 - 92.5 }),
    X.append(J.movie.node));
  let a0 = j(X, 158, 315),
    a1 = n({
      kieu: "nho",
      x: 124,
      y: 398,
      w: 126,
      h: 40,
      khe: { y: 20 },
      vao: X,
      onBam: () => J.onPut(),
    }),
    a2 = (ad) =>
      String(ad || "")
        .replace(/[:：]\s*$/, "")
        .trim();
  (f(X, K("#选择锻造项"), "ttb-nhan", 301.5, 261, 94, 27),
    f(X, K("#选择锻造锤"), "ttb-nhan", 301.5, 295, 94, 27));
  let a3 = f(X, "", "ttb-cam ttb-giua ttb-nho ttb-cat", 400.5, 261, 100, 27),
    a4 = f(X, "", "ttb-cam ttb-giua ttb-nho ttb-cat", 400.5, 295, 100, 27);
  (e(X, "mui", 502.5, 269.5, 20, 10), e(X, "mui", 502.5, 303.5, 20, 10));
  let a5 = (ad, ae, af, ag) => {
    let ah = s(r("button", "ttb-o-chon"), { x: 400.5, y: ad, w: 130, h: 30 });
    return (
      (ah.type = "button"),
      t(ah, 130, 30, { y: 4 }),
      ah.addEventListener("click", () => {
        if (ae.disabled) return;
        let ai = [...af.querySelectorAll("button")];
        p({
          neo: ah,
          ds: ai.map((aj) => ({ chu: aj.textContent, onBam: () => aj.click() })),
          chon: ai.findIndex((aj) => aj.textContent === ag()),
        });
      }),
      X.append(ah),
      ah
    );
  };
  (a5(259.5, J.opBtn, J.list, () => a3.textContent),
    a5(293.5, J.hammerBtn, J.hammerList, () => a4.textContent));
  let a6 = j(X, 385.5, 339),
    a7 = f(X, "", "ttb-ngoc ttb-giua ttb-cat", 328.5, 404, 174, 27);
  f(X, a2(K("#锻造成功几率：")), "ttb-ngoc", 302.5, 438, 105, 27);
  let a8 = o({ x: 417.5, y: 447, w: 112, h: 8, chu: "phan-tram", vao: X }),
    a9 = g(X, "ttb-vang ttb-giua", 83, 503, 458, 54),
    aa = n({ kieu: "to", chu: "Đúc tạo", x: 103, y: 594, vao: X, onBam: () => J.onForge() }),
    ab = n({ kieu: "to", x: 323, y: 594, vao: X, onBam: () => J.onAuto() });
  function ac() {
    let ad = J.env.items();
    a1.datChu(J.putBtn.textContent);
    let ae = J.equip && J.shown && ad ? ad.store.slots.get(J.equip.slot) : null;
    (a0.dat(ae ? ad.def(ae.id) : void 0, ae),
      (a3.textContent = J.opLabel.textContent),
      (a4.textContent = J.hammerLabel.textContent));
    let af = ad ? ad.def(J.hammer) : void 0,
      ag = ad && J.hammer > 0 ? ad.store.countOf(J.hammer) : 0;
    (a6.dat(af, af ? { count: ag, quality: 1 } : null, ag <= 0),
      (a7.textContent = J.nameText.textContent));
    let ah = J.rate.node.querySelector(".tg-bar-num");
    (a8.datGiaTri(parseInt(ah ? ah.textContent : "0", 10) || 0, 100),
      (a9.noi.textContent = J.help.textContent.replace(/\s+/g, "\x20")),
      a9.capNhat(!0),
      aa.datTat(J.forgeBtn.disabled),
      ab.datChu(J.autoBtn.textContent),
      ab.datTat(J.autoBtn.disabled),
      a1.datTat(!1));
  }
  (k(J.win.root, () => J.visible, R, ac), h(J.win.root, ac));
}
export { M as dung };
