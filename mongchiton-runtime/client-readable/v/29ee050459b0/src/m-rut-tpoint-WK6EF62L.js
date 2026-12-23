import "./chunk-6W54ZZM5.js";
import { A as e, G as f, N as g, W as h, r as l, s, v as m, w as n } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import {
  a as p,
  b as q,
  c as r,
  d as t,
  f as v,
  h as w,
  i as x,
  k as z,
} from "./chunk-GGPOOTDX.js";
import "./chunk-3OOPEHBK.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import "./chunk-QFW2SN56.js";
import "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import { x as A } from "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
var G = "/art/program526/skin/ui.tse/ui.ico.money.silver.png",
  o = 143;
function j(F) {
  let { bus: J } = F;
  (F.addStyle("css/m/hanh-ly.css"), F.addStyle("css/m/nguyen-bao.css"));
  let K = null,
    O = null,
    P = null,
    Q = null,
    R = null,
    U = null,
    V = () => F.game.withdraw;
  function W() {
    ((K = e({ tieuDe: q, x: 290, y: 115 + o, w: 700, h: 251, tieuDeW: 300, ten: "mhl-rut" })),
      K.them(s(l("div", "mnb-rut-nen"), { x: 310, y: 157 + o, w: 660, h: 104 })));
    let Z = (a2, a3, a4, a5, a6, a7 = 27) => {
      let a8 = s(l("div", a3, a2), { x: a4, y: a5 + o, w: a6, h: a7 });
      return (K.them(a8), a8);
    };
    ((O = Z("", "mhl-nhan-tien", 310, 172, 330)),
      (Q = s(l("div", "mnb-rut-so"), { x: 349, y: 213 + o, w: 256, h: 30 })));
    let a0 = l("i", "mnb-xu");
    ((a0.style.backgroundImage = 'url("' + A(G) + "\x22)"),
      (R = l("span", "", "")),
      Q.append(a0, R),
      K.them(Q),
      (P = Z("", "mnb-rut-min", 315, 243, 320, 14)),
      Z(t, "mhl-nhan-tien", 670, 172, 270),
      (U = g({ x: 695, y: 203 + o, w: 110, khe: 10, min: 0, max: 0, giaTri: 0, vao: K.el })),
      U.el.classList.add("mnb-rut-nhap"));
    let a1 = s(l("button", "mnb-lm"), { x: 920, y: 203 + o, w: 45, h: 39 });
    ((a1.type = "button"),
      a1.setAttribute("aria-label", p["取出金币5"]),
      n(a1, 45, 39, { x: 5 }),
      m(a1),
      a1.addEventListener("click", () => V().refresh()),
      K.them(a1),
      f({
        kieu: "vang",
        chu: p["确定"],
        x: 435,
        y: 281 + o,
        w: 190,
        onBam: () => Y(),
        vao: K.el,
        khe: { x: 30 },
      }).classList.add("mnb-rut-dongy"),
      f({
        kieu: "to",
        chu: p["取消"],
        x: 655,
        y: 281 + o,
        w: 190,
        onBam: () => K.dong(),
        vao: K.el,
        khe: { x: 30 },
      }),
      f({
        kieu: "nho",
        chu: r,
        x: 860,
        y: 286 + o,
        w: 105,
        khe: { y: 11 },
        vao: K.el,
        onBam: () => V().guide && V().guide.replay(),
      }),
      V().onChange((a2) => {
        K.mo && (a2 === "balance" ? X(!0) : a2 === "reset" && K.dong());
      }));
  }
  function X(Z) {
    let a0 = V().state;
    ((O.textContent = w(a0.tpoint)),
      (R.textContent = v(Math.floor(Math.max(0, a0.tpoint)))),
      (P.textContent = a0.min > 0 ? x(a0.min) : ""),
      U.datMax(Math.max(0, a0.tpoint)),
      Z && U.datGiaTri(0));
  }
  function Y() {
    let Z = V(),
      a0 = z(String(U.giaTri), Z.state.tpoint, Z.state.min);
    if ("error" in a0) {
      h({ tieuDe: q, chu: a0.error, huy: null });
      return;
    }
    h({ tieuDe: q, chu: a0.confirm, dongY: p["确定"], huy: p["取消"] }).then((a1) => {
      a1 && Z.withdraw(a0.amount);
    });
  }
  (J.on("mall:m-rut", () => {
    let Z = V();
    !Z || !Z.state.available || (K || W(), X(!0), K.hien());
  }),
    J.on("self:info", () => K && K.an()));
}
export { j as dung };
