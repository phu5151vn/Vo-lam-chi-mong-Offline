import { a as f } from "./chunk-Q5AQQHQ5.js";
import { j as h } from "./chunk-2RNPHYRH.js";
import { a as i } from "./chunk-VJNV44KA.js";
import { a as j, b as l } from "./chunk-ASOPM3FN.js";
import { y as n, z as o } from "./chunk-QMGGJAR7.js";
import { a as p } from "./chunk-NR7G7JTR.js";
import { a as q, b, c as s, d as t, e as z } from "./chunk-TALRHGFH.js";
import { m as F } from "./chunk-PI46AC43.js";
import { d as H } from "./chunk-77CHULEZ.js";
import { s as J, v } from "./chunk-ENOQP7AN.js";
var P = 6,
  L = 38,
  y = Object.freeze({
    copper: [
      { text: "[Đồng] Nhận được khi hoàn thành nhiệm vụ, tiêu diệt quái\n", tone: "is-green" },
      { text: "Đồng dùng để mua các loại vũ khí, phòng cụ, trang sức, thuốc.v.v...ở các tiệm NPC" },
    ],
    locked: [
      {
        text: "[Tpoint khóa] Nhận được khi đạt thành tựu mới hoặc nhận phần thưởng online hàng tháng\nTham gia nhiều hoạt động của game cũng có thể nhận được\n",
        tone: "is-green",
      },
      { text: "Tpoint khóa có thể mua các loại đạo cụ khóa trong cửa hàng" },
    ],
  }),
  A = [
    { key: "gold", label: "TPoint" },
    { key: "locked", label: "TPoint khóa" },
  ],
  M = class extends f {
    constructor(K, Q, R, U) {
      (super(K, { className: "it-bag", title: "Hành lý", onClose: () => this.afterClose() }),
        (this.store = Q),
        (this.actions = R),
        (this.ui = U),
        (this.page = 0),
        (this.tabs = q("div", "it-tabs it-bag-tabs")),
        this.body.appendChild(this.tabs),
        this.body.appendChild(q("div", "it-bag-bg")),
        (this.countText = q("span", "it-bag-count", "0/30")),
        this.body.appendChild(this.countText));
      let W = q("div", "it-bag-slots");
      this.bagViews = [];
      for (let a0 = 0; a0 < n; a0++) {
        let a1 = j("it-bslot");
        ((a1.root.style.left = (a0 % P) * L + "px"),
          (a1.root.style.top = Math.floor(a0 / P) * L + "px"),
          R.bind(a1),
          W.appendChild(a1.root),
          this.bagViews.push(a1));
      }
      (this.body.appendChild(W),
        this.body.appendChild(b("it-btn it-bag-sort", "Sắp xếp", "", () => Q.sort())));
      let Y = q("span", "it-money-label", "Đồng");
      (H(Y, y.copper),
        this.body.appendChild(Y),
        this.body.appendChild(q("span", "it-money-icon")),
        (this.copperValue = q("span", "it-money-value", "0")),
        this.body.appendChild(this.copperValue));
      let Z = A.map((a2, a3) => {
        let a4 = q("span", "it-wallet-label it-wallet-l" + (a3 + 2), a2.label);
        return (
          y[a2.key] && H(a4, y[a2.key]),
          this.body.appendChild(a4),
          this.body.appendChild(q("span", "it-wallet-icon it-wallet-i" + (a3 + 2))),
          this.body.appendChild(q("span", "it-wallet-value it-wallet-v" + (a3 + 2), "0"))
        );
      });
      (Q.bus.on("wallet:state", (a2) => {
        A.forEach((a3, a4) => {
          Z[a4].textContent = h(Number(a2[a3.key]) || 0);
        });
      }),
        Q.onChange((a2) => {
          this.visible &&
            ((a2 === "bag" || a2 === "defs" || a2 === "cooldown" || a2 === "self") &&
              this.renderBag(),
            a2 === "self" && this.renderMoney(),
            (a2 === "bag" || a2 === "self" || a2 === "cooldown") && U.tooltip.refresh());
        }));
    }
    ["open"]() {
      (this.visible || (this.page = 0), super.open(), this.render());
    }
    ["toggle"]() {
      this.visible && !J(this.root) ? this.close() : this.open();
    }
    ["afterClose"]() {
      (this.ui.tooltip.hide(),
        this.ui.menu.hide(),
        this.store.bus &&
          typeof this.store.bus.emit == "function" &&
          this.store.bus.emit("item:bag-closed", {}));
    }
    ["render"]() {
      (this.renderBag(), this.renderMoney());
    }
    ["renderTabs"]() {
      let K = this.store.pages;
      (this.page >= K && (this.page = K - 1), t(this.tabs));
      for (let Q = 0; Q < K; Q++) {
        let R = b("it-tab" + (Q === this.page ? " is-down" : ""), String(Q + 1), "", () => {
          ((this.page = Q), this.renderBag());
        });
        (R.addEventListener("dragover", (U) => {
          this.ui.drag.from !== 0 &&
            this.page !== Q &&
            (U.preventDefault(), (this.page = Q), this.renderBag());
        }),
          this.tabs.appendChild(R));
      }
      K < o && this.tabs.appendChild(b("it-tab", "Mở Rộng", "", () => this.ui.expand.show()));
    }
    ["renderBag"]() {
      this.renderTabs();
      let K = this.store,
        Q = K.pageStart(this.page),
        R = Date.now(),
        U = 0;
      for (let W = 0; W < this.bagViews.length; W++) {
        let Y = this.bagViews[W];
        Y.slot = Q + W;
        let Z = K.slots.get(Y.slot) || null;
        Y.root.dataset.item = Z ? String(Z.id) : "";
        let a0 = Z ? K.def(Z.id) : void 0,
          a1 = Z ? K.cooldowns.get(Z.id) : void 0;
        (Z && U++,
          l(Y, a0, Z, {
            cooldownLeft: Z ? K.cooldownLeft(Z.id, R) : 0,
            cooldownTotal: a1 ? a1.total : 0,
            unfit: !!a0 && this.actions.unfit(a0),
          }));
      }
      this.countText.textContent = U + "/" + n;
    }
    ["renderMoney"]() {
      this.copperValue.textContent = h(this.store.copper);
    }
  },
  V = 1013,
  D = 9249,
  X = 731649;
function $(K) {
  return K > 7 ? X : K > 5 ? D : V;
}
function _(K, Q) {
  let R = K;
  return (
    Q.forEach((U, W) => {
      R = R.replace("$" + W, String(U));
    }),
    R
  );
}
var c = Object.freeze({
  title: i["BackpackExpandPanel#格数扩展"],
  need: i["BackpackExpandPanel#激活行囊X需要在背包中有X个“扩展符”"],
  ask: i["BackpackExpandPanel#请问您是要激活行囊X吗"],
  how: i["获得途径"],
  way1: i["1.参与线上活动获得"],
  way2: i["2.通过商城付费购买"],
  way3: i["3.击杀野外BOSS获得"],
  gain: i["激活后您将获得额外30个物品存储格"],
  buy: i["购买"],
  ok: i["确定"],
  cancel: i["取消"],
});
function G(K) {
  let Q = K.pages + 1,
    R = K.expandCosts.get(Q),
    U = R ? R.itemId : $(Q),
    W = R ? R.count : Q > 5 ? 1 : 0,
    Y = K.countOf(U),
    Z = K.def(U);
  return (
    Z || K.askDefs([U]),
    { page: Q, itemId: U, need: W, have: Y, enough: Y >= W, def: Z, normal: U === V, text: c }
  );
}
var O = class {
  constructor(K, Q, R) {
    ((this.store = Q),
      (this.env = R),
      (this.visible = !1),
      (this.page = 0),
      (this.itemId = 0),
      (this.root = q("div", "it-prompt it-expand hidden")));
    let U = q("div", "it-prompt-head it-skin");
    (U.appendChild(q("span", "it-prompt-title", c.title)),
      U.appendChild(b("it-close", "Đóng", "", () => this.hide())),
      this.root.appendChild(U));
    let W = q("div", "it-prompt-body it-expand-body it-skin");
    ((this.tip = q("div", "it-expand-l it-expand-need")),
      (this.name = q("div", "it-expand-l it-expand-name")),
      W.appendChild(this.tip),
      W.appendChild(this.name),
      W.appendChild(q("div", "it-expand-l it-expand-how", c.how)),
      W.appendChild(q("div", "it-expand-slot")),
      (this.icon = q("div", "it-expand-icon")),
      (this.count = q("div", "it-expand-count")),
      F(this.icon, () =>
        this.itemId > 0 ? { id: this.itemId, count: Math.max(Q.countOf(this.itemId), 1) } : null,
      ),
      W.appendChild(this.icon),
      W.appendChild(this.count),
      W.appendChild(q("div", "it-expand-l it-expand-way it-expand-way1", c.way1)),
      W.appendChild(q("div", "it-expand-l it-expand-way it-expand-way2", c.way2)),
      (this.way3 = q("div", "it-expand-l it-expand-way it-expand-way3", c.way3)),
      W.appendChild(this.way3),
      (this.buyBtn = b("it-btn it-expand-buy", c.buy, "", () => this.env.quote(this.itemId))),
      W.appendChild(this.buyBtn),
      (this.ask = q("div", "it-expand-l it-expand-ask")),
      W.appendChild(this.ask),
      W.appendChild(q("div", "it-expand-l it-expand-gain", c.gain)),
      (this.okBtn = b("it-btn2 it-expand-ok", c.ok, "", () => this.submit())),
      W.appendChild(this.okBtn),
      W.appendChild(b("it-btn2 it-expand-cancel", c.cancel, "", () => this.hide())),
      this.root.appendChild(W),
      K.appendChild(this.root),
      Q.onChange((Y) => {
        this.visible && (Y === "bag" || Y === "defs" || Y === "expand") && this.render();
      }));
  }
  ["show"]() {
    ((this.visible = !0), s(this.root, !1), this.render(), v(this.root));
  }
  ["render"]() {
    let { page: K, itemId: Q, need: R, have: U, enough: W, def: Y, normal: Z } = G(this.store);
    ((this.page = K),
      (this.itemId = Q),
      (this.tip.textContent = _(c.need, [K, R, Y ? Y.name : ""])),
      this.tip.classList.toggle("is-lack", !W),
      (this.name.textContent = Y ? Y.name : ""),
      this.name.classList.toggle("is-wide", !Z),
      z(this.icon, Y ? p(Y.icon) : ""),
      this.icon.classList.toggle("is-lack", !W),
      (this.count.textContent = U > 0 ? String(U) : ""),
      s(this.way3, !Z),
      s(this.buyBtn, Q === X),
      (this.ask.textContent = _(c.ask, [K])),
      (this.okBtn.disabled = !W));
  }
  ["submit"]() {
    !this.visible || this.okBtn.disabled || (this.hide(), this.store.expand());
  }
  ["hide"]() {
    this.visible && ((this.visible = !1), s(this.root, !0));
  }
};
export { y as a, M as b, X as c, _ as d, G as e, O as f };
