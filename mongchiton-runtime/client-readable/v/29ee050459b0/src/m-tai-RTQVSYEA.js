import "./chunk-6W54ZZM5.js";
import { k as e, r as g, s as i, t as j, u as m, z as n } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { b as o } from "./chunk-6IJBI4AM.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import "./chunk-6S6PL2M7.js";
import { O as p } from "./chunk-XED3VBF3.js";
import "./chunk-OHRQIGPL.js";
import "./chunk-R5MHLD4X.js";
import "./chunk-QFW2SN56.js";
import "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import { A as q } from "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
var c = { x: 143, y: 631, w: 994, h: 9 };
function L(s) {
  return new Promise((t) => {
    let y = document.createElement("link");
    ((y.rel = "stylesheet"),
      (y.href = q(s)),
      (y.onload = y.onerror = () => t()),
      document.head.appendChild(y));
  });
}
var M = [],
  P = [];
function C(s) {
  return Promise.all(
    s.map(
      (t, y) =>
        new Promise((z) => {
          let A = new Image();
          (M.push(A), y < 3 && P.push(A));
          let B = setTimeout(z, 4000);
          ((A.onload = A.onerror =
            () => {
              (clearTimeout(B), z());
            }),
            (A.src = t));
        }),
    ),
  );
}
async function b() {
  await Promise.all([
    L("css/m/tai.css"),
    C([e("tai-nen"), e("tai-thanh"), e("tai-day"), p.age.set[0][0]]),
  ]);
  let s = g("div", "mk-tai hidden"),
    t = n({ ten: "mk-tai-khung", an: !0 });
  t.before(s);
  let y = i(g("img", "mk-tai-tuoi"), { x: 20, y: 16, w: 230, h: 55 });
  ((y.src = p.age.set[0][0]), (y.alt = p.age.alt));
  let z = i(g("div", "mk-tai-thanh"), { x: 117, y: 618, w: 1046, h: 35 }),
    A = i(g("div", "mk-tai-day"), { x: c.x, y: c.y, w: 0, h: c.h }),
    B = i(g("div", "mk-tai-chu"), { x: 0, y: 647, w: 1280, h: 34 }),
    D = j("", "tai");
  (B.append(D), t.append(y, z, A, B));
  let E = () => {
    let F = s.getBoundingClientRect();
    if (!(F.width > 0) || !(F.height > 0)) return;
    let G = Math.min(F.width / 1280, F.height / 720);
    for (let H of [s, t])
      (H.style.setProperty("--mk-k", String(G)),
        H.style.setProperty("--mk-x", (F.width - 1280 * G) / 2 + "px"),
        H.style.setProperty("--mk-y", (F.height - 720 * G) / 2 + "px"));
  };
  (window.addEventListener("resize", () => !s.classList.contains("hidden") && E()),
    o({
      ve(F) {
        (s.classList.toggle("hidden", !F.hien), t.classList.toggle("hidden", !F.hien));
        let G = !P.every((I) => I.complete && I.naturalWidth > 0);
        if ((s.classList.toggle("mk-tai-kh", G), t.classList.toggle("mk-tai-kh", G), !F.hien))
          return;
        E();
        let H = Math.max(0, Math.min(1, Number(F.ti) || 0));
        ((A.style.width = Math.max(c.h, Math.round(c.w * H)) + "px"),
          (A.style.display = H > 0 ? "" : "none"),
          m(D, F.chu));
      },
    }));
}
export { b as dung };
