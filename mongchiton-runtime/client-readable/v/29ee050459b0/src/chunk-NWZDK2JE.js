import {
  a as c,
  b as d,
  c as e,
  e as f,
  g,
  i,
  j as k,
  k as l,
  l as m,
  m as n,
} from "./chunk-LGHG2XPR.js";
import { l as o, m as r } from "./chunk-PI46AC43.js";
import { d as s } from "./chunk-77CHULEZ.js";
import { a as t } from "./chunk-R5MHLD4X.js";
import { j, o as w } from "./chunk-CHBC6OTK.js";
var et = Object.freeze({ Open: 3110, Forge: 3111 }),
  st = Object.freeze({ Info: 3115, Forge: 3116, Cfg: 3117 }),
  W = 0,
  X = 1,
  it = 65,
  ot = 68;
function ht(x) {
  let y = x.str(),
    A = x.i32(),
    C = [];
  for (let N = x.u8(); N > 0; N--) C.push(x.i32());
  let E = x.i16(),
    J = [];
  for (let Q = x.u16(); Q > 0; Q--) J.push(x.i32());
  let L = [];
  for (let R = x.u8(); R > 0; R--) L.push({ count: x.u16(), tier: x.u8() });
  let M = {
    tanCong: x.i32(),
    phongThu: x.i32(),
    sinhLuc: x.i32(),
    baoKich: x.i32(),
    neTranh: x.i32(),
  };
  return { name: y, shown: A, worn: C, low: E, owned: J, lines: L, sum: M };
}
var p = Object.freeze({
    title: "Cường hóa",
    cur: "Hiện tại",
    next: "C.hóa thành công",
    mat: "Nguyên liệu",
    curAttr: "Hiện tại:",
    nextAttr: "Thuộc tính tăng:",
    go: "Cường hóa",
    max: "Vật phẩm này đã đạt cấp cao nhất, không thể thăng cấp",
    phu: "Phù Cường Hóa",
    phuTip:
      "Dùng [Phù Cường Hóa] để cường hóa 100% trang bị Hiên Viên, không thất bại!\nPhù Cường Hóa có thể thay thế Thiên Công Đồ để tiến hành cường hóa.",
  }),
  T = Object.freeze({ green: "#00ff00", orange: "#ff9912", yellow: "#ffff00", red: "#ff0000" });
function q(x) {
  return Number(x || 0).toLocaleString("vi-VN");
}
function mt(x) {
  let { ctx: y } = x,
    A = () => y.game.items,
    E = () => (A() ? A().store : null),
    L = (a5) => y.bus.emit("notice", { type: 1, text: a5 }),
    M = 0,
    N = !1,
    R = !1,
    Y = null,
    Z = null,
    a0 = null;
  function a1() {
    let a5 = x.cfg(),
      a6 = E(),
      a7 = M && a6 && a6.slots ? a6.slots.get(M) : null,
      a8 = a7 && a5 ? x.pieceOf(a7.id) : null;
    if (!a8) return null;
    let a9 = a5.mon[a8.mi],
      aa = a8.star,
      ab = [],
      ac = [];
    for (let [al, am] of x.stats) {
      let an = a9[al];
      an &&
        (an[aa] > 0 || an[aa + 1] > 0) &&
        (ab.push(am + ":\x20" + q(an[aa])), ac.push(am + ":\x20" + q(an[aa + 1])));
    }
    let ad = a5.phu > 0 && !!a9.phu,
      ae = ad && R,
      af = ae ? a5.phu : a5.thienCongDo,
      ag = [a7.id, a7.id + 1, a5.thienCongDo, ...(ad ? [a5.phu] : [])].filter((ao) => !a6.def(ao));
    ag.length && o(ag, A());
    let ah = ae ? a5.phuMoiLan : a5.tieuMoiLan,
      ai = a6 && a6.countOf ? a6.countOf(af) : 0,
      aj = ae ? p.phu : "Thiên Công Đồ",
      ak =
        "Tỉ lệ thành công: <font color='" +
        T.green +
        "\x27>" +
        (ae ? 100 : a5.tiLe[aa]) +
        "%</font><br>Tiêu hao: " +
        ah +
        "\x20" +
        aj +
        (a5.thatBaiMatMon && !ae
          ? "<br><font color='" + T.red + "'>Thất bại: trang bị sẽ biến mất.</font>"
          : "");
    return {
      slot: M,
      inst: a7,
      star: aa,
      cur: { id: a7.id, def: a6.def(a7.id) },
      next: { id: a7.id + 1, def: a6.def(a7.id + 1) },
      curLines: ab,
      nextLines: ac,
      mat: { id: af, def: a6.def(af), have: ai },
      phu: ad,
      phuOn: ae,
      desc: ak,
      busy: N,
      items: A,
      togglePhu: () => {
        ((R = !R), a3());
      },
      go: () => {
        N || ((N = !0), x.send(M, ae));
      },
      close: () => a4.close(),
    };
  }
  function a2() {
    return t()
      ? (!Z && a0 && (Z = new a0.MForge(() => a4.close())), Z)
      : (Y || (Y = new F(y.ui || document.body, () => a4.close())), Y);
  }
  function a3() {
    let a5 = M ? a1() : null,
      a6 = a2();
    if (!a5) {
      ((M = 0), a6 && a6.hide());
      return;
    }
    a6 && a6.show(a5);
  }
  let a4 = {
    isOpen: () => M !== 0,
    open(a5) {
      let a6 = x.cfg(),
        a7 = E(),
        a8 = a7 && a7.slots ? a7.slots.get(a5) : null,
        a9 = a8 && a6 ? x.pieceOf(a8.id) : null;
      if (a9) {
        if (a9.star >= x.maxStar()) {
          L(p.max);
          return;
        }
        if (((M = a5), (N = !1), t() && !a0)) {
          import("./m-forge-3H4X65J3.js")
            .then((aa) => {
              ((a0 = aa), aa.dung(y), a3());
            })
            .catch(() => {});
          return;
        }
        a3();
      }
    },
    close() {
      ((M = 0), (N = !1));
      for (let a5 of [Y, Z]) a5 && a5.hide();
    },
    refresh() {
      M && a3();
    },
    done(a5, a6, a7, a8) {
      if (((N = !1), !M || a6 !== M)) return;
      if (a5 === X) {
        a4.close();
        return;
      }
      let a9 = a5 === W ? x.pieceOf(a8) : null;
      if (a9 && a9.star >= x.maxStar()) {
        a4.close();
        return;
      }
      a3();
    },
  };
  return a4;
}
var F = class {
  constructor(x, y) {
    this.win = new n(x, {
      className: "tkf-window",
      kind: "panel_btn",
      title: p.title,
      width: 285,
      height: 341,
      onClose: y,
    });
    let A = this.win.canvas,
      C = (L, M, N) =>
        e(g(d("div", "am-abs am-text"), "<font color='" + T.green + "\x27>" + L + "</font>"), M, N),
      E = (L, M) => e(k(d("div", "am-abs tkf-slot"), "slot"), L, M),
      J = e(d("div", "am-abs tkf-arrow"), 115, 45);
    (w(J, j.UI, "ui.duanzhao.jiantou").then((L) => J.classList.toggle("has-art", L)),
      (this.cur = e(d("div", "am-abs"), 52, 37)),
      (this.next = e(d("div", "am-abs"), 179, 37)),
      (this.mat = e(d("div", "am-abs"), 52, 217)),
      (this.attr1 = e(d("div", "am-abs am-text tkf-attr"), 30, 80)),
      (this.attr2 = e(d("div", "am-abs am-text tkf-attr"), 150, 80, 140)),
      (this.desc = e(d("div", "am-abs am-text tkf-desc"), 100, 213, 170, 60)),
      (this.go = e(
        i("am-abs am-second tkf-go", p.go, c.second, () => this.v && this.v.go()),
        118,
        275,
      )),
      (this.go.dataset.ct = "thankhi.cuonghoa"),
      (this.phuCheck = e(d("button", "am-abs am-check tkf-phu-check"), 40, 278)),
      (this.phuCheck.type = "button"),
      k(this.phuCheck, "checkOff"),
      (this.phuLabel = e(
        g(
          d("div", "am-abs am-text tkf-phu-label"),
          "<font color='" + T.green + "\x27>" + p.phu + "</font>",
        ),
        60,
        278,
      )),
      s(this.phuLabel, [{ text: p.phuTip, tone: "is-yellow" }]));
    for (let L of [this.phuCheck, this.phuLabel])
      L.addEventListener("click", () => this.v && this.v.togglePhu());
    (A.append(
      e(l(d("div", "am-abs"), "box_transparence", { mode: "slice" }), 10, 0, 265, 185),
      e(l(d("div", "am-abs"), "backGroud", { mode: "slice" }), 10, 185, 265, 80),
      C(p.cur, 45, 15),
      E(50, 35),
      J,
      C(p.next, 165, 15),
      E(177, 35),
      this.cur,
      this.next,
      this.attr1,
      this.attr2,
      C(p.mat, 45, 195),
      E(50, 215),
      this.mat,
      this.desc,
      this.go,
      this.phuCheck,
      this.phuLabel,
    ),
      (this.v = null));
  }
  ["isOpen"]() {
    return this.win.visible;
  }
  ["hide"]() {
    this.win.visible && ((this.win.visible = !1), this.win.root.classList.add("hidden"));
  }
  ["show"](x) {
    this.v = x;
    let y = (C, E, J, L) => {
      C.textContent = "";
      let M = m(E.def, J);
      (r(M, () => ({ id: E.id, inst: L || void 0 }), x.items), C.append(M));
    };
    (y(this.cur, x.cur, {}, x.inst),
      y(this.next, x.next, {}),
      y(this.mat, x.mat, { count: x.mat.have > 1 ? x.mat.have : void 0, gray: x.mat.have === 0 }));
    let A = (C, E) =>
      "<font color='" +
      T.orange +
      "\x27>" +
      C +
      "</font><br><font color='" +
      T.yellow +
      "\x27>" +
      E.join("<br>") +
      "</font>";
    (g(this.attr1, A(p.curAttr, x.curLines)),
      g(this.attr2, A(p.nextAttr, x.nextLines)),
      g(this.desc, x.desc),
      f(this.phuCheck, !x.phu),
      f(this.phuLabel, !x.phu),
      k(this.phuCheck, x.phuOn ? "checkOn" : "checkOff"),
      e(this.go, x.phu ? 210 : 118, 275),
      (this.go.disabled = x.busy),
      this.win.open());
  }
};
export { et as a, st as b, it as c, ot as d, ht as e, p as f, T as g, mt as h };
