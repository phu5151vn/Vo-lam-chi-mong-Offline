import { a as d } from "./chunk-Q5AQQHQ5.js";
import { a as g, b as h, c as j } from "./chunk-TALRHGFH.js";
function R(k) {
  let l = {
    board: k.u8(),
    state: k.u8(),
    days: k.u16(),
    start: k.u32(),
    end: k.u32(),
    page: k.u16(),
    pages: k.u16(),
    rows: [],
    self: 0,
  };
  for (let m = k.u8(); m > 0 && !k.bad; m--)
    l.rows.push({ rank: k.u16(), id: k.u32(), name: k.str(), value: k.f64() });
  return ((l.self = k.u16()), l);
}
var e = Object.freeze({
    排行榜: "Xếp hạng",
    新服排行榜: "Bảng Xêp Hạng",
    战斗力: "Lực chiến",
    等级: "Cấp",
    成就: "Thành Tựu:",
    境界: "Cảnh Giới",
    首页: "Đầu",
    尾页: "Cuối",
    领取奖励: "Nhận",
    未上榜: "Chưa có",
    "当前排名：": "Bảng Xếp Hạng hiện tại:",
    "开服天数：": "Ngày mở Máy Chủ:",
    天: "ngày",
    "排名\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20玩家名称\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20战斗力值":
      "Hạng                Nhân vật                                Lực chiến  ",
    "排名\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20玩家名称\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20等级":
      "Hạng                Nhân vật                                Đẳng cấp  ",
    "排名\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20玩家名称\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20成就":
      "Hạng                Nhân vật                                Thành Tưu  ",
    "排名\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20玩家名称\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20境界":
      "Hạng                Nhân vật                                Cảnh Giới    ",
  }),
  T = Object.freeze([
    [1, e["战斗力"]],
    [2, e["等级"]],
    [3, e["成就"].replace(/[:：]\s*$/, "")],
    [4, e["境界"]],
  ]),
  _ = Object.freeze({
    1: e["排名                      玩家名称                                 战斗力值"],
    2: e["排名                      玩家名称                                 等级"],
    3: e["排名                      玩家名称                                 成就"],
    4: e["排名                      玩家名称                                 境界"],
  }),
  C = "Phần thưởng sẽ được gửi qua thư khi chốt bảng cuối mùa.";
function y(k) {
  let l = String(k);
  return l.charAt(0) === "[" && l.indexOf("]") !== -1 ? l.split("]")[1] : l;
}
function L(k) {
  let l = Math.round(Number(k) || 0),
    m = String(Math.abs(l)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return l < 0 ? "-" + m : m;
}
function i(k, l, m, p, q) {
  return (
    (k.style.left = l + "px"),
    (k.style.top = m + "px"),
    p !== void 0 && (k.style.width = p + "px"),
    q !== void 0 && (k.style.height = q + "px"),
    k
  );
}
var f = class {
  constructor(k, m) {
    ((this.env = m), (this.board = 1), (this.page = 1), (this.pages = 1));
    let q = (this.window = new d(k, { className: "dt-window", title: e["排行榜"] }));
    this.win = q.root;
    let s = q.body,
      v = i(g("div", "dt-box"), 10, 25, 380, 247),
      w = i(g("div", "dt-strip"), 12, 25, 378, 24),
      z = i(g("div", "dt-line"), 4, 24, 370, 2),
      D = i(g("div", "dt-vbar"), 78, 27, 1, 24),
      F = i(g("div", "dt-vbar"), 220, 27, 1, 24);
    ((this.head = i(g("div", "dt-head"), 30, 25)),
      (this.tabs = i(g("div", "it-tabs dt-tabs"), 10, 2)),
      (this.tabBtns = new Map()));
    for (let [G, H] of T) {
      let I = h("it-tab dt-tab", H, "", () => this.show(G, 1));
      (this.tabBtns.set(G, I), this.tabs.append(I));
    }
    ((this.list = i(g("div", "dt-list"), 12, 48, 380, 220)), (this.rows = []));
    for (let J = 0; J < 10; J++) {
      let K = g("div", "dt-row hidden" + (J % 2 === 1 ? " is-even" : "")),
        M = ["dt-c-rank", "dt-c-name", "dt-c-value"].map((N) => g("span", "dt-cell " + N));
      (K.append(...M), this.rows.push({ node: K, cells: M }), this.list.append(K));
    }
    ((this.firstBtn = i(
      h("it-btn dt-first", e["首页"], "", () => this.show(this.board, 1)),
      30,
      275,
    )),
      (this.prevBtn = i(
        h("dt-page-btn dt-prev", "Trước", "", () => this.show(this.board, this.page - 1)),
        72,
        277,
      )),
      (this.pageText = i(g("span", "dt-page", "1/1"), 92, 275)),
      (this.nextBtn = i(
        h("dt-page-btn dt-next", "Sau", "", () => this.show(this.board, this.page + 1)),
        121,
        277,
      )),
      (this.lastBtn = i(
        h("it-btn dt-last", e["尾页"], "", () => this.show(this.board, this.pages)),
        146,
        275,
      )),
      (this.mine = i(g("div", "dt-mine"), 190, 275, 145)),
      (this.mailNote = i(g("div", "dt-mailnote", C), 30, 299, 340)),
      (this.days = i(g("div", "dt-days"), 250, 5, 160)),
      s.append(
        v,
        w,
        z,
        D,
        F,
        this.head,
        this.tabs,
        this.list,
        this.firstBtn,
        this.prevBtn,
        this.pageText,
        this.nextBtn,
        this.lastBtn,
        this.mine,
        this.mailNote,
        this.days,
      ),
      this.paint({
        board: 1,
        state: 0,
        days: 0,
        start: 0,
        end: 0,
        page: 1,
        pages: 1,
        rows: [],
        self: 0,
      }));
  }
  get ["visible"]() {
    return this.window.visible;
  }
  ["open"]() {
    (this.window.open(), this.show(1, 1));
  }
  ["close"]() {
    this.window.close();
  }
  ["show"](k, l) {
    this.env.request(k, Math.max(1, l | 0));
  }
  ["paint"](k) {
    ((this.board = k.board),
      (this.page = Math.max(1, k.page)),
      (this.pages = Math.max(1, k.pages)));
    for (let [p, q] of this.tabBtns) q.classList.toggle("is-down", p === k.board);
    ((this.head.textContent = _[k.board] || ""),
      (this.pageText.textContent = this.page + "/" + this.pages),
      (this.mine.textContent = e["当前排名："] + (k.self > 0 ? String(k.self) : e["未上榜"])),
      (this.days.textContent = e["开服天数："] + k.days + e["天"]));
    let l = this.page <= 1,
      m = this.page >= this.pages;
    ((this.firstBtn.disabled = l),
      (this.prevBtn.disabled = l),
      (this.nextBtn.disabled = m),
      (this.lastBtn.disabled = m));
    for (let s = 0; s < this.rows.length; s++) {
      let v = k.rows[s],
        w = this.rows[s];
      (j(w.node, !v),
        v &&
          (w.node.classList.toggle("is-top1", v.rank === 1),
          w.node.classList.toggle("is-top3", v.rank === 2 || v.rank === 3),
          (w.cells[0].textContent = String(v.rank)),
          (w.cells[1].textContent = y(v.name)),
          (w.cells[2].textContent = L(v.value))));
    }
  }
};
export { R as a, e as b, T as c, C as d, y as e, L as f, f as g };
