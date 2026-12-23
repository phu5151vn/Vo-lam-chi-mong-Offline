import { a as c, b as e } from "./chunk-VQVEMPXV.js";
import "./chunk-6W54ZZM5.js";
import { G as f, r as g, s as h, w, z as i } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { a as j, b as k } from "./chunk-DJD4EHAN.js";
import "./chunk-5JY3JGHJ.js";
import "./chunk-NYJIBZMS.js";
import "./chunk-FMDU6NXA.js";
import "./chunk-OB2HLUMW.js";
import "./chunk-Q6UOY3MJ.js";
import "./chunk-7ANFNOD6.js";
import "./chunk-LN5CHFOF.js";
import "./chunk-4VSFWX55.js";
import "./chunk-WYDR25XF.js";
import "./chunk-4STKYQAT.js";
import "./chunk-FFIQRTQH.js";
import "./chunk-F5NKVFOB.js";
import "./chunk-Y4HCLIUF.js";
import "./chunk-XJZTMF5B.js";
import "./chunk-VUCO5WI4.js";
import "./chunk-OIG7TE4W.js";
import "./chunk-7VKXULTS.js";
import "./chunk-G4B32ENP.js";
import "./chunk-6FNWBOG3.js";
import "./chunk-U2XBSUAT.js";
import "./chunk-2RNPHYRH.js";
import "./chunk-KBIIUWAQ.js";
import "./chunk-NYNBJRZB.js";
import "./chunk-VJNV44KA.js";
import "./chunk-ASOPM3FN.js";
import "./chunk-QMGGJAR7.js";
import "./chunk-NR7G7JTR.js";
import "./chunk-TALRHGFH.js";
import "./chunk-NS4DOI7Q.js";
import "./chunk-ZSJPWQZ5.js";
import "./chunk-6XJ2E2W6.js";
import "./chunk-HROAJWRT.js";
import "./chunk-UHNAHVYH.js";
import "./chunk-KWP3NJEU.js";
import "./chunk-77CHULEZ.js";
import "./chunk-NOBUJN2N.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import "./chunk-OHRQIGPL.js";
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
var A = [
  ["Xem tin", ".lk-target-btn"],
  ["Giao dịch", ".tr-target-btn"],
  ["Mời kết bạn", ".tg-friend"],
  ["Mời tổ đội", ".tm-target-btn"],
  ["Chat mật", ".tg-chat"],
];
function Y(n) {
  c(n);
  let t = () => n.ui.querySelector(".hud-target"),
    v = i({ ten: "mhh mhh-tuong-tac", an: !0 });
  ((v.dataset.stack = "none"), (v.style.zIndex = "31"));
  let z = h(g("div", "mhh-sub"), { x: 475, y: 85, w: 150, h: 295 });
  v.append(z);
  let B = h(g("button", "mhh-khac-the", "Khác"), { x: 475, y: 85, w: 150, h: 35 });
  ((B.type = "button"), w(B, 150, 35, { y: 10 }), v.append(B));
  let D = h(g("div", "mk-abs hidden"), { x: 0, y: 0 }),
    F = e(D, "cot-khac", 630, 119, 150, 361);
  v.append(D);
  let G = (R) => {
    (D.classList.toggle("hidden", !R), B.classList.toggle("is-mo", R), R && K());
  };
  B.addEventListener("click", () => G(D.classList.contains("hidden")));
  let H = (R) => {
      R && !R.disabled && R.click();
    },
    I = A.map(([R, U], V) => ({
      b: f({
        chu: R,
        kieu: "nho",
        x: 485,
        y: 130 + V * 50,
        w: 130,
        h: 40,
        khe: { y: 10 },
        vao: v,
        onBam: () => {
          let W = t();
          H(W && W.querySelector(U));
        },
      }),
      sel: U,
    })),
    J = [];
  function K() {
    J.forEach((V) => V.remove());
    let R = t(),
      U = R ? [...R.querySelectorAll(".tg-menu .tg-menu-item")] : [];
    (h(F, { h: U.length * 50 + 11 }),
      (J = U.map((V, W) =>
        f({
          chu: V.textContent === j["帮邀"] ? "Mời bang" : V.textContent,
          kieu: "nho",
          x: 640,
          y: 130 + W * 50,
          w: 130,
          h: 40,
          khe: { y: 10 },
          vao: D,
          onBam: () => {
            (G(!1), V.click());
          },
        }),
      )));
  }
  let N = !1;
  function O() {
    let R = N && k(n.scene && n.scene.target);
    if ((v.classList.toggle("hidden", !R), G(!1), !R)) return;
    let U = t();
    for (let V of I) {
      let W = U && U.querySelector(V.sel);
      V.b.datTat(!W || W.disabled);
    }
  }
  let P = () => {
      N && ((N = !1), O());
    },
    Q = 0;
  (n.bus.on("target", (R) => {
    let U = R ? n.scene && n.scene.target : null,
      V = U && U.id === R.id ? U.id : 0;
    if (V !== Q) ((Q = V), (N = !1), O());
    else {
      if (N) {
        let W = t();
        for (let Z of I) {
          let a0 = W && W.querySelector(Z.sel);
          Z.b.datTat(!a0 || a0.disabled);
        }
      }
    }
  }),
    document.addEventListener(
      "pointerdown",
      (R) => {
        let U = R.target,
          V = t();
        V && V.contains(U) && !(U instanceof Element && U.closest(".mkh-bo-chon"))
          ? ((N = !N && Q !== 0), O())
          : N && !v.contains(U) && P();
      },
      !0,
    ),
    setInterval(() => {
      let R = n.scene,
        U = R && R.target;
      !N ||
        !U ||
        !R.r ||
        ((U.px < R.camX ||
          U.px > R.camX + R.r.width ||
          U.py < R.camY ||
          U.py > R.camY + R.r.height) &&
          P());
    }, 250));
}
export { Y as dung };
