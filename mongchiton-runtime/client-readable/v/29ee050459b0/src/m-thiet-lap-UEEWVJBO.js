import { c } from "./chunk-JXYCFMD2.js";
import { a as d } from "./chunk-6W54ZZM5.js";
import {
  A as e,
  C as f,
  D as h,
  G as i,
  I as k,
  M as l,
  N as m,
  V as n,
  r as o,
  s as p,
} from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import {
  A as r,
  B as s,
  C as t,
  D as u,
  E as v,
  F as w,
  d as x,
  f as y,
  g as z,
  h as A,
  i as C,
  j as D,
  l as E,
  n as H,
  q as I,
  r as K,
  s as L,
  t as N,
  u as O,
  v as R,
  x as S,
  y as U,
  z as V,
} from "./chunk-6OV6MMMQ.js";
import { a as X, b as Y, d as Z, e as a0 } from "./chunk-TZDWASHL.js";
import "./chunk-PZ2RIQ5K.js";
import "./chunk-SQGTAHHV.js";
import "./chunk-PI46AC43.js";
import "./chunk-77CHULEZ.js";
import "./chunk-YHLXW6RY.js";
import { s as a1 } from "./chunk-LJXN6APE.js";
import "./chunk-QFW2SN56.js";
import "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import { a as a2, b as a3, d as a4, g as a5 } from "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
var nn = 1000,
  on = 400,
  at = { setup: 0, view: 0, mobile: 1, control: 2, pk: 3, account: 4 };
function dn(a6) {
  let { bus: a7 } = a6,
    a8 = a6.game.settings;
  a6.addStyle("css/m/thiet-lap.css");
  let a9 = null,
    aa = null,
    ab = null,
    ac = 0,
    ad = [],
    ae = [],
    af = null,
    ag = { state: "idle", clock: "00:00" },
    ah = (aP, aQ) => {
      let aR = H[aP];
      aR && a9.notice(aR[aQ ? 0 : 1], a1);
    },
    ai = (aP, aQ, aR, aS, aT, aU) => {
      let aV = p(o("div", "mtl-t " + (aR || ""), aQ), { x: aS, y: aT, w: aU });
      return (aP.append(aV), aV);
    };
  function aj(aP, aQ, aR, aS, aT, aU = {}) {
    let aV = aU.store || a8,
      aW = aV.byName.get(aQ),
      aX = k({
        chu: aR,
        x: aS,
        y: aT,
        khe: aU.khe || { y: 30 },
        vao: aP,
        tat: !!aU.tat || !!(aW && aW.locked),
        onDoi: () => {
          (ah(aQ, aV.toggle(aQ)), aG());
        },
      });
    return (ae.push(() => aX.datBat(aV.on(aQ) !== !!aU.invert)), aX);
  }
  let ak = 305,
    al = 672,
    am = 177,
    an = 42,
    ao = { x: 10, y: 10 },
    ap = null,
    aq = (aP, aQ, aR, aS, aT) => ai(aP, aQ, "mtl-nhan", aR - 5, aS, aT),
    ar = (aP) => aP.append(p(o("i", "mtl-i mtl-i-vach"), { x: 639.5, y: 181, w: 1, h: 433.5 }));
  function as(aP, aQ, aR, aS, aT) {
    aQ.forEach(([aU, aV], aW) => {
      let [aX, aY] = aR(aW),
        aZ = k({
          chu: aV,
          x: aX,
          y: aY,
          khe: ao,
          vao: aP,
          onDoi: () => {
            (aT(aU), aG());
          },
        });
      ae.push(() => aZ.datBat(aS() === aU));
    });
  }
  let au = (aP, aQ, aR, aS, aT = (aU) => aU) =>
    as(
      aP,
      aR,
      aS,
      () => aT(a8.get(aQ)),
      (aU) => a8.set(aQ, aU),
    );
  function av(aP, aQ, aR, aS, aT, aU) {
    (aq(aP, aQ, aR, aS, 330),
      as(
        aP,
        aU,
        (aV) => [aR, aS + 33 + aV * an],
        () => ap.opt(aT),
        (aV) => ap.setOpt(aT, aV),
      ));
  }
  function aw(aP, aQ, aR, aS, aT, aU, aV, aW) {
    let aX = 0,
      aY = m({
        x: aQ,
        y: aR,
        w: 80,
        min: aT,
        max: aU,
        buoc: aV,
        vao: aP,
        onDoi: (aZ) => {
          (clearTimeout(aX), (aX = setTimeout(() => ap.setOpt(aS, aZ), on)));
        },
      });
    (aY.el.classList.add("mdk-so-" + aS),
      aP.append(p(o("div", "mtl-t", aW), { x: aQ + 185, y: aR + 6, w: 60 })),
      ae.push(() => aY.datGiaTri(ap.opt(aS))));
  }
  function ax(aP, aQ, aR, aS, aT, aU) {
    let aV = () => !!a8.on(aT) || (aU !== null && !!a8.on(aU)),
      aW = k({
        chu: aQ,
        x: aR,
        y: aS,
        khe: ao,
        vao: aP,
        onDoi: () => {
          let aX = aV() ? 0 : 1;
          (a8.set(aT, aX), aU !== null && (a8.set(aU, aX), ah(aU, !!aX)), aG());
        },
      });
    ae.push(() => aW.datBat(!aV()));
  }
  function ay(aP) {
    let aQ = [
      ...D.slice(0, 4).map((aX) => [aX.name, aX.lines[0], null]),
      ...s
        .filter((aX) => aX.name !== "guideOff")
        .map((aX) => [aX.name, aX.label, aX.may && a9 ? a9.may : null]),
    ];
    aQ.forEach(([aX, aY, aZ], b0) => aj(aP, aX, aY, ak, am + b0 * an, { store: aZ, khe: ao }));
    let aR = (a9 && a9.wake) || "none",
      aS = s.find((aX) => aX.note),
      aT = am + aQ.length * an;
    aS.note.forEach((aX, aY) => ai(aP, aX, "mtl-phu", ak + 40, aT - an + 32 + aY * 22, 280));
    let aU = aT + 40;
    (aj(aP, "mobWake", u.wake, ak, aU, { khe: ao, tat: aR !== "ok" }),
      ai(aP, u.wakeNote[aR], "mtl-phu", ak + 40, aU + 32, 280));
    let aV = am;
    t.forEach((aX) => {
      let aY = aV;
      (aq(aP, aX.label, al, aY, 330),
        au(
          aP,
          aX.name,
          aX.options,
          (aZ) =>
            aX.options.length > 3
              ? [al + (aZ % 2) * 150, aY + 33 + Math.floor(aZ / 2) * an]
              : [al + aZ * 100, aY + 33],
          (aZ) => (aX.name === "effects" && aZ === 1 ? 2 : aZ),
        ),
        (aV += 33 + (aX.options.length > 3 ? Math.ceil(aX.options.length / 2) : 1) * an + 10));
    });
    let aW = i({
      kieu: "nho",
      chu: E,
      x: al,
      y: aV + 5,
      w: 130,
      khe: { x: 10, y: 30 },
      vao: aP,
      onBam: () => a9.openSound && a9.openSound(),
    });
    (aW.classList.add("mtl-am-thanh"), a9.openSound || aW.datTat(!0), ar(aP));
  }
  function az(aP) {
    (aq(aP, u.label, ak, am, 330),
      au(aP, "mobText", u.options, (aW) => [
        ak + (aW % 2) * 150,
        am + 33 + Math.floor(aW / 2) * an,
      ]));
    let aQ = am + 127;
    aq(aP, u.zoom, ak, aQ, 330);
    let aR = (aW) => {
        let aX = X.indexOf(a8.get("mobZoom"));
        (a8.set(
          "mobZoom",
          X[Math.max(0, Math.min(X.length - 1, (aX < 0 ? X.indexOf(Y) : aX) + aW))],
        ),
          aG());
      },
      aS = i({
        kieu: "nho",
        chu: u.zoomFar,
        x: ak,
        y: aQ + 33,
        w: 110,
        vao: aP,
        onBam: () => aR(-1),
      }),
      aT = ai(aP, "", "mtl-giua mtl-so", ak + 110, aQ + 39, 100),
      aU = i({
        kieu: "nho",
        chu: u.zoomNear,
        x: ak + 210,
        y: aQ + 33,
        w: 110,
        vao: aP,
        onBam: () => aR(1),
      });
    (ae.push(() => {
      let aW = a8.get("mobZoom");
      ((aT.textContent = aW + "%"), aS.datTat(aW <= X[0]), aU.datTat(aW >= X[X.length - 1]));
    }),
      ai(aP, u.hint, "mtl-phu mtl-xuong", ak, aQ + 78, 320),
      aj(aP, "guideOff", s.find((aW) => aW.name === "guideOff").label, ak, aQ + 135, { khe: ao }),
      i({
        kieu: "nho",
        chu: A,
        x: ak,
        y: aQ + 187,
        w: 300,
        khe: { x: 10, y: 10 },
        vao: aP,
        onBam: () => {
          (aa.an(), a7.emit("thanh:sap-xep", {}));
        },
      }).classList.add("mtl-sap-xep"),
      aA(aP),
      aq(aP, u.autoHide, al, am, 330),
      au(aP, "mobAutoHide", u.autoHideOptions, (aW) => [al, am + 33 + aW * an]),
      aj(aP, "mobFocus", u.focus[0], al, aQ, { khe: ao }),
      ai(aP, u.focus[1], "mtl-phu", al + 40, aQ + 32, 280),
      aq(aP, u.blocks, al, aQ + 76, 330));
    let aV = { mobHideTask: "hideTaskTrack", mobHideTeam: "hideTeamInfo" };
    (w.forEach(([aW, aX], aY) =>
      ax(aP, aX, al + (aY % 2) * 170, aQ + 109 + Math.floor(aY / 2) * an, aW, aV[aW] || null),
    ),
      ar(aP));
  }
  function aA(aP) {
    let aQ = { v: "dt" },
      aR = [],
      aS = (aW) => (aW.classList.add("mtl-gd"), aR.push(aW), aW),
      aT = aS(ai(aP, a2 + "\x20" + a3, "mtl-xuong", ak, 540, 690));
    aS(aq(aP, "Giao diện hiển thị", ak, 602, 200));
    let aU = d({
      ds: [
        ["dt", "Điện thoại"],
        ["pc", "PC"],
      ],
      chon: "dt",
      x: 505,
      y: 602,
      w: 270,
      h: 66,
      flex: [3, 2],
      vao: aP,
      nhan: "Giao diện hiển thị",
      onChon: (aW) => {
        ((aQ.v = aW), aG());
      },
    });
    aS(aU.el);
    let aV = i({
      kieu: "nho",
      chu: "Áp dụng và tải lại",
      x: 780,
      y: 602,
      w: 220,
      h: 66,
      vao: aP,
      onBam: () => {
        (a7.emit("leave:allow"), a4(aQ.v));
      },
    });
    (aS(aV),
      ae.push(() => {
        let aW = a5(window) && !(a6.game.congTac && a6.game.congTac.tat("giaodien.chon"));
        for (let aX of aR) aX.hidden = !aW;
        ((aT.hidden = !aW || aQ.v !== "pc"), aV.datTat(aQ.v === "dt"));
      }));
  }
  function aB(aP) {
    let aQ = ap.TEXT;
    (av(aP, aQ.move, ak, am, "padMove", [
      [0, aQ.moveFree],
      [1, aQ.moveDir8],
    ]),
      av(aP, aQ.stick, ak, am + 117, "padStick", [
        [0, aQ.stickFloat],
        [1, aQ.stickFixed],
      ]),
      aq(aP, aQ.jump, ak, am + 234, 330),
      aw(aP, ak, am + 267, "padJump", 6, 20, 1, aQ.tiles.trim()),
      av(aP, aQ.hold, al, am, "padHold", [
        [1, aQ.holdOn],
        [0, aQ.holdOff],
      ]),
      av(aP, aQ.hand, al, am + 117, "padHand", [
        [0, aQ.handRight],
        [1, aQ.handLeft],
      ]));
    let aR = k({
      chu: "Dùng cần để nhảy ở chế độ nhảy",
      x: al,
      y: am + 234,
      khe: ao,
      vao: aP,
      onDoi: (aS) => a0(aS),
    });
    (aR.el.classList.add("mdk-dung-can-nhay"),
      ae.push(() => aR.datBat(Z())),
      i({
        kieu: "nho",
        chu: C,
        x: al,
        y: am + 290,
        w: 200,
        khe: { x: 10, y: 10 },
        vao: aP,
        onBam: () => {
          (aa.an(), ap.openEdit());
        },
      }).classList.add("mdk-sua"),
      ar(aP));
  }
  let aC = null;
  function aD(aP, aQ, aR, aS, aT, aU) {
    let aV = o("div", "mtl-pk-hang");
    aV.dataset.ctAn = aQ;
    let aW = o("div", "mtl-pk-cot"),
      aX = o("div", "mtl-pk-phu");
    (aW.append(o("div", "mtl-pk-nhan", aR), aX), aV.append(aW), aP.append(aV));
    let aY = d({
      ds: aU.map(([aZ, b0]) => [String(aZ), b0]),
      chon: "",
      x: 378,
      y: 13,
      w: 290,
      h: 66,
      vao: aV,
      nhan: aR,
      onChon: (aZ) => {
        (ap.setOpt(aT, Number(aZ)), aG());
      },
    });
    (aY.el.classList.add("mtl-pk-nac", "mdk-" + aT),
      ae.push(() => {
        (aY.datChon(String(ap.opt(aT))), (aX.textContent = aS(ap.opt(aT))));
      }));
  }
  function aE(aP) {
    let aQ = ap.TEXT;
    ((aC = c({ x: 284, y: 172, w: 712, h: 493, thanh: { x: 684, y: 4, w: 25, h: 485 }, vao: aP })),
      aC.el.classList.add("mtl-pk-cuon"),
      aD(
        aC.noi,
        "nutpk.nguon",
        "Nút PK ra chiêu theo",
        (aU) =>
          aU === 1
            ? "Trang combo " + ((ap.opt("padChain") | 0) + 1) + " (cả Treo máy)"
            : "Mười ô phím tắt (cả Treo máy)",
        "padPkSrc",
        [
          [0, "Phím tắt"],
          [1, "Combo"],
        ],
      ),
      aD(
        aC.noi,
        "nutpk.tunhay",
        "Tự nhảy khi PK",
        () => "Nút PK tự nhảy khi đánh người chơi",
        "padPkJump",
        [
          [1, "Bật"],
          [0, "Tắt"],
        ],
      ),
      aD(
        aC.noi,
        "nutpk.tutim",
        "Tự tìm mục tiêu",
        (aU) => (aU === 1 ? "Nút PK tự nhắm người gần nhất" : "Chỉ đánh người bạn chạm chọn"),
        "padPkFind",
        [
          [1, "Bật"],
          [0, "Tắt"],
        ],
      ));
    let aR = o("div", "mtl-pk-cu"),
      aS = o("div", "mtl-pane mtl-pk-goc");
    (aR.append(aS),
      aC.noi.append(aR),
      ae.push(() => aC.capNhat(!0)),
      aq(aS, aQ.pkMode, ak, am, 330),
      as(
        aS,
        ap.PK_MODES.map((aU, aV) => [aV, aU]),
        (aU) => [ak + (aU % 2) * 150, am + 33 + Math.floor(aU / 2) * an],
        ap.pkMode,
        (aU) => ap.setPkMode(aU),
      ),
      av(aS, aQ.pkLock, ak, am + 159, "padPkLock", [
        [1, aQ.pkLockOn],
        [0, aQ.pkLockOff],
      ]),
      av(aS, aQ.chainBasic, ak, am + 276, "padChainBasic", [
        [1, aQ.chainBasicOn],
        [0, aQ.chainBasicOff],
      ]));
    let aT = [
      [0, null],
      [1, aQ.pkStop],
      [2, aQ.pkCounter],
    ];
    (av(
      aS,
      aQ.pkAfk,
      al,
      am,
      "padPkAfk",
      aT.map(([aU, aV]) => [aU, aV || aQ.pkAfkGo]),
    ),
      av(
        aS,
        aQ.pkPath,
        al,
        am + 159,
        "padPkPath",
        aT.map(([aU, aV]) => [aU, aV || aQ.pkPathGo]),
      ),
      aq(aS, aQ.chain, al, am + 318, 330).classList.add("mtl-xuong"),
      i({
        kieu: "nho",
        chu: "Hướng dẫn PK",
        x: ak,
        y: 625,
        w: 135,
        khe: { x: 10, y: 30 },
        vao: aS,
        onBam: () => {
          (aa.an(), a7.emit("pk:guide", {}));
        },
      }).classList.add("mdk-huong-dan-pk"),
      i({
        kieu: "nho-vang",
        chu: "Mục tiêu PK",
        x: ak + 150,
        y: 625,
        w: 175,
        khe: { x: 10, y: 30 },
        vao: aS,
        onBam: () => {
          (aa.an(), a7.emit("pkmt:open", { tu: "cai-dat" }));
        },
      }).classList.add("mdk-muc-tieu-pk"),
      i({
        kieu: "nho",
        chu: aQ.chainSet,
        x: al,
        y: am + 378,
        w: 170,
        khe: { y: 30 },
        vao: aS,
        onBam: () => {
          (aa.an(), ap.openChain());
        },
      }).classList.add("mdk-chuoi"),
      ar(aS));
  }
  function aF(aP) {
    (D.slice(6).forEach((aQ, aR) => aj(aP, aQ.name, aQ.lines[0], ak, am + aR * an, { khe: ao })),
      i({
        kieu: "nho",
        chu: x,
        x: al,
        y: am,
        w: 130,
        khe: { x: 10, y: 30 },
        vao: aP,
        onBam: () => aL(),
      }).classList.add("mtl-mo-bug"),
      i({
        kieu: "nho",
        chu: v.char,
        x: al,
        y: am + 62,
        w: 230,
        khe: { x: 10, y: 30 },
        vao: aP,
        onBam: () => a9 && a9.leave("char"),
      }).classList.add("mtl-thoat-char"),
      i({
        kieu: "nho",
        chu: v.logout,
        x: al,
        y: am + 124,
        w: 170,
        khe: { x: 10, y: 30 },
        vao: aP,
        onBam: () => a9 && a9.leave("logout"),
      }).classList.add("mtl-thoat-logout"),
      i({
        kieu: "nho-vang",
        chu: "Cẩm nang",
        x: al,
        y: am + 186,
        w: 170,
        khe: { x: 10, y: 30 },
        vao: aP,
        onBam: () => {
          (aa.an(), a7.emit("cam-nang:open", {}));
        },
      }).classList.add("mtl-cam-nang"),
      ar(aP));
  }
  function aG() {
    aa && aa.mo && ae.forEach((aP) => aP());
  }
  (a7.on("settings:changed", aG), a7.on("pk:mode", aG), a7.on("congtac:change", aG));
  function aH() {
    let aP = {};
    (a7.emit("cai-dat:pad", aP),
      (ap = aP.api || null),
      (aa = e({
        tieuDe: y,
        x: 268,
        y: 75,
        w: 744,
        h: 610,
        tieuDeW: 385,
        onDong: () => a9.sound("ui.close"),
      })),
      aa.el.classList.add("mtl-cua-so"),
      h({ x: 278, y: 162, w: 724, h: 513, vao: aa.el }),
      (ab = f({
        ds: z,
        x: 279,
        y: 117,
        kieu: "ngang",
        buoc: 136,
        vao: aa.el,
        onChon: (aQ) => aI(aQ),
      })),
      [ay, az, aB, aE, aF].forEach((aQ, aR) => {
        let aS = o("div", "mtl-pane hidden");
        (aa.el.append(aS), ad.push(aS), ap || aR < 2 || aR > 3 ? aQ(aS) : ab.hien(aR, !1));
      }));
  }
  function aI(aP) {
    ((ac = aP),
      ab.datChon(aP),
      ad.forEach((aQ, aR) => aQ.classList.toggle("hidden", aR !== aP)),
      aC && aP === at.pk && aC.capNhat());
  }
  function aJ(aP) {
    aa || aH();
    let aQ = aa.mo;
    (aa.hien(), aI(aP), aG(), aQ || a9.sound("ui.open"));
  }
  function aK() {
    let aP = e({
      tieuDe: x,
      x: 419,
      y: 84,
      w: 527,
      h: 575,
      tieuDeW: 300,
      onDong: () => a9.sound("ui.close"),
    });
    (aP.el.classList.add("mtl-bug"),
      aP.them(p(o("i", "mtl-i mtl-i-nen-phan-hoi"), { x: 439, y: 124, w: 487, h: 430 })),
      I.forEach((b6, b7) => ai(aP.el, b6, "mtl-vang", 452, 135 + b7 * 27, 466)));
    let aQ = ai(aP.el, "", "mtl-cam", 452, 189, 330);
    (ai(aP.el, K[0], "mtl-nhan", 459, 268, 75), ai(aP.el, K[1], "mtl-nhan", 459, 302, 75));
    let aR = 0,
      aS = !1,
      aT = 0,
      aU = p(o("div", "mtl-loai mk-cham"), { x: 534, y: 266, w: 370, h: 30 });
    aU.dataset.vlTap = "1";
    let aV = ai(aU, "", "mtl-ngoc", 10, 2, 320);
    (aU.append(p(o("i", "mtl-i mtl-i-mui-chon"), { x: 344, y: 10.5, w: 20, h: 10 })),
      aU.addEventListener("click", () => {
        aS ||
          n({
            neo: aU,
            w: 370,
            chon: aR,
            ds: L.map((b6, b7) => ({
              chu: b6,
              onBam: () => {
                ((aR = b7), b3());
              },
            })),
          });
      }),
      aP.them(aU));
    let aW = l({ x: 534, y: 300, w: 370, h: 30, toiDa: U, khe: { y: 4 }, vao: aP.el });
    aW.el.classList.add("mtl-o-nhap");
    let aX = p(o("textarea", "mtl-noi-dung"), { x: 460, y: 339, w: 444, h: 193 });
    ((aX.maxLength = V), (aX.placeholder = N), aP.them(aX));
    let aY = a9.rec,
      aZ = i({
        kieu: "to",
        chu: r.start,
        x: 439,
        y: 574,
        w: 150,
        h: 65,
        khe: { x: 18 },
        vao: aP.el,
        onBam: () => aY && aY.toggle(),
      });
    aZ.classList.add("mtl-rec");
    let b0 = i({
      kieu: "nho",
      chu: r.save,
      x: 800,
      y: 181,
      w: 100,
      h: 40,
      vao: aP.el,
      onBam: () => aY && aY.download(),
    });
    b0.classList.add("mtl-tai-ve");
    let b1 = i({
      kieu: "vang",
      chu: O,
      x: 607.5,
      y: 574,
      w: 150,
      h: 65,
      khe: { x: 18 },
      vao: aP.el,
      onBam: () => {
        let b6 = Date.now(),
          b7 = aW.giaTri.trim(),
          b8 = aX.value.trim();
        aS ||
          b6 - aT < nn ||
          [...b7].length < S ||
          [...b8].length < S ||
          ((aT = b6), a9.sendBug(aR, b7, b8) && ((aS = !0), b3()));
      },
    });
    b1.classList.add("mtl-ok");
    let b2 = i({
      kieu: "to",
      chu: R,
      x: 776,
      y: 574,
      w: 150,
      h: 65,
      khe: { x: 18 },
      vao: aP.el,
      onBam: () => b4(),
    });
    b2.classList.add("mtl-huy");
    function b3() {
      ((aV.textContent = L[aR]), b1.datTat(aS), b2.datTat(aS));
    }
    function b4() {
      ((aR = 0), aW.datGiaTri(""), (aX.value = ""), (aS = !1), b3());
    }
    function b5(b6) {
      ag = b6;
      let b7 = b6.state === "rec",
        b8 = !!(aY && aY.supported);
      (aZ.datChu(b7 ? r.stop : r.start),
        aZ.datTat(!b8 || (b6.state !== "idle" && b6.state !== "done" && !b7)),
        b0.classList.toggle("hidden", b6.state !== "done"),
        (aQ.textContent = b8
          ? b7
            ? r.recording(b6.clock)
            : b6.state === "done"
              ? r.recorded(b6.clock)
              : ""
          : r.unsupported.split(".\x20")[0] + "."));
    }
    return (
      b3(),
      b5(ag),
      {
        w: aP,
        ve: b3,
        veRec: b5,
        reset: b4,
        mo: () => {
          (aP.mo || a9.sound("ui.open"), aP.hien());
        },
        unlock: () => {
          ((aS = !1), b3());
        },
      }
    );
  }
  function aL() {
    (aa && aa.mo && aa.an(), af || (af = aK()), af.mo());
  }
  function aM() {
    (af && af.w.mo && (af.w.an(), a9.sound("ui.close")),
      aa && aa.mo && (aa.an(), a9.sound("ui.close")));
  }
  let aN = {
      get el() {
        return aa ? aa.el : null;
      },
      get open() {
        return !!((aa && aa.mo) || (af && af.w.mo));
      },
      toggle: () => (aN.open ? aM() : aJ(0)),
      openTab(aP) {
        if (aP === "bug") {
          aL();
          return;
        }
        aJ(at[aP] !== void 0 ? at[aP] : 0);
      },
      close: aM,
      sync: aG,
      bugSent: () => af && af.reset(),
      bugUnlock: () => af && af.unlock(),
      recSync: (aP) => {
        ((ag = aP), af && af.veRec(aP));
      },
    },
    aO = { win: aN, opts: null };
  if ((a7.emit("settings:m", aO), (a9 = aO.opts), !a9))
    throw new Error("settings:m: hệ thống cài đặt không trả lời (index.js)");
}
export { dn as dung };
