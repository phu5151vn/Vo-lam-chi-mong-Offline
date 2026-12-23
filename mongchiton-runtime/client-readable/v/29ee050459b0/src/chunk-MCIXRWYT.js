import { a as f } from "./chunk-VJNV44KA.js";
import { a as h } from "./chunk-NR7G7JTR.js";
import { a as i, b as j, c as o, d as p, e as q } from "./chunk-TALRHGFH.js";
import { m as r } from "./chunk-PI46AC43.js";
import { c as s, g as t, h as u, i as y } from "./chunk-QFW2SN56.js";
import { r as z, u as A, v as D } from "./chunk-ENOQP7AN.js";
var m = 5,
  C = ["left", "top", "right", "bottom", "margin", "transform"],
  S = class {
    constructor(F) {
      ((this.root = i("div", "it-menu it-skin hidden")),
        (this.list = i("div", "it-menu-list")),
        this.root.appendChild(this.list),
        F.appendChild(this.root),
        (this.visible = !1),
        document.addEventListener(
          "pointerdown",
          (G) => {
            this.visible && !this.root.contains(G.target) && this.hide();
          },
          !0,
        ));
    }
    ["show"](F, G, H) {
      if (H.length === 0) {
        this.hide();
        return;
      }
      p(this.list);
      for (let X of H) {
        let Y = j("it-menu-item", X.label, "", () => {
          (this.hide(), X.action());
        });
        (X.key && (Y.dataset.key = X.key), this.list.appendChild(Y));
      }
      ((this.visible = !0), o(this.root, !1));
      let J = this.root.offsetWidth || 0,
        Q = this.root.offsetHeight || 0,
        R = typeof window < "u" ? window.innerWidth : 0,
        U = typeof window < "u" ? window.innerHeight : 0,
        V = R > 0 && F + m + J > R ? F - m - J : F + m,
        W = U > 0 && G + m + Q > U ? G - m - Q : G + m;
      ((this.root.style.left = Math.max(0, V) + "px"),
        (this.root.style.top = Math.max(0, W) + "px"),
        A(this.root, null, { dip: z }));
    }
    ["hide"]() {
      this.visible && ((this.visible = !1), o(this.root, !0));
    }
  },
  L = f["对不起，这件装备镶嵌了宝石或战魂，避免造成你的损失，请移除后再进行该操作。"],
  I = class {
    constructor(F) {
      ((this.root = i("div", "it-destroy-tip it-skin hidden")),
        this.root.appendChild(j("it-close", "Đóng", "", () => this.hide())));
      let G = i("div", "it-destroy-tip-text");
      (G.appendChild(i("div", "it-destroy-tip-title", "【" + f["温馨提示"] + "】")),
        G.appendChild(i("div", "it-destroy-tip-gap")),
        (this.lines = i("div", "it-destroy-tip-lines")),
        G.appendChild(this.lines),
        this.setText(L),
        this.root.appendChild(G),
        (this.veil = u(F, this.root)),
        (this.visible = !1),
        y(() => this.visible));
    }
    ["setText"](F) {
      this.lines.textContent = "";
      for (let G of F.split("<br>")) this.lines.appendChild(i("div", "it-destroy-tip-line", G));
    }
    ["show"](F = L) {
      (this.setText(F), (this.visible = !0), o(this.veil, !1), o(this.root, !1));
    }
    ["hide"]() {
      this.visible && ((this.visible = !1), o(this.root, !0), o(this.veil, !0));
    }
  };
function P(F) {
  let G = Math.floor(F),
    H = String(G).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return F > G ? H + ",5" : H;
}
function O(F, G, H) {
  ((F.textContent = P(G)), H > 0 && F.appendChild(i("span", "it-trade-tax", "+" + P(H))));
}
var K = class {
  constructor(F) {
    this.root = i("div", "it-prompt hidden");
    let G = i("div", "it-prompt-head it-skin");
    ((this.title = i("span", "it-prompt-title")),
      G.appendChild(this.title),
      G.appendChild(j("it-close", "Đóng", "", () => this.hide())),
      this.root.appendChild(G));
    let H = i("div", "it-prompt-body it-skin");
    ((this.text = i("div", "it-prompt-text")),
      H.appendChild(this.text),
      (this.item = i("div", "it-prompt-item")),
      (this.itemName = i("div", "it-prompt-item-name")),
      (this.itemIcon = i("div", "it-prompt-item-icon")),
      this.item.appendChild(this.itemName),
      this.item.appendChild(i("div", "it-prompt-item-slot")),
      this.item.appendChild(this.itemIcon),
      (this.tipItem = null),
      r(this.itemIcon, () => this.tipItem),
      H.appendChild(this.item),
      (this.tradeBox = i("div", "it-trade")));
    let J = (R, U, V) => {
      let W = i("div", "it-trade-row " + U);
      (W.appendChild(i("span", "it-trade-label", R)),
        V && W.appendChild(i("span", "it-trade-coin")));
      let X = i("span", "it-trade-value");
      return (W.appendChild(X), this.tradeBox.appendChild(W), X);
    };
    ((this.tradeName = J("Vật phẩm:", "it-trade-name", !1)),
      (this.tradePrice = J("Giá:", "it-trade-price", !0)),
      (this.tradeTotal = J("Tổng:", "it-trade-total", !0)));
    let Q = i("div", "it-trade-row it-trade-count");
    (Q.appendChild(i("span", "it-trade-label", "Số lượng:")),
      this.tradeBox.appendChild(Q),
      H.appendChild(this.tradeBox),
      (this.row = i("div", "it-prompt-row")),
      (this.subBtn = j("it-step it-step-sub", "Bớt", "Bớt 1", () => this.step(-1))),
      (this.input = i("input", "it-prompt-input")),
      (this.input.type = "text"),
      (this.input.inputMode = "numeric"),
      (this.input.maxLength = 6),
      (this.sumBtn = j("it-step it-step-sum", "Thêm", "Thêm 1", () => this.step(1))),
      this.row.appendChild(this.subBtn),
      this.row.appendChild(i("div", "it-prompt-input-bg")),
      this.row.appendChild(this.input),
      this.row.appendChild(this.sumBtn),
      H.appendChild(this.row),
      (this.info = i("div", "it-prompt-info")),
      H.appendChild(this.info),
      (this.okBtn = j("it-btn2 it-prompt-ok", "Đồng ý", "", () => this.submit())),
      H.appendChild(this.okBtn),
      (this.cancelBtn = j("it-btn2 it-prompt-cancel", "Hủy", "", () => this.hide())),
      H.appendChild(this.cancelBtn),
      this.root.appendChild(H),
      (this.veil = u(F, this.root)),
      (this.visible = !1),
      (this.modal = !1),
      (this.enterKey = !1),
      typeof window < "u" &&
        typeof window.addEventListener == "function" &&
        window.addEventListener("keydown", (R) => this.onConfirmKey(R), !0),
      y(() => this.visible && this.modal),
      (this.max = 1),
      (this.stepMax = 1),
      (this.mode = "confirm"),
      (this.total = null),
      (this.onOk = null),
      this.input.addEventListener("input", () => {
        let R = String(this.input.value).replace(/\D/g, "");
        (R !== this.input.value && (this.input.value = R), this.update());
      }),
      this.input.addEventListener("keydown", (R) => {
        (R.stopPropagation(), R.key === "Enter" && this.submit());
      }));
  }
  ["onConfirmKey"](F) {
    if (!this.visible || (this.modal && !this.enterKey) || this.mode !== "confirm" || t() > 0)
      return;
    let G = F.target;
    if (G && (G.tagName === "INPUT" || G.tagName === "TEXTAREA" || G.isContentEditable === !0))
      return;
    let H = F.code === "Enter" || F.code === "NumpadEnter" || F.key === "Enter",
      J = F.code === "Escape" || F.key === "Escape";
    (!H && !J) ||
      (F.preventDefault(),
      F.stopImmediatePropagation(),
      !F.repeat && (F.key && s(F.key), H ? this.submit() : this.hide()));
  }
  ["value"]() {
    let F = Math.floor(Number(this.input.value));
    return !Number.isFinite(F) || F < 1 ? 1 : Math.min(F, this.max);
  }
  ["step"](F) {
    let G = this.value();
    (F > 0 && G >= this.stepMax) ||
      ((this.input.value = String(Math.min(Math.max(G + F, 1), this.max))), this.update());
  }
  ["update"]() {
    if (this.total) {
      let F = this.value();
      O(this.tradeTotal, this.total(F), this.tax ? this.tax(F) : 0);
    }
  }
  ["ask"](F) {
    (this.present("count", F),
      this.setCount(F.max, F.value),
      F.stepMax !== void 0 &&
        (this.stepMax = Math.max(1, Math.min(this.max, Math.floor(F.stepMax)))));
  }
  ["confirm"](F) {
    (this.present("confirm", { ...F, onOk: () => F.onOk() }), (this.max = 1));
    let G = F.item || null;
    (o(this.item, !G),
      G &&
        ((this.itemName.textContent = G.name),
        (this.itemName.style.color = G.color),
        q(this.itemIcon, h(G.def.icon))),
      (this.tipItem = G ? { id: G.def.id, inst: G.inst } : null));
    let H =
        (typeof getComputedStyle == "function" &&
          parseFloat(getComputedStyle(this.text).lineHeight)) ||
        14,
      J = G ? Math.max(0, Math.round((this.text.offsetHeight - H) / H)) * H : 0;
    this.root.style.setProperty && this.root.style.setProperty("--it-ex", J + "px");
  }
  ["trade"](F) {
    (this.present("trade", { ...F, text: "", info: F.note || "" }),
      (this.tradeName.textContent = F.name),
      (this.tradeName.style.color = F.color || ""),
      (this.tax = F.tax || null),
      O(this.tradePrice, F.price, this.tax ? this.tax(1) : 0),
      (this.total = F.total),
      this.setCount(F.max, F.value));
  }
  ["setCount"](F, G) {
    ((this.max = Math.max(1, Math.floor(F))),
      (this.stepMax = this.max),
      (this.input.dataset.max = String(this.max)),
      (this.input.value = String(Math.min(Math.max(1, Math.floor(G || 1)), this.max))),
      this.update(),
      typeof this.input.focus == "function" &&
        (this.input.focus(), typeof this.input.select == "function" && this.input.select()));
  }
  ["present"](F, G) {
    let H = this.root.style;
    (this.mode === "trade" && F !== "trade"
      ? ((this.tradeSpot = C.map((Q) => H[Q])),
        C.forEach((Q) => {
          H[Q] = "";
        }))
      : this.mode !== "trade" &&
        F === "trade" &&
        this.tradeSpot &&
        C.forEach((Q, R) => {
          H[Q] = this.tradeSpot[R];
        }),
      (this.mode = F),
      (this.modal = F !== "confirm" || !!G.modal),
      (this.enterKey = F === "confirm" && !!G.enterKey),
      this.root.classList.toggle("it-prompt-count", F === "count"),
      this.root.classList.toggle("it-prompt-confirm", F === "confirm"),
      this.root.classList.toggle("it-prompt-trade", F === "trade"),
      this.root.classList.toggle("it-prompt-wide", F === "confirm" && !!G.wide));
    let J = F === "confirm" && !!G.swap;
    (this.root.classList.toggle("it-prompt-swap", J),
      (this.okBtn.textContent = J ? "Hủy món" : "Đồng ý"),
      (this.cancelBtn.textContent = J ? "Giữ lại" : "Hủy"),
      this.root.classList.toggle("it-prompt-item-info", F === "confirm" && !!(G.item && G.info)),
      (this.title.textContent = G.title),
      (this.text.textContent = G.text || ""),
      o(this.text, !G.text),
      (this.info.textContent = G.info || ""),
      o(this.info, !G.info),
      o(this.item, !0),
      o(this.tradeBox, F !== "trade"),
      o(this.row, F === "confirm"),
      (this.total = null),
      (this.tax = null),
      (this.onOk = G.onOk),
      (this.visible = !0),
      o(this.veil, !1),
      o(this.root, !1),
      D(this.root));
  }
  ["submit"]() {
    if (!this.visible) return;
    let F = this.mode === "confirm" ? 1 : this.value(),
      G = this.onOk;
    (this.hide(), G && G(F));
  }
  ["hide"]() {
    this.visible &&
      ((this.visible = !1),
      (this.onOk = null),
      (this.total = null),
      o(this.root, !0),
      o(this.veil, !0),
      typeof this.input.blur == "function" && this.input.blur());
  }
};
export { S as a, L as b, I as c, K as d };
