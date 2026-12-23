import "./chunk-6W54ZZM5.js";
import { k as e } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { a as f, b as g, e as h, f as i, g as l, h as n } from "./chunk-4T5OECR2.js";
import { l as o } from "./chunk-YG7ZKKRG.js";
import { c as s, i as t, o as u } from "./chunk-6WZAXON5.js";
import { m as S } from "./chunk-PI46AC43.js";
import "./chunk-77CHULEZ.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import "./chunk-QFW2SN56.js";
import "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
var C = 844,
  x = 390,
  j = ["khung", "up", "ngua", "orb0", "orb1", "nn", "nc", "bt"],
  J = 118,
  Z = 64,
  Q = 74,
  H = 94,
  R = 280,
  c = {
    cucPham: "Cực phẩm có cơ hội xuất hiện ở ván này",
    gopY: "Không vừa ý, bấm «Làm mới miễn phí» để đổi bộ thẻ.",
    honDon: "Hỗn Độn Khí đầy: có tỉ lệ Miễn phí rút phần thưởng siêu cấp",
    hetLuot: "Đã hết lượt làm mới miễn phí. Bấm «Bắt đầu trò chơi» để chơi bộ thẻ này.",
    lat: "Chạm thẻ úp để lật. Đã lật",
    batDau: "Bắt đầu trò chơi",
    lamMoi: "Làm mới miễn phí",
    choiLai: "Chơi lại",
    nhan: "Nhận",
    rut: "Miễn phí rút thưởng",
    dong: "Đóng",
    thongBao: "Thông báo",
    chonKieu: "Chọn kiểu mở",
    ketQua: "Kết quả ván này",
    cham: "Chạm vào thẻ để xem chú giải.",
    chonThe: "Chạm một thẻ để rút thưởng.",
    cucPhamNhan: "Cực phẩm",
  },
  w = null;
function k(a0, a1, a2, a3, a4) {
  return (
    (a0.style.left = a1 + "px"),
    (a0.style.top = a2 + "px"),
    a3 !== void 0 && (a0.style.width = a3 + "px"),
    a4 !== void 0 && (a0.style.height = a4 + "px"),
    a0
  );
}
function r(a0, a1, a2, a3, a4, a5, a6) {
  let a7 = s("div", "tny-a " + a0, a6 || "");
  return (k(a7, a1, a2, a3, a4), a5 && a5.append(a7), a7);
}
function E() {
  if (!w) return;
  let a0 = w.ui.clientWidth || window.innerWidth,
    a1 = w.ui.clientHeight || window.innerHeight,
    a2 = Math.min(a0 / C, a1 / x);
  w.st.style.transform =
    "translate(" + (a0 - C * a2) / 2 + "px, " + (a1 - x * a2) / 2 + "px) scale(" + a2 + ")";
}
function K(a0) {
  if (w) return w;
  let a1 = s("div", "tny hidden");
  for (let a3 of j) a1.style.setProperty("--tny-" + a3, 'url("' + e("tny-" + a3) + "\x22)");
  let a2 = s("div", "tny-st");
  return (
    a1.append(a2),
    a0.append(a1),
    (w = { root: a1, st: a2, ui: a0, pops: new Set(), wins: new Set() }),
    window.addEventListener("resize", E),
    typeof ResizeObserver == "function" && new ResizeObserver(E).observe(a0),
    E(),
    w
  );
}
function L() {
  if (!w) return;
  let a0 = w.pops.size > 0 || [...w.wins].some((a1) => a1.visible);
  (w.root.classList.toggle("hidden", !a0), a0 && E());
}
function m(a0, a1, a2) {
  a0.textContent = "";
  let a3 = s("span", "", a1);
  (a0.append(a3), a2 !== void 0 && (a0.className = "tny-a tny-t " + a2));
}
function b(a0, a1, a2, a3, a4, a5, a6, a7) {
  let a8 = s("button", "tny-a tny-btn " + a1, "");
  return (
    (a8.type = "button"),
    k(a8, a2, a3, a4, a5),
    a8.append(s("span", "", a6)),
    a8.addEventListener("click", () => {
      a8.disabled || a7();
    }),
    a0.append(a8),
    (a8.setLabel = (a9) => {
      a8.firstChild.textContent = a9;
    }),
    a8
  );
}
function P(a0, a1, a2, a3, a4, a5, a6) {
  let a7 = r("tny-img tny-khung", a1, a2, a3, a4, a0),
    a8 = r("tny-t tny-tt", a1 + a3 * 0.34, a2 + a4 * 0.005, a3 * 0.32, a4 * 0.075, a0);
  m(a8, a5);
  let a9 = a1 + a3 - a4 * 0.1 - 6 + (a4 * 0.1) / 2,
    aa = a2 + 3 + (a4 * 0.1) / 2,
    ab = s("button", "tny-a tny-x", "");
  return (
    (ab.type = "button"),
    ab.setAttribute("aria-label", c.dong),
    k(ab, a9 - 24, aa - 24, 48, 48),
    ab.addEventListener("click", a6),
    a0.append(ab),
    {
      win: a7,
      title: a8,
      close: ab,
      inner: { x: a1 + 0.019 * a3, y: a2 + 0.148 * a4, w: 0.961 * a3, h: 0.815 * a4 },
    }
  );
}
function A(a0, a1, a2, a3, a4, a5) {
  let a6 = K(a0),
    a7 = s("div", "tny-dim"),
    a8 = (C - a1) / 2,
    a9 = (x - a2) / 2,
    aa = () => {
      (a7.remove(), a6.pops.delete(a7), L());
    },
    ab = P(a7, a8, a9, a1, a2, a3, () => {
      (aa(), a5 && a5());
    });
  return (a4(ab.inner, aa, a7), a6.st.append(a7), a6.pops.add(a7), L(), { close: aa, node: a7 });
}
function X(a0, a1) {
  let a2 = a1.buttons && a1.buttons.length ? a1.buttons : [{ label: f["确定"] }];
  return A(a0, 420, 230, c.thongBao, (a3, a4, a5) => {
    let a6 = r("tny-msg2", a3.x + 10, a3.y + 6, a3.w - 20, a3.h - 62, a5);
    t(a6, a1.text);
    let a7 = a2.length,
      a8 = a7 === 1 ? 190 : 170;
    a2.forEach((a9, aa) => {
      let ab = a7 === 1 ? a3.x + a3.w / 2 - a8 / 2 : aa === 0 ? a3.x + 16 : a3.x + a3.w - 16 - a8;
      b(a5, aa === 0 ? "tny-nc" : "tny-nn", ab, a3.y + a3.h - 52, a8, 44, a9.label, () => {
        (a4(), a9.run && a9.run());
      });
    });
  });
}
function O(a0, a1, a2, a3, a4, a5) {
  return X(a0, {
    text: a1,
    buttons: [
      { label: a2, run: a4 },
      { label: a3, run: a5 },
    ],
  });
}
function tt(a0, a1) {
  return A(a0, 520, 300, c.chonKieu, (a2, a3, a4) => {
    (r(
      "tny-t tny-gold2",
      a2.x,
      a2.y + 2,
      a2.w,
      16,
      a4,
      "Mỗi ván tốn 1 Túi Như Ý, lật tối đa 4 thẻ.",
    ),
      [
        [
          f["普通模式"],
          [
            "Ván mới: 1 Huyền Hoàng Thạch",
            "Lật thẻ 2 / 3 / 4: thêm 2 / 3 / 4 đá",
            "Lật đủ 4 thẻ: 1 lần rút thưởng miễn phí",
          ],
          "Chọn Thường",
          "tny-nn",
          l,
        ],
        [
          f["乾坤一掷"],
          [
            "Trọn ván 15 Huyền Hoàng Thạch",
            "Chọn nhận quà hoặc bỏ, trả lại 5 đá",
            "Có tăng Hỗn Độn Khí",
          ],
          "Chọn Càn Khôn",
          "tny-nc",
          n,
        ],
      ].forEach((a5, a6) => {
        let a7 = a2.x + 8 + a6 * (a2.w / 2 - 4),
          a8 = a2.w / 2 - 12;
        (r("tny-img tny-bt", a7, a2.y + 24, a8, a2.h - 30, a4),
          r("tny-t tny-gold", a7, a2.y + 28, a8, 16, a4, a5[0]),
          a5[1].forEach((a9, aa) =>
            r("tny-t tny-ln", a7 + 10, a2.y + 50 + aa * 18, a8 - 14, 16, a4, a9),
          ),
          b(a4, a5[3], a7 + a8 / 2 - 70, a2.y + a2.h - 66, 140, 44, a5[2], () => {
            (a3(), a1(a5[4]));
          }));
      }));
  });
}
function U(a0, a1) {
  let a2 = a0.def(a1.id),
    a3 =
      a2 && (a1.stars > 0 || (a1.opts && a1.opts.length))
        ? o({ ...a1, pos: 0, bind: !0 }, a2)
        : void 0;
  return { id: a1.id, count: a1.count, quality: a1.quality, bind: !0, inst: a3 };
}
function V(a0, a1, a2, a3, a4, a5, a6, a7) {
  let a8 = r("tny-ic", a2, a3, a4, a5, a1),
    a9 = u(a0.def(a6.id), { quality: a6.quality });
  return (
    (a9.style.transform = "scale(" + Math.min(a4, a5) / 35 + ")"),
    S(a9, () => (!a7 || a7() ? U(a0, a6) : null)),
    a8.append(a9),
    a8
  );
}
var I = class {
    constructor(a0, a1, a2, a3, a4, a5) {
      ((this.env = a0),
        (this.w = a3),
        (this.h = a4),
        (this.node = r("tny-card", a1, a2, a3, a4, a5)),
        (this.in = s("div", "tny-in")),
        (this.fr = s("div", "tny-a tny-fr tny-img tny-ngua")),
        (this.bk = s("div", "tny-a tny-bk tny-img tny-up")),
        this.in.append(this.fr, this.bk),
        this.node.append(this.in),
        (this.goods = null),
        (this.open = !0),
        (this.rest = !1));
    }
    ["setItem"](a0) {
      if (((this.goods = a0), this.fr.replaceChildren(), !a0)) return;
      let a1 = this.w,
        a2 = this.h;
      (V(this.env, this.fr, a1 * 0.2, a2 * 0.087, a1 * 0.59, a2 * 0.447, a0, () => this.open),
        a0.count > 1 &&
          r("tny-t tny-num", a1 * 0.35, a2 * 0.43, a1 * 0.42, a2 * 0.1, this.fr, String(a0.count)),
        a0.hot && r("tny-t tny-hot", 2, 2, 20, 10, this.fr, "Hot"));
      let a3 = this.env.def(a0.id),
        a4 = a3 ? a3.name : "",
        a5 = r("tny-t tny-nm", a1 * 0.06, a2 * 0.655, a1 * 0.88, a2 * 0.125, this.fr, a4);
      a4.length > 11 && a5.classList.add("tny-nm-s");
    }
    ["redraw"]() {
      let a0 = this.goods;
      this.setItem(a0);
    }
    ["flip"](a0) {
      ((this.open = a0), (this.in.style.transform = a0 ? "rotateY(0deg)" : "rotateY(180deg)"));
    }
    set ["clickable"](a0) {
      (this.node.classList.toggle("is-click", a0), (this.node.dataset.vlTap = a0 ? "1" : "0"));
    }
    get ["clickable"]() {
      return this.node.classList.contains("is-click");
    }
    ["select"](a0) {
      this.node.classList.toggle("is-sel", a0);
    }
    ["dim"](a0) {
      this.node.classList.toggle("is-dim", a0);
    }
  },
  B = class {
    constructor(a0, a1, a2, a3) {
      let a4 = (a3 * 645) / 750,
        a5 = (332 / 750) * a3,
        a6 = (215 / 750) * a3;
      ((this.top = (117 / 750) * a3),
        (this.bot = (547 / 750) * a3),
        (this.h = a3),
        (this.w = a4),
        (this.node = r("tny-orb", a1, a2, a4, a3, a0)),
        r("tny-a tny-img tny-orb0", 0, 0, a4, a3, this.node),
        (this.fill = r("tny-orbfill", 0, 0, a4, a3, this.node)),
        (this.fillIn = r("tny-img tny-orb1", 0, 0, a4, a3, this.fill)),
        (this.fillIn.style.clipPath = "circle(" + a6 + "px at " + a4 / 2 + "px " + a5 + "px)"),
        (this.pc = r("tny-t tny-pc", 0, a5 - 9, a4, 18, this.node)),
        (this.value = 0),
        (this.tip = r("tny-tip hidden", 0, 0, void 0, void 0, this.node)),
        this.node.addEventListener("click", (a7) => {
          (a7.stopPropagation(),
            this.tip.classList.toggle("hidden"),
            this.tip.classList.contains("hidden") ||
              (t(
                this.tip,
                "<font color='#ffff00'>" +
                  f["当前混沌之气"] +
                  ":\x20" +
                  this.value +
                  "%</font>\n<font color='#00ff00'>" +
                  f["当混沌之气达到满值时将有一定几率触发免费的超级大奖"] +
                  "</font>",
              ),
              (this.tip.style.left = "-60px"),
              (this.tip.style.top = a3 + 4 + "px")));
        }),
        this.update(0));
    }
    ["update"](a0) {
      this.value = a0;
      let a1 = Math.max(0, Math.min(100, a0)),
        a2 = this.bot - ((this.bot - this.top) * a1) / 100;
      (k(this.fill, 0, a2, this.w, this.h - a2),
        k(this.fillIn, 0, -a2, this.w, this.h),
        m(this.pc, a1 + "%"));
    }
  },
  G = class {
    constructor(a0) {
      this.env = a0;
      let a1 = K(a0.ui);
      (a1.wins.add(this),
        (this.win = s("div", "tny-win hidden")),
        a1.st.append(this.win),
        (this.cards = []),
        (this.picked = []),
        (this.hasLing = !1),
        (this.phase = "play"),
        (this.label = "batDau"),
        (this.refresh = 0),
        (this.hot = ""),
        (this.shown = !1),
        (this.started = !1),
        (this.pendingFlips = 0));
      let a2 = P(this.win, 97, 8, 650, 374, f["无"], () => this.onClose());
      ((this.titleNode = a2.title), r("tny-pan", 112, 60, 262, 306, this.win), (this.slots = []));
      for (let a3 = 0; a3 < 9; a3++) {
        let a4 = J + (a3 % 3) * (Q + 6),
          a5 = Z + Math.floor(a3 / 3) * (H + 2);
        a3 === 4 ? (this.orb = new B(this.win, a4 - 3, a5 + 8, H - 12)) : this.slots.push([a4, a5]);
      }
      (r("tny-img tny-bt", 380, 62, 354, 78, this.win),
        r("tny-t tny-gold", 380, 65, 354, 16, this.win, c.cucPham),
        (this.chips = r("tny-chips", 390, 86, 334, 38, this.win)),
        (this.hint = r("tny-t tny-red", 382, 144, 350, 14, this.win)),
        (this.rowBag = this.dong(164, h)),
        (this.rowStone = this.dong(204, i)),
        r("tny-img tny-bt", 380, 244, 354, 48, this.win),
        (this.msg = r("tny-t tny-msg", 388, 244, 340, 48, this.win)),
        (this.btnL = b(this.win, "tny-nn", 386, 304, 168, 44, c.lamMoi, () =>
          this.env.onRefresh(),
        )),
        (this.btnR = b(this.win, "tny-nc", 560, 304, 168, 44, c.batDau, () => this.onRight())),
        (this.layer = r("tny-layer", 0, 0, C, x, this.win)),
        this.win.addEventListener("click", () => this.orb.tip.classList.add("hidden")),
        (this.summary = null),
        this.setHunDun(0),
        this.sides(!1));
    }
    ["dong"](a0, a1) {
      r("tny-img tny-bt", 380, a0, 354, 36, this.win);
      let a2 = {};
      return (
        (a2.id = a1),
        (a2.icon = r("tny-ic", 386, a0 + 4, 28, 28, this.win)),
        (a2.name = r("tny-t tny-rn", 422, a0, 200, 36, this.win)),
        (a2.val = r("tny-t tny-rv", 640, a0, 84, 36, this.win)),
        a2
      );
    }
    ["drawIcon"](a0) {
      a0.icon.replaceChildren();
      let a1 = u(this.env.def(a0.id), {});
      ((a1.style.transform = "scale(0.8)"),
        S(a1, () => ({ id: a0.id, count: 1, quality: 0, bind: !1 })),
        a0.icon.append(a1));
    }
    get ["visible"]() {
      return this.shown;
    }
    ["open"]() {
      this.shown ||
        ((this.shown = !0),
        this.win.classList.remove("hidden"),
        this.drawIcon(this.rowBag),
        this.drawIcon(this.rowStone),
        L());
    }
    ["rawClose"]() {
      ((this.shown = !1), this.win.classList.add("hidden"), this.closeSummary(), L());
    }
    ["forceClose"]() {
      this.rawClose();
    }
    ["onClose"]() {
      if (this.hasLing || this.cards.length === 0) {
        this.rawClose();
        return;
      }
      O(
        this.env.ui,
        f["关闭本界面可能给您造成不必要的损失，仍然要关闭并退出本游戏？"],
        f["确定"],
        f["取消"],
        () => this.rawClose(),
      );
    }
    ["setTitle"](a0) {
      m(this.titleNode, a0);
    }
    ["setGoodsName"](a0) {
      (m(this.rowBag.name, a0 || f["无"]), (this.goodsName = a0));
    }
    ["setCounts"](a0, a1) {
      m(this.rowBag.val, String(a0));
      let a2 = this.env.def(i);
      (m(this.rowStone.name, a2 ? a2.name : f["玄黄石"]),
        m(this.rowStone.val, String(a1)),
        (this.stone = a1));
    }
    ["setHunDun"](a0) {
      this.orb.update(a0);
    }
    ["say"](a0, a1) {
      (m(this.hint, a0), m(this.msg, a1));
    }
    ["sides"](a0) {
      this.chips.classList.toggle("hidden", !a0);
    }
    ["setChips"]() {
      (this.chips.replaceChildren(),
        this.hot
          .split(";")
          .filter((a0) => a0 !== "")
          .slice(0, 4)
          .forEach((a0) => {
            let a1 = s("div", "tny-chip");
            a1.append(s("span", "", a0));
            let a2 = this.cards.find(
              (a3) => a3.goods && a3.goods.hot && (this.env.def(a3.goods.id) || {}).name === a0,
            );
            (a2 && S(a1, () => U(this.env, a2.goods)), this.chips.append(a1));
          }));
    }
    ["buttons"]({
      left: a0 = null,
      right: a1 = null,
      label: a2 = "batDau",
      onRight: a3 = null,
    } = {}) {
      ((this.label = a2),
        (this.rightFn = a3),
        this.btnL.classList.toggle("hidden", !1),
        (this.btnL.disabled = !(a0 && a0.on)),
        this.btnL.setLabel(c.lamMoi + "\x20(" + this.refresh + ")"),
        (this.btnR.disabled = !(a1 && a1.on)),
        this.btnR.setLabel(c[a2]),
        this.btnR.classList.toggle("tny-nn", a2 === "choiLai"),
        this.btnR.classList.toggle("tny-nc", a2 !== "choiLai"));
    }
    ["onRight"]() {
      let a0 = this.env;
      this.label === "batDau"
        ? this.ready()
        : this.label === "choiLai"
          ? a0.onReplay()
          : this.label === "nhan"
            ? a0.onGetGift()
            : this.label === "rut" && this.revealDraws();
    }
    ["clearCards"]() {
      (this.layer.replaceChildren(), (this.cards = []), (this.picked = []));
    }
    ["build"](a0, a1) {
      (this.clearCards(),
        a0.forEach((a2, a3) => {
          let [a4, a5] = this.slots[a3],
            a6 = new I(this.env, a4, a5, Q, H, this.layer);
          ((a6.index = a3),
            a6.setItem(a2),
            a6.flip(a1),
            a6.node.addEventListener("click", () => this.onCardClick(a6)),
            this.cards.push(a6));
        }),
        this.setChips());
    }
    ["showBoard"](a0, a1, a2) {
      ((this.hasLing = !1),
        (this.phase = "play"),
        this.closeSummary(),
        (this.refresh = a1),
        (this.hot = a2),
        this.cards.slice().forEach((a3) => a3.node.remove()),
        this.build(a0, !0),
        this.cards.forEach((a3, a4) => {
          ((a3.node.style.opacity = "0"),
            setTimeout(() => {
              a3.node.style.opacity = "1";
            }, 60 * a4));
        }),
        this.sides(!0),
        this.say(c.gopY, c.honDon),
        this.buttons({ left: { on: !1 }, right: { on: !1 }, label: "batDau" }),
        setTimeout(
          () => {
            this.phase === "play" &&
              !this.started &&
              (this.buttons({ left: { on: a1 > 0 }, right: { on: !0 }, label: "batDau" }),
              this.say(c.gopY, a1 > 0 ? c.honDon : c.hetLuot));
          },
          60 * a0.length + 250,
        ),
        (this.started = !1));
    }
    ["resumeBoard"](a0, a1) {
      ((this.hasLing = !1),
        (this.phase = "play"),
        this.closeSummary(),
        (this.hot = a1),
        this.build(a0, !1),
        this.cards.forEach((a2) => {
          a2.clickable = !0;
        }),
        (this.started = !0),
        this.sides(!0),
        this.say(c.lat + " 0 / 4.", ""),
        this.buttons({ left: { on: !1 }, right: { on: !1 }, label: "choiLai" }));
    }
    ["ready"]() {
      ((this.started = !0),
        this.buttons({ left: { on: !1 }, right: { on: !1 }, label: "batDau" }),
        this.cards.forEach((a0) => a0.flip(!1)),
        this.say(c.lat + " 0 / 4.", ""),
        setTimeout(() => {
          this.cards.forEach((a0) => {
            a0.clickable = !0;
          });
        }, R + 80));
    }
    ["onCardClick"](a0) {
      a0.clickable && this.env.onPick(a0.index);
    }
    ["showResult"](a0, a1, a2, a3) {
      this.hasLing = a3;
      let a4 = this.cards[a0];
      if (!a4) return;
      ((a4.clickable = !1), a4.setItem(a1), a4.flip(!0), a4.select(!0), this.picked.push(a1));
      let a5 = a2 + 1;
      this.buttons({ left: { on: !1 }, right: { on: this.hasLing }, label: "choiLai" });
      let a6 = a5 < 4 && this.env.costNext ? this.env.costNext() : "";
      (this.say(a5 < 4 ? c.lat + "\x20" + a5 + " / 4." : "Đã lật 4 / 4.", a6),
        a2 === 3 &&
          (this.buttons({ left: { on: !1 }, right: { on: !1 }, label: "choiLai" }),
          this.cards.forEach((a7) => {
            a7.clickable = !1;
          }),
          this.env.onShowOver()));
    }
    ["showAll"](a0) {
      let a1 = this.cards.filter((a2) => !a2.node.classList.contains("is-sel"));
      (a1.forEach((a2, a3) => {
        (a2.setItem(a0[a3]), a2.dim(!0), setTimeout(() => a2.flip(!0), 80 * a3));
      }),
        setTimeout(
          () => {
            this.hasLing
              ? (this.say("Các thẻ còn lại đã lật.", ""), this.done())
              : (this.say(
                  "Các thẻ còn lại đã lật.",
                  "Chọn nhận quà hoặc bỏ quà, trả lại 5 Đá Huyền Hoàng.",
                ),
                this.buttons({ left: { on: !1 }, right: { on: !0 }, label: "nhan" }),
                this.env.onGetGift());
          },
          80 * a1.length + R + 100,
        ));
    }
    ["showWeiling"](a0) {
      (this.clearCards(),
        (this.hasLing = !1),
        (this.phase = "weiling"),
        (this.picked = a0.slice()),
        this.sides(!1),
        this.say("", ""),
        this.buttons({ left: { on: !1 }, right: { on: !0 }, label: "nhan" }),
        this.showSummary());
    }
    ["gotGift"]() {
      ((this.hasLing = !0), this.say("Đã nhận quà.", ""), this.done());
    }
    ["done"]() {
      ((this.phase = "done"), setTimeout(() => this.afterDone(), 0));
    }
    ["pendDraws"]() {
      return [...T].filter((a0) => !a0.opened);
    }
    ["afterDone"]() {
      if (this.phase !== "done") return;
      let a0 = this.pendDraws().length > 0;
      (this.buttons({ left: { on: !1 }, right: { on: !0 }, label: a0 ? "rut" : "choiLai" }),
        this.showSummary());
    }
    ["revealDraws"]() {
      let a0 = this.pendDraws()[0];
      (this.closeSummary(), a0 && a0.reveal());
    }
    ["drawOpen"](a0, a1) {
      if (a0) {
        this.phase === "done" && this.afterDone();
        return;
      }
      a1 || ((this.phase = "done"), this.afterDone());
    }
    ["closeSummary"]() {
      this.summary && (this.summary.close(), (this.summary = null));
    }
    ["showSummary"]() {
      this.closeSummary();
      let a0 = this.picked.slice(),
        a1 = this.pendDraws().length > 0,
        a2 = this.phase === "weiling",
        a3 = a2 ? f["上次未领取奖励"] : c.ketQua,
        a4 = a2
          ? "Có " + a0.length + " món chưa nhận từ ván trước."
          : "Đã nhận " +
            a0.length +
            " món vào túi." +
            (a1 ? " Bạn có 1 lần Miễn phí rút thưởng." : "");
      this.summary = A(
        this.env.ui,
        560,
        300,
        a3,
        (a5, a6, a7) => {
          (r("tny-t tny-gold2", a5.x, a5.y + 4, a5.w, 18, a7, a4),
            r("tny-img tny-bt", a5.x + 10, a5.y + 30, a5.w - 20, 140, a7),
            a0.forEach((a9, aa) => {
              let ab = a5.x + 10 + ((a5.w - 20) / a0.length) * (aa + 0.5);
              V(this.env, a7, ab - 28, a5.y + 44, 56, 56, a9);
              let ac = this.env.def(a9.id);
              (r(
                "tny-t tny-rn2",
                ab - 62,
                a5.y + 104,
                124,
                16,
                a7,
                (ac ? ac.name : "") + (a9.count > 1 ? "\x20x" + a9.count : ""),
              ),
                a9.hot &&
                  r("tny-t tny-red tny-c", ab - 62, a5.y + 122, 124, 14, a7, c.cucPhamNhan));
            }));
          let a8 = a5.y + a5.h - 58;
          if (a2) {
            b(a7, "tny-nc", a5.x + a5.w / 2 - 82, a8, 164, 44, c.nhan, () => {
              ((this.summary = null), a6(), this.env.onGetGift());
            });
            return;
          }
          ((b(a7, "tny-nc", a5.x + a5.w / 2 - 170, a8, 164, 44, c.rut, () => {
            ((this.summary = null), a6(), this.revealDraws());
          }).disabled = !a1),
            (b(a7, "tny-nn", a5.x + a5.w / 2 + 6, a8, 164, 44, c.choiLai, () => {
              ((this.summary = null), a6(), this.env.onReplay());
            }).disabled = a1));
        },
        () => {
          this.summary = null;
        },
      );
    }
    ["redraw"]() {
      (this.cards.forEach((a0) => a0.redraw()),
        this.shown && (this.drawIcon(this.rowBag), this.drawIcon(this.rowStone), this.setChips()));
    }
  },
  T = new Set(),
  q = class {
    constructor(a0, a1, a2) {
      ((this.env = a0),
        (this.onShow = a2),
        (this.gold = a1),
        (this.type = 0),
        (this.list = []),
        (this.cur = null),
        (this.hasLing = !1),
        (this.shown = !1),
        (this.opened = !1));
      let a3 = K(a0.ui);
      (a3.wins.add(this),
        (this.win = s("div", "tny-win hidden")),
        a3.st.append(this.win),
        (this.title = ""));
      let a4 = P(this.win, 97, 8, 650, 374, "", () => this.tryClose());
      ((this.titleNode = a4.title),
        r("tny-pan", 112, 60, 622, 262, this.win),
        (this.layer = r("tny-layer", 0, 0, C, x, this.win)),
        (this.hint = r("tny-t tny-red", 118, 332, 196, 28, this.win)),
        (this.btn = b(this.win, "tny-nn", 322, 326, 200, 44, c.dong, () => this.tryClose())));
    }
    get ["visible"]() {
      return this.shown;
    }
    ["tryClose"]() {
      if (this.hasLing) {
        (this.rawClose(), this.onShow(!1));
        return;
      }
      O(
        this.env.ui,
        f["关闭本界面可能给您造成不必要的损失，仍然要关闭并退出本游戏？"],
        f["确定"],
        f["取消"],
        () => {
          (this.rawClose(), this.onShow(!1));
        },
      );
    }
    ["rawClose"]() {
      ((this.shown = !1),
        (this.opened = !1),
        T.delete(this),
        this.win.classList.add("hidden"),
        L());
    }
    ["show"](a0, a1) {
      ((this.type = a0),
        m(this.titleNode, a1),
        this.layer.replaceChildren(),
        (this.list = []),
        (this.cur = null),
        (this.hasLing = !1),
        (this.btn.disabled = !0));
      for (let a2 = 0; a2 < 24; a2++) {
        let a3 = new I(
          this.env,
          122 + (a2 % 8) * 76.6,
          66 + Math.floor(a2 / 8) * 86,
          66,
          82,
          this.layer,
        );
        (a3.flip(!1),
          (a3.clickable = !0),
          a3.node.addEventListener("click", () => this.onCard(a3)),
          this.list.push(a3));
      }
      (m(this.hint, c.chonThe),
        (this.shown = !0),
        (this.opened = !1),
        T.add(this),
        this.onShow(!0));
    }
    ["reveal"]() {
      ((this.opened = !0), T.delete(this), this.win.classList.remove("hidden"), L());
    }
    ["onCard"](a0) {
      this.cur || !a0.clickable || ((this.cur = a0), this.env.onDraw(this.type));
    }
    ["result"](a0, a1, a2) {
      if (a0 !== this.type || !this.cur) return;
      let a3 = this.cur;
      ((this.hasLing = !0),
        this.list.forEach((a5) => {
          a5.clickable = !1;
        }),
        a3.setItem(a2),
        a3.select(!0),
        a3.flip(!0));
      let a4 = this.list.filter((a5) => a5 !== a3);
      (a4.forEach((a5, a6) => {
        (a5.setItem(a1[a6] || null),
          a5.dim(!0),
          setTimeout(() => a5.flip(!!a1[a6]), 120 + 40 * a6));
      }),
        m(this.hint, c.cham),
        setTimeout(
          () => {
            this.btn.disabled = !1;
          },
          120 + 40 * a4.length + R,
        ));
    }
    ["redraw"]() {
      this.list.forEach((a0) => a0.goods && a0.redraw());
    }
  };
function at(a0) {
  (a0.addStyle("css/m/tuinhuy.css"),
    (g.CardPanel = G),
    (g.DrawPanel = q),
    (g.ask = O),
    (g.alert = X),
    (g.chonKieu = tt));
}
export { G as CardPanel, q as DrawPanel, at as dung };
