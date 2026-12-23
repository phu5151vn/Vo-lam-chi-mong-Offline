import { c as d, d as e, i as g } from "./chunk-SQFYRXZQ.js";
import { c as i } from "./chunk-6W54ZZM5.js";
import { A as j, C as l, G as m, O as n } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import "./chunk-RPVXSAR3.js";
import "./chunk-WK56O7VB.js";
import "./chunk-6FNWBOG3.js";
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
import "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
var Y = 10000,
  J = { inject: [9101, 9102], extract: [9102, 9103], super: [9102, 9115] };
function Z(o) {
  let p = 0,
    q = () => {
      let u = o.game && o.game.dazuo && o.game.dazuo.doll;
      u && u.pages ? (o.addStyle("css/m/kinh-mach.css"), V(u)) : ++p < 120 && setTimeout(q, 500);
    };
  q();
}
function U(o) {
  let p = [],
    q = [];
  for (let u of o.childNodes) u.nodeName === "BR" ? (p.push(q), (q = [])) : q.push(u);
  return (
    p.push(q),
    p.filter(
      (v) =>
        v.length &&
        v
          .map((w) => w.textContent)
          .join("")
          .trim() !== "",
    )
  );
}
function k(o, p, q, u) {
  let v = U(p);
  if (
    (u && (v = u(v)),
    o.replaceChildren(),
    q === "tip" && v[0] && v[0].every((w) => w.nodeType === 3))
  ) {
    let w = document.createElement("span");
    ((w.className = "dz-c-green"),
      (w.textContent = v[0].map((x) => x.textContent).join("")),
      (v[0] = [w]));
  }
  v.forEach((x, y) => {
    y > 0 && o.append(q === "tip" && y === 1 ? document.createElement("br") : "\x20");
    for (let B of x) o.append(B.cloneNode(!0));
  });
}
function V(u) {
  let { win: B, sup: G, pages: K, item: N } = u,
    R = [...B.root.querySelectorAll(".dz-tab")],
    W = (B.root.querySelector(".mr-window-title") || {}).textContent || "Quán đỉnh",
    X = j({
      tieuDe: W,
      x: 53,
      y: 77,
      w: 518,
      h: 592,
      tieuDeW: 300,
      ten: "mkm-qd",
      onDong: () => {
        (B.close(), G.close());
      },
    }),
    a0 = d(X.el, "qd-nap", 71, 155, 482, 431.5),
    a1 = d(X.el, "qd-rut", 71, 155, 482, 431.5),
    a2 = l({
      ds: R.map((ai) => (ai.textContent || "").trim()),
      x: 131.5,
      y: 109,
      kieu: "ngang",
      vao: X.el,
      onChon: (ai) => {
        (ai === 0 && G.visible && !B.visible && (B.open(), G.close()),
          B.visible && R[ai].click(),
          ag());
      },
    }),
    a3 = e(X.el, "", "mkm-ngoc mkm-qd-nhan", 88, 172, 164, 27),
    a4 = e(X.el, "", "mkm-qd-mota", 83, 209, 458, 100),
    a5 = i({ x: 158.3, y: 364, vao: X.el, onBam: () => ae().put.click() }),
    a6 = i({ x: 405.7, y: 364, vao: X.el }),
    a7 = e(X.el, "", "mkm-ngoc mkm-giua mkm-qd-nhan", 101, 429, 175, 27),
    a8 = e(X.el, "", "mkm-ngoc mkm-giua mkm-qd-nhan", 348.5, 429, 175, 27),
    a9 = e(X.el, "Chân khí", "mkm-ngoc", 137.5, 461, 70, 27),
    aa = n({ x: 206, y: 470, w: 280, h: 8, chu: "so", vao: X.el }),
    ab = e(X.el, "", "mkm-qd-loi", 83, 493, 458, 81),
    ac = m({
      ct: "chankhi.bupbe",
      kieu: "to",
      chu: "",
      x: 212,
      y: 594,
      onBam: () => ae().start.click(),
      vao: X.el,
    }),
    ad = () =>
      G.visible && !B.visible
        ? "super"
        : R[1] && R[1].classList.contains("is-down")
          ? "extract"
          : "inject",
    ae = () => K[ad()],
    af = (ai) => {
      let aj = ai.root.querySelector("img");
      return aj && !aj.classList.contains("hidden") ? aj.getAttribute("src") : "";
    };
  function ag() {
    if (!X.mo) return;
    let ai = ad(),
      aj = K[ai],
      ak = ai !== "inject",
      [al, am] = J[ai],
      an = aj.dollSlot >= 0;
    (a0.classList.toggle("hidden", ak),
      a1.classList.toggle("hidden", !ak),
      a2.datChon(ak ? 1 : 0),
      (a3.textContent = ak ? (N(am) || {}).name || "" : "Búp bê"),
      g(a3),
      ai === "super"
        ? k(a4, aj.intro.node, "", (aq) => {
            let ar = aq.findIndex((as) =>
              /^Thao tác/.test(
                as
                  .map((at) => at.textContent)
                  .join("")
                  .trim(),
              ),
            );
            return aq.slice(1, ar > 0 ? ar : void 0);
          })
        : k(a4, aj.intro.node, ""));
    let ao = af(aj.slot1),
      ap = af(aj.slot2);
    (a5.datDo({ hinh: ao, nhan: (N(al) || {}).name }),
      a6.datDo({
        hinh: ap,
        tat: aj.slot2.root.classList.contains("mr-gray"),
        nhan: (N(am) || {}).name,
      }),
      (a7.textContent = (an && (N(al) || {}).name) || ""),
      (a8.textContent = an ? (ak ? (N(am) || {}).name || "" : "Sau khi nạp") : ""),
      g(a7),
      g(a8),
      a9.classList.toggle("hidden", !an),
      aa.el.classList.toggle("hidden", !an),
      aa.datGiaTri(u.state.zhenqi, Y),
      ab.classList.toggle("hidden", !an),
      an && k(ab, aj.tip.node, "tip"),
      ac.datChu(aj.start.textContent),
      ac.datTat(aj.start.disabled));
  }
  function ah() {
    (B.root.classList.toggle("mkm-an-qd", B.visible),
      G.root.classList.toggle("mkm-an-qd", G.visible),
      B.visible || G.visible ? (!X.mo && X.hien(), ag()) : X.mo && X.an());
  }
  for (let ai of [B.root, G.root])
    new MutationObserver(ah).observe(ai, { attributes: !0, attributeFilter: ["class"] });
  for (let aj of [B.body, G.body])
    new MutationObserver(ag).observe(aj, {
      attributes: !0,
      subtree: !0,
      childList: !0,
      characterData: !0,
    });
}
export { Z as dung };
