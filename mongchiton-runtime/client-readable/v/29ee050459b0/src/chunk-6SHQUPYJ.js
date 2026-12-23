var u = "vlcm_giao_dien",
  M = "Giao diện PC chữ nhỏ, hợp máy tính bảng / màn lớn.",
  S = "Kênh chỉ dành cho điện thoại không vào được với giao diện PC.";
function h(i = globalThis) {
  try {
    let j = i.localStorage.getItem(u);
    return j === "dt" || j === "pc" ? j : "";
  } catch {
    return "";
  }
}
function m(i, j = globalThis) {
  try {
    i === "dt" || i === "pc" ? j.localStorage.setItem(u, i) : j.localStorage.removeItem(u);
  } catch {}
}
function g(i, j) {
  let o = new URL(i);
  return (o.searchParams.set("mobile", j === "pc" ? "0" : "1"), o.href);
}
function _(i, j = globalThis) {
  m(i, j);
  try {
    j.history.replaceState(null, "", g(j.location.href, i));
  } catch {}
  j.location.reload();
}
function A(i = globalThis) {
  let j = h(i);
  if (!j) return !1;
  let q = /[?&]mobile=([01])(&|#|$)/.exec(i.location.search);
  if (q && q[1] !== (j === "pc" ? "0" : "1")) return !1;
  if ((m("", i), q)) {
    let r = new URL(i.location.href);
    (r.searchParams.delete("mobile"), i.history.replaceState(null, "", r.href));
  }
  return j === "pc";
}
var y = 4096,
  l = 1 << 20;
function f(i = globalThis) {
  let j = i.navigator || {},
    q = String(j.userAgent || ""),
    z = j.maxTouchPoints || 0,
    B = (J) => {
      try {
        return typeof i.matchMedia == "function" && i.matchMedia(J).matches === !0;
      } catch {
        return !1;
      }
    };
  if (/iPad|iPhone|iPod/.test(q) || (/Macintosh/.test(q) && z > 1)) return !0;
  if (/Android/.test(q)) return z > 0 || B("(pointer: coarse)");
  if (/Windows|Macintosh/.test(q) || z === 0) return !1;
  let G = i.screen || {},
    H = Math.min(Number(G.width) || 0, Number(G.height) || 0);
  return (H > 0 && H <= 500) || (B("(pointer: coarse)") && !B("(any-pointer: fine)"));
}
function x(j = globalThis) {
  let q = j.navigator || {},
    z = String(q.userAgent || ""),
    B = q.maxTouchPoints || 0,
    G = (Q) => {
      try {
        return typeof j.matchMedia == "function" && j.matchMedia(Q).matches === !0;
      } catch {
        return !1;
      }
    },
    H = /iPad|iPhone|iPod/.test(z) || (/Macintosh/.test(z) && B > 1),
    J = /Android/.test(z),
    K = null;
  try {
    let Q = new URLSearchParams(j.location ? j.location.search : "").get("mobile");
    (Q === "1" || Q === "0") && (K = Q === "1");
  } catch {}
  return {
    touchPrimary: K !== null ? K : f(j) && h(j) !== "pc",
    ios: H,
    android: J,
    touchPoints: B,
    memoryGB: Number(q.deviceMemory) || 0,
    cores: Number(q.hardwareConcurrency) || 0,
    standalone:
      q.standalone === !0 || G("(display-mode: standalone)") || G("(display-mode: fullscreen)"),
  };
}
var I =
  "Võ Lâm Chân Mệnh hiện chỉ chơi được trên máy tính. Bản điện thoại đang hoàn thiện, bạn vui lòng vào game bằng máy tính.";
function k(e = globalThis) {
  return f(e);
}
function v(e = globalThis) {
  try {
    return f(e) || x(e).touchPrimary || P(e);
  } catch {
    return !1;
  }
}
function P(i = globalThis) {
  let j = (i && i.navigator) || {},
    o = j.userAgent || "";
  return i && i.Android && typeof i.Android.retry == "function"
    ? !0
    : E.test(o)
      ? !1
      : /AppleWebKit/.test(o) &&
        !/Safari\/|CriOS|FxiOS|EdgiOS/.test(o) &&
        (/iPhone|iPad|iPod/.test(o) || (/Macintosh/.test(o) && j.maxTouchPoints > 1));
}
var d = [
    ["WeChat", /MicroMessenger/i],
    ["Messenger", /Orca-Android|MessengerForiOS|MessengerLiteForiOS|\bMessenger\b/i],
    ["Instagram", /\bInstagram\b/i],
    ["Facebook Lite", /FBAN\/EMA\b|FB_IAB\/EMA\b/i],
    ["Facebook", /FBAN|FBAV|FB_IAB|FBIOS|FB4A/i],
    ["Zalo", /\bZalo\b/i],
    ["TikTok", /musical_ly|BytedanceWebview|\btrill_|\bTikTok\b/i],
    ["Line", /\bLine\//i],
  ],
  E = new RegExp(d.map(([, e]) => e.source).join("|"), "i");
function C(i) {
  let j = String(i || ""),
    o = d.find(([, q]) => q.test(j));
  return o ? o[0] : "";
}
function N(e = globalThis) {
  return [
    ["WebSocket", typeof e.WebSocket == "function"],
    ["Pointer Events", typeof e.PointerEvent == "function"],
    ["Web Worker", typeof e.Worker == "function"],
    ["OffscreenCanvas", typeof e.OffscreenCanvas == "function"],
    ["DecompressionStream", typeof e.DecompressionStream == "function"],
    ["createImageBitmap", typeof e.createImageBitmap == "function"],
  ]
    .filter(([, i]) => !i)
    .map(([i]) => i);
}
function D(e) {
  return (
    "Trình duyệt này thiếu " +
    e.join(",\x20") +
    " nên không chạy được game. Hãy cập nhật trình duyệt: Chrome 80 trở lên, Safari / iOS 16.4 trở lên."
  );
}
function O(i) {
  let j = i && i.message ? String(i.message) : "",
    q = "Không khởi tạo được WebGL2 (đồ hoạ 3D của trình duyệt)",
    r =
      'Hãy bật "Dùng tăng tốc phần cứng khi khả dụng" trong Cài đặt của trình duyệt (Chrome / Edge: Cài đặt → Hệ thống) rồi mở lại trình duyệt; vẫn không được thì dùng Firefox hoặc Edge bản mới. Đóng bớt thẻ đang mở rồi tải lại trang.';
  return /WebGL2/i.test(j) || !j ? q + ".\x20" + r : q + ":\x20" + j + ".\x20" + r;
}
function w(i) {
  if (!i.touchPrimary) return {};
  let j = 64 * l;
  i.memoryGB > 0 && i.memoryGB <= 2 ? (j = 48 * l) : i.memoryGB >= 6 && (j = 128 * l);
  let o = i.ios || !(i.memoryGB > 0) ? 1 : 2;
  return { budgetBytes: j, workers: 2, perWorker: o };
}
function L(e) {
  return e.touchPrimary
    ? e.ios
      ? { texMB: 96, labelMB: 24 }
      : e.memoryGB > 0 && e.memoryGB <= 2
        ? { texMB: 80, labelMB: 24 }
        : { texMB: 128, labelMB: 32 }
    : null;
}
function F(i) {
  try {
    let j = i.getContext("webgl2");
    if (!j) return null;
    let o = j.getParameter(j.MAX_TEXTURE_SIZE) || 0;
    return { maxTextureSize: o, ok: o >= y };
  } catch {
    return null;
  }
}
var p = /swiftshader|llvmpipe|softpipe|software|basic render|mesa offscreen/i;
function R(i) {
  try {
    let j = i.getContext("webgl2");
    if (!j) return { gpu: "", soft: !1 };
    let o = b(j).slice(0, 80);
    return { gpu: o, soft: p.test(o) };
  } catch {
    return { gpu: "", soft: !1 };
  }
}
function b(i) {
  let j = i.getExtension("WEBGL_debug_renderer_info");
  return String(
    (j && i.getParameter(j.UNMASKED_RENDERER_WEBGL)) || i.getParameter(i.RENDERER) || "",
  );
}
function W(e) {
  try {
    return p.test(b(e));
  } catch {
    return !1;
  }
}
export {
  M as a,
  S as b,
  h as c,
  _ as d,
  A as e,
  y as f,
  f as g,
  x as h,
  I as i,
  k as j,
  v as k,
  P as l,
  E as m,
  C as n,
  N as o,
  D as p,
  O as q,
  w as r,
  L as s,
  F as t,
  R as u,
  W as v,
};
