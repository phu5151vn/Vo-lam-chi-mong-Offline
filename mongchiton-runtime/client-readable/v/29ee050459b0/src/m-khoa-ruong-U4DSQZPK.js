import "./chunk-6W54ZZM5.js";
import {
  A as c,
  C as d,
  D as e,
  G as f,
  M as g,
  W as h,
  r as i,
  s as j,
} from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import {
  a as l,
  c as o,
  e as p,
  f as r,
  g as t,
  n as u,
  p as v,
  q as w,
  r as x,
} from "./chunk-UTK6TYY6.js";
import "./chunk-ZO6KR5WR.js";
import "./chunk-DJ2JPWI3.js";
import { a as y } from "./chunk-IERPFVGK.js";
import "./chunk-Q5AQQHQ5.js";
import "./chunk-TALRHGFH.js";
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
import "./chunk-WOT6VMZA.js";
var m = {
  theKhoa: "Khóa/ Mở khóa rương",
  moKhoa: "Mở khóa rương",
  hoiKhoa: "Xác nhận khóa rương?",
  hoiDoi: "Xác nhận đổi mật mã khóa rương?",
  huyKhoa: "Hủy khóa rương",
  nhapHienTai: "Nhập mã rương hiện tại để xác nhận.",
  hoiHuy: "Xác nhận hủy khóa rương?",
  huyMa: "Hủy mật mã",
  doiMa: "Đổi mật mã",
};
function $(z) {
  let { bus: I, socket: J } = z;
  z.addStyle("css/m/hanh-ly.css");
  let Q = { has: !1, unlocked: !1 },
    U = "dat",
    V = null,
    a0 = null,
    a1 = null,
    a2 = null,
    a3 = (ae, af) => J.send(ae, af),
    a4 = (ae) => h({ tieuDe: y["提示"], chu: ae, huy: null });
  function a5() {
    ((V = c({
      tieuDe: y["宝箱锁"],
      x: 340,
      y: 168,
      w: 600,
      h: 334,
      tieuDeW: 327,
      ten: "mhl-khoa",
      onDong: () => aa(),
    })),
      (a1 = i("div", "mk-abs")),
      V.them(a1),
      (a0 = d({
        ds: [m.theKhoa, y["设置和更改密码"]],
        x: 419.5,
        y: 201,
        buoc: 221,
        kieu: "ngang",
        vao: V.el,
        onChon: (ae) => {
          ((U = ae === 0 ? "mo" : "doi"), a9());
        },
      })),
      a0.nodes.forEach((ae) => (ae.style.width = "220px")),
      V.hien());
  }
  function a6(ae, af, ag) {
    a1.append(j(i("div", "mhl-nhan", ae), { x: 445.5, y: af + 1.5, w: 130, h: 27 }));
    let ah = g({ x: 585.5, y: af, w: 209, h: 30, toiDa: 32, khe: { y: 5 }, onXong: ag, vao: a1 });
    ah.input.addEventListener("keydown", (aj) => aj.stopPropagation());
    let ai = l(ah.input);
    return (ai !== ah.input && ah.el.append(ai), ah.input);
  }
  function a7(ae, af, ag, ah = 33) {
    let ai = j(i("div", "mhl-chu " + af, ae), { x: 380, y: ag, w: 520, h: ah });
    return (a1.append(ai), ai);
  }
  function a8(ae) {
    let af = ae.length === 3 ? [385, 565, 745] : [475, 655];
    a2 = ae.map(([ag, ah], ai) =>
      f({
        kieu: ai === ae.length - 1 ? "nho" : "nho-vang",
        chu: ag,
        x: af[ai],
        y: 422,
        w: 150,
        h: 40,
        khe: { x: 30 },
        vao: a1,
        onBam: ah,
      }),
    );
  }
  function a9() {
    (V || a5(), (a1.textContent = ""), (a2 = null));
    let ae = Q.has;
    (a0.nodes.forEach((ag) => ag.classList.toggle("hidden", !ae)),
      ae && (a0.datChon(U === "mo" ? 0 : 1), e({ x: 360, y: 249, w: 560, h: 233, vao: a1 })));
    let af = j(i("div", "mhl-ke is-sang"), { x: 370, y: 401.5, w: 540, h: 1 });
    if ((a1.append(af), U === "dat")) {
      a7(y["请您填上正确密码设置宝箱锁。"], "mhl-chu-vang mhl-chu-to", 269);
      let ag = a6(y["请输入密码："], 312, () => ai()),
        ah = a6(y["请再次输入密码："], 352, () => ai()),
        ai = () => {
          let aj = v(ag.value, ah.value);
          aj ? a4(aj) : a3(o.Set, (ak) => ak.str(ag.value).str(ah.value));
        };
      a8([
        [y["确定"], ai],
        [y["取消"], () => ab()],
      ]);
    } else {
      if (U === "mo" && !Q.unlocked) {
        (a7(m.moKhoa, "mhl-chu-cam mhl-chu-to", 256),
          a7(
            y["为了保证您的账号安全，请先输入您的密码用以解锁您的宝箱锁。"],
            "mhl-chu-vang",
            292,
            46,
          ));
        let aj = a6(y["请输入密码："], 342, () => ak()),
          ak = () => {
            let al = w(aj.value);
            al ? a4(al) : a3(o.Open, (am) => am.str(aj.value));
          };
        a8([
          [y["破锁"], () => a3(o.Forget, (al) => al.u8(p))],
          [y["确定"], ak],
          [y["取消"], () => ab()],
        ]);
      } else {
        if (U === "mo")
          (a7(m.hoiKhoa, "mhl-chu-vang mhl-chu-to", 309),
            a8([
              [y["确定"], () => a3(o.Lock)],
              [y["取消"], () => ab()],
            ]));
        else {
          if (U === "doi") {
            a7(m.doiMa, "mhl-chu-cam mhl-chu-to", 256);
            let al = a6(y["老密码："], 294, () => ao()),
              am = a6(y["更改密码："], 329, () => ao()),
              an = a6(y["确认密码："], 364, () => ao()),
              ao = () => {
                let ap = x(al.value, am.value, an.value);
                if (ap) {
                  a4(ap);
                  return;
                }
                let aq = [al.value, am.value, an.value];
                h({ tieuDe: y["宝箱锁"], chu: am.value === "" ? m.hoiHuy : m.hoiDoi }).then(
                  (ar) => {
                    ar && a3(o.Change, (as) => as.str(aq[0]).str(aq[1]).str(aq[2]));
                  },
                );
              };
            a8([
              [
                m.huyMa,
                () => {
                  ((U = "huy"), a9());
                },
              ],
              [y["确定"], ao],
              [y["取消"], () => ab()],
            ]);
          } else {
            (a7(m.huyKhoa, "mhl-chu-cam mhl-chu-to", 256),
              a7(m.nhapHienTai, "mhl-chu-vang mhl-chu-to", 299));
            let ap = a6(y["老密码："], 342, () => aq()),
              aq = () => {
                let ar = x(ap.value, "", "");
                if (ar) {
                  a4(ar);
                  return;
                }
                let as = ap.value;
                h({ tieuDe: y["宝箱锁"], chu: m.hoiHuy }).then((at) => {
                  at && a3(o.Change, (au) => au.str(as).str("").str(""));
                });
              };
            a8([
              [y["确定"], aq],
              [
                y["取消"],
                () => {
                  ((U = "doi"), a9());
                },
              ],
            ]);
          }
        }
      }
    }
    V.hien();
  }
  function aa() {
    a1 && a1.querySelectorAll("input").forEach((ae) => (ae.value = ""));
  }
  function ab() {
    (aa(), V && V.an());
  }
  function ac(ae) {
    z.game && z.game.self && ((U = Q.has ? ae || "mo" : "dat"), a9());
  }
  (I.on("bagpass:state", (ae) => {
    ((Q.has = !!(ae && ae.has)),
      (Q.unlocked = !!(ae && ae.unlocked)),
      V &&
        V.mo &&
        (!Q.has && U !== "dat" ? (U = "dat") : Q.has && U === "dat" && (U = "mo"), a9()));
  }),
    I.on("bagpass:m", (ae) => {
      let af = ae && ae.what;
      if (af === "mo") {
        if (Q.has && Q.unlocked) {
          a3(o.Lock);
          return;
        }
        ac("mo");
      } else
        af === "safe"
          ? ac(ae.arg === 1 ? "dat" : "mo")
          : af === "update"
            ? ac("doi")
            : af === "close"
              ? ab()
              : af === "forget" && ad(Number(ae.arg));
    }),
    I.on("self:info", () => ab()));
  function ad(ae) {
    if (ae < 0) {
      h({
        tieuDe: y["提示"],
        chu: y["确定破除安全锁，会在三天之后对安全锁进行重置。"],
        dongY: y["请求破锁"],
        huy: y["取消返回"],
      }).then((af) => af && a3(o.Forget, (ag) => ag.u8(r)));
      return;
    }
    h({
      tieuDe: y["提示"],
      chu: y["破锁所需剩余时间："] + u(ae),
      dongY: y["取消破锁"],
      huy: y["继续破锁"],
    }).then((af) => af && a3(o.Forget, (ag) => ag.u8(t)));
  }
}
export { $ as dung };
