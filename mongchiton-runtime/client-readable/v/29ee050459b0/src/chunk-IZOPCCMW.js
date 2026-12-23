import { A as d, G as e, r as g, s as i } from "./chunk-UM5DAVOV.js";
import { A as j } from "./chunk-DUIZS5LM.js";
var m = null;
function f() {
  return (
    m ||
      (m = new Promise((k) => {
        let l = document.createElement("link");
        ((l.rel = "stylesheet"),
          (l.href = j("css/m/nhiem-vu.css")),
          (l.onload = () => k(!0)),
          (l.onerror = () => k(!1)),
          document.head.appendChild(l));
      })),
    m
  );
}
function v(k) {
  let q = d({
    tieuDe: k.tieu,
    x: 404,
    y: 210,
    w: 473,
    h: 300,
    tieuDeW: 309,
    hoaVan: !1,
    dong: k.coX !== !1,
    ten: "nvm nvm-hop-hoi",
    onDong: () => k.onDong && k.onDong(),
  });
  ((q.el.dataset.stack = "modal"),
    (q.el.style.zIndex = "54"),
    q.el.insertBefore(g("div", "mk-che"), q.el.firstChild));
  let u = i(g("div", "mk-bang"), { x: 424, y: 254, w: 433, h: 151 }),
    w = g("div", "nvm-hop-noi"),
    x = g("div", "nvm-hop-tren");
  for (let z of k.lines.filter((A) => !A.do)) x.append(g("div", "nvm-hop-dong", z.text));
  w.append(x);
  let y = k.lines.filter((A) => A.do);
  if (y.length > 0) {
    w.append(g("div", "nvm-hop-ke"));
    let A = g("div", "nvm-hop-duoi");
    for (let B of y) A.append(g("div", "nvm-hop-dong nvm-hop-do", B.text));
    w.append(A);
  }
  return (
    u.append(w),
    q.them(u),
    k.nuts.slice(0, 2).forEach((C, D) => {
      q.them(
        e({
          kieu: D === 0 ? "vang" : "to",
          chu: C.chu,
          x: k.nuts.length > 1 ? 431 + D * 219 : 541,
          y: 425,
          w: 200,
          onBam: () => {
            (q.huy(), C.onBam());
          },
        }),
      );
    }),
    q.hien(),
    q
  );
}
export { f as a, v as b };
