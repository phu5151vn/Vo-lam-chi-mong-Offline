import { c } from "./chunk-JXYCFMD2.js";
import { c as d, d as e } from "./chunk-6W54ZZM5.js";
import {
  A as f,
  C as g,
  G as h,
  M as j,
  r as k,
  s as l,
  t as m,
  w as n,
} from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import {
  B as o,
  C as p,
  D as r,
  a as s,
  d as t,
  e as u,
  f as v,
  g as w,
  h as x,
  i as y,
  j as B,
  k as C,
  l as E,
  m as H,
  n as J,
  o as L,
  p as M,
  q as N,
  r as P,
} from "./chunk-L4MXJWED.js";
import { k as R } from "./chunk-QOWQA7Q5.js";
import "./chunk-3OOPEHBK.js";
import { b as S, c as T, d as U, e as Z } from "./chunk-V5HPWMRW.js";
import { b as a0 } from "./chunk-HELW63RJ.js";
import {
  d as a1,
  e as a2,
  f as a3,
  g as a4,
  h as a5,
  i as a6,
  j as a7,
  l as a8,
  m as a9,
  o as aa,
  p as ab,
} from "./chunk-KBIIUWAQ.js";
import { j as ac, l as ad, m as ae, u as af } from "./chunk-L3BNZUPX.js";
import "./chunk-PZ2RIQ5K.js";
import { e as ag } from "./chunk-SQGTAHHV.js";
import { m as ah } from "./chunk-PI46AC43.js";
import { d as ai, f as aj } from "./chunk-77CHULEZ.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import "./chunk-QFW2SN56.js";
import "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import { A as ak, x as al } from "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
var Tt = -1,
  Et = -4,
  bt = {
    "gf-copper": al("/art/program526/skin/ui.tse/ui.ico.money.copper.png"),
    "gf-tpoint": al("/art/program526/skin/ui.tse/ui.ico.money.silver.png"),
    "gf-tpoint-locked": al("/art/program526/skin/ui.tse/ui.ico.money.lijin.png"),
  },
  q = {
    code: "Giftcode",
    ask: "Nhập mã thẻ quà tặng",
    take: "Nhận thưởng",
    no: "Mã số:",
    list: "Danh sách sự kiện",
    claimed: "Đã nhận",
    rewardAct: "Phần thưởng hoạt động",
    contentAct: "Nội dung hoạt động",
    empty: "Hiện chưa có sự kiện nhận quà bằng mã.",
  },
  z = 648;
function i(am, ao, ap, aq) {
  let ar = k(am, ao, ap);
  return (aq && l(ar, aq), ar);
}
function hn(am, ao, ap, aq, ar, as = !0) {
  if (a5(am)) {
    let ay = d({
      x: ao,
      y: ap,
      co: aq,
      hinh: ak("img/brand/m-qua-bi-an.webp"),
      so: "",
      khoa: !1,
      nhan: "",
    });
    return (ai(ay.el, a7), aj(ay.el), ay.el);
  }
  let au = a8[am.id],
    av = au
      ? bt[au] || ""
      : am.icon > 0
        ? "" + ag + am.icon + ".jpg"
        : am.iconBig > 0
          ? al("/res/data/ico_big/ico" + am.iconBig + ".png")
          : "",
    aw = !as || !(am.count > 0) ? "" : au ? a9(am.count) : am.count,
    ax = d({ x: ao, y: ap, co: aq, hinh: av, so: aw, khoa: !!am.bind, nhan: am.name });
  return (
    (am.id === Et || (!av && am.name)) && ax.el.append(k("div", "mpl-o-ten", am.name)),
    ar && am.id !== Tt && ar(ax.el, am),
    ax.el
  );
}
function mt(am) {
  let { bus: ao } = am,
    ap = null;
  return (
    ao.emit("gift:m", { panel: (aq) => (ap = Lt(aq)) }),
    ao.on("gift:dots", (aq) => ap && aq && ap.setClaimable(aq.ids || [])),
    ap
  );
}
function Lt(am) {
  let ao = null,
    ap = 0,
    aq = 0,
    ar = 0,
    as = !1,
    au = !1,
    av = [],
    aw = 0,
    ax = null,
    ay = [],
    az = [],
    aA = "",
    aB = new Set(),
    aC = new Map(),
    aD = [],
    aE = 0,
    aF = null,
    aG = 0,
    aH = null,
    aI = null;
  function aJ(b6 = !1) {
    ((au = b6), aP(!1), am.list(1));
  }
  function aK() {
    let b6 = (b7) =>
      av.some((b8) => H(b8.id) === b7 && b8.isNew) || [...aB].some((b8) => H(b8) === b7);
    (aI.nodes[0].querySelector(".mpl-cham").classList.toggle("hidden", !b6(!1)),
      aI.nodes[2].querySelector(".mpl-cham").classList.toggle("hidden", !b6(!0)));
  }
  function aL() {
    ao = f({ tieuDe: Z["限时大奖兑换"], x: 76, y: 30, w: 1121, h: 686, tieuDeW: 385, onDong: aM });
    let b6 = ao.el,
      b7 = 34,
      b8 = i("div", "mk-hop-toi mpl-hop", "", { x: 95, y: 96 + b7, w: 210, h: 570 }),
      b9 = i("div", "mpl-dau", "", { x: 95, y: 104 + b7, w: 210, h: 33 });
    b9.append(m(q.list, "the-chon"));
    let ba = i("div", "mk-hop-toi mpl-hop mpl-hop-noi", "", { x: 315, y: 96 + b7, w: 862, h: 570 });
    b6.append(b8, b9, ba);
    let bb = c({ x: 105, y: 146 + b7, w: 219, h: 512, vao: b6 });
    bb.el.classList.add("mpl-an-thanh");
    let bc = c({ x: 335, y: 106 + b7, w: 832, h: 552, vao: b6 });
    (bc.el.classList.add("mpl-cot"),
      (aI = g({
        ds: [Z["限时大奖兑换"], q.code, J],
        x: 105,
        y: 76,
        vao: b6,
        onChon: (bm) => (bm === 1 ? aW() : aJ(bm === 2)),
      })),
      [0, 2].forEach((bm) => aI.nodes[bm].append(i("i", "mpl-cham hidden"))),
      aI.hien(2, !1));
    let bd = i("div", "mpl-gc hidden", "", { x: 0, y: 0, w: 0, h: 0 }),
      be = c({ x: 105, y: 146 + b7, w: 199, h: 512, vao: bd }),
      bf = c({ x: 335, y: 190 + b7, w: 832, h: 468, vao: bd });
    bf.el.classList.add("mpl-gc-noi");
    let bg = i("div", "mpl-gc-ke", "", { x: 330, y: 181 + b7, w: 832, h: 1 }),
      bh = i("div", "mpl-code hidden", "", { x: 0, y: 0, w: 0, h: 0 }),
      bi = i("div", "mpl-t mpl-vang", q.no, { x: 335, y: 125 + b7, w: 90, h: 27 });
    bi.style.textAlign = "right";
    let bj = j({
      x: 435,
      y: 113 + b7,
      w: 470,
      h: 50,
      goiY: q.ask,
      toiDa: af,
      onXong: () => bl(),
      khe: { x: 20 },
    });
    bj.input.addEventListener("keydown", (bm) => bm.stopPropagation());
    let bk = h({
      chu: q.take,
      kieu: "vang",
      x: 925,
      y: 106 + b7,
      w: 200,
      h: 65,
      onBam: () => bl(),
      khe: { x: 20 },
    });
    (bh.append(bi, bj.el, bk, bg), bd.append(bh), b6.append(bd));
    function bl() {
      aw > 0 &&
        !aH.code.classList.contains("mpl-da-nhan") &&
        am.redeem(
          String(bj.input.value || "")
            .trim()
            .slice(0, af),
          aw,
        );
    }
    aH = { list: bb, giua: bc, gc: bd, listCode: be, noi: bf, code: bh, nhap: bj, nut: bk };
  }
  function aM() {
    ((ap = 0), (aq = 0), aN());
  }
  function aN() {
    (clearInterval(aE), (aE = 0), (aD = []));
  }
  function aO() {
    !aE && aD.length > 0 && ao && ao.mo && (aE = setInterval(() => aD.forEach((b6) => b6()), 1000));
  }
  function aP(b6) {
    ((as = b6),
      aI.datChon(b6 ? 1 : au ? 2 : 0),
      [aH.list.el, aH.giua.el].forEach((b7) => b7.classList.toggle("hidden", b6)),
      aH.gc.classList.toggle("hidden", !b6),
      aH.code.classList.add("hidden"),
      aR());
  }
  let aQ = () => (as ? aH.listCode : aH.list);
  function aR() {
    ((aH.list.noi.textContent = ""), (aH.listCode.noi.textContent = ""));
    let b6 = aQ().noi;
    aC.clear();
    let b7 = (b8, b9, ba, bb, bc, bd = !1) => {
      let be = i("div", as ? "mpl-dong mpl-dong--gc" : "mpl-dong");
      be.dataset.vlTap = "1";
      let bf = i("div", "mpl-t mpl-dong-ten", b9);
      bf.style.color = ba;
      let bg = i("div", "mpl-dong-gio hidden");
      bg.append(i("i", "mpl-gio"), i("span", "mpl-dong-so"));
      let bh = i("i", "mpl-cham hidden");
      (be.append(bf, bg, bh), bd && be.append(i("i", "mpl-tick", a2.tick)));
      let bi = { el: be, cham: bh, gio: bg, fresh: bb };
      (be.addEventListener("click", () => {
        bi.fresh = !1;
        let bj = av.find((bk) => bk.id === b8);
        (bj && (bj.isNew = !1), aS(b8), aK(), bc());
      }),
        be.addEventListener("vl-cuon-toi", () => aY(b8)),
        aC.set(b8, bi),
        b6.append(be),
        aS(b8));
    };
    (as
      ? ay.forEach((b8) => {
          let b9 = U(b8.text);
          b7(
            "c" + b8.code.id,
            T(b8.text),
            b9 === "#ffffff" ? "" : b9,
            !1,
            () => {
              (aZ(b8.code.id), am.info(E));
            },
            b8.code.claimed,
          );
        })
      : az.forEach((b8) => {
          let b9 = U(b8.name);
          b7(b8.id, T(b8.name), b9 === "#ffffff" ? "" : b9, b8.isNew, () => aV(b8.id));
        }),
      aQ().capNhat(),
      aT());
  }
  function aS(b6) {
    let b7 = aC.get(b6);
    b7 && b7.cham.classList.toggle("hidden", !(b7.fresh || aB.has(b6)));
  }
  function aT() {
    let b6 = as ? "c" + aw : ap;
    for (let [b7, b8] of aC)
      (b8.el.classList.toggle("is-chon", b7 === b6), b8.gio.classList.add("hidden"));
  }
  function aU() {
    let b6 = aC.get(ap);
    if (!b6 || !aF || as) return;
    let b7 = aF.now + Math.floor((performance.now() - aG) / 1000),
      b8 = aF.start > b7 ? aF.start - b7 : aF.end > b7 ? aF.end - b7 : 0;
    (b6.gio.classList.toggle("hidden", b8 <= 0), (b6.gio.lastChild.textContent = aa(b8)));
  }
  function aV(b6) {
    ((ap = b6), (aF = null), am.info(b6), aT());
  }
  function aW() {
    (as || aP(!0), aN(), (aH.noi.noi.textContent = ""), aH.noi.capNhat(), aV(E));
  }
  function aX(b6) {
    ay = b6.filter((b8) => b8.view === C && b8.code);
    let b7 = ax && ay.find((b8) => b8.code.claimed && !ax.has(b8.code.id));
    ((ax = null),
      b7 && (aw = b7.code.id),
      ay.some((b8) => b8.code.id === aw) || (aw = ay.length > 0 ? ay[0].code.id : 0),
      aR(),
      aZ(aw),
      aY("c" + aw));
  }
  function aY(b6) {
    let b7 = aC.get(b6),
      b8 = aQ().vs;
    if (b7) {
      let b9 = b7.el.offsetTop + b7.el.offsetHeight,
        ba = b8.viewport.clientHeight || 0;
      b8.setOffset(b9 > ba ? b9 - ba + 5 : 0);
    }
  }
  function aZ(b6) {
    ((aw = b6), aN());
    let b7 = ay.find((b9) => b9.code.id === b6);
    aH.code.classList.toggle("hidden", !b7);
    let b8 = !!(b7 && b7.code.claimed);
    (aH.code.classList.toggle("mpl-da-nhan", b8),
      (aH.nhap.input.disabled = b8),
      (aH.noi.noi.textContent = ""),
      aH.noi.noi.append(b7 ? b4(b7) : i("div", "mpl-tt mpl-gc-trong", q.empty)),
      aH.noi.capNhat(),
      aT(),
      aO());
  }
  function b0(b6) {
    let b7 = i("div", "mk-hop-toi mpl-muc"),
      b8 = S(i("div", "mpl-muc-dau"), b6.text);
    b7.append(b8);
    let b9 = i("div", "mpl-muc-than"),
      ba = (bb) => am.claim(ap, bb, b6.order);
    if (b6.view === t || b6.view === B) {
      let bb = i("div", "mpl-luoi");
      if (
        (b6.awards.forEach((bc) => bb.append(hn(bc, 0, 0, 60, am.tip))),
        b9.append(bb),
        b6.view === t && b6.awards.length > 0)
      ) {
        let bc = o(b6);
        (bc.note && b7.append(i("div", "mpl-t mpl-npc-note", bc.note)),
          b9.append(
            h({
              chu: bc.btn,
              kieu: "nho-vang",
              x: z,
              y: 0,
              w: 135,
              h: 40,
              tat: bc.off,
              onBam: () => ba(b6.view),
            }),
          ));
      }
      if (b6.shop > 0) {
        let bd = i("div", "mpl-t mpl-npc-note");
        ((bd.hidden = !0),
          b7.append(bd),
          b9.append(
            s(
              am,
              b6,
              aF || void 0,
              (be) => h({ chu: R, kieu: "nho-vang", x: z, y: 0, w: 135, h: 40, onBam: be }),
              bd,
            ),
          ));
      }
    } else {
      if (b6.view === u)
        b6.awards.forEach((be) => {
          let bf = i("div", "mpl-chon");
          (bf.append(
            hn(be, 0, 0, 60, am.tip, !1),
            i("div", "mpl-t mpl-chon-ten", be.name, { x: 70, y: 16, w: z - 80 }),
            h({
              chu: b6.btn,
              kieu: "nho-vang",
              x: z,
              y: 10,
              w: 135,
              h: 40,
              onBam: () => ba(be.id),
            }),
          ),
            b9.append(bf));
        });
      else {
        if (b6.view === v) {
          let be = b6.awards[0],
            bf = i("div", "mpl-luoi");
          (be && bf.append(hn({ ...be, iconBig: b6.iconBig }, 0, 0, 60, am.tip, !1)),
            b9.append(
              bf,
              h({
                chu: b6.btn,
                kieu: "nho-vang",
                x: z,
                y: 0,
                w: 135,
                h: 40,
                onBam: () => be && am.quote(ap, be.id),
              }),
            ));
        } else
          b6.view === x && b6.race
            ? b9.append(b1(b6.race))
            : b6.view === y && b6.table && b9.append(b2(b6.table));
      }
    }
    return (b9.childNodes.length > 0 && b7.append(b9), b7);
  }
  function b1(b6) {
    let b7 = i("div", "mpl-dua"),
      b8 = i("div", "mpl-dua-dong"),
      b9 = b6.rank > 0 ? "Hạng của đại hiệp: " + b6.rank : "Đại hiệp chưa có tên trên bảng";
    (b6.has && (b9 += "  ·  " + b6.column + ":\x20" + r(b6.value)),
      b7.append(b8, i("div", "mpl-dua-dong", b9), i("div", "mpl-dua-dong mpl-ngoc", b6.note)));
    let ba = Date.now(),
      bb = () => {
        let bc = b6.now + Math.floor((Date.now() - ba) / 1000),
          bd = {
            [L]: () =>
              b6.start > bc
                ? "Bắt đầu sau: " + p(b6.start - bc)
                : "Cuộc đua đã bắt đầu: mở lại thẻ để xem bảng.",
            [M]: () =>
              b6.end > bc
                ? "Thời gian còn lại: " + p(b6.end - bc)
                : "Đã tới giờ chốt: mở lại thẻ để xem bảng đã chốt.",
            [N]: () => "Đang chốt bảng, gửi thư quà...",
            [P]: () => "Đã chốt bảng",
          }[b6.state];
        b8.textContent = bd ? bd() : "";
      };
    return (bb(), (b6.state === L || b6.state === M) && aD.push(bb), b7);
  }
  function b2(b6) {
    let b7 = i("div", "mpl-bxh"),
      b8 = (b9, ba, bb, bc) => {
        let bd = i("div", "mpl-bxh-dong " + (bc || ""));
        return (
          bd.append(
            i("span", "mpl-bxh-hang", b9),
            i("span", "mpl-bxh-ten", ba),
            i("span", "mpl-bxh-so", bb),
          ),
          bd
        );
      };
    return (
      b7.append(b8("Hạng", "Nhân vật", b6.column, "is-dau")),
      b6.rows.forEach((b9) => {
        let ba = String(b9.name),
          bb = ba.charAt(0) === "[" && ba.indexOf("]") !== -1 ? ba.split("]")[1] : ba;
        b7.append(
          b8(
            String(b9.rank),
            bb,
            r(b9.value),
            b9.rank === 1 ? "is-top1" : b9.rank <= 3 ? "is-top3" : "",
          ),
        );
      }),
      b6.footer && b7.append(i("div", "mpl-dua-dong mpl-ngoc", b6.footer)),
      b7
    );
  }
  function b3(b6) {
    let b7 = i("div", "mpl-ma-show"),
      b8 = () => {
        ((aH.nhap.input.value = b6),
          aH.nut.classList.remove("gf-sang"),
          aH.nut.offsetWidth,
          aH.nut.classList.add("gf-sang"));
      },
      b9 = i("span", "mpl-ma-show-val", b6);
    return (
      (b9.dataset.vlTap = "1"),
      n(b9, 9999, 46),
      b9.addEventListener("click", b8),
      b7.append(
        i("span", "mpl-ma-show-nhan", a1.label),
        b9,
        h({ chu: a1.fill, kieu: "nho-vang", w: 150, h: 50, onBam: b8, khe: { x: 12 } }),
      ),
      navigator.clipboard &&
        window.isSecureContext &&
        b7.append(
          h({
            chu: a1.copy,
            kieu: "nho-vang",
            w: 150,
            h: 50,
            khe: { x: 12 },
            onBam: () =>
              navigator.clipboard
                .writeText(b6)
                .catch(() => null)
                .then(b8),
          }),
        ),
      b7
    );
  }
  function b4(b6) {
    let b7 = b6.code,
      b8 = i("div", "mpl-ma");
    (b8.append(i("div", "mpl-ma-ten", T(b6.text)), i("div", "mpl-ma-ke")),
      b7.showCode && b8.append(b3(b7.showCode)));
    let b9 = (bd, be) => b8.append(i("div", "mpl-ma-dong " + bd, be)),
      ba = (bd) => {
        let be = i("div", "mpl-ma-pt");
        (be.append(i("span", "mpl-ma-pt-chu mpl-nhan-gon", bd)), b8.append(be));
      };
    if (b7.claimed) {
      let bd = i("div", "mpl-ma-dong mpl-da-nhan-dong");
      (bd.append(
        i("span", "mpl-da-nhan-dau", a2.stamp),
        i("span", "mpl-xanh", a3(b7.claimedAt) || a2.note),
      ),
        b8.append(bd));
    }
    if (b7.end > 0 || b7.start > b7.now) {
      let be = i("div", "mpl-ma-dong mpl-ngoc"),
        bf = performance.now(),
        bg = () => (be.textContent = ab(b7, b7.now + Math.floor((performance.now() - bf) / 1000)));
      (bg(), Math.max(b7.start, b7.end) > b7.now && aD.push(bg), b8.append(be));
    }
    b9("mpl-ngoc", b7.timeText);
    let bb = a4(b7);
    (bb &&
      (ba(q.contentAct),
      b8.append(S(i("div", "mpl-ma-nd"), "<HTML><BODY>" + bb + "</BODY></HTML>"))),
      ba(q.rewardAct),
      b6.awards.some(a5) && b9("mpl-che-qua", a6));
    let bc = i("div", "mpl-ma-luoi");
    return (
      b6.awards.forEach((bh) => {
        let bi = i("div", "mpl-ma-qua");
        (bi.append(hn(bh, 0, 0, 84, am.tip, !0), i("div", "mpl-ma-qua-ten", bh.name)),
          bc.append(bi));
      }),
      b8.append(bc),
      b7.hourText && b9("mpl-ma-han", b7.hourText),
      b8
    );
  }
  function b5(b6, b7, b8) {
    (aN(), (aF = b8 || null), (aG = performance.now()));
    let b9 = [];
    if (aF) {
      let bb = i("div", "mpl-tt mpl-tt-dem"),
        bc = aF,
        bd = () => {
          ((bb.textContent = ab(bc, bc.now + Math.floor((performance.now() - aG) / 1000))), aU());
        };
      (bd(), aD.push(bd), b9.push(bb));
    }
    let ba = null;
    for (let be of b7)
      be.view === w ||
      (be.view === u && be.awards.length === 0) ||
      (be.view === t && be.awards.length === 0 && !be.btn)
        ? b9.push(S(i("div", "mpl-tt"), be.text))
        : (b9.push(b0(be)), ar && be.npc && be.npc.func === ar && (ba = b9[b9.length - 1]));
    (aA && b9.push(i("div", "mpl-tt", aA)),
      (aH.giua.noi.textContent = ""),
      aH.giua.noi.append(...b9),
      aH.giua.capNhat(),
      b6 > 0 && ((ar = 0), ba && aH.giua.vs.setOffset(ba.offsetTop)),
      aT(),
      aU(),
      aO());
  }
  return {
    get visible() {
      return !!ao && ao.mo;
    },
    open(b6 = 0) {
      ao || aL();
      let b7 = b6 === E;
      ((aq = b6 > 0 && !b7 ? b6 : 0), b7 || (au = H(b6)));
      let b8 = ao.mo;
      if ((ao.hien(), b7)) (am.list(1), aW());
      else {
        if (b8 && aq > 0 && az.some((b9) => b9.id === aq)) {
          let b9 = aq;
          ((aq = 0), aP(!1), aV(b9));
        } else (aP(!1), am.list(1));
      }
    },
    setList(b6) {
      if (!ao || !ao.mo) return;
      av = b6.events;
      let b7 = b6.events.filter((b9) => H(b9.id));
      if (
        (aI.hien(2, b7.length > 0),
        au && b7.length === 0 && ((au = !1), as || aI.datChon(0)),
        (az = au ? b7 : b6.events.filter((b9) => !H(b9.id))),
        aK(),
        (aA = b6.tab === 1 ? T(b6.desc) : ""),
        aR(),
        as)
      )
        return;
      if ((b5(0, []), az.length === 0)) {
        ((aq = 0), (ap = 0));
        return;
      }
      let b8 = az[0].id;
      (aq > 0 && az.some((b9) => b9.id === aq) && (b8 = aq), (aq = 0), aV(b8));
    },
    setInfo(b6) {
      if (!(!ao || !ao.mo || b6.id !== ap)) {
        if (as && b6.id === E) {
          aX(b6.contents);
          return;
        }
        b5(b6.id, b6.contents, b6.span);
      }
    },
    focusNpc(b6) {
      ar = b6;
    },
    setClaimable(b6) {
      aB = new Set(b6);
      for (let b7 of aC.keys()) aS(b7);
      aI && aK();
    },
    codeDone() {
      ao &&
        ao.mo &&
        as &&
        (aH.nhap.datGiaTri(""),
        (ax = new Set(ay.filter((b6) => b6.code.claimed).map((b6) => b6.code.id))),
        am.info(E));
    },
    close() {
      ao && (ao.an(), aM());
    },
  };
}
var Dt = ["Chủ nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"],
  ht = [88, 196, 304, 413, 523, 632, 740],
  G = [104, 104, 105, 106, 105, 104, 104],
  _t = [220, 291, 362, 433, 504, 575];
function D(am, ao, ap, aq) {
  let ar = k("div", am, ao);
  return (ap && l(ar, ap), aq && aq.append(ar), ar);
}
function rt(am) {
  let { socket: ao, bus: ap } = am,
    aq = (aB, aC) => ao.send(aB, aC),
    ar = null,
    as = null,
    au = null,
    av = 0;
  function aw() {
    ar = f({
      tieuDe: "Mỗi ngày tích lũy",
      x: 48,
      y: 47,
      w: 1184,
      h: 635,
      tieuDeW: 327,
      onDong: () => ap.emit("daily:sign-closed"),
    });
    let aB = ar.el;
    (ar.cs.insertBefore(D("mpl-i mpl-i-dd-nen", "", { x: 0, y: -25, w: 1220, h: 660 }), ar.nutDong),
      D("mpl-i mpl-i-dd-dau", "", { x: 90, y: 114, w: 754, h: 53 }, aB),
      D("mpl-i mpl-i-dd-thu", "", { x: 88, y: 177, w: 756, h: 36 }, aB),
      D("mpl-i mpl-i-dd-qua", "", { x: 878, y: 187, w: 190, h: 320 }, aB),
      Dt.forEach((aI, aJ) =>
        D("mpl-t mpl-giua mpl-ngoc", aI, { x: ht[aJ], y: 181.5, w: G[aJ], h: 27 }, aB),
      ));
    let aC = D("mpl-dau", "", { x: 380, y: 123.5, w: 174, h: 33 }, aB);
    D("mpl-t mpl-nhan-vang", "Số lần tích lũy", { x: 605, y: 127, h: 27 }, aB);
    let aD = D("mpl-t mpl-so mpl-vang", "", { x: 718, y: 129.5, w: 110, h: 22 }, aB);
    D("mpl-t mpl-giua", "Phần quà nhận được", { x: 878, y: 127.5, w: 190, h: 27 }, aB);
    let aE = D("", "", { x: 0, y: 0, w: 0, h: 0 }, aB),
      aF = D("", "", { x: 0, y: 0, w: 0, h: 0 }, aB),
      aG = h({
        chu: "Nhận quà",
        kieu: "nho-vang",
        x: 864,
        y: 593,
        w: 124.5,
        h: 40,
        tat: !0,
        vao: aB,
        onBam: () => {
          au && aq(ac.SignClaim, (aI) => aI.i32(ax()));
        },
      }),
      aH = h({
        chu: "Tích lũy",
        kieu: "nho",
        x: 1079.5,
        y: 593,
        w: 124.5,
        h: 40,
        vao: aB,
        onBam: () => aq(ac.SignCheck),
      });
    as = { el: aB, thang: aC, lan: aD, ngay: aE, qua: aF, nhan: aG, tichLuy: aH, the: null };
  }
  function ax() {
    return av || (au ? au.focus : 1);
  }
  function ay(aB) {
    as.ngay.textContent = "";
    let aC = aB.firstWeekday - 1;
    for (let aD = 0; aD < 42; aD++) {
      let aE = aD % 7,
        aF = _t[Math.floor(aD / 7)],
        aG = aD - aC + 1;
      if (aG < 1 || aG > aB.days) continue;
      let aH = { x: ht[aE], y: aF, w: G[aE], h: 64 },
        aI = aG === aB.today;
      (aI
        ? (D("mpl-i mpl-i-dd-nay", "", { x: aH.x - 13.5, y: aF, w: G[aE] + 27, h: 64 }, as.ngay),
          D("mpl-i mpl-i-dd-nay-dai", "", { x: aH.x - 2, y: aF - 2, w: G[aE] + 4, h: 23 }, as.ngay),
          D(
            "mpl-t mpl-giua mpl-vang mpl-nhe",
            "Hôm nay",
            { x: aH.x, y: aF - 6, w: G[aE], h: 27 },
            as.ngay,
          ))
        : D("mpl-ngay", "", aH, as.ngay),
        D(
          "mpl-t mpl-giua mpl-ngay-so",
          String(aG),
          { x: aH.x, y: aF + (aI ? 9.5 : 15.5), w: G[aE], h: 33 },
          as.ngay,
        ),
        (aB.mask & (1 << aG)) !== 0 &&
          D(
            "mpl-i mpl-i-tick",
            "",
            { x: aH.x + aH.w - (aI ? 28 : 38), y: aF + (aI ? 26 : 2), w: 36, h: 36 },
            as.ngay,
          ));
    }
  }
  function az(aB) {
    let aC = ax(),
      aD = Math.max(
        0,
        aB.tiers.findIndex((aG) => aG.day === aC),
      );
    (!as.the || as.the.nodes.length !== aB.tiers.length
      ? (as.the && as.the.nodes.forEach((aG) => aG.remove()),
        (as.the = g({
          ds: aB.tiers.map((aG) => aG.day + " ngày"),
          x: 1088,
          y: 176,
          kieu: "trang",
          buoc: 74,
          vao: as.el,
          onChon: (aG) => {
            ((av = au.tiers[aG].day), az(au));
          },
        })),
        as.the.nodes.forEach((aG) => aG.classList.add("mpl-the-dd")))
      : aB.tiers.forEach((aG, aH) => as.the.datChu(aH, aG.day + " ngày")),
      as.the.datChon(aD));
    let aE = aB.tiers[aD];
    ((as.qua.textContent = ""),
      (aE ? aE.rewards : []).slice(0, 15).forEach((aG, aH) => {
        let aI = d({
          x: 878 + 65 * (aH % 3),
          y: 187 + 65 * Math.floor(aH / 3),
          co: 60,
          hinh: aG.icon > 0 ? "" + ag + aG.icon + ".jpg" : "",
          so: aG.count > 0 ? aG.count : "",
          khoa: !!aG.bind,
          nhan: aG.name,
        });
        (ah(aI.el, () => aG), as.qua.append(aI.el));
      }));
    let aF = aE ? aE.state : 0;
    (as.nhan.datChu(aF === ae ? "Đã nhận" : "Nhận quà"), as.nhan.datTat(aF !== ad));
  }
  function aA() {
    !ar ||
      !ar.mo ||
      !au ||
      ((as.thang.textContent = ""),
      as.thang.append(m("T. " + au.month, "the-chon")),
      (as.lan.textContent = a0(au) + " lần"),
      ay(au),
      az(au),
      as.tichLuy.datTat((au.mask & (1 << au.today)) !== 0));
  }
  (ap.on("daily:open", (aB) => {
    !aB || aB.panel !== "sign" || (ar || aw(), (av = 0), ar.hien(), aq(ac.SignInfo));
  }),
    ap.on("daily:data", (aB) => {
      if (!(!aB || aB.what !== "sign")) {
        if (((au = aB.store.sign), au && !au.open)) {
          ar && (ar.an(), ap.emit("daily:sign-closed"));
          return;
        }
        aA();
      }
    }),
    ap.on("net:state", (aB) => {
      aB && aB.state === "closed" && ar && ar.an();
    }));
}
var Nt = al("/res/data/ico_jpg/icon_"),
  St = al("/art/program526/skin/ui.tse/ui.ico.money.copper.png"),
  It = al("/art/program526/skin/ui.tse/ui.ico.money.silver.png");
function O(am, ao, ap, aq) {
  let ar = k("div", am, ao);
  return (l(ar, ap), aq.append(ar), ar);
}
function ft(am) {
  let { bus: ao } = am,
    ap = null,
    aq = null,
    ar = null,
    as = () => am.game && am.game.items;
  function au(ay) {
    ap = f({
      tieuDe: ay("XingShouLiBaoPanel#傲剑有礼"),
      x: 351,
      y: 145,
      w: 296,
      h: 454,
      tieuDeW: 185,
    });
    let az = ap.el;
    (ap.cs.insertBefore(
      O("mpl-i mpl-i-qt-nen", "", { x: 0, y: 0, w: 296, h: 454 }, ap.cs),
      ap.nutDong,
    ),
      O(
        "mpl-t mpl-nhan-vang",
        ay("XingShouLiBaoPanel#打开等级"),
        { x: 371, y: 185, w: 105, h: 27 },
        az,
      ));
    let aA = O("mpl-t mpl-so mpl-giua", "", { x: 481.5, y: 187.5, w: 100, h: 22 }, az);
    (O(
      "mpl-t mpl-nhan-vang",
      ay("XingShouLiBaoPanel#铜钱"),
      { x: 371, y: 427.8, w: 75, h: 27 },
      az,
    ),
      O(
        "mpl-t mpl-nhan-vang mpl-nhan-gon",
        ay("XingShouLiBaoPanel#礼金"),
        { x: 371, y: 466.5, w: 84, h: 27 },
        az,
      ),
      (O("mpl-tien", "", { x: 456, y: 427.3, w: 20, h: 27 }, az).style.backgroundImage =
        'url("' + St + "\x22)"),
      (O("mpl-tien", "", { x: 456, y: 466, w: 20, h: 27 }, az).style.backgroundImage =
        'url("' + It + "\x22)"));
    let aB = O("mpl-t mpl-so mpl-vang", "", { x: 481, y: 430.3, w: 140, h: 22 }, az),
      aC = O("mpl-t mpl-so mpl-vang", "", { x: 481, y: 469, w: 140, h: 22 }, az),
      aD = e({
        x: 376,
        y: 228,
        cot: 4,
        hang: 3,
        co: 60,
        buocX: 62,
        buocY: 62,
        tong: 0,
        vao: az,
        layDo: (aF) => (ar && ar.items[aF] ? av(ar.items[aF]) : {}),
        onGiu: (aF, aG) => aw(aF, aG),
      });
    az.append(aD.el);
    let aE = h({
      chu: ay("XingShouLiBaoPanel#打开礼包"),
      kieu: "vang",
      x: 399,
      y: 514,
      w: 200,
      h: 65,
      vao: az,
      onBam: () => {
        if (ar) {
          let { box: aF, slot: aG } = ar.pack;
          (ap.an(), ar.take(aF, aG));
        }
      },
    });
    aq = { cap: aA, dong: aB, khoa: aC, luoi: aD, nut: aE };
  }
  function av(ay) {
    let az = as() ? as().def(ay.id) : void 0;
    return {
      hinh: az && az.icon > 0 ? "" + Nt + az.icon + ".jpg" : "",
      so: ay.count > 1 ? ay.count : "",
      pc: ay.quality >= 2 ? ay.quality : 0,
      khoa: !!ay.bind,
      nhan: az ? az.name : "",
    };
  }
  function aw(ay, az) {
    let aA = ar && ar.pack.items[ay],
      aB = as();
    if (!aA || !aB || !aB.def(aA.id)) return;
    let aC = () =>
      aB.describe({
        slot: 0,
        id: aA.id,
        count: aA.count,
        quality: aA.quality,
        bind: aA.bind,
        dur: 0,
        innate: 0,
        stars: [],
        opts: [],
        typeTip: 1,
      });
    aB.tooltip &&
      aB.tooltip.show(aA.id, aC, az ? az.clientX : 0, az ? az.clientY : 0, {
        anchor: az && az.currentTarget,
      });
  }
  ao.on("twitchgift:pack", (ay) => {
    (ap || au(ay.t), (ar = { pack: ay.pack, take: ay.take, items: ay.pack.items }));
    let az = ay.level >= ay.pack.level;
    ((aq.cap.textContent = String(ay.pack.level)),
      aq.cap.classList.toggle("mpl-xanh", az),
      aq.cap.classList.toggle("mpl-do", !az),
      (aq.dong.textContent = String(ay.pack.copper)),
      (aq.khoa.textContent = String(ay.pack.locked)),
      aq.luoi.datTong(ay.pack.items.length),
      aq.luoi.sangTrang(0),
      aq.luoi.ve(),
      aq.nut.datTat(!az),
      ap.hien());
  });
  let ax = () => ap && ap.an();
  (ao.on("item:bag-closed", ax),
    ao.on("self:info", ax),
    ao.on("net:state", (ay) => ay && ay.state === "closed" && ax()));
}
function oo(am) {
  (am.addStyle("css/m/phuc-loi.css"), mt(am), rt(am), ft(am));
}
export { oo as dung };
