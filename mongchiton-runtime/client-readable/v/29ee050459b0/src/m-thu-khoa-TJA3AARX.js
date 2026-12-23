import { a as e, b as g, c as h, d as i, e as k } from "./chunk-CLAKDWB6.js";
import "./chunk-JVBNFMXD.js";
import { d as m, f as n } from "./chunk-6W54ZZM5.js";
import {
  A as o,
  C as p,
  D as q,
  E as r,
  G as s,
  K,
  V as t,
  Y as u,
  r as v,
  s as w,
  v as x,
  w as z,
} from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { g as A } from "./chunk-E7EFUOWM.js";
import { a as B, c as C } from "./chunk-XTUAYOXE.js";
import "./chunk-VCEALJVB.js";
import "./chunk-MCIXRWYT.js";
import "./chunk-IERPFVGK.js";
import "./chunk-OONJQ7AF.js";
import "./chunk-XMENDNK5.js";
import "./chunk-Q5AQQHQ5.js";
import "./chunk-Y43BGIS7.js";
import "./chunk-U2XBSUAT.js";
import { k as E } from "./chunk-2RNPHYRH.js";
import "./chunk-KBIIUWAQ.js";
import "./chunk-NYNBJRZB.js";
import "./chunk-VJNV44KA.js";
import "./chunk-ASOPM3FN.js";
import { C as F, K as G } from "./chunk-QMGGJAR7.js";
import { a as H } from "./chunk-NR7G7JTR.js";
import "./chunk-TALRHGFH.js";
import "./chunk-4R5XLBLK.js";
import "./chunk-HROAJWRT.js";
import "./chunk-UHNAHVYH.js";
import "./chunk-KWP3NJEU.js";
import "./chunk-PI46AC43.js";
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
import { x as I } from "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
var te = I("/art/program526/skin/ui.tse/ui.ico.money.copper.png"),
  Ae = I("/art/program526/skin/ui.tse/ui.ride.state.qi.png"),
  D = {
    title: "Thủ khố",
    theVatPham: "Kho vật phẩm",
    theThu: "Kho Thú",
    moRong: "Mở rộng",
    toiDa: "Rương thủ khố đã mở rộng tối đa",
    danhSach: "Danh sách thú cưỡi",
    viTriMoi: "Thêm vị trí mới",
    max: "Max",
  },
  oe = (L, M) => {
    L.el.lastElementChild.textContent = String(Math.floor(M));
  };
function ze(V) {
  let a0 = V.game && V.game.depot,
    a1 = V.game && V.game.items;
  if (!a0 || !a1 || !a0.copperPrompt || !a0.expandPrompt) return;
  (V.addStyle("css/m/hanh-ly.css"),
    V.addStyle("css/m/thuoc-tinh.css"),
    V.addStyle("css/m/thu-khoa.css"));
  let { store: a2, window: a3, ride: a4, copperPrompt: a5, expandPrompt: a6 } = a0,
    a7 = a1.tooltip,
    { cuaSoHoi: a8, dongHop: a9 } = i(),
    aa = { vp: [], thu: [] },
    ab = (aP, ...aQ) => aa[aP].push(...aQ),
    ac = o({
      tieuDe: D.title,
      x: 27,
      y: 60,
      w: 587,
      h: 634,
      tieuDeW: 327,
      ten: "mtk-thu-khoa",
      onDong: () => {
        (a3.close(), a4.close());
      },
    });
  q({ x: 42, y: 142, w: 552, h: 530, vao: ac.el });
  let ad = p({
      ds: [D.theVatPham, D.theThu],
      x: 138,
      y: 92,
      vao: ac.el,
      onChon: (aP) => (aP === 0 ? a0.open() : a0.openRide()),
    }),
    af = { slot: 0, el: null },
    ag = (aP) => a2.pageStart(Math.floor(aP / A)) + (aP % A),
    ah = (aP) => {
      let aQ = a2.slots.get(ag(aP)),
        aR = aQ ? a1.def(aQ.id) : void 0;
      if (!aQ || !aR) return {};
      let aS = !E(aR, a1.store.level, a1.store.sex, a1.store.party);
      return {
        hinh: H(aR.icon),
        so: aQ.count,
        pc: aQ.quality >= 2 ? aQ.quality : "",
        khoa: !!aQ.bind && !aS,
        nhan: aR.name,
        hetHan: G(aQ),
      };
    },
    ai = () =>
      aj.cells.forEach((aP, aQ) => {
        let aR = a2.slots.get(ag(aj.trang * A + aQ)),
          aS = aR ? a1.def(aR.id) : void 0;
        (aP.el.classList.toggle(
          "mhl-unfit",
          !!aS && !E(aS, a1.store.level, a1.store.sex, a1.store.party),
        ),
          aP.el.classList.toggle(
            "mhl-hong",
            !!(aS && aS.kind === F && aR.durMax > 0 && aR.dur <= 0),
          ));
      });
  (q({ x: 204, y: 152, w: 380, h: 394, vao: ac.el }), ab("vp", ac.el.lastElementChild));
  let aj = m({
    x: 209,
    y: 158,
    cot: 6,
    hang: 5,
    buocX: 62,
    buocY: 62,
    tong: a2.pages * A,
    dem: { x: 203, y: 468 },
    layDo: ah,
    vao: ac.el,
    onBam: (aP, aQ) => au(aP, aQ),
    onGiu: (aP) => at(ag(aP), aj.cells[aP % A].el),
    keo: {
      loai: "kho",
      slotOf: ag,
      duocKeo: () => a0.mode() === "" && a3.act.moving() === 0,
      batDau: () => a7.hideNow(),
      nhan: (aP, aQ, aR) => a3.dropOn(aQ, aR),
    },
    onTrang: (aP) => {
      ((a3.page = aP), a3.renderSlots(), av());
    },
  });
  ab("vp", aj.el, aj.dem);
  let ak = n({
    x: 51,
    y: 152,
    w: 155,
    h: 504,
    dongCao: 52,
    kieu: "tron",
    vao: ac.el,
    veDong: (aP, aQ, aR) => {
      if (aP.trang == null) {
        aR.append(
          s({ kieu: "nho", chu: aP.chu, x: 37, y: 0, w: 107, khe: { y: 10 }, onBam: () => as() }),
        );
        return;
      }
      let aS = v(
        "button",
        "mk-the mk-the--trang" + (aP.trang === a3.page ? " is-chon" : ""),
        aP.chu,
      );
      ((aS.type = "button"),
        w(aS, { x: 37, y: 0 }),
        z(aS, 107, 42, { y: 10 }),
        aS.addEventListener("click", () => aj.sangTrang(aP.trang)),
        aR.append(aS));
    },
  });
  ((ak.vs.node.style.left = "0px"), ab("vp", ak.el));
  let al = s({
      kieu: "nho",
      chu: B["DepotPanel#整理仓库"],
      x: 209,
      y: 500,
      w: 182,
      khe: { x: 6, lap: [0, 3] },
      vao: ac.el,
      onBam: () => a3.sort(),
    }),
    am = s({
      kieu: "nho",
      chu: B["DepotPanel#批量存取"],
      x: 397,
      y: 500,
      w: 182,
      khe: { x: 6, lap: [3, 0] },
      vao: ac.el,
      onBam: () => {
        (a3.act.onBatch(),
          ar(),
          a0.mode() === "batch" && u(B["DepotPanel#批量存取按钮可让存取更加简便"], { giu: !0 }));
      },
    }),
    an = w(v("div", "mhl-nhan-tien", B["DepotPanel#仓库中铜钱"]), { x: 201, y: 562, w: 80, h: 27 });
  ac.them(an);
  let ao = K({ x: 283, y: 561, w: 301, h: 30, hinh: te, so: 0, vao: ac.el }),
    ap = s({
      kieu: "vang",
      chu: B["DepotPanel#存钱"],
      x: 204,
      y: 600,
      w: 184,
      khe: { x: 12, lap: [0, 6] },
      vao: ac.el,
      onBam: () => a3.act.onSave(),
    }),
    aq = s({
      kieu: "vang",
      chu: B["DepotPanel#取钱"],
      x: 400,
      y: 600,
      w: 184,
      khe: { x: 12, lap: [6, 0] },
      vao: ac.el,
      onBam: () => a3.act.onTake(),
    });
  ab("vp", al, am, an, ao.el, ap, aq);
  function ar() {
    am.classList.toggle("is-an", a0.mode() === "batch");
  }
  typeof MutationObserver == "function" &&
    new MutationObserver(ar).observe(V.ui, { attributes: !0, attributeFilter: ["class"] });
  function as() {
    if (a2.pages >= a2.maxPages) {
      let aP = a8({ tieuDe: "", x: 222, y: 279, w: 334, h: 125, ten: "mtk-toida" });
      (h(aP), g(aP, D.toiDa, "mtk-do", 272, 329, 234, 25), aP.hien());
      return;
    }
    a3.act.onExpand();
  }
  function at(aP, aQ) {
    let aR = a2.slots.get(aP);
    aR &&
      a7.show(aR.id, () => a1.describe(a2.slots.get(aP) || aR, "bag"), 0, 0, {
        anchor: ac.cs,
        compare: a1.compareFor ? a1.compareFor(aR) : null,
      });
  }
  function au(aP, aQ) {
    let aR = aP % A;
    ((af = { slot: ag(aP), el: aj.cells[aR].el }),
      a3.views[aR].root.dispatchEvent(
        new MouseEvent("click", {
          bubbles: !0,
          cancelable: !0,
          clientX: aQ.clientX,
          clientY: aQ.clientY,
        }),
      ),
      av());
  }
  a3.menu.show = (aP, aQ, aR) => {
    if (aR.length === 0) return;
    at(af.slot, af.el);
    let aS = t({
      neo: af.el,
      trong: ac.cs,
      ds: aR.map((aU) => ({ chu: aU.label, onBam: aU.action })),
      cao: !0,
      onAn: () => a7.hideNow(),
    });
    a7.visible && a7.place();
    let aT = aS.el.querySelector(".mk-thuc-don").getBoundingClientRect();
    [a7.root, a7.root2].some((aU) => {
      let aV = aU.getBoundingClientRect();
      return (
        !aU.classList.contains("hidden") &&
        aV.width > 0 &&
        aV.left < aT.right + 4 &&
        aV.right > aT.left - 4 &&
        aV.top < aT.bottom + 4 &&
        aV.bottom > aT.top - 4
      );
    })
      ? a7.hideNow()
      : e(aS, a7);
  };
  function av() {
    if (!ac.mo || !a3.visible) return;
    if (
      ((a3.page = Math.max(0, Math.min(a2.pages - 1, a3.page))),
      aj.datTong(a2.pages * A),
      aj.trang !== a3.page)
    ) {
      aj.sangTrang(a3.page);
      return;
    }
    (aj.ve(), ai());
    let aP = 0,
      aQ = a2.pageStart(a3.page);
    for (let aS = 0; aS < A; aS++) aP += a2.slots.has(aQ + aS) ? 1 : 0;
    aj.datDem(aP, A);
    let aR = Array.from({ length: a2.pages }, (aT, aU) => ({
      chu: String(aU + 1),
      trang: aU,
    })).concat([{ chu: D.moRong }]);
    (ak.datDs(aR, !0), oe(ao, a2.copper), ar());
  }
  let aw = r({ x: 245, y: 155, w: 336, h: 506, kieu: "sang", vao: ac.el }),
    ax = w(v("div", "mtk-ds"), { x: 255, y: 161, w: 316, h: 465 });
  ac.them(ax);
  let ay = w(v("div", "mtk-dem"), { x: 255, y: 636, w: 316, h: 15 });
  ay.append(
    w(v("i", "mtk-nua"), { x: 0 }),
    w(v("i", "mtk-vuong"), { x: 86 }),
    v("i", "mtk-vien"),
    w(v("i", "mtk-vuong"), { x: 224 }),
    w(v("i", "mtk-nua"), { x: 234 }),
  );
  let az = v("div", "mtk-so");
  (ay.append(az), ac.them(ay));
  let aA = p({
    ds: [D.danhSach, B["查看"], B["取出"]],
    x: 52,
    y: 152,
    kieu: "trai",
    chon: -1,
    vao: ac.el,
    onChon: (aP) => {
      (aP === 0
        ? a4.showBagList()
        : aP === 1
          ? aB(a2.mounts.find((aQ) => aQ.id === a4.selected))
          : a4.selected > 0 && a2.takeMount(a4.selected),
        aA.datChon(aD.mo ? 0 : -1));
    },
  });
  (aA.nodes[0].classList.add("mtk-dai"), ab("thu", aw, ax, ay, ...aA.nodes));
  let aB = (aP) => {
    aP && a4.act.onLook(aP);
  };
  function aC() {
    if (!ac.mo || !a4.visible) return;
    let aP = a4.rows();
    (a4.selectedRow >= aP.length && (a4.selectedRow = 0),
      (ax.textContent = ""),
      aP.forEach((aQ, aR) => {
        let aS = aR * 47.5;
        if (aQ.id === -1) {
          ax.append(
            s({
              kieu: "nho",
              chu: D.viTriMoi,
              x: 0,
              y: aS - 2.5,
              w: 316,
              onBam: () => {
                ((a4.selectedRow = aR), a4.render(), a4.act.onExpand(), aC());
              },
            }),
          );
          return;
        }
        let aT = w(v("div", "mtk-hang" + (aR === a4.selectedRow ? " is-chon" : "")), { y: aS });
        if (((aT.dataset.vlTap = "1"), aQ.mount)) {
          let aU = v("span", "mtk-ten", aQ.mount.name);
          aT.append(aU, v("span", "mtk-cap", aQ.mount.grade + B["级"]));
        } else aT.append(v("span", "mtk-ten", B["RideDepotListRender#0"]));
        (aT.addEventListener("click", () => {
          ((a4.selectedRow = aR), a4.render(), aC());
        }),
          ax.append(aT));
      }),
      (az.textContent = a2.mounts.length + "/" + a2.mountSlots));
  }
  let aD = o({
    tieuDe: D.danhSach,
    x: 624,
    y: 119,
    w: 330,
    h: 422,
    tieuDeW: 252,
    hoaVan: !1,
    ten: "mtk-ds-thu",
    onDong: () => aA.datChon(-1),
  });
  q({ x: 644, y: 168, w: 290, h: 303, vao: aD.el });
  let aE = 0,
    aF = n({
      x: 654,
      y: 178,
      w: 273,
      h: 283,
      dongCao: 43,
      khe: 5,
      vao: aD.el,
      veDong: (aP, aQ, aR) => {
        let aS = v("div", "mtk-thu");
        if (aP.state === 1) {
          let aT = v("span", "mtk-qi");
          ((aT.style.backgroundImage = 'url("' + Ae + "\x22)"), aS.append(aT));
        }
        (aS.append(v("span", "mtk-ten", aP.name), v("span", "", aP.grade + B["级"])),
          aR.append(aS));
      },
      onChon: (aP, aQ) => {
        aE = aQ;
      },
    });
  (s({
    kieu: "nho",
    chu: B["查看"],
    x: 644,
    y: 481,
    w: 128,
    vao: aD.el,
    onBam: () => aB(a2.bagMounts[aE]),
  }),
    s({
      kieu: "nho",
      chu: B["RideListPanel#存入"],
      x: 806,
      y: 481,
      w: 128,
      vao: aD.el,
      onBam: () => {
        let aP = a2.bagMounts[aE];
        aP && a2.saveMount(aP.id);
      },
    }));
  function aG() {
    aD.mo &&
      ((aE = Math.max(0, Math.min(a2.bagMounts.length - 1, aE))),
      aF.datDs(a2.bagMounts, !0),
      aF.datChon(aE));
  }
  a4.showBagList = () => {
    (a2.refreshMounts(), (aE = 0), aD.hien(), aG(), aA.datChon(0));
  };
  let aH = a4.afterClose.bind(a4);
  a4.afterClose = () => {
    (aD.an(), aH());
  };
  function aI() {
    if (!(a3.visible || a4.visible)) {
      ac.an();
      return;
    }
    let aP = a3.visible;
    (ad.datChon(aP ? 0 : 1),
      aa.vp.forEach((aQ) => aQ.classList.toggle("hidden", !aP)),
      aa.thu.forEach((aQ) => aQ.classList.toggle("hidden", aP)),
      ac.mo || ac.hien());
  }
  ((a3.open = () => {
    ((a3.page = 0), a2.request(), (a3.visible = !0), a3.render(), ac.hien(), aI(), av());
  }),
    (a3.close = () => {
      a3.visible && ((a3.visible = !1), a3.afterClose(), aI());
    }),
    (a4.open = () => {
      (a2.request(), (a4.visible = !0), (a4.selectedRow = 0), a4.render(), ac.hien(), aI(), aC());
    }),
    (a4.close = () => {
      a4.visible && ((a4.visible = !1), a4.afterClose(), aI());
    }),
    a2.onChange((aP) => {
      ((aP === "slots" || aP === "state") && av(),
        (aP === "mounts" || aP === "state") && (aC(), aG()));
    }),
    a1.onChange((aP) => {
      (aP === "defs" || aP === "self" || aP === "bag") && av();
    }));
  let aJ = null,
    aK = () => {
      aJ && (aJ.huy(), (aJ = null));
    },
    aL = () => {
      (aK(), a9());
    };
  function aM(aP, aQ, aR) {
    aK();
    let aS = o({
      tieuDe: "",
      x: 564,
      y: 238,
      w: 305,
      h: 281,
      hoaVan: !1,
      ten: "mtk-phim",
      onDong: () => aK(),
    });
    ((aS.el.dataset.stack = "modal"), (aS.el.style.zIndex = "55"), h(aS));
    let aT = aP > 0 ? String(aP) : "",
      aU = (aX) => {
        ((aT = aX === "" ? "" : String(Math.min(Number(aX), aQ))), aR(Number(aT) || 0));
      },
      aV = (aX, aY, aZ, b0) => {
        let b1 = x(
          z(v("button", "mnv-phim" + (/^\d$/.test(aX) ? " mnv-phim-so" : ""), aX), 68, 39, {
            x: 16,
            y: 15,
          }),
        );
        ((b1.type = "button"),
          w(b1, { x: aY, y: aZ, w: 68, h: 39 }),
          b1.addEventListener("click", b0),
          aS.them(b1));
      },
      aW = [599, 683, 767];
    for (let aX = 1; aX <= 9; aX++)
      aV(String(aX), aW[(aX - 1) % 3], 278 + 54 * Math.floor((aX - 1) / 3), () =>
        aU((aT + aX).replace(/^0+/, "")),
      );
    (aV("Xoá", aW[0], 440, () => aU(aT.slice(0, -1))),
      aV("0", aW[1], 440, () => {
        aT !== "" && aU(aT + "0");
      }),
      aV(B["确定"], aW[2], 440, () => aK()),
      aS.hien(),
      (aJ = aS));
  }
  ((a5.open = (aP) => {
    let aQ = a8({
      tieuDe: aP.take ? B["取钱"] : B["存钱"],
      x: 101,
      y: 232,
      w: 454,
      h: 287,
      tieuDeW: 268,
    });
    h(aQ);
    let aR = Math.max(0, Math.floor(aP.total)),
      aS = 0;
    (q({ x: 121, y: 276, w: 414, h: 139, vao: aQ.el }),
      g(
        aQ,
        B[aP.take ? "GetPanel#0" : "SavePanel#0"].trim(),
        "mhl-chu-ngoc mtk-phai",
        124,
        277,
        166,
        48,
      ));
    let aT = K({ x: 300, y: 286, w: 225, h: 30, hinh: te, so: 0, vao: aQ.el });
    (oe(aT, aR),
      g(
        aQ,
        B[aP.take ? "GetPanel#1" : "SavePanel#1"].trim(),
        "mhl-chu-vang mtk-phai",
        124,
        316,
        170,
        50,
      ));
    let aU = K({ x: 299, y: 325.5, w: 226, h: 30, hinh: te, so: 0, vao: aQ.el });
    aU.el.dataset.vlTap = "1";
    let aV = (aW) => {
      ((aS = Math.min(Math.max(0, Math.floor(aW)), aR)), oe(aU, aS));
    };
    (aV(0),
      aU.el.addEventListener("click", () => aM(aS, aR, aV)),
      s({
        kieu: "nho",
        chu: D.max,
        x: 421,
        y: 365,
        w: 103,
        vao: aQ.el,
        onBam: () => {
          (aV(aR), aK());
        },
      }),
      s({
        kieu: "to",
        chu: B["确定"],
        x: 123,
        y: 434,
        w: 200,
        vao: aQ.el,
        onBam: () => {
          let aW = aS;
          (aL(), aP.onOk(aW));
        },
      }),
      s({ kieu: "to", chu: B["取消"], x: 333, y: 434, w: 200, vao: aQ.el, onBam: () => aL() }),
      aQ.hien());
  }),
    (a5.hide = () => aL()));
  let aN = null,
    aO = null;
  ((a6.open = (aP) => {
    (aN ||
      (aN = k({
        ten: "mtk-mo-rong",
        x: 674,
        y: 188,
        h: 434,
        dx: -10,
        dy: 14,
        nenToi: !0,
        text: { buy: B["购买"], how: B["获得途径"], ok: B["确定"], cancel: B["取消"] },
        onMua: (aR) => V.bus.emit("mall:quote", { itemId: aR }),
        onDongY: () => {
          if (aO && aO.have >= aO.need) {
            let aR = aO.onOk;
            (a6.hide(), aR());
          }
        },
        onHuy: () => a6.hide(),
      })),
      (aO = aP));
    let aQ = C(aP);
    (aN.ve({
      title: B["格数扩展"],
      need: aQ.need,
      name: aQ.itemName,
      def: aP.def,
      itemId: aP.itemId,
      have: aP.have,
      needN: aP.need,
      enough: aP.have >= aP.need,
      hideMua: !1,
      ways: aQ.plain ? aQ.ways : aQ.ways.slice(0, 2),
      ask: aQ.ask,
      gain: aQ.note,
    }),
      aN.w.hien());
  }),
    (a6.hide = () => {
      ((aO = null), aN && aN.w.an());
    }));
}
export { ze as dung };
