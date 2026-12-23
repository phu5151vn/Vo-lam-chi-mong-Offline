import { a as g } from "./chunk-M7UMLH45.js";
import { b as h } from "./chunk-XMENDNK5.js";
import { a as i } from "./chunk-Q5AQQHQ5.js";
import { a as l } from "./chunk-2RNPHYRH.js";
import { b as o, c as r } from "./chunk-NYNBJRZB.js";
import { a as s, b as t } from "./chunk-ASOPM3FN.js";
import { a as F, b as J, c, d as K, e as Q } from "./chunk-TALRHGFH.js";
import { G as U } from "./chunk-LJXN6APE.js";
import { t as V, v as W } from "./chunk-ENOQP7AN.js";
import { x as a0 } from "./chunk-DUIZS5LM.js";
var H = Object.freeze({
    Invite: 871,
    Open: 872,
    Items: 873,
    Money: 874,
    Mount: 875,
    Lock: 876,
    Result: 877,
  }),
  q = Object.freeze({
    Request: 1,
    Answer: 2,
    Cancel: 3,
    AddItem: 4,
    RemoveItem: 5,
    Money: 6,
    AddMount: 7,
    RemoveMount: 8,
    Lock: 9,
    Confirm: 10,
  }),
  Y = 1,
  z = 2,
  S = 5,
  $ = ["#ffffff", "#ffffff", "#1e90ff", "#00ff00", "#9933fa", "#ff9912", "#ff9912"],
  A = 21,
  j = 122,
  m = Object.freeze({ look: "Xem tin", list: "Thú cưỡi", put: "Đặt lên", cancel: "Hủy" });
function N(a1) {
  return $[a1] || $[0];
}
var u = class {
    constructor(a1, a2) {
      ((this.root = F("div", "tr-ride tr-ride-" + a1 + " hidden")),
        (this.icon = F("div", "tr-ride-icon")),
        (this.name = F("div", "tr-ride-name")),
        (this.lookBtn = J("it-btn tr-ride-look", m.look, "", () => {
          this.mount && a2.onLook(this.mount);
        })),
        this.root.append(this.icon, this.name, this.lookBtn),
        (this.mount = null),
        a2.onRemove &&
          (this.root.classList.add("is-own"),
          this.root.addEventListener("click", (a3) => {
            this.mount && a3.target !== this.lookBtn && a2.onRemove(this.mount);
          })));
    }
    ["set"](a1) {
      if (((this.mount = a1), c(this.root, !a1), !a1)) {
        (Q(this.icon, ""), (this.name.textContent = ""));
        return;
      }
      (Q(this.icon, a1.icon > 0 ? a0("/res/data/ico_jpg/icon_" + a1.icon + ".jpg") : ""),
        h(this.name, a1.name, { w: 80, h: 20, top: -6 }),
        (this.name.style.color = N(a1.quality)));
    }
  },
  b = class {
    constructor(a1, a2) {
      ((this.act = a2),
        (this.visible = !1),
        (this.selectedRow = 0),
        (this.root = F("div", "it-prompt it-prompt-wide tr-ride-list hidden")));
      let a3 = F("div", "it-prompt-head it-skin");
      (a3.appendChild(F("span", "it-prompt-title", m.list)),
        a3.appendChild(J("it-close", "Đóng", "", () => this.hide())),
        this.root.appendChild(a3));
      let a4 = F("div", "it-prompt-body it-skin"),
        a5 = F("div", "tr-ride-view");
      ((this.list = F("div", "tr-ride-rows")),
        a5.appendChild(this.list),
        a4.appendChild(a5),
        (this.scroll = new U({
          parent: a4,
          viewport: a5,
          content: this.list,
          x: 140,
          y: 0,
          height: j,
        })));
      let a6 = () => this.act.mounts()[this.selectedRow];
      ((this.lookBtn = J("it-btn2 tr-ride-list-look", m.look, "", () => {
        let a7 = a6();
        a7 && a2.onLook(a7.id);
      })),
        (this.putBtn = J("it-btn2 tr-ride-list-put", m.put, "", () => {
          let a7 = a6();
          a7 && a2.onPut(a7.id);
        })),
        a4.append(
          this.lookBtn,
          this.putBtn,
          J("it-btn2 tr-ride-list-cancel", m.cancel, "", () => this.hide()),
        ),
        this.root.appendChild(a4),
        a1.appendChild(this.root));
    }
    ["show"]() {
      ((this.visible = !0), (this.selectedRow = 0), c(this.root, !1), this.render());
    }
    ["hide"]() {
      this.visible && ((this.visible = !1), c(this.root, !0));
    }
    ["render"]() {
      let a1 = this.act.mounts();
      (this.selectedRow >= a1.length && (this.selectedRow = 0),
        K(this.list),
        a1.forEach((a3, a4) => {
          let a5 = F("div", "tr-ride-row" + (a4 === this.selectedRow ? " is-on" : "")),
            a6 = N(a3.quality),
            a7 = h(F("span", "tr-ride-row-name"), a3.name, { w: 80, h: 20 }),
            a8 = F("span", "tr-ride-row-level", String(a3.grade));
          ((a7.style.color = a6),
            (a8.style.color = a6),
            a5.append(a7, a8),
            a5.addEventListener("click", () => {
              ((this.selectedRow = a4), this.render());
            }),
            this.list.appendChild(a5));
        }),
        this.scroll.update(a1.length * A, !0));
      let a2 = a1.length === 0;
      ((this.lookBtn.disabled = a2), (this.putBtn.disabled = a2));
    }
  };
function _() {
  return { items: [], copper: 0, gold: 0, locked: !1, mount: null };
}
function f(a1) {
  return String(Math.floor(Math.abs(Number(a1) || 0))).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
var D = class {
  constructor() {
    ((this.listeners = []), this.reset());
  }
  ["reset"]() {
    ((this.open = !1),
      (this.peer = { id: 0, name: "", level: 0 }),
      (this.self = _()),
      (this.other = _()),
      (this.confirmSent = !1));
  }
  ["onChange"](a1) {
    this.listeners.push(a1);
  }
  ["emit"](a1, a2) {
    for (let a3 of this.listeners) a3(a1, a2);
  }
  ["side"](a1, a2) {
    return a1 === a2 ? this.self : a1 === this.peer.id ? this.other : null;
  }
  ["canConfirm"]() {
    return this.open && this.self.locked && this.other.locked && !this.confirmSent;
  }
  ["readOpen"](a1) {
    let a2 = { id: a1.i32(), name: a1.str(), level: a1.u16() };
    return a1.bad ? !1 : (this.reset(), (this.open = !0), (this.peer = a2), this.emit("open"), !0);
  }
  ["readItems"](a1, a2) {
    let a3 = a1.i32(),
      a4 = [];
    for (let a6 = a1.u8(); a6 > 0 && !a1.bad; a6--) {
      let a7 = r(a1);
      a1.bad || a4.push(a7);
    }
    o(a1, (a8) => a4.find((a9) => a9.slot === a8));
    let a5 = this.side(a3, a2);
    return a1.bad || !this.open || !a5 ? !1 : ((a5.items = a4), this.emit("items"), !0);
  }
  ["readMoney"](a1, a2) {
    let a3 = a1.i32(),
      a4 = a1.f64(),
      a5 = a1.i32(),
      a6 = this.side(a3, a2);
    return a1.bad || !this.open || !a6
      ? !1
      : ((a6.copper = a4), (a6.gold = a5), this.emit("money"), !0);
  }
  ["readMount"](a1, a2) {
    let a3 = a1.i32(),
      a4 = a1.i32(),
      a5 = a1.i32(),
      a6 = null;
    a4 !== -1 &&
      (a6 = {
        horseId: a4,
        id: a5,
        name: a1.str(),
        quality: a1.u8(),
        grade: a1.u16(),
        icon: a1.i32(),
      });
    let a7 = this.side(a3, a2);
    return a1.bad || !this.open || !a7 ? !1 : ((a7.mount = a6), this.emit("mount"), !0);
  }
  ["readLock"](a1, a2) {
    let a3 = a1.i32(),
      a4 = a1.u8() !== 0,
      a5 = this.side(a3, a2);
    return a1.bad || !this.open || !a5 ? !1 : ((a5.locked = a4), this.emit("lock"), !0);
  }
  ["readResult"](a1) {
    let a2 = { ok: a1.u8() === 1, msg: "", copper: 0, gold: 0, mount: "", items: [] };
    if (a2.ok) {
      ((a2.copper = a1.f64()), (a2.gold = a1.i32()), (a2.mount = a1.str()));
      for (let a3 = a1.u8(); a3 > 0 && !a1.bad; a3--)
        a2.items.push({ id: a1.i32(), count: a1.i32() });
    } else a2.msg = a1.str();
    return a1.bad ? null : (this.reset(), this.emit("close", a2), a2);
  }
};
function Z(a1, a2) {
  if (!a1.ok) return a1.msg ? [a1.msg] : [];
  let a3 = ["Bạn nhận được đồng：" + a1.copper, "Bạn nhận được tpoint：" + a1.gold];
  a1.mount && a3.push("Bạn nhận được thú cưỡi：" + a1.mount);
  for (let a4 of a1.items) a3.push("Bạn nhận được " + a4.count + "\x20[" + a2(a4.id) + "]");
  return a3;
}
var p = Object.freeze({
  title: "Giao dịch",
  peerItems: "-vật phẩm",
  level: "Cấp",
  myItems: "Vật phẩm",
  shelf: "Bày bán",
  copper: "Đồng",
  gold: "Tpoint",
  inputCopper: "Nhập đồng",
  inputGold: "Nhập tpoint",
  tip: "Xác nhận đồ bạn muốn giao dịch, nhấn khóa",
  mounts: "Danh sách thú",
  lock: "Khóa đồ",
  trade: "Giao dịch",
  cancel: "Hủy",
  ok: "Đồng ý",
  copperTitle: "Giao dịch đồng",
  goldTitle: "Giao dịch tpoint",
  copperOwned: "Đồng trong Túi của bạn: ",
  goldOwned: "Tpoint trong Túi của bạn: ",
  howMuch: "Bạn muốn giao dịch bao nhiêu",
});
function G(a1) {
  let a2 = F("div", "tr-row");
  a2.style.top = a1 * 41 + "px";
  let a3 = s("tr-slot");
  a3.slot = a1 + 1;
  let a4 = F("div", "tr-row-name");
  return (
    a2.appendChild(a3.root),
    a2.appendChild(a4),
    { root: a2, view: a3, name: a4, item: null }
  );
}
var X = class extends i {
    constructor(a1, a2, a3) {
      (super(a1, {
        className: "tr-panel",
        title: p.title,
        skin: "panel-btn",
        onClose: () => this.afterClose(),
      }),
        (this.book = a2),
        (this.hooks = a3),
        (this.silent = !1));
      let a4 = this.body;
      (a4.appendChild(F("div", "tr-bg")),
        (this.peerName = F("div", "tr-label tr-peer-name")),
        (this.peerLevel = F("div", "tr-label tr-peer-level")),
        a4.appendChild(this.peerName),
        a4.appendChild(this.peerLevel),
        a4.appendChild(F("div", "tr-label tr-my-title", p.myItems)),
        (this.shelfBtn = J("it-btn tr-shelf", p.shelf, "", () => a3.setPicking(!0))),
        a4.appendChild(this.shelfBtn),
        (this.otherList = F("div", "tr-list tr-list-other")),
        (this.selfList = F("div", "tr-list tr-list-self")),
        (this.otherRows = []),
        (this.selfRows = []));
      for (let a6 = 0; a6 < S; a6++) {
        let a7 = G(a6),
          a8 = G(a6);
        (this.bindTip(a7, !0),
          this.bindTip(a8),
          a8.root.addEventListener("click", () => {
            a8.item && (a3.tooltip.hide(), a3.removeItem(a8.item.slot));
          }),
          this.otherRows.push(a7),
          this.selfRows.push(a8),
          this.otherList.appendChild(a7.root),
          this.selfList.appendChild(a8.root));
      }
      (this.selfList.addEventListener("dragover", (a9) => a9.preventDefault()),
        this.selfList.addEventListener("drop", (a9) => {
          a9.preventDefault();
          let aa = a9.dataTransfer ? String(a9.dataTransfer.getData("text/plain") || "") : "",
            ab = /^vlcm-item:(\d+)$/.exec(aa);
          ab && a3.addItem(Number(ab[1]));
        }),
        a4.appendChild(this.otherList),
        a4.appendChild(this.selfList));
      let a5 = (a9, aa, ab) => {
        (a4.appendChild(F("div", "tr-label tr-money-label tr-" + a9 + " tr-" + aa, ab + "：")),
          a4.appendChild(F("div", "tr-count-bg it-skin tr-" + a9 + " tr-" + aa)),
          a4.appendChild(F("div", "tr-coin tr-" + a9 + " tr-" + aa)));
        let ac = F("div", "tr-money-value tr-" + a9 + " tr-" + aa, "0");
        return (a4.appendChild(ac), ac);
      };
      ((this.otherCopper = a5("other", "copper", p.copper)),
        (this.selfCopper = a5("self", "copper", p.copper)),
        (this.otherGold = a5("other", "gold", p.gold)),
        (this.selfGold = a5("self", "gold", p.gold)),
        (this.copperBtn = J("it-btn tr-input-copper", p.inputCopper, "", () =>
          a3.askMoney("copper"),
        )),
        (this.goldBtn = J("it-btn tr-input-gold", p.inputGold, "", () => a3.askMoney("gold"))),
        a4.appendChild(this.copperBtn),
        a4.appendChild(this.goldBtn),
        (this.tip = F("div", "tr-tip", p.tip)),
        a4.appendChild(this.tip),
        (this.otherRide = new u("other", { onLook: () => a3.lookPeerMount() })),
        (this.selfRide = new u("self", {
          onLook: (a9) => a3.lookOwnMount(a9.id),
          onRemove: (a9) => a3.removeMount(a9.id),
        })),
        a4.append(this.otherRide.root, this.selfRide.root),
        (this.rideList = new b(a4, {
          mounts: () => a3.mounts(),
          onLook: (a9) => a3.lookOwnMount(a9),
          onPut: (a9) => a3.addMount(a9),
        })),
        (this.mountBtn = J("it-btn2 tr-mounts", p.mounts, "", () => this.rideList.show())),
        (this.lockBtn = J("it-btn2 tr-lock", p.lock, "", () => a3.lock())),
        (this.okBtn = J("it-btn2 tr-ok", p.trade, "", () => {
          ((a2.confirmSent = !0), this.renderButtons(), a3.confirm());
        })),
        (this.cancelBtn = J("it-btn2 tr-cancel", p.cancel, "", () => this.close())),
        a4.appendChild(this.mountBtn),
        a4.appendChild(this.lockBtn),
        a4.appendChild(this.okBtn),
        a4.appendChild(this.cancelBtn),
        (this.otherMask = F("div", "tr-mask tr-mask-other hidden")),
        (this.selfMask = F("div", "tr-mask tr-mask-self hidden")),
        a4.appendChild(this.otherMask),
        a4.appendChild(this.selfMask),
        g(this.root));
    }
    ["bindTip"](a1, a2 = !1) {
      let a3 = this.hooks.tooltip,
        a4 = a1.view.root;
      (a4.addEventListener("pointerenter", (a5) => {
        let a6 = a1.item;
        if (a6) {
          let a7 = this.hooks.items();
          a3.show(
            a6.id,
            () => a7.describe(a6, "bag", a2 ? this.book.peer.name : void 0),
            a5.clientX,
            a5.clientY,
            { anchor: a1.view.root, compare: a7.compareFor ? a7.compareFor(a6) : null },
          );
        }
      }),
        a4.addEventListener("pointermove", (a5) => a3.move(a5.clientX, a5.clientY)),
        a4.addEventListener("pointerleave", () => a3.hide()));
    }
    ["show"]() {
      ((this.silent = !1), this.open(), this.render(), V() || this.rideList.show());
    }
    ["dismiss"]() {
      ((this.silent = !0), this.close(), (this.silent = !1));
    }
    ["afterClose"]() {
      (this.rideList.hide(),
        this.hooks.tooltip.hide(),
        this.hooks.setPicking(!1),
        this.silent || this.hooks.cancel());
    }
    ["render"]() {
      let a1 = this.book;
      ((this.peerName.textContent = a1.peer.name + p.peerItems),
        (this.peerLevel.textContent = p.level + "：" + a1.peer.level),
        this.renderItems(),
        this.renderMoney(),
        this.renderMounts(),
        this.renderLocks());
    }
    ["renderMounts"]() {
      (this.otherRide.set(this.book.other.mount), this.selfRide.set(this.book.self.mount));
    }
    ["renderMountList"]() {
      this.rideList.visible && this.rideList.render();
    }
    ["renderList"](a1, a2) {
      let a3 = this.hooks.items();
      for (let a4 = 0; a4 < a1.length; a4++) {
        let a5 = a1[a4],
          a6 = a2[a4] || null,
          a7 = a6 && a3 ? a3.def(a6.id) : void 0;
        ((a5.item = a6),
          a5.root.classList.toggle("tr-row-filled", !!a6),
          t(a5.view, a7, a6),
          (a5.view.root.draggable = !1),
          (a5.name.textContent = a6 ? (a7 ? a7.name : "Vật phẩm " + a6.id) : ""),
          (a5.name.style.color = a6 ? l[a6.quality] || l[1] : ""));
      }
    }
    ["renderItems"]() {
      (this.renderList(this.otherRows, this.book.other.items),
        this.renderList(this.selfRows, this.book.self.items),
        this.hooks.tooltip.hide());
    }
    ["renderMoney"]() {
      let a1 = this.book;
      ((this.otherCopper.textContent = f(a1.other.copper)),
        (this.otherGold.textContent = f(a1.other.gold)),
        (this.selfCopper.textContent = f(a1.self.copper)),
        (this.selfGold.textContent = f(a1.self.gold)));
    }
    ["renderLocks"]() {
      let a1 = this.book;
      (c(this.otherMask, !a1.other.locked),
        c(this.selfMask, !a1.self.locked),
        this.renderButtons(),
        a1.self.locked && this.hooks.setPicking(!1));
    }
    ["renderButtons"]() {
      let a1 = this.book.self.locked;
      ((this.shelfBtn.disabled = a1),
        (this.copperBtn.disabled = a1),
        (this.goldBtn.disabled = a1),
        (this.lockBtn.disabled = a1),
        (this.mountBtn.disabled = a1),
        this.selfRide.root.classList.toggle("is-locked", a1),
        a1 && this.rideList.hide(),
        (this.okBtn.disabled = !this.book.canConfirm()));
    }
  },
  P = class {
    constructor(a1) {
      this.root = F("div", "it-prompt tr-money hidden");
      let a2 = F("div", "it-prompt-head it-skin");
      ((this.title = F("span", "it-prompt-title")),
        a2.appendChild(this.title),
        a2.appendChild(J("it-close", "Đóng", "", () => this.hide())),
        this.root.appendChild(a2));
      let a3 = F("div", "it-prompt-body it-skin");
      ((this.owned = F("div", "tr-money-owned")),
        a3.appendChild(this.owned),
        a3.appendChild(F("div", "tr-money-total-bg it-skin")),
        (this.totalText = F("div", "tr-money-total")),
        a3.appendChild(this.totalText),
        a3.appendChild(F("div", "tr-money-ask", p.howMuch)),
        a3.appendChild(F("div", "tr-money-input-bg it-skin")),
        (this.input = F("input", "tr-money-input")),
        (this.input.type = "text"),
        (this.input.inputMode = "numeric"),
        (this.input.maxLength = 10),
        a3.appendChild(this.input),
        a3.appendChild(J("it-step tr-money-sub", "Bớt", "Bớt 1", () => this.step(-1))),
        a3.appendChild(J("it-step tr-money-sum", "Thêm", "Thêm 1", () => this.step(1))),
        a3.appendChild(J("it-btn tr-money-max", "MAX", "", () => this.set(this.total))),
        a3.appendChild(J("it-btn2 it-prompt-ok", p.ok, "", () => this.submit())),
        a3.appendChild(J("it-btn2 it-prompt-cancel", p.cancel, "", () => this.hide())),
        this.root.appendChild(a3),
        a1.appendChild(this.root),
        (this.visible = !1),
        (this.total = 0),
        (this.onOk = null),
        this.input.addEventListener("input", () => {
          let a4 = String(this.input.value).replace(/\D/g, "");
          this.set(a4 === "" ? 0 : Number(a4));
        }),
        this.input.addEventListener("keydown", (a4) => {
          (a4.stopPropagation(),
            a4.key === "Enter" ? this.submit() : a4.key === "Escape" && this.hide());
        }));
    }
    ["value"]() {
      let a1 = Math.floor(Number(this.input.value));
      return Number.isFinite(a1) ? Math.min(Math.max(a1, 0), this.total) : 0;
    }
    ["set"](a1) {
      let a2 = Number.isFinite(a1) ? Math.min(Math.max(Math.floor(a1), 0), this.total) : 0;
      this.input.value = String(a2);
    }
    ["step"](a1) {
      this.set(this.value() + a1);
    }
    ["show"](a1) {
      ((this.title.textContent = a1.title),
        (this.owned.textContent = a1.label),
        (this.total = Math.max(0, Math.floor(Number(a1.total) || 0))),
        (this.totalText.textContent = String(this.total)),
        (this.onOk = a1.onOk),
        (this.input.value = "0"),
        (this.visible = !0),
        c(this.root, !1),
        W(this.root));
    }
    ["submit"]() {
      if (!this.visible) return;
      let a1 = this.value(),
        a2 = this.onOk;
      (this.hide(), a2 && a2(a1));
    }
    ["hide"]() {
      this.visible &&
        ((this.visible = !1),
        (this.onOk = null),
        c(this.root, !0),
        typeof this.input.blur == "function" && this.input.blur());
    }
  };
export { H as a, q as b, Y as c, z as d, S as e, N as f, D as g, Z as h, p as i, X as j, P as k };
