import { a as c, d as e } from "./chunk-G4B32ENP.js";
import { f as g } from "./chunk-6FNWBOG3.js";
import { a as i } from "./chunk-U2XBSUAT.js";
import { a as j, b as k } from "./chunk-77CHULEZ.js";
import { u as m } from "./chunk-ENOQP7AN.js";
var f = { follow: "cp-tip", near: "cp-tip", bar: "cp-tip cp-tip-bar", button: "cp-tip cp-tip-btn" },
  d = class {
    constructor(n) {
      ((this.root = c("div", "cp-tip hidden")),
        (this.body = c("div", "cp-tip-text")),
        this.root.appendChild(this.body),
        (this.owner = null),
        n.appendChild(this.root));
    }
    get ["visible"]() {
      return !this.root.classList.contains("hidden");
    }
    ["show"](q, u, v, w) {
      (g(this.body, u), (this.root.className = f[q]), i(this.root, () => this.hide()));
      let y = this.root.offsetWidth || 0,
        z = this.root.offsetHeight || 0,
        B = typeof window < "u" && window.innerWidth ? window.innerWidth : 1 / 0,
        C = typeof window < "u" && window.innerHeight ? window.innerHeight : 1 / 0,
        D,
        F;
      (q === "button" && w && typeof w.getBoundingClientRect == "function"
        ? ({ x: D, y: F } = j(w.getBoundingClientRect(), y, z, B, C))
        : q === "bar"
          ? ({ x: D, y: F } = k(v.clientX, v.clientY, y, z, B, C))
          : q === "near"
            ? ((D = v.clientX + 5), (F = v.clientY + 5))
            : ((D = v.clientX + 15), (F = v.clientY + 25)),
        (this.root.style.left = Math.max(0, Math.round(D)) + "px"),
        (this.root.style.top = Math.max(0, Math.round(F)) + "px"),
        m(
          this.root,
          q === "button" && w && typeof w.getBoundingClientRect == "function"
            ? w.getBoundingClientRect()
            : null,
        ));
    }
    ["hide"](n) {
      (!n || this.owner === n) && ((this.owner = null), e(this.root, !0));
    }
    ["attach"](n, q, s) {
      let u = (v) => {
        let w = s();
        if (!w) {
          this.hide(n);
          return;
        }
        ((this.owner = n), this.show(q, w, v || { clientX: 0, clientY: 0 }, n));
      };
      (n.addEventListener("mouseenter", u),
        q !== "button" && n.addEventListener("mousemove", u),
        n.addEventListener("mouseleave", () => this.hide(n)),
        n.addEventListener("click", () => this.hide(n)));
    }
  };
export { d as a };
