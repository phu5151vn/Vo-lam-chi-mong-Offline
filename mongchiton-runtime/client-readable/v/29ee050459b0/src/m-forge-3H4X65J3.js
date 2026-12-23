import { c as h } from "./chunk-6W54ZZM5.js";
import { A as i, D as j, G as n, I as o, r, s as q } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { f as s, g as t } from "./chunk-NWZDK2JE.js";
import "./chunk-LGHG2XPR.js";
import { a as v } from "./chunk-NR7G7JTR.js";
import { m as x } from "./chunk-PI46AC43.js";
import { d as z } from "./chunk-77CHULEZ.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import "./chunk-R5MHLD4X.js";
import "./chunk-QFW2SN56.js";
import "./chunk-ENOQP7AN.js";
import { j as B, o as E } from "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
var c = 320,
  m = 70,
  f = 640,
  S = 600;
function W(F) {
  F.addStyle("css/m/thankhi-forge.css");
}
var C = class {
  constructor(F) {
    this.cs = i({ x: c, y: m, w: f, h: S, tieuDe: s.title, ten: "mtkf", onDong: F });
    let G = (K, M, N, P, Q, R) => q(r("div", "mk-abs " + K, M), { x: c + N, y: m + P, w: Q, h: R }),
      H = j({ x: c + 24, y: m + 72, w: f - 48, h: 300 }),
      I = j({ x: c + 24, y: m + 384, w: f - 48, h: 118 }),
      J = G("mtkf-arrow", "", 296, 126);
    (E(J, B.UI, "ui.duanzhao.jiantou").then((K) => J.classList.toggle("has-art", K)),
      (this.cur = h({ x: c + 104, y: m + 112 })),
      (this.next = h({ x: c + 476, y: m + 112 })),
      (this.mat = h({ x: c + 48, y: m + 424 })),
      (this.attr1 = G("mtkf-attr", "", 48, 186, 260, 180)),
      (this.attr2 = G("mtkf-attr", "", 336, 186, 260, 180)),
      (this.desc = G("mtkf-desc", "", 132, 424, 466, 76)),
      (this.go = n({
        ct: "thankhi.cuonghoa",
        chu: s.go,
        kieu: "vang",
        x: c + 220,
        y: m + 516,
        w: 200,
        onBam: () => this.v && this.v.go(),
      })),
      (this.phu = o({
        chu: s.phu,
        x: c + 48,
        y: m + 528,
        onDoi: () => this.v && this.v.togglePhu(),
      })),
      this.phu.el.classList.add("mtkf-phu"),
      z(this.phu.el, [{ text: s.phuTip, tone: "is-yellow" }]),
      this.cs.them(
        H,
        I,
        G("mtkf-green", s.cur, 84, 80, 100),
        G("mtkf-green", s.next, 436, 80, 140),
        J,
        this.cur.el,
        this.next.el,
        this.attr1,
        this.attr2,
        G("mtkf-green", s.mat, 48, 392, 120),
        this.mat.el,
        this.desc,
        this.go,
        this.phu.el,
      ),
      (this.v = null));
  }
  ["isOpen"]() {
    return this.cs.mo;
  }
  ["hide"]() {
    this.cs.an();
  }
  ["show"](F) {
    this.v = F;
    let G = (I, J, K, M) => {
      let N = J.def;
      (I.datDo({ hinh: N && N.icon > 0 ? v(N.icon) : "", nhan: N ? N.name : "", ...K }),
        x(I.el, () => ({ id: J.id, inst: M || void 0 }), F.items));
    };
    (G(this.cur, F.cur, {}, F.inst),
      G(this.next, F.next, {}),
      G(this.mat, F.mat, { so: F.mat.have, tat: F.mat.have === 0 }));
    let H = (I, J, K) => {
      I.textContent = "";
      let M = r("div", "mtkf-head", J);
      ((M.style.color = t.orange), I.append(M, ...K.map((N) => r("div", "mtkf-line", N))));
    };
    (H(this.attr1, s.curAttr, F.curLines),
      H(this.attr2, s.nextAttr, F.nextLines),
      (this.desc.textContent = ""));
    for (let I of F.desc.split("<br>")) {
      let J = r("div", "mtkf-desc-line"),
        K = /<font color='(#[0-9a-f]{6})'>(.*?)<\/font>|([^<]+)/gi;
      for (let M = K.exec(I); M; M = K.exec(I)) {
        let N = r("span", "", M[2] != null ? M[2] : M[3]);
        (M[1] && (N.style.color = M[1]), J.append(N));
      }
      this.desc.append(J);
    }
    (this.phu.el.classList.toggle("hidden", !F.phu),
      this.phu.datBat(F.phuOn),
      q(this.go, { x: c + (F.phu ? 392 : 220), y: m + 516, w: 200 }),
      (this.go.disabled = F.busy),
      this.cs.hien());
  }
};
export { C as MForge, W as dung };
