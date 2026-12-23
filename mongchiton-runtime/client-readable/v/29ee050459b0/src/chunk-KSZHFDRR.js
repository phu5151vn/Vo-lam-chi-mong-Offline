import { a as e } from "./chunk-6KYLOUH7.js";
import { a as h } from "./chunk-6XJ2E2W6.js";
import { a as i, e as k, i as l } from "./chunk-HROAJWRT.js";
import { m } from "./chunk-PI46AC43.js";
import { b as n, c as o } from "./chunk-77CHULEZ.js";
import { u as p, v as r, w as s, y as t } from "./chunk-NOBUJN2N.js";
import { O as u } from "./chunk-XED3VBF3.js";
import { e as x } from "./chunk-OHRQIGPL.js";
import { a as y } from "./chunk-R5MHLD4X.js";
import { a as A } from "./chunk-22EERFU2.js";
import { x as B } from "./chunk-DUIZS5LM.js";
function Ct(D, E, H) {
  if (!D.querySelector(":scope > .lg-vien")) {
    D.replaceChildren();
    let V = (Y) => {
      let Z = document.createElement("div");
      return ((Z.className = Y), Z);
    };
    D.append(V("lg-hao"), V("lg-vien"));
    let X = document.documentElement.classList.contains("cpu-soft");
    for (let Y = 0; Y < (X ? 0 : 4); Y++) D.append(V("lg-sao"));
    delete D.dataset.lgk;
  }
  let J = Math.round(E) + "x" + Math.round(H);
  if (D.dataset.lgk === J) return;
  D.dataset.lgk = J;
  let K = D.querySelector(":scope > .lg-vien"),
    O =
      ((typeof getComputedStyle == "function" && parseFloat(getComputedStyle(K).paddingTop)) || 3) /
      2,
    P = [
      [O, O],
      [E - O, O],
      [E - O, H - O],
      [O, H - O],
      [O, O],
    ],
    Q = [0];
  for (let Z = 1; Z < P.length; Z++)
    Q.push(Q[Z - 1] + Math.hypot(P[Z][0] - P[Z - 1][0], P[Z][1] - P[Z - 1][1]));
  let R = Q[Q.length - 1] || 1,
    U = P.map(([a0, a1], a2) => ({
      transform: "translate(" + a0 + "px, " + a1 + "px)",
      offset: Q[a2] / R,
    }));
  D.querySelectorAll(":scope > .lg-sao").forEach((a0, a1) => {
    typeof a0.animate == "function" &&
      (a0.getAnimations().forEach((a2) => a2.cancel()),
      a0.animate(U, {
        duration: 3200,
        iterations: 1 / 0,
        delay: -(a1 / 4) * 3200 - (a1 % 2) * 300,
      }));
  });
}
function ke(D) {
  (D.firstChild && D.replaceChildren && D.replaceChildren(), D.dataset && delete D.dataset.lgk);
}
var Xt = 10,
  Te = "Quái chênh từ 10 cấp (tên xám / đỏ) không rơi nguyên liệu Rèn Luyện.",
  It = "Không rơi (chênh cấp)",
  Ot = B("/res/data/ico_jpg/icon_"),
  v = null,
  St = null;
function At() {
  return (
    (St ||= e("data/renluyen.json")
      .then((D) => ((v = D.ok && D.data && D.data.mobs ? D.data : { mobs: {}, scenes: {} }), v))
      .catch(() => ((v = { mobs: {}, scenes: {} }), v))),
    St
  );
}
function Ht(D) {
  return (v && v.mobs[D]) || null;
}
function Bt(D, E) {
  return E > 0 && Math.abs(D - E) >= Xt;
}
function Jt(D, E, H, J) {
  if (!v) return [];
  let K = new Map();
  for (let O of v.scenes[D] || []) K.set(O.mob, O);
  let N = new Map();
  for (let P of E) {
    if (P.kind !== H || P.dead || !P.cfgId || K.has(P.cfgId) || !v.mobs[P.cfgId]) continue;
    let Q = N.get(P.cfgId) || { mob: P.cfgId, x: 0, y: 0, n: 0 };
    ((Q.x += P.px / J), (Q.y += P.py / J), Q.n++, N.set(P.cfgId, Q));
  }
  for (let R of N.values()) K.set(R.mob, { mob: R.mob, x: R.x / R.n, y: R.y / R.n });
  return [...K.values()].sort((T, U) => T.mob - U.mob);
}
function _e(D) {
  return Jt(D, [], 0, 1).length > 0;
}
var te = B("/art/program526/skin/ui.tse/"),
  ut = B("/art/program526/skin/loginui.tse/"),
  ee = ut + "ui.login.head.head_1_0.png",
  ne = ut + "ui.login.head.head_3_0.png",
  Dt = te + "ui.item.0.png",
  oe = 7211,
  ie = 7213,
  se = "/data/target.json";
function q(D) {
  let E = x(D);
  if (E) return E;
  let H = String(D | 0);
  return /^[1-9]\d$/.test(H) ? ut + "ui.login.head.head_" + H[0] + "_" + H[1] + ".png" : "";
}
function lt(D) {
  return D > 0 ? B("/res/data/ico_jpg/icon_" + (D | 0) + ".jpg") : "";
}
var ae = "/art/program526/skin/ui.tse/ui.main.function.circle.purple.png";
function re(D, E) {
  return E > 0 ? Math.max(1, Math.min(100, Math.floor((Math.max(0, D) / E) * 100))) : 50;
}
var $t = (D, E) => D > 0 && !(E > 0),
  ce = [
    { name: "char", x: 40, tip: "Nhân vật", key: "KeyC" },
    { name: "backpack", x: 80, tip: "Túi đồ", key: "KeyB" },
    { name: "skill", x: 120, tip: "Võ công", key: "KeyV" },
    { name: "ride", x: 160, tip: "Thú cưỡi", key: "KeyN" },
    { name: "task", x: 203, tip: "Nhiệm vụ", key: "KeyQ" },
    { name: "team", x: 755, tip: "Tổ đội", key: "KeyT" },
    { name: "friend", x: 795, tip: "Hảo hữu", key: "KeyF" },
    { name: "party", x: 835, tip: "Bang hội", key: "KeyG" },
    { name: "mall", x: 875, tip: "Cửa Hàng", key: "KeyO" },
    { name: "mail", x: 915, tip: "Phi Cáp Truyền Thư", ext: !0 },
  ],
  le = { name: "study", key: "KeyS" },
  Gt = 50,
  jt = 45,
  z = 10,
  W = 6,
  de = "Hệ thống chưa hỗ trợ tính năng này!",
  ue = 3000,
  pe = 800,
  qt = -1000000000,
  dt = 0,
  Kt = !1,
  Ft = () =>
    typeof performance < "u" && typeof performance.now == "function"
      ? performance.now()
      : Date.now(),
  Rt = () => Ft() - qt < pe;
function he() {
  let D = globalThis.window;
  if (Kt || !D || typeof D.addEventListener != "function") return;
  Kt = !0;
  let E = (H) => {
    (H.pointerType !== "touch" && !String(H.type).startsWith("touch")) ||
      ((qt = Ft()), (H.type === "pointerdown" || H.type === "touchstart") && S());
  };
  for (let H of ["pointerdown", "pointerup", "touchstart", "touchend"])
    D.addEventListener(H, E, { capture: !0, passive: !0 });
}
var M,
  b = null,
  $ = [],
  g,
  L;
function c(D, E, H) {
  let J = document.createElement(D);
  return ((J.className = E), H !== void 0 && (J.textContent = H), J);
}
function w(D, E, H) {
  let J = c("div", "hud-bar " + D),
    K = c("div", "hud-bar-fill"),
    N = c("span", "hud-bar-num", "");
  J.append(K, N);
  let O = {
    root: J,
    fill: K,
    num: N,
    cur: -1,
    max: -1,
    set(P, Q) {
      if (((P = Math.floor(P)), (Q = Math.floor(Q)), P === O.cur && Q === O.max)) return;
      ((O.cur = P), (O.max = Q));
      let R = Q > 0 && P <= Q ? Math.max(0, (P / Q) * 100) : 100;
      ((K.style.width = R + "%"),
        (N.textContent = P === -100 && Q === -100 ? "" : h(P) + "/" + h(Q)));
    },
    clear() {
      ((O.cur = -1), (O.max = -1), (K.style.width = "0%"), (N.textContent = ""));
    },
  };
  return (
    O.clear(),
    E && I(J, () => (O.max >= 0 ? E + ":" + O.cur + "    " + H + ":" + O.max : ""), "is-white"),
    O
  );
}
function I(D, E, H = "") {
  let J = (K) => {
    if (!g) return;
    let O = E();
    if (!O || O.length === 0) {
      S();
      return;
    }
    (typeof O == "string"
      ? (g.textContent = O)
      : g.replaceChildren(
          ...O.map((X) => {
            let Y = document.createElement("span");
            return (
              (Y.textContent = X.text),
              X.tone && (Y.className = X.tone),
              X.color && (Y.style.color = X.color),
              X.u && (Y.style.textDecoration = "underline"),
              Y
            );
          }),
        ),
      (g.className = "hud-tip " + H));
    let P = g.offsetWidth,
      Q = g.offsetHeight,
      { sw: R, sh: U } = o(),
      V = n(K.clientX, K.clientY, P, Q, R, U);
    ((g.style.left = Math.max(0, V.x) + "px"),
      (g.style.top = Math.max(0, V.y) + "px"),
      clearTimeout(dt),
      Rt() && (dt = setTimeout(S, ue)));
  };
  (he(),
    D.addEventListener("mouseenter", J),
    D.addEventListener("mousemove", J),
    D.addEventListener("mouseleave", S),
    D.addEventListener("click", () => {
      Rt() && String(D.tagName).toUpperCase() === "BUTTON" && S();
    }));
}
var fe = new Set(["afk-panel", "afk-toggle", "zhandouli"]);
function F(D) {
  if ((!fe.has(D) && l()) || (i.includes(D) && k())) return;
  let E = { name: D, handled: !1 };
  (A.emit("hud:button", E), E.handled || A.emit("notice", { type: 1, text: de }));
}
function me(D) {
  let E = [];
  for (let H = 0; H < D; H++) E.push({ x: (H % W) * (Gt + z), y: Math.floor(H / W) * (jt + z) });
  return E;
}
function ge(D) {
  let E = Math.min(D, W),
    H = Math.ceil(D / W);
  return { w: Math.max(270, E * (Gt + z)), h: Math.max(70, 70 + (H - 1) * (jt + z)) };
}
function zt() {
  let D = $.filter((J) => J.visible).sort((J, K) => J.order - K.order),
    E = me(D.length),
    H = b && b.parentNode;
  if (H && H.classList.contains("hud-events-mask")) {
    let J = ge(D.length);
    ((H.style.width = J.w + "px"), (H.style.height = J.h + "px"));
  }
  D.forEach((K, N) => {
    ((K.el.style.left = E[N].x + "px"),
      (K.el.style.top = E[N].y + K.dy + "px"),
      (K.el.style.order = String(N)));
  });
}
function Re(D) {
  let E = c("button", "hud-event hidden " + D.className);
  ((E.type = "button"),
    E.setAttribute("aria-label", D.label),
    E.addEventListener("click", () => {
      (E.blur(), !(!D.cross && l()) && D.onClick());
    }),
    D.tip && I(E, D.tip, "is-white"));
  let H = null,
    J = { key: D.key, order: D.order, el: E, visible: !1, dy: D.dy || 0, handle: null };
  return (
    $.push(J),
    b && b.append(E),
    (J.handle = {
      el: E,
      show(K) {
        J.visible !== !!K && ((J.visible = !!K), E.classList.toggle("hidden", !K), zt());
      },
      visible: () => J.visible,
      dot(K) {
        (!H && K && ((H = c("span", "hud-dot")), E.append(H)),
          H && H.classList.toggle("hidden", !K));
      },
    }),
    J.handle
  );
}
function Pe() {
  return $.slice()
    .sort((D, E) => D.order - E.order)
    .map((D) => ({
      key: D.key,
      label: D.el.getAttribute("aria-label") || D.key,
      el: D.el,
      visible: D.handle.visible,
    }));
}
function Ue(D) {
  let E = $.find((H) => H.key === D);
  return E ? E.handle : null;
}
function C(D, E, H, J) {
  let K = c("button", D);
  return (
    (K.type = "button"),
    K.setAttribute("aria-label", E),
    K.addEventListener("click", () => {
      (K.blur(), J(K));
    }),
    H && I(K, H, "is-white"),
    K
  );
}
function S() {
  (clearTimeout(dt), g && (g.className = "hud-tip hidden"));
}
function Ve() {
  S();
}
function Pt(D) {
  typeof KeyboardEvent == "function" &&
    typeof window.dispatchEvent == "function" &&
    window.dispatchEvent(new KeyboardEvent("keydown", { code: D, bubbles: !0 }));
}
function Ge(D) {
  return M ? M.querySelector(".hud-fn-" + D) : null;
}
var Ut = 1001;
function ye(D) {
  return !(D > 0) || D >= Ut ? 1 : Math.max(0.5, Math.floor((D / Ut) * 1000) / 1000);
}
function je(a0) {
  if (
    typeof window < "u" &&
    typeof document < "u" &&
    document.documentElement &&
    document.documentElement.style
  ) {
    let aN = () =>
      document.documentElement.style.setProperty("--vl-hud-k", String(ye(window.innerWidth)));
    (aN(), window.addEventListener("resize", aN));
  }
  ((M = c("div", "hud hidden")), (g = c("div", "hud-tip hidden")));
  let a1 = c("div", "hud-self"),
    a2 = c("img", "hud-head-img");
  ((a2.alt = ""), (a2.draggable = !1));
  let a3 = c("div", "hud-bars"),
    a4 = w("hud-hp", "SL hiện tại", "Sinh lực"),
    a5 = w("hud-mp", "NL hiện tại", "Nội lực"),
    a6 = w("hud-pp", "TL hiện tại", "Thể lực");
  a3.append(a4.root, a5.root, a6.root);
  let a7 = c("div", "hud-name self-name", ""),
    a8 = c("div", "hud-level self-level", ""),
    a9 = c("div", "frame-avatar"),
    aa = C(
      "hud-auto",
      "Treo máy",
      () => [
        { text: "Giao diện thiết lập tự đánh " },
        { text: "(Ctrl+Z)\n", tone: "is-green" },
        { text: "Mở/Tắt tự đánh " },
        { text: "(Z)", tone: "is-green" },
      ],
      () => F("afk-panel"),
    ),
    ab = C(
      "hud-zhan",
      "Lực chiến",
      () => "Xem lực chiến hiện tại",
      () => F("zhandouli"),
    ),
    ac = c("div", "hud-18"),
    ad = c("img", "hud-18-new");
  ((ad.src = u.age.set[0][0]),
    (ad.alt = u.age.alt),
    (ad.draggable = !1),
    ac.append(ad),
    I(ac, () => "Chơi quá 180 phút một ngày sẽ\nảnh hưởng xấu đến sức khỏe", "is-white is-lead6"));
  let af = c("div", "hud-events-mask");
  b = c("div", "hud-events");
  for (let aO of $) b.append(aO.el);
  af.append(b);
  let ag = C(
    "hud-events-toggle",
    "Ẩn / hiện dãy nút",
    () => (b.classList.contains("is-away") ? "Hiện" : "Ẩn"),
    (aP) => {
      let aQ = b.classList.toggle("is-away");
      aP.classList.toggle("is-next", aQ);
    },
  );
  (a1.append(
    c("div", "hud-head-bg"),
    a2,
    aa,
    a3,
    c("div", "hud-head-ui"),
    a7,
    a8,
    a9,
    ab,
    ac,
    af,
    ag,
  ),
    zt(),
    (L = c("div", "hud-target hidden")));
  let ah = w("hud-hp", "", ""),
    ai = w("hud-mp", "", ""),
    aj = w("hud-pp", "", ""),
    ak = c("div", "hud-name target-name", ""),
    al = c("div", "hud-level target-level", ""),
    am = c("img", "hud-target-img");
  ((am.alt = ""),
    (am.draggable = !1),
    (am.src = Dt),
    L.append(ah.root, ai.root, aj.root, c("div", "hud-target-ui"), am, ak, al));
  let an = c("div", "rl-bar hidden"),
    ao = c("span", "rl-ic"),
    ap = c("span", "rl-name"),
    aq = c("span", "rl-tier"),
    ar = 0;
  (m(ao, () => ({ id: ar, count: 1 })),
    an.append(c("span", "rl-lab", "Rơi:"), ao, ap, aq),
    L.append(an));
  let as = c("div", "hud-function"),
    au = w("hud-exp", "Kinh nghiệm", "Exp cấp này"),
    av = c("div", "hud-circle"),
    aw = c("div", "hud-qi");
  av.append(aw);
  let ax = { now: -1, max: -1, frame: 0 };
  (I(
    aw,
    () => [
      { text: "Chân khí: " + Math.max(0, ax.now) + "/" + Math.max(0, ax.max), tone: "is-purple" },
      { text: "\nNgồi thiền giúp tích tụ chân khí", tone: "is-yellow" },
      {
        text: "\nChân khí có thể đả thông huyệt vị, thăng cấp võ công, luyện trang bị...",
        tone: "is-dodger",
      },
      { text: "\nSong tu hoặc ", tone: "is-green" },
    ],
    "is-white",
  ),
    A.on("zhenqi", (aP) => {
      if (!aP) return;
      ((ax.now = aP.now | 0), (ax.max = aP.max | 0));
      let aQ = re(ax.now, ax.max);
      aQ !== ax.frame &&
        ((ax.frame = aQ), (aw.style.backgroundImage = 'url("' + B(ae + "?frame=" + aQ) + "\x22)"));
    }),
    as.append(av, au.root, c("div", "hud-function-ui"), c("div", "hud-shortcuts")));
  for (let aP of ce) {
    let aQ = c("button", "hud-fn hud-fn-" + aP.name);
    ((aQ.type = "button"),
      (aQ.style.left = aP.x + "px"),
      aQ.setAttribute("aria-label", aP.tip),
      aP.key
        ? aQ.addEventListener("click", () => {
            (aQ.blur(), A.emit("ui:function", { name: aP.name, key: aP.key }), Pt(aP.key));
          })
        : aP.ext || (aQ.classList.add("is-disabled"), (aQ.disabled = !0)),
      aP.ext || I(aQ, () => aP.tip, "is-blue"),
      as.append(aQ));
  }
  let ay = le;
  as.append(
    C(
      "hud-circle-btn hud-set",
      "Thiết lập",
      () => "Thiết Lập",
      () => {
        (A.emit("ui:function", { name: "study", key: ay.key }), Pt(ay.key));
      },
    ),
    C(
      "hud-circle-btn hud-autofight",
      "Tự đánh",
      () => [{ text: "Mở/Tắt tự đánh\n" }, { text: "(Phím tắt: Z)", tone: "is-green" }],
      () => F("afk-toggle"),
    ),
  );
  let az = y()
      ? C(
          "hud-helper",
          "Trợ Chiến",
          () => "Mở chức năng trợ chiến",
          () => F("trochien"),
        )
      : null,
    aA = c("div", "key-hints", "↑↓←→ di chuyển · Bấm quái tấn công · Enter chat · F2 bảng debug");
  if ((M.append(a1, L, as, aA), az)) {
    M.append(az);
    let aR = c("div", "lead-glow lead-glow-lon hud-helper-glow");
    (az.append(aR), Ct(aR, 61, 58));
  }
  a0.append(M, g);
  let aB = 0,
    aC = 0;
  function aD() {
    let aS = aI,
      aT = aS && aS.kind === s && !aS.object ? Ht(aS.cfgId) : null;
    if ((an.classList.toggle("hidden", !aT), !aT)) return;
    ((ar = aT.item),
      (ao.style.backgroundImage = 'url("' + Ot + aT.icon + '.jpg")'),
      (ap.textContent = aT.name));
    let aU = Bt(aS.level || aT.lv, aB);
    ((aq.textContent = aU ? It : aT.tier),
      aq.classList.toggle("rl-gap", aU),
      an.classList.toggle("rl-skip", aU));
  }
  At().then(aD);
  let aE = new Map(),
    aF = new Map(),
    aG = null,
    aH = !1,
    aI = null;
  (A.on("self:info", ({ id: aS, name: aT, sex: aU }) => {
    ((aC = aS), (a7.textContent = aT), (a2.src = q(aE.get(aS)) || (aU === 1 ? ne : ee)));
  }),
    A.on("self:name", ({ name: aS }) => {
      a7.textContent = aS;
    }),
    A.on("scene:enter", (aS) => {
      aF.clear();
      for (let aT of (aS && aS.npcs) || []) aT.icon > 0 && aF.set(aT.id, aT.icon);
    }));
  function aJ(aS) {
    if (((am.src = Dt), (am.dataset.want = aS), !aS || typeof Image != "function")) {
      aS && (am.src = aS);
      return;
    }
    let aT = new Image();
    ((aT.onload = () => {
      am.dataset.want === aS && (am.src = aS);
    }),
      (aT.src = aS));
  }
  function aK(aS) {
    return aG
      ? aG[aS] || {}
      : (!aH &&
          typeof fetch == "function" &&
          ((aH = !0),
          e(se)
            .then((aT) => (aT.ok ? aT.data : {}))
            .then((aT) => {
              ((aG = aT || {}), aL());
            })
            .catch(() => {
              aG = {};
            })),
        null);
  }
  function aL() {
    let aS = aI;
    if (!aS) return;
    let aT = "";
    if (aS.kind === r && !aS.object) {
      let aU = aS.id - t;
      aT = lt(aF.get(aU) || (aK("npcs") || {})[aU] || 0);
    } else
      aS.kind === s || aS.object
        ? (aT = lt((aK("monsters") || {})[aS.cfgId] || 0))
        : aS.kind === p && aS.masked
          ? (aT = lt(aS.sex === 1 ? ie : oe))
          : aS.kind === p &&
            (aE.has(aS.id) ? (aT = q(aE.get(aS.id))) : A.emit("ui:player-head", { id: aS.id }));
    (am.dataset.want !== aT || aT === "") && aJ(aT);
  }
  (A.on("player:head", ({ id: aS, head: aT }) => {
    (aE.set(aS, aT), aS === aC && q(aT) && (a2.src = q(aT)), aI && aI.id === aS && aL());
  }),
    A.on("self:attr", ({ level: aS, hp: aT, maxHp: aU, exp: aV, expNeed: aW }) => {
      (aS !== aB && ((aB = aS), (a8.textContent = "LV:" + aS), aD()),
        au.root.classList.toggle("is-max", $t(aS, aW)),
        a4.set(aT, aU),
        $t(aS, aW) ? au.set(0, 0) : au.set(aV, aW));
    }),
    A.on("skill:mp", ({ mp: aS, mpMax: aT }) => a5.set(aS, aT)));
  let aM = !1;
  (A.on("self:pp", ({ pp: aS, ppMax: aT }) => {
    ((aM = !0), a6.set(aS, aT));
  }),
    A.on("attr:sheet", (aS) => {
      !aM && aS && aS.maxPp > 0 && a6.set(aS.maxPp, aS.maxPp);
    }),
    A.on("target", (aS) => {
      if (!aS) {
        ((aI = null), L.classList.add("hidden"));
        return;
      }
      let aT = !aI || aI.id !== aS.id || aI.masked !== !!aS.masked;
      ((aI = {
        id: aS.id,
        kind: aS.kind,
        cfgId: aS.cfgId,
        sex: aS.sex,
        masked: !!aS.masked,
        object: !!aS.object,
        level: aS.level,
      }),
        L.classList.remove("hidden"),
        L.classList.toggle("is-masked", aI.masked),
        (ak.textContent = xe(aS.name)),
        aS.object
          ? ((al.textContent = "LV:" + (aS.level || 1)),
            ah.set(-100, -100),
            ai.set(1, 1),
            aj.set(1, 1))
          : aS.kind === r || aS.statue === !0
            ? ((al.textContent = "LV:?"),
              ah.set(-100, -100),
              ai.set(-100, -100),
              aj.set(-100, -100))
            : aS.kind === p
              ? ((al.textContent = "LV:" + (aI.masked ? "?" : aS.level)),
                ah.set(aS.hp, aS.maxHp),
                Vt(ai, aS.mp, aS.mpMax),
                Vt(aj, aS.pp, aS.ppMax))
              : ((al.textContent = "LV:" + aS.level),
                ah.set(aS.hp, aS.maxHp),
                ai.set(1, 1),
                aj.set(1, 1)),
        aT && ((am.dataset.want = "\x00"), aL()),
        aD());
    }));
}
function Vt(D, E, H) {
  typeof E == "number" && typeof H == "number" ? D.set(E, H) : D.clear();
}
function xe(D) {
  return String(D || "").replace(/^(.*?)(\(.+\)*)$/, "$1");
}
function qe() {
  M.classList.remove("hidden");
}
export {
  Te as a,
  Ot as b,
  At as c,
  Ht as d,
  Jt as e,
  _e as f,
  Ct as g,
  ke as h,
  q as i,
  ae as j,
  re as k,
  I as l,
  F as m,
  Re as n,
  Pe as o,
  Ue as p,
  Ve as q,
  Ge as r,
  je as s,
  qe as t,
};
