import { f as c } from "./chunk-6W54ZZM5.js";
import {
  A as d,
  C as f,
  E as i,
  G as j,
  I as k,
  M as l,
  r as m,
  t as n,
  v as o,
} from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { a as p, b as q, c as r, g as s, i as u, w as v, x as y } from "./chunk-L4XSFHJS.js";
import { a as z } from "./chunk-2M2MKVLJ.js";
import "./chunk-APETKZ5O.js";
import "./chunk-2VQ6R7QO.js";
import "./chunk-NOBUJN2N.js";
import "./chunk-YHLXW6RY.js";
import { G as C } from "./chunk-LJXN6APE.js";
import "./chunk-QFW2SN56.js";
import "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import { g as D } from "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
var x = "AutoFightPanel#",
  Kt = [
    ["isAutoUseWuShenLinTi", "武神临体"],
    ["isAutoUseGeKongDuQi", "隔空渡气"],
    ["isAutoUseFuQiShouHu", "夫妻守护"],
    ["isAutoUseZhanYiJiAng", "战意激昂"],
    ["isAutoUsePuDuCiHang", "普渡慈航"],
    ["isAutoUsePoXueKuangSha", "破血狂杀"],
    ["isAutoUseNingXueLiHun", "凝血离魂"],
  ],
  Jt = (E) => E === 1 || E === !0,
  B = (E) => {
    try {
      return D(globalThis.localStorage).getItem("vlcm_" + E) === "1";
    } catch {
      return !1;
    }
  },
  Vt = (E, F) => {
    try {
      D(globalThis.localStorage).setItem("vlcm_" + E, F ? "1" : "0");
    } catch {}
  },
  h = (E, F, G) => {
    let H = m("div", E, G);
    return (F.append(H), H);
  },
  g = (E, F, G) => h("mtm-t " + (G || ""), E, F);
function zt(E) {
  (E.addStyle("css/m/treo-may.css"),
    E.bus.on("auto:m", (F) => {
      F.panel || (F.panel = Wt(E, F.handlers));
    }));
}
function Wt(G, H) {
  let U = G.bus,
    X = {},
    Y = [],
    a0 = [],
    a1 = null,
    a2 = null,
    a3 = [],
    a4 = () => a3.forEach((aN) => aN()),
    a5 = (aN, aO) => h("mtm-hang" + (aO ? "\x20" + aO : ""), aN);
  function a6(aN, aO, aP, aQ = {}) {
    let aR = k({
        chu: "",
        vao: aN,
        onDoi: (aT) => {
          aQ.onDoi ? aQ.onDoi(aT) : (X[aP] = aT ? 1 : 0);
        },
      }),
      aS = aR.el.querySelector(".mk-tick-chu");
    for (let aT of [].concat(aO)) aS.append(typeof aT == "string" ? aT : m("span", "mtm-g", aT.g));
    return (a3.push(() => aR.datBat(Jt(X[aP]))), aR);
  }
  function a7(aN, aO, aP) {
    let aQ = l({
      w: 110,
      h: 80,
      toiDa: 4,
      giaTri: "0",
      vao: aN,
      onDoi: (aR) => {
        let aS = s(aR, aP);
        (aS !== aR && aQ.datGiaTri(aS), (X[aO] = parseInt(aS, 10) || 0));
      },
    });
    return (
      aQ.el.classList.add("is-giua", "mtm-so"),
      (aQ.input.inputMode = "numeric"),
      a3.push(() => aQ.datGiaTri(String(X[aO] || 0))),
      aQ
    );
  }
  function a8(aN, aO) {
    let aP = 0,
      aQ = 0;
    for (let aR = aN; aR && aR !== aO; aR = aR.offsetParent)
      ((aP += aR.offsetLeft), (aQ += aR.offsetTop));
    return { x: aP, y: aQ };
  }
  function a9(aN, aO, aP) {
    let aQ = m("button", "mk-dien mtm-tha" + (aP.giua ? " is-giua" : ""));
    ((aQ.type = "button"), (aQ.dataset.vlTap = "1"));
    let aR = m("span", "mtm-tha-chu");
    aQ.append(aR, m("i", "mtm-tha-mui"));
    let aS = () => {
      let aT = aP.ds().find((aU) => aU.value === aP.lay());
      aR.textContent = aT ? aT.show : aP.trong || "";
    };
    return (
      aQ.addEventListener("click", () => {
        let aT = aP.ds();
        if (aT.length === 0) return;
        let aU = a8(aQ, aN.el),
          aV = Math.max(aQ.offsetWidth, 300),
          aW = Math.min(aT.length, 5),
          aX = aW * 80 + 16,
          aY = aU.y + aQ.offsetHeight + 2;
        aY + aX > 712 && (aY = Math.max(8, aU.y - aX - 2));
        let aZ = m("div", "mtm-che"),
          b0 = i({ x: aU.x + aQ.offsetWidth - aV, y: aY, w: aV, h: aX, kieu: "toi" });
        b0.classList.add("mtm-menu");
        let b1 = () => {
          (aZ.remove(), b0.remove());
        };
        aZ.addEventListener("click", b1);
        let b2 = aT.findIndex((b4) => b4.value === aP.lay());
        aN.el.append(aZ, b0);
        let b3 = c({
          x: 8,
          y: 8,
          w: aV - 16,
          h: aW * 80,
          dongCao: 80,
          ds: aT,
          chon: b2,
          vao: b0,
          veDong: (b4, b5, b6) => {
            b6.textContent = b4.show;
          },
          onChon: (b4) => {
            (aP.dat(b4.value), aS(), b1());
          },
        });
        (b3.datDs(aT), b3.datChon(b2), b2 >= 0 && b3.cuonToi(b2));
      }),
      aO.append(aQ),
      a3.push(aS),
      { ve: aS }
    );
  }
  function aa(aN, aO, aP) {
    let aQ = d({
      tieuDe: aN,
      x: 560,
      y: 26,
      w: 680,
      h: 688,
      tieuDeW: 385,
      ten: "mtm mbq-nua mk-full " + aO,
      onDong: aP,
    });
    return ((aQ.noi = h("mbq-noi", aQ.cs)), aQ);
  }
  function ab(aN) {
    let aO = h("mk-ds mk-bang mtm-cuon", aN),
      aP = h("mtm-cuon-view", aO),
      aQ = h("mtm-cot", aP),
      aR = new C({ parent: aO, viewport: aP, content: aQ, x: 0, y: 0, height: 300 });
    return { cot: aQ, el: aO, cap: () => aR.update(aQ.offsetHeight, !0) };
  }
  let ac = aa(z["智能托管打怪设置"], "mtm-chinh", () => aL()),
    ad = f({
      ds: ["Bế quan", "Treo máy"],
      x: 0,
      y: 0,
      buoc: 190,
      vao: h("mbq-hang-the", ac.noi),
      chon: 1,
      onChon: (aN) => {
        (ad.datChon(1), aN === 0 && (ac.an(), aL(), U.emit("biguan:open")));
      },
    }),
    ae = h("mtm-than", ac.noi),
    af = h("mtm-ray", ae),
    ag = h("mtm-trang", ae),
    ah = [ab(ag), ab(ag), ab(ag)],
    [ai, aj, ak] = ah.map((aN) => aN.cot),
    al = [],
    am = 0,
    an = (aN) => h("mtm-ray-dau", af, aN),
    ao = (aN, aO) => {
      let aP = o(m("button", "mk-kd-the mtm-the"));
      ((aP.type = "button"),
        (aP.dataset.vlTap = "1"),
        aP.append(n(aN, "the-trai")),
        aP.addEventListener("click", () => aq(aO)),
        af.append(aP),
        al.push(aP));
    };
  (an("Tự đánh"), ao("Cơ bản", 0), ao("Mở rộng", 1), an("Khác"), ao("Nhiệm vụ & hoạt động", 2));
  let ap = null;
  function aq(aN) {
    ((am = aN),
      al.forEach((aO, aP) => {
        (aO.classList.toggle("is-chon", aP === aN),
          (aO.firstChild.className = "mk-chu mk-chu--the-trai" + (aP === aN ? "-chon" : "")));
      }),
      ah.forEach((aO, aP) => aO.el.classList.toggle("hidden", aP !== aN)),
      ah[aN].cap(),
      ap && ap.classList.toggle("hidden", aN === 2));
  }
  h("mtm-muc", ai, "Tấn công dùng");
  let ar = a5(ai);
  (g(ar, "Nhân vật"),
    a9(ac, ar, {
      ds: () => Y,
      lay: () => a1,
      dat: (aN) => {
        a1 = aN;
      },
    }),
    (ar = a5(ai)),
    g(ar, "Thú cưỡi"),
    a9(ac, ar, {
      ds: () => a0,
      lay: () => a2,
      dat: (aN) => {
        a2 = aN;
      },
    }),
    (ar = a5(ai)),
    g(ar, "Phạm vi đánh", "mtm-ngoc mtm-gian"),
    a7(ar, "afkRangeCount", q),
    g(ar, "ô", "mtm-ngoc mtm-don-vi"),
    (ar = a5(ai)),
    g(ar, "Thời gian đánh", "mtm-ngoc mtm-gian"),
    a7(ar, "afkTime", r),
    g(ar, "phút", "mtm-ngoc mtm-don-vi"),
    a6(ai, z[x + "自动战斗结束后"], "isAfkOverComeback"),
    a6(ai, z[x + "自动战斗时"], "isHideBoss"),
    a6(ai, z[x + "人物死亡后"], "isAutoUseFlower"),
    a6(ai, z[x + "装备耐久为零时自动使用打磨石修理"], "isAutoUseDaMoShi"),
    h("mtm-muc", ai, "Võ công hỗ trợ"));
  let as = h("mtm-luoi", ai);
  (Kt.forEach(([aN, aO]) => a6(as, z[aO], aN)),
    a6(ai, "Dùng tất cả võ công hỗ trợ", "isAutoUseAllSKill", {
      onDoi: (aN) => {
        X.isAutoUseAllSKill = aN ? 1 : 0;
        for (let [aO] of Kt) X[aO] = aN ? 1 : 0;
        a4();
      },
    }));
  let au = (aN, aO) => {
      let aP = a5(aj);
      (g(aP, aN, "mtm-gian mtm-xuong"),
        j({ chu: "Thiết lập", kieu: "to", w: 180, h: 80, vao: aP, onBam: aO }).classList.add(
          "mtm-tl",
        ));
    },
    av = aK("Tự dùng vật phẩm hỗ trợ");
  ([
    ["isSupplyHP", "hpCount", "hpType", "Sinh lực"],
    ["isSupplyMP", "mpCount", "mpType", "Nội lực"],
    ["isSupplySP", "spCount", "spType", "Thể lực"],
  ].forEach(([aN, aO, aP, aQ]) => {
    let aR = a5(av.cot);
    (a6(aR, aQ + " thấp hơn", aN).el.classList.add("mtm-gian"),
      a7(aR, aO, p),
      g(aR, "%", "mtm-don-vi"));
    let aS = a5(av.cot, "mtm-thut");
    (g(aS, "tự động dùng thuốc", "mtm-gian"),
      a9(av, aS, {
        giua: !0,
        ds: () => [
          { value: 1, show: z["从小到大"] },
          { value: 2, show: z["从大到小"] },
        ],
        lay: () => ([1, 2].includes(X[aP]) ? X[aP] : null),
        dat: (aT) => {
          X[aP] = aT;
        },
      }));
  }),
    h("mtm-vach", av.cot),
    a6(av.cot, ["Tự dùng ", { g: "[Kinh Nghiệm Đơn]" }, " x2 cho nhân vật"], "isAutoUseCharExp"),
    a6(av.cot, ["Tự dùng ", { g: "[Chân Khí Đơn]" }, " x2 cho nhân vật"], "isAutoUseCharZhenqi"),
    a6(av.cot, ["Tự dùng ", { g: "[Kinh Nghiệm Đơn]" }, " x2 cho thú cưỡi"], "isAutoUseMountExp"));
  let aw = aK("Tự nhặt đồ");
  a6(aw.cot, "Nhặt trang bị", "isAutoPickUpEquip");
  let ax = (aN, aO) => {
    let aP = a5(aw.cot);
    (g(aP, aN, "mtm-gian"), a9(aw, aP, { giua: !0, ...aO }));
  };
  (ax("Cấp trang bị", {
    ds: () =>
      u().map((aN) => ({ value: aN, show: aN === 0 ? z["全部等级"] : aN + z[x + "级以上"] })),
    lay: () => X.equipLevel,
    dat: (aN) => {
      X.equipLevel = aN;
    },
  }),
    ax("Môn phái", {
      ds: () =>
        [
          z["全门派"],
          z["少林派"],
          z["全真教"],
          z["古墓派"],
          z["桃花岛"],
          z["白驼山"],
          z["明教"],
        ].map((aN, aO) => ({ value: aO, show: aN })),
      lay: () => X.equipMenpai,
      dat: (aN) => {
        X.equipMenpai = aN;
      },
    }),
    ax("Phẩm chất tối thiểu", {
      ds: () =>
        [z["全部品质"], z["白品以上"], z["蓝品以上"], z["绿品以上"], z["紫品以上"]].map(
          (aN, aO) => ({ value: aO, show: aN }),
        ),
      lay: () => X.equipPinZhi,
      dat: (aN) => {
        X.equipPinZhi = aN;
      },
    }),
    h("mtm-vach", aw.cot));
  let ay = h("mtm-luoi", aw.cot);
  [
    [z["拾取任务品"], "isAutoPickUpTask"],
    [z["拾取材料"], "isAutoPickUpCaiLiao"],
    [z["拾取药品"], "isAutoPickUpDrug"],
    [z["拾取其他"], "isAutoPickUpOther"],
    [z["拾取铜币"], "isAutoPickUpMoney"],
  ].forEach(([aN, aO]) => a6(ay, aN, aO));
  let az = aK("Thiết lập thao tác"),
    aA = k({
      chu: "Tự động khinh công",
      vao: az.cot,
      bat: B("autoJumpDodge"),
      onDoi: (aN) => Vt("autoJumpDodge", aN && B("autoActionPk")),
    });
  (au("Tự sử dụng vật phẩm hỗ trợ", () => av.hien()), au("Tự nhặt đồ", () => aw.hien()));
  let aB = a5(aj),
    aC = k({
      chu: "Thiết lập thao tác trong giao tranh",
      vao: aB,
      bat: B("autoActionPk"),
      onDoi: (aN) => Vt("autoActionPk", aN),
    });
  (aC.el.classList.add("mtm-gian", "mtm-xuong"),
    j({
      chu: "Thiết lập",
      kieu: "to",
      w: 180,
      h: 80,
      vao: aB,
      onBam: () => az.hien(),
    }).classList.add("mtm-tl"),
    a3.push(() => {
      (aC.datBat(B("autoActionPk")), aA.datBat(B("autoJumpDodge")));
    }));
  let aD = () => G.game.auto && G.game.auto.tuLamNv,
    aE = [];
  ([
    ["ngay", "Làm nhiệm vụ ngày"],
    ["tuan", "Làm nhiệm vụ tuần"],
    ["", "Làm nhiệm vụ chính tuyến & phụ tuyến"],
    ["vuotai", "Vượt ải nhanh"],
    ["", "Vận tiêu nhanh"],
    ["", "Tự động săn Boss thế giới"],
    ["", "Tự động săn Sóc báu"],
    ["", "Tự động báo danh sự kiện"],
  ].forEach(([aN, aO]) => {
    let aP = aN === "vuotai" ? a5(ak) : ak,
      aQ = k({
        chu: aN ? aO : aO + " (Sắp mở)",
        vao: aP,
        tat: !aN,
        onDoi: (aR) => {
          let aS = aD();
          (aR && aE.forEach((aT) => aT.t !== aQ && aT.t.datBat(!1)),
            aS && (aS.chon = aR ? aN : aS.chon === aN ? "" : aS.chon));
        },
      });
    (aN === "vuotai" &&
      (aQ.el.classList.add("mtm-gian", "mtm-xuong"),
      j({ chu: "Thiết lập", kieu: "to", w: 180, h: 80, vao: aP, onBam: () => aJ() }).classList.add(
        "mtm-tl",
      )),
      aN ? aE.push({ t: aQ, khoa: aN }) : aQ.el.classList.add("mtm-sap-mo"));
  }),
    a3.push(() => aE.forEach(({ t: aN, khoa: aO }) => aN.datBat(!!aD() && aD().chon === aO))));
  let aF = 99,
    aG = aK("Thiết lập tự động vượt ải", () =>
      y(aH.map((aN) => ({ id: aN.id, ten: aN.ten, bat: aN.bat, lan: aN.lan }))),
    ),
    aH = [];
  function aI(aN) {
    let aO = new Map(v().map((aP) => [aP.id, aP]));
    ((aH = aN.map((aP) => {
      let aQ = aO.get(aP.id);
      return {
        id: aP.id,
        ten: aP.name,
        bat: !!(aQ && aQ.bat),
        lan: aQ ? Math.max(0, Math.min(aF, aQ.lan | 0)) : 0,
      };
    })),
      aG.cot.replaceChildren(),
      aH.length || g(aG.cot, "Chưa có phó bản nào hỗ trợ tự động vượt ải.", "mtm-gian"));
    for (let aP of aH) {
      let aQ = a5(aG.cot);
      (k({
        chu: aP.ten,
        vao: aQ,
        bat: aP.bat,
        onDoi: (aS) => {
          aP.bat = aS;
        },
      }).el.classList.add("mtm-gian"),
        g(aQ, "Số lần vượt", "mtm-don-vi"));
      let aR = l({
        w: 110,
        h: 80,
        toiDa: 2,
        giaTri: String(aP.lan),
        vao: aQ,
        onDoi: (aS) => {
          let aT = s(aS, aF);
          (aT !== aS && aR.datGiaTri(aT), (aP.lan = parseInt(aT, 10) || 0));
        },
      });
      (aR.el.classList.add("is-giua", "mtm-so"), (aR.input.inputMode = "numeric"));
    }
    aG.mo && aG.cap();
  }
  function aJ() {
    let aN = G.game.trochien;
    (aI(v().map((aO) => ({ id: aO.id, name: aO.ten }))),
      aG.hien(),
      aN && aN.vuotAi && aN.vuotAi.xin());
  }
  (U.on("trochien:phoban", (aN) => {
    aG.mo && aI(aN.phoBans);
  }),
    (ap = h("mbq-hang-nut", ac.noi)),
    j({ chu: z["停止挂机"], kieu: "to", w: 200, h: 80, vao: ap, onBam: () => H.onStop() }),
    j({
      chu: z["开始挂机"],
      kieu: "to",
      w: 200,
      h: 80,
      vao: ap,
      onBam: () => {
        H.onStart(aM.read());
        let aN = aD();
        aN && aN.batTuTick();
      },
    }));
  function aK(aN, aO) {
    let aP = aa(aN, "mtm-pop"),
      aQ = ab(aP.noi);
    ((aP.cot = aQ.cot),
      (aP.cap = aQ.cap),
      j({
        chu: "Xác nhận",
        kieu: "vang",
        w: 240,
        h: 80,
        vao: h("mbq-hang-nut mtm-giua", aP.noi),
        onBam: () => {
          (aO && aO(), aP.an());
        },
      }));
    let aR = aP.hien;
    return (
      (aP.hien = () => {
        (aR(), aQ.cap());
      }),
      aP
    );
  }
  function aL() {
    (av.an(), aw.an(), aG.an());
  }
  let aM = {
    root: ac.el,
    body: ac.el,
    get visible() {
      return ac.mo;
    },
    open() {
      (ac.hien(), aq(am));
    },
    close() {
      (ac.an(), aL());
    },
    setCharSkills(aN) {
      Y = aN.map((aQ) => ({ value: aQ.id, show: aQ.name }));
      let aO = (aQ) => Y.some((aR) => aR.value === aQ),
        aP = X.charSkill != null ? X.charSkill : 50000;
      ((a1 = aO(aP) ? aP : aO(50000) ? 50000 : Y.length ? Y[0].value : null), a4());
    },
    setRideSkills(aN) {
      ((a0 = aN.map((aO) => ({ value: aO.id, show: aO.name }))),
        (a2 =
          aN.length && X.mountSkill != null && a0.some((aO) => aO.value === X.mountSkill)
            ? X.mountSkill
            : null),
        a4());
    },
    write(aN) {
      ((X = { ...aN }), a4());
    },
    read() {
      let aN = { ...X };
      for (let aO of ["hpType", "mpType", "spType"]) aN[aO] = [1, 2].includes(aN[aO]) ? aN[aO] : 2;
      ((aN.charSkill = a1 !== null ? a1 : aN.charSkill || 50000),
        a2 !== null && (aN.mountSkill = a2));
      for (let aP of Object.keys(aN)) typeof aN[aP] == "boolean" && (aN[aP] = aN[aP] ? 1 : 0);
      return aN;
    },
  };
  return aM;
}
export { zt as dung };
