import { a as d } from "./chunk-AU4XV7PM.js";
import { c as e, d as f, e as g, h } from "./chunk-LZPSIOZB.js";
import { b as i } from "./chunk-HK34K3E6.js";
import { a, c as j, d as l, e as m } from "./chunk-XJZTMF5B.js";
import { l as n, m as o } from "./chunk-PI46AC43.js";
import { m as q } from "./chunk-YHLXW6RY.js";
import { x as t } from "./chunk-DUIZS5LM.js";
var Lt = Object.freeze({ ShopList: 2160, ShopBuy: 2161 }),
  vt = Object.freeze({ ShopList: 2180, ShopBought: 2181 }),
  v = 1,
  at = 2,
  O = 1,
  ct = 2,
  lt = 3,
  w = 999,
  xt = 1;
function Ot(u) {
  let y = { sale: u.u8(), goods: u.u8(), balance: u.i32(), hash: u.u32(), same: !1, rows: null };
  if (((y.same = (u.u8() & xt) !== 0), !y.same)) {
    y.rows = [];
    for (let z = u.u8(); z > 0 && !u.bad; z--)
      y.rows.push({ id: u.i32(), item: u.i32(), price: u.i32() });
    for (let A of y.rows) {
      if (u.bad || u.left === 0) break;
      let B = { bind: u.u8() === 1, quality: u.u8(), stars: [], opts: [] };
      for (let C = u.u8(); C > 0 && !u.bad; C--) B.stars.push(u.u8());
      for (let D = u.u8(); D > 0 && !u.bad; D--) B.opts.push({ type: u.u8(), val: u.i32() });
      u.bad || (A.ware = B);
    }
  }
  return y;
}
function wt(u) {
  return { sale: u.u8(), balance: u.i32(), id: u.i32(), count: u.u16() };
}
var x = Object.freeze({
    [v]: Object.freeze({
      title: d["城战声望商店"],
      have: d["当前城战声望："],
      hint: d["等级达到60级后参加襄阳攻城战活动，可获得城战声望"],
      name: d["城战声望"],
      total: d["总计将花费城战声望："],
      left: d["当前城战声望剩余："],
    }),
    [at]: Object.freeze({
      title: d["论剑声望商店"],
      have: d["当前论剑声望："],
      hint: d["等级达到60级后参加跨服论剑台活动，可获得论剑声望"],
      name: d["论剑声望"],
      total: d["总计将花费论剑声望："],
      left: d["当前论剑声望剩余："],
    }),
  }),
  pt = Object.freeze([
    Object.freeze({ goods: O, label: d["装备类"] }),
    Object.freeze({ goods: ct, label: d["商城道具类"] }),
    Object.freeze({ goods: lt, label: d["其他类"] }),
  ]);
function rt(u, y) {
  return (
    (u.style.backgroundImage =
      y > 0 ? 'url("' + t("/res/data/ico_big/ico" + Math.floor(y) + ".png") + "\x22)" : ""),
    u
  );
}
function yt(u, y, z) {
  let A = u * y;
  return { total: A, lack: A > z };
}
function St(u, y, z) {
  return u.map((A) => {
    let B = y.get(A.id),
      C = !B && z ? z.def(A.item) : void 0;
    return {
      id: A.id,
      item: A.item,
      price: A.price,
      ware: A.ware,
      name: B ? B.name : C ? C.name : String(A.item),
      iconBig: B ? B.iconBig : C ? C.iconBig : 0,
      desc: B ? B.desc : "",
      useDesc: B ? B.useDesc : "",
    };
  });
}
function ut(u, y) {
  let z = u.ware && y ? y.def(u.item) : void 0;
  if (!z) return { id: u.item };
  let A = z.durability > 0 ? z.durability : 0,
    B = u.ware,
    C = {
      slot: 0,
      id: u.item,
      count: 1,
      quality: B.quality,
      bind: B.bind,
      dur: A,
      innate: 0,
      stars: B.stars,
      opts: B.opts,
      durMax: A,
      gems: [],
      cvType: 0,
      cvVal: 0,
      ascend: 0,
    };
  return { id: u.item, inst: C };
}
function Tt(a0, a1) {
  let a2 = g(a0, "mt-shop ps-shop", x[v].title, "panel_btn"),
    a3 = a2.body,
    a4 = { sale: v, goods: O, balance: 0 },
    a5 = new Map(),
    a6 = new Map(),
    a7 = [],
    a8 = e(a("div", "tm-tabs ps-tabs"), 10, 2),
    a9 = pt.map((aI) => {
      let aJ = j("tm-tab", "tabBarButton", aI.label, () => aG(aI.goods));
      return (a8.append(aJ), aJ);
    }),
    aa = f("mt-c-red ps-note", d["请勿囤积声望，声望会在每周一0点定时清空"], 250, 6);
  a3.append(a8, aa, e(a("div", "mt-box mt-shop-box"), 10, 22));
  let ab = e(a("div", "mt-list mt-scroll mt-shop-list"), 12, 24),
    ac = f("mt-c-orange", "", 10, 407),
    ad = f("mt-c-white", "0", 171, 407),
    ae = f("mt-c-white", "", 210, 407);
  a3.append(ab, ac, ad, ae);
  let af = a("div", "mt-pop hidden"),
    ag = g(af, "mt-buy", d["购买道具"], "sceondPanel_btn");
  (ag.win.classList.remove("hidden"),
    (ag.close = () => {
      let aI = !af.classList.contains("hidden");
      return (af.classList.add("hidden"), aI);
    }),
    a0.append(af));
  let ah = ag.body,
    ai = null,
    aj = e(a("div", "mt-buy-icon"), 21, 7);
  o(aj, () => (ai && ai.item > 0 ? ut(ai, a1.items()) : null));
  let ak = f("mt-c-blue", "", 90, 10),
    al = f("mt-c-white", "", 137, 30),
    am = f("mt-c-white", "", 137, 50),
    an = e(a("div", "mt-text mt-c-green mt-buy-effect"), 16, 78),
    ao = e(a("input", "mt-buy-count"), 124, 128);
  ((ao.type = "text"),
    (ao.inputMode = "numeric"),
    (ao.maxLength = String(w).length),
    (ao.autocomplete = "off"));
  let ap = a("span", "mt-c-orange mt-buy-label", ""),
    aq = a("span", "mt-buy-value", ""),
    ar = a("span", "mt-c-orange mt-buy-label", ""),
    as = a("span", "mt-buy-value", ""),
    au = e(a("div", "mt-text mt-buy-row"), 16, 154);
  au.append(ap, aq);
  let av = e(a("div", "mt-text mt-buy-row"), 16, 175);
  av.append(ar, as);
  let aw = f("mt-c-red hidden", "", 18, 207),
    ax = j("tm-btn mt-buy-ok", "secondButton", d["购买"], () => {
      let aI = ay();
      (ai && aI > 0 && a1.buy(ai.id, aI), ag.close());
    });
  ah.append(
    e(h("mt-bg-buy"), 6, 2),
    aj,
    ak,
    f("mt-c-orange", d["声望类型："], 90, 30),
    al,
    f("mt-c-orange", d["所需声望："], 90, 50),
    am,
    an,
    f("mt-c-orange", d["购买数量："], 16, 126),
    e(
      l("mt-step", "subButton", "Bớt 1", () => aA(-1)),
      91,
      128,
    ),
    ao,
    e(
      l("mt-step", "sumButton", "Thêm 1", () => aA(1)),
      172,
      128,
    ),
    au,
    av,
    aw,
    ax,
  );
  function ay() {
    let aI = Number.parseInt(ao.value, 10);
    return Number.isFinite(aI) && aI > 0 ? Math.min(aI, w) : 0;
  }
  function az() {
    if (!ai) return;
    let aI = yt(ai.price, ay(), a4.balance);
    ((aq.textContent = String(aI.total)),
      (as.textContent = String(a4.balance)),
      aw.classList.toggle("hidden", !aI.lack),
      m(ax, !aI.lack));
  }
  function aA(aI) {
    ((ao.value = String(Math.max(0, Math.min(ay() + aI, w)))), az());
  }
  (ao.addEventListener("input", () => {
    let aI = ao.value.replace(/[^0-9]/g, "");
    (aI !== ao.value && (ao.value = aI), az());
  }),
    ao.addEventListener("keydown", (aI) => aI.stopPropagation()));
  function aB(aI) {
    let aJ = x[a4.sale];
    ((ai = { id: aI.id, price: aI.price, item: aI.item, ware: aI.ware }),
      rt(aj, aI.iconBig),
      (ak.textContent = aI.name),
      (al.textContent = aJ.name),
      (am.textContent = String(aI.price)),
      (an.textContent = aI.useDesc),
      (ap.textContent = aJ.total),
      (ar.textContent = aJ.left),
      (aw.textContent = d["很抱歉，您的"] + aJ.name + d["不足"]),
      (ao.value = "1"),
      az(),
      af.classList.remove("hidden"));
  }
  function aC(aI) {
    let aJ = e(rt(a("div", "mt-shop-icon"), aI.iconBig), 16, 4),
      aK = aI.ware ? aI.ware.quality : 1;
    if (aK >= 2 && aK <= 4) {
      let aL = a("div", "mt-light mt-q" + aK);
      (aJ.append(aL), q(aL, aK));
    }
    return (o(aJ, () => (aI.item > 0 ? ut(aI, a1.items()) : null)), aJ);
  }
  function aD(aI) {
    let aJ = x[a4.sale],
      aK = i(a("div", "mt-shop-row")),
      aL = e(a("div", "mt-text ps-row-type"), 85, 31);
    aL.append(a("span", "mt-c-orange", d["声望类型："]), a("span", "mt-c-white", aJ.name));
    let aM = e(a("div", "mt-text mt-plain mt-shop-cost"), 85, 46);
    return (
      aM.append(
        a("span", "mt-c-orange", d["所需声望："]),
        a("span", "mt-c-white", String(aI.price)),
      ),
      aK.append(
        e(h("mt-shop-slot"), 14, 2),
        aC(aI),
        f("mt-c-white", aI.name, 85, 15),
        f("mt-c-green", aI.useDesc, 200, 0),
        e(a("div", "mt-text mt-c-white mt-shop-desc", aI.desc), 200, 40),
        aL,
        aM,
        e(
          j("tm-small", "smallButton", d["购买"], () => aB(aI)),
          538,
          36,
        ),
        e(h("mt-rule mt-shop-line"), 0, 100),
      ),
      aK
    );
  }
  function aE() {
    let aI = x[a4.sale];
    (a2.setTitle(aI.title),
      (ac.textContent = aI.have),
      (ae.textContent = aI.hint),
      (ad.textContent = String(a4.balance)));
    for (let [aJ, aK] of pt.entries())
      (a9[aJ].classList.toggle("is-active", aK.goods === a4.goods),
        a9[aJ].classList.toggle("is-down", aK.goods === a4.goods));
  }
  function aF(aI, aJ) {
    (a6.set(aI, aJ),
      aI === a4.sale &&
        ((a4.balance = aJ),
        (ad.textContent = String(aJ)),
        af.classList.contains("hidden") || az()));
  }
  function aG(aI) {
    ((a4.goods = aI), aE(), ab.replaceChildren(), a1.requestList(a4.sale, aI));
  }
  let aH = a2.close;
  return (
    (a2.close = () => ag.close() || aH()),
    {
      win: a2.win,
      frame: a2,
      rows: () => a7,
      send: a1.buy,
      pop: af,
      isOpen: a2.isOpen,
      buyOpen: () => !af.classList.contains("hidden"),
      view: a4,
      setData(aI) {
        a5 = new Map(aI.map((aJ) => [aJ.id, aJ]));
      },
      close: () => a2.close(),
      closeAll() {
        let aI = ag.close(),
          aJ = aH();
        return aI || aJ;
      },
      open(aI) {
        return x[aI]
          ? ((a2.isOpen() && a4.sale === aI) ||
              (ag.close(), (a4.sale = aI), (a4.balance = a6.get(aI) || 0), a2.open(), aG(O)),
            !0)
          : !1;
      },
      setBalance: aF,
      setList(aI, aJ, aK) {
        aI !== a4.sale ||
          aJ !== a4.goods ||
          !a2.isOpen() ||
          ((a7 = St(aK, a5, a1.items())),
          ab.replaceChildren(...a7.map(aD)),
          n(aK.map((aL) => aL.item)));
      },
      bought(aI, aJ) {
        aF(aI, aJ);
      },
    }
  );
}
export {
  Lt as a,
  vt as b,
  v as c,
  at as d,
  w as e,
  Ot as f,
  wt as g,
  x as h,
  pt as i,
  yt as j,
  ut as k,
  Tt as l,
};
