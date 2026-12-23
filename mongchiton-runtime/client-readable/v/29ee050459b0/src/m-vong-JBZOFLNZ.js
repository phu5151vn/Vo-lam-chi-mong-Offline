import { a as c, b as d } from "./chunk-IZOPCCMW.js";
import { c as f } from "./chunk-6W54ZZM5.js";
import { A as h, D, G as i, r as l, s as m } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { a as n, b as o } from "./chunk-F5HNTDQ3.js";
import "./chunk-7TBP35M4.js";
import "./chunk-CFPO2GHV.js";
import "./chunk-XMENDNK5.js";
import "./chunk-4R5XLBLK.js";
import { m as p } from "./chunk-PI46AC43.js";
import "./chunk-77CHULEZ.js";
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
var e = (q) => (q ? q.textContent : "");
function H(q) {
  let r = q.querySelector("img"),
    u = q.querySelector(".lt-prize-icon");
  return (r && r.src) || (u && u.dataset.src) || "";
}
function A(q, r, u, v, w) {
  let y = f({
    x: u,
    y: v,
    hinh: H(r),
    so:
      Number(e(r.querySelector(".lt-prize-count"))) > 1
        ? e(r.querySelector(".lt-prize-count"))
        : "",
    onBam: w,
  });
  return (
    r.vlItemTip && p(y.el, r.vlItemTip.get, r.vlItemTip.api),
    y.el.classList.toggle("is-chon", r.classList.contains("is-select")),
    (y.el.dataset.tipTranh = ".mk-nut--vang"),
    q.append(y.el),
    y
  );
}
async function U(q) {
  let r = q.game && q.game.loopTask;
  !r || !r.cyc || !r.popups || (await c(), _(q, r.cyc), j(q, r.popups));
}
function _(q, r) {
  r.box.style.display = "none";
  let v = h({
    tieuDe: e(r.box.querySelector(".lt-title-text")) || "Nhiệm vụ tuần hoàn",
    x: 339,
    y: 26,
    w: 598,
    h: 688,
    tieuDeW: 385,
    ten: "nvm nvm-vong",
    onDong: () => r.close(),
  });
  D({ x: 359, y: 65, w: 558, h: 564, vao: v.el });
  let w = m(l("div", "nvm-vong-nen"), { x: 369, y: 75, w: 540, h: 544 });
  v.el.append(w);
  let J = (ae, af, ag, ah, ai = "") => {
      let aj = m(l("div", "nvm-v " + ae, ai), { x: af, y: ag, w: ah });
      return (v.el.append(aj), aj);
    },
    K = J("nvm-v--ngoc", 374, 80, 520),
    M = [
      [".lt-c-target-head", 220],
      [".lt-c-prize-head", 354],
      [".lt-c-append-head", 545],
    ].map(([ae, af]) => ({ sel: ae, e: J("nvm-v--dai", 548, af, 180) })),
    Q = J("nvm-v--nhan", 369, 123, 110),
    X = J("nvm-v--so", 482, 125.5, 90),
    Y = J("nvm-v--nhan", 369, 156, 110),
    Z = J("nvm-v--so", 482, 160, 90),
    a0 = J("nvm-v--ngoc", 599, 123, 305),
    a1 = J("nvm-v--ngoc", 599, 156, 305),
    a2 = J("nvm-v--ngoc", 599, 183, 305);
  J(
    "nvm-v--ngoc",
    379,
    268.5,
    90,
    e(r.box.querySelector(".lt-c-diff-head")).replace(/[:：]\s*$/, ""),
  );
  let a3 = J("nvm-v--so", 474, 262, 260);
  J("nvm-v--ngoc", 379, 312, 90, "Mục tiêu");
  let a4 = J("nvm-v--muc", 474, 312, 270);
  J("nvm-v--ngoc", 379, 396, 90, e(r.box.querySelector(".lt-c-lv-head")).replace(/[:：]\s*$/, ""));
  let a5 = J("nvm-v--so", 474, 396, 260),
    a6 = [0, 1, 2].map((ae) => ({
      ten: J("nvm-v--ngoc", 379 + 179.4 * ae, 433, 90),
      tri: J("nvm-v--cam", 474 + 179.4 * ae, 433, 90),
    })),
    a7 = m(l("div", "nvm-v-luoi"), { x: 369, y: 475, w: 360, h: 60 });
  v.el.append(a7);
  let a8 = J("nvm-v--them", 369, 585, 520),
    a9 = i({
      kieu: "nho",
      chu: e(r.easierBtn),
      x: 742,
      y: 262,
      w: 160,
      onBam: () => r.easierBtn.click(),
      vao: v.el,
    }),
    aa = i({
      kieu: "nho",
      chu: e(r.richerBtn),
      x: 742,
      y: 485,
      w: 160,
      onBam: () => r.richerBtn.click(),
      vao: v.el,
    }),
    ab = i({
      kieu: "vang",
      chu: e(r.box.querySelector(".lt-c-ok")),
      x: 542,
      y: 639,
      w: 200,
      onBam: () => r.box.querySelector(".lt-c-ok").click(),
      vao: v.el,
    });
  function ac() {
    if (!r.isOpen) {
      v.an();
      return;
    }
    K.textContent = e(r.box.querySelector(".lt-c-head")).replace(/[:：]\s*$/, "");
    for (let af of M) {
      ((af.e.textContent = e(r.box.querySelector(af.sel))
        .replace(/[:：]\s*$/, "")
        .trim()),
        (af.e.style.fontSize = "18px"));
      let ag = 18;
      for (; af.e.scrollWidth > af.e.clientWidth + 1 && ag > 12;)
        ((ag -= 0.5), (af.e.style.fontSize = ag + "px"));
    }
    ((Q.textContent = e(r.lb1).replace(/[:：]\s*$/, "")),
      (Y.textContent = e(r.lb3).replace(/[:：]\s*$/, "")),
      (a0.textContent = e(r.lb2)),
      (a1.textContent = e(r.lb4)),
      (a2.textContent = e(r.lb5)),
      (X.textContent = e(r.acceptEl)),
      (Z.textContent = e(r.completeEl)),
      (a3.textContent = e(r.diffEl) + "\x20" + e(r.box.querySelector(".lt-c-diff-note"))),
      (a5.textContent = e(r.prizeLvEl) + "\x20" + e(r.box.querySelector(".lt-c-lv-note"))),
      (a4.textContent = ""));
    for (let ah of r.targetEl.children) {
      let ai = l("div", "nvm-v-dong");
      ([...ah.children].forEach((aj) => {
        let ak = l("span", aj.className, aj.textContent);
        (ak.addEventListener("click", () => aj.click()), ai.append(ak));
      }),
        a4.append(ai));
    }
    let ae = e(r.prizeTextEl)
      .split(",")
      .map((aj) => /^\s*(.*?)\s+(\d+)\s*$/.exec(aj))
      .filter(Boolean);
    (a6.forEach((aj, ak) => {
      ((aj.ten.textContent = ae[ak] ? ae[ak][1] : ""),
        (aj.tri.textContent = ae[ak] ? ae[ak][2] : ""));
    }),
      (a7.textContent = ""),
      [...r.prizeEl.children].slice(0, 5).forEach((aj, ak) => A(a7, aj, ak * 70, 0)),
      (a8.textContent = e(r.appendEl)),
      a9.datTat(r.easierBtn.disabled),
      aa.datTat(r.richerBtn.disabled),
      v.mo || v.hien());
  }
  let ad = !1;
  (new MutationObserver(() => {
    ad ||
      ((ad = !0),
      queueMicrotask(() => {
        ((ad = !1), ac());
      }));
  }).observe(r.box, {
    childList: !0,
    subtree: !0,
    characterData: !0,
    attributes: !0,
    attributeFilter: ["class", "disabled"],
  }),
    ac());
}
function j(q, r) {
  let u = 0,
    v = r.tip.bind(r);
  r.tip = (M, ...Q) => {
    ((u = M), v(M, ...Q));
  };
  let w = null,
    F = () => {
      w && (w.huy(), (w = null));
    },
    G = r.mount.bind(r);
  r.mount = (M) => {
    (F(),
      G(M),
      (M.style.display = "none"),
      M.classList.contains("lt-pop-mask")
        ? (w = J(M, u))
        : M.classList.contains("lt-submit-item") && (w = L(M)));
  };
  let I = r.close.bind(r);
  r.close = () => {
    (F(), I());
  };
  function J(M, Q) {
    let X = [{ text: e(M.querySelector(".lt-tip-text")) }],
      Y = e(M.querySelector(".lt-tip-warn"));
    Y && X.push({ text: Y, do: !0 });
    let Z = M.querySelector(".lt-tip-ok") || M.querySelector(".lt-tip-shop"),
      a0 = M.querySelector(".lt-tip-cancel");
    return d({
      tieu: Q === n ? "Điều chỉnh phần thưởng" : "Điều chỉnh độ khó",
      lines: X,
      nuts: [
        { chu: e(Z), onBam: () => Z.click() },
        { chu: e(a0), onBam: () => a0.click() },
      ],
      onDong: () => a0.click(),
    });
  }
  function K(M, Q) {
    let X = h({
      tieuDe: e(M.querySelector(".lt-submit-title")),
      x: 385,
      y: 203,
      w: 510,
      h: 340,
      tieuDeW: 385,
      hoaVan: !1,
      ten: "nvm nvm-nop",
      onDong: () => M.querySelector(".lt-submit-cancel").click(),
    });
    (D({ x: 405, y: 252, w: 470, h: 186, vao: X.el }),
      X.them(
        m(l("div", "nvm-nop-ghi", e(M.querySelector(".lt-submit-note"))), {
          x: 405,
          y: 262,
          w: 470,
        }),
      ),
      Q(X));
    let Y = [".lt-submit-ok", ".lt-submit-info", ".lt-submit-cancel"]
        .map((a1) => M.querySelector(a1))
        .filter(Boolean),
      Z = (Y.length === 3, 160),
      a0 = 385 + (510 - (Y.length * 150 + (Y.length - 1) * 10)) / 2;
    return (
      Y.forEach((a1, a2) => {
        let a3 = i({
          kieu: "to",
          chu: e(a1),
          x: a0 + a2 * Z,
          y: 458,
          w: 150,
          onBam: () => a1.click(),
          vao: X.el,
        });
        (a3.datTat(a1.disabled),
          new MutationObserver(() => a3.datTat(a1.disabled)).observe(a1, {
            attributes: !0,
            attributeFilter: ["disabled"],
          }));
      }),
      X.hien(),
      X
    );
  }
  function L(M) {
    let Q = [...M.querySelectorAll(".lt-submit-face")];
    return K(M, (X) => {
      let Y = m(l("div", "nvm-nop-luoi"), { x: 470, y: 297, w: 340, h: 130 });
      (Q.forEach((Z, a0) => {
        let a1 = A(Y, Z, (a0 % 5) * 70, Math.floor(a0 / 5) * 70, () => {
          (Z.click(), Q.forEach((a2, a3) => Y.children[a3].classList.toggle("is-chon", a2 === Z)));
        });
      }),
        X.them(Y));
    });
  }
}
export { U as dung };
