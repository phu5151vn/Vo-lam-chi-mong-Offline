import { c as d, d as e, f, g as h } from "./chunk-7TBP35M4.js";
import { a as i } from "./chunk-CFPO2GHV.js";
import { b as j } from "./chunk-XMENDNK5.js";
import { g as l } from "./chunk-PI46AC43.js";
import { v as m } from "./chunk-ENOQP7AN.js";
var S = ["#ffffff", "#ffffff", "#1e90ff", "#00ff00", "#9933fa", "#ff9912", "#ff9912"],
  y = 10,
  I = 5,
  L = 1,
  M = 2,
  x = class {
    constructor(p, q) {
      ((this.root = p), (this.env = q), (this.node = null), (this.onDrop = null));
    }
    get ["isOpen"]() {
      return this.node !== null;
    }
    ["close"]() {
      this.node && (this.hideTip(), this.node.remove(), (this.node = null), (this.onDrop = null));
    }
    ["mount"](p) {
      (this.close(),
        (this.node = p),
        this.root.appendChild(p),
        m(p.classList.contains("lt-pop-mask") ? p.firstElementChild : p));
    }
    ["tip"](q, s, v, z) {
      let A = f("div", "lt-pop-mask"),
        B = f("div", "lt-tip"),
        C = f("div", "lt-tip-text", i["CycTaskTipPopWindow#0"]),
        D = f("div", "lt-tip-warn", s ? "" : i["CycTaskTipPopWindow#" + (q === L ? 1 : 2)]),
        F = (H) => () => {
          (this.close(), H());
        },
        G = s
          ? h("lt-btn2 lt-tip-ok", i["确定"], F(v))
          : h("lt-btn2 lt-tip-shop", i["商城购买"], F(z));
      (B.append(
        C,
        D,
        G,
        h("lt-btn2 lt-tip-cancel", i["取消"], () => this.close()),
      ),
        A.append(B),
        this.mount(A));
    }
    ["frame"](q, r, s) {
      let u = f("div", "lt-submit " + q),
        v = f("div", "lt-submit-head");
      v.append(f("div", "lt-submit-title", r), h("lt-submit-close", "", s));
      let z = f("div", "lt-submit-body");
      return (u.append(v, z), { box: u, body: z });
    }
    ["submitItem"](q, s) {
      let v = () => this.close(),
        { box: z, body: A } = this.frame("lt-submit-item", i["SubmitItemPopWinodw#任务品提交"], v),
        B = h("lt-btn2 lt-submit-ok", i["提交"], () => {
          let H = C;
          (this.close(), H > 0 && s(H));
        }),
        C = 0,
        D = f("div", "lt-submit-grid"),
        F = [],
        G = (H) => {
          ((C = q[H].slot),
            F.forEach((J, K) => J.classList.toggle("is-select", K === H)),
            (B.disabled = !1));
        };
      (q.slice(0, y).forEach((H, J) => {
        let K = f("div", "lt-prize lt-submit-face");
        ((K.style.left = (J % I) * 38 + "px"),
          (K.style.top = Math.floor(J / I) * 38 + "px"),
          (K.dataset.slot = String(H.slot)));
        let N = f("div", "lt-prize-icon");
        (H.icon > 0 && e(N, "" + d + H.icon + ".jpg", "lt-prize-img", H.name),
          K.append(N, f("span", "lt-prize-count", H.count > 1 ? String(H.count) : "")),
          K.addEventListener("click", () => G(J)),
          l(K),
          K.addEventListener("pointerenter", (O) => this.showTip(H, O, K)),
          K.addEventListener("pointermove", (O) => this.moveTip(O)),
          K.addEventListener("pointerleave", () => this.hideTip()),
          F.push(K),
          D.append(K));
      }),
        (B.disabled = !0),
        A.append(
          f("div", "lt-submit-bg"),
          f("div", "lt-submit-note lt-red", i["SubmitItemPopWinodw#0"]),
          D,
          B,
          h("lt-btn2 lt-submit-cancel", i["取消"], v),
        ),
        F.length > 0 && G(0),
        this.mount(z));
    }
    ["submitRide"](q, v, z) {
      let A = () => this.close(),
        { box: B, body: C } = this.frame(
          "lt-submit-ride",
          i["SubmitRidePopWindow#任务坐骑提交"],
          A,
        ),
        D = 0,
        F = h("lt-btn2 lt-submit-ok", i["提交"], () => {
          let N = D;
          (this.close(), N > 0 && v(N));
        }),
        G = h("lt-btn2 lt-submit-info", i["查看"], () => {
          D > 0 && z(D);
        }),
        H = f("div", "lt-ride-list"),
        J = [],
        K = (N) => {
          ((D = q[N].id),
            J.forEach((O, P) => O.classList.toggle("is-select", P === N)),
            (F.disabled = !1),
            (G.disabled = !1));
        };
      (q.forEach((N, O) => {
        let P = f("div", "lt-ride-row");
        ((P.dataset.mount = String(N.id)),
          (P.style.color = S[N.quality] || S[0]),
          P.append(
            j(f("span", "lt-ride-name"), N.name, { w: 99, h: 20, top: -3 }),
            f("span", "lt-ride-level", N.grade + i["级"]),
          ),
          P.addEventListener("click", () => K(O)),
          J.push(P),
          H.append(P));
      }),
        (F.disabled = !0),
        (G.disabled = !0),
        C.append(
          f("div", "lt-submit-bg"),
          f("div", "lt-submit-note lt-orange", i["SubmitRidePopWindow#0"]),
          H,
          F,
          G,
          h("lt-btn2 lt-submit-cancel", i["取消"], A),
        ),
        J.length > 0 && K(0),
        this.mount(B));
    }
    ["showTip"](q, r, s = null) {
      let u = this.env.items();
      !u ||
        !u.tooltip ||
        typeof u.describeSlot != "function" ||
        u.tooltip.show(q.id, () => u.describeSlot(q.slot), r.clientX, r.clientY, { anchor: s });
    }
    ["moveTip"](p) {
      let q = this.env.items();
      q && q.tooltip && q.tooltip.move(p.clientX, p.clientY);
    }
    ["hideTip"]() {
      let p = this.env.items();
      p && p.tooltip && p.tooltip.hide();
    }
  };
export { L as a, M as b, x as c };
