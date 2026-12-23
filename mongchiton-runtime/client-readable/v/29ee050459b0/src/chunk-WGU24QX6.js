import { a as c, b as d, c as e, d as f, e as h, g as k } from "./chunk-PPRKYOM2.js";
import {
  A as l,
  k as o,
  s as p,
  t as r,
  u as s,
  v as u,
  x as v,
  y as w,
  z,
} from "./chunk-QOWQA7Q5.js";
import { m as x } from "./chunk-PI46AC43.js";
import { v as y } from "./chunk-ENOQP7AN.js";
var g = 5000;
function nl(S, a0, a1) {
  let a2 = d("div", "mall-pop hidden"),
    a3 = d("div", "mall-buy"),
    a4 = d("div", "mall-buy-head mall-skin");
  a4.append(d("span", "mall-buy-title", p));
  let a5 = f("mall-close", "", () => au());
  (a5.setAttribute("aria-label", "Đóng"), a4.append(a5));
  let a6 = d("div", "mall-buy-body mall-skin");
  (a3.append(a4, a6), a2.append(a3), S.append(a2));
  let a7 = null,
    a8 = e(d("div", "mall-buy-icon"), 21, 7);
  x(a8, () => (a7 && a7.itemId > 0 ? { id: a7.itemId } : null));
  let a9 = e(d("span", "mall-label mall-buy-name", ""), 96, 18),
    aa = e(d("span", "mall-ico"), 131, 40),
    ab = e(d("span", "mall-label mall-buy-price", ""), 156, 40),
    ac = e(d("div", "mall-buy-effect", ""), 16, 78),
    ad = e(
      f("mall-step mall-step-sub", "", () => as(-1)),
      89,
      129,
    );
  ad.setAttribute("aria-label", "Bớt 1");
  let ae = e(d("input", "mall-buy-count"), 124, 130);
  ((ae.type = "text"), (ae.inputMode = "numeric"), (ae.maxLength = 6), (ae.autocomplete = "off"));
  let af = e(
    f("mall-step mall-step-sum", "", () => as(1)),
    172,
    129,
  );
  af.setAttribute("aria-label", "Thêm 1");
  let ag = d("div", "mall-buy-line mall-buy-total-row"),
    ah = d("span", "mall-buy-line-label", ""),
    ai = d("span", "mall-buy-line-value", "");
  ag.append(ah, ai);
  let aj = d("div", "mall-buy-line mall-buy-have-row"),
    ak = d("span", "mall-buy-line-label", ""),
    al = d("span", "mall-buy-line-value", "");
  aj.append(ak, al);
  let am = f("mall-link mall-buy-topup", u, () => a1.onTopup()),
    an = e(d("span", "mall-label mall-buy-left hidden", ""), 10, 198),
    ao = e(d("span", "mall-label mall-buy-lack hidden", ""), 10, 212),
    ap = f("mall-btn2 mall-buy-ok", o, () => {
      a7 && (a7.buy ? a7.buy(aq()) : a0.buy(a7.rowId, aq()), au());
    });
  a6.append(
    e(d("div", "mall-buy-bg"), 6, 2),
    a8,
    a9,
    e(d("span", "mall-label mall-buy-price-label", r), 96, 40),
    aa,
    ab,
    ac,
    e(d("span", "mall-label mall-buy-count-label", s), 10, 119),
    ad,
    ae,
    af,
    ag,
    aj,
    am,
    an,
    ao,
    ap,
  );
  function aq() {
    let av = parseInt(ae.value, 10);
    return Number.isFinite(av) && av > 0 ? av : 0;
  }
  function ar() {
    if (!a7) return;
    let av = a0.balance(a7.money),
      aw = a7.price * aq();
    ((ai.textContent = String(aw)), (al.textContent = String(av)));
    let ax = aw > av;
    (h(ao, !ax), (ap.disabled = ax || aq() < 1));
  }
  function as(av) {
    let aw = aq();
    (av < 0 && aw <= 0) || ((ae.value = String(Math.min(aw + av, g))), ar());
  }
  ae.addEventListener("input", () => {
    let av = ae.value.replace(/[^0-9]/g, ""),
      aw = av === "" ? 0 : parseInt(av, 10);
    ((ae.value = aw > g ? String(g) : av), ar());
  });
  function at(av) {
    ((a7 = av),
      k(a8, av.iconBig),
      (a9.textContent = av.name),
      (aa.className = "mall-ico " + c[av.money]),
      (ab.textContent = String(av.price)),
      (ac.textContent = av.effect),
      (ae.value = "1"),
      (ah.textContent = v(av.money)),
      (ak.textContent = w(av.money)),
      (ao.textContent = z(av.money)));
    let aw = av.left >= 0;
    (h(an, !aw),
      (an.textContent = aw ? l(av.left) : ""),
      a3.classList.toggle("is-limited", aw),
      h(a2, !1),
      ar(),
      y(a3));
  }
  function au() {
    a7 && ((a7 = null), h(a2, !0), ae.blur());
  }
  return (
    a0.onChange((av) => {
      av === "wallet" ? ar() : av === "reset" && au();
    }),
    {
      root: a2,
      get visible() {
        return a7 !== null;
      },
      get offer() {
        return a7;
      },
      show: at,
      close: au,
    }
  );
}
export { g as a, nl as b };
