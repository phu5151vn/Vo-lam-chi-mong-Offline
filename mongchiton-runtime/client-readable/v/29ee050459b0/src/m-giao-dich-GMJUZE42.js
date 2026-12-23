import { c, f as d } from "./chunk-6W54ZZM5.js";
import {
  A as e,
  D as g,
  E as h,
  G as i,
  K as j,
  L as l,
  N as m,
  r as n,
  s as o,
  w as p,
} from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { e as r, f as s, i as t } from "./chunk-XLJRVWY2.js";
import { a as u } from "./chunk-RASGG3N6.js";
import "./chunk-WKYB46DC.js";
import "./chunk-M7UMLH45.js";
import "./chunk-XMENDNK5.js";
import "./chunk-Q5AQQHQ5.js";
import "./chunk-Q6UOY3MJ.js";
import "./chunk-7ANFNOD6.js";
import "./chunk-4STKYQAT.js";
import "./chunk-FFIQRTQH.js";
import "./chunk-F5NKVFOB.js";
import "./chunk-Y4HCLIUF.js";
import "./chunk-OIG7TE4W.js";
import { a as v } from "./chunk-7VKXULTS.js";
import "./chunk-G4B32ENP.js";
import "./chunk-6FNWBOG3.js";
import { a as w } from "./chunk-2RNPHYRH.js";
import "./chunk-KBIIUWAQ.js";
import "./chunk-NYNBJRZB.js";
import "./chunk-VJNV44KA.js";
import "./chunk-ASOPM3FN.js";
import "./chunk-QMGGJAR7.js";
import { a as x } from "./chunk-NR7G7JTR.js";
import "./chunk-TALRHGFH.js";
import "./chunk-ZSJPWQZ5.js";
import "./chunk-4R5XLBLK.js";
import "./chunk-6XJ2E2W6.js";
import "./chunk-HROAJWRT.js";
import "./chunk-UHNAHVYH.js";
import "./chunk-KWP3NJEU.js";
import "./chunk-77CHULEZ.js";
import "./chunk-NOBUJN2N.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import "./chunk-QFW2SN56.js";
import "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import { x as y } from "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-5LYL4IQS.js";
import "./chunk-WOT6VMZA.js";
var we = "/art/program526/skin/ui.tse/ui.ico.money.copper.png",
  xe = "/art/program526/skin/ui.tse/ui.ico.money.silver.png",
  He = "Danh sách thú cưỡi",
  Pe = "Nhấn chọn",
  We = "Trống",
  Re = "Hãy chọn vật phẩm",
  Te = "Thông tin",
  Ce = 10,
  Xe = 228,
  O = null;
function q(z, A, B = 500, C = "var(--mk-font)") {
  return (
    O || ((O = n("span", "mgd-thuoc")), document.body.appendChild(O)),
    (O.style.fontSize = A + "px"),
    (O.style.fontWeight = String(B)),
    (O.style.fontFamily = C),
    (O.textContent = z),
    O.getBoundingClientRect().width
  );
}
function De(z, A, B, D, E) {
  if (((z.textContent = A), (z.style.fontSize = z.style.lineHeight = ""), q(A, E) <= B)) return;
  let F = A.match(/[^ ]* |[^ ]+/g) || [""],
    G = (M, P) => {
      let Q = [""];
      for (let S of F) {
        let Z = Q[Q.length - 1];
        Z && ((P && S.startsWith("(")) || q((Z + S).trimEnd(), M) > B)
          ? Q.push(S)
          : (Q[Q.length - 1] = Z + S);
      }
      return Q;
    },
    I = (L, M) => M.length * Math.floor(L * 1.15) <= D && M.every((P) => q(P.trimEnd(), L) <= B),
    J = E,
    K = null;
  for (; J >= Ce && !K; J--) K = [!0, !1].map((L) => G(J, L)).find((L) => I(J, L)) || null;
  ((J = K ? J + 1 : Ce),
    (K = K || G(J, !1)),
    (z.textContent = ""),
    K.forEach((L, M) => {
      (z.append(L), M < K.length - 1 && z.appendChild(document.createElement("br")));
    }),
    (z.style.fontSize = J + "px"),
    (z.style.lineHeight = Math.floor(J * 1.15) + "px"));
}
var qe = "Người chơi này muốn giao dịch với bạn, đồng ý không?",
  N = { name: "Tên", level: "Cấp", guild: "Bang", party: "Phái" };
function Ye(z) {
  let B = z.game && z.game.trade;
  if (!B || !B.panel || !B.prompt) return;
  z.addStyle("css/m/giao-dich.css");
  let { book: K, panel: M, prompt: P } = B,
    S = M.hooks,
    { bus: a0 } = z,
    a1 = () => z.game.items || null,
    a2 = null,
    a3 = { self: null, peer: null },
    a4 = null,
    a5 = null,
    a6 = (ay, az, aA) => o(n("div", "mk-abs " + ay, aA), az),
    a7 = () => z.ui.classList.contains("tr-picking"),
    a8 = () => (z.game.self && z.game.self.name) || "";
  function a9(ay, az) {
    let aA = ay === "self",
      aB = { rows: [], x0: az, mine: aA };
    (a2.them(a6("mgd-cot", { x: az, y: 73, w: 275, h: 506 })),
      (aB.ten = a6("mgd-vang mgd-ten", {
        x: az + 69,
        y: aA ? 96.5 : 83,
        w: aA ? 190 : 105,
        h: 27,
      })),
      a2.them(aB.ten),
      aA ||
        ((aB.cap = a6("mgd-vang", { x: az + 69, y: 109, w: 105, h: 27 })),
        (aB.capSo = n("span", "mgd-cap-so")),
        aB.cap.append(document.createTextNode(N.level + ":\x20"), aB.capSo),
        a2.them(aB.cap),
        i({
          kieu: "nho",
          chu: Te,
          x: az + 180,
          y: 90,
          w: 90,
          vao: a2.el,
          onBam: () => a0.emit("look:open", { id: K.peer.id }),
        })));
    for (let aC = 0; aC < r; aC++) {
      let aD = 152 + 50 * aC,
        aE = c({ x: az + 11, y: aD, co: 40, vao: a2.el }),
        aF = a6("mgd-dong-ten", { x: az + 61, y: aD + 6.5, w: 205, h: 27 }),
        aG = p(a6("mgd-dong", { x: az + 6, y: aD, w: 263, h: 40 }), 263, 40, { y: 10 });
      aG.dataset.vlTap = "1";
      let aH = { o: aE, ten: aF, hit: aG, item: null, mine: aB.mine };
      (aG.addEventListener("click", () => ac(aB, aH)),
        aG.addEventListener("contextmenu", (aI) => {
          (aI.preventDefault(), aH.item && ab(aH));
        }),
        a2.them(aF, aG),
        aB.rows.push(aH));
    }
    (a2.them(a6("mgd-thu-nhan", { x: az + 109.5, y: 408, w: 57, h: 27 }, "Thú cưỡi")),
      (aB.thuO = c({ x: az + 11, y: 442, co: 40, vao: a2.el })),
      (aB.thuTen = a6("mgd-thu-ten", { x: az + 61, y: 435, w: 74, h: 54 })),
      (aB.thuCap = a6("mgd-thu-cap", { x: az + 28, y: 467, w: 22, h: 15 })),
      (aB.thuHit = p(a6("mgd-thu-o", { x: az + 6, y: 437, w: 129, h: 50 }), 129, 50)),
      (aB.thuHit.dataset.vlTap = "1"),
      aB.thuHit.addEventListener("click", () => (aA ? ad() : ae())),
      a2.them(aB.thuTen, aB.thuCap, aB.thuHit));
    for (let [aI, [aJ, aK]] of [
      ["Đồng", "copper"],
      ["TPoint", "gold"],
    ].entries()) {
      let aL = aI === 0 ? 503.8 : 542.5;
      a2.them(a6("mgd-vang", { x: az + 11, y: aL, w: 60, h: 27 }, aJ));
      let aM = aI === 0 ? 502.3 : 541,
        aN = j({
          x: az + 76,
          y: aM,
          w: 189,
          h: 30,
          hinh: y(aK === "copper" ? we : xe),
          so: 0,
          vao: a2.el,
        });
      ((aB[aK] = aN),
        aA &&
          (aN.el.classList.add("mgd-o-tien"),
          (aN.el.dataset.vlTap = "1"),
          p(aN.el, 189, 30, { y: 9 }),
          aN.el.addEventListener("click", () => {
            K.self.locked || S.askMoney(aK);
          })));
    }
    return (
      (aB.mask = a6("mgd-mask hidden", { x: az, y: 147, w: 275, h: 432 })),
      a2.them(aB.mask),
      aB
    );
  }
  function aa() {
    ((a2 = e({
      tieuDe: t.title,
      x: 28,
      y: 34,
      w: 600,
      h: 662,
      tieuDeW: 327,
      ten: "mgd-giao-dich",
      onDong: () => M.close(),
    })),
      (a3.self = a9("self", 48)),
      (a3.peer = a9("peer", 333)),
      a2.them(
        a6("mgd-ke", { x: 48, y: 588.5, w: 560, h: 1 }),
        a6("mgd-vang mgd-giua", { x: 181, y: 599, w: 294, h: 27 }, t.tip),
      ),
      (a4 = i({
        kieu: "nho",
        chu: t.lock,
        x: 48,
        y: 636,
        w: 160,
        vao: a2.el,
        onBam: () => S.lock(),
      })),
      (a5 = i({
        kieu: "nho-vang",
        chu: t.trade,
        x: 248,
        y: 636,
        w: 160,
        vao: a2.el,
        onBam: () => {
          ((K.confirmSent = !0), M.renderButtons(), S.confirm());
        },
      })),
      i({
        kieu: "nho",
        chu: t.cancel,
        x: 448,
        y: 636,
        w: 160,
        vao: a2.el,
        onBam: () => M.close(),
      }));
  }
  function ab(ay) {
    let az = S.items(),
      aA = ay.item;
    aA &&
      az &&
      S.tooltip.show(
        aA.id,
        () => az.describe(aA, "bag", ay.mine ? void 0 : M.book.peer.name),
        0,
        0,
        { anchor: ay.o.el, compare: az.compareFor ? az.compareFor(aA) : null },
      );
  }
  function ac(ay, az) {
    if (!ay.mine) {
      az.item && ab(az);
      return;
    }
    if (az.item) {
      if (K.self.locked) return;
      (S.tooltip.hide(), S.removeItem(az.item.slot));
      return;
    }
    K.self.locked || (a7() ? S.setPicking(!1) : (a0.emit("item:bag-open"), S.setPicking(!0)));
  }
  function ad() {
    if (K.self.mount) {
      if (K.self.locked) return;
      S.removeMount(K.self.mount.id);
    } else K.self.locked || ar();
  }
  function ae() {
    K.other.mount && S.lookPeerMount();
  }
  function af(ay, az) {
    let aA = S.items(),
      aB = az && aA ? aA.def(az.id) : void 0;
    ((ay.item = az),
      ay.o.datDo(
        az
          ? {
              hinh: aB ? x(aB.icon) : "",
              so: az.count,
              pc: az.quality >= 2 ? az.quality : "",
              khoa: !!az.bind,
            }
          : {},
      ),
      (ay.ten.textContent = az ? (aB ? aB.name : "Vật phẩm " + az.id) : ""),
      (ay.ten.style.color = az ? w[az.quality] || w[1] : ""),
      ay.ten.classList.remove("is-goi-y"));
  }
  function ag(ay) {
    let az = a7();
    for (let aA of ay.rows)
      (!aA.item && ay.mine
        ? ((aA.ten.textContent = Re), aA.ten.classList.add("is-goi-y"), aA.o.datDo({ chon: az }))
        : aA.item || (aA.ten.textContent = ""),
        aA.hit.classList.toggle("is-chon-do", az && ay.mine));
  }
  function ah(ay, az) {
    let aA = !!az;
    (ay.thuO.datDo(
      aA ? { hinh: az.icon > 0 ? y("/res/data/ico_jpg/icon_" + az.icon + ".jpg") : "" } : {},
    ),
      (ay.thuTen.textContent = ""));
    let aB = n("span", "");
    (ay.thuTen.classList.toggle("is-goi-y", !aA),
      (ay.thuTen.style.color = aA ? s(az.quality) : ""),
      ay.thuTen.append(aB),
      De(aB, aA ? az.name : ay.mine ? Pe : We, 74, 54, aA ? 16 : 18),
      (ay.thuCap.textContent = aA ? String(az.grade) : ""));
  }
  let ai = "";
  ((M.renderItems = () => {
    if (!a2) return;
    for (let [az, aA] of [
      [a3.self, K.self.items],
      [a3.peer, K.other.items],
    ])
      (az.rows.forEach((aB, aC) => af(aB, aA[aC] || null)), ag(az));
    let ay = [...K.self.items, ...K.other.items]
      .map((aB) => aB.slot + ":" + aB.id + ":" + aB.count)
      .join(",");
    ay !== ai && ((ai = ay), S.tooltip.hide());
  }),
    (M.renderMoney = () => {
      a2 &&
        (a3.self.copper.datSo(K.self.copper),
        a3.self.gold.datSo(K.self.gold),
        a3.peer.copper.datSo(K.other.copper),
        a3.peer.gold.datSo(K.other.gold));
    }),
    (M.renderMounts = () => {
      a2 && (ah(a3.self, K.self.mount), ah(a3.peer, K.other.mount));
    }),
    (M.renderMountList = () => {
      ak && ak.mo && aq();
    }),
    (M.renderButtons = () => {
      if (!a2) return;
      let ay = K.self.locked;
      (a4.datTat(ay),
        a5.datTat(!K.canConfirm()),
        a3.self.mask.classList.toggle("hidden", !K.self.locked),
        a3.peer.mask.classList.toggle("hidden", !K.other.locked),
        a3.self.copper.el.classList.toggle("is-tat", ay),
        a3.self.gold.el.classList.toggle("is-tat", ay),
        ay && ak && ak.an(),
        ag(a3.self));
    }));
  let aj = M.render.bind(M);
  ((M.render = () => {
    let ay = K;
    ((a3.self.ten.textContent = a8()),
      (a3.peer.ten.textContent = ay.peer.name),
      (a3.peer.capSo.textContent = String(ay.peer.level)),
      aj());
  }),
    (M.open = () => {
      (a2 || aa(), (M.visible = !0), a2.hien());
    }),
    (M.close = () => {
      M.visible && ((M.visible = !1), a2.an(), ak && ak.an(), M.afterClose());
    }),
    new MutationObserver(() => a2 && ag(a3.self)).observe(z.ui, {
      attributes: !0,
      attributeFilter: ["class"],
    }));
  let ak = null,
    al = null,
    am = 0,
    an = null,
    ao = null;
  function ap() {
    ((ak = e({
      tieuDe: He,
      x: 693,
      y: 161,
      w: 330,
      h: 422,
      tieuDeW: 252,
      ten: "mgd-thu",
      hoaVan: !1,
      onDong: () => {},
    })),
      ak.them(a6("mgd-ds-nen", { x: 713, y: 210, w: 290, h: 303 })),
      (al = d({
        x: 723,
        y: 220,
        w: 269,
        h: 283,
        dongCao: 43,
        khe: 5,
        kieu: "tron",
        vao: ak.el,
        veDong: (ay, az, aA) => {
          aA.classList.add("mgd-dong-thu");
          let aB = n("span", ""),
            aC = n("span", "mgd-cap", N.level + "\x20" + ay.grade);
          (De(aB, ay.name, Xe - 6 - q(aC.textContent, 16, 600, "var(--mk-font-so)"), 43, 18),
            (aB.style.color = s(ay.quality)),
            (aC.style.color = s(ay.quality)),
            aA.append(aB, aC));
        },
        onChon: (ay, az) => {
          am = az;
        },
      })),
      (an = i({
        kieu: "nho",
        chu: "Xem tin",
        x: 713,
        y: 523,
        w: 128,
        vao: ak.el,
        onBam: () => {
          let ay = S.mounts()[am];
          ay && S.lookOwnMount(ay.id);
        },
      })),
      (ao = i({
        kieu: "nho",
        chu: "Đặt lên",
        x: 875,
        y: 523,
        w: 128,
        vao: ak.el,
        onBam: () => {
          let ay = S.mounts()[am];
          ay && (S.addMount(ay.id), ak.an());
        },
      })));
  }
  function aq() {
    let ay = S.mounts();
    (am >= ay.length && (am = 0),
      al.datDs(ay, !0),
      al.datChon(am),
      an.datTat(ay.length === 0),
      ao.datTat(ay.length === 0));
  }
  function ar() {
    (ak || ap(), (am = 0), ak.hien(), aq());
  }
  function as(ay) {
    let az = e({ ...ay, hoaVan: !1 });
    return (
      (az.el.dataset.stack = "modal"),
      (az.el.style.zIndex = "54"),
      az.el.insertBefore(n("div", "mk-che"), az.el.firstChild),
      az
    );
  }
  let at = null,
    au = { onOk: null, total: 0 };
  function av() {
    ((at = as({
      tieuDe: t.copperTitle,
      x: 462,
      y: 218,
      w: 450,
      h: 338,
      tieuDeW: 300,
      ten: "mgd-tien",
      onDong: () => aw(),
    })),
      at.them(a6("mgd-tien-nen", { x: 480, y: 255, w: 414, h: 198 })),
      (au.nhan = a6("mgd-chu mgd-chu-vang", { x: 482, y: 267, w: 410, h: 27 })),
      (au.co = a6("mgd-so-co", { x: 559, y: 298.5, w: 256, h: 30 })),
      (au.hinh = n("span", "mk-tien-hinh")),
      (au.soCo = n("span")),
      au.co.append(au.hinh, au.soCo),
      at.them(
        au.nhan,
        au.co,
        a6("mgd-chu mgd-chu-vang", { x: 482, y: 360, w: 410, h: 27 }, t.howMuch),
      ),
      (au.so = m({ x: 577, y: 392, w: 110, khe: 10, min: 0, max: 0, giaTri: 0, vao: at.el })),
      p(au.so.el.children[1], 110, 39, { x: 10, y: 40 }),
      i({
        kieu: "nho",
        chu: "MAX",
        x: 802,
        y: 392,
        w: 80,
        vao: at.el,
        onBam: () => au.so.datGiaTri(au.total),
      }),
      i({ kieu: "vang", chu: t.ok, x: 517.5, y: 471, w: 150, vao: at.el, onBam: () => ax() }),
      i({
        kieu: "to",
        chu: t.cancel,
        x: 707.5,
        y: 471,
        w: 150,
        vao: at.el,
        onBam: () => at.dong(),
      }));
  }
  function aw() {
    ((P.visible = !1), (au.onOk = null), at && at.an());
  }
  function ax() {
    if (!P.visible) return;
    let ay = au.so.giaTri,
      az = au.onOk;
    (aw(), az && az(ay));
  }
  ((P.show = (ay) => {
    (at || av(),
      at.tieuDe(ay.title),
      (au.nhan.textContent = String(ay.label)
        .replace(/[:：]\s*$/, "")
        .trim()),
      (au.total = Math.max(0, Math.floor(Number(ay.total) || 0))),
      (au.soCo.textContent = l(au.total)));
    let az = ay.title === t.goldTitle;
    ((au.hinh.style.backgroundImage = 'url("' + y(az ? xe : we) + "\x22)"),
      au.so.datMax(au.total),
      au.so.datGiaTri(0),
      (au.onOk = ay.onOk),
      (P.visible = !0),
      at.hien());
  }),
    (P.hide = () => aw()),
    (P.submit = () => ax()),
    (B.ask = (ay, az, aA) => {
      let aB = !1,
        aC = [],
        aD = () => aC.splice(0).forEach((aH) => aH.huy()),
        aE = (aH) => {
          aB || ((aB = !0), aD(), aA(aH));
        },
        aF = as({
          tieuDe: t.title,
          x: 363,
          y: 214,
          w: 473,
          h: 286,
          tieuDeW: 300,
          ten: "mgd-moi",
          onDong: () => aE(!1),
        });
      (aC.push(aF),
        g({ x: 383, y: 253, w: 435, h: 152, vao: aF.el }),
        aF.them(
          a6(
            "mgd-chu mgd-chu-moi",
            { x: 426, y: 302, w: 331, h: 54 },
            "Nhận yêu cầu giao dịch của\n[" + az + "]?",
          ),
        ),
        i({ kieu: "to", chu: Te, x: 422.5, y: 415, w: 150, vao: aF.el, onBam: () => aG() }),
        i({ kieu: "to", chu: "Hủy bỏ", x: 622.5, y: 415, w: 150, vao: aF.el, onBam: () => aE(!1) }),
        aF.hien());
      function aG() {
        if (aB) return;
        aF.an();
        let aH = as({
          tieuDe: t.title,
          x: 363,
          y: 214,
          w: 562,
          h: 286,
          tieuDeW: 300,
          ten: "mgd-moi",
          onDong: () => aE(!1),
        });
        (aC.push(aH),
          g({ x: 383, y: 253, w: 522, h: 152, vao: aH.el }),
          h({ x: 396, y: 266, w: 496, h: 74, kieu: "sang", vao: aH.el }),
          aH.them(a6("mgd-anh", { x: 416, y: 276, w: 54, h: 54 })));
        let aI = (aP, aQ, aR) => aH.them(a6("mgd-the-nhan", { x: aQ, y: aR, w: 46, h: 27 }, aP)),
          aJ = (aP, aQ, aR) => {
            let aS = a6("mgd-the-tri", { x: aP, y: aQ, w: aR, h: 27 });
            return (aH.them(aS), aS);
          };
        (aI(N.name, 500, 276), aI(N.level, 700, 276), aI(N.guild, 500, 303), aI(N.party, 700, 303));
        let aK = aJ(546, 276, 148),
          aL = aJ(746, 276, 146),
          aM = aJ(546, 303, 148),
          aN = aJ(746, 303, 146);
        aK.textContent = ":\x20" + az;
        for (let aP of [aL, aM, aN]) aP.textContent = ":\x20";
        let aO = n("span", "mgd-cap-so");
        (aL.append(aO),
          aH.them(a6("mgd-chu mgd-chu-slab", { x: 444, y: 360, w: 392, h: 25 }, qe)),
          i({
            kieu: "vang",
            chu: "Xác nhận",
            x: 470,
            y: 415,
            w: 150,
            vao: aH.el,
            onBam: () => aE(!0),
          }),
          i({ kieu: "to", chu: "Hủy bỏ", x: 660, y: 415, w: 150, vao: aH.el, onBam: () => aE(!1) }),
          aH.hien(),
          z.game.look &&
            z.game.look.fetch &&
            z.game.look.fetch(ay, (aQ) => {
              aB ||
                ((aO.textContent = String(aQ.level)),
                (aM.textContent = ":\x20" + (aQ.guild || "")),
                (aN.textContent = ":\x20" + (v[u[aQ.party]] || "")));
            }));
      }
      return {
        close: () => {
          ((aB = !0), aD());
        },
      };
    }));
}
export { Ye as dung };
