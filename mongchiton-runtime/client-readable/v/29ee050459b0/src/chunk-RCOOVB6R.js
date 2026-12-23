import {
  c as i,
  d as j,
  e as l,
  f as n,
  g as o,
  i as q,
  k as r,
  l as s,
  p,
  r as t,
} from "./chunk-WK56O7VB.js";
import { a as z } from "./chunk-6FNWBOG3.js";
import { l as D } from "./chunk-KSZHFDRR.js";
import { h as F } from "./chunk-YHLXW6RY.js";
import { j as G, k as J } from "./chunk-CHBC6OTK.js";
var C = [
    [174, 6],
    [233, 22],
    [275, 63],
    [293, 121],
    [278, 181],
    [232, 225],
    [176, 241],
    [117, 227],
    [73, 184],
    [57, 124],
    [72, 66],
    [114, 22],
  ],
  f = [202, 148],
  W = "res/data/mc/yuncheng/jihuo.swf",
  O = 27,
  R = { name: "ui.dangqian.xuanzhuan", frames: 27 },
  h = Object.freeze({
    tab: "12 Con Giáp",
    name: "Tên: ",
    state: "Trạng thái: ",
    cond: "Điều kiện: ",
    desc: "Tên:",
    off: "Chưa kích hoạt",
    can: "Có thể kích hoạt",
    on: "Đã kích hoạt",
    none: "Không",
    act: "Mở Rộng",
    guide: "Hướng dẫn",
    close: "Đóng",
    plus: "Thuộc tính thêm: ",
    atk: "Tấn công: ",
    def: "Phòng Thủ: ",
    hp: "Sinh lực: ",
    mp: "Nội lực: ",
    sp: "Thể lực: ",
    closed: "Chức năng chưa mở",
    guideText: [
      [
        "Cầm tinh là 12 con vật dùng thay thế cho năm sinh, gồm có Chuột, Trâu, Hổ, Mèo, Rồng, Rắn, Ngựa, Dê, Khỉ, Gà, Chó, Heo. Tương truyền mỗi con giáp đều mang đến may mắn cho mọi người.",
        z.ORANGE,
      ],
      ["1. Kích hoạt cầm tinh cần thu thập đạo cụ cầm tinh tương ứng mỗi con giáp.", z.WHITE],
      [
        "2. Sau khi kích hoạt con giáp trước mới có thể tiếp tục kích hoạt con giáp tiếp theo.",
        z.WHITE,
      ],
      [
        "3. Sau khi kích hoạt, sẽ nhận được thủ hộ cầm tinh, thuộc tính nhân vật sẽ được tăng vĩnh viễn.",
        z.WHITE,
      ],
      [
        "4. Mỗi con giáp đã kích hoạt sẽ chúc phúc người chơi trong thời gian tương ứng. Người chơi nhận được chúc phúc khi đánh quái sẽ nhận được thêm kinh nghiệm.",
        z.WHITE,
      ],
    ],
  });
function k(K, L) {
  return L <= K.level ? 2 : L === K.level + 1 ? 1 : 0;
}
function A(K, L) {
  let M = k(K, L.id),
    Q = K.rows[L.id - 2];
  return [
    [
      [h.name, z.WHITE],
      [L.name, z.ORANGE],
    ],
    [
      [h.state, z.WHITE],
      [M === 0 ? h.off : M === 1 ? h.can : h.on, M === 0 ? z.RED : z.WHITE],
    ],
    [
      [h.cond, z.WHITE],
      [Q ? 'Kích hoạt "' + Q.name + "\x22" : h.none, z.GREEN],
    ],
    [
      [h.desc, z.WHITE],
      [L.desc, z.GREEN],
    ],
    [[L.time, z.GREEN]],
  ];
}
function P(K) {
  return [[h.atk + K.atk, h.sp + K.sp], [h.def + K.def, h.mp + K.mp], [h.hp + K.hp]];
}
function T(K) {
  return Math.min(K.level + 1, K.rows.length);
}
function S(K, L, M, Q) {
  let U = 0,
    V = 0,
    X = () => {
      (clearInterval(V), (V = 0));
    };
  return {
    start() {
      (X(),
        (U = 0),
        p(K, !1),
        (K.src = L(1)),
        (V = setInterval(() => {
          if ((U++, U >= M)) {
            if (!Q) {
              (X(), p(K, !0));
              return;
            }
            U = 0;
          }
          K.src = L(U + 1);
        }, 1000 / F)));
    },
    stop() {
      (X(), p(K, !0));
    },
  };
}
var w = class {
  constructor(K) {
    ((this.hooks = K), (this.st = null), (this.pick = 1));
    let L = (this.root = i("div", "mr-page cg-page hidden"));
    (L.appendChild(q("box_transparence", 0, 0, 404, 365)),
      L.appendChild(o("ui.yuncheng.bg", 2, 2)),
      (this.spinImg = i("img", "mr-img cg-spin hidden")),
      (this.spinImg.alt = ""),
      L.appendChild(this.spinImg),
      (this.spin = S(this.spinImg, (M) => J(G.UI, R.name, { frame: M }), R.frames, !0)),
      (this.btns = C.map(([M, Q], U) => {
        let V = j(i("div", "cg-btn"), M, Q, 56, 56);
        return ((V.dataset.id = String(U + 1)), L.appendChild(V), D(V, () => this.tipOf(U + 1)), V);
      })),
      (this.needle = j(i("div", "cg-needle"), f[0], f[1])),
      this.needle.appendChild(o("ui.yuncheng.zhizhen", -19, -89)),
      L.appendChild(this.needle),
      (this.ring = o("ui.yuncheng.xuanzhe", 0, 0)),
      this.ring.classList.add("cg-ring", "hidden"),
      L.appendChild(this.ring),
      (this.slotBg = o("ui.tiem.slot", 182, 130)),
      L.appendChild(this.slotBg),
      (this.slot = t()),
      j(this.slot.root, 182, 130),
      L.appendChild(this.slot.root),
      (this.actBtn = j(
        r("secondButton", h.act, () => this.hooks.onAct(this.pick)),
        170,
        180,
      )),
      (this.actBtn.dataset.ct = "congiap.kichhoat"),
      L.appendChild(this.actBtn),
      L.appendChild(
        j(
          r("secondButton", h.guide, () => this.hooks.onGuide()),
          300,
          20,
        ),
      ),
      (this.fx = i("img", "mr-img cg-fx hidden")),
      (this.fx.alt = ""),
      L.appendChild(this.fx),
      (this.fxPlay = S(this.fx, (M) => J(W, 0, { frame: M }), O, !1)),
      L.appendChild(l(6, 306, "mr-c-orange", h.plus)),
      (this.cols = [
        l(6, 323, "mr-c-blue50"),
        l(125, 323, "mr-c-blue50"),
        l(245, 323, "mr-c-blue50"),
      ]),
      L.append(...this.cols),
      (this.closed = l(0, 150, "mr-c-red cg-closed hidden", h.closed, 404)),
      L.appendChild(this.closed),
      L.addEventListener("click", (M) => {
        let Q = M.target instanceof Element ? M.target.closest(".cg-btn") : null;
        Q && this.st && this.select(Number(Q.dataset.id));
      }));
  }
  get ["visible"]() {
    return !this.root.classList.contains("hidden");
  }
  ["tipOf"](K) {
    let L = this.st && this.st.rows[K - 1];
    if (!L) return "";
    let M = [];
    return (
      A(this.st, L).forEach((Q, U) => {
        U > 0 && M.push({ text: "\x0a" });
        for (let [V, X] of Q) M.push({ text: V, color: X });
      }),
      M
    );
  }
  ["setState"](K) {
    let L = !this.st;
    ((this.st = K),
      this.btns.forEach((Q, U) => {
        let V = U + 1,
          X = k(K, V) === 2 ? "ui.yuncheng.btn." + V : "ui.yuncheng.btn.0";
        Q.dataset.art !== X &&
          ((Q.dataset.art = X), Q.replaceChildren(s({ button: X }, "", () => {})));
      }),
      K.hour >= 1 && (this.needle.style.transform = "rotate(" + 30 * (K.hour - 1) + "deg)"));
    let M = K.level + 1;
    if (K.open && M <= K.rows.length) {
      let [Q, U] = C[M - 1];
      (j(this.spinImg, Q - 39 + 33, U - 41 + 33), this.visible && this.spin.start());
    } else this.spin.stop();
    (p(this.closed, K.open),
      (L || this.pick > K.rows.length || (k(K, this.pick) === 2 && this.pick !== T(K))) &&
        (this.pick = T(K)),
      this.select(this.pick));
  }
  ["select"](K) {
    let L = this.st,
      M = L && L.rows[K - 1];
    if (!M) return;
    ((this.pick = K), P(M).forEach((Y, Z) => n(this.cols[Z], [[Y.join("\x0a")]])));
    let Q = k(L, K),
      U = Q === 2;
    for (let Y of [this.slotBg, this.slot.root, this.actBtn]) p(Y, U);
    if (!U) {
      let Z = this.hooks.itemDef(M.item);
      (this.slot.set({ id: M.item, name: Z ? Z.name : "", icon: Z ? Z.icon : 0 }, M.have),
        this.slot.root.classList.toggle("cg-gray", M.have < M.need));
    }
    this.actBtn.disabled = !(L.open && Q === 1);
    let [V, X] = C[K - 1];
    (j(this.ring, V, X), p(this.ring, U && K === T(L) && L.level >= L.rows.length));
  }
  ["celebrate"](K) {
    (j(this.fx, f[0] - 2 - 100, f[1] - 180),
      (this.fx.style.transform = "rotate(" + 30 * (K - 1) + "deg)"),
      this.fxPlay.start());
  }
  ["show"](K) {
    (p(this.root, !K),
      K && this.st && this.st.open && this.st.level < this.st.rows.length
        ? this.spin.start()
        : this.spin.stop());
  }
};
export { h as a, k as b, A as c, w as d };
