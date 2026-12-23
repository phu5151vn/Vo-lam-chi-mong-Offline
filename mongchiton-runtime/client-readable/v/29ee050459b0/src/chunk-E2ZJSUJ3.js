import { m as h } from "./chunk-PI46AC43.js";
import { G as i } from "./chunk-LJXN6APE.js";
import { i as l, s as n, t as o } from "./chunk-ENOQP7AN.js";
import { x as p } from "./chunk-DUIZS5LM.js";
var S = "Nhiệm vụ",
  G = "Vận tiêu thường ngày của cá nhân",
  b = "Vận tiêu thường ngày của Bang hội",
  O = "Nâng Tiêu Xa",
  v = "Xin lỗi, chỉ có Bang chủ mới được xem tin và nâng cấp Tiêu Xa",
  R = "Mời chọn Tiêu Xa",
  f = "Chọn điểm vận Tiêu",
  y = "Xem lộ trình Tiêu",
  V = "Nhận điều kiện nhiệm vụ:",
  F = "Phần thưởng hoàn thành nhiệm vụ: ",
  M = "Đến Tiêu Cục",
  X = "Nhận nhiệm vụ vận tiêu",
  U = "Giới thiệu Vận tiêu",
  H = "Thuộc tính Tiêu Xa:",
  B = "Mỗi phút hồi phục: ",
  D = "Tốc độ chạy: ",
  k = "Tiêu Xa bị cướp, phạt:",
  K = "1. Tiêu bị cướp, trừ điểm cống hiến cá nhân vận tiêu:",
  w = " điểm",
  $ = "2. Tiêu bị cướp, trừ tiền bảo đảm vận tiêu của người vận tiêu nộp",
  Y = "3. Tiêu bị cướp, trừ quỹ cống hiến B.H người vận tiêu 1 Lệnh Bài",
  W = "(Chú ý: Tiêu Xa dưới Đích Lô,cướp không được nhận thưởng)",
  j = "Cấp nhân vật",
  z = "Đồng trong Túi cá nhân: ",
  Z = "Cống hiến cá nhân: ",
  q = "Exp: ",
  Q = "Chân khí: ",
  J = " Đồng: ",
  nn = "Chọn 1 phần thưởng đạo cụ cửa hàng",
  tn = "Có Võ Lâm Lệnh: quà giao tiêu x2",
  on = "Võ Lâm Lệnh x2",
  cn = "Phần thưởng: ",
  en = Object.freeze([
    { gold: !0, text: "Vận tiêu cần chú ý: " },
    { text: "Trong lúc vận tiêu xin hãy lưu ý tập kích từ người chơi khác, " },
    { text: "nếu bị tập kích trước khi đến đích cũng xem là vận tiêu thất bại. " },
    { text: "Vận tiêu thất bại sẽ không trả lại phí đã nộp khi nhận tiêu, hãy cẩn thận." },
    { gold: !0, text: "Quy tắc cướp tiêu:" },
    { text: "1. Cấp người chơi từ 50 trở lên mới được cướp tiêu." },
    { text: "2. Chỉ thể cướp Tiêu Xa trên mức Đích Lô mới được nhận thưởng." },
    { text: "3. Mỗi người chơi chỉ được cướp 5 lần Tiêu Xa mỗi ngày." },
  ]),
  pn = "Đồng ý",
  rn = "Hủy",
  hn = "Tên Tiêu Xa",
  sn = "Đồng ý Sửa",
  xn = "Cấp Tiêu Xa",
  gn = "Thuộc tính Tiêu Xa",
  an = "Nâng cấp tiêu hao",
  Tn = "Cấp Tiêu Xa càng cao, phần thưởng vận tiêu càng cao",
  un = "Nhập tên Tiêu Xa",
  _n = "SL Tiêu Xa",
  En = "Tốc độ chạy của Tiêu Xa",
  ln = "Tốc độ hồi SL của Tiêu Xa",
  dn = "Không để trống tên Tiêu Xa ",
  Ln = "Tên Tiêu Xa ít nhất 2 chữ",
  An = "Đồng",
  mn = "Mời nhiệm vụ vận tiêu bang hội",
  Cn = "Nhận nhiệm vụ",
  Nn = "Mời Vận tiêu bang hội hằng ngày",
  Pn = "Bang chủ",
  In = " đã nhận NV Vận tiêu BH",
  Sn = "Mong có thể tham gia n.vụ Vận tiêu Bang",
  Gn = "Phần thưởng hoàn thành nhiệm vụ",
  bn = "Exp",
  On = " đồng",
  vn = "Chân Khí",
  Rn = "Chọn 1 đạo cụ",
  fn = "Đếm ngược thời gian nhận nhiệm vụ",
  yn = " giây",
  Vn = "Quá",
  Fn = Object.freeze([
    "Hiện đang trong trạng thái vận tiêu cá nhân",
    "Xác nhận hủy nhiệm vụ vận tiêu cá nhân lần này",
    "Có tham gia nhiệm vụ Vận tiêu bang hội hằng ngày không",
  ]),
  Mn = Object.freeze([
    "Hiện đang trong phó bản",
    "Xác nhận rời khỏi phó bản",
    "Có tham gia nhiệm vụ Vận tiêu bang hội hằng ngày lần nầy không",
  ]),
  Xn = "Truyền tống địa điểm vận tiêu",
  Un = "Phần thưởng vận tiêu",
  Hn = "Xin chọn 1 vật phẩm thưởng",
  Bn = "Thưởng Exp",
  Dn = "Cống hiến",
  kn = "Hoàn thành nhiệm vụ",
  Kn = "Ngài đã nhận nhiệm vụ Vận tiêu bang hội, đưa Tiêu Xa đến điểm đến trong 30 phút.",
  wn = "Nhiệm vụ vận tiêu lần này thất bại, xin hủy nhiệm vụ trước rồi nhận lại.",
  $n =
    "Trong $0 phút hãy trở về phạm vi $1 ô Tiêu Xa, nếu không sẽ thoát nhiệm vụ Vận tiêuụ<br>Vị trí Tiêu Xa: $2<br>Đếm ngược: $3 giây",
  Yn = "Vận tiêu cá nhân",
  Wn = "Vận tiêu bang hội",
  jn = "Bang hội",
  zn = "Đồng ý hủy nhiệm vụ Vận tiêu lần này?",
  Zn = "Tương Dương Tổng Tiêu Đầu Hàn Nã Sơn nhờ các vị hiệp sĩ hộ tống tiêu xa đến: ",
  qn = "Tương Dương Tổng Tiêu Đầu Hàn Nã Sơn có chuyện cần nhờ, mau đến giúp đỡ",
  Qn = "Cờ bang",
  Jn = Object.freeze(["Tên", "Tọa độ", "Tên cờ bang", "Cấp", "Bang hội", "SL (cờ)"]),
  nt = Object.freeze(["Tất cả", "Bổn bang", "Bang", "Trống"]),
  tt = "Cắm cờ bang",
  ot = "Cắm cờ bang thành công",
  ct = "Đổi tên cờ",
  et = "Đổi cờ",
  it = "Tên cờ",
  pt = "Cấp cờ bang",
  rt = "Nhập tên cờ mới: ",
  ht = "Đổi tên cờ bang cần 10000000 đồng\nTên cờ bang từ 2-12 chữ",
  st = "Tên cờ bang không được để trống",
  xt = "Tên cờ bang ít nhất 2 chữ",
  gt = "Giúp đỡ",
  at = "Thăng cấp",
  Tt = "Bang đã cắm cờ",
  ut = "Tối đa có thể cắm $0 cờ",
  _t = " cờ",
  Et = "Trống",
  lt = "Khác",
  dt = "Cấp",
  Lt = "Cấp cờ bang đã đạt tối đa, không thể thăng cấp nữa",
  At = "Vào giao diện cờ bang",
  mt = "Thăng cấp Bang",
  Ct = "Nâng cấp",
  Nt = "Nâng cấp cố định cờ",
  Pt = "Màu cũ",
  It = "Tiền đồng:\nThanh Long:\nBạch Hổ:\nChu Tước:\nHuyền Vũ:",
  St = "Đỏ:\nVàng:\nXanh:",
  Gt = "Hãy chọn cờ bang cấp $0, bạn có thể chọn tiếp tục sử dụng cờ ban đầu để nâng cấp.",
  bt = "Đổi",
  Ot = "R：\nG：\nB：",
  vt = "Đỏ:\nVàng:\nXanh:",
  Rt = "Bang hội đạt cấp $0,\ncó thể đổi cờ bang cấp $1.\n\nCần 20000000 đồng để đổi.",
  ft = "[Bang] $0",
  yt = Object.freeze({
    name: "Tên cờ: [$0]",
    guild: "Thuộc bang: [$0]",
    level: "Cấp cờ: [$0]",
    ownNear: "Gần đây có cờ của bang hội.",
    otherNear: "Gần đây có cờ của bang hội khác.",
    ownExp: "Trong phạm vi cờ bang, kinh nghiệm đánh quái được cộng thêm.",
    otherExp: "Thành viên bang ở gần kinh nghiệm đánh quái sẽ được cộng thêm.",
    dazuo: "Tăng tốc độ nhận kinh nghiệm và chân khí khi ngồi thiền",
  });
function Vt(s) {
  return String(Math.round(Number(s) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}
function Ft(s, x) {
  return s.replace(/\$(\d)/g, (E, P) => String(x[Number(P)] ?? ""));
}
function r(s, x = "", E = "") {
  let P = document.createElement(s);
  return (x && (P.className = x), E !== "" && (P.textContent = E), P);
}
function N(s, x, E, P, a0) {
  return (
    (s.style.left = x + "px"),
    (s.style.top = E + "px"),
    P !== void 0 && (s.style.width = P + "px"),
    a0 !== void 0 && (s.style.height = a0 + "px"),
    s
  );
}
function T(s, x, E) {
  let P = r("button", s, x);
  return (
    (P.type = "button"),
    P.addEventListener("click", () => {
      (P.blur(), E());
    }),
    P
  );
}
function a(s, x) {
  s.classList.toggle("hidden", x);
}
function u(s) {
  s.textContent = "";
}
function kt(s, x) {
  u(s);
  for (let E of String(x).split(/<br\s*\/?>|\n/i)) s.append(r("div", "", E));
}
function Kt(s) {
  let x = r("div", "pt-line");
  for (let [E, P] of s) x.append(r("span", P || "", String(E)));
  return x;
}
function wt(s) {
  let x = r("div", "pt-slot"),
    E = r("div", "pt-slot-icon");
  return (
    s.icon > 0 &&
      (E.style.backgroundImage =
        'url("' + p("/res/data/ico_jpg/icon_" + Math.floor(s.icon) + ".jpg") + "\x22)"),
    x.append(E),
    s.count > 1 && x.append(r("span", "pt-slot-count", String(s.count))),
    h(x, () => s),
    (x.dataset.item = String(s.id)),
    x
  );
}
function I(s, x) {
  let E = !1,
    P = 0,
    a0 = 0;
  (s.addEventListener("pointerdown", (a2) => {
    if (a2.button !== 0 || (a2.target && a2.target.tagName === "BUTTON")) return;
    let a3 = x.getBoundingClientRect();
    ((E = !0),
      (P = a2.clientX - a3.left),
      (a0 = a2.clientY - a3.top),
      s.setPointerCapture(a2.pointerId));
  }),
    s.addEventListener("pointermove", (a2) => {
      if (!E) return;
      let a3 = x.getBoundingClientRect(),
        a4 = Math.max(0, window.innerWidth - a3.width),
        a5 = Math.max(0, window.innerHeight - 40);
      ((x.style.left = Math.min(Math.max(a2.clientX - P, 0), a4) + "px"),
        (x.style.top = Math.min(Math.max(a2.clientY - a0, 0), a5) + "px"),
        (x.style.margin = "0"));
    }));
  let a1 = (a2) => {
    E && ((E = !1), s.releasePointerCapture(a2.pointerId));
  };
  (s.addEventListener("pointerup", a1), s.addEventListener("pointercancel", a1));
}
function $t(s, x) {
  let E = r("div", "pt-panel " + x.cls + " hidden");
  ((E.style.width = x.width + "px"),
    (E.style.height = x.height + "px"),
    (E.style.margin = -Math.round(x.height / 2) + "px 0 0 " + -Math.round(x.width / 2) + "px"));
  let P = r("div", "pt-head pt-skin");
  P.append(r("span", "pt-title-text", x.title));
  let a0 = r("div", "pt-body pt-skin");
  a0.style.height = x.height - 33 + "px";
  let a1 = {
      root: E,
      body: a0,
      get visible() {
        return !E.classList.contains("hidden");
      },
      open() {
        (o()
          ? n(E) && l(E)
          : ((E.style.left = ""),
            (E.style.top = ""),
            (E.style.margin =
              -Math.round(x.height / 2) + "px 0 0 " + -Math.round(x.width / 2) + "px")),
          E.classList.remove("hidden"),
          l(E));
      },
      close() {
        E.classList.contains("hidden") || (E.classList.add("hidden"), x.onClose && x.onClose());
      },
    },
    a2 = T("pt-close", "", () => a1.close());
  return (
    a2.setAttribute("aria-label", "Đóng"),
    P.append(a2),
    E.append(P, a0),
    I(P, E),
    s.appendChild(E),
    a1
  );
}
function Yt(s) {
  let x = r("span", "pt-label pt-drop-text", ""),
    E = T("pt-drop-btn", "", () => a(P, !P.classList.contains("hidden"))),
    P = r("div", "pt-drop pt-skin hidden");
  return {
    text: x,
    btn: E,
    list: P,
    set(a0, a1) {
      (u(P),
        a0.forEach((a2, a3) => {
          let a4 = T("pt-drop-item" + (a2.dim ? " is-dim" : ""), a2.label, () => {
            (a(P, !0), s(a3));
          });
          P.append(a4);
        }),
        (x.textContent = a0[a1] ? a0[a1].label : ""));
    },
    close() {
      a(P, !0);
    },
  };
}
function Wt(s, x) {
  let E = N(r("div", "pt-goods pt-goods-view"), x.x, x.y, 6 * x.pitchX + 2, x.h),
    P = r("div", "pt-goods-inner");
  (E.append(P), s.append(E));
  let a0 = 0,
    a1 = new i({
      parent: s,
      viewport: E,
      content: P,
      height: x.h,
      y: x.y,
      x: x.fixedGrid ? x.x + 6 * x.pitchX + 4 : x.x + 6 * x.pitchTight + 3,
      onScroll: x.fixedGrid
        ? (a2) => {
            let a3 = a2 > a0 ? Math.ceil(a2 / x.pitchY) : Math.floor(a2 / x.pitchY);
            ((a0 = a2), (P.style.top = -a3 * x.pitchY + "px"));
          }
        : void 0,
    });
  return {
    root: E,
    fill(a2, a3) {
      u(P);
      let a4 = !x.fixedGrid && a2.length > 6 * x.rows ? x.pitchTight : x.pitchX;
      ((E.style.width = 6 * a4 + 2 + "px"),
        a2.forEach((a6, a7) => {
          P.append(N(a3(a6, a7), (a7 % 6) * a4 + 2, Math.floor(a7 / 6) * x.pitchY + 2));
        }));
      let a5 = Math.ceil(a2.length / 6) * x.pitchY + 4;
      ((P.style.height = a5 + "px"), (a0 = 0), a1.update(a5));
    },
  };
}
export {
  r as a,
  N as b,
  T as c,
  a as d,
  u as e,
  kt as f,
  Kt as g,
  wt as h,
  $t as i,
  Yt as j,
  Wt as k,
  S as l,
  G as m,
  b as n,
  O as o,
  v as p,
  R as q,
  f as r,
  y as s,
  V as t,
  F as u,
  M as v,
  X as w,
  U as x,
  H as y,
  B as z,
  D as A,
  k as B,
  K as C,
  w as D,
  $ as E,
  Y as F,
  W as G,
  j as H,
  z as I,
  Z as J,
  q as K,
  Q as L,
  J as M,
  nn as N,
  tn as O,
  on as P,
  cn as Q,
  en as R,
  pn as S,
  rn as T,
  hn as U,
  sn as V,
  xn as W,
  gn as X,
  an as Y,
  Tn as Z,
  un as _,
  _n as $,
  En as aa,
  ln as ba,
  dn as ca,
  Ln as da,
  An as ea,
  mn as fa,
  Cn as ga,
  Nn as ha,
  Pn as ia,
  In as ja,
  Sn as ka,
  Gn as la,
  bn as ma,
  On as na,
  vn as oa,
  Rn as pa,
  fn as qa,
  yn as ra,
  Vn as sa,
  Fn as ta,
  Mn as ua,
  Xn as va,
  Un as wa,
  Hn as xa,
  Bn as ya,
  Dn as za,
  kn as Aa,
  Kn as Ba,
  wn as Ca,
  $n as Da,
  Yn as Ea,
  Wn as Fa,
  jn as Ga,
  zn as Ha,
  Zn as Ia,
  qn as Ja,
  Qn as Ka,
  Jn as La,
  tt as Ma,
  ot as Na,
  ct as Oa,
  et as Pa,
  it as Qa,
  pt as Ra,
  rt as Sa,
  ht as Ta,
  st as Ua,
  xt as Va,
  gt as Wa,
  at as Xa,
  Tt as Ya,
  ut as Za,
  _t as _a,
  Et as $a,
  lt as ab,
  dt as bb,
  Lt as cb,
  At as db,
  mt as eb,
  Ct as fb,
  Nt as gb,
  Pt as hb,
  It as ib,
  St as jb,
  Gt as kb,
  bt as lb,
  Ot as mb,
  vt as nb,
  Rt as ob,
  ft as pb,
  yt as qb,
  Vt as rb,
  Ft as sb,
};
