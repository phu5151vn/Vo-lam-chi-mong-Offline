import { b, d, e, f as h, i } from "./chunk-WS2AYYTH.js";
import { f as j } from "./chunk-6W54ZZM5.js";
import { A as m, D as n, G as o, Y as q, r, s } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import { u as t } from "./chunk-XED3VBF3.js";
import "./chunk-OHRQIGPL.js";
import "./chunk-QFW2SN56.js";
import "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
function B(y) {
  let z = {};
  if ((y.bus.emit("channel:m-noi", z), !z.dat)) return;
  y.addStyle("css/m/the-may.css");
  let A = m({
      tieuDe: "Chuyển kênh",
      x: 300,
      y: 82,
      w: 680,
      h: 560,
      tieuDeW: 300,
      ten: "mkn-kenh",
    }),
    E = s(r("div", "mkm-dau"), { x: 330, y: 134, w: 620, h: 34 });
  (A.el.append(E), n({ x: 322, y: 176, w: 636, h: 318, vao: A.el }));
  let F = null,
    G = o({
      chu: "Chuyển kênh",
      kieu: "vang",
      x: 500,
      y: 544,
      w: 280,
      h: 65,
      vao: A.el,
      onBam: () => {
        F && (A.an(), z.doi(F.id));
      },
    }),
    H = j({
      x: 330,
      y: 186,
      w: 625,
      h: 298,
      dongCao: 90,
      khe: 10,
      kieu: "tron",
      ds: [],
      vao: A.el,
      veDong: (I, J, K) =>
        I.forEach((N, O) => {
          let P = [];
          (N.here && P.push({ chu: "Đang ở", lop: "vua" }),
            N.mobile && P.push({ chu: "Điện thoại", lop: "dt" }));
          let Q = Math.min(4, Math.max(1, N.status | 0)),
            R = d({
              x: O * 304,
              y: 0,
              w: 292,
              h: 90,
              ten: N.name,
              lop: b[Q],
              tt: (t[Q] || t[1]).text,
              nhan: P,
              tat: !N.enabled,
              chon: !!F && F.id === N.id,
            });
          (R.classList.add("mkn-the"),
            e(R, h(Q)),
            R.addEventListener("click", () => {
              if (!N.enabled) {
                q(N.here ? "Bạn đang ở kênh này" : "Kênh đã đầy, mời chọn kênh khác");
                return;
              }
              F = N;
              for (let T of A.el.querySelectorAll(".mkn-the"))
                T.classList.toggle("is-chon", T === R);
              (G.datChu("Chuyển sang " + N.name), G.datTat(!1));
            }),
            K.append(R));
        }),
    });
  (A.el.append(i({ x: 330, y: 504 }, "Đổi kênh giữ nguyên bản đồ, vị trí. Kênh ", " vắng người.")),
    z.dat((I) => {
      if (!I) {
        A.an();
        return;
      }
      if (((E.textContent = I.tenMay || ""), I.dangO)) {
        let K = r("small", "", I.tenMay ? "· đang ở " : "đang ở ");
        (K.append(r("b", "", I.dangO)), E.append(K));
      }
      ((F = null), G.datChu("Chuyển kênh"), G.datTat(!0));
      let J = [];
      for (let N = 0; N < I.items.length; N += 2) J.push(I.items.slice(N, N + 2));
      (H.datDs(J), A.hien());
    }),
    y.bus.on("self:channel", () => A.an()),
    y.bus.on("self:info", () => A.an()));
}
export { B as dung };
