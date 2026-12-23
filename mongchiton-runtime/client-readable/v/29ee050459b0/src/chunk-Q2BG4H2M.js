import { q as g } from "./chunk-WK56O7VB.js";
import { a as h, k as i } from "./chunk-ORHIC2PH.js";
import { Za as j } from "./chunk-3TNL7DKS.js";
import { a as l, f as m, i as n } from "./chunk-OONJQ7AF.js";
import { a as o } from "./chunk-Q5AQQHQ5.js";
import { a, b as s } from "./chunk-TALRHGFH.js";
import { a as t } from "./chunk-UHNAHVYH.js";
import { a as u } from "./chunk-KWP3NJEU.js";
import { G as F } from "./chunk-LJXN6APE.js";
var I = 3230,
  T = 3231,
  x = -1,
  b = "hieuung.chon",
  A = l.ORANGE,
  E = l.RED,
  k = "Chọn hiệu ứng hiện quanh nhân vật, người khác cũng thấy.",
  G = "Chưa có hiệu ứng bay. Dùng vật phẩm hiệu ứng (vd mở Hòm Hiệu Ứng Đại Tuyết) để có.",
  M = "Không hiện",
  B = 60000,
  d = 92,
  S = d * 4;
function O(J) {
  let K = { hien: J.i32(), list: [], open: !1 };
  for (let P = J.u8(); P > 0 && !J.bad; P--)
    K.list.push({ id: J.i32(), effect: J.i32(), name: J.str(), end: J.f64() });
  return ((K.open = J.u8() === 1), J.bad ? null : K);
}
function D(J) {
  let K = J ? J.list.find((P) => P.id === J.hien) : null;
  return K ? K.name : M;
}
function L(J, K) {
  if (J.effect >= h) return i(J.effect, "hu-hinh");
  let P = a("img", "hu-hinh");
  ((P.alt = ""), (P.draggable = !1));
  let Q = K(J.id);
  return (Q && (P.src = g(Q)), P);
}
var q = class extends o {
  constructor(J, K) {
    (super(J, {
      className: "zq-aohoa-win hu-win",
      title: "Hiệu ứng bay",
      skin: "panel",
      onClose: () => this.stop(),
    }),
      (this.deps = K),
      (this.state = null),
      (this.tickTimer = 0));
    let P = a("div", "zq-aohoa");
    ((this.sum = n("zq-aohoa-sum", 4, 2)),
      (this.list = m(a("div", "zq-aohoa-list"), 0, 40, 372, S)),
      (this.listBody = a("div", "zq-aohoa-body")),
      this.list.appendChild(this.listBody),
      (this.empty = n("zq-white zq-aohoa-empty hidden", 10, 60, G, 350)),
      P.append(
        this.sum,
        n("zq-blue20", 4, 20, k),
        this.list,
        this.empty,
        n("zq-white", 4, 414, "Chỉ là hình, không cộng chỉ số. Ẩn thì hạn dùng vẫn trôi.", 372),
      ),
      (this.scroll = new F({
        parent: P,
        viewport: this.list,
        content: this.listBody,
        x: 366,
        y: 40,
        height: S,
      })),
      this.body.appendChild(P));
  }
  ["setState"](J) {
    ((this.state = J), this.visible && this.render(!0));
  }
  ["open"]() {
    let J = this.visible;
    (super.open(),
      J || (this.render(!1), (this.tickTimer = window.setInterval(() => this.render(!0), B))));
  }
  ["stop"]() {
    (clearInterval(this.tickTimer), (this.tickTimer = 0), (this.listBody.textContent = ""));
  }
  ["render"](J) {
    let K = this.state,
      P = K ? K.list : [];
    (this.empty.classList.toggle("hidden", P.length > 0),
      this.sum.replaceChildren(a("span", "zq-blue20", "Đang hiện: "), a("span", "zq-orange", D(K))),
      this.listBody.replaceChildren(...P.map((Q, R) => this.cell(Q, R, Q.id === K.hien))),
      (this.listBody.style.height = P.length * d + "px"),
      this.scroll.update(P.length * d, J));
  }
  ["cell"](J, K, P) {
    let Q = m(a("div", "zq-aohoa-cell"), 0, K * d, 372, d);
    Q.dataset.id = String(J.id);
    let R = m(a("div", "zq-aohoa-frame"), 4, 4, 84, 84);
    R.appendChild(L(J, this.deps.iconOf));
    let V = n("zq-aohoa-name", 98, 10, "", 170);
    ((V.textContent = J.name), (V.style.color = A));
    let W = n("zq-aohoa-left", 98, 30, "", 170);
    ((W.textContent = j(J.end)), (W.style.color = E));
    let X = n("zq-yellow", 98, 50, "", 160);
    X.textContent = P ? "Đang hiện" : "";
    let Y = m(
      s("it-btn zq-abs zq-aohoa-btn", P ? "Ẩn hiệu ứng" : "Hiện hiệu ứng", "", () =>
        this.deps.send(P ? x : J.id),
      ),
      264,
      34,
    );
    return (Q.append(R, V, W, X, Y), Q);
  }
};
u({
  name: "hieuung",
  init(J) {
    (J.addStyle("css/mount.css"), J.addStyle("css/vscroll.css"), J.addStyle("css/hieuung.css"));
    let K = q,
      P = null,
      Q = null,
      R = {
        send: (Z) => J.socket.send(I, (a0) => a0.i32(Z)),
        iconOf: (Z) => {
          let a0 = J.game.items,
            a1 = a0 ? a0.def(Z) : null;
          return (!a1 && a0 && a0.askDefs && a0.askDefs([Z]), a1 ? a1.icon : 0);
        },
      };
    J.bus.on("hieuung:m-lop", (Z) => {
      K = Z;
    });
    let V = () => {
      t(b) || (Y(), P || (P = new K(J.ui, R)), P.setState(Q), P.open());
    };
    ((J.game.hieuUng = {
      mo: V,
      get state() {
        return Q;
      },
    }),
      J.bus.on("hieuung:mo", V));
    let W = J.ui.querySelector(".cp-char .cp-page");
    if (W) {
      let Z = s("cp-hieu-ung", "", "Hiệu ứng bay", V);
      (Z.setAttribute("aria-label", "Hiệu ứng bay"), (Z.dataset.ctAn = b), W.appendChild(Z));
    }
    J.socket.on(T, (a0) => {
      let a1 = O(a0);
      a1 && ((Q = a1), P && P.setState(a1), a1.open && V());
    });
    let X = !1,
      Y = () => {
        !X &&
          J.game.items &&
          J.game.items.onChange &&
          ((X = !0),
          J.game.items.onChange((a0) => {
            a0 === "defs" && P && Q && P.setState(Q);
          }));
      };
    J.bus.on("congtac:change", () => {
      P && (t(b) ? P.close() : P.setState(Q));
    });
  },
});
export { x as a, A as b, E as c, G as d, B as e, D as f, L as g };
