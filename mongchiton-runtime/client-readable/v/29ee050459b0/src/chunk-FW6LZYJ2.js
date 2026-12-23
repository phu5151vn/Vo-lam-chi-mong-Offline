import { e } from "./chunk-HESLJQPC.js";
import { a as i } from "./chunk-DJ2JPWI3.js";
import { a as j } from "./chunk-Q5AQQHQ5.js";
import { a as l, c as m, n } from "./chunk-2RNPHYRH.js";
import { l as o } from "./chunk-NYNBJRZB.js";
import { a as p, b as q } from "./chunk-ASOPM3FN.js";
import { a as r, b as s, d as t } from "./chunk-TALRHGFH.js";
import { c as u, d as w } from "./chunk-PI46AC43.js";
var _ = 2,
  v = [1, 2, 3, 4],
  B = { 1: "Vũ khí", 3: "Trang sức", 4: "Thuốc", 5: "Tạp hóa" },
  k = 2,
  A = 105,
  H = 44,
  R = 800,
  I = class extends j {
    constructor(z, D, F, G) {
      (super(z, {
        className: "it-shop",
        title: "Giao dịch",
        skin: "panel-btn",
        onClose: () => this.afterClose(),
      }),
        (this.store = D),
        (this.actions = F),
        (this.ui = G),
        (this.party = 1),
        (this.list = []),
        (this.cells = []),
        (this.tabs = r("div", "it-tabs it-shop-tabs")),
        this.body.appendChild(this.tabs));
      let J = r("div", "it-shop-box it-skin");
      ((this.listBox = r("div", "it-shop-list")),
        J.appendChild(this.listBox),
        this.body.appendChild(J));
      let K = [
        s("it-btn2 it-shop-buy", "Mua", "Bấm vào một món hàng để mua", () => G.setMode("buy")),
        s("it-btn2 it-shop-sell", "Bán", "Bấm vào vật phẩm trong hành lý để bán", () =>
          G.setMode("sell"),
        ),
      ];
      (G.repair &&
        K.push(s("it-btn2 it-shop-repair", "Sửa", "Sửa trang bị đang mặc", () => G.repair())),
        i(this.body, "pan", K),
        this.root.addEventListener("dragover", (N) => {
          G.drag.from !== 0 && N.preventDefault();
        }),
        this.root.addEventListener("drop", (N) => {
          N.preventDefault();
          let P = G.drag.from;
          if (((G.drag.from = 0), P !== 0)) {
            if (o(P)) {
              G.notice("Hãy tháo trang bị xuống hành lý rồi mới bán");
              return;
            }
            G.sell(P);
          }
        }),
        D.onChange((N) => {
          N === "shop"
            ? this.onShop()
            : this.visible && (N === "self" || N === "defs") && this.render();
        }));
    }
    ["onShop"]() {
      if (!this.store.shop) {
        super.close();
        return;
      }
      ((this.party = this.store.sex === 1 ? 3 : 1), this.buildTabs(), this.open(), this.render());
    }
    ["afterClose"]() {
      (this.ui.tooltip.hide(), this.ui.setMode(""), this.store.closeShop());
    }
    ["buildTabs"]() {
      let z = this.store.shop;
      if ((t(this.tabs), !!z)) {
        if (z.shopType === _) {
          for (let D of v)
            this.tabs.appendChild(
              s("it-tab" + (D === this.party ? " is-down" : ""), m[D], "", () => {
                ((this.party = D), this.buildTabs(), this.render(), (this.listBox.scrollTop = 0));
              }),
            );
        } else
          B[z.shopType] && this.tabs.appendChild(s("it-tab is-down", B[z.shopType], "", () => {}));
      }
    }
    ["buildList"]() {
      let z = this.store,
        D = z.shop,
        F = [];
      if (!D) return F;
      for (let G of D.items) {
        let J = z.def(G.id);
        J && ((D.shopType === _ && J.party !== this.party) || F.push(G));
      }
      return (
        F.sort((K, N) => {
          let P = z.def(K.id),
            Q = z.def(N.id);
          return (
            P.limitGrade - Q.limitGrade ||
            P.position - Q.position ||
            P.party - Q.party ||
            K.id - N.id
          );
        }),
        F
      );
    }
    ["makeCell"](z) {
      let D = p("it-sslot");
      D.slot = z;
      let F = r("div", "it-shop-cell");
      ((F.style.left = (z % k) * A + "px"),
        (F.style.top = Math.floor(z / k) * H + "px"),
        F.appendChild(r("div", "it-shop-slot")),
        F.appendChild(D.root));
      let G = r("span", "it-shop-name");
      (F.appendChild(G),
        F.appendChild(r("span", "it-shop-price-bg it-skin")),
        F.appendChild(r("span", "it-shop-coin")));
      let J = r("span", "it-shop-price");
      F.appendChild(J);
      let K = { ...D, cell: F, name: G, price: J };
      return (this.bindCell(K), this.listBox.appendChild(F), K);
    }
    ["render"]() {
      let z = this.store;
      for (this.list = this.buildList(); this.cells.length < this.list.length;)
        this.cells.push(this.makeCell(this.cells.length));
      for (let D = 0; D < this.cells.length; D++) {
        let F = this.cells[D],
          G = this.list[D],
          J = G ? z.def(G.id) : void 0;
        (F.cell.classList.toggle("hidden", !J),
          q(F, J, null, { unfit: !!J && this.actions.unfit(J) }),
          (F.root.draggable = !1),
          (F.name.textContent = J ? J.name : ""),
          (F.price.textContent = G ? String(G.price) : ""));
      }
    }
    ["buy"](z) {
      let D = this.store,
        F = D.def(z.id);
      if (!F) return;
      let G = (N) => N * z.price + e(N * z.price);
      if (D.copper < G(1)) {
        this.ui.notice("Bạn không đủ tiền đồng!");
        return;
      }
      let J = Math.min(Math.floor(D.copper / z.price), 9999);
      for (; J > 1 && G(J) > D.copper;) J--;
      let K = Math.max(1, D.freeSlots()) * F.stack;
      this.ui.prompt.trade({
        title: "Mua hàng",
        name: F.name,
        color: l[1],
        def: F,
        price: z.price,
        total: (N) => N * z.price,
        tax: (N) => e(N * z.price),
        max: Math.max(1, Math.min(J, K, 9999)),
        value: 1,
        onOk: (N) => D.buy(z.id, N),
      });
    }
    ["bindCell"](z) {
      let D = this.ui,
        F = () => this.list[z.slot],
        G = (Q, U, V) => {
          let W = this.store.shop,
            X = {
              slot: W ? W.items.indexOf(Q) : -1,
              id: Q.id,
              count: 1,
              quality: 1,
              dur: 0,
              innate: 0,
              stars: [],
              opts: [],
              typeTip: 0,
            };
          D.tooltip.show(
            Q.id,
            () => {
              let Y = this.store,
                Z = Y.def(Q.id);
              return !Z || !Y.shop
                ? null
                : n(Z, X, {
                    level: Y.level,
                    sex: Y.sex,
                    party: Y.party,
                    desc: Y.desc(Q.id),
                    where: "bag",
                  });
            },
            U.clientX,
            U.clientY,
            { anchor: z.root, actions: V, compare: D.compareFor ? D.compareFor(X) : null },
          );
        },
        J = () => {
          let P = F();
          P &&
            (D.tooltip.hide(),
            this.buy(P),
            this.store.bus &&
              typeof this.store.bus.emit == "function" &&
              this.store.bus.emit("shop:item", { id: P.id }));
        },
        K = null,
        N = -1000000000;
      (z.cell.addEventListener("pointerdown", (P) => {
        K =
          P.pointerType === "touch"
            ? { id: P.pointerId, x: P.clientX, y: P.clientY, t: P.timeStamp, long: !1 }
            : null;
      }),
        z.cell.addEventListener("pointermove", (P) => {
          K &&
            P.pointerId === K.id &&
            Math.hypot(P.clientX - K.x, P.clientY - K.y) > w &&
            (K = null);
        }),
        z.cell.addEventListener("pointercancel", () => {
          K = null;
        }),
        z.cell.addEventListener("pointerup", (P) => {
          let Q = K;
          ((K = null),
            Q &&
              P.pointerId === Q.id &&
              !Q.long &&
              P.timeStamp - Q.t < u &&
              Math.hypot(P.clientX - Q.x, P.clientY - Q.y) <= w &&
              ((N = performance.now()), J()));
        }),
        z.cell.addEventListener("click", () => {
          performance.now() - N < R || J();
        }),
        z.cell.addEventListener("contextmenu", (P) => {
          if (P.pointerType !== "touch") return;
          (P.preventDefault(), K && (K.long = !0));
          let Q = F();
          Q && G(Q, P, [{ label: "Mua", action: () => this.buy(Q) }]);
        }),
        z.root.addEventListener("pointerenter", (P) => {
          let Q = F();
          Q && D.drag.from === 0 && P.pointerType !== "touch" && G(Q, P, null);
        }),
        z.root.addEventListener("pointermove", (P) => D.tooltip.move(P.clientX, P.clientY)),
        z.root.addEventListener("pointerleave", () => D.tooltip.hide()));
    }
  };
export { _ as a, v as b, B as c, I as d };
