import { a as e, b as f, c as g, d as h } from "./chunk-ZXMTYWOV.js";
import { f as i } from "./chunk-6W54ZZM5.js";
import {
  A as j,
  C as k,
  D as l,
  E as m,
  G as p,
  M as q,
  R as r,
  T as s,
  W as t,
  r as u,
  s as w,
  v as x,
  w as z,
  z as A,
} from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import {
  c as C,
  d as D,
  e as F,
  f as H,
  g as J,
  h as K,
  k as L,
  l as O,
  m as P,
  q as Q,
  r as R,
  s as S,
  t as T,
} from "./chunk-UJSAPLVA.js";
import { a as U, b as V } from "./chunk-JG3P4MPH.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import { L as W } from "./chunk-XED3VBF3.js";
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
var E = (X) => String(X || "").replace(/^\s*\[[^\]]*\]\s*/, ""),
  xn = 4;
function rt(X, Y) {
  return ((X.style.left = "auto"), (X.style.right = Y + "px"), X);
}
function xt(X, Y) {
  return ((X.style.left = "calc(50% + " + Y + "px)"), X);
}
function y(X, Y, Z, a0, a1, a2, a3) {
  let a4 = w(u("div", "mxt-t " + (Z || ""), Y), { x: a0, y: a1, w: a2, h: a3 });
  return (X.append(a4), a4);
}
function pt(X, Y, Z, a0, a1, a2, a3 = 96, a4 = 96) {
  let a5 = x(z(w(u("button", "mxt-tron", Y), { x: Z, y: a0, w: a3, h: a4 }), a3, a4, { x: 8 }));
  return (
    (a5.type = "button"),
    a2 && a5.setAttribute("aria-label", a2),
    a5.addEventListener("click", a1),
    X.append(a5),
    a5
  );
}
function Yn(a0, a1, a2) {
  a0.addStyle("css/m/xem-tran.css");
  let a3 = j({ tieuDe: U.title, x: 40, y: 34, w: 1200, h: 667, tieuDeW: 300, ten: "mxt-ds" }),
    a4 = a3.el;
  new MutationObserver(() => document.documentElement.classList.toggle("mxt-ds-mo", a3.mo)).observe(
    a4,
    { attributes: !0, attributeFilter: ["class"] },
  );
  let a5 = [C, D, H, F],
    a6 = k({
      ds: [U.tab3v3, U.tabHslk, U.tabTyvo, U.tabSiege],
      kieu: "trai",
      x: 60,
      y: 110,
      chon: 0,
      vao: a4,
      onChon: (bg) => a2.tab(a5[bg]),
    }),
    a7 = a4.querySelectorAll(".mk-the");
  (a7[2] && (a7[2].dataset.ctAn = "tyvo.xemtran"), a7[3] && (a7[3].dataset.ctAn = "xem.congthanh"));
  let a8 = y(a4, "", "mxt-dem", 64, 382, 190, 50),
    a9 = y(a4, "", "mxt-xanh mxt-nho", 64, 432, 190, 30),
    aa = w(u("button", "mxt-luu-y"), { x: 60, y: 476, w: 200, h: 44 });
  ((aa.type = "button"),
    aa.append(u("span", "mxt-ic", "i"), u("span", "", U.noteTip)),
    z(aa, 200, 44),
    s(aa, (bg) =>
      r({
        neo: aa,
        xuyen: bg,
        w: 380,
        dong: [{ chu: U.title, kieu: "dong" }, { kieu: "ke" }, { chu: U.note3v3, kieu: "mo-ta" }],
      }),
    ),
    a4.append(aa),
    l({ x: 256, y: 94, w: 970, h: 504, vao: a4 }));
  let ab = w(u("div", "mxt-vung"), { x: 262, y: 100, w: 958, h: 492 });
  a4.append(ab);
  let ac = w(u("div", "mxt-trong hidden"), { x: 262, y: 100, w: 958, h: 492 }),
    ad = u("div", "mxt-trong-hinh");
  ad.innerHTML = e;
  let ae = u("div", "mxt-trong-t"),
    af = u("div", "mxt-trong-s"),
    ag = u("div", "mxt-trong-h", U.emptyHint);
  (ac.append(ad, ae, af, ag), a4.append(ac));
  let ah = w(u("div", "mxt-dong-ho"), { x: 266, y: 606, w: 300, h: 50 }),
    ai = u("span", "mxt-vong"),
    aj = u("b", "");
  (ah.append(ai, document.createTextNode(U.autoIn + "\x20"), aj, document.createTextNode("\x20s")),
    a4.append(ah));
  let ak = p({
      chu: "◀",
      kieu: "nho",
      x: 800,
      y: 606,
      w: 70,
      h: 48,
      nhan: U.prev,
      khe: 10,
      onBam: () => ar(ao - 1),
      vao: a4,
    }),
    al = y(a4, "", "mxt-trang-so mxt-giua", 872, 612, 96, 36),
    am = p({
      chu: "▶",
      kieu: "nho",
      x: 970,
      y: 606,
      w: 70,
      h: 48,
      nhan: U.next,
      khe: 10,
      onBam: () => ar(ao + 1),
      vao: a4,
    });
  p({
    chu: U.refresh,
    kieu: "nho",
    x: 1056,
    y: 606,
    w: 150,
    h: 48,
    khe: 10,
    onBam: () => a2.refresh(),
    vao: a4,
  });
  let ao = 1,
    ap = [],
    aq = 0;
  function ar(bg) {
    ((ao = bg), aB());
  }
  let as = () => (a1.list ? Math.floor((Date.now() - a1.list.at) / 1000) : 0),
    au = (bg) => U.leftShort(bg.left >= 0 ? T(bg.left - as()) : "—");
  function av() {
    let bg = Math.max(0, a1.refreshAt - Date.now());
    ((aj.textContent = String(Math.ceil(bg / 1000))), (ai.innerHTML = g(bg / a1.refreshMs)));
    for (let bh of ap) bh.el.textContent = au(bh.row);
    !ac.classList.contains("hidden") &&
      a1.list &&
      (af.textContent = O(
        a1.listKind === C
          ? U.tab3v3
          : a1.listKind === H
            ? U.tabTyvo
            : a1.listKind === F
              ? U.tabSiege
              : U.tabHslk,
        a1.list.sched,
        as(),
      ));
  }
  function aw(bg, bh) {
    let bi = u("i", "mxt-pha" + (bh ? " is-b" : ""));
    return (h[bg] && (bi.style.backgroundImage = 'url("' + W(h[bg]) + "\x22)"), bi);
  }
  function ax(bg, bh, bi, bj) {
    let bk = L(bg, bh),
      bl = u("div", "mxt-doi" + (bj ? " is-b" : "")),
      bm = u("div", "mxt-doi-t");
    return (
      bm.append(u("b", bj ? "mxt-lam" : "mxt-vang", E(bk.name))),
      bk.mates > 0 && bm.append(u("small", "", U.mates(bk.mates))),
      bl.append(aw(bi, bj), bm),
      bl
    );
  }
  let ay = 473,
    az = 232;
  function aA(bg, bh, bi) {
    let bj = a1.listKind,
      bk = bg.cap > 0 && bg.viewers >= bg.cap,
      bl = w(u("div", "mxt-cd" + (bj !== C ? " is-hs" : "") + (bk ? " is-day" : "")), {
        x: (bh % 2) * (ay + 12),
        y: Math.floor(bh / 2) * (az + 14),
        w: ay,
        h: az,
      }),
      bm = u("div", "mxt-cd-tp"),
      bo = u("span", "mxt-cd-con", bj === H ? "" : au(bg));
    (bj !== H && ap.push({ row: bg, el: bo }),
      bm.append(
        u("b", "mxt-cd-so", String(bi)),
        u("span", "mxt-live", U.live),
        u("span", "mxt-sp"),
        bo,
      ));
    let bp = u("div", "mxt-cd-md");
    if (bj === C) {
      let [bu, bv] = Q(bg.name),
        bw = u("div", "mxt-cd-ts");
      (bw.append(
        u("span", "mxt-vang", String(bg.yellow)),
        document.createTextNode(":"),
        u("span", "mxt-lam", String(bg.blue)),
      ),
        bp.append(ax(bu, bg.nY, bg.partyY, !1), bw, ax(bv, bg.nB, bg.partyB, !0)));
    } else {
      let bx = u("div", "mxt-kiem");
      bx.innerHTML = f;
      let by = u("div", "mxt-cd-ten");
      if (bj === H) {
        let [bz, bA] = R(bg.name),
          [bB, bC] = Q(bA);
        by.append(u("b", "mxt-vang", bz), u("small", "", E(bB) + " VS " + E(bC)));
      } else
        by.append(
          u("b", "mxt-vang", bg.name),
          u("small", "", U.peopleFight(bg.fighters)),
          u(
            "small",
            bg.sword ? "" : "is-none",
            (bj === F ? U.swordOfSiege : U.swordOf)(bg.sword || U.noSword),
          ),
        );
      bp.append(bx, by);
    }
    let bq = u("div", "mxt-cd-bt"),
      br = u("div", "mxt-vien" + (bk ? " is-day" : "")),
      bs = u("i");
    return (
      (bs.style.width = (bg.cap > 0 ? Math.min(100, (bg.viewers * 100) / bg.cap) : 0) + "%"),
      br.append(bs),
      bq.append(u("span", bk ? "mxt-do" : "", U.viewersOf(bg.viewers, bg.cap)), br),
      bl.append(bm, bp, bq),
      p({
        chu: bk ? U.full : U.watch,
        kieu: bk ? "nho" : "nho-vang",
        x: ay - 136,
        y: az - 62,
        w: 120,
        h: 50,
        tat: bk,
        onBam: () => a2.go(bj, bg.id),
        vao: bl,
      }),
      bl
    );
  }
  function aB() {
    let bg = a1.listKind === C;
    a6.datChon(Math.max(0, a5.indexOf(a1.listKind)));
    let bh = a1.list ? a1.list.rows : [],
      bi = P(bh, ao, xn);
    ((ao = bi.page),
      (al.textContent = bi.page + " / " + bi.pages),
      ak.datTat(bi.page <= 1),
      am.datTat(bi.page >= bi.pages),
      (a8.textContent = bh.length > 0 ? String(bh.length) : ""),
      (a9.textContent = bh.length > 0 ? U.countLabel : a1.list ? U.none : ""),
      (ap = []),
      ab.replaceChildren(...bi.rows.map((bj, bk) => aA(bj, bk, bi.from + bk + 1))),
      ac.classList.toggle("hidden", bh.length > 0),
      bh.length === 0 &&
        ((ae.textContent = a1.list ? U.empty : U.loading),
        (af.textContent = ""),
        ag.classList.toggle("hidden", !a1.list)),
      av());
  }
  let aC = A({ full: !0, ten: "mxt-hud", an: !0, z: 31 }),
    aD = w(u("div", "mxt-top mxt-sb"), { x: 0, y: 8, w: 600, h: 84 });
  aC.append(aD);
  let aE = u("div", "mxt-sb-side"),
    aF = u("div", "mxt-sb-side is-b"),
    aG = u("div", "mxt-sb-mid"),
    aH = u("div", "mxt-sb-gio");
  (aG.append(u("div", "mxt-live", U.live), aH), aD.append(aE, aG, aF));
  let aI = p({
    chu: "",
    kieu: "nho",
    x: 0,
    y: 98,
    w: 220,
    h: 44,
    vao: aC,
    onBam: () => aJ.classList.toggle("hidden"),
  });
  aI.classList.add("mxt-top2");
  let aJ = m({ x: 0, y: 150, w: 340, h: 300, kieu: "meo", vao: aC });
  aJ.classList.add("mxt-ds-xem", "hidden");
  let aK = w(u("div", "mxt-cot"), { x: 10, y: 96, w: 206, h: 300 }),
    aL = rt(w(u("div", "mxt-cot"), { x: 0, y: 140, w: 206, h: 300 }), 10);
  aC.append(aK, aL);
  let aM = m({ x: 10, y: 96, w: 340, h: 250, kieu: "meo", vao: aC });
  (aM.classList.add("hidden"), y(aM, U.players, "mxt-cam mxt-nho", 14, 8, 300, 28));
  let aN = i({
      x: 8,
      y: 38,
      w: 324,
      h: 204,
      dongCao: 46,
      khe: 4,
      kieu: "tron",
      vao: aM,
      veDong: (bg, bh, bi) => {
        y(
          bi,
          E(bg.name),
          "mxt-lam mxt-cat" + (bg.id === a1.follow ? " mxt-vang" : ""),
          6,
          6,
          280,
          34,
        );
      },
      onChon: (bg) => a2.follow(bg.id),
    }),
    aO = w(u("div", "mxt-chat"), { x: 10, y: 536, w: 440, h: 76 }),
    aP = w(u("div", "mxt-chat-log"), { x: 12, y: 12, w: 416, h: 52 });
  (aO.append(aP), aC.append(aO));
  let aQ = xt(w(u("div", "mxt-ai"), { y: 626, w: 380, h: 82 }), -190);
  y(aQ, U.watching, "mxt-xanh mxt-nho mxt-giua", 10, 4, 360, 24);
  let aR = w(u("div", "mxt-t mxt-giua mxt-cat mxt-ai-dong"), { x: 10, y: 30, w: 360, h: 44 }),
    aS = u("span", "mxt-vang mxt-to"),
    aT = u("span", "mxt-trang mxt-nho");
  (aR.append(aS, aT), aQ.append(aR), aC.append(aQ));
  let aU = xt(
      pt(aC, "◀", 0, 626, () => a2.follow(S(a1.choices, a1.follow, -1)), U.prev, 90, 82),
      -290,
    ),
    aV = xt(
      pt(aC, "▶", 0, 626, () => a2.follow(S(a1.choices, a1.follow, 1)), U.next, 90, 82),
      200,
    );
  rt(
    pt(aC, U.chat, 0, 626, () => aX.classList.toggle("hidden"), "", 130, 82),
    10,
  );
  let aW = p({ chu: U.leave, kieu: "nho-vang", x: 10, y: 626, w: 170, h: 82, vao: aC });
  (aW.classList.add("mxt-roi"), aW.addEventListener("click", () => a2.leave()));
  let aX = rt(m({ x: 0, y: 528, w: 640, h: 84, kieu: "meo", vao: aC }), 10);
  aX.classList.add("hidden");
  let aY = q({ x: 12, y: 16, w: 360, h: 52, goiY: U.chatHint, toiDa: 90, vao: aX, khe: { x: 10 } });
  aY.input.addEventListener("keydown", (bg) => bg.stopPropagation());
  let aZ = () => {
    (a2.say(aY.giaTri), aY.datGiaTri(""));
  };
  (aY.input.addEventListener("keydown", (bg) => {
    bg.key === "Enter" && aZ();
  }),
    p({
      chu: U.chatSend,
      kieu: "nho-vang",
      x: 384,
      y: 22,
      w: 112,
      h: 40,
      khe: { x: 10 },
      vao: aX,
      onBam: aZ,
    }));
  let b0 = p({
    chu: U.find,
    kieu: "nho",
    x: 508,
    y: 22,
    w: 112,
    h: 40,
    khe: { x: 10 },
    vao: aX,
    onBam: () => {
      a2.follow(0, aY.giaTri) && aY.datGiaTri("");
    },
  });
  function b1(bg) {
    let bh = a1.ent(bg.id),
      bi = bg.team === K,
      bj = x(
        z(w(u("button", "mxt-the " + (bi ? "is-b" : "is-y")), { w: 206, h: 94 }), 206, 94, {
          y: 6,
        }),
      );
    ((bj.type = "button"),
      bj.classList.toggle("is-dang", bg.id === a1.follow),
      bj.classList.toggle("is-chet", !!(bh && bh.dead)),
      y(bj, E(bg.name), (bi ? "mxt-lam" : "mxt-vang") + " mxt-cat mxt-the-ten", 12, 4, 182, 32));
    let bk = w(u("div", "mxt-hp"), { x: 12, y: 38, w: 182, h: 14 }),
      bl = u("i");
    ((bl.style.width =
      (bh && bh.maxHp > 0 ? Math.max(0, Math.min(100, Math.round((bh.hp * 100) / bh.maxHp))) : 0) +
      "%"),
      bk.append(bl),
      bj.append(bk));
    let bm = b2(bg.name);
    return (
      bm && y(bj, U.kd(bm.kills, bm.deaths), "mxt-xanh mxt-nho", 12, 56, 182, 30),
      bj.addEventListener("click", () => a2.follow(bg.id)),
      bj
    );
  }
  function b2(bg) {
    if (!a1.info) return null;
    let bh = (bi) => String(bi || "").replace(/\s+/g, "");
    return (
      [...a1.info.yellow.members, ...a1.info.blue.members].find((bi) => bh(bi.name) === bh(bg)) ||
      null
    );
  }
  let b3 = "";
  function b4() {
    let bg = a1.kind === C,
      bh = a1.choices.find((bk) => bk.id === a1.follow);
    aD.classList.toggle("is-hs", !bg);
    let bi = (bk, bl, bm, bo) =>
      bk.replaceChildren(u("b", "mxt-sb-n " + bl, bo), u("b", "mxt-sb-ten " + bl, bm));
    if (
      (bg
        ? ((aH.textContent = a1.info ? T(a1.info.remain) : ""),
          bi(aE, "mxt-vang", U.yellow, a1.info ? String(a1.info.yellow.objective) : "–"),
          bi(aF, "mxt-lam", U.blue, a1.info ? String(a1.info.blue.objective) : "–"))
        : ((aH.textContent = a1.title), aE.replaceChildren(), aF.replaceChildren()),
      aI.datChu(U.viewers(U.viewersOf(a1.viewers.total, a1.cap))),
      bf(aJ, a1.viewers),
      aK.classList.toggle("hidden", !bg),
      aL.classList.toggle("hidden", !bg),
      aM.classList.toggle("hidden", bg),
      b0.classList.toggle("hidden", bg),
      bg)
    )
      (aK.replaceChildren(...a1.choices.filter((bk) => bk.team === J).map(b1)),
        aL.replaceChildren(...a1.choices.filter((bk) => bk.team !== J).map(b1)));
    else {
      let bk = a1.follow + ":" + a1.choices.map((bl) => bl.id).join(",");
      bk !== b3 && ((b3 = bk), aN.datDs(a1.choices, !0));
    }
    ((aS.textContent = bh ? E(bh.name) : ""),
      (aT.textContent = bg && bh ? " · " + (bh.team === J ? U.yellow : U.blue) : ""));
    let bj = a1.choices.length < 2;
    ((aU.disabled = bj), (aV.disabled = bj));
  }
  function b5() {
    aP.replaceChildren(
      ...V(a1.chat, 2).map((bg) => {
        let bh = u("div", bg.ngoai ? "mxt-chat-dong mxt-chat-ngoai" : "mxt-chat-dong");
        return (
          bg.name &&
            bh.append(
              u("span", bg.ngoai ? "" : "mxt-vang", (bg.ngoai ? "『TG』" : "") + bg.name + ":\x20"),
            ),
          bh.append(document.createTextNode(bg.text)),
          bh
        );
      }),
    );
  }
  let b6 = null,
    b7 = u("div", "mxt-ket"),
    b8 = u("div", "mxt-vang", ""),
    b9 = u("div", "mxt-xanh", "");
  b7.append(b8, b9);
  function ba() {
    if (!a1.end) {
      if (b6) {
        let bg = b6;
        ((b6 = null), bg.dong());
      }
      return;
    }
    if (((b8.textContent = a1.end.text), (b9.textContent = U.endAuto(a1.end.left)), !b6)) {
      b6 = t({ tieuDe: U.title, chu: b7, dongY: U.endBack, huy: null, nutDongY: "vang" });
      let bh = b6;
      bh.then((bi) => {
        b6 === bh && ((b6 = null), bi && a2.leave());
      });
    }
  }
  let bb = A({ full: !0, ten: "mxt-mine", an: !0, z: 21 }),
    bc = p({
      chu: "",
      kieu: "nho",
      x: 0,
      y: 150,
      w: 220,
      h: 40,
      vao: bb,
      onBam: () => bd.classList.toggle("hidden"),
    });
  bc.classList.add("mxt-giua-ngang");
  let bd = m({ x: 0, y: 200, w: 340, h: 300, kieu: "meo", vao: bb });
  bd.classList.add("mxt-giua-ngang", "hidden");
  function be() {
    let bg = a1.mine;
    (bb.classList.toggle("hidden", !(bg.total > 0) || a1.on),
      bc.datChu(U.viewers(bg.total)),
      bf(bd, bg));
  }
  function bf(bg, bh) {
    let bi = bh.total + "|" + bh.names.join("|");
    if (bg.dataset.key === bi) return;
    bg.dataset.key = bi;
    let bj = bh.total - bh.names.length;
    bg.replaceChildren(
      u("div", "mxt-cam mxt-nho", U.viewerList),
      ...bh.names.map((bk) => u("div", "mxt-lam mxt-nho", bk)),
      ...(bj > 0 ? [u("div", "mxt-xanh mxt-nho", U.viewerMore(bj))] : []),
    );
  }
  return {
    listOpen: () => a3.mo,
    perPage: xn,
    render(bg) {
      switch (bg) {
        case "list-open":
          ((ao = 1),
            a3.hien(),
            aB(),
            window.clearInterval(aq),
            (aq = window.setInterval(() => {
              a3.mo ? av() : window.clearInterval(aq);
            }, 1000)));
          break;
        case "list":
          aB();
          break;
        case "start":
          (a3.an(),
            aC.classList.remove("hidden"),
            aX.classList.toggle("hidden", a1.kind === C),
            (b3 = ""),
            b4(),
            b5(),
            ba(),
            be());
          break;
        case "chat":
          b5();
          break;
        case "end":
          ba();
          break;
        case "mine":
          be();
          break;
        case "stop":
          (aC.classList.add("hidden"), ba(), be());
          break;
        default:
          a1.on && b4();
      }
    },
  };
}
export { xn as LIST_PAGE, Yn as makeView };
