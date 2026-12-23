import { a as c, b as d, c as e, d as f, e as h } from "./chunk-VQVEMPXV.js";
import "./chunk-6W54ZZM5.js";
import {
  A as i,
  C as j,
  G as k,
  M as m,
  W as n,
  r as p,
  s as q,
  t as r,
} from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { a as s, d as t } from "./chunk-MWARWVML.js";
import { a as u } from "./chunk-SNXVMVMG.js";
import { b as v } from "./chunk-TLZ6FIUP.js";
import "./chunk-7VKXULTS.js";
import "./chunk-G4B32ENP.js";
import "./chunk-6FNWBOG3.js";
import { a as x } from "./chunk-GWQED2RM.js";
import { D as y, P as A, R as C, X as D, Y as E } from "./chunk-NS4DOI7Q.js";
import "./chunk-I2U25YQQ.js";
import { o as F, q as G, r as H } from "./chunk-PLARAXIY.js";
import "./chunk-77CHULEZ.js";
import "./chunk-NOBUJN2N.js";
import "./chunk-YHLXW6RY.js";
import { G as I } from "./chunk-LJXN6APE.js";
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
import "./chunk-WOT6VMZA.js";
var $t = 92,
  V = 100,
  Xt = "Mật";
function cn(J) {
  let K = J.game && J.game.haoHuu;
  K && (c(J), zt(J, K), Jt());
}
function o(J, K, L) {
  let M = p("div", J, L);
  return (K.append(M), M);
}
function zt(a0, a1) {
  let a2 = i({
      tieuDe: x["好友社交"],
      x: 40,
      y: 26,
      w: 1200,
      h: 688,
      tieuDeW: 327,
      ten: "mhh mhh-hao-huu mhh-rong mk-full",
      onDong: () => a1.dong(),
    }),
    a3 = a2.el,
    a4 = o("mhh-noi", a3),
    a5 = o("mhh-trai", a4),
    a6 = o("mhh-phai", a4),
    a7 = o("mhh-hop mhh-hs", a5),
    a8 = o("mhh-hs-anh", a7),
    a9 = o("mhh-hs-cot", a8),
    aa = f(a9),
    ab = o("mhh-t2 mhh-ten-anh mhh-cat", a9),
    ac = o("mhh-tim", a8),
    ad = o("mhh-hs-cot", a8),
    ae = f(ad),
    af = o("mhh-t2 mhh-ten-anh is-xam mhh-cat", ad);
  ((ae.el.dataset.vlTap = "1"), ae.el.addEventListener("click", () => a1.bamAnhPhoiNgau()));
  let ag = o("mhh-t2 mhh-ngoc", a7),
    ah = o("mhh-hop mhh-tt", a5);
  o("mhh-t2 mhh-ngoc", ah, "Tâm trạng hôm nay");
  let ai = o("mhh-mat-hang", ah),
    aj = o("mhh-mat-chon hidden", ah),
    ak = 0;
  F.forEach((aX, aY) => {
    let aZ = p("button", "mhh-mat");
    ((aZ.type = "button"),
      (aZ.style.backgroundImage = 'url("' + aX + "\x22)"),
      (aZ.dataset.vlTap = "1"),
      aZ.addEventListener("click", (b0) => {
        (b0.stopPropagation(), aj.classList.add("hidden"), a1.datMat(ak, aY));
      }),
      aj.append(aZ));
  });
  let al = "";
  function am() {
    let aX = a1.mat();
    aX !== al &&
      ((al = aX),
      ai.replaceChildren(
        ...[...aX].map((aY, aZ) => {
          let b0 = p("button", "mhh-mat");
          return (
            (b0.type = "button"),
            (b0.dataset.vlTap = "1"),
            (b0.style.backgroundImage = 'url("' + (F[Number(aY)] || F[0]) + "\x22)"),
            b0.addEventListener("click", (b1) => {
              (b1.stopPropagation(),
                (ak = aZ),
                (aj.style.top = ai.offsetTop + ai.offsetHeight + 6 + "px"),
                aj.classList.toggle("hidden"));
            }),
            b0
          );
        }),
      ));
  }
  let an = p("input", "mhh-tam-trang");
  ((an.type = "text"),
    (an.maxLength = y),
    (an.placeholder = x["今日心情描述文字，点击本处修改"]),
    h(an),
    an.addEventListener("keydown", (aX) => {
      aX.key === "Enter" && an.blur();
    }),
    an.addEventListener("blur", () => {
      (a1.datTamTrang(an.value), (an.value = a1.tamTrang()));
    }),
    ah.append(an));
  function ao() {
    (am(),
      document.activeElement !== an && (an.value = a1.tamTrang()),
      (ag.textContent = "Điểm Hiệp Lữ: " + (a1.xl() || 0)));
    let aX = a0.game.self;
    ((ab.textContent = aX && aX.name ? String(aX.name) : ""), aa.datAnh(a1.anhMinh()));
    let aY = a1.mate,
      aZ = aY.id !== 0;
    (ac.classList.toggle("is-on", aZ),
      (af.textContent = aZ ? aY.name : ""),
      af.classList.toggle("is-xam", !(aZ && aY.online)),
      ae.datXam(!(aZ && aY.online)),
      ae.datAnh(aZ && aY.online && aY.head > 0 ? u(aY.head) : ""));
  }
  let ap = o("mhh-the-hang", a6),
    aq = null,
    ar = 0;
  function as() {
    (aq && ar === a1.tabs.length) ||
      (aq && aq.nodes.forEach((aX) => aX.remove()),
      (ar = a1.tabs.length),
      (aq = j({
        ds: a1.tabs.map((aX) => aX.label),
        x: 0,
        y: 0,
        buoc: 190,
        kieu: "ngang",
        vao: ap,
        onChon: (aX) => {
          (a1.chonThe(a1.tabs[aX]), aq.datChon(a1.tabs.indexOf(a1.the())), aP(), aW());
        },
      })));
  }
  let at = o("mhh-dau-cot", a6),
    au = o("mhh-t2 mhh-ngoc mhh-dau-ten", at),
    av = o("mhh-t2 mhh-ngoc mhh-dau-gt", at);
  o("mhh-dau-nut", at);
  let aw = o("mk-ds mhh-ds2", a6),
    ax = o("mhh-ds-view", aw),
    ay = o("mk-abs mhh-ds-noi", ax),
    az = o("mhh-t2 mhh-xam mhh-trong-chu hidden", aw),
    aA = new I({
      parent: aw,
      viewport: ax,
      content: ay,
      x: 0,
      y: 0,
      height: 300,
      onScroll: () => aV(),
    }),
    aB = o("mhh-rieng hidden", a6),
    aC = o("mhh-t2 mhh-ghi hidden", a6),
    aD = o("mhh-day", a6),
    aE = m({
      w: 300,
      h: 80,
      goiY: x["请输入名字"],
      toiDa: t,
      vao: aD,
      onDoi: (aX) => a1.tim(aX, !1),
      onXong: (aX) => a1.tim(aX, !0),
    });
  (aE.el.classList.add("mhh-o-tim"), h(aE.input));
  let aF = k({ chu: "", kieu: "vang", w: 230, h: 80, vao: aD, onBam: () => a1.them() }),
    aG = 0,
    aH = o("mhh-ten-tip2 hidden", a5),
    aI = o("mhh-t2 mhh-giua", aH),
    aJ = o("mhh-ten-tip-mat", aH),
    aK = o("mhh-t2 mhh-xam mhh-giua mhh-dong-chu", aH),
    aL = 0,
    aM = o("mhh-giai2 hidden", a6),
    aN = o("mhh-khac2 hidden", a6);
  function aO(aX, aY) {
    aX.classList.remove("hidden");
    let aZ = aw.offsetTop + aY - aA.offset + $t + 4;
    aX.style.top = Math.max(0, Math.min(aZ, a6.clientHeight - aX.offsetHeight)) + "px";
  }
  function aP() {
    aG = 0;
    for (let aX of ay.querySelectorAll(".is-chon")) aX.classList.remove("is-chon");
    (aH.classList.add("hidden"),
      aM.classList.add("hidden"),
      aN.classList.add("hidden"),
      aN.replaceChildren(),
      (aN.dataset.id = ""),
      aj.classList.add("hidden"),
      (aL = 0));
  }
  function aQ(aX) {
    if (
      (aI.replaceChildren(r(aX.name, "the-chon")),
      aJ.replaceChildren(),
      aH.classList.remove("hidden"),
      !aX.online)
    ) {
      let aZ = a1.the();
      aK.textContent = aZ.kind === C ? x["不在线"] : x["BlackCanvas#不在线"];
      return;
    }
    ((aK.textContent = ""), (aL = aX.id));
    let aY = a1.xinTip(aX.id);
    aY && aR(aY);
  }
  function aR(aX) {
    (aJ.replaceChildren(
      ...[...aX.faces].map((aY) => {
        let aZ = p("div", "mhh-mat");
        return ((aZ.style.backgroundImage = 'url("' + (F[Number(aY)] || F[0]) + "\x22)"), aZ);
      }),
    ),
      (aK.textContent = aX.text));
  }
  function aS(aX) {
    (aP(), (aG = aX.id), aX.id && aQ(aX), aV());
  }
  function aT(aX, aY, aZ) {
    let b0 = !aN.classList.contains("hidden") && aN.dataset.id === String(aX.id);
    (aP(),
      !b0 &&
        ((aG = aX.id),
        aV(),
        (aN.dataset.id = String(aX.id)),
        aN.replaceChildren(
          ...aZ.map((b1) =>
            k({
              chu: b1.label,
              kieu: "to",
              w: 200,
              h: 80,
              tat: !!b1.tat,
              onBam: () => {
                (aP(), b1.run());
              },
            }),
          ),
        ),
        aO(aN, aY)));
  }
  let aU = null;
  function aV() {
    let aX = a1.the();
    if (!aU || (!aU.list && !aU.get)) {
      ay.replaceChildren();
      return;
    }
    let aY = !!(aX.custom ? aX.custom.head : aX.head),
      aZ = Math.max(0, Math.floor(aA.offset / V) - 2),
      b0 = Math.min(aU.count - 1, Math.ceil((aA.offset + aA.height) / V) + 2),
      b1 = [];
    for (let b2 = aZ; b2 <= b0; b2++) {
      let b3 = a1.dongTin(aX, aU, b2),
        b4 = p("div", "mhh-dong mhh-dong2" + (b3 ? "" : " is-cho"));
      if (((b4.style.top = b2 * V + "px"), b3)) {
        let b5 = b2 * V;
        (b4.classList.toggle("is-off", b3.off),
          b4.classList.toggle("is-chon", b3.id !== 0 && b3.id === aG),
          (b4.dataset.vlTap = "1"),
          b4.append(p("i", b3.off ? "mhh-cham is-xam" : "mhh-cham")));
        let b6 = p("span", "mhh-t2 mhh-ten mhh-cat");
        if (
          (b3.mate
            ? b6.append(
                p("span", "mhh-phu-the", "【" + x["夫妻"] + "】"),
                document.createTextNode(b3.name),
              )
            : (b6.textContent = b3.name),
          b4.append(b6),
          b3.act === 1 || b3.act === 2)
        ) {
          let ba = p("span", "mhh-ico");
          ((ba.style.backgroundImage = 'url("' + (b3.act === 2 ? G : H) + "\x22)"),
            b3.act === 2 &&
              ((ba.dataset.vlTap = "1"),
              ba.addEventListener("click", (bb) => {
                (bb.stopPropagation(), a0.bus.emit("stall:view", { id: b3.id }));
              })),
            b4.append(ba));
        }
        if (aY) {
          let bb = p("div", "mhh-gt2" + (b3.off ? "" : " is-sang"));
          (bb.append(p("span", "mhh-gt", b3.right)),
            b3.valueTip &&
              ((bb.dataset.vlTap = "1"),
              bb.addEventListener("click", (bc) => {
                (bc.stopPropagation(), aP(), (aM.textContent = b3.valueTip), aO(aM, b5));
              })),
            b4.append(bb));
        }
        let b7 = b3.id ? b3.menu() : [],
          b8 = b7.find((bc) => bc && bc.label === Xt),
          b9 = b7.filter((bc) => bc && bc !== b8);
        (k({
          chu: Xt,
          kieu: "to",
          w: 120,
          h: 80,
          tat: !b8,
          vao: b4,
          onBam: (bc) => {
            (bc.stopPropagation(), aP(), b8 && b8.run());
          },
        }).classList.add("mhh-nut-mat"),
          k({
            chu: "Khác ▾",
            kieu: "to",
            w: 160,
            h: 80,
            tat: b9.length === 0,
            vao: b4,
            onBam: (bc) => {
              (bc.stopPropagation(), aT(b3, b5, b9));
            },
          }).classList.add("mhh-nut-khac"),
          b4.addEventListener("click", () => aS(b3)));
      }
      b1.push(b4);
    }
    if ((ay.replaceChildren(...b1), aU.list)) {
      let bc = aU.shift || 0;
      aU.list.setView(Math.max(0, aZ - bc), Math.max(0, b0 - bc));
    }
  }
  function aW() {
    if (!a1.dangMo()) return;
    as();
    let aX = a1.the();
    (aq.datChon(a1.tabs.indexOf(aX)), ao());
    let aY = aX.custom || null,
      aZ = aY && aY.view ? aY.view : null;
    (aB.classList.toggle("hidden", !aZ), aZ && aZ.parentNode !== aB && aB.replaceChildren(aZ));
    let b0 = aY ? aY.head : aX.head,
      b1 = !aZ;
    (at.classList.toggle("hidden", !b1),
      (au.textContent = b0 ? b0[0] : aX.label),
      (av.textContent = b0 ? b0[1] : ""),
      av.classList.toggle("hidden", !b0),
      aw.classList.toggle("hidden", !b1));
    let b2 = !(aZ && typeof aY.search != "function");
    (aE.el.classList.toggle("hidden", !b2),
      document.activeElement !== aE.input &&
        aE.input.value !== (aX.query || "") &&
        (aE.input.value = aX.query || ""),
      aF.classList.toggle("hidden", !aX.add),
      aF.datChu(aX.add || ""),
      aD.classList.toggle("hidden", !b2 && !aX.add));
    let b3 = aZ ? "" : String(aX.note || "");
    (aC.classList.toggle("hidden", !b3),
      (aC.textContent = b3.replace(/\n/g, "\x20")),
      (aU = b1 ? a1.nguon(aX) : null),
      ay.replaceChildren());
    let b4 = aU ? aU.count : 0,
      b5 = Math.max(0, b4 * V - (b4 ? V - $t : 0));
    ((ay.style.height = b5 + "px"),
      aA.update(b5, !0),
      az.classList.toggle("hidden", b4 > 0 || !b1),
      (az.textContent =
        aX.kind === A ? "Chưa có hảo hữu. Nhập tên rồi bấm «Thêm bạn»." : "Danh sách đang trống."),
      aV());
  }
  ((v.haoHuu = {
    mo(aX) {
      aX ? (aP(), a2.hien(), aW()) : (aP(), a2.an());
    },
    ve: aW,
    hoi(aX) {
      let aY = aX.buttons && aX.buttons.length ? aX.buttons : [{ label: x["是"], run: () => {} }];
      n({
        tieuDe: aX.title || "",
        chu: String(aX.text || ""),
        w: 450,
        dongY: aY[0].label,
        huy: aY[1] ? aY[1].label : null,
      }).then((aZ) => {
        let b0 = aZ ? aY[0] : aY[1];
        b0 && b0.run();
      });
    },
    tip(aX, aY) {
      aL === aX && aR(aY);
    },
  }),
    a3.addEventListener("click", (aX) => {
      let aY = aX.target;
      aY &&
        aY.closest &&
        !aY.closest(
          ".mhh-dong, .mhh-khac2, .mhh-mat, .mhh-mat-chon, .mk-nut, input, .mhh-anh, .mhh-rieng",
        ) &&
        aP();
    }));
}
function Jt() {
  let L = null,
    M = i({
      tieuDe: x["查询玩家"],
      x: 380,
      y: 94,
      w: 510,
      h: 548,
      tieuDeW: 288,
      ten: "mhh mhh-tim-nguoi",
      onDong: () => L && L.dong(),
    }),
    N = M.el;
  (d(N, "nen-tim", 400, 144, 470, 418),
    e(N, x["SearchPlayerPanel#玩家名"], "mhh-ten-anh", 425, 160.5, 96));
  let P = q(p("input", "mhh-tam-trang mhh-o-nhap"), { x: 531, y: 138, w: 209, h: 72 });
  ((P.type = "text"),
    (P.maxLength = E),
    (P.placeholder = x["SearchPlayerPanel#本处支持模糊玩家名搜索"]),
    h(P),
    P.addEventListener("input", () => L && L.tim(P.value, !1)),
    P.addEventListener("keydown", (a1) => {
      a1.key === "Enter" && L && (P.blur(), L.tim(P.value, !0));
    }),
    N.append(P),
    k({
      chu: x["搜索"],
      kieu: "nho",
      x: 750,
      y: 154,
      w: 96,
      h: 40,
      vao: N,
      onBam: () => L && L.tim(P.value, !0),
    }),
    e(N, x["名字"], "mhh-ngoc mhh-giua", 420, 228.5, 180),
    e(N, x["等级"], "mhh-ngoc mhh-giua", 620, 228.5, 80),
    e(N, x["门派"], "mhh-ngoc mhh-giua", 710, 228.5, 150));
  let Q = [];
  for (let a1 = 0; a1 < D; a1++) {
    let a2 = q(p("div", "mhh-dong mhh-tim-dong hidden"), {
        x: 410,
        y: 262 + a1 * 48,
        w: 450,
        h: 43,
      }),
      a3 = [
        [0, 200],
        [200, 100],
        [300, 150],
      ].map(([a4, a5]) => {
        let a6 = q(p("div", "mhh-o"), { x: a4, w: a5 }),
          a7 = p("span", "mhh-t mhh-cat" + (a4 === 200 ? " mhh-so" : ""));
        return (a6.append(a7), a2.append(a6), a7);
      });
    ((a2.dataset.vlTap = "1"),
      a2.addEventListener("click", () => {
        let a4 = L && L.rows[a1];
        a4 && L.chon(a4.id);
      }),
      N.append(a2),
      Q.push({ row: a2, cells: a3 }));
  }
  let S = q(p("button", "mhh-mui mhh-mui--trai"), { x: 562.5, y: 517 }),
    T = q(p("button", "mhh-mui mhh-mui--phai"), { x: 690, y: 517 });
  for (let [a4, a5] of [
    [S, -1],
    [T, 1],
  ])
    ((a4.type = "button"), a4.addEventListener("click", () => L && L.lat(a5)), N.append(a4));
  d(N, "o-trang", 595, 519.5, 80, 30);
  let W = e(N, "1/1", "mhh-so mhh-ngoc mhh-giua", 595, 523.5, 80, 22),
    X = k({
      chu: x["AddFriendPanel#查看资料"],
      kieu: "nho",
      x: 405,
      y: 582,
      w: 120,
      h: 40,
      vao: N,
      khe: { x: 7 },
      onBam: () => L && L.xem(),
    }),
    Y = k({
      chu: "",
      kieu: "nho-vang",
      x: 540,
      y: 582,
      w: 190,
      h: 40,
      vao: N,
      khe: { x: 7 },
      onBam: () => L && L.them(),
    }),
    Z = k({
      chu: x["取消"],
      kieu: "nho",
      x: 745,
      y: 582,
      w: 120,
      h: 40,
      vao: N,
      khe: { x: 7 },
      onBam: () => L && L.dong(),
    });
  for (let a6 of [X, Y, Z]) a6.classList.add("mhh-tim-hang");
  function a0(a7) {
    ((L = a7),
      a7.rows.forEach((a9, aa) => {
        Q[aa] &&
          ((Q[aa].cells[0].textContent = a9.name),
          (Q[aa].cells[1].textContent = String(a9.level)),
          (Q[aa].cells[2].textContent = s(a9.party)));
      }),
      Q.forEach((a9, aa) => {
        let ab = a7.rows[aa];
        (a9.row.classList.toggle("hidden", !ab),
          a9.row.classList.toggle("is-chon", !!ab && ab.id === a7.selected));
      }));
    let a8 = a7.rows.length === 0;
    (X.datTat(a8),
      Y.datTat(a8),
      Y.datChu(a7.chuThem()),
      (W.textContent = a8 && a7.query === "" ? "1/1" : String(a7.page)),
      S.classList.toggle("is-tat", a7.page <= 1),
      T.classList.toggle("is-tat", a7.isEnd));
  }
  v.timNguoi = {
    mo(a7) {
      ((P.value = ""), M.hien(), a0(a7));
    },
    ve: a0,
    dong() {
      M.an();
    },
  };
}
export { cn as dung };
