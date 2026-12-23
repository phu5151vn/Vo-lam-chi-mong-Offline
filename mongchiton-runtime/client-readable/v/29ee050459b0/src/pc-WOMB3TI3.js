import { a as c, c as d, d as f } from "./chunk-ZXMTYWOV.js";
import {
  c as h,
  d as i,
  e as j,
  f as l,
  g as m,
  h as n,
  k as o,
  l as p,
  m as q,
  q as s,
  r as u,
  s as v,
  t as w,
} from "./chunk-UJSAPLVA.js";
import { a as x, b as y, c as z, d as A, h as B } from "./chunk-PV2JRICR.js";
import { a as C, b as D } from "./chunk-JG3P4MPH.js";
import "./chunk-DJ2JPWI3.js";
import { b as F } from "./chunk-VUCO5WI4.js";
import { L as G } from "./chunk-XED3VBF3.js";
import "./chunk-OHRQIGPL.js";
import { i as I } from "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
var g = (J) => String(J || "").replace(/^\s*\[[^\]]*\]\s*/, ""),
  Se = 6;
function Ae(J, K) {
  let L = x("i", "wt-pha" + (K ? " is-b" : ""));
  return (f[J] && ((L.style.backgroundImage = 'url("' + G(f[J]) + "\x22)"), (L.title = F(J))), L);
}
function Me() {
  let J = x("span", "wt-tip");
  J.tabIndex = 0;
  let K = x("span", "wt-pop");
  return (
    K.append(x("b", "", C.title), document.createTextNode(" — " + C.note3v3)),
    J.append(x("span", "wt-ic", "i"), K),
    J
  );
}
function _e(S, W, a0) {
  S.addStyle("css/watch.css");
  let a1 = S.ui,
    { win: a2, body: a3 } = B("panel-btn", "wt-list", C.title, () => a2.classList.add("hidden")),
    a4 = x("div", "ar-tabs wt-tabs"),
    a5 = y("ar-tab", C.tab3v3, () => a0.tab(h)),
    a6 = y("ar-tab", C.tabHslk, () => a0.tab(i)),
    a7 = y("ar-tab", C.tabTyvo, () => a0.tab(l));
  a7.dataset.ctAn = "tyvo.xemtran";
  let a8 = y("ar-tab", C.tabSiege, () => a0.tab(j));
  ((a8.dataset.ctAn = "xem.congthanh"), a4.append(a5, a6, a7, a8));
  let a9 = A(x("div", "wt-frame"), 10, 24),
    aa = x("div", "wt-hd"),
    ab = x("div", "wt-rows"),
    ac = x("div", "wt-empty hidden"),
    ad = x("div", "wt-empty-art");
  ad.innerHTML = c;
  let af = x("div", "wt-empty-t"),
    ag = x("div", "wt-empty-s"),
    ah = x("div", "wt-empty-h", C.emptyHint);
  (ac.append(ad, af, ag, ah), a9.append(aa, ab, ac));
  let ai = A(x("div", "wt-foot"), 12, 374),
    aj = x("div", "wt-note");
  aj.append(Me(), x("span", "wt-note-t", C.noteShort));
  let ak = x("span", "wt-count-list"),
    al = y("ar-page-prev", "", () => ax(au - 1)),
    am = x("span", "wt-page"),
    an = y("ar-page-next", "", () => ax(au + 1));
  (al.setAttribute("aria-label", C.prev), an.setAttribute("aria-label", C.next));
  let ao = x("div", "wt-pager");
  ao.append(al, am, an);
  let ap = y("ar-btn wt-refresh", C.refresh, () => a0.refresh()),
    aq = x("span", "wt-clock"),
    ar = x("span", "wt-ring"),
    as = x("b", "");
  (aq.append(ar, document.createTextNode(C.autoIn + "\x20"), as, document.createTextNode("\x20s")),
    ai.append(aj, ak, ao, ap, aq),
    a3.append(a4, a9, ai),
    a1.append(a2));
  let au = 1,
    av = [],
    aw = 0;
  function ax(bq) {
    ((au = bq), aE());
  }
  let ay = () => (W.list ? Math.floor((Date.now() - W.list.at) / 1000) : 0),
    az = (bq) => (bq.left >= 0 ? w(bq.left - ay()) : "—");
  function aA() {
    let bq = Math.max(0, W.refreshAt - Date.now());
    ((as.textContent = String(Math.ceil(bq / 1000))), (ar.innerHTML = d(bq / W.refreshMs)));
    for (let br of av) br.left.textContent = az(br.row);
    !ac.classList.contains("hidden") &&
      W.list &&
      (ag.textContent = p(aB(W.listKind), W.list.sched, ay()));
  }
  let aB = (bq) => (bq === h ? C.tab3v3 : bq === l ? C.tabTyvo : bq === j ? C.tabSiege : C.tabHslk);
  function aC(bq, br) {
    return x("div", bq, br);
  }
  function aD(bq, br, bs, bu) {
    let bv = o(bq, br),
      bw = x("div", "wt-c wt-team" + (bu ? " is-b" : "")),
      bx = x("div", "wt-t");
    return (
      bx.append(x("b", bu ? "wt-blue" : "ar-yellow", g(bv.name))),
      bv.mates > 0 && bx.append(x("small", "", C.mates(bv.mates))),
      bw.append(Ae(bs, bu), bx),
      bw
    );
  }
  function aE() {
    let bq = W.listKind,
      br = bq === h,
      bs = bq === l;
    (a5.classList.toggle("is-active", br),
      a6.classList.toggle("is-active", bq === i),
      a7.classList.toggle("is-active", bs),
      a8.classList.toggle("is-active", bq === j),
      a9.classList.toggle("is-hs", !br && !bs),
      a9.classList.toggle("is-ty", bs),
      aa.replaceChildren(
        ...(br
          ? [C.colNo, C.colYellow, C.colScore, C.colBlue, C.colLeft, C.colViewers, ""]
          : bs
            ? [C.colNo, C.colRound, C.colSides, C.colViewers, ""]
            : [
                C.colNo,
                C.colLine,
                C.colFighters,
                bq === j ? C.colSwordSiege : C.colSword,
                C.colLeft,
                C.colViewers,
                "",
              ]
        ).map((bw) => aC("wt-c", bw)),
      ));
    let bu = W.list ? W.list.rows : [],
      bv = q(bu, au, Se);
    if (
      ((au = bv.page),
      (am.textContent = bv.page + " / " + bv.pages),
      z(al, bv.page > 1),
      z(an, bv.page < bv.pages),
      (ak.textContent = bu.length > 0 ? C.count(bu.length) : ""),
      (av = []),
      ac.classList.toggle("hidden", bu.length > 0),
      bu.length === 0)
    ) {
      (ab.replaceChildren(),
        (af.textContent = W.list ? C.empty : C.loading),
        (ag.textContent = ""),
        ah.classList.toggle("hidden", !W.list),
        aA());
      return;
    }
    (ab.replaceChildren(
      ...bv.rows.map((bw, bx) => {
        let by = bw.cap > 0 && bw.viewers >= bw.cap,
          bz = y(by ? "ar-btn wt-go is-full" : "ar-btn wt-go", by ? C.full : C.watch, () =>
            a0.go(bq, bw.id),
          );
        z(bz, !by);
        let bA = x("div", "wt-c wt-no");
        bA.append(x("b", "", String(bv.from + bx + 1)), x("span", "wt-live", C.live));
        let bB = x("div", "wt-c wt-kg"),
          bC = x("div", "wt-vien" + (by ? " is-full" : "")),
          bD = x("i");
        ((bD.style.width = (bw.cap > 0 ? Math.min(100, (bw.viewers * 100) / bw.cap) : 0) + "%"),
          bC.append(bD),
          bB.append(x("span", by ? "ar-red" : "", C.viewersOf(bw.viewers, bw.cap)), bC));
        let bE = aC("wt-c wt-left", az(bw));
        bs || av.push({ row: bw, left: bE });
        let bF = x("div", "wt-dg" + (bx % 2 ? " is-alt" : "") + (by ? " is-full" : ""));
        if (bs) {
          let [bG, bH] = u(bw.name),
            [bI, bJ] = s(bH),
            bK = x("div", "wt-c wt-duel");
          (bK.append(
            x("b", "ar-yellow", g(bI)),
            document.createTextNode(" VS "),
            x("b", "wt-blue", g(bJ)),
          ),
            bF.append(bA, aC("wt-c wt-line ar-yellow", bG), bK, bB, x("div", "wt-c wt-act")));
        } else {
          if (br) {
            let [bL, bM] = s(bw.name),
              bN = x("div", "wt-c wt-score");
            (bN.append(
              x("span", "ar-yellow", String(bw.yellow)),
              document.createTextNode(" : "),
              x("span", "wt-blue", String(bw.blue)),
            ),
              bF.append(
                bA,
                aD(bL, bw.nY, bw.partyY, !1),
                bN,
                aD(bM, bw.nB, bw.partyB, !0),
                bE,
                bB,
                x("div", "wt-c wt-act"),
              ));
          } else
            bF.append(
              bA,
              aC("wt-c wt-line ar-yellow", bw.name),
              aC("wt-c wt-n", C.people(bw.fighters)),
              aC("wt-c wt-sword" + (bw.sword ? "" : " is-none"), bw.sword || C.noSword),
              bE,
              bB,
              x("div", "wt-c wt-act"),
            );
        }
        return (bF.lastChild.append(bz), bF);
      }),
    ),
      aA());
  }
  let aF = x("div", "wt-hud hidden"),
    aG = x("div", "wt-top"),
    aH = x("div", "wt-box wt-sb"),
    aI = x("div", "wt-sb-side"),
    aJ = x("div", "wt-sb-mid"),
    aK = x("div", "wt-sb-side is-b"),
    aL = x("div", "wt-top1");
  (aJ.append(x("div", "wt-live", C.live), aL), aH.append(aI, aJ, aK));
  let aM = y("ar-btn wt-mine-btn wt-top2", "", () => aN.classList.toggle("hidden")),
    aN = x("div", "wt-box wt-mine-list wt-view-list hidden");
  aG.append(aH, aM, aN);
  let aO = x("div", "wt-team-col wt-y"),
    aP = x("div", "wt-team-col wt-b"),
    aQ = x("div", "wt-box wt-hs"),
    aR = x("div", "wt-hs-list"),
    aS = x("input", "wt-input wt-find");
  ((aS.placeholder = C.findHint), (aS.maxLength = 20));
  let aT = y("ar-btn wt-find-btn", C.find, () => {
    a0.follow(0, aS.value) && (aS.value = "");
  });
  aS.addEventListener("keydown", (bq) => {
    (bq.stopPropagation(), bq.key === "Enter" && aT.click());
  });
  let aU = x("div", "wt-find-row");
  aU.append(aS, aT);
  let aV = x("div", "ar-label ar-orange wt-hs-title", C.players);
  aQ.append(aV, aR, aU);
  let aW = x("div", "wt-box wt-bar"),
    aX = x("div", "wt-who"),
    aY = x("div", "ar-label ar-blue20", C.watching),
    aZ = x("span", "wt-who-name ar-yellow"),
    b0 = x("span", "wt-who-sub"),
    b1 = x("div", "wt-who-line");
  (b1.append(aZ, b0), aX.append(aY, b1));
  let b2 = y("ar-btn wt-step", "◀", () => a0.follow(v(W.choices, W.follow, -1))),
    b3 = y("ar-btn wt-step", "▶", () => a0.follow(v(W.choices, W.follow, 1)));
  (b2.setAttribute("aria-label", C.prev),
    b3.setAttribute("aria-label", C.next),
    aW.append(b2, aX, b3));
  let b4 = y("ar-btn wt-leave", C.leave, () => a0.leave()),
    b5 = x("div", "wt-box wt-chat"),
    b6 = x("div", "wt-chat-log"),
    b7 = x("input", "wt-input wt-say");
  ((b7.placeholder = C.chatHint), (b7.maxLength = 90));
  let b8 = y("ar-btn", C.chatSend, () => {
    (a0.say(b7.value), (b7.value = ""));
  });
  b7.addEventListener("keydown", (bq) => {
    (bq.stopPropagation(), bq.key === "Enter" && b8.click());
  });
  let b9 = x("div", "wt-find-row wt-say-row");
  (b9.append(b7, b8), b5.append(b6, b9));
  let ba = y("ar-btn wt-chat-btn", C.chat, () => {
    (b5.classList.toggle("is-open"), b5.classList.contains("is-open") && b7.focus());
  });
  (aF.append(aG, aO, aP, aQ, b5, ba, aW, b4), a1.append(aF));
  let bb = B("second", "wt-end", C.title, null, { drag: !1 });
  bb.win.dataset.stack = "modal";
  let bc = x("div", "ar-label ar-yellow wt-end-text"),
    bd = x("div", "ar-label ar-blue20 wt-end-left"),
    bf = y("ar-btn wt-end-btn", C.endBack, () => a0.leave());
  (bb.body.append(bc, bd, bf), a1.append(bb.win));
  let bg = x("div", "wt-mine hidden"),
    bh = y("ar-btn wt-mine-btn", "", () => bi.classList.toggle("hidden")),
    bi = x("div", "wt-box wt-mine-list hidden");
  (bg.append(bh, bi), a1.append(bg));
  function bj(bq) {
    let br = W.ent(bq.id),
      bs = y("wt-mem" + (bq.id === W.follow ? " is-on" : ""), "", () => a0.follow(bq.id)),
      bu = x("div", "wt-mem-name " + (bq.team === n ? "wt-blue" : "ar-yellow"), g(bq.name));
    bu.title = bq.name;
    let bv = x("div", "wt-hp");
    bs.classList.add(bq.team === n ? "is-b" : "is-y");
    let bw = x("i"),
      bx =
        br && br.maxHp > 0 ? Math.max(0, Math.min(100, Math.round((br.hp * 100) / br.maxHp))) : 0;
    ((bw.style.width = bx + "%"), bv.append(bw));
    let by = bk(bq.name),
      bz = x("div", "wt-mem-row");
    return (
      bz.append(bu),
      by && bz.append(x("div", "wt-mem-kd", C.kd(by.kills, by.deaths))),
      bs.append(bz, bv),
      br && br.dead && bs.classList.add("is-dead"),
      bs
    );
  }
  function bk(bq) {
    let br = W.info;
    if (!br) return null;
    let bs = (bu) => String(bu || "").replace(/\s+/g, "");
    for (let bu of [...br.yellow.members, ...br.blue.members])
      if (bs(bu.name) === bs(bq)) return bu;
    return null;
  }
  function bl() {
    let bq = W.kind === h,
      br = W.choices.find((bx) => bx.id === W.follow),
      bs = W.choices.filter((bx) => bx.team === m),
      bu = W.choices.filter((bx) => bx.team !== m);
    aH.classList.toggle("is-hs", !bq);
    let bv = (bx, by, bz, bA, bB) => {
      let bC = x("div", "wt-sb-t");
      (bC.append(
        x("b", "wt-sb-name " + by, bz),
        x("small", "", bA.map((bD) => g(bD.name)).join(" · ")),
      ),
        bx.replaceChildren(x("b", "wt-sb-n " + by, bB), bC));
    };
    (bq
      ? ((aL.textContent = W.info ? w(W.info.remain) : ""),
        bv(aI, "ar-yellow", C.yellow, bs, W.info ? String(W.info.yellow.objective) : "–"),
        bv(aK, "wt-blue", C.blue, bu, W.info ? String(W.info.blue.objective) : "–"),
        aO.replaceChildren(...bs.map(bj)),
        aP.replaceChildren(...bu.map(bj)))
      : ((aL.textContent = W.title),
        aI.replaceChildren(),
        aK.replaceChildren(),
        aR.replaceChildren(
          ...W.choices.map((bx) =>
            y("wt-hs-row" + (bx.id === W.follow ? " is-on" : ""), g(bx.name), () =>
              a0.follow(bx.id),
            ),
          ),
        )),
      aO.classList.toggle("hidden", !bq),
      aP.classList.toggle("hidden", !bq),
      (aV.textContent = W.kind === l ? C.players2 : C.players),
      aQ.classList.toggle("hidden", bq),
      (aM.textContent = C.viewers(C.viewersOf(W.viewers.total, W.cap))),
      bp(aN, W.viewers),
      (aZ.textContent = br ? g(br.name) : ""),
      (b0.textContent = bq && br ? "·\x20" + (br.team === m ? C.yellow : C.blue) : ""));
    let bw = W.choices.length < 2;
    (z(b2, !bw), z(b3, !bw));
  }
  function bm() {
    b6.replaceChildren(
      ...D(W.chat, 2).map((bq) => {
        let br = x("div", bq.ngoai ? "wt-chat-line wt-chat-ngoai" : "wt-chat-line");
        return (
          bq.name &&
            br.append(
              x(
                "span",
                bq.ngoai ? "" : "ar-yellow",
                (bq.ngoai ? "『TG』" : "") + bq.name + ":\x20",
              ),
            ),
          br.append(document.createTextNode(bq.text)),
          br
        );
      }),
    );
  }
  function bn() {
    if (!W.end) {
      bb.win.classList.add("hidden");
      return;
    }
    ((bc.textContent = W.end.text),
      (bd.textContent = C.endAuto(W.end.left)),
      bb.win.classList.contains("hidden") && (bb.win.classList.remove("hidden"), I(bb.win)));
  }
  function bo() {
    let bq = W.mine;
    (bg.classList.toggle("hidden", !(bq.total > 0)),
      (bh.textContent = C.viewers(bq.total)),
      bp(bi, bq));
  }
  function bp(bq, br) {
    let bs = br.total + "|" + br.names.join("|");
    if (bq.dataset.key === bs) return;
    bq.dataset.key = bs;
    let bu = br.total - br.names.length;
    bq.replaceChildren(
      x("div", "ar-label ar-orange", C.viewerList),
      ...br.names.map((bv) => x("div", "wt-mine-name", bv)),
      ...(bu > 0 ? [x("div", "ar-label ar-blue20", C.viewerMore(bu))] : []),
    );
  }
  return {
    listOpen: () => !a2.classList.contains("hidden"),
    render(bq) {
      switch (bq) {
        case "list-open":
          ((au = 1),
            a2.classList.remove("hidden"),
            I(a2),
            aE(),
            window.clearInterval(aw),
            (aw = window.setInterval(() => {
              a2.classList.contains("hidden") ? window.clearInterval(aw) : aA();
            }, 1000)));
          break;
        case "list":
          aE();
          break;
        case "start":
          (a2.classList.add("hidden"),
            aF.classList.remove("hidden"),
            b5.classList.remove("is-open"),
            bl(),
            bm(),
            bn());
          break;
        case "chat":
          bm();
          break;
        case "end":
          bn();
          break;
        case "mine":
          bo();
          break;
        case "stop":
          (aF.classList.add("hidden"), bn());
          break;
        default:
          W.on && bl();
      }
    },
  };
}
export { Se as LIST_PAGE, _e as makeView };
