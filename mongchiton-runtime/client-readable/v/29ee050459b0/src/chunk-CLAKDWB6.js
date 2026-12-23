import { a as d, b as e } from "./chunk-JVBNFMXD.js";
import { c as f, d as g } from "./chunk-6W54ZZM5.js";
import {
  A as h,
  B as i,
  C as j,
  D as k,
  E as l,
  G as m,
  K as n,
  N as o,
  W as p,
  r as q,
  s as r,
  w as s,
} from "./chunk-UM5DAVOV.js";
import { a as t, c as u, d as v, e as w } from "./chunk-VCEALJVB.js";
import { b as x } from "./chunk-MCIXRWYT.js";
import { a as y } from "./chunk-IERPFVGK.js";
import { e as z } from "./chunk-OONJQ7AF.js";
import { f as B } from "./chunk-Y43BGIS7.js";
import { l as D } from "./chunk-NYNBJRZB.js";
import { a as H } from "./chunk-VJNV44KA.js";
import { d as I } from "./chunk-ASOPM3FN.js";
import { C as J, K, y as L, z as O } from "./chunk-QMGGJAR7.js";
import { a as R, b as S } from "./chunk-NR7G7JTR.js";
import { i as T } from "./chunk-HROAJWRT.js";
import { a as U } from "./chunk-UHNAHVYH.js";
import { m as V } from "./chunk-PI46AC43.js";
import { d as W, f as Y } from "./chunk-77CHULEZ.js";
import { c as Z, g as a0 } from "./chunk-QFW2SN56.js";
import { j as a1 } from "./chunk-ENOQP7AN.js";
import { x as a2 } from "./chunk-DUIZS5LM.js";
var oe = [
    { chu: "Đồng", tip: "copper", hinh: "/art/program526/skin/ui.tse/ui.ico.money.copper.png" },
    { chu: "TPoint", key: "gold", hinh: "/art/program526/skin/ui.tse/ui.ico.money.silver.png" },
    {
      chu: "TPoint khóa",
      tip: "locked",
      key: "locked",
      hinh: "/art/program526/skin/ui.tse/ui.ico.money.lijin.png",
    },
  ],
  _ = 653,
  P = 35,
  ie = 81,
  ae = 79;
function De(a3, a4, a5) {
  let a6 = a3.el.querySelector(":scope > .mk-che");
  if (!a6) return;
  let a7 = () => {
      if (!a6.isConnected) {
        a8.disconnect();
        return;
      }
      let a9 = a6.getBoundingClientRect(),
        aa = a6.offsetWidth / (a9.width || 1),
        ab = "M0 0H" + a6.offsetWidth + "V" + a6.offsetHeight + "H0Z";
      for (let ac of [a4.root, a4.root2]) {
        let ad = ac.getBoundingClientRect();
        !ac.classList.contains("hidden") &&
          ad.width > 0 &&
          (ab +=
            "M" +
            (ad.left - a9.left) * aa +
            "\x20" +
            (ad.top - a9.top) * aa +
            "h" +
            ad.width * aa +
            "v" +
            ad.height * aa +
            "h" +
            -ad.width * aa +
            "Z");
      }
      if (a5 && Date.now() < a5.het) {
        let af = a5.el.getBoundingClientRect();
        af.width > 0 &&
          (ab +=
            "M" +
            (af.left - a9.left) * aa +
            "\x20" +
            (af.top - a9.top) * aa +
            "h" +
            af.width * aa +
            "v" +
            af.height * aa +
            "h" +
            -af.width * aa +
            "Z");
      }
      a6.style.clipPath = "path(evenodd, '" + ab + "\x27)";
    },
    a8 = new MutationObserver(a7);
  for (let a9 of [a4.root, a4.root2])
    a8.observe(a9, { attributes: !0, attributeFilter: ["style", "class"], childList: !0 });
  (a7(), a5 && setTimeout(a7, Math.max(0, a5.het - Date.now()) + 5));
}
function E(a3, a4, a5, a6, a7, a8, a9) {
  let aa = r(q("div", "mhl-chu " + (a5 || ""), a4), { x: a6, y: a7, w: a8, h: a9 });
  return (a3.them(aa), aa);
}
function Ut(a3) {
  a3.cs.insertBefore(l({ x: 0, y: 46, w: a3.w, h: a3.h - 46, kieu: "toi" }), a3.cs.children[1]);
}
function le() {
  let a3 = null,
    a4 = () => {
      a3 && (a3.huy(), (a3 = null));
    };
  function a5(a6) {
    a4();
    let a7 = h({
      ...a6,
      hoaVan: !1,
      ten: a6.ten || "mhl-hop",
      onDong: () => {
        (a4(), a6.onDong && a6.onDong());
      },
    });
    return (
      (a7.el.dataset.stack = "modal"),
      (a7.el.style.zIndex = "54"),
      a7.el.insertBefore(q("div", "mk-che"), a7.el.firstChild),
      (a3 = a7),
      a7
    );
  }
  return { cuaSoHoi: a5, dongHop: a4 };
}
function se(a3) {
  let a4 = a3.dx || 0,
    a5 = a3.dy || 0,
    a6 = h({
      tieuDe: "",
      x: a3.x != null ? a3.x : 684,
      y: a3.y != null ? a3.y : 184,
      w: 450,
      h: a3.h || 424,
      tieuDeW: 250,
      hoaVan: !1,
      ten: a3.ten || "mhl-mo-rong",
    });
  a3.nenToi && Ut(a6);
  let a7 = (aj, ak, al, am, an, ao) => E(a6, aj, ak, al + a4, am + a5, an, ao),
    a8 = a7("", "mhl-chu-vien", 704, 208, 410, 27);
  k({ x: 725.5 + a4, y: 245 + a5, w: 123, h: 184, vao: a6.el });
  let a9 = a7("", "mhl-chu-cam", 729.5, 245, 115, 54),
    aa = f({ x: 757 + a4, y: 299 + a5, vao: a6.el }),
    ab = a7("", "mhl-dem", 742, 362, 90, 15),
    ac = { itemId: 0, have: 0 };
  V(aa.el, () => (ac.itemId > 0 ? { id: ac.itemId, count: Math.max(ac.have, 1) } : null));
  let ad = m({
    kieu: "nho",
    chu: a3.text.buy,
    x: 736.5 + a4,
    y: 379 + a5,
    w: 100,
    vao: a6.el,
    onBam: () => a3.onMua(ac.itemId),
  });
  a7(a3.text.how, "mhl-chu-cam", 858.5, 245, 234, 27);
  let af = a7("", "mhl-chu-ngoc mhl-trai", 858.5, 277, 234, 108);
  a6.them(r(q("div", "mhl-ke"), { x: 704 + a4, y: 438.5 + a5, w: 410, h: 1 }));
  let ag = a7("", "mhl-chu-cam", 704, 449, 410, 27),
    ah = a7("", "mhl-chu-xanh", 704, 476, 410, 27),
    ai = m({
      kieu: "to",
      chu: a3.text.ok,
      x: 704 + a4,
      y: 523 + a5,
      w: 200,
      vao: a6.el,
      onBam: () => a3.onDongY(),
    });
  return (
    m({
      kieu: "to",
      chu: a3.text.cancel,
      x: 914 + a4,
      y: 523 + a5,
      w: 200,
      vao: a6.el,
      onBam: () => a3.onHuy(),
    }),
    {
      w: a6,
      ve(aj) {
        ((ac = aj),
          a6.tieuDe(aj.title),
          (a8.textContent = aj.need),
          a8.classList.toggle("is-thieu", !aj.enough),
          (a9.textContent = aj.name),
          aa.datDo({ hinh: aj.def ? R(aj.def.icon) : "", tat: !aj.enough, nhan: aj.name }),
          (ab.textContent = aj.have + "/" + aj.needN),
          ad.classList.toggle("hidden", aj.hideMua),
          (af.textContent = aj.ways.join("\x0a")),
          (ag.textContent = aj.ask),
          (ah.textContent = aj.gain),
          ai.datTat(!aj.enough));
      },
    }
  );
}
function Me(a3) {
  let a4 = a3.game && a3.game.items;
  if (!a4 || !a4.bag || !a4.store || !a4.actions) return;
  a3.addStyle("css/m/hanh-ly.css");
  let { bus: a5 } = a3,
    a6 = a4.bag,
    a7 = a4.store,
    a8 = a4.actions,
    a9 = a4.tooltip,
    aa = a4.prompt,
    ab = a6.ui.expand,
    ac = { gold: 0, locked: 0 };
  a5.on("wallet:state", (aY) => {
    ((ac.gold = Number(aY && aY.gold) || 0), (ac.locked = Number(aY && aY.locked) || 0), aI());
  });
  let ad = 0,
    af = null,
    ag = null,
    ah = { slot: 0, el: null },
    ai = (aY) => a7.pageStart(Math.floor(aY / L)) + (aY % L),
    aj = () => !!(a4.picking && a4.picking());
  function ak(aY) {
    let aZ = a7.slots.get(ai(aY)),
      b0 = aZ ? a7.def(aZ.id) : void 0;
    if (!aZ || !b0) return {};
    let b1 = a8.unfit(b0);
    return {
      hinh: R(b0.icon),
      lon: S(b0.iconBig),
      so: aZ.count,
      pc: aZ.quality >= 2 ? aZ.quality : "",
      khoa: !!aZ.bind && !b1,
      nhan: b0.name,
      hetHan: K(aZ),
    };
  }
  function al(aY) {
    let aZ = Date.now();
    aY.cells.forEach((b0, b1) => {
      let b2 = ai(aY.trang * L + b1),
        b3 = a7.slots.get(b2),
        b4 = b3 ? a7.def(b3.id) : void 0;
      ((b0.el.dataset.slot = b3 ? String(b2) : ""),
        b0.el.classList.toggle("mhl-unfit", !!b4 && a8.unfit(b4)),
        b0.el.classList.toggle(
          "mhl-hong",
          !!(b4 && b4.kind === J && b3.durMax > 0 && b3.dur <= 0),
        ));
      let b5 = b0.el.querySelector(".mhl-cd"),
        b6 = b3 ? a7.cooldownLeft(b3.id, aZ) : 0;
      if ((b5 && b5.anim && (b5.anim.cancel(), (b5.anim = null)), b6 > 0)) {
        b5 || ((b5 = q("div", "mhl-cd")), b0.el.append(b5));
        let b7 = Math.max((a7.cooldowns.get(b3.id) || {}).total || b6, b6);
        typeof b5.animate == "function" &&
          (b5.anim = b5.animate(I((1 - b6 / b7) * 360), { duration: b6, easing: "linear" }));
      }
    });
  }
  function am(aY, aZ, b0) {
    let b1 = ai(aY);
    ah = { slot: b1, el: b0 };
    let b2 = a6.bagViews[0];
    ((b2.slot = b1),
      b2.root.dispatchEvent(
        new MouseEvent("click", {
          bubbles: !0,
          cancelable: !0,
          clientX: aZ.clientX,
          clientY: aZ.clientY,
        }),
      ),
      aN(),
      aM());
  }
  function an(aY, aZ) {
    let b0 = a7.slots.get(aY);
    b0 &&
      a9.show(b0.id, () => a8.describe(aY), 0, 0, {
        anchor: aZ,
        compare: () => a8.describeWorn(aY),
      });
  }
  let ao = (aY, aZ) => (!D(aY) && a6.visible && af && af.mo ? af.cs : aZ),
    ap = a8.press.bind(a8);
  a8.press = (aY, aZ, b0, b1 = null) => {
    if (a8.now() < a8.dcUntil) {
      ap(aY, aZ, b0, b1);
      return;
    }
    a8.dcUntil = a8.now() + B;
    let b2 = ah.slot === aY && ah.el ? ah.el : b1;
    ah = { slot: 0, el: null };
    let b3 = a8.at(aY);
    if (b3) {
      let b4 = a8.menuEntries(aY);
      (!D(aY) &&
        d(b3.def) &&
        !U(e) &&
        b4.push({
          key: "",
          label: "Đặt vào phím tắt",
          action: () => a5.emit("skill:phim-tat", { itemId: b3.it.id }),
        }),
        a9.show(b3.it.id, () => a8.describe(aY), 0, 0, {
          anchor: ao(aY, b2),
          compare: () => a8.describeWorn(aY),
          actions: b4,
        }));
    }
  };
  let aq = null,
    ar = -1,
    as = null,
    au = null,
    av = null,
    aw = null,
    ax = null,
    ay = { has: !1, unlocked: !1 },
    az = [];
  function aA() {
    ((af = h({
      tieuDe: "Hành lý",
      x: _,
      y: P,
      w: 593,
      h: 657,
      tieuDeW: 327,
      ten: "mhl-hanh-ly",
      onDong: () => a6.close(),
    })),
      k({ x: _ + 12, y: P + 63, w: 494, h: 413, vao: af.el }),
      (as = aG(_ + 17, P + 68, null, af.el, ie, ae)),
      (au = i({ x: _ + 512, y: P + 69, w: 66, h: 345, thanhX: 53 })),
      au.el.classList.add("mhl-cot-the"),
      af.them(au.el),
      (av = r(q("div", "mhl-dem-cot"), { x: _ + 512, y: P + 420, w: 66 })),
      af.them(av));
    let aY = r(q("div", "mhl-tien-hang"), { x: _ + 17, y: P + 487, w: 559, h: 92 });
    af.them(aY);
    for (let b0 of oe) {
      let b1 = n({ x: 0, y: 0, hinh: a2(b0.hinh), so: 0, vao: aY });
      ((b1.el.style.width = b1.el.style.height = ""),
        b1.el.classList.add("mhl-chip"),
        b1.el.setAttribute("aria-label", b0.chu),
        b0.tip && (s(b1.el, 170, 46, { y: 9 }), W(b1.el, t[b0.tip]), Y(b1.el)),
        az.push(b1));
    }
    ((aw = m({
      kieu: "nho",
      chu: aD(".mall-bag-withdraw", "Rút Tpoint"),
      w: 150,
      h: 44,
      khe: { y: 20 },
      vao: aY,
      onBam: () => a5.emit("mall:m-rut"),
    })),
      (aw.style.width = aw.style.height = ""),
      aw.classList.add("mhl-rut-nut"),
      [
        ["Sắp xếp", (b2) => aE(b2), 17, 139],
        ["Khóa", () => a5.emit("bagpass:m", { what: "mo" }), 164, 132],
        ["Bán hàng", () => aF(), 304, 146],
        ["Tách", () => a4.pickOnce((b2) => a8.askSplit(b2)), 458, 118],
      ].forEach(([b2, b3, b4, b5], b6) => {
        let b7 = m({
          kieu: "nho",
          chu: b2,
          x: _ + b4,
          y: P + 583,
          w: b5,
          h: 49,
          khe: { x: 8, y: 8, lap: [b6 === 0 ? 0 : 4, b6 === 3 ? 0 : 4] },
          vao: af.el,
          onBam: () => b3(b7),
        });
        (b7.classList.add("mhl-nut-hang", "mhl-nut-chung"),
          (b7.style.lineHeight = "46px"),
          b6 === 1 && ((ax = b7), W(b7, y["输入密码进行解锁"]), aB()));
      }));
    let aZ = a3.game.withdraw;
    (aZ && typeof aZ.onChange == "function" && aZ.onChange(() => aC()), aC());
  }
  function aB() {
    ax && ax.datChu(ay.has ? (ay.unlocked ? "Khóa lại" : "Mở khóa") : "Khóa");
  }
  a5.on("bagpass:state", (aY) => {
    ((ay.has = !!(aY && aY.has)), (ay.unlocked = !!(aY && aY.unlocked)), aB());
  });
  function aC() {
    if (aw) {
      let aY = a3.game.withdraw;
      aw.classList.toggle("hidden", !(aY && aY.state && aY.state.available));
    }
  }
  function aD(aY, aZ) {
    let b0 = a6.body.querySelector(aY);
    return b0 && b0.textContent ? b0.textContent : aZ;
  }
  function aE(aY) {
    (a7.sort(), aY.datTat(!0), setTimeout(() => aY.datTat(!1), 5000));
  }
  function aF() {
    let aY = a6.body.querySelector(".st-bag-mine");
    aY && !aY.classList.contains("hidden") && aY.click();
  }
  function aG(aY, aZ, b0, b1, b2 = 62, b3 = 60) {
    let b4 = g({
      x: aY,
      y: aZ,
      cot: 6,
      hang: 5,
      buocX: b2,
      buocY: b2,
      co: b3,
      tong: a7.pages * L,
      dem: b0,
      layDo: ak,
      vao: b1,
      onBam: (b5, b6) => am(b5, b6, b4.cells[b5 % L].el),
      onGiu: (b5) => an(ai(b5), ao(ai(b5), b4.cells[b5 % L].el)),
      keo: {
        loai: "tui",
        slotOf: ai,
        duocKeo: () =>
          !aj() &&
          !a8.ui.sellMode() &&
          !(a8.ui.move && a8.ui.move.from() !== 0) &&
          !document.querySelector(".mk-frame.mdq-kham:not(.hidden)"),
        batDau: () => {
          a9.hideNow();
        },
        nhan: (b5, b6, b7) => {
          b5 === "tui"
            ? a8.dropOn(b6, b7)
            : b5 === "kho" &&
              a3.game.depot &&
              a3.game.depot.store.slots.has(b6) &&
              a3.game.depot.store.fetch(b6, b7);
        },
      },
      onTrang: (b5) => {
        ((ad = b5), aM());
      },
    });
    return b4;
  }
  function aH() {
    let aY = a7.pages;
    if (aY !== ar) {
      ((ar = aY), aq && aq.nodes.forEach((b0) => b0.remove()));
      let aZ = Array.from({ length: aY }, (b0, b1) => String(b1 + 1));
      (aY < O && aZ.push("+"),
        (aq = j({
          ds: aZ,
          x: 0,
          y: 0,
          kieu: "trang",
          buoc: 81,
          w: 66,
          h: 69,
          vao: au.noi,
          onChon: (b0) => {
            if (b0 >= aY) {
              (aq.datChon(ad), ab.show());
              return;
            }
            ((ad = b0), aM());
          },
        })),
        aq.nodes[0].classList.add("mhl-the-dau"),
        aY < O &&
          (aq.nodes[aY].classList.add("mhl-the-them"),
          aq.nodes[aY].setAttribute("aria-label", "Mở rộng")));
    }
    (au.datCao((aq.nodes.length - 1) * 81 + 69), aq.datChon(ad), au.cuonToi(ad * 81, 69));
  }
  function aI() {
    az.length !== 0 && (az[0].datSo(a7.copper), az[1].datSo(ac.gold), az[2].datSo(ac.locked));
  }
  let aJ = null,
    aK = null;
  function aL() {
    ((ag = h({
      tieuDe: "Chọn vật phẩm",
      x: 448,
      y: 139,
      w: 420,
      h: 439,
      tieuDeW: 327,
      ten: "mhl-chon",
      onDong: () => {
        (a4.pickOnce(null), a6.close());
      },
    })),
      k({ x: 468, y: 180, w: 380, h: 318, vao: ag.el }),
      (aJ = aG(473, 185, null, ag.el)));
    let aY = m({
      kieu: "nho",
      chu: "Sắp xếp",
      x: 468,
      y: 518,
      w: 97.5,
      vao: ag.el,
      onBam: () => aE(aY),
    });
    m({
      kieu: "nho",
      chu: "Tách",
      x: 750.5,
      y: 518,
      w: 97.5,
      vao: ag.el,
      onBam: () => a4.pickOnce((b0) => a8.askSplit(b0)),
    });
    let aZ = (b0, b1, b2) => {
      let b3 = r(q("button", "mhl-mui " + b0), { x: b1, y: 520.5, w: 17.5, h: 35 });
      ((b3.type = "button"),
        b3.setAttribute("aria-label", b2 < 0 ? "Trang trước" : "Trang sau"),
        s(b3, 17.5, 35, { x: 15 }),
        b3.addEventListener("click", () => {
          ((ad = Math.max(0, Math.min(a7.pages - 1, ad + b2))), aM());
        }),
        ag.them(b3));
    };
    (aZ("mhl-mui-trai", 585.5, -1),
      aZ("mhl-mui-phai", 713, 1),
      (aK = r(q("div", "mhl-trang-o"), { x: 618, y: 523, w: 80, h: 30 })),
      ag.them(aK));
  }
  function aM() {
    if (a6.visible) {
      ad = Math.max(0, Math.min(a7.pages - 1, ad));
      for (let aY of [as, aJ]) aY && (aY.datTong(a7.pages * L), aY.sangTrang(ad), al(aY));
      if (af && af.mo) {
        aH();
        let aZ = 0,
          b0 = a7.pageStart(ad);
        for (let b1 = 0; b1 < L; b1++) aZ += a7.slots.has(b0 + b1) ? 1 : 0;
        ((av.textContent = aZ + "/" + L), aI());
      }
      aK && (aK.textContent = ad + 1 + "/" + a7.pages);
    }
  }
  function aN() {
    if (a6.visible) {
      if (aj()) {
        (ag || aL(), af && af.an(), ag.hien(), (ag.el.style.translate = ""));
        let aY = document.querySelector(".hn-win:not(.hidden)"),
          aZ = ag.el.parentElement;
        if (aY && aZ && aZ.offsetWidth) {
          let b0 = Math.max(
              ...[...aY.querySelectorAll(".mk-cs, .mk-close")].map(
                (b3) => b3.getBoundingClientRect().right,
              ),
            ),
            b1 = ag.cs.getBoundingClientRect(),
            b2 = Math.min(
              Math.max(0, b0 + 6 - b1.left),
              Math.max(0, window.innerWidth - 4 - b1.right),
            );
          ag.el.style.translate =
            b2 > 0 ? b2 / (aZ.getBoundingClientRect().width / aZ.offsetWidth || 1) + "px 0" : "";
        }
      } else (af || aA(), ag && ag.an(), af.hien());
    }
  }
  ((a6.open = () => {
    (!a6.visible && T()) || (a6.visible || (ad = 0), (a6.visible = !0), aN(), aM());
  }),
    (a6.close = () => {
      a6.visible && ((a6.visible = !1), af && af.an(), ag && ag.an(), a6.afterClose());
    }),
    (a6.toggle = () => {
      let aY = aj() ? ag : af;
      a6.visible && aY && aY.mo && !a1(aY.el) ? a6.close() : a6.open();
    }));
  let aO = a4.pickOnce;
  ((a4.pickOnce = (aY) => {
    (aO(aY), aN(), aM());
  }),
    a7.onChange((aY) => {
      (aY === "bag" || aY === "defs" || aY === "cooldown" || aY === "self" || aY === "expand") &&
        aM();
    }));
  let { cuaSoHoi: aP, dongHop: aQ } = le(),
    aR = aa.hide.bind(aa);
  ((aa.hide = () => {
    (aQ(), aR());
  }),
    (aa.ask = (aY) => {
      let aZ = Math.max(1, Math.floor(aY.max)),
        b0 = Math.min(aZ, Math.max(1, Math.floor(aY.value || 1)));
      if (aY.stepMax != null) {
        let b3 = aP({ tieuDe: aY.title, x: 660, y: 268, w: 450, h: 228, tieuDeW: 220 });
        E(b3, aY.text, "mhl-chu-ngoc", 690, 315, 394, 27);
        let b4 = o({ x: 777, y: 352, w: 110, khe: 10, min: 1, max: aZ, giaTri: b0, vao: b3.el });
        (s(b4.el.children[1], 110, 39, { x: 10, y: 40 }),
          m({
            kieu: "to",
            chu: "Đồng Ý",
            x: 682,
            y: 411,
            w: 200,
            khe: { x: 10, lap: [0, 5] },
            vao: b3.el,
            onBam: () => {
              let b5 = b4.giaTri;
              (aQ(), aY.onOk(b5));
            },
          }),
          m({
            kieu: "to",
            chu: "Hủy",
            x: 892,
            y: 411,
            w: 200,
            khe: { x: 10, lap: [5, 0] },
            vao: b3.el,
            onBam: () => aQ(),
          }),
          b3.hien());
        return;
      }
      let b1 = aP({ tieuDe: aY.title, x: 450, y: 263, w: 450, h: 256, tieuDeW: 300 });
      (k({ x: 470, y: 302, w: 410, h: 111, vao: b1.el }),
        E(b1, aY.text, "mhl-chu-vang", 478, 305, 394, 44));
      let b2 = o({ x: 565, y: 351, w: 110, khe: 10, min: 1, max: aZ, giaTri: b0, vao: b1.el });
      (s(b2.el.children[1], 110, 39, { x: 10, y: 40 }),
        m({
          kieu: "vang",
          chu: "Đồng ý",
          x: 505.5,
          y: 434,
          w: 150,
          vao: b1.el,
          onBam: () => {
            let b5 = b2.giaTri;
            (aQ(), aY.onOk(b5));
          },
        }),
        m({ kieu: "to", chu: "Hủy", x: 695.5, y: 434, w: 150, vao: b1.el, onBam: () => aQ() }),
        b1.hien());
    }),
    (aa.confirm = (aY) => {
      let aZ = aP({ tieuDe: aY.title, x: 404, y: 210, w: 473, h: 300, tieuDeW: 309 });
      if (
        (Ut(aZ),
        k({ x: 424, y: 254, w: 433, h: 151, vao: aZ.el }),
        E(aZ, aY.text, "mhl-chu-vang", 434, 262, 413, 40),
        aY.item)
      ) {
        let b2 = E(aZ, aY.item.name, "", 434, 306, 413, 27);
        b2.style.color = aY.item.color || "";
      }
      aY.info && E(aZ, aY.info, "mhl-chu-xanh", 434, 340, 413, 54);
      let b0 = !1,
        b1 = () => {
          b0 || ((b0 = !0), aQ(), aY.onOk());
        };
      if (
        (aY.swap
          ? (m({
              kieu: "to",
              chu: "Giữ lại",
              x: 431,
              y: 425,
              w: 200,
              vao: aZ.el,
              onBam: () => aQ(),
            }),
            m({
              kieu: "vang",
              chu: "Hủy món",
              x: 650,
              y: 425,
              w: 200,
              vao: aZ.el,
              onBam: b1,
            }).classList.add("mhl-nut-huy"))
          : m({ kieu: "vang", chu: "Đồng ý", x: 541, y: 425, w: 200, vao: aZ.el, onBam: b1 }),
        aZ.hien(),
        aY.enterKey)
      ) {
        let b3 = (b4) => {
          if (!aZ.el.isConnected) {
            window.removeEventListener("keydown", b3, !0);
            return;
          }
          let b5 = b4.target;
          !(b4.code === "Enter" || b4.code === "NumpadEnter" || b4.key === "Enter") ||
            a0() > 0 ||
            (b5 &&
              (b5.tagName === "INPUT" ||
                b5.tagName === "TEXTAREA" ||
                b5.isContentEditable === !0)) ||
            (b4.preventDefault(), b4.stopImmediatePropagation(), b4.repeat || (Z(b4.key), b1()));
        };
        window.addEventListener("keydown", b3, !0);
      }
    }));
  let aS = a8.ui.destroyTip,
    aT = null;
  aS.show = (aY = x) => {
    if ((aS.setText(aY), (aS.visible = !0), aT)) return;
    let aZ = p({
      tieuDe: "【" + H["温馨提示"] + "】",
      chu: aY.split("<br>").join("\x0a"),
      huy: null,
      nenToi: !0,
    });
    ((aT = aZ),
      aZ.then(() => {
        aT === aZ && ((aT = null), (aS.visible = !1));
      }));
  };
  let aU = aS.hide.bind(aS);
  aS.hide = () => {
    let aY = aT;
    ((aT = null), aY && aY.dong(), aU());
  };
  let aV = null;
  ab.show = () => {
    (aV || (aV = aX()), aV.ve(), aV.w.hien());
  };
  let aW = ab.hide.bind(ab);
  ((ab.hide = () => {
    (aV && aV.w.an(), aW());
  }),
    a7.onChange((aY) => {
      aV && aV.w.mo && (aY === "bag" || aY === "defs" || aY === "expand") && aV.ve();
    }));
  function aX() {
    let aY = w(a7),
      aZ = se({
        text: { buy: aY.text.buy, how: aY.text.how, ok: aY.text.ok, cancel: aY.text.cancel },
        onMua: (b0) => a5.emit("mall:quote", { itemId: b0 }),
        onDongY: () => {
          w(a7).enough && (ab.hide(), a7.expand());
        },
        onHuy: () => ab.hide(),
      });
    return {
      w: aZ.w,
      ve() {
        let b0 = w(a7),
          b1 = b0.def ? b0.def.name : "";
        aZ.ve({
          title: b0.text.title,
          need: v(b0.text.need, [b0.page, b0.need, b1]),
          name: b1,
          def: b0.def,
          itemId: b0.itemId,
          have: b0.have,
          needN: b0.need,
          enough: b0.enough,
          hideMua: b0.itemId === u,
          ways: [b0.text.way1, b0.text.way2].concat(b0.normal ? [b0.text.way3] : []),
          ask: v(b0.text.ask, [b0.page]),
          gain: b0.text.gain,
        });
      },
    };
  }
  (a5.on("mount:m-hoc", (aY) => {
    if (!aY || typeof aY.run != "function") return;
    let aZ = aP({
      tieuDe: z("RideSkillStudyPanel#学习坐骑技能"),
      x: 83,
      y: 159,
      w: 444,
      h: 348,
      tieuDeW: 250,
    });
    (E(aZ, z("RideSkillStudyPanel#坐骑学习技能"), "mhl-chu-ngoc", 108, 193, 394, 27),
      k({ x: 103, y: 230, w: 404, h: 83, vao: aZ.el }));
    let b0 = a7.def(aY.id),
      b1 = f({ x: 112.8, y: 240, hinh: b0 ? R(b0.icon) : "", nhan: b0 ? b0.name : "", vao: aZ.el });
    (V(b1.el, () => ({ id: aY.id, count: 1 })),
      E(
        aZ,
        z("RideSkillStudyPanel#确定坐骑学习技能"),
        "mhl-chu-xanh mhl-trai",
        182.8,
        256.5,
        314.5,
        27,
      ),
      E(
        aZ,
        z("RideSkillStudyPanel#坐骑技能学习面板注意1"),
        "mhl-chu-cam mhl-trai",
        108,
        323,
        394,
        81,
      ),
      m({
        kieu: "to",
        chu: z("#确定"),
        x: 100,
        y: 424,
        w: 200,
        vao: aZ.el,
        onBam: () => {
          (aQ(), aY.run());
        },
      }),
      m({ kieu: "to", chu: z("#取消"), x: 310, y: 424, w: 200, vao: aZ.el, onBam: () => aQ() }),
      aZ.hien());
  }),
    a5.on("self:info", () => {
      ah = { slot: 0, el: null };
    }));
}
export { De as a, E as b, Ut as c, le as d, se as e, Me as f };
