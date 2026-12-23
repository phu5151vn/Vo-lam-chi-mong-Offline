import { c as d } from "./chunk-6W54ZZM5.js";
import { A as f, D as g, G as i, W as l, r as m, s as n, y as o } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { s as p, t as q, u as r, v as s, w as t, x as u, y as w } from "./chunk-VHO53SYQ.js";
import "./chunk-6WZAXON5.js";
import { b as x } from "./chunk-UHNAHVYH.js";
import "./chunk-KWP3NJEU.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import "./chunk-QFW2SN56.js";
import "./chunk-ENOQP7AN.js";
import { i as y } from "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import { x as z } from "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
var A = z("/res/data/ico_jpg/icon_"),
  H = 1060,
  M = 660,
  h = 560 / 385,
  B = 56,
  C = class {
    constructor(F, G) {
      ((this.ctl = F), (this.ctx = G));
      let Q = f({
        tieuDe: s.title,
        w: H,
        h: M,
        tieuDeW: 300,
        ten: "mbqyp-win",
        onDong: () => F.closed(),
      });
      this.w = Q;
      let R = Q.el,
        U = Q.x + 30,
        V = Q.y + o + 20,
        W = (a2, a3, a4) => {
          let a5 = m("img", a2);
          return ((a5.draggable = !1), (a5.alt = ""), n(a5, a4), y(a5, u + a3), R.append(a5), a5);
        };
      (W("mbqyp-bg", "bg.png", { x: U, y: V, w: 385 * h, h: 385 * h }),
        (this.cells = t.map(([a2, a3], a4) => {
          let a5 = d({
            x: Math.round(U + (a2 + 17.5 - 10) * h - B / 2),
            y: Math.round(V + (a3 + 17.5 - 2) * h - B / 2),
            co: B,
            vao: R,
            onBam: (a6) => this.tip(a4, a6),
          });
          return (a5.el.classList.add("mbqyp-o"), (a5.el.dataset.o = String(a4)), a5);
        })),
        (this.needle = W("mbqyp-kim", "jiantouno.png", {
          x: U + 174 * h,
          y: V + 91 * h,
          w: 32 * h,
          h: 100 * h,
        })),
        (this.needle.style.transformOrigin = 16 * h + "px " + 100 * h + "px"));
      let X = (a2, a3, a4, a5) => {
        let a6 = m("button", "mbqyp-nut " + a2);
        ((a6.type = "button"),
          a6.setAttribute("aria-label", a4),
          n(a6, { x: U + 141 * h, y: V + 141 * h, w: 100 * h, h: 100 * h }));
        let a7 = m("img");
        ((a7.draggable = !1), (a7.alt = a4));
        let a8 = (a9) => y(a7, u + "btn/" + a3 + "_" + a9 + ".png");
        return (
          a8("up"),
          a6.addEventListener("pointerdown", () => a8("down")),
          a6.addEventListener("pointerup", () => a8("up")),
          a6.addEventListener("pointercancel", () => a8("up")),
          a6.addEventListener("click", () => {
            a6.disabled || a5();
          }),
          a6.append(a7),
          R.append(a6),
          a6
        );
      };
      ((this.quayBtn = x(
        X("mbqyp-quay", "quay", s.quay, () => F.spin(p)),
        r.quay,
      )),
        (this.nhanBtn = x(
          X("mbqyp-nhan hidden", "nhan", s.nhan, () => F.claim()),
          r.quay,
        )));
      let Z = Q.x + 640,
        a0 = H - 640 - 30,
        a1 = (a2, a3) => {
          let a4 = m("div", "mbqyp-t " + a2);
          return (n(a4, a3), R.append(a4), a4);
        };
      (g({ x: Z - 10, y: V - 4, w: a0 + 20, h: 290, vao: R }),
        (this.tinh = a1("", { x: Z, y: V, w: a0, h: 36 })),
        (this.ma = a1("", { x: Z, y: V + 40, w: a0, h: 36 })),
        (this.kq = a1("mbqyp-kq", { x: Z, y: V + 84, w: a0, h: 64 })),
        (this.oKq = d({
          x: Math.round(Z + (a0 - 96) / 2),
          y: V + 156,
          co: 96,
          vao: R,
          onBam: (a2) => this.tip(this.st && this.st.waiting ? this.st.o : -1, a2),
        })),
        this.oKq.el.classList.add("mbqyp-okq"),
        (this.lai = i({
          chu: s.lai,
          kieu: "to",
          x: Z,
          y: V + 300,
          w: a0,
          h: 65,
          vao: R,
          ct: r.lai,
          onBam: () => F.spin(q),
        })),
        this.lai.classList.add("mbqyp-lai"),
        (this.laiTip = a1("mbqyp-tip", { x: Z, y: V + 374, w: a0, h: 200 })),
        (this.laiTip.textContent = s.laiTip(1)),
        (this.st = null));
    }
    get ["visible"]() {
      return this.w.mo;
    }
    ["open"]() {
      this.w.hien();
    }
    ["close"]() {
      this.w.dong();
    }
    ["setNeedle"](F) {
      this.needle.style.transform = "rotate(" + F + "deg)";
    }
    ["def"](F) {
      let G = this.ctx.game && this.ctx.game.items,
        Q = G && F ? G.def(F) : null;
      return (F && G && !Q && G.askDefs && G.askDefs([F]), Q);
    }
    ["tip"](F, G) {
      let Q = this.ctx.game && this.ctx.game.items,
        R = this.st && this.st.mon[F];
      if (!R || !R.ma || !Q || !Q.tooltip || !this.def(R.ma)) return;
      let U = R.ma;
      Q.tooltip.show(U, () => Q.describe(w(U, Q.def(U))), G ? G.clientX : 0, G ? G.clientY : 0, {
        anchor: G && G.currentTarget,
      });
    }
    ["render"](F, G) {
      this.st = F;
      let Q = F.waiting && !G.spinning;
      (F.mon.forEach((U, V) => {
        let W = this.def(U.ma),
          X = this.cells[V];
        X &&
          (X.datDo(
            U.ma
              ? {
                  hinh: W && W.icon > 0 ? "" + A + W.icon + ".jpg" : "",
                  pc: W && W.quality >= 2 ? W.quality : "",
                  khoa: !0,
                  chon: Q && F.o === V,
                  tat: U.own,
                  nhan: W ? W.name : String(U.ma),
                }
              : {},
          ),
          (X.el.dataset.ma = String(U.ma)),
          X.el.classList.toggle("is-own", U.own));
      }),
        this.quayBtn.classList.toggle("hidden", Q),
        this.nhanBtn.classList.toggle("hidden", !Q),
        (this.quayBtn.disabled = G.spinning || G.sent),
        this.quayBtn.classList.toggle("is-off", G.spinning || G.sent),
        (this.nhanBtn.disabled = G.sent),
        this.lai.datTat(!Q || G.sent),
        (this.laiTip.textContent = s.laiTip(F.maPer)),
        (this.tinh.textContent = s.tinh + ":\x20" + F.tinh.n),
        (this.ma.textContent = s.ma + ":\x20" + F.maT.n));
      let R = Q ? this.def(F.ma) : null;
      ((this.kq.textContent = Q
        ? s.nhan + ":\x20" + (R ? R.name : F.ma)
        : G.spinning
          ? "…"
          : s.quayCost(F.tinhPer)),
        this.oKq.datDo(
          Q
            ? {
                hinh: R && R.icon > 0 ? "" + A + R.icon + ".jpg" : "",
                pc: R && R.quality >= 2 ? R.quality : "",
                khoa: !0,
                nhan: R ? R.name : String(F.ma),
              }
            : {},
        ),
        G.spinning || this.setNeedle(F.waiting ? F.o * 30 : 0));
    }
    ["confirm"](F) {
      l({ tieuDe: s.title, chu: s.hoi, dongY: s.dongY, huy: s.huy, nutDongY: "vang" }).then((G) => {
        G && F();
      });
    }
  };
function J(F) {
  (F.addStyle && F.addStyle("css/m/ban-quay-yp.css"),
    F.bus.emit("banquay:yp-view", (G) => new C(G, F)));
}
export { J as dung };
