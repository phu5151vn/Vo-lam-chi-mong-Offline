import { a as e } from "./chunk-G4B32ENP.js";
import { a as f, e as g } from "./chunk-6FNWBOG3.js";
import { a as h } from "./chunk-6XJ2E2W6.js";
var x = 1,
  R = 2,
  b = 3,
  y = 4,
  E = 5,
  c = { 1: "red", 2: "blue", 3: "purple", 4: "yellow", 5: "green", 6: "orange" },
  u = 16,
  l = class {
    constructor(j, k, m, p = {}) {
      ((this.w = k),
        (this.percent = !!p.percent),
        (this.opts = p),
        (this.cur = 0),
        (this.max = 0),
        (this.root = e("div", "cp-cbar")),
        (this.root.style.width = k + "px"),
        (this.root.style.height = m + "px"),
        (this.fill = e("div", "cp-cbar-fill")),
        (this.num = e("div", "cp-cbar-num", "0/0")),
        (this.num.style.top = (m - u) / 2 - 1 + "px"),
        this.root.appendChild(this.fill),
        this.root.appendChild(this.num),
        (this.type = 0),
        this.setType(j));
    }
    ["setType"](j) {
      j !== this.type &&
        ((this.type = j), (this.fill.className = "cp-cbar-fill cp-cbar-" + (c[j] || "red")));
    }
    ["setValue"](j, k) {
      if (((this.cur = j), (this.max = k), this.percent)) {
        let q = Math.trunc((j / k) * 100);
        this.num.textContent = (Number.isFinite(q) ? q : 0) + "%";
      } else this.num.textContent = h(j) + "/" + h(k);
      let m = !(j <= k && k !== 0) ? this.w : Math.max(0, (j / k) * this.w);
      this.fill.style.width = m + "px";
    }
    ["tipText"]() {
      if (!this.opts.tip) return null;
      let j =
        "<font color='" +
        f.WHITE +
        "\x27>" +
        this.opts.curTip +
        ":" +
        h(this.cur) +
        "    " +
        this.opts.maxTip +
        ":" +
        h(this.max) +
        "</font><br>";
      return g(j + this.opts.tip);
    }
  };
export { x as a, R as b, b as c, y as d, E as e, l as f };
