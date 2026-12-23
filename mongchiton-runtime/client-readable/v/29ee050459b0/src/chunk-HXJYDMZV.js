import { a as c } from "./chunk-6L6UKGVE.js";
import { a as d, b as e } from "./chunk-JVBNFMXD.js";
import { c as f } from "./chunk-JXYCFMD2.js";
import { c as g } from "./chunk-6W54ZZM5.js";
import {
  A as h,
  C as i,
  D as j,
  E as k,
  G as l,
  I as o,
  J as p,
  O as r,
  R as s,
  S as t,
  T as u,
  Y as v,
  r as w,
  s as x,
  t as y,
  u as z,
  v as A,
  w as B,
  z as C,
} from "./chunk-UM5DAVOV.js";
import {
  a as D,
  d as E,
  e as F,
  f as G,
  g as H,
  h as J,
  i as K,
  j as L,
  k as M,
  l as N,
  n as O,
  o as P,
  q as Q,
  s as R,
} from "./chunk-XPMXVCOU.js";
import { J as S, K as T, M as U, P as V, Q as W, j as X, o as Y } from "./chunk-D5GGIKYQ.js";
import { e as Z } from "./chunk-3P34ON5Y.js";
import { a as a0 } from "./chunk-WKYB46DC.js";
import { c as a1 } from "./chunk-P25YD67K.js";
import { a as a2, c as a3 } from "./chunk-UHNAHVYH.js";
import { m as a4 } from "./chunk-PI46AC43.js";
import { k as a5 } from "./chunk-LJXN6APE.js";
import { d as a6 } from "./chunk-ENOQP7AN.js";
import { x as a7 } from "./chunk-DUIZS5LM.js";
var Rn = (a8) => a7("/res/data/ico_jpg/icon_" + (a8 | 0) + ".jpg"),
  et = {
    mota: "Chọn ô kỹ năng tổ hợp ở bảng bên phải, sau đó chạm một biểu tượng kỹ năng đã học ở bảng bên trái để cài vào ô đó, thứ tự sử dụng kỹ năng sẽ như số trong bảng. Chạm lại ô đang chọn để bỏ kỹ năng.",
    gian: "Giãn cách sử dụng",
    giay: "giây",
    trang: "Trang",
    nhom: ["Phái", "Giang hồ", "Hành vi", "Học tập", "Hợp luyện", "Công pháp"],
    moO: { tieuDe: "Mở khóa ô", hoi: "Mở khóa thêm ô kỹ năng khi kích hoạt combo tự động?" },
    moTrang: {
      tieuDe: "Mở khóa trang",
      hoi: "Mở khóa thêm trang kỹ năng khi kích hoạt combo tự động?",
    },
    chiDienThoai: "Chỉ mở được trên điện thoại",
    phi: "Chi phí",
    mienPhi: "Miễn phí",
    dongY: "Đồng ý",
    huy: "Hủy",
    thoiGian: "Thời gian",
    gianHoi: "Giãn cách sử dụng kỹ năng",
    xoa: "Xoá",
  },
  mo = [593, 724.1, 855.3, 986.4],
  Wn = [349, 439, 529],
  ro = [673, 804.1, 935.3],
  ho = [671.5, 724.5, 777.5, 830.5],
  rn = 999,
  uo = [88001, 88002, 88003, 90001],
  po = (a8) => ({ x: mo[a8 % 4], y: Wn[Math.floor(a8 / 4)] });
function Ct(a8, a9, aa, ab, ac, ad) {
  let ae = x(w("div", "mvc-i mvc-i-" + a9), { x: aa, y: ab, w: ac, h: ad });
  return (a8.append(ae), ae);
}
function $t(a8, a9, aa, ab, ac, ad, ae) {
  let af = x(w("div", "mvc-t " + (aa || ""), a9), { x: ab, y: ac, w: ad, h: ae });
  return (a8.append(af), af);
}
function nn(a8, a9, aa, ab, ac) {
  let ad = x(w("div", "mvc-ten"), { x: aa, y: ab, w: ac, h: 27 });
  return (ad.append(y(a9, "the-chon")), a8.append(ad), ad);
}
function on(a8, a9) {
  let aa = w("span", a8);
  return (aa.append(y(a9, "the-chon")), aa);
}
function go(a8) {
  if (uo.includes(a8.id)) return 5;
  if (a8.tab === E) return 0;
  if (a8.tab === F) return 1;
  if (a8.tab === G || a8.tab === H || a8.tab === J) {
    let a9 = a8.showOrder | 0;
    return a9 <= 8 ? 2 : a9 <= 16 ? 3 : a9 <= 20 ? 4 : -1;
  }
  return -1;
}
function hn(a8) {
  let a9 = et.nhom.map(() => []);
  for (let aa of a8) {
    let ab = go(aa);
    ab >= 0 && a9[ab].push(aa);
  }
  return (
    a9.forEach((ac) => ac.sort((ad, ae) => ad.showOrder - ae.showOrder || ad.id - ae.id)),
    a9
  );
}
function dn(a8, a9) {
  let { ui: aa, model: ab } = a9,
    ac = [
      { x: 290, cot: 3, hang: 1 },
      { x: 220, cot: 4, hang: 2 },
      { x: 255, cot: 4, hang: 1 },
      { x: 255, cot: 4, hang: 1 },
      { x: 255, cot: 4, hang: 1 },
      { x: 255, cot: 4, hang: 1 },
    ],
    ad = a9.y == null ? 144 : a9.y,
    ae = a9.cao || 524,
    af = f({ x: 210, y: ad, w: 350, h: ae, thanh: { x: 322, y: 10, w: 25, h: ae - 20 }, vao: a8 });
  af.noi.style.position = "relative";
  function ag(ai, aj) {
    let ak = x(w("div", "mvcb-muc"), { x: 10, y: aj, w: 330, h: 27 });
    (ak.append(w("b", "mvcb-muc-chu", ai)), af.noi.append(ak));
  }
  let ah = (ai, aj) => {
    af.noi.textContent = "";
    let ak = 21;
    (ai.forEach((al, am) => {
      let ap = ac[am];
      (ag(et.nhom[am], ak),
        al.forEach((aq, ar) => {
          let as = x(w("div", "mvc-o mvcb-ban"), {
            x: ap.x - 210 + 70 * (ar % ap.cot),
            y: ak + 47 + 60 * Math.floor(ar / ap.cot),
            w: 50,
            h: 50,
          });
          ((as.dataset.skill = String(aq.id)),
            (as.dataset.vlTap = "1"),
            as.append(w("div", "mvc-o-khung")));
          let au = w("img", "mvc-o-hinh");
          ((au.alt = aq.name),
            (au.draggable = !1),
            (au.src = Rn(aq.icon)),
            as.append(au, w("div", "mvc-o-chon")),
            as.classList.toggle("is-chon", aj.includes(aq.id)),
            B(as, 50, 50, 8),
            as.addEventListener("click", () => a9.onCham(aq.id)),
            u(as, (av) => Et(as, aa.tipModel(aq, ab.known.get(aq.id) || null), av)),
            af.noi.append(as));
        }),
        (ak += 97 + 60 * (Math.max(ap.hang, Math.ceil(al.length / ap.cot)) - 1) + 12));
    }),
      (af.noi.style.height = ak + "px"),
      af.capNhat(!0));
  };
  return ((ah.ban = af), ah);
}
function qn(a8) {
  let { win: a9, ui: aa, game: ab, bus: ac, model: ad } = a8,
    ae = w("div", "mvc-pane mvcb hidden");
  a9.el.append(ae);
  let af = (aM) => {
      let aN = a8.pad();
      return aN ? aN.opt(aM) | 0 : 0;
    },
    ag = (aM, aN) => {
      let aO = a8.pad();
      aO && aO.setOpt(aM, aN);
    },
    ah = () => ab.pkChain || null,
    ai = 0,
    aj = -1;
  (j({ x: 200, y: 134, w: 880, h: 544, vao: ae }),
    Ct(ae, "cb-trai", 210, 144, 350, 524),
    ae.append(x(w("div", "mvcb-phai"), { x: 570, y: 144, w: 500, h: 524 })),
    Ct(ae, "cb-mota", 592, 163, 456, 132),
    $t(ae, et.mota, "mvcb-mota", 603, 176, 430, 100),
    nn(ae, et.gian, 692, 305.5, 118));
  let ak = B(A(x(w("button", "mvcb-gian"), { x: 815, y: 304, w: 100, h: 30 })), 100, 30, 8);
  ((ak.type = "button"),
    ae.append(ak),
    nn(ae, et.giay, 920, 305.5, 28),
    ak.addEventListener("click", () => aI()));
  let al = [];
  for (let aM = 0; aM < 10; aM++) {
    let { x: aN, y: aO } = po(aM),
      aP = x(w("div", "mvcb-o"), { x: aN, y: aO, w: 60, h: 60 });
    ((aP.dataset.slot = String(aM)), (aP.dataset.vlTap = "1"));
    let aQ = w("img", "mvcb-o-hinh");
    ((aQ.alt = ""),
      (aQ.draggable = !1),
      aP.append(
        w("div", "mvc-o-chon"),
        w("div", "mvcb-o-khung"),
        aQ,
        on("mvcb-o-so", String(aM + 1)),
      ),
      B(aP, 60, 60, 6),
      aP.addEventListener("click", () => aC(aM)),
      u(aP, (aR) => {
        let aS = aM < ax(ai) ? av(ai)[aM] : 0,
          aT =
            aS > 0 && ab.skillBar && typeof ab.skillBar.known == "function"
              ? (ab.skillBar.known(aS) || {}).def
              : null;
        return aT ? Et(aP, aa.tipModel(aT, ad.known.get(aT.id) || null), aR) : null;
      }),
      ae.append(aP),
      al.push({ n: aP, ic: aQ }));
  }
  let am = [];
  for (let aR = 0; aR < 9; aR++)
    am.push(
      aR % 4 === 3 ? null : Ct(ae, "cb-mx", ro[aR % 4], Wn[Math.floor(aR / 4)] + 20, 31.1, 20),
    );
  nn(ae, et.trang, 588, 612.5, 40);
  let ap = [-1, 1].map((aS) => {
      let aT = B(
        A(
          x(w("button", "mvcb-mui mvcb-mui-" + (aS < 0 ? "trai" : "phai")), {
            x: aS < 0 ? 641 : 883.5,
            y: 608.5,
            w: 17.5,
            h: 35,
          }),
        ),
        17.5,
        35,
        12,
      );
      return (
        (aT.type = "button"),
        aT.addEventListener("click", () => aB(Math.max(0, Math.min(S - 1, ai + aS)))),
        ae.append(aT),
        aT
      );
    }),
    aq = ho.map((aS, aT) => {
      let aU = B(A(x(w("button", "mvcb-trang"), { x: aS, y: 606, w: 40, h: 40 })), 40, 40, 6);
      return (
        (aU.type = "button"),
        (aU.dataset.trang = String(aT)),
        aU.append(on("mvcb-trang-so", String(aT + 1))),
        aU.addEventListener("click", () => aB(aT)),
        ae.append(aU),
        aU
      );
    }),
    ar = dn(ae, { ui: aa, model: ad, onCham: (aS) => aD(aS) }),
    as = (aS) => ar(aS, aw());
  function au() {
    return hn(
      ad && ad.known
        ? [...ad.known.values()].filter((aS) => U(aS) && aS.def.icon > 0).map((aS) => aS.def)
        : [],
    );
  }
  let av = (aS) => (ah() ? ah().ids(aS) : new Array(T).fill(0)),
    aw = () => av(ai).filter((aS) => aS > 0);
  function ax(aS) {
    let aT = -1;
    return (
      av(aS).forEach((aU, aV) => {
        aU > 0 && (aT = aV);
      }),
      Math.min(T, Math.max(af("padCU" + aS), aT + 1))
    );
  }
  let ay = (aS) => aS < 3 || af("padCP") >= 4 || av(3).some((aT) => aT > 0),
    az = () => (ay(3) ? 4 : 3);
  function aA(aS) {
    ah() && ah().set(ai, aS);
  }
  function aB(aS) {
    if (!ay(aS)) {
      aF("trang");
      return;
    }
    ((ai = aS), (aj = -1), ah() && ah().select(aS), aL());
  }
  function aC(aS) {
    if (aS >= ax(ai)) {
      aF("o");
      return;
    }
    let aT = av(ai);
    (aj === aS
      ? ((aj = -1), aT[aS] > 0 && ((aT[aS] = 0), aA(aT)))
      : aj >= 0 && aT[aj] > 0 && aT[aS] > 0
        ? (([aT[aj], aT[aS]] = [aT[aS], aT[aj]]), (aj = -1), aA(aT))
        : (aj = aS),
      aL());
  }
  function aD(aS) {
    let aT = av(ai),
      aU = aT.indexOf(aS),
      aV = ax(ai),
      aW = aj >= 0 ? aj : aT.findIndex((aX, aY) => aX === 0 && aY < aV);
    (aW < 0 && (aW = aV - 1), aU >= 0 && (aT[aU] = aT[aW]), (aT[aW] = aS), (aj = -1), aA(aT), aL());
  }
  let aE = null;
  function aF(aS) {
    aG();
    let aT = aS === "trang" ? et.moTrang : et.moO,
      aU = h({
        tieuDe: aT.tieuDe,
        x: 451,
        y: 218,
        w: 437,
        h: 273,
        tieuDeW: 202,
        hoaVan: !1,
        ten: "mvcb-khoa",
        onDong: () => aG(),
      });
    ((aE = aU),
      (aU.el.dataset.stack = "modal"),
      (aU.el.style.zIndex = "55"),
      aU.el.insertBefore(w("div", "mk-che"), aU.el.firstChild),
      aU.them(Ct(aU.el, "cb-kh-nen", 469, 255, 401, 132)),
      aU.them($t(aU.el, aT.hoi, "mvc-vang mvc-giua", 491, 268, 357, 27)),
      aU.them(nn(aU.el, et.phi, 542, 336.5, 75)),
      aU.them($t(aU.el, et.mienPhi, "mvcb-phi", 680, 339, 150, 22)),
      aU.them(
        l({
          kieu: "vang",
          chu: et.dongY,
          x: 497.5,
          y: 406,
          w: 150,
          onBam: () => {
            (aS === "trang" ? ag("padCP", 4) : ag("padCU" + ai, Math.min(T, ax(ai) + 1)),
              aG(),
              aL());
          },
        }),
      ),
      aU.them(l({ kieu: "to", chu: et.huy, x: 687.5, y: 406, w: 150, onBam: () => aG() })),
      aU.hien());
  }
  function aG() {
    if (aE) {
      let aS = aE;
      ((aE = null), aS.huy());
    }
  }
  let aH = null;
  function aI() {
    (aH || (aH = aJ()), aH.mo(af("padCG" + ai)));
  }
  function aJ() {
    let aS = C({ ten: "mvcb-so", an: !0 });
    ((aS.dataset.stack = "none"), (aS.style.zIndex = "56"));
    let aT = x(w("div", "mvcb-so-che"), { x: 0, y: 0, w: 1280, h: 720 });
    (aT.addEventListener("pointerdown", () => b1()),
      aS.append(aT),
      Ct(aS, "cb-so-nen", 539.25, 200, 312.5, 411.5),
      Ct(aS, "cb-so-td", 590, 179, 212, 60));
    let aU = x(w("div", "mvcb-so-td"), { x: 590, y: 179, w: 212, h: 60 });
    (aU.append(y(et.thoiGian, "tieu-de")),
      aS.append(aU),
      $t(aS, et.gianHoi, "mvcb-ngoc mvc-giua", 565, 259, 261, 27));
    let aV = x(w("div", "mvcb-so-gt", "0"), { x: 578, y: 306, w: 236, h: 39 });
    aS.append(aV);
    let aW = A(B(w("button", "mk-close mvcb-so-dong"), 80, 80));
    ((aW.type = "button"),
      aW.setAttribute("aria-label", "Đóng"),
      x(aW, { x: 804, y: 175 }),
      aW.addEventListener("click", () => b1()),
      aS.append(aW));
    let aX = "",
      aY = () => {
        aV.textContent = aX === "" ? "0" : aX;
      },
      aZ = (b2) => {
        let b3 = (aX + b2).replace(/^0+/, "");
        ((aX = b3 === "" ? "" : String(Math.min(Number(b3), rn))), aY());
      },
      b0 = (b2, b3, b4, b5, b6) => {
        let b7 = A(
          B(w("button", "mvcb-phim" + (b6 ? " mvcb-phim-so" : ""), b2), 68, 39, { x: 16, y: 15 }),
        );
        ((b7.type = "button"),
          x(b7, { x: 578 + 84 * b3, y: 365 + 54 * b4, w: 68, h: 39 }),
          b7.addEventListener("click", b5),
          aS.append(b7));
      };
    for (let b2 = 1; b2 <= 9; b2++)
      b0(String(b2), (b2 - 1) % 3, Math.floor((b2 - 1) / 3), () => aZ(String(b2)), !0);
    (b0(
      et.xoa,
      0,
      3,
      () => {
        ((aX = aX.slice(0, -1)), aY());
      },
      !1,
    ),
      b0("0", 1, 3, () => aZ("0"), !0),
      b0(
        et.dongY,
        2,
        3,
        () => {
          (ag("padCG" + ai, Math.min(rn, Number(aX) || 0)), b1(), aL());
        },
        !1,
      ));
    let b1 = () => aS.classList.add("hidden");
    return {
      el: aS,
      mo(b3) {
        ((aX = b3 > 0 ? String(Math.min(b3, rn)) : ""), aY(), aS.classList.remove("hidden"));
      },
      an: b1,
    };
  }
  let aK = "";
  function aL() {
    if (ae.classList.contains("hidden")) return;
    let aS = av(ai),
      aT = ax(ai);
    (al.forEach((aX, aY) => {
      let aZ = aS[aY],
        b0 =
          aZ > 0 && ab.skillBar && typeof ab.skillBar.known == "function"
            ? ab.skillBar.known(aZ)
            : null,
        b1 = aY >= aT;
      if (
        (aX.n.classList.toggle("is-khoa", b1),
        aX.n.classList.toggle("is-chon", aY === aj),
        aX.n.classList.toggle("is-co", !!(b0 && b0.def) && !b1),
        b0 && b0.def && !b1)
      ) {
        let b2 = Rn(b0.def.icon);
        (aX.ic.getAttribute("src") !== b2 && (aX.ic.src = b2),
          aX.n.setAttribute("aria-label", "Ô\x20" + (aY + 1) + ":\x20" + b0.def.name));
      } else
        (aX.ic.removeAttribute("src"),
          aX.n.setAttribute(
            "aria-label",
            b1 ? "Ô\x20" + (aY + 1) + ": khóa" : "Ô\x20" + (aY + 1) + ": trống",
          ));
    }),
      am.forEach((aX, aY) => {
        aX &&
          (aX.classList.toggle("mvc-i-cb-mv", aY + 1 < aT),
          aX.classList.toggle("mvc-i-cb-mx", aY + 1 >= aT));
      }));
    let aU = az();
    (aq.forEach((aX, aY) => {
      (aX.classList.toggle("is-chon", aY === ai), aX.classList.toggle("is-khoa", aY >= aU));
    }),
      ap[0].classList.toggle("is-tat", ai <= 0),
      ap[1].classList.toggle("is-tat", ai >= S - 1),
      (ak.textContent = String(af("padCG" + ai))));
    let aV = au(),
      aW = JSON.stringify([aV.map((aX) => aX.map((aY) => aY.id)), aw()]);
    aW !== aK && ((aK = aW), as(aV));
  }
  return (
    ac.on("pkchain:state", aL),
    ac.on("skill:learned", aL),
    ac.on("settings:locked", () => v(et.chiDienThoai)),
    ac.on("settings:changed", (aS) => {
      aS && typeof aS.key == "string" && aS.key.startsWith("padC") && aL();
    }),
    {
      el: ae,
      ve: aL,
      mo(aS) {
        (ae.classList.remove("hidden"),
          (ai =
            Number.isInteger(aS) && aS >= 0 && aS < S
              ? aS
              : Math.min(S - 1, Math.max(0, af("padChain")))),
          ay(ai) || (ai = 0),
          (aj = -1),
          (aK = ""),
          aL());
      },
      an() {
        (ae.classList.add("hidden"), aG(), aH && aH.an());
      },
      get dang() {
        return !ae.classList.contains("hidden");
      },
      get trang() {
        return ai;
      },
      get chon() {
        return aj;
      },
    }
  );
}
var Yn = R,
  vo = 300,
  bo = 1000,
  ko = 600,
  pn = 2,
  yo = "Tiếp",
  xo = "Bỏ qua",
  wo = "Xong",
  Co = "Hướng dẫn chỉnh kỹ năng",
  Fn = () => document.documentElement.classList.contains("mk-on");
function pt(a8, a9) {
  let aa = a8.querySelector(a9);
  return aa && aa.getClientRects().length > 0 ? aa : null;
}
var Ft = ".mvc-cs .mvpt:not(.hidden)",
  zn = (a8) => ".vl-pad .mkh-dk-s" + (a8.cai ? a8.cai.slot : 0),
  un = (a8) => !!a8.cai && a8.cai.page !== a8.page();
function To(a8) {
  for (let a9 = 0; a9 < 3 && !pt(a8, ".vl-pad .mkh-dk-s0"); a9++) {
    let aa = pt(a8, ".mkh-i-luoi");
    if (!aa) return;
    aa.click();
  }
}
var vt = [
  {
    key: "vo-cong",
    anchor: { sel: ".mkh-i-vo-cong", side: "top" },
    text: () =>
      "Muốn đổi kỹ năng trên các nút đánh ở góc phải màn hình:\nchạm Võ Công để mở bảng Kĩ năng võ công.",
    done: (a8) => !!pt(a8, '.mvc-cs [data-the="phim-tat"]'),
  },
  {
    key: "the",
    anchor: { sel: '.mvc-cs [data-the="phim-tat"]', side: "bottom", dx: "mid", at: 30, gap: 50 },
    text: () => "Chạm thẻ «Cài đặt phím tắt».",
    done: (a8) => !!pt(a8, Ft + " .mvpt-o"),
  },
  {
    key: "o",
    anchor: { sel: Ft + " .mvpt-o", side: "left" },
    text: () =>
      "Chạm chọn một ô trống bên phải (chạm ô đang có kỹ năng là gỡ kỹ năng).\nMỗi ô là một nút kỹ năng trên màn hình chơi (cùng số).",
    done: (a8) => !!pt(a8, Ft + " .mvpt-o.is-chon"),
  },
  {
    key: "ky-nang",
    anchor: { sel: Ft + " .mvcb-ban", side: "bottom", dx: "mid", at: 30, gap: 46 },
    text: () =>
      "Chạm một kỹ năng đã học để cài vào ô vừa chọn,\nhoặc giữ kỹ năng rồi kéo thả vào ô.",
    hit: Ft + " .mvcb-ban",
  },
  {
    key: "dong",
    anchor: { sel: ".mvc-cs .mk-close", side: "left" },
    text: () => "Cài xong. Đóng bảng để xem kỹ năng trên nút ở màn hình chơi.",
    done: (a8) => !pt(a8, ".mvc-cs .mk-close"),
  },
  {
    key: "luoi",
    anchor: { sel: ".mkh-i-luoi", side: "left" },
    text: () => "Đang mở lưới nút. Chạm vào đây tới khi hiện lại cụm nút đánh.",
    when: (a8) => !pt(a8, ".vl-pad .mkh-dk-s0") && !!pt(a8, ".mkh-i-luoi"),
    done: (a8) => !!pt(a8, ".vl-pad .mkh-dk-s0"),
    next: To,
    pre: !0,
  },
  {
    key: "trang",
    anchor: { sel: ".vl-pad .mkh-dk-spage", side: "left" },
    text: (a8) =>
      "Kỹ năng vừa cài ở trang " +
      (a8.cai.page + 1) +
      ".\nChạm nút đổi trang tới khi số trên nút là " +
      (a8.cai.page + 1) +
      ".",
    when: (a8, a9) => un(a9) && !!pt(a8, ".vl-pad .mkh-dk-spage"),
    done: (a8, a9) => !un(a9),
    next: (a8, a9) => a9.setPage(a9.cai.page),
    pre: !0,
  },
  {
    key: "hud",
    anchor: (a8) => ({ sel: zn(a8), side: "left" }),
    text: () =>
      "Kỹ năng vừa cài nằm ở nút này, chạm để ra chiêu.\nNút xoay vòng dưới ô to ẩn / hiện các ô kỹ năng.",
    when: (a8, a9) => !un(a9) && !!pt(a8, zn(a9)),
    last: !0,
  },
];
function Jn(a8) {
  let a9 = a8.ui || document.getElementById("ui"),
    { game: aa, bus: ab } = a8,
    ac = -1,
    ad = 0,
    ae = !1,
    af = 0,
    ag = 0,
    ah = {
      cai: null,
      page: () => {
        let az = a8.mobile && a8.mobile.pad;
        return az ? Math.min(3, Math.max(0, az.opt("padPage") | 0)) : 0;
      },
      setPage: (az) => {
        let aA = a8.mobile && a8.mobile.pad;
        aA && aA.setOpt("padPage", az);
      },
    },
    ai = (az) => vt.slice(ad, az + 1).filter((aA) => !aA.pre).length + (vt[az].pre ? 1 : 0),
    aj = () => vt.slice(ad).filter((az) => !az.pre).length,
    ak = () => aa.guide && aa.guide.view,
    al = () => aa.guide && aa.guide.book,
    am = (az) => {
      let aA = vt[az];
      return !!aA && ((aA.done && aA.done(a9, ah)) || (!!aA.hit && az === ac && ae));
    },
    ap = (az) => {
      let aA = vt[az];
      return (aA.when && !aA.when(a9, ah)) || (az !== ac && aA.done && aA.done(a9, ah));
    };
  function aq() {
    ac < 0 ||
      ((ac = -1),
      clearInterval(af),
      (af = 0),
      document.removeEventListener("pointerdown", au, !0),
      ak() && ak().hide(Yn));
  }
  function ar(az) {
    let aA = az;
    for (; aA < vt.length && ap(aA);) aA++;
    if (aA >= vt.length) {
      aq();
      return;
    }
    (aA !== ac && (ae = !1), (ac = aA));
    let aB = vt[aA];
    ak().show(Yn, aB.text(ah), {
      anchor: typeof aB.anchor == "function" ? aB.anchor(ah) : aB.anchor,
      title: Co,
      no: ai(aA),
      total: aj(),
      glow: !0,
      buttons: aB.last
        ? [{ label: wo, run: aq }]
        : [
            {
              label: yo,
              run: () => {
                (aB.next && aB.next(a9, ah), ar(ac + 1));
              },
            },
            { label: xo, run: aq },
          ],
      onClose: aq,
      onLost: () => (am(ac) ? ar(ac + 1) : aq()),
    });
  }
  function as() {
    ac >= 0 && am(ac) && ar(ac + 1);
  }
  function au(az) {
    let aA = vt[ac],
      aB = az.target;
    aA && aA.hit && aB instanceof Element && aB.closest(aA.hit) && (ae = !0);
  }
  function av(az = 0) {
    ak() &&
      (aq(),
      (ad = az),
      (ah.cai = null),
      ar(az),
      !(ac < 0) && ((af = setInterval(as, vo)), document.addEventListener("pointerdown", au, !0)));
  }
  function aw() {
    let az = al();
    return Fn() && !!az && !(az.loaded && (az.done(R) || !az.listed.has(R) || !az.enabled()));
  }
  function ax() {
    let az = al();
    return !!(
      az &&
      az.loaded &&
      !aa.loading &&
      a6().length === 0 &&
      !a9.querySelector(".tci-wrap, .vl-alert, .lead-steps, .lead-btns, .lead-level") &&
      pt(a9, vt[0].anchor.sel)
    );
  }
  function ay() {
    if (ag || ac >= 0 || !aw()) return;
    let az = 0;
    ag = setInterval(() => {
      if (ac >= 0 || !aw() || ++az > ko) {
        (clearInterval(ag), (ag = 0));
        return;
      }
      ax() && (clearInterval(ag), (ag = 0), al().mark(R) && av(0));
    }, bo);
  }
  return (
    ab.on("scene:enter", ay),
    ab.on("skill:pad-set", (az) => {
      ac >= 0 && az && Number.isInteger(az.slot) && (ah.cai = { slot: az.slot, page: az.page | 0 });
    }),
    ab.on("skill:guide", (az) => {
      Fn() && av(az && Number.isInteger(az.from) ? az.from : 0);
    }),
    ay(),
    {
      start: av,
      stop: aq,
      replay: () => av(pn),
      get step() {
        return ac;
      },
      get key() {
        return ac >= 0 ? vt[ac].key : "";
      },
    }
  );
}
var gn = (a8) => a7("/res/data/ico_jpg/icon_" + (a8 | 0) + ".jpg"),
  gt = {
    mota: "Chọn một biểu tượng kỹ năng đã học từ bảng bên trái, kéo biểu tượng đã chọn thả vào ô phím tắt tùy chọn bên phải để cài đặt kỹ năng.",
    chonO: "Hãy chạm chọn một ô bên phải trước",
    huongDan: "Hướng dẫn",
    tabVoCong: "Võ công",
    tabVatPham: "Vật phẩm",
    motaVp:
      "Chạm một thuốc ở bảng bên trái, rồi chạm ô số 8, 9 hoặc 0 (ô thứ 10) bên phải để đặt. Chạm ô đang có thuốc để gỡ.",
    mucVp: "Thuốc và đồ dùng",
    trongVp: "Túi chưa có thuốc hay đồ dùng nào đặt được vào phím tắt.",
    hetVp: "Túi không còn món này",
    camVp: (a8) => "Đang chọn " + a8 + ". Chạm một ô bên phải để đặt.",
  },
  Lo = -282,
  So = -60,
  Io = (a8) => {
    let a9 = c.find((aa) => aa.id === a8);
    return { x: a9.x + Lo, y: a9.y + So, w: a9.w, h: a9.h };
  },
  Qn = Array.from({ length: 10 }, (a8, a9) => Io("s" + a9));
function Zn(a8) {
  let { win: a9, ui: aa, game: ab, bus: ac, model: ad } = a8,
    ae = w("div", "mvc-pane mvcb mvpt hidden");
  a9.el.append(ae);
  let af = () => a8.pad(),
    ag = (aZ) => (af() ? af().opt(aZ) | 0 : 0),
    ah = () => 0,
    ai = () => ab.skillBar || null,
    aj = -1,
    ak = "vc",
    al = 0;
  (j({ x: 200, y: 134, w: 880, h: 544, vao: ae }),
    Ct(ae, "cb-trai", 210, 144, 350, 524),
    ae.append(x(w("div", "mvcb-phai"), { x: 570, y: 144, w: 500, h: 524 })),
    Ct(ae, "cb-mota", 592, 163, 456, 132));
  let am = $t(ae, gt.mota, "mvcb-mota", 603, 176, 430, 100),
    ap = Qn.map((aZ, b0) => {
      let b1 = x(w("div", "mvcb-o mvpt-o"), aZ);
      ((b1.dataset.slot = String(b0)), (b1.dataset.vlTap = "1"));
      let b2 = w("img", "mvcb-o-hinh");
      ((b2.alt = ""), (b2.draggable = !1));
      let b3 = w("span", "mvpt-so");
      return (
        b1.append(
          w("div", "mvc-o-chon"),
          w("div", "mvcb-o-khung"),
          b2,
          on("mvcb-o-so", String((b0 + 1) % 10)),
          b3,
        ),
        B(b1, aZ.w, aZ.h, 6),
        b1.addEventListener("click", () => ax(b0)),
        u(b1, (b4) => {
          let b5 = aq(b0),
            b6 = b5 && b5.known ? b5.known.def : null;
          return b6 ? Et(b1, aa.tipModel(b6, ad.known.get(b6.id) || null), b4) : null;
        }),
        ae.append(b1),
        { n: b1, ic: b2, so: b3 }
      );
    });
  l({
    kieu: "nho-vang",
    chu: gt.huongDan,
    x: 920,
    y: 608,
    w: 130,
    vao: ae,
    onBam: () => ac.emit("skill:guide", { from: pn }),
  }).classList.add("mvpt-huong-dan");
  function aq(aZ) {
    let b0 = Y(ah(), aZ),
      b1 = ai();
    if (!b1) return null;
    if (b0.bar >= 0) return (b1.bar && b1.bar[b0.bar]) || null;
    let b2 = ag("padX" + b0.extra),
      b3 = b2 > 0 && typeof b1.known == "function" ? b1.known(b2) : null;
    return b3 ? { known: b3 } : null;
  }
  function ar(aZ) {
    let b0 = ab.items && typeof ab.items.def == "function" ? ab.items.def(aZ) : null;
    return b0 && b0.icon > 0 ? b0.icon : 0;
  }
  function as(aZ, b0) {
    (av(au(aZ), b0), aW());
  }
  function au(aZ) {
    let b0 = Y(ah(), aZ);
    return b0.bar >= 0 ? b0.bar : 10 + b0.extra;
  }
  function av(aZ, b0) {
    V(ai(), ag, (b1, b2) => af() && af().setOpt(b1, b2), aZ, b0);
  }
  function aw(aZ, b0) {
    let b1 = aq(aZ),
      b2 = b1 && b1.known ? b1.known.def.id : 0;
    if (!(b2 > 0) || aZ === b0) return;
    let b3 = aq(b0),
      b4 = b3 && b3.known ? b3.known.def.id : 0,
      b5 = au(aZ),
      b6 = au(b0);
    (b4 > 0 && b5 >= 10 ? (av(b5, b4), av(b6, b2)) : (av(b6, b2), b4 > 0 && b6 >= 10 && av(b5, b4)),
      aW());
  }
  function ax(aZ) {
    if (al > 0) {
      (aE(aZ, al), (al = 0), (aj = -1), aY());
      return;
    }
    if (aq(aZ)) {
      ((aj = aZ), as(aZ, 0), aY());
      return;
    }
    ((aj = aj === aZ ? -1 : aZ), aY());
  }
  function ay(aZ) {
    let b0 = aj;
    if ((b0 < 0 && (b0 = Qn.findIndex((b1, b2) => !aq(b2))), b0 < 0)) {
      v(gt.chonO);
      return;
    }
    ((aj = -1), as(b0, aZ), ac.emit("skill:pad-set", { slot: b0, page: ah() }), aY());
  }
  function az() {
    let aZ = ai(),
      b0 = aZ && typeof aZ.coupleList == "function" ? aZ.coupleList() : [],
      b1 = [...(ad && ad.known ? ad.known.values() : []), ...b0].filter(
        (b2) => b2.def.mode !== 2 && b2.def.icon > 0,
      );
    return hn(W(b1).map((b2) => b2.def));
  }
  let aA = dn(ae, { ui: aa, model: ad, onCham: (aZ) => ay(aZ), y: 196, cao: 472 }),
    aB = () => (ab.items && ab.items.store) || null,
    aC = (aZ) => (aB() ? aB().def(aZ) : null);
  function aD() {
    let aZ = aB();
    if (!aZ) return [];
    let b0 = new Set();
    for (let b1 of aZ.slots.values()) b0.add(b1.id);
    return [...b0]
      .filter((b2) => d(aZ.def(b2)) && aa.bagSlotOf(b2) !== 0)
      .sort((b2, b3) => b2 - b3);
  }
  function aE(aZ, b0) {
    if (a3(e)) return;
    let b1 = aa.bagSlotOf(b0),
      b2 = Y(ah(), aZ);
    if (!(b1 > 0) || b2.bar < 0 || !ab.skills || typeof ab.skills.setItemSlot != "function") {
      v(gt.hetVp);
      return;
    }
    (ab.skills.setItemSlot(b1, b2.bar + 1), aW());
  }
  function aF(aZ) {
    a3(e) || (aj >= 0 ? (aE(aj, aZ), (aj = -1), (al = 0)) : (al = al === aZ ? 0 : aZ), aY());
  }
  let aG = f({ x: 210, y: 196, w: 350, h: 472, thanh: { x: 322, y: 10, w: 25, h: 452 }, vao: ae });
  ((aG.noi.style.position = "relative"), aG.el.classList.add("hidden"));
  let aH = "";
  function aI() {
    let aZ = aB(),
      b0 = aD(),
      b1 = JSON.stringify([b0, b0.map((b3) => aZ.quickCountOf(b3)), al]);
    if (b1 === aH) return;
    ((aH = b1), (aG.noi.textContent = ""));
    let b2 = x(w("div", "mvcb-muc"), { x: 10, y: 21, w: 330, h: 27 });
    (b2.append(w("b", "mvcb-muc-chu", gt.mucVp)),
      aG.noi.append(b2),
      b0.length === 0 &&
        aG.noi.append(
          x(w("div", "mvc-t mvpt-vp-trong", gt.trongVp), { x: 20, y: 68, w: 310, h: 120 }),
        ),
      b0.forEach((b3, b4) => {
        let b5 = aZ.def(b3),
          b6 = g({
            x: 45 + 70 * (b4 % 4),
            y: 68 + 60 * Math.floor(b4 / 4),
            co: 50,
            hinh: gn(b5.icon),
            so: aZ.quickCountOf(b3),
            nhan: b5.name,
            chon: b3 === al,
            onBam: () => aF(b3),
          });
        (b6.el.classList.add("mvpt-vp"),
          (b6.el.dataset.item = String(b3)),
          (b6.el.dataset.ct = e),
          a4(b6.el, () => ({ id: b3, count: aZ.countOf(b3) })),
          aG.noi.append(b6.el));
      }),
      (aG.noi.style.height = 68 + 60 * Math.ceil(b0.length / 4) + 12 + "px"),
      aG.capNhat(!0));
  }
  let aJ = l({
      kieu: "nho",
      chu: gt.tabVoCong,
      x: 220,
      y: 150,
      w: 160,
      vao: ae,
      onBam: () => aL("vc"),
    }),
    aK = l({
      kieu: "nho",
      chu: gt.tabVatPham,
      x: 390,
      y: 150,
      w: 160,
      vao: ae,
      onBam: () => aL("vp"),
      ct: e,
    });
  ((aJ.dataset.che = "vc"), (aK.dataset.che = "vp"));
  function aL(aZ) {
    ((ak = aZ),
      (al = 0),
      aA.ban.el.classList.toggle("hidden", aZ === "vp"),
      aG.el.classList.toggle("hidden", aZ !== "vp"),
      (am.textContent = aZ === "vp" ? gt.motaVp : gt.mota),
      am.classList.toggle("mvpt-mota-vp", aZ === "vp"),
      aY());
  }
  let aM = 250,
    aN = 8,
    aO = null;
  function aP(aZ, b0) {
    let b1 = document.elementFromPoint(aZ, b0),
      b2 = b1 && b1.closest ? b1.closest(".mvpt-o") : null;
    return b2 && ae.contains(b2) ? Number(b2.dataset.slot) : -1;
  }
  function aQ() {
    let aZ = (b0) => {
      (b0.stopPropagation(), b0.preventDefault());
    };
    (addEventListener("click", aZ, !0),
      setTimeout(() => removeEventListener("click", aZ, !0), 400));
  }
  function aR() {
    (removeEventListener("pointermove", aS, !0),
      removeEventListener("pointerup", aT, !0),
      removeEventListener("pointercancel", aT, !0),
      aO && aO.bong && aO.bong.remove(),
      ap.forEach((aZ) => aZ.n.classList.remove("is-keo")),
      (aO = null));
  }
  function aS(aZ) {
    if (!aO || aZ.pointerId !== aO.id) return;
    let b0 = aZ.clientX - aO.x0,
      b1 = aZ.clientY - aO.y0;
    if (!aO.bong) {
      let b2 = performance.now() - aO.t0 >= aM,
        b3 = Math.hypot(b0, b1);
      if (
        aO.tuO >= 0 ? b3 > aN : b2 ? b3 > 4 : Math.abs(b0) > aN && Math.abs(b0) > 2 * Math.abs(b1)
      ) {
        let b4 = (aO.src.querySelector("img") || aO.src).getBoundingClientRect(),
          b5 = w("img", "mvpt-bong");
        ((b5.alt = ""),
          (b5.draggable = !1),
          (b5.src = gn(aO.icon)),
          (aO.w = b4.width * 1.4),
          (aO.h = b4.height * 1.4),
          (b5.style.width = aO.w + "px"),
          (b5.style.height = aO.h + "px"),
          document.body.append(b5),
          (aO.bong = b5),
          t(() => null));
      } else {
        !b2 && Math.abs(b1) > aN && aR();
        return;
      }
    }
    (aZ.stopPropagation(),
      aZ.preventDefault(),
      (aO.bong.style.left = aZ.clientX - aO.w / 2 + "px"),
      (aO.bong.style.top = aZ.clientY - aO.h + "px"),
      (aO.dich = aP(aZ.clientX, aZ.clientY)),
      ap.forEach((b6, b7) => b6.n.classList.toggle("is-keo", b7 === aO.dich)));
  }
  function aT(aZ) {
    if (!aO || aZ.pointerId !== aO.id) return;
    let b0 = aO;
    (aR(),
      b0.bong &&
        (aQ(),
        !(aZ.type !== "pointerup" || b0.dich < 0) &&
          ((aj = -1),
          b0.tuO < 0
            ? (as(b0.dich, b0.skill), ac.emit("skill:pad-set", { slot: b0.dich, page: ah() }))
            : aw(b0.tuO, b0.dich),
          aY())));
  }
  ae.addEventListener("pointerdown", (aZ) => {
    aO && aR();
    let b0 =
      (aZ.button || 0) === 0 && aZ.target.closest ? aZ.target.closest(".mvcb-ban, .mvpt-o") : null;
    if (!b0) return;
    let b1 = b0.classList.contains("mvpt-o") ? Number(b0.dataset.slot) : -1,
      b2 = b1 >= 0 ? aq(b1) : null,
      b3 =
        b1 >= 0
          ? b2 && b2.known
          : ai() && typeof ai().known == "function"
            ? ai().known(Number(b0.dataset.skill))
            : null,
      b4 = b3 ? b3.def : null;
    !b4 ||
      !(b4.icon > 0) ||
      ((aO = {
        id: aZ.pointerId,
        tuO: b1,
        skill: b4.id,
        icon: b4.icon,
        x0: aZ.clientX,
        y0: aZ.clientY,
        t0: performance.now(),
        src: b0,
        bong: null,
        dich: -1,
        w: 0,
        h: 0,
      }),
      addEventListener("pointermove", aS, !0),
      addEventListener("pointerup", aT, !0),
      addEventListener("pointercancel", aT, !0));
  });
  let aU = 0,
    aV = 0;
  function aW() {
    (clearTimeout(aU), (aU = setTimeout(aY, 400)));
  }
  let aX = "";
  function aY() {
    if (ae.classList.contains("hidden")) return;
    let aZ = [];
    ap.forEach((b2, b3) => {
      let b4 = aq(b3),
        b5 = b4 && b4.known ? b4.known : null,
        b6 = b5 ? b5.def.icon | 0 : b4 ? ar(b4.itemId) : 0;
      if (
        (b5 && aZ.push(b5.def.id),
        b2.n.classList.toggle("is-chon", b3 === aj),
        b2.n.classList.toggle("is-co", b6 > 0),
        b6 > 0)
      ) {
        let b8 = gn(b6);
        b2.ic.getAttribute("src") !== b8 && (b2.ic.src = b8);
      } else b2.ic.removeAttribute("src");
      let b7 = b4 && b4.itemId ? b4.itemId : 0;
      (b2.n.classList.toggle("is-vp", b7 > 0),
        (b2.so.textContent = b7 > 0 && aB() ? String(aB().quickCountOf(b7)) : ""),
        b2.n.setAttribute(
          "aria-label",
          "Ô\x20" +
            (b3 + 1) +
            ":\x20" +
            (b5 ? b5.def.name : b7 > 0 ? (aC(b7) ? aC(b7).name : "vật phẩm") : "trống"),
        ));
    });
    for (let [b2, b3] of [
      [aJ, ak === "vc"],
      [aK, ak === "vp"],
    ])
      (b2.classList.toggle("is-tat", !b3), (b2.dataset.on = b3 ? "1" : "0"));
    if (ak === "vp") {
      let b4 = al > 0 ? aC(al) : null;
      am.textContent = b4 ? gt.camVp(b4.name) : gt.motaVp;
    }
    ak === "vp" && aI();
    let b0 = az(),
      b1 = JSON.stringify([b0.map((b5) => b5.map((b6) => b6.id)), aZ]);
    b1 !== aX && ((aX = b1), aA(b0, aZ));
  }
  return (
    ac.on("skill:learned", aY),
    ac.on("settings:changed", (aZ) => {
      aZ &&
        typeof aZ.key == "string" &&
        (aZ.key.startsWith("padX") || aZ.key === "padPage") &&
        aY();
    }),
    {
      el: ae,
      ve: aY,
      mo() {
        (ae.classList.remove("hidden"),
          (aj = -1),
          (aX = ""),
          (aH = ""),
          clearInterval(aV),
          (aV = setInterval(aY, 400)),
          aL("vc"));
      },
      an() {
        (ae.classList.add("hidden"), clearTimeout(aU), clearInterval(aV), (al = 0), aR());
      },
      camVatPham(aZ) {
        !d(aC(aZ)) || a2(e) || (aL("vp"), (al = aZ), aY());
      },
      get dang() {
        return !ae.classList.contains("hidden");
      },
      get chon() {
        return aj;
      },
      get trang() {
        return ah();
      },
    }
  );
}
var Eo = a7("/art/program526/skin/ui.tse/"),
  Oo = a7("/art/program526/skin/sceneRes.tse/"),
  Mo = Eo + "ui.kungfu.ico.add.png",
  Vt = (a8) => a7("/res/data/ico_jpg/icon_" + (a8 | 0) + ".jpg"),
  dt = (a8) => String(a8).replace(/[\s:：]+$/, ""),
  ct = (a8) => D["StudyCanvas#" + a8],
  xt = (a8) => D["UpgradeCanvas#" + a8],
  _t = {
    dieuKien: "Điều kiện",
    nangCap: "Nâng cấp",
    phimTat: "Cài đặt phím tắt",
    combo: "Cài đặt combo",
    cgTieuDe: "Cảnh Giới Võ Học",
    cg: [
      "Giang Hồ Tiểu Tốt",
      "Cao Thủ Võ Lâm",
      "Hành Hiệp Giang Hồ",
      "Nhất Đại Tôn Sư",
      "Vấn Thiên Tôn Sư",
      "Anh Hùng Thiên Hạ",
      "Cửu Ngũ Chí Tôn",
    ],
    nhom: ["Hành vi", "Học tập", "Hợp Luyện"],
  },
  Go = [154, 229.7, 305.3, 381, 456.7, 532.3, 608],
  io = {
    1: [380, 154],
    2: [380, 323],
    3: [380, 492],
    4: [264, 211],
    5: [322, 270],
    6: [264, 380],
    7: [322, 439],
    8: [264, 549],
    9: [322, 608],
  };
Go.forEach((a8, a9) => {
  io[10 + a9] = [448, a8];
});
var co = [
  { o: 2, g: [403.5, 209, 3, 101, "v"], m: [395, 308] },
  { o: 3, g: [403.5, 378, 3, 101, "v"], m: [395, 477] },
  { o: 4, g: [289, 179, 86, 18, "tl"], m: [279, 196] },
  { o: 5, g: [319, 236, 28, 20, "tr"], m: [337, 255] },
  { o: 6, g: [289, 348, 86, 18, "tl"], m: [279, 365] },
  { o: 7, g: [319, 405, 28, 20, "tr"], m: [337, 424] },
  { o: 8, g: [289, 517, 86, 18, "tl"], m: [279, 534] },
  { o: 9, g: [319, 574, 28, 20, "tr"], m: [337, 593] },
];
[211.8, 287.4, 363.1, 438.8, 514.4, 590.1].forEach((a8, a9) =>
  co.push({ o: 11 + a9, m: [463, a8] }),
);
var No = 5,
  to = 25,
  en = {};
([154, 255, 355, 456, 556].forEach((a8, a9) => {
  en[1 + a9] = [360, a8];
}),
  [203.4, 305.4, 407.4, 509.4, 608].forEach((a8, a9) => {
    en[6 + a9] = [280, a8];
  }),
  [204, 305, 407, 508].forEach((a8, a9) => {
    en[11 + a9] = [440, a8];
  }));
var an = [];
([209, 309, 410, 510].forEach((a8, a9) =>
  an.push({ o: 2 + a9, g: [383.5, a8, 3, 32, "v"], m: [375, a8 + 31] }),
),
  [188.4, 290.4, 392.4, 494.4, 593].forEach((a8, a9) =>
    an.push({ o: 6 + a9, g: [303.5, a8 - 11.4, 52, 12, "tl"], m: [295, a8] }),
  ),
  an.push(
    { o: 12, g: [463.5, 259, 3, 32, "v"], m: [455, 290] },
    { o: 14, g: [463.5, 462, 3, 32, "v"], m: [455, 493] },
  ));
var so = [254.5, 324.5, 394.5, 464.5],
  _o = [211, 271, 388, 480, 597],
  lo = {};
for (let n = 1; n <= 20; n++) lo[n] = [so[(n - 1) % 4], _o[Math.floor((n - 1) / 4)]];
var Po = so.map((a8, a9) => ({ o: 13 + a9, g: [a8 + 23.5, 445, 3, 23, "v"], m: [a8 + 15.5, 466] })),
  Ao = [
    [359, 165, 52],
    [359.5, 342, 51],
    [351, 551, 68],
  ],
  Tt = [
    { id: K, chu: D["门派绝学"], nen: "nen-phai", pos: io, lines: co },
    { id: L, chu: D["江湖绝学"], nen: "nen-gh", pos: en, lines: an },
    { id: M, chu: D["其他绝学"], nen: "nen-khac", pos: lo, lines: Po },
  ],
  no = 1,
  fn = 2;
function oo(a8) {
  return a8.tab === G || a8.id === O;
}
function Pt(a8, a9, aa, ab, ac, ad) {
  let ae = x(w("div", "mvc-i mvc-i-" + a9), { x: aa, y: ab, w: ac, h: ad });
  return (a8.append(ae), ae);
}
function rt(a8, a9, aa, ab, ac, ad, ae) {
  let af = x(w("div", "mvc-t " + (aa || ""), a9), { x: ab, y: ac, w: ad, h: ae });
  return (a8.append(af), af);
}
function eo(a8, a9, aa, ab, ac, ad, ae) {
  let af = rt(a8, "", "mvc-nhe " + aa, ab, ac, ad, ae),
    ag = /^(.*?)(\d+)$/.exec(a9);
  return (af.append(ag ? ag[1] : a9), ag && af.append(w("span", "mvc-so", ag[2])), af);
}
function ao(a8, a9, aa, ab) {
  let ac = x(w("div", "mvc-ten"), { x: a9, y: aa, w: ab, h: 27 }),
    ad = y("", "the-chon");
  return (ac.append(ad), a8.append(ac), (ae) => z(ad, ae));
}
function Et(a8, a9, aa) {
  let ab = [{ chu: a9.name, mau: "rgb(255, 186, 47)" }];
  for (let ac of a9.lines)
    ac.rule
      ? ab.push(
          {
            chu: a9.desc.map((ad) => ad.text).join(""),
            kieu: "mo-ta",
            mau: a9.desc[0] ? a9.desc[0].color : void 0,
          },
          { kieu: "ke" },
        )
      : ac.text && ac.text.trim() && ab.push({ chu: ac.text, kieu: "mo-ta", mau: ac.color });
  return s({ neo: a8, w: 400, dong: ab, xuyen: aa });
}
function ve(a8) {
  let { bus: a9, game: aa } = a8,
    ab = aa && aa.skillPanels;
  if (!ab) return;
  let ac = Q(
    a8.addStyle,
    ["css/skills.css", "css/m/vo-cong.css", "css/m/vo-cong-combo.css"],
    "kỹ năng",
  );
  aa.skillGuide = Jn(a8);
  let ad = ab.ui,
    ae = ab.xinfa,
    af = ad.model;
  ad.mTip = (b2, b3) => t((b4) => Et(b2, b3, b4));
  let ag = (b2, b3, b4) =>
      u(b2, (b5) => Et(b2, ad.tipModel(b3, af.known.get(b3.id) || b4 || null), b5)),
    ah = null,
    ai = null,
    aj = null,
    ak = null,
    al = null,
    am = "",
    ap = new Map(),
    aq = new Map(),
    ar = null,
    as = !1,
    au = null,
    av = null,
    aw = 0,
    ax;
  function ay() {
    ((ah = h({
      tieuDe: D["武功技能"],
      x: 180,
      y: 53,
      w: 920,
      h: 645,
      tieuDeW: 385,
      ten: "mvc-cs",
      onDong: () => aQ(),
    })),
      (aj = w("div", "mvc-pane")),
      ah.el.append(aj),
      (au = Zn({
        win: ah,
        ui: ad,
        game: aa,
        bus: a9,
        model: af,
        pad: () => a8.mobile && a8.mobile.pad,
      })),
      (av = qn({
        win: ah,
        ui: ad,
        game: aa,
        bus: a9,
        model: af,
        pad: () => a8.mobile && a8.mobile.pad,
      })),
      a0(ah.el, 580, 540, 480, 128),
      (ai = i({
        ds: [...Tt.map((b5) => b5.chu), _t.phimTat, _t.combo],
        x: 238,
        y: 86,
        buoc: 161,
        kieu: "ngang",
        vao: ah.el,
        onChon: (b5) => {
          ((aw = Math.max(0, b5 - Tt.length + 1)),
            aw ? (ax = void 0) : ((ad.tab = Tt[b5].id), (ad.selectedId = 0)),
            aE());
        },
      })),
      (ai.nodes[Tt.length].dataset.the = "phim-tat"),
      (ai.nodes[Tt.length + 1].dataset.the = "combo"));
    let b2 = A(B(x(w("button", "mvc-nut-cg"), { x: 1118, y: 645, w: 150, h: 35 }), 150, 35));
    ((b2.type = "button"),
      b2.append(w("span", "mvc-nut-cg-chu", D["武学境界"])),
      b2.addEventListener("click", () => {
        ((as = !as), az());
      }),
      ah.el.append(b2));
    let b3 = A(
      B(x(w("button", "mvc-nut-cg mvc-nut-tl"), { x: 960, y: 645, w: 150, h: 35 }), 150, 35),
    );
    ((b3.type = "button"),
      b3.append(w("span", "mvc-nut-cg-chu", a1)),
      b3.addEventListener("click", () => a9.emit("congbo:yeu-cau", {})),
      ah.el.append(b3),
      (ar = { nut: b2, el: w("div", "mvc-cg"), rows: [] }),
      Pt(ar.el, "cg-nen", 1015, 89, 253, 546),
      rt(ar.el, _t.cgTieuDe, "mvc-muc-chu mvc-giua", 1067, 102, 148, 27),
      N.forEach((b5, b6) => {
        let b7 = 145 + 64 * b6,
          b8 = Pt(ar.el, "cg-o", 1025, 148.5 + 64 * b6, 47, 47),
          b9 = w("img", "mvc-cg-hinh");
        ((b9.alt = ""),
          (b9.draggable = !1),
          (b9.src = Oo + "ui.jingjie.j" + (b6 + 1) + ".png"),
          x(b9, { x: 1026, y: 149.5 + 64 * b6, w: 45, h: 45 }),
          ar.el.append(b9));
        let ba = rt(ar.el, _t.cg[b6], "mvc-cg-ten", 1081, b7, 175, 27),
          bb = rt(
            ar.el,
            D["KungFuLvCanvas#0"].replace("$0", String(b5)),
            "mvc-cg-can",
            1081,
            b7 + 27,
            175,
            27,
          );
        ar.rows.push({ need: b5, o: b8, img: b9, ten: ba, can: bb });
      }),
      (ar.tong = rt(ar.el, "", "mvc-cg-tong mvc-giua", 1015, 598, 253, 27)));
    let b4 = x(w("div", "mvc-cg-clip"), { x: 1015, y: 89, w: 253, h: 546 });
    (b4.append(ar.el), ah.el.append(b4));
  }
  function az() {
    if (!ar) return;
    let b2 = af.totalLevel;
    (ar.nut.classList.toggle("is-mo", as), ar.el.classList.toggle("is-mo", as));
    for (let b3 of ar.rows) {
      let b4 = b2 >= b3.need;
      ((b3.o.className = "mvc-i mvc-i-cg-o" + (b4 ? "" : "-xam")),
        b3.img.classList.toggle("is-xam", !b4),
        b3.ten.classList.toggle("is-xam", !b4),
        b3.can.classList.toggle("is-xam", !b4));
    }
    ar.tong.textContent = D["KungFuLvCanvas#1"].replace("$0", String(b2));
  }
  function aA(b2, b3) {
    let b4 = af.known.get(b2.id) || null,
      b5 = ad.learnedIn(b2),
      b6 = x(
        w("div", "mvc-o" + (b5 ? "" : " is-xam") + (b2.id === ad.selectedId ? " is-chon" : "")),
        { x: b3[0], y: b3[1], w: 50, h: 50 },
      );
    ((b6.dataset.skill = String(b2.id)),
      (b6.dataset.vlTap = "1"),
      b6.append(w("div", "mvc-o-khung")));
    let b7 = w("img", "mvc-o-hinh");
    if (
      ((b7.alt = ""),
      (b7.draggable = !1),
      (b7.src = Vt(b2.icon)),
      b6.append(b7),
      (ad.tab !== M || b2.tab === H) && b6.append(w("span", "mvc-o-cap", ad.levelText(b4))),
      ad.canLevelUp(b2, b4))
    ) {
      let b8 = w("img", "mvc-o-cong");
      ((b8.alt = ""), (b8.src = Mo), b6.append(b8));
    }
    return (
      b6.append(w("div", "mvc-o-chon")),
      B(b6, 50, 50, 8),
      b6.addEventListener("click", () => {
        (ad.setPick(b4 ? b2.id : 0), ad.selectedId !== b2.id && ((ad.selectedId = b2.id), aE()));
      }),
      ag(b6, b2, b4),
      b6
    );
  }
  function aB(b2, b3) {
    let b4 = [];
    if (b2.g) {
      let [b5, b6, b7, b8, b9] = b2.g,
        ba = w("div", "mvc-ke mvc-ke-" + b9 + (b3 ? " is-sang" : ""));
      (b9 === "v"
        ? x(ba, { x: b5, y: b6, w: b7, h: b8 })
        : b9 === "tl"
          ? x(ba, { x: b5 - 1.5, y: b6 - 1.5, w: b7 + 1.5, h: b8 + 1.5 })
          : x(ba, { x: b5, y: b6 - 1.5, w: b7 + 1.5, h: b8 + 1.5 }),
        b4.push(ba));
    }
    return (
      b2.m &&
        b4.push(
          x(w("div", "mvc-i mvc-i-mui-" + (b3 ? "vang" : "xam")), {
            x: b2.m[0],
            y: b2.m[1],
            w: 20,
            h: 10.5,
          }),
        ),
      b4
    );
  }
  function aC(b2, b3, b4, b5) {
    b2.append(x(w("div", "mvc-nhan", b4), { x: b3, y: 0, w: 80, h: 27 }));
    let b6 = x(w("div", "mvc-gt"), { x: b3 + 90, y: 0, w: 135, h: 27 });
    (b5 instanceof HTMLElement ? b6.append(b5) : (b6.textContent = b5), b2.append(b6));
  }
  function aD(b2, b3, b4, b5) {
    (rt(aj, b3, "mvc-ngoc", 580, 549.5 + 40 * b2, 135, 27),
      p({
        x: 715,
        y: 548 + 40 * b2,
        w: 205,
        h: 30,
        chu: b4,
        mau: b5 ? "" : "rgb(255, 58, 58)",
        vao: aj,
      }));
  }
  function aE() {
    if (!ah || !ah.mo) return;
    if (aw === no) {
      (aH(), ai.datChon(Tt.length), av.an(), au.dang ? au.ve() : au.mo(), az());
      return;
    }
    if ((au.an(), aw === fn)) {
      (aH(), ai.datChon(Tt.length + 1), av.dang ? av.ve() : av.mo(ax), (ax = void 0), az());
      return;
    }
    av.an();
    let b2 = Math.max(
        0,
        Tt.findIndex((b8) => b8.id === ad.tab),
      ),
      b3 = Tt[b2];
    ai.datChon(b2);
    let b4 = ad.tabSkills();
    b4.some((b8) => b8.id === ad.selectedId) || (ad.selectedId = b4.length > 0 ? b4[0].id : 0);
    let b5 = af.defs.get(ad.selectedId),
      b6 = b2 + "|" + b4.map((b8) => b8.id).join(",") + "|" + (b3.id === M ? ad.selectedId : "");
    (b6 !== am
      ? (aH(),
        (am = b6),
        (ak = w("div", "mvc-cay")),
        (ak.style.display = "contents"),
        (al = w("div", "mvc-ct")),
        (al.style.display = "contents"),
        aj.append(ak, al),
        aI(b3, b4, b5))
      : aJ(b3, b4),
      (al.textContent = ""));
    let b7 = aj;
    aj = al;
    try {
      let b8 = af.defs.get(ad.selectedId);
      b8 && aK(b8, af.known.get(b8.id) || null);
    } finally {
      aj = b7;
    }
    az();
  }
  let aF = (b2) => {
      let b3 = af.known.get(b2.id) || null;
      return (
        (ad.learnedIn(b2) ? 1 : 0) +
        "|" +
        (b3 ? 1 : 0) +
        "|" +
        ad.levelText(b3) +
        "|" +
        (ad.canLevelUp(b2, b3) ? 1 : 0) +
        "|" +
        (b2.id === ad.selectedId ? 1 : 0)
      );
    },
    aG = (b2) => b2 !== void 0 && ad.learnedIn(b2);
  function aH() {
    ((aj.textContent = ""), (am = ""), (ak = null), (al = null), ap.clear(), aq.clear());
  }
  function aI(b2, b3, b4) {
    let b5 = aj;
    aj = ak;
    try {
      let b6 = Pt(aj, b2.nen, 198, 132, 884, 548);
      if (b2.id === M) {
        let b7 = !!b4 && oo(b4);
        ((b7 || (b4 && !ad.learnedIn(b4) && !b4.book)) &&
          (b6.classList.add("is-gon"), Pt(aj, "khac-bu", 569, 499, 504, 6)),
          b7 && Pt(aj, "tang-bu", 952, 152, 110, 33),
          Ao.forEach(([b8, b9, ba], bb) =>
            rt(aj, _t.nhom[bb], "mvc-muc-chu mvc-giua", b8 - 20, b9, ba + 40, 27),
          ));
      }
      for (let b8 of b2.lines) {
        let b9 = aG(b3.find((bb) => bb.showOrder === b8.o)),
          ba = aB(b8, b9);
        (aj.append(...ba), aq.set(b8, { lit: b9, els: ba }));
      }
      for (let bb of b3) {
        let bc = b2.pos[bb.showOrder];
        if (bc) {
          let bd = aA(bb, bc);
          (aj.append(bd), ap.set(bb.id, { ky: aF(bb), el: bd }));
        }
      }
    } finally {
      aj = b5;
    }
  }
  function aJ(b2, b3) {
    for (let b4 of b2.lines) {
      let b5 = aG(b3.find((b7) => b7.showOrder === b4.o)),
        b6 = aq.get(b4);
      if (b6 && b6.lit !== b5 && b6.els.length > 0) {
        let b7 = aB(b4, b5);
        (b6.els[0].before(...b7),
          b6.els.forEach((b8) => b8.remove()),
          aq.set(b4, { lit: b5, els: b7 }));
      }
    }
    for (let b8 of b3) {
      let b9 = ap.get(b8.id),
        ba = b9 ? aF(b8) : "";
      if (b9 && b9.ky !== ba) {
        let bb = aA(b8, b2.pos[b8.showOrder]);
        (b9.el.replaceWith(bb), ap.set(b8.id, { ky: ba, el: bb }));
      }
    }
  }
  function aK(b2, b3) {
    let b4 = ad.learnedIn(b2),
      b5 = oo(b2),
      b6 = b2.mode !== Z,
      b7 = b2.tab === J,
      b8 = af.up.get(b2.id) || null,
      b9 = b7 || !b8 || b8.top,
      ba = x(w("div", "mvc-o" + (b4 || b5 ? "" : " is-xam")), { x: 580, y: 154, w: 50, h: 50 });
    ba.append(w("div", "mvc-o-khung"));
    let bb = w("img", "mvc-o-hinh");
    if (
      ((bb.alt = ""),
      (bb.src = Vt(b2.icon)),
      ba.append(bb),
      aj.append(ba),
      ao(aj, 640, 149, 320)(b2.name),
      !b5)
    ) {
      if (b4) {
        if ((eo(aj, xt(4) + (b3 ? b3.level : 0), "mvc-cam mvc-giua", 958, 155.5, 97, 27), b8)) {
          let bf = ad.actions.level(),
            bg = b8.total - b8.train,
            bh = xt(7),
            bi = "mvc-xanh";
          (bf <= b8.need
            ? (bh = xt(5))
            : (ad.actions.copper() < b8.copper || af.zhenqi < bg) &&
              ((bh = xt(6).replace("$0", String(bf))), (bi = "mvc-ngoc")),
            rt(aj, bh, bi, 641, 176, 400, 27));
        }
      } else {
        let bj = ad.actions.level() >= b2.needLevel;
        (rt(aj, ct(bj ? 4 : 5), bj ? "mvc-xanh" : "mvc-do", 641, 176, 320, 27),
          eo(aj, ct(0), "mvc-cam mvc-giua", 973, 155.5, 67, 27));
      }
    }
    let bc = f({ x: 580, y: 234, w: 485, h: 247, vao: aj });
    ((bc.noi.style.position = "relative"), (bc.noi.style.width = "455px"));
    let bd = [];
    if (!b5) {
      if (
        (bd.push([dt(ct(6)), ct(b6 ? 7 : 9)]),
        b6 && bd.push([dt(ct(8)), b2.scope === 1 ? ct(16) : ct(12)]),
        b4)
      ) {
        if (b9) bd.push([dt(xt(9)), dt(xt(8).replace(xt(9), ""))]);
        else {
          let bk = r({ x: 0, y: 9.5, w: 135, h: 8, giaTri: b8.train, toiDa: b8.total });
          bd.push([dt(xt(9)), bk.el]);
        }
      }
      b6 && bd.push([dt(ct(10)), String(b2.range)]);
    }
    for (let bl = 0; bl < bd.length; bl += 2) {
      let bm = w("div", "mvc-hang");
      (aC(bm, 0, bd[bl][0], bd[bl][1]),
        bd[bl + 1] && aC(bm, 230, bd[bl + 1][0], bd[bl + 1][1]),
        bc.noi.append(bm));
    }
    let be = w("div", "mvc-sub");
    (be.append(w("span", "", dt(b5 ? D["OtherCanvas#1"] : ct(11)))), bc.noi.append(be));
    for (let bp of String(b2.desc || "").split("\x0a")) bc.noi.append(w("div", "mvc-mota", bp));
    (requestAnimationFrame(() => bc.capNhat()), !b5 && (b4 ? aM(b2, b3, b8, b9, b7) : aL(b2)));
  }
  function aL(b2) {
    if (!b2.book) return;
    let b3 = ad.actions.level(),
      b4 = ad.actions.items(),
      b5 = b4 && b4.store ? b4.store.countOf(b2.book) : 0,
      b6 = b2.tab === H;
    (aD(0, dt(ct(13)), String(b2.needLevel), b3 >= b2.needLevel),
      aD(1, dt(ct(14)), b6 || b5 === 0 ? ad.bookName(b2) : "", b5 > 0),
      b6 && aD(2, dt(ct(15)), String(b2.bangGong), !(b2.bangGong > ad.actions.guildGong())));
    let b7 = b4 && b4.def ? b4.def(b2.book) : void 0,
      b8 = b7 && b7.icon > 0 ? b7.icon : b2.bookIcon;
    if (b8 > 0) {
      let b9 = g({
        x: 965,
        y: 548,
        hinh: Vt(b8),
        so: b5 > 1 ? b5 : "",
        tat: b5 === 0,
        nhan: ad.bookName(b2),
        onBam: () => ad.showItemTip(b2.book, b9.el),
        onGiu: () => ad.showItemTip(b2.book, b9.el),
        vao: aj,
      });
    }
    l({
      chu: ct(3),
      kieu: "nho-vang",
      x: 930,
      y: 618,
      w: 130,
      h: 40,
      tat: b5 === 0,
      vao: aj,
      onBam: () => ad.actions.learn(b2),
    }).classList.add("mvc-nut-hoc");
  }
  function aM(b2, b3, b4, b5, b6) {
    if (
      (Pt(aj, "muc", 580, 510, 480, 29),
      rt(aj, _t.dieuKien, "mvc-muc-chu mvc-giua", 760, 511, 120, 27),
      b6)
    )
      return;
    let b7 = ad.actions.level(),
      b8 = ad.actions.copper(),
      b9 = b4 ? b4.total - b4.train : 0;
    if (
      (aD(0, dt(ct(13)), b5 ? "0" : String(b4.need), b5 || b7 >= b4.need),
      aD(1, dt(xt(2)), b5 ? "0" : String(b4.copper), b5 || b8 >= b4.copper),
      aD(2, dt(xt(3)), b5 ? "0" : String(b9), b5 || af.zhenqi >= b9),
      l({
        chu: _t.nangCap,
        kieu: "nho-vang",
        x: 930,
        y: 578,
        w: 130,
        h: 40,
        tat: b5,
        vao: aj,
        khe: { y: 14 },
        onBam: () => ad.actions.upgrade(b2.id, ad.useItem),
      }),
      b5)
    )
      ad.useItem = !1;
    else {
      let ba = o({
        chu: "",
        x: 930,
        y: 620,
        bat: ad.useItem,
        khe: { y: 14 },
        vao: aj,
        onDoi: (be) => {
          ad.useItem = be;
        },
      });
      ba.el.classList.add("mvc-tick");
      let bb = D["使用武功升级丹"].split("\x20"),
        bc = Math.ceil(bb.length / 2),
        bd = ba.el.querySelector(".mk-tick-chu");
      [bb.slice(0, bc), bb.slice(bc)]
        .filter((be) => be.length)
        .forEach((be) => bd.append(y(be.join("\x20"), "tick-don")));
    }
  }
  function aN() {
    if (ac.hong()) {
      ac.bao(a8.ui || document.getElementById("ui"), aN);
      return;
    }
    ((aP = !1), ah || ay(), (ad.panelOpen = !0), ah.hien(), aE());
  }
  let aO = () => !!document.querySelector(".cp-char.kf-on:not(.hidden)"),
    aP = !1;
  ad.giuChon = () => aP && aO();
  function aQ() {
    ((aw = 0),
      (ad.tab = K),
      (ad.selectedId = 0),
      av && (av.an(), au.an()),
      (ad.panelOpen = !1),
      ad.hideTip(),
      (aP = ad.pickId > 0 && aO()),
      aP || ad.setPick(0),
      ah && ah.an());
  }
  ((ad.togglePanel = () => {
    ah && ah.mo ? aQ() : aN();
  }),
    (ad.openCombo = (b2) => {
      ((aw = fn), (ax = b2), !ah || !ah.mo ? aN() : aE());
    }),
    (ad.openPhimTat = (b2) => {
      ((aw = no), !ah || !ah.mo ? aN() : aE(), b2 > 0 && au.camVatPham(b2));
    }),
    a9.on("skill:phim-tat", (b2) => ad.openPhimTat(b2 && b2.itemId)),
    a9.on("pkchain:open", (b2) =>
      ad.openCombo(b2 && Number.isInteger(b2.chain) ? b2.chain : void 0),
    ),
    a9.on("pkchain:close", () => {
      aw === fn && ah && ah.mo && aQ();
    }),
    (ad.openAt = (b2) => {
      let b3 = af.defs.get(b2),
        b4 = b3 ? P(b3) : 0;
      b4 && ((ad.tab = b4), (ad.selectedId = b2), (aw = 0), aN());
    }));
  let aR = ad.refresh.bind(ad),
    aS = a5(aE);
  ((ad.refresh = () => {
    (aR(), aS());
  }),
    (ad.refreshDetail = aS),
    (ad.flyToBar = (b2, b3) => {
      let b4 = af.defs.get(b2),
        b5 = aj && aj.querySelector('.mvc-o[data-skill="' + b2 + "\x22]"),
        b6 = a8.mobile && a8.mobile.pad,
        b7 = null;
      for (let bc = 0; b6 && !b7 && bc < X; bc++)
        b7 = b6.ctl["s" + bc] && Y(b6.page(), bc).bar === b3 - 1 ? b6.ctl["s" + bc].el : null;
      if (!b4 || !b5 || !b7) return;
      let b8 = b5.getBoundingClientRect(),
        b9 = b7.getBoundingClientRect();
      if (b8.width <= 0 || b9.width <= 0) return;
      let ba = w("div", "skill-fly"),
        bb = w("img", "skill-icon");
      ((bb.alt = ""),
        (bb.draggable = !1),
        (bb.src = Vt(b4.icon)),
        ba.append(bb, w("span", "skill-key", String(b3 % 10))),
        Object.assign(ba.style, {
          position: "fixed",
          left: b8.left + "px",
          top: b8.top + "px",
          width: b8.width + "px",
          height: b8.height + "px",
          zIndex: "100000",
        }),
        Object.assign(bb.style, { width: b8.width + "px", height: b8.height + "px" }),
        document.body.append(ba),
        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            ba.style.transform =
              "translate(" +
              Math.round(b9.left - b8.left) +
              "px, " +
              Math.round(b9.top - b8.top) +
              "px)";
          }),
        ),
        setTimeout(() => ba.remove(), 4100));
    }));
  let aT = null,
    aU = 0,
    aV = !1,
    aW = "",
    aX = (b2) => b2.map((b3) => b3.def.id).join(",");
  function aY() {
    let b2 = h({
        tieuDe: D["心法修炼"],
        x: 420,
        y: 160,
        w: 440,
        h: 445,
        tieuDeW: 288,
        ten: "mvc-tp",
        onDong: () => b1(!1),
      }),
      b3 = b2.el;
    (Pt(b3, "tp-nen", 438, 200.5, 404, 326),
      rt(
        b3,
        D["打坐时您不但可以获得经验与真气收益，还可以选择修炼一种心法，增加熟练度"],
        "mvc-vang mvc-giua mvc-xuong",
        465,
        212,
        351,
        54,
      ),
      rt(
        b3,
        D["XinfaPanel#请在本处选择一种心法"].replace(/<br>/g, "\x20"),
        "mvc-muc-chu mvc-giua",
        519,
        276,
        242,
        27,
      ));
    let b4 = ao(b3, 489, 314, 190);
    rt(b3, D["当前层数"] + ":", "mvc-ngoc mvc-nhe", 499, 342.5, 85, 27);
    let b5 = rt(b3, "", "mvc-vang mvc-nhe", 584, 342.5, 95, 27),
      b6 = g({ x: 688, y: 313, vao: b3 });
    u(b6.el, (be) => {
      let bf = aZ();
      return bf ? Et(b6.el, ad.tipModel(bf.def, af.known.get(bf.def.id) || bf), be) : null;
    });
    let b7 = A(B(x(w("button", "mvc-tp-mo"), { x: 750, y: 313, w: 22, h: 59 }), 22, 59, { x: 4 }));
    ((b7.type = "button"),
      b7.setAttribute("aria-label", D["XinfaPanel#心法层数"].replace("$0", "").trim()),
      b7.addEventListener("click", () => {
        ((aV = !aV), b0());
      }),
      b3.append(b7));
    let [b8, b9] = D["XinfaPanel#武功或心法的熟练度"].split("</u></font>"),
      ba = x(w("div", "mvc-tp-note"), { x: 450, y: 413, w: 380, h: 102 });
    ba.append(w("div", "mvc-cam-dam", D["温馨提示"] + ":"));
    let bb = w("div", "mvc-tp-note-than");
    (bb.append(w("span", "", D["当"] + "\x20"), w("span", "mvc-cam", b8), w("span", "", b9)),
      ba.append(bb),
      (ba.dataset.vlTap = "1"),
      ba.addEventListener("click", () => {
        let be = (bf, bg) =>
          D[bf]
            .split("<br>")
            .filter(Boolean)
            .map((bh) => ({ chu: bh, mau: bg }));
        s({
          neo: ba,
          w: 420,
          dong: [
            ...be("XinfaPanel#武功层数信息", "var(--mk-vang)"),
            ...be("XinfaPanel#武功熟练度信息", "var(--mk-xanh)"),
            ...be("XinfaPanel#武功熟练度信息2", "var(--mk-cam)"),
          ],
        });
      }),
      b3.append(ba));
    let bc = l({
      chu: D["确定"],
      kieu: "nho-vang",
      x: 495,
      y: 545,
      w: 120,
      h: 40,
      vao: b3,
      onBam: () => {
        let be = aZ();
        (be && ae.actions.pick(be.def.id), b1(!1));
      },
    });
    l({ chu: D["取消"], kieu: "nho", x: 665, y: 545, w: 120, h: 40, vao: b3, onBam: () => b1(!1) });
    let bd = w("div", "mvc-tp-menu hidden");
    (b3.append(bd), (aT = { w: b2, ten: b4, cap: b5, o: b6, moBtn: b7, ok: bc, menu: bd }));
  }
  function aZ() {
    return ae.list().find((b2) => b2.def.id === aU) || null;
  }
  function b0() {
    if (!aT || !aT.w.mo) return;
    let b2 = ae.list(),
      b3 = aZ();
    if (
      (aT.ten(b3 ? b3.def.name : ""),
      (aT.cap.textContent = b3 ? ae.levelText(b3) : ""),
      aT.o.datDo({ hinh: b3 ? Vt(b3.def.icon) : "", nhan: b3 ? b3.def.name : "" }),
      aT.ok.datTat(!b3),
      aT.moBtn.classList.toggle("is-mo", aV),
      aT.menu.classList.toggle("hidden", !aV),
      (aT.menu.textContent = ""),
      aV)
    ) {
      let b4 = Math.max(1, Math.ceil(b2.length / 4)),
        b5 = Math.min(b4, No),
        b6 = b4 > b5 ? 290 + to : 290,
        b7 = k({ x: 779, y: 303, w: b6, h: 10 + 70 * b5, kieu: "toi" });
      aT.menu.append(b7.el || b7);
      let b8 = f({
        x: 779,
        y: 303,
        w: 290,
        h: 10 + 70 * b5,
        thanh: { x: 290, y: 0, w: to, h: 10 + 70 * b5 },
        vao: aT.menu,
      });
      (b8.el.classList.add("mvc-tp-cuon"),
        (b8.noi.style.position = "relative"),
        (b8.noi.style.height = 10 + 70 * b4 + "px"),
        b2.forEach((b9, ba) => {
          let bb = g({
            x: 10 + 70 * (ba % 4),
            y: 10 + 70 * Math.floor(ba / 4),
            hinh: Vt(b9.def.icon),
            so: ae.levelText(b9),
            chon: b9.def.id === aU,
            nhan: b9.def.name,
            khe: 10,
            vao: b8.noi,
            onBam: () => {
              ((aU = b9.def.id), (aV = !1), b0());
            },
          });
          ag(bb.el, b9.def, b9);
        }),
        requestAnimationFrame(() => b8.capNhat()));
    }
  }
  function b1(b2) {
    let b3 = b2 !== ae.open;
    if (((ae.open = b2), (aV = !1), ad.hideTip(), b2)) {
      (aT || aY(), aT.w.hien());
      let b4 = ae.list(),
        b5 = b4.find((b6) => b6.def.id === af.mental);
      ((aU = b5 ? b5.def.id : b4.length > 0 ? b4[0].def.id : 0), (aW = aX(b4)), b0());
    } else aT && aT.w.an();
    b3 && ae.actions.sound && ae.actions.sound(b2);
  }
  ((ae.toggle = () => b1(!(aT && aT.w.mo))),
    (ae.setOpen = (b2) => b1(b2)),
    (ae.refresh = (b2 = !1) => {
      if (!aT || !aT.w.mo) return;
      let b3 = ae.list(),
        b4 = aX(b3);
      ((b2 || b4 !== aW) && ((aW = b4), (aU = b3.length > 0 ? b3[0].def.id : 0)), b0());
    }),
    a9.on("net:state", (b2) => {
      b2 && b2.state === "closed" && (ah && ah.mo && aQ(), aT && aT.w.mo && b1(!1));
    }));
}
export { Et as a, ve as b };
