import { a as c, d, g as e, h as f } from "./chunk-PPRKYOM2.js";
import { i as g, j as h, k as i, q as k, r as m } from "./chunk-QOWQA7Q5.js";
import { c as n, d as o, e as p, g as r } from "./chunk-LZPSIOZB.js";
import { b as s } from "./chunk-HK34K3E6.js";
import { a as t } from "./chunk-XJZTMF5B.js";
import { n as u } from "./chunk-KSZHFDRR.js";
import { a as v } from "./chunk-KWP3NJEU.js";
import { l as y, m as A } from "./chunk-PI46AC43.js";
var x = Object.freeze({
    确定购买: "Đồng ý mua",
    确定: "Đồng ý",
    取消: "Hủy",
    购买: "Mua",
    "价格：": "Giá:",
  }),
  S = Object.freeze({ List: 2840, Buy: 2841 }),
  C = Object.freeze({ List: 2850, On: 2851 }),
  ee = Object.freeze({ 1: "TPoint", 2: "TPoint khóa" });
function te(B) {
  let D = B.u32(),
    H = [];
  for (let L = B.u16(); L > 0 && !B.bad; L--)
    H.push({
      id: B.i32(),
      item: B.i32(),
      name: B.str(),
      iconBig: B.i32(),
      money: B.u8(),
      price: B.i32(),
      total: B.i32(),
      left: B.i32(),
      hours: B.i32(),
      perRole: B.i32(),
      roleLeft: B.i32(),
      bind: B.u8() !== 0,
      origin: B.i32(),
      saleTotal: B.i32(),
      saleLeft: B.i32(),
      hidden: !1,
    });
  if (!B.bad && B.left > 0)
    for (let N = B.u16(); N > 0 && !B.bad; N--) {
      let O = B.i32();
      H.forEach((P) => {
        P.hidden = P.hidden || P.id === O;
      });
    }
  return { resetIn: D, rows: H };
}
var $ = "Trân Phẩm",
  pe = "Cửa hàng hạn giờ — mỗi ngày bán số lượng có hạn",
  de = "Mỗi ngày mỗi món chỉ bán số lượng có hạn cho cả máy chủ, ai mua trước được trước.",
  ue = "Đặt lại lúc 0 giờ, còn: ",
  he = 5000,
  be = "Đã bán hết",
  ne = 200,
  ge = 532;
function xe(B, D) {
  return "Hôm nay đã bán: " + Math.max(B, 0) + "/" + D;
}
function oe(B, D) {
  return "Cả đợt còn: " + Math.max(B, 0) + "/" + D;
}
function ye(B) {
  return B.perRole > 0 && !(B.total > 0) && !(B.saleTotal > 0);
}
function le(B, D, H = !1) {
  return "Mỗi người " + (H ? "cả đợt" : "mỗi ngày") + " còn: " + B + "/" + D;
}
function Le(B, D) {
  return (
    x["确定购买"] +
    "\x20" +
    B.name +
    "\x20x" +
    D +
    ",\x20" +
    x["价格："] +
    "\x20" +
    B.price * D +
    "\x20" +
    (ee[B.money] || "") +
    "?"
  );
}
function Oe(B) {
  return B > 0 ? (B % 24 === 0 ? B / 24 + " ngày" : B + " giờ") : "Vĩnh viễn";
}
function se(B) {
  let D = Math.max(0, Math.floor(B)),
    H = (I) => String(I).padStart(2, "0");
  return H(Math.floor(D / 3600)) + ":" + H(Math.floor((D % 3600) / 60)) + ":" + H(D % 60);
}
v({
  name: "flashshop",
  init(D) {
    D.addStyle("css/flashshop.css");
    let { bus: P, socket: T } = D,
      a0 = p(D.ui, "mt-shop fs-shop", $, "panel_btn"),
      a1 = a0.body,
      a2 = o("mt-c-red fs-note", de, 10, 4),
      a3 = n(t("div", "mt-list mt-scroll mt-shop-list"), 12, 24),
      a4 = o("mt-c-orange fs-reset", ue, 10, 407),
      a5 = o("mt-c-white fs-reset", "", 175, 407);
    a1.append(a2, n(t("div", "mt-box mt-shop-box"), 10, 22), a3, a4, a5);
    let a6 = [],
      a7 = 0,
      a8 = 0,
      a9 = 0,
      aa = null;
    function ab() {
      ((a9 = performance.now()), T.send(S.List, () => {}));
    }
    function ac() {
      let an = (a7 - performance.now()) / 1000;
      a5.textContent = se(an);
      for (let ao of a3.querySelectorAll(".mall-row-reset")) ao.textContent = k(an * 1000);
      (an <= 0 || performance.now() - a9 >= he) && ab();
    }
    function ad(an, ao, ap = $) {
      (aa && aa.close(),
        ao > 0 &&
          (aa = r(
            D.ui,
            ap,
            [Le(an, ao)],
            [
              { label: x["确定"], run: () => am.send(an, ao) },
              { label: x["取消"], run: () => {} },
            ],
          )));
    }
    function af(an, ao = $) {
      let ap = D.game.mall,
        aq = an.perRole > 0 ? Math.min(an.left, an.roleLeft) : an.left;
      (ap &&
        typeof ap.showBuy == "function" &&
        ap.showBuy({
          itemId: an.item,
          name: an.name,
          iconBig: an.iconBig,
          price: an.price,
          effect: "",
          money: an.money,
          left: aq,
          buy: (ar) => am.ask(an, ar, ao),
        }) === !0) ||
        am.ask(an, 1, ao);
    }
    function ag(an) {
      let ao = an.origin > an.price,
        ap = s(t("div", ao ? "mall-row is-limited is-off" : "mall-row is-limited")),
        aq = t("div", "mall-row-icon");
      (e(aq, an.iconBig), A(aq, () => (an.item > 0 ? { id: an.item, hours: an.hours } : null)));
      let ar = t("div", "mall-row-desc"),
        as = D.game.items;
      f(ar, (as && as.store && as.store.desc(an.item)) || "");
      let at = ye(an);
      an.perRole > 0 && !at && ar.prepend(t("div", "fs-row-role", le(an.roleLeft, an.perRole)));
      let au = an.hours > 0 ? an.name + "\x20(" + Oe(an.hours) + ")" : an.name,
        av = t("span", "mall-label mall-row-name", au);
      ((av.title = au),
        ap.append(
          t("div", "mall-row-slot"),
          aq,
          t("div", "mall-row-line"),
          av,
          t("span", "mall-label mall-row-price-label", g),
          t("span", "mall-ico mall-row-ico " + (c[an.money] || "")),
          t("span", "mall-label mall-row-price", String(an.price)),
          t(
            "span",
            "mall-label mall-row-bought",
            an.total > 0
              ? xe(an.total - an.left, an.total)
              : at
                ? le(an.roleLeft, an.perRole, !0)
                : oe(an.saleLeft, an.saleTotal),
          ),
          ...(an.total > 0
            ? [t("span", "mall-label mall-row-reset", k(a7 - performance.now()))]
            : []),
          ar,
        ),
        an.total > 0 &&
          an.saleTotal > 0 &&
          ar.prepend(t("div", "fs-row-role", oe(an.saleLeft, an.saleTotal))),
        ao &&
          ap.append(t("span", "mall-row-origin", h + "：" + an.origin), t("div", "mall-row-off")));
      let aw = an.left <= 0,
        ax = an.perRole > 0 && an.roleLeft <= 0,
        ay = d("mall-btn mall-row-buy", aw ? be : ax ? m : i, () => af(an));
      return ((ay.disabled = aw || ax), ap.append(ay), ap);
    }
    function ah(an) {
      let ao = an.querySelector(".mall-row-desc"),
        ap = ao.offsetTop + 33,
        aq = 0,
        ar = 1 / 0,
        as = 0;
      for (let av of ["mall-row-price", "mall-row-origin", "mall-row-bought", "mall-row-reset"]) {
        let aw = an.querySelector("." + av);
        aw &&
          aw.offsetLeft + aw.offsetWidth > ne &&
          ((aq = Math.max(aq, aw.offsetLeft + aw.offsetWidth)),
          (ar = Math.min(ar, aw.offsetTop + 4)),
          (as = Math.max(as, aw.offsetTop + aw.offsetHeight - 2)));
      }
      if (aq === 0) return;
      let at = t("div", "fs-desc-gap");
      at.style.height = Math.max(0, ar - ap) + "px";
      let au = t("div", "fs-desc-wrap");
      ((au.style.width = Math.min(aq + 6, ge) - ne - 2 + "px"),
        (au.style.height = as - Math.max(ar, ap) + "px"),
        ao.prepend(at, au));
    }
    function ai() {
      let an = a6.map(ag);
      (a3.replaceChildren(...an), an.forEach(ah), y(a6.map((ao) => ao.item)));
    }
    let aj = !1;
    function ak() {
      let an = D.game.items;
      (!aj &&
        an &&
        typeof an.onChange == "function" &&
        ((aj = !0),
        an.onChange((ao) => {
          (ao === "desc" || ao === "defs") && a0.isOpen() && a6.length > 0 && am.render();
        })),
        a0.open(),
        a3.replaceChildren(),
        ab(),
        clearInterval(a8),
        (a8 = setInterval(ac, 1000)));
    }
    a0.onClose = () => {
      (clearInterval(a8), (a8 = 0), aa && (aa.close(), (aa = null)));
    };
    let al = u({
      key: "flashshop",
      order: 2.5,
      className: "ev-flashshop",
      label: $,
      tip: () => pe,
      onClick: () => (a0.isOpen() ? a0.close() : ak()),
    });
    (T.on(C.On, (an) => {
      let ao = an.u8() !== 0;
      an.bad || (al.show(ao), ao || a0.close());
    }),
      T.on(C.List, (an) => {
        let ao = te(an);
        an.bad ||
          (P.emit("flashshop:list", ao.rows),
          a0.isOpen() &&
            ((a6 = ao.rows.filter((ap) => !ap.hidden)),
            (a7 = performance.now() + ao.resetIn * 1000),
            (a5.textContent = se(ao.resetIn)),
            am.render()));
      }),
      D.onKey("Escape", () => a0.close()),
      P.on("net:state", ({ state: an }) => {
        an === "closed" && (a0.close(), al.show(!1));
      }));
    let am = {
      open: ak,
      list: () => T.send(S.List, () => {}),
      win: a0.win,
      frame: a0,
      rows: () => a6,
      isOpen: () => a0.isOpen(),
      resetMs: () => a7 - performance.now(),
      buy: af,
      render: ai,
      ask: ad,
      send: (an, ao) => T.send(S.Buy, (ap) => ap.i32(an.id).u16(Math.min(ao, 65535))),
    };
    D.game.flashshop = am;
  },
});
export {
  x as a,
  $ as b,
  de as c,
  ue as d,
  be as e,
  xe as f,
  oe as g,
  ye as h,
  le as i,
  Le as j,
  Oe as k,
  se as l,
};
