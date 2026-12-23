import { c as d, d as e, f as g } from "./chunk-D3OASEAN.js";
import { A as h, F as i, G as k } from "./chunk-LJXN6APE.js";
import { c as l, e as m, f as n, i as o } from "./chunk-ENOQP7AN.js";
import { e as p } from "./chunk-7B2T4ORR.js";
import { a as s } from "./chunk-22EERFU2.js";
import { A as t } from "./chunk-DUIZS5LM.js";
var st =
    ".npc-lead-text, .mr-lead-text, .sg-lead-text, .tg-lead-tip, .fe-lead-text, .it-tip-scroll, .ntl-m .ntl-desc",
  Dt = 25;
function ct(u) {
  if (u.dataset.mkVan) return;
  u.dataset.mkVan = "1";
  let v = document.createElement("div");
  ((v.className = "mk-van-noi"), v.append(...u.childNodes), u.append(v), u.classList.add("mk-van"));
  let w = new k({ parent: u, viewport: u, content: v, x: 0, y: 0, height: u.clientHeight });
  ((u.vscroll = w), w.node.addEventListener("pointerdown", (z) => z.stopPropagation()));
  let x = w.update.bind(w);
  w.update = (z, H) => {
    (x(z, H), i(w));
  };
  let y = () => {
    u.clientHeight &&
      ((w.node.style.left = Math.max(0, u.clientWidth - Dt) + "px"),
      w.update(v.offsetHeight, !0),
      w.range > 0 && u.classList.add("mk-van-co-thanh"));
  };
  if (typeof ResizeObserver == "function") {
    let z = new ResizeObserver(y);
    (z.observe(u), z.observe(v));
  }
  y();
}
function rt(u) {
  let v = (w) => {
    w.nodeType === 1 && (w.matches(st) && ct(w), w.querySelectorAll(st).forEach(ct));
  };
  (v(u),
    typeof MutationObserver == "function" &&
      new MutationObserver((w) => w.forEach((x) => x.addedNodes.forEach(v))).observe(u, {
        childList: !0,
        subtree: !0,
      }));
}
var ut = 1280,
  ht = 720,
  zt = 40,
  S = (u, v) => Math.round(u * v) / v;
function F(u, v = 1) {
  let w = u && u.w > 0 ? u.w : 1280,
    x = u && u.h > 0 ? u.h : 720,
    y = S(Math.min(w / 1280, x / 720), 100000),
    z = v > 0 ? v : 1,
    H = 1 / (y * z);
  return {
    k: y,
    x: S(((u && u.x) || 0) + (w - 1280 * y) / 2, 100),
    y: S(((u && u.y) || 0) + (x - 720 * y) / 2, 100),
    ex: S(Math.max(0, (w / y - 1280) / 2), 100),
    ey: S(Math.max(0, (x / y - 720) / 2), 100),
    u: S(H, 10000),
    hit: S(40 * H, 100),
  };
}
function dt(u, v, w) {
  return { x: (v - u.x) / u.k, y: (w - u.y) / u.k };
}
function Yt(u, v, w) {
  return { x: u.x + v * u.k, y: u.y + w * u.k };
}
function X(v, w, x = {}) {
  let y = x.ex || 0,
    z = x.ey || 0,
    H = x.gap === void 0 ? 6 : x.gap,
    I = -y,
    L = 1280 + y - w.w,
    M = -z,
    R = 720 + z - w.h,
    a0 = v.x + v.w + H;
  (a0 > L && (a0 = v.x - H - w.w),
    a0 < I && (a0 = Math.max(I, Math.min(L, v.x + (v.w - w.w) / 2))));
  let a1 = Math.max(M, Math.min(R, v.y));
  return { x: a0, y: a1 };
}
function jt(u, v) {
  return Math.max(1, Math.ceil(Math.max(0, u) / Math.max(1, v)));
}
function K(u, v, w) {
  let x = Math.floor(Number(String(u).replace(/[^\d-]/g, "")));
  return Number.isFinite(x) ? Math.max(v, Math.min(w, x)) : v;
}
var Et = [
    "top",
    "than",
    "hoa-van",
    "tieu-de",
    "dong",
    "dong-an",
    "the-ngang",
    "the-ngang-chon",
    "the-trai",
    "the-trai-chon",
    "nut",
    "nut-an",
    "nut-vang",
    "nut-nho",
    "nut-nho-an",
    "nut-nho-tat",
    "nut-nho-vang",
    "nut-trang",
    "nut-trang-an",
    "cong",
    "cong-an",
    "tru",
    "x-nho",
    "x-nho-an",
    "tick",
    "tick-bat",
    "o",
    "o-chon",
    "o-khoa",
    "luoi-dem",
    "dong-chon",
    "sao-nho",
    "sao-nho-bat",
    "sao-1",
    "sao-2",
    "sao-3",
    "sao-4",
    "sao-5",
    "sao-6",
    "sao-7",
    "mui-len",
    "mui-xuong",
    "mui-trai",
    "mui-phai",
    "cuon-len",
    "cuon-xuong",
    "cuon-ranh",
    "cuon-slip",
    "cuon-slip-tay",
    "chu-giai",
    "meo",
    "thuc-don",
    "o-dien",
    "thanh",
    "muc-trai",
    "muc-phai",
    "muc",
    "nv-nen",
    "nv-be",
    "nv-18",
    "nv-p-shaolin",
    "nv-ps-shaolin",
    "nv-p-quanzhen",
    "nv-ps-quanzhen",
    "nv-p-taohua",
    "nv-ps-taohua",
    "nv-p-gumu",
    "nv-ps-gumu",
    "nv-p-baituoshan",
    "nv-ps-baituoshan",
    "nv-p-mingjiao",
    "nv-ps-mingjiao",
    "nv-tao",
    "nv-thanh-ten",
    "nv-tieu-nv",
    "nv-tieu-phai",
    "nv-tieu-anh",
    "nv-o-ten",
    "nv-hop",
    "nv-bang",
    "nv-dong-chon",
    "nv-dong",
    "npc-nut",
    "npc-nut-roi",
    "npc-nv-chinh",
    "npc-nv-phu",
    "npc-nv-ngay",
    "npc-nv-tuan",
    "nvu-nhom",
    "nvu-nhom-mo",
    "nvu-dong",
    "nvu-dong-chon",
    "nvu-co-xanh",
    "nvu-co-tim",
    "nvu-co-luc",
    "nvu-co-xanh-mo",
    "nvu-co-tim-mo",
    "nvu-co-luc-mo",
    "nvu-cuon-phu",
    "nvu-cuon-phu-mo",
    "nvu-cuon-ngay",
    "nvu-cuon-ngay-mo",
    "nvu-cuon-tuan",
    "nvu-cuon-tuan-mo",
    "nvu-nut",
    "nvu-nut-tat",
    "nvu-nut-vang",
    "nvu-nut-vang-40",
    "nvu-npc",
    "nvu-npc-toi",
    "nvu-npc-cam",
    "nvu-trai-a",
    "nvu-trai-b",
    "nvu-vong-nen",
    "nvu-a-hop1",
    "nvu-a-mota",
    "nvu-a-nv",
    "nvu-a-thuong",
    "nvu-b-o",
    "vt-nen-ca",
    "vt-nen-nc",
    "vt-o-chon",
    "vt-mui-vang",
    "vt-mui-ngoc",
    "vt-o-nc",
    "vt-ds",
    "vt-ink",
    "vt-o-thuong",
    "vt-hop-nho",
    "vt-tieu-nho",
    "vt-nen-moi",
    "vt-nen-thuong",
    "nut-tat",
    "nut-vang-tat",
    "nut-vang-an",
    "nut-nho-vang-an",
    "tru-an",
    "cong-tat",
    "tru-tat",
    "tick-tat",
    "tick-bat-tat",
    "o-tat",
    "o-pc-trang",
    "o-pc-lam",
    "o-pc-luc",
    "o-pc-tim",
    "o-pc-cam",
    "thanh-vang",
    "thanh-do",
    "loi-bao",
    "bd-nen",
    "bd-nen-gioi",
    "bd-dong",
    "bd-dong-chon",
    "truyen-nen",
    "pb-nen",
    "pb-dong",
    "pb-dong-chon",
    "pb-o-chon",
    "pb-menu",
    "pb-menu-chon",
    "pb-mui",
    "pb-sao",
    "pb-sao-tat",
    "pl-nen",
    "tai-nen",
    "tai-thanh",
    "tai-day",
    "dn-nen",
    "dn-bia",
    "dn-o",
    "dn-nut",
    "dn-nut-an",
    "dn-may",
    "dn-may-an",
    "dn-tk",
    "dn-o-may",
    "dn-o-may-chon",
  ],
  St = ["css/m/font.css", "css/m/kit.css"],
  Pt = [
    '500 18px "MK Grenze"',
    '600 28px "MK Grenze"',
    '600 16px "MK Manrope"',
    '500 15px "MK Roboto Slab"',
    '500 12px "MK Inter"',
    '500 18px "MK IBM Plex Sans"',
  ];
function Bt(u) {
  return new URL(t("img/brand/m-" + u + ".webp"), document.baseURI).href;
}
var b = null;
function Ut() {
  return b !== null;
}
function pt() {
  return b ? b.ui : null;
}
function P() {
  return b && b.fit ? b.fit : F({ x: 0, y: 0, w: 1280, h: 720 }, 1);
}
function mt(u) {
  return b ? (b.listeners.add(u), () => b && b.listeners.delete(u)) : () => {};
}
function Ht(u) {
  let v = Number.parseFloat(u.style.getPropertyValue("--vl-scale"));
  return v > 0 ? v : 1;
}
function W() {
  if (!b) return;
  let u = b.probe,
    v = { x: u.offsetLeft, y: u.offsetTop, w: u.offsetWidth, h: u.offsetHeight };
  if (!(v.w > 0) || !(v.h > 0)) return;
  let w = document.documentElement,
    x = F(v, Ht(w)),
    y = b.fit;
  if (
    y &&
    y.k === x.k &&
    y.x === x.x &&
    y.y === x.y &&
    y.u === x.u &&
    w.style.getPropertyValue("--mk-k") !== ""
  )
    return;
  b.fit = x;
  let z = w.style;
  (z.setProperty("--mk-k", String(x.k)),
    z.setProperty("--mk-x", x.x + "px"),
    z.setProperty("--mk-y", x.y + "px"),
    z.setProperty("--mk-ex", String(x.ex)),
    z.setProperty("--mk-ey", String(x.ey)),
    z.setProperty("--mk-hit", x.hit + "px"));
  for (let H of b.listeners) H(x);
}
function lt(u, v) {
  return new Promise((w) => {
    let x = (y, z) => {
      let H = document.createElement("link");
      ((H.rel = "stylesheet"),
        (H.href = y),
        v && (H.media = "print"),
        (H.onload = () => {
          ((H.media = "all"), w(!0));
        }),
        (H.onerror = () => {
          (H.remove(),
            z
              ? x(y + (y.includes("?") ? "&" : "?") + "retry=1", !1)
              : (p(new Error("không nạp được " + u), { where: "m-kit" }), w(!1)));
        }),
        document.head.appendChild(H));
    };
    x(t(u), !0);
  });
}
var Z = null;
function Jt(v) {
  if (Z) return Z;
  let w = v && v.ui ? v.ui : document.getElementById("ui");
  if (!w) return Promise.reject(new Error("bộ khung điện thoại: không thấy #ui"));
  let x = document.documentElement;
  (x.classList.add("mk-on"), l((a0) => x.classList.toggle("mk-co-cua-so", a0.length > 0)), rt(w));
  for (let a0 of Et) x.style.setProperty("--mk-i-" + a0, 'url("' + Bt(a0) + "\x22)");
  let y = v && v.trang === "web-login",
    z = St.map((a1) => (y && a1.endsWith("/font.css") ? void lt(a1, !0) : lt(a1))),
    H = document.createElement("div");
  ((H.className = "mk-do"),
    (H.dataset.stack = "none"),
    (H.style.cssText =
      "position:absolute;left:var(--vl-safe-x,0px);right:var(--vl-safe-x,0px);top:var(--vl-safe-t,0px);bottom:0;visibility:hidden;pointer-events:none;z-index:-1"),
    w.appendChild(H),
    (b = { ui: w, fit: null, probe: H, listeners: new Set() }),
    W(),
    window.addEventListener("resize", W),
    window.addEventListener("orientationchange", W));
  let I = !1,
    L = () => {
      I ||
        ((I = !0),
        requestAnimationFrame(() => {
          ((I = !1), W());
        }));
    };
  (typeof ResizeObserver == "function" && new ResizeObserver(L).observe(H),
    typeof MutationObserver == "function" &&
      new MutationObserver(L).observe(x, { attributes: !0, attributeFilter: ["style", "class"] }));
  let M = () =>
      document.fonts && typeof document.fonts.load == "function"
        ? Promise.all(Pt.map((a1) => document.fonts.load(a1).catch(() => null)))
        : Promise.resolve(),
    R = new Promise((a1) => setTimeout(a1, 6000));
  return (
    (Z = Promise.race([Promise.all(z).then(y ? null : M), R]).then(() => {
      W();
    })),
    Z
  );
}
function r(u, v, w) {
  let x = document.createElement(u);
  return (v && (x.className = v), w != null && (x.textContent = String(w)), x);
}
function f(u, v) {
  if (!v) return u;
  let w = u.style;
  return (
    v.x != null && (w.left = v.x + "px"),
    v.y != null && (w.top = v.y + "px"),
    v.w != null && (w.width = v.w + "px"),
    v.h != null && (w.height = v.h + "px"),
    u
  );
}
function A(u, v) {
  let w = r("span", "mk-chu mk-chu--" + v);
  return (B(w, u), w);
}
function B(u, v) {
  ((u.textContent = String(v)), (u.dataset.t = String(v)));
}
function T(u) {
  let v = () => u.classList.remove("is-an");
  return (
    u.addEventListener("pointerdown", (w) => {
      (w.button || 0) === 0 &&
        !u.disabled &&
        !u.classList.contains("is-tat") &&
        u.classList.add("is-an");
    }),
    u.addEventListener("pointerup", v),
    u.addEventListener("pointercancel", v),
    u.addEventListener("pointerleave", v),
    u
  );
}
function D(u, v, w, x) {
  (u.classList.add("mk-cham"),
    x &&
      typeof x == "object" &&
      x.lap &&
      (u.classList.add("mk-cham--lap"),
      Array.isArray(x.lap) &&
        (u.style.setProperty("--mk-lap-l", x.lap[0] + "px"),
        u.style.setProperty("--mk-lap-r", x.lap[1] + "px"))),
    u.style.setProperty("--mk-w", v + "px"),
    u.style.setProperty("--mk-h", w + "px"));
  let y = typeof x == "number" ? x : x && x.x,
    z = typeof x == "number" ? x : x && x.y;
  return (
    y != null && u.style.setProperty("--mk-khe-x", y + "px"),
    z != null && u.style.setProperty("--mk-khe-y", z + "px"),
    u
  );
}
function Qt(u, v) {
  let w = r("span", "mk-thieu-art", "THIẾU ART: " + u);
  return ((w.hidden = !/[?&]thieuart/.test(location.search)), v && v.append(w), w);
}
var sn = 56;
function E(u = {}) {
  let v = r(
    "div",
    "mk-frame" +
      (u.full ? " mk-full" : "") +
      (u.ten ? "\x20" + u.ten : "") +
      (u.an ? " hidden" : ""),
  );
  u.z != null && (v.style.zIndex = String(u.z));
  let w = pt();
  return (w && w.appendChild(v), v);
}
var _ = null;
function ft(u, v, w) {
  if (u && !v.classList.contains("hidden")) {
    let x = w.getBoundingClientRect();
    _ = { ho: u, el: v, left: x.left, top: x.top, at: Date.now() };
  }
}
function Nt(v, w, x) {
  let y = _;
  _ = null;
  let z = w.parentElement,
    H = document.querySelector(".mk-do");
  if (!v || !y || y.ho !== v || y.el === w || Date.now() - y.at > 600 || !z || !H) return;
  let I = z.getBoundingClientRect().width / z.offsetWidth || 1,
    L = x.getBoundingClientRect(),
    M = H.getBoundingClientRect(),
    R = y.left - L.left,
    a0 = y.top - L.top;
  ((R = Math.min(R, M.right - L.right)),
    (a0 = Math.min(a0, M.bottom - L.bottom)),
    (Math.abs(R) >= 1 || Math.abs(a0) >= 1) && d(w, R / I + "px " + a0 / I + "px"));
}
function U(v) {
  let w = v.w,
    x = v.h,
    y = v.x != null ? v.x : Math.round((1280 - w) / 2),
    z = v.y != null ? v.y : Math.round((720 - x) / 2 + 10),
    H = E({ ten: v.ten, an: v.an !== !1 }),
    I = f(r("div", "mk-cs"), { x: y, y: z, w: w, h: x });
  (I.append(r("div", "mk-cs-than"), r("div", "mk-cs-top")),
    v.hoaVan !== !1 && x >= 300 && I.append(r("div", "mk-cs-hoa")));
  let L = r("div", "mk-cs-tieu-de"),
    M = A(v.tieuDe || "", "tieu-de");
  (L.append(M),
    v.tieuDeW && ((L.style.width = v.tieuDeW + "px"), (L.style.padding = "0")),
    I.append(L),
    H.append(I));
  let R = {
    el: H,
    cs: I,
    x: y,
    y: z,
    w: w,
    h: x,
    nutDong: null,
    them(...a0) {
      return (H.append(...a0), R);
    },
    tieuDe(a0) {
      B(M, a0);
    },
    get mo() {
      return !H.classList.contains("hidden");
    },
    hien() {
      let a0 = H.classList.contains("hidden");
      (a0 && e(H), H.classList.remove("hidden"), o(H), a0 && Nt(v.ho, H, I), v.neCan && xt(H, I));
    },
    an() {
      (ft(v.ho, H, I), H.classList.add("hidden"));
    },
    dong() {
      H.classList.contains("hidden") ||
        (ft(v.ho, H, I), H.classList.add("hidden"), v.onDong && v.onDong());
    },
    huy() {
      H.remove();
    },
  };
  if (
    (v.neCan &&
      mt(() => {
        H.classList.contains("hidden") || xt(H, I);
      }),
    v.dong !== !1)
  ) {
    let a0 = T(D(r("button", "mk-close"), 80, 80));
    ((a0.type = "button"),
      a0.setAttribute("aria-label", "Đóng"),
      a0.addEventListener("click", () => R.dong()),
      I.append(a0),
      (R.nutDong = a0));
  }
  return (g(H, I), R);
}
var gt = 8;
function xt(v, w) {
  v.style.translate = "";
  let x = document.querySelector(".vl-joy"),
    y = document.querySelector(".mk-do"),
    z = v.parentElement;
  if (!x || !y || !z || !z.offsetWidth) return 0;
  let H = x.getBoundingClientRect();
  if (!H.width) return 0;
  let I = w.getBoundingClientRect(),
    L = Math.floor(y.getBoundingClientRect().right - gt - I.right),
    M = Math.max(0, Math.min(Math.ceil(H.right + gt - I.left), L));
  if (M > 0) {
    let R = z.getBoundingClientRect().width / z.offsetWidth || 1;
    v.style.translate = M / R + "px 0";
  }
  return M;
}
function At(u) {
  let v = f(r("div", "mk-the-cuon"), { x: u.x, y: u.y, w: u.w, h: u.h }),
    w = f(r("div", "mk-abs mk-the-cuon-nhin"), { x: 0, y: 0, w: u.w, h: u.h }),
    x = f(r("div", "mk-abs mk-the-cuon-noi"), { x: 0, y: 0, w: u.w, h: u.h });
  (w.append(x), v.append(w));
  let y = new k({ parent: v, viewport: w, content: x, x: u.thanhX, y: 0, height: u.h, vuot: !0 });
  return (
    u.vao && u.vao.append(v),
    {
      el: v,
      noi: x,
      vs: y,
      datCao(z) {
        ((x.style.height = z + "px"), y.update(z, !0));
      },
      cuonToi(z, H) {
        z < y.offset ? y.setOffset(z) : z + H > y.offset + u.h && y.setOffset(z + H - u.h);
      },
    }
  );
}
var V = 660,
  Wt = 56;
function cn(v) {
  let w = v.kieu || "ngang",
    x = v.buoc || { ngang: 181, trai: 70, trang: 52 }[w];
  w === "trai" &&
    !v.buoc &&
    v.ds.length > 1 &&
    (x = Math.max(Wt, Math.min(x, Math.floor((V - v.y - 60) / (v.ds.length - 1)))));
  let y = w === "trai" && !v.buoc && v.ds.length > 1 && v.y + (v.ds.length - 1) * x + 60 > V,
    z = null,
    H = V - v.y,
    I = (v.ds.length - 1) * x + 60,
    L = [],
    M = -1,
    R = {
      nodes: L,
      buoc: x,
      get chon() {
        return M;
      },
      datChon(a0) {
        ((M = a0),
          L.forEach((a1, a2) => {
            a1.classList.toggle("is-chon", a2 === a0);
            let a3 = a1.querySelector(".mk-chu");
            a3 &&
              (a3.className =
                "mk-chu mk-chu--" +
                (w === "trai" ? "the-trai" : "the") +
                (a2 === a0 ? "-chon" : ""));
          }),
          z && a0 >= 0 && z.cuonToi(a0 * x, 60));
      },
      datChu(a0, a1) {
        let a2 = L[a0] && L[a0].querySelector(".mk-chu");
        a2 ? B(a2, a1) : L[a0] && (L[a0].textContent = a1);
      },
      hien(a0, a1) {
        L[a0] && L[a0].classList.toggle("hidden", !a1);
      },
    };
  return (
    y && ((z = At({ x: v.x, y: v.y, w: 180, h: H, thanhX: -17, vao: v.vao })), z.datCao(I)),
    v.ds.forEach((a0, a1) => {
      let a2 = r("button", "mk-the mk-the--" + w);
      ((a2.type = "button"), w === "trang" ? (a2.textContent = a0) : a2.append(A(a0, "the")));
      let a3 = y
        ? { x: 0, y: a1 * x }
        : w === "ngang"
          ? { x: v.x + a1 * x, y: v.y }
          : { x: v.x, y: v.y + a1 * x };
      f(a2, a3);
      let a4 = w === "trang" ? v.w || 107 : 180,
        a5 = w === "ngang" ? 50 : w === "trai" ? 60 : v.h || 42;
      (w === "trang" && (v.w || v.h) && f(a2, { w: a4, h: a5 }),
        D(a2, a4, a5, w === "ngang" ? { x: x - a4 } : { y: Math.max(0, x - a5) }),
        a2.addEventListener("click", () => {
          a1 !== M && (R.datChon(a1), v.onChon && v.onChon(a1));
        }),
        L.push(a2),
        z
          ? (a2.addEventListener("vl-cuon-toi", () => z.cuonToi(a1 * x, 60)), z.noi.append(a2))
          : v.vao && v.vao.append(a2));
    }),
    R.datChon(v.chon != null ? v.chon : 0),
    R
  );
}
function rn(u) {
  let v = f(r("div", "mk-bang"), { x: u.x - 1, y: u.y - 1, w: u.w + 2, h: u.h + 2 });
  return (u.vao && u.vao.append(v), v);
}
function un(u) {
  let v = f(r("div", "mk-hop-" + (u.kieu || "toi")), u);
  return (u.vao && u.vao.append(v), v);
}
function hn(u) {
  let v = f(r("div", "mk-muc"), { x: u.x, y: u.y, w: u.w }),
    w = r("span", "mk-muc-chu", u.chu);
  return (v.append(w), u.vao && u.vao.append(v), { el: v, datChu: (x) => (w.textContent = x) });
}
var vt = {
    to: { w: 200, h: 65 },
    vang: { w: 200, h: 65 },
    nho: { w: 130, h: 40 },
    "nho-vang": { w: 130, h: 40 },
    cong: { w: 45, h: 39 },
    tru: { w: 45, h: 39 },
    x: { w: 30, h: 26 },
  },
  It = { to: "vang", nho: "nho-vang" };
function C(u) {
  let v = It[u.kieu || "to"] || u.kieu || "to",
    w = vt[v] || vt.to,
    x = r("button", "mk-nut mk-nut--" + v, u.chu);
  ((x.type = "button"), u.ct && (x.dataset.ct = u.ct));
  let y = u.w != null ? u.w : w.w,
    z = u.h != null ? u.h : w.h;
  return (
    f(x, { x: u.x, y: u.y, w: y, h: z }),
    D(x, y, z, u.khe),
    T(x),
    (u.nhan || (!u.chu && v === "x")) && x.setAttribute("aria-label", u.nhan || "Đóng"),
    u.onBam && x.addEventListener("click", (H) => u.onBam(H)),
    (x.datChu = (H) => {
      x.textContent = H;
    }),
    (x.datTat = (H) => {
      x.disabled = !!H;
    }),
    x.datTat(u.tat),
    u.vao && u.vao.append(x),
    x
  );
}
function mn(v, w, x = {}) {
  let y = x.gap != null ? x.gap : 13,
    z = x.khe != null ? x.khe : x.doc ? 4 : 20,
    H = (M) => ({ w: parseFloat(M.style.width) || 0, h: parseFloat(M.style.height) || 0 });
  if (x.doc) {
    let M = v.y + v.h - y;
    for (let R of [...w].reverse()) {
      let { h: a0 } = H(R);
      ((M -= a0),
        f(R, { x: x.x != null ? x.x : Math.round(v.x + (v.w - H(R).w) / 2), y: M }),
        (M -= z));
    }
    return;
  }
  let I = w.reduce((a1, a2) => a1 + H(a2).w, 0) + z * (w.length - 1),
    L = x.x != null ? x.x : Math.round(v.x + (v.w - I) / 2);
  for (let a1 of w) {
    let { w: a2, h: a3 } = H(a1);
    (f(a1, { x: L, y: v.y + v.h - y - a3 }), (L += a2 + z));
  }
}
function kt(u) {
  let v = r("div", "mk-tick");
  v.setAttribute("role", "checkbox");
  let w = r("span", "mk-tick-o"),
    x = r("span", "mk-tick-chu", u.chu);
  (v.append(w, x), f(v, { x: u.x, y: u.y }), D(v, 300, 32, u.khe));
  let y = !!u.bat,
    z = !!u.tat,
    H = () => {
      (v.classList.toggle("is-bat", y),
        v.classList.toggle("is-tat", z),
        v.setAttribute("aria-checked", y ? "true" : "false"));
    };
  return (
    (v.dataset.vlTap = "1"),
    u.ct && (v.dataset.ct = u.ct),
    v.addEventListener("click", () => {
      z || ((y = !y), H(), u.onDoi && u.onDoi(y));
    }),
    H(),
    u.vao && u.vao.append(v),
    {
      el: v,
      get bat() {
        return y;
      },
      datBat(I) {
        ((y = !!I), H());
      },
      datTat(I) {
        ((z = !!I), H());
      },
      datChu(I) {
        x.textContent = I;
      },
    }
  );
}
function fn(u) {
  let v = f(r("div", "mk-dien" + (u.giua ? " is-giua" : "")), {
      x: u.x,
      y: u.y,
      w: u.w,
      h: u.h || 39,
    }),
    w = r("span", "", u.chu != null ? String(u.chu) : "");
  return (
    v.append(w),
    u.mau && (v.style.color = u.mau),
    u.vao && u.vao.append(v),
    { el: v, datChu: (x) => (w.textContent = String(x)) }
  );
}
function gn(u) {
  let v = f(r("div", "mk-dien"), { x: u.x, y: u.y, w: u.w, h: u.h || 46 }),
    w = r("span", "mk-tien-hinh");
  u.hinh ? (w.style.backgroundImage = 'url("' + u.hinh + "\x22)") : (w.style.display = "none");
  let x = r("span", "", u.so != null ? yt(u.so) : "");
  return (
    v.append(w, x),
    u.vao && u.vao.append(v),
    {
      el: v,
      datSo: (y) => (x.textContent = yt(y)),
      datHinh: (y) => {
        ((w.style.display = y ? "" : "none"),
          (w.style.backgroundImage = y ? 'url("' + y + "\x22)" : ""));
      },
    }
  );
}
function yt(u) {
  return typeof u != "number" || !Number.isFinite(u)
    ? String(u)
    : Math.trunc(u)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}
function xn(u) {
  let v = f(r("label", "mk-dien"), { x: u.x, y: u.y, w: u.w, h: u.h || 46 }),
    w = r("input");
  return (
    (w.type = "text"),
    (w.autocomplete = "off"),
    (w.spellcheck = !1),
    u.goiY && (w.placeholder = u.goiY),
    u.toiDa && (w.maxLength = u.toiDa),
    (w.value = u.giaTri || ""),
    w.addEventListener("input", () => u.onDoi && u.onDoi(w.value)),
    w.addEventListener("keydown", (x) => {
      x.key === "Enter" && (w.blur(), u.onXong && u.onXong(w.value));
    }),
    v.append(w),
    D(v, u.w, u.h || 46, u.khe),
    u.vao && u.vao.append(v),
    {
      el: v,
      input: w,
      get giaTri() {
        return w.value;
      },
      datGiaTri: (x) => (w.value = x),
    }
  );
}
function vn(x) {
  let y = x.min != null ? x.min : 1,
    z = x.buoc || 1,
    H = x.max,
    I = x.w || 120,
    L = x.khe != null ? x.khe : 5,
    M = K(x.giaTri != null ? x.giaTri : y, y, H),
    R = !1,
    a0 = f(r("div", "mk-abs"), { x: x.x, y: x.y, w: 45 + L + I + L + 45, h: 39 }),
    a1 = x.kheY != null ? { y: x.kheY } : void 0,
    a2 = C({ kieu: "tru", x: 0, y: 0, nhan: "Giảm", khe: a1 }),
    a3 = C({ kieu: "cong", x: 45 + L + I + L, y: 0, nhan: "Tăng", khe: a1 }),
    a4 = f(r("label", "mk-dien is-giua"), { x: 45 + L, y: 0, w: I, h: 39 });
  D(a4, I, 39, { x: L, y: x.kheY });
  let a5 = r("input");
  ((a5.type = "text"),
    (a5.inputMode = "numeric"),
    (a5.autocomplete = "off"),
    a4.append(a5),
    a0.append(a2, a4, a3));
  let a6 = (a8, a9) => {
      let aa = R && a9 ? M : K(a8, y, H),
        ab = aa !== M;
      ((M = aa),
        (a5.value = String(aa)),
        (a3.disabled = R || aa >= H),
        (a2.disabled = R || aa <= y),
        (a5.disabled = R),
        ab && a9 && x.onDoi && x.onDoi(aa));
    },
    a7 = (a8, a9) => {
      let aa = 0,
        ab = 0,
        ac = () => {
          (clearTimeout(aa), clearInterval(ab));
        };
      a8.addEventListener("pointerdown", () => {
        (ac(),
          (aa = setTimeout(() => {
            ab = setInterval(() => a6(M + a9 * z, !0), 80);
          }, 450)));
      });
      for (let ad of ["pointerup", "pointercancel", "pointerleave"]) a8.addEventListener(ad, ac);
      a8.addEventListener("click", () => a6(M + a9 * z, !0));
    };
  return (
    a7(a3, 1),
    a7(a2, -1),
    a5.addEventListener("change", () => a6(a5.value, !0)),
    a5.addEventListener("blur", () => a6(a5.value, !0)),
    a5.addEventListener("keydown", (a8) => {
      a8.key === "Enter" && a5.blur();
    }),
    a6(M, !1),
    x.vao && x.vao.append(a0),
    {
      el: a0,
      get giaTri() {
        return M;
      },
      datGiaTri: (a8) => a6(a8, !1),
      datMax(a8) {
        ((H = a8), a6(M, !1));
      },
      datTat(a8) {
        ((R = !!a8), a6(M, !1));
      },
    }
  );
}
function bt(u) {
  let v = f(r("div", "mk-thanh"), { x: u.x, y: u.y, w: u.w || 108, h: u.h || 8 }),
    w = r("div", "mk-thanh-day"),
    x = r("div", "mk-thanh-chu");
  (v.append(w, x),
    u.mau && u.mau !== "xanh" && w.classList.add(u.mau === "do" ? "is-do" : "is-vang"));
  let y = 0,
    z = 1,
    H = () => {
      let L = z > 0 ? Math.max(0, Math.min(1, y / z)) : 0;
      ((w.style.width = "calc((100% - 2px) * " + L + ")"),
        (w.style.display = L > 0 ? "" : "none"),
        u.chu === "so"
          ? (x.textContent = y + "/" + z)
          : u.chu !== "khong" && (x.textContent = Math.floor(L * 100) + "%"));
    },
    I = {
      el: v,
      datGiaTri(L, M) {
        ((y = Number(L) || 0), M != null && (z = Number(M) || 0), H());
      },
    };
  return (I.datGiaTri(u.giaTri || 0, u.toiDa != null ? u.toiDa : 1), u.vao && u.vao.append(v), I);
}
function bn(u) {
  let v = u.co || 58,
    w = f(r("div", "mk-sao"), { x: u.x, y: u.y, w: v, h: Math.round((v * 57) / 58) }),
    x = {
      el: w,
      datCap(y) {
        let z = Math.max(1, Math.min(7, Math.round(y) || 1));
        w.style.backgroundImage = "var(--mk-i-sao-" + z + ")";
      },
    };
  return (x.datCap(u.cap), u.vao && u.vao.append(w), x);
}
function wn(u) {
  let v = u.buoc || 29.035,
    w = f(r("div", "mk-abs"), { x: u.x, y: u.y, w: (u.tong - 1) * v + 24, h: 24 }),
    x = [];
  for (let z = 0; z < u.tong; z++) {
    let H = f(r("div", "mk-sao-nho"), { x: z * v, y: 0 });
    (x.push(H), w.append(H));
  }
  let y = {
    el: w,
    datSang(I) {
      x.forEach((L, M) => L.classList.toggle("is-bat", M < I));
    },
  };
  return (y.datSang(u.sang || 0), u.vao && u.vao.append(w), y);
}
function Q(u) {
  if (!u) return { x: 640, y: 360, w: 0, h: 0 };
  if (typeof u.getBoundingClientRect == "function") {
    let v = u.getBoundingClientRect(),
      w = P(),
      x = dt(w, v.left, v.top);
    return { x: x.x, y: x.y, w: v.width / w.k, h: v.height / w.k };
  }
  return u;
}
function wt(u, v) {
  let w = r("div", "mk-che");
  return (
    w.addEventListener("pointerdown", (x) => {
      (x.preventDefault(), v());
    }),
    u.append(w),
    w
  );
}
function Hn(v = {}) {
  let w = E({ ten: "mk-lop-chu-giai", z: 58 });
  w.dataset.stack = "none";
  let x = Math.min(v.w || 327, 1280 + 2 * P().ex - 16),
    y = f(r("div", "mk-hop-toi mk-chu-giai"), { w: x }),
    z = r("div");
  y.append(z);
  for (let R of v.dong || []) {
    if (R.kieu === "ke") {
      z.append(r("div", "mk-chu-giai-ke"));
      continue;
    }
    let a0 = r("div", R.kieu === "mo-ta" ? "mk-chu-giai-mo-ta" : "mk-chu-giai-dong", R.chu || "");
    if ((R.mau && (a0.style.color = R.mau), R.phai != null)) {
      ((a0.style.display = "flex"), (a0.style.justifyContent = "space-between"));
      let a1 = r("span", "", R.phai);
      ((a1.className = "mk-chu-giai-phai"),
        (a1.style.color = R.mauPhai || "var(--mk-trang)"),
        a0.append(a1));
    }
    z.append(a0);
  }
  let H = n(m(), () => L.an()),
    I = null,
    L = {
      el: w,
      hop: y,
      noiDung: z,
      datCho() {
        let a2 = P(),
          a3 = Math.floor(720 + 2 * a2.ey - 16),
          a4 = I ? I.noi.offsetHeight + 40 : z.offsetHeight + 40;
        if (!I && a4 > a3) {
          ((I = Lt({ vao: y })), I.noi.append(z));
          let a6 = I.el.querySelector(".vsb");
          v.xuyen && a6 && (a6.style.pointerEvents = "auto");
        }
        I && ((y.style.height = Math.min(I.noi.offsetHeight + 40, a3) + "px"), I.capNhat(!0));
        let a5 = X(Q(v.neo), { w: x, h: y.offsetHeight || 200 }, { ex: a2.ex, ey: a2.ey });
        f(y, a5);
      },
      an() {
        (H(),
          w.isConnected &&
            (w.remove(), document.removeEventListener("pointerdown", M, !0), v.onAn && v.onAn()));
      },
    },
    M = (a2) => {
      if (I && a2) {
        let a3 = y.getBoundingClientRect();
        if (
          a2.clientX >= a3.left &&
          a2.clientX <= a3.right &&
          a2.clientY >= a3.top &&
          a2.clientY <= a3.bottom
        ) {
          (a2.target instanceof Element && a2.target.closest(".vsb")) ||
            (a2.stopPropagation(), I.vs.startSwipe(a2));
          return;
        }
      }
      L.an();
    };
  return (
    v.xuyen
      ? ((w.style.pointerEvents = "none"),
        (y.style.pointerEvents = "none"),
        document.addEventListener("pointerdown", M, !0))
      : wt(w, () => L.an()),
    w.append(y),
    L.datCho(),
    L
  );
}
var J = null;
function Rt(u) {
  (J && J.an(), (J = u(!0) || null));
}
function Nn(u, v) {
  let w = () => Rt(v);
  return (
    u.addEventListener("click", w, !0),
    u.addEventListener("contextmenu", (x) => {
      (x.preventDefault(), w());
    }),
    u
  );
}
function An(u) {
  let v = u.vao || E({ ten: "mk-lop-meo", z: 56 });
  u.vao || (v.dataset.stack = "none");
  let w = u.w || 300,
    x = f(r("div", "mk-hop-meo mk-meo"), { x: u.x, y: u.y, w: w }),
    y = r("div", "", u.chu || "");
  if (
    ((y.style.cssText =
      "text-align:center;font-size:18px;line-height:26px;color:" +
      (u.mau || "var(--mk-vang)") +
      ";white-space:pre-line"),
    x.append(y),
    u.nut)
  ) {
    let I = C({ kieu: "nho", chu: u.nut.chu, onBam: u.nut.onBam });
    ((I.style.position = "relative"),
      (I.style.display = "block"),
      (I.style.margin = "10px auto 0"),
      x.append(I));
  }
  let z = {
      el: x,
      noiDung: y,
      dong() {
        (u.vao ? x.remove() : v.remove(), u.onDong && u.onDong());
      },
    },
    H = C({ kieu: "x", nhan: "Đóng", onBam: () => z.dong() });
  return (x.append(H), v.append(x), z);
}
function Ct(v) {
  let w = E({ ten: "mk-lop-thuc-don", z: 72 });
  w.dataset.stack = "none";
  let x = v.w || 140,
    y = f(
      r(
        "div",
        "mk-hop-sang mk-thuc-don" +
          (v.to ? " mk-thuc-don--to" : "") +
          (v.cao ? " mk-thuc-don--cao" : ""),
      ),
      { w: x },
    ),
    z = n(m(), () => H.an()),
    H = {
      el: w,
      an() {
        (z(), w.isConnected && (w.remove(), v.onAn && v.onAn()));
      },
    };
  (v.ds.forEach((a0, a1) => {
    let a2 = r("button", "mk-thuc-don-muc" + (a1 === v.chon ? " is-chon" : ""));
    ((a2.type = "button"),
      a2.append(r("span", "", a0.chu)),
      (a2.disabled = !!a0.tat),
      a2.addEventListener("click", () => {
        (H.an(), a0.onBam());
      }),
      y.append(a2));
  }),
    wt(w, () => H.an()),
    w.append(y));
  let I = P(),
    L = Q(v.neo),
    M = { w: x, h: y.offsetHeight || v.ds.length * 43 + 20 },
    R = X(L, M, { ex: I.ex, ey: I.ey });
  if (v.trong) {
    let a0 = Q(v.trong);
    (R.x + M.w > a0.x + a0.w && (R.x = L.x - 6 - M.w),
      (R.x = Math.max(a0.x, Math.min(a0.x + a0.w - M.w, R.x))),
      (R.y = Math.max(a0.y, Math.min(a0.y + a0.h - M.h, R.y))));
  }
  return (f(y, R), H);
}
function Wn(u) {
  let v = () => {},
    w = new Promise((x) => {
      let y = u.w || 385,
        z = u.huy === null,
        H = !1,
        I = (a2) => {
          H || ((H = !0), L.huy(), x(a2));
        },
        L = U({
          tieuDe: u.tieuDe || "Thông báo",
          w: y,
          h: 283,
          tieuDeW: 202,
          hoaVan: !1,
          ten: "mk-hop-hoi",
          onDong: () => I(!1),
        });
      ((L.el.dataset.stack = "modal"), (L.el.style.zIndex = "54"));
      let M = r("div", "mk-che");
      (u.nenToi && (M.style.background = "rgba(0,0,0,.7)"), L.el.insertBefore(M, L.el.firstChild));
      let R = f(r("div", "mk-bang"), { x: L.x + 20, y: L.y + 39, w: y - 40, h: 149 }),
        a0 = r("div", "", typeof u.chu == "string" ? u.chu : "");
      (typeof u.chu != "string" && a0.append(u.chu),
        (a0.style.cssText =
          "left:16px;right:16px;top:0;bottom:" +
          (u.tick ? 56 : 0) +
          "px;display:flex;align-items:center;justify-content:center;text-align:center;font-size:18px;line-height:27px;color:var(--mk-vang);white-space:pre-line"),
        R.append(a0),
        u.tick &&
          kt({
            chu: u.tick.chu,
            x: 16,
            y: 95,
            bat: u.tick.bat,
            onDoi: u.tick.onDoi,
            vao: R,
          }).el.classList.add("mk-hop-hoi-tick"),
        L.them(R));
      let a1 = L.y + 198;
      (z
        ? L.them(
            C({
              kieu: u.nutDongY || "to",
              chu: u.dongY || "Đồng ý",
              x: L.x + (y - 150) / 2,
              y: a1,
              w: 150,
              onBam: () => I(!0),
            }),
          )
        : (L.them(
            C({
              kieu: u.nutDongY || "to",
              chu: u.dongY || "Đồng ý",
              x: L.x + 20.5,
              y: a1,
              w: 150,
              onBam: () => I(!0),
            }),
          ),
          L.them(
            C({
              kieu: "to",
              chu: u.huy || "Hủy",
              x: L.x + y - 20.5 - 150,
              y: a1,
              w: 150,
              onBam: () => I(!1),
            }),
          )),
        L.hien(),
        (v = () => I(!1)));
    });
  return ((w.dong = () => v()), w);
}
var $t = 9.2;
function Ot(u) {
  let v = document.createElement("canvas").getContext("2d");
  return v ? ((v.font = '600 22px "MK Grenze", serif'), v.measureText(u).width) : u.length * 13;
}
function In({ opts: R, list: a0, answer: a1, cancelIndex: a2 }) {
  let a3 = (R.cls || "").split("\x20").filter(Boolean),
    a4 = R.text,
    a5 = Array.isArray(a4) ? a4.map((an) => (typeof an == "string" ? { text: an } : an)) : null,
    a6 = a5
      ? a5.map((an) => an.text).join("\x0a")
      : a4 && typeof a4 == "object"
        ? a4.textContent || ""
        : String(a4 ?? ""),
    a7 = a0.length,
    a8 = Math.max(150, Math.ceil(Math.max(...a0.map((an) => Ot(String(an.label))))) + 48),
    a9 = Math.min(1100, Math.max(385, R.rong || 0, a7 * a8 + (a7 + 1) * 20)),
    aa = a7 * a8 + (a7 + 1) * 20 > a9 ? Math.floor((a9 - (a7 + 1) * 20) / a7) : a8,
    ab = Math.max(8, Math.floor((a9 - 72) / $t)),
    ac = a6.split("\x0a").reduce((an, ao) => an + Math.max(1, Math.ceil(ao.length / ab)), 0),
    ad = Math.max(R.cao || 0, Math.min(330, Math.max(149, ac * 27 + 24 + (R.extra ? 56 : 0)))),
    ae = R.keys === !1,
    af = U({
      tieuDe: R.title || "Thông báo",
      w: a9,
      h: 134 + ad,
      tieuDeW: 202,
      hoaVan: !1,
      ten: "mk-hop-hoi mk-hop-bao",
      dong: !ae,
      onDong: () => a1(a2),
    });
  ((af.el.dataset.stack = ae || a3.some((an) => an.startsWith("conn")) ? "none" : "modal"),
    (af.el.style.zIndex = af.el.dataset.stack === "none" ? "200" : "54"),
    af.el.classList.add(...a3, ...a3.map((an) => an + "-veil")));
  let ag = r("div", "mk-che");
  ((ag.style.background = "rgba(0,0,0,.7)"), af.el.insertBefore(ag, af.el.firstChild));
  let ah = f(r("div", "mk-bang"), { x: af.x + 20, y: af.y + 39, w: a9 - 40, h: ad }),
    ai = r("div", "mk-hop-bao-cuon");
  ai.style.cssText =
    "left:0;top:0;right:0;bottom:0;overflow-y:auto;display:flex;flex-direction:column;padding:8px 16px;";
  let aj = r("div", a3.map((an) => an + "-text").join("\x20"));
  if (
    ((aj.style.cssText =
      "margin:auto 0;text-align:center;font-size:18px;line-height:27px;color:var(--mk-vang);white-space:pre-line;overflow-wrap:anywhere"),
    a5)
  )
    for (let an of a5) {
      let ao = r(
        "div",
        a3.map((ap) => ap + "-line").join("\x20") + (an.cls ? "\x20" + an.cls : ""),
        an.text,
      );
      aj.append(ao);
    }
  else a4 && typeof a4 == "object" ? aj.append(a4) : (aj.textContent = a6);
  (ai.append(aj), R.extra && ai.append(R.extra), ah.append(ai), af.them(ah));
  let ak = af.y + 49 + ad,
    al = af.x + (a9 - (a7 * aa + (a7 - 1) * 20)) / 2;
  a0.forEach((ap, aq) => {
    let ar = C({
      kieu: "to",
      chu: ap.label,
      x: al + aq * (aa + 20),
      y: ak,
      w: aa,
      khe: a7 > 1 ? { x: 10 } : void 0,
      onBam: () => a1(aq),
    });
    ((ar.className +=
      "\x20" + a3.map((as) => as + "-btn").join("\x20") + (ap.cls ? "\x20" + ap.cls : "")),
      af.them(ar));
  });
  let am = R.root;
  return (
    am && am.closest && am.closest(".lg-screen") && am.append(af.el),
    af.hien(),
    { node: af.el, layer: af.el }
  );
}
function Rn(u, v = {}) {
  if (h.vaoDanhSach && !v.giu)
    return (s.emit("notice", { type: 1, text: String(u || ""), noi: !0 }), null);
  let w = E({ ten: "mk-lop-loi-bao", z: 62 });
  w.dataset.stack = "none";
  let x = r("div", "mk-hop-meo mk-loi-bao is-an", u);
  (v.mau && (x.style.color = v.mau),
    v.y != null && (x.style.top = v.y + "px"),
    w.append(x),
    requestAnimationFrame(() => x.classList.remove("is-an")));
  let y = v.ms || 2500;
  return (
    setTimeout(() => {
      (x.classList.add("is-an"), setTimeout(() => w.remove(), 350));
    }, y),
    w
  );
}
function Xn(x) {
  let y = E({ full: !0, an: !0, ten: "mk-kd" + (x.ten ? "\x20" + x.ten : "") }),
    z = r("div", "mk-cs mk-kd-cs");
  z.append(r("div", "mk-cs-than"), r("div", "mk-cs-top"));
  let H = r("div", "mk-cs-tieu-de"),
    I = A(x.tieuDe || "", "tieu-de");
  (H.append(I), z.append(H));
  let L = r("div", "mk-kd-noi"),
    M = r("div", "mk-kd-trai");
  x.rongThe && M.style.setProperty("--mk-kd-the-w", String(x.rongThe));
  let R = r("div", "mk-kd-day-the"),
    a0 = r("div", "mk-kd-duoi-trai");
  M.append(R, a0);
  let a1 = r("div", "mk-kd-than"),
    a2 = x.phai ? r("div", "mk-kd-phai") : null;
  (L.append(M, a1),
    a2 && L.append(a2),
    (!x.the || x.the.length === 0) && M.classList.add("hidden"),
    z.append(L),
    y.append(z));
  let a3 = [],
    a4 = -1,
    a5 = {
      nodes: a3,
      get chon() {
        return a4;
      },
      datChon(a8) {
        ((a4 = a8),
          a3.forEach((a9, aa) => {
            (a9.classList.toggle("is-chon", aa === a8),
              (a9.firstChild.className = "mk-chu mk-chu--the-trai" + (aa === a8 ? "-chon" : "")));
          }));
      },
      datChu(a8, a9) {
        a3[a8] && B(a3[a8].firstChild, a9);
      },
      hien(a8, a9) {
        a3[a8] && a3[a8].classList.toggle("hidden", !a9);
      },
      them(a8) {
        let a9 = a3.length,
          aa = T(r("button", "mk-kd-the"));
        return (
          (aa.type = "button"),
          aa.append(A(a8, "the-trai")),
          aa.addEventListener("click", () => {
            (a9 === a4 && !x.chamLai) || (a5.datChon(a9), x.onChon && x.onChon(a9));
          }),
          a3.push(aa),
          R.append(aa),
          M.classList.remove("hidden"),
          a9
        );
      },
    };
  ((x.the || []).forEach((a8) => a5.them(a8)),
    a3.length && a5.datChon(x.chon != null ? x.chon : 0));
  let a6 = {
      el: y,
      cs: z,
      noi: L,
      trai: M,
      duoiTrai: a0,
      than: a1,
      phai: a2,
      the: a5,
      nutDong: null,
      them(...a8) {
        return (a1.append(...a8), a6);
      },
      tieuDe(a8) {
        B(I, a8);
      },
      get mo() {
        return !y.classList.contains("hidden");
      },
      hien() {
        (y.classList.contains("hidden") && e(y), y.classList.remove("hidden"), o(y));
      },
      an() {
        y.classList.add("hidden");
      },
      dong() {
        y.classList.contains("hidden") || (y.classList.add("hidden"), x.onDong && x.onDong());
      },
      huy() {
        y.remove();
      },
    },
    a7 = T(r("button", "mk-close"));
  return (
    (a7.type = "button"),
    a7.setAttribute("aria-label", "Đóng"),
    a7.addEventListener("click", () => a6.dong()),
    z.append(a7),
    (a6.nutDong = a7),
    g(y, z),
    a6
  );
}
function Lt(u = {}) {
  let v = r("div", "mk-ds mk-kd-cuon" + (u.ten ? "\x20" + u.ten : "")),
    w = r("div", "mk-kd-cuon-nhin"),
    x = r("div", "mk-kd-cuon-noi");
  (w.append(x), v.append(w));
  let y = new k({ parent: v, viewport: w, content: x, x: 0, y: 0, height: 100 }),
    z = {
      el: v,
      noi: x,
      vs: y,
      capNhat(H = !1) {
        y.update(x.offsetHeight || 0, H);
      },
    };
  return (u.vao && u.vao.append(v), z);
}
function Kn(u, v, w) {
  let x = r(/^mk-kd-(nhan|so|ten|cam|xanh)\b/.test(u) ? "span" : "div", u, v);
  return (w && w.append(x), x);
}
function Vn(u) {
  let v = C({ kieu: "to", ...u });
  return (
    v.style.removeProperty("width"),
    v.style.removeProperty("height"),
    u.rong && v.classList.add("mk-kd-rong"),
    u.to && v.classList.add("mk-kd-to"),
    v
  );
}
function _n(u = {}) {
  let v = bt({ x: 0, y: 0, giaTri: u.giaTri, toiDa: u.toiDa, chu: "khong", vao: u.vao });
  return (
    v.el.style.removeProperty("width"),
    v.el.style.removeProperty("height"),
    v.el.style.removeProperty("left"),
    v.el.style.removeProperty("top"),
    v
  );
}
function Un(u) {
  let v = T(r("button", "mk-dien mk-kd-tha"));
  ((v.type = "button"),
    u.nhan && v.setAttribute("aria-label", u.nhan),
    u.rong && (v.style.width = "calc(" + u.rong + " * var(--r))"));
  let w = r("span", "", "");
  v.append(w);
  let x = u.ds || [],
    y = {
      el: v,
      giaTri: u.giaTri,
      datDs(z) {
        ((x = z), y.datChon(y.giaTri));
      },
      datChon(z) {
        y.giaTri = z;
        let H = x.find((I) => I.giaTri === z);
        w.textContent = H ? H.chu : "";
      },
    };
  return (
    v.addEventListener("click", () => {
      if (!x.length) return;
      let z = (u.rong || 80) + 12;
      Ct({
        neo: v,
        w: Math.round((z * P().hit) / 40),
        to: !0,
        chon: x.findIndex((H) => H.giaTri === y.giaTri),
        ds: x.map((H) => ({
          chu: H.chu,
          onBam: () => {
            (y.datChon(H.giaTri), u.onChon(H.giaTri));
          },
        })),
      });
    }),
    y.datChon(u.giaTri),
    u.vao && u.vao.append(v),
    y
  );
}
export {
  ut as a,
  ht as b,
  zt as c,
  F as d,
  dt as e,
  Yt as f,
  X as g,
  jt as h,
  K as i,
  Et as j,
  Bt as k,
  Ut as l,
  pt as m,
  P as n,
  mt as o,
  Ht as p,
  Jt as q,
  r,
  f as s,
  A as t,
  B as u,
  T as v,
  D as w,
  Qt as x,
  sn as y,
  E as z,
  U as A,
  At as B,
  cn as C,
  rn as D,
  un as E,
  hn as F,
  C as G,
  mn as H,
  kt as I,
  fn as J,
  gn as K,
  yt as L,
  xn as M,
  vn as N,
  bt as O,
  bn as P,
  wn as Q,
  Hn as R,
  Rt as S,
  Nn as T,
  An as U,
  Ct as V,
  Wn as W,
  In as X,
  Rn as Y,
  Xn as Z,
  Lt as _,
  Kn as $,
  Vn as aa,
  _n as ba,
  Un as ca,
};
