import { c as e } from "./chunk-6W54ZZM5.js";
import { A as h, C as j, G as m, N as n, r as o, s as r } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { a as s, b as t } from "./chunk-PZPPDXP5.js";
import { a as u } from "./chunk-NR7G7JTR.js";
import { m as z } from "./chunk-PI46AC43.js";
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
var D = { x: 89, y: 43, w: 1102, h: 646, tieuDeW: 385 },
  I = { x: 109, y: 184, w: 720, h: 440 },
  T = { x: 845, y: 124, w: 326, h: 500 },
  S = 350,
  L = [80, 136, 136, 136];
function q(A) {
  A.addStyle("css/m/van-bao.css");
  let B = A.game && A.game.vanbaocac;
  B && (B.mDung = (C) => new v(C));
}
var v = class {
  constructor(A) {
    ((this.model = A),
      (this.tab = 0),
      (this.cs = h({ ...D, tieuDe: s.title, ten: "mvbc", onDong: () => A.closed() })),
      this.cs.el.classList.add("mvbc"),
      (this.the = j({
        ds: ["Thưởng ×10", "Thưởng ×5", "Thưởng ×2.5", "Thưởng ×2"],
        x: 109,
        y: 124,
        chon: 0,
        vao: this.cs.el,
        onChon: (E) => {
          ((this.tab = E), this.render());
        },
      })),
      (this.noi = r(o("div", "mk-abs mvbc-noi"), I)));
    let B = r(o("div", "mk-abs mvbc-phai"), T),
      C = (E, F, G, H) => r(o("div", "mk-abs " + E, F), { x: 16, y: G, w: T.w - 32, h: H });
    ((this.timer = C("mvbc-timer", "", 48, 40)),
      (this.sum = C("mvbc-sum", "", 100, 34)),
      (this.count = C("mvbc-count", "", 296, 34)),
      B.append(
        C("mvbc-next", s.next, 10, 34),
        this.timer,
        this.sum,
        C("mvbc-note", s.note, 140, 140),
        this.count,
      ),
      (this.ok = m({
        chu: s.ok,
        kieu: "vang",
        x: 23,
        y: 340,
        w: 280,
        vao: B,
        onBam: () => A.send(),
      })),
      m({ chu: s.buy, kieu: "to", x: 23, y: 418, w: 280, vao: B, onBam: () => A.buy() }),
      this.cs.them(this.noi, B));
  }
  get ["visible"]() {
    return this.cs.mo;
  }
  ["open"]() {
    (this.cs.hien(), this.model.open());
  }
  ["close"]() {
    this.cs.an();
  }
  ["render"]() {
    let { info: A, draft: B } = this.model;
    (this.the.datChon(this.tab), (this.noi.textContent = ""));
    let C = A.groups[this.tab];
    if (!C) return;
    let E = L[this.tab] || 136;
    (C.cells.forEach((F, G) => {
      let H = r(o("div", "mk-abs mvbc-o"), {
          x: (G % 2) * (S + 12),
          y: Math.floor(G / 2) * (E + 8),
          w: S,
          h: E,
        }),
        J = F.gems.length === 1;
      (F.gems.forEach((K, M) => {
        let N = e({ x: 10 + M * 66, y: 10, nhan: "", vao: H });
        (N.el.classList.add("mvbc-gem"),
          (N.el.dataset.id = String(K)),
          z(
            N.el,
            () => ({ id: K, count: 1 }),
            () => this.model.items(),
          ));
      }),
        n({
          x: J ? 90 : 10,
          y: J ? 20 : 84,
          w: 80,
          min: 0,
          max: 999,
          giaTri: B[this.tab][G] || 0,
          vao: H,
          onDoi: (K) => this.model.set(this.tab, G, K),
        }).el.classList.add("mvbc-so"),
        F.mine > 0 &&
          H.append(
            r(o("div", "mk-abs mvbc-mine", s.mineShort(F.mine)), {
              x: J ? 278 : 200,
              y: J ? 28 : 92,
              w: 70,
            }),
          ),
        this.noi.append(H));
    }),
      this.refreshIcons(),
      this.tick());
  }
  ["refreshIcons"]() {
    let A = this.model.items();
    for (let B of this.noi.querySelectorAll(".mvbc-gem:not(.has-icon)")) {
      let C = A && A.def(Number(B.dataset.id)),
        E = B.querySelector(".mk-o-hinh");
      C &&
        C.icon > 0 &&
        E &&
        ((E.style.backgroundImage = 'url("' + u(C.icon) + "\x22)"), B.classList.add("has-icon"));
    }
  }
  ["tick"]() {
    let A = this.model;
    ((this.timer.textContent = t(A.left())),
      (this.sum.textContent = "Đã chọn: " + A.total() + " lệnh"),
      (this.count.textContent = s.token + "\x20" + A.tokens()),
      this.ok.datTat(!A.canSend()));
  }
};
export { q as dung };
