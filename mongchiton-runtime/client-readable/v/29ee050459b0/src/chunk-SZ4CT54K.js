import { b as d, c as e } from "./chunk-IBJSLRJ3.js";
import { b as f } from "./chunk-HVJ2L7BF.js";
import { a as i } from "./chunk-GWQED2RM.js";
import {
  E as j,
  F as k,
  G as l,
  H as m,
  I as n,
  J as o,
  K as p,
  L as q,
  M as r,
  N as s,
  O as t,
  S as u,
  a as v,
  l as w,
} from "./chunk-NS4DOI7Q.js";
import { a as x, b as y, c as A, e as C, f as E } from "./chunk-I2U25YQQ.js";
import {
  b as F,
  c as M,
  d as O,
  e as R,
  f as V,
  g as Y,
  h as a0,
  i as a1,
  j as a2,
  k as a3,
  l as a4,
  m as a5,
  n as a6,
} from "./chunk-PLARAXIY.js";
import { p as a7, q as a8, r as a9 } from "./chunk-4R5XLBLK.js";
import { l as aa, q as ab } from "./chunk-KSZHFDRR.js";
import { z as ac } from "./chunk-NOBUJN2N.js";
import { b as ad, c as af, d as ag, e as ah, f as ai, g as aj, w as ak } from "./chunk-LJXN6APE.js";
import { a as al } from "./chunk-7B2T4ORR.js";
import { a as am } from "./chunk-22EERFU2.js";
import {
  B as ao,
  C as ap,
  D as aq,
  E as ar,
  K as as,
  e as at,
  v as au,
  x as av,
} from "./chunk-DUIZS5LM.js";
var K = null;
async function Ie() {
  let aw = await Je();
  return (e(aw), aw);
}
async function Je() {
  let aw = await fetch(av(as("boot.json")));
  if (!aw.ok) throw new Error("boot.json trả về HTTP " + aw.status);
  let ax = await aw.json();
  if (
    (ax && typeof ax.dataVersion == "string" && ap(ax.dataVersion),
    !ax || !ax.static || ((ax.gm = !1), (ax.gmAll = !1), (ax.xserver = ""), ao() === ""))
  )
    return ax;
  try {
    let ay = await Ot();
    ((ax.gm = !!ay.gm),
      (ax.gmAll = !!ay.gmAll),
      (ax.gmTools = ay.gmTools !== !1),
      (ax.xserver = ay.xserver || ""),
      Ge(ay));
  } catch (az) {
    al.warn("boot", "không lấy được thông tin máy chủ game:", az);
  }
  return ax;
}
function Fe() {
  return au
    ? (K ||
        ((K = Ie()),
        K.catch(() => {
          K = null;
        })),
      K)
    : Ie();
}
function Hn() {
  K = null;
}
var tn = 30000,
  De = -1 / 0,
  Z = null;
function Ot() {
  return au && ao() === ""
    ? Promise.reject(new Error("chưa chọn máy chủ game"))
    : Z ||
        (Date.now() - De < tn
          ? Promise.reject(new Error("/api/info vừa hỏng, chờ hỏi lại"))
          : ((Z = (async () => {
              let aw = await fetch(ar("/api/info"), { cache: "no-store" });
              if (!aw.ok) throw new Error("/api/info trả về HTTP " + aw.status);
              return aw.json();
            })()
              .catch((aw) => {
                throw ((De = Date.now()), aw);
              })
              .finally(() => {
                Z = null;
              })),
            Z));
}
async function In() {
  if (!au) {
    let ax = await fetch(as("boot.json"), { method: "HEAD", cache: "no-store" }),
      ay = Date.parse(ax.headers.get("Date") || "");
    if (!Number.isFinite(ay)) throw new Error("máy chủ không gửi tiêu đề Date");
    return ay;
  }
  let aw = await Ot();
  if (!Number.isFinite(aw.now)) throw new Error("máy chủ không báo giờ");
  return aw.now;
}
var en = "Trò chơi đã có bản cập nhật, cần tải lại trang",
  nn = 2500,
  on = 120000,
  We = "vlcm.autoReloadAt",
  Be = !1;
function sn() {
  try {
    return Number(globalThis.sessionStorage.getItem(at(We))) || 0;
  } catch {
    return 0;
  }
}
function an(aw) {
  if (Be) return;
  Be = !0;
  let ax = aw || en;
  al.warn("boot", "client khác bản cấu hình với máy chủ:", ax);
  let ay = Date.now();
  if (ay - sn() < on) {
    am.emit("net:state", { state: "closed", reason: ax });
    return;
  }
  am.emit("notice", { type: 1, text: ax });
  try {
    globalThis.sessionStorage.setItem(at(We), String(ay));
  } catch {}
  setTimeout(() => {
    (am.emit("leave:allow"),
      globalThis.location &&
        typeof globalThis.location.reload == "function" &&
        globalThis.location.reload());
  }, nn);
}
var Pe = "vlcm.staleTry",
  rn = 30000,
  cn = 15000,
  ln = 4,
  fn = 10 * 60000;
function un(aw = Date.now(), ax = Math.random) {
  try {
    let [ay, az] = (globalThis.sessionStorage.getItem(at(Pe)) || "0,0").split(",").map(Number),
      aA = aw - az > fn ? 0 : ay || 0;
    return aA >= ln
      ? -1
      : (globalThis.sessionStorage.setItem(at(Pe), aA + 1 + "," + aw),
        aA === 0 ? Math.floor(ax() * rn) : cn);
  } catch {
    return -1;
  }
}
var Oe = 0;
function Dn(aw) {
  if (Oe) return !0;
  let ax = un();
  return ax < 0
    ? !1
    : (al.warn("boot", "client lệch bản: tự tải lại sau", ax, "ms"),
      (Oe = setTimeout(() => {
        (am.emit("leave:allow"), globalThis.location.reload());
      }, ax)),
      aw(),
      !0);
}
function Ge(aw) {
  let ax = aq();
  return ax !== "" &&
    aw &&
    typeof aw.dataVersion == "string" &&
    aw.dataVersion !== "" &&
    aw.dataVersion !== ax
    ? (an(), !1)
    : !0;
}
async function Bn() {
  if (aq() === "") return !0;
  try {
    return Ge(await Ot());
  } catch {
    return !0;
  }
}
var hn = [
    ["#ffd23f", "#fff1a8", "#ff9f1c", "#ffd23f"],
    ["#ff5c9d", "#ffc4dd", "#ff2e7e", "#ff5c9d"],
    ["#3fb4ff", "#b8e6ff", "#2b7bff", "#3fb4ff"],
    ["#3deb83", "#c8ffdc", "#12b886", "#3deb83"],
    ["#b27bff", "#e8d4ff", "#7c3aed", "#b27bff"],
    ["#ff7a3d", "#ffd3bd", "#f0502a", "#ff7a3d"],
    ["#7aeeff", "#ffffff", "#4fcbe6", "#7aeeff"],
    ["#ff5c5c", "#ffd23f", "#3deb83", "#3fb4ff", "#b27bff", "#ff5c5c"],
  ],
  mt = null;
function dn(aw) {
  if (!mt) {
    mt = new Uint32Array(256);
    for (let ay = 0; ay < 256; ay++) {
      let az = ay;
      for (let aA = 0; aA < 8; aA++) az = az & 1 ? 3988292384 ^ (az >>> 1) : az >>> 1;
      mt[ay] = az >>> 0;
    }
  }
  let ax = 4294967295;
  for (let aB of aw) ax = mt[(ax ^ aB) & 255] ^ (ax >>> 8);
  return (ax ^ 4294967295) >>> 0;
}
function L(aw) {
  return [(aw >>> 24) & 255, (aw >>> 16) & 255, (aw >>> 8) & 255, aw & 255];
}
function U(aw, ax) {
  let ay = [...aw].map((az) => az.charCodeAt(0)).concat(ax);
  return L(ax.length).concat(ay, L(dn(ay)));
}
function pn(aw) {
  let ax = 1,
    ay = 0;
  for (let aA of aw) ((ax = (ax + aA) % 65521), (ay = (ay + ax) % 65521));
  let az = aw.length;
  return [120, 1, 1, az & 255, az >> 8, ~az & 255, (~az >> 8) & 255].concat(
    aw,
    L(((ay << 16) | ax) >>> 0),
  );
}
var gn = (aw) => [1, 3, 5].map((ax) => parseInt(aw.slice(ax, ax + 2), 16));
function mn(aw, ax) {
  let ay = aw.map(gn),
    az = ay.length - 1,
    aA = [0];
  for (let aB = 0; aB < 64; aB++) {
    let aC = (((aB / 64 - ax / 6) % 1) + 1) % 1,
      aD = Math.min(az - 1, Math.floor(aC * az)),
      aE = aC * az - aD,
      aF = -0.25 + (1.5 * ax) / 6,
      aG = (aB / 64 - aF) / 0.09,
      aH = 0.95 * Math.exp(-aG * aG);
    for (let aI = 0; aI < 3; aI++) {
      let aJ = ay[aD][aI] + (ay[aD + 1][aI] - ay[aD][aI]) * aE;
      aA.push(Math.round(aJ + (255 - aJ) * aH));
    }
    aA.push(255);
  }
  return aA;
}
function bn(aw) {
  let ax = [137, 80, 78, 71, 13, 10, 26, 10];
  (ax.push(...U("IHDR", L(64).concat(L(1), [8, 6, 0, 0, 0]))),
    ax.push(...U("acTL", L(6).concat(L(0)))));
  let ay = 0;
  for (let az = 0; az < 6; az++) {
    ax.push(...U("fcTL", L(ay++).concat(L(64), L(1), L(0), L(0), [1, 244, 3, 232, 0, 0])));
    let aA = pn(mn(aw, az));
    ax.push(...(az === 0 ? U("IDAT", aA) : U("fdAT", L(ay++).concat(aA))));
  }
  return (ax.push(...U("IEND", [])), new Uint8Array(ax));
}
var Ke = !1;
function xn() {
  ((Ke = !0),
    !(typeof URL > "u" || typeof URL.createObjectURL != "function") &&
      hn.forEach((aw, ax) => {
        let ay = URL.createObjectURL(new Blob([bn(aw)], { type: "image/png" }));
        document.documentElement.style.setProperty("--tsd-a" + (ax + 1), 'url("' + ay + "\x22)");
      }));
}
function Ue(aw) {
  return (Ke || xn(), aw);
}
var P = { anTienTo: !1, doiMat: null, chayLoa: null },
  $e = 10,
  bt = [
    "微笑",
    "害羞",
    "得意",
    "疑问",
    "晕",
    "抓狂",
    "流汗",
    "发呆",
    "笑话",
    "倒霉",
    "亲亲",
    "好色",
    "发怒",
    "惊讶",
    "逗笑",
    "很酷",
    "闭嘴",
    "睡觉",
    "吐",
    "撇嘴",
    "哭",
    "玫瑰花",
    "爱心",
    "心碎",
    "便便",
    "ok",
    "强",
    "爱你",
  ],
  Ln = /ξgoods(\d+),(\d+),(\d+),(#[\da-zA-Z]+),([^;]+?);/g,
  Tn = /ξ[^;]*;?/g;
function $() {
  return d();
}
var J = {
    [j]: { label: "Thường", tag: "『Thường』" },
    [l]: { label: "Mật", tag: "『Mật』" },
    [m]: { label: "Nhóm", tag: "『Nhóm』" },
    [n]: { label: "Bang", tag: "『Bang』" },
    [k]: { label: "Thế giới", tag: "『TG』" },
    [p]: { label: "Loa", tag: "『Loa』" },
  },
  En = ["all", j, l, m, n, k, p, "sys"],
  yn = {
    all: "Tổng hợp",
    [j]: "Thường",
    [l]: "Mật",
    [m]: "Nhóm",
    [n]: "Bang phái",
    [k]: "Thế giới",
    [p]: "Loa nhỏ",
    sys: "Hệ thống",
  },
  tt = "[Vị trí]",
  An = "ξmypos;",
  Ve = [j, l, m, n, k, p],
  Ye = {
    [j]: ["!Chuyển nhanh, ", "Người chơi ở gần có thể xem"],
    get [l]() {
      return [($() ? "/w " : "/") + "Tên Có thể tán gẫu,", "Chỉ đối tượng chat mật mới xem được"];
    },
    [m]: ["!!Chuyển nhanh, ", "Người cùng nhóm có thể thấy"],
    [n]: ["!~Chuyển nhanh, ", "Người cùng bang có thể thấy"],
    [k]: ["!@Chuyển nhanh, ", "Toàn server có thể xem nội dung này"],
    [p]: ["!#Chuyển nhanh, ", "Toàn server có thể xem nội dung này"],
  },
  Sn = new Set([k]),
  _n = { "!\x20": j, "!!\x20": m, "!~\x20": n, "!@\x20": k, "!#\x20": p };
function wn(aw) {
  let ax = /^\/[wW](?:\s+(.*))?$/.exec(aw);
  if (!ax) return null;
  let ay = (ax[1] || "").trim();
  if (ay.startsWith("\x22")) {
    let aA = ay.indexOf("\x22", 1);
    if (aA > 0) return { name: ay.slice(1, aA).trim(), text: ay.slice(aA + 1).trim() };
  }
  let az = ay.indexOf("\x20");
  return az < 0 ? { name: ay, text: "" } : { name: ay.slice(0, az), text: ay.slice(az + 1).trim() };
}
function Nn(aw) {
  return String(aw).replace(Ln, "【$5】").replace(Tn, "").trim();
}
function Qn(aw, ax) {
  let ay = aw.ui.querySelector(".chat-panel"),
    az = ay && ay.querySelector(".chat-tabs"),
    aA = ay && ay.querySelector(".chat-log"),
    aB = ay && ay.querySelector(".chat-input-row"),
    aC = ay && ay.querySelector(".chat-input");
  if (!az || !aA || !aB || !aC) throw new Error("không thấy khung chat của lõi");
  (ay.classList.add("sx-chat"),
    (aC.maxLength = u),
    document.documentElement.classList.contains("vl-touch") &&
      ((aC.placeholder = "Nhập tin nhắn..."),
      aC.addEventListener("beforeinput", (by) => {
        by.data &&
          aC.value.length >= u &&
          aC.selectionStart === aC.selectionEnd &&
          aw.bus.emit("notice", { type: 1, text: "Tin nhắn tối đa " + u + " ký tự" });
      })),
    Fe().catch(() => {}));
  let aD = "all",
    aE = j,
    aF = "",
    aG = [],
    aH = [],
    aI = () => (aw.game.self ? aw.game.self.id : 0),
    aJ = () => (aw.game.self ? aw.game.self.name : ""),
    aK = new Map();
  for (let by of En) {
    let bz = y("sx-tab sx-frame sx-tab-" + by, "", () => aM(by));
    (bz.append(
      x("span", "sx-tab-pc", by === "all" ? "Tổng" : by === "sys" ? "Hệ thống" : J[by].label),
      x("span", "sx-tab-m", yn[by]),
    ),
      aK.set(by, bz),
      az.append(bz));
  }
  function aL(bA) {
    return aD === "sys"
      ? bA.classList.contains("sx-sys")
      : aD === "all"
        ? bA.dataset.all === "1"
        : Number(bA.dataset.kho) === aD;
  }
  function aM(bA) {
    aD = bA;
    for (let [bB, bC] of aK) bC.classList.toggle("is-active", bB === bA);
    (aK.get(bA).classList.remove("is-flash"), bA !== "all" && bA !== "sys" && aY(bA));
    for (let bD of aA.children) bD.classList.toggle("hidden", !aL(bD));
    aN();
  }
  function aN() {
    ((aA.scrollTop = aA.scrollHeight), ai());
  }
  let aO = y("sx-btn sx-frame sx-channel", "", (bA) => {
      (bA.stopPropagation(), aQ.classList.toggle("hidden"), aC.focus());
    }),
    aP = new Map();
  for (let bA of Ve) {
    let bB = x("span", "sx-channel-label", J[bA].label);
    (aP.set(bA, bB), aO.append(bB));
  }
  aa(aO, () => "Nhấp đổi kênh trò chuyện", "is-white");
  let aQ = x("div", "sx-channel-menu sx-frame hidden");
  for (let bC of Ve) {
    let bD = y("sx-btn sx-frame", J[bC].label, (bE) => {
      (bE.stopPropagation(), aQ.classList.add("hidden"), aZ(bC));
    });
    (aa(bD, () => [{ text: Ye[bC][0], tone: "is-green" }, { text: Ye[bC][1] }], "is-white"),
      aQ.append(bD));
  }
  ay.append(aQ);
  let aR = x("div", "sx-chat-field");
  aR.append(aC);
  let aS = y("sx-icon-btn sx-face-btn", "Biểu cảm", (bE) => {
    (bE.stopPropagation(), b7());
  });
  (aa(aS, () => "thêm biểu cảm", "is-white"), a6(aS, O));
  let aT = y("sx-icon-btn sx-send-btn", "Gửi", () => {
    let bE = ag(aC.value.trim());
    bE && (bc(bE) || aw.bus.emit("ui:chat", { channel: j, text: bE }), (aC.value = ""));
  });
  (aa(aT, () => [{ text: "Gửi tin chat" }, { text: "（ENTER）", tone: "is-green" }], "is-white"),
    a6(aT, M));
  let aU = () => {
      (ay.classList.toggle("is-tall"), aN());
    },
    aV = y("sx-icon-btn sx-size-btn", "Thu/Phóng", aU);
  (aa(
    aV,
    () => [{ text: "Thu/Phóng khung chat  " }, { text: "（R）", tone: "is-green" }],
    "is-white",
  ),
    aw.onKey("KeyR", aU),
    a6(aV, F));
  let aW = !1,
    aX = y("sx-btn sx-frame sx-pos-btn", "Vị trí", (bE) => {
      if ((bE.stopPropagation(), !aC.value.includes(tt))) {
        if (u - aC.value.length < tt.length + 1) {
          bb();
          return;
        }
        aC.value = (aC.value && !aC.value.endsWith("\x20") ? aC.value + "\x20" : aC.value) + tt;
      }
      ((aW = !0), aC.focus());
    });
  (aB.replaceChildren(aV, aO, aR, aX, aS, aT),
    ay.addEventListener("mousedown", (bE) => {
      let bF = bE.target,
        bG = document.documentElement;
      bF &&
        typeof bF.closest == "function" &&
        bF.closest("button") &&
        bG &&
        bG.classList.contains("vl-touch") &&
        bE.preventDefault();
    }));
  function aY(bE) {
    aE = bE;
    for (let [bF, bG] of aP) bG.classList.toggle("is-on", bF === bE);
    P.doiMat && P.doiMat(aF, bE === l);
  }
  function aZ(bE) {
    (aY(bE), bE === l && b0(aF), aC.focus());
  }
  function b0(bE) {
    ((aC.value = bE && P.anTienTo ? "" : bE ? "/" + bE + "\x20" : b8()),
      P.doiMat && P.doiMat(bE, aE === l),
      aC.setSelectionRange && aC.setSelectionRange(aC.value.length, aC.value.length));
  }
  function b1(bE) {
    ((aF = bE), bE ? (aY(l), b0(bE), aC.focus()) : aE === l && aY(j));
  }
  aC.addEventListener("input", () => {
    let bE = _n[aC.value];
    bE !== void 0 && (aY(bE), (aC.value = ""));
  });
  let b2 = null,
    b3 = 0,
    b4 = Math.ceil(Y.length / V);
  function b5(bE) {
    return bE < bt.length ? i[bt[bE]] || bt[bE] : R[bE - bt.length];
  }
  function b6() {
    for (; b2.firstChild;) b2.removeChild(b2.firstChild);
    ab();
    let bE = document.documentElement.classList.contains("vl-touch");
    for (let bH = b3 * V; bH < Math.min(Y.length, (b3 + 1) * V); bH++) {
      let bI = Y[bH],
        bJ = y("sx-face-cell", "", () => {
          (aC.value.length < u ? ((aC.value += bI.code), b7()) : bb(), aC.focus());
        });
      aa(bJ, () => b5(bH) + "\x20" + bI.code, "is-white");
      let bK = a1(bI);
      (bE && ((bK.src = bI.url2), bK.removeAttribute("srcset")), bJ.append(bK), b2.append(bJ));
    }
    let bF = x("div", "sx-face-pager"),
      bG = (bL) => () => {
        ((b3 = (b3 + bL + b4) % b4), b6(), aC.focus());
      };
    (bF.append(
      y("sx-btn sx-face-prev", "‹", bG(-1)),
      x("span", "sx-face-page", b3 + 1 + "/" + b4),
      y("sx-btn sx-face-next", "›", bG(1)),
    ),
      b2.append(bF));
  }
  function b7() {
    if (b2) {
      (b2.remove(), (b2 = null), ab());
      return;
    }
    ((b2 = x("div", "sx-faces")), (b3 = 0), b6(), ay.append(b2));
  }
  function b8() {
    return $() ? "/w " : "/";
  }
  function b9(bE) {
    let bF = bE.replace(/ξ[^;]*;?/g, "").replace(/\[[^\]]+?\]/g, "");
    bF !== "" && (aG.push(bF), aG.length > $e && aG.shift());
  }
  function ba(bE) {
    (aH.push(bE), aH.length > $e && aH.shift());
  }
  function bb() {
    aw.bus.emit("notice", { type: ak, text: i["输入文本过长"] });
  }
  function bc(bE) {
    let bF = bE.normalize("NFC");
    (aW && bF.includes(tt) && (bF = bF.replace(tt, An)), (aW = !1));
    let bG = aE;
    if ((bF.match(a3) || []).length > a2)
      return (
        aw.bus.emit("notice", { type: ak, text: i["最多输入三个表情"] }),
        queueMicrotask(() => {
          aC.value === "" &&
            ((aC.value = bE), aC.setSelectionRange && aC.setSelectionRange(bE.length, bE.length));
        }),
        !0
      );
    if (bF.startsWith("#")) return !0;
    let bH = bF,
      bI = wn(bF);
    if (bI) {
      if ((bI.name ? (b1(bI.name), ba(bI.name)) : aY(l), !bI.text)) return !0;
      ((bF = bI.text), (bG = l), b9(bF));
    } else {
      if (bF.startsWith("/")) {
        let bJ = "/" + aF,
          bK = bF.indexOf("\x20"),
          bL = "",
          bM = "";
        if (
          (aF && (bF === bJ || bF.startsWith(bJ + "\x20"))
            ? ((bL = aF), (bM = bF.slice(bJ.length)))
            : !$() &&
              (bK >= 0 || aE === l) &&
              ((bL = bK < 0 ? bF.slice(1) : bF.slice(1, bK)), (bM = bK < 0 ? "" : bF.slice(bK))),
          bL)
        ) {
          if ((b1(bL), ba(bL), (bF = bM.trim()), !bF)) return !0;
          ((bG = l), b9(bF));
        } else {
          if ($()) return !1;
          b9(bH);
        }
      } else
        bF.startsWith("!")
          ? ((bG = j), (bF = bF.slice(1)), b9(bH))
          : (b9(bH), bG === l && aF && ba(aF));
    }
    if (bG === l && aF) {
      let bN = aF;
      queueMicrotask(() => b0(bN));
    }
    if (bG === j || bG === k) aw.bus.emit("ui:chat", { channel: bG, text: bF });
    else {
      let bO = bG === l ? aF : "";
      aw.socket.send(v, (bP) => bP.u8(bG).str(bO).str(bF));
    }
    return !0;
  }
  let bd = null,
    bf = [],
    bg = 0,
    bh = !0;
  function bi() {
    bd && (bd.remove(), (bd = null));
  }
  function bj() {
    let bE = bf[bg],
      bF = /\s/.test(bE) && $() ? "\x22" + bE + "\x22" : bE;
    ((aC.value = bh ? bE : b8() + bF + "\x20"),
      typeof aC.setSelectionRange == "function" &&
        aC.setSelectionRange(aC.value.length, aC.value.length));
  }
  function bk() {
    [...bd.children].forEach((bE, bF) => bE.classList.toggle("is-select", bF === bg));
  }
  function bl(bE, bF) {
    ((bf = bE.slice()), (bh = bF), (bg = 0), (bd = x("div", "sx-log-list sx-frame")));
    for (let [bG, bH] of bf.entries())
      bd.append(
        y("sx-log-item", bH, (bI) => {
          (bI.stopPropagation(), (bg = bG), bj(), bi(), aC.focus());
        }),
      );
    (ay.append(bd), bk());
  }
  let bm = () => ($() ? /^\/w?\s*$/i : /^\/$/).test(aC.value);
  (aC.addEventListener(
    "keydown",
    (bE) => {
      bE.key === "Enter" && bd
        ? (bE.preventDefault(), bE.stopImmediatePropagation(), bj(), bi())
        : bE.key === "Escape"
          ? bi()
          : bE.key === "ArrowUp"
            ? (bE.preventDefault(),
              bd
                ? ((bg = (bg + bf.length - 1) % bf.length), bk(), bj())
                : bm() && aH.length > 0
                  ? bl(aH, !1)
                  : !bm() && aG.length > 0 && bl(aG, !0))
            : bE.key === "ArrowDown" &&
              (bE.preventDefault(),
              bd
                ? ((bg = (bg + 1) % bf.length), bk(), bj())
                : bm() && aH.length > 1
                  ? bl(aH, !1)
                  : !bm() && aG.length > 1 && bl(aG, !0));
    },
    !0,
  ),
    aC.addEventListener("input", bi));
  function bo(bE, bF) {
    if (!Sn.has(bE) || !ac(bF)) return !1;
    let bG = aw.game.siege,
      bH = bG && bG.store && bG.store.head ? bG.store.head.lordId : 0;
    return bH !== 0 && bF === bH;
  }
  function bp() {
    return x("span", "sx-lord", i["【城主】"]);
  }
  function bq() {
    return x("span", "sx-gm", f);
  }
  function br(bE, bF, bG) {
    let bH = bE === j ? a7 : bE === k ? a8 : bE === p ? a9 : null,
      bI = aw.game,
      bJ = bH && ac(bF) && bI && bI.scene && bI.scene.chars ? bI.scene.chars.get(bF) : null,
      bK = Nn(bG);
    bJ &&
      bK !== "" &&
      typeof bJ.say == "function" &&
      (bJ.say(bK, bI.nowMs || 0, bH), (bJ.sayParts = a5(bK.split(/[\r\n]/)[0])));
  }
  function bs(bE, bF) {
    return (
      bF > 0 &&
        bF <= 8 &&
        (bE.classList.add("tsd-n", "tsd-n" + bF), (bE.dataset.text = bE.textContent), Ue(bE)),
      bE
    );
  }
  function bu(bE, bF) {
    let bG = x("span", "sx-name", bF);
    return (
      ac(bE) &&
        bE !== aI() &&
        (bG.classList.add("is-link"), (bG.dataset.role = String(bE)), bv(bG, bE, bF)),
      bG
    );
  }
  function bv(bE, bF, bG) {
    bE.addEventListener("click", (bH) => {
      bH.stopPropagation();
      let bI = [
        { label: "Mật", order: 1, run: () => b1(bG) },
        { label: "Kết bạn", order: 3, run: () => ax.addFriend(bG) },
        {
          label: i["送花"],
          order: 8,
          run: () => aw.bus.emit("social:send-flower", { id: bF, name: bG }),
        },
        { label: i["双修"], order: 10, run: () => {} },
      ];
      (aw.bus.emit("social:name-menu", { id: bF, name: bG, items: bI, source: "chat" }),
        bI.sort((bJ, bK) => (bJ.order || 99) - (bK.order || 99)),
        E(aw.ui, bH.clientX, bH.clientY, bI));
    });
  }
  function bw(bE) {
    let bF = x("span", "sx-text");
    return (ah(bF, bE, [a4()]), bF);
  }
  function bx(bE) {
    let bF = !!bE.system || bE.channel === o,
      bG = J[bE.channel] || bF ? bE.channel : j;
    aw.bus.emit("chat:hud", {
      channel: bG,
      name: bF ? "" : bE.fromName,
      tint: bF ? 0 : bE.tint | 0,
      text: bE.content ? "[Tin thoại]" : bE.text,
    });
    let bH = x("div", "chat-line sx-line sx-ch-" + bG);
    bH.dataset.ch = String(bG);
    let bI = bF && bG === o && !bE.roll ? j : bG;
    if (((bH.dataset.kho = String(bI)), bF))
      (bH.classList.add("sx-sys"),
        bH.classList.toggle("sx-sys-err", !!bE.error),
        bH.append(x("span", "sx-tag", "『" + (bE.fromName || "Hệ thống") + "』\x20"), bw(bE.text)));
    else {
      let bL = bE.fromId === aI(),
        bM = (bS) => bs(bS, bE.tint),
        bN = (bS) => {
          let bT = bM(x("span", "sx-you", bS));
          return (
            bE.tint &&
              !bE.system &&
              (bT.classList.add("is-link"),
              bT.addEventListener("click", (bU) => {
                (bU.stopPropagation(), aw.bus.emit("tenmau:open"));
              })),
            bT
          );
        },
        bO = () =>
          bG === l
            ? [
                bL ? bN("Bạn") : bM(bu(bE.fromId, bE.fromName)),
                x("span", "sx-sep", " > "),
                bL ? bu(bE.toId, bE.toName) : x("span", "sx-you", "Bạn"),
              ]
            : [bL ? bN(aJ()) : bM(bu(bE.fromId, bE.fromName))],
        bP = x("div", "sx-who"),
        bQ = !!bE.gm;
      bQ && (bH.classList.add("sx-gm-line"), bP.append(bq()));
      let bR = bo(bG, bE.fromId);
      (bR && bP.append(bp()),
        bP.append(...bO()),
        bH.append(bP, x("span", "sx-tag", J[bG].tag + "\x20")),
        bQ && bH.append(bq()),
        bR && (bH.classList.add("sx-lord-line"), bH.append(bp())),
        bH.append(...bO()),
        bH.append(x("span", "sx-sep", "\x20："), bE.content || bw(bE.text)),
        !bL &&
          aD !== bG &&
          aK.has(bG) &&
          bG !== j &&
          bG !== k &&
          aK.get(bG).classList.add("is-flash"));
    }
    ((bH.dataset.all = "1"), aA.append(bH));
    let bJ = 0,
      bK = 0;
    for (let bS of [...aA.children].reverse()) {
      bS.dataset.all === "1" && ++bK > ad && (bS.dataset.all = "");
      let bT = Number(bS.dataset.kho);
      !(bT === o ? !1 : bT !== bI || ++bJ <= ad) && bS.dataset.all !== "1"
        ? bS.remove()
        : aD === "all" && bS.classList.toggle("hidden", bS.dataset.all !== "1");
    }
    if (
      (bH.classList.toggle("hidden", !aL(bH)), bG === p && !bF && typeof bH.cloneNode == "function")
    ) {
      let bU = bH.cloneNode(!0);
      bU.classList.remove("hidden");
      for (let bV of bU.querySelectorAll(".sx-face")) bV.src = a0(bV.alt);
      for (let bW of bU.querySelectorAll(".sx-name"))
        bW.dataset.role && bv(bW, Number(bW.dataset.role), bW.textContent);
      (aj(bU), P.chayLoa && P.chayLoa(bE.fromName || "", bE.text || ""));
    }
    aN();
  }
  return (
    (af.onMessage = (bE) => (
      bx({
        channel: bE.channel,
        fromId: bE.id,
        fromName: bE.name,
        text: String(bE.text),
        gm: !!bE.gm,
        tint: bE.tint | 0,
      }),
      br(bE.channel, bE.id, bE.text),
      !0
    )),
    (af.onSubmit = bc),
    (af.system = ({ label: bE, text: bF, error: bG }) => (
      bx({ channel: o, system: !0, fromName: bE, text: String(bF), error: !!bG, roll: !0 }),
      !0
    )),
    aw.socket.on(w, (bE) => {
      let bF = bE.u8(),
        bG = bE.u8(),
        bH = {
          channel: bF,
          system: (bG & q) !== 0,
          gm: (bG & r) !== 0,
          roll: (bG & s) !== 0,
          tint: (bG >> t) & 15,
          fromId: bE.u32(),
          fromName: bE.str(),
          toId: bE.u32(),
          toName: bE.str(),
          text: bE.str(),
        };
      bE.bad || (bx(bH), aw.bus.emit("chat:line", bH), bH.system || br(bF, bH.fromId, bH.text));
    }),
    document.addEventListener("pointerdown", (bE) => {
      (bd && !A(bE.target, "sx-log-list") && bi(),
        A(bE.target, "sx-menu") || C(),
        b2 && !A(bE.target, "sx-faces") && bE.target !== aS && b7(),
        !A(bE.target, "sx-channel-menu") &&
          !A(bE.target, "sx-channel") &&
          aQ.classList.add("hidden"));
    }),
    aY(j),
    aM("all"),
    { setWhisper: b1, addLine: bx, sendChannel: () => aE, whisperTarget: () => aF, row: aB }
  );
}
export { Fe as a, Hn as b, In as c, Dn as d, Bn as e, Ue as f, P as g, Qn as h };
