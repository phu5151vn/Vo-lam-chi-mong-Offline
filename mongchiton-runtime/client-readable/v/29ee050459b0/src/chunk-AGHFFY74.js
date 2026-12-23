import { c as i } from "./chunk-LN5CHFOF.js";
import { f as j } from "./chunk-4VSFWX55.js";
import { a as k } from "./chunk-WYDR25XF.js";
import { a as o } from "./chunk-4STKYQAT.js";
import { e as q } from "./chunk-OIG7TE4W.js";
import { k as r } from "./chunk-2RNPHYRH.js";
import { a, b as s, c as t } from "./chunk-ASOPM3FN.js";
function d(w, x) {
  let y = document.createElement(w);
  return ((y.className = x), y);
}
var v = class {
  constructor(u, w) {
    ((this.items = u),
      (this.worn = new Map()),
      (this.views = new Map()),
      (this.figure = new o()),
      (this.figureBox = d("div", "rk-figure")),
      this.figureBox.append(this.figure.node),
      (this.equip = d("div", "rk-equip")));
    for (let y of Object.keys(k)) {
      let z = Number(y),
        A = a("rk-eslot");
      ((A.slot = z),
        (A.root.style.left = k[z][0] + "px"),
        (A.root.style.top = k[z][1] + "px"),
        this.bindTip(A),
        this.equip.append(A.root),
        this.views.set(z, A));
    }
    let x = a("rk-eslot rk-jade hidden");
    ((x.slot = i),
      this.bindTip(x),
      this.views.set(i, x),
      (this.jade = x.root),
      (this.setStar = w ? new q(w) : null),
      (this.star = this.setStar ? this.setStar.node : d("div", "rk-star")),
      this.star.classList.add("rk-star"));
  }
  get ["nodes"]() {
    return [this.figureBox, this.equip, this.jade];
  }
  ["bindTip"](u) {
    let w = u.root;
    (w.addEventListener("pointerenter", (x) => {
      let y = this.items(),
        z = this.worn.get(u.slot);
      y &&
        z &&
        y.tooltip.show(
          z.id,
          () => y.describe(this.worn.get(u.slot) || z, "other", this.ownerName || ""),
          x.clientX,
          x.clientY,
          { anchor: w },
        );
    }),
      w.addEventListener("pointermove", (x) => {
        let y = this.items();
        y && y.tooltip.move(x.clientX, x.clientY);
      }),
      w.addEventListener("pointerleave", () => this.hideTip()),
      w.addEventListener("dragstart", (x) => x.preventDefault()));
  }
  ["hideTip"]() {
    this.setStar && this.setStar.hide();
    let u = this.items();
    u && u.tooltip.hide();
  }
  ["clear"]() {
    (this.worn.clear(),
      this.figure.clear(),
      (this.vong = 0),
      this.hideTip(),
      this.setStar && (this.setStar.hide(), this.setStar.set([])),
      this.render());
  }
  ["set"](u) {
    this.worn.clear();
    for (let w of u.items) this.worn.set(w.slot, w);
    return (
      this.setStar && this.setStar.set(u.sets),
      this.render(),
      (this.vong = u.vong || 0),
      this.paintVong(),
      this.figure.set("mid" + u.body, u.look)
    );
  }
  ["paintVong"]() {
    j(this.figure, [this.vong || 0], !1);
  }
  ["render"]() {
    let u = this.items(),
      w = u ? u.store : null;
    for (let [x, y] of this.views) {
      let z = this.worn.get(x) || null,
        A = z && u ? u.def(z.id) : void 0;
      if (x === i) {
        (s(y, A, A ? { count: 1, quality: z.quality, bind: !1 } : null),
          y.root.classList.toggle("hidden", !A),
          (y.root.draggable = !1));
        continue;
      }
      (s(
        y,
        A,
        A ? { count: 1, quality: z.quality, bind: !1, dur: z.dur, durMax: z.durMax } : null,
        { unfit: !!(A && w && !r(A, w.level, w.sex, w.party)) },
      ),
        (y.root.draggable = !1),
        t(y, A ? z : null));
    }
  }
};
export { v as a };
