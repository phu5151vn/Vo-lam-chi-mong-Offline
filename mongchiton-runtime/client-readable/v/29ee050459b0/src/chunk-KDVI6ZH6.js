import { a as c, b as d, c as e } from "./chunk-6L6UKGVE.js";
import { d as f, g } from "./chunk-6W54ZZM5.js";
import {
  E as i,
  G as j,
  I as k,
  N as l,
  O as m,
  R as n,
  S as o,
  V as p,
  W as q,
  a as r,
  b as s,
  e as t,
  n as u,
  o as v,
  r as w,
  s as x,
  v as y,
  w as z,
  z as A,
} from "./chunk-UM5DAVOV.js";
import { A as B, V as C, a as D, b as E, c as F, n as G } from "./chunk-ITYIC45W.js";
import { G as H } from "./chunk-RPVXSAR3.js";
import { i as I, j as J, k as K, m as L } from "./chunk-KSZHFDRR.js";
import { a as M } from "./chunk-6XJ2E2W6.js";
import { c as N } from "./chunk-PI46AC43.js";
import { a as O } from "./chunk-2M2MKVLJ.js";
import { u as P, v as Q } from "./chunk-NOBUJN2N.js";
import { A as R, e as S, m as T, o as U, p as V, x as W } from "./chunk-LJXN6APE.js";
import { c as X, d as Y } from "./chunk-ENOQP7AN.js";
import { w as Z, x as a0 } from "./chunk-DUIZS5LM.js";
var Qn = "vlcm_mhud_chinh_v1",
  ht = {
    chon: "Chạm một phần tử HUD để chọn",
    cha: "Khung cha",
    luu: "Lưu",
    daLuu: "Đã lưu",
    chep: "Chép vị trí",
    daChep: "Đã chép",
    veZeplin: "Về Zeplin",
    thoat: "Thoát",
    doiThanh: "Dời thanh",
    chuaDoi: "Chưa đổi phần tử nào",
  },
  ni = new Map(c.map((a1) => [a1.id, a1.ax])),
  _t = (() => {
    try {
      return window.localStorage;
    } catch {
      return null;
    }
  })();
function pn(a1, a2) {
  return !(a1 instanceof HTMLElement) || a1 === a2
    ? !1
    : a1.classList.contains("mkh-dk")
      ? !0
      : a2.contains(a1) &&
        [...a1.classList].some(
          (a3) => (a3.startsWith("mkh-") && a3 !== "mkh-nut") || a3 === "hud-event",
        );
}
function Jn(a1, a2) {
  let a3 = [...a1.classList].find((a6) => a6.startsWith("mkh-dk-"));
  if (a3) return a3.slice(4);
  if (a1.classList.contains("hud-event"))
    return (
      "su-kien:" + ([...a1.classList].find((a6) => a6 !== "hud-event" && a6 !== "hidden") || "?")
    );
  let a4 =
      [...a1.classList].find(
        (a6) => a6.startsWith("mkh-") && a6 !== "mkh-nut" && !a6.startsWith("mkh-i-"),
      ) || [...a1.classList].find((a6) => a6.startsWith("mkh-i-")),
    a5 = [...a2.querySelectorAll("." + a4)];
  return a5.length > 1 ? a4 + "#" + (a5.indexOf(a1) + 1) : a4;
}
function yo(a1) {
  return [...a1.childNodes].some((a2) => a2.nodeType === 3 && a2.textContent.trim() !== "");
}
function ei(a1, a2) {
  let a3 = [...a1.classList].find((a6) => a6.startsWith("mkh-dk-"));
  if (a3) return { ax: ni.get(a3.slice(7)) || "l", ay: "b" };
  let a4 = a1;
  for (; a4.parentElement && a4.parentElement !== a2;) a4 = a4.parentElement;
  let a5 = a4.style;
  return {
    ax: a5.right !== "" ? "r" : a5.left.includes("calc") ? "c" : "l",
    ay: a5.bottom !== "" ? "b" : "t",
  };
}
function oi(a1, a2, a3, a4) {
  let a5 = a1.width / a3,
    a6 = a1.height / a3,
    a7 = (a1.left - a2.left) / a3;
  a4.ax === "r"
    ? (a7 = 1280 - (a2.right - a1.right) / a3 - a5)
    : a4.ax === "c" &&
      (a7 = 640 + ((a1.left + a1.right) / 2 - (a2.left + a2.right) / 2) / a3 - a5 / 2);
  let a8 = a4.ay === "b" ? 720 - (a2.bottom - a1.bottom) / a3 - a6 : (a1.top - a2.top) / a3,
    a9 = (aa) => Math.round(aa * 10) / 10;
  return { x: a9(a7), y: a9(a8), w: a9(a5), h: a9(a6) };
}
function ii(a1, a2) {
  let a3 = u().k || 1;
  for (let [a4, a5] of Object.entries(a2)) {
    let a6 = xo(a1, a4);
    a6 && te(a6, a1, a5, a3);
  }
}
function xo(a1, a2) {
  let a3 = null;
  try {
    if (a2.startsWith("dk-"))
      a3 = document.querySelector(".vl-pad .mkh-dk-" + CSS.escape(a2.slice(3)));
    else {
      if (a2.startsWith("su-kien:")) a3 = a1.querySelector(".hud-event." + CSS.escape(a2.slice(8)));
      else {
        let [a4, a5] = a2.split("#");
        a3 = a5
          ? a1.querySelectorAll("." + CSS.escape(a4))[Number(a5) - 1] || null
          : a1.querySelector("." + CSS.escape(a4));
      }
    }
  } catch {
    return null;
  }
  return a3 && pn(a3, a1) && Jn(a3, a1) === a2 ? a3 : null;
}
var fn = new WeakMap(),
  vo = ["translate", "scale", "width", "height", "font-size"];
function It(a1, a2, a3) {
  if (
    (fn.has(a1) ||
      fn.set(
        a1,
        vo.map((a5) => [a5, a1.style.getPropertyValue(a5), a1.style.getPropertyPriority(a5)]),
      ),
    a3)
  ) {
    a1.style.setProperty(a2, a3, "important");
    return;
  }
  let a4 = fn.get(a1).find(([a5]) => a5 === a2);
  a4 && a4[1] ? a1.style.setProperty(a2, a4[1], a4[2]) : a1.style.removeProperty(a2);
}
function te(a1, a2, a3, a4) {
  let a5 = a2.contains(a1),
    a6 = a5 ? 1 : a4,
    a7 = a1.parentElement === a2 ? "var(--mkh-doi, 0px) + " : "";
  if (
    (It(
      a1,
      "translate",
      a3.dx || a3.dy ? "calc(" + a7 + (a3.dx || 0) * a6 + "px) " + (a3.dy || 0) * a6 + "px" : "",
    ),
    !a5)
  ) {
    It(a1, "scale", a3.s && a3.s !== 1 ? String(a3.s) : "");
    return;
  }
  (It(a1, "width", a3.w ? a3.w + "px" : ""),
    It(a1, "height", a3.h ? a3.h + "px" : ""),
    It(a1, "font-size", a3.co ? a3.co + "px" : ""));
}
function si(a1) {
  if (fn.has(a1)) {
    for (let a2 of vo) It(a1, a2, "");
  }
}
function Lo(a1, a2) {
  let a3 = {};
  try {
    let as = _t && JSON.parse(_t.getItem(Qn) || "null");
    as && typeof as == "object" && (a3 = as);
  } catch {}
  let a4 = null,
    a5 = () => ii(a1, a3);
  if (
    (a5(),
    (Object.keys(a3).length > 0 || bo()) && setInterval(() => !a4 && a5(), 1500),
    a2.bus.on("scene:enter", () => setTimeout(a5, 0)),
    !bo())
  )
    return null;
  let a6 = document.documentElement;
  a6.classList.add("mkh-chinh");
  let a7 = w("div", "mkh-chinh-phu"),
    a8 = w("div", "mkh-chinh-hop hidden"),
    a9 = w("div", "mkh-chinh-goc");
  a8.append(a9);
  let aa = w("div", "mkh-chinh-thanh"),
    ab = w("span", "mkh-chinh-nhan", ht.chon),
    ac = (at, au) => {
      let av = w("button", "mkh-chinh-nut", at);
      return (
        (av.type = "button"),
        av.addEventListener("click", (aw) => {
          (aw.stopPropagation(), au(av));
        }),
        aa.append(av),
        av
      );
    },
    ad = w("textarea", "mkh-chinh-json hidden");
  ((ad.readOnly = !0), document.body.append(a7, a8, aa, ad));
  let ae = null,
    af = () => (ae ? Jn(ae, a1) : ""),
    ag = () => u().k || 1,
    ah = (at) => {
      let au = a1.getBoundingClientRect(),
        av = a1.contains(at) ? null : at.closest(".vl-pad"),
        aw = oi(
          at.getBoundingClientRect(),
          av
            ? {
                left: au.left,
                right: au.right,
                top: au.top,
                bottom: av.getBoundingClientRect().bottom,
              }
            : au,
          ag(),
          ei(at, a1),
        ),
        ax = at.closest("[data-mkh-doi]");
      return (ax && (aw.x = Math.round((aw.x - Number(ax.dataset.mkhDoi)) * 10) / 10), aw);
    },
    aj = () => {
      if (!ae || !ae.isConnected) {
        (a8.classList.add("hidden"), (ab.textContent = ht.chon));
        return;
      }
      let at = ae.getBoundingClientRect();
      (Object.assign(a8.style, {
        left: at.left + "px",
        top: at.top + "px",
        width: at.width + "px",
        height: at.height + "px",
      }),
        a8.classList.remove("hidden"));
      let au = ah(ae),
        av = a3[af()],
        aw =
          av && av.co
            ? " cỡ chữ " + av.co
            : yo(ae)
              ? " cỡ chữ " + Math.round(parseFloat(getComputedStyle(ae).fontSize))
              : "";
      ab.textContent = af() + ": x " + au.x + ", y " + au.y + ", w " + au.w + ", h " + au.h + aw;
    },
    ak = (at) => {
      ((ae = at), aj());
    },
    al = (at, au) => {
      ((a7.style.pointerEvents = "none"), a6.classList.add("mkh-chinh-do"));
      let av = document.elementsFromPoint(at, au);
      return (
        a6.classList.remove("mkh-chinh-do"),
        (a7.style.pointerEvents = ""),
        av.find((aw) => pn(aw, a1)) || null
      );
    };
  (a7.addEventListener("pointerdown", (at) => {
    (at.preventDefault(), ad.classList.add("hidden"));
    let au = a9.getBoundingClientRect(),
      av =
        ae &&
        at.clientX >= au.left - 8 &&
        at.clientX <= au.right + 8 &&
        at.clientY >= au.top - 8 &&
        at.clientY <= au.bottom + 8;
    if ((av || ak(al(at.clientX, at.clientY)), !ae)) return;
    let aw = { ...(a3[af()] || {}) },
      ax = ae.getBoundingClientRect();
    ((a4 = {
      co: av,
      x: at.clientX,
      y: at.clientY,
      c: aw,
      r: ax,
      chu: yo(ae),
      trong: a1.contains(ae),
      fs: parseFloat(getComputedStyle(ae).fontSize) || 18,
    }),
      a7.setPointerCapture(at.pointerId));
  }),
    a7.addEventListener("pointermove", (at) => {
      if (!a4 || !ae) return;
      let au = ag(),
        av = (at.clientX - a4.x) / au,
        aw = (at.clientY - a4.y) / au,
        ax = { ...a4.c };
      (a4.co
        ? a4.trong
          ? a4.chu
            ? (ax.co = Math.max(
                6,
                Math.round((a4.fs * (a4.r.height / au + aw)) / (a4.r.height / au)),
              ))
            : ((ax.w = Math.max(4, Math.round(a4.r.width / au + av))),
              (ax.h = Math.max(4, Math.round(a4.r.height / au + aw))))
          : (ax.s = Math.max(
              0.3,
              Math.round((((a4.c.s || 1) * (a4.r.width / au + av)) / (a4.r.width / au)) * 100) /
                100,
            ))
        : ((ax.dx = Math.round((a4.c.dx || 0) + av)), (ax.dy = Math.round((a4.c.dy || 0) + aw))),
        (a3[af()] = ax),
        te(ae, a1, ax, au),
        aj());
    }));
  let am = () => {
    a4 = null;
  };
  (a7.addEventListener("pointerup", am),
    a7.addEventListener("pointercancel", am),
    ac(ht.cha, () => {
      let at = ae && ae.parentElement;
      for (; at && !pn(at, a1);) at = at.parentElement;
      at && ak(at);
    }),
    ac(ht.luu, (at) => {
      try {
        (_t && _t.setItem(Qn, JSON.stringify(a3)), (at.textContent = ht.daLuu));
      } catch {}
      setTimeout(() => (at.textContent = ht.luu), 1200);
    }),
    ac(ht.chep, (at) => {
      let au = an();
      ((ad.value = au), ad.classList.remove("hidden"), ad.select());
      let av = () => {
        ((at.textContent = ht.daChep), setTimeout(() => (at.textContent = ht.chep), 1200));
      };
      navigator.clipboard && window.isSecureContext
        ? navigator.clipboard.writeText(au).then(av, () => document.execCommand("copy") && av())
        : document.execCommand("copy") && av();
    }),
    ac(ht.veZeplin, () => {
      for (let at of [...a1.querySelectorAll("*"), ...document.querySelectorAll(".vl-pad .mkh-dk")])
        pn(at, a1) && si(at);
      a3 = {};
      try {
        _t && _t.removeItem(Qn);
      } catch {}
      (ad.classList.add("hidden"), aj());
    }),
    ac(ht.doiThanh, () => {
      (aa.classList.toggle("o-duoi"),
        ad.classList.toggle("o-duoi", aa.classList.contains("o-duoi")));
    }),
    ac(ht.thoat, () => {
      aq();
    }),
    aa.append(ab));
  function an() {
    let at = {};
    for (let [av, aw] of Object.entries(a3)) {
      let ax = ap(av);
      if (!ax) continue;
      let ay = ah(ax);
      ((at[av] = [ay.x, ay.y, ay.w, ay.h]),
        aw.co ? at[av].push({ co: aw.co }) : aw.s && at[av].push({ phong: aw.s }));
    }
    let au = Object.entries(at).map(
      ([az, aA]) => "\x20\x20" + JSON.stringify(az) + ":\x20" + JSON.stringify(aA),
    );
    return au.length > 0 ? "{\x0a" + au.join(",\x0a") + "\x0a}" : ht.chuaDoi;
  }
  function ap(at) {
    return xo(a1, at);
  }
  function aq() {
    (a7.remove(),
      a8.remove(),
      aa.remove(),
      ad.remove(),
      a6.classList.remove("mkh-chinh"),
      (ae = null));
  }
  window.addEventListener("resize", () => requestAnimationFrame(aj));
  let ar = {
    chon: (at) => ak(ap(at)),
    doi: (at, au) => {
      let av = ap(at);
      return (
        av && ((a3[at] = { ...(a3[at] || {}), ...au }), te(av, a1, a3[at], ag()), ak(av)),
        !!av
      );
    },
    hop: (at) => {
      let au = ap(at);
      return au ? ah(au) : null;
    },
    ten: (at, au) => {
      let av = al(at, au);
      return av ? Jn(av, a1) : "";
    },
    nhan: () => ab.textContent,
    json: an,
    bam: (at) => [...aa.querySelectorAll("button")].find((au) => au.textContent === at)?.click(),
  };
  return ((window.__mkhChinh = ar), ar);
}
function bo() {
  try {
    return new URLSearchParams(window.location.search).get("chinh") === "1";
  } catch {
    return !1;
  }
}
var wo = { x: 10, y: 10 };
function Co(a1) {
  return (a1.addStyle("css/m/cai-dat-dk.css"), { suaBoCuc: ai });
}
var ne = (a1, a2, a3, a4, a5, a6 = "") => {
  let a7 = x(w("div", "mdk-t mdk-nhan " + a6, a2), { x: a3, y: a4, w: a5 });
  return (a1.append(a7), a7);
};
function ai(a1) {
  let { TEXT: a2 } = a1,
    a3 = A({ ten: "mdk-sua-bo-cuc", an: !0, z: 66 });
  (i({ x: 290, y: 4, w: 700, h: 178, kieu: "toi", vao: a3 }),
    a3.append(x(w("div", "mdk-t mdk-huong-dan", a2.editTitle), { x: 300, y: 10, w: 680 })),
    ne(a3, a2.preset, 308, 40, 100));
  let a4 = [];
  for (let aj = 0; aj < a1.PRESETS; aj++)
    a4.push(
      k({
        chu: String(aj + 1),
        x: 412 + aj * 60,
        y: 40,
        khe: wo,
        vao: a3,
        onDoi: () => {
          (a1.setPreset(aj), a5());
        },
      }),
    );
  let a5 = () => a4.forEach((ak, al) => ak.datBat(a1.preset() === al)),
    a6 = [
      [!1, a2.dragOne],
      [!0, a2.dragGroup],
    ].map(([ak, al], am) =>
      k({ chu: al, x: 622 + am * 150, y: 40, khe: wo, vao: a3, onDoi: () => a1.setDrag(ak) }),
    ),
    a7 = (ak) => a6.forEach((al, am) => al.datBat((am === 1) == !!ak));
  a7(!1);
  let a8 = x(w("div", "mdk-t mdk-ten", a2.none), { x: 308, y: 90, w: 220 });
  (a3.append(a8), ne(a3, a2.size, 532, 90, 52));
  let a9 = l({
    x: 584,
    y: 84,
    w: 56,
    kheY: 8,
    ...a1.size,
    buoc: a1.size.step,
    vao: a3,
    onDoi: (ak) => a1.setSize(ak, !0),
  });
  ne(a3, a2.alpha, 752, 90, 50);
  let aa = l({
    x: 802,
    y: 84,
    w: 56,
    kheY: 8,
    ...a1.alpha,
    buoc: a1.alpha.step,
    vao: a3,
    onDoi: (ak) => a1.setAlpha(ak, !0),
  });
  (a9.el.classList.add("mdk-co"), aa.el.classList.add("mdk-ro"));
  let ab = (ak, al, am, an) => {
      let ap = j({
        kieu: "nho",
        chu: ak,
        x: al,
        y: 132,
        w: 160,
        khe: { x: 10, y: 8 },
        vao: a3,
        onBam: am,
      });
      return (ap.classList.add(an), ap);
    },
    ac = ab(a2.stow, 308, a1.stow, "mdk-cat");
  (ab(a2.tray, 478, a1.tray, "mdk-luoi"),
    ab(a2.reset, 648, a1.reset, "mdk-mac-dinh"),
    ab(a2.done, 818, a1.done, "mdk-luu"));
  let ad = w("div", "mdk-chieu hidden");
  (a3.append(ad), i({ x: 290, y: 188, w: 550, h: 74, kieu: "toi", vao: ad }));
  let ae = [],
    af = f({
      x: 304,
      y: 200,
      cot: 7,
      hang: 1,
      co: 50,
      buocX: 58,
      tong: 0,
      vao: ad,
      layDo: (ak) => ({ hinh: ae[ak].icon, chon: ae[ak].on, nhan: ae[ak].name }),
      onBam: (ak) => ae[ak] && ae[ak].pick(),
    }),
    ag = null,
    ah = j({
      kieu: "nho",
      chu: a2.empty,
      x: 718,
      y: 205,
      w: 110,
      khe: { x: 10 },
      vao: ad,
      onBam: () => ag && ag(),
    });
  return (
    ah.classList.add("mdk-bo-trong"),
    {
      root: a3,
      get mo() {
        return !a3.classList.contains("hidden");
      },
      hien: () => a3.classList.remove("hidden"),
      an: () => a3.classList.add("hidden"),
      markDrag: a7,
      sync: () => a5(),
      hienChon(ak) {
        ((a8.textContent = ak.label),
          a9.datGiaTri(ak.size),
          a9.datTat(ak.sizeOff),
          aa.datGiaTri(ak.alpha),
          ac.classList.toggle("hidden", !ak.stow),
          ad.classList.toggle("hidden", ak.slot < 0),
          a5());
      },
      veChieu(ak, al) {
        ((ae = ak), (ag = al), ah.classList.toggle("hidden", !al), af.datTong(ak.length));
      },
    }
  );
}
var ci =
    ".mkh button, .mkh-nv, .mkh-chat, .mkh-nvu, .mkh-dk, .mkh-chinh, .mkh-luoi > *, .vl-pad > .vl-ctl",
  To =
    ".hud > .hud-target, .mkh-bo-chon, #ui > :is(.sg-cast, .mount-cast, .ar-cast, .am-bar), #ui > .ico-tips-center > *",
  hi = ci + ",\x20" + To,
  xt = 2,
  ri = 40,
  Mo = 5,
  li = 2,
  mi = (a1, a2) =>
    a1.left < a2.right + xt &&
    a2.left < a1.right + xt &&
    a1.top < a2.bottom + xt &&
    a2.top < a1.bottom + xt,
  Kt = (a1) => a1.getClientRects().length > 0 && getComputedStyle(a1).visibility !== "hidden";
function ui(a1) {
  return [...document.querySelectorAll(hi)]
    .filter((a2) => !a2.closest(".guide-bar") && Kt(a2))
    .map(di)
    .filter((a2) => a2.width > 0 && a2.height > 0 && a2.width < a1.width * 0.9);
}
function ee(a1) {
  let a2 = a1.style.transform;
  if (!a2) return a1.getBoundingClientRect();
  a1.style.transform = "";
  let a3 = a1.getBoundingClientRect();
  return ((a1.style.transform = a2), a3);
}
function di(a1) {
  let a2 = ee(a1);
  if (!a1.matches(".ico-tip") || !a1.offsetWidth) return a2;
  let a3 = getComputedStyle(a1, "::after"),
    a4 = a2.width / a1.offsetWidth,
    [a5, a6, a7, a8] = [a3.left, a3.top, a3.width, a3.height].map(parseFloat);
  if (![a5, a6, a7, a8].every(Number.isFinite)) return a2;
  let a9 = Math.min(a2.left, a2.left + a5 * a4),
    aa = Math.min(a2.top, a2.top + a6 * a4);
  return new DOMRect(
    a9,
    aa,
    Math.max(a2.right, a2.left + (a5 + a7) * a4) - a9,
    Math.max(a2.bottom, a2.top + (a6 + a8) * a4) - aa,
  );
}
function pi(a1, a2) {
  let a3 = a1.parentElement;
  if (!a2 || !a3) return [];
  let a4 = a3.getBoundingClientRect(),
    a5 = a1.getBoundingClientRect(),
    a6 = a5.height / (a1.offsetHeight || a5.height || 1),
    a7 = (window.visualViewport && window.visualViewport.scale) || 1,
    a8 = ri / a7,
    a9 = Math.max(D * a6, a8),
    aa = ui(a4),
    ab = document.querySelector(".mkh-nvu"),
    ac = ab && Kt(ab) ? ee(ab) : null,
    ad = document.querySelector(".mkh-i-kenh"),
    ae = ad && Kt(ad) ? ee(ad) : null,
    af = ac
      ? ac.right + xt + 1 - 25 * a6 + a8 / 2
      : Math.max(a4.left + a8 / 2 - 25 * a6, ae ? (ae.left + ae.right) / 2 - 25 * a6 : a5.left),
    ag = ac ? ac.top - 25 * a6 + a8 / 2 : ae ? ae.bottom + xt + a8 / 2 - 25 * a6 : a5.top,
    ah = [...document.querySelectorAll(".mkh-chat-the, .mkh-chat")]
      .filter(Kt)
      .map((an) => an.getBoundingClientRect().top),
    aj = Math.min(a4.bottom, ...ah) - xt,
    ak = (an, ap) => ({
      left: an + 25 * a6 - a8 / 2,
      top: ap + 25 * a6 - a8 / 2,
      right: an + 25 * a6 + a8 / 2,
      bottom: ap + 25 * a6 + a8 / 2,
    }),
    al = [];
  for (let an = 0; an < li && al.length < Math.min(a2, Mo); an++) {
    let ap = ag;
    for (; al.length < Math.min(a2, Mo);) {
      let aq = ak(af + an * a9, ap);
      if (aq.bottom > aj) break;
      let ar = aa.find((as) => mi(aq, as));
      aq.right <= a4.right && !ar
        ? (al.push({ x: (af + an * a9 - a5.left) / a6, y: (ap - a5.top) / a6 }), (ap += a9))
        : (ap +=
            ar && ar.top <= aq.top && ar.bottom + xt - aq.top < a9
              ? ar.bottom + xt - aq.top + 0.01
              : a9);
    }
  }
  for (; al.length < a2;) al.push({ x: 0, y: 0, an: !0 });
  let am = [...document.querySelectorAll(".tci-box")]
    .filter(Kt)
    .map((as) => as.getBoundingClientRect());
  return (
    am.length &&
      al.forEach((as, at) => {
        let au = { left: a5.left + as.x * a6 + 5 * a6, top: a5.top + as.y * a6 + 5 * a6 },
          av = { left: au.left, top: au.top, right: au.left + 40 * a6, bottom: au.top + 40 * a6 };
        !as.an &&
          am.some(
            (aw) =>
              av.left < aw.right && aw.left < av.right && av.top < aw.bottom && aw.top < av.bottom,
          ) &&
          (al[at] = { ...as, an: !0 });
      }),
    al
  );
}
function So(a1) {
  E(pi);
  let a2 = () => requestAnimationFrame(() => F());
  (addEventListener("resize", () => setTimeout(a2, 350)), a1(a2));
  let a3 = document.querySelector(".mkh-nvu");
  a3 && typeof ResizeObserver == "function" && new ResizeObserver(a2).observe(a3);
  let a4 = document.getElementById("ui");
  if (
    (a4 &&
      a4.addEventListener(
        "transitionend",
        (a6) => a6.target instanceof Element && a6.target.closest(".ico-tips") && a2(),
        !0,
      ),
    a4 && typeof MutationObserver == "function")
  ) {
    let a6 = (a7) => {
      a7.__daiNhac ||
        ((a7.__daiNhac = !0),
        new MutationObserver(a2).observe(a7, {
          attributes: !0,
          attributeFilter: ["style", "class"],
          subtree: !0,
        }));
    };
    (new MutationObserver((a7) => {
      (a7.forEach((a8) =>
        a8.addedNodes.forEach((a9) => a9.classList && a9.classList.contains("tci-wrap") && a6(a9)),
      ),
        a7.some((a8) =>
          [...a8.addedNodes, ...a8.removedNodes].some(
            (a9) => a9.classList && a9.classList.contains("tci-wrap"),
          ),
        ) && a2());
    }).observe(a4, { childList: !0 }),
      a4.querySelectorAll(":scope > .tci-wrap").forEach(a6));
  }
  let a5 = "";
  return (
    setInterval(() => {
      let a7 = [...document.querySelectorAll(To)]
        .filter(Kt)
        .map((a8) => {
          let a9 = a8.getBoundingClientRect();
          return [a9.left, a9.top, a9.right, a9.bottom].map(Math.round).join(",");
        })
        .join(";");
      a7 !== a5 && ((a5 = a7), a2());
    }, 500),
    a2(),
    a2
  );
}
var Eo = 100,
  mt = {
    tip: "Tin bế quan",
    tipPhu: "Ngồi thiền · cưỡi thú · bế quan — không còn nổi che màn",
    tb: "Thông báo",
    tbPhu: "Lời hệ thống tự phát và lời do mình bấm — giữ 100 dòng gần nhất",
    dangNgoi: (a1) => "Đang ngồi thiền — đã ngồi " + a1 + " phút",
    khongNgoi: "Đang không ngồi thiền",
    congDon: "Cộng dồn phiên này: ",
    rong: "Chưa có thông báo.",
    rongTip: "Chưa có tin bế quan.",
    xoa: "Xoá danh sách",
  },
  No = {
    bq: ["Ngồi thiền", "is-bq"],
    he: ["Hệ thống", "is-he"],
    tt: ["Thành tựu", "is-tt"],
    tr: ["Trạng thái", "is-tr"],
    ban: ["Mình bấm", "is-ban"],
    pk: ["Bị tấn công", "is-pk"],
  },
  fi = /( đang tấn công bạn!$|^Bị .+ đánh bại)/,
  qo = (a1) => (a1 < 10 ? "0" : "") + a1,
  gi = (a1) => {
    let a2 = new Date(a1);
    return qo(a2.getHours()) + ":" + qo(a2.getMinutes());
  },
  Bo = (a1) => Math.max(0, Math.round(a1)).toLocaleString("vi-VN");
function ki(a1) {
  if (fi.test(String(a1.text || ""))) return "pk";
  if (a1.noi) return "ban";
  let a2 = String(a1.text || "");
  return /thành tựu/i.test(a2) ? "tt" : a1.type === W || /trạng thái/i.test(a2) ? "tr" : "he";
}
function yi(a1, a2) {
  return a1.beQuan || (a2 && a1.tuCo && !a1.noi && (a1.loai === "exp" || a1.loai === "qi"))
    ? "tip"
    : "tb";
}
function Po({ f: a1, dz: a2, nutHinh: a3, bus: a4 }) {
  R.vaoDanhSach = !0;
  let a5 = { ds: [], moi: 0, demNhip: !1, bq: null, ngoi: !1, batDau: 0, kn: 0, ck: 0 },
    a6 = { ds: [], moi: 0 },
    a7 = "",
    a8 = [864, 784, 644, 644],
    a9 = a3(
      "mkh-tin-i mkh-i-thong-bao mkh-tren-sb",
      { x: a8[0], y: a8[2], w: 44, h: 44, ax: "c", ay: "b" },
      () => at(a7 === "tb" ? "" : "tb"),
    ),
    aa = a3(
      "mkh-tin-i mkh-i-tin-bq mkh-tren-sb",
      { x: a8[1], y: a8[3], w: 44, h: 44, ax: "c", ay: "b" },
      () => at(a7 === "tip" ? "" : "tip"),
    );
  (a9.setAttribute("aria-label", mt.tb), aa.setAttribute("aria-label", mt.tip));
  let ab = w("span", "mkh-tin-so hidden"),
    ac = w("span", "mkh-tin-so hidden");
  (a9.append(ab), aa.append(ac));
  let ad = (av, aw, ax) => {
      let ay = a2(w("div", "mkh-tin mk-hop-meo mk-meo hidden " + av), {
        x: 420,
        y: 106,
        w: 440,
        h: 330,
        ax: "c",
        ay: "b",
      });
      ((ay.style.left = "max(calc(50% - 220px), 433px)"),
        (ay.style.right = "max(calc(50% - 220px), 436px)"),
        (ay.style.width = "auto"),
        ay.append(w("div", "mkh-tin-tieu", aw), w("div", "mkh-tin-phu", ax)));
      let az = j({ kieu: "x", nhan: "Đóng", onBam: () => at("") });
      return (az.classList.add("mkh-tin-x"), ay.append(az), a1.append(ay), ay);
    },
    ae = ad("is-tip", mt.tip, mt.tipPhu),
    af = w("div", "mkh-tin-the mkh-tin-phien"),
    ag = w("div", "mkh-tin-the mkh-tin-bq hidden"),
    ah = w("div", "mkh-tin-bq-chu"),
    aj = j({ kieu: "nho", w: 220, chu: "", onBam: () => a5.bq && a5.bq.nhan && a5.bq.nhan() });
  (aj.classList.add("mkh-tin-bq-nut"), ag.append(ah, aj));
  let ak = w("div", "mkh-tin-ds");
  ae.append(af, ag, ak);
  let al = ad("is-tb", mt.tb, mt.tbPhu),
    am = w("div", "mkh-tin-ds"),
    an = j({
      kieu: "nho",
      w: 170,
      chu: mt.xoa,
      onBam: () => {
        ((a6.ds.length = 0), (a6.moi = 0), as());
      },
    });
  (an.classList.add("mkh-tin-xoa"), al.append(am, an));
  let ap = (av) => {
      let aw = w("div", "mkh-tin-dong"),
        [ax, ay] = No[av.loai] || No.he,
        az = w("span", "mkh-tin-chu");
      return (
        av.chu.includes("ξ") ? S(az, av.chu) : (az.textContent = av.chu.replace(/<[^>]*>/g, "")),
        aw.append(w("span", "mkh-tin-gio", gi(av.at)), w("span", "mkh-tin-loai " + ay, ax), az),
        av.n > 1 && aw.append(w("span", "mkh-tin-lap", "×" + av.n)),
        aw
      );
    },
    aq = (av, aw, ax) => {
      if (((av.textContent = ""), aw.length === 0)) {
        av.append(w("div", "mkh-tin-dong is-rong", ax));
        return;
      }
      av.append(...aw.map(ap));
    },
    ar = (av, aw, ax) => {
      (av.classList.toggle("hidden", aw <= 0 && !ax),
        av.classList.toggle("is-tron", aw <= 0 && ax),
        (av.textContent = aw > 0 ? (aw > 99 ? "99+" : String(aw)) : ""));
    };
  function as() {
    (ar(ac, a5.moi, !!a5.bq),
      ar(ab, a6.moi, !1),
      a4.emit("mkh:tin-so", a5.moi + a6.moi),
      a7 === "tip"
        ? ((af.textContent = ""),
          af.append(
            w(
              "b",
              "",
              a5.ngoi ? mt.dangNgoi(Math.floor((Date.now() - a5.batDau) / 60000)) : mt.khongNgoi,
            ),
          ),
          (a5.ngoi || a5.kn > 0 || a5.ck > 0) &&
            af.append(
              w("br"),
              mt.congDon + "Kinh nghiệm ",
              w("span", "mkh-tin-so-xanh", "+" + Bo(a5.kn)),
              " · Chân khí ",
              w("span", "mkh-tin-so-xanh", "+" + Bo(a5.ck)),
            ),
          ag.classList.toggle("hidden", !a5.bq),
          a5.bq &&
            ((ah.textContent = ""),
            ah.append(w("b", "", a5.bq.tieuDe || ""), "\x20" + (a5.bq.loi || "")),
            (aj.textContent = a5.bq.nutChu || "")),
          aq(ak, a5.ds, mt.rongTip))
        : a7 === "tb" && aq(am, a6.ds, mt.rong));
  }
  function at(av) {
    ((a7 = av),
      ae.classList.toggle("hidden", av !== "tip"),
      al.classList.toggle("hidden", av !== "tb"),
      aa.classList.toggle("is-bat", av === "tip"),
      a9.classList.toggle("is-bat", av === "tb"),
      document.documentElement.classList.toggle("mkh-tin-mo", !!av),
      av === "tip" ? ((a5.moi = 0), (a5.demNhip = !1)) : av === "tb" && (a6.moi = 0),
      as());
  }
  document.addEventListener(
    "pointerdown",
    (av) => {
      let aw = av.target;
      a7 && !ae.contains(aw) && !al.contains(aw) && !aa.contains(aw) && !a9.contains(aw) && at("");
    },
    !0,
  );
  let au = (av, aw) => {
    let ax = av[0];
    return ax && ax.chu === aw.chu && ax.loai === aw.loai
      ? ((ax.n = (ax.n || 1) + 1), (ax.at = aw.at), !0)
      : (av.unshift(aw), av.length > Eo && (av.length = Eo), !1);
  };
  return (
    a4.on("notice:phai", (av) => {
      if (!av || typeof av.text != "string" || av.text === "") return;
      let aw = Date.now();
      if (yi(av, a5.ngoi) === "tip") {
        let ax = !av.beQuan;
        ax && av.so > 0 && (a5[av.loai === "qi" ? "ck" : "kn"] += av.so);
        let ay = au(a5.ds, { at: aw, chu: av.text, loai: "bq" });
        a7 !== "tip" &&
          (!ay || a5.moi === 0) &&
          (!ax || !a5.demNhip) &&
          (a5.moi++, (a5.demNhip = a5.demNhip || ax));
      } else {
        let az = ki(av),
          aA = au(a6.ds, { at: aw, chu: av.text, loai: az });
        a7 !== "tb" && (!aA || a6.moi === 0) && a6.moi++;
      }
      as();
    }),
    a4.on("dazuo:self", (av) => {
      let aw = !!av && av.mode !== B;
      (aw && !a5.ngoi && ((a5.batDau = Date.now()), (a5.kn = 0), (a5.ck = 0)),
        (a5.ngoi = aw),
        as());
    }),
    a4.on("biguan:tip", (av) => {
      (av && av.on
        ? (a5.bq ||
            (au(a5.ds, {
              at: Date.now(),
              chu: (av.tieuDe || "") + "\x20" + (av.loi || ""),
              loai: "bq",
            }),
            a7 !== "tip" && a5.moi++),
          (a5.bq = av))
        : (a5.bq = null),
        as());
    }),
    setInterval(() => a7 === "tip" && a5.ngoi && as(), 30000),
    as(),
    { iTip: aa, iTb: a9, bTip: ae, bTb: al, moBang: at, tip: a5, tb: a6 }
  );
}
var bi = {
    "is-purple": "#9933fa",
    "is-yellow": "#ffff00",
    "is-dodger": "#1e90ff",
    "is-green": "#00ff00",
  },
  xi = { x: 404, y: 562, w: 472, h: 158 },
  vi = { x: 590.5, y: 612, w: 100, h: 100 },
  Li = { x: 567, y: 568, w: 147, h: 107 };
function Do(a1, a2) {
  return H(Math.max(0, a1 | 0), Math.max(0, a2 | 0)).map((a3) => ({
    chu: a3.text.replace(/\n$/, ""),
    mau: bi[a3.tone],
  }));
}
function Ao(a1) {
  let { dz: a2, tao: a3, nutHinh: a4, bus: a5, ctx: a6 } = a1;
  a6.addStyle("css/m/chan-khi.css");
  let a7 = { now: 0, max: 0 };
  a2(a3("mkh-vom-ck mkh-i-chan-khi"), { ...xi, ax: "c", ay: "b" });
  let a8 = () => a5.emit("mkh:day-doi"),
    a9 = a4("mkh-vom-nut", { ...Li, ax: "c", ay: "b" }, a8);
  a9.setAttribute("aria-label", "Ẩn / hiện thanh chức năng");
  let aa = !1,
    ab = a4("mkh-vom-cau", { ...vi, ax: "c", ay: "b" }, () => {
      if (aa) {
        aa = !1;
        return;
      }
      (a8(), o((ae) => n({ neo: ab, w: 360, dong: Do(a7.now, a7.max), xuyen: ae })));
    });
  ab.setAttribute("aria-label", "Chân khí");
  let ac = 0,
    ad = () => clearTimeout(ac);
  ab.addEventListener("pointerdown", (ae) => {
    ((aa = !1),
      ad(),
      (ae.button || 0) === 0 &&
        (ac = setTimeout(() => {
          ((aa = !0), n({ neo: ab, w: 360, dong: Do(a7.now, a7.max) }));
        }, N)));
  });
  for (let ae of ["pointerup", "pointercancel", "pointerleave"]) ab.addEventListener(ae, ad);
  return (
    ab.addEventListener("contextmenu", (af) => af.preventDefault()),
    a5.on("zhenqi", (af) => {
      af &&
        ((a7.now = af.now | 0),
        (a7.max = af.max | 0),
        ab.style.setProperty(
          "--mkh-qi-cau",
          'url("' + a0(J + "?frame=" + K(a7.now, a7.max)) + "\x22)",
        ));
    }),
    { cau: ab, nut: a9 }
  );
}
var kn = ".sx-name.is-link, .sx-you.is-link, .vc-bubble",
  Ro = ".it-chat-link, .wm-chat-pos",
  wi = () => {};
function Oo({ ui: a1, bus: a2, dz: a3, tao: a4, nutHinh: a5 }) {
  let a6 = a3(a4("mkh-chat mkh-tren-sb"), { x: 81, y: 574, w: 280, h: 116, ay: "b" }),
    a7 = a4("mkh-chat-chu", null, a6),
    a8 = new WeakMap();
  function a9() {
    let ac = a1.querySelector(".chat-panel .chat-log");
    if (!ac) return;
    let ad = [...ac.children].filter((ae) => ae.dataset.all === "1").slice(-8);
    a7.textContent = "";
    for (let ae of ad) {
      let af = ae.cloneNode(!0);
      (af.classList.remove("hidden"), a8.set(af, ae));
      for (let ag of af.querySelectorAll(Ro)) ag.addEventListener("click", wi);
      a7.append(af);
    }
    a7.scrollTop = a7.scrollHeight;
  }
  (a2.on("chat:hud", () => setTimeout(a9, 0)),
    a9(),
    a7.addEventListener("click", (ac) => {
      let ad = ac.target.closest(kn),
        ae = ad && ad.closest(".chat-line"),
        af = ae && a8.get(ae);
      if (!af) return;
      let ag = [...ae.querySelectorAll(kn)].indexOf(ad),
        ah = af.querySelectorAll(kn)[ag];
      ah &&
        (ac.stopPropagation(),
        ah.dispatchEvent(
          new MouseEvent("click", { bubbles: !0, clientX: ac.clientX, clientY: ac.clientY }),
        ));
    }),
    a6.addEventListener("click", (ac) => {
      ac.target.closest(kn + ",\x20" + Ro) || a2.emit("m:chat", { open: !0 });
    }),
    a5("mkh-i-chat-nut mkh-tren-sb", { x: 30, y: 603, w: 46, h: 39, ay: "b" }, () =>
      a2.emit("m:chat", { open: !0 }),
    ).setAttribute("aria-label", "Mở khung chat"));
  let aa = a5("mkh-i-chat-mo mkh-tren-sb", { x: 30, y: 648, w: 46, h: 39, ay: "b" }, () =>
    ab(!a6.classList.contains("is-thu")),
  );
  function ab(ac) {
    (a6.classList.toggle("is-thu", ac),
      aa.classList.toggle("is-thu", ac),
      aa.setAttribute("aria-label", ac ? "Mở rộng khung chat" : "Thu gọn khung chat"),
      aa.setAttribute("aria-pressed", String(ac)),
      ac || (a7.scrollTop = a7.scrollHeight));
  }
  return (ab(!1), { theoLuoi: (ac) => ab(!ac) });
}
var oe = 690,
  Ci = 372,
  Mi = 500,
  vt = {
    level: "Cấp: ",
    needPlayer: "Hãy chọn một người chơi làm mục tiêu trước",
    tuoi: "Chơi quá 180 phút một ngày sẽ ảnh hưởng xấu đến sức khoẻ",
    qi: (a1, a2) => "Chân khí: " + Math.max(0, a1) + "/" + Math.max(0, a2),
    pkTieu: "Chế độ PK",
    pkGhi: "Chạm chế độ để đổi · chạm người chơi để tấn công",
    pkKhoa: "Bản đồ này cố định chế độ PK, không đổi được",
    qiDong: [
      "Ngồi thiền giúp tích tụ chân khí",
      "Chân khí có thể đả thông huyệt vị, thăng cấp võ công, luyện trang bị...",
    ],
  },
  Ti = [
    { ten: "ruong-dong", x: 1003, y: 409, viec: (a1) => a1.bus.emit("depot:open") },
    { ten: "cai-dat", x: 1097, y: 409, viec: (a1) => a1.phim("KeyS", "study") },
    { ten: "chien-luc", x: 1191, y: 409, viec: () => L("zhandouli") },
    {
      ten: "chinh-phuc",
      x: 1003,
      y: 489,
      chu: "Chinh Phục",
      viec: (a1) => a1.bus.emit("arena:open"),
    },
    { ten: "thu", x: 1097, y: 489, viec: (a1) => a1.phim("KeyH", "mail") },
    { ten: "bxh", x: 1191, y: 489, viec: (a1) => a1.phim("KeyK", "rank") },
    { ten: "nhiem-vu", x: 1003, y: 569, viec: (a1) => a1.phim("KeyQ", "task") },
    {
      ten: "hoat-dong",
      x: 1097,
      y: 569,
      viec: (a1) => a1.bus.emit("daily:open", { panel: "active" }),
    },
    {
      ten: "xem-tin",
      x: 1191,
      y: 569,
      viec: (a1) => a1.bus.emit("daily:open", { panel: "benefit" }),
    },
    { ten: "hao-huu", x: 1003, y: 649, viec: (a1) => a1.phim("KeyF", "friend") },
    { ten: "to-doi", x: 1097, y: 649, viec: (a1) => a1.phim("KeyT", "team") },
    { ten: "bang-hoi", x: 1191, y: 649, viec: (a1) => a1.phim("KeyG", "party") },
  ],
  Si = [
    { ten: "vo-cong", x: 408, code: "KeyV", name: "skill" },
    { ten: "thu-cuoi", x: 481, code: "KeyN", name: "ride" },
    { ten: "nhan-vat", x: 738, code: "KeyC", name: "char" },
    { ten: "tui-do", x: 811, code: "KeyB", name: "backpack" },
  ];
function Ei(a1) {
  let a2 =
    a1.level > 0 && !(a1.expNeed > 0)
      ? 1
      : a1.expNeed > 0
        ? Math.max(0, Math.min(1, a1.exp / a1.expNeed))
        : 0;
  return { r: a2, chu: "EXP " + (Math.floor(a2 * 10000) / 100).toFixed(2).replace(".", ",") + "%" };
}
var ie = null;
function Ni(a1) {
  if (!(a1 > 0)) return "";
  let a2 = Math.ceil(a1 / 1000);
  if (a2 >= 86400) return Math.floor(a2 / 86400) + "d";
  if (a2 >= 3600) return Math.floor(a2 / 3600) + "h";
  let a3 = Math.floor(a2 / 60),
    a4 = a2 % 60;
  return a3 + ":" + (a4 < 10 ? "0" : "") + a4;
}
function ms(a1) {
  return (ie || (ie = g(a1).then(() => qi(a1))), ie);
}
function qi(a1) {
  let { bus: a2, game: a3, scene: a4 } = a1,
    a5 = a1.ui || document.getElementById("ui"),
    a6 = document.documentElement,
    a7 = a1.keys;
  (a6.classList.add("mk-hud"), a1.addStyle("css/m/hud.css"));
  let a8 = A({ full: !0, ten: "mkh", an: !0 }),
    a9 = (cI, cJ) => {
      let cK = cI.style,
        cL = cJ.ax || "l";
      return (
        cJ.x != null &&
          (cL === "r"
            ? (cK.right = 1280 - cJ.x - cJ.w + "px")
            : cL === "c"
              ? (cK.left = "calc(50% - " + (640 - cJ.x) + "px)")
              : (cK.left = cJ.x + "px")),
        cJ.y != null &&
          (cJ.ay === "b" ? (cK.bottom = 720 - cJ.y - cJ.h + "px") : (cK.top = cJ.y + "px")),
        cJ.w != null && (cK.width = cJ.w + "px"),
        cJ.h != null && (cK.height = cJ.h + "px"),
        cI
      );
    },
    aa = (cI, cJ, cK = a8) => {
      let cL = w("div", cI, cJ);
      return (cK.append(cL), cL);
    },
    ab = (cI, cJ, cK, cL = a8) => {
      let cM = w("button", "mkh-nut " + cI);
      return (
        (cM.type = "button"),
        a9(cM, cJ),
        y(cM),
        cM.addEventListener("click", () => {
          (cM.blur(), cK());
        }),
        cL.append(cM),
        cM
      );
    },
    ac = (cI, cJ) => {
      (cJ && a2.emit("ui:function", { name: cJ, key: cI }), a7.press(cI));
    },
    ad = (cI) => a2.emit("notice", { type: 1, text: cI }),
    af = null,
    ag = () => af,
    ah = aa("mkh-nv");
  x(ah, { x: 0, y: 0, w: 445, h: 128 });
  let aj = w("img", "mkh-nv-anh");
  ((aj.alt = ""),
    (aj.draggable = !1),
    ah.append(aj),
    aa("mkh-nv-nen", null, ah),
    aa("mkh-nv-hoa", null, ah));
  let ak = aa("mkh-nv-ten", "", ah),
    al = aa("mkh-nv-cap", "", ah),
    am = w("span", "mkh-so");
  al.append(vt.level, am);
  let ap = (cI) => {
      let cJ = aa("mkh-thanh " + cI, null, ah),
        cK = aa("mkh-thanh-day", null, cJ),
        cL = aa("mkh-thanh-so", "", cJ);
      return (cM, cN) => {
        let cO = cN > 0 ? Math.max(0, Math.min(1, cM / cN)) : 0;
        ((cK.style.width = (cO * 100).toFixed(2) + "%"),
          (cL.textContent = M(Math.max(0, cM)) + "/" + M(Math.max(0, cN))));
      };
    },
    aq = ap("is-hp"),
    ar = ap("is-mp"),
    as = ap("is-tl"),
    au = aa("mkh-nv-exp", null, ah),
    av = m({ x: 0, y: 0, w: 100, h: 8, chu: "khong", mau: "vang", vao: a8 });
  av.el.classList.add("mkh-exp");
  let aw = w("span", "mkh-exp-chu", ""),
    ax = w("button", "mkh-nut mkh-thanh-cham");
  ((ax.type = "button"), ah.append(ax));
  let ay = ab("mkh-luc", {}, () => L("zhandouli"), ah);
  ay.append(w("span", "mkh-luc-tieu", "Lực chiến"));
  let az = w("span", "mkh-luc-so", "");
  ay.append(az);
  let aA = 0,
    aB = !1,
    aC = ab(
      "mkh-pk-chip mkh-i-pk-hoa",
      { x: 291, y: 38, w: 93, h: 28 },
      () => {
        if (aB) {
          aB = !1;
          return;
        }
        c9(!c2.classList.contains("is-mo"));
      },
      ah,
    );
  aC.addEventListener("pointerdown", () => {
    ((aB = !1),
      clearTimeout(aA),
      (aA = setTimeout(() => {
        ((aB = !0), c9(!1), a2.emit("pkmt:open", { tu: "chip" }));
      }, Mi)));
  });
  for (let cI of ["pointerup", "pointercancel", "pointerleave"])
    aC.addEventListener(cI, () => clearTimeout(aA));
  aC.addEventListener("contextmenu", (cJ) => cJ.preventDefault());
  let aD = ab("mkh-i-kenh", { x: 12, y: 84, w: 70, h: 33 }, () => L("line"), ah),
    aE = w("span", "mkh-tin-so mkh-kenh-so hidden"),
    aF = w("span", "mkh-kenh-dt hidden", "ĐT");
  aD.append(aE, aF);
  let aG = (cJ) => {
    let cK = cJ && cJ.id > 0 ? cJ.id : 0;
    ((aE.textContent = cK ? String(cK) : ""),
      aE.classList.toggle("hidden", !cK),
      aF.classList.toggle("hidden", !cK || !cJ.mobile));
  };
  (a2.on("self:channel", aG),
    aG(a3.channel),
    aj.addEventListener("click", () => {
      let cJ = a5.querySelector(".hud-self .frame-avatar");
      cJ && cJ.click();
    }));
  let aH = () => a2.emit("power:peek"),
    aI = 0,
    aJ = 0,
    aK = new Map(),
    aL = (cJ) => {
      cJ &&
        ((aI = cJ.id),
        (ak.textContent = cJ.name || ""),
        (aj.src = I(aK.get(cJ.id)) || I(cJ.sex === 1 ? 30 : 10)));
    },
    aM = (cJ) => {
      if (!cJ) return;
      (cJ.level !== aJ && ((aJ = cJ.level), (am.textContent = String(cJ.level)), aH()),
        aq(cJ.hp, cJ.maxHp));
      let cK = cJ.level > 0 && !(cJ.expNeed > 0);
      au.style.width = cK
        ? "100%"
        : cJ.expNeed > 0
          ? Math.min(100, (cJ.exp / cJ.expNeed) * 100).toFixed(2) + "%"
          : "0%";
      let cL = Ei(cJ);
      (av.datGiaTri(cL.r, 1), (aw.textContent = cL.chu));
    };
  (a2.on("self:info", aL),
    a2.on("self:name", ({ name: cJ }) => {
      ak.textContent = cJ;
    }),
    a2.on("player:head", ({ id: cJ, head: cK }) => {
      (aK.set(cJ, cK), cJ === aI && I(cK) && (aj.src = I(cK)));
    }),
    a2.on("attr:head", ({ head: cJ }) => {
      (aK.set(aI, cJ), I(cJ) && (aj.src = I(cJ)));
    }),
    a2.on("self:attr", aM),
    a2.on("skill:mp", ({ mp: cJ, mpMax: cK }) => ar(cJ, cK)));
  let aN = !1;
  (a2.on("self:pp", ({ pp: cJ, ppMax: cK }) => {
    ((aN = !0), as(cJ, cK));
  }),
    a2.on("attr:sheet", (cJ) => {
      !aN && cJ && cJ.maxPp > 0 && as(cJ.maxPp, cJ.maxPp);
    }),
    a2.on("power:self", ({ total: cJ }) => {
      az.textContent = String(Math.max(0, Math.floor(cJ))).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    }),
    a2.on("scene:enter", () => aH()),
    a3.items &&
      typeof a3.items.onChange == "function" &&
      a3.items.onChange((cJ) => {
        cJ === "body" && aH();
      }),
    aL(a3.self && a3.self.id ? a3.self : null),
    aM(a3.attr && a3.attr.maxHp ? a3.attr : null));
  let aO = [
      {
        field: "hpCount",
        y: 46.7,
        below: O["血量低于"],
        use: O["自动使用生命恢复药"],
        mau: "#ff7a6a",
        anh: "is-hp",
      },
      {
        field: "mpCount",
        y: 61.15,
        below: O["内力低于"],
        use: O["自动使用内力恢复药"],
        mau: "#6ab4ff",
        anh: "is-mp",
      },
      {
        field: "spCount",
        y: 75.59,
        below: O["体力低于"],
        use: O["自动使用体力恢复药"],
        mau: "#ffe45a",
        anh: "is-tl",
      },
    ],
    aP = aa("mkh-hoi hidden", null, a8),
    aQ = aa("mkh-hoi-tieu", "", aP),
    aR = aa("mkh-hoi-ranh", null, aP),
    aS = w("i");
  aR.append(aS);
  let aT = aa("mkh-hoi-nut", null, aP);
  aa("mkh-hoi-keo", null, aP);
  let aU = null,
    aV = () => {
      if (!aU) return;
      let cJ = aO[aU.i],
        cK = aU.v[aU.i];
      aQ.textContent = cJ.use.trim() + " khi " + cJ.below.trim() + "\x20";
      let cL = w("b", "", cK + "%");
      ((cL.style.color = cJ.mau),
        aQ.append(cL),
        (aS.style.width = cK + "%"),
        (aR.className = "mkh-hoi-ranh " + cJ.anh),
        (aT.style.left = 12 + (cK / 100) * 276 + "px"));
    },
    aW = () => {
      if (!aU) return;
      let { v: cJ, goc: cK } = aU;
      ((aU = null),
        aP.classList.add("hidden"),
        cJ.some((cL, cM) => cL !== cK[cM]) &&
          a3.auto &&
          typeof a3.auto.setValues == "function" &&
          a3.auto.setValues(cJ[0], cJ[1], cJ[2]));
    };
  (ax.addEventListener("click", (cJ) => {
    ax.blur();
    let cK = a3.auto && a3.auto.state && a3.auto.state.cfg;
    if (!cK) return;
    let cL = ax.getBoundingClientRect(),
      cM = cL.height > 0 ? 38 + ((cJ.clientY - cL.top) / cL.height) * 46 : aO[0].y,
      cN = 0;
    aO.forEach((cP, cQ) => {
      Math.abs(cP.y - cM) < Math.abs(aO[cN].y - cM) && (cN = cQ);
    });
    let cO = aU ? aU.v : aO.map((cP) => Math.max(0, Math.min(100, cK[cP.field] | 0)));
    ((aU = { i: cN, v: cO, goc: aU ? aU.goc : cO.slice() }), aP.classList.remove("hidden"), aV());
  }),
    aP.addEventListener("pointerdown", (cJ) => {
      let cK = aR.getBoundingClientRect(),
        cL = aP.getBoundingClientRect().top,
        cM = cK.height > 0 ? cK.height / 12 : 1;
      if (!aU || cJ.clientY < cL + 20 * cM) return;
      cJ.preventDefault();
      let cN = (cP) => {
        aU &&
          cK.width > 0 &&
          ((aU.v[aU.i] = Math.max(
            0,
            Math.min(100, Math.trunc(((cP.clientX - cK.left) / cK.width) * 100)),
          )),
          aV());
      };
      cN(cJ);
      let cO = () => {
        (window.removeEventListener("pointermove", cN),
          window.removeEventListener("pointerup", cO),
          window.removeEventListener("pointercancel", cO));
      };
      (window.addEventListener("pointermove", cN),
        window.addEventListener("pointerup", cO),
        window.addEventListener("pointercancel", cO));
    }),
    document.addEventListener(
      "pointerdown",
      (cJ) => {
        aU && !aP.contains(cJ.target) && cJ.target !== ax && aW();
      },
      !0,
    ),
    a2.on("scene:enter", aW));
  let aX = ab("mkh-i-tuoi mkh-tuoi", { x: 433, y: 10, w: 212, h: 62 }, () => {
      n({ neo: aX, w: 300, dong: [{ chu: vt.tuoi }] });
    }),
    aY = a1.mobile && a1.mobile.pad;
  (aY && aY.panels && typeof aY.panels.setView == "function" && aY.panels.setView(Co(a1)),
    a2.on("cai-dat:pad", (cJ) => {
      aY &&
        aY.panels &&
        typeof aY.panels.settingsApi == "function" &&
        (cJ.api = aY.panels.settingsApi());
    }));
  let aZ = (cJ) => {
    !(cJ && cJ.id > 0) ||
      U() ||
      (V(),
      setTimeout(() => {
        q({
          tieuDe: "Gợi ý",
          chu: "Màn hình nhiều thông báo?\nVào Cài đặt → Tài khoản → Thông báo để tắt từng loại.",
          dongY: "Mở Cài đặt",
          huy: "Đã hiểu",
        }).then((cK) => {
          cK && a2.emit("settings:open", { tab: "account" });
        });
      }, 3000));
  };
  (a2.on("self:info", aZ), aZ({ id: T() }));
  let b0 = aa("mkh-nvu");
  x(b0, { x: 100, y: 87, w: 301, h: 251 });
  let b1 = aa("mkh-nvu-than", null, b0),
    b2 = [],
    b3 = [
      aa("mkh-nvu-the is-1", null, b1),
      aa("mkh-nvu-the is-2", null, b1),
      aa("mkh-nvu-the is-3", null, b1),
    ],
    b4 = 0,
    b5 = (cJ) => {
      ((b4 = cJ),
        b2.forEach((cK, cL) => cK.classList.toggle("is-chon", cL === cJ)),
        b3.forEach((cK, cL) => cK.classList.toggle("hidden", cL !== cJ)));
    },
    b6 = [() => ac("KeyQ", "task"), () => ac("KeyT", "team"), () => a2.emit("formation:open")];
  for (let cJ = 0; cJ < 3; cJ++)
    b2.push(
      ab(
        "mkh-the mkh-i-the-" + (cJ + 1),
        { x: 100 * cJ, y: 0, w: cJ === 2 ? 101 : 100, h: 45 },
        () => {
          (b5(cJ), b6[cJ]());
        },
        b0,
      ),
    );
  b5(0);
  let b7 = "vlcm.m.nvu-thu.",
    b8 = ab(
      "mkh-nvu-mui",
      { x: 303, y: 3, w: 24, h: 39 },
      () =>
        ch ? cj(!b0.classList.contains("is-pk-mo")) : b9(!b0.classList.contains("is-thu"), !0),
      b0,
    );
  z(b8, 24, 39);
  function b9(cK, cL) {
    if (
      (b0.classList.toggle("is-thu", cK),
      b8.classList.toggle("is-thu", cK),
      b8.setAttribute(
        "aria-label",
        cK ? "Mở khung theo dõi nhiệm vụ" : "Thu gọn khung theo dõi nhiệm vụ",
      ),
      cL)
    ) {
      let cM = cp();
      cM && cm() && cM.setItem(b7 + cm(), cK ? "1" : "0");
    }
  }
  b9(!1, !1);
  let ba = w("div", "mkh-tran", "Chưa mở trận pháp");
  (ba.addEventListener("click", () => a2.emit("formation:open")),
    b3[1].append(ba),
    a2.on("formation:state", ({ index: cK, name: cL }) => {
      ba.textContent = cK > 0 && cL ? cL : "Chưa mở trận pháp";
    }));
  let bb = (cK, cL) => {
      let cM = a5.querySelector(cK);
      return (cM && cM.parentNode !== cL && cL.append(cM), cM);
    },
    bc = Oo({ ui: a5, bus: a2, dz: a9, tao: aa, nutHinh: ab }),
    bd = a9(aa("mkh-info"), { x: 30, y: 699, w: 343, h: 15, ay: "b" });
  (bd.append(w("span", "mkh-ver", Z ? "v" + Z : ""), aw),
    a9(aa("mkh-chan-khi mkh-tren-sb"), { x: 405, y: 568, w: 471, h: 152, ax: "c", ay: "b" }),
    Ao({ f: a8, dz: a9, tao: aa, nutHinh: ab, bus: a2, ctx: a1 }));
  for (let cK of Si)
    ab(
      "mkh-i-" + cK.ten + " mkh-tren-sb mkh-hang-nut",
      { x: cK.x, y: 648, w: 60, h: 60, ax: "c", ay: "b" },
      () => ac(cK.code, cK.name),
    );
  let bf = Po({ f: a8, dz: a9, nutHinh: ab, bus: a2 }),
    bg = null;
  a2.on("mkh:tin-so", (cL) => {
    let cM = document.querySelector(".vl-pad .mkh-dk-act");
    cM &&
      ((bg =
        bg && bg.parentNode === cM
          ? bg
          : cM.appendChild(w("span", "mkh-tin-so mkh-act-so hidden"))),
      bg.classList.toggle("hidden", !(cL > 0)),
      (bg.textContent = cL > 99 ? "99+" : String(cL)));
  });
  let bh = aa("mkh-sub");
  ((bh.style.top = "7px"), (bh.style.right = "265px"));
  let bj = aa("mkh-sub-hang", null, bh),
    bk = ab("mkh-i-cua-hang mkh-sub-ch", { w: 60, h: 60 }, () => ac("KeyO", "mall"), bh),
    bl = ab("mkh-i-sub-mui mkh-sub-mui", { x: 1015, y: 24, w: 24, h: 39, ax: "r" }, () => {
      let cL = !bh.classList.contains("is-thu");
      ((bj.style.maxWidth = (cL ? bj.scrollWidth : 0) + "px"),
        (bj.style.maxHeight = (cL ? bj.scrollHeight : 60) + "px"),
        bj.offsetWidth,
        (bj.style.maxWidth = (cL ? 0 : bj.scrollWidth) + "px"),
        (bj.style.maxHeight = (cL ? 60 : bj.scrollHeight) + "px"),
        bh.classList.toggle("is-thu", cL),
        bl.classList.toggle("is-thu", cL));
    });
  bj.addEventListener("transitionend", (cL) => {
    cL.propertyName === "max-width" &&
      (bh.classList.contains("is-thu") || ((bj.style.maxWidth = ""), (bj.style.maxHeight = "")),
      bC());
  });
  let bm = aa("mkh-sub-ghim hidden", null, bh),
    bp = 12,
    bq = 0,
    br = w("div", "mkh-sub-trang hidden"),
    bs = w("button", "mkh-sub-trang-mui is-truoc"),
    bu = w("button", "mkh-sub-trang-mui is-sau"),
    bv = w("div", "mkh-sub-trang-cham");
  for (let [cL, cM, cN] of [
    [bs, "Trang trước", -1],
    [bu, "Trang sau", 1],
  ])
    ((cL.type = "button"),
      cL.setAttribute("aria-label", cM),
      y(cL),
      cL.addEventListener("click", () => {
        ((bq += cN), bw());
      }));
  (br.append(bs, bv, bu), bj.append(br));
  function bw() {
    let cO = bh.querySelector(".ev-flashshop");
    (cO && cO.parentNode !== bm && bm.append(cO),
      bm.classList.toggle("hidden", !cO || cO.classList.contains("hidden")),
      bh.classList.toggle("co-ghim", !bm.classList.contains("hidden")));
    let cP = [...bj.querySelectorAll(".hud-event:not(.hidden)")]
        .map((cR, cS) => ({ e: cR, i: cS, o: Number(getComputedStyle(cR).order) || 0 }))
        .sort((cR, cS) => cR.o - cS.o || cR.i - cS.i),
      cQ = Math.max(1, Math.ceil(cP.length / bp));
    if (
      ((bq = Math.max(0, Math.min(cQ - 1, bq))),
      cP.forEach(({ e: cR }, cS) => {
        let cT = Math.floor(cS / bp) !== bq;
        cR.classList.contains("mkh-trang-an") !== cT && cR.classList.toggle("mkh-trang-an", cT);
      }),
      bj.classList.toggle("co-trang", cQ > 1),
      br.classList.toggle("hidden", cQ <= 1),
      (bs.disabled = bq <= 0),
      (bu.disabled = bq >= cQ - 1),
      bv.childElementCount !== cQ)
    ) {
      bv.textContent = "";
      for (let cR = 0; cR < cQ; cR++) bv.append(w("i", "mkh-sub-cham"));
    }
    [...bv.children].forEach((cS, cT) => cS.classList.toggle("is-chon", cT === bq));
  }
  let bx = () => {
      let cO = bj.querySelectorAll(".hud-event:not(.hidden)").length,
        cP = parseFloat(bh.style.maxWidth),
        cQ = Number.isFinite(cP) ? Math.floor((cP - 8 - 66) / 70) : 4,
        cR = String(Math.max(1, Math.min(4, cQ, cO || 1)));
      bh.style.getPropertyValue("--cot") !== cR && bh.style.setProperty("--cot", cR);
    },
    by = 0;
  new MutationObserver(() => {
    (bx(),
      by ||
        (by = requestAnimationFrame(() => {
          ((by = 0), bw());
        })),
      bC());
  }).observe(bh, { attributes: !0, attributeFilter: ["class"], childList: !0, subtree: !0 });
  let bz = y(z(w("button", "mkh-bo-chon hidden"), 52, 52));
  ((bz.type = "button"),
    bz.setAttribute("aria-label", "Bỏ chọn mục tiêu"),
    bz.addEventListener("click", () => a3.setTarget(null)),
    a8.append(bz));
  let bA = () => {
      let cO = a5.querySelector(":scope > .hud > .hud-target"),
        cP = !!cO && !!cO.parentElement && !cO.classList.contains("hidden");
      ((aX.style.clipPath = ""), bz.classList.toggle("hidden", !cP), (bh.style.maxWidth = ""));
      let cQ = (d1) => d1.offsetLeft + d1.offsetWidth + (parseFloat(d1.dataset.mkhDoi) || 0);
      if (
        (aX.offsetWidth > 0 &&
          bh.offsetWidth > 0 &&
          (bh.style.maxWidth = Math.max(0, cQ(bh) - cQ(aX) - 8) + "px"),
        bx(),
        cO && cO.style.removeProperty("scale"),
        !cP)
      )
        return;
      let cR = cO.parentElement.getBoundingClientRect(),
        cS = cR.width / (cO.parentElement.offsetWidth || cR.width || 1),
        cT = a8.getBoundingClientRect(),
        cU = cT.width / (a8.offsetWidth || cT.width || 1),
        cV = ah.getBoundingClientRect();
      (cO.style.setProperty("transform-origin", "0 0"),
        cO.style.setProperty("left", (cV.right + 8 * cU - cR.left) / cS + "px", "important"),
        cO.style.setProperty("top", (cT.top - cR.top) / cS + "px", "important"));
      let cW = cO.getBoundingClientRect(),
        cX = bh.getBoundingClientRect();
      if (cX.width > 0 && cW.width > 0) {
        let d1 = cX.left - 8 * cU;
        cW.right > d1 &&
          (cO.style.setProperty(
            "scale",
            String(Math.max(0.3, Math.min(1, (d1 - cW.left) / cW.width))),
          ),
          (cW = cO.getBoundingClientRect()));
      }
      let cY = aX.getBoundingClientRect();
      cY.width > 0 &&
        cY.left < cW.left &&
        (aX.style.clipPath =
          "inset(0 0 0 " + (cW.left - cY.left) / (cY.width / (aX.offsetWidth || cY.width)) + "px)");
      let cZ = Math.max(0.6, Math.min(1, cW.width / (230 * cS)));
      bz.parentElement !== cO && cO.append(bz);
      let d0 = cW.width / (cO.offsetWidth || cW.width || 1);
      (bz.style.setProperty("transform-origin", "100% 100%"),
        bz.style.setProperty("scale", String((cU * cZ) / d0)),
        (bz.style.right = (2 * cU) / d0 + "px"),
        (bz.style.bottom = (2 * cU) / d0 + "px"));
    },
    bB = 0,
    bC = () => {
      bB === 0 &&
        (bB = requestAnimationFrame(() => {
          ((bB = 0), bA());
        }));
    },
    bD = null;
  (a2.on("target", (cO) => {
    cO || bz.classList.add("hidden");
    let cP = cO ? cO.id + "|" + cO.name + "|" + cO.level + "|" + !!cO.masked : "";
    cP !== bD && ((bD = cP), bC());
  }),
    addEventListener("resize", () => setTimeout(bA, 300)),
    v(bC));
  let bE = a9(aa("mkh-bd"), { x: 1048, y: 10, w: 202, h: 227, ax: "r" }),
    bF = aa("mkh-bd-than", null, bE),
    bG = aa("mkh-bd-toa-do", "", bE),
    bH = ab("mkh-bd-dau mkh-i-bd-dau", { x: 0, y: 0, w: 202, h: 51 }, () => a7.press("KeyM"), bE),
    bI = w("span", "mkh-bd-ten", "");
  bH.append(bI);
  let bJ = ab(
    "mkh-bd-mui mkh-i-bd-mui",
    { x: 163, y: 21, w: 21, h: 11 },
    () => {
      let cO = bE.classList.toggle("is-thu");
      bJ.classList.toggle("is-thu", cO);
    },
    bE,
  );
  (bJ.setAttribute("aria-label", "Thu/Phóng bản đồ"), z(bJ, 21, 11));
  let bK = a9(aa("mkh-buff"), { x: 868, y: 90, w: 170, h: 74, ax: "r" });
  ((bK.dataset.vlTap = "1"), bK.addEventListener("click", () => a2.emit("buff:m-ds")));
  let bL = (cO, cP, cQ, cR) => {
      let cS = -cQ / cR + "px";
      cO.style.getPropertyValue(cP) !== cS && cO.style.setProperty(cP, cS);
    },
    bM = (cO) => {
      let cP = bO.getBoundingClientRect(),
        cQ = getComputedStyle(document.documentElement),
        cR =
          (parseFloat(cQ.getPropertyValue("--mk-hit")) || 40) *
          (parseFloat(cQ.getPropertyValue("--mk-k")) || 1),
        cS = cP.width / (bO.offsetWidth || 1);
      if (!(cP.width > 0)) {
        (["--mui-el", "--mui-er", "--mui-et", "--mui-eb"].forEach((d4) =>
          bO.style.removeProperty(d4),
        ),
          cO.forEach((d4) =>
            ["--moi-el", "--moi-er", "--moi-et", "--moi-eb"].forEach((d5) =>
              d4.style.removeProperty(d5),
            ),
          ));
        return;
      }
      let cT = Math.max(0, (cR - cP.width) / 2),
        cU = Math.max(0, (cR - cP.height) / 2),
        cV = 1 / 0,
        cW = 1 / 0,
        cX = 1 / 0,
        cY = 1 / 0;
      for (let d4 of cO) {
        let d5 = d4.getBoundingClientRect(),
          d6 = d5.width / (d4.offsetWidth || 1),
          d7 = 21.4 * d6,
          d8 = Math.min(d7, Math.max(0, (cR - d5.width) / 2)),
          d9 = Math.max(0, cR - d5.height) + 3 * d6,
          da = 6 * d6,
          db = d8,
          dc = d8,
          dd = d9,
          df = da;
        if (
          cP.left - cT < d5.right + d8 &&
          cP.right + cT > d5.left - d8 &&
          cP.top - cU < d5.bottom + d9 &&
          cP.bottom + cU > d5.top - da
        ) {
          if (cP.left >= d5.right - 0.5) {
            let dg = Math.max(0, cP.left - d5.right) / 2;
            ((dc = Math.min(d8, dg)), (db = Math.min(d7, 2 * d8 - dc)), (cV = Math.min(cV, dg)));
          } else {
            if (cP.right <= d5.left + 0.5) {
              let dh = Math.max(0, d5.left - cP.right) / 2;
              ((db = Math.min(d8, dh)), (dc = Math.min(d7, 2 * d8 - db)), (cW = Math.min(cW, dh)));
            }
          }
          if (cP.top >= d5.bottom - 0.5) {
            let dj = Math.max(0, cP.top - d5.bottom);
            ((dd = Math.min(d9, dj)), (cX = Math.min(cX, dj - dd)));
          } else {
            if (cP.bottom <= d5.top + 0.5) {
              let dk = Math.max(0, d5.top - cP.bottom);
              ((df = Math.min(da, dk / 2)), (cY = Math.min(cY, dk - df)));
            }
          }
        }
        (bL(d4, "--moi-el", db, d6),
          bL(d4, "--moi-er", dc, d6),
          bL(d4, "--moi-et", df, d6),
          bL(d4, "--moi-eb", dd, d6));
      }
      for (let dl of bK.querySelectorAll(".buff-icons > .buff-face")) {
        let dm = dl.getBoundingClientRect();
        dm.width > 0 &&
          dm.left >= cP.right - 0.5 &&
          dm.top < cP.bottom &&
          dm.bottom > cP.top &&
          (cW = Math.min(cW, Math.max(0, dm.left - cP.right) / 2));
      }
      let cZ = Math.min(cT, cV),
        d0 = Math.min(cT, cW),
        d1 = Math.min(cU, cX),
        d2 = Math.min(cU, cY),
        d3 = bO.classList.contains("is-thu");
      (bL(bO, d3 ? "--mui-er" : "--mui-el", Math.min(cV, 2 * cT - d0), cS),
        bL(bO, d3 ? "--mui-el" : "--mui-er", Math.min(cW, 2 * cT - cZ), cS),
        bL(bO, "--mui-et", Math.min(cX, 2 * cU - d2), cS),
        bL(bO, "--mui-eb", Math.min(cY, 2 * cU - d1), cS));
    },
    bN = () => {
      let cO = Math.max(90, bh.offsetTop + bh.offsetHeight + 8);
      document.documentElement.style.getPropertyValue("--mkh-sub-day") !== String(cO - 4) &&
        document.documentElement.style.setProperty("--mkh-sub-day", String(cO - 4));
      {
        let d3 = document.documentElement.style,
          d4 = bh.getBoundingClientRect(),
          d5 =
            cO - 4 + 200 > 350 && d4.width > 0
              ? Math.round(
                  window.innerWidth -
                    d4.left +
                    4 * (parseFloat(d3.getPropertyValue("--mk-k")) || 1),
                ) + "px"
              : "";
        d3.getPropertyValue("--mkh-the-r") !== d5 &&
          (d5 ? d3.setProperty("--mkh-the-r", d5) : d3.removeProperty("--mkh-the-r"));
      }
      let cP = cO + "px";
      bK.style.top !== cP && (bK.style.top = cP);
      let cQ = [...document.querySelectorAll(".ico-tips-center.ico-tips-m > .ico-tip")],
        cR = cQ.some((d6) => d6.getBoundingClientRect().right > bh.getBoundingClientRect().left),
        cS = b8.getBoundingClientRect(),
        cT = parseFloat(document.documentElement.style.getPropertyValue("--mkh-moi-dx")) || 0;
      !cR &&
        cS.width > 0 &&
        cQ.some((d6) => d6.getBoundingClientRect().left - cT < cS.right + 4) &&
        (cR = !0);
      let cU = cO - 4,
        cV = [...document.querySelectorAll(".guide-bar .guide-btn")]
          .filter(
            (d6) => d6.offsetWidth > 0 && d6.closest(".guide-box").style.visibility !== "hidden",
          )
          .map((d6) => d6.getBoundingClientRect()),
        cW = b0.getBoundingClientRect();
      if (cR && cV.length && cW.width > 0) {
        let d6 = Math.min(...cV.map((d8) => d8.left)),
          d7 = Math.max(...cV.filter((d8) => d8.left < d6 + 5).map((d8) => d8.right));
        if (cQ.some((d8) => d8.getBoundingClientRect().left < d7 + 4)) {
          let d8 = getComputedStyle(document.documentElement),
            d9 = Math.max(cW.top, b8.getBoundingClientRect().bottom + 2);
          cU = Math.max(
            cU,
            (d9 + 40 + 6 - (parseFloat(d8.getPropertyValue("--mk-y")) || 0)) /
              (parseFloat(d8.getPropertyValue("--mk-k")) || 1),
          );
        }
      }
      let cX = document.documentElement.style,
        cY = bO.getBoundingClientRect(),
        cZ = parseFloat(cX.getPropertyValue("--mkh-moi-dx")) || 0,
        d0 = 0;
      if (cR && cY.width > 0 && cU < cO + 39 && cU + 36 > cO) {
        let da = cQ
            .map((dd) => dd.getBoundingClientRect())
            .map((dd) => [dd.left - cZ, dd.right - cZ]),
          db = cY.left - 4 - Math.max(...da.map((dd) => dd[1])),
          dc = cV.length
            ? Math.max(
                ...cV
                  .filter((dd) => dd.left < Math.min(...cV.map((df) => df.left)) + 5)
                  .map((dd) => dd.right),
              ) + 4
            : -1 / 0;
        db >= 0
          ? (d0 = 0)
          : Math.min(...da.map((dd) => dd[0])) + db >= dc
            ? (d0 = db)
            : (cU = cO + 44);
      }
      let d1 = d0 ? d0 + "px" : "0px";
      (cX.getPropertyValue("--mkh-moi-dx") !== d1 && cX.setProperty("--mkh-moi-dx", d1),
        document.documentElement.style.setProperty("--mkh-sub-duoi", cR ? String(cU) : "0"));
      let d2 = 242 + (cO + 44 + 44 > 238 ? 84 : 0) + "px";
      (bK.style.right !== d2 && (bK.style.right = d2), bM(cQ));
    };
  new ResizeObserver(bN).observe(bh);
  let bO = ab(
    "mkh-i-buff-mui",
    { w: 24, h: 39 },
    () => {
      (bK.classList.toggle("is-thu"),
        bO.classList.toggle("is-thu", bK.classList.contains("is-thu")),
        bP(),
        bN());
    },
    bK,
  );
  (bO.setAttribute("aria-label", "Ẩn / hiện hiệu ứng"),
    z(bO, 24, 39),
    bO.addEventListener("click", (cO) => cO.stopPropagation()));
  function bP() {
    let cO = [...bK.querySelectorAll(".buff-icons > .buff-face")].filter(
      (cQ) => cQ.offsetWidth > 0,
    ).length;
    bO.classList.toggle("hidden", cO === 0);
    let cP = 148 - 35 * Math.min(5, cO) + "px";
    bO.style.left !== cP && (bO.style.left = cP);
  }
  (new MutationObserver(bP).observe(bK, { childList: !0, subtree: !0 }), bP());
  let bQ = new WeakMap();
  setInterval(() => {
    let cO = a3.buffBar;
    if (!cO || !Array.isArray(cO.faces) || a8.classList.contains("hidden")) return;
    let cP = performance.now();
    for (let cQ of cO.faces) {
      let cR = cQ.entry;
      if (!cR || cQ.node.parentNode !== cO.icons) continue;
      let cS = bQ.get(cQ.node);
      cS || ((cS = w("div", "mkh-buff-gio")), cQ.node.append(cS), bQ.set(cQ.node, cS));
      let cT = cR.span > 0 && cR.endAt > cP ? Ni(cR.endAt - cP) : "";
      cS.textContent !== cT && (cS.textContent = cT);
    }
    bN();
  }, 500);
  let bR = aa("mkh-luoi hidden"),
    bS = (cO) => {
      let cP = a5.querySelector(cO);
      cP && cP.click();
    },
    bT = { bus: a2, phim: ac, xemTin: c1, bamPc: bS };
  for (let cO of Ti) {
    let cP = { x: cO.x, y: cO.y, w: 60, h: 60, ax: "r", ay: "b" },
      cQ = ab("mkh-i-g-" + cO.ten, cP, () => cO.viec(bT));
    (cO.chu && cQ.append(w("span", "mkh-g-chu", cO.chu)), bR.append(cQ));
  }
  let bU = bR.querySelector(".mkh-i-g-thu"),
    bV = bR.querySelector(".mkh-i-g-nhiem-vu"),
    bW = !1,
    bX = !1,
    bY = () => {
      let cR = ag();
      cR && cR.classList.toggle("mkh-cham-do", bW || bX);
    },
    bZ = () => {
      for (let cR of [bV, b2[0]])
        cR && (cR.classList.add("mkh-cham-nv"), cR.classList.toggle("mkh-cham-do", bX));
      bY();
    },
    c0 = (cR) => {
      ((bW = !!cR && (cR.unread > 0 || cR.gifts > 0)),
        bU && bU.classList.toggle("mkh-cham-do", bW),
        bY());
    };
  (a2.on("mail:counts", c0),
    c0(a3.mail && a3.mail.counts()),
    a2.on("task:dot", (cR) => {
      ((bX = !!(cR && cR.on)), bZ());
    }));
  function c1() {
    let cR = a4.target;
    if (!cR || cR.kind !== P || cR === a4.main) {
      ad(vt.needPlayer);
      return;
    }
    a2.emit("look:open", { id: cR.id });
  }
  let c2 = aa("mkh-pk mk-hop-toi hidden");
  x(c2, { x: 284, y: 76, w: 610 });
  let c3 = aa("mkh-pk-tieu", null, c2);
  c3.append(w("b", "", vt.pkTieu));
  let c4 = w("button", "mk-nut mk-nut--x");
  ((c4.type = "button"),
    c4.setAttribute("aria-label", "Đóng"),
    c4.addEventListener("click", () => c9(!1)),
    c3.append(c4));
  let c5 = !1,
    c6 = ["hoa", "to", "bang", "toan"],
    c7 = G.map((cR, cS) => {
      let cT = w("button", "mkh-pk-dong is-" + c6[cS]);
      ((cT.type = "button"),
        cT.addEventListener("click", () => {
          if ((cT.blur(), c5)) {
            (c8.classList.remove("is-nhay"), c8.offsetWidth, c8.classList.add("is-nhay"));
            return;
          }
          c9(!1);
          let cV = a5.querySelectorAll(".pk-menu .pk-check")[cS];
          cV && cV.click();
        }));
      let cU = w("span", "mkh-pk-chu");
      return (
        cU.append(
          w("span", "mkh-pk-l1", cR.line.replace(/^\[[^\]]*\]\s*/, "")),
          w("span", "mkh-pk-l2", cR.tip[1]),
        ),
        cT.append(w("span", "mkh-pk-tt mkh-i-pk-" + c6[cS]), cU, w("span", "mkh-pk-dau")),
        c2.append(cT),
        cT
      );
    }),
    c8 = aa("mkh-pk-ghi", vt.pkGhi, c2);
  function c9(cR) {
    (c2.classList.toggle("hidden", !cR),
      c2.classList.toggle("is-mo", cR),
      a6.classList.toggle("mkh-pk-mo", cR));
  }
  document.addEventListener(
    "pointerdown",
    (cR) => {
      let cS = cR.target instanceof Element && cR.target.closest(".lead-tip");
      c2.classList.contains("is-mo") &&
        !c2.contains(cR.target) &&
        !aC.contains(cR.target) &&
        !cS &&
        c9(!1);
    },
    !0,
  );
  let ca = (cR) => c7.forEach((cS, cT) => cS.classList.toggle("is-chon", cT === cR));
  ca(0);
  let cb = G[0].mode;
  a2.on("pk:mode", ({ mode: cR, locked: cS }) => {
    c5 = !!cS;
    let cT = Math.max(
      0,
      G.findIndex((cV) => cV.mode === cR),
    );
    ((aC.className = aC.className.replace(/mkh-i-pk-\w+/, "mkh-i-pk-" + c6[cT])),
      ca(cT),
      c2.classList.toggle("is-khoa", c5),
      (c8.textContent = c5 ? vt.pkKhoa : vt.pkGhi));
    let cU = G[0].mode;
    (cb === cU && cR !== cU ? cu(0) : cb !== cU && cR === cU && cu(1), (cb = cR));
  });
  let cc = So(v),
    cd = e({
      ctx: a1,
      pad: aY,
      html: a6,
      onLuoi: (cR) => {
        (bR.classList.toggle("hidden", !cR),
          bc.theoLuoi(cR),
          ck(!cR),
          cf(cR),
          a6.classList.toggle("mkh-man-kn", !cR),
          a2.emit("mkh:man", { luoi: cR }),
          cc());
      },
      menu: cx,
    });
  function cf(cR) {
    a6.classList.toggle("mkh-day-an", !cR);
  }
  (a2.on("mkh:day-doi", () => cf(a6.classList.contains("mkh-day-an"))),
    a2.on("jump:mode", (cR) => {
      let cS = !!(cR && cR.on);
      (a6.classList.toggle("mkh-nhay", cS), cS && cd && (cf(!1), bc.theoLuoi(!1), ck(!0)));
    }));
  let cg = 0,
    ch = !1;
  function cj(cR) {
    (clearTimeout(cg),
      b0.classList.toggle("is-pk-mo", cR),
      cR
        ? b0.classList.remove("is-pk", "is-pk-di")
        : (b0.classList.add("is-pk-di"), (cg = setTimeout(() => b0.classList.add("is-pk"), 250))));
  }
  function ck(cR) {
    (clearTimeout(cg),
      (ch = cR),
      b0.classList.remove("is-pk-mo"),
      cR
        ? (b0.classList.add("is-pk-di"), (cg = setTimeout(() => b0.classList.add("is-pk"), 250)))
        : (b0.classList.remove("is-pk"), b0.offsetWidth, b0.classList.remove("is-pk-di")));
  }
  let cl = "vlcm.m.man.",
    cm = () => (a3 && a3.self ? a3.self.id | 0 : 0),
    cp = () => {
      try {
        return window.localStorage;
      } catch {
        return null;
      }
    },
    cq = 0,
    cr = () => {
      let cR = cm();
      if (!cd || !cR || cR === cq) return;
      cq = cR;
      let cS = cp();
      b9(!!cS && cS.getItem(b7 + cR) === "1", !1);
      let cT = (cS ? cS.getItem(cl + cR) : null) !== "pk";
      (cT !== cd.luoi && cd.datLuoi(cT), cs());
    };
  (cd && b0.classList.add("is-pk-di", "is-pk"),
    ab("mkh-i-nguoi mkh-i-npc", { x: 990, y: 242, w: 50, h: 50, ax: "r" }, () => {
      let cR = a4.main;
      if (!cR) return;
      let cS = null,
        cT = 1 / 0;
      for (let cU of a4.chars.values()) {
        if (cU.kind !== Q || !a3.inView(cU)) continue;
        let cV = Math.hypot(cU.px - cR.px, cU.py - cR.py);
        cV < cT && ((cT = cV), (cS = cU));
      }
      cS && a3.interact(cS);
    }));
  function cs() {
    af.classList.toggle("is-bat", !!(cd && cd.luoi));
  }
  let cu = (cR) => {
    if (cd) {
      (cd.luoi !== cR > 0 && cd.datLuoi(cR > 0), cs());
      let cS = cp();
      cS && cm() && cS.setItem(cl + cm(), cR > 0 ? "hd" : "pk");
    }
  };
  ((af = ab("mkh-i-luoi", { ...d, ax: "r" }, () => cd && cu(cd.luoi ? 0 : 1))),
    cs(),
    b0.addEventListener("m-man-hd", () => cd && !cd.luoi && !cv && cu(1)));
  let cv = !1,
    cw = !1;
  (a2.on("pad:editing", (cR) => {
    ((cv = !!(cR && cR.on)),
      cd &&
        (cv && (cw = cd.luoi), cw && cd.luoi === cv && (cd.datLuoi(!cv), cs()), cv || (cw = !1)));
  }),
    cr(),
    a2.on("scene:enter", cr),
    cd && cd.dung());
  function cx(cR, cS, cT) {
    if (cR === "action") cy(cS);
    else {
      if (cR === "potion") {
        let cU = cT | 0,
          cV = a3.items && a3.items.store,
          [cW, cX] = C[cU] || C[0],
          cY = "padPot" + cU,
          cZ = new Map();
        if (cV && cV.slots) {
          for (let d2 of cV.slots.values())
            d2 && d2.id >= cW && d2.id <= cX && cZ.set(d2.id, (cZ.get(d2.id) || 0) + d2.count);
        }
        let d0 = aY.opt(cY),
          d1 = [];
        for (let [d3, d4] of cZ) {
          let d5 = cV.def(d3);
          d1.push({ chu: (d5 ? d5.name : d3) + "\x20x" + d4, onBam: () => aY.setOpt(cY, d3) });
        }
        (d1.push({ chu: "Tự chọn", onBam: () => aY.setOpt(cY, 0) }),
          p({
            neo: cS,
            w: 260,
            ds: d1,
            chon: d0 === 0 ? d1.length - 1 : [...cZ.keys()].indexOf(d0),
          }));
      }
    }
  }
  function cy(cR) {
    let cS = () => !!a4.target && a4.target.kind === P && a4.target !== a4.main,
      cT = [
        [0, "Tự Đánh", "tu-danh", () => a7.press("KeyZ"), "tt"],
        [0, "Chỉnh Tự Đánh", "chinh-tu-danh", () => L("afk-panel")],
        [0, "Trợ Chiến", "tro-chien", () => L("trochien")],
        [1, "Song Tu", "song-tu", () => cD(1), "cho"],
        [1, "Trị Thương", "tri-thuong", () => cD(2), "cho"],
        [1, "Tìm Song Tu", "tim-song-tu", () => cE(1)],
        [1, "Tìm Trị Thương", "tim-tri-thuong", () => cE(2)],
        [1, "Tâm Pháp", "tam-phap", () => a2.emit("dazuo:xinfa", { handled: !1 })],
        [2, "Tin bế quan", "gd-tin-bq", () => bf.moBang("tip"), "so-tip"],
        [2, "Thông báo", "gd-thong-bao", () => bf.moBang("tb"), "so-tb"],
        [2, "Thư", "gd-thu", () => ac("KeyH", "mail")],
        [2, "Tự Buff", "gd-buff", () => aY && aY.ctl.buff && aY.ctl.buff.tap && aY.ctl.buff.tap()],
        [2, "Ẩn Người Chơi", "gd-an-nguoi", () => bS(".minimap-players")],
        [2, "Chinh Phục", "gd-lien-server", () => bS(".ar-zhengfu")],
        [2, "Thông Tin BOSS", "gd-boss", () => bS(".minimap-zhengfu")],
        [2, "Thành Tựu", "gd-thanh-tuu", () => a2.emit("achieve:open")],
        [2, "Cá Nhân", "gd-danh-hieu", () => a2.emit("title:open")],
        [2, "Xem Mục Tiêu", "gd-xem-muc-tieu", c1],
        [2, "Bản Đồ", "gd-ban-do", () => ac("KeyM")],
        [2, "Chuyển Kênh", "gd-doi-kenh", () => L("line")],
        [2, "Âm Thanh", "gd-am-thanh", () => bS(".audio-btn")],
      ],
      cU = A({ ten: "mhd", z: 72 });
    ((cU.dataset.stack = "none"), document.documentElement.classList.add("mhd-mo"));
    let cV = (dd) => {
        (dd.key === "Escape" || dd.code === "Escape") &&
          (dd.preventDefault(), dd.stopImmediatePropagation(), cW());
      },
      cW = () => {
        (removeEventListener("keydown", cV, !0),
          cY(),
          cU.remove(),
          document.documentElement.classList.remove("mhd-mo"),
          cR.classList.remove("is-mo"),
          (cz = null));
      };
    (addEventListener("keydown", cV, !0), (cA = { dong: cW, co: new Set(Y()) }));
    let cX = Y().filter((dd) => dd.classList.contains("mhh-hop-moi"));
    cX.forEach((dd) => dd.classList.add("mhd-tren"));
    let cY = () => {
        ((cA = null), cX.forEach((dd) => dd.classList.remove("mhd-tren")));
      },
      cZ = w("div", "mk-che");
    cZ.addEventListener("pointerdown", (dd) => {
      (dd.preventDefault(),
        d0.remove(),
        cR.classList.remove("is-mo"),
        (cz = null),
        cY(),
        removeEventListener("keydown", cV, !0),
        setTimeout(cW, 400));
    });
    let d0 = w("div", "mhd-bang"),
      d1 = w("div", "mhd-muoi");
    d0.append(w("div", "mk-hop-toi mhd-nen"), d1, w("div", "mhd-tde", "Hành động"));
    let d2 = j({ kieu: "x", w: 38, h: 34, nhan: "Đóng", onBam: cW });
    (d2.classList.add("mhd-close"), d0.append(d2));
    let d3 = [w("div", "mhd-nhom", "Chiến đấu"), w("div", "mhd-nhom", "Đả toạ")];
    d3[1].append(w("small", "", "· Song Tu / Trị Thương cần chọn một người chơi"));
    let d4 = [w("div", "mhd-luoi"), w("div", "mhd-luoi")];
    (d3.push(w("div", "mhd-nhom", "Giao diện")),
      d4.push(w("div", "mhd-luoi is-cuon")),
      d3.forEach((dd, df) => x(dd, { y: [64, 218, 372][df] })),
      d4.forEach((dd, df) => x(dd, { y: [98, 252, 406][df] })),
      d0.append(d3[0], d4[0], d3[1], d4[1], d3[2], d4[2]));
    let d5 = cS();
    for (let [dd, df, dg, dh, dj] of cT) {
      let dk = dj === "cho" && !d5,
        dl = w("button", "mhd-o mhd-o--" + dg + (dk ? " is-cho" : ""));
      if (
        ((dl.type = "button"),
        dl.append(w("span", "mhd-vong"), w("span", "mhd-ten", df)),
        dj === "tt")
      )
        ((cz = w("span", "mhd-tt")), dl.append(cz), cC());
      else {
        if (dk) dl.append(w("span", "mhd-goi-y", "Chọn người chơi"));
        else {
          if (dj === "so-tip" || dj === "so-tb") {
            let dm = dj === "so-tip" ? bf.tip.moi : bf.tb.moi;
            dm > 0 && dl.append(w("span", "mkh-tin-so", dm > 99 ? "99+" : String(dm)));
          }
        }
      }
      (y(dl),
        dl.addEventListener("click", () => {
          if (dk) {
            ad(vt.needPlayer);
            return;
          }
          (dj !== "tt" && cW(), dh());
        }),
        d4[dd].append(dl));
    }
    (cU.append(cZ, d0), cR.classList.add("is-mo"));
    let d6 = u(),
      d7 = cR.getBoundingClientRect(),
      d8 = t(d6, d7.left, d7.top),
      d9 = d8.x + d7.width / d6.k / 2,
      da = Ci + 154,
      db = Math.max(8 - d6.ex, Math.min(1280 + d6.ex - oe - 8, Math.round(d9 - 162))),
      dc = Math.max(8 - d6.ey, Math.min(720 + d6.ey - da - 8, Math.round(d8.y - da - 10)));
    (x(d0, { x: db, y: dc, w: oe, h: da }),
      x(d1, { x: Math.max(20, Math.min(oe - 48, Math.round(d9 - db - 14))) }),
      d1.classList.toggle("hidden", dc + da > d8.y));
  }
  let cz = null,
    cA = null;
  (X((cR) => cA && cR.some((cS) => !cA.co.has(cS)) && cA.dong()),
    a2.on("auto:state", () => cz && cC()));
  let cB = w("button", "mkh-nut mkh-tu-danh hidden");
  ((cB.type = "button"),
    cB.append(
      w("span", "mkh-tu-danh-hinh"),
      w("span", "mkh-tu-danh-chu", O["挂机中"].replace(/[.…]+$/, "")),
      w("span", "mhd-tt is-bat", "Bật"),
    ),
    a9(cB, { x: 635, y: 514, w: 170, h: 52, ax: "r" }),
    y(cB),
    z(cB, 170, 52, { x: 20 }),
    cB.addEventListener("click", () => {
      (cB.blur(), a3.auto && a3.auto.state.isStart && a3.auto.stop());
    }),
    a8.append(cB),
    a2.on("auto:state", (cR) => cB.classList.toggle("hidden", !(cR && cR.on))));
  function cC() {
    let cR = !!(a3.auto && a3.auto.state && a3.auto.state.isStart);
    ((cz.textContent = cR ? "Bật" : "Tắt"), cz.classList.toggle("is-bat", cR));
  }
  function cD(cR) {
    let cS = a4.target,
      cT = a3.dazuo;
    if (!cS || cS.kind !== P || cS === a4.main) {
      ad(vt.needPlayer);
      return;
    }
    cT && typeof cT.requestPair == "function" && cT.requestPair(cR, cS.id);
  }
  function cE(cR) {
    let cS = a3.dazuo && a3.dazuo.panels;
    cS && cS.search[cR].toggle();
  }
  let cF = () => {
    (bb(".task-tracker", b3[0]), bb(".tm-hud", b3[1]));
    let cR = bb(".minimap-panel", bF);
    if (cR) {
      let cU = cR.querySelector(".minimap-maintip");
      cU &&
        (cU.classList.add("mkh-bd-maintip"),
        a8.append(a9(cU, { x: 680, y: 296, w: 180, h: 22, ax: "r" })));
      let cV = cR.querySelector(".minimap-count");
      cV && (cV.classList.add("mkh-bd-dem"), bE.append(cV));
      let cW = cR.querySelector(".minimap-pos"),
        cX = cR.querySelector(".minimap-scene-name");
      if (cW && !cW.dataset.mkh) {
        cW.dataset.mkh = "1";
        let d0 = () => {
          let d1 = cW.textContent.split(":");
          bG.textContent =
            d1.length === 2 ? "(" + d1[0].trim() + ",\x20" + d1[1].trim() + ")" : cW.textContent;
        };
        (new MutationObserver(d0).observe(cW, { childList: !0, characterData: !0, subtree: !0 }),
          d0());
      }
      if (cX && !cX.dataset.mkh) {
        cX.dataset.mkh = "1";
        let d1 = () => {
          bI.textContent = cX.textContent.replace(/^\[|\]$/g, "");
        };
        (new MutationObserver(d1).observe(cX, { childList: !0, characterData: !0, subtree: !0 }),
          d1());
      }
      let cY = cR.querySelector(".net-stat");
      cY && bd.append(cY);
      let cZ = cR.querySelector(".buff-root");
      cZ && bK.append(cZ);
    }
    let cS = a5.querySelector(".hud-events");
    (cS && cS.parentNode !== bj && bj.prepend(cS),
      ah.append(
        ...a5.querySelectorAll(
          ".hud-self > :is(.pve-dots, .pve-dots-fire, .af-regulate, .tm-self-leader)",
        ),
      ),
      b3[0].prepend(...a5.querySelectorAll(":scope > :is(.ar-hud, .pb-hud)")));
    let cT = bb(".ar-jing", bE);
    cT && !cT.classList.contains("mk-cham") && z(cT, 60, 47);
  };
  cF();
  let cG = a5.querySelector("#ui > .hud") || a5.querySelector(".hud"),
    cH = () => {
      let cR = !!cG && !cG.classList.contains("hidden");
      (a8.classList.toggle("hidden", !cR),
        a6.classList.toggle("mk-hud-on", cR),
        cR && (cF(), bC()));
    };
  return (
    cG && new MutationObserver(cH).observe(cG, { attributes: !0, attributeFilter: ["class"] }),
    a2.on("scene:enter", () => setTimeout(cH, 0)),
    cH(),
    Lo(a8, a1),
    { el: a8, luoi: bR, pkHop: c2, tin: bf }
  );
}
export { Ei as a, Ni as b, ms as c };
