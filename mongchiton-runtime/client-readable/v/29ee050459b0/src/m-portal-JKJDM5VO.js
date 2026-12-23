import "./chunk-6W54ZZM5.js";
import { A as e, G as f, r as h, s as j } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import "./chunk-QFW2SN56.js";
import "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import { A as k } from "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
var p = [239.5, 279.5, 319.5, 359.5, 399.5, 439.5];
function g(l) {
  return new Promise((m) => {
    let o = document.createElement("link");
    ((o.rel = "stylesheet"),
      (o.href = k(l)),
      (o.onload = () => m(!0)),
      (o.onerror = () => m(!1)),
      document.head.appendChild(o));
  });
}
async function L(l) {
  await g("css/m/bando.css");
  let o = null,
    r = null,
    x = [],
    z = [],
    A = null,
    B = null,
    D = null;
  function E(I) {
    ((o = I), (o.style.display = "none"));
    let J = (N) => o.querySelector(N);
    ((r = e({
      tieuDe: "Truyền tống",
      x: 430,
      y: 181,
      w: 430,
      h: 442,
      tieuDeW: 288,
      ten: "ttm",
      onDong: () => J(".iu-portal-close").click(),
    })),
      r.el.append(h("div", "ttm-nen")),
      (x = p.map((N) => r.el.appendChild(j(h("div", "ttm-nhan"), { x: 490, y: N, w: 100 })))),
      (z = p.map((N) => r.el.appendChild(j(h("div", "ttm-gia-tri"), { x: 600, y: N, w: 200 })))),
      (A = r.el.appendChild(j(h("div", "ttm-loi"), { x: 493, y: 483, w: 289, h: 54 }))),
      (B = f({
        chu: J(".iu-portal-pay").textContent,
        kieu: "nho-vang",
        x: 486,
        y: 567,
        w: 149,
        h: 40,
        vao: r.el,
        onBam: () => J(".iu-portal-pay").click(),
      })),
      (D = f({
        chu: J(".iu-portal-walk").textContent,
        kieu: "nho",
        x: 655,
        y: 567,
        w: 148,
        h: 40,
        vao: r.el,
        onBam: () => J(".iu-portal-walk").click(),
      })));
    let K = !1,
      M = () => {
        K ||
          ((K = !0),
          queueMicrotask(() => {
            ((K = !1), F());
          }));
      };
    (new MutationObserver(M).observe(o, {
      childList: !0,
      subtree: !0,
      characterData: !0,
      attributes: !0,
      attributeFilter: ["class", "disabled"],
    }),
      F());
  }
  function F() {
    if (!!o.classList.contains("hidden")) {
      r.an();
      return;
    }
    let I = [...o.querySelectorAll(".iu-portal-keys .iu-portal-line")],
      J = [...o.querySelectorAll(".iu-portal-vals .iu-portal-line")];
    (p.forEach((K, M) => {
      x[M].textContent = I[M] ? I[M].textContent : "";
      let N = J[M] ? J[M].textContent : "";
      ((z[M].textContent = N), z[M].classList.toggle("ttm-so", /^[\d:;, ]+$/.test(N.trim())));
    }),
      (A.textContent = o.querySelector(".iu-portal-tip").textContent),
      B.datTat(o.querySelector(".iu-portal-pay").disabled),
      r.mo || r.hien());
  }
  let G = l.ui.querySelector(".iu-portal");
  if (G) {
    E(G);
    return;
  }
  let H = new MutationObserver(() => {
    let I = l.ui.querySelector(":scope > .iu-portal");
    I && (H.disconnect(), E(I));
  });
  H.observe(l.ui, { childList: !0 });
}
export { L as dung };
