import { a as c, b as d } from "./chunk-IZOPCCMW.js";
import { c as e } from "./chunk-6W54ZZM5.js";
import {
  A as f,
  C as g,
  D as j,
  G as k,
  I as m,
  r as n,
  s as o,
  v as p,
  w as q,
} from "./chunk-UM5DAVOV.js";
import {
  F as r,
  G as s,
  H as t,
  L as u,
  M as v,
  P as w,
  T as x,
  U as y,
  V as A,
  W as C,
  X as E,
  _ as K,
  aa as M,
  ba as O,
  ca as P,
  da as Q,
  q as S,
} from "./chunk-UKXS7PXZ.js";
import { c as T, h as V } from "./chunk-7TBP35M4.js";
import { a as W } from "./chunk-CFPO2GHV.js";
import { m as a0 } from "./chunk-PI46AC43.js";
import { T as a1, f as a2, g as a3, k as a4, l as a5, z as a6 } from "./chunk-2VQ6R7QO.js";
import { F as a7, G as a8 } from "./chunk-LJXN6APE.js";
var Yn = "Hiện khung theo dõi",
  N = {
    MUC: "Mục tiêu",
    MOTA: "Mô tả",
    THUONG: "Phần thưởng",
    DI_TOI: "Đi tới",
    DI_TRA: "Đi trả",
    DI_NHAN: "Đi nhận",
    XEM: "Xem",
    TIM_DUONG: "Tìm đường",
    TRA: "Đi trả nhiệm vụ",
    NHAN: "Đi nhận nhiệm vụ",
    NHAN_O: "Nhận ở",
    KINH_NGHIEM: "Kinh nghiệm",
    DONG: "Đồng",
    TT: ["Nhận được", "Đang làm", "Xong"],
    CO_NHAN: (a9) => ["Có ", String(a9), " nhiệm vụ nhận được · "],
  },
  Fn = {
    a: {
      win: { x: 204, y: 38, w: 867, h: 662 },
      bang: { x: 224, y: 119, w: 827, h: 561 },
      trai: { x: 234, y: 129, w: 299, h: 493, hinh: "nvu-trai-a" },
      cay: { x: 244, y: 316, w: 281, h: 306 },
      phai: { x: 541, y: 129, w: 502, h: 488 },
      dem: { x: 234, y: 140, w: 299 },
      tick: { x: 238, y: 636 },
      goi: { x: 242, y: 184, w: 283, h: 124 },
    },
    b: {
      win: { x: 149, y: 38, w: 977, h: 662 },
      bang: { x: 169, y: 119, w: 937, h: 561 },
      trai: { x: 181, y: 131, w: 297, h: 491, hinh: "nvu-trai-b" },
      cay: { x: 189, y: 269, w: 281, h: 314 },
      phai: { x: 491, y: 129, w: 610, h: 541 },
      dem: { x: 181, y: 588, w: 297 },
      tick: { x: 183, y: 636 },
      goi: { x: 186, y: 137, w: 287, h: 124 },
    },
  };
function on(a9) {
  let aa = o(n("div", a9.thanh ? "nvm-vs mk-ds" : "nvm-vs"), {
      x: a9.x,
      y: a9.y,
      w: a9.w,
      h: a9.h,
    }),
    ab = n("div", "nvm-vs-nhin"),
    ac = n("div", "nvm-vs-noi");
  (ab.append(ac), aa.append(ab), a9.thanh && (ab.style.right = "29px"));
  let ad = new a8({
    parent: aa,
    viewport: ab,
    content: ac,
    x: a9.thanh ? a9.w - 25 : a9.w,
    y: 0,
    height: a9.h,
  });
  if (a9.thanh) {
    ab.addEventListener("pointerdown", (af) => ad.range > 0 && af.stopPropagation());
    let ae = ad.update.bind(ad);
    ad.update = (af, ag) => {
      (ae(af, ag), a7(ad));
    };
  }
  return {
    el: aa,
    noi: ac,
    vs: ad,
    capNhat(af = !1) {
      ad.update(ac.offsetHeight || ac.scrollHeight || 0, af);
    },
  };
}
function R(a9, aa, ab = 13) {
  let ac = aa;
  for (a9.style.fontSize = ac + "px"; a9.scrollWidth > a9.clientWidth + 1 && ac > ab;)
    ((ac -= 0.5), (a9.style.fontSize = ac + "px"));
  a9.scrollWidth > a9.clientWidth + 1 && a9.classList.add("nvm-2");
}
function X(a9, aa, ab) {
  a9.append(...V(aa, ab));
}
function h(a9, aa) {
  return n("div", a9, aa);
}
function Vn(a9) {
  let aa = a9.cloneNode(!0);
  return (
    aa.addEventListener("click", (ab) => {
      let ac = [];
      for (let ae = ab.target; ae && ae !== aa; ae = ae.parentNode)
        ac.unshift(Array.prototype.indexOf.call(ae.parentNode.children, ae));
      let ad = a9;
      for (let af of ac) ad = ad && ad.children[af];
      ad && ad.click();
    }),
    aa
  );
}
function Qn(a9, aa, ab) {
  let ac;
  return (
    a9 === a1
      ? (ac = ["nvu-co-xanh", "nvu-co-tim", "nvu-co-luc"][aa] || "nvu-co-xanh")
      : s(a9)
        ? (ac = a9 === a2 ? "nvu-cuon-ngay" : "nvu-cuon-tuan")
        : (ac = "nvu-cuon-phu"),
    ac + (ab ? "" : "-mo")
  );
}
async function rt(a9) {
  let aa = a9.game && a9.game.tasks,
    ab = aa && aa.panel;
  if (!ab || !ab.box) return;
  await c();
  let ac = a9.bus,
    ad = (aG) => {
      let aH = y(aG);
      aH && ab.on.go(aH);
    },
    ae = (aG) => ab.on.next && ab.on.next(aG),
    af = () => {
      let aG = ab.current();
      aG && !aG.ext && ae(aG.info.id);
    };
  ab.box.style.display = "none";
  let ag = 0;
  ac &&
    ac.on &&
    ac.on("travel:ended", (aG) => {
      aG && aG.reason === "no-npc" && aG.npcId && ((ag = aG.npcId), aB());
    });
  function ah(aG) {
    let aH = Fn[aG],
      aI = f({
        tieuDe: "Nhiệm vụ",
        ...aH.win,
        tieuDeW: 385,
        ten: "nvm nvm-" + aG,
        onDong: () => ab.close(),
      }),
      aJ = g({
        ds: [w.TAB_ACCEPTED, w.TAB_ACCEPTABLE],
        x: 457.5,
        y: 71,
        kieu: "ngang",
        vao: aI.el,
        onChon: (aY) => ab.setTab(aY === 0 ? O : P),
      }),
      aK = j({ ...aH.bang, vao: aI.el }),
      aL = o(n("div", "nvm-trai"), aH.trai);
    ((aL.style.backgroundImage = "var(--mk-i-" + aH.trai.hinh + ")"), aI.el.append(aL));
    let aM = o(n("div", "nvm-dem nvm-dem--" + aG), aH.dem),
      aN = n("span", "nvm-dem-chu");
    (aM.append(aN), aI.el.append(aM));
    let aO = on({ ...aH.cay });
    aI.el.append(aO.el);
    let aP = on({ ...aH.phai });
    (aP.el.classList.add("nvm-phai"), aI.el.append(aP.el));
    let aQ = m({ chu: Yn, ...aH.tick, bat: !0, vao: aI.el, onDoi: (aY) => ab.on.showTracker(aY) }),
      aR = aJ.nodes.map((aY, aZ) => {
        let b0 = n("span", "hud-dot nvm-cham hidden");
        return (o(b0, { x: 457.5 + aZ * 181 + 164, y: 78 }), aI.el.append(b0), b0);
      }),
      aS = o(n("div", "mk-hop-toi nvm-goi"), aH.goi);
    aI.el.append(aS);
    let aT,
      aU = null;
    aG === "a"
      ? ((aT = k({
          kieu: "nho",
          chu: w.ABANDON + "\x20" + w.TASK.toLowerCase(),
          x: 551,
          y: 630,
          w: 150,
          onBam: () => ab.askAbandon(),
          vao: aI.el,
        })),
        aT.classList.add("nvm-huy"),
        (aU = k({
          kieu: "vang",
          chu: "",
          x: 815,
          y: 616,
          w: 226,
          h: 56,
          onBam: () => af(),
          vao: aI.el,
        })),
        aU.classList.add("nvm-chinh"))
      : ((aT = n("button", "nvm-nut nvm-nut--vang40")),
        (aT.type = "button"),
        (aT.textContent = w.ABANDON + "\x20" + w.TASK.toLowerCase()),
        aT.addEventListener("click", () => ab.askAbandon()),
        p(aT),
        o(aT, { x: 911, y: 135, w: 180, h: 35 }),
        q(aT, 180, 35),
        aI.el.append(aT));
    let aV = aG === "a" ? 711 : 440,
      aW = k({
        kieu: "nho",
        chu: w.DEBUG_SKIP,
        x: aV,
        y: 630,
        w: 90,
        onBam: () => ab.askDebug(!0),
        vao: aI.el,
      }),
      aX = k({
        kieu: "nho",
        chu: w.DEBUG_GET,
        x: aG === "a" ? aV : 540,
        y: 630,
        w: 90,
        onBam: () => ab.askDebug(!1),
        vao: aI.el,
      });
    return (
      aW.classList.add("hidden"),
      aX.classList.add("hidden"),
      {
        ten: aG,
        K: aH,
        win: aI,
        tabs: aJ,
        bang: aK,
        cay: aO,
        phai: aP,
        demChu: aN,
        tick: aQ,
        huy: aT,
        skip: aW,
        get: aX,
        chamThe: aR,
        goi: aS,
        chinh: aU,
      }
    );
  }
  let ai = { a: ah("a"), b: ah("b") };
  for (let aG of [ai.a, ai.b])
    aG.win.el.parentNode === ab.box.parentNode && ab.box.parentNode.insertBefore(aG.win.el, ab.box);
  let aj = null,
    ak = [];
  function al(aH, aI) {
    if (!aH || aH.ext) return aI;
    let aJ = K(aH.type).trim();
    return "" + aJ.charAt(0).toUpperCase() + aJ.slice(1) + "\x20(" + aH.rows.length + ")";
  }
  function am(aH) {
    let aI = [w.LIST_DOING, w.LIST_READY, w.LIST_ABLE].join("|");
    return aH.replace(/^\[\d+\]/, "").replace(new RegExp("\\((" + aI + ")\\)$"), "");
  }
  function ao(aH) {
    let aI = aH.cay.noi;
    aI.textContent = "";
    let aJ = [...ab.treeEl.children],
      aK = ab.groups(),
      aL = -1;
    for (let aM of aJ) {
      let aN = (aM.querySelector(".tp-node-label") || {}).textContent || "";
      if (aM.classList.contains("tp-group")) {
        aL++;
        let aO = aM.classList.contains("is-open"),
          aP = n("button", "nvm-nhom" + (aO ? " is-mo" : ""));
        ((aP.type = "button"),
          aP.append(n("span", "nvm-nhom-chu", al(aK[aL], aN))),
          aP.addEventListener("click", () => aM.dispatchEvent(new Event("pointerdown"))),
          p(aP),
          aI.append(aP));
      } else {
        let aQ = aM.classList.contains("is-select"),
          aR = Number((/tp-task-(\d)/.exec(aM.className) || [])[1] || 0),
          aS = ab.entries.find((aV) => String(aV.info.id) === aM.dataset.task),
          aT = n("button", "nvm-dong" + (aQ ? " is-chon" : ""));
        ((aT.type = "button"), (aT.dataset.task = aM.dataset.task || ""));
        let aU = n("span", "nvm-ico");
        ((aU.style.backgroundImage = "var(--mk-i-" + Qn(aS ? aS.info.type : 0, aR, aQ) + ")"),
          aT.append(
            aU,
            n("span", "nvm-dong-chu", am(aN)),
            n("span", "nvm-tt nvm-tt--" + aR, N.TT[aR] || ""),
          ),
          aR !== 1 && aT.append(n("span", "hud-dot nvm-cham")),
          aT.addEventListener("click", () => aM.dispatchEvent(new Event("pointerdown"))),
          p(aT),
          aI.append(aT));
      }
    }
    for (let aV of aI.querySelectorAll(".nvm-nhom-chu")) R(aV, 20, 14);
    for (let aW of aI.querySelectorAll(".nvm-dong-chu")) R(aW, 18, 15);
    aH.cay.capNhat(!0);
  }
  function ap(aH) {
    let aI = ab.suggest(),
      aJ = aH.goi;
    aJ.textContent = "";
    let aK = n("div", "nvm-goi-t");
    if ((aK.append(n("span", "hud-dot"), Q.TIEU), aJ.append(aK), !aI.entry)) {
      aJ.append(n("div", "nvm-goi-p nvm-goi-rong", Q.RONG));
      return;
    }
    let { info: aL } = aI.entry,
      aM =
        aI.kind === "ready"
          ? Q.READY
          : aI.kind === "main"
            ? Q.MAIN
            : aI.kind === "doing"
              ? Q.DOING
              : Q.ABLE + "\x20" + x(aL.acceptNpc),
      aN = n("div", "nvm-goi-c", aL.name),
      aO = n("div", "nvm-goi-p", aM);
    (aJ.append(aN, aO), R(aN, 17, 12), R(aO, 15, 11));
    let aP = aI.kind === "ready" ? N.DI_TRA : aI.kind === "able" ? N.DI_NHAN : N.DI_TOI;
    if (
      (k({ kieu: "nho-vang", chu: aP, x: 177, y: 36, w: 96, onBam: () => ae(aL.id), vao: aJ }),
      ab.tab === O && aI.kind !== "able" && aI.able > 0)
    ) {
      let aQ = n("div", "nvm-goi-p nvm-goi-xem"),
        [aR, aS, aT] = N.CO_NHAN(aI.able),
        aU = n("u", "", N.XEM);
      (aU.addEventListener("click", () => ab.setTab(P)),
        (aU.style.position = "relative"),
        aQ.append(aR, n("b", "", aS), aT, aU),
        aJ.append(aQ));
    }
  }
  function aq(aH, aI) {
    let aJ = e({
      hinh: aI.icon > 0 ? "" + T + aI.icon + ".jpg" : "",
      so: aI.count > 1 ? aI.count : "",
      nhan: aI.name,
    });
    return (
      a0(
        aJ.el,
        () => (aI.id > 0 ? { id: aI.id, count: aI.count } : null),
        () => a9.game.items,
      ),
      aJ.el.classList.add("nvm-o"),
      aH.append(aJ.el),
      aJ
    );
  }
  function ar(aH, aI) {
    let aJ = [];
    return (
      aH.exp > 0 && aJ.push([w.EXP, aH.exp]),
      aH.copper > 0 && aJ.push([w.COPPER.trim(), aH.copper]),
      aI && aI.active && aI.zhenqi > 0 && aJ.push([w.ZHENQI, aI.zhenqi]),
      aJ
    );
  }
  function as(aH, aI) {
    let { info: aJ, task: aK } = aI,
      aL = C(aJ, aK, ab.env.level()),
      aM = [];
    for (let aN of aL) {
      let aO = h("nvm-hang");
      (X(aO, aN.segs, ab.on.go), aM.push(aO));
    }
    if (E(aK)) {
      let aP = h("nvm-hang");
      (X(
        aP,
        [
          { text: w.REPORT_TO + "\x20", tone: "label" },
          { text: x(aJ.endNpc), tone: "link", go: y(aJ.endNpc) },
          { text: "!", tone: "label" },
        ],
        ab.on.go,
      ),
        aM.push(aP));
    }
    return (aM.length === 0 && aM.push(h("nvm-hang", "")), aM);
  }
  function at(aH) {
    ((aH.phai.noi.textContent = ""), aH.phai.capNhat());
  }
  function au(aH, aI) {
    let aJ = aH.phai.noi,
      aK = (aL, aM) => {
        aM && aJ.append(h("nvm-muc", aM));
        let aN = h("nvm-hop");
        for (let aO of aL)
          if (aO.classList && aO.classList.contains("q-head"))
            aN.append(h("nvm-dong-muc", aO.textContent));
          else {
            let aP = Vn(aO);
            (aP.classList.add("nvm-hang"), aN.append(aP));
          }
        aJ.append(aN);
      };
    (aK([...ab.contentEl.children]), aK([...ab.tipEl.children]), aJ.classList.add("nvm-khac"));
  }
  function av(aH, aI) {
    let aJ = aH.phai.noi,
      { info: aK, task: aL, loop: aM } = aI,
      aN = ab.tab === O,
      aO = aL.state === a6 ? 0 : E(aL) ? 2 : 1,
      aP = h("nvm-ten", aK.name);
    aJ.append(aP);
    let aQ = h("nvm-chips");
    (aQ.append(
      n("span", "nvm-tt nvm-tt--loai", K(aK.type).trim()),
      n("span", "nvm-tt nvm-tt--" + aO, N.TT[aO]),
    ),
      aJ.append(aQ),
      aJ.append(h("nvm-muc2", N.MUC)));
    let aR = h("nvm-hop2 nvm-muc-hop " + (aN ? "nvm-hangs" : "nvm-a-npc"));
    if (aN) aR.append(...as(aJ, aI));
    else {
      let aV = h("nvm-hang");
      (X(
        aV,
        [
          { text: N.NHAN_O + "\x20", tone: "label" },
          { text: x(aK.acceptNpc), tone: "link", go: y(aK.acceptNpc) },
        ],
        ab.on.go,
      ),
        aR.append(aV));
    }
    let aS = aN ? aK.endNpc : aK.acceptNpc;
    (aS && aS.id && ag === aS.id && aR.append(h("nvm-khong", "(Chưa tìm thấy)")),
      k({
        kieu: "nho-vang",
        chu: N.DI_TOI,
        x: 366,
        y: 13,
        w: 124,
        onBam: () => ae(aK.id),
        vao: aR,
      }),
      aJ.append(aR),
      aJ.append(h("nvm-muc2", N.MOTA)));
    let aT = h("nvm-hop2 nvm-mt-hop"),
      aU = aN ? (E(aL) ? aK.endDes : aK.unEndDes) : aK.publishDes;
    (X(aT, A(aU || ""), ab.on.go),
      aJ.append(aT),
      aJ.append(h("nvm-muc2", N.THUONG)),
      aJ.append(aw(aK, aM)),
      R(aP, 28, 18));
  }
  function aw(aH, aI) {
    let aJ = h("nvm-th"),
      aK = { [w.EXP]: N.KINH_NGHIEM, [w.COPPER.trim()]: N.DONG };
    for (let [aL, aM] of ar(aH, aI)) {
      let aN = h("nvm-so-th");
      (aN.append(n("b", "", aK[aL] || aL), n("span", "", String(aM))), aJ.append(aN));
    }
    for (let aO of M(aH, ab.env.party())) {
      let aP = h("nvm-vp");
      (aq(aP, aO), aP.append(h("nvm-vp-ten", aO.name || "")), aJ.append(aP));
    }
    return aJ;
  }
  function ax(aH, aI) {
    let aJ = aH.phai.noi,
      { info: aK, task: aL, loop: aM } = aI,
      aN = ab.tab === O,
      aO = aN && aM && t(aK.type),
      aP = aN ? aK.endNpc : aK.acceptNpc;
    (aJ.append(h("nvm-b-tieu", "")), aJ.lastChild.append(h("nvm-ten", aK.name)));
    let aQ = h("nvm-b-mota nvm-b-mota--cuon"),
      aR = on({ x: 0, y: 8, w: 600, h: 110, thanh: !0 });
    (ak.push(aR), aO && aR.noi.append(ay(aK, aM)));
    let aS = h("nvm-mota"),
      aT = aN ? (E(aL) ? aK.endDes : aK.unEndDes) : aK.publishDes;
    if ((X(aS, A(aT || ""), ab.on.go), aR.noi.append(aS), aQ.append(aR.el), aJ.append(aQ), aN)) {
      let b0 = h("nvm-b-dau");
      (b0.append(n("span", "nvm-b-dau-chu", w.TASK_TRACK)),
        aO &&
          aM.difficulty > a4 &&
          b0.append(
            n("span", "nvm-b-ghi", u(aM)),
            az(r.EASIER, () => ab.on.easier(aK.id), "giam"),
          ),
        aJ.append(b0));
      let b1 = h("nvm-hangs");
      (b1.append(...as(aJ, aI)), aJ.append(b1));
    }
    let aU = h("nvm-b-dau");
    (aU.append(n("span", "nvm-b-dau-chu", w.REWARD)),
      aO &&
        aM.bonus < a5 &&
        aU.append(
          n("span", "nvm-b-ghi", v(aM)),
          az(r.RICHER, () => ab.on.richer(aK.id), "tang"),
        ),
      aJ.append(aU));
    let aV = ar(aK, aM),
      aW = h("nvm-b-so");
    (aV.forEach(([b2, b3]) => {
      let b4 = h("nvm-b-so-o");
      (b4.append(n("span", "nvm-so-ten", b2), n("span", "nvm-so-tri", String(b3))), aW.append(b4));
    }),
      aV.length > 0 && aJ.append(aW));
    let aX = M(aK, ab.env.party());
    if (aX.length > 0) {
      let b2 = h("nvm-b-o");
      for (let b3 of aX.slice(0, 5)) aq(b2, b3);
      aJ.append(b2);
    }
    let aY = h("nvm-b-dau nvm-b-dau--npc");
    (aY.append(n("span", "nvm-b-dau-chu", aN ? w.HANDIN_NPC : w.ACCEPT_NPC)),
      aO &&
        aY.append(
          n("span", "nvm-b-ghi", r.QUICK_COST),
          az(r.QUICK, () => ab.on.quick(aK.id), "nhanh"),
        ),
      aJ.append(aY));
    let aZ = n("button", "nvm-npc-bar" + (aN ? (E(aL) ? " is-cam" : " is-toi") : ""));
    ((aZ.type = "button"),
      aZ.append(n("span", "nvm-npc-bar-chu", x(aP))),
      aZ.addEventListener("click", () => ad(aP)),
      p(aZ),
      q(aZ, 600, 36),
      aJ.append(aZ));
  }
  function ay(aH, aI) {
    let aJ = "CycTaskPanel#",
      aK = aH.type === a3,
      aL = (aO) => W[aJ + aO] || "",
      aM = h("nvm-tk"),
      aN = (aO, aP, aQ) => {
        let aR = h("nvm-tk-dong");
        return (
          aR.append(
            n("span", "nvm-tk-nhan", aO.replace(/[:：]\s*$/, "")),
            n("span", "nvm-tk-so", aP ? ":\x20" + aP : ""),
            n("span", "nvm-tk-ghi", aQ),
          ),
          aR
        );
      };
    return (
      aM.append(
        aN(
          aL(aK ? "本周接取次数" : "今日接取次数"),
          aI.loop + 1,
          aL(aK ? "每周最多可接取200次试炼任务" : "每日最多可接取金钱帮任务20次"),
        ),
        aN(aL(aK ? "本周完成次数" : "今日完成次数"), aI.loop, aL(aK ? "次数=100时" : "次数=10时")),
        aN("", "", aL(aK ? "次数=200" : "次数=20时")),
      ),
      aM
    );
  }
  function az(aH, aI, aJ) {
    let aK = n("button", "nvm-nut nvm-nut--" + aJ, aH);
    return ((aK.type = "button"), aK.addEventListener("click", aI), p(aK), q(aK, 180, 35), aK);
  }
  function aA(aH) {
    if (aH && aH.ext) return "a";
    let aI = aH ? aH.info.type : null;
    return (
      aI === null &&
        ab.selected.startsWith("g") &&
        ((aI = ab.selected.slice(1)), (aI = Number.isNaN(Number(aI)) ? aI : Number(aI))),
      typeof aI == "number" && s(aI) ? "b" : "a"
    );
  }
  function aB() {
    if (!ab.isOpen) {
      (ai.a.win.an(), ai.b.win.an(), (aj = null));
      return;
    }
    let aH = ab.current(),
      aI = aA(aH),
      aJ = ai[aI],
      aK = ai[aI === "a" ? "b" : "a"];
    (aK.win.mo && aK.win.an(),
      aJ.win.mo || aJ.win.hien(),
      (aj = aJ),
      aJ.tabs.datChon(ab.tab === P ? 1 : 0),
      (aJ.demChu.textContent =
        w.TASK_COUNT + ":\x20" + (/\d+\/\d+/.exec(ab.countEl.textContent) || ["0/30"])[0]),
      aJ.tick.datBat(ab.checkBtn.classList.contains("is-on")),
      aJ.chamThe[0].classList.toggle("hidden", !ab.dots.ready),
      aJ.chamThe[1].classList.toggle("hidden", !ab.dots.able),
      ap(aJ),
      ao(aJ),
      (aJ.phai.noi.textContent = ""),
      (aJ.phai.noi.className = "nvm-vs-noi"),
      (ak = []));
    let aL = ab.tab === O,
      aM = !!aH && !ab.cancelBtn.disabled;
    if (
      (aJ.huy.classList.toggle("hidden", !aL || !aM),
      aJ.skip.classList.toggle("hidden", !ab.debugShown || !aL || !aH),
      aJ.get.classList.toggle("hidden", !ab.debugShown || aL || !aH),
      aJ.chinh)
    ) {
      let aN = !!aH && !aH.ext && !S(aH.info.type);
      (aJ.chinh.classList.toggle("hidden", !aN),
        aJ.chinh.datChu(aN ? (aL ? (E(aH.task) ? N.TRA : N.TIM_DUONG) : N.NHAN) : ""));
    }
    aH ? (aH.ext || S(aH.info.type) ? au(aJ, aH) : aI === "a" ? av(aJ, aH) : ax(aJ, aH)) : at(aJ);
    for (let aO of aJ.phai.noi.querySelectorAll(".nvm-npc-bar-chu")) R(aO, 20, 14);
    aJ.phai.capNhat(!0);
    for (let aP of ak) aP.capNhat();
  }
  let aC = !1,
    aD = () => {
      aC ||
        ((aC = !0),
        queueMicrotask(() => {
          ((aC = !1), aB());
        }));
    };
  (new MutationObserver(aD).observe(ab.box, {
    childList: !0,
    subtree: !0,
    characterData: !0,
    attributes: !0,
    attributeFilter: ["class", "disabled"],
  }),
    new MutationObserver((aH) => {
      for (let aI of aH)
        for (let aJ of aI.addedNodes)
          aJ.nodeType === 1 && aJ.classList.contains("tp-alert") && aF(aJ);
    }).observe(a9.ui, { childList: !0 }));
  function aE(aH) {
    return aH === w.ABANDON_ASK
      ? "Hủy nhiệm vụ"
      : /hoàn thành/i.test(aH) || /直接/.test(aH)
        ? "Trực tiếp hoàn thành"
        : "Thông báo";
  }
  function aF(aH) {
    aH.style.display = "none";
    let aI = [...aH.querySelectorAll(".tp-alert-line")].map((aM) => ({
        text: aM.textContent,
        do: /q-(todo|warn)/.test(aM.className),
      })),
      aJ = [...aH.querySelectorAll(".tp-alert-btn")],
      aK = d({
        tieu: aE(aI[0] ? aI[0].text : ""),
        lines: aI,
        nuts: aJ.map((aM) => ({ chu: aM.textContent, onBam: () => aM.click() })),
        coX: !1,
        onDong: () => aJ.length > 0 && aJ[aJ.length - 1].click(),
      }),
      aL = new MutationObserver(() => {
        aH.isConnected || (aL.disconnect(), aK.huy());
      });
    aL.observe(a9.ui, { childList: !0 });
  }
  return (aB(), { ve: aB });
}
export { on as a, R as b, rt as c };
