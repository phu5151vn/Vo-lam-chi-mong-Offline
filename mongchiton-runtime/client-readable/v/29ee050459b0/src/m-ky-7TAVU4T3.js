import { f } from "./chunk-6W54ZZM5.js";
import { A as h, D as i, G as j, H as k, r as m, s as n } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { t as o, v as q } from "./chunk-DTFFEOFS.js";
import "./chunk-PV2JRICR.js";
import "./chunk-DJ2JPWI3.js";
import "./chunk-UHNAHVYH.js";
import "./chunk-KWP3NJEU.js";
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
function C(x) {
  x.addStyle("css/m/tuong-ky.css");
  let y = h({ tieuDe: o.title, x: 330, y: 60, w: 620, h: 600, tieuDeW: 250, ten: "mtk" }),
    z = n(m("div", "mk-abs mtk-dau"), { x: 352, y: 112, w: 576, h: 30 }),
    A = n(m("div", "mk-abs mtk-info"), { x: 352, y: 456, w: 576, h: 80 });
  (y.el.append(z, A), i({ x: 352, y: 148, w: 576, h: 300, vao: y.el }));
  let B = null,
    D = null,
    E = j({
      chu: "",
      kieu: "vang",
      x: 400,
      y: 546,
      w: 480,
      h: 65,
      vao: y.el,
      onBam: () => {
        if (D && B) {
          let { go: H } = B,
            I = D.sceneId;
          (y.an(), (B = null), H(I));
        }
      },
    });
  (k(y, [E]), E.classList.add("hidden"));
  let F = f({
      x: 360,
      y: 156,
      w: 560,
      h: 284,
      dongCao: 66,
      khe: 6,
      ds: [],
      vao: y.el,
      veDong(H, I, J) {
        (J.classList.add("mtk-dong"),
          J.append(m("div", "mtk-ten", H.name), m("div", "mtk-phu", H.sub)));
      },
      onChon(H) {
        ((D = H), (A.textContent = H.des || H.sub), E.datChu(H.go), E.classList.remove("hidden"));
      },
    }),
    G = () => {
      ((B = null), (D = null));
    };
  (y.nutDong.addEventListener("click", G),
    x.bus.on("tyvo:ky-open", (H) => {
      ((B = H), (D = null));
      let I = q(H.menu);
      ((z.textContent = I.cur ? o.here + "\x20" + I.cur : ""),
        (A.textContent =
          x.game.congTac && x.game.congTac.tat("tyvo.chonky")
            ? o.locked
            : I.rows.length
              ? o.pick
              : o.empty),
        E.classList.add("hidden"),
        y.hien(),
        F.datDs(I.rows),
        F.datChon(-1));
    }),
    x.bus.on("tyvo:ky-close", () => {
      (y.mo && y.an(), G());
    }));
}
export { C as dung };
