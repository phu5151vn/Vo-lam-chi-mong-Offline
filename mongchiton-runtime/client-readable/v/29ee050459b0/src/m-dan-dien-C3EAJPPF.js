import {
  a as d,
  b as e,
  c as f,
  d as g,
  e as h,
  f as i,
  g as l,
  i as m,
} from "./chunk-SQFYRXZQ.js";
import { a as n } from "./chunk-HXJYDMZV.js";
import "./chunk-6L6UKGVE.js";
import "./chunk-JVBNFMXD.js";
import "./chunk-JXYCFMD2.js";
import { c as o, f as p } from "./chunk-6W54ZZM5.js";
import {
  A as r,
  C as s,
  D as t,
  G,
  O as u,
  R as v,
  T as w,
  r as x,
  s as y,
  v as z,
  w as A,
  z as B,
} from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { a as D } from "./chunk-5CGN6LVN.js";
import { B as E, C as H, D as I, a as L } from "./chunk-RPVXSAR3.js";
import { b as N, q as O } from "./chunk-WK56O7VB.js";
import "./chunk-XPMXVCOU.js";
import "./chunk-D5GGIKYQ.js";
import "./chunk-3P34ON5Y.js";
import "./chunk-WKYB46DC.js";
import "./chunk-JCWZ3BKM.js";
import "./chunk-7ANFNOD6.js";
import "./chunk-G4B32ENP.js";
import { a as S, c as T } from "./chunk-6FNWBOG3.js";
import "./chunk-PZ2RIQ5K.js";
import "./chunk-SQGTAHHV.js";
import "./chunk-P25YD67K.js";
import "./chunk-6XJ2E2W6.js";
import "./chunk-HROAJWRT.js";
import "./chunk-UHNAHVYH.js";
import "./chunk-KWP3NJEU.js";
import { m as V } from "./chunk-PI46AC43.js";
import "./chunk-77CHULEZ.js";
import "./chunk-NOBUJN2N.js";
import "./chunk-YHLXW6RY.js";
import { k as a0 } from "./chunk-LJXN6APE.js";
import "./chunk-QFW2SN56.js";
import { i as a1 } from "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
var j = "rgb(255, 186, 47)",
  yt = [
    ["攻击", "atk"],
    ["防御", "def"],
    ["暴击", "crit"],
    ["闪避", "dodge"],
    ["生命上限", "hp"],
  ],
  it = [
    ["school", "schoolSkills", "门派武学包含："],
    ["gangster", "gangsterSkills", "江湖绝学包含："],
    ["others", "otherSkills", "其他绝学包含："],
  ],
  Et = 74.3,
  mt = () => null;
function Lt(a2, a3, a4, a5) {
  let a6 = mt(),
    a7 =
      a6 && a6.tipModel
        ? a6.tipModel({ id: a3.id, isDanTian: 1, level: 1, isLearn: a4 ? 1 : 0 })
        : null;
  return a7
    ? n(a2, a7, a5)
    : v({
        neo: a2,
        w: 400,
        dong: [
          { chu: a3.name, mau: j },
          { chu: a3.desc, kieu: "mo-ta" },
        ],
        xuyen: a5,
      });
}
function Dt(a2) {
  let a3 = [],
    a4 = null;
  for (let a5 of N(T(H, [S.GREEN, S.ORANGE, S.PURPLE]), S.WHITE))
    a5.text === "\x0a"
      ? (a4 = null)
      : a5.text.trim() &&
        (a4 || ((a4 = { chu: "", kieu: "mo-ta", mau: a5.color }), a3.push(a4)),
        (a4.chu += a5.text));
  v({ neo: a2, w: 400, dong: a3 });
}
var Nt = (a2) =>
  String(L[a2] || "")
    .replace(/<[^>]*>/g, "")
    .trim();
function Ft(a2) {
  let a3 = {};
  a2.bus.emit("attr:m-noi", a3);
  let a4 = {};
  if ((a2.bus.emit("meridian:m-noi", a4), !a3.panel || !a4.dantian)) return;
  (a2.addStyle("css/m/kinh-mach.css"), (mt = () => a2.game.skillBar || null));
  let { dantian: a5, wuxuedan: a6, cx: a7 } = a4,
    a8 = $t(a5, a7),
    a9 = wt(a5, a8);
  (Mt(a6, a7), At(a3.panel, a5, a7, a8, a9));
}
function Kt(a2, a3) {
  let a4 = a3.view("dantian");
  return a4
    ? (a2.addStyle("css/m/kinh-mach.css"),
      (mt = () => a2.game.skillBar || null),
      At(a3.panel, a4.m.page, a4.m.cx, { dongNeuMo() {} }, { dong() {} }),
      !0)
    : !1;
}
function At(a2, a3, a4, a5, a6) {
  let a7 = r({
    tieuDe: "Thuộc tính",
    x: 86,
    y: 51,
    w: 1108,
    h: 625,
    tieuDeW: 385,
    ten: "mkm-dd",
    onDong: () => a2.close(),
  });
  (t({ x: 94, y: 132, w: 1088, h: 534, vao: a7.el }), f(a7.el, "dd-nen", 291, 141, 880, 516));
  let a8 = y(x("div", "mkm-the"), { x: 0, y: 0, w: 0, h: 0 });
  a7.el.append(a8);
  let a9 = d(a7),
    aa = null,
    ab = [],
    ac = () => {
      ((a8.textContent = ""),
        (ab = [...a2.root.querySelectorAll(".cp-menu > .cp-menu-btn")].filter(
          (az) => !az.classList.contains("hidden"),
        )));
      let aw = [...a2.root.querySelectorAll(".wp-tabs > button")].filter(
          (az) => !az.classList.contains("hidden"),
        ),
        ax = (az) => (az.textContent || "").trim();
      aa = s({
        ds: ab.map(ax),
        x: 104,
        y: 142,
        kieu: "trai",
        vao: a8,
        onChon: (az) => ab[az] && ab[az].click(),
      });
      let ay = s({
        ds: aw.map(ax),
        x: aw.length > 2 ? 369 : 459.5,
        y: 84,
        kieu: "ngang",
        vao: a8,
        onChon: (az) => {
          (aw[az].click(), ay.datChon(0));
        },
      });
      ay.datChon(
        Math.max(
          0,
          aw.findIndex((az) => az.classList.contains("is-down")),
        ),
      );
    },
    ad = y(x("div", "mkm-dd-phim mkm-bam"), { x: 306, y: 156, w: 359, h: 359 });
  ((a3.movie.style.left = "0px"),
    (a3.movie.style.top = "7px"),
    (a3.movie.style.transformOrigin = "0 0"),
    (a3.movie.style.transform = "scale(1.67)"),
    (a3.closed.style.left = "0px"),
    (a3.closed.style.top = "150px"),
    (a3.closed.style.width = "359px"));
  let ae = (aw, ax, ay, az) => {
    ((aw.style.left = ax + "px"),
      (aw.style.top = ay + "px"),
      (aw.style.transformOrigin = "0 0"),
      (aw.style.transform = "scale(" + az + ")"));
  };
  (ae(a3.qiRight.img, 73 * 1.67, 7 + 34 * 1.67, 1.67),
    ae(a3.qiRightWife.img, 47 * 1.67, 7 + 75 * 1.67, 1.67),
    ad.append(a3.movie, a3.qiRight.img, a3.qiRightWife.img, a3.closed),
    a7.el.append(ad));
  let af = y(x("div", "mkm-dd-khi mkm-bam"), { x: 740, y: 162, w: 100, h: 70 });
  (ae(a3.qiLeftWife.img, 42 * 0.7, 0, 0.7),
    ae(a3.qiLeftBox, 0, 0, 0.7),
    af.append(a3.qiLeftWife.img, a3.qiLeftBox),
    a7.el.append(af));
  let ag = g(a7.el, "Luồng Khí", "mkm-ngoc mkm-giua mkm-bam", 700, 145, 180, 27);
  ((ag.dataset.vlTap = "1"), (ad.dataset.vlTap = "1"), (af.dataset.vlTap = "1"));
  for (let aw of [ag, ad, af])
    (aw.addEventListener("click", () => Dt(aw)),
      aw.addEventListener("contextmenu", (ax) => {
        (ax.preventDefault(), Dt(aw));
      }));
  g(a7.el, I.attr.replace(/[:\s]+$/, ""), "mkm-ngoc mkm-giua", 690, 229, 200, 27);
  let ah = yt.map((ax, ay) => ({
    ten: g(a7.el, "", "mkm-ngoc", 689, 260.5 + 28 * ay, 90, 27),
    so: g(a7.el, "", "mkm-vang mkm-giua mkm-so", 784, 260.5 + 28 * ay, 108, 27),
  }));
  g(a7.el, I.skill.replace(/[:\s]+$/, ""), "mkm-ngoc mkm-giua", 690, 404, 200, 27);
  let ai = String(L["Dantian#所有门派武学江湖绝学其他绝学"]),
    aj = [...ai.matchAll(/<u>([^<]+)<\/u>/g)].map((ax) => ax[1]),
    ak = (/\+\$\d+ (\S+)/.exec(ai) || [0, ""])[1],
    al = it.map((ax, ay) => {
      let az = g(a7.el, aj[ay] || "", "mkm-xanh mkm-gach mkm-bam", 689, 435.5 + 28 * ay, 109, 27);
      return (
        (az.dataset.vlTap = "1"),
        { ten: az, so: g(a7.el, "", "mkm-vang mkm-giua mkm-so", 803, 435.5 + 28 * ay, 89, 27) }
      );
    }),
    am = null;
  (al.forEach(({ ten: ax }, ay) =>
    ax.addEventListener("click", () => am && Bt(ax, a4, am, it[ay])),
  ),
    g(a7.el, Nt("Dantian#丹田等级对应可学新武学（需秘籍书）："), "mkm-vang", 312, 539, 840, 27));
  let an = Array.from({ length: 8 }, (ax, ay) =>
      o({ x: 312 + ay * Et, y: 575.5, vao: a7.el, khe: 14 }),
    ),
    ao = () => {
      let ax = a3.cfg && a3.cfg.levels[a3.viewLevel() - 1];
      return ax ? a3.cfg.skills.slice(0, Math.max(0, ax.maxSkill)) : [];
    };
  an.forEach((ax, ay) =>
    w(ax.el, (az) => {
      let aA = ao()[ay];
      return aA ? Lt(ax.el, aA, !!a3.st && (a3.st.learned & (1 << ay)) !== 0, az) : null;
    }),
  );
  let ap = p({
    x: 935,
    y: 160,
    w: 220,
    h: 291,
    dongCao: 43,
    kieu: "tron",
    vao: a7.el,
    veDong: (ax, ay, az) => {
      (az.classList.add("mkm-dong"),
        ay < ap.xong && (az.classList.add("is-xong"), az.append(x("span", "mkm-tick"))),
        az.append(x("span", "mkm-dong-ten", ax)));
    },
    onChon: (ax, ay) => a3.setView(ay + 1),
  });
  ((ap.xong = 0), ap.el.classList.add("mkm-ds"));
  let aq = "";
  g(a7.el, I.intro.replace(/\n/g, "\x20"), "mkm-slab mkm-reu mkm-deu mkm-wrap", 925, 456, 225, 100);
  let ar = G({
    kieu: "to",
    ct: "dantian.nangtang",
    chu: I.start,
    x: 937.5,
    y: 562,
    onBam: () => a3.openDrawer(),
    vao: a7.el,
  });
  function as() {
    let ax = a3.cfg,
      ay = a3.st;
    if (e(a7, a9, !!(ax && ay), a4.readOnly)) {
      (ah.forEach((aE) => {
        ((aE.ten.textContent = ""), (aE.so.textContent = ""));
      }),
        al.forEach((aE) => {
          aE.so.textContent = "";
        }),
        (am = null),
        an.forEach((aE, aF) => {
          let aG = ax && ax.skills[aF];
          (aE.el.classList.toggle("hidden", !aG),
            aE.datDo(aG ? { hinh: O(aG.icon), tat: !0, nhan: aG.name } : {}));
        }));
      return;
    }
    let az = a3.viewLevel(),
      aA = ax.levels[az - 1];
    if (!aA) return;
    let aB = ax.top + ":" + ay.level;
    (aB !== aq &&
      ((aq = aB),
      (ap.xong = ay.level),
      ap.datDs(
        Array.from({ length: ax.top }, (aE, aF) => E[aF] || ax.levels[aF].name),
        !0,
      )),
      ap.datChon(az - 1),
      ap.cuonToi(az - 1));
    let aC = yt.filter(([, aE]) => aA[aE] > 0);
    (ah.forEach((aE, aF) => {
      ((aE.ten.textContent = aC[aF] ? L[aC[aF][0]] : ""),
        (aE.so.textContent = aC[aF] ? "+" + aA[aC[aF][1]] : ""));
    }),
      (am = aA),
      al.forEach((aE, aF) => {
        aE.so.textContent = "+" + aA[it[aF][0]] + "\x20" + ak;
      }));
    let aD = ao();
    (an.forEach((aE, aF) => {
      let aG = aD[aF];
      aE.el.classList.toggle("hidden", !ax.skills[aF]);
      let aH = (ay.learned & (1 << aF)) !== 0;
      aE.datDo(aG ? { hinh: O(aG.icon), tat: !aH, nhan: aG.name } : {});
    }),
      ar.datTat(a3.upBtn.disabled));
    for (let aE of ah.map((aF) => aF.ten)) m(aE);
  }
  let au = () => a2.visible && !a3.root.classList.contains("hidden") && h(a2);
  function av() {
    let ax = au();
    if ((a2.root.classList.toggle("mkm-an-dd", ax), ax)) {
      a7.mo || (ac(), a7.hien());
      let ay = ab.findIndex((az) => az.classList.contains("is-down"));
      (aa.datChon(Math.max(0, ay)), as());
    } else a7.mo && (a7.an(), a5.dongNeuMo(), a6.dong(), a2.visible && a1(a2.root));
  }
  (i(a3, "render", a0(as)),
    new MutationObserver(av).observe(a2.root, {
      attributes: !0,
      attributeFilter: ["class"],
      subtree: !0,
    }),
    av());
}
function Bt(a2, a3, a4, [, a5, a6]) {
  let a7 = (a4[a5] || []).map((aa) => a3.skillName(aa)).filter(Boolean),
    a8 = v({ neo: a2, w: 400, dong: [{ chu: Nt(a6), mau: j }] }),
    a9 = x("div", "mkm-ds-luoi");
  for (let aa of a7) a9.append(x("span", "mkm-ds-ten", "[" + aa + "]"));
  (a8.noiDung.append(a9), a8.datCho());
}
function $t(a2, a3) {
  let a4 = a2.drawer,
    a5 = B({ ten: "mkm-dd-pa", an: !0 });
  (a5.append(x("div", "mk-che mkm-toi")),
    f(a5, "pa-nen", 385.25, 65, 461.5, 350),
    f(a5, "pa-tieu", 482, 41, 268, 60),
    f(a5, "dd-chu", 537.75, 48, 156.5, 41));
  let a6 = y(x("div", "mkm-abs"), { x: 0, y: -107, w: 0, h: 0 });
  a5.append(a6);
  let a7 = z(A(x("button", "mk-close mkm-xh-dong"), 80, 80));
  ((a7.type = "button"),
    a7.setAttribute("aria-label", "Đóng"),
    a7.addEventListener("click", () => a4.close()),
    y(a7, { x: 811, y: 34 }),
    a5.append(a7),
    t({ x: 409, y: 219, w: 414, h: 236, vao: a6 }));
  for (let ak of [233, 273]) a6.append(y(x("div", "mkm-ocell"), { x: 631, y: ak, w: 182, h: 30 }));
  let a8 = g(a6, "", "mkm-cam mkm-giua", 405, 233, 100, 27),
    a9 = o({ x: 425, y: 260, vao: a6 }),
    aa = 0;
  (V(a9.el, () => (aa ? { id: aa } : null)),
    g(a6, I.need.replace(/[:\s]+$/, ""), "mkm-ngoc", 521, 235, 105, 27));
  let ab = g(a6, "", "mkm-xanh mkm-o", 641, 235, 172, 27);
  g(a6, I.odds.replace(/[:\s]+$/, ""), "mkm-ngoc mkm-nhan-pa", 521, 275, 120, 27);
  let ac = g(a6, "", "mkm-vang mkm-so", 641, 275, 172, 27);
  g(a6, I.zhufu.replace(/[:\s]+$/, ""), "mkm-ngoc", 521, 313, 105, 27);
  let ad = u({ x: 632, y: 323, w: 181, h: 8, chu: "so", vao: a6 }),
    ae = y(x("div", "mkm-abs mkm-slab mkm-loi"), { x: 425, y: 352, w: 368, h: 57 });
  a6.append(ae);
  for (let al of I.zhufuTip.split("\x0a")) {
    let am = x("div", "mkm-loi-dong");
    (am.append(x("span", "", al)), ae.append(am));
  }
  let af = G({
      kieu: "to",
      chu: I.start,
      x: 411,
      y: 425,
      onBam: () => a4.startBtn.click(),
      vao: a6,
    }),
    ag = G({ kieu: "to", chu: I.auto, x: 621, y: 425, onBam: () => ah.xinTuDong(), vao: a6 });
  y(ae, { y: 341 });
  let ah = {
      el: a5,
      xinTuDong: () => a4.toggleAuto(),
      dongNeuMo: () => {
        a4.visible && a4.close();
      },
      tenVatPham: () => a8.textContent,
    },
    ai = l(a5);
  function aj() {
    let an = a2.cfg,
      ao = a2.st,
      ap = a2.root && !a2.root.classList.contains("hidden") && a4.visible,
      aq = an && ao ? an.levels[ao.level - 1] : null;
    if (!ap || !aq) {
      ai.ra();
      return;
    }
    let ar = an.items.get(aq.itemId),
      as = aq.itemName || (ar ? ar.name : ""),
      au = aq.itemCount,
      av = a3.countItem(aq.itemId);
    ((a8.textContent = as),
      m(a8),
      (aa = aq.itemId),
      a9.datDo({ hinh: ar ? O(ar.icon) : "", so: av >= 0 ? av : "", tat: av === 0 }),
      (ab.textContent = "[" + as + "] x " + au),
      ab.classList.toggle("mkm-do", av >= 0 && av < au),
      m(ab),
      (ac.textContent = aq.rate / 100 + "%"),
      ad.datGiaTri(ao.lucky, aq.luckyMax));
    for (let aw of ae.children) m(aw);
    (af.datChu(a4.startBtn.textContent),
      af.datTat(a4.startBtn.disabled),
      ag.datChu(a4.autoBtn.textContent),
      ag.datTat(a4.autoBtn.disabled),
      ai.vao() && a1(a5));
  }
  return (
    i(a2, "renderDrawer", a0(aj)),
    new MutationObserver(aj).observe(a4.root, {
      attributes: !0,
      subtree: !0,
      childList: !0,
      characterData: !0,
    }),
    new MutationObserver(aj).observe(a2.root, { attributes: !0, attributeFilter: ["class"] }),
    ah
  );
}
function wt(a2, a3) {
  let a4 = a2.drawer,
    a5 = B({ ten: "mkm-dd-hoi", an: !0 });
  ((a5.dataset.stack = "modal"),
    (a5.style.zIndex = "55"),
    a5.append(x("div", "mk-che")),
    f(a5, "hoi-nen", 319.25, 430, 593.5, 272));
  let a6 = g(a5, "", "mkm-slab mkm-hoi-do", 376, 450, 476, 27),
    a7 = g(a5, "", "mkm-slab mkm-hoi-ds", 376, 487, 476, 108),
    a8 = () => a5.classList.add("hidden");
  return (
    new MutationObserver(() => {
      a4.visible || a8();
    }).observe(a4.root, { attributes: !0, attributeFilter: ["class"] }),
    G({
      kieu: "to",
      chu: "Xác Nhận",
      x: 409,
      y: 605,
      onBam: () => {
        (a8(), a4.visible && a4.toggleAuto());
      },
      vao: a5,
    }),
    G({ kieu: "to", chu: "Hủy Bỏ", x: 619, y: 605, onBam: a8, vao: a5 }),
    (a3.xinTuDong = () => {
      if (a4.auto) {
        a4.toggleAuto();
        return;
      }
      ((a6.textContent =
        "Muốn tự động dùng [" + a3.tenVatPham() + "] trong túi để tăng cấp Đan Điền?"),
        a7.replaceChildren(),
        [
          "Dừng tự động tăng khi:",
          "1. Đạo cụ tăng trong túi đã dùng hết.",
          "2. Tăng cấp Đan Điền thành công đến cấp tiếp theo.",
          "3. Thử tăng bằng tay hoặc tiếp tục tăng tự động.",
        ].forEach((a9, aa) => {
          (aa > 0 && a7.append(document.createElement("br")), a7.append(a9));
        }),
        a5.classList.remove("hidden"),
        a1(a5),
        m(a6));
    }),
    { dong: a8 }
  );
}
function Mt(a2, a3) {
  let a4 = r({
    tieuDe: "Đan điền võ học đơn",
    x: 37,
    y: 35,
    w: 603,
    h: 677,
    tieuDeW: 300,
    ten: "mkm-dv",
    onDong: () => a2.close(),
  });
  (f(a4.el, "dv-nen", 53, 76, 569, 597.5),
    g(a4.el, "Cấp Đan Điền hiện tại", "mkm-ngoc", 81, 87, 250, 27));
  let a5 = g(a4.el, "", "mkm-ngoc", 380, 87, 218, 27);
  ((a5.style.textAlign = "right"),
    g(
      a4.el,
      "Võ học Đan Điền có thể học với cấp hiện tại",
      "mkm-vang mkm-giua",
      70,
      143.5,
      540,
      27,
    ));
  let a6 = Array.from({ length: 8 }, (ag, ah) =>
    o({
      x: 82 + 65 * ah,
      y: 182.5,
      vao: a4.el,
      khe: 5,
      onBam: () => {
        let ai = a2.skills.children[ah];
        ai && (ai.click(), ae());
      },
    }),
  );
  a6.forEach((ag, ah) =>
    w(ag.el, (ai) => {
      let aj = a2.cfg && a2.cfg.skills[ah];
      return aj ? Lt(ag.el, aj, !!a2.st && (a2.st.learned & (1 << ah)) !== 0, ai) : null;
    }),
  );
  let a7 = (ag) =>
      ag.map(([ah, ai]) => '<span style="color:' + ai + "\x22>" + ah + "</span>").join(""),
    a8 = g(a4.el, "", "mkm-slab mkm-wrap", 72, 292, 539, 50);
  a8.innerHTML = a7([
    ["Đan Điền võ học đơn:\n", j],
    [
      "Có thể học bất kỳ một võ học Đan Điền nào mà không cần đến sách kỹ năng",
      "rgb(244, 237, 138)",
    ],
  ]).replace(/\n/g, "<br>");
  let a9 = g(a4.el, "", "mkm-slab mkm-wrap", 81, 364, 495, 150);
  a9.innerHTML = a7([
    ["Các bước:\n", j],
    [
      "1: Hãy chọn một trong những loại võ học Đan Điền chưa học\n2: Sau khi chọn, nhấp nút Bắt đầu học, sẽ được học ngay\nTrong quá trình học sẽ không mất bất kỳ sách Kỹ Năng Đan Điền nào, nhưng sẽ mất 1 Đan Điền Võ Học Đơn",
      "rgb(244, 237, 138)",
    ],
  ]).replace(/\n/g, "<br>");
  let aa = o({ x: 308, y: 540, vao: a4.el }),
    ab = 0;
  V(aa.el, () => (ab ? { id: ab } : null));
  let ac = g(a4.el, "", "mkm-slab mkm-giua", 72, 604, 540, 27),
    ad = G({
      ct: "dantian.vohoc",
      kieu: "to",
      chu: L["学习"],
      x: 239,
      y: 635,
      onBam: () => a2.learn(),
      vao: a4.el,
    });
  function ae() {
    let ag = a2.cfg,
      ah = a2.st;
    if (!ag || !ah || !a4.mo) return;
    a5.textContent = "";
    let ai = E[Math.max(1, ah.level) - 1] || "",
      [aj, ak] = /^(Cấp \d+) (\[.*\])$/.exec(ai) ? [RegExp.$1, RegExp.$2] : [ai, ""];
    a5.append(x("span", "mkm-ngoc", aj + "\x20"), x("span", "mkm-xanh", ak));
    let al = a2.skills.children.length;
    a6.forEach((ar, as) => {
      let au = as < al ? ag.skills[as] : null;
      (ar.el.classList.toggle("hidden", !au),
        au &&
          ar.datDo({
            hinh: O(au.icon),
            tat: (ah.learned & (1 << as)) === 0,
            chon: a2.picked === au,
            nhan: au.name,
          }));
    });
    let am = ag.items.get(ag.itemPill);
    ab = ag.itemPill;
    let an = a3.countItem(ag.itemPill);
    aa.datDo({ hinh: am ? O(am.icon) : "", so: an >= 0 ? an : "", tat: an === 0 });
    let ao = a2.picked,
      ap = ao ? ag.skills.indexOf(ao) : -1,
      aq = ap >= 0 && (ah.learned & (1 << ap)) !== 0;
    ((ac.textContent = ao
      ? ao.name + ":\x20" + (aq ? D["OrderListRender#已学"] : D["OrderListRender#未学"])
      : ""),
      ac.classList.toggle("mkm-xanh", !!ao && aq),
      ac.classList.toggle("mkm-do-nhat", !!ao && !aq),
      ad.datTat(a2.learnBtn.disabled));
  }
  (i(a2, "render", ae), i(a2, "paintPill", ae));
  let af = () => {
    (a2.win.root.classList.toggle("mkm-an-dv", a2.visible),
      a2.visible !== a4.mo && (a2.visible ? (a4.hien(), ae()) : a4.an()));
  };
  new MutationObserver(af).observe(a2.win.root, { attributes: !0, attributeFilter: ["class"] });
}
export { Ft as dung, Kt as dungXem };
