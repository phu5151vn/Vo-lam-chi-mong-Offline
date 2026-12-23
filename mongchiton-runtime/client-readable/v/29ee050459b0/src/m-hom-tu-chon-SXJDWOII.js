import { c as i } from "./chunk-6W54ZZM5.js";
import { A as j, D as m, E as n, G as o, r as p, s as q } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { a as r, b as s, c as t } from "./chunk-XUSXDECZ.js";
import "./chunk-AKQ5CMMW.js";
import "./chunk-WK56O7VB.js";
import "./chunk-ORHIC2PH.js";
import "./chunk-6FNWBOG3.js";
import { e as v } from "./chunk-SQGTAHHV.js";
import "./chunk-6KYLOUH7.js";
import "./chunk-UHNAHVYH.js";
import "./chunk-KWP3NJEU.js";
import { m as z } from "./chunk-PI46AC43.js";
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
var c = 760,
  $ = 520,
  x = 162,
  I = 216,
  E = 14,
  l = class {
    constructor(A) {
      ((this.env = A), (this.cur = null), (this.picked = -1));
      let B = j({ tieuDe: "Hòm tự chọn", w: c, h: $, tieuDeW: 385, ten: "mhtc", hoaVan: !1 });
      ((this.w = B),
        (this.win = {
          get visible() {
            return B.mo;
          },
          open: () => B.hien(),
          close: () => B.dong(),
        }));
      let D = B.x,
        F = B.y;
      ((this.x0 = D),
        (this.y0 = F),
        (this.hint = q(p("div", "mhtc-hint"), { x: D + 30, y: F + 66, w: c - 60, h: 28 })),
        m({ x: D + 30, y: F + 96, w: c - 60, h: 224, vao: B.el }),
        (this.row = q(p("div", "mhtc-row"), { x: 0, y: 0 })),
        n({ x: D + 30, y: F + 326, w: c - 60, h: 100, kieu: "toi", vao: B.el }),
        (this.ten = q(p("div", "mhtc-ten"), { x: D + 50, y: F + 332, w: c - 100, h: 30 })),
        (this.moTa = q(p("div", "mhtc-mo-ta"), { x: D + 50, y: F + 362, w: c - 100, h: 60 })),
        (this.con = q(p("div", "mhtc-con"), { x: D + 40, y: F + 452, w: 260, h: 40 })),
        (this.btn = o({
          chu: "Nhận",
          kieu: "vang",
          x: D + Math.round((c - 200) / 2),
          y: F + 440,
          vao: B.el,
          onBam: () => this.take(),
        })),
        B.el.append(this.hint, this.row, this.ten, this.moTa, this.con));
      let G = A.items();
      G &&
        G.onChange &&
        G.onChange((J) => {
          B.mo && this.cur && (J === "bag" || J === "desc" || J === "defs") && this.ve();
        });
    }
    get ["visible"]() {
      return this.w.mo;
    }
    ["def"](A) {
      let B = this.env.items();
      return B && B.def ? B.def(A) : null;
    }
    ["ve"]() {
      let A = this.env.items(),
        B = A && A.store,
        D = this.picked >= 0 ? this.cur.items[this.picked] : null;
      (this.the.forEach((G, J) => G.classList.toggle("is-chon", J === this.picked)),
        (this.ten.textContent = D
          ? s(this.def(D.id), D.id) + (D.count > 1 ? "\x20x" + D.count : "")
          : "Chưa chọn món nào"),
        this.ten.classList.toggle("is-trong", !D),
        (this.moTa.textContent = D
          ? t(B && B.desc ? B.desc(D.id) : "", 130)
          : "Chạm vào một thẻ để chọn; giữ ngón trên ô để xem chú giải."));
      let F = B && B.countOf ? B.countOf(this.cur.box) : 0;
      ((this.con.textContent = "Còn " + F + " hòm"), this.btn.datTat(!D));
    }
    ["show"](A) {
      ((this.cur = A), (this.picked = -1));
      let B = this.def(A.box);
      this.w.tieuDe(B ? s(B, A.box) : "Hòm tự chọn");
      let D = A.items.length;
      ((this.hint.textContent =
        "Chọn 1 trong " + D + " món dưới đây rồi bấm Nhận (mỗi hòm nhận 1 món)"),
        this.row.replaceChildren());
      let F = this.env.items(),
        G = this.x0 + Math.round((c - D * x - (D - 1) * E) / 2),
        J = this.y0 + 100;
      ((this.the = A.items.map((K, L) => {
        let M = this.def(K.id);
        F && F.store && F.store.desc && F.store.desc(K.id);
        let O = G + L * (x + E),
          P = q(p("div", "mhtc-the"), { x: O, y: J, w: x, h: I });
        ((P.dataset.vlTap = "1"),
          P.addEventListener("click", () => {
            ((this.picked = L), this.ve());
          }));
        let Q = i({
          x: 51,
          y: 83,
          hinh: M && M.icon > 0 ? "" + v + M.icon + ".jpg" : "",
          so: K.count > 1 ? K.count : "",
          khoa: K.bind,
          nhan: s(M, K.id),
          vao: P,
        });
        return (
          z(Q.el, () => ({ id: K.id, count: K.count, bind: K.bind })),
          P.append(q(p("div", "mhtc-the-ten", s(M, K.id)), { x: 24, y: 166, w: x - 48, h: 32 })),
          this.row.append(P),
          P
        );
      })),
        this.w.hien(),
        this.ve());
    }
    ["take"]() {
      this.cur &&
        this.picked >= 0 &&
        (this.env.take(this.cur.box, this.cur.slot, this.picked), this.w.dong());
    }
  };
function W(A) {
  (A.addStyle("css/m/hom-tu-chon.css"), (r.tao = (B) => new l(B)));
}
export { W as dung };
