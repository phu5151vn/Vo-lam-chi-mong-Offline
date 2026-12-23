import { f as e } from "./chunk-6W54ZZM5.js";
import { A as i, D as j, E as n, G as o, r as q, s as r } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { a as t, b as z, c as A, d as B, e as E, f as F, g } from "./chunk-Q2BG4H2M.js";
import "./chunk-WK56O7VB.js";
import "./chunk-ORHIC2PH.js";
import { Za as G } from "./chunk-3TNL7DKS.js";
import "./chunk-OONJQ7AF.js";
import "./chunk-XMENDNK5.js";
import "./chunk-Q5AQQHQ5.js";
import "./chunk-6FNWBOG3.js";
import "./chunk-U2XBSUAT.js";
import "./chunk-NYNBJRZB.js";
import "./chunk-VJNV44KA.js";
import "./chunk-ASOPM3FN.js";
import "./chunk-QMGGJAR7.js";
import "./chunk-NR7G7JTR.js";
import "./chunk-TALRHGFH.js";
import "./chunk-ZSJPWQZ5.js";
import "./chunk-4R5XLBLK.js";
import "./chunk-6KYLOUH7.js";
import "./chunk-UHNAHVYH.js";
import "./chunk-KWP3NJEU.js";
import "./chunk-PI46AC43.js";
import "./chunk-77CHULEZ.js";
import "./chunk-NOBUJN2N.js";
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
import "./chunk-5LYL4IQS.js";
import "./chunk-WOT6VMZA.js";
var h = 110,
  m = 33,
  v = class {
    constructor(H, I) {
      ((this.deps = I), (this.state = null), (this.sel = 0), (this.tickTimer = 0));
      let J = i({
        tieuDe: "Hiệu ứng bay",
        x: h,
        y: m,
        w: 1070,
        h: 678,
        tieuDeW: 385,
        ten: "mtc-frame mao-frame mhu-frame",
        onDong: () => this.stop(),
      });
      this.win = J;
      let K = J.el;
      (J.cs.insertBefore(
        r(q("div", "mao-nen"), { x: 12, y: 30, w: 1046, h: 636 }),
        J.cs.querySelector(".mk-cs-hoa, .mk-cs-tieu-de"),
      ),
        j({ x: h + 25, y: m + 40, w: 330, h: 610, vao: K }),
        (this.ds = e({
          x: h + 29,
          y: m + 46,
          w: 322,
          h: 598,
          dongCao: 92,
          khe: 8,
          kieu: "ds",
          vao: K,
          veDong: (M, O, P) => this.veDong(M, P),
          onChon: (M) => {
            ((this.sel = M.id), this.veXem());
          },
        })),
        (this.xem = n({ x: h + 370, y: m + 40, w: 675, h: 400, kieu: "toi", vao: K })),
        this.xem.classList.add("mao-xem"),
        (this.nut = o({
          chu: "",
          kieu: "to",
          x: h + 547,
          y: m + 462,
          w: 320,
          h: 65,
          khe: { x: 15 },
          vao: K,
          onBam: () => this.bam(),
        })),
        this.nut.classList.add("mao-nut"),
        K.append(
          r(
            q(
              "div",
              "mao-nhac",
              "Người khác thấy đúng hiệu ứng bạn chọn. Chỉ là hình, không cộng chỉ số.",
            ),
            { x: h + 370, y: m + 548, w: 675 },
          ),
        ),
        (this.tom = r(q("div", "mk-dien mao-o-tom"), { x: h + 370, y: m + 592, w: 675, h: 42 })),
        K.append(this.tom),
        (this.rong = r(q("div", "mao-rong hidden", B), { x: h + 390, y: m + 200, w: 640 })),
        K.append(this.rong));
    }
    get ["visible"]() {
      return this.win.mo;
    }
    ["setState"](H) {
      ((this.state = H), this.visible && this.render(!0));
    }
    ["open"]() {
      let H = this.visible;
      (this.win.hien(),
        (this.sel = 0),
        this.render(H),
        H || (this.tickTimer = window.setInterval(() => this.render(!0), E)));
    }
    ["close"]() {
      this.win.dong();
    }
    ["stop"]() {
      (clearInterval(this.tickTimer),
        (this.tickTimer = 0),
        this.ds.datDs([], !1),
        (this.xem.textContent = ""));
    }
    ["cur"]() {
      return (this.state && this.state.list.find((H) => H.id === this.sel)) || null;
    }
    ["render"](H) {
      let I = this.state,
        J = I ? I.list : [];
      (this.cur() || (this.sel = J.some((K) => K.id === I.hien) ? I.hien : J[0] ? J[0].id : 0),
        this.ds.datDs(J, H),
        this.tom.replaceChildren(
          q("span", "mao-nhan", "Đang hiện:"),
          q("span", "mao-ten-tom", F(I)),
        ),
        this.veXem());
    }
    ["veDong"](H, I) {
      (I.classList.add("mao-dong"), (I.dataset.id = String(H.id)));
      let J = r(q("div", "mhu-o"), { x: 3, y: 8, w: 76, h: 76 });
      J.append(g(H, this.deps.iconOf));
      let K = q("div", "mao-ten", H.name);
      K.style.color = z;
      let M = q("div", "mao-han", G(H.end));
      M.style.color = A;
      let O = q("div", "mao-the");
      (H.id === this.state.hien && O.append(q("span", "", "Đang hiện")), I.append(J, K, M, O));
    }
    ["veXem"]() {
      let H = this.cur();
      if (
        (this.rong.classList.toggle("hidden", !!H),
        this.nut.classList.toggle("hidden", !H),
        (this.xem.textContent = ""),
        this.ds.datChon(this.state ? this.state.list.findIndex((P) => P.id === this.sel) : -1),
        !H)
      )
        return;
      let I = H.id === this.state.hien,
        J = r(q("div", "mao-ten-to", H.name), { x: 0, y: 12, w: 675 });
      J.style.color = z;
      let K = r(q("div", "mhu-o"), { x: 200, y: 60, w: 276, h: 276 });
      K.append(g(H, this.deps.iconOf));
      let M = r(q("div", "mao-han mao-han-to", G(H.end)), { x: 0, y: 356, w: 675 });
      M.style.color = A;
      let O = q("div", "mao-dau-khoac");
      (I && O.append(q("span", "", "Đang hiện")),
        this.xem.append(J, K, M, O),
        this.nut.datChu(I ? "Ẩn hiệu ứng" : "Hiện hiệu ứng"),
        this.nut.classList.toggle("mk-nut--to", !I),
        this.nut.classList.toggle("mk-nut--vang", I));
    }
    ["bam"]() {
      let H = this.cur();
      H && this.deps.send(H.id === this.state.hien ? t : H.id);
    }
  };
function N(H) {
  (H.addStyle("css/m/thu-cuoi.css"), H.bus.emit("hieuung:m-lop", v));
}
export { N as dung };
