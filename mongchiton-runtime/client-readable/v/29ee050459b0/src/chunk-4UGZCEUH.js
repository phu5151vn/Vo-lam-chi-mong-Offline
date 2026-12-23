import { b as c, c as d } from "./chunk-NYNBJRZB.js";
import { a as e, b as f } from "./chunk-ASOPM3FN.js";
import { a as i } from "./chunk-NR7G7JTR.js";
import { g as n, m as o } from "./chunk-PI46AC43.js";
import { d as p } from "./chunk-77CHULEZ.js";
import { G as s, e as t } from "./chunk-LJXN6APE.js";
import { a as u, b as x, i as L, s as a0 } from "./chunk-ENOQP7AN.js";
import { s as a1, t as a2 } from "./chunk-CHBC6OTK.js";
var ot = Object.freeze({
    List: 2400,
    Read: 2401,
    Claim: 2402,
    ClaimAll: 2403,
    Delete: 2404,
    DeleteRead: 2405,
    ClaimItem: 2406,
    ReadAll: 2407,
    ClaimMany: 2408,
    DeleteMany: 2409,
  }),
  lt = Object.freeze({ Summary: 2420, Page: 2421, Detail: 2422, New: 2423, Result: 2424 }),
  w = 8,
  ht = 100,
  C = 8,
  dt = 1,
  g = Object.freeze({ Read: 1, Gift: 2, Claimed: 4, System: 8, Pinned: 16 }),
  y = Object.freeze({ Items: 1, Copper: 2, Gold: 4, Locked: 8, Exp: 16, Zhenqi: 32 }),
  rt = Object.freeze({
    Claim: 1,
    ClaimAll: 2,
    Delete: 3,
    DeleteRead: 4,
    Read: 5,
    ClaimItem: 6,
    ReadAll: 7,
    ClaimMany: 8,
    DeleteMany: 9,
  }),
  ct = Object.freeze({
    OK: 0,
    Gone: 1,
    NoGift: 2,
    BagFull: 3,
    MoneyFull: 4,
    NeedConfirm: 5,
    Busy: 6,
    Nothing: 7,
  });
function at(a3) {
  return {
    total: a3.u16(),
    unread: a3.u16(),
    gifts: a3.u16(),
    flags: a3.u8(),
    rows: a3.u8(),
    boxMax: a3.u16(),
  };
}
function mt(a3) {
  let a4 = {
      page: a3.u16(),
      pages: a3.u16(),
      total: a3.u16(),
      unread: a3.u16(),
      gifts: a3.u16(),
      rows: [],
    },
    a5 = a3.u8();
  for (let a6 = 0; a6 < a5 && !a3.bad; a6++)
    a4.rows.push({
      id: a3.i32(),
      flags: a3.u8(),
      from: a3.str(),
      title: a3.str(),
      at: a3.u32(),
      exp: a3.u32(),
      item: a3.i32(),
    });
  return a4;
}
function pt(a3) {
  let a4 = {
      id: a3.i32(),
      flags: a3.u8(),
      from: a3.str(),
      title: a3.str(),
      body: a3.str(),
      at: a3.u32(),
      exp: a3.u32(),
      copper: a3.f64(),
      gold: a3.i32(),
      locked: a3.i32(),
      expGift: a3.f64(),
      got: a3.u8(),
      items: [],
      zhenqi: 0,
      gotLines: 0,
    },
    a5 = a3.u8();
  for (let a6 = 0; a6 < a5 && !a3.bad; a6++)
    a4.items.push({ id: a3.i32(), count: a3.i32(), bind: a3.u8() !== 0 });
  if ((!a3.bad && a3.left >= 4 && (a4.zhenqi = a3.i32()), !a3.bad && a3.left >= 1))
    for (let a7 = a3.u8(); a7 > 0 && !a3.bad; a7--) {
      let a8 = a3.u8(),
        a9 = d(a3);
      !a3.bad && a4.items[a8] && (a4.items[a8].inst = a9);
    }
  if (!a3.bad && a3.left >= 1)
    for (let aa = a3.u8(); aa > 0 && !a3.bad; aa--) {
      let ab = a3.u8(),
        ac = a3.i32();
      !a3.bad && a4.items[ab] && (a4.items[ab].hours = ac);
    }
  return (
    !a3.bad && a3.left >= 2 && (a4.gotLines = a3.u16()),
    c(a3, (ad) => a4.items[ad] && a4.items[ad].inst),
    a4
  );
}
function ft(a3) {
  return { id: a3.i32(), flags: a3.u8(), from: a3.str(), title: a3.str() };
}
function ut(a3) {
  return {
    op: a3.u8(),
    code: a3.u8(),
    id: a3.i32(),
    done: a3.u16(),
    left: a3.u16(),
    total: a3.u16(),
    unread: a3.u16(),
    gifts: a3.u16(),
    row: a3.u8(),
  };
}
var H = Object.freeze({
  title: "title",
  body: "canvas",
  close: "closeButton",
  small: "smallButton",
  prev: "previousButton",
  next: "nextButton",
  box: "box",
});
function v(a3, a4) {
  return a2(a3, H[a4]);
}
function B(a3, a4, a5 = !1) {
  return a1(a3, H[a4]).then((a6) => (a6 && a5 && a3.classList.add("has-art"), a6));
}
function l(a3, a4, a5 = "") {
  let a6 = document.createElement(a3);
  return ((a6.className = a4), a5 !== "" && (a6.textContent = a5), a6);
}
function k(a3, a4, a5) {
  let a6 = l("button", a3, a4);
  return (
    (a6.type = "button"),
    a6.addEventListener("click", () => {
      (a6.blur(), a5());
    }),
    a6
  );
}
function W(a3) {
  let a4 = Math.round(Number(a3) || 0),
    a5 = String(Math.abs(a4)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return a4 < 0 ? "-" + a5 : a5;
}
var A = (a3) => String(a3).padStart(2, "0"),
  F = 158,
  V = 270,
  Y = 206,
  K = 318,
  Z = 256,
  Q = 40;
function j(a3) {
  let a4 = new Date(a3 * 1000);
  return (
    A(a4.getDate()) +
    "/" +
    A(a4.getMonth() + 1) +
    "\x20" +
    A(a4.getHours()) +
    ":" +
    A(a4.getMinutes())
  );
}
function J(a3) {
  let a4 = Math.floor((a3 + 60) / 86400);
  return a4 >= 1
    ? "Còn " + a4 + " ngày"
    : a3 >= 3600
      ? "Còn " + Math.floor(a3 / 3600) + " giờ"
      : a3 > 0
        ? "Sắp hết hạn"
        : "Đã hết hạn";
}
var r = Object.freeze({
  title: "Phi Cáp Truyền Thư",
  empty: "Chưa có phong thư nào",
  loading: "Bồ câu đang mang thư về...",
  pick: "Chọn một phong thư để đọc",
  opening: "Đang mở thư...",
  from: "Người gửi: ",
  gift: "Quà đính kèm",
  hasGift: "Có quà",
  claimed: "Đã nhận",
  pinned: "[Ghim]",
  claim: "Nhận",
  claimAll: "Nhận tất cả",
  remove: "Xoá",
  removeRead: "Xoá thư đã đọc",
  readAll: "Đánh dấu đã đọc",
  tickAll: "Chọn hết",
  untick: "Bỏ chọn",
  tick: "Chọn thư",
  confirmMany1: "Trong các thư đã chọn có thư còn quà chưa nhận.",
  count: "Thư: ",
  copper: "Đồng",
  gold: "TPoint",
  locked: "TPoint khoá",
  exp: "Kinh nghiệm:",
  zhenqi: "Chân khí:",
  got: " (đã nhận)",
  confirm1: "Thư này còn quà chưa nhận.",
  confirm2: "Xoá thư thì quà mất theo. Vẫn xoá?",
  yes: "Xác nhận",
  no: "Huỷ",
});
function m(a3, a4) {
  a3._text !== a4 && ((a3._text = a4), (a3.textContent = a4));
}
var tt = /ξt([^;]{1,80});/g,
  it = { pattern: tt, node: (a3) => l("span", "ml-hl", a3[1]) };
function et(a3, a4) {
  ((a3.textContent = a4.includes("ξ") ? "" : a4), a4.includes("ξ") && t(a3, a4, [it]));
}
function st(a3, a4) {
  a3._text !== a4 && ((a3._text = a4), et(a3, a4));
}
function h(a3, a4, a5) {
  let a6 = "_" + a4;
  a3[a6] !== a5 && ((a3[a6] = a5), a3.classList.toggle(a4, a5));
}
var U = class {
  constructor(a3, a4, a5) {
    ((this.store = a4),
      (this.env = a5),
      (this.nowSec = a5.nowSec || (() => Math.floor(Date.now() / 1000))),
      (this.open = !1),
      (this.picked = 0),
      (this.rowWrites = 0),
      this.build(a3));
  }
  ["build"](a3) {
    let a4 = (this.win = l("div", "ml-window hidden")),
      a5 = l("div", "ml-head");
    a5.append(l("span", "ml-head-text", r.title));
    let a6 = k("ml-close", "Đóng", () => this.setOpen(!1));
    (a5.append(a6),
      v(a5, "title").then((ac) => a5.classList.toggle("ml-plain", !ac)),
      B(a6, "close", !0),
      this.enableDrag(a5));
    let a7 = l("div", "ml-body");
    v(a7, "body").then((ac) => a7.classList.toggle("ml-plain", !ac));
    let a8 = (this.list = l("div", "ml-list"));
    (v(a8, "box"), (this.rows = []));
    for (let ac = 0; ac < w; ac++) {
      let ad = { id: 0, flags: -1, item: -1, at: 0, iconUrl: "-" };
      ((ad.node = k("ml-row hidden", "", () => this.pick(ad.id))),
        (ad.tick = l("span", "ml-tick")),
        ad.tick.setAttribute("role", "checkbox"),
        ad.tick.setAttribute("aria-label", r.tick),
        ad.tick.addEventListener("click", (af) => {
          (af.stopPropagation(), this.store.setTick(ad.id, !this.store.ticked.has(ad.id)));
        }));
      let ae = l("span", "ml-slot");
      ((ad.icon = l("span", "ml-icon")),
        ae.append(ad.icon),
        (ad.from = l("span", "ml-row-from")),
        (ad.time = l("span", "ml-row-time")),
        (ad.title = l("span", "ml-row-title")),
        (ad.mark = l("span", "ml-row-mark")),
        ad.node.append(ad.tick, ae, ad.from, ad.time, ad.title, ad.mark),
        this.rows.push(ad),
        a8.append(ad.node));
    }
    ((this.empty = l("div", "ml-empty", r.loading)),
      a8.append(this.empty),
      (this.prevBtn = k("ml-page-btn ml-prev", "Trước", () => this.setPage(this.store.page - 1))),
      (this.nextBtn = k("ml-page-btn ml-next", "Sau", () => this.setPage(this.store.page + 1))),
      B(this.prevBtn, "prev", !0),
      B(this.nextBtn, "next", !0),
      (this.pageText = l("span", "ml-page", "1/1")),
      (this.countText = l("span", "ml-count", r.count + "0/0")));
    let a9 = l("div", "ml-detail");
    (v(a9, "box"),
      (this.hint = l("div", "ml-hint", r.pick)),
      (this.pane = l("div", "ml-pane hidden")),
      (this.dFrom = l("span", "ml-d-from")));
    let aa = l("div", "ml-d-line ml-d-from-line");
    (aa.append(l("span", "ml-d-label", r.from), this.dFrom),
      (this.dTitle = l("div", "ml-d-line ml-d-title")),
      (this.dTime = l("div", "ml-d-line ml-d-time")),
      (this.bodyView = l("div", "ml-d-view")),
      (this.dBody = l("div", "ml-d-body")),
      this.bodyView.append(this.dBody),
      (this.giftLine = l("div", "ml-d-sep")),
      v(this.giftLine, "box"),
      (this.giftLabel = l("div", "ml-d-line ml-d-gift", r.gift)),
      (this.strip = l("div", "ml-d-strip")),
      (this.itemBox = l("div", "ml-d-items")),
      this.strip.append(this.itemBox),
      (this.slots = []));
    for (let af = 0; af < C; af++) {
      let ag = { item: null };
      ((ag.node = l("div", "ml-slot ml-d-slot hidden")),
        (ag.face = e("ml-d-face")),
        ag.node.append(ag.face.root),
        this.attachTip(ag),
        n(ag.node),
        ag.node.addEventListener("click", () => this.claimSlot(af)),
        this.slots.push(ag),
        this.itemBox.append(ag.node));
    }
    ((this.dMoney = l("div", "ml-d-money")), (this.moneyChips = {}));
    for (let ah of ["copper", "gold", "locked", "exp", "zhenqi"]) {
      let ai = l("span", "ml-money ml-money-" + ah + " hidden"),
        aj = ah === "exp" || ah === "zhenqi",
        ak = l("span", "ml-money-icon", aj ? r[ah] : "");
      aj || p(ak, r[ah]);
      let al = l("span", "ml-money-value");
      (ai.append(ak, al), this.dMoney.append(ai), (this.moneyChips[ah] = { node: ai, value: al }));
    }
    (this.pane.append(
      aa,
      this.dTitle,
      this.dTime,
      this.bodyView,
      this.giftLine,
      this.giftLabel,
      this.dMoney,
      this.strip,
    ),
      a9.append(this.hint, this.pane),
      (this.bodyScroll = new s({
        parent: this.pane,
        viewport: this.bodyView,
        content: this.dBody,
        x: 249,
        y: 60,
        height: F,
      })),
      (this.stripScroll = new s({
        parent: this.pane,
        viewport: this.strip,
        content: this.itemBox,
        x: 8,
        y: 321,
        height: Z,
        horizontal: !0,
      })),
      (this.claimAllBtn = k("ml-btn ml-claim-all", r.claimAll, () => this.store.claimAll())),
      (this.removeReadBtn = k("ml-btn ml-remove-read", r.removeRead, () =>
        this.store.removeRead(),
      )),
      (this.readAllBtn = k("ml-btn ml-read-all", r.readAll, () => this.store.readAll())),
      (this.tickAllBtn = k("ml-btn ml-tick-all", r.tickAll, () => this.tickAll())),
      (this.claimBtn = k("ml-btn ml-claim", r.claim, () => this.claim())),
      (this.removeBtn = k("ml-btn ml-remove", r.remove, () => this.remove())));
    let ab = l("div", "ml-bar");
    for (let am of [
      this.claimAllBtn,
      this.removeReadBtn,
      this.readAllBtn,
      this.tickAllBtn,
      this.claimBtn,
      this.removeBtn,
    ])
      (B(am, "small"), ab.append(am));
    (a7.append(a8, this.prevBtn, this.pageText, this.nextBtn, this.countText, a9, ab),
      a4.append(a5, a7),
      a3.append(a4),
      this.renderButtons());
  }
  ["enableDrag"](a3) {
    let a4 = null;
    (a3.addEventListener("pointerdown", (a6) => {
      a6.button !== 0 ||
        (a6.target && a6.target.tagName === "BUTTON") ||
        ((a4 = { x: a6.clientX - this.win.offsetLeft, y: a6.clientY - this.win.offsetTop }),
        a3.setPointerCapture && a3.setPointerCapture(a6.pointerId));
    }),
      a3.addEventListener("pointermove", (a6) => {
        a4 &&
          ((this.win.style.left = Math.max(0, a6.clientX - a4.x) + "px"),
          (this.win.style.top = Math.max(0, a6.clientY - a4.y) + "px"),
          (this.win.style.transform = x(u(this.win))));
      }));
    let a5 = () => {
      a4 = null;
    };
    (a3.addEventListener("pointerup", a5), a3.addEventListener("pointercancel", a5));
  }
  ["attachTip"](a3) {
    let a4 = () => (this.env.items ? this.env.items() : null);
    o(
      a3.node,
      () => {
        let a5 = a3.item;
        return a5
          ? {
              id: a5.id,
              count: Math.max(a5.count, 1),
              bind: a5.bind,
              hours: a5.hours,
              inst: a5.inst ? { ...a5.inst, slot: 0, hours: a5.hours } : void 0,
            }
          : null;
      },
      a4,
    );
  }
  ["hideTip"]() {
    let a3 = this.env.items ? this.env.items() : null;
    a3 && a3.tooltip && a3.tooltip.hide();
  }
  ["setOpen"](a3) {
    if (this.open === a3) {
      a3 && L(this.win);
      return;
    }
    if (((this.open = a3), this.win.classList.toggle("hidden", !a3), !a3)) {
      (this.hideTip(), this.store.closed());
      return;
    }
    (L(this.win), (this.picked = 0), this.store.opened());
  }
  ["toggle"]() {
    if (this.open && a0(this.win)) {
      L(this.win);
      return;
    }
    this.setOpen(!this.open);
  }
  ["setPage"](a3) {
    a3 < 1 || a3 > this.store.pages || a3 === this.store.page || this.store.requestPage(a3);
  }
  ["iconOf"](a3) {
    let a4 = this.defOf(a3);
    return a4 && a4.icon > 0 ? i(a4.icon) : "";
  }
  ["defOf"](a3) {
    let a4 = this.env.items ? this.env.items() : null;
    return (a3 > 0 && a4 && a4.def ? a4.def(a3) : null) || void 0;
  }
  ["warm"](a3) {
    if (!(typeof Image > "u")) {
      this.warmed || (this.warmed = new Set());
      for (let a4 of a3) {
        let a5 = this.iconOf(a4.item);
        a5 && !this.warmed.has(a5) && (this.warmed.add(a5), (new Image().src = a5));
      }
    }
  }
  ["paintRow"](a3, a4) {
    if (!a4) {
      a3.id !== 0 &&
        ((a3.id = 0), (a3.flags = -1), (a3.item = -1), h(a3.node, "hidden", !0), this.rowWrites++);
      return;
    }
    let a5 = this.iconOf(a4.item);
    if (
      a3.id === a4.id &&
      a3.flags === a4.flags &&
      a3.item === a4.item &&
      a3.at === a4.at &&
      a3.title._text === a4.title &&
      a3.from._text === a4.from &&
      a3.iconUrl === a5
    ) {
      (h(a3.node, "is-picked", a4.id === this.picked),
        h(a3.tick, "is-on", this.store.ticked.has(a4.id)));
      return;
    }
    (this.rowWrites++,
      (a3.id = a4.id),
      (a3.flags = a4.flags),
      (a3.item = a4.item),
      (a3.at = a4.at),
      h(a3.node, "hidden", !1),
      m(a3.from, a4.from),
      m(a3.title, a4.title),
      m(a3.time, j(a4.at)));
    let a6 = (a4.flags & g.Gift) !== 0,
      a7 = (a4.flags & g.Claimed) !== 0,
      a8 = (a4.flags & g.Pinned) !== 0;
    (m(a3.mark, a8 ? r.pinned : a6 ? (a7 ? r.claimed : r.hasGift) : ""),
      h(a3.node, "is-pin", a8),
      h(a3.node, "is-read", (a4.flags & g.Read) !== 0),
      h(a3.node, "is-gift", a6 && !a7),
      h(a3.node, "is-picked", a4.id === this.picked),
      h(a3.tick, "is-on", this.store.ticked.has(a4.id)),
      a3.tick.setAttribute("aria-checked", String(this.store.ticked.has(a4.id))),
      a3.iconUrl !== a5 &&
        ((a3.iconUrl = a5), (a3.icon.style.backgroundImage = a5 ? 'url("' + a5 + "\x22)" : "")),
      h(a3.icon, "is-letter", a5 === ""));
  }
  ["onPage"]() {
    let a3 = this.store.rows;
    for (let a4 = 0; a4 < w; a4++) this.paintRow(this.rows[a4], a3[a4] || null);
    (h(this.empty, "hidden", a3.length > 0),
      m(this.empty, r.empty),
      this.shownPage !== this.store.page &&
        ((this.shownPage = this.store.page), (this.list.scrollTop = 0)),
      m(this.pageText, this.store.page + "/" + this.store.pages),
      this.picked !== 0 &&
        !a3.some((a5) => a5.id === this.picked) &&
        ((this.picked = 0), this.renderDetail()),
      this.renderButtons());
  }
  ["onRow"](a3) {
    let a4 = this.store.rows.findIndex((a5) => a5.id === a3);
    (a4 >= 0 && a4 < w && this.paintRow(this.rows[a4], this.store.rows[a4]), this.renderButtons());
  }
  ["onTicks"]() {
    for (let a3 of this.rows) {
      let a4 = a3.id !== 0 && this.store.ticked.has(a3.id);
      (h(a3.tick, "is-on", a4), a3.tick.setAttribute("aria-checked", String(a4)));
    }
    this.renderButtons();
  }
  ["onCounts"]() {
    (m(this.countText, "" + r.count + this.store.counts.total + "/" + this.store.boxMax),
      this.renderButtons());
  }
  ["pick"](a3) {
    if (!a3) return;
    let a4 = this.picked;
    this.picked = a3;
    for (let a5 of this.rows)
      (a5.id === a4 || a5.id === a3) && h(a5.node, "is-picked", a5.id === a3);
    (this.store.read(a3), this.renderDetail());
  }
  ["onDetail"](a3) {
    a3 === this.picked && this.renderDetail();
  }
  ["renderDetail"]() {
    this.hideTip();
    let a3 = this.picked ? this.store.details.get(this.picked) : null;
    if ((h(this.pane, "hidden", !a3), h(this.hint, "hidden", !!a3), !a3)) {
      (m(this.hint, this.picked ? r.opening : r.pick), this.renderButtons());
      return;
    }
    (m(this.dFrom, a3.from),
      m(this.dTitle, a3.title),
      m(this.dTime, j(a3.at) + "  ·  " + J(a3.exp - this.nowSec())));
    let a4 = (a3.flags & g.Gift) !== 0,
      a5 = document.documentElement.classList.contains("vl-mw"),
      a6 = a4 ? (a5 ? F : Y) : a5 ? V : K;
    ((this.dBody._text !== a3.body || this.bodyScroll.height !== a6) &&
      (st(this.dBody, a3.body),
      (this.bodyView.style.height = a6 + "px"),
      (this.bodyScroll.height = a6),
      (this.bodyScroll.node.style.height = a6 + "px"),
      this.bodyScroll.update(this.dBody.offsetHeight || 0)),
      h(this.giftLabel, "hidden", !a4),
      h(this.giftLine, "hidden", !a4),
      h(this.strip, "hidden", a3.items.length === 0));
    let a7 = (a3.got & y.Items) !== 0,
      a8 = (a3.flags & g.Claimed) !== 0;
    for (let aa = 0; aa < C; aa++) {
      let ab = this.slots[aa],
        ac = a3.items[aa] || null;
      if (((ab.item = ac), h(ab.node, "hidden", !ac), !ac)) continue;
      let ad = this.defOf(ac.id);
      (f(
        ab.face,
        ad,
        ad
          ? {
              count: ac.count,
              quality: ac.inst ? ac.inst.quality : 0,
              bind: ac.bind,
              timed: !!(ac.inst && ac.inst.timed),
              expire: ac.inst ? ac.inst.expire : 0,
            }
          : null,
      ),
        m(ab.face.icon, ad ? "" : String(ac.id)));
      let ae = a7 || a8 || ((a3.gotLines >> aa) & 1) !== 0;
      (h(ab.node, "is-got", ae), h(ab.node, "is-claimable", !ae));
    }
    (this.stripId !== a3.id || this.stripN !== a3.items.length) &&
      ((this.stripId = a3.id),
      (this.stripN = a3.items.length),
      this.stripScroll.update(Math.max(0, a3.items.length * Q - 1)));
    let a9 = [
      ["copper", a3.copper, y.Copper],
      ["gold", a3.gold, y.Gold],
      ["locked", a3.locked, y.Locked],
      ["exp", a3.expGift, y.Exp],
      ["zhenqi", a3.zhenqi || 0, y.Zhenqi],
    ];
    for (let [af, ag, ah] of a9) {
      let ai = this.moneyChips[af],
        aj = ag > 0;
      if ((h(ai.node, "hidden", !aj), !aj)) continue;
      let ak = (a3.got & ah) !== 0;
      (m(ai.value, W(ag) + (ak ? r.got : "")), h(ai.node, "is-got", ak));
    }
    this.renderButtons();
  }
  ["renderButtons"]() {
    let a3 = this.picked ? this.store.rows.find((ae) => ae.id === this.picked) : null,
      a4 = a3 ? a3.flags : 0,
      a5 = this.store.ticked.size,
      a6 = a5 > 0 ? this.store.tickedGift() : !!a3 && (a4 & g.Gift) !== 0 && (a4 & g.Claimed) === 0;
    ((this.claimBtn.disabled = !a6), h(this.claimBtn, "is-off", !a6));
    let a7 = a5 > 0 || !!a3;
    ((this.removeBtn.disabled = !a7), h(this.removeBtn, "is-off", !a7));
    let a8 = this.store.counts.unread > 0;
    ((this.readAllBtn.disabled = !a8), h(this.readAllBtn, "is-off", !a8));
    let a9 = this.store.pageTicked();
    m(this.tickAllBtn, a9 ? r.untick : r.tickAll);
    let aa = this.store.rows.length > 0 || a5 > 0;
    ((this.tickAllBtn.disabled = !aa), h(this.tickAllBtn, "is-off", !aa));
    let ab = this.store.counts.gifts > 0;
    ((this.claimAllBtn.disabled = !ab), h(this.claimAllBtn, "is-off", !ab));
    let ac = this.store.counts.total > this.store.counts.unread;
    ((this.removeReadBtn.disabled = !ac), h(this.removeReadBtn, "is-off", !ac));
    let ad = this.store.page;
    ((this.prevBtn.disabled = ad <= 1),
      h(this.prevBtn, "is-off", ad <= 1),
      (this.nextBtn.disabled = ad >= this.store.pages),
      h(this.nextBtn, "is-off", ad >= this.store.pages));
  }
  ["claim"]() {
    this.store.ticked.size > 0
      ? this.store.claimMany(this.store.tickedIds())
      : this.picked && this.store.claim(this.picked);
  }
  ["tickAll"]() {
    this.store.pageTicked() ? this.store.clearTicks() : this.store.tickPage();
  }
  ["claimSlot"](a3) {
    let a4 = this.picked ? this.store.details.get(this.picked) : null,
      a5 = this.slots[a3];
    !a4 ||
      !a4.items[a3] ||
      !a5 ||
      a5.node.classList.contains("is-got") ||
      (this.hideTip(), this.store.claimItem(a4.id, a3));
  }
  ["askRemoveMany"](a3) {
    this.env.confirm([r.confirmMany1, r.confirm2], () => this.store.removeMany(a3, !0));
  }
  ["remove"]() {
    if (this.store.ticked.size > 0) {
      let a4 = this.store.tickedIds();
      this.store.tickedGift() ? this.askRemoveMany(a4) : this.store.removeMany(a4, !1);
      return;
    }
    let a3 = this.picked ? this.store.rows.find((a5) => a5.id === this.picked) : null;
    if (a3) {
      if ((a3.flags & g.Gift) !== 0 && (a3.flags & g.Claimed) === 0) {
        this.askRemove(a3.id);
        return;
      }
      this.store.remove(a3.id, !1);
    }
  }
  ["askRemove"](a3) {
    this.env.confirm([r.confirm1, r.confirm2], () => this.store.remove(a3, !0));
  }
};
export {
  ot as a,
  lt as b,
  w as c,
  ht as d,
  C as e,
  dt as f,
  g,
  y as h,
  rt as i,
  ct as j,
  at as k,
  mt as l,
  pt as m,
  ft as n,
  ut as o,
  j as p,
  J as q,
  r,
  et as s,
  U as t,
};
