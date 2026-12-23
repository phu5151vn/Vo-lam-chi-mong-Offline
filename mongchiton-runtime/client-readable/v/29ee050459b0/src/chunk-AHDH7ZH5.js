import {
  c,
  d as n,
  e as o,
  g as q,
  i as r,
  k as t,
  l as v,
  p as z,
  r as A,
} from "./chunk-WK56O7VB.js";
import { e as D, f as E } from "./chunk-7ANFNOD6.js";
import { l as F } from "./chunk-KSZHFDRR.js";
import { k as G } from "./chunk-YHLXW6RY.js";
var k = Object.freeze({
    修行: "Tu hành",
    "修行顶级属性(未激活)": "Tu Hành-Đỉnh (Chưa kích hoạt)",
    "修行顶级属性(已激活)": "Tu Hành-Đỉnh (Đã kích hoạt)",
    "修成正果隐藏属性(未激活)": "Tu Thành Chánh Quả",
    "修成正果隐藏属性(已激活)": "Tu Thành Chánh Quả",
    "攻击1288888、防御888888、血量8888888、暴击88、闪避88":
      "Tấn công 28888, phòng thủ 18888, sinh lực 88888, bạo kích 888, né tránh 888",
    "攻击12888888、防御6888888、血量18888888、暴击888、闪避888\x20、所有武功提升12层":
      "Tấn công 128888, phòng thủ 88888, sinh lực 888888, bạo kích 888, né tránh 888, tất cả võ công tăng 6 tầng",
    "激活后，玩家将可以在永久活动中每天免费领取\x20江湖恩仇录×188":
      "Sau khi kích hoạt, người chơi mỗi ngày được nhận miễn phí Giang Hồ Ân Cừu Lục ×188 ở hoạt động vĩnh viễn",
    "激活后，玩家将可以在永久活动中每天免费领取\x20武功升级丹×3":
      "Sau khi kích hoạt, người chơi mỗi ngày được nhận miễn phí Võ Công Thăng Cấp Đơn ×3 ở hoạt động vĩnh viễn",
    "悟通本式加成如下属性：": "Lĩnh ngộ sẽ có thuộc tính thêm sau:",
    购买: "Mua",
    开始领悟: "Bắt đầu",
    自动领悟: "Tự động",
    停止领悟: "Ngừng",
    已领悟: "Đã ngộ",
    未领悟: "Chưa lĩnh ngộ",
    消耗: "Tốn",
    本: " Quyển",
    顿悟几率: "Tỷ lệ giác ngộ",
    "攻击：": "Tấn công: ",
    "防御：": "Phòng Thủ: ",
    "生命：": "Sinh lực: ",
    "内力：": "Nội lực: ",
    "体力：": "Thể lực: ",
    获得了: "Nhận được ",
    修行值: "Độ tu hành",
    "恭喜您！您通过大悟，获得了": "Chúc mừng! Bạn thông qua đại ngộ, nhận được ",
    "恭喜您！您通过顿悟，获得了": "Chúc mừng! Bạn thông qua đốn ngộ, nhận được ",
    "已开始自动领悟！": "Đã bắt đầu tự lĩnh ngộ!",
    "您的道具不足，已停止自动领悟！": "Đạo cụ không đủ, dừng tự lĩnh ngộ !",
    "已停止自动领悟！": "Đã ngừng tự lĩnh ngộ!",
    不能越级领悟: "Không thể lĩnh ngộ vượt cấp",
    此关已经领悟: "Ải này đã lĩnh ngộ",
    "Dugujiujian_LingwuPanelMediator#您希望自动使用背包中的领悟道具领悟本阶招式1":
      "<font color='$0'>Muốn tự động dùng Đạo cụ lĩnh ngộ trong túi để nâng cấp chiêu thức không?</font>\n\n<font color='$1'>Hệ thống sẽ tự động dừng khi: \n1.Đạo cụ nâng cấp trong túi đã dùng hết\n2. Lĩnh ngộ thành công chiêu thức này\n3. Nhấp nút Ngừng lĩnh ngộ hoặc đóng giao diện Lĩnh ngộ</font>",
  }),
  i = (H) => k[H],
  s = Object.freeze({
    tab: i("修行"),
    title: i("修行"),
    top: [i("修行顶级属性(未激活)"), i("修行顶级属性(已激活)")],
    hidden: [i("修成正果隐藏属性(未激活)"), i("修成正果隐藏属性(已激活)")],
    topTip: i("攻击1288888、防御888888、血量8888888、暴击88、闪避88"),
    hiddenTip: [
      i("攻击12888888、防御6888888、血量18888888、暴击888、闪避888 、所有武功提升12层"),
      i("激活后，玩家将可以在永久活动中每天免费领取 江湖恩仇录×188"),
      i("激活后，玩家将可以在永久活动中每天免费领取 武功升级丹×3"),
    ],
    plus: i("悟通本式加成如下属性："),
    buy: i("购买"),
    start: i("开始领悟"),
    auto: i("自动领悟"),
    stop: i("停止领悟"),
    learned: i("已领悟"),
    notYet: i("未领悟"),
    pill: i("顿悟几率") + " + 5%",
    stats: [i("攻击："), i("防御："), i("生命："), i("内力："), i("体力：")],
    autoOn: i("已开始自动领悟！"),
    autoOff: i("已停止自动领悟！"),
    autoLack: i("您的道具不足，已停止自动领悟！"),
    learning: "Đang lĩnh ngộ",
    closed: "Chức năng chưa mở",
  });
function L(H, I) {
  return i("消耗") + ":\x20" + H + " X " + I + i("本");
}
function y(H, I) {
  return (
    i(H === 2 ? "恭喜您！您通过顿悟，获得了" : H === 1 ? "恭喜您！您通过大悟，获得了" : "获得了") +
    I +
    "\x20" +
    i("修行值")
  );
}
function j() {
  return i("Dugujiujian_LingwuPanelMediator#您希望自动使用背包中的领悟道具领悟本阶招式1")
    .replace(/<[^>]*>/g, "")
    .split("\x0a")
    .map((H) => H.trim());
}
function C(H) {
  let I = H.learned + 1;
  return H.view === I
    ? { label: s.start, start: !0, autoShown: !0, auto: !0 }
    : H.view < I
      ? { label: s.learned, start: !1, autoShown: !1, auto: !1 }
      : { label: s.notYet, start: !1, autoShown: !0, auto: !1 };
}
function M(H) {
  return H <= 4 ? 12 : H <= 8 ? 11 : 13;
}
var w = class {
  constructor(H, I = !1) {
    ((this.hooks = H), (this.readOnly = I), (this.st = null), (this.auto = !1));
    let J = (this.root = c("div", "mr-page th-page hidden"));
    if (
      (J.appendChild(r("box_transparence", 0, 2, 402, 365)),
      J.appendChild(r("box_transparence", 2, 4, 398, 203)),
      J.appendChild(r("box_transparence", 2, 231, 203, 134)),
      J.appendChild(r("box_transparence", 204, 231, 196, 134)),
      (this.bgMc = this.movie(4, 6)),
      (this.bookMc = this.movie(4, 6)),
      (this.top = o(10, 20, "mr-c-red th-hot", s.top[0], 170)),
      F(this.top, () => [{ text: s.topTip, color: "#ffffff" }]),
      (this.hidden = o(10, 35, "mr-c-red th-hot", s.hidden[0], 170)),
      F(this.hidden, () =>
        s.hiddenTip.flatMap((K, N) =>
          (N ? [{ text: "\x0a" }] : []).concat({ text: K, color: "#ffffff" }),
        ),
      ),
      J.append(this.top, this.hidden),
      J.appendChild(q("ui.tiem.slot", 146, 152)),
      J.appendChild(o(285, 5, "mr-c-orange th-title", s.title)),
      (this.poem = n(c("div", "mr-text t-label th-poem"), 208, 22, 189, 161)),
      J.appendChild(this.poem),
      (this.prev = n(
        v({ skin: "previousButton" }, "", () => this.turn(-1)),
        213,
        176,
      )),
      (this.next = n(
        v({ skin: "nextButton" }, "", () => this.turn(1)),
        372,
        176,
      )),
      (this.name = n(c("div", "mr-text t-label th-name"), 233, 177, 138, 16)),
      J.append(this.prev, this.next, this.name),
      J.appendChild(q("ui.xiuwei.exp.bg", 2, 206)),
      (this.bar = new E(D, 351, 8)),
      n(this.bar.root, 25, 216),
      J.appendChild(this.bar.root),
      J.appendChild(o(10, 235, "mr-c-orange", s.plus)),
      (this.stats = o(10, 260, "mr-c-green th-stats", "")),
      J.appendChild(this.stats),
      (this.itemName = o(214, 235, "mr-c-orange", "")),
      J.appendChild(this.itemName),
      (this.slotBg = q("ui.tiem.slot", 218, 252)),
      J.appendChild(this.slotBg),
      (this.slot = A()),
      n(this.slot.root, 218, 252),
      J.appendChild(this.slot.root),
      (this.buyBtn = n(
        t("secondButton", s.buy, () => this.st && this.hooks.onBuy(this.st.item)),
        216,
        293,
      )),
      J.appendChild(this.buyBtn),
      (this.itemDesc = o(265, 250, "mr-c-white th-desc", "", 134)),
      J.appendChild(this.itemDesc),
      (this.pill = o(295, 300, "mr-c-green hidden", s.pill)),
      J.appendChild(this.pill),
      (this.cost = o(216, 323, "mr-c-green", "")),
      J.appendChild(this.cost),
      (this.startBtn = n(
        t("secondButton", s.start, () => this.hooks.onStart()),
        216,
        340,
      )),
      (this.autoBtn = n(
        t("secondButton", s.auto, () => this.hooks.onAuto()),
        325,
        340,
      )),
      (this.startBtn.dataset.ct = this.autoBtn.dataset.ct = "tuhanh.linhngo"),
      J.append(this.startBtn, this.autoBtn),
      (this.closed = o(0, 120, "mr-c-red th-closed hidden", s.closed, 404)),
      J.appendChild(this.closed),
      I)
    ) {
      for (let K of [
        this.itemName,
        this.slotBg,
        this.slot.root,
        this.buyBtn,
        this.itemDesc,
        this.pill,
        this.cost,
        this.autoBtn,
      ])
        z(K, !0);
      this.startBtn.disabled = !0;
    }
  }
  ["movie"](H, I) {
    let J = c("img", "mr-img th-mc");
    return (
      (J.alt = ""),
      (J.draggable = !1),
      J.addEventListener("error", () => z(J, !0)),
      n(J, H, I),
      this.root.appendChild(J),
      J
    );
  }
  get ["visible"]() {
    return !this.root.classList.contains("hidden");
  }
  ["turn"](H) {
    let I = this.st;
    I && I.total > 0 && this.hooks.onView(Math.min(Math.max(I.view + H, 1), I.total));
  }
  ["setState"](H) {
    if (((this.st = H), z(this.closed, H.open), H.total === 0)) return;
    ((this.top.textContent = s.top[H.top ? 1 : 0]),
      this.top.classList.toggle("mr-c-green", H.top),
      this.top.classList.toggle("mr-c-red", !H.top),
      (this.hidden.textContent = s.hidden[H.hidden ? 1 : 0]),
      this.hidden.classList.toggle("mr-c-green", H.hidden),
      this.hidden.classList.toggle("mr-c-red", !H.hidden));
    let I = H.desc.split("\x0a");
    if (
      (this.poem.replaceChildren(
        ...I.map((K, N) => c("div", N === I.length - 1 ? "mr-c-orange" : "mr-c-blue", K)),
      ),
      (this.name.textContent = H.name),
      (this.prev.disabled = H.view <= 1),
      (this.next.disabled = H.view >= H.total),
      this.bar.setValue(Math.min(H.bar, H.max), H.max),
      this.stats.replaceChildren(
        ...[H.atk, H.def, H.hp, H.mp, H.sp].map((K, N) => c("div", "", s.stats[N] + K)),
      ),
      this.readOnly)
    ) {
      let K = C(H);
      ((this.startBtn.textContent = K.start ? s.learning : K.label),
        (this.startBtn.disabled = !0),
        this.visible && this.playMovies());
      return;
    }
    ((this.itemDesc.textContent = H.itemDesc), z(this.pill, !H.pill), this.setItem(H.have));
    let J = C(H);
    ((this.startBtn.textContent = J.label),
      (this.startBtn.disabled = !H.open || !J.start || this.auto),
      z(this.autoBtn, !J.autoShown),
      (this.autoBtn.disabled = !H.open || !J.auto),
      (this.autoBtn.textContent = this.auto ? s.stop : s.auto),
      this.visible && this.playMovies());
  }
  ["setItem"](H) {
    let I = this.st;
    if (!I || I.total === 0) return;
    I.have = H;
    let J = this.hooks.itemDef(I.item),
      K = J ? J.name : "";
    ((this.itemName.textContent = K),
      this.slot.set({ id: I.item, name: K, icon: J ? J.icon : 0 }, H));
    let N = H >= I.need;
    (this.slot.root.classList.toggle("th-gray", !N),
      (this.cost.textContent = L(K, I.need)),
      this.cost.classList.toggle("mr-c-green", N),
      this.cost.classList.toggle("mr-c-red", !N));
  }
  ["progress"](H, I, J, K, N) {
    (this.bar.setValue(Math.min(H, I), I),
      this.st && (this.st.bar = H),
      this.setItem(J),
      this.float(K, N));
  }
  ["float"](H, I) {
    let J = n(c("div", "mr-text t-label th-float th-float-" + H, y(H, I)), 25, 216, 332);
    (this.root.appendChild(J),
      requestAnimationFrame(() => J.classList.add("is-up")),
      setTimeout(() => J.remove(), 1500));
  }
  ["setAuto"](H) {
    if (((this.auto = H), (this.autoBtn.textContent = H ? s.stop : s.auto), this.st)) {
      let I = C(this.st);
      this.startBtn.disabled = !this.st.open || !I.start || H;
    }
  }
  ["playMovies"]() {
    let H = this.st;
    !H ||
      H.total === 0 ||
      (G(this.bgMc, "res/data/mc/xiuwei/" + M(H.view) + ".swf", 0),
      G(this.bookMc, "res/data/mc/xiuwei/" + H.view + ".swf", 0));
  }
  ["show"](H) {
    (z(this.root, !H), H && this.playMovies());
  }
};
export { k as a, s as b, j as c, C as d, w as e };
