import { b as c, d, e, f, i as g } from "./chunk-WS2AYYTH.js";
import { f as i } from "./chunk-6W54ZZM5.js";
import { A as j, D as l, G as n, r as o, s as q } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { b as r } from "./chunk-PKALHBRW.js";
import "./chunk-L5SNZHSO.js";
import { b as s, d as t } from "./chunk-IWQNA37Y.js";
import "./chunk-4R5XLBLK.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import "./chunk-KLCTYK7L.js";
import "./chunk-LWTARIF6.js";
import "./chunk-JL7FCIEX.js";
import "./chunk-6S6PL2M7.js";
import { O as v, u as w } from "./chunk-XED3VBF3.js";
import "./chunk-OHRQIGPL.js";
import "./chunk-R5MHLD4X.js";
import "./chunk-QFW2SN56.js";
import "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-ZLX4FFQG.js";
import "./chunk-26ITAE6M.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import { A as x } from "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
var T = ["Kênh ", " vắng người: vào nhanh, ít giật. Kênh xếp càng về cuối càng đông."];
function V(y, z) {
  let F = y.closest(".lg-screen") || y;
  F.insertBefore(z, [...F.children].find((I) => I.classList.contains("lg-alerts")) || null);
}
var p = class {
  constructor(z, F, J, Q = {}) {
    let R = Q.phoneOK !== !1,
      W = typeof Q.onBlocked == "function" ? Q.onBlocked : () => {};
    ((this.nen = o("div", "mk-dn-nen")),
      V(z, this.nen),
      (this.screen = z.closest(".lg-screen")),
      this.screen?.classList.add("mk-dn-co-kenh"),
      (this.w = j({
        tieuDe: "Mời chọn kênh",
        x: 230,
        y: 78,
        w: 820,
        h: 560,
        tieuDeW: 327,
        onDong: () => this.back && this.back(),
      })),
      (this.w.el.style.zIndex = "0"),
      this.w.el.classList.remove("hidden"),
      (this.w.nutDong.hidden = !0),
      V(z, this.w.el),
      (this.node = this.w.el));
    let X = q(o("img", "mk-dn-tuoi"), { x: 20, y: 16, w: 230, h: 55 });
    if (((X.src = v.age.set[0][0]), (X.alt = v.age.alt), this.w.el.append(X), Q.tenMay)) {
      let a3 = q(o("div", "mkm-dau", Q.tenMay), { x: 264, y: 130, w: 600, h: 34 });
      (Q.taiKhoan && a3.append(o("small", "", "·\x20" + Q.taiKhoan)), this.w.el.append(a3));
    }
    ((this.lien = o("button", "mkm-lien hidden", "Đổi máy chủ")),
      (this.lien.type = "button"),
      q(this.lien, { x: 880, y: 130, w: 136, h: 34 }),
      this.lien.addEventListener("click", () => this.back && this.back()),
      this.w.el.append(this.lien),
      l({ x: 254, y: 174, w: 772, h: 320, vao: this.w.el }),
      (this.cells = []),
      (this.selected = null));
    let Y = [];
    for (let a4 = 0; a4 < F.length; a4 += 2) Y.push(F.slice(a4, a4 + 2));
    let a0 = Q.vuaChoi > 0 ? Q.vuaChoi : -1,
      a1 = (a5) => (a5.channel !== void 0 ? a5.channel : a5.id);
    this.list = i({
      x: 266,
      y: 186,
      w: 755,
      h: 296,
      dongCao: 90,
      khe: 10,
      kieu: "tron",
      ds: Y,
      vao: this.w.el,
      veDong: (a5, a6, a7) => {
        a5.forEach((a8, a9) => {
          let aa = s(a8),
            ab = w[a8.status] || w[1],
            ac = t(a8, R),
            ad = a1(a8) === a0,
            ae = [];
          (ad && ae.push({ chu: "Vừa chơi", lop: "vua" }),
            a8.mobile && ae.push({ chu: "Điện thoại", lop: "dt" }));
          let af = aa ? 4 : Math.min(4, Math.max(1, a8.status | 0)),
            ag = d({
              x: a9 * 370,
              y: 0,
              w: 356,
              h: 90,
              ten: a8.name,
              lop: c[af],
              tt: aa ? w[4].text : ab.text,
              nhan: ae,
              tat: aa || ac,
            });
          (ag.classList.add("mk-kenh"), ac && ag.classList.add("is-chi-dt"), e(ag, f(af)));
          let ah = { row: a8, cell: ag, full: aa, blocked: ac, laVua: ad };
          (ag.addEventListener("click", () => {
            ac ? W(a8) : aa || (this.select(ah), J(a8));
          }),
            this.cells.push(ah),
            a7.append(ag));
        });
      },
    });
    let a2 = (a5) => !a5.full && !a5.blocked;
    (this.cells.length > 0 &&
      this.select(
        this.cells.find((a5) => a5.laVua && a2(a5)) ||
          this.cells.find(a2) ||
          this.cells.find((a5) => !a5.blocked) ||
          this.cells[0],
      ),
      this.w.el.append(g({ x: 264, y: 504 }, T[0], T[1])),
      (this.ok = n({
        chu: "Xuất Chiến Giang Hồ",
        kieu: "vang",
        x: 490,
        y: 548,
        w: 300,
        h: 65,
        vao: this.w.el,
        onBam: () => {
          this.selected && this.selected.blocked
            ? W(this.selected.row)
            : this.selected && !this.selected.full && J(this.selected.row);
        },
      })));
  }
  ["select"](y) {
    (this.selected && this.selected.cell.classList.remove("is-chon"),
      (this.selected = y),
      y.cell.classList.add("is-chon"));
  }
  ["setBack"](y) {
    ((this.back = y), this.lien.classList.remove("hidden"));
  }
  ["destroy"]() {
    (this.screen?.classList.remove("mk-dn-co-kenh"), this.nen.remove(), this.w.huy());
  }
};
function G(y) {
  return new Promise((z) => {
    let F = document.createElement("link");
    ((F.rel = "stylesheet"),
      (F.href = x(y)),
      (F.onload = F.onerror = () => z()),
      document.head.appendChild(F));
  });
}
async function Z() {
  (await Promise.all([G("css/m/dang-nhap.css"), G("css/m/the-may.css")]), r("ChannelPanel", p));
}
export { T as GOI_Y_KENH, p as MChannelPanel, Z as dung };
