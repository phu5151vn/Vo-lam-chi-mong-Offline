import { a as c } from "./chunk-AKQ5CMMW.js";
import {
  c as e,
  d as f,
  e as i,
  g as j,
  j as l,
  k as m,
  p as n,
  q as o,
  r as p,
} from "./chunk-WK56O7VB.js";
import { g, k as s } from "./chunk-ORHIC2PH.js";
import { m as t } from "./chunk-PI46AC43.js";
var w = 425,
  x = 258,
  T = 56,
  G = { tao: null };
function v(u, y) {
  return u && u.name ? u.name.replace(/"/g, "") : String(y);
}
function q(u, y = 150) {
  if (!u) return "";
  let z = u
    .replace(/<[^>]*>/g, "")
    .split("\x0a")
    .map((C) => C.replace(/[　\s]+/g, "\x20").trim())
    .filter((C) => C && !/^\[(Bí kíp võ công|Hiệu quả kỹ năng)\]:?$/.test(C))
    .map((C) => C.replace(/^\[(.*)\]$/, "$1").replace(/^\[([^\]]*)\]:\s*/, ""))
    .map((C) => (/[.!?…:]$/.test(C) ? C : C + "."))
    .join("\x20");
  if (z.length <= y) return z;
  let A = z.slice(0, y);
  return A.slice(0, Math.max(A.lastIndexOf("\x20"), y - 20)).replace(/[\s,.;:]+$/, "") + "…";
}
var L = 991607,
  U = class {
    constructor(u, y) {
      ((this.env = y),
        (this.cur = null),
        (this.picked = -1),
        (this.win = c(u.ui, {
          kind: "panel",
          title: "",
          w: w,
          h: x,
          className: "mr-wuxuedan tg-choose",
        })),
        (this.title = this.win.root.querySelector(".mr-window-title")),
        (this.hint = i(15, 10, "mr-c-yellow")),
        (this.row = f(e("div", "mr-layer"), 0, 0)),
        (this.pickName = i(110, 122, "mr-c-green")),
        (this.pickDesc = i(15, 142, "mr-c-white mr-wrap tg-choose-desc", "", 325)),
        (this.boxSlot = p()),
        f(this.boxSlot.root, 362, 136),
        (this.btn = f(
          m("secondButton", "Nhận", () => this.take()),
          360,
          181,
        )),
        (this.low = f(e("div", "mr-layer"), 0, 0)),
        this.low.append(
          l(10, 114, 405),
          i(15, 122, "mr-c-yellow", "Món đang chọn:"),
          this.pickName,
          this.pickDesc,
          j("ui.tiem.slot", 360, 134),
          this.boxSlot.root,
          this.btn,
        ),
        this.win.body.append(this.hint, this.row, this.low));
      let z = y.items();
      z &&
        z.onChange &&
        z.onChange((A) => {
          !this.win.visible ||
            !this.cur ||
            (A === "bag" ? this.paintBox() : (A === "desc" || A === "defs") && this.paintPick());
        });
    }
    get ["visible"]() {
      return this.win.visible;
    }
    ["def"](u) {
      let y = this.env.items();
      return y && y.def ? y.def(u) : null;
    }
    ["paintBox"]() {
      let u = this.env.items(),
        y = this.cur.box,
        z = this.def(y),
        A = u && u.store && u.store.countOf ? u.store.countOf(y) : 0;
      this.boxSlot.set(z ? { id: y, name: z.name, icon: z.icon } : void 0, A);
    }
    ["paintPick"]() {
      let u = this.cur && this.picked >= 0 ? this.cur.items[this.picked] : null;
      if (!u) {
        ((this.pickName.className = "mr-text t-label mr-c-red"),
          (this.pickName.textContent = "Chưa chọn — bấm vào một ô ở trên"),
          (this.pickDesc.textContent = ""));
        return;
      }
      let y = this.env.items(),
        z = y && y.store && y.store.desc ? y.store.desc(u.id) : "";
      ((this.pickName.className = "mr-text t-label mr-c-green"),
        (this.pickName.textContent =
          v(this.def(u.id), u.id) + (u.count > 1 ? "\x20x" + u.count : "")),
        (this.pickDesc.textContent = q(z)));
    }
    ["show"](u) {
      let y = this.def(u.box);
      ((this.cur = u),
        (this.picked = -1),
        (this.btn.disabled = !0),
        this.title &&
          (this.title.textContent = y ? y.name.replace(" (tự chọn)", "") : "Hòm tự chọn"));
      let z = u.items.length,
        A = u.items.some((R) => g(R.id) > 0) ? T : 0;
      ((this.low.style.top = A + "px"),
        (this.win.root.style.height = x + A + "px"),
        (this.win.root.style.top = "calc(50% - " + Math.round((x + A) / 2) + "px)"),
        (this.win.body.style.height = x + A - 33 + "px"),
        (this.hint.textContent =
          "Chọn 1 trong " +
          z +
          " món dưới đây rồi bấm Nhận (mỗi " +
          (u.box === L ? "đơn" : "hòm") +
          " nhận 1 món):"),
        this.row.replaceChildren());
      let F = Math.min(100, Math.floor((w - 20) / z)),
        J = Math.round((w - z * F) / 2),
        K = [],
        M = [],
        Q = this.env.items();
      (u.items.forEach((R, V) => {
        let W = this.def(R.id);
        Q && Q.store && Q.store.desc && Q.store.desc(R.id);
        let X = J + V * F + Math.round(F / 2);
        this.row.appendChild(j("ui.tiem.slot", X - 20, 34));
        let Y = f(e("button", "mr-wxd-skill"), X - 18, 36);
        ((Y.type = "button"), Y.setAttribute("aria-label", v(W, R.id)));
        let Z = W ? o(W.icon) : "";
        if (Z) {
          let a3 = e("img", "mr-wxd-icon");
          ((a3.alt = ""), (a3.draggable = !1), (a3.src = Z), Y.appendChild(a3));
        }
        R.count > 1 && Y.appendChild(e("div", "mr-slot-count", String(R.count)));
        let a0 = e("span", "mr-wxd-select hidden");
        (K.push(a0), Y.appendChild(a0));
        let a1 = f(
          e("div", "mr-text t-label mr-c-white tg-choose-name", v(W, R.id)),
          X - Math.round(F / 2) + 2,
          78,
          F - 4,
        );
        (M.push(a1),
          t(Y, () => ({ id: R.id, count: R.count, bind: R.bind })),
          Y.addEventListener("click", () => {
            (Y.blur(),
              K.forEach((a4) => n(a4, a4 !== a0)),
              M.forEach((a4) => a4.classList.toggle("is-chon", a4 === a1)),
              (this.picked = V),
              (this.btn.disabled = !1),
              this.paintPick());
          }),
          this.row.append(Y, a1));
        let a2 = g(R.id);
        if (a2 > 0) {
          let a4 = f(
            e("div", "mr-layer it-fx-pv it-tip-fx"),
            X - Math.round(F / 2) + 2,
            112,
            F - 4,
            T - 6,
          );
          (a4.appendChild(s(a2, "it-fx-pv-img")), this.row.append(a4));
        }
      }),
        this.paintBox(),
        this.paintPick(),
        this.win.open());
    }
    ["take"]() {
      this.cur &&
        this.picked >= 0 &&
        !this.btn.disabled &&
        (this.env.take(this.cur.box, this.cur.slot, this.picked), this.win.close());
    }
  };
export { G as a, v as b, q as c, U as d };
