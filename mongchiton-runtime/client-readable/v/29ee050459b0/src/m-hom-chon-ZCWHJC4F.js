import { d as c } from "./chunk-6W54ZZM5.js";
import { A as d, D as e, G as f, r as g, s as h } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { g as i, k as l } from "./chunk-ORHIC2PH.js";
import "./chunk-6KYLOUH7.js";
import "./chunk-UHNAHVYH.js";
import "./chunk-KWP3NJEU.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import "./chunk-QFW2SN56.js";
import "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import { x as m } from "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
var j = m("/res/data/ico_jpg/icon_"),
  G = 991607,
  k = 8;
function H(n, p, t, u) {
  let w = g("div", n, p);
  return (h(w, t), u.append(w), w);
}
function A(n) {
  let { bus: p } = n,
    t = null,
    u = null,
    w = () => n.game && n.game.items,
    y = (J) => (w() && w().def ? w().def(J) : void 0);
  function z() {
    let { res: J, ds: K, chon: M } = u;
    K.hint.textContent =
      "Chọn 1 trong " +
      J.items.length +
      " món rồi bấm Nhận (mỗi " +
      (J.box === G ? "đơn" : "hòm") +
      " nhận 1 món)";
    let P = M >= 0 ? J.items[M] : null,
      Q = P ? y(P.id) : null;
    ((K.ten.textContent = P
      ? "Đã chọn: " + (Q ? Q.name.replace(/"/g, "") : P.id) + (P.count > 1 ? "\x20x" + P.count : "")
      : "Chưa chọn món nào."),
      K.ten.classList.toggle("mhc-chua", !P),
      K.ten.classList.toggle("mhc-roi", !!P),
      K.nut.datTat(!P),
      K.luoi.ve());
  }
  function C(J, K) {
    let M = u && u.res.items[J],
      P = w();
    if (!M || !P || !P.def(M.id) || !P.tooltip) return;
    let Q = () =>
      P.describe({
        slot: 0,
        id: M.id,
        count: M.count,
        quality: 0,
        bind: M.bind,
        dur: 0,
        innate: 0,
        stars: [],
        opts: [],
        typeTip: 1,
      });
    P.tooltip.show(M.id, Q, K ? K.clientX : 0, K ? K.clientY : 0, { anchor: K && K.currentTarget });
  }
  function F(J, K) {
    t && t.el.remove();
    let P = J <= 4 ? 96 : J <= 6 ? 80 : 64,
      Q = P + 16,
      R = Math.min(J, k),
      Y = Math.ceil(J / R),
      Z = (R - 1) * Q + P,
      a0 = (Y - 1) * Q + P,
      a1 = Math.max(520, Z + 100),
      a2 = K && Y === 1 ? 70 : 0,
      a3 = 126 + a0 + 150 + 40 + a2,
      a4 = Math.round((1280 - a1) / 2),
      a5 = Math.max(8, Math.round((720 - a3) / 2)),
      a6 = d({
        tieuDe: "Hòm tự chọn",
        x: a4,
        y: a5,
        w: a1,
        h: a3,
        tieuDeW: 300,
        ten: "hom-chon",
        hoaVan: !1,
      }),
      a7 = a6.el,
      a8 = {};
    a8.hint = H("mhc-t", "", { x: a4 + 20, y: a5 + 66, w: a1 - 40, h: 52 }, a7);
    let a9 = a5 + 124;
    (e({ x: a4 + 20, y: a9, w: a1 - 40, h: a0 + 40 + a2, vao: a7 }),
      (a8.luoi = c({
        x: a4 + Math.round((a1 - Z) / 2),
        y: a9 + 20,
        cot: R,
        hang: Y,
        co: P,
        buocX: Q,
        buocY: Q,
        tong: J,
        vao: a7,
        layDo: (aa) => {
          let ab = u && u.res.items[aa],
            ac = ab ? y(ab.id) : null;
          return ab
            ? {
                hinh: ac && ac.icon > 0 ? "" + j + ac.icon + ".jpg" : "",
                so: ab.count > 1 ? ab.count : "",
                pc: ac && ac.quality >= 2 ? ac.quality : "",
                khoa: !!ab.bind,
                chon: u.chon === aa,
                nhan: ac ? ac.name : String(ab.id),
              }
            : {};
        },
        onBam: (aa) => {
          u && aa < u.res.items.length && ((u.chon = aa), z());
        },
        onGiu: (aa, ab) => C(aa, ab),
      })),
      a7.append(a8.luoi.el),
      (a8.ten = H(
        "mhc-t mhc-ten mhc-chua",
        "",
        { x: a4 + 20, y: a9 + a0 + 52 + a2, w: a1 - 40, h: 30 },
        a7,
      )),
      (a8.nut = f({
        chu: "Nhận",
        kieu: "vang",
        x: a4 + Math.round((a1 - 200) / 2),
        y: a9 + a0 + 90 + a2,
        w: 200,
        h: 65,
        vao: a7,
        onBam: () => {
          if (u && u.chon >= 0) {
            let { res: aa, take: ab, chon: ac } = u;
            (a6.an(), ab(aa.box, aa.slot, ac));
          }
        },
      })),
      (t = a6),
      (t.ds = a8),
      (t.n = J + ":" + a2),
      (a8.pv = H(
        "mhc-pv",
        "",
        { x: a4 + Math.round((a1 - Z) / 2), y: a9 + 20 + a0 + 6, w: Z, h: a2 - 8 },
        a7,
      )),
      (t.cot = { BUOC: Q, CO: P }),
      (t.titleEl = a6.tieuDe));
  }
  p.on("twitchgift:choose", (J) => {
    n.addStyle && n.addStyle("css/m/hom-chon.css");
    let K = J.res.items.length,
      M = J.res.items.some((Q) => i(Q.id) > 0);
    ((!t || t.n !== K + ":" + (M && K <= k ? 70 : 0)) && F(K, M && K <= k),
      (u = { res: J.res, take: J.take, chon: -1, ds: t.ds }));
    let P = y(J.res.box);
    (t.tieuDe(P ? P.name.replace(" (tự chọn)", "") : "Hòm tự chọn"),
      t.ds.pv.replaceChildren(),
      J.res.items.forEach((Q, R) => {
        let T = i(Q.id);
        if (T > 0 && t.n.endsWith(":70")) {
          let U = h(g("div", "mhc-pv-o"), { x: R * t.cot.BUOC, y: 0, w: t.cot.CO, h: 62 });
          (U.appendChild(l(T, "mhc-pv-img")), U.classList.add("it-tip-fx"), t.ds.pv.append(U));
        }
      }),
      t.ds.luoi.datTong(K),
      t.ds.luoi.sangTrang(0),
      z(),
      t.hien());
  });
  let I = () => t && t.an();
  (p.on("item:bag-closed", I),
    p.on("self:info", I),
    p.on("net:state", (J) => J && J.state === "closed" && I()));
}
export { A as dung };
