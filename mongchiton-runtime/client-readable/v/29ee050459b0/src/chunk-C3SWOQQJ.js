import { c as d } from "./chunk-JXYCFMD2.js";
import {
  $ as e,
  A as f,
  G as g,
  _ as h,
  aa as i,
  r as j,
  s as k,
  t as l,
  v as m,
} from "./chunk-UM5DAVOV.js";
import { b as n, h as o } from "./chunk-MOHWK6DE.js";
var Q = { x: 229, y: 38, w: 786, h: 670 };
function R(q) {
  let t = q.game && q.game.feastM;
  if (!t) return;
  q.addStyle("css/m/hon-nhan.css");
  let u = null,
    v = [],
    w = [];
  function y() {
    let C = t.api.t;
    u = f({ tieuDe: C("#举办婚宴"), ...Q, tieuDeW: 327, ten: "hn-win" });
    let E = u.el,
      G = [
        [249, "tc-luc-t", "tc-anh-1", "Tiệc thường", "MarriageWeddingPanel#婚宴信息", !1, 298],
        [501, "tc-cam", "tc-anh-2", "Tiệc Phú Quý", "MarriageWeddingPanel#婚宴信息2", !0, 549],
        [753, "tc-luc-p", "tc-anh-3", "Tiệc Quyền Thế", "MarriageWeddingPanel#婚宴信息3", !1, 808],
      ];
    ((v = []),
      (w = []),
      G.forEach(([J, K, O, V, X, Y, Z], a0) => {
        let a1 = k(j("div", "hn-i hn-i-tc-" + K.slice(3)), {
          x: J,
          y: 82,
          w: 242,
          h: Y ? 468 : 467,
        });
        E.append(a1);
        let a2 = k(j("div", "hn-t hn-giua hn-tieu-de-cot" + (Y ? " is-cam" : "")), {
          x: J,
          y: 93,
          w: 242,
          h: 33,
        });
        (a2.append(l(V, Y ? "the-chon" : "the")),
          E.append(a2),
          E.append(
            k(j("div", "hn-i hn-i-tc-anh-" + (a0 + 1)), { x: J + 21, y: 142, w: 201, h: 127.9 }),
          ));
        let a3 = n(C(X)),
          a4 = d({ x: J + 10, y: 272, w: 225, h: 222, khongThanh: !0, vao: E });
        (a4.noi.classList.add("hn-slab", "hn-cot-chu"),
          a4.noi.classList.toggle("is-cam", Y),
          a3.forEach((a5, a6) => {
            a4.noi.append(
              j("div", "hn-doan" + (a6 === 0 || a6 === a3.length - 1 ? " hn-cuoi" : ""), a5),
            );
          }),
          w.push(a4),
          v.push(
            g({
              chu: C("#申请举办"),
              kieu: "nho",
              x: Z,
              y: 499,
              w: 134,
              h: 40,
              vao: E,
              khe: { x: 20 },
              onBam: () => t.api.send(1160, (a5) => a5.u8(a0 + 1)),
            }),
          ));
      }),
      E.append(k(j("div", "hn-i hn-i-tc-hd"), { x: 249, y: 554, w: 749, h: 143 })),
      E.append(k(j("div", "hn-i hn-i-tc-hd-td"), { x: 264, y: 557, w: 291, h: 27 })));
    let H = n(C("MarriageWeddingPanel#婚宴信息4")),
      I = (J, K, L) => {
        let O = k(j("div", "hn-t hn-slab hn-nhieu"), { x: K, y: 588, w: L, h: 100 });
        (J.forEach((P) => H[P] !== void 0 && O.append(j("div", "hn-doan", H[P]))), E.append(O));
      };
    (I([0, 1, 4], 266.5, 329), I([2, 3, 5], 621, 369));
  }
  function z(C) {
    u || y();
    for (let E of v) E.classList.toggle("hidden", !C);
    (u.hien(), w.forEach((G) => G.capNhat(!0)));
  }
  t.gan({
    mo: z,
    doi() {
      u && u.mo ? u.an() : z(!1);
    },
    dong: () => u && u.an(),
    isOpen: () => !!u && u.mo,
  });
}
var F = [1.1, 1.3, 1.3, 1.4, 1.4, 0.7];
function U(q, z, C) {
  let E = q.game.feastM.api,
    G = () => q.game.feast.list().act,
    H = E.t("WeddingList#婚宴规模")
      .trim()
      .split(/\s{2,}/),
    I = h({ vao: z, ten: "mtd-kd-cuon" });
  ((z.capNhat = () => I.capNhat(!0)), C.dongKd(I.noi, F, H, !1, "mtd-dong-dau"));
  let J = e("mk-kd-cot mtd-kd-ds", "", I.noi),
    K = 1,
    L = 1,
    O = e("mk-kd-hang mtd-kd-trang", "", z),
    P = (a0, a1, a2) => {
      let a3 = m(j("button", "mk-kd-mui " + a0));
      return (
        (a3.type = "button"),
        a3.setAttribute("aria-label", a2),
        a3.addEventListener("click", a1),
        O.append(a3),
        a3
      );
    };
  i({ chu: E.t("WeddingList#婚宴帮助"), kieu: "vang", vao: O, onBam: () => G().help() });
  let V = P("is-trai", () => G().goto(Math.max(1, K - 1)), "Trang trước"),
    X = e("mk-kd-so mtd-kd-so-trang", "0/0", O),
    Y = P("is-phai", () => G().goto(Math.min(Math.max(L, 1), K + 1)), "Trang sau"),
    Z = i({ chu: E.t("WeddingList#送上红包"), vao: O, onBam: () => G().give() });
  (i({ chu: E.t("WeddingList#领取红包"), vao: O, onBam: () => G().take() }),
    (E.onList = (a0, a1) => {
      (J.replaceChildren(),
        (K = a0.page),
        (L = a0.pages),
        (X.textContent = (a0.pages > 0 ? a0.page : 0) + "/" + a0.pages),
        (V.disabled = !(a0.page > 1)),
        (Y.disabled = !(a0.page < a0.pages)),
        Z.datTat(a0.rows.length === 0),
        a0.rows.forEach((a2, a3) => {
          let a4 = C.dongKd(
            J,
            F,
            [
              E.typeName(a2.type),
              o(a2.start),
              a1[a2.state] || "",
              a2.groom,
              a2.bride,
              String(a2.channel),
            ],
            a3 === a0.selected,
          );
          ((a4.dataset.vlTap = "1"), a4.addEventListener("click", () => G().select(a3)));
        }),
        I.capNhat(!0));
    }));
}
export { R as a, U as b };
