import { b as f, e as i, f as j, g as l } from "./chunk-LX7VVA3Q.js";
import { c as m } from "./chunk-CLAKDWB6.js";
import "./chunk-JVBNFMXD.js";
import "./chunk-JXYCFMD2.js";
import { b as n } from "./chunk-6W54ZZM5.js";
import { A as o, G as q, W as r, r as s, s as t, w as u } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { a as z, b as A, c as B } from "./chunk-G3EORUUW.js";
import "./chunk-UVAPVEH3.js";
import "./chunk-VCEALJVB.js";
import "./chunk-MCIXRWYT.js";
import "./chunk-IERPFVGK.js";
import "./chunk-OONJQ7AF.js";
import "./chunk-XMENDNK5.js";
import "./chunk-Q5AQQHQ5.js";
import "./chunk-Y43BGIS7.js";
import "./chunk-U2XBSUAT.js";
import "./chunk-2RNPHYRH.js";
import "./chunk-KBIIUWAQ.js";
import "./chunk-NYNBJRZB.js";
import "./chunk-VJNV44KA.js";
import "./chunk-ASOPM3FN.js";
import "./chunk-QMGGJAR7.js";
import "./chunk-NR7G7JTR.js";
import "./chunk-TALRHGFH.js";
import "./chunk-PZ2RIQ5K.js";
import "./chunk-SQGTAHHV.js";
import "./chunk-4R5XLBLK.js";
import "./chunk-HROAJWRT.js";
import "./chunk-UHNAHVYH.js";
import "./chunk-KWP3NJEU.js";
import "./chunk-PI46AC43.js";
import "./chunk-77CHULEZ.js";
import "./chunk-NOBUJN2N.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import "./chunk-R5MHLD4X.js";
import "./chunk-QFW2SN56.js";
import "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
function H(E) {
  let F = {};
  (E.bus.emit("partychange:m-noi", F),
    F.api ? L(E, F.api) : E.bus.on("partychange:ready", (G) => L(E, G)));
}
function L(E, F) {
  (E.addStyle("css/m/ttb.css"),
    E.addStyle("css/m/doi-phai.css"),
    I(F.party),
    R(E, F.equip, F.items));
}
function I(E) {
  let F = o({
      tieuDe: B.title,
      x: 175,
      y: 70,
      w: 930,
      h: 580,
      tieuDeW: 300,
      ten: "mdp-phai",
      onDong: () => E.close(),
    }),
    G = F.el;
  ((G.dataset.stack = "modal"), m(F), f(G, B.pick, "ttb-trang", 215, 132, 500, 27));
  let J = [0, 1, 2].map((P) => {
    let Q = t(s("button", "mdp-cot"), { x: 215 + 290 * P, y: 165, w: 270, h: 382 });
    return (
      (Q.type = "button"),
      u(Q, 270, 382),
      Q.addEventListener("click", () => E.onCol(P)),
      G.append(Q),
      Q
    );
  });
  f(G, B.same, "ttb-do", 215, 572, 380, 27);
  let K = q({ kieu: "to", chu: B.ok, x: 540, y: 560, vao: G, onBam: () => E.onOk() }),
    M = t(s("button", "mdp-gt", B.intro), { x: 960, y: 572, w: 110, h: 27 });
  ((M.type = "button"),
    u(M, 110, 27),
    M.addEventListener("click", () => r({ tieuDe: B.intro, chu: B.introTip, huy: null })),
    G.append(M));
  function N() {
    (J.forEach((P, Q) => {
      let S = E.list[Q];
      ((P.className =
        "mdp-cot" +
        (S ? " pc-party-" + S.party : "") +
        (S && !S.open ? " pc-closed" : "") +
        (S && S.party === E.selected ? " is-sel" : "")),
        P.setAttribute("aria-label", S ? A[S.party] : ""));
    }),
      K.datTat(E.selected === 0));
  }
  (l(E.root, () => E.visible, F, N), i(E.root, N));
}
function R(F, G, J) {
  let K = o({
      tieuDe: B.title,
      x: 425,
      y: 70,
      w: 430,
      h: 590,
      tieuDeW: 260,
      ten: "mdp-tb",
      onDong: () => G.close(),
    }),
    N = K.el;
  ((N.dataset.stack = "modal"), m(K), f(N, B.eqTop, "ttb-xanh ttb-giua", 440, 130, 400, 27));
  let Q = [1, 2, 3, 4, 5, 6].map((a1, a2) =>
      q({
        kieu: "nho",
        chu: A[a1],
        x: 445 + 130 * (a2 % 3),
        y: 165 + 48 * Math.floor(a2 / 3),
        w: 120,
        khe: { x: 10, y: 8 },
        vao: N,
        onBam: () => G.onParty(a1),
      }),
    ),
    S = q({ kieu: "nho-vang", x: 545, y: 270, w: 190, vao: N, onBam: () => G.onPut() }),
    U = j(N, 480, 330, 0),
    V = j(N, 720, 330, 0);
  N.append(t(s("div", "mdp-mui"), { x: 560, y: 356, w: 130, h: 8 }));
  let W = j(N, 450, 445, 0),
    X = f(N, "", "ttb-trang mdp-gia", 530, 430, 310, 120),
    Y = q({ kieu: "to", chu: B.eqStart, x: 540, y: 572, vao: N, onBam: () => G.onStart() });
  function Z() {
    let a1 = J.store;
    (Q.forEach((a6, a7) => a6.classList.toggle("mdp-chon", G.party === a7 + 1)),
      S.datChu(G.putBtn.textContent));
    let a2 = G.slot ? a1.slots.get(G.slot) : null;
    U.dat(a2 ? a1.def(a2.id) : void 0, a2);
    let a3 = G.info ? a1.def(G.info.next) : void 0;
    V.dat(a3, a3 && a2 ? Object.assign({}, a2, { id: G.info.next }) : null);
    let a4 = G.info ? G.info.count : 0,
      a5 = a1.countOf(z);
    (W.dat(a1.def(z), { count: a5, quality: 1, bind: !1 }, a5 < Math.max(a4, 1)),
      (X.textContent = (a1.nameOf(z) || "") + "\x0a" + G.cost.textContent),
      Y.datTat(G.startBtn.disabled));
  }
  let a0 = () => N.classList.toggle("mdp-lui", K.mo && F.ui.classList.contains("it-mode-pick"));
  (new MutationObserver(a0).observe(F.ui, { attributes: !0, attributeFilter: ["class"] }),
    n(N, (a1, a2) => a1 === "tui" && G.setEquip(a2)),
    l(
      G.root,
      () => G.visible,
      K,
      () => {
        (Z(), a0());
      },
    ),
    i(G.root, Z));
}
export { H as dung };
