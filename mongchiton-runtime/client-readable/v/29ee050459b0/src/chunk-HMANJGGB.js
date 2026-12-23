import { G as d } from "./chunk-ZAK6VKNZ.js";
import { a as f } from "./chunk-AGHFFY74.js";
import { a as g, b as h, d as i, e as l, f as m, g as n, h as o } from "./chunk-PV2JRICR.js";
import { a as p } from "./chunk-GVXMU6LM.js";
import { a as r } from "./chunk-4STKYQAT.js";
import { c as s } from "./chunk-2RNPHYRH.js";
import { a as t, b as v } from "./chunk-ASOPM3FN.js";
import { l as x, m as y } from "./chunk-PI46AC43.js";
import { i as E } from "./chunk-ENOQP7AN.js";
import { j as H, k as M, t as N } from "./chunk-CHBC6OTK.js";
var $t = ["Vòng 32", "Vòng 16", "Tứ kết", "Bán kết", "Chung kết"],
  Ht = "Đại Hội Tỷ Võ Thiên Hạ Đệ Nhất";
function I(O) {
  return O >= 1000 && O <= 1998 ? O - 999 : O;
}
function _(O) {
  return O && O.name ? "[" + I(O.server) + "]" + O.name : "";
}
function Wt(O, R) {
  let T = [],
    V = Array.from({ length: 16 }, (X, a0) => a0 + 0.5),
    W = Array.from({ length: 16 }, (X, a0) => R * 16 + a0);
  for (let X = 0; X < 4; X++) {
    let a0 = 8 >> X,
      a1 = [],
      a2 = [];
    for (let a3 = 0; a3 < a0; a3++) {
      let a4 = 2 * a3,
        a5 = 2 * a3 + 1,
        a6 = O[X] && O[X][R * a0 + a3] !== void 0 ? O[X][R * a0 + a3] : -1,
        a7 = (V[a4] + V[a5]) / 2,
        a8 = (a9) => (a6 < 0 ? "none" : a6 === a9 ? "win" : "lose");
      (T.push({ kind: "h", x: X, y: V[a4], len: 0.5, state: a8(W[a4]) }),
        T.push({ kind: "h", x: X, y: V[a5], len: 0.5, state: a8(W[a5]) }),
        T.push({
          kind: "v",
          x: X + 0.5,
          y: V[a4],
          len: V[a5] - V[a4],
          state: a6 < 0 ? "none" : "win",
          match: X * 16 + R * a0 + a3,
          pair: [W[a4], W[a5]],
        }),
        T.push({ kind: "h", x: X + 0.5, y: a7, len: 0.5, state: a6 < 0 ? "none" : "win" }),
        a1.push(a7),
        a2.push(a6));
    }
    ((V = a1), (W = a2));
  }
  return T;
}
var bt = class {
    constructor(O, R, S) {
      if (((this.onWatch = R), S)) {
        ((this.tree = g("div", "ty-br-tree")),
          (this.plates = g("div", "ty-br-plates")),
          (this.win = S),
          S.append(this.tree, this.plates),
          (this.data = null));
        return;
      }
      let T = (this.win = g("div", "ar-win ty-br hidden")),
        V = g("div", "ty-br-bar");
      V.append(g("span", "ty-br-title", Ht));
      let W = h("ar-close ty-br-close", "", () => this.close());
      (W.setAttribute("aria-label", "Đóng"),
        (this.tree = g("div", "ty-br-tree")),
        (this.plates = g("div", "ty-br-plates")),
        T.append(V, W, this.tree, this.plates),
        O.append(T),
        (this.data = null));
      let X = null;
      (V.addEventListener("pointerdown", (a0) => {
        let a1 = T.getBoundingClientRect();
        X = { dx: a0.clientX - a1.left, dy: a0.clientY - a1.top };
      }),
        window.addEventListener("pointermove", (a0) => {
          X &&
            ((T.style.transform = "none"),
            (T.style.left =
              Math.max(0, Math.min(a0.clientX - X.dx, window.innerWidth - 60)) + "px"),
            (T.style.top =
              Math.max(0, Math.min(a0.clientY - X.dy, window.innerHeight - 30)) + "px"));
        }),
        window.addEventListener("pointerup", () => {
          X = null;
        }));
    }
    get ["visible"]() {
      return !this.win.classList.contains("hidden");
    }
    ["open"]() {
      (this.win.classList.remove("hidden"), E(this.win), this.render());
    }
    ["close"]() {
      this.win.classList.add("hidden");
    }
    ["toggle"]() {
      this.visible ? this.close() : this.open();
    }
    ["set"](O) {
      ((this.data = O), this.visible && this.render());
    }
    ["px"](O, R) {
      let S = parseFloat(getComputedStyle(this.win).getPropertyValue(O));
      return Number.isFinite(S) ? S : R;
    }
    ["render"]() {
      let a0 = this.data || { round: 0, times: [], slots: [], wins: [] },
        a1 = this.px("--ty-row", 31),
        a2 = this.px("--ty-bh", 21),
        a3 = this.px("--ty-bw", 121),
        a4 = this.px("--ty-step", 50),
        a5 = this.px("--ty-left", 43),
        a6 = this.px("--ty-w", 948),
        a7 = this.tree;
      a7.replaceChildren();
      let a8 = (au, av, aw, ax, ay) => {
          let az = g("div", au);
          return (
            (az.style.left = av + "px"),
            (az.style.top = aw + "px"),
            (az.style.width = ax + "px"),
            (az.style.height = ay + "px"),
            a7.append(az),
            az
          );
        },
        a9 = a0.wins,
        aa = new Set();
      (a9[0] || []).forEach((au, av) => {
        au >= 0 && aa.add(au === 2 * av ? 2 * av + 1 : 2 * av);
      });
      for (let au = 0; au < 32; au++) {
        let av = au < 16 ? a5 : a6 - a5 - a3,
          aw = a8(
            "ty-br-slot" + (aa.has(au) ? " is-out" : ""),
            av,
            (au % 16) * a1 + (a1 - a2) / 2,
            a3,
            a2,
          );
        ((aw.textContent = _(a0.slots[au])), (aw.title = aw.textContent));
      }
      let ab = (ax, ay, az, aA, aB) => {
        let aC = ay === aA;
        a8(
          "ty-br-line is-" + aB + (aC ? " is-h" : " is-v"),
          Math.min(ax, az),
          Math.min(ay, aA),
          aC ? Math.abs(az - ax) : 0,
          aC ? 0 : Math.abs(aA - ay),
        );
      };
      for (let ax of [0, 1]) {
        let ay = ax === 0 ? a5 + a3 : a6 - a5 - a3,
          az = ax === 0 ? 1 : -1;
        for (let aA of Wt(a9, ax)) {
          let aB = ay + az * aA.x * a4,
            aC = aA.y * a1;
          if (aA.kind === "h") ab(aB, aC, ay + az * (aA.x + aA.len) * a4, aC, aA.state);
          else {
            ab(aB, aC, aB, aC + aA.len * a1, aA.state);
            let aD = (aE) => aE >= 0 && !!(a0.slots[aE] && a0.slots[aE].name);
            if (
              this.onWatch &&
              aA.state === "none" &&
              Math.floor(aA.match / 16) === a0.round &&
              aD(aA.pair[0]) &&
              aD(aA.pair[1])
            ) {
              let aE = a8("ty-br-watch", aB - 9, aC + (aA.len * a1) / 2 - 9, 18, 18);
              ((aE.title = "Xem trận"),
                (aE.dataset.ctAn = "tyvo.xemtran"),
                aE.setAttribute("role", "button"),
                aE.addEventListener("click", () => this.onWatch(aA.match)));
            }
          }
        }
      }
      let ac = 8 * a1,
        ad = a9[3] || [],
        ae = (a9[4] || [])[0] ?? -1,
        af = this.px("--ty-champ-w", 199),
        ag = this.px("--ty-champ-h", 42),
        ah = a6 / 2,
        ai = a5 + a3 + 4 * a4,
        aj = a6 - a5 - a3 - 4 * a4,
        ak = (aF) => (ae < 0 || ad[aF] === void 0 ? "none" : ae === ad[aF] ? "win" : "lose");
      (ab(ai, ac, ah - af / 2, ac, ak(0)), ab(ah + af / 2, ac, aj, ac, ak(1)));
      let al = ae >= 0 ? a0.slots[ae] : null,
        am = ae >= 0 && ad.length === 2 ? (ad[0] === ae ? ad[1] : ad[0]) : -1,
        an = am >= 0 ? a0.slots[am] : null,
        ao = a8("ty-br-champ", ah - af / 2, ac - ag / 2, af, ag),
        ap = g("span", "ty-br-champ-name");
      ((ap.textContent = al ? _(al) : ""), ao.append(ap));
      let aq = a8("ty-br-info", ah - af / 2 - 30, ac + ag / 2 + 8, af + 60, 0),
        ar = g("div", "ty-br-win");
      ar.textContent = "Minh Chủ: " + (al ? _(al) : "chưa có");
      let as = g("div", "ty-br-run");
      ((as.textContent = "Á quân: " + (an ? _(an) : "chưa có")),
        aq.append(ar, as),
        this.plates.replaceChildren());
      for (let aF = 0; aF < 5; aF++) {
        let aG = g(
            "div",
            "ty-br-plate" + (a0.round === aF ? " is-now" : "") + (a0.round > aF ? " is-done" : ""),
          ),
          aH = g("div", "ty-br-pt");
        ((aH.textContent = (a0.times[aF] || "").replace(/ (?=\d{1,2}:\d{2})/, "\x0a")),
          aG.append(g("div", "ty-br-pn", $t[aF]), aH),
          this.plates.append(aG));
      }
    }
  },
  Y = 8,
  b = Object.freeze({
    title: "Chinh phục",
    tabs: ["Hoa Sơn Luận Kiếm", "Liên Đấu 3vs3", d],
    cols: ["Đội", "Tên", "Bản đồ", "Thời gian"],
    first: "Đầu",
    last: "Cuối",
    rule: "Quy tắc Đại Hội Tỷ Võ",
    time: "Quy tắc và yêu cầu",
    bracket: "Lịch thi đấu",
    bag: "Túi Liên Đấu",
    prizes: "Phần thưởng",
    entries: "Danh sách báo danh",
    enter: "Vào Tỷ Võ",
    server: "Thuộc server: ",
    name: "Tên: ",
    level: "Cấp: ",
    power: "Tổng lực chiến đấu: ",
    rank: "Xếp hạng: ",
    ranked: "[Đã xếp hạng]",
    unranked: "Chưa có",
    empty: "Hiện chưa có dữ liệu",
    note: "Vào đấu trường trước giờ thi đấu 5 phút, vắng mặt bị xử thua. Từ Vòng 32 đến Chung kết thi đấu theo cặp / nhánh đã chia (nút Lịch thi đấu). Trên bảng chỉ có 32 người mạnh nhất, tên đội là tên phòng thắng ở Vòng Loại hoặc Vòng Phục Sinh. Quà chỉ nhận một lần khi Đại Hội Tỷ Võ kết thúc, bảng xếp hạng được đặt lại khi Đại Hội kế tiếp bắt đầu.",
  });
function G(O) {
  return Number.isFinite(O) ? String(Math.round(O)) : "0";
}
function Ot(O) {
  return Math.max(1, Math.ceil(O / Y));
}
var vt = class {
    constructor(O, R) {
      ((this.api = R), (this.rows = []), (this.page = 1), (this.picked = 0));
      let { win: S, body: T } = o("panel-btn", "ar-conquer ty-win", b.title, () => this.close());
      this.win = S;
      let V = g("div", "ar-tabs");
      b.tabs.forEach((a4, a5) =>
        V.append(
          h("ar-tab" + (a5 === 2 ? " is-active" : ""), a4, () => {
            a5 !== 2 && (m(this.win), this.close(), R.tab(a5));
          }),
        ),
      );
      let W = g("div", "ar-hs ty-card");
      ((this.frame = new f(() => R.items())),
        (this.figure = this.frame.nodes[0]),
        this.figure.classList.add("ar-hs-figure"));
      let X = i(g("div", "ar-label ar-blue50 ty-head"), 155, 5);
      for (let [a4, a5] of b.cols.entries()) X.append(g("span", "ty-hc" + (a4 + 1), a5));
      let a0 = i(g("div", "ar-hs-list ty-list"), 150, 27);
      ((this.listBody = g("div", "ar-hs-rows")),
        a0.append(this.listBody),
        (this.empty = i(g("div", "ar-label ty-empty hidden", b.empty), 150, 100)),
        (this.pageLabel = i(g("div", "ar-label ar-plain ty-page", "1/1"), 372, 210)),
        (this.info = i(g("div", "ar-label ar-hs-info ty-info"), 5, 243)),
        (this.status = i(g("div", "ar-label ty-status"), 150, 319)));
      let a1 = i(g("div", "ar-label ar-orange ty-note", b.note), 150, 235);
      W.append(
        this.figure,
        X,
        a0,
        this.empty,
        i(
          h("ar-small", b.first, () => this.go(1)),
          296,
          210,
        ),
        i(
          h("ar-page-prev", "", () => this.go(this.page - 1)),
          350,
          210,
        ),
        this.pageLabel,
        i(
          h("ar-page-next", "", () => this.go(this.page + 1)),
          409,
          210,
        ),
        i(
          h("ar-small", b.last, () => this.go(this.pages())),
          436,
          210,
        ),
        this.info,
        a1,
        this.status,
      );
      let a2 = g("div", "ar-cq-foot ty-foot-row nd-pin"),
        a3 = (a6, a7, a8 = "") => h("ar-btn ty-foot" + a8, a6, a7);
      (a2.append(
        a3(b.rule, () => R.notes()),
        a3(b.time, () => R.rules()),
        a3(b.bracket, () => R.bracket()),
        a3(b.entries, () => R.entries()),
        a3(b.prizes, () => R.prizes()),
        a3(b.enter, () => R.enter()),
      ),
        T.append(V, W, a2),
        (this.watchTab = p({ bus: R.bus, kind: () => 3, onBam: () => R.watch(), win: S })),
        S.append(this.watchTab.el),
        O.append(S),
        this.setList({ onList: !1, rows: [] }),
        this.showInfo(null));
    }
    get ["visible"]() {
      return !this.win.classList.contains("hidden");
    }
    ["open"]() {
      (this.win.classList.remove("hidden"),
        E(this.win),
        n(this.win),
        (this.picked = 0),
        this.showInfo(null),
        this.api.refresh());
    }
    ["close"]() {
      (this.win.classList.add("hidden"), this.frame.hideTip());
    }
    ["toggle"]() {
      this.visible ? this.close() : this.open();
    }
    ["pages"]() {
      return Ot(this.rows.length);
    }
    ["go"](O) {
      ((this.page = Math.max(1, Math.min(O, this.pages()))), this.draw());
    }
    ["setList"](O) {
      ((this.rows = O.rows.slice(0, 32)),
        (this.page = Math.min(this.page, this.pages())),
        this.status.replaceChildren());
      let R = g("span", "ty-blue", b.rank),
        S = g("span", O.onList ? "ty-green" : "ty-red", O.onList ? b.ranked : b.unranked);
      (this.status.append(R, S), this.draw());
    }
    ["draw"]() {
      this.listBody.replaceChildren();
      let O = (this.page - 1) * Y;
      for (let R of this.rows.slice(O, O + Y)) {
        let S = g("div", "ar-hs-row ty-row" + (R.id === this.picked ? " is-picked" : ""));
        ((S.dataset.id = String(R.id)),
          [R.group, R.name, R.map, R.time].forEach((T, V) => {
            let W = g("span", "ty-c" + (V + 1));
            ((W.textContent = T), S.append(W));
          }),
          S.addEventListener("click", () => this.pick(R)),
          this.listBody.append(S));
      }
      (this.empty.classList.toggle("hidden", this.rows.length > 0),
        (this.pageLabel.textContent = this.page + "/" + this.pages()));
    }
    ["pick"](O) {
      this.picked = O.id;
      for (let R of this.listBody.children)
        R.classList.toggle("is-picked", R.dataset.id === String(O.id));
      (this.frame.clear(), this.showInfo(O), this.api.rank(O.id));
    }
    ["showInfo"](O) {
      this.info.replaceChildren();
      let R = (S, T, V) => {
        let W = g("div");
        W.append(g("span", "ty-orange", S));
        let X = g("span", V || "");
        ((X.textContent = T), W.append(X), this.info.append(W));
      };
      (R(b.server, O ? String(I(O.server)) : "", "ty-white"),
        R(b.name, O ? O.name : "", "ty-white"),
        R(b.level, O ? String(O.level) : "", "ty-white"),
        R(b.power, O ? G(O.power) : "", "ty-green"));
    }
    ["onEquip"](O) {
      this.visible && O.id === this.picked && this.frame.set(O);
    }
  },
  At = "Quy tắc Đại Hội Tỷ Võ",
  Bt = Object.freeze([
    [
      "Vòng đấu loại:",
      "#ffffff",
      [
        "Vào bản đồ, bắt đầu hỗn chiến. Tìm và đánh tất cả người chơi khác ra khỏi bản đồ. Người còn lại sau cùng là người chiến thắng",
        " Người thắng cuộc sẽ được vào vòng đấu 32 người mạnh nhất.",
      ],
    ],
    [
      "Vòng đấu Phục Sinh Chiến:",
      "#ffff00",
      [
        "Người chơi nào bị thất bại trong vòng đấu loại. Sử dụng Phục Sinh Phù để đưa người chơi tham gia vào Phục Sinh Chiến. Tìm",
        " đồng thời đuổi người chơi khác ra khỏi bản đồ, còn lại người cuối cùng, có thể biến thành hắc mã tuyển thủ để vào top 32.",
      ],
    ],
    [
      "Vòng đấu 32 người mạnh nhất:",
      "#ffd700",
      [
        "32 người mạnh nhất sẽ tiến hành thi đấu 1vs1. Mỗi người chơi nhận được [Thiên Sơn Tuyết Liên]x5. Đánh bại đối phương để",
        ", đuổi y ra khỏi bản đồ là thắng, người thắng sẽ được vào top 16.",
      ],
    ],
    [
      "Vòng đấu 16 người mạnh nhất:",
      "#00c957",
      [
        "16 người mạnh nhất sẽ tiến hành thi đấu 1vs1. Mỗi người chơi nhận được [Thiên Sơn Tuyết Liên]x5. Đánh bại đối phương để",
        ", đuổi y ra khỏi bản đồ là thắng, người thắng sẽ được vào top 8.",
      ],
    ],
    [
      "Vòng đấu tứ kết:",
      "#00ff00",
      [
        "8 người mạnh nhất sẽ tiến hành thi đấu 1vs1. Mỗi người chơi nhận được [Thiên Sơn Tuyết Liên]x5. Đánh bại đối phương để",
        ", đuổi y ra khỏi bản đồ là thắng, người thắng sẽ được vào top 4.",
      ],
    ],
    [
      "Vòng đấu bán kết:",
      "#1e90ff",
      [
        "4 người mạnh nhất sẽ tiến hành thi đấu 1vs1. Mỗi người chơi nhận được [Thiên Sơn Tuyết Liên]x5. Đánh bại đối phương để",
        ", đuổi y ra khỏi bản đồ là thắng, người thắng sẽ được vào chung kết.",
      ],
    ],
    [
      "Vòng đấu chung kết:",
      "#da70d6",
      [
        "2 người mạnh nhất sẽ tiến hành thi đấu 1vs1. Mỗi người chơi nhận được [Thiên Sơn Tuyết Liên]x5. Đánh bại đối phương để",
        " nhận được chức Võ Lâm Minh Chủ.",
      ],
    ],
  ]),
  jt = [
    "Chú ý: Nếu sau thời gian quy định chưa có ai thắng. Người nào còn Thiên Sơn Tuyết Liên nhiều hơn sẽ là người",
    " chiến thắng. Nếu số lượng Thiên Sơn Tuyết Liên còn lại bằng nhau, ai có sức chiến đấu cao sẽ là người chiến thắng.",
  ],
  wt = class {
    constructor(O) {
      let { win: R, body: S } = o("second-btn", "ty-notes", At, () => this.close());
      this.win = R;
      let T = g("div", "ty-notes-text"),
        V = (X, a0, a1, a2) => {
          let a3 = g("p", a2);
          X && a3.append(g("span", "ty-notes-head", X), g("br"));
          let a4 = g("span", "", a1.join("\x0a"));
          return ((a4.style.color = a0), a3.append(a4), a3);
        };
      for (let [X, a0, a1] of Bt) T.append(V(X, a0, a1, "ty-notes-round"));
      let W = V("", "#ff0000", jt, "ty-notes-foot");
      (T.append(W), S.append(T), O.append(R));
    }
    ["open"]() {
      (this.win.classList.remove("hidden"), E(this.win));
    }
    ["close"]() {
      this.win.classList.add("hidden");
    }
  },
  It = "Quy tắc và yêu cầu",
  Q = [
    [/Thiên Sơn Tuyết Liên|Vé Đại Hội Tỷ Võ/, "m", (O) => "[" + O + "]"],
    [/Tuyết Liên/, "m"],
    [/Võ Lâm Minh Chủ/, "mc"],
    [
      /ai vắng mặt bị xử thua|hết cây thì bị loại|ra khỏi sân bị thu hết|tự rời sân trước đó là bỏ cuộc/,
      "d",
    ],
    [/\d+ phút sau bắt đầu, đấu \d+ phút/, "g"],
    [/trước giờ thi đấu \d+ phút/, "v"],
    [/\d[\d.]*(?= trở lên)|một lần/, "v"],
  ],
  Rt = new RegExp(Q.map((O) => "(" + O[0].source + ")").join("|"), "g");
function _t(O, R = "") {
  let S = [],
    T = 0;
  for (let V of O.matchAll(Rt)) {
    let W = V.slice(1).findIndex((X) => X !== void 0);
    (V.index > T && S.push([O.slice(T, V.index), R]),
      S.push([Q[W][2] ? Q[W][2](V[0]) : V[0], Q[W][1]]),
      (T = V.index + V[0].length));
  }
  return (T < O.length && S.push([O.slice(T), R]), S);
}
var xt = /\s*Người thắng Chung Kết là Võ Lâm Minh Chủ\.?\s*$/,
  Pt = /^([^:]{2,24}): (.+?\d{1,2}:\d{2}.*?)(?: \(([^)]+)\))?$/;
function Qt(O) {
  let R = { intro: "", signup: null, cond: [], rows: [], rules: [], champ: !1, rest: [] };
  for (let S of String(O || "")
    .split("\x0a")
    .map((T) => T.trim())
    .filter(Boolean)) {
    let T;
    (xt.test(S) && ((R.champ = !0), (S = S.replace(xt, ""))),
      /^Đại Hội Tỷ Võ diễn ra/.test(S)
        ? (R.intro = S)
        : (T = /^Báo danh: (.+?), gặp (.+?) ở (.+?)\.?$/.exec(S))
          ? (R.signup = { when: T[1], npc: T[2], place: T[3] })
          : (T = /^Điều kiện: (.+?)\.?$/.exec(S))
            ? (R.cond = T[1]
                .split(/; |, (?=nhận)/)
                .map((V) => V.charAt(0).toUpperCase() + V.slice(1)))
            : (T = Pt.exec(S))
              ? R.rows.push({ name: T[1], when: T[2], place: T[3] || "" })
              : (T = /^Thiên Sơn Tuyết Liên \(vòng loại\): (.+)$/.exec(S))
                ? R.rules.push({
                    label: "Vòng loại",
                    text: T[1].replace(/phát (\d+) cây/, "phát $1 Thiên Sơn Tuyết Liên"),
                  })
                : (T = /^(Từ Vòng 32 tới Chung Kết): (.+)$/.exec(S))
                  ? R.rules.push({ label: T[1], text: T[2] })
                  : /^Vào sân trước/.test(S)
                    ? R.rules.unshift({ label: "", text: S })
                    : S && R.rest.push(S));
  }
  return R;
}
function Z(O, R, S) {
  for (let [T, V] of _t(R, S))
    O.append(V ? g("span", "ty-rl-" + V, T) : document.createTextNode(T));
  return O;
}
var P = (O) => {
  let R = g("div", "ty-rl-muc");
  return (R.append(g("span", "ty-rl-tieu", O)), R);
};
function Kt(O, R) {
  let S = Qt(R);
  (O.replaceChildren(), S.intro && O.append(g("p", "ty-rl-intro", S.intro)));
  let T = g("div", "ty-rl-grid"),
    V = g("div", "ty-rl-left");
  if (S.signup) {
    let W = P("Báo danh");
    W.append(g("div", "ty-rl-g", S.signup.when));
    let X = g("div");
    (X.append(
      "Gặp ",
      g("span", "ty-rl-n", S.signup.npc),
      " ở ",
      g("span", "ty-rl-n", S.signup.place),
    ),
      W.append(X),
      V.append(W));
  }
  if (S.cond.length) {
    let a0 = P("Điều kiện");
    (S.cond.forEach((a1) => a0.append(Z(g("div"), a1))), V.append(a0));
  }
  if ((V.childNodes.length && T.append(V), S.rows.length)) {
    let a1 = P("Lịch thi đấu"),
      a2 = g("table", "ty-rl-lich"),
      a3 = g("tr");
    (["Vòng", "Thời gian", "Sân"].forEach((a4) => a3.append(g("th", "", a4))), a2.append(a3));
    for (let a4 of S.rows) {
      let a5 = g("tr", /^Chung Kết$/i.test(a4.name) ? "ty-rl-ck" : "");
      (a5.append(
        g("td", /^Chung Kết$/i.test(a4.name) ? "ty-rl-v" : "", a4.name),
        g("td", "ty-rl-g", a4.when),
        g("td", a4.place ? "ty-rl-n" : "ty-rl-mo", a4.place || "—"),
      ),
        a2.append(a5));
    }
    (a1.append(a2), T.append(a1));
  }
  if ((T.childNodes.length && O.append(T), S.rules.length || S.rest.length)) {
    let a6 = P("Luật thi đấu"),
      a7 = g("ul", "ty-rl-luat");
    for (let a8 of S.rules) {
      let a9 = g("li");
      (a8.label && a9.append(g("span", "ty-rl-v", a8.label + ":\x20")), a7.append(Z(a9, a8.text)));
    }
    for (let aa of S.rest) a7.append(Z(g("li"), aa));
    (a6.append(a7), O.append(a6));
  }
  if (S.champ) {
    let ab = g("p", "ty-rl-champ");
    (ab.append("Người thắng Chung Kết trở thành ", g("span", "ty-rl-mc", "Võ Lâm Minh Chủ")),
      O.append(ab));
  }
}
var kt = class {
    constructor(O) {
      let { win: R, body: S } = o("second-btn", "ty-notes ty-rules-win", It, () => this.close());
      ((this.win = R), (this.box = g("div", "ty-rl")), S.append(this.box), O.append(R));
    }
    ["open"](O) {
      (Kt(this.box, O), (this.box.scrollTop = 0), this.win.classList.remove("hidden"), E(this.win));
    }
    ["close"]() {
      this.win.classList.add("hidden");
    }
  },
  Tt = 10,
  C = Object.freeze({
    title: "Danh sách báo danh",
    cols: ["STT", "Tên nhân vật", "Máy chủ", "Môn phái", "Cấp", "Lực chiến", "Phòng"],
    total: "Đã báo danh: ",
    people: " người",
    search: "Nhập tên nhân vật",
    find: "Tìm",
    first: "Đầu",
    last: "Cuối",
    me: " (Bạn)",
    signed: "Bạn đã báo danh kỳ này.",
    unsigned: "Bạn chưa báo danh kỳ này.",
    empty: "Không có ai khớp",
    none: "Chưa có ai báo danh",
  });
function Dt(O) {
  return O ? C.empty : C.none;
}
function K(O) {
  let R = String(O);
  return R.length === 8 ? "Kỳ " + R.slice(6) + "/" + R.slice(4, 6) + "/" + R.slice(0, 4) : "";
}
function Xt(O, R, S) {
  return [
    String(R.no || O.page * Math.max(O.rows.length, 1) + S + 1),
    l(R.name) + (R.mine ? C.me : ""),
    String(I(R.server)),
    s[R.party] || "-",
    String(R.level),
    String(Math.round(R.power)),
    R.room || "-",
  ];
}
var Lt = class {
    constructor(O, R) {
      ((this.api = R), (this.page = 0), (this.pages = 1), (this.name = ""));
      let { win: S, body: T } = o("panel-btn", "ty-ent", C.title, () => this.close());
      ((this.win = S),
        (this.kyLine = i(g("div", "ar-label ar-yellow ty-ent-ky"), 14, 8)),
        (this.totalLine = i(g("div", "ar-label ar-green ty-ent-total"), 300, 8)),
        (this.input = g("input", "ty-ent-input")),
        (this.input.type = "text"),
        (this.input.maxLength = 32),
        (this.input.placeholder = C.search),
        this.input.addEventListener("keydown", (W) => {
          W.key === "Enter" && this.find();
        }));
      let V = i(g("div", "ty-ent-head"), 14, 62);
      (C.cols.forEach((W, X) => V.append(g("span", "ty-ec" + X, W))),
        (this.list = i(g("div", "ty-ent-list"), 14, 84)),
        this.draw(null),
        (this.pageLabel = i(g("div", "ar-label ar-plain ty-ent-page", "1/1"), 250, 330)),
        (this.status = i(g("div", "ar-label ty-ent-status"), 14, 360)),
        T.append(
          this.kyLine,
          this.totalLine,
          i(this.input, 14, 32),
          i(
            h("ar-btn", C.find, () => this.find()),
            220,
            33,
          ),
          V,
          this.list,
          i(
            h("ar-small", C.first, () => this.go(0)),
            180,
            330,
          ),
          i(
            h("ar-page-prev", "", () => this.go(this.page - 1)),
            228,
            330,
          ),
          this.pageLabel,
          i(
            h("ar-page-next", "", () => this.go(this.page + 1)),
            318,
            330,
          ),
          i(
            h("ar-small", C.last, () => this.go(this.pages - 1)),
            350,
            330,
          ),
          this.status,
        ),
        O.append(S));
    }
    get ["visible"]() {
      return !this.win.classList.contains("hidden");
    }
    ["open"]() {
      (this.win.classList.remove("hidden"),
        E(this.win),
        (this.page = 0),
        (this.name = ""),
        (this.input.value = ""),
        this.draw(null),
        this.ask());
    }
    ["close"]() {
      this.win.classList.add("hidden");
    }
    ["ask"]() {
      this.api.ask({ page: this.page, per: Tt, name: this.name });
    }
    ["find"]() {
      ((this.name = this.input.value.trim()), (this.page = 0), this.ask());
    }
    ["go"](O) {
      ((this.page = Math.max(0, Math.min(O, this.pages - 1))), this.ask());
    }
    ["set"](O) {
      this.visible &&
        ((this.page = O.page),
        (this.pages = Math.max(O.pages, 1)),
        (this.kyLine.textContent = K(O.ky) + " · Đại Hội Tỷ Võ"),
        (this.totalLine.textContent = C.total + O.total + C.people),
        (this.pageLabel.textContent = O.page + 1 + "/" + this.pages),
        (this.status.textContent = O.signed ? C.signed : C.unsigned),
        this.draw(O));
    }
    ["draw"](O) {
      this.list.replaceChildren();
      let R = O ? O.rows : [];
      for (let S = 0; S < Tt; S++) {
        let T = R[S],
          V = g("div", T ? "ty-ent-row" + (T.mine ? " is-mine" : "") : "ty-ent-blank");
        ((T ? Xt(O, T, S) : C.cols.map(() => "")).forEach((W, X) =>
          V.append(g("span", "ty-ec" + X, W)),
        ),
          this.list.append(V));
      }
      R.length === 0 && O && this.list.append(g("div", "ty-ent-empty", Dt(this.name)));
    }
  },
  B = Object.freeze({
    title: "Kết quả Đại Hội Tỷ Võ",
    stopped: "Bạn đã dừng bước ở",
    result: "Thành tích của bạn",
    gifts: "Phần thưởng thành tích của bạn",
    mail: "Quà đã gửi vào thư, hạn 3 ngày.",
    open: "Mở thư",
  });
function zt(O) {
  return {
    intro: O.stage <= 5 ? B.stopped : B.result,
    big: (O.stage === 0 ? "Vòng Loại" : O.stageName).toUpperCase(),
    season: K(O.ky) ? K(O.ky) + " · Đại Hội Tỷ Võ" : "Đại Hội Tỷ Võ",
  };
}
function J(O, R, S, T, V, W = 1) {
  R.replaceChildren();
  let X = S.items.map((a1, a2) => {
      let a3 = t("tyvo-kq-o");
      return (
        (a3.root.style.left = a2 * T + "px"),
        (a3.root.style.top = "0px"),
        W !== 1 &&
          ((a3.root.style.transformOrigin = "0 0"), (a3.root.style.transform = "scale(" + W + ")")),
        y(
          a3.root,
          () => ({ id: a1.id, count: a1.count, bind: !0 }),
          () => O,
        ),
        R.append(a3.root),
        a3
      );
    }),
    a0 = () => {
      S.items.forEach((a1, a2) => {
        let a3 = O && typeof O.def == "function" ? O.def(a1.id) : null;
        v(X[a2], a3, a3 ? { count: a1.count, quality: a3.quality || 1, bind: !0 } : null);
      });
    };
  (a0(),
    O &&
      (x(
        S.items.map((a1) => a1.id),
        O,
      ),
      typeof O.onChange == "function" &&
        O.onChange((a1) => {
          a1 === "defs" && V() && R.isConnected && a0();
        })));
}
var Ct = class {
    constructor(O, R, S) {
      this.items = R;
      let { win: T, body: V } = o("panel-btn", "ty-kq", B.title, () => this.close());
      ((this.win = T),
        (this.season = g("div", "ty-kq-line ty-kq-season")),
        (this.intro = g("div", "ty-kq-line ty-kq-intro")),
        (this.big = g("div", "ty-kq-line ty-kq-big")),
        (this.gifts = g("div", "ty-kq-line ty-kq-gifts", B.gifts)),
        (this.strip = i(g("div", "ty-kq-strip"), 0, 0)),
        (this.mail = g("div", "ty-kq-line ty-kq-mail", B.mail)));
      let W = g("div", "ty-kq-row");
      W.append(this.strip);
      let X = h("ar-btn ty-kq-open", B.open, () => {
        (this.close(), S());
      });
      (V.append(this.season, this.intro, this.big, this.gifts, W, this.mail, X), O.append(T));
    }
    get ["visible"]() {
      return !this.win.classList.contains("hidden");
    }
    ["close"]() {
      this.win.classList.add("hidden");
      let O = this.items();
      O && O.tooltip && O.tooltip.hide();
    }
    ["show"](O) {
      let R = zt(O);
      ((this.season.textContent = R.season),
        (this.intro.textContent = R.intro),
        (this.big.textContent = R.big));
      let S = 44;
      ((this.strip.style.width = Math.max(O.items.length, 1) * S + "px"),
        (this.strip.style.marginLeft = -(Math.max(O.items.length, 1) * S - 8) / 2 + "px"),
        J(this.items(), this.strip, O, S, () => this.visible),
        this.win.classList.remove("hidden"),
        E(this.win));
    }
  },
  A = Object.freeze({
    title: "Phần thưởng Đại Hội Tỷ Võ",
    join: "Quà tham gia",
    joinSub: "đã vào sân nhưng không vào được Top 32",
    rank: "Quà xếp hạng",
    rankSub: "người vào Top 32, tính theo thành tích cao nhất",
    note: "Mỗi người chỉ nhận một mức cao nhất, không cộng dồn. Quà gửi vào thư khi Đại Hội kết thúc, hạn 3 ngày, đồ nhận được là đồ khoá.",
    empty: "Quà Đại Hội Tỷ Võ đang được thiết kế lại, sẽ cập nhật sau.",
  }),
  St = 2;
function Ut(O) {
  return {
    join: O.rows.filter((R) => R.stage < St).sort((R, S) => R.stage - S.stage),
    rank: O.rows.filter((R) => R.stage >= St).sort((R, S) => S.stage - R.stage),
  };
}
var Ft = 40,
  Yt = 40,
  Mt = class {
    constructor(O, R, S) {
      ((this.items = R), (this.ask = S), (this.key = ""));
      let { win: T, body: V } = o("panel-btn", "ty-qua", A.title, () => this.close());
      ((this.win = T),
        (this.list = i(g("div", "ty-qua-list"), 14, 8)),
        (this.empty = i(g("div", "ar-label ty-empty hidden", A.empty), 14, 120)),
        V.append(
          this.list,
          this.empty,
          i(g("div", "ar-label ar-orange ty-qua-note", A.note), 14, 380),
        ),
        O.append(T));
    }
    get ["visible"]() {
      return !this.win.classList.contains("hidden");
    }
    ["open"]() {
      (this.win.classList.remove("hidden"), E(this.win), this.ask());
    }
    ["close"]() {
      this.win.classList.add("hidden");
      let O = this.items();
      O && O.tooltip && O.tooltip.hide();
    }
    ["set"](O) {
      let R = JSON.stringify(O.rows);
      if (R === this.key) return;
      ((this.key = R),
        this.list.replaceChildren(),
        this.empty.classList.toggle("hidden", O.rows.length > 0));
      let S = Ut(O),
        T = (V, W, X) => {
          if (X.length === 0) return;
          let a0 = g("div", "ty-qua-head");
          (a0.append(g("span", "ar-blue50", V), g("span", "ty-qua-sub", "\x20(" + W + ")")),
            this.list.append(a0));
          for (let a1 of X) {
            let a2 = g("div", "ty-qua-row");
            a2.style.height = Ft + "px";
            let a3 = g("div", "ty-qua-strip");
            (a2.append(g("span", "ty-qua-name", a1.name), a3),
              this.list.append(a2),
              J(this.items(), a3, { items: a1.items }, Yt, () => this.visible));
          }
        };
      (T(A.join, A.joinSub, S.join), T(A.rank, A.rankSub, S.rank));
    }
  },
  q = Object.freeze({
    title: "Đại Hội Tỷ Võ",
    titleCross: "Đại Hội Tỷ Võ Liên Server",
    name: "Tên: ",
    level: "Cấp: ",
    power: "Lực chiến đấu: ",
    server: "Máy chủ: ",
    winner: " là người chiến thắng trận này!",
    back: "Về server cũ",
  });
function D(O) {
  let R = g("span", "ty-vs-so");
  for (let S of String(Math.max(0, Math.floor(O)))) {
    let T = document.createElement("img");
    ((T.alt = S), (T.draggable = !1), (T.src = M(H.UI, "ui.combo.no." + S)), R.append(T));
  }
  return R;
}
function j(O, R) {
  let S = document.createElement("img");
  return ((S.alt = ""), (S.draggable = !1), (S.className = R || ""), (S.src = M(H.UI, O)), S);
}
function Gt(O, R, S = 6) {
  O.replaceChildren();
  for (let T = 0; T < S; T++)
    O.append(j(T < R ? "ui.biwuDahui.star.liang" : "ui.biwuDahui.star.an", "ty-vs-sao"));
}
function Zt(O, R) {
  let S = g("div", "ty-vs-hp");
  S.append(j("ui.kungfu.exp.bg", "ty-vs-hp-bg"));
  let T = g("div", "ty-vs-hp-track"),
    V = g("div", "ty-vs-hp-fill");
  return (
    (V.style.width = (R > 0 ? Math.round(100 * Math.max(0, Math.min(1, O / R))) : 0) + "%"),
    T.append(V),
    S.append(T),
    (S.title = Math.floor(O) + " / " + Math.floor(R)),
    S
  );
}
function Jt(O, R) {
  let S = [
    [q.name + O.name, "ty-vs-ten"],
    [q.level + O.level, "ty-vs-cap"],
    [q.power + G(O.power), "ty-vs-luc"],
  ];
  return (R && S.push([q.server + O.server, "ty-vs-mc"]), S);
}
var tn = (O) => (O.cross ? q.titleCross : q.title);
function nn(O, R, S, T) {
  let V = new r({ centerX: S, bottomY: T, className: "ty-vs-fig" });
  return (O.append(V.node), (V.xong = V.set("mid" + R.body, R.look)), V);
}
var Vt = class {
    constructor(O) {
      ((this.root = g("div", "ty-tiso hidden")),
        (this.n1 = g("div", "ty-tiso-ten ty-tiso-t1")),
        (this.n2 = g("div", "ty-tiso-ten ty-tiso-t2")),
        (this.b1 = g("div", "ty-tiso-o ty-tiso-o1")),
        (this.b2 = g("div", "ty-tiso-o ty-tiso-o2")),
        N(this.b1, "box"),
        N(this.b2, "box"));
      let R = j("ui.combo.no.maohao", "ty-tiso-hai");
      (this.root.append(this.n1, this.n2, this.b1, this.b2, R),
        O.append(this.root),
        (this.rows = []));
    }
    get ["visible"]() {
      return !this.root.classList.contains("hidden");
    }
    ["set"](O) {
      if (((this.rows = O), O.length === 0)) {
        this.hide();
        return;
      }
      let [R, S] = [O[0], O[1] || { name: "", score: 0 }];
      ((this.n1.textContent = R.name),
        (this.n2.textContent = S.name),
        (this.n1.title = R.name),
        (this.n2.title = S.name),
        this.b1.replaceChildren(D(R.score)),
        this.b2.replaceChildren(D(S.score)),
        this.root.classList.remove("hidden"));
    }
    ["hide"]() {
      this.root.classList.add("hidden");
    }
  },
  Et = class {
    constructor(O, R) {
      this.back = R;
      let { win: S, body: T } = o("panel-btn", "ty-vs", q.title, () => this.close());
      ((this.win = S), (this.body = T), O.append(S), (this.d = null));
    }
    get ["visible"]() {
      return !this.win.classList.contains("hidden");
    }
    ["close"]() {
      this.win.classList.add("hidden");
    }
    ["show"](O) {
      ((this.d = O), this.win.classList.toggle("ty-vs-cross", O.cross));
      let R = this.win.querySelector(".ar-title");
      R && (R.textContent = tn(O));
      let S = this.body;
      S.replaceChildren(j("ui.biwuDahui.bifen.bg", "ty-vs-nen"));
      let [T, V] = [O.rows[0], O.rows[1]],
        W = (a4, a5) => {
          if (!a4) return;
          let a6 = a5 === 0 ? 100 : 400,
            a7 = a5 === 0 ? 24 : 329,
            a8 = Zt(a4.hp, a4.hpMax);
          a8.style.left = (a5 === 0 ? 34 : 340) + "px";
          let a9 = g("div", "ty-vs-saohang");
          ((a9.style.left = (a5 === 0 ? 45 : 351) + "px"), Gt(a9, a4.stars));
          let aa = g("div", "ty-vs-hinh");
          if ((nn(aa, a4, a6, 220), S.append(a8, aa, a9), !a4.online)) {
            let ab = j("ui.biwuDahui.diaoxian", "ty-vs-off");
            ((ab.style.left = (a5 === 0 ? 52 : 357) + "px"), S.append(ab));
          }
          Jt(a4, O.cross).forEach(([ac, ad], ae) => {
            let af = g("div", "ty-vs-dong " + ad, ac);
            ((af.style.left = a7 + "px"),
              (af.style.top = 261 + ae * (O.cross ? 14 : 17) + "px"),
              (af.title = ac),
              S.append(af));
          });
        };
      (W(T, 0), W(V, 1));
      let X = j("ui.combo.no.maohao", "ty-vs-hai"),
        a0 = D(T ? T.score : 0),
        a1 = D(V ? V.score : 0);
      (a0.classList.add("ty-vs-so1"), a1.classList.add("ty-vs-so2"), S.append(X, a0, a1));
      let a2 = g("div", "ty-vs-thang"),
        a3 = g("span", "ty-vs-thang-ten", O.winner);
      if ((a2.append(a3, g("span", "ty-vs-thang-loi", q.winner)), S.append(a2), O.cross)) {
        let a4 = g("button", "ar-btn ty-vs-back", q.back);
        ((a4.type = "button"),
          a4.addEventListener("click", () => {
            (a4.blur(), this.back(), this.close());
          }),
          S.append(a4));
      }
      (this.win.classList.remove("hidden"), E(this.win));
    }
  };
export {
  Ht as a,
  I as b,
  bt as c,
  b as d,
  G as e,
  vt as f,
  At as g,
  Bt as h,
  jt as i,
  wt as j,
  It as k,
  Kt as l,
  kt as m,
  C as n,
  Dt as o,
  K as p,
  Xt as q,
  Lt as r,
  B as s,
  zt as t,
  J as u,
  Ct as v,
  A as w,
  Ut as x,
  Mt as y,
  q as z,
  D as A,
  j as B,
  Gt as C,
  Zt as D,
  Jt as E,
  tn as F,
  nn as G,
  Vt as H,
  Et as I,
};
