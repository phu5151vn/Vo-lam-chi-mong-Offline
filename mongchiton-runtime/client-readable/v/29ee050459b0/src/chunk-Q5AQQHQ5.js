import { a as c, b as e, c as f } from "./chunk-TALRHGFH.js";
import { i as g } from "./chunk-ENOQP7AN.js";
var d = class {
  constructor(j, k) {
    ((this.onClose = k.onClose || null),
      (this.visible = !1),
      (this.root = c(
        "div",
        "it-window it-" + (k.skin || "panel") + "\x20" + k.className + " hidden",
      )),
      (this.bar = c("div", "it-head it-skin")),
      (this.titleText = c("span", "it-title-text", k.title)),
      this.bar.appendChild(this.titleText),
      this.bar.appendChild(e("it-close", "Đóng", "", () => this.close())),
      this.root.appendChild(this.bar),
      (this.body = c("div", "it-body it-skin")),
      this.root.appendChild(this.body),
      j.appendChild(this.root),
      this.root.addEventListener("pointerdown", () => this.raise()),
      this.enableDrag());
  }
  ["setTitle"](j) {
    this.titleText.textContent = j;
  }
  ["open"]() {
    (this.visible || ((this.visible = !0), f(this.root, !1)), this.raise());
  }
  ["close"]() {
    this.visible && ((this.visible = !1), f(this.root, !0), this.onClose && this.onClose());
  }
  ["raise"]() {
    g(this.root);
  }
  ["enableDrag"]() {
    let j = !1,
      k = 0,
      m = 0;
    (this.bar.addEventListener("pointerdown", (p) => {
      if (p.button !== 0 || (p.target && p.target.tagName === "BUTTON")) return;
      let q = this.root.getBoundingClientRect();
      ((j = !0),
        (k = p.clientX - q.left),
        (m = p.clientY - q.top),
        this.bar.setPointerCapture(p.pointerId));
    }),
      this.bar.addEventListener("pointermove", (q) => {
        if (!j) return;
        let v = this.root.getBoundingClientRect(),
          w = Math.max(0, window.innerWidth - v.width),
          x = Math.max(0, window.innerHeight - 40),
          y = Math.min(Math.max(q.clientX - k, 0), w),
          z = Math.min(Math.max(q.clientY - m, 0), x);
        ((this.root.style.left = y + "px"),
          (this.root.style.top = z + "px"),
          (this.root.style.right = "auto"));
      }));
    let n = (p) => {
      j && ((j = !1), this.bar.releasePointerCapture(p.pointerId));
    };
    (this.bar.addEventListener("pointerup", n), this.bar.addEventListener("pointercancel", n));
  }
};
export { d as a };
