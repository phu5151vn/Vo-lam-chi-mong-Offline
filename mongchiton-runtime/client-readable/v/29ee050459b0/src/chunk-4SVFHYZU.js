import { e as c, f as d } from "./chunk-6W54ZZM5.js";
import {
  C as e,
  E as h,
  G as i,
  O as j,
  P as m,
  R as n,
  r as o,
  s as p,
  t as q,
  u as r,
  v as s,
  w as t,
  z as u,
} from "./chunk-UM5DAVOV.js";
import { b as x, d as y } from "./chunk-Y4HCLIUF.js";
import { a as E, c as F, d as J } from "./chunk-OIG7TE4W.js";
import { a as L } from "./chunk-7VKXULTS.js";
import { i as Y } from "./chunk-ENOQP7AN.js";
var Q = (() => {
    let a0 = {};
    for (let a1 = 0; a1 < 6; a1++)
      ((a0[1 + a1] = [304.5, 152 + 72 * a1]), (a0[7 + a1] = [629.5, 152 + 72 * a1]));
    return ((a0[13] = [468.5, 512]), (a0[14] = [360.5, 584.5]), a0);
  })(),
  T = 1.6;
function O(a0, a1, a2, a3, a4, a5) {
  let a6 = p(o("div", "mnv-i mnv-i-" + a1), { x: a2, y: a3, w: a4, h: a5 });
  return (a0.append(a6), a6);
}
function g(a0, a1, a2, a3, a4, a5, a6) {
  let a7 = p(o("div", "mnv-t " + (a2 || ""), a1), { x: a3, y: a4, w: a5, h: a6 });
  return (a0.append(a7), a7);
}
function Z(a0) {
  (O(a0, "nen", 293, 141, 880, 516), O(a0, "trai", 293, 141, 404, 516));
  let a1 = p(o("div", "mnv-hinh"), { x: 498 - 115 * T, y: 480 - 260 * T, w: 0, h: 0 });
  a1.style.transform = "scale(" + T + ")";
  let a2 = p(o("div", "mnv-trang-bi"), { x: 0, y: 0, w: 0, h: 0 });
  return (a0.append(a1, a2), { hinhNv: a1, trangBi: a2 });
}
function nn(a0, a1, a2, a3 = {}) {
  let a4 = [],
    a5 = a3.dongCao || 37,
    a6 = d({
      x: a1,
      y: a3.y || 229,
      w: 225 + c + 4,
      h: a3.h || 222,
      dongCao: a5,
      ds: a2,
      vao: a0,
      veDong: (a7, a8, a9) => {
        a9.classList.add("mnv-dong");
        let aa = o("span", "mnv-dong-nhan", a7.nhan);
        if ((a9.append(aa), a7.kieu === "thanh")) {
          let ab = j({ x: a3.thanhX || 112, y: (a5 - 8) / 2, giaTri: 0, toiDa: 1, vao: a9 });
          a4[a8] = { datChu: () => {}, thanh: ab };
        } else {
          let ac = o("span", "mnv-dong-gt");
          (a9.append(ac),
            ac.addEventListener("click", () => {
              ac.scrollWidth > ac.clientWidth + 1 &&
                n({ neo: ac, w: 260, dong: [{ chu: ac.textContent }] });
            }),
            (a4[a8] = {
              el: ac,
              datChu: (ad, ae) => {
                ((ac.textContent = ad),
                  (ac.title = ad),
                  (ac.dataset.mau = ae || a7.kieu || "chu"),
                  ac.classList.toggle("mnv-so-lon", ad.includes("\x0a")));
              },
            }));
        }
      },
    });
  return ((a4.el = a6.el), a4);
}
function tn(a0) {
  let a1 = u({ ten: "mnv-so", an: !0 }),
    a2 = p(o("div", "mnv-abs"), { x: a0.x, y: a0.y, w: 305, h: 421 });
  (a1.append(a2), O(a2, "so-nen", -3.75, 0, 312.5, 421), O(a2, "so-tieu-de", 47, 0, 212, 60));
  let a3 = p(o("div", "mnv-so-td"), { x: 47, y: 9, w: 212, h: 42 }),
    a4 = q("Tăng sức mạnh", "tieu-de");
  (a3.append(a4), a2.append(a3));
  let a5 = g(a2, "", "mnv-ngoc mnv-giua", 0, 80, 305, 27),
    a6 = g(a2, "0", "mnv-so-gt mnv-giua", 35, 133, 236, 27),
    a7 = s(t(o("button", "mk-close mnv-so-dong"), 80, 80));
  ((a7.type = "button"),
    a7.setAttribute("aria-label", "Đóng"),
    p(a7, { x: 261, y: -4 }),
    a2.append(a7));
  let a8 = "",
    a9 = 0,
    aa = () => {
      a6.textContent = a8 === "" ? "0" : a8;
    },
    ab = () => a1.classList.add("hidden");
  a7.addEventListener("click", ab);
  let ac = (ae, af, ag, ah) => {
      let ai = s(
        t(o("button", "mnv-phim" + (/^\d$/.test(ae) ? " mnv-phim-so" : ""), ae), 68, 39, {
          x: 16,
          y: 15,
        }),
      );
      ((ai.type = "button"),
        p(ai, { x: af, y: ag, w: 68, h: 39 }),
        ai.addEventListener("click", ah),
        a2.append(ai));
    },
    ad = [35, 119, 203];
  for (let ae = 1; ae <= 9; ae++)
    ac(String(ae), ad[(ae - 1) % 3], 186 + 54 * Math.floor((ae - 1) / 3), () => {
      let af = (a8 + ae).replace(/^0+/, "");
      ((a8 = String(Math.min(Number(af), a9))), aa());
    });
  return (
    ac("Xoá", ad[0], 348, () => {
      ((a8 = a8.slice(0, -1)), aa());
    }),
    ac("0", ad[1], 348, () => {
      a8 !== "" && ((a8 = String(Math.min(+(a8 + "0"), a9))), aa());
    }),
    ac(L["确定"], ad[2], 348, () => {
      (ab(), a0.onDongY(Number(a8) || 0));
    }),
    {
      el: a1,
      mo(af, ag, ah = 0, ai = "") {
        (ai && r(a4, ai),
          (a5.textContent = ""),
          a5.append(o("span", "", af + ":\x20"), o("span", "mnv-vang", String(ag))),
          (a9 = Math.max(0, ag)),
          (a8 = ah > 0 ? String(Math.min(ah, a9)) : ""),
          aa(),
          a1.classList.remove("hidden"),
          Y(a1));
      },
      an: ab,
    }
  );
}
function en(a0) {
  let a1 = u({ ten: "mnv-khac", an: !0 });
  ((a1.dataset.stack = "modal"), (a1.style.zIndex = "54"));
  let a2 = p(o("div", "mnv-abs"), { x: 0, y: 0, w: 1280, h: 720 });
  (a2.addEventListener("pointerdown", () => a1.classList.add("hidden")), a1.append(a2));
  let a3 = h({ x: 645, y: 163, w: 350, h: 542, kieu: "toi", vao: a1 });
  a3.addEventListener("pointerdown", (ac) => ac.stopPropagation());
  let a4 = s(t(o("button", "mk-close"), 80, 80));
  ((a4.type = "button"),
    a4.setAttribute("aria-label", "Đóng"),
    a4.addEventListener("click", () => a1.classList.add("hidden")),
    a3.append(a4));
  let a5 = (ac) => ac - 645,
    a6 = (ac) => ac - 163,
    a7 = (ac, ad = 27) => {
      let ae = p(o("div", "mnv-khac-dong"), { x: a5(665), y: a6(ac), w: 310, h: ad });
      a3.append(ae);
    };
  g(a3, L["战纹属性"], "mnv-ngoc", a5(665), a6(173), 310, 27);
  let a8 = [];
  (["攻击增强比例", "伤害反弹比例", "忽视防御比例", "伤害减免比例"].forEach((ac, ad) => {
    let ae = 200 + 27 * ad;
    (a7(ae, ad === 3 ? 54 : 27),
      g(a3, L[ac], "mnv-cam", a5(665), a6(ae), 170, 27),
      a8.push([
        g(a3, "", "mnv-trang mnv-phai mnv-so", a5(835), a6(ae), 55, 27),
        g(a3, "", "mnv-xanh mnv-phai mnv-so", a5(890), a6(ae), 55, 27),
      ]));
  }),
    g(a3, L["抵抗加成"], "mnv-ngoc", a5(665), a6(345), 310, 27));
  let a9 = [
    "爆击伤害减免比例",
    "暗器伤害减免比例",
    "抵抗对方暗器几率",
    "抵抗对方弓箭几率",
    "抵抗丹田武学几率",
  ].map((ac, ad) => {
    let ae = 372 + 27 * ad;
    return (
      a7(ae),
      g(a3, L[ac], "mnv-cam", a5(665), a6(ae), 170, 27),
      g(a3, "", "mnv-trang mnv-phai mnv-so", a5(835), a6(ae), 55, 27)
    );
  });
  (g(a3, L["拥有声望点数"], "mnv-ngoc", a5(665), a6(517), 310, 27),
    a7(544),
    g(a3, L["襄阳城战声望"], "mnv-cam", a5(665), a6(544), 170, 27));
  let aa = g(a3, "", "mnv-trang mnv-phai mnv-so", a5(835), a6(544), 110, 27);
  i({
    kieu: "nho",
    chu: L["城战声望商店"],
    x: a5(665),
    y: a6(645),
    w: 150,
    tat: !a0.onShop,
    khe: { x: 10 },
    onBam: () => a0.onShop && a0.onShop(),
    vao: a3,
  });
  let ab = i({
    kieu: "nho",
    chu: L["MyConsort#弹出详细资料"],
    x: a5(825),
    y: a6(645),
    w: 150,
    khe: { x: 10 },
    onBam: () => a0.onDetail && a0.onDetail(),
    vao: a3,
  });
  return (
    a0.onDetail || ab.classList.add("hidden"),
    {
      el: a1,
      get mo() {
        return !a1.classList.contains("hidden");
      },
      dat(ac, ad, ae) {
        (a8.forEach(([af, ag], ah) => {
          ((af.textContent = ac && ac[2 * ah] > 0 ? "+" + ac[2 * ah] + "%" : ""),
            (ag.textContent = ac && ac[2 * ah + 1] > 0 ? "+" + ac[2 * ah + 1] + "%" : ""));
        }),
          a9.forEach((af, ag) => (af.textContent = x((ad || [])[ag] || 0))),
          (aa.textContent = String(ae || 0)));
      },
      hien() {
        a1.classList.remove("hidden");
      },
      an() {
        a1.classList.add("hidden");
      },
    }
  );
}
function an() {
  let a0 = u({ ten: "mnv-bo", an: !0 });
  ((a0.dataset.stack = "none"), (a0.style.zIndex = "56"));
  let a1 = p(o("div", "mnv-abs"), { x: 0, y: 0, w: 1280, h: 720 });
  (a1.addEventListener("pointerdown", () => a0.classList.add("hidden")), a0.append(a1));
  let a2 = h({ x: 667, y: 10, w: 470, h: 700, kieu: "toi", vao: a0 });
  (a2.addEventListener("pointerdown", (a4) => a4.stopPropagation()),
    g(a2, E["【组合套装自动激活效果列表】"], "mnv-cam mnv-giua", 20, 10, 430, 27));
  let a3 = d({
    x: 20,
    y: 47,
    w: 430 + c + 4,
    h: 643,
    dongCao: 27,
    kieu: "tron",
    ds: [],
    vao: a2,
    veDong: (a4, a5, a6) => {
      a6.classList.add("mnv-bo-dong");
      for (let a7 of a4) {
        let a8 = o("span", "", a7.text);
        ((a8.dataset.mau = a7.mau), a6.append(a8));
      }
    },
  });
  return (
    a3.el.classList.add("mnv-bo-ds"),
    {
      el: a0,
      hien(a4) {
        let a5 = [],
          a6 = !1;
        for (let a7 of J(a4)) {
          let a8 = a7[0].color;
          if (a7.length === 2) {
            let a9 = a8 === "#ffff00";
            a5.push([
              { text: a7[0].text, mau: a9 ? "vang" : "ngoc" },
              { text: "\x20" + a7[1].text, mau: a9 ? "xanh" : "xam" },
            ]);
          } else
            a8 === "#b0e0e6"
              ? (a5.push([{ text: a7[0].text, mau: a6 ? "vang" : "cam" }]), (a6 = !0))
              : a5.push([{ text: a7[0].text, mau: a8 === "#5c5c5c" ? "toi" : "xanh" }]);
        }
        (a3.datDs(a5), a0.classList.remove("hidden"));
      },
      an() {
        a0.classList.add("hidden");
      },
    }
  );
}
var G = {
    "cp-fdetail-head": 38,
    "cp-fdetail-note": 34,
    "cp-fdetail-line": 34,
    "cp-fdetail-none": 32,
  },
  R = 10;
function V(a0) {
  let a1 = 0,
    a2 = u({ ten: "mnv-ct", an: !0 });
  ((a2.dataset.stack = "none"), (a2.style.zIndex = "57"));
  let a3 = p(o("div", "mnv-abs"), { x: 0, y: 0, w: 1280, h: 720 });
  (a3.addEventListener("pointerdown", () => a0.close()), a2.append(a3));
  let a4 = h({ x: 330, y: 10, w: 620, h: 700, kieu: "toi", vao: a2 });
  (a4.addEventListener("pointerdown", (a7) => a7.stopPropagation()),
    g(a4, L["MyConsort#弹出详细资料"], "mnv-cam mnv-giua", 20, 10, 530, 27));
  let a5 = s(t(o("button", "mk-close mnv-ct-nut"), 80, 80));
  ((a5.type = "button"),
    a5.setAttribute("aria-label", "Đóng"),
    p(a5, { x: 576, y: -4 }),
    a5.addEventListener("click", () => a0.close()),
    a4.append(a5));
  let a6 = d({
    x: 20,
    y: 60,
    w: 580 + c,
    h: 630,
    rong: 552,
    thanh: { x: 580, y: 20, h: 610 },
    dongCao: 34,
    kieu: "tron",
    ds: [],
    vao: a4,
    veDong: (a7, a8, a9) => {
      (a9.classList.add("mnv-ct-dong", ...a7.cls.replace(/cp-fdetail-/g, "mnv-ct-").split("\x20")),
        a9.classList.toggle("mnv-ct-cuoi", !!a7.cuoi),
        a9.classList.toggle(
          "mnv-ct-tiep",
          a7.cls === "cp-fdetail-line" &&
            a6.rows.length > 0 &&
            a6.rows[a6.rows.length - 1].classList.contains("mnv-ct-line"),
        ));
      let aa = G[a7.cls] + (a7.cls === "cp-fdetail-line" && a7.sub ? 20 : 0) + (a7.cuoi ? R : 0);
      ((a9.style.height = aa + "px"),
        a9.append(o("span", "mnv-ct-trai", a7.left)),
        a7.sub && a9.append(o("span", "mnv-ct-phu", a7.sub)),
        a7.right !== void 0 && a9.append(o("span", "mnv-ct-phai", a7.right)),
        (a1 += aa));
    },
  });
  return (
    a6.el.classList.add("mnv-ct-ds"),
    {
      el: a2,
      get mo() {
        return !a2.classList.contains("hidden");
      },
      hien() {
        ((a1 = 0),
          a6.datDs(y(a0.lines), !0),
          a6.vs.update(a1, !0),
          a2.classList.remove("hidden"),
          Y(a2));
      },
      an() {
        a2.classList.add("hidden");
      },
    }
  );
}
function on(a0) {
  let a1 = V(a0),
    a2 = (a3, a4) => {
      let a5 = a0[a3].bind(a0);
      a0[a3] = (...a6) => {
        let a7 = a5(...a6);
        return (a4(), a7);
      };
    };
  return (
    a2("render", () => {
      a0.visible && (a0.root.classList.add("mnv-an"), a1.hien());
    }),
    a2("close", () => a1.an()),
    a1
  );
}
function sn(a0, a1) {
  let a2 = m({ x: 560, y: 151, cap: 1, vao: a0 });
  return (
    (a2.el.dataset.vlTap = "1"),
    a2.el.classList.add("mnv-sao-cham"),
    t(a2.el, 58, 57, { x: 10, y: 6 }),
    a2.el.addEventListener("click", a1),
    { el: a2.el, dat: (a3) => a2.datCap(F(a3) + 1) }
  );
}
function cn(a0, a1, a2, a3) {
  let a4 = p(o("div", "mnv-the"), { x: 0, y: 0, w: 0, h: 0 });
  a0.append(a4);
  let a5 = (a7) => (a7.textContent || "").trim(),
    a6 = 70;
  return {
    get buoc() {
      return a6;
    },
    dung() {
      a4.textContent = "";
      let a7 = a1().filter((ab) => !ab.classList.contains("hidden")),
        a8 = a2().filter((ab) => !ab.classList.contains("hidden")),
        a9 = e({
          ds: a7.length ? a7.map(a5) : [L["基础"]],
          x: 104,
          y: 142,
          kieu: "trai",
          vao: a4,
          onChon: (ab) => {
            (a3(a7[ab]), a9.datChon(0));
          },
        });
      a6 = a9.buoc;
      let aa = e({
        ds: a8.length ? a8.map(a5) : [L["角色"]],
        x: a8.length > 2 ? 369 : 459.5,
        y: 84,
        kieu: "ngang",
        vao: a4,
        onChon: (ab) => {
          (a3(a8[ab]), aa.datChon(0));
        },
      });
    },
  };
}
export { O as a, g as b, Z as c, nn as d, tn as e, en as f, an as g, on as h, sn as i, cn as j };
