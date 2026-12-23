import { A as d, C as e, D as h, r as i, s as j } from "./chunk-UM5DAVOV.js";
import { a as k } from "./chunk-7VKXULTS.js";
function O(l) {
  let m = {};
  l.bus.emit("attr:m-noi", m);
  let n = {};
  (l.bus.emit("hoangdao:m-noi", n),
    !(!m.panel || !n.page) &&
      (l.addStyle("css/m/hoang-dao.css"),
      L(n.page, n.charWin, n.tab, m.panel, "mhd-win", "mhd-an")));
}
function D(l, m) {
  let n = m.view("hoangdao"),
    o = m.win.tabs.items.get("hoangdao");
  return !n || !o
    ? !1
    : (l.addStyle("css/m/hoang-dao.css"),
      L(n.m.page, m.win.root, o.button, m.panel, "mhd-win mhd-xem", "mhd-an"),
      !0);
}
function L(n, o, q, v, z, A) {
  let B = d({
    tieuDe: k["人物属性"],
    x: 84,
    y: 51,
    w: 1108,
    h: 625,
    tieuDeW: 385,
    ten: z,
    onDong: () => v.close(),
  });
  (h({ x: 94, y: 132, w: 1088, h: 534, vao: B.el }),
    h({ x: 850, y: 148, w: 326, h: 502, vao: B.el }));
  let E = j(i("div", "mhd-abs"), { x: 0, y: 0, w: 0, h: 0 });
  B.el.append(E);
  let F = () => {
      E.textContent = "";
      let J = [...o.querySelectorAll(".cp-menu > .cp-menu-btn")].filter(
          (Q) => !Q.classList.contains("hidden"),
        ),
        K = [...v.root.querySelectorAll(".wp-tabs > button")].filter(
          (Q) => !Q.classList.contains("hidden"),
        ),
        M = (Q) => (Q.textContent || "").trim(),
        N = e({
          ds: J.map(M),
          x: 104,
          y: 142,
          kieu: "trai",
          vao: E,
          chon: Math.max(0, J.indexOf(q)),
          onChon: (Q) => {
            (N.datChon(Math.max(0, J.indexOf(q))), J[Q] !== q && J[Q].click());
          },
        });
      J.forEach((Q, R) => {
        Q.dataset.ct && N.nodes[R] && (N.nodes[R].dataset.ct = Q.dataset.ct);
      });
      let P = e({
        ds: K.length ? K.map(M) : [k["角色"]],
        x: K.length > 2 ? 369 : 459.5,
        y: 84,
        kieu: "ngang",
        vao: E,
        onChon: (Q) => {
          (P.datChon(0), K[Q] && K[Q].click());
        },
      });
    },
    G = j(i("div", "mhd-khung"), { x: 330, y: 140, w: 852, h: 518 });
  (G.append(n.root), B.el.append(G));
  let H = new Set(),
    I = () => {
      let J =
        !o.classList.contains("hidden") &&
        n.visible &&
        !o.classList.contains("kf-on") &&
        !o.classList.contains("wp-on");
      if ((o.classList.toggle(A, J), J && !B.mo ? (F(), B.hien()) : !J && B.mo && B.an(), J)) {
        let K = parseInt(B.el.style.zIndex, 10);
        for (let M of document.querySelectorAll(".mk-frame:not(.hidden):not(.mk-full)"))
          M !== B.el && parseInt(M.style.zIndex, 10) < K && (M.classList.add(A), H.add(M));
      } else (H.forEach((N) => N.classList.remove(A)), H.clear());
    };
  (new MutationObserver(I).observe(o, { attributes: !0, attributeFilter: ["class"] }),
    new MutationObserver(I).observe(n.root, { attributes: !0, attributeFilter: ["class"] }),
    I());
}
export { O as a, D as b, L as c };
