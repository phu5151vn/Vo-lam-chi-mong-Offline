import "./chunk-6W54ZZM5.js";
import { A as c, G as d, I as e, _ as f, r as g, s as h } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import {
  b as i,
  c as j,
  d as k,
  e as l,
  f as m,
  g as n,
  h as o,
  i as p,
  j as q,
  k as r,
  l as s,
  m as u,
  n as w,
  o as z,
  q as A,
  r as C,
} from "./chunk-XH76WUGV.js";
import { h as F } from "./chunk-D3UDVZZD.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import "./chunk-QFW2SN56.js";
import { i as H } from "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import { A as I } from "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
var D = 800,
  N = 668,
  $ = Math.round((1280 - D) / 2),
  E = 40,
  B = 37,
  gt = 33,
  ft = 85,
  vt = 81,
  V = { x: 450, y: 536, w: 380, h: 142 };
function Ct(K) {
  return new Promise((M) => {
    let O = document.createElement("link");
    ((O.rel = "stylesheet"),
      (O.href = I(K)),
      (O.onload = () => M(!0)),
      (O.onerror = () => M(!1)),
      document.head.appendChild(O));
  });
}
function bt(K) {
  let M = g("span", "mtutr-ib"),
    O = g("img", "mtutr-ic");
  return (
    (O.alt = ""),
    (O.draggable = !1),
    K > 0 ? ((O.src = F(K)), M.append(O)) : M.classList.add("is-trong"),
    O.addEventListener("error", () => M.classList.add("is-trong")),
    M
  );
}
function X(K) {
  let M = g("div", "mtutr-h");
  return (M.append(g("span", "", K)), M);
}
async function $t(W) {
  await Ct("css/m/tu-tran.css");
  for (let am of ["bang-tieu-de", "dong", "dong-bao", "dong-ket", "tieu-de"])
    new Image().src = I("img/brand/tt-" + am + ".webp");
  let { game: a0, bus: a1 } = W,
    a2 = a0.tuTran;
  if (!a2) return;
  let a3 = c({
    tieuDe: "Nguyên nhân tử trận",
    x: $,
    y: E,
    w: D,
    h: N,
    tieuDeW: 436,
    hoaVan: !1,
    ten: "mtutr",
  });
  (a3.cs.prepend(g("div", "mtutr-khung")), a3.el.classList.add("cho-art"));
  let a4 = new Image();
  ((a4.onload = a4.onerror = () => a3.el.classList.remove("cho-art")),
    (a4.src = I("img/brand/tt-khung-mobi.webp")));
  let a5 = h(g("div", "mtutr-vung"), { x: $ + B, y: E + ft, w: D - B - gt, h: N - ft - vt }),
    a6 = g("div", "mtutr-hd-o");
  a5.append(a6);
  let a7 = f({ vao: a5, ten: "mtutr-kd" }),
    a8 = a7.noi;
  (a8.classList.add("mtutr-cuon"),
    a3.el.append(a5, h(g("div", "mtutr-dv"), { x: $ + B, y: E + N - vt + 3, w: D - B - gt })));
  let a9 = e({
    chu: "Tự đóng khi hồi sinh",
    x: $ + 63,
    y: E + N - 58,
    bat: !0,
    onDoi: (an) => a2.datTick(an),
    vao: a3.el,
  });
  function aa(an, ao) {
    let ap = g("span", "mtutr-ten", l(an, ao));
    if (n(an, ao)) {
      ap.classList.add("is-link");
      let aq = an.people[ao].id;
      ap.addEventListener("click", () => a1.emit("look:open", { id: aq }));
    }
    return ap;
  }
  function ab() {
    let an = a2.rep;
    if (
      ((a8.textContent = ""), (a6.textContent = ""), a2.buoc >= 0 && an && a6.append(ac()), !an)
    ) {
      a7.capNhat();
      return;
    }
    let ao = g("div", "mtutr-k");
    ao.dataset.phan = "k";
    for (let aw of r(an))
      ao.append(aw.k === "ten" ? aa(an, aw.who) : g("span", aw.k ? "mtutr-" + aw.k : "", aw.t));
    let ap = s(an);
    (ap && ao.append(g("div", "mtutr-mota", ap)), a8.append(ao));
    let aq = X("Đòn cuối (" + an.hits.length + " đòn, tới lúc chết)");
    if (((aq.dataset.phan = "don"), a8.append(aq), an.hits.length > 0)) {
      let ax = g("div", "mtutr-hang mtutr-hd");
      (ax.append(
        g("span", "", "Giờ"),
        g("span"),
        g("span", "", "Chiêu / người đánh"),
        g("span", "", "Sát thương"),
        g("span", "", "Máu"),
      ),
        a8.append(ax));
    }
    (an.hits.forEach((ay, az) => {
      let aA = az === an.hits.length - 1,
        aB = g("div", "mtutr-hang mtutr-don" + (aA ? " is-kill" : ay.crit ? " is-crit" : "")),
        aC = g("div", "mtutr-s");
      aC.append(g("b", "", o(ay)));
      let aD = g("i");
      (aD.append(ay.who !== 255 ? aa(an, ay.who) : g("span", "", "Không rõ")),
        ay.mpt && aD.append(g("span", "", " · mất thủ")),
        aC.append(aD));
      let aE = g("div", "mtutr-d");
      (aE.append(g("b", "", i(ay.dmg)), g("i", "", q(ay))),
        aB.append(
          g("span", "mtutr-t", "-" + j(ay.ago) + "s"),
          bt(ay.icon),
          aC,
          aE,
          g("span", "mtutr-l" + (aA ? " is-chet" : ""), aA ? "Chết" : k(an, ay.hp) + "%"),
        ),
        a8.append(aB));
    }),
      a8.append(X("Hiệu ứng đang dính lúc chết")),
      an.buffs.length === 0 &&
        a8.append(g("div", "mtutr-mota", "Không dính hiệu ứng của người khác.")));
    for (let ay of an.buffs) {
      let az = g("div", "mtutr-fx"),
        aA = g("div", "mtutr-s");
      aA.append(g("b", "", ay.name));
      let aB = g("i", "", p(ay));
      (ay.who !== 255 && aB.append(aa(an, ay.who), g("span", "", "\x20(" + m(an, ay.who) + ")")),
        aA.append(aB),
        az.append(
          bt(ay.icon),
          aA,
          g("span", "mtutr-w", ay.left > 0 ? "còn " + j(ay.left) + "s" : ""),
        ),
        a8.append(az));
    }
    a8.append(
      X(
        "Sát thương nhận " +
          an.giay +
          " giây cuối, theo nguồn" +
          (an.srcCount > 1 ? "\x20(" + an.srcCount + " nguồn)" : ""),
      ),
    );
    let ar = A(an),
      as = ar.reduce((aC, aD) => Math.max(aC, aD.dmg), 1);
    for (let aC of ar) {
      let aD = g("div", "mtutr-ng" + (aC.kill ? " is-kill" : "") + (aC.rest ? " is-rest" : "")),
        aE = g("span", "mtutr-tn");
      aC.rest
        ? (aE.textContent = "và " + aC.rest + " nguồn khác")
        : (aE.append(aa(an, aC.who)), aC.kill && aE.append(g("em", "mtutr-kl", " · kết liễu")));
      let aF = g("span", "mtutr-bar"),
        aG = g("i", aC.kill ? "is-kill" : "");
      ((aG.style.width = Math.max(14, Math.round((aC.dmg * 100) / as)) + "%"),
        aF.append(aG),
        aD.append(aE, aF, g("span", "mtutr-n", i(aC.dmg) + "\x20(" + k(an, aC.dmg) + "%)")),
        a8.append(aD));
    }
    an.over > 0 &&
      a8.append(g("div", "mtutr-ft mtutr-du", "Trong đó dư " + i(an.over) + " sau khi hết máu."));
    let au = w(an);
    if (au) {
      let aH = g("div", "mtutr-gy", au);
      ((aH.dataset.phan = "gy"), a8.append(aH));
    }
    (a8.append(g("div", "mtutr-ft", z(an))),
      a7.capNhat(),
      a9.datBat(a2.tick()),
      a9.el.classList.toggle("is-hd", a2.buoc >= 0 && C[a2.buoc].phan === "tick"));
    let av = a2.buoc >= 0 ? a8.querySelector('[data-phan="' + C[a2.buoc].phan + "\x22]") : null;
    av &&
      (av.classList.add("is-hd"),
      C[a2.buoc].phan !== "k" && a7.vs.setOffset(Math.max(0, av.offsetTop - 40)));
  }
  function ac() {
    let an = a2.buoc,
      ao = g("div", "mtutr-hdan");
    ao.append(
      g("div", "mtutr-hd-t", "Hướng dẫn · Bước " + (an + 1) + "/" + C.length),
      g("div", "mtutr-hd-c", C[an].chu),
    );
    let ap = g("div", "mtutr-hd-n"),
      aq = an === C.length - 1,
      ar = d({
        chu: aq ? "Xong" : "Tiếp",
        kieu: "nho-vang",
        w: 155,
        h: 48,
        onBam: () => a2.datBuoc(aq ? -1 : an + 1),
      });
    if (((ar.style.position = "relative"), ap.append(ar), !aq)) {
      let as = d({ chu: "Bỏ qua", kieu: "nho", w: 155, h: 48, onBam: () => a2.datBuoc(-1) });
      ((as.style.position = "relative"), ap.append(as));
    }
    return (ao.append(ap), ao);
  }
  function ad() {
    (a3.hien(), ab());
  }
  let ae = new Map();
  function af() {
    return (
      [...document.querySelectorAll(".hsm-pk, .hsm-pb")].find(
        (an) => !an.classList.contains("hidden"),
      ) || null
    );
  }
  let ag = (an, ao) => {
      an.classList.contains("hidden") !== ao && an.classList.toggle("hidden", ao);
    },
    ah = !1,
    ai = null;
  function aj() {
    let an = a2.rep;
    if (!ah && (!an || !a2.dangChet)) return !1;
    let ao = af();
    ao !== ai && ((ai = ao), ao && a3.mo && H(a3.el));
    for (let [ar, as] of ae) ag(as.el, !an || !a2.dangChet || ar !== ao);
    if (((ah = !!(ao && an && a2.dangChet)), !ah)) return !!ao;
    let ap = ae.get(ao);
    if (!ap) {
      let au = h(g("div", "mtutr-tom"), V);
      ao.append(au);
      let av = g("div", "mtutr-tom-1"),
        aw = g("div", "mtutr-tom-2");
      (au.append(av, aw),
        d({
          chu: "Chi tiết",
          kieu: "nho",
          x: (V.w - 36 - 150) / 2,
          y: V.h - 22 - 40,
          w: 150,
          h: 40,
          vao: au,
          onBam: ad,
        }),
        (ap = { el: au, l1: av, l2: aw }),
        ae.set(ao, ap));
    }
    let aq = u(an);
    return (
      (ap.l1.textContent !== aq.l1 || ap.l2.textContent !== aq.l2) &&
        ((ap.l1.textContent = aq.l1), (ap.l2.textContent = aq.l2)),
      ag(ap.el, !1),
      !0
    );
  }
  let ak = 0,
    al = -1;
  (a2.nghe(() => {
    (a2.mo ? a3.mo && (a2.buoc !== al && ((al = a2.buoc), ab()), a9.datBat(a2.tick())) : a3.an(),
      aj());
  }),
    a1.on("tutran:shown", (an) => {
      if ((a3.an(), clearTimeout(ak), an && an.guide)) {
        ((al = a2.buoc), ad());
        return;
      }
      ak = setTimeout(() => {
        !aj() && a2.dangChet && ad();
      }, 400);
    }),
    new MutationObserver(() => aj()).observe(W.ui, {
      subtree: !0,
      attributes: !0,
      attributeFilter: ["class"],
      childList: !0,
    }));
}
export { $t as dung };
