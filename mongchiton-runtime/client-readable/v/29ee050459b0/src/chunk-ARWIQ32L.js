import { f as c } from "./chunk-6W54ZZM5.js";
import {
  $ as d,
  A as f,
  D as g,
  G as i,
  L as j,
  V as l,
  Z as m,
  _ as n,
  aa as p,
  n as q,
  r,
  s,
  v as t,
} from "./chunk-UM5DAVOV.js";
import { b as u, c as v } from "./chunk-VN7XARSE.js";
import {
  a as y,
  b as z,
  c as B,
  f as D,
  i as F,
  k as H,
  m as J,
  o as L,
  p as M,
  q as N,
  r as O,
  v as P,
  w as Q,
} from "./chunk-QOWQA7Q5.js";
import { e as S, g as U, h as V, i as W } from "./chunk-3OOPEHBK.js";
import { l as X, m as Y } from "./chunk-PI46AC43.js";
import { x } from "./chunk-DUIZS5LM.js";
var C = {
    [U]: "/art/program526/skin/ui.tse/ui.ico.money.silver.png",
    [V]: "/art/program526/skin/ui.tse/ui.ico.money.lijin.png",
  },
  Pn = 1000,
  An = [8, 347, 686],
  $n = { x: 89, y: 43, w: 1102, h: 646, tieuDeW: 385 },
  Kn = { x: 109, y: 124, w: 1062, h: 500 };
function jn(Z) {
  let a0 = f({ ...$n, tieuDe: Z.tieuDe, ten: Z.ten, onDong: Z.onDong });
  g({ ...Kn, vao: a0.el });
  let a1 = c({
    x: 111,
    y: 134,
    w: 1050,
    h: 431,
    dongCao: 137,
    khe: 10,
    kieu: "tron",
    ds: [],
    vao: a0.el,
    veDong: Z.veDong,
  });
  return (a0.them(s(r("div", "mnb-ke"), { x: 116, y: 574.5, w: 1048, h: 1 })), { w: a0, ds: a1 });
}
function Wn(Z) {
  let a0 = s(r("div", "mnb-the"), { x: An[Z.j], y: 0, w: 329, h: 137 });
  a0.dataset.row = String(Z.id);
  let a1 = Z.gioiHan ? 150 : 289,
    a2 = s(r("div", Z.ten.length * 9.6 > a1 ? "mnb-ten mnb-ten-dai" : "mnb-ten"), {
      x: 20,
      y: 4,
      w: a1,
      h: 40,
    });
  if ((a2.append(r("span", "", Z.ten)), a0.append(a2), Z.gioiHan)) {
    let a6 = Z.gioiHan.length > 2,
      a7 = s(r("div", a6 ? "mnb-gioi-han mnb-ba-dong" : "mnb-gioi-han"), {
        x: 170,
        y: a6 ? 3 : 9,
        w: 147,
        h: a6 ? 36 : 30,
      });
    (a7.append(
      ...Z.gioiHan.map((a8, a9) =>
        r("div", ["mnb-da-mua", "mnb-lam-moi", "mnb-moi-nguoi"][a9] || "", a8),
      ),
    ),
      a0.append(a7));
  }
  let a3 = s(r("div", "mnb-hinh"), { x: 10, y: 47, w: 80, h: 80 });
  (Z.iconBig > 0 &&
    (a3.style.backgroundImage =
      'url("' + x("/res/data/ico_big/ico" + Math.floor(Z.iconBig) + ".png") + "\x22)"),
    Y(a3, Z.tip),
    a0.append(a3),
    Z.xiangou && a0.append(s(r("div", "mnb-xiangou"), { x: 0, y: 39, w: 73, h: 47 })),
    Z.hot &&
      a0.append(s(r("div", "mnb-nhan mnb-hot"), { x: -8, y: Z.giam ? 80 : 107, w: 100, h: 27 })),
    Z.giam && a0.append(s(r("div", "mnb-nhan mnb-giam"), { x: -8, y: 107, w: 100, h: 27 })));
  let a4 = s(r("div", "mnb-gia"), { x: 110, y: 47, w: 209, h: 30 });
  a4.append(r("span", "mhl-nhan-tien mnb-gia-nhan", F), r("i", "mnb-xu"));
  let a5 = a4.lastChild;
  return (
    (a5.style.backgroundImage = 'url("' + x(C[Z.tien] || C[U]) + "\x22)"),
    Z.giam && a4.append(r("span", "mnb-so mnb-so-goc", String(Z.goc))),
    a4.append(r("span", "mnb-so", String(Z.gia))),
    a0.append(a4),
    a0.append(
      i({
        kieu: Z.vang ? "nho-vang" : "nho",
        chu: Z.chuMua,
        x: 100,
        y: 87,
        w: 219,
        h: 40,
        tat: Z.tat,
        onBam: Z.onMua,
      }),
    ),
    a0
  );
}
function Xn(Z) {
  let a0 = Z.game && Z.game.mall;
  if (!a0 || !a0.win || !a0.store) return;
  (Z.addStyle("css/m/hanh-ly.css"), Z.addStyle("css/m/nguyen-bao.css"));
  let { store: a1, win: a2 } = a0,
    { bus: a3 } = Z,
    a4 = z[0].tab,
    a5 = 1,
    a6 = D[0],
    a7 = m({
      tieuDe: y,
      ten: "mnb-cua-hang mnb-kd",
      the: z.map((aE) => aE.label),
      onChon: (aE) => az(z[aE].tab),
      onDong: () => aD(),
    }),
    a8 = d("mk-kd-bang mnb-vi", "", a7.duoiTrai),
    a9 = d("mk-kd-nhan", J, a8),
    aa = d("mk-kd-hang mnb-vi-so", "", a8),
    ab = r("i", "mnb-xu"),
    ac = d("mk-kd-so", "0", aa);
  aa.prepend(ab);
  let ad = p({
      kieu: "vang",
      chu: P,
      rong: !0,
      vao: a7.duoiTrai,
      onBam: () => a3.emit("topup:open", {}),
    }),
    ae = d("mk-kd-hang mk-kd-giua mnb-dau", "", a7.than),
    af = d("mk-kd-nhan mk-kd-mot", "", ae),
    ag = d("mk-kd-cam mk-kd-mot mnb-lam-moi-chung", "", ae),
    ah = n({ vao: a7.than, ten: "mnb-luoi" }),
    ai = d("mk-kd-hang mk-kd-giua mnb-day", "", a7.than),
    aj = d("mk-kd-hang mk-kd-giua mk-kd-gian mnb-trang", "", ai),
    ak = d("mk-kd-hang", "", aj);
  d("mk-kd-nhan", B, ak);
  let al = t(r("button", "mk-dien mk-kd-tha mnb-moi-kd"));
  ((al.type = "button"), al.setAttribute("aria-label", B));
  let am = r("span", "", "");
  (al.append(am), ak.append(al));
  let ao = d("mnb-ghi-kd", L, aj);
  al.addEventListener("click", () =>
    l({
      neo: al,
      w: Math.round((80 * q().hit) / 40),
      to: !0,
      chon: D.indexOf(a6),
      ds: D.map((aE) => ({
        chu: String(aE),
        onBam: () => {
          ((a6 = aE), (a5 = 1), ay());
        },
      })),
    }),
  );
  let ap = d("mk-kd-hang", "", aj),
    aq = (aE, aF, aG) => {
      let aH = t(r("button", "mk-kd-mui " + aE));
      return (
        (aH.type = "button"),
        aH.setAttribute("aria-label", aG),
        aH.addEventListener("click", () => {
          ((a5 += aF), ay());
        }),
        aH
      );
    },
    ar = aq("is-trai", -1, "Trang trước"),
    as = aq("is-phai", 1, "Trang sau"),
    at = d("mk-dien is-giua mnb-so-trang", "", ap);
  (ap.prepend(ar), ap.append(as));
  function au(aE, aF) {
    let aG = a1.limitOf(a4, aE.id),
      aH = !!aG && aG.left <= 0,
      aI = d("mk-kd-bang mnb-the-kd", "");
    aI.dataset.row = String(aE.id);
    let aJ = d("mk-o mk-kd-o-to mnb-hinh-kd", "", aI),
      aK = d("mk-o-hinh", "", aJ);
    (aE.iconBig > 0 &&
      (aK.style.backgroundImage =
        'url("' + x("/res/data/ico_big/ico" + Math.floor(aE.iconBig) + ".png") + "\x22)"),
      Y(aJ, () => (aE.itemId > 0 ? { id: aE.itemId } : null)),
      aG && d("mnb-xiangou", "", aJ),
      aE.hot ? d("mnb-nhan mnb-hot", "", aJ) : aE.off && d("mnb-nhan mnb-giam", "", aJ));
    let aL = d("mk-kd-cot mnb-the-cot", "", aI),
      aM = d("mk-kd-ten", aE.name, aI);
    (aI.prepend(aM), (aM.title = aE.name));
    let aN = d("mk-kd-hang mnb-gia-kd", "", aL),
      aO = r("i", "mnb-xu");
    return (
      (aO.style.backgroundImage = 'url("' + x(C[aF] || C[U]) + "\x22)"),
      aN.append(aO),
      aE.off && d("mk-kd-so mnb-so-goc", String(aE.origin), aN),
      d("mk-kd-so", String(aE.price), aN),
      aG && d("mk-kd-cam mnb-da-mua-kd", M(aG.bought, aG.limit), aI),
      p({
        kieu: aE.hot || aE.off ? "vang" : "to",
        chu: aH ? O : H,
        tat: aH,
        rong: !0,
        vao: aI,
        onBam: () => av(aE),
      }).classList.add("mnb-mua"),
      aI
    );
  }
  function av(aE) {
    let aF = a1.limitOf(a4, aE.id);
    a0.buyPanel.show({
      rowId: aE.id,
      itemId: aE.itemId,
      name: aE.name,
      iconBig: aE.iconBig,
      price: aE.price,
      effect: aE.effect,
      money: W(a4),
      left: aF ? aF.left : -1,
    });
  }
  function aw() {
    let aE = a4 === S;
    (ao.classList.toggle("hidden", !aE),
      ad.classList.toggle("hidden", aE),
      (a9.textContent = aE ? Q[V] : J),
      (ab.style.backgroundImage = 'url("' + x(C[aE ? V : U]) + "\x22)"),
      (ac.textContent = j(aE ? a1.wallet.locked : a1.wallet.gold)));
  }
  function ax() {
    let aE = -1;
    for (let aF of a1.rows(a4)) {
      let aG = a1.limitOf(a4, aF.id);
      aG && (aE < 0 || aG.resetIn < aE) && (aE = aG.resetIn);
    }
    return ((ag.textContent = aE >= 0 ? N(aE) : ""), aE);
  }
  function ay(aE = !1) {
    if (!a7.mo) return;
    let aF = z.findIndex((aL) => aL.tab === a4);
    (a7.the.datChon(aF), (af.textContent = z[aF].label));
    let aG = u(a1.rows(a4), a5, a6);
    a5 = aG.page;
    let aH = aG.rows;
    at.textContent = aG.page + "/" + aG.total;
    let aI = v(aG.page, aG.total);
    ((ar.disabled = !aI.prev), (as.disabled = !aI.next), (am.textContent = String(a6)));
    let aJ = W(a4),
      aK = d("mnb-luoi-noi", "");
    (aK.append(...aH.map((aL) => au(aL, aJ))),
      ah.noi.replaceChildren(aK),
      ah.capNhat(aE),
      X(aH.map((aL) => aL.itemId)),
      ax(),
      aw());
  }
  function az(aE) {
    z.some((aF) => aF.tab === aE) && (aE !== a4 && ((a4 = aE), (a5 = 1)), a1.requestList(a4), ay());
  }
  let aA = 0;
  function aB() {
    ax() === 0 && a1.requestList(a4);
  }
  function aC() {
    a7.mo ||
      ((a6 = D[0]),
      (a5 = 1),
      (a4 = z[0].tab),
      a7.hien(),
      (aA = setInterval(aB, Pn)),
      az(a4),
      a3.emit("audio:play", { id: "ui.open" }));
  }
  function aD() {
    (clearInterval(aA),
      (aA = 0),
      ah.noi.replaceChildren(),
      a3.emit("audio:play", { id: "ui.close" }));
  }
  ((a2.open = aC),
    (a2.close = () => a7.dong()),
    (a2.toggle = () => (a7.mo ? a7.dong() : aC())),
    (a2.selectTab = (aE) => {
      a7.mo && z.some((aF) => aF.tab === aE) && az(aE);
    }),
    (a2.root = a7.el),
    Object.defineProperty(a2, "visible", { get: () => a7.mo, configurable: !0 }),
    Object.defineProperty(a2, "tab", { get: () => a4, configurable: !0 }),
    a1.onChange((aE, aF) => {
      a7.mo &&
        ((aE === "list" || aE === "limits") && aF === a4
          ? ay(aE === "limits")
          : aE === "wallet"
            ? aw()
            : aE === "reset" && a7.dong());
    }));
}
export { $n as a, Kn as b, jn as c, Wn as d, Xn as e };
