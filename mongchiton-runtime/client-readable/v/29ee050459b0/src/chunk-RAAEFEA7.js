import { a as c, b as d, d as e, e as f, f as g, g as j } from "./chunk-MOHWK6DE.js";
import { a as k, c as n, e as o } from "./chunk-XJZTMF5B.js";
import { a as p } from "./chunk-GWQED2RM.js";
import { f as q } from "./chunk-I2U25YQQ.js";
import { t as r, u as t } from "./chunk-ENOQP7AN.js";
function K(v, w, x, z) {
  if (!Array.isArray(v) || !x || !x.name || (x.id > 0 && x.id === z)) return;
  let B = 0;
  for (; B < v.length && B < 2 && (v[B].label === "Xem tin" || v[B].label === "Mật");) B++;
  v.splice(B, 0, { label: p["加友"], run: () => w.emit("social:add-friend", { name: x.name }) });
}
function ie(v, w) {
  return {
    label: p["双修"],
    run: () => v.emit("dazuo:pair", { kind: "dual", id: w, handled: !1 }),
  };
}
var h = "：",
  te = 10;
function oe(v, w, x, z) {
  if (w.id <= 0 || w.name === "") return;
  let B = [
    { label: p["送花"], run: () => v.bus.emit("social:send-flower", { id: w.id, name: w.name }) },
  ];
  (v.bus.emit("social:name-menu", { id: w.id, name: w.name, items: B }),
    K(B, v.bus, w, v.game.self ? v.game.self.id : 0),
    q(v.ui, x, z, B));
}
function re(J, Q) {
  let U = Q.t,
    V = j(J.ui, "plain", "fe-apply-win", U("#举办婚宴")),
    a0 = [];
  {
    let aq = V.body;
    (aq.append(k("div", "fe-bg fe-bg-apply")),
      aq.append(c(e("fe-glow fe-lead1 fe-c-white", d(U("MarriageWeddingPanel#婚宴信息"))), 15, 25)),
      aq.append(
        c(e("fe-glow fe-lead1 fe-c-green", d(U("MarriageWeddingPanel#婚宴信息2"))), 15, 120),
      ),
      aq.append(
        c(e("fe-glow fe-lead1 fe-c-yellow", d(U("MarriageWeddingPanel#婚宴信息3"))), 15, 233),
      ),
      aq.append(g("fe-glow fe-c-orange", U("#婚宴举办说明") + h, 15, 327)),
      aq.append(
        c(e("fe-glow fe-lead1 fe-c-white", d(U("MarriageWeddingPanel#婚宴信息4"))), 15, 345),
      ),
      [75, 185, 300].forEach((ar, as) => {
        let at = c(
          n("tm-btn fe-apply-btn", "secondButton", U("#申请举办"), () => {
            Q.send(1160, (au) => au.u8(as + 1));
          }),
          256,
          ar,
        );
        (a0.push(at), aq.append(at));
      }));
  }
  V.showButtons = (ar) => {
    for (let as of a0) as.classList.toggle("hidden", !ar);
  };
  let a1 = j(J.ui, "btn", "fe-gifts-win", U("#红包列表")),
    a2 = { page: 1, pages: 1 },
    a3 = k("div", "fe-gift-list"),
    a4 = k("div", "fe-page-count"),
    a5 = n("tm-small", "smallButton", U("#上一页"), () => ac(-1)),
    a6 = n("tm-small", "smallButton", U("#下一页"), () => ac(1)),
    a7 = c(k("div", "fe-text fe-center fe-gift-title"), 6, 264),
    a8 = g("fe-glow", "", 92, 289),
    a9 = g("fe-glow", "", 92, 310),
    aa = g("fe-glow", "", 92, 332);
  {
    let ar = a1.body;
    (ar.append(k("div", "fe-bg fe-bg-gifts")),
      ar.append(
        g("fe-glow fe-c-blue50", U("#宾客名称"), 35, 8),
        g("fe-glow fe-c-blue50", U("#等级"), 135, 8),
        g("fe-glow fe-c-blue50", U("#红包数额"), 196, 8),
      ));
    for (let au = 0; au < te; au++) ar.append(c(k("div", "fe-copper"), 176, 28 + au * 21));
    let as = k("div", "fe-pager");
    (as.append(a5, a4, a6),
      ar.append(a3, as, a7),
      ar.append(g("fe-glow", U("#总参与人次") + h, 12, 288), a8),
      ar.append(g("fe-glow", U("#总红包收益") + h, 12, 310), a9),
      ar.append(g("fe-glow", U("#剩余未领取") + h, 12, 332), aa),
      ar.append(g("fe-glow fe-c-red", U("#婚宴结束后结婚双方可各自领走一半红包"), 10, 358)));
    let at = c(
      n("tm-btn fe-mid-btn", "secondButton", U("#领取"), () => {
        (a1.close(), Q.send(1165));
      }),
      0,
      387,
    );
    ((at.style.left = ""), ar.append(at));
  }
  function ab(av) {
    ((a4.textContent = a2.page + "/" + a2.pages),
      o(a5, a2.page > 1),
      o(a6, a2.page < a2.pages),
      (a3.textContent = ""));
    for (let aw of av.rows) {
      let ax = k("div", "fe-gift-row");
      (ax.append(
        k("div", "fe-gift-name " + (aw.online ? "fe-c-white" : "fe-c-gray"), aw.name),
        k("div", "fe-gift-level", String(aw.level)),
        k("div", "fe-gift-copper", String(aw.copper)),
      ),
        ax.addEventListener("click", (ay) => oe(J, aw, ay.clientX, ay.clientY)),
        a3.append(ax));
    }
    ((a7.textContent = av.name),
      (a8.textContent = String(av.count)),
      (a9.textContent = String(av.sum)),
      (aa.textContent = String(av.mine)));
  }
  function ac(av) {
    let aw = a2.page + av;
    aw >= 1 && aw <= a2.pages && ((a2.page = aw), Q.send(1161, (ax) => ax.u8(aw)));
  }
  ((a1.onOpen = () => {
    ((a2.page = 1),
      (a2.pages = 1),
      ab({ name: "", count: 0, sum: 0, mine: 0, rows: [] }),
      Q.send(1161, (av) => av.u8(1)));
  }),
    (a1.update = (av) => {
      !a1.isOpen() || av.page !== a2.page || ((a2.pages = Math.max(av.pages, 1)), ab(av));
    }));
  let ad = j(J.ui, "btn", "fe-give-win", U("#参加婚宴")),
    ae = c(k("div", "fe-text fe-glow fe-center fe-c-orange fe-panel-title"), 6, 4),
    af = k("input", "fe-gift-input"),
    ag = g("fe-c-orange", "", 93, 230),
    ah = e("fe-tip fe-lead6 hidden", d(U("MarriageGiveCashGiftPanel#红包信息1"))),
    ai = 0;
  {
    let av = ad.body;
    ((af.type = "text"),
      (af.inputMode = "numeric"),
      (af.maxLength = 10),
      af.addEventListener("input", () => {
        af.value = af.value.replace(/[^0-9]/g, "");
      }),
      av.append(k("div", "fe-bg fe-bg-give"), ae),
      av.append(
        c(e("fe-glow fe-lead2 fe-c-red", d(U("MarriageGiveCashGiftPanel#赠送红包"))), 10, 100),
      ),
      av.append(g("fe-glow", U("#请输入您要赠送的红包铜钱数额") + h, 10, 163)),
      av.append(c(k("div", "fe-copper"), 68, 182), af),
      av.append(g("fe-glow", U("#今日累计赠出红包数") + h, 10, 209), ag),
      av.append(c(k("div", "fe-copper"), 68, 229)));
    let aw = c(
      n("tm-btn fe-mid-btn", "secondButton", U("#送上红包"), () => {
        let ax = Math.min(Number(af.value) || 0, 900000000);
        ai > 0 && (Q.send(1163, (ay) => ay.i32(ai).i32(ax)), Q.closeTablePanels());
      }),
      0,
      267,
    );
    ((aw.style.left = ""),
      aw.addEventListener("pointerenter", () => {
        let ax = aw.getBoundingClientRect(),
          ay = J.ui.getBoundingClientRect();
        (c(ah, ax.left - ay.left, ax.bottom - ay.top + 2),
          ah.classList.remove("hidden"),
          t(ah, ax));
      }),
      aw.addEventListener("pointerleave", () => ah.classList.add("hidden")),
      av.append(aw),
      J.ui.append(ah));
  }
  ad.show = (ax) => {
    (Q.closeTablePanels(),
      (ai = ax.feastId),
      (ae.textContent = ax.name),
      (ag.textContent = String(ax.gifts)),
      (af.value = String(ax.minCopper)),
      ad.open());
  };
  let aj = ad.close;
  ad.close = () => {
    (ah.classList.add("hidden"), aj());
  };
  let ak = j(J.ui, "btn", "fe-dine-win", U("#参加婚宴")),
    al = c(k("div", "fe-text fe-glow fe-center fe-c-orange fe-panel-title"), 6, 6),
    am = g("fe-glow", "", 162, 35),
    an = g("fe-c-orange", "", 92, 148),
    ao = g("fe-c-orange", "", 92, 195),
    ap = 0;
  {
    let ax = ak.body;
    (ax.append(k("div", "fe-bg fe-bg-dine"), al),
      ax.append(g("fe-glow", U("#本餐桌上现在食物人数") + h, 10, 35), am),
      ax.append(
        c(e("fe-glow fe-center fe-lead6 fe-c-red", d(U("MarriageDinePanel#婚宴信息"))), 10, 60),
      ),
      ax.append(c(e("fe-glow fe-lead6 fe-c-green", d(U("MarriageDinePanel#婚宴信息2"))), 10, 223)),
      ax.append(
        g("fe-glow", U("#今日食用婚宴所获得经验"), 10, 127),
        g("fe-glow", U("#今日食用婚宴所获得真气"), 10, 174),
      ),
      ax.append(c(k("div", "fe-copper"), 68, 147), c(k("div", "fe-copper"), 68, 193), an, ao));
    let ay = c(
      n("tm-btn fe-mid-btn", "secondButton", U("#食用餐桌上的菜肴"), () => {
        let az = ap;
        (Q.closeTablePanels(), Q.send(1164, (aA) => aA.i32(az)));
      }),
      0,
      267,
    );
    ((ay.style.left = ""), ax.append(ay));
  }
  return (
    (ak.show = (az) => {
      (Q.closeTablePanels(),
        f(ak.win, az.sys),
        (ap = az.tableId),
        (al.textContent = az.name),
        (am.textContent = String(az.left)),
        (an.textContent = String(az.exp)),
        (ao.textContent = String(az.zhenqi)),
        ak.open());
    }),
    (Q.closeTablePanels = () => {
      (ad.close(), ak.close());
    }),
    {
      apply: V,
      gifts: a1,
      give: ad,
      dine: ak,
      openHost() {
        let az = () => {
          ((r() && document.documentElement.classList.contains("vl-mw-compact")) ||
            ((V.win.dataset.place = "pair-left"), (V.win.dataset.placePair = ".fe-gifts-win")),
            V.open(),
            a1.open(),
            V.showButtons(!0));
        };
        V.isOpen() ? (V.close(), queueMicrotask(az)) : az();
      },
      toggleHelp() {
        (delete V.win.dataset.place, delete V.win.dataset.placePair, V.toggle(), V.showButtons(!1));
      },
      closeAll() {
        (V.close(), a1.close(), ad.close(), ak.close());
      },
    }
  );
}
export { ie as a, oe as b, re as c };
