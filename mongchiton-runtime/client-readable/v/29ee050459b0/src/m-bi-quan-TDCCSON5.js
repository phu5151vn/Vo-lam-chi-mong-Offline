import { f } from "./chunk-SQFYRXZQ.js";
import { c as h } from "./chunk-6W54ZZM5.js";
import {
  A as k,
  C as m,
  D as n,
  F,
  G as o,
  I as p,
  J as q,
  Y as r,
  r as s,
  s as t,
  t as u,
} from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { a as x } from "./chunk-M6ZCLISC.js";
import { i as z, n as B, p as C } from "./chunk-XFIO246W.js";
import { F as E, a as I } from "./chunk-RPVXSAR3.js";
import "./chunk-AKQ5CMMW.js";
import { o as L } from "./chunk-WK56O7VB.js";
import "./chunk-6FNWBOG3.js";
import { m as M } from "./chunk-PI46AC43.js";
import "./chunk-77CHULEZ.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import "./chunk-QFW2SN56.js";
import { i as N } from "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
var A = (O) => String(O).replace(/[:\s]+$/, ""),
  nt = (O, P, Q, R) => {
    let S = s("div", "mbq-t");
    return (S.append(u(O, P)), t(S, { x: Q, y: R }));
  },
  D = (O, P, Q, R, S, T) => t(s("div", "mbq-t mbq-giua " + P, O), { x: Q, y: R, w: S, h: T }),
  ot = (O, P, Q, R, S) => {
    let T = q({ x: O, y: P, w: Q, h: R, giua: !0, mau: "#ffba2f" });
    return (T.el.classList.add(S ? "mbq-o-vien" : "mbq-o-chu"), T);
  },
  i = (O, P, Q) => {
    let R = s("div", O, Q);
    return (P.append(R), R);
  },
  at = (O, P) => {
    let [Q, R, S] = String(P).split(/(\[?Bùa Bế Quan\]?)/);
    (O.replaceChildren(Q || ""), R != null && O.append(s("span", "mbq-xanh", R), S || ""));
  },
  et = {
    x1: [
      "Bạn muốn nhận kinh nghiệm?",
      "Nếu trong túi có 1 [Bùa Bế Quan], có thể nhận phần thưởng bế quan nhân đôi.",
    ],
    x2: [
      "Tiêu hao 1 Bùa Bế Quan nhận kinh nghiệm nhân đôi?",
      "Nếu trong túi có 1 [Bùa Bế Quan], có thể nhận kinh nghiệm nhân đôi.",
    ],
  };
function kt(R) {
  let a0 = {};
  R.bus.emit("meridian:m-noi", a0);
  let a1 = a0.biguan;
  if (!a1) return;
  let a2 = a1.confirm;
  R.addStyle("css/m/bi-quan.css");
  let a3 = () => a0.cx.buyItem(x),
    a4 = k({
      tieuDe: "Treo máy",
      x: 560,
      y: 26,
      w: 680,
      h: 688,
      tieuDeW: 385,
      ten: "mbq-chinh mbq-nua mk-full",
      onDong: () => a1.close(),
    }),
    a5 = i("mbq-noi", a4.cs),
    a6 = m({
      ds: ["Bế quan", "Treo máy"],
      x: 0,
      y: 0,
      buoc: 190,
      vao: i("mbq-hang-the", a5),
      chon: 0,
      onChon: (az) => {
        (a6.datChon(0),
          az && (a1.close(), R.bus.emit("hud:button", { name: "afk-panel", handled: !1 })));
      },
    }),
    a7 = i("mk-bang mbq-than", a5),
    a8 = (az, aA) => {
      let aB = q({ w: 90, h: 50, giua: !0, mau: "#ffba2f", vao: az });
      return (aB.el.classList.add("mbq-so2", ...(aA ? [aA] : [])), aB);
    },
    a9 = i("mbq-hang", a7);
  i("mbq-t2 mbq-vang-nhat mbq-gian", a9, A(E.time));
  let aa = a8(a9);
  i("mbq-t2", a9, E.hour);
  let ab = a8(a9);
  i("mbq-t2", a9, E.minute);
  let ac = i("mbq-t2 mbq-cam mbq-dong-chu", a7);
  i("mbq-t2 mbq-ngoc", a7, A(E.gain));
  let ad = i("mbq-hang", a7);
  i("mbq-t2", ad, A(E.exp));
  let ae = a8(ad, "mbq-gian");
  i("mbq-t2", ad, E.zhenqi);
  let af = a8(ad, "mbq-so-cq"),
    ag = i("mbq-t2 mbq-cam mbq-dong-chu", a7);
  (at(ag, E.tip),
    p({ chu: E.autoOpen, bat: !0, tat: !0, vao: a7 }).el.addEventListener("click", () =>
      r(E.autoLocked, { giu: !0 }),
    ),
    i("mbq-t2 mbq-xanh-la mbq-dong-chu", a7, E.autoNote.replace(/\.$/, "")));
  let ah = i("mbq-hang-nut", a5),
    ai = o({
      ct: "biguan.nhan",
      chu: E.claim,
      kieu: "to",
      w: 200,
      h: 80,
      vao: ah,
      onBam: () => a1.ask(!1),
    }),
    aj = o({
      ct: "biguan.nhan",
      chu: E.claimDouble,
      kieu: "vang",
      w: 200,
      h: 80,
      vao: ah,
      onBam: () => a1.ask(!0),
    });
  o({ chu: E.buy, kieu: "vang", w: 200, h: 80, vao: ah, onBam: a3 });
  let ak = () => {
    let az = a1.st;
    if (!a1.visible || !az) return;
    (aa.datChu(String(Math.floor(az.sec / 3600))),
      ab.datChu(String(Math.floor((az.sec % 3600) / 60))),
      ae.datChu(L(az.exp)),
      af.datChu(L(az.zhenqi)));
    let aA = az.sec >= C;
    ((ac.textContent = (aA ? E.full : E.note).replace(/\n/g, "\x20")),
      ac.classList.toggle("mbq-do", aA),
      ai.datTat(a1.claim.disabled),
      aj.datTat(a1.claim2.disabled));
  };
  f(a1, "render", ak);
  let al = k({
      tieuDe: I["AffirmancePanel#闭关设定与收益"],
      x: 415,
      y: 177,
      w: 450,
      h: 434,
      tieuDeW: 293,
      ten: "mbq-xn",
      onDong: () => a2.close(),
    }),
    am = al.el;
  am.prepend(s("div", "mbq-mo"));
  let an = D("", "mbq-vang-nhat mbq-vien-toi", 435.5, 211, 409, 27),
    ao = D("", "mbq-cam mbq-xuong", 435.5, 258, 409, 54),
    ap = t(s("div", "mbq-vach-ngang"), { x: 435.5, y: 247.5, w: 409, h: 1 });
  n({ x: 435.5, y: 322, w: 123, h: 184, vao: am });
  let aq = h({ x: 467, y: 376, vao: am });
  (M(aq.el, () => ({ id: x })),
    o({
      chu: I["AffirmancePanel#购买"],
      kieu: "nho",
      x: 446.5,
      y: 456,
      w: 100,
      h: 40,
      onBam: a3,
      vao: am,
    }));
  let ar = F({ chu: "", x: 568.5, y: 322, w: 276, vao: am }),
    as = ot(588.5, 386, 236, 27, !0),
    au = ot(588.5, 450, 236, 27, !0),
    av = !1,
    aw = o({
      ct: "biguan.nhan",
      chu: "",
      kieu: "to",
      x: 430,
      y: 526,
      w: 200,
      h: 65,
      vao: am,
      khe: { x: 10 },
      onBam: () => {
        av || ((av = !0), aw.datTat(!0), a2.confirm());
      },
    });
  (o({
    chu: I["AffirmancePanel#我再想想"],
    kieu: "to",
    x: 650,
    y: 526,
    w: 200,
    h: 65,
    vao: am,
    khe: { x: 10 },
    onBam: () => a2.close(),
  }),
    am.append(
      an,
      ao,
      ap,
      D("Bùa Bế Quan", "mbq-cam", 456.5, 338, 80, 27),
      nt(A(I["AffirmancePanel#人物经验值"]), "mbq-ngoc", 588.5, 354),
      nt(I["AffirmancePanel#人物真气储量"], "mbq-ngoc", 588.5, 418),
      as.el,
      au.el,
    ));
  let ax = () => {
    if (!a2.visible) return;
    let az = a2.double ? et.x2 : et.x1;
    ((an.textContent = az[0]),
      at(ao, az[1]),
      ar.datChu(a2.tip1.textContent),
      as.datChu(a2.exp.textContent),
      au.datChu(a2.zhenqi.textContent),
      aw.datChu(a2.ok.textContent));
    let aA = a2.slot.root.querySelector("img");
    aq.datDo({
      hinh: (aA && aA.getAttribute("src")) || "",
      tat: a2.slot.root.classList.contains("mr-gray"),
    });
  };
  (f(a2, "show", () => {
    ((av = !1), aw.datTat(!1));
  }),
    f(a2, "show", ax),
    f(a1, "onResult", (az) => {
      az &&
        az.status === z.OK &&
        (a2.show(az.act === B.ClaimDouble, 0, 0),
        (av = !0),
        aw.datTat(!0),
        setTimeout(() => {
          ((av = !1), aw.datTat(!1));
        }, 800));
    }),
    f(a2, "paintCharm", ax));
  let ay = (az, aA, aB) => {
    let aC = () => {
      let aE = az.visible;
      (az.root.classList.toggle("mbq-an", aE), aE && !aA.mo ? aA.hien() : aE || aA.an(), aB());
    };
    new MutationObserver(aC).observe(az.root, { attributes: !0, attributeFilter: ["class"] });
    let aD = az.open.bind(az);
    ((az.open = () => {
      (aD(), aA.mo && N(aA.el));
    }),
      aC());
  };
  (ay(a1.win, a4, ak), ay(a2.win, al, ax));
}
export { kt as dung };
