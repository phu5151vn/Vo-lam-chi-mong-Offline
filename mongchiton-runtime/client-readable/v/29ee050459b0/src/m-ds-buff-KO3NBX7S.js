import { b as d } from "./chunk-KDVI6ZH6.js";
import "./chunk-6L6UKGVE.js";
import { c as e, f } from "./chunk-6W54ZZM5.js";
import { A as g, D as h, r as i } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import "./chunk-ITYIC45W.js";
import "./chunk-7CPKDRQF.js";
import "./chunk-RPVXSAR3.js";
import "./chunk-D5GGIKYQ.js";
import "./chunk-ELALRHQF.js";
import "./chunk-ZV2QBOJD.js";
import "./chunk-JCWZ3BKM.js";
import "./chunk-FFIQRTQH.js";
import "./chunk-IBJSLRJ3.js";
import "./chunk-HVJ2L7BF.js";
import "./chunk-TZDWASHL.js";
import { b, c as j, d as k, e as m, g as n, h as o } from "./chunk-D3UDVZZD.js";
import "./chunk-L5SNZHSO.js";
import "./chunk-4R5XLBLK.js";
import "./chunk-KSZHFDRR.js";
import "./chunk-6KYLOUH7.js";
import "./chunk-6XJ2E2W6.js";
import "./chunk-HROAJWRT.js";
import "./chunk-UHNAHVYH.js";
import "./chunk-KWP3NJEU.js";
import "./chunk-PI46AC43.js";
import "./chunk-77CHULEZ.js";
import "./chunk-2M2MKVLJ.js";
import "./chunk-NOBUJN2N.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import "./chunk-XED3VBF3.js";
import "./chunk-OHRQIGPL.js";
import "./chunk-R5MHLD4X.js";
import "./chunk-QFW2SN56.js";
import "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-26ITAE6M.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
var I = b["ItemTipData#剩余时间"];
function U(q) {
  q.addStyle("css/m/ds-buff.css");
  let s = g({ tieuDe: j, x: 260, y: 90, w: 760, h: 560, tieuDeW: 385, ten: "mdb" });
  h({ x: 280, y: 135, w: 720, h: 495, vao: s.el });
  let t = f({
      x: 290,
      y: 145,
      w: 700,
      h: 475,
      dongCao: 80,
      khe: 6,
      ds: [],
      vao: s.el,
      veDong(N, O, P) {
        (P.classList.add("mdb-dong"),
          (P.style.height = "auto"),
          (P.dataset.id = String(N.id)),
          e({ x: 10, y: 10, co: 60, hinh: N.icon > 0 ? o(N.icon) : "", vao: P }).el.classList.add(
            "mdb-o",
          ));
        let Q = i("div", "mdb-chu");
        (N.rows.forEach((V, W) => {
          let X = i("div", W === 0 ? "mdb-ten" : "mdb-dong-chu", V.text);
          ((X.style.color = V.color),
            V.kind === "left" && X.classList.add("mdb-left"),
            Q.append(X));
        }),
          P.append(Q, i("div", "mdb-gio", N.gio)));
      },
    }),
    z = -1,
    B = -1,
    F = () => q.game.buffBar,
    G = () => performance.now(),
    H = (N, O) => (N.span > 0 && N.endAt > O ? d(N.endAt - O) : ""),
    J = () => (F() ? F().store.bar.filter((N) => (N.flags & 4) !== 0) : []);
  function K() {
    let N = F().store;
    ((z = N.selfRev), (B = N.textRev));
    let O = G(),
      P = J().map((V) => {
        let W = N.texts.get(V.id);
        W || N.ask(V.id);
        let X = n(V.id, k(V, W, O, Date.now(), N.tips.get(V.id))).filter(
          (Y) => !Y.text.startsWith(I),
        );
        return { id: V.id, icon: V.icon || (W ? W.icon : 0), rows: X, b: V, gio: H(V, O) };
      });
    t.datDs(P, !0);
    let Q = t.rows.length > 0 ? t.rows[0].parentNode : null;
    return (Q && t.vs.update(Q.offsetHeight, !0), P);
  }
  let M = [];
  (setInterval(() => {
    if (!s.mo || !F()) return;
    let N = F().store;
    if ((N.selfRev !== z || N.textRev !== B) && ((M = K()), M.length === 0)) {
      s.an();
      return;
    }
    let O = G();
    M.forEach((P, Q) => {
      let V = t.rows[Q] && t.rows[Q].querySelector(".mdb-gio"),
        W = H(P.b, O);
      V && V.textContent !== W && (V.textContent = W);
      let X = t.rows[Q] && t.rows[Q].querySelector(".mdb-left");
      if (X) {
        let Y = m(P.b, O);
        (Y && X.textContent !== Y && (X.textContent = Y), (X.style.display = Y ? "" : "none"));
      }
    });
  }, 500),
    q.bus.on("buff:m-ds", () => {
      F() && (s.hien(), (M = K()), M.length === 0 && s.an());
    }));
}
export { U as dung };
