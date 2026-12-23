import { c as f, d as h, e as i, g as n, i as o, k as s, p as t } from "./chunk-WK56O7VB.js";
import { j as y } from "./chunk-2RNPHYRH.js";
import { a as I, b as a0 } from "./chunk-ASOPM3FN.js";
import { k as a1, m as a2 } from "./chunk-PI46AC43.js";
import { d as a3 } from "./chunk-77CHULEZ.js";
import { f as a4 } from "./chunk-QFW2SN56.js";
import { i as a5 } from "./chunk-CHBC6OTK.js";
var J = Object.freeze({
    View: 58251,
    Refresh: 58253,
    Guess: 58255,
    Claim: 58259,
    InlayView: 58301,
    Forget: 58303,
    Wake: 58305,
    Inlay: 58307,
    Fuse: 58325,
  }),
  Z = Object.freeze({
    Info: 58252,
    Guess: 58256,
    Claim: 58260,
    Inlay: 58302,
    Result: 58304,
    Fuse: 58328,
  }),
  tt = 2093,
  it = 36,
  u = Object.freeze({
    doan: "thienphu.doanmenh",
    moi: "thienphu.lammoi",
    nhan: "thienphu.nhan",
    kham: "thienphu.khamnam",
    quen: "thienphu.quen",
    hoan: "thienphu.hoantinh",
    ghep: "thienphu.ghep",
    mo: "thienphu.mohe",
  }),
  O = 1,
  $ = 4,
  A = 0,
  E = 2,
  nt = Object.freeze({ forget: 1, wake: 2, inlay: 3, move: 4 }),
  H = 3,
  b = Object.freeze({
    1: { ten: "Tấn công", ngan: "Công" },
    2: { ten: "Phòng thủ", ngan: "Phòng" },
    3: { ten: "Bạo kích", ngan: "Bạo" },
    4: { ten: "Né tránh", ngan: "Né" },
    5: { ten: "Sinh lực", ngan: "Sinh" },
    6: { ten: "Thể lực", ngan: "Thể" },
    7: { ten: "Nội lực", ngan: "Nội" },
  }),
  B = [1, 2, 5, 3, 4, 7, 6],
  G = 9811,
  U = 9881;
function N(a6) {
  let a7 = a6 - G;
  if (!(a7 >= 0 && a7 < 140)) return null;
  let a8 = a7 % 70;
  return { he: B[Math.floor(a8 / 10)], loai: (a8 % 10) + 1, perm: a7 < 70 };
}
function q(a6, a7, a8) {
  return (a8 ? G : U) + B.indexOf(a6) * 10 + (a7 - 1);
}
function st(a6) {
  let a7 = {
    flags: a6.u8(),
    doanFree: a6.i32(),
    nghichLan: a6.i32(),
    moiFree: a6.i32(),
    moiGia: a6.i32(),
    cho: a6.i32(),
    choO: a6.u8(),
    vong: [],
  };
  for (let a8 = a6.u8(); a8 > 0 && !a6.bad; a8--)
    a7.vong.push({ id: a6.i32(), hot: a6.u8() === 1 });
  return Object.assign(a7, {
    hp: a6.i64(),
    mp: a6.i64(),
    pp: a6.i64(),
    atk: a6.i64(),
    crit: a6.i64(),
    def: a6.i64(),
    dodge: a6.i64(),
    pctMp: a6.i32(),
    pctPp: a6.i32(),
    strong: a6.i32(),
    tang: a6.i64(),
  });
}
function ot(a6) {
  let a7 = { hoanTinh: a6.i32(), soHoanTinh: a6.i32(), o: [] };
  for (let a8 = a6.u8(); a8 > 0 && !a6.bad; a8--)
    a7.o.push({
      he: a6.u8(),
      id: a6.i32(),
      state: a6.u8(),
      gia: a6.i64(),
      han: a6.u32(),
      dong: a6.i32(),
      khi: a6.i32(),
      tang: a6.i32(),
    });
  return a7;
}
var W = [
    [
      [
        [54, 76],
        [142, 77],
        [86, 125],
        [86, 175],
        [86, 225],
      ],
      [
        [246, 77],
        [222, 133],
        [210, 191],
        [290, 148],
        [223, 255],
      ],
      [
        [432, 85],
        [386, 117],
        [386, 166],
        [386, 214],
        [398, 264],
      ],
      [
        [540, 76],
        [522, 133],
        [578, 181],
        [577, 252],
        [600, 116],
      ],
    ],
    [
      [
        [83, 58],
        [100, 102],
        [110, 150],
        [110, 208],
        [115, 262],
      ],
      [
        [212, 195],
        [262, 150],
        [296, 196],
        [300, 246],
        [248, 258],
      ],
      [
        [405, 60],
        [405, 106],
        [400, 152],
        [405, 198],
        [410, 246],
      ],
      [
        [545, 68],
        [562, 115],
        [552, 162],
        [556, 210],
        [560, 262],
      ],
    ],
  ],
  w = 5,
  P = 2,
  D = 36,
  c = Object.freeze({
    title: "Khảm Thiên phú",
    quen: "Quên Thiên phú",
    hoan: "Hoán tỉnh",
    hop: "Hợp mảnh",
    note: "Chú ý: Thiên Phú đã khảm không được tháo, chỉ có thể chọn Quên Thiên phú!",
    chon: "Hãy chọn Thiên Phú cần quên hoặc hoán tỉnh",
    noHoan: "Thiên Phú này không cần hoán tỉnh",
    pick: "Chọn một Thiên Phú trong túi để khảm vào ô này",
    quenHoi: "Đồng ý quên Thiên Phú này không?\nChú ý: Thiên Phú sau khi quên sẽ mất hoàn toàn!",
    hopTitle: "Hợp mảnh Thiên phú",
    doiGoiY: "Chạm ô cùng hệ để dời",
    doiHuy: "Đã huỷ dời",
    doiSai: "Đã huỷ dời: ô này không cùng hệ",
    saiHe: "Đá không cùng hệ ô",
  }),
  Y = (a6) => (b[a6] ? b[a6].ten : ""),
  K = class {
    constructor(a6) {
      ((this.hooks = a6),
        (this.own = !!a6.own),
        (this.data = null),
        (this.page = 0),
        (this.sel = -1),
        (this.doi = !1),
        (this.dragFrom = -1));
      let a7 = (this.root = f("div", "tp-kview"));
      ((a7.dataset.kind = this.own ? "own" : "look"),
        (this.art = f("div", "tp-kart")),
        a7.appendChild(this.art),
        (this.bg = f("img", "mr-img tp-kbg")),
        (this.bg.alt = ""),
        (this.bg.draggable = !1),
        h(this.bg, w, P),
        this.art.appendChild(this.bg),
        (this.cells = []));
      for (let a9 = 0; a9 < 20; a9++) {
        let aa = f("div", "tp-kcell");
        aa.dataset.i = String(a9);
        let ab = I("tp-kface");
        (aa.appendChild(f("div", "tp-kframe")), aa.appendChild(ab.root));
        let ac = f("div", "tp-klab");
        aa.appendChild(ac);
        let ad = f("div", "tp-ktag");
        aa.appendChild(ad);
        let ae = { c: aa, view: ab, lab: ac, tag: ad, id: 0 };
        (a2(ab.root, () =>
          ae.id > 0 && !(this.own && document.documentElement.classList.contains("mk-on"))
            ? { id: ae.id }
            : null,
        ),
          aa.addEventListener("click", () => this.onCell(a9)),
          aa.addEventListener("dragstart", (af) => {
            ((this.dragFrom = this.idx(a9)),
              af.dataTransfer &&
                ((af.dataTransfer.effectAllowed = "move"),
                af.dataTransfer.setData("text/plain", "vlcm-thienphu:" + this.idx(a9))));
          }),
          aa.addEventListener("dragend", () => {
            this.dragFrom = -1;
          }),
          aa.addEventListener("dragover", (af) => {
            this.own && (this.dragFrom >= 0 || this.bagDrag() > 0) && af.preventDefault();
          }),
          aa.addEventListener("drop", (af) => {
            (af.preventDefault(), this.onDrop(a9));
          }),
          this.cells.push(ae),
          this.art.appendChild(aa));
      }
      let a8 = (this.bar = f("div", "tp-kbar"));
      if (
        (a7.appendChild(a8),
        (this.btnQuen = s("secondButton", c.quen, () => this.doForget())),
        (this.btnHoan = s("secondButton", c.hoan, () => this.doWake())),
        (this.btnHop = s("secondButton", c.hop, () => a6.openHop && a6.openHop())),
        (this.btnQuen.dataset.ct = u.quen),
        (this.btnHoan.dataset.ct = u.hoan),
        (this.btnHop.dataset.ct = u.ghep),
        h(this.btnQuen, 14, 8),
        h(this.btnHoan, 124, 8),
        h(this.btnHop, 214, 8),
        (this.btnPre = s("smallButton", "<", () => this.lat(-1))),
        (this.btnNext = s("smallButton", ">", () => this.lat(1))),
        (this.pageLab = i(0, 0, "mr-c-white tp-kpage", "1/2", 40)),
        h(this.btnPre, 330, 8),
        h(this.pageLab, 366, 9),
        h(this.btnNext, 404, 8),
        (this.note = i(440, 0, "mr-c-orange tp-knote", c.note, 175)),
        a8.append(
          this.btnQuen,
          this.btnHoan,
          this.btnHop,
          this.btnPre,
          this.pageLab,
          this.btnNext,
          this.note,
        ),
        !this.own)
      ) {
        for (let af of [this.btnQuen, this.btnHoan, this.btnHop, this.note]) t(af, !0);
      }
      ((this.mob = null), this.layout());
    }
    ["datDienThoai"](a6, a7) {
      ((this.mob = { s: a6, hit: a7 }), this.root.classList.add("tp-mob"), this.layout());
    }
    ["idx"](a6) {
      return this.page * 20 + a6;
    }
    ["notice"](a6) {
      this.hooks.notice && this.hooks.notice(a6);
    }
    ["bagDrag"]() {
      return this.hooks.dragFrom ? this.hooks.dragFrom() : 0;
    }
    ["layout"]() {
      let a6 = W[this.page],
        a7 = this.mob;
      (this.cells.forEach((a8, a9) => {
        let [aa, ab] = a6[Math.floor(a9 / 5)][a9 % 5];
        a7
          ? h(a8.c, (w + aa) * a7.s - a7.hit / 2, (P + ab) * a7.s - a7.hit / 2, a7.hit, a7.hit)
          : h(a8.c, w + aa - D / 2, P + ab - D / 2, D + 2, D + 2);
      }),
        a7 && h(this.bg, w * a7.s, P * a7.s, 616 * a7.s, 331 * a7.s),
        a5(this.bg, "ui/tianfu/xiangqiantianfu" + (this.page + 1) + ".png"),
        (this.bg.dataset.page = String(this.page + 1)));
    }
    ["lat"](a6) {
      let a7 = Math.min(1, Math.max(0, this.page + a6));
      a7 !== this.page && ((this.page = a7), (this.sel = -1), this.layout(), this.render());
    }
    ["setData"](a6) {
      ((this.data = a6),
        this.sel >= 0 && !(a6.o[this.sel] && a6.o[this.sel].id) && (this.sel = -1),
        this.render());
    }
    ["at"](a6) {
      return this.data && this.data.o[a6] ? this.data.o[a6] : null;
    }
    ["onCell"](a6) {
      let a7 = this.idx(a6),
        a8 = this.at(a7),
        a9 = this.cells[a6],
        aa = document.documentElement.classList.contains("mk-on");
      if ((a9.id > 0 && aa && !this.own && a1(a9.view.root, { id: a9.id }), !this.own || !a8))
        return;
      if (aa && this.doi) {
        this.chamDoi(a7, a8);
        return;
      }
      let ab = this.sel >= 0 ? this.at(this.sel) : null;
      if (!aa && ab && this.sel !== a7 && ab.he === a8.he) {
        (this.hooks.send.move(this.sel, a7), (this.sel = -1), this.render());
        return;
      }
      if (a8.id > 0) {
        ((this.sel = this.sel === a7 ? -1 : a7), this.render());
        return;
      }
      (aa && this.sel >= 0 && ((this.sel = -1), this.render()),
        this.notice(c.pick),
        this.hooks.pickBag && this.hooks.pickBag((ac) => this.inlayFrom(ac, a7)));
    }
    ["batDoi"]() {
      let a6 = this.sel >= 0 ? this.at(this.sel) : null;
      !a6 || !a6.id || ((this.doi = !this.doi), this.doi || this.notice(c.doiHuy), this.render());
    }
    ["huyDoi"](a6) {
      this.doi && ((this.doi = !1), a6 && this.notice(a6), this.render());
    }
    ["chamDoi"](a6, a7) {
      let a8 = this.at(this.sel);
      !a8 || !a8.id || a6 === this.sel
        ? this.huyDoi(c.doiHuy)
        : a8.he === a7.he
          ? (this.hooks.send.move(this.sel, a6), (this.doi = !1), (this.sel = -1), this.render())
          : this.huyDoi(c.doiSai);
    }
    ["onDrop"](a6) {
      let a7 = this.idx(a6);
      if (this.dragFrom >= 0 && this.dragFrom !== a7) {
        let a9 = this.at(this.dragFrom),
          aa = this.at(a7);
        (a9 && aa && a9.he !== aa.he
          ? this.notice("Ô này chỉ nhận Thiên Phú " + Y(aa.he))
          : this.hooks.send.move(this.dragFrom, a7),
          (this.dragFrom = -1));
        return;
      }
      let a8 = this.bagDrag();
      a8 > 0 && this.inlayFrom(a8, a7);
    }
    ["inlayFrom"](a6, a7) {
      let a8 = this.hooks.bagId ? this.hooks.bagId(a6) : 0,
        a9 = this.at(a7);
      if (!a9 || !a8) return !1;
      let aa = N(a8);
      return !aa && !(a8 >= 41458 && a8 <= 41464)
        ? (this.notice("Vật phẩm này không khảm được vào Thiên Phú"), !1)
        : a9.id > 0
          ? (this.notice(
              "Chú ý: Thiên Phú đã khảm không được tháo, chỉ có cách chọn quên Thiên Phú!",
            ),
            !1)
          : aa && aa.he !== a9.he && document.documentElement.classList.contains("mk-on")
            ? (this.notice(c.saiHe), !1)
            : (this.hooks.send.inlay(a8, a6, a7), !0);
    }
    ["doForget"]() {
      if (!(this.sel >= 0 ? this.at(this.sel) : null)) {
        this.notice(c.chon);
        return;
      }
      let a6 = this.sel;
      a4({
        title: "Chú ý",
        text: c.quenHoi,
        buttons: [
          { label: "Đồng ý", run: () => this.hooks.send.forget(a6) },
          { label: "Hủy bỏ", cancel: !0 },
        ],
      });
    }
    ["doWake"]() {
      let a6 = this.sel >= 0 ? this.at(this.sel) : null;
      if (!a6) {
        this.notice(c.chon);
        return;
      }
      if (a6.state !== E) {
        this.notice(c.noHoan);
        return;
      }
      let a7 = this.sel,
        a8 = this.data ? this.data.soHoanTinh : 0,
        a9 = [
          {
            label: "Dùng " + y(a6.dong) + " Đồng + " + y(a6.khi) + " Chân khí",
            run: () => this.hooks.send.wake(a7, !1),
          },
        ];
      (a8 > 0 &&
        a9.push({
          label: "Dùng Hoán Tinh (có " + a8 + ")",
          run: () => this.hooks.send.wake(a7, !0),
        }),
        a9.push({ label: "Hủy bỏ", cancel: !0 }),
        a4({
          title: "Hoán tỉnh Thiên Phú",
          text: "Thiên Phú này đã chìm lắng, muốn kích hoạt lại phải tốn:",
          buttons: a9,
        }));
    }
    ["render"]() {
      let a6 = this.data;
      (this.sel < 0 && (this.doi = !1),
        this.cells.forEach((a7, a8) => {
          let a9 = this.idx(a8),
            aa = a6 ? a6.o[a9] : null,
            ab = aa ? aa.id : 0;
          a7.id = ab;
          let ac = ab > 0 && this.hooks.itemDef ? this.hooks.itemDef(ab) : void 0;
          (a0(a7.view, ac, ac ? { count: 1, quality: 1, bind: !1 } : null, { mark: !1 }),
            a7.c.classList.toggle("tp-has", ab > 0),
            a7.c.classList.toggle("tp-sunk", !!aa && aa.state === E),
            a7.c.classList.toggle("tp-sel", a9 === this.sel),
            a7.c.classList.toggle("tp-doi", this.doi && a9 === this.sel),
            (a7.c.draggable = this.own && ab > 0),
            (a7.lab.textContent = ab > 0 || !aa ? "" : b[aa.he] ? b[aa.he].ngan : ""),
            (a7.tag.textContent = aa && aa.state === E ? "Chìm" : ""),
            (a7.c.dataset.he = aa ? String(aa.he) : ""),
            a3(a7.c, !ab && aa && b[aa.he] ? "Ô nhận Thiên Phú " + b[aa.he].ten : ""),
            (a7.c.dataset.state = String(aa ? aa.state : A)));
        }),
        (this.pageLab.textContent = this.page + 1 + "/2"),
        (this.btnPre.disabled = this.page === 0),
        (this.btnNext.disabled = this.page === 1),
        this.root.dispatchEvent(new CustomEvent("tp-render")));
    }
  },
  R = class {
    constructor(a6) {
      ((this.hooks = a6), (this.bag = new Array(H).fill(0)));
      let a7 = (this.root = f("div", "tp-hop"));
      (a7.appendChild(
        i(
          8,
          4,
          "mr-c-green tp-hop-hint",
          "Đặt 3 Thiên Phú cùng hệ, cùng loại vào các ô (kéo từ túi hoặc bấm ô để chọn).",
          200,
        ),
      ),
        (this.cells = []));
      for (let a8 = 0; a8 < H; a8++) {
        let a9 = f("div", "tp-hcell"),
          aa = I("tp-kface");
        (a9.append(f("div", "tp-kframe"), aa.root),
          (a9.dataset.i = String(a8)),
          h(a9, 22 + a8 * 66, 64, 38, 38));
        let ab = { c: a9, view: aa, id: 0 };
        (a2(aa.root, () =>
          ab.id > 0 && !(this.own && document.documentElement.classList.contains("mk-on"))
            ? { id: ab.id }
            : null,
        ),
          a9.addEventListener("click", () => this.onCell(a8)),
          a9.addEventListener("dragover", (ac) => {
            this.drag() > 0 && ac.preventDefault();
          }),
          a9.addEventListener("drop", (ac) => {
            (ac.preventDefault(), this.put(a8, this.drag()));
          }),
          this.cells.push(ab),
          a7.appendChild(a9));
      }
      (a7.appendChild(i(8, 118, "mr-c-green", "Hợp thành:", 100)),
        (this.res = { c: f("div", "tp-hres"), view: I("tp-kface"), id: 0 }),
        this.res.c.append(f("div", "tp-kframe"), this.res.view.root),
        h(this.res.c, 88, 140, 38, 38),
        a2(this.res.view.root, () => (this.res.id > 0 ? { id: this.res.id } : null)),
        a7.appendChild(this.res.c),
        (this.btn = s("secondButton", c.hop, () => this.doFuse())),
        (this.btn.dataset.ct = u.ghep),
        h(this.btn, 70, 196),
        a7.appendChild(this.btn));
    }
    ["drag"]() {
      return this.hooks.dragFrom ? this.hooks.dragFrom() : 0;
    }
    ["onCell"](a6) {
      if (this.bag[a6]) {
        ((this.bag[a6] = 0), this.render());
        return;
      }
      (this.hooks.notice && this.hooks.notice("Chọn một Thiên Phú thường trong túi để đặt vào ô"),
        this.hooks.pickBag && this.hooks.pickBag((a7) => this.put(a6, a7)));
    }
    ["put"](a6, a7) {
      let a8 = a7 > 0 && this.hooks.bagId ? this.hooks.bagId(a7) : 0;
      return !a8 || !N(a8)
        ? (this.hooks.notice && this.hooks.notice("Chỉ hợp được Thiên Phú thường (loại 1 đến 10)"),
          !1)
        : this.bag.includes(a7)
          ? !1
          : ((this.bag[a6] = a7), this.render(), !0);
    }
    ["ids"]() {
      return this.bag.map((a6, a7) => {
        let a8 = a6 && this.hooks.bagId ? this.hooks.bagId(a6) : 0;
        return (a8 || (this.bag[a7] = 0), a8);
      });
    }
    ["preview"]() {
      let a6 = this.ids();
      if (a6.some((a8) => !a8)) return 0;
      let a7 = a6.map(N);
      return a7.some((a8) => !a8 || a8.he !== a7[0].he || a8.loai !== a7[0].loai) ||
        a7[0].loai >= 10
        ? 0
        : q(
            a7[0].he,
            a7[0].loai + 1,
            a7.every((a8) => a8.perm),
          );
    }
    ["doFuse"]() {
      let a6 = this.ids();
      if (a6.some((a7) => !a7)) {
        this.hooks.notice &&
          this.hooks.notice("Cần đúng " + H + " Thiên Phú cùng hệ cùng loại để hợp");
        return;
      }
      if (!this.preview()) {
        this.hooks.notice &&
          this.hooks.notice(
            "Chỉ hợp được Thiên Phú thường cùng hệ cùng loại, chưa tới loại cao nhất",
          );
        return;
      }
      this.hooks.fuse && this.hooks.fuse(a6);
    }
    ["done"]() {
      (this.bag.fill(0), this.render());
    }
    ["render"]() {
      let a6 = this.ids();
      this.cells.forEach((a9, aa) => {
        a9.id = a6[aa];
        let ab = a6[aa] && this.hooks.itemDef ? this.hooks.itemDef(a6[aa]) : void 0;
        a0(a9.view, ab, ab ? { count: 1, quality: 1, bind: !1 } : null, { mark: !1 });
      });
      let a7 = this.preview();
      this.res.id = a7;
      let a8 = a7 && this.hooks.itemDef ? this.hooks.itemDef(a7) : void 0;
      a0(this.res.view, a8, a8 ? { count: 1, quality: 1, bind: !1 } : null, { mark: !1 });
    }
  },
  z = "res/ui/UIditu/tianfu/",
  V = [
    [186, 16],
    [256, 38],
    [298, 96],
    [298, 165],
    [256, 226],
    [186, 247],
    [116, 226],
    [74, 165],
    [74, 96],
    [116, 38],
  ],
  j = 2600,
  m = Object.freeze({
    tab: "Thiên phú",
    doan: "Đoán mệnh",
    nhan: "Nhận",
    moi: "Làm mới",
    kham: "Khảm Thiên phú",
    mo: "Chưa mở hệ Thiên Phú",
    moTip: "Dùng Ngưng Tụ Đơn (mua ở Thương Thành) để mở hệ thống Thiên Phú.",
    doanTip:
      "Mỗi ngày có 1 lượt đoán mệnh miễn phí (0 giờ làm mới, không cộng dồn). Hết lượt, mỗi lần đoán tốn 1 Nghịch Lân trong túi.",
    moiTip:
      "Mỗi ngày làm mới miễn phí 1 lần (0 giờ làm mới); hết lượt, mỗi lần làm mới tốn TPoint.",
    strongTip: "Mỗi viên Thiên Phú mạnh nhất khảm vào cộng thêm tầng võ công cho mọi võ công.",
  }),
  X = (a6) => (a6 && a6.moiFree <= 0 ? m.moi + "\x20" + a6.moiGia + " TPoint" : m.moi),
  Q = class {
    constructor(a6) {
      ((this.hooks = a6),
        (this.own = !!a6.own),
        (this.info = null),
        (this.spinning = !1),
        (this.rot = 0));
      let a7 = (this.root = f("div", "mr-page tp-page hidden"));
      a7.dataset.kind = this.own ? "own" : "look";
      let a8 = n(0, 0, 1, { file: z + "bg.swf" });
      (a8.classList.add("tp-bg"), a7.appendChild(a8), (this.spoon = f("div", "tp-spoon")));
      let a9 = n(0, -31, -114, { file: z + "shaozi.swf" });
      if (
        (a9.classList.add("tp-spoon-img"),
        this.spoon.appendChild(a9),
        a7.appendChild(this.spoon),
        (this.cells = V.map(([aa, ab], ac) => this.face(aa, ab, "tp-wcell", ac))),
        (this.pend = this.face(350, 230, "tp-pend", -1)),
        (this.lblDoan = i(300, 10, "mr-c-green tp-doan", "", 100)),
        (this.lblStrong = i(300, 30, "mr-c-green tp-strong hidden", "Mạnh nhất", 100)),
        a3(this.lblStrong, m.strongTip),
        (this.lblMoi = i(10, 275, "mr-c-green tp-moi", "", 66)),
        (this.title = i(140, 300, "mr-c-green tp-sx-title", "Thiên phú", 90)),
        (this.col = [10, 140, 270].map((aa) => {
          let ab = i(aa, 313, "mr-c-orange tp-col", "", 130);
          return ((ab.style.whiteSpace = "pre"), ab);
        })),
        a7.append(this.lblDoan, this.lblStrong, this.lblMoi, this.title, ...this.col),
        (this.btnMoi = s("smallButton", m.moi, () => a6.send && a6.send.refresh())),
        h(this.btnMoi, 76, 273),
        this.btnMoi.classList.add("tp-btn", "tp-btn-moi"),
        (this.btnMoi.dataset.ct = u.moi),
        a3(this.btnMoi, m.moiTip),
        (this.btnDoan = s("smallButton", m.doan, () => a6.send && a6.send.guess())),
        h(this.btnDoan, 320, 271),
        this.btnDoan.classList.add("tp-btn", "tp-btn-doan"),
        (this.btnDoan.dataset.ct = u.doan),
        a3(this.btnDoan, m.doanTip),
        (this.btnNhan = s("smallButton", m.nhan, () => a6.send && a6.send.claim())),
        h(this.btnNhan, 320, 271),
        this.btnNhan.classList.add("tp-btn", "tp-btn-nhan", "hidden"),
        (this.btnNhan.dataset.ct = u.nhan),
        (this.btnKham = s("smallButton", m.kham, () => a6.openKham && a6.openKham())),
        h(this.btnKham, 10, 8),
        this.btnKham.classList.add("tp-btn", "tp-btn-kham"),
        a7.append(this.btnMoi, this.btnDoan, this.btnNhan, this.btnKham),
        !this.own)
      ) {
        for (let aa of [this.btnMoi, this.btnDoan, this.btnNhan]) t(aa, !0);
        (t(this.lblMoi, !0), t(this.lblDoan, !0));
      }
      ((this.lock = o("backGroud", 44, 84, 316, 100)),
        this.lock.classList.add("tp-lock", "hidden"),
        (this.lock.dataset.ct = u.mo),
        this.lock.append(f("div", "tp-lock-t", m.mo), f("div", "tp-lock-d", m.moTip)),
        a7.appendChild(this.lock));
    }
    ["face"](a6, a7, a8, a9) {
      let aa = I("tp-face " + a8);
      return (
        h(aa.root, a6, a7),
        (aa.root.dataset.i = String(a9)),
        (aa.id = 0),
        a2(aa.root, () => (aa.id > 0 ? { id: aa.id } : null)),
        aa.root.addEventListener("click", () => {
          aa.id > 0 &&
            document.documentElement.classList.contains("mk-on") &&
            a1(aa.root, { id: aa.id });
        }),
        this.root.appendChild(aa.root),
        aa
      );
    }
    get ["visible"]() {
      return !this.root.classList.contains("hidden");
    }
    ["setInfo"](a6) {
      ((this.info = a6), this.render());
    }
    ["spin"](a6, a7) {
      ((this.spinning = !0),
        (this.rot = this.rot - (this.rot % 360) + 1440 + a6 * 36),
        (this.spoon.style.transition = "transform " + j + "ms cubic-bezier(.45,0,.2,1)"),
        (this.spoon.style.transform = "rotate(" + this.rot + "deg)"),
        this.render(),
        setTimeout(() => {
          ((this.spinning = !1), this.render(), a7 && a7());
        }, j + 100));
    }
    ["park"](a6) {
      ((this.rot = a6 * 36),
        (this.spoon.style.transition = "none"),
        (this.spoon.style.transform = "rotate(" + this.rot + "deg)"));
    }
    ["paint"](a6, a7, a8) {
      a6.id = a7;
      let a9 = a7 > 0 && this.hooks.itemDef ? this.hooks.itemDef(a7) : void 0;
      a0(a6, a9, a9 ? { count: 1, quality: a8 ? 4 : 1, bind: !1 } : null, { mark: !1 });
    }
    ["render"]() {
      let a6 = this.info,
        a7 = !!a6 && (a6.flags & O) !== 0;
      (t(this.lock, a7 || !a6), this.root.classList.toggle("tp-closed", !a7));
      let a8 = a7 && a6 ? a6.vong : [];
      this.cells.forEach((aa, ab) =>
        this.paint(aa, a8[ab] ? a8[ab].id : 0, a8[ab] ? a8[ab].hot : !1),
      );
      let a9 = !!a6 && (a6.flags & $) !== 0 && a6.cho > 0 && !this.spinning;
      if ((this.paint(this.pend, a9 ? a6.cho : 0, !1), this.own)) {
        ((this.lblDoan.textContent = a6 ? "Lượt đoán mệnh: " + a6.doanFree : ""),
          (this.lblMoi.textContent = a6 ? "Miễn phí: " + a6.moiFree : ""),
          (this.btnMoi.textContent = X(a6)));
        let aa = this.spinning || !a7;
        ((this.btnMoi.disabled = aa),
          (this.btnDoan.disabled = aa),
          (this.btnNhan.disabled = this.spinning),
          t(this.btnNhan, !a9),
          t(this.btnDoan, a9),
          (this.btnKham.disabled = !a7));
      }
      if (a6) {
        let ab = y,
          ac = (ad) => (ad > 0 ? " (+" + ad + "%)" : "");
        ((this.col[0].textContent =
          "Sinh lực: " +
          ab(a6.hp) +
          "\nNội lực: " +
          ab(a6.mp) +
          ac(a6.pctMp) +
          "\nThể lực: " +
          ab(a6.pp) +
          ac(a6.pctPp)),
          (this.col[1].textContent =
            "Công: " +
            ab(a6.atk) +
            "\nBạo kích: " +
            ab(a6.crit) +
            "\nTầng võ công: +" +
            ab(a6.tang)),
          (this.col[2].textContent = "Phòng thủ: " + ab(a6.def) + "\nNé tránh: " + ab(a6.dodge)),
          (this.lblStrong.textContent = "Mạnh nhất: " + a6.strong),
          t(this.lblStrong, a6.strong <= 0));
      } else
        this.col.forEach((ad) => {
          ad.textContent = "";
        });
    }
  };
export {
  J as a,
  Z as b,
  tt as c,
  it as d,
  O as e,
  $ as f,
  E as g,
  b as h,
  st as i,
  ot as j,
  c as k,
  K as l,
  R as m,
  m as n,
  X as o,
  Q as p,
};
