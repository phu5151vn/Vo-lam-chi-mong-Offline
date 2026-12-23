import "./chunk-6W54ZZM5.js";
import { A as d, r as e, s as g, t as h, v as j, w as k } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { b as l, c as n, d as o, e as p, f as q } from "./chunk-EQ3L5OSJ.js";
import "./chunk-Q5AQQHQ5.js";
import "./chunk-TALRHGFH.js";
import "./chunk-77CHULEZ.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import "./chunk-QFW2SN56.js";
import { j as r } from "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
var H = {
    1: "排名                      玩家名称                                 战斗力值",
    2: "排名                      玩家名称                                 等级",
    3: "排名                      玩家名称                                 成就",
    4: "排名                      玩家名称                                 境界",
  },
  P = (s) =>
    (l[H[s]] || "")
      .split(/\s{2,}/)
      .map((t) => t.trim())
      .filter(Boolean);
function w(s, t, v, y, z, B, F) {
  let G = g(e("div", "mxh-t " + (v || ""), t), { x: y, y: z, w: B, h: F });
  return (s.append(G), G);
}
function f(s, t, v, y, z, B, F, G) {
  let J = j(k(e("button", "mxh-nut mxh-i-" + t, v), B, F));
  return (
    (J.type = "button"),
    g(J, { x: y, y: z, w: B, h: F }),
    J.addEventListener("click", () => G()),
    s.append(J),
    J
  );
}
function I(s) {
  let { bus: t, socket: y } = s;
  s.addStyle("css/m/xep-hang.css");
  let z = null,
    B = 1,
    F = 1,
    G = 1,
    J = {},
    K = (Q, R) => y.send(2700, (T) => T.u8(Q).u16(Math.max(1, R | 0)));
  function M() {
    z = d({ tieuDe: l["排行榜"], x: 292, y: 34, w: 677, h: 674, tieuDeW: 385, ten: "mxh-dua-top" });
    let Q = z.el;
    (Q.append(g(e("div", "mxh-i mxh-i-dt-nen"), { x: 312, y: 115, w: 637, h: 573 })),
      (J.tabs = n.map(([R, T], U) => {
        let V = k(e("button", "mxh-nut mxh-dt-the"), 158.5, 50, { x: 1 });
        return (
          (V.type = "button"),
          g(V, { x: 312 + 159.5 * U, y: 67, w: 158.5, h: 50 }),
          V.append(h(T, "the")),
          V.addEventListener("click", () => K(R, 1)),
          Q.append(V),
          { id: R, b: V }
        );
      })),
      (J.head = [
        [333, 80],
        [423, 317],
        [740, 200],
      ].map(([R, T]) => w(Q, "", "mxh-ngoc mxh-giua", R, 129.5, T, 27))),
      (J.rows = []));
    for (let R = 0; R < 10; R++) {
      let T = g(e("div", "mxh-dt-dong hidden"), { x: 323, y: 163 + 41 * R, w: 617, h: 36 }),
        U = [
          [0, 100, "mxh-so"],
          [100, 317, ""],
          [417, 200, "mxh-so"],
        ].map(([V, W, X]) => {
          let Y = g(e("span", "mxh-o " + X), { x: V, y: 0, w: W, h: 36 });
          return (T.append(Y), Y);
        });
      (Q.append(T), J.rows.push({ node: T, cells: U }));
    }
    ((J.mine = g(e("div", "mxh-t mxh-giua"), { x: 323, y: 587, w: 320, h: 27 })),
      Q.append(J.mine),
      w(Q, o, "mxh-mo-ta mxh-xanh", 650, 578, 280, 44),
      (J.days = g(e("div", "mxh-t mxh-xanh mxh-nho mxh-giua"), { x: 312, y: 644, w: 195, h: 27 })),
      Q.append(J.days),
      (J.first = f(Q, "dt-vuong", l["首页"], 513, 639, 45, 39, () => K(B, 1))),
      (J.prev = f(Q, "dt-lui", "", 568, 641, 17.5, 35, () => K(B, F - 1))),
      Q.append(g(e("div", "mxh-trang-o"), { x: 599.5, y: 643.5, w: 80, h: 30 })),
      (J.page = w(Q, "1/1", "mxh-so mxh-vang mxh-giua", 599.5, 647.5, 80, 22)),
      (J.next = f(Q, "dt-toi", "", 695.5, 641, 17.5, 35, () => K(B, F + 1))),
      (J.last = f(Q, "dt-vuong", l["尾页"], 724, 639, 45, 39, () => K(B, G))),
      N({ board: 1, state: 0, days: 0, start: 0, end: 0, page: 1, pages: 1, rows: [], self: 0 }));
  }
  function N(Q) {
    ((B = Q.board), (F = Math.max(1, Q.page)), (G = Math.max(1, Q.pages)));
    for (let R of J.tabs) {
      let T = R.id === Q.board;
      R.b.classList.toggle("is-chon", T);
      let U = R.b.querySelector(".mk-chu");
      U && (U.className = "mk-chu mk-chu--the" + (T ? "-chon" : ""));
    }
    (P(Q.board).forEach((V, W) => {
      J.head[W] && (J.head[W].textContent = V);
    }),
      (J.page.textContent = F + "/" + G),
      (J.mine.textContent = ""),
      J.mine.append(
        e("span", "mxh-ngoc", l["当前排名："] + "\x20"),
        e("span", "mxh-so mxh-vang", Q.self > 0 ? String(Q.self) : l["未上榜"]),
      ),
      (J.days.textContent = ""),
      J.days.append(
        l["开服天数："] + "\x20",
        e("span", "mxh-so", String(Q.days)),
        "\x20" + l["天"],
      ),
      (J.first.disabled = J.prev.disabled = F <= 1),
      (J.next.disabled = J.last.disabled = F >= G),
      J.rows.forEach((V, W) => {
        let X = Q.rows[W];
        (V.node.classList.toggle("hidden", !X),
          X &&
            (V.node.classList.toggle("is-top1", X.rank === 1),
            V.node.classList.toggle("is-top3", X.rank === 2 || X.rank === 3),
            (V.cells[0].textContent = String(X.rank)),
            (V.cells[1].textContent = p(X.name)),
            (V.cells[2].textContent = q(X.value))));
      }));
  }
  (t.on("hud:button", (Q) => {
    !Q ||
      Q.name !== "yn-rank" ||
      Q.handled ||
      ((Q.handled = !0),
      z || M(),
      z.mo && r(z.el) ? z.hien() : z.mo ? z.an() : (z.hien(), K(1, 1)));
  }),
    t.on("duatop:page", (Q) => {
      z && z.mo && N(Q);
    }),
    t.on("self:info", () => z && z.an()));
}
export { I as dung };
