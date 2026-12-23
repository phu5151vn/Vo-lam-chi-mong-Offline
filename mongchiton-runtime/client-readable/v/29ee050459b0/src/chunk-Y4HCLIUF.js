import { a as i } from "./chunk-7VKXULTS.js";
import { a as j, b as l, d as o } from "./chunk-G4B32ENP.js";
import { G as q } from "./chunk-LJXN6APE.js";
var v = Object.freeze([
    "攻击增强比例",
    "伤害反弹比例",
    "忽视防御比例",
    "伤害减免比例",
    "爆击伤害减免比例",
    "暗器伤害减免比例",
    "抵抗对方暗器几率",
    "抵抗对方弓箭几率",
    "抵抗丹田武学几率",
  ]),
  d = 4,
  b = 1,
  _ = 2,
  w = 3,
  x = 4,
  R = 5,
  m = "Độc Cô",
  u = [
    "",
    "Tổng Quyết Thức",
    "Phá Kiếm Thức",
    "Phá Đao Thức",
    "Phá Thương Thức",
    "Phá Tiên Thức",
    "Phá Sách Thức",
    "Phá Chưởng Thức",
    "Phá Tiễn Thức",
    "Phá Khí Thức",
  ],
  C = ["", "少林派", "全真教", "古墓派", "桃花岛", "白驼山", "明教"],
  E = 1,
  P = 2,
  p = 10;
function k(s) {
  let y = [];
  for (let z = s.u8(); z > 0 && !s.bad; z--)
    y.push({ row: s.u8(), src: s.u8(), tier: s.u8(), cond: s.u8(), val: s.i32() });
  return y;
}
function g(s) {
  let y = Math.round(s) / 100;
  return (
    (Number.isInteger(y) ? String(y) : y.toFixed(2).replace(/0+$/, "")).replace(".", ",") + "%"
  );
}
function S(s) {
  switch (s.src) {
    case b:
      return i["装备"] + " · " + i["战纹"];
    case _:
      return i["弓箭"];
    case w:
      return i["肉身"];
    case x:
      return m + (u[s.tier] ? " · " + u[s.tier] : "");
    case R:
      return i["战魂"];
    default:
      return "?";
  }
}
function I(s) {
  return s.cond === E
    ? "người đánh khác giới"
    : s.cond === P
      ? "đòn của người chơi"
      : s.cond > p && C[s.cond - p]
        ? "người đánh phái " + i[C[s.cond - p]]
        : "";
}
function N(y) {
  let z = v.map(() => 0),
    B = 0;
  for (let F of y)
    F.row < 0 ||
      F.row >= z.length ||
      (F.row === d && F.src === x ? (B = Math.max(B, F.val)) : (z[F.row] += F.val));
  return ((z[d] += B), z);
}
var O = "Không cộng dồn: chỉ tính mức cao nhất khớp người đánh";
function A(s) {
  let y = N(s),
    z = [];
  return (
    v.forEach((B, F) => {
      z.push({ cls: "cp-fdetail-head", left: i[B], right: g(y[F]) });
      let G = s.filter((H) => H.row === F);
      F === d && G.length > 1 && z.push({ cls: "cp-fdetail-note", left: O });
      for (let H of G)
        z.push({ cls: "cp-fdetail-line", left: S(H), sub: I(H), right: "+" + g(H.val) });
      (G.length === 0 && z.push({ cls: "cp-fdetail-none", left: "Chưa có nguồn nào cộng" }),
        (z[z.length - 1].cuoi = !0));
    }),
    z
  );
}
var D = 300,
  T = class {
    constructor(s) {
      ((this.host = s), (this.visible = !1), (this.lines = []), (this.root = null));
    }
    ["build"]() {
      this.root = j("div", "cp-window cp-fdetail hidden");
      let s = j("div", "cp-title cp-skin");
      (s.appendChild(j("span", "cp-title-text", i["MyConsort#弹出详细资料"])),
        s.appendChild(l("cp-close", "×", "", () => this.close())),
        this.root.appendChild(s));
      let t = j("div", "cp-body cp-skin");
      ((this.view = j("div", "cp-fdetail-view")),
        (this.list = j("div", "cp-fdetail-list")),
        this.view.appendChild(this.list),
        t.appendChild(this.view),
        this.root.appendChild(t),
        (this.scroll = new q({
          parent: t,
          viewport: this.view,
          content: this.list,
          x: 262,
          y: 12,
          height: D,
        })),
        this.host.appendChild(this.root));
    }
    ["set"](s) {
      ((this.lines = s), this.visible && this.render());
    }
    ["render"]() {
      let t = [],
        y = null;
      for (let z of A(this.lines)) {
        z.cls === "cp-fdetail-head" && ((y = j("div", "cp-fdetail-card")), t.push(y));
        let B = j("div", z.cls);
        if (z.cls === "cp-fdetail-head")
          (B.appendChild(j("span", "cp-fdetail-name", z.left)),
            B.appendChild(j("span", "cp-fdetail-total", z.right)));
        else {
          if (z.right !== void 0) {
            let F = j("span", "cp-fdetail-src", z.left);
            (z.sub && F.appendChild(j("span", "cp-fdetail-cond", z.sub)),
              B.appendChild(F),
              B.appendChild(j("span", "cp-fdetail-val", z.right)));
          } else B.textContent = z.left;
        }
        y.appendChild(B);
      }
      (this.list.replaceChildren(...t),
        this.scroll.update(this.list.offsetHeight || this.list.scrollHeight || 0));
    }
    ["toggle"]() {
      this.visible ? this.close() : this.open();
    }
    ["open"]() {
      (this.root || this.build(), (this.visible = !0), o(this.root, !1), this.render());
    }
    ["close"]() {
      this.visible && ((this.visible = !1), o(this.root, !0));
    }
  };
export { k as a, g as b, N as c, A as d, T as e };
