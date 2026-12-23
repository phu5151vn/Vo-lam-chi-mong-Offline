import { a as c, c as e } from "./chunk-2JZK73XR.js";
import {
  a as f,
  b as g,
  c as h,
  d as i,
  f as j,
  g as k,
  h as l,
  i as m,
  j as n,
} from "./chunk-4SVFHYZU.js";
import "./chunk-6W54ZZM5.js";
import { A as o, D as p, F as q, G, R as r, r as t, s as u, v, w as y } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import "./chunk-4GUBAJLP.js";
import { a as A, b as B } from "./chunk-RASGG3N6.js";
import "./chunk-WKYB46DC.js";
import { c as C, g as D } from "./chunk-5JY3JGHJ.js";
import "./chunk-FMDU6NXA.js";
import "./chunk-OB2HLUMW.js";
import "./chunk-Q6UOY3MJ.js";
import "./chunk-7ANFNOD6.js";
import "./chunk-4VSFWX55.js";
import "./chunk-WYDR25XF.js";
import "./chunk-4STKYQAT.js";
import "./chunk-FFIQRTQH.js";
import "./chunk-F5NKVFOB.js";
import "./chunk-Y4HCLIUF.js";
import "./chunk-OIG7TE4W.js";
import { a as F } from "./chunk-7VKXULTS.js";
import "./chunk-G4B32ENP.js";
import "./chunk-6FNWBOG3.js";
import "./chunk-2RNPHYRH.js";
import "./chunk-KBIIUWAQ.js";
import "./chunk-NYNBJRZB.js";
import "./chunk-VJNV44KA.js";
import "./chunk-ASOPM3FN.js";
import "./chunk-QMGGJAR7.js";
import "./chunk-NR7G7JTR.js";
import "./chunk-TALRHGFH.js";
import "./chunk-ZSJPWQZ5.js";
import { b as H } from "./chunk-6XJ2E2W6.js";
import "./chunk-HROAJWRT.js";
import "./chunk-UHNAHVYH.js";
import "./chunk-KWP3NJEU.js";
import "./chunk-77CHULEZ.js";
import "./chunk-NOBUJN2N.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import "./chunk-QFW2SN56.js";
import { i as K } from "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import { e as L } from "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-5LYL4IQS.js";
import "./chunk-WOT6VMZA.js";
var ct = {
    ".wp-tabs\x20>\x20button": ".lk-tabs > .lk-tab",
    ".cp-menu\x20>\x20.cp-menu-btn": ".cp-menu:not(.hidden) > .cp-menu-btn",
  },
  kt = [
    { keys: ["mount"], nap: () => import("./m-thu-cuoi-HAGTUY47.js") },
    { keys: ["meridian"], nap: () => import("./m-kinh-mach-KZAHZMUR.js") },
    { keys: ["lianti"], nap: () => import("./m-ren-luyen-SVZDQEA2.js") },
    { keys: ["jingjie"], nap: () => import("./m-canh-gioi-MUV6DIV7.js") },
    { keys: ["dantian"], nap: () => import("./m-dan-dien-C3EAJPPF.js") },
    { keys: ["dugu", "dck", "gl18"], nap: () => import("./m-cong-phap-4NLDOITB.js") },
    { keys: ["anqi", "bow", "xiao", "nguhanh"], nap: () => import("./m-binh-khi-HHLWNVSC.js") },
    { keys: ["chienhon"], nap: () => import("./m-chien-hon-Y2ENATS4.js") },
    { keys: ["tuhanh"], nap: () => import("./m-tu-hanh-XKGO4LW6.js") },
    { keys: ["luclong"], nap: () => import("./m-luc-long-WQVL4LMM.js") },
    { keys: ["tinhlinh"], nap: () => import("./m-tinh-linh-JLAP2B54.js") },
    { keys: ["honhoan"], nap: () => import("./m-hon-hoan-X2APRBZS.js") },
    { keys: ["hoangdao"], nap: () => import("./m-hoang-dao-FNUUD5B3.js") },
    { keys: ["banquay"], nap: () => import("./m-ban-quay-Q6CBEGAS.js") },
    { keys: ["vuonggia"], nap: () => import("./m-vuong-gia-TA34XLCN.js") },
    { keys: ["thienphu"], nap: () => import("./m-thien-phu-WXQ2KFHJ.js") },
  ];
function yt(P, S, T) {
  let V = P[S].bind(P);
  P[S] = (...a0) => {
    let a1 = V(...a0);
    return (T(...a0), a1);
  };
}
function lt(P, S) {
  let T = S.root,
    V = T.querySelectorAll.bind(T),
    a0 = T.querySelector.bind(T);
  ((T.querySelectorAll = (a4) => V(ct[a4] || a4)), (T.querySelector = (a4) => a0(ct[a4] || a4)));
  let a1 = {
      win: S,
      panel: {
        root: T,
        get visible() {
          return S.visible;
        },
        close: () => S.close(),
      },
      view(a4) {
        let a5 = C().find((a6) => a6.key === a4);
        return a5 ? S.tabs.view(a5) : null;
      },
    },
    a2 = new Set(kt),
    a3 = () => {
      for (let a4 of [...a2])
        a4.keys.every((a5) => C().some((a6) => a6.key === a5)) &&
          (a2.delete(a4),
          a4
            .nap()
            .then((a5) => a5.dungXem(P, a1))
            .catch((a5) => L(a5, { where: "m:xem-the:" + a4.keys.join(",") })));
    };
  return (yt(S.tabs, "sync", a3), a3(), a1);
}
var ft = (P, S) => P > 0 && !(S > 0);
function Lt(a0) {
  let a1 = {};
  a0.bus.emit("look:m-noi", a1);
  let a2 = a1.win;
  if (!a2) return;
  (a0.addStyle("css/m/thuoc-tinh.css"), a0.addStyle("css/m/tiem-nang.css"));
  let a3 = a2.act,
    a4 = o({
      tieuDe: F["人物属性"],
      x: 86,
      y: 51,
      w: 1108,
      h: 625,
      tieuDeW: 385,
      ten: "mnv-xem",
      onDong: () => a2.close(),
    });
  p({ x: 96, y: 132, w: 1088, h: 534, vao: a4.el });
  let { hinhNv: a5, trangBi: a6 } = h(a4.el);
  a5.append(a2.flag.node, a2.figure.node);
  for (let [aA, aB] of a2.slotViews)
    ((aB.root.dataset.slot = String(aA)),
      a6.append(aB.root.parentNode === a2.page ? aB.root : aB.root.parentNode));
  let a7 = n(
      a4.el,
      () => [...a2.root.querySelectorAll(".cp-menu:not(.lk-menu) > .cp-menu-btn")],
      () => [...a2.root.querySelectorAll(".lk-tabs > .lk-tab")],
      (aC) => aC && aC.click(),
    ),
    a8 = g(a4.el, "", "mnv-xa", 104, 362, 180, 120),
    a9 = (aC) =>
      aC.length === 4
        ? "Offline · lần cuối " + aC[2] + "\x20" + aC[3].slice(0, 5)
        : aC.join("\x20"),
    aa = () =>
      u(a8, {
        y: Math.min(
          636,
          142 + a7.buoc * a4.el.querySelectorAll(".mnv-the > .mk-the--trai").length + 4,
        ),
      });
  f(a4.el, "ten", 699, 149, 466, 46);
  let ab = g(a4.el, "", "mnv-xanh", 712, 158.5, 360, 27),
    ac = g(a4.el, "", "mnv-phai", 1012, 158, 138, 27);
  (q({ chu: "Thông tin", x: 702, y: 197, w: 225, vao: a4.el }),
    q({ chu: "Chỉ số", x: 937, y: 197, w: 225, vao: a4.el }));
  let ad = i(a4.el, 702, [
      { nhan: "Phái" },
      { nhan: F["帮派"], kieu: "nhat" },
      { nhan: F["配偶"], kieu: "nhat" },
      { nhan: "Thành tựu", kieu: "so" },
      { nhan: F["当前经验"], kieu: "thanh" },
      { nhan: F["需要真气"], kieu: "thanh" },
    ]),
    ae = i(a4.el, 937, [
      { nhan: F["攻　　击"], kieu: "so" },
      { nhan: F["防　　御"], kieu: "so" },
      { nhan: F["暴　　击"], kieu: "so" },
      { nhan: F["闪　　避"], kieu: "so" },
      { nhan: F["攻击速度"], kieu: "xanh" },
      { nhan: F["移动速度"], kieu: "xanh" },
      { nhan: "Sinh lực", kieu: "so" },
      { nhan: "Nội lực", kieu: "so" },
      { nhan: "Thể lực", kieu: "so" },
    ]);
  q({ chu: "Thuộc tính", x: 702, y: 456, w: 460, vao: a4.el });
  let af = [...a2.root.querySelectorAll(".lk-progress-title .lan-line")].map((aC) =>
      (aC.textContent || "").replace(/[:：]\s*$/, "").trim(),
    ),
    ag = (aC, aD) => ({ nhan: af[aD] || aC, kieu: "thanh" }),
    ah = i(a4.el, 702, [ag("Võ học", 0), ag("Kinh mạch", 1), ag("Thành tựu", 3)], {
      y: 488,
      h: 108,
      dongCao: 36,
      thanhX: 105,
    }),
    ai = i(
      a4.el,
      702,
      [ag("Võ học", 0), ag("Kinh mạch", 1), ag("Rèn luyện", 2), ag("Thành tựu", 3)],
      { y: 486, h: 120, dongCao: 30, thanhX: 105 },
    ),
    aj = (aC) => [...aC.el.querySelectorAll(".mnv-dong")];
  ([...aj(ah), ...aj(ai)].forEach((aC) => aC.classList.add("mnv-td")),
    aj(ai).forEach((aC) => aC.classList.add("mnv-dong--tt")),
    (ai.el.style.display = "none"));
  let ak = aj(ai)[2],
    al = [aj(ah)[2], aj(ai)[3]];
  ak.addEventListener("click", () => {
    a2.info &&
      a2.info.lianti &&
      a2.info.lianti.on &&
      r({ neo: ak, w: 260, dong: [{ chu: D(a2.info.lianti) }] });
  });
  for (let aC of al)
    ((aC.dataset.vlTap = "1"),
      (aC.style.cursor = "pointer"),
      aC.addEventListener("click", () => a3.onAchieve()));
  let am = (aD) => {
      let aE = a2.root.querySelector("." + aD);
      return aE ? (aE.textContent || "").trim() : "";
    },
    an = (aD, aE, aF, aG) => {
      let aH = v(y(t("button", "mnv-nut-anh mnv-nut-" + aD), 45, 39, { x: 20, y: 24 }));
      ((aH.type = "button"),
        aH.setAttribute("aria-label", aG),
        u(aH, { x: aE, y: 607, w: 45, h: 39 }),
        aH.addEventListener("click", aF),
        a4.them(aH));
    };
  (an("thich", 760, () => a3.onLike(), am("lk-btn-like")),
    an("ghet", 825, () => a3.onDislike(), am("lk-btn-dislike")));
  let ao = c({ tip: a2.tip, items: () => a2.items }, { own: !1, tieuDe: "Nguồn tiềm năng" }),
    ap = G({
      kieu: "nho",
      chu: "Nguồn tiềm năng",
      x: 937,
      y: 501,
      w: 225,
      h: 82,
      khe: { x: 8, y: 10 },
      vao: a4.el,
      onBam: () => ao.doi(),
    }),
    aq = () => {
      ((ap.style.display = a2.pot ? "" : "none"), ao.set(a2.pot, a2.info ? a2.info.level : 0));
    };
  (e(a2, "setPotential", aq), aq());
  let ar = [0, 0, 0, 0, 0, 0, 0, 0];
  l(a2.detail);
  let as = j({
      onDetail: () => {
        (as.an(), a2.detail.toggle());
      },
    }),
    au = () => as.dat(ar, a2.other.resistTotals, a2.other.prestigeValue);
  G({
    kieu: "nho-vang",
    chu: "Chi tiết",
    x: 1022,
    y: 606,
    w: 140,
    khe: { y: 10 },
    vao: a4.el,
    onBam: () => {
      (au(), as.hien());
    },
  }).classList.add("mnv-nut-khac");
  let av = k(),
    aw = m(a4.el, () => av.hien(a2.star.counts));
  function ax() {
    let aD = a2.info;
    if (!aD) {
      ab.textContent = "";
      return;
    }
    ((ab.textContent = aD.name),
      (ac.textContent = ""),
      ac.append(t("span", "mnv-vang", "Cấp: "), t("span", "mnv-xanh", String(aD.level))),
      ad[0].datChu(F[A[aD.party]] || "", "chu"),
      ad[1].datChu(aD.guild),
      ad[2].datChu(aD.spouse),
      ad[3].datChu(String(aD.achieve)),
      ft(aD.level, aD.expNeed)
        ? ad[4].thanh.datGiaTri(1, 1)
        : ad[4].thanh.datGiaTri(aD.exp, aD.expNeed),
      ad[5].thanh.datGiaTri(aD.qi, aD.qiMax),
      [aD.atk, aD.def, aD.crit, aD.dodge, aD.attackSpeed, aD.moveSpeed].forEach((aF, aG) =>
        ae[aG].datChu(B(aF)),
      ),
      ae[6].datChu(H(aD.hp, aD.maxHp)),
      ae[7].datChu(Math.floor(aD.mp) + "/" + Math.floor(aD.mpMax)),
      ae[8].datChu(Math.floor(aD.pp) + "/" + Math.floor(aD.ppMax)));
    let aE = aD.lianti && aD.lianti.on ? aD.lianti : null;
    ((ah.el.style.display = aE ? "none" : ""), (ai.el.style.display = aE ? "" : "none"));
    for (let aF of [ah, ai])
      (aF[0].thanh.datGiaTri(aD.kungfu, aD.kungfuMax),
        aF[1].thanh.datGiaTri(aD.meridian, aD.meridianMax),
        aF[aF.length - 1].thanh.datGiaTri(aD.achieve, aD.achieveMax));
    (ai[2].thanh.datGiaTri(aE ? aE.pct : 0, 100),
      aE &&
        (ai[2].thanh.el.querySelector(".mk-thanh-chu").textContent =
          "Cấp " + aE.level + " · " + aE.pct + "%"),
      (a8.textContent = a2.awayNote.classList.contains("hidden")
        ? ""
        : a9([...a2.awayNote.children].map((aG) => aG.textContent))),
      aa(),
      aw.dat(a2.star.counts),
      as.mo && au());
  }
  (e(a2, "render", ax),
    e(a2.tabs, "setInfo", () => a4.mo && (a7.dung(), aa())),
    e(a2, "clear", ax),
    e(a2.other, "setFight", (aD) => {
      ((ar = Array.isArray(aD) ? aD.slice() : ar), as.mo && au());
    }));
  let ay = () => !a2.page.classList.contains("hidden") && a2.tabs.tab === "char" && !a2.tabs.active;
  function az() {
    let aD = a2.visible && ay();
    if ((a2.root.classList.toggle("mnv-an", aD), aD && !a4.mo)) (a7.dung(), a4.hien(), ax());
    else {
      if (!aD) {
        let aE = a4.mo;
        (a4.an(), ao.an(), as.an(), av.an(), aE && a2.visible && K(a2.root));
      }
    }
  }
  (new MutationObserver(az).observe(a2.root, {
    attributes: !0,
    attributeFilter: ["class"],
    subtree: !0,
  }),
    e(a2, "open", az),
    az(),
    lt(a0, a2));
}
export { Lt as dung };
