import { a as c, b as d, c as f, e as g } from "./chunk-VQVEMPXV.js";
import { f as i } from "./chunk-6W54ZZM5.js";
import { A as j, G as k, r as l, s as m, t as n, u as o, w as p } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import "./chunk-7CPKDRQF.js";
import { b as q } from "./chunk-TLZ6FIUP.js";
import { b as r } from "./chunk-VUCO5WI4.js";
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
import "./chunk-WOT6VMZA.js";
var P = 12,
  U = 5;
function W(s, t) {
  let u = t === 1,
    x = l("div", "msx-gt");
  (m(x, { x: 0, y: 0, w: 1280, h: 720 }),
    x.append(
      m(l("div", "msx-nen msx-nen--" + (u ? "song-tu" : "tri-lieu")), {
        x: 126,
        y: 180,
        w: 360,
        h: u ? 388 : 338,
      }),
    ));
  let z = m(l("div", "msx-tieu"), { x: 206, y: 156, w: 200, h: 60 }),
    B = n("", "tieu-de");
  (z.append(B), x.append(z));
  let D = m(l("div", "msx-slab msx-vang"), { x: 146, y: 227, w: 320.5, h: 50 }),
    E = m(l("div", "msx-slab msx-xanh"), { x: 146, y: 299, w: 320.5, h: 50 });
  (x.append(D, E),
    x.append(
      m(l("div", "msx-gach" + (u ? " msx-gach--hinh" : "")), { x: 146, y: 287.5, w: 320.5, h: 1 }),
    ),
    x.append(m(l("div", "msx-gach"), { x: 146, y: 359.5, w: 320.5, h: 1 })));
  let F = m(l("div", "msx-chuy"), { x: 146, y: 371, w: 320.5, h: 27 }),
    J = i({
      x: 146,
      y: 398,
      w: 346,
      h: u ? 150 : 100,
      rong: 320.5,
      dongCao: 25,
      kieu: "tron",
      ds: [],
      veDong(N, O, R) {
        (R.classList.add("msx-muc-dong"),
          (R.style.height = "auto"),
          (R.style.alignItems = "flex-start"),
          R.append(l("span", "msx-muc-so", O + 1 + "."), l("span", "msx-muc-chu", N)));
      },
    });
  return (
    J.el.classList.add("msx-muc"),
    x.append(F, J.el),
    s.append(x),
    {
      el: x,
      ve(N) {
        let O = N.gioiThieu;
        (o(B, O.tieuDe),
          (D.textContent = O.y1),
          (E.textContent = O.y2),
          (F.textContent = O.chuY),
          x.classList.toggle("is-mo", !!N.gtMo));
      },
      noi(N) {
        J.datDs(N.gioiThieu.muc);
      },
    }
  );
}
function H(u) {
  let x = null,
    z = u === 1,
    B = j({
      tieuDe: "",
      x: 495,
      y: 94,
      w: 510,
      h: 548,
      tieuDeW: 288,
      ten: "mhh msx msx-" + (z ? "song-tu" : "tri-lieu"),
      onDong: () => x && x.dong(),
    }),
    D = B.el,
    F = W(D, u);
  d(D, "nen-tim", 515, 144, 470, 418);
  let J = f(D, "", "mhh-ten-anh", 540, 160.5, 96),
    N = m(l("input", "mhh-tam-trang mhh-o-nhap"), { x: 646, y: 160, w: 209, h: 28 });
  ((N.type = "text"),
    (N.maxLength = P),
    g(N),
    N.addEventListener("keydown", (a8) => {
      a8.key === "Enter" && x && (N.blur(), x.tim(N.value));
    }),
    D.append(N));
  let R = k({
      chu: "",
      kieu: "nho",
      x: 865,
      y: 154,
      w: 96,
      h: 40,
      vao: D,
      onBam: () => x && x.tim(N.value),
    }),
    V = [
      [535, 180],
      [735, 80],
      [825, 150],
    ].map(([a8, a9]) => f(D, "", "mhh-ngoc mhh-giua", a8, 228.5, a9)),
    Z = [];
  for (let a8 = 0; a8 < U; a8++) {
    let a9 = m(l("div", "mhh-dong mhh-tim-dong hidden"), {
        x: 525,
        y: 262 + a8 * 48,
        w: 450,
        h: 43,
      }),
      aa = [
        [0, 200],
        [200, 100],
        [300, 150],
      ].map(([ab, ac]) => {
        let ad = m(l("div", "mhh-o"), { x: ab, w: ac }),
          ae = l("span", "mhh-t mhh-cat" + (ab === 200 ? " mhh-so" : ""));
        return (ad.append(ae), a9.append(ad), ae);
      });
    ((a9.dataset.vlTap = "1"),
      a9.addEventListener("click", () => x && x.rows[a8] && x.chon(a8)),
      D.append(a9),
      Z.push({ row: a9, cells: aa }));
  }
  let a0 = m(l("button", "mhh-mui mhh-mui--trai"), { x: 677.5, y: 517 }),
    a1 = m(l("button", "mhh-mui mhh-mui--phai"), { x: 805, y: 517 });
  for (let [ab, ac] of [
    [a0, -1],
    [a1, 1],
  ])
    ((ab.type = "button"),
      p(ab, 17.5, 35, { x: 15 }),
      ab.addEventListener("click", () => x && x.lat(ac)),
      D.append(ab));
  d(D, "o-trang", 710, 519.5, 80, 30);
  let a2 = f(D, "1", "mhh-so mhh-ngoc mhh-giua", 710, 523.5, 80, 22),
    a3 = k({
      chu: "",
      kieu: "nho",
      x: 515,
      y: 582,
      w: 148,
      h: 40,
      vao: D,
      khe: { x: 10 },
      onBam: () => x && x.xem(),
    }),
    a4 = z
      ? k({
          chu: "",
          kieu: "nho",
          x: 673,
          y: 582,
          w: 149,
          h: 40,
          vao: D,
          khe: { x: 10 },
          onBam: () => x && x.doiGT(),
        })
      : null,
    a5 = k({
      chu: "",
      kieu: "nho-vang",
      x: 832,
      y: 582,
      w: 149,
      h: 40,
      vao: D,
      khe: { x: 10 },
      onBam: () => x && x.batDau(),
    }),
    a6 = !1;
  function a7(ad) {
    if (((x = ad), !a6)) {
      a6 = !0;
      let af = ad.nhan;
      (B.tieuDe(ad.tieuDe),
        (J.textContent = af.ten),
        (N.placeholder = af.goiY),
        R.datChu(af.tra),
        V.forEach((ag, ah) => {
          ag.textContent = af.cot[ah];
        }),
        a3.datChu(af.xem),
        a4 && a4.datChu(af.gt),
        a5.datChu(af.batDau));
    }
    (F.ve(ad),
      Z.forEach((ag, ah) => {
        let ai = ad.rows[ah];
        (ag.row.classList.toggle("hidden", !ai),
          ag.row.classList.toggle("is-chon", !!ai && ah === ad.selected),
          ai &&
            ((ag.cells[0].textContent = ai.name),
            (ag.cells[1].textContent = String(ai.level)),
            (ag.cells[2].textContent = r(ai.party))));
      }));
    let ae = ad.rows.length === 0;
    (a3.datTat(ae),
      a5.datTat(ae),
      (a2.textContent = String(ad.page)),
      a0.classList.toggle("is-tat", ad.page <= 1));
  }
  return {
    w: B,
    mo(ad) {
      ((N.value = ad.ten), a7(ad), B.hien(), F.noi(ad));
    },
    ve: a7,
    dong() {
      B.an();
    },
  };
}
function Q(s) {
  (c(s), s.addStyle("css/m/song-tu.css"));
  let t = { 1: H(1), 2: H(2) };
  q.dazuo = {
    mo: (u, w) => t[u].mo(w),
    ve: (u, w) => t[u].ve(w),
    dong: (u) => t[u].dong(),
    goc: (u) => t[u].w.el,
  };
}
export { Q as dung };
