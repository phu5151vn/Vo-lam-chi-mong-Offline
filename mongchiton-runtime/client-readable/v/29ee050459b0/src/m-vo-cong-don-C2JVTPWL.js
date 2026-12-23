import { c as d } from "./chunk-JXYCFMD2.js";
import { c as e } from "./chunk-6W54ZZM5.js";
import {
  A as f,
  E as g,
  G as h,
  R as i,
  T as l,
  r as n,
  s as o,
  t as p,
  u as r,
  v as s,
  w as t,
} from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { a as u, e as v } from "./chunk-V5HPWMRW.js";
import "./chunk-PZ2RIQ5K.js";
import "./chunk-SQGTAHHV.js";
import "./chunk-PI46AC43.js";
import "./chunk-77CHULEZ.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import "./chunk-QFW2SN56.js";
import "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import { x as w } from "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
var W = w("/res/data/ico_jpg/icon_"),
  F = ["mvcd-cam", "mvcd-xanh", "mvcd-do"],
  U = 5,
  q = 25,
  a = -230;
function z(C) {
  return [...C.matchAll(/<font color='\$(\d)'>([^<]*)/g)].map((D) => ({
    mau: F[Number(D[1])] || "",
    chu: u(D[2]),
  }));
}
function V(C) {
  (C.addStyle("css/m/vo-cong.css"),
    C.addStyle("css/m/vo-cong-don.css"),
    C.bus.emit("gift:m-pill", { panel: (D) => J(D) }));
}
function J(K) {
  let P = [],
    Q = null,
    R = !1,
    X = null,
    Y = (a4, a5, a6, a7, a8, a9, aa) => {
      let ab = o(n("div", "mvc-t " + (a6 || ""), a5), { x: a7, y: a8, w: a9, h: aa });
      return (a4.append(ab), ab);
    },
    Z = (a4, a5, a6) => i({ neo: a5, dong: [{ chu: a4.name, mau: "var(--mk-vang)" }], xuyen: a6 }),
    a0 = (a4, a5) => {
      a4.el.querySelector(".mk-o-so").textContent = a5 ? String(a5.level) : "";
    };
  function a1() {
    let a4 = f({
        tieuDe: v["武功升级丹"],
        x: 420 + a,
        y: 160,
        w: 440,
        h: 445,
        ten: "mvcd",
        onDong: () => a3(),
      }),
      a5 = a4.el;
    a5.append(o(n("div", "mvc-i mvc-i-tp-nen"), { x: 438 + a, y: 200.5, w: 404, h: 326 }));
    let a6 = z(v["WugongShengjiDanpanel#武功升级丹可以用来提"]),
      a7 = o(n("div", "mvcd-mo-ta"), { x: 455 + a, y: 207, w: 370, h: 63 });
    a6.slice(0, 2).forEach((ag) => a7.append(n("span", ag.mau, ag.chu)));
    let a8 = o(n("div", "mvcd-mo-ta mvcd-note"), { x: 450 + a, y: 413, w: 380, h: 102 });
    (a6.slice(2).forEach((ag) => a8.append(n("span", ag.mau, ag.chu))),
      a5.append(a7, a8),
      Y(
        a5,
        v["WugongShengjiDanpanel#请在本处选择一种武功"].replace(/<br>/g, "\x20"),
        "mvc-muc-chu mvc-giua mvcd-hoi",
        499 + a,
        276,
        282,
        27,
      ));
    let a9 = o(n("div", "mvc-ten"), { x: 489 + a, y: 314, w: 190, h: 27 }),
      aa = p("", "the-chon");
    (a9.append(aa),
      a5.append(a9),
      Y(a5, v["当前层数"] + ":", "mvc-ngoc mvc-nhe", 499 + a, 342.5, 85, 27));
    let ab = Y(a5, "", "mvc-vang mvc-nhe", 584 + a, 342.5, 95, 27),
      ac = e({ x: 688 + a, y: 313, vao: a5 });
    l(ac.el, (ag) => (Q ? Z(Q, ac.el, ag) : null));
    let ad = s(
      t(o(n("button", "mvc-tp-mo"), { x: 750 + a, y: 313, w: 22, h: 59 }), 22, 59, { x: 4 }),
    );
    ((ad.type = "button"),
      ad.setAttribute("aria-label", "Chọn võ công"),
      ad.addEventListener("click", () => {
        ((R = !R), a2());
      }),
      a5.append(ad));
    let ae = h({
      chu: v["确定"],
      kieu: "nho-vang",
      x: 495 + a,
      y: 545,
      w: 120,
      h: 40,
      vao: a5,
      onBam: () => {
        (Q && K.use(Q.id), a3());
      },
    });
    h({
      chu: v["取消"],
      kieu: "nho",
      x: 665 + a,
      y: 545,
      w: 120,
      h: 40,
      vao: a5,
      onBam: () => a3(),
    });
    let af = n("div", "mvcd-menu hidden");
    (a5.append(af), (X = { w: a4, ten: aa, cap: ab, o: ac, moBtn: ad, ok: ae, menu: af }));
  }
  function a2() {
    if (
      (r(X.ten, Q ? Q.name : ""),
      (X.cap.textContent = Q ? String(Q.level) : ""),
      X.o.datDo({ hinh: Q ? "" + W + (Q.icon | 0) + ".jpg" : "", nhan: Q ? Q.name : "" }),
      a0(X.o, Q),
      X.ok.datTat(P.length === 0),
      X.moBtn.classList.toggle("is-mo", R),
      X.menu.classList.toggle("hidden", !R),
      (X.menu.textContent = ""),
      !R)
    )
      return;
    let a4 = Math.max(1, Math.ceil(P.length / 4)),
      a5 = Math.min(a4, U),
      a6 = a4 > a5,
      a7 = 10 + 70 * a5,
      a8 = g({ x: 779 + a, y: 303, w: a6 ? 290 + q : 290, h: a7, kieu: "toi" });
    X.menu.append(a8.el || a8);
    let a9 = d({
      x: 779 + a,
      y: 303,
      w: 290,
      h: a7,
      thanh: { x: 290, y: 0, w: q, h: a7 },
      vao: X.menu,
    });
    ((a9.noi.style.position = "relative"),
      (a9.noi.style.height = 10 + 70 * a4 + "px"),
      P.forEach((aa, ab) => {
        let ac = e({
          x: 10 + 70 * (ab % 4),
          y: 10 + 70 * Math.floor(ab / 4),
          hinh: "" + W + (aa.icon | 0) + ".jpg",
          chon: Q === aa,
          nhan: aa.name,
          khe: 10,
          vao: a9.noi,
          onBam: () => {
            ((Q = aa), (R = !1), a2());
          },
        });
        (l(ac.el, (ad) => Z(aa, ac.el, ad)), a0(ac, aa));
      }),
      requestAnimationFrame(() => a9.capNhat()));
  }
  function a3() {
    ((R = !1), X && X.w.an());
  }
  return {
    open(a4) {
      (X || a1(), (P = a4), (Q = a4.length > 0 ? a4[0] : null), (R = !1), X.w.hien(), a2());
    },
    close: a3,
  };
}
export { V as dung };
