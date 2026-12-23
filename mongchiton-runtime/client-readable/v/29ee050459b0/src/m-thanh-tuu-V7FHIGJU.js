import { a as e, b as g, c as h, d as i, e as j, f as k } from "./chunk-GA4TJT5L.js";
import { c as l } from "./chunk-JXYCFMD2.js";
import "./chunk-6W54ZZM5.js";
import {
  $ as m,
  A as n,
  C as p,
  D as r,
  E as s,
  G as t,
  I as u,
  M as v,
  W as w,
  Z as y,
  _ as z,
  aa as A,
  ba as C,
  ca as D,
  n as G,
  o as I,
  r as K,
  s as M,
  v as O,
} from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import {
  a as R,
  b as S,
  c as T,
  d as V,
  e as W,
  f as X,
  g as Y,
  h as Z,
  i as a0,
  j as a1,
} from "./chunk-WHOX6CKM.js";
import { b as a2, e as a3 } from "./chunk-H6TBNS6R.js";
import "./chunk-ZV2QBOJD.js";
import { a as a4 } from "./chunk-4STKYQAT.js";
import "./chunk-FFIQRTQH.js";
import "./chunk-XJZTMF5B.js";
import "./chunk-VUCO5WI4.js";
import "./chunk-G4B32ENP.js";
import "./chunk-ZSJPWQZ5.js";
import "./chunk-PZ2RIQ5K.js";
import { e as a5 } from "./chunk-SQGTAHHV.js";
import "./chunk-KWP3NJEU.js";
import { m as a6 } from "./chunk-PI46AC43.js";
import "./chunk-77CHULEZ.js";
import "./chunk-NOBUJN2N.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import "./chunk-OHRQIGPL.js";
import "./chunk-R5MHLD4X.js";
import "./chunk-QFW2SN56.js";
import "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-5LYL4IQS.js";
import "./chunk-WOT6VMZA.js";
var b = (a7) =>
    String(a7 || "")
      .trim()
      .replace(/[:：]\s*$/, "")
      .trim(),
  Wt = [3, 6, 9, 12],
  Tn = [S["3项"], S["6项"], S["9项"], S["12项"]],
  Ft = 1,
  Ut = 2,
  Vt = 3,
  vn = ["Thiếu Lâm", "Toàn Chân", "Cổ Mộ", "Đào Hoa", "Bạch Đà", "Minh Giáo"],
  Yt = 48;
function Nn(a7) {
  let { bus: a8 } = a7;
  a7.addStyle(e);
  let a9 = () => a1.store,
    aa = new Set(),
    ab = !1,
    ac = (aQ) => {
      let aR = a7.game ? a7.game.items : null;
      if (!aR || typeof aR.def != "function") return "";
      let aS = aR.def(aQ);
      return aS
        ? aS.icon > 0
          ? "" + a5 + aS.icon + ".jpg"
          : ""
        : (aa.add(aQ),
          aR.askDefs([aQ]),
          ab ||
            ((ab = !0),
            aR.onChange((aT) => {
              aT !== "defs" ||
                ![...aa].some((aU) => aR.def(aU)) ||
                (aa.clear(), ap(), aJ && aJ.w.mo && aJ.def && aN());
            })),
          "");
    },
    ad = (aQ) => a8.emit("notice", { type: 1, text: aQ }),
    ae = null,
    af = { kind: 0, page: 1, pages: 1, size: Wt[0], filter: Ft, picked: 0, the: 1 },
    ag = null;
  function ah() {
    ae = y({
      tieuDe: W.title,
      ten: "mtt mtt-tt mtt-kd",
      chon: 1,
      onDong: ar,
      the: [b(W.reward), ...R.map((bh, bi) => (X[bi] || bh.name).trim())],
      onChon: (bh) => ai(bh),
    });
    let aQ = ae.than,
      aR = m("mk-kd-cot mk-kd-gian mtt-kd-dh hidden", "", aQ),
      aS = m("mk-kd-hang mk-kd-bang mtt-kd-dh-dau", "", aR);
    m("mk-kd-nhan", b(W.current), aS);
    let aT = m("mk-kd-cam mk-kd-mot mk-kd-gian mtt-kd-hien-tai", "", aS),
      aU = A({ chu: W.hide, vao: aS, onBam: () => a9().useTitle(0) }),
      aV = m("mk-kd-hang mk-kd-giua", "", aR),
      aW = m("mk-kd-nhan", b(W.owned), aV),
      aX = A({
        chu: W.use,
        kieu: "vang",
        tat: !0,
        vao: aV,
        onBam: () => af.picked > 0 && a9().useTitle(af.picked),
      }),
      aY = z({ vao: aR, ten: "mtt-kd-dh-ds" }),
      aZ = m("mk-kd-cot mk-kd-gian mtt-kd-nhom", "", aQ),
      b0 = m("mk-kd-hang mtt-kd-dai", "", aZ),
      b1 = (bh) => {
        let bi = m("mk-kd-bang mk-kd-cot mtt-kd-o", "", b0);
        return (m("mk-kd-nhan", b(bh), bi), m("mk-kd-so", "0", bi));
      },
      b2 = b1(W.titleCount),
      b3 = b1(W.pointTotal),
      b4 = (bh, bi) => {
        let bj = m("mk-kd-bang mk-kd-cot mtt-kd-o mtt-kd-o-thanh", "", b0);
        m("mk-kd-nhan", b(bh), bj);
        let bk = m("mk-kd-hang", "", bj),
          bl = m("mk-kd-so", "0/0", bk),
          bm = C({ vao: bk });
        return (
          m("mk-kd-xanh", bi, bj),
          (bn, bo) => {
            ((bl.textContent = Math.round(bn) + "/" + Math.round(bo)),
              bm.datGiaTri(bo > 0 ? Math.min(bn, bo) : 1, bo > 0 ? bo : 1));
          }
        );
      },
      b5 = b4(W.hpGiven, W.hpRule),
      b6 = b4(W.goldGiven, W.goldRule),
      b7 = z({ vao: aZ, ten: "mtt-kd-ds" }),
      b8 = m("mk-kd-hang mk-kd-giua mtt-kd-day", "", aZ),
      b9 = m("mk-kd-hang", "", b8),
      ba = D({
        vao: b9,
        rong: 84,
        nhan: W.show,
        giaTri: af.filter,
        ds: [
          { chu: W.all, giaTri: Ft },
          { chu: W.reached, giaTri: Ut },
          { chu: W.notReached, giaTri: Vt },
        ],
        onChon: (bh) => {
          ((af.filter = bh), ap());
        },
      }),
      bb = D({
        vao: b9,
        rong: 56,
        nhan: W.perPage,
        giaTri: af.size,
        ds: Wt.map((bh, bi) => ({ chu: Tn[bi], giaTri: bh })),
        onChon: (bh) => {
          ((af.size = bh), ap());
        },
      }),
      bc = m("mk-kd-hang", "", b8);
    A({
      chu: W.refresh,
      vao: bc,
      onBam: () => {
        (a9().askInfo(!0), ap(), as && as.target && a9().compare(as.target.id));
      },
    });
    let bd = (bh, bi, bj) => {
        let bk = O(K("button", "mk-kd-mui " + bh));
        return (
          (bk.type = "button"),
          bk.setAttribute("aria-label", bi),
          bk.addEventListener("click", bj),
          bc.append(bk),
          bk
        );
      },
      be = bd("is-trai", W.prev, () => aj(af.page - 1)),
      bf = m("mk-kd-so mtt-kd-so-trang", "1/1", bc),
      bg = bd("is-phai", W.next, () => aj(af.page + 1));
    (A({
      chu: W.compare,
      kieu: "vang",
      vao: bc,
      onBam: () => (as && !as.el.classList.contains("hidden") ? av() : au()),
    }),
      (ag = {
        pDh: aR,
        pDs: aZ,
        hienTai: aT,
        nhanDaNhan: aW,
        dsDh: aY,
        nutDung: aX,
        nutAn: aU,
        soDh: b2,
        soDiem: b3,
        thanhSl: b5,
        thanhVang: b6,
        ds: b7,
        trang: {
          truoc: be,
          sau: bg,
          datSo: (bh, bi) => {
            bf.textContent = bh + "/" + bi;
          },
        },
        coTrang: bb,
        loc: ba,
      }));
  }
  function ai(aQ) {
    if (
      ((af.the = aQ),
      ag.pDh.classList.toggle("hidden", aQ !== 0),
      ag.pDs.classList.toggle("hidden", aQ === 0),
      aQ === 0)
    ) {
      (av(), am());
      return;
    }
    ((af.kind = R[aQ - 1].id), (af.page = 1), a9().askInfo(!0), ap());
  }
  function aj(aQ) {
    ((af.page = aQ), ap());
  }
  function ak() {
    let aQ = a9(),
      aR = aQ.byKind[af.kind] || [];
    return af.filter === Ut
      ? aR.filter((aS) => aQ.done.has(aS.id))
      : af.filter === Vt
        ? aR.filter((aS) => !aQ.done.has(aS.id))
        : aR;
  }
  function al(aQ = ak()) {
    let aR = Math.max(1, Math.ceil(aQ.length / af.size)),
      aS = Math.max(1, Math.min(af.page, aR));
    return aQ.slice((aS - 1) * af.size, aS * af.size);
  }
  function am() {
    if (!ae || !ae.mo) return;
    let aQ = a9(),
      aR = aQ.achieves.get(aQ.title);
    ((ag.hienTai.textContent = aQ.curTitleText()), ag.nutAn.datTat(!aR));
    let aS = aQ.ownedAchieveTitles();
    (aS.some((aT) => aT.id === af.picked) || (af.picked = 0),
      ag.nutDung.datTat(!(af.picked > 0)),
      (ag.nhanDaNhan.textContent = b(W.owned) + "\x20(" + aS.length + ")"),
      ag.dsDh.noi.replaceChildren(
        ...aS.map((aT) => {
          let aU = m(
            "mk-kd-bang mk-kd-hang mtt-kd-dh-dong" +
              (aT.id === af.picked ? " is-chon" : "") +
              (aT.id === aQ.title ? " is-dung" : ""),
            "",
          );
          return (
            (aU.dataset.vlTap = "1"),
            (aU.dataset.id = String(aT.id)),
            m("mk-kd-xanh mk-kd-mot mk-kd-gian", aT.title, aU),
            m("mk-kd-nhan mk-kd-mot", aT.name, aU),
            aU.addEventListener("click", () => {
              ((af.picked = aT.id), am());
            }),
            aU
          );
        }),
      ),
      ag.dsDh.capNhat(!0),
      (ag.soDh.textContent = String(Math.min(99999, aS.length)).padStart(5, "0")),
      (ag.soDiem.textContent = String(Math.max(0, Math.min(99999, Math.floor(aQ.points)))).padStart(
        5,
        "0",
      )),
      ag.thanhSl(aQ.points, aQ.maxPoints),
      ag.thanhVang(aQ.points, aQ.maxPoints));
  }
  function ao(aQ, aR, aS, aT) {
    let aU = m("mk-kd-bang mk-kd-hang mtt-kd-dong" + (aR ? "" : " is-xam"), "");
    aU.dataset.id = String(aQ.id);
    let aV = m("mk-o mtt-kd-ico", "", aU),
      aW = K("img", "mtt-kd-ico-hinh");
    ((aW.alt = ""),
      (aW.draggable = !1),
      (aW.src = a3(aQ.ico)),
      aR || (aW.style.filter = "grayscale(1)"),
      aV.append(aW),
      aR && m("mtt-i mtt-i-dat mtt-kd-dat", "", aV));
    let aX = m("mk-kd-cot mk-kd-gian mtt-kd-cot", "", aU);
    (m("mk-kd-ten mk-kd-mot" + (aR ? "" : " mtt-kd-xam"), aQ.name, aX),
      m("mk-kd-mot mtt-kd-dong2", "", aX).append(
        K("span", "mk-kd-nhan", b(W.reward) + ":\x20"),
        K("span", aR ? "mk-kd-xanh" : "mtt-kd-xam", aQ.title || ""),
        K("span", "mk-kd-nhan", " · " + b(W.goal) + ":\x20"),
        K("span", aR ? "" : "mtt-kd-xam", aQ.desc || ""),
      ));
    let aY = m("mk-kd-hang mtt-kd-tien", "", aX);
    if (
      (C({ vao: aY, giaTri: Math.min(aS, aQ.count), toiDa: aQ.count || 1 }),
      m("mk-kd-so", Math.min(aS, aQ.count) + "/" + aQ.count, aY),
      aQ.goodId > 0)
    ) {
      let b0 = m("mk-o mtt-kd-thuong", "", aU),
        b1 = m("mk-o-hinh", "", b0),
        b2 = ac(aQ.goodId);
      (b2 && (b1.style.backgroundImage = 'url("' + b2 + "\x22)"),
        a6(b0, () => ({ id: aQ.goodId, count: 1 })));
    }
    let aZ = m("mk-kd-cot mtt-kd-chu-thuong", "", aU);
    return (
      aQ.point > 0 &&
        (m("mk-kd-nhan", "Tpoint khóa: " + aQ.point, aZ),
        m("mk-kd-nhan", "Sinh lực: " + aQ.point, aZ)),
      aT && A({ chu: W.claim, vao: aU, onBam: aT }),
      aU
    );
  }
  function ap() {
    if (!ae || !ae.mo || af.the === 0) return;
    let aQ = a9(),
      aR = ak();
    ((af.pages = Math.max(1, Math.ceil(aR.length / af.size))),
      (af.page = Math.max(1, Math.min(af.page, af.pages))),
      ag.trang.datSo(af.page, af.pages),
      (ag.trang.truoc.disabled = af.page <= 1),
      (ag.trang.sau.disabled = af.page >= af.pages));
    let aS = al(aR);
    (ag.ds.noi.replaceChildren(
      ...aS.map((aT) => {
        let aU = aQ.done.has(aT.id);
        return ao(
          aT,
          aU,
          aQ.progressOf(aT),
          aU && aQ.done.get(aT.id) ? () => aQ.claim(aT.id) : void 0,
        );
      }),
    ),
      ag.ds.capNhat(),
      aw());
  }
  function aq() {
    if (!a9()) return;
    ae || ah();
    let aQ = ae.mo;
    (ae.hien(),
      aQ || (a9().askCatalog(), a9().askInfo(!0), (af.picked = 0), ae.the.datChon(1), ai(1)),
      am(),
      ap());
  }
  function ar() {
    (av(), ay && (ay.w.an(), ay.reset()));
  }
  let as = null;
  function au() {
    if (ae) {
      if (!as) {
        let aQ = m("mk-kd-bang mk-kd-cot mtt-kd-ss", "", ae.than),
          aR = m("mk-kd-hang", "", aQ);
        m("mk-kd-nhan", b(Y.target), aR);
        let aS = m("mk-kd-cam mk-kd-mot mk-kd-gian", "", aR);
        A({ chu: Y.change, vao: aR, onBam: () => az() });
        let aT = z({ vao: aQ, ten: "mtt-kd-ss-ds" }),
          aU = m("mk-kd-hang mk-kd-giua", "", aQ);
        m("mk-kd-nhan", b(Y.points), aU);
        let aV = m("mk-kd-so", "0", aU),
          aW = m("mk-kd-hang mk-kd-giua", "", aQ);
        m("mk-kd-nhan", b(Y.titles), aW);
        let aX = m("mk-kd-so", "0", aW);
        as = { el: aQ, target: null, ten: aS, ds: aT, diem: aV, dh: aX };
      }
      (as.el.classList.remove("hidden"), aw());
    }
  }
  function av() {
    as && (as.el.classList.add("hidden"), (as.target = null));
  }
  function aw() {
    if (!as || as.el.classList.contains("hidden")) return;
    let aQ = a9(),
      aR = as.target;
    ((as.ten.textContent = aR ? aR.name : ""),
      (as.diem.textContent = String(aR ? aR.points : 0)),
      (as.dh.textContent = String(aR ? a0(aQ.achieves, aR.done) : 0)));
    let aS = aR ? al() : [];
    (as.ds.noi.replaceChildren(...aS.map((aT) => ax(Z(aT, aR)))), as.ds.capNhat());
  }
  function ax(aQ) {
    let { def: aR, done: aS } = aQ,
      aT = m("mk-kd-bang mk-kd-hang mtt-kd-ss-dong", "");
    aT.dataset.id = String(aR.id);
    let aU = m("mk-o mtt-kd-ico", "", aT),
      aV = K("img", "mtt-kd-ico-hinh");
    ((aV.alt = ""),
      (aV.draggable = !1),
      (aV.src = a3(aR.ico)),
      aS || (aV.style.filter = "grayscale(1)"),
      aU.append(aV),
      aS && m("mtt-i mtt-i-dat mtt-kd-dat", "", aU));
    let aW = m("mk-kd-cot mk-kd-gian mtt-kd-cot", "", aT),
      aX = m("mk-kd-hang", "", aW);
    return (
      m("mk-kd-ten mk-kd-mot mk-kd-gian", aR.name, aX),
      m("mk-kd-so", aQ.now + "/" + aQ.max, aX),
      m(
        "mk-kd-nhan mk-kd-mot",
        [Y.rowPoint, Y.rowGold, Y.rowHp].map((aY) => b(aY) + "\x20" + aR.point).join(" · "),
        aW,
      ),
      aT
    );
  }
  let ay = null;
  function az() {
    if (!ay) {
      let aQ = n({
          tieuDe: Y.search,
          x: 380,
          y: 94,
          w: 510,
          h: 548,
          tieuDeW: 288,
          ten: "mtt mtt-tim",
          onDong: () => ay.reset(),
        }),
        aR = aQ.el;
      (g(aR, "tim-nen", 400, 144, 470, 418), h(aR, b(Y.name), "mtt-nhan-vang", 425, 160.5, 96, 27));
      let aS = v({ x: 533, y: 159, w: 209, h: 30, toiDa: 12, vao: aR, onXong: () => aA() });
      (t({ chu: "Tìm", kieu: "nho", x: 750, y: 154, w: 96, h: 40, vao: aR, onBam: () => aA() }),
        h(aR, Y.colName, "mtt-ngoc mtt-giua", 420, 228.5, 180, 27),
        h(aR, Y.colLevel, "mtt-ngoc mtt-giua", 620, 228.5, 80, 27),
        h(aR, Y.colParty, "mtt-ngoc mtt-giua", 710, 228.5, 150, 27));
      let aT = l({ x: 410, y: 262, w: 450, h: 235, khongThanh: !0, vao: aR });
      i(aR, "mtt-ke", 410, 506.5, 450, 1);
      let aU = j({
          x: 562.5,
          y: 517,
          kieu: "tim",
          vao: aR,
          onTruoc: () => aB(-1),
          onSau: () => aB(1),
        }),
        aV = t({
          chu: Y.look,
          kieu: "nho",
          x: 400,
          y: 582,
          w: 148,
          h: 40,
          khe: { x: 10 },
          vao: aR,
          onBam: () => {
            let aX = ay.rows[ay.chon];
            aX && a8.emit("look:open", { id: aX.id });
          },
        }),
        aW = t({
          chu: Y.start,
          kieu: "nho-vang",
          x: 558,
          y: 582,
          w: 149,
          h: 40,
          khe: { x: 10 },
          vao: aR,
          onBam: () => {
            let aX = ay.rows[ay.chon];
            aX && aD(aX.id);
          },
        });
      (t({
        chu: Y.cancel,
        kieu: "nho",
        x: 717,
        y: 582,
        w: 149,
        h: 40,
        khe: { x: 10 },
        vao: aR,
        onBam: () => aQ.dong(),
      }),
        (ay = {
          w: aQ,
          o: aS,
          ds: aT,
          trang: aU,
          xem: aV,
          so: aW,
          rows: [],
          chon: -1,
          page: 1,
          name: "",
          reset() {
            (ay.datDs(0, []), (ay.o.input.value = ""), (ay.name = ""), (ay.page = 1));
          },
          datDs(aX, aY) {
            ((ay.rows = aY),
              (ay.ds.noi.textContent = ""),
              aY.forEach((aZ, b0) => {
                let b1 = M(K("button", "mtt-tim-dong"), { x: 0, y: b0 * Yt });
                ((b1.type = "button"),
                  h(b1, aZ.name, "mtt-giua mtt-cat", 0, 8, 200, 27),
                  h(b1, String(aZ.level), "mtt-so mtt-giua", 200, 10.5, 100, 22),
                  h(b1, vn[aZ.party - 1] || "", "mtt-giua", 300, 8, 150, 27),
                  b1.addEventListener("click", () => ay.datChon(b0)),
                  ay.ds.noi.append(b1));
              }),
              (ay.ds.noi.style.height = Math.max(0, aY.length * Yt - 5) + "px"),
              ay.ds.capNhat(),
              ay.xem.datTat(aY.length === 0),
              ay.so.datTat(aY.length === 0),
              ay.datChon(aY.length > 0 ? 0 : -1),
              ay.trang.datSo(Math.max(1, aX)));
          },
          datChon(aX) {
            ((ay.chon = aX),
              [...ay.ds.noi.children].forEach((aY, aZ) => {
                (aY.classList.toggle("is-chon", aZ === aX),
                  aY.classList.toggle("mtt-i-tim-chon", aZ === aX),
                  aY.classList.toggle("mtt-i-tim-dong", aZ !== aX));
              }));
          },
        }),
        ay.reset());
    }
    ay.w.hien();
  }
  function aA() {
    let aQ = ay.o.input.value.trim();
    if (aQ === "") {
      w({ tieuDe: Y.search, chu: Y.askName, dongY: Y.ok, huy: null });
      return;
    }
    ((ay.name = aQ), (ay.page = 1), a9().search(ay.page, ay.name));
  }
  function aB(aQ) {
    ((ay.page = aQ < 0 && ay.page <= 1 ? 1 : ay.page + aQ), a9().search(ay.page, ay.name));
  }
  function aC(aQ) {
    if (
      !(!ay || !ay.w.mo || !aQ) &&
      ((ay.page = aQ.page), !(aQ.page === 1 && aQ.rows.length === 0))
    ) {
      if (aQ.rows.length === 0) {
        ay.page = Math.max(1, aQ.page - 1);
        return;
      }
      ay.datDs(ay.page, aQ.rows);
    }
  }
  function aD(aQ) {
    let aR = a9();
    return !aR || !(aQ > 0) || aQ === aR.selfId ? !1 : (aq(), aR.compare(aQ), !0);
  }
  let aE = null;
  function aF() {
    let aQ = n({ tieuDe: T.title, x: 161, y: 26, w: 939, h: 679, tieuDeW: 385, ten: "mtt mtt-dh" }),
      aR = aQ.el;
    r({ x: 181, y: 106, w: 899, h: 579, vao: aR });
    let aS = p({
      ds: [T.tabNormal, T.tabEvent],
      x: 225,
      y: 56,
      buoc: 161,
      vao: aR,
      onChon: (aZ) => {
        (aZ === 1 && (ad(T.noEvent), aS.datChon(0)), a9().askTitles(!0), aG());
      },
    });
    (aS.nodes.forEach((aZ) => (aZ.style.width = "160px")), i(aR, "mtt-sub", 191, 116, 559, 474));
    let aT = l({ x: 203, y: 124, w: 537, h: 456, thanh: { x: 512, y: 2, w: 25, h: 454 }, vao: aR });
    (s({ x: 760, y: 116, w: 310, h: 474, kieu: "toi", vao: aR }),
      g(aR, "dh-nen", 761, 127, 308, 429),
      g(aR, "dh-buc", 788, 475, 253.4, 99.2));
    let aU = M(K("img", "mtt-dh-hinh hidden"), { x: 915, y: 135 });
    ((aU.alt = ""), (aU.draggable = !1), aR.append(aU));
    let aV = M(K("div", "mtt-pane"), { x: 0, y: 0 });
    aR.append(aV);
    let aW = M(K("div", "mtt-pane"), { x: 760, y: 116 }),
      aX = new a4({ centerX: 155, middleY: 280, className: "ach-title-figure" });
    (aW.append(aX.node), aR.append(aW));
    let aY = t({
      chu: T.hideAll,
      kieu: "to",
      x: 796,
      y: 605,
      w: 239,
      h: 65,
      vao: aR,
      onBam: () => a9().toggleAllTitles(!a9().showAll),
    });
    (h(aR, T.note, "mtt-xuong", 201, 610, 560, 54),
      (aE = { w: aQ, ds: aT, anh: aU, chiSo: aV, figure: aX, nutHien: aY, picked: 0 }),
      a8.on("entity:look", (aZ) => {
        aZ && a7.game && a7.game.self && aZ.id === a7.game.self.id && aG();
      }),
      a8.on("self:info", () => aX.clear()));
  }
  function aG() {
    if (!aE || !aE.w.mo) return;
    let aQ = a7.game ? a7.game.self : null,
      aR = a7.scene ? a7.scene.main : null;
    aQ && aE.figure.set("mid" + aQ.body, aR && aR.look ? aR.look : [], !0, aR ? aR.cikeBody : 0);
  }
  function aH() {
    if (!aE || !aE.w.mo) return;
    let aQ = a9();
    (aE.nutHien.datChu(aQ.showAll ? T.hideAll : T.showAll),
      aQ.titles.has(aE.picked) || (aE.picked = aQ.titleList.length > 0 ? aQ.titleList[0].id : 0),
      (aE.ds.noi.textContent = ""),
      aQ.titleList.forEach((aS, aT) => {
        let aU = aQ.owned.get(aS.id),
          aV = !!aU && aU.owned,
          aW = (aT % 2) * 256,
          aX = Math.floor(aT / 2) * 70,
          aY = M(K("div", "mtt-dh-dong mtt-the-dong" + (aV ? "" : " is-xam")), { x: aW, y: aX });
        ((aY.dataset.id = String(aS.id)),
          (aY.dataset.vlTap = "1"),
          aS.id === aE.picked && g(aY, "dh-chon", 0, 0, 246, 60));
        let aZ = h(aY, aS.name, (aV ? "" : "mtt-xam") + " mtt-cat", 15, 16.5, aV ? 180 : 90, 27);
        (aV && aU.days > 0 && (aZ.textContent = aS.name + "(" + aU.days + T.day + ")"),
          aV
            ? u({ x: 206, y: 14, bat: aU.show, vao: aY, onDoi: (b0) => aQ.toggleTitle(aS.id, b0) })
            : g(aY, "khoa", 108, 15, 30, 30),
          aY.addEventListener("click", (b0) => {
            (b0.target instanceof Element && b0.target.closest(".mk-tick, button")) ||
              ((aE.picked = aS.id), aH());
          }),
          aE.ds.noi.append(aY));
      }),
      (aE.ds.noi.style.height = Math.max(0, Math.ceil(aQ.titleList.length / 2) * 70 - 10) + "px"),
      aE.ds.capNhat(!0));
    let aR = aQ.titles.get(aE.picked);
    if ((aE.anh.classList.toggle("hidden", !aR), (aE.chiSo.textContent = ""), aR)) {
      ((aE.anh.alt = aR.name), (aE.anh.src = a2(aR.id)));
      let aS = V(aR);
      (aR.valid > 0 && aS.push("Hạn dùng: " + Math.round(aR.valid / 1440) + "\x20" + T.day),
        aS.forEach((aT, aU) => h(aE.chiSo, aT, "mtt-ngoc", 780, 200 + aU * 27, 270, 27)));
    }
  }
  function aI() {
    if (!a9()) return;
    aE || aF();
    let aQ = aE.w.mo;
    (aE.w.hien(), aQ || (a9().askCatalog(), a9().askTitles(!0)), aH(), aG());
  }
  let aJ = null,
    aK = 0.8,
    aL = { x: 640, y: 361.5, nuaW: 320, nuaH: 178.5 };
  function aM(aQ = G()) {
    if (!aJ) return;
    let aR = Math.min((640 + aQ.ex - 4) / aL.nuaW, (360 + aQ.ey - 4) / aL.nuaH);
    aJ.goc.style.scale = String(Math.max(1, Math.min(aK * aQ.u, aR)));
  }
  function aN() {
    let aQ = aJ.def;
    ((aJ.noi.textContent = ""),
      k(aJ.noi, 355, 252, {
        def: aQ,
        xong: !0,
        tienDo: aQ.count,
        chu: W,
        itemIcon: ac,
        ghiO: aO(aQ.id),
      }));
  }
  function aO(aQ) {
    let aR = a9();
    return aR ? (aR.done.get(aQ) ? "giữ lại" : aR.mailed.has(aQ) ? "vào thư" : "") : "";
  }
  function aP(aQ) {
    if (!aJ) {
      let aR = n({
        tieuDe: S["达成新成就"],
        x: 335,
        y: 208,
        w: 610,
        h: 332,
        tieuDeW: 327,
        ten: "mtt mtt-hop-dat",
        hoaVan: !1,
      });
      aR.el.prepend(K("div", "mtt-toi"));
      let aS = K("div", "mtt-hop-goc");
      (aS.append(aR.cs), aR.el.append(aS));
      let aT = M(K("div", "mtt-pane"), { x: 0, y: 0 });
      aS.append(aT);
      let aU = t({
        chu: "Dùng danh hiệu",
        kieu: "nho-vang",
        x: 560.5,
        y: 480,
        w: 149,
        h: 40,
        vao: aS,
        onBam: () => {
          (aU.datTat(!0), a9().useTitle(aJ.id), aR.dong());
        },
      });
      ((aJ = { w: aR, goc: aS, noi: aT, dung: aU, id: 0, def: null }), I(aM));
    }
    ((aJ.id = aQ.id), (aJ.def = aQ), aN(), aM(), aJ.dung.datTat(!1), aJ.w.hien());
  }
  (a8.on("achieve:open", () => aq()),
    a8.on("title:open", () => aI()),
    a8.on("achieve:compare", (aQ) => {
      aQ && aD(Number(aQ.id)) && (aQ.handled = !0);
    }),
    a8.on("achieve:data", (aQ) => {
      switch (aQ && aQ.what) {
        case "catalog":
          (am(), ap(), aH());
          break;
        case "info":
          (am(), ap());
          break;
        case "head":
          am();
          break;
        case "titles":
          aH();
          break;
        case "search":
          aC(aQ.data);
          break;
        case "compare":
          ae && ae.mo && (au(), (as.target = aQ.data), aw());
          break;
        case "toast":
          aP(aQ.data);
          break;
        case "reset":
          for (let aR of [ae, aE && aE.w, ay && ay.w, aJ && aJ.w]) aR && aR.an();
          av();
          break;
        default:
      }
    }));
}
export { Nn as dung };
