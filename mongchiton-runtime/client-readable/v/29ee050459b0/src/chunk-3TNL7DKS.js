import { a as c, b as e, f as i, i as l } from "./chunk-OONJQ7AF.js";
import { a as m } from "./chunk-Q5AQQHQ5.js";
import { c as n } from "./chunk-NYNBJRZB.js";
import { a as o, b as p } from "./chunk-TALRHGFH.js";
import { a as r } from "./chunk-ZSJPWQZ5.js";
import { G as s } from "./chunk-LJXN6APE.js";
import { c as t, g as u, k, m as E } from "./chunk-CHBC6OTK.js";
var Rt = 351,
  kt = 352,
  Dt = 353,
  Pt = 354,
  Lt = 355,
  vt = 357,
  wt = 360,
  Ht = 361,
  Gt = 362,
  Bt = 363,
  Ft = 0,
  qt = 1,
  zt = 2,
  $t = 1340,
  Wt = 1341,
  Kt = 1342,
  Vt = 1343,
  Xt = 1344,
  jt = 1347,
  Qt = 1346,
  Yt = 1345,
  Jt = 1348,
  Zt = 1350,
  to = 1351,
  oo = 1352,
  eo = 1354,
  no = 1353,
  so = 1355,
  io = 1356,
  G = 4;
function F(M) {
  if (M.bad || M.left < 4 + 4 * G) return null;
  let N = { count: M.u8(), nextName: M.str(), nextCount: M.u8(), skills: [] };
  for (let S = 0; S < G; S++) N.skills.push(M.i32());
  return M.bad ? null : N;
}
var ao = 0,
  co = 1;
function ro(M) {
  return { kind: M.u8(), slots: M.u8(), itemId: M.i32(), need: M.u16() };
}
var lo = -1,
  et = 1,
  nt = 2,
  st = 3,
  it = 4,
  at = 5,
  ct = 6,
  rt = 7,
  lt = 9,
  po = 0,
  uo = 1,
  ho = 2,
  fo = Object.freeze({
    Aptitude: 1007,
    Bone: 1008,
    AdvanceCharm: 1009,
    Lucky: 1011,
    GodBone: 1220,
    SpiritPill: 1230,
    DragonPill: 2022,
    Premium: 9298,
  }),
  _o = 10000;
function pt(M) {
  let N = M.u8(),
    S = [];
  for (let T = M.u8(); T > 0 && !M.bad; T--)
    S.push({
      id: M.i32(),
      horseId: M.i32(),
      name: M.str(),
      avatar: M.i32(),
      icon: M.i32(),
      quality: M.u8(),
      grade: M.u16(),
      useLevel: M.u16(),
      speed: M.i16(),
      attack: M.i32(),
      defence: M.i32(),
      crit: M.i32(),
      dodge: M.i32(),
      hp: M.i32(),
      canRelease: M.u8() === 1,
      end: M.f64(),
      bank: M.f64(),
    });
  return { maxSlot: N, mounts: S };
}
function xo(M) {
  let N = M.i32(),
    S = M.i32(),
    T = pt(M),
    U = null,
    a0 = [],
    a1 = null,
    a2 = null,
    a3 = null;
  return (
    M.u8() === 1 && ((U = ut(M)), (a0 = I(M)), (a2 = F(M)), M.left > 0 && (a1 = Et(M, U && U.id))),
    M.left > 0 &&
      M.u8() === 1 &&
      (a3 = { id: M.i32(), name: M.str(), avatar: M.i32(), quality: M.u8(), end: M.f64() }),
    {
      ride: N,
      fight: S,
      maxSlot: T.maxSlot,
      mounts: T.mounts,
      info: U,
      gear: a0,
      combo: a2,
      more: a1,
      skin: M.bad ? null : a3,
    }
  );
}
function ut(M) {
  let N = {
    id: M.i32(),
    horseId: M.i32(),
    name: M.str(),
    avatar: M.i32(),
    icon: M.i32(),
    status: M.u8(),
    ...q(M),
  };
  return ((N.canRelease = M.u8() === 1), M.bad ? null : N);
}
function q(M) {
  let N = {
    quality: M.u8(),
    grade: M.u16(),
    savvy: M.i32(),
    cost: M.i32(),
    expNow: M.f64(),
    expMax: M.f64(),
    fightNow: M.i32(),
    fightMax: M.i32(),
    pots: [],
    skills: [],
    adds: [],
    dreams: [],
    dream: 0,
    dreamSavvy: 0,
    dreamSkill: 0,
    dreamPot: 0,
    dreamPills: 0,
    canRelease: !1,
    superType: 0,
    supers: [],
  };
  for (let S = 0; S < 4; S++) N.pots.push({ now: M.i32(), max: M.i32(), extra: M.i32() });
  for (let T = M.u8(); T > 0 && !M.bad; T--) N.skills.push(M.i32());
  for (let U = 0; U < 9; U++) N.adds.push(M.f64());
  for (let a0 = 0; a0 < 9; a0++) N.dreams.push(M.f64());
  ((N.dream = M.i32()),
    (N.dreamSavvy = M.i32()),
    (N.dreamSkill = M.i32()),
    (N.dreamPot = M.i32()),
    (N.dreamPills = M.i32()),
    (N.superType = M.u8()),
    (N.supers = []));
  for (let a1 = 0; N.superType > 0 && a1 < 9; a1++) N.supers.push(M.f64());
  return N;
}
function mo(M) {
  let N = { id: M.i32(), tab: M.u8(), ok: M.u8() === 1, text: "" };
  if (!N.ok) return ((N.text = M.str()), M.bad ? null : N);
  if (N.tab === lt)
    return (
      Object.assign(N, {
        percent: M.u8(),
        need: M.i32(),
        rate: M.i32(),
        add: M.u8(),
        made: M.i32(),
        canCraft: M.u8() === 1,
      }),
      M.bad ? null : N
    );
  switch (((N.material = M.i32()), (N.count = M.i16()), N.tab)) {
    case rt:
      Object.assign(N, {
        nextId: M.i32(),
        nextName: M.str(),
        nextAvatar: M.i32(),
        nextLevel: M.u16(),
        lucky: M.i16(),
        luckMax: M.i16(),
      });
      break;
    case et:
      ((N.nextQuality = M.u8()), (N.ranges = []));
      for (let S = 0; S < 4; S++) N.ranges.push([M.i32(), M.i32()]);
      break;
    case nt:
      N.savvyMax = M.i32();
      break;
    case st:
    case it:
      N.top = M.f64();
      break;
    case at:
      (M.f64(), (N.top = M.f64()));
      break;
    case ct:
      ((N.topHp = M.f64()), (N.topMp = M.f64()), M.f64());
      break;
    default:
      return null;
  }
  return ((N.copper = M.i32()), (N.rate = M.i16()), M.bad ? null : N);
}
var To = 1760,
  No = 1761,
  Oo = 1762,
  So = 1763,
  Eo = 1764,
  Mo = 1765,
  Co = 1770,
  Io = 1771,
  go = 1772,
  Ao = 1773,
  bo = 1774,
  ht = 1,
  dt = 2,
  ft = 3,
  _t = 1,
  xt = 2,
  mt = 3,
  Tt = 4,
  Uo = 21,
  yo = 22,
  Ro = 23,
  ko = 24,
  Do = 21,
  Po = 31,
  Lo = Object.freeze({ Skill: 1218, Pot: 1224, Dream: 9120 });
function I(M) {
  let N = [];
  for (let S = M.u8(); S > 0 && !M.bad; S--) N.push(n(M));
  return N;
}
function vo(M) {
  let N = {
    kind: M.u8(),
    id: M.i32(),
    horseId: M.i32(),
    name: M.str(),
    avatar: M.i32(),
    status: M.u8(),
    quality: M.u8(),
    grade: M.u16(),
    dream: M.i32(),
    dreamSavvy: M.i32(),
    dreamSkill: M.i32(),
    dreamPot: M.i32(),
    dreamPills: M.i32(),
    gear: I(M),
    skills: [],
    pots: {},
    dreamNow: [],
    dreamNext: [],
  };
  if (N.kind === ht) {
    for (let S = M.u8(); S > 0 && !M.bad; S--) N.skills.push(M.i32());
  } else {
    if (N.kind === dt) {
      for (let T of [_t, xt, mt, Tt])
        N.pots[T] = { now: M.i32(), min: M.i32(), max: M.i32(), extra: M.i32(), add: M.i32() };
    } else {
      if (N.kind === ft) {
        for (let a0 = 0; a0 < 9; a0++) N.dreamNow.push(M.i32());
        let U = M.i32() > 0;
        for (let a1 = 0; a1 < 9; a1++) N.dreamNext.push(M.i32());
        U || (N.dreamNext = N.dreamNow.slice());
      } else return null;
    }
  }
  return M.bad ? null : N;
}
var wo = 2500,
  Ho = 2510,
  Go = 2511,
  Bo = 0,
  Fo = 1,
  B = 2,
  Nt = 1,
  z = 2,
  Ot = 4;
function St(M) {
  let N = M.u8();
  return { flags: N, god: (N & z) !== 0, godAtk: M.f64(), godDef: M.f64(), godHp: M.f64() };
}
function $(M) {
  let N = [];
  for (let S = M.u8(); S > 0 && !M.bad; S--) N.push(M.u8());
  return N;
}
function Et(M, N) {
  let S = N === void 0 ? M.i32() : N,
    T = M.u8(),
    U = M.i16(),
    a0 = {
      id: S,
      flags: T,
      god: (T & z) !== 0,
      used: (T & Nt) !== 0,
      tradable: (T & Ot) !== 0,
      bless: U,
      godAtk: M.f64(),
      godDef: M.f64(),
      godHp: M.f64(),
      inlay: $(M),
    };
  return M.bad ? null : a0;
}
function qo(M) {
  let N = M.u8(),
    S = M.i32();
  if (M.u8() !== 1) {
    if (N === B) {
      let a6 = M.u8() === 1;
      return M.bad ? null : { where: N, role: S, mount: null, online: a6 };
    }
    return M.bad ? null : { where: N, role: S, mount: null, online: !0 };
  }
  let T = { id: M.i32(), horseId: M.i32(), name: M.str(), avatar: M.i32(), icon: M.i32() },
    U = q(M),
    a0 = St(M),
    a1 = I(M),
    a2 = $(M),
    a3 = N === B ? M.u8() === 1 : !0,
    a4 = !M.bad && M.left >= 8 ? M.f64() : 0,
    a5 = F(M);
  return M.bad
    ? null
    : {
        where: N,
        role: S,
        mount: { ...T, ...U, ...a0, gear: a1, inlay: a2, end: a4, combo: a5 },
        online: a3,
      };
}
var zo = 2520,
  $o = 2530,
  Wo = 0,
  W = 1,
  K = 2,
  V = 3,
  X = 4;
function Ko(M) {
  let N = { ride: M.i32(), fight: M.i32(), list: [], open: !1 };
  for (let S = M.u8(); S > 0 && !M.bad; S--)
    N.list.push({
      id: M.i32(),
      mount: M.i32(),
      name: M.str(),
      avatar: M.i32(),
      quality: M.u8(),
      end: M.f64(),
      atk: M.i32(),
      def: M.i32(),
      dodge: M.i32(),
      crit: M.i32(),
    });
  return ((N.open = M.u8() === 1), M.bad ? null : N);
}
var Vo = 1790,
  Xo = 1791,
  jo = 1795,
  Qo = 1796,
  Yo = 35;
function Jo(M) {
  let N = { id: M.i32(), type: M.u8(), items: [], dream: 0 };
  for (let S = 0; S < 4; S++) N.items.push({ item: M.i32(), need: M.i32() });
  return ((N.dream = M.u8()), M.bad ? null : N);
}
var Mt = 2,
  j = new Map();
function ne(M) {
  return g(M).then((N) => (N ? N[0] : null));
}
function g(M) {
  let N = j.get(M);
  return (N || ((N = Ct(M).catch(() => null)), j.set(M, N)), N);
}
async function Ct(M) {
  if (!(M > 0) || typeof fetch != "function") return null;
  let N = "mid" + M,
    S = "res/data/avatar/clothes/" + N + ".tse",
    [T, U] = await Promise.all([u(S), import("./tse-decode-RNBD37CC.js")]);
  if (!T.ok) return null;
  let { statuses: a0 } = await U.decodeTseBuffer(T.data),
    a1 = a0.find((a6) => a6.name === "stand"),
    a2 = [];
  for (let a6 = 0; a1 && a1.parts && a6 < a1.frameCount; a6++) {
    let a7 = a1.parts[Mt * a1.frameCount + a6];
    a7 && a7.w > 0 && a7.h > 0 && a2.push(a7);
  }
  if (!a2.length) return null;
  if (t(S)) {
    let a8 = [];
    for (let a9 of a2) {
      let aa = await r(a1, a9);
      aa &&
        a8.push({
          url: aa,
          sheetW: a9.w,
          sheetH: a9.h,
          sx: 0,
          sy: 0,
          w: a9.w,
          h: a9.h,
          flip: !!a9.flip,
        });
    }
    return a8.length ? a8 : null;
  }
  let a3 = N + ".stand",
    a4 = await E(S, a3);
  if (!a4) return null;
  let a5 = k(S, a3, { version: a4.version });
  return a2.map((ab) => ({
    url: a5,
    sheetW: a4.entry.w,
    sheetH: a4.entry.h,
    sx: ab.sx,
    sy: ab.sy,
    w: ab.w,
    h: ab.h,
    flip: !!ab.flip,
  }));
}
function A(M, N, S) {
  let T = M.style;
  if (!N) {
    ((T.backgroundImage = ""), (T.width = "0"), (T.height = "0"));
    return;
  }
  let U = N.h !== S.boxH ? S.boxH / N.h : 1,
    a0 = N.w > S.boxW ? S.boxW / N.w : 1,
    a1 = Math.min(U, a0),
    a2 = N.w * a1,
    a3 = N.h * a1;
  ((T.width = Math.round(a2) + "px"),
    (T.height = Math.round(a3) + "px"),
    (T.left = Math.round(S.cx - a2 / 2) + "px"),
    (T.top = Math.round(S.cy - a3 / 2) + "px"),
    (T.backgroundImage = 'url("' + N.url + "\x22)"),
    (T.backgroundRepeat = "no-repeat"),
    (T.backgroundSize = N.sheetW * a1 + "px " + N.sheetH * a1 + "px"),
    (T.backgroundPosition = -N.sx * a1 + "px " + -N.sy * a1 + "px"),
    (T.transform = N.flip ? "scaleX(-1)" : ""));
}
var O = 92,
  Q = O * 3,
  Y = 40,
  J = { cx: 62, cy: 46, boxW: 124, boxH: 84 },
  It = 120,
  gt = 60000,
  At = "Chưa có thú ảo hoá. Dùng vật phẩm Ảo Hoá Vạn Thánh Lộc để mở.";
function tt(M, N = Date.now()) {
  if (!(M > 0)) return "Vĩnh viễn";
  let S = M - N;
  if (S <= 0) return "Đã hết hạn";
  let T = Math.floor(S / 60000),
    U = Math.floor(T / 60);
  return U >= 24
    ? "Còn " + Math.floor(U / 24) + " ngày " + (U % 24) + " giờ"
    : "Còn " + U + " giờ " + (T % 60) + " phút";
}
function ot(M) {
  return M > 0 ? c.RED : c.GREEN;
}
function pe(M, N = Date.now()) {
  return [
    { text: M.name, color: c.GREEN },
    { text: tt(M.end, N), color: ot(M.end) },
  ];
}
function bt(M) {
  let N = (S) => {
    let T = M && S ? M.list.find((U) => U.id === S) : null;
    return T ? T.name : "Hình thật";
  };
  return { ride: N(M && M.ride), fight: N(M && M.fight) };
}
function Ut(M) {
  return [
    "Tấn công +" + M.atk + ", Phòng thủ +" + M.def,
    "Né tránh +" + M.dodge + ", Bạo kích +" + M.crit,
  ];
}
var Z = class extends m {
  constructor(M, N) {
    (super(M, {
      className: "zq-aohoa-win",
      title: "Ảo hoá thú",
      skin: "panel",
      onClose: () => this.stop(),
    }),
      (this.deps = N),
      (this.state = null),
      (this.anims = []),
      (this.frameTimer = 0),
      (this.tickTimer = 0));
    let S = o("div", "zq-aohoa");
    ((this.box = S),
      (this.sum = l("zq-aohoa-sum", 4, 2)),
      (this.hint = l("zq-blue20", 4, 20, "Cưỡi thú hoặc cho thú xuất chiến rồi chọn ảo hoá.")),
      (this.list = i(o("div", "zq-aohoa-list"), 0, Y, 362, Q)),
      (this.listBody = o("div", "zq-aohoa-body")),
      this.list.appendChild(this.listBody),
      (this.empty = l("zq-white zq-aohoa-empty hidden", 10, 60, At, 340)),
      S.append(this.sum, this.hint, this.list, this.empty),
      (this.scroll = new s({
        parent: S,
        viewport: this.list,
        content: this.listBody,
        x: 364,
        y: Y,
        height: Q,
      })),
      this.body.appendChild(S));
  }
  ["setState"](M) {
    ((this.state = M), this.visible && this.render(!0));
  }
  ["open"]() {
    let M = this.visible;
    (super.open(),
      M || (this.render(!1), (this.tickTimer = setInterval(() => this.render(!0), gt))));
  }
  ["stop"]() {
    (clearInterval(this.frameTimer),
      clearInterval(this.tickTimer),
      (this.frameTimer = 0),
      (this.tickTimer = 0),
      this.deps.onClose && this.deps.onClose());
  }
  ["render"](M) {
    let N = this.state,
      S = N ? N.list : [];
    ((this.listBody.textContent = ""),
      (this.anims = []),
      this.empty.classList.toggle("hidden", S.length > 0));
    let T = bt(N);
    this.sum.textContent = "";
    for (let [a0, a1] of [
      ["Thú cưỡi: ", "zq-blue20"],
      [T.ride, "zq-orange"],
      ["  ·  Thú chiến: ", "zq-blue20"],
      [T.fight, "zq-orange"],
    ])
      this.sum.appendChild(o("span", a1, a0));
    let U = Date.now();
    (S.forEach((a2, a3) => this.listBody.appendChild(this.cell(a2, a3, N, U))),
      (this.listBody.style.height = S.length * O + "px"),
      this.scroll.update(S.length * O, M),
      clearInterval(this.frameTimer),
      (this.frameTimer = S.length ? setInterval(() => this.step(), It) : 0));
  }
  ["cell"](M, a0, a1, a2) {
    let a3 = i(o("div", "zq-aohoa-cell"), 0, a0 * O, 362, O);
    a3.dataset.id = String(M.id);
    let a4 = i(o("div", "zq-aohoa-frame"), 4, 4, 124, 84),
      a5 = o("div", "zq-aohoa-pic");
    a4.appendChild(a5);
    let a6 = { node: a5, frames: null, k: 0 };
    (this.anims.push(a6),
      g(M.avatar).then((ai) => {
        ((a6.frames = ai), A(a5, ai ? ai[0] : null, J));
      }));
    let a7 = l("zq-aohoa-name", 134, 4, "", 224);
    ((a7.textContent = M.name), (a7.style.color = e[M.quality] || c.WHITE));
    let [a8, a9] = Ut(M),
      aa = l("zq-green zq-aohoa-stats", 134, 20, "", 224);
    aa.textContent = a8 + "\x0a" + a9;
    let ab = l("zq-aohoa-left", 134, 50, "", 106);
    ((ab.textContent = tt(M.end, a2)), (ab.style.color = ot(M.end)));
    let ac = a1.ride === M.id,
      ad = a1.fight === M.id,
      ae = l("zq-yellow zq-aohoa-mark", 244, 50, "", 116);
    ae.textContent = ac ? "Đang khoác: thú cưỡi" : ad ? "Đang khoác: thú chiến" : "";
    let af = this.deps.send,
      ag = p("it-btn zq-abs zq-aohoa-btn", ac ? "Bỏ ảo hoá" : "Ảo hoá cho thú cưỡi", "", () =>
        af(ac ? V : W, M.id),
      ),
      ah = p("it-btn zq-abs zq-aohoa-btn", ad ? "Bỏ ảo hoá" : "Ảo hoá cho thú chiến", "", () =>
        af(ad ? X : K, M.id),
      );
    return (
      (ag.dataset.op = ac ? "off-ride" : "ride"),
      (ah.dataset.op = ad ? "off-fight" : "fight"),
      this.deps.tip.attach(
        ag,
        () =>
          "<font color='" +
          c.WHITE +
          "\x27>" +
          (ac
            ? "Trả thú cưỡi về hình thật"
            : "Thú đang cưỡi mang hình này, cộng chỉ số khi đang cưỡi") +
          "</font>",
      ),
      this.deps.tip.attach(
        ah,
        () =>
          "<font color='" +
          c.WHITE +
          "\x27>" +
          (ad
            ? "Trả thú chiến về hình thật"
            : "Thú đang xuất chiến mang hình này, cộng chỉ số khi đang xuất chiến") +
          "</font>",
      ),
      a3.append(a4, a7, aa, ab, ae, i(ag, 134, 68), i(ah, 244, 68)),
      a3
    );
  }
  ["step"]() {
    for (let M of this.anims)
      M.frames &&
        M.frames.length > 1 &&
        ((M.k = (M.k + 1) % M.frames.length), A(M.node, M.frames[M.k], J));
  }
};
export {
  Rt as a,
  kt as b,
  Dt as c,
  Pt as d,
  Lt as e,
  vt as f,
  wt as g,
  Ht as h,
  Gt as i,
  Bt as j,
  Ft as k,
  qt as l,
  zt as m,
  $t as n,
  Wt as o,
  Kt as p,
  Vt as q,
  Xt as r,
  jt as s,
  Qt as t,
  Yt as u,
  Jt as v,
  Zt as w,
  to as x,
  oo as y,
  eo as z,
  no as A,
  so as B,
  io as C,
  G as D,
  F as E,
  ao as F,
  co as G,
  ro as H,
  lo as I,
  et as J,
  nt as K,
  st as L,
  it as M,
  at as N,
  ct as O,
  rt as P,
  lt as Q,
  po as R,
  uo as S,
  ho as T,
  fo as U,
  _o as V,
  pt as W,
  xo as X,
  ut as Y,
  mo as Z,
  To as _,
  No as $,
  Oo as aa,
  So as ba,
  Eo as ca,
  Mo as da,
  Co as ea,
  Io as fa,
  go as ga,
  Ao as ha,
  bo as ia,
  ht as ja,
  dt as ka,
  ft as la,
  _t as ma,
  xt as na,
  mt as oa,
  Tt as pa,
  Uo as qa,
  yo as ra,
  Ro as sa,
  ko as ta,
  Do as ua,
  Po as va,
  Lo as wa,
  I as xa,
  vo as ya,
  wo as za,
  Ho as Aa,
  Go as Ba,
  Bo as Ca,
  Fo as Da,
  B as Ea,
  Et as Fa,
  qo as Ga,
  zo as Ha,
  $o as Ia,
  Wo as Ja,
  W as Ka,
  K as La,
  V as Ma,
  X as Na,
  Ko as Oa,
  Vo as Pa,
  Xo as Qa,
  jo as Ra,
  Qo as Sa,
  Yo as Ta,
  Jo as Ua,
  ne as Va,
  g as Wa,
  A as Xa,
  At as Ya,
  tt as Za,
  ot as _a,
  pe as $a,
  bt as ab,
  Z as bb,
};
