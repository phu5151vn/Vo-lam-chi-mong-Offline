import { a as c, b as e, d as h, e as i } from "./chunk-6S6PL2M7.js";
import { s as j } from "./chunk-XED3VBF3.js";
var f = 20,
  g = 10,
  m = 33,
  v = class {
    constructor(k, q, w, x) {
      ((this.content = w),
        (this.viewHeight = x.height),
        (this.range = 0),
        (this.offset = 0),
        (this.slipTravel = 0),
        (this.repeat = 0),
        (this.node = e(c("div", "lg-abs lg-scroll hidden", k), x.x, x.y, j.width, x.height)),
        h(c("div", "lg-scroll-track", this.node), j.track.url, j.track.slice));
      let y = (j.width - j.button.w) / 2;
      ((this.up = i(
        { ...j.up, x: y, y: 0, w: j.button.w, h: j.button.h },
        "lg-scroll-up",
        this.node,
        () => {},
      )),
        (this.down = i(
          { ...j.down, x: y, y: x.height - j.button.h, w: j.button.w, h: j.button.h },
          "lg-scroll-down",
          this.node,
          () => {},
        )),
        (this.slip = e(
          c("div", "lg-abs lg-scroll-slip", this.node),
          (j.width - j.slip.w) / 2,
          j.button.h,
          j.slip.w,
          j.slip.h,
        )),
        h(this.slip, j.slip.up, j.slip.slice));
      let z = (B) => (C) => {
          (C.preventDefault && C.preventDefault(),
            this.scrollBy(B * g),
            this.stopRepeat(),
            (this.repeat = setInterval(() => this.scrollBy(B * g), m)));
        },
        A = () => this.stopRepeat();
      (this.up.addEventListener("mousedown", z(-1)), this.down.addEventListener("mousedown", z(1)));
      for (let B of [this.up, this.down])
        (B.addEventListener("mouseup", A), B.addEventListener("mouseleave", A));
      (q.addEventListener("wheel", (C) => {
        this.range > 0 &&
          (C.preventDefault && C.preventDefault(), this.scrollBy(C.deltaY > 0 ? f : -f));
      }),
        this.slip.addEventListener("mouseenter", () => this.paintSlip("over")),
        this.slip.addEventListener("mouseleave", () => this.paintSlip("up")),
        this.slip.addEventListener("mousedown", (C) => this.startDrag(C)));
    }
    ["paintSlip"](k) {
      this.slip.style.borderImageSource = 'url("' + j.slip[k] + "\x22)";
    }
    ["update"](k) {
      let n = this.viewHeight - 2 * j.button.h;
      ((this.range = Math.max(0, k - this.viewHeight)),
        this.node.classList.toggle("hidden", this.range <= 0));
      let o = this.range > 0 ? Math.max(1, (this.viewHeight / k) * (n - j.slip.h)) : j.slip.h;
      ((this.slip.style.height = o + "px"), (this.slipTravel = n - o), this.setOffset(0));
    }
    ["scrollBy"](k) {
      this.setOffset(this.offset + k);
    }
    ["setOffset"](k) {
      ((this.offset = Math.max(0, Math.min(this.range, k))),
        (this.content.style.top = -this.offset + "px"));
      let n = this.range > 0 ? this.offset / this.range : 0;
      this.slip.style.top = j.button.h + this.slipTravel * n + "px";
    }
    ["startDrag"](k) {
      if (this.range <= 0) return;
      (k.preventDefault && k.preventDefault(), this.paintSlip("down"));
      let q = k.clientY || 0,
        r = this.offset,
        w = (y) => {
          let z = (y.clientY || 0) - q;
          this.setOffset(r + (this.slipTravel > 0 ? (z / this.slipTravel) * this.range : 0));
        },
        x = () => {
          (document.removeEventListener("mousemove", w),
            document.removeEventListener("mouseup", x),
            this.paintSlip("up"));
        };
      (document.addEventListener("mousemove", w), document.addEventListener("mouseup", x));
    }
    ["enableDrag"](k) {
      ((this.drag = { id: -1, y: 0, start: 0, moved: !1 }),
        (k.style.touchAction = "none"),
        k.addEventListener("pointerdown", (o) => {
          o.pointerType === "mouse" ||
            this.range <= 0 ||
            (this.drag = { id: o.pointerId, y: o.clientY || 0, start: this.offset, moved: !1 });
        }),
        k.addEventListener("pointermove", (o) => {
          if (o.pointerId !== this.drag.id) return;
          let q = (o.clientY || 0) - this.drag.y;
          (Math.abs(q) > 6 && (this.drag.moved = !0),
            this.drag.moved && this.setOffset(this.drag.start - q));
        }));
      let n = (o) => {
        o.pointerId === this.drag.id &&
          ((this.drag.id = -1), this.drag.moved && (this.drag.until = Date.now() + 300));
      };
      (k.addEventListener("pointerup", n), k.addEventListener("pointercancel", n));
    }
    ["dragged"]() {
      return !!(
        this.drag &&
        ((this.drag.moved && this.drag.id !== -1) ||
          (this.drag.until && Date.now() < this.drag.until))
      );
    }
    ["stopRepeat"]() {
      this.repeat && (clearInterval(this.repeat), (this.repeat = 0));
    }
    ["destroy"]() {
      (this.stopRepeat(), this.node.remove());
    }
  };
export { v as a };
