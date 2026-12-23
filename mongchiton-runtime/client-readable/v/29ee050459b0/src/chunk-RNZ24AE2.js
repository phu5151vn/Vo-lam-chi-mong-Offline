import { i as e } from "./chunk-NDB5GIWL.js";
import { c as h, d as i, e as l, g as m, p as n, r as o } from "./chunk-WK56O7VB.js";
import { a as r, b as s } from "./chunk-ASOPM3FN.js";
import { a as t } from "./chunk-NR7G7JTR.js";
import { l as F } from "./chunk-KSZHFDRR.js";
import { k as J } from "./chunk-CHBC6OTK.js";
var P = Object.freeze({ State: 3155, Cfg: 3156 }),
  j = Object.freeze({ Open: 3154 }),
  A = 27,
  C = 26,
  I = 32,
  q = 2158,
  B = 2156,
  O = 730466,
  N = 731897,
  E = 729450;
function K(Q) {
  let R = { long: Q.u8() === 1, dieu: Q.u8() === 1 };
  return (Q.i32(), Q.i32(), R);
}
function z(Q) {
  let R = [];
  for (let W = Q.u8(); W > 0 && !Q.bad; W--)
    R.push({ pos: Q.i32(), slot: Q.u8(), ma0: Q.i32(), mon10: Q.i32(), skill: Q.i32() });
  let V = new Map();
  for (let X = Q.u16(); X > 0 && !Q.bad; X--) {
    let Y = Q.i32();
    V.set(Y, {
      star: Q.u8(),
      attack: Q.f64(),
      defence: Q.f64(),
      crit: Q.f64(),
      dodge: Q.f64(),
      hp: Q.f64(),
      voCong: Q.i32(),
    });
  }
  return { slots: R, mon: V, voCongMax: Q.i32() };
}
var S = "res/ui/UIditu/ynSpecial/",
  y = Object.freeze({ closed: "Chức năng chưa mở" }),
  M = {
    id: O,
    text: "Long Thần Phổ",
    x: 300,
    y: 10,
    w: 125,
    tip: [
      "Long Thần Hộ Thể giúp bản thân khi chiến đấu có khả năng bỏ qua thần uy của Thần Thú ",
      "Đỉnh Phong – Vọng Thiên Hống của đối thủ.",
    ],
  },
  U = {
    id: N,
    text: "Cửu Long Cầu Phúc",
    x: 300,
    y: 190,
    w: 125,
    tip: [
      "Cửu Long Cầu Phúc",
      "Hiệu quả: Tất cả đối thủ đã kích bản thân sẽ mất toàn bộ hiểu quả đặc biệt đang có. Bên cạnh đó, sẽ mất",
      "toàn bộ điểm Thể Lực, Tấn Công, Bạo Kích",
      "Thời gian hiệu quả kéo dài 9 giây. Thời gian chờ là 90 giây.",
    ],
  },
  H = {
    id: E,
    text: "Phi Thăng Điêu",
    x: 10,
    y: 10,
    w: 110,
    tip: [
      "Khi kích hoạt Phi Thăng Điêu. Nhân vật kháng 100% hiệu quả của kỹ năng Ngũ Long Bối Thiên.",
      "Đồng thời, khi tấn công đối thủ 100% kích hoạt kỹ năng khiến đối phương bị giảm 10.000 Tốc",
      "Độ Đánh của đối thủ trong 5 giây. Không có thời gian chờ. Kỹ năng không tính cộng dồn.",
    ],
  },
  G = Object.freeze({
    long: {
      key: "luclong",
      label: "Lục Long",
      dir: S + "liulongzhuangbei/",
      first: C,
      greens: [M, U],
      mon10: [723929, 723940, 723951, 723962, 723973, 723984],
      skills: [80200280, 80200281, 80200282, 80200283, 80200284, 80200285],
    },
    dieu: {
      key: "dieu",
      label: "Kim Phụng Điêu",
      dir: S + "jinfengdiao/",
      first: I,
      greens: [H],
      mon10: [724542, 724553, 724564, 724575, 724586, 724597],
      skills: [80200294, 80200295, 80200296, 80200297, 80200298, 80200299],
    },
  });
function D(Q) {
  let R = [];
  return (
    Q.tip.forEach((V, W) => {
      (W > 0 && R.push({ text: "\x0a" }), R.push({ text: V, color: "#ffffff" }));
    }),
    R
  );
}
var v = class {
  constructor(Q, R) {
    ((this.k = G[Q]),
      (this.hooks = R),
      (this.own = !!R.own),
      (this.ids = [0, 0, 0, 0, 0, 0]),
      (this.used = new Map()),
      (this.open = !0));
    let V = this.k,
      W = (this.root = h("div", "mr-page ll-page hidden"));
    ((W.dataset.kind = Q),
      W.appendChild(m(0, 2, 2, { file: V.dir + "bg1.swf" })),
      (this.bc = null),
      (this.dragon = null),
      (this.feathers = []),
      Q === "long"
        ? (this.dragon = new e(W, "ll-mc", { hold: 2, fps: 30 }))
        : ((this.bc = m(0, 2, 2, { file: V.dir + "jinfengdiao.swf" })),
          W.appendChild(this.bc),
          (this.feathers = V.skills.map(() => new e(W, "ll-mc ll-feather", { hold: 1, fps: 24 })))),
      W.appendChild(m(0, 2, 201, { file: V.dir + "bg2.swf" })),
      (this.lines = V.greens.map((X) => {
        let Y = l(X.x, X.y, "mr-c-green ll-line hidden", X.text, X.w);
        return (
          (Y.dataset.id = String(X.id)),
          F(Y, () => (Y.closest(".mll-khung") ? null : D(X))),
          W.appendChild(Y),
          { g: X, label: Y }
        );
      })),
      (this.cells = V.skills.map((X, Y) => {
        let Z = 35 + 60 * Y;
        (W.appendChild(m("ui.tiem.slot", Z, 250)),
          W.appendChild(m(0, Z + 12, 292, { file: V.dir + "jt.swf" })),
          W.appendChild(m("ui.tiem.slot", Z, 310)));
        let a0;
        if (this.own) {
          ((a0 = r("ll-eslot")),
            (a0.slot = V.first + Y),
            (a0.root.dataset.slot = String(V.first + Y)),
            (a0.root.style.left = Z + 2 + "px"),
            (a0.root.style.top = "252px"));
          let a3 = R.actions && R.actions();
          (a3 && a3.bind(a0), W.appendChild(a0.root));
        } else ((a0 = o()), i(a0.root, Z, 250), W.appendChild(a0.root));
        let a1 = h("div", "ll-skill");
        a1.dataset.skill = String(X);
        let a2 = h("img");
        return (
          (a2.alt = ""),
          (a2.draggable = !1),
          a1.appendChild(a2),
          i(a1, Z + 2, 312),
          W.appendChild(a1),
          this.bindSkill(a1, Y),
          { eq: a0, sk: a1, img: a2, lit: !1 }
        );
      })),
      (this.closed = l(0, 220, "mr-c-red ll-closed hidden", y.closed, 404)),
      W.appendChild(this.closed),
      typeof IntersectionObserver == "function" &&
        new IntersectionObserver((X) => {
          for (let Y of X) this.movies(Y.isIntersecting);
        }).observe(W));
  }
  get ["visible"]() {
    return !this.root.classList.contains("hidden");
  }
  ["bindSkill"](Q, R) {
    let V = this.k.skills[R],
      W = () => this.hooks.skillBar && this.hooks.skillBar(),
      X = () => {
        let Y = W();
        return !Y || !Y.bindTip
          ? !1
          : (Y.bindTip(Q, () => {
              let Z = Y.def(V);
              return Z
                ? {
                    skill: {
                      id: V,
                      def: { ...Z, tab: 3, bigFromIcon: !0 },
                      isLearn: this.cells[R].lit ? 1 : 0,
                      level: 1,
                      isOther: 1,
                    },
                  }
                : null;
            }),
            !0);
      };
    ((Q._bindTip = X),
      Q.addEventListener("dragstart", (Y) => {
        let Z = W(),
          a0 = Z && Z.known(V);
        if (!this.own || !a0 || a0.def.mode === 2 || !this.cells[R].lit) {
          Y.preventDefault();
          return;
        }
        Z.beginDrag(Y, V);
      }),
      Q.addEventListener("dragend", () => {
        let Y = W();
        Y && Y.endDrag();
      }));
  }
  ["movies"](Q) {
    let R = this.k;
    (this.dragon && (Q ? this.dragon.play(R.dir + "long.swf") : this.dragon.stop()),
      this.feathers.forEach((V, W) => {
        let X = this.litList().length > W;
        Q && X ? V.play(R.dir + (W + 1) + ".swf") : (V.stop(), V.img.classList.add("hidden"));
      }));
  }
  ["litList"]() {
    return this.cells.map((Q, R) => (Q.lit ? R : -1)).filter((Q) => Q >= 0);
  }
  ["wornId"](Q) {
    if (this.own) {
      let R = this.hooks.store && this.hooks.store(),
        V = R ? R.slots.get(this.k.first + Q) : null;
      return V ? V.id : 0;
    }
    return this.ids[Q] | 0;
  }
  ["render"]() {
    let Q = this.k,
      R = this.own && this.hooks.store ? this.hooks.store() : null,
      V = this.hooks.skillBar && this.hooks.skillBar();
    this.cells.forEach((W, X) => {
      let Y = this.wornId(X);
      if (this.own) {
        let a1 = (R && R.slots.get(Q.first + X)) || null,
          a2 = a1 ? R.def(a1.id) : void 0;
        (a1 && !a2 && R.askDefs([a1.id]), s(W.eq, a2, a1));
      } else {
        let a3 = Y ? this.hooks.itemDef(Y) : null;
        W.eq.set(a3 ? { id: Y, name: a3.name, icon: a3.icon } : void 0);
      }
      let Z = this.own
        ? !!(V && V.known && V.known(Q.skills[X])) && Y === Q.mon10[X]
        : Y === Q.mon10[X];
      ((W.lit = Z), W.sk.classList.toggle("ll-gray", !Z), (W.sk.draggable = this.own && Z));
      let a0 = V && V.def ? V.def(Q.skills[X]) : null;
      (a0 &&
        a0.icon > 0 &&
        W.img.dataset.icon !== String(a0.icon) &&
        ((W.img.dataset.icon = String(a0.icon)), (W.img.src = t(a0.icon))),
        W.sk._bindTip && W.sk._bindTip() && (W.sk._bindTip = null));
    });
    for (let { g: W, label: X } of this.lines) n(X, !((this.used.get(W.id) || 0) > 0));
    if (this.bc) {
      let Y = this.wornId(5) === Q.mon10[5],
        Z = Q.dir + (Y ? "jinfengdiao1.swf" : "jinfengdiao.swf"),
        a0 = J(Z, 0);
      this.bc.dataset.url !== a0 && ((this.bc.dataset.url = a0), (this.bc.src = a0));
    }
    (n(this.closed, this.open), this.visible && this.movies(!0));
  }
  ["setUsed"](Q, R = this.open) {
    ((this.used = Q || new Map()), (this.open = R), this.render());
  }
  ["setLook"](Q, R) {
    ((this.ids = Q), (this.used = R || new Map()), (this.open = !0), this.render());
  }
};
export {
  P as a,
  j as b,
  A as c,
  C as d,
  I as e,
  q as f,
  B as g,
  K as h,
  z as i,
  G as j,
  D as k,
  v as l,
};
