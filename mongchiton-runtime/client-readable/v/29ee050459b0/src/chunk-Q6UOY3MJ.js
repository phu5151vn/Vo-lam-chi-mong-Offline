import { e as c } from "./chunk-F5NKVFOB.js";
import { b as d, c as e } from "./chunk-Y4HCLIUF.js";
import { a as f } from "./chunk-7VKXULTS.js";
import { a as i, b as l, d as m } from "./chunk-G4B32ENP.js";
import { a as n, c as o, e as s, f as t } from "./chunk-6FNWBOG3.js";
import { l as u } from "./chunk-NYNBJRZB.js";
import { a as v, b as A } from "./chunk-ASOPM3FN.js";
import { K as E, X as I } from "./chunk-QMGGJAR7.js";
import { a as L } from "./chunk-NR7G7JTR.js";
import { l as M } from "./chunk-YHLXW6RY.js";
import { f as N } from "./chunk-QFW2SN56.js";
import { i as P } from "./chunk-ENOQP7AN.js";
var $ = { VP: 0, DG: 1, JY: 2, CA: 3, BQ: 4, DC: 5, CAP: 6 },
  H = 9114,
  S = { dg: 9494, jy: 9496, ca: 9496, bq: 9370, dc: 20041 },
  it = [H, ...new Set(Object.values(S))],
  B = [
    { key: "vp", ten: "Vật phẩm", mau: "#e0a236" },
    { key: "vc", ten: "Võ công ẩn", mau: "#c86bd0" },
    { key: "dc", ten: "Đồ cổ", mau: "#5fa8e8" },
    { key: "cap", ten: "Lên cấp", mau: "#6fcf6a" },
  ],
  w = ["cap", "vp", "vc", "dc"],
  mt = { dg: 3, jy: 5, ca: 7, bq: 26 },
  kt = 17,
  p = (T) => String(Math.round(Number(T) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, "."),
  ft = {
    dg: "Độc Cô Cửu Kiếm",
    jy: "Cửu Dương Thần Công",
    ca: "Cửu Âm Chân Kinh",
    bq: "Bát Quái Chưởng",
  },
  nt = {
    cu: [
      "Đã cộng trước đây",
      "Điểm vật phẩm ngoài Đào Thực Tinh Túy: dùng Rương Tiềm Năng, Tiểu Tuyết Rương và điểm nhận trước khi máy chủ ghi sổ từng món. Không bị đổi.",
    ],
    cap: ["Điểm theo cấp", "Lên cấp nhận điểm tiềm năng, tính ngoài trần vật phẩm."],
  };
function et(a0, a1 = {}) {
  let a2 = a1.own !== !1,
    a3 = (ai) => a0.sources[ai] || { points: 0, cap: 0 },
    a4 = (ai) => a0.items.find((aj) => aj.id === ai),
    a5 = { vp: { rows: [] }, vc: { rows: [] }, dc: { rows: [] }, cap: { rows: [] } },
    a6 = a3($.VP),
    a7 = a4(H),
    a8 = a0.old;
  for (let ai of a0.items) ai.id !== H && (a8 += ai.points);
  if (a7) {
    let aj = {
      id: "i" + a7.id,
      item: a7.id,
      ico: 0,
      ten: "Đào Thực Tinh Túy",
      diem: a7.points,
      max: a7.limit > 0 && a7.min > 0 ? a7.limit * a7.min : a6.cap,
      phu: [],
    };
    if (
      (aj.phu.push({
        t:
          a7.limit > 0
            ? "Đã dùng " + p(a7.used) + "/" + p(a7.limit) + " viên"
            : "Đã dùng " + p(a7.used) + " viên",
      }),
      a2)
    ) {
      let ak = a7.canUse <= 0;
      (aj.phu.push({ t: " · Có " + p(a7.inBag) }),
        (aj.nut = ak
          ? { chu: "Đầy", loai: "day", tat: !0 }
          : { chu: "Dùng", loai: "dung", tat: a7.inBag <= 0 }),
        (aj.dung = {
          id: a7.id,
          trongTui: a7.inBag,
          dung: a7.canUse,
          lost: a7.lost,
          lo: a7.min || 0,
          hi: a7.max || 0,
          con: Math.max(a6.cap - a6.points, 0),
        }));
    }
    a5.vp.rows.push(aj);
  }
  (a8 > 0 &&
    a5.vp.rows.push({
      id: "cu",
      item: 0,
      ico: "sigma",
      ten: "Đã cộng trước đây",
      diem: a8,
      max: a6.cap,
      phu: [{ t: "Gồm Rương Tiềm Năng, Tiểu Tuyết Rương và điểm dựng lại từ sổ tài sản" }],
      tip: nt.cu,
    }),
    (a5.vp.diem = a6.points),
    (a5.vp.max = a6.cap));
  let a9 = [
      ["dg", $.DG, 6145],
      ["jy", $.JY, 6147],
      ["ca", $.CA, 6147],
      ["bq", $.BQ, 5620],
    ],
    aa = 0,
    ab = 0;
  for (let [al, am, an] of a9) {
    let ao = a3(am);
    if (ao.cap <= 0) continue;
    let ap = a0.hidden && a0.hidden[am - $.DG],
      aq = ap ? ap.on : ao.cap > 0 && ao.points >= ao.cap,
      ar = !aq && ap && ap.need > 0,
      as = (au) => (au >= ap.need ? "het" : "thieu");
    ((aa += ao.points),
      (ab += ao.cap),
      a5.vc.rows.push({
        id: al,
        item: S[al],
        ico: an,
        ten: ft[al],
        diem: ao.points,
        max: ao.cap,
        manual: mt[al],
        phu: ar
          ? [
              { t: "Thượng " },
              { t: p(ap.up), c: as(ap.up) },
              { t: "/" + p(ap.need) + " · Hạ " },
              { t: p(ap.down), c: as(ap.down) },
              { t: "/" + p(ap.need) },
            ]
          : [{ t: aq ? "Đã kích hoạt" : "Chưa kích hoạt", c: aq ? "het" : "thieu" }],
        tiLe: ar
          ? (Math.min(ap.up, ap.need) + Math.min(ap.down, ap.need)) / (2 * ap.need)
          : aq
            ? 1
            : void 0,
        nut: a2
          ? aq
            ? { chu: "Đầy", loai: "day", tat: !0 }
            : { chu: "Đến", loai: "den", tat: !1 }
          : null,
      }));
  }
  ((a5.vc.diem = aa), (a5.vc.max = ab));
  let ac = a3($.DC),
    ad = a0.setsMax > 0 ? a0.sets >= a0.setsMax : ac.cap > 0 && ac.points >= ac.cap;
  (ac.cap > 0 &&
    a5.dc.rows.push({
      id: "dc",
      item: S.dc,
      ico: 3538,
      ten: "Bộ sưu tập đồ cổ",
      diem: ac.points,
      max: ac.cap,
      phu: [
        {
          t:
            a0.setsMax > 0
              ? "Đã đổi " + p(a0.sets) + "/" + p(a0.setsMax) + " bộ"
              : "Đã nhận " + p(ac.points) + "/" + p(ac.cap) + " điểm",
        },
      ],
      nut: a2
        ? ad
          ? { chu: "Đầy", loai: "day", tat: !0 }
          : { chu: "Đến", loai: "den", tat: !1 }
        : null,
    }),
    (a5.dc.diem = ac.points),
    (a5.dc.max = ac.cap));
  let ae = a3($.CAP),
    af = ae.cap > 0 && ae.points >= ae.cap;
  (a5.cap.rows.push({
    id: "cap",
    item: 0,
    ico: "cap",
    so: a1.level || 0,
    ten: "Cấp " + (a1.level || ""),
    diem: ae.points,
    max: ae.cap,
    tip: nt.cap,
    phu: [
      {
        t: af
          ? "Đã đạt cấp cao nhất"
          : "Lên cấp cao hơn nhận thêm tới " + p(Math.max(ae.cap - ae.points, 0)) + " điểm",
      },
    ],
    nut: af ? { chu: "Đầy", loai: "day", tat: !0 } : null,
  }),
    (a5.cap.diem = ae.points),
    (a5.cap.max = ae.cap));
  let ag = 0,
    ah = 0;
  for (let au of B) ((ag += a5[au.key].diem), (ah += a5[au.key].max));
  return {
    nhom: a5,
    tong: ag,
    tran: ah,
    thieu: Math.max(ah - ag, 0),
    hien: B.filter((av) => a5[av.key].rows.length > 0).map((av) => av.key),
  };
}
var ot = (T) => (T.max > 0 ? Math.min(Math.max(T.tiLe ?? T.diem / T.max, 0), 1) : 0);
function R(T, U) {
  let a0 = Math.max(Math.min(T.trongTui, T.dung), 0),
    a1 = Math.min(Math.max(U, 0), a0),
    a2 = T.lost > 0 && a1 >= T.dung,
    a3 = T.lo !== T.hi,
    a4 = a3
      ? Math.min(Math.round((a1 * (T.lo + T.hi)) / 2), T.con ?? 1 / 0)
      : a1 * T.lo - (a2 ? T.lost : 0);
  return {
    toiDa: a0,
    k: a1,
    nhan: Math.max(a4, 0),
    khoang: a3,
    chamTran: a2,
    lost: a2 ? T.lost : 0,
  };
}
function st(T) {
  return T.chamTran
    ? T.khoang
      ? "Chạm trần: món cuối có thể mất tới " + p(T.lost) + " điểm không nhận được."
      : "Chạm trần: " + p(T.lost) + " điểm của món cuối không nhận được."
    : "";
}
function V(T, U) {
  let a0 = T && T.def ? T.def(U) : null;
  return !!(a0 && a0.flags & I);
}
function $t(T, U, a0) {
  let a1 = T && T.store;
  if (!a1 || !a1.slots || a0 <= 0) return !1;
  for (let [a2, a3] of a1.slots)
    if (a3 && a3.id === U && !u(a2) && !E(a3)) return (a1.use(a2, V(T, U) ? a0 : 1), !0);
  return !1;
}
var ht = new WeakMap();
function gt(T, U) {
  if (!T || !T.askDefs) return;
  let a0 = ht.get(T);
  (a0 ||
    ((a0 = new Set()),
    ht.set(T, a0),
    T.onChange((a2) => {
      a2 === "defs" && a0.forEach((a3) => a3());
    })),
    a0.add(U));
  let a1 = it.filter((a2) => !T.def(a2));
  a1.length > 0 && T.askDefs(a1);
}
function xt(T, U) {
  ((T.textContent = ""), T.setAttribute("aria-label", "Tổng " + p(U.tong) + " trên " + p(U.tran)));
  for (let a0 of w) {
    let a1 = i("span", "tn-s tn-s-" + a0);
    ((a1.style.width = (U.tran > 0 ? (U.nhom[a0].diem / U.tran) * 100 : 0) + "%"),
      T.appendChild(a1));
  }
  T.appendChild(i("em", "", p(U.tong) + " / " + p(U.tran)));
}
function vt(U, a0, a1) {
  let a2 = U.dung,
    a3 = Math.max(Math.min(a2.trongTui, a2.dung, V(a0, a2.id) ? 1 / 0 : 1), 0);
  if (a3 <= 0) return;
  let a4 = a3,
    a5 = i("div", "tn-hoi-sl"),
    a6 = i("div", "tn-o"),
    a7 = i("div", "tn-hoi-nhan"),
    a8 = i("div", "tn-hoi-canh"),
    a9 = () => {
      let ac = R(a2, a4);
      ((a6.textContent = p(ac.k) + "/" + p(a3)),
        (a7.textContent = "Nhận " + (ac.khoang ? "khoảng " : "") + p(ac.nhan) + " điểm tiềm năng"),
        (a8.textContent = st(ac)),
        a8.classList.toggle("hidden", !a8.textContent));
    },
    aa = (ac, ad) =>
      l("tn-ng", ac, "", () => {
        ((a4 = Math.min(Math.max(a4 + ad, 1), a3)), a9());
      });
  (a5.append(aa("−10", -10), aa("−", -1), a6, aa("+", 1), aa("+10", 10)), a9());
  let ab = i("div", "tn-hoi-extra");
  (ab.append(a5, a7, a8),
    N({
      title: "Dùng vật phẩm",
      text: U.ten,
      extra: ab,
      cls: "tn-alert",
      rong: 700,
      cao: 330,
      buttons: [
        { label: "Đồng ý", run: () => a1(R(a2, a4).k), cls: "tn-ok" },
        { label: "Hủy", cancel: !0 },
      ],
    }));
}
var ct = class {
  constructor(T, U) {
    ((this.o = U),
      (this.h = {
        tip: U.tip,
        items: U.items,
        onDung: U.onDung,
        onDen: U.onDen,
        hideItemTip: () => this.hideItemTip(),
      }),
      (this.mo = null),
      (this.level = 0),
      (this.veLai = () => this.ve()),
      (this.root = i("div", "tn-bang tn-pc hidden")));
    let a0 = i("div", "tn-td", U.tieuDe || "Nguồn tiềm năng"),
      a1 = l("tn-x", "", "", () => this.close());
    (a1.setAttribute("aria-label", "Đóng"),
      (this.tong = i("div", "tn-tong")),
      (this.l1 = i("div", "tn-l1")),
      (this.thanh = i("div", "tn-tk")),
      (this.chuThich = i("div", "tn-chugiai")));
    for (let a2 of w) {
      let a3 = B.find((a5) => a5.key === a2),
        a4 = i("span", "", a3.ten);
      ((a4.dataset.nhom = a2), a4.style.setProperty("--m", a3.mau), this.chuThich.appendChild(a4));
    }
    (this.tong.append(this.l1, this.thanh, this.chuThich),
      (this.cuon = i("div", "tn-cuon")),
      this.root.append(a0, a1, this.tong, this.cuon),
      T.appendChild(this.root));
  }
  get ["visible"]() {
    return !this.root.classList.contains("hidden");
  }
  ["set"](T, U) {
    ((this.level = U || this.level),
      (this.mo = T ? et(T, { level: this.level, own: this.o.own }) : null),
      this.mo || this.close(),
      this.ve());
  }
  ["open"]() {
    if (!this.mo) return;
    let T = this.o.neo && this.o.neo(),
      U = !this.visible;
    if ((m(this.root, !1), U && T)) {
      let a0 = T.getBoundingClientRect(),
        a1 = a0.width / (T.offsetWidth || a0.width) || 1,
        a2 = this.root.parentElement.getBoundingClientRect(),
        a3 = this.root.offsetWidth || 322;
      ((this.root.style.left =
        Math.max(0, Math.min((a0.right - a2.left) / a1 - 4, a2.width / a1 - a3)) + "px"),
        (this.root.style.top = Math.max(0, (a0.top - a2.top) / a1 + 1) + "px"));
    }
    (P(this.root), this.ve());
  }
  ["close"]() {
    this.visible &&
      (this.o.tip.hide(), this.hideItemTip(), m(this.root, !0), this.o.onDong && this.o.onDong());
  }
  ["toggle"]() {
    this.visible ? this.close() : this.open();
  }
  ["hideItemTip"]() {
    let T = this.o.items();
    T && T.tooltip && T.tooltip.hide();
  }
  ["ve"]() {
    let T = this.mo;
    if (!T || !this.visible) return;
    let U = this.cuon.scrollTop;
    (gt(this.o.items(), this.veLai),
      (this.l1.textContent = ""),
      this.l1.append(i("span", "", "Tổng tiềm năng"), i("span", "", "Còn thiếu " + p(T.thieu))),
      xt(this.thanh, T));
    for (let a0 of this.chuThich.children) m(a0, !T.hien.includes(a0.dataset.nhom));
    (Ct(this.cuon, T, this.h), (this.cuon.scrollTop = U));
  }
};
function Ct(T, U, a0, a1) {
  T.textContent = "";
  for (let a2 of B) {
    if ((a1 && a2.key !== a1) || !U.hien.includes(a2.key)) continue;
    let a3 = U.nhom[a2.key],
      a4 = i("div", "tn-nhom tn-n-" + a2.key);
    if ((a4.style.setProperty("--m", a2.mau), !a1)) {
      let a5 = i("div", "tn-nh");
      (a5.append(i("span", "", a2.ten), i("span", "", p(a3.diem) + " / " + p(a3.max))),
        a4.appendChild(a5));
    }
    for (let a6 of a3.rows) a4.appendChild(yt(a6, a2.key, a0));
    T.appendChild(a4);
  }
}
function yt(T, U, a0) {
  let a1 = !!(T.nut && T.nut.loai === "day"),
    a2 = i("div", "tn-dong" + (a1 ? " dd" : ""));
  ((a2.dataset.row = T.id), a2.appendChild(bt(T, a0)));
  let a3 = i("div", "tn-giua"),
    a4 = i("div", "tn-ten");
  if (
    (a4.append(
      i("span", "", T.ten),
      i("span", "", T.max > 0 ? p(T.diem) + " / " + p(T.max) : p(T.diem)),
    ),
    a3.appendChild(a4),
    T.max > 0)
  ) {
    let a6 = i("div", "tn-vach tn-r-" + U),
      a7 = i("i");
    (a7.style.setProperty("--p", String(ot(T))), a6.appendChild(a7), a3.appendChild(a6));
  }
  let a5 = i("div", "tn-phu");
  for (let a8 of T.phu) a5.appendChild(i("span", a8.c || "", a8.t));
  if ((a3.appendChild(a5), a2.appendChild(a3), T.nut)) {
    let a9 = i("div", "tn-hd");
    if (T.nut.loai === "day") a9.appendChild(i("div", "tn-day", "Đầy"));
    else {
      let aa = l("tn-nut " + (T.nut.loai === "den" ? "tn-ng" : "tn-nv"), T.nut.chu, "", () => {
        T.nut.loai === "den"
          ? a0.onDen && a0.onDen(T)
          : vt(T, a0.items(), (ab) => a0.onDung && a0.onDung(T, ab));
      });
      ((aa.disabled = T.nut.tat), a9.appendChild(aa));
    }
    a2.appendChild(a9);
  }
  return a2;
}
function bt(T, U) {
  let a0 = i("div", "tn-bt");
  a0.tabIndex = 0;
  let a1 = U.items();
  if (T.item) {
    let a3 = a1 && a1.def ? a1.def(T.item) : null,
      a4 = v("tn-slot");
    (A(
      a4,
      a3,
      a3
        ? {
            slot: 0,
            id: T.item,
            count: T.dung ? T.dung.trongTui : 1,
            quality: a3.quality || 1,
            bind: !1,
          }
        : null,
    ),
      (a4.root.draggable = !1),
      a0.appendChild(a4.root));
    let a5 = () => ({
        slot: 0,
        id: T.item,
        count: 1,
        quality: (a3 && a3.quality) || 1,
        dur: 0,
        innate: 0,
        stars: [],
        opts: [],
      }),
      a6 = (a7) => {
        a1 &&
          a1.tooltip &&
          a3 &&
          a1.tooltip.show(T.item, () => a1.describe(a5(), "bag"), a7.clientX, a7.clientY, {
            anchor: a0,
          });
      };
    return (
      a0.addEventListener("pointerenter", a6),
      a0.addEventListener(
        "pointermove",
        (a7) => a1 && a1.tooltip && a1.tooltip.move(a7.clientX, a7.clientY),
      ),
      a0.addEventListener("pointerleave", () => U.hideItemTip && U.hideItemTip()),
      a0.addEventListener("click", a6),
      a0
    );
  }
  let a2 = i("div", "tn-ico");
  return (
    typeof T.ico == "number"
      ? (a2.style.backgroundImage = 'url("' + L(T.ico) + "\x22)")
      : (a2.textContent = T.ico === "sigma" ? "Σ" : String(T.so || "")),
    a0.appendChild(a2),
    T.tip &&
      U.tip.attach(a0, "follow", () =>
        s("<font color='" + n.GOLD + "\x27>" + T.tip[0] + "</font><br>" + T.tip[1]),
      ),
    a0
  );
}
var at = class {
    constructor(T) {
      ((this.img = 0),
        (this.node = i("img", "cp-flag hidden")),
        (this.node.alt = ""),
        (this.node.draggable = !1),
        T.appendChild(this.node));
    }
    ["set"](T) {
      let U = Number(T) || 0;
      U !== this.img &&
        ((this.img = U),
        U >= 11 && U <= 34
          ? (c(this.node, U), this.node.classList.remove("hidden"))
          : (M(this.node), this.node.classList.add("hidden")));
    }
  },
  pt = 60,
  dt = "等级在60级以上的玩家将拥有更多战斗属性",
  Tt = 1000;
function C(T, U, a0, a1) {
  let a2 = i("div", "cp-tf " + U);
  return ((a2.style.left = a0 + "px"), (a2.style.top = a1 + "px"), T.appendChild(a2), a2);
}
function y(T, U = []) {
  return s(o(f["OtherAttributeCanvas#" + T], U));
}
var lt = class {
  constructor(T, U, a0) {
    ((this.tip = U),
      (this.resistTotals = [0, 0, 0, 0, 0]),
      (this.prestigeValue = 0),
      (this.shown = !1),
      (this.timer = 0),
      (this.button = null),
      (this.levelOf = () => 0),
      (this.notice = () => {}),
      (this.clip = i("div", "cp-other-clip hidden")),
      (this.root = i("div", "cp-other")),
      this.clip.appendChild(this.root),
      this.root.appendChild(i("div", "cp-other-shade")));
    let a1 = [n.RED, n.GREEN_STRONG, n.YELLOW],
      a2 = (a8) => a8.map((a9) => f[a9]).join("<br>");
    C(this.root, "cp-other-title", 9, 12).textContent = f["战纹属性"];
    let a3 = C(this.root, "cp-other-label", 9, 27);
    (this.hot(
      a3,
      s(
        "<textformat leading='2'>" +
          a2(["攻击增强比例", "伤害反弹比例", "忽视防御比例", "伤害减免比例"]) +
          "</textformat>",
        n.BLUE,
      ),
      {
        [f["攻击增强比例"]]: () => y("攻击增强比例提示", a1),
        [f["伤害反弹比例"]]: () => y("伤害反弹比例提示", a1),
        [f["忽视防御比例"]]: () => y("忽视防御比例提示", a1),
        [f["伤害减免比例"]]: () => y("伤害减免比例提示", a1),
      },
    ),
      (this.fight = C(this.root, "cp-other-num", 106, 27)),
      (this.fightAdd = C(this.root, "cp-other-num", 140, 27)),
      this.setFight([0, 0, 0, 0, 0, 0, 0, 0]),
      (C(this.root, "cp-other-title", 9, 100).textContent = f["抵抗加成"]));
    let a4 = C(this.root, "cp-other-label", 9, 113);
    (this.hot(
      a4,
      s(
        "<textformat leading='2'>" +
          a2([
            "爆击伤害减免比例",
            "暗器伤害减免比例",
            "抵抗对方暗器几率",
            "抵抗对方弓箭几率",
            "抵抗丹田武学几率",
          ]) +
          "</textformat>",
        n.BLUE,
      ),
      {
        [f["爆击伤害减免比例"]]: () => y("爆击伤害减免比例提示"),
        [f["暗器伤害减免比例"]]: () => y("暗器伤害减免比例提示"),
        [f["抵抗对方暗器几率"]]: () => y("抵抗对方暗器几率提示"),
        [f["抵抗对方弓箭几率"]]: () => y("抵抗对方弓箭几率提示"),
        [f["抵抗丹田武学几率"]]: () => y("抵抗丹田武学几率"),
      },
    ),
      (this.resist = C(this.root, "cp-other-num", 113, 113)),
      (C(this.root, "cp-other-title", 9, 202).textContent = f["拥有声望点数"]));
    let a5 = C(this.root, "cp-other-label", 9, 217);
    (this.hot(a5, s(f["襄阳城战声望"] + "<br>", n.BLUE), {
      [f["襄阳城战声望"]]: () => y("襄阳城战声望提示", [n.WHITE, n.RED]),
    }),
      (this.prestige = C(this.root, "cp-other-num", 135, 217)));
    let a6 = l("cp-btn2 cp-other-shop", f["城战声望商店"], "", () => a0.onShop());
    this.root.appendChild(a6);
    let a7 = l("cp-btn2 cp-other-detail", f["MyConsort#弹出详细资料"], "", () =>
      a0.onDetail ? a0.onDetail() : void 0,
    );
    (this.root.appendChild(a7),
      this.root.appendChild(i("div", "cp-other-hint", f["鼠标放到属性上可查看注解"])),
      T.appendChild(this.clip),
      this.setValues(0));
  }
  ["hot"](T, U, a0) {
    let a1 = 15 + U.leading;
    for (let a2 of U.lines) {
      let a3 = i("div", "lan-line");
      ((a3.style.height = a1 + "px"), (a3.style.lineHeight = a1 + "px"));
      for (let a4 of a2) {
        let a5 = i("span", a0[a4.t] ? "cp-hot" : "", a4.t);
        ((a5.style.color = a4.c),
          a0[a4.t] && this.tip.attach(a5, "follow", a0[a4.t]),
          a3.appendChild(a5));
      }
      T.appendChild(a3);
    }
  }
  ["setFight"](T) {
    let U = (a0) =>
      [0, 1, 2, 3]
        .map((a1) => (T[a0 + 2 * a1] > 0 ? "+" + T[a0 + 2 * a1] + "%" : ""))
        .join("<br>") + "<br>";
    (t(this.fight, s("<textformat leading='2'>" + U(0) + "</textformat>")),
      t(
        this.fightAdd,
        s(
          "<textformat leading='2'><font color='" +
            n.GREEN +
            "\x27>" +
            U(1) +
            "</font></textformat>",
        ),
      ));
  }
  ["setValues"](T) {
    ((this.prestigeValue = T),
      t(
        this.resist,
        s(
          "<textformat leading='2'>" +
            this.resistTotals.map((U) => d(U) + "<br>").join("") +
            "</textformat>",
        ),
      ),
      t(this.prestige, s(T + "<br>")),
      this.syncButton());
  }
  ["setDetail"](T) {
    ((this.resistTotals = e(T).slice(4)), this.setValues(this.prestigeValue));
  }
  ["makeButton"](T, U, a0) {
    let a1 = l("cp-other-btn " + T, "", "", () => this.press());
    return (
      a1.setAttribute("aria-label", "Khác"),
      a1.append(i("span", "cp-other-text"), i("span", "cp-other-arrow")),
      this.tip.attach(a1, "button", () =>
        s("<font color='" + n.WHITE + "\x27>" + f[dt] + "</font>", "#000000"),
      ),
      (this.button = a1),
      (this.levelOf = U),
      (this.notice = a0),
      this.syncButton(),
      a1
    );
  }
  ["press"]() {
    if (this.levelOf() < pt) {
      (this.hideNow(), this.notice(f[dt]));
      return;
    }
    this.toggle();
  }
  ["syncButton"]() {
    this.button &&
      (this.button.classList.toggle("cp-other-locked", this.levelOf() < pt),
      this.button.classList.toggle("cp-other-open", this.shown),
      this.button.setAttribute("aria-expanded", String(this.shown)));
  }
  ["toggle"]() {
    this.shown ? this.hide() : this.show();
  }
  ["show"]() {
    (clearTimeout(this.timer),
      (this.shown = !0),
      m(this.clip, !1),
      this.root.classList.remove("cp-other-out"),
      this.root.classList.add("cp-other-in"),
      this.syncButton());
  }
  ["hide"]() {
    this.shown &&
      ((this.shown = !1),
      this.root.classList.remove("cp-other-in"),
      this.root.classList.add("cp-other-out"),
      clearTimeout(this.timer),
      (this.timer = setTimeout(() => this.hideNow(), Tt)),
      this.syncButton());
  }
  ["hideNow"]() {
    (clearTimeout(this.timer),
      (this.timer = 0),
      (this.shown = !1),
      this.root.classList.remove("cp-other-in"),
      this.root.classList.remove("cp-other-out"),
      m(this.clip, !0),
      this.syncButton());
  }
};
export {
  at as a,
  pt as b,
  lt as c,
  B as d,
  w as e,
  kt as f,
  p as g,
  et as h,
  $t as i,
  gt as j,
  xt as k,
  ct as l,
  Ct as m,
};
