import { c as f, d as h, g as i, p as k } from "./chunk-WK56O7VB.js";
import { c as n } from "./chunk-NYNBJRZB.js";
import { a as o, b as p } from "./chunk-ASOPM3FN.js";
import { a as r } from "./chunk-NR7G7JTR.js";
import { l as s } from "./chunk-KSZHFDRR.js";
import { g as t, m as y } from "./chunk-PI46AC43.js";
import { f as C } from "./chunk-QFW2SN56.js";
import { t as G } from "./chunk-ENOQP7AN.js";
import { i as I } from "./chunk-CHBC6OTK.js";
var V = Object.freeze({ State: 3161 }),
  J = Object.freeze({ Open: 3160, Up: 3162, Break: 3163, Pick: 3164, Move: 3165, Unlock: 3166 }),
  Z = 28,
  tt = 2166,
  it = 9,
  st = 2,
  P = 6,
  x = 742025,
  v = 742026,
  S = 742027,
  R = 742029,
  q = 742030,
  b = Object.freeze([80200317, 80200318, 80200319, 80200320]),
  j = Object.freeze([1, 4, 7, 10]);
function nt(Q) {
  let T = {
    who: Q.i32(),
    open: Q.u8() === 1,
    lv: Q.i32(),
    needUp: Q.i32(),
    skillLv: Q.i32(),
    needBreak: Q.i32(),
    needGuard: Q.i32(),
    bao: Q.f64(),
    ne: Q.f64(),
    wg: Q.f64(),
    wf: Q.f64(),
    slots: [],
    pick: 0,
  };
  for (let U = Q.u8(); U > 0 && !Q.bad; U--) {
    let a0 = Q.i16(),
      a1 = Q.u8() === 1,
      a2 = Q.i32(),
      a3 = Q.i32(),
      a4 = Q.u8() === 1 ? n(Q) : null;
    T.slots.push({ pos: a0, open: a1, unlock: a2, tier: a3, inst: a4 });
  }
  return ((T.pick = Q.i32()), T);
}
function g(Q, T, U) {
  let a0 = f("img", "mr-img hh-img");
  return (
    (a0.alt = ""),
    (a0.draggable = !1),
    I(a0, "ui/honhoan/" + Q + ".png"),
    T !== void 0 && h(a0, T, U),
    a0
  );
}
function F(Q, T) {
  (Q.classList.add("hh-st"),
    T.forEach((U, a0) => {
      let a1 = g(U);
      (a1.classList.add("hh-s", "hh-s" + a0), Q.appendChild(a1));
    }));
}
function u(Q, T, U, a0 = "", a1) {
  let a2 = f("div", "hh-t " + U, a0);
  return (h(a2, Q, T), a1 && (a2.style.width = a1 + "px"), a2);
}
var X = [
    "- Thu thập Hồn Nguyên Đơn để nâng cấp hồn hoàn, mỗi 10 cấp cần tiến hành đột  phá để ",
    "   mở khóa hiệu quả đặc biệt của tính năng",
    "- Khi đột phá cần có Đột Phá Hồn Lực để thực hiện, khi đột phá sẽ có khả năng thất ",
    "   bại (giảm ngẫu nhiên 1 - 9  cấp) Hồn Hoàn. Có thể sử dụng thêm Linh Phách Hộ Thể để ",
    "   bảo vệ khi đột phá thất bại ",
    "- Tại các mốc 10, 40, 70, 100 mở khóa kỹ năng Hồn Vực Chi Uy hỗ trợ chiến đấu.",
    "- Tại các mốc 30, 60, 90, 100 sẽ mở khóa vị trí 4 vị trí Hồn Cốt. Người chơi có thể ",
    "   khảm các huân chương/ấn vào các vị trí này, sau khi khảm sẻ nhận hiệu quả kháng của ",
    "   trang bị đó. (Chỉ kháng kỹ năng, không kháng các hiệu quả kháng vốn có của huân chương)",
    "- Cần có Hồn Cốt Tinh Phách mới có thể tháo các trang bị đã khảm vào các vị trí hồn cốt.",
    "- 2 vị trí khảm 5 và 6 cần sử dụng Hồn Cốt Khải Giới để mở khóa",
    "- Một huân chương có thể cùng lúc trang bị và khảm vào Hồn Cốt. Khi khảm sẽ không ",
    "   nhận được thuộc tính của huân chương.",
  ],
  m = Object.freeze({
    noUp: "Không đủ Hồn Nguyên Đơn",
    noBreak: "Không đủ Đột Phá Hồn Lực",
    noGuard: "Không đủ Linh Phách Hộ Thể",
    tier: (Q) => "Hồn Hoàn đạt tầng " + Q + " sẽ mở khóa vị trí Hồn Cốt này",
    pickBag: "Chọn một huân chương / ấn trong túi để khảm vào Hồn Cốt",
  }),
  W = [17, 17, 17, 350, 350, 350],
  Y = [79, 138, 197, 79, 138, 197],
  $ = [15, 55, 95, 348],
  H = class {
    constructor(Q, T, U, a0, a1) {
      ((this.host = a0),
        (this.data = null),
        (this.slotNo = 0),
        (this.opt = a1),
        (this.view = o("hh-cslot")));
      let a2 = this.view.root;
      (a2.classList.add("hh-cell"),
        (a2.draggable = !1),
        h(a2, T, U),
        Q.appendChild(a2),
        (this.lock = g("daojusuo", T, U)),
        this.lock.classList.add("hh-lock"),
        Q.appendChild(this.lock),
        (this.need = u(T + (a1.dx ?? 0), U + (a1.dy ?? 22), "hh-need hidden", "", 52)),
        Q.appendChild(this.need),
        t(a2, !!a0.own),
        y(
          a2,
          () =>
            this.data && this.data.inst ? { id: this.data.inst.id, inst: this.data.inst } : null,
          () => a0.seam(),
        ),
        a2.addEventListener("click", (a3) => a0.onCell(this, a3)),
        a2.addEventListener("dragover", (a3) => {
          a0.canDrop(this) && a3.preventDefault();
        }),
        a2.addEventListener("drop", (a3) => {
          (a3.preventDefault(), a0.onDrop(this));
        }));
    }
    ["set"](Q) {
      this.data = Q;
      let T = this.view.root;
      ((this.slotNo = Q ? Q.pos : 0),
        (T.dataset.slot = Q ? String(Q.pos) : ""),
        T.classList.toggle("hh-open", !!Q && Q.open));
      let U = this.host.seam(),
        a0 = Q && Q.inst && U ? U.def(Q.inst.id) : void 0;
      (Q && Q.inst && !a0 && U && U.askDefs && U.askDefs([Q.inst.id]),
        p(this.view, a0, Q && Q.inst, { mark: !1 }),
        (T.draggable = !1),
        this.host.own && Q && !Q.inst && (Q.open || Q.unlock > 0)
          ? (T.dataset.ct = Q.open ? "honhoan.kham" : "honhoan.mokhoa")
          : delete T.dataset.ct);
      let a1 = !!Q && !Q.open;
      k(this.lock, !a1);
      let a2 = a1 && Q.unlock > 0 && this.opt.needLabel;
      (k(this.need, !a2), (this.need.textContent = a2 ? "Cần " + Q.unlock : ""));
    }
  },
  z = class {
    constructor(Q) {
      ((this.hooks = Q), (this.own = !!Q.own), (this.state = null), (this.busyUntil = 0));
      let T = (this.root = f("div", "mr-page hh-page hidden"));
      ((T.dataset.own = this.own ? "1" : "0"),
        T.appendChild(g("guihunditu", 0, 0)),
        (this.rings = []));
      for (let a0 = 10; a0 >= 1; a0--) {
        let a1 = g("quan" + a0);
        ((this.rings[a0] = a1), T.appendChild(a1));
      }
      let U = [
        null,
        [182, 104],
        [180, 103],
        [171, 92],
        [164, 83],
        [152, 71],
        [142, 58],
        [131, 49],
        [120, 44],
        [110, 33],
        [98, 15],
      ];
      for (let a2 = 1; a2 <= 10; a2++) h(this.rings[a2], U[a2][0], U[a2][1]);
      ((this.tSkill = u(60, 11, "hh-t-g")),
        (this.tLevel = u(60, 27, "hh-t-g")),
        (this.tAttr = [
          u(91, 326, "hh-t-g"),
          u(91, 342, "hh-t-g"),
          u(280, 342, "hh-t-g"),
          u(280, 325, "hh-t-g"),
        ]),
        T.append(this.tSkill, this.tLevel, ...this.tAttr),
        (this.skills = b.map((a3, a4) => {
          T.appendChild(i("ui.tiem.slot", $[a4], 250));
          let a5 = f("div", "hh-skill hh-gray");
          ((a5.dataset.skill = String(a3)), (a5.dataset.ct = "honhoan.chon"));
          let a6 = f("img");
          return (
            (a6.alt = ""),
            (a6.draggable = !1),
            a5.appendChild(a6),
            h(a5, $[a4] + 2, 252),
            T.appendChild(a5),
            a5.addEventListener("click", () => this.onSkill(a4)),
            { sk: a5, img: a6, lit: !1 }
          );
        })),
        (this.frameUp = g("shengjicailiaokuang", 159, 213)),
        (this.frameBreak = g("tupocailiangkuang", 125, 213)),
        T.append(this.frameUp, this.frameBreak),
        (this.matUp = this.material(x, 184, 238)),
        (this.matBreak = this.material(v, 152, 238)),
        (this.tick = f("button", "hh-tick hidden")),
        (this.tick.type = "button"),
        this.tick.setAttribute("role", "checkbox"),
        this.tick.setAttribute("aria-checked", "false"),
        h(this.tick, 197, 247),
        this.tick.appendChild(g("duigouWeixuan")),
        this.tick.addEventListener("click", () => this.setTick(!this.ticked)),
        (this.ticked = !1),
        T.appendChild(this.tick),
        (this.tGuard = u(213, 250, "hh-t-w hh-guard hidden", "", 132)),
        T.appendChild(this.tGuard),
        (this.btnUp = this.button("Nâng Cấp", "up", () => this.doUp())),
        (this.btnBreak = this.button("Đột Phá", "break", () => this.doBreak())),
        (this.btnUp.dataset.ct = "honhoan.nangcap"),
        (this.btnBreak.dataset.ct = "honhoan.dotpha"),
        T.append(this.btnUp, this.btnBreak),
        (this.btnGuide = f("button", "hh-guide")),
        (this.btnGuide.type = "button"),
        this.btnGuide.setAttribute("aria-label", "Hướng dẫn"),
        h(this.btnGuide, 330, 289),
        F(this.btnGuide, ["shuoming1", "shuoming2", "shuoming3", "shuoming4"]),
        T.appendChild(this.btnGuide),
        s(
          this.btnGuide,
          () =>
            this.btnGuide.closest(".mhh-khung")
              ? null
              : X.flatMap((a3, a4) =>
                  a4
                    ? [{ text: "\x0a" }, { text: a3, color: "#ffffff" }]
                    : [{ text: a3, color: "#ffffff" }],
                ),
          "is-lead6 hh-tip",
        ),
        (this.btnExpand = this.button("Mở rộng", "expand", () => Q.expand && Q.expand())),
        h(this.btnExpand, 318, 18),
        (this.cells = []));
      for (let a3 = 0; a3 < P; a3++)
        this.cells.push(new H(T, W[a3], Y[a3], this, { dy: 22, needLabel: a3 >= 4 }));
      if (
        ((this.cells[4].need.style.left = "342px"),
        (this.cells[4].need.style.top = "160px"),
        (this.cells[5].need.style.left = "342px"),
        (this.cells[5].need.style.top = "219px"),
        (this.cells[4].need.dataset.label = "n1"),
        (this.cells[5].need.dataset.label = "n2"),
        T.appendChild(this.btnExpand),
        (this.skillTipsBound = !1),
        this.own)
      ) {
        for (let a4 of [this.btnUp, this.btnBreak]) a4.classList.add("hidden");
      } else k(this.btnExpand, !0);
      this.render();
    }
    get ["visible"]() {
      return !this.root.classList.contains("hidden");
    }
    ["seam"]() {
      return this.hooks.seam();
    }
    ["bagCount"](Q) {
      let T = this.seam();
      return T && T.store ? T.store.countOf(Q) : 0;
    }
    ["material"](Q, T, U) {
      let a0 = o("hh-mat");
      return (
        (a0.root.draggable = !1),
        h(a0.root, T, U),
        this.root.appendChild(a0.root),
        y(
          a0.root,
          () => ({ id: Q, count: 1 }),
          () => this.seam(),
        ),
        { id: Q, view: a0, need: 0 }
      );
    }
    ["button"](Q, T, U) {
      let a0 = f("button", "hh-btn hh-btn-" + T);
      return (
        (a0.type = "button"),
        h(a0, 167, 279),
        F(a0, ["anniu1", "anniu2", "anniu3", "anniu4"]),
        a0.appendChild(f("span", "hh-btn-t", Q)),
        a0.addEventListener("click", U),
        a0
      );
    }
    ["setTick"](Q) {
      ((this.ticked = Q),
        this.tick.setAttribute("aria-checked", Q ? "true" : "false"),
        this.tick.classList.toggle("is-on", Q));
      let T = this.tick.querySelector("img");
      (T && I(T, "ui/honhoan/" + (Q ? "duigouYixuan" : "duigouWeixuan") + ".png"), this.render());
    }
    ["notice"](Q) {
      this.hooks.notice && this.hooks.notice(Q);
    }
    ["guard"]() {
      return Date.now() < this.busyUntil ? !1 : ((this.busyUntil = Date.now() + 350), !0);
    }
    ["doUp"]() {
      let Q = this.state;
      if (!(!Q || !this.own)) {
        if (this.bagCount(x) < Q.needUp) {
          this.notice(m.noUp);
          return;
        }
        this.guard() && this.hooks.send.up();
      }
    }
    ["doBreak"]() {
      let Q = this.state;
      if (!(!Q || !this.own)) {
        if (this.bagCount(v) < Q.needBreak) {
          this.notice(m.noBreak);
          return;
        }
        if (this.ticked && this.bagCount(S) < Q.needGuard) {
          this.notice(m.noGuard);
          return;
        }
        this.guard() && this.hooks.send.brk(this.ticked);
      }
    }
    ["onSkill"](Q) {
      let T = this.state;
      if (!this.own || !T || !this.skills[Q].lit) return;
      let U = b[Q];
      this.hooks.send.pick(U, T.pick !== U);
    }
    ["canDrop"](Q) {
      let T = this.hooks.dragFrom ? this.hooks.dragFrom() : 0;
      return this.own && T > 0 && !!Q.data && Q.data.open && !Q.data.inst;
    }
    ["onDrop"](Q) {
      let T = this.hooks.dragFrom ? this.hooks.dragFrom() : 0;
      this.canDrop(Q) && T > 0 && this.guard() && this.hooks.send.move(T, Q.data.pos);
    }
    ["onCell"](Q, T) {
      let U = Q.data;
      if (!this.own || !U) return;
      let a0 = this.seam();
      if (!U.open) {
        if (U.unlock > 0) {
          if (this.bagCount(q) < U.unlock) {
            this.notice("Không đủ Hồn Cốt Khải Giới");
            return;
          }
          C({
            text: "Dùng " + U.unlock + " Hồn Cốt Khải Giới để mở khóa vị trí Hồn Cốt này?",
            buttons: [
              { label: "Đồng ý", run: () => this.guard() && this.hooks.send.unlock(U.pos) },
              { label: "Hủy", cancel: !0 },
            ],
          });
        } else U.tier > 0 && this.notice(m.tier(U.tier));
        return;
      }
      if (!U.inst) {
        this.hooks.pickBag &&
          (this.notice(m.pickBag),
          this.hooks.pickBag((a2) => this.guard() && this.hooks.send.move(a2, U.pos)));
        return;
      }
      let a1 = {
        label: "Tháo ra",
        action: () => {
          if (this.bagCount(R) < 1) {
            this.notice("Không đủ Hồn Cốt Tinh Phách");
            return;
          }
          this.guard() && this.hooks.send.takeOff(U.pos);
        },
      };
      if (a0) {
        if (G() && a0.tooltip) {
          (a0.menu.hide(),
            a0.tooltip.show(U.inst.id, () => a0.describe(U.inst, "bag"), T.clientX, T.clientY, {
              anchor: Q.view.root,
              actions: [a1],
            }));
          return;
        }
        (a0.tooltip && a0.tooltip.hide(), a0.menu.show(T.clientX, T.clientY, [a1]));
      }
    }
    ["bindSkillTips"]() {
      let Q = this.hooks.skillBar();
      return !Q || !Q.bindTip
        ? !1
        : (this.skills.forEach((T, U) => {
            let a0 = b[U];
            Q.bindTip(T.sk, () => {
              let a1 = Q.def(a0);
              return a1
                ? {
                    skill: {
                      id: a0,
                      def: { ...a1, tab: 3, bigFromIcon: !0 },
                      isLearn: T.lit ? 1 : 0,
                      level: 1,
                      isOther: 1,
                    },
                  }
                : null;
            });
          }),
          !0);
    }
    ["set"](Q) {
      ((this.state = Q), this.render());
    }
    ["render"]() {
      let Q = this.state,
        T = Q ? Q.lv : 0,
        U = Math.floor(T / 10);
      for (let a9 = 1; a9 <= 10; a9++) k(this.rings[a9], !(U > 0 && a9 <= U));
      ((this.tSkill.textContent = "Hồn Vực Chi Uy cấp " + (Q ? Q.skillLv : 0)),
        (this.tLevel.textContent = "Tầng " + T + " Cấp " + U));
      let a0 = Q ? [Q.bao, Q.ne, Q.wg, Q.wf] : [0, 0, 0, 0],
        a1 = [a0[0], a0[2], a0[3], a0[1]].map((aa) => String(Math.round(aa)));
      this.tAttr.forEach((aa, ab) => {
        aa.textContent = a1[ab];
      });
      let a2 = this.hooks.skillBar();
      (this.skills.forEach((aa, ab) => {
        let ac = U >= j[ab];
        ((aa.lit = ac),
          aa.sk.classList.toggle("hh-gray", !ac),
          aa.sk.classList.toggle("hh-sel", !!Q && Q.pick === b[ab]));
        let ad = a2 && a2.def ? a2.def(b[ab]) : null,
          ae = ad && ad.icon > 0 ? ad.icon : 88118;
        aa.img.dataset.icon !== String(ae) &&
          ((aa.img.dataset.icon = String(ae)), (aa.img.src = r(ae)));
      }),
        this.skillTipsBound || (this.skillTipsBound = this.bindSkillTips()));
      let a3 = Q ? Q.slots : [];
      this.cells.forEach((aa, ab) => aa.set(a3[ab] || null));
      let a4 = T >= 100,
        a5 = T % 10 === 9 && !a4,
        a6 = this.own && !!Q && !a4 && !a5,
        a7 = this.own && !!Q && a5;
      if (
        (k(this.frameUp, !a6),
        k(this.matUp.view.root, !a6),
        k(this.btnUp, !a6),
        k(this.frameBreak, !a7),
        k(this.matBreak.view.root, !a7),
        k(this.btnBreak, !a7),
        k(this.tick, !a7),
        k(this.tGuard, !a7),
        !a7 && this.ticked)
      ) {
        ((this.ticked = !1), this.tick.setAttribute("aria-checked", "false"));
        let aa = this.tick.querySelector("img");
        aa && I(aa, "ui/honhoan/duigouWeixuan.png");
      }
      let a8 = {};
      if (
        (a6 && (this.paintMat(this.matUp, Q.needUp), (a8.up = this.bagCount(x) < Q.needUp)), a7)
      ) {
        this.paintMat(this.matBreak, Q.needBreak);
        let ab = this.bagCount(S) < Q.needGuard;
        ((a8.brk = this.bagCount(v) < Q.needBreak || (this.ticked && ab)),
          (this.tGuard.textContent = "Linh Phách Hộ Thể x" + Q.needGuard),
          this.tGuard.classList.toggle("hh-lack", this.ticked && ab));
      }
      (this.btnUp.classList.toggle("is-off", !!a8.up),
        this.btnUp.setAttribute("aria-disabled", a8.up ? "true" : "false"),
        this.btnBreak.classList.toggle("is-off", !!a8.brk),
        this.btnBreak.setAttribute("aria-disabled", a8.brk ? "true" : "false"));
    }
    ["paintMat"](Q, T) {
      let U = this.seam(),
        a0 = U ? U.def(Q.id) : void 0;
      (!a0 && U && U.askDefs && U.askDefs([Q.id]),
        p(Q.view, a0, { count: T, quality: (a0 && a0.quality) || 1, bind: !1 }, { mark: !1 }),
        (Q.view.root.draggable = !1),
        Q.view.root.classList.toggle("hh-gray", this.bagCount(Q.id) < T));
    }
  };
export {
  V as a,
  J as b,
  Z as c,
  tt as d,
  it as e,
  st as f,
  P as g,
  nt as h,
  g as i,
  F as j,
  X as k,
  H as l,
  z as m,
};
