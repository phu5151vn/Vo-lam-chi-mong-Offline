import "./chunk-6W54ZZM5.js";
import { $ as e, R as h, T as i, Z as j, _ as m, r as n, v as o } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { a as q, d as t, f as u } from "./chunk-P25YD67K.js";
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
function E(x) {
  x.addStyle("css/m/cong-bo.css");
  let y = null,
    z = null,
    A = 0,
    B = 0,
    D = (H, I) =>
      i(H, (J) =>
        h({
          neo: H,
          xuyen: J,
          w: 380,
          dong: [
            { chu: I.ten, mau: "var(--mk-vang)" },
            ...I.dong.map((K) => ({ kieu: "mo-ta", chu: K })),
          ],
        }),
      );
  function F() {
    let H = j({
        tieuDe: q,
        ten: "mcb",
        the: [],
        onChon: (K) => {
          ((A = K), (B = 0), G());
        },
      }),
      I = e("mk-kd-hang mcb-day-nhom", "", H.than),
      J = m({ vao: H.than, ten: "mcb-cuon" });
    return (
      J.noi.classList.add("cbtl-noi"),
      (J.noi.textContent = t),
      { w: H, nhom: I, cuon: J, soThe: 0 }
    );
  }
  function G() {
    if (!y || !z) return;
    (y.soThe !== z.the.length &&
      (z.the.forEach((I, J) => (J < y.soThe ? y.w.the.datChu(J, I.ten) : y.w.the.them(I.ten))),
      (y.soThe = z.the.length)),
      y.w.the.datChon(A));
    let H = z.the[A];
    (y.nhom.replaceChildren(
      ...(H.nhom.length > 1 ? H.nhom : []).map((I, J) => {
        let K = o(n("button", "mk-kd-bang mcb-nhom" + (J === B ? " is-chon" : "")));
        return (
          (K.type = "button"),
          K.append(n("span", "", I.ten)),
          K.addEventListener("click", () => {
            B !== J && ((B = J), G());
          }),
          K
        );
      }),
    ),
      y.nhom.classList.toggle("hidden", H.nhom.length <= 1),
      u(y.cuon.noi, H, H.nhom[B] || H.nhom[0], D),
      y.cuon.capNhat());
  }
  (x.bus.on("congbo:mo", (H) => {
    let I = x.game;
    (!z && I && I.congbo && I.congbo.nd && (z = I.congbo.nd),
      (y = y || F()),
      y.w.hien(),
      G(),
      H && (H.done = !0));
  }),
    x.bus.on("congbo:tat", () => y && y.w.dong()),
    x.bus.on("congbo:nd", (H) => {
      ((z = H), (A = Math.min(A, H.the.length - 1)), (B = 0), y && y.w.mo && G());
    }));
}
export { E as dung };
