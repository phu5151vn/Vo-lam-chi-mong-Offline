import {
  A as d,
  B as e,
  C as f,
  D as g,
  E as h,
  F as i,
  G as j,
  H as k,
  I as l,
  J as m,
  K as n,
  L as o,
  N as p,
  O as q,
  P as r,
  Q as s,
  a as u,
  b as v,
  c as w,
  d as x,
  e as y,
  f as z,
  g as A,
  h as B,
  i as C,
  j as D,
  k as E,
  l as F,
  m as G,
  n as H,
  o as I,
  p as J,
  q as K,
  r as L,
  s as M,
  t as O,
  u as Q,
  v as R,
  w as S,
  x as T,
  y as U,
  z as V,
} from "./chunk-D5GGIKYQ.js";
import {
  b as W,
  c as X,
  d as Y,
  e as Z,
  f as a0,
  g as a1,
  h as a2,
  i as a3,
  j as a4,
  k as a5,
  l as a6,
  m as a7,
  n as a8,
  p as a9,
} from "./chunk-ELALRHQF.js";
import { a as ab, b as ad, c as ae, d as af } from "./chunk-JCWZ3BKM.js";
import { c as ag, d as aj, h as ak } from "./chunk-FFIQRTQH.js";
import { d as am } from "./chunk-IBJSLRJ3.js";
import { a as aq } from "./chunk-HVJ2L7BF.js";
import { a as ar, b as as, d as at } from "./chunk-TZDWASHL.js";
import { c as av } from "./chunk-L5SNZHSO.js";
import { g as aw, h as ax, i as ay } from "./chunk-4R5XLBLK.js";
import { j as az, k as aA, m as aB } from "./chunk-KSZHFDRR.js";
import { a as aC } from "./chunk-6KYLOUH7.js";
import { a as aD, c as aE, d as aF } from "./chunk-6XJ2E2W6.js";
import { e as aG } from "./chunk-PI46AC43.js";
import { d as aH } from "./chunk-77CHULEZ.js";
import {
  A as aI,
  B as aJ,
  C as aK,
  D as aL,
  E as aM,
  F as aN,
  G as aO,
  H as aP,
  a as aQ,
  b as aR,
  c as aS,
  q as aT,
  r as aU,
  t as aV,
  u as aW,
  v as aX,
  w as aY,
} from "./chunk-NOBUJN2N.js";
import { a as aZ, b as b0, c as b1, k as b2 } from "./chunk-YHLXW6RY.js";
import { a as b3 } from "./chunk-LJXN6APE.js";
import { j as b4, k as b5 } from "./chunk-CHBC6OTK.js";
import { a as b6, c as b7, e as b8 } from "./chunk-7B2T4ORR.js";
import { b as b9 } from "./chunk-26ITAE6M.js";
import { h as bb } from "./chunk-6SHQUPYJ.js";
import { a as bd } from "./chunk-22EERFU2.js";
import { A as be, F as bf, d as bg, x as bj } from "./chunk-DUIZS5LM.js";
import { a as bk } from "./chunk-MHXCYSWN.js";
var Ku = "[Bang hội]",
  Ru = Object.freeze([
    {
      mode: 0,
      key: "peace",
      tone: "yellow",
      tipTone: "white",
      line: "[Hòa bình] Bạn không thể PK với bất kỳ ai.",
      tip: ["Loại hiện tại: Hoà Bình", "Không gây sát thương cho bất cứ ai"],
    },
    {
      mode: 1,
      key: "team",
      tone: "blue",
      tipTone: "blue",
      line: "[Tổ đội] Bạn không thể PK với người cùng nhóm.",
      tip: ["Loại hiện tại: Tổ đội", "Không gây sát thương cho thành viên nhóm"],
    },
    {
      mode: 2,
      key: "party",
      tone: "green",
      tipTone: "green",
      line: "[Bang hội] Bạn không thể PK với người cùng bang.",
      tip: ["Loại hiện tại: Bang", "Không gây sát thương cho thành viên bang"],
    },
    {
      mode: 3,
      key: "all",
      tone: "red",
      tipTone: "red",
      line: "[Toàn thể] Bạn có thể PK với tất cả người chơi khác.",
      tip: ["Loại hiện tại: Chung", "Gây sát thương với bất kỳ ai"],
    },
  ]),
  Du = "Nhấp đổi PK",
  Bu = "[Hướng dẫn PK]",
  Xu = Object.freeze([
    {
      tone: "red",
      lines: [
        " Sau khi chọn dạng PK，chuột trái vào mục tiêu để PK",
        " Đưa chiêu thức vào thanh kỹ năng，nhấn SHIFT+1-9 để PK ",
      ],
    },
    {
      tone: "green",
      lines: [
        " SHIFT+chuột trái để nhảy, khi nhảy có thể giúp né đòn ",
        "Sẽ không làm gián đoạn khoá mục tiêu của bạn",
      ],
    },
    {
      tone: "yellow",
      lines: [
        "Đơn giản chỉ cần，không ngừng giữ SHIFT+kĩ năng phát ra công kích，sau khi nhìn thấy quả khí công đối phương",
        "，chú ý nhảy để né tránh, có thể hoàn thành một PK đẹp",
      ],
    },
  ]);
function Xo(bm, bn) {
  return bm.team.has(bn.id);
}
function Uo(bm, bn) {
  return bm.guildTag !== "" && bm.guildTags !== void 0 && bm.guildTags.get(bn.id) === bm.guildTag;
}
function Uu(bm, bn) {
  if (!bn || bn.kind !== aW || bn.isSelf || bn.dead) return !1;
  switch (bm.mode) {
    case 1:
      return !Xo(bm, bn);
    case 2:
      return !Uo(bm, bn);
    case 3:
      return !0;
    default:
      return !1;
  }
}
var br = 80005,
  Ar = 80002,
  Sr = 80003;
function Fu(bm, bn) {
  return bm ? bm.some((bp) => bp.id === br || (bn && (bp.id === Ar || bp.id === Sr))) : !1;
}
var Gu = "Chưa gia nhập bang, không thể tấn công cờ bang",
  Wu = "Bản đồ này cấm PK";
function ju(bm, bn) {
  return !!bm && bm.permitPvp === !1 && !bn;
}
function Yu(bm, bn, bp) {
  return bp ? ay : Xo(bm, bn) ? aw : Uo(bm, bn) ? ax : null;
}
function qu(bm, bn) {
  let bp = [
    "Khi bạn bị người khác đánh bại, độ thù hận với người này sẽ +1",
    "Khi bạn đánh bại người khác, thù hận với người chơi này sẽ -1",
  ];
  return (
    bn < 0
      ? bp.push("Hiện tại đã đánh bại " + bm + "\x20" + -bn + " lần")
      : bn > 0 && bp.push("Bạn bị " + bm + " đánh bại " + bn + " lần"),
    bp.join("\x0a")
  );
}
var Er = new Set([6, 200, 10061]),
  ke = null,
  sn = null,
  me = 0,
  _r = 0,
  Fo = -1000000000,
  si = 0,
  Mr = 500;
function Go(bm) {
  ((ke = new Uint8Array(64)), (sn = new Uint8Array(64)));
  for (let bn = 0; bn < 64; bn++) {
    let bp = bn < bm.length ? bm[bn] : 0;
    ((ke[bn] = bp ^ 54), (sn[bn] = bp ^ 92));
  }
  me = 0;
}
function zu() {
  ((ke = sn = null), (me = 0));
}
function Zu() {
  return ke !== null;
}
var Wo = !1;
function Ju(bm) {
  Wo = bm;
}
function jo() {
  return typeof performance < "u" ? performance.now() : Date.now();
}
function wr() {
  if (_r > 0 || Wo) return 3;
  let bm = typeof window < "u" ? window.event : void 0;
  return bm && typeof bm.isTrusted == "boolean"
    ? bm.isTrusted
      ? 1
      : 2
    : si > 0 && jo() - Fo <= Mr
      ? ((si = 0), 1)
      : 2;
}
function Pr(bm) {
  let bn = new Uint8Array(64 + bm.length);
  (bn.set(ke, 0), bn.set(bm, 64));
  let bp = bk(bn),
    bq = new Uint8Array(64 + bp.length);
  (bq.set(sn, 0), bq.set(bp, 64));
  let bs = bk(bq);
  return ((bs[0] << 24) | (bs[1] << 16) | (bs[2] << 8) | bs[3]) >>> 0;
}
function Qu(bm, bn, bp) {
  if (ke === null || !Er.has(bn)) return;
  me = (me + 1) >>> 0;
  let bq = wr(),
    bs = new Uint8Array(8 + bp.length + 1),
    bt = new DataView(bs.buffer);
  (bt.setInt32(0, bn),
    bt.setUint32(4, me),
    bs.set(bp, 8),
    (bs[8 + bp.length] = bq),
    bm.u32(me).u32(Pr(bs)).u8(bq));
}
if (typeof window < "u" && window.addEventListener) {
  let a = (bm) => {
    bm.isTrusted && !bm.repeat && ((Fo = jo()), (si = 1));
  };
  for (let t of ["keydown", "pointerdown", "mousedown", "touchstart", "click"])
    window.addEventListener(t, a, { capture: !0, passive: !0 });
}
function Yo(bm, bn = 120) {
  let bp = 0,
    bq = null;
  return {
    them(bs) {
      ((bp += bs),
        bq === null &&
          (bq = setTimeout(() => {
            let bt = bp;
            ((bp = 0), (bq = null), bm(bt));
          }, bn)));
    },
    xoa() {
      (clearTimeout(bq), (bp = 0), (bq = null));
    },
  };
}
var qo = 1,
  Vo = 2;
function oi(bm) {
  let bn = 0;
  for (let bp = bm.length - 1; bp >= 0; bp--)
    if (bm[bp].kind === aT) {
      let bq = bm[bp].avatar;
      (Number.isInteger(bq) && (bn = bq & (qo | Vo)), bm.splice(bp, 1));
    }
  return bn;
}
function ih(bm) {
  return ((bm && typeof bm.langba == "number" ? bm.langba : 0) & (bm.onMount ? Vo : qo)) !== 0;
}
function ai(bm) {
  let bn = 0;
  for (let bp = bm.length - 1; bp >= 0; bp--)
    if (bm[bp].kind === aU) {
      let bq = bm[bp].avatar;
      (Number.isInteger(bq) && bq > 0 && (bn = bq), bm.splice(bp, 1));
    }
  return bn;
}
function ah(bm, bn, bp, bq) {
  bm.sex = bp;
  let bs = "mid" + bn,
    bt = bm.body;
  (bt && bt.file === bs) || ((bm.body = bq.acquire("clothes", bs, 20)), bt && bq.release(bt));
}
function ri(bm) {
  let bn = !1;
  for (let bp = bm.length - 1; bp >= 0; bp--)
    bm[bp].kind === aV && ((bn = bm[bp].avatar === 1), bm.splice(bp, 1));
  return bn;
}
var li = 120;
function ci(bm, bn, bp, bq, bs = !1) {
  let bt = bq - bp,
    bv = bs ? -1 : 1;
  bm.i16(bn[bp * 2])
    .i16(bn[bp * 2 + 1])
    .u8(bt);
  let bw = 0;
  for (let bx = 0; bx < bt; bx++) {
    let by = (bp + bx) * 2,
      bz = ae(bv * (bn[by + 2] - bn[by]), bv * (bn[by + 3] - bn[by + 1]));
    if (bz < 0) throw new Error("đường đi có bước không kề nhau tại ô thứ " + (bp + bx));
    (bx & 1) === 0 ? (bw = bz << 4) : bm.u8(bw | bz);
  }
  (bt & 1) === 1 && bm.u8(bw);
}
function ui(bm) {
  let bn = bm.i16(),
    bp = bm.i16(),
    bq = bm.u8(),
    bs = new Int16Array((bq + 1) * 2);
  ((bs[0] = bn), (bs[1] = bp));
  for (let bt = 0; bt < bq; bt += 2) {
    let bv = bm.u8();
    for (let bw = 0; bw < 2 && bt + bw < bq; bw++) {
      let bx = bw === 0 ? (bv >> 4) & 15 : bv & 15;
      if (bx > 7) return null;
      ((bn += ab[bx]),
        (bp += ad[bx]),
        (bs[(bt + bw + 1) * 2] = bn),
        (bs[(bt + bw + 1) * 2 + 1] = bp));
    }
  }
  return bm.bad ? null : bs;
}
var vr = 0,
  fi = 1,
  Cr = 2,
  an = 3,
  Lr = 2001,
  Ir = 2099,
  Or = 57001,
  Nr = 57099,
  Hr = 55000,
  Kr = 55099;
function Ne(bm) {
  return bm >= Lr && bm <= Ir ? fi : bm >= Or && bm <= Nr ? Cr : bm >= Hr && bm <= Kr ? an : vr;
}
var Rr = "Né",
  Dr = "Mất",
  Br = "Nhảy",
  Xr = "Tránh ám khí",
  hi = "Bạo",
  Ur = "Chí mạng ",
  Fr = "Ám khí",
  on = "Sát thương thuần",
  $o = { kind: "", text: "" };
function zo(bm, bn) {
  let bp = $o;
  return ((bp.kind = bm ? "hurt" : "hit"), (bp.text = "-" + aD(bn)), bp);
}
function Zo(bm, bn, bp, bq, bs) {
  let bt = $o;
  if (((bp = aD(bp)), bq & aJ))
    return (
      bq & aN
        ? ((bt.kind = "anqiMiss"), (bt.text = ""))
        : bq & aL
          ? ((bt.kind = "miss"), (bt.text = Br))
          : Ne(bs) === fi
            ? ((bt.kind = "anqiMiss"), (bt.text = Xr))
            : bn
              ? ((bt.kind = "miss"), (bt.text = Rr))
              : ((bt.kind = "lose"), (bt.text = Dr)),
      bt
    );
  let bv = (bq & aI) !== 0,
    bw = !bv && (bq & aM) !== 0;
  return Ne(bs) === an
    ? (bv
        ? ((bt.kind = "crit"), (bt.text = hi + "\x20-" + bp))
        : bw
          ? ((bt.kind = "pure"), (bt.text = on + "\x20-" + bp))
          : ((bt.kind = "hitMount"), (bt.text = "-" + bp)),
      bt)
    : (bm
        ? bv
          ? ((bt.kind = "crit"), (bt.text = hi + "\x20-" + bp))
          : Ne(bs) === fi
            ? ((bt.kind = "anqi"), (bt.text = Fr + "\x20-" + bp))
            : bw
              ? ((bt.kind = "pure"), (bt.text = on + "\x20-" + bp))
              : ((bt.kind = "hit"), (bt.text = "-" + bp))
        : bn
          ? bv
            ? ((bt.kind = "zhiming"), (bt.text = Ur + "\x20-" + bp))
            : bw
              ? ((bt.kind = "pure"), (bt.text = on + "\x20-" + bp))
              : ((bt.kind = "hurt"), (bt.text = "-" + bp))
          : bv
            ? ((bt.kind = "crit"), (bt.text = hi + "\x20-" + bp))
            : bw
              ? ((bt.kind = "pure"), (bt.text = on + "\x20-" + bp))
              : ((bt.kind = "hit"), (bt.text = "-" + bp)),
      bt);
}
function Rt(bm, bn) {
  let bp = Math.floor(bn);
  return bp > 0 ? bm + "\x20+" + bp : bm === "" ? String(bp) : bm + "\x20" + bp;
}
var Gr = [{ id: 990334, tu: 20252, den: 20262 }],
  Wr = [990332, 990333, 990334, 990335],
  pi = null;
function gh(bm) {
  pi = bm;
  let bn = typeof document < "u" ? document.documentElement : null;
  if (bn && bn.classList) {
    for (let bp of Wr) bn.classList.toggle("tn-dong-" + bp, !(bm && bm.get(bp) === !0));
  }
}
function Jo(bm) {
  for (let bn of Gr) if (bm >= bn.tu && bm <= bn.den && !(pi && pi.get(bn.id) === !0)) return !0;
  return !1;
}
var jr = 2,
  Yr = 1,
  Qo = 1500;
function ta(bm, bn, bp, bq) {
  return Math.max(Math.abs(bm - bp), Math.abs(bn - bq));
}
function ea(bm, bn, bp, bq = jr) {
  if (!bm) return null;
  let bs = null,
    bt = bq + 1;
  for (let bv of bm) {
    if (bv.closed || Jo(bv.target)) continue;
    let bw = ta(bn, bp, bv.x, bv.y);
    bw < bt && ((bs = bv), (bt = bw));
  }
  return bs;
}
function na(bm, bn, bp, bq, bs) {
  if (ta(bn, bp, bm.x, bm.y) <= Yr) return !0;
  let bt = bm.x - bn,
    bv = bm.y - bp,
    bw = Math.hypot(bq, bs),
    bx = Math.hypot(bt, bv);
  return bw > 0 && bx > 0 && (bq * bt + bs * bv) / (bw * bx) >= 0.75;
}
function ia(bm, bn, bp, bq, bs) {
  let bt = Math.hypot(bq, bs),
    bv = Math.hypot(bm.ux, bm.uy);
  return bt === 0
    ? !1
    : (bv > 0 ? (bq * bm.ux + bs * bm.uy) / (bt * bv) : -1) < Math.SQRT1_2 &&
        (bm.t.x - bn) * bq + (bm.t.y - bp) * bs < 0;
}
var qr = 120000,
  Vr = 6,
  $r = 400,
  zr = 3000,
  sa = 0,
  ln = new Map(),
  cn = new Map(),
  un = new Map();
function bh(bm) {
  for (let bn of Array.isArray(bm) ? bm : [])
    bn &&
      Number.isFinite(Number(bn.id)) &&
      typeof bn.pathName == "string" &&
      bn.pathName !== "" &&
      ln.set(Number(bn.id), bn.pathName);
}
function hn(bm, bn) {
  let bp = bm.get(bn);
  return bp && Date.now() - bp.t < qr ? bp : (bm.delete(bn), null);
}
function oa(bm, bn, bp) {
  let bq = { p: bp, t: Date.now() };
  (bm.set(bn, bq), bm.size > 32 && bm.delete(bm.keys().next().value));
  let bs = () => {
    bm.get(bn) === bq && bm.delete(bn);
  };
  return (
    bp.then((bt) => {
      bt.ok || bs();
    }, bs),
    bq
  );
}
function rn(bm, bn) {
  return aC("/data/scene/" + bm + ".json", {
    as: "json",
    retry: !0,
    what: "cấu hình cảnh " + bm,
    priority: bn ? "low" : "high",
    quiet: bn,
  });
}
function Zr(bm, bn) {
  return aC("/data/map/" + bm + ".vmap", {
    as: "arrayBuffer",
    retry: !0,
    what: "lưới bản đồ " + bm,
    priority: bn ? "low" : "high",
    quiet: bn,
  });
}
function di(bm, bn) {
  !bm || hn(un, bm) || oa(un, bm, Zr(bm, bn));
}
function aa(bm) {
  di(ln.get(bm), !1);
  let bn = hn(cn, bm);
  return bn
    ? (cn.delete(bm),
      bn.p.then(
        (bp) => (bp.ok ? bp : rn(bm, !1)),
        () => rn(bm, !1),
      ))
    : rn(bm, !1);
}
function Ah(bm) {
  let bn = hn(un, bm);
  return bn
    ? (un.delete(bm),
      bn.p.then(
        (bp) => (bp.ok ? bp : null),
        () => null,
      ))
    : Promise.resolve(null);
}
async function Jr(bm) {
  let bn = hn(cn, bm);
  (bn || (bn = oa(cn, bm, rn(bm, !0))), di(ln.get(bm), !0));
  try {
    let bp = await bn.p;
    bp.ok && bp.data && !ln.has(bm) && di(bp.data.pathName, !0);
  } catch {}
}
function ra(bm, bn) {
  let bp = ++sa;
  if (!bm || bn > 0 || !Array.isArray(bm.trans) || typeof setTimeout != "function") return;
  let bq = [];
  for (let bs of bm.trans)
    bs && bs.target !== bm.id && !bq.includes(bs.target) && bq.length < Vr && bq.push(bs.target);
  bq.length !== 0 &&
    setTimeout(async () => {
      try {
        for (let bt of bq) {
          if (bp !== sa) return;
          let bv = typeof navigator < "u" ? navigator.connection : null;
          if (
            (bv && bv.saveData) ||
            (typeof document < "u" && document.visibilityState === "hidden")
          )
            return;
          (await Jr(bt), await new Promise((bw) => setTimeout(bw, $r)));
        }
      } catch (bw) {
        b6.debug("net", "tải trước cảnh kế bên: " + (bw && bw.message ? bw.message : bw));
      }
    }, zr);
}
var Qr = new TextEncoder(),
  tl = new TextDecoder("utf-8"),
  la = class {
    constructor(bm = 1024) {
      ((this.buf = new Uint8Array(bm)),
        (this.view = new DataView(this.buf.buffer)),
        (this.len = 0));
    }
    ["reset"]() {
      this.len = 0;
    }
    ["ensure"](bm) {
      if (this.len + bm <= this.buf.length) return;
      let bn = new Uint8Array(Math.max(this.buf.length * 2, this.len + bm));
      (bn.set(this.buf.subarray(0, this.len)),
        (this.buf = bn),
        (this.view = new DataView(bn.buffer)));
    }
    ["u8"](bm) {
      return (this.ensure(1), (this.buf[this.len++] = bm & 255), this);
    }
    ["u16"](bm) {
      return (this.ensure(2), this.view.setUint16(this.len, bm & 65535), (this.len += 2), this);
    }
    ["i16"](bm) {
      return (this.ensure(2), this.view.setInt16(this.len, bm), (this.len += 2), this);
    }
    ["u32"](bm) {
      return (this.ensure(4), this.view.setUint32(this.len, bm >>> 0), (this.len += 4), this);
    }
    ["i32"](bm) {
      return (this.ensure(4), this.view.setInt32(this.len, bm), (this.len += 4), this);
    }
    ["f64"](bm) {
      return (this.ensure(8), this.view.setFloat64(this.len, bm), (this.len += 8), this);
    }
    ["str"](bm) {
      let bn = Qr.encode(String(bm)),
        bp = Math.min(bn.length, 65535);
      return (
        this.u16(bp),
        this.ensure(bp),
        this.buf.set(bn.subarray(0, bp), this.len),
        (this.len += bp),
        this
      );
    }
    ["begin"](bm) {
      let bn = this.len;
      return (this.u16(0).i32(bm), bn);
    }
    ["end"](bm) {
      let bn = this.len - bm;
      if (bn > 65535) throw ((this.len = bm), new Error("gói tin quá lớn (" + bn + " byte)"));
      this.view.setUint16(bm, bn);
    }
    ["bytes"]() {
      return this.buf.slice(0, this.len);
    }
  },
  fn = class {
    constructor(bm, bn = 0, bp = bm.byteLength) {
      ((this.view = bm), (this.p = bn), (this.end = bp), (this.bad = !1));
    }
    ["reset"](bm, bn, bp) {
      return ((this.view = bm), (this.p = bn), (this.end = bp), (this.bad = !1), this);
    }
    get ["left"]() {
      return this.end - this.p;
    }
    ["take"](bm) {
      if (this.p + bm > this.end) return ((this.bad = !0), (this.p = this.end), -1);
      let bn = this.p;
      return ((this.p += bm), bn);
    }
    ["u8"]() {
      let bm = this.take(1);
      return bm < 0 ? 0 : this.view.getUint8(bm);
    }
    ["u16"]() {
      let bm = this.take(2);
      return bm < 0 ? 0 : this.view.getUint16(bm);
    }
    ["i16"]() {
      let bm = this.take(2);
      return bm < 0 ? 0 : this.view.getInt16(bm);
    }
    ["u32"]() {
      let bm = this.take(4);
      return bm < 0 ? 0 : this.view.getUint32(bm);
    }
    ["i32"]() {
      let bm = this.take(4);
      return bm < 0 ? 0 : this.view.getInt32(bm);
    }
    ["f64"]() {
      let bm = this.take(8);
      return bm < 0 ? 0 : this.view.getFloat64(bm);
    }
    ["i64"]() {
      let bm = this.take(8);
      return bm < 0 ? 0 : this.view.getInt32(bm) * 4294967296 + this.view.getUint32(bm + 4);
    }
    ["str"]() {
      let bm = this.u16(),
        bn = this.take(bm);
      return bn < 0
        ? ""
        : tl.decode(new Uint8Array(this.view.buffer, this.view.byteOffset + bn, bm));
    }
  },
  nl = 5,
  il = 16,
  gi = 3,
  sl = 720,
  ol = 500,
  pn = 75,
  al = 25,
  rl = "Mục tiêu đã tử vong!",
  ll = "Bị định thân hoặc nhân vật tử vong không thể di chuyển",
  cl = "Trạng thái di chuyển mất phương hướng",
  ul = 1000,
  ca = "Đang khinh công không thể di chuyển hoặc sử dụng kỹ năng.",
  He = 0,
  ua = 1,
  ha = 2,
  hl = 10,
  fl = 400,
  fa = 3,
  pl = 250,
  dn = 15,
  pa = 25,
  dl = 4,
  gl = 500,
  ml = 1500,
  kl = 5000,
  yl = 200,
  da = 3,
  xl = 50,
  Tl = 500,
  bl = 0.2,
  Al = 30,
  mi = 0.25,
  Sl = 0.2,
  El = "Exp",
  _l = "Chân Khí",
  Ml = "Công",
  wl = "Phòng",
  Pl = "SL",
  vl = "NL",
  Cl = "TL";
function ga(bm) {
  return new Promise((bn) => setTimeout(bn, bm));
}
function ye(bm, bn, bp, bq) {
  return Math.max(Math.abs(bm - bp), Math.abs(bn - bq));
}
function ma(bm) {
  let bn = [];
  for (let bp = bm.u8(); bp > 0 && !bm.bad; bp--) bn.push({ kind: bm.u8(), avatar: bm.i32() });
  return bn;
}
var ka = class {
    constructor(bm, bn, bp) {
      ((this.socket = bm),
        (this.scene = bn),
        (this.avatars = bp),
        (this.nowMs = 0),
        (this.self = null),
        (this.attr = null),
        (this.sceneId = 0),
        (this.loading = !1),
        (this.loadSeq = 0),
        (this.watchHold = null),
        (this.route = null),
        (this.routeSent = 0),
        (this.keyDx = 0),
        (this.keyDy = 0),
        (this.keyWalking = !1),
        (this.tayDi = 0),
        (this.moveChecks = []),
        (this.movePassed = !1),
        (this.steerOn = !1),
        (this.steerX = 0),
        (this.steerY = 0),
        (this.steerUx = 0),
        (this.steerUy = 0),
        (this.steerAt = 0),
        (this.steerPlan = new a6()),
        (this.glide = new a7()),
        (this.stickHeld = !1),
        (this.quietJumpBusy = !1),
        (this.steerStopAt = 0),
        (this.steerWait = !1),
        (this.portalNear = null),
        (this.portalNearD = 0),
        (this.portalPull = null),
        (this.autoAttack = !1),
        (this.pursueId = 0),
        (this.shownTarget = 0),
        (this.blind = !1),
        (this.nextAttackAt = 0),
        (this.shiftDown = !1),
        (this.ctrlDown = !1),
        (this.tabList = []),
        (this.tabClick = !1),
        (this.autoHitAt = 0),
        (this.autoHitId = 0),
        (this.arrive = He),
        (this.arriveNpc = 0),
        (this.chaseWalk = !1),
        (this.hitSkill = null),
        (this.tapTarget = null),
        (this.tabSkipPlayer = null),
        (this.trochien = null),
        (this.nextRepathAt = 0),
        (this.lastTileX = -1),
        (this.lastTileY = -1),
        (this.corrections = 0),
        (this.onNpcClick = null),
        (this.canHitPlayer = null),
        (this.pkBlockReason = null),
        (this.pkBlockPrelude = null),
        (this.noAutoPick = null),
        (this.pkExempt = null),
        (this.pkOnly = null),
        (this.targetHolds = []),
        (this.targetFarSince = 0),
        (this.targetEngagedAt = -1000000000),
        (this.nextFarCheckAt = 0),
        (this.reviveUi = !1),
        (this.controlled = !1),
        (this.inDrink = !1),
        (this.drunkNoticeAt = -1000000000),
        (this.drunkAsked = null),
        (this.routeDrunk = !1),
        (this.sceneShows = []),
        (this.settings = null),
        (this.tipMp = -1),
        (this.tipMpMax = -1),
        (this.tipPp = -1),
        (this.tipPpMax = -1),
        (this.tipZhenqi = -1),
        (this.gopKn = Yo((bs) => {
          let bt = this.scene.main;
          bt && this.tip(bt, Rt(El, bs), "exp", this.nowMs);
        })),
        this.bindPackets(),
        this.bindTips(),
        bd.on("ui:chat", ({ channel: bs, text: bt }) => this.sendChat(bs, bt)),
        bd.on("ui:goto", ({ tx: bs, ty: bt }) => this.moveTo(bs, bt)));
      let bq = (bs) => {
        let bt = this.scene.target,
          bv = this.self ? this.self.id : 0;
        bt !== null &&
          bv !== 0 &&
          bs &&
          ((bs.attackerId === bv && bs.targetId === bt.id) ||
            (bs.attackerId === bt.id && bs.targetId === bv)) &&
          (this.targetEngagedAt = this.nowMs);
      };
      (bd.on("combat:swing", bq),
        bd.on("combat:hit", bq),
        bd.on("debug:toggle", ({ key: bs, value: bt }) => {
          bs === "trace"
            ? (this.socket.trace = !!bt)
            : bs in this.scene.debug && (this.scene.debug[bs] = !!bt);
        }));
    }
    async ["start"](bm, bn, bp, bq = !1, bs = !bp) {
      (b7(bs ? bm : ""), await this.socket.connect(b1(b0(bp || bf(), await aZ()))));
      let bt = X(bb());
      (this.socket.send(aQ.Hello, (bv) =>
        bv
          .u16(3)
          .str(bm)
          .i32(bn)
          .u8(bt)
          .str(b9())
          .u8(bq ? 1 : 0),
      ),
        this.socket.flush());
    }
    ["bindPackets"]() {
      let bm = this.socket;
      (bm.on(aS.MacroKey, (bn) => {
        if (bn.left < 16) return;
        let bp = new Uint8Array(16);
        for (let bq = 0; bq < 16; bq++) bp[bq] = bn.u8();
        (Go(bp), bm.send(aQ.MacroKy, (bs) => bs.u8(1)));
      }),
        bm.on(aS.Welcome, (bn) => {
          ((this.self = {
            id: bn.u32(),
            name: bn.str(),
            sex: bn.u8(),
            body: bn.i32(),
            serverTime: bn.f64(),
          }),
            (this.self.gm = bn.left > 0 && bn.u8() === 1),
            am(this.self.gm),
            (b3.on = !1),
            b6.info("game", "vào game: " + this.self.name + " (id " + this.self.id + ")"),
            bd.emit("self:info", { id: this.self.id, name: this.self.name, sex: this.self.sex }));
        }),
        bm.on(aS.SelfAttr, (bn) => {
          let bp = {
              level: bn.u16(),
              exp: bn.f64(),
              expNeed: bn.f64(),
              hp: bn.i32(),
              maxHp: bn.i32(),
              atk: bn.i32(),
              def: bn.i32(),
              copper: bn.f64(),
            },
            bq = aE(bn, 4);
          bq && ([bp.hp, bp.maxHp, bp.atk, bp.def] = bq);
          let bs = this.attr;
          this.attr = bp;
          let bt = this.scene.main;
          (bt &&
            ((bt.level = bp.level),
            (bt.maxHp = bp.maxHp),
            (bt.hp = bp.hp),
            bs && this.attrTips(bt, bs, bp)),
            bd.emit("self:attr", bp));
        }),
        bm.on(aS.EnterScene, (bn) => {
          let bp = bn.i32(),
            bq = bn.i16(),
            bs = bn.i16(),
            bt = bn.u8();
          this.enterScene(bp, bq, bs, bt).catch((bv) => {
            (b6.error("game", "không vào được cảnh " + bp + ":", bv),
              b8(bv, { where: "enterScene", sceneId: bp }, null),
              bd.emit("scene:load-failed", {
                id: bp,
                message: bv && bv.message ? bv.message : String(bv),
              }),
              bd.emit("notice", {
                type: 1,
                text: "Không tải được bản đồ, hãy tải lại trang (F5)",
                gap: !0,
              }));
          });
        }),
        bm.on(aS.EntityEnter, (bn) => {
          if (this.watchHold !== null && this.loading) {
            this.watchHold.push(
              new Uint8Array(bn.view.buffer, bn.view.byteOffset + bn.p, bn.end - bn.p).slice(),
            );
            return;
          }
          for (let bp = bn.u16(); bp > 0 && !bn.bad; bp--) this.readEntity(bn);
        }),
        bm.on(aS.EntityLeave, (bn) => {
          for (let bp = bn.u16(); bp > 0 && !bn.bad; bp--) {
            let bq = bn.u32();
            (!this.self || bq !== this.self.id) && this.scene.remove(bq);
          }
          this.afterTargetChange();
        }),
        bm.on(aS.EntityWalk, (bn) => {
          let bp = bn.u32(),
            bq = bn.u16(),
            bs = ui(bn),
            bt = this.scene.chars.get(bp);
          !bt ||
            !bs ||
            (bt.walk(bs, bq, !0),
            bt.isSelf &&
              (b6.warn("game", "server sửa đường đi (" + (bs.length / 2 - 1) + " bước)"),
              this.corrections++,
              (this.routeDrunk = this.inDrink || this.drunkAsked !== null),
              (this.keyWalking =
                this.routeDrunk && (this.keyDx !== 0 || this.keyDy !== 0 || this.steerOn)),
              (this.drunkAsked = null),
              (this.route = bt.path === bs ? bs : null),
              (this.routeSent = bs.length / 2 - 1),
              bt.path === bs &&
                typeof this.scene.markClick == "function" &&
                this.scene.markClick(bs[bs.length - 2], bs[bs.length - 1], this.nowMs)));
        }),
        bm.on(aS.EntityStop, (bn) => {
          let bp = bn.u32(),
            bq = bn.i16(),
            bs = bn.i16(),
            bt = bn.u8(),
            bv = this.scene.chars.get(bp);
          if (bv) {
            if (bv.isSelf) {
              this.selfStop(bv, bq, bs, bt);
              return;
            }
            bv.stopAt(bq, bs, bt);
          }
        }),
        bm.on(aS.EntityPos, (bn) => {
          let bp = bn.u32(),
            bq = bn.i16(),
            bs = bn.i16(),
            bt = bn.u8(),
            bv = this.scene.chars.get(bp);
          bv &&
            (bv.isSelf &&
              (b6.warn("game", "server đặt lại vị trí về (" + bq + "," + bs + ")"),
              this.corrections++,
              (this.route = null),
              (this.keyWalking = !1)),
            bv.setTile(bq, bs),
            bt < 8 && (bv.dir = bt),
            bv.isSelf && (this.scene.snapCamera(), this.notePortalNear(bq, bs)));
        }),
        bm.on(aS.Chat, (bn) => {
          let bp = { channel: bn.u8(), id: bn.u32(), name: bn.str(), text: bn.str() };
          ((bp.gm = bn.left > 0 && bn.u8() === 1),
            (bp.tint = bn.left > 0 ? bn.u8() & 15 : 0),
            bp.channel === 1 &&
              bp.text.startsWith("[Trận] ") &&
              ((bp.text = bp.text.slice(7)), (bp.tran = !0)),
            bd.emit("chat", bp));
        }),
        bm.on(aS.Swing, (bn) => {
          let bp = bn.u32(),
            bq = bn.u32(),
            bs = bn.u16();
          if (bn.bad) return;
          let bt = this.scene.chars.get(bp),
            bv = this.scene.chars.get(bq) || null,
            bw = this.nowMs;
          (bd.emit("combat:swing", { attackerId: bp, targetId: bq, skill: 0, landAt: bw + bs }),
            bt &&
              !bt.dead &&
              (bv && bt.face(bv.tx, bv.ty), bt.jumping || bt.setStatus(ag, bw, !0)));
        }),
        bm.on(aS.MonsterSay, (bn) => {
          let bp = bn.u32(),
            bq = bn.u8();
          !bn.bad &&
            typeof this.scene.mobSay == "function" &&
            this.scene.mobSay(bp, bq, this.nowMs);
        }),
        bm.on(aS.Attack, (bn) => {
          let bp = bn.u32(),
            bq = bn.u32(),
            bs = bn.i32(),
            bt = bn.i32(),
            bv = bn.u8(),
            bw = bn.i32(),
            bx = aE(bn, 2);
          if ((bx && ([bt, bw] = bx), !bn.bad)) {
            if (bv & aO) {
              this.landDot(this.scene.chars.get(bq) || null, bt, bw, this.nowMs);
              return;
            }
            this.landHit(bp, bq, this.scene.chars.get(bq) || null, bt, bv, bw, bs, this.nowMs);
          }
        }),
        bm.on(aS.EntityHp, (bn) => {
          let bp = this.scene.chars.get(bn.u32()),
            bq = bn.i32(),
            bs = bn.i32(),
            bt = aE(bn, 2);
          (bt && ([bq, bs] = bt),
            bp &&
              ((bp.maxHp = bs),
              (bp.hp = bq),
              bp.isSelf && this.attr
                ? ((this.attr.hp = bp.hp), (this.attr.maxHp = bs), bd.emit("self:attr", this.attr))
                : this.scene.target === bp && this.emitTarget()));
        }),
        bm.on(aS.EntityDead, (bn) => {
          let bp = this.scene.chars.get(bn.u32()),
            bq = bn.u32(),
            bs = bn.left >= 4 ? { x: bn.i16(), y: bn.i16() } : null;
          !bp ||
            bp.dead ||
            (this.entityDied(bp, bq, this.nowMs),
            bs !== null && !bn.bad && this.layCorpse(bp, bs.x, bs.y, this.nowMs));
        }),
        bm.on(aS.EntityRevive, (bn) => {
          let bp = this.scene.chars.get(bn.u32()),
            bq = bn.i16(),
            bs = bn.i16(),
            bt = bn.i32(),
            bv = aE(bn, 1);
          (bv && (bt = bv[0]),
            bp &&
              (bp.revive(bq, bs, bt, this.nowMs),
              bp.isSelf &&
                ((this.route = null),
                this.scene.snapCamera(),
                this.attr && ((this.attr.hp = bt), bd.emit("self:attr", this.attr)),
                bd.emit("self:revive", { tx: bq, ty: bs }))));
        }),
        bm.on(aS.EntityLook, (bn) => {
          let bp = bn.u32(),
            bq = ma(bn),
            bs = this.scene.chars.get(bp);
          if (bs && !bn.bad) {
            let bt = aF(bq);
            (bt && ((bs.hp = bt.hp), (bs.maxHp = bt.maxHp)),
              (bs.device = W(bq)),
              (bs.realm = Y(bq)),
              (bs.langba = oi(bq)),
              (bs.cikeBody = ai(bq)),
              (bs.pkPeace = ri(bq)));
            let bv = aq(bq);
            ((bs.gm = bs.isSelf ? !!(this.self && this.self.gm) : bv),
              (bs.look = bq),
              bs.isSelf && this.self && ((this.self.look = bq), (this.self.cike = bs.cikeBody)),
              bd.emit("entity:look", { id: bp, look: bq, cike: bs.cikeBody }));
          }
        }),
        bm.on(aS.Notice, (bn) => {
          let bp = bn.u8(),
            bq = bn.str(),
            bs = bn.left > 0 ? bn.u8() : 0;
          bd.emit("notice", {
            type: bp,
            text: bq,
            gm: (bs & 1) !== 0,
            noi: (bs & 2) !== 0,
            uuTien: (bs & 4) !== 0,
            srv: !0,
          });
        }),
        bm.on(aS.GMQuiet, (bn) => {
          b3.on = bn.u8() !== 0;
        }),
        bm.on(aS.Kick, (bn) => {
          let bp = bn.str(),
            bq = bn.left > 0 && bn.u8() === 1;
          if ((b6.warn("game", "bị ngắt: " + bp + (bq ? " (tự vào lại)" : "")), av(bp, bq))) {
            bd.emit("relog:kick", { reason: bp });
            return;
          }
          bd.emit("kick", { reason: bp });
        }));
    }
    ["readEntity"](bm) {
      let bn = bm.u32(),
        bp = bm.u8(),
        bq = bm.str(),
        bs = bm.i32(),
        bt = bm.i32(),
        bv = bm.u8(),
        bw = bm.u16(),
        bx = bm.i16(),
        by = bm.i16(),
        bz = bm.u8(),
        bA = bm.i32(),
        bB = bm.i32(),
        bC = bm.u8() === 1,
        bD = ma(bm),
        bE = aF(bD);
      bE && ((bA = bE.hp), (bB = bE.maxHp));
      let bF = bm.u16(),
        bG = bF > 0 ? ui(bm) : null;
      if (bm.bad || (this.self && bn === this.self.id) || !this.scene.grid) return;
      let bH = new a9(bn, bp);
      ((bH.device = W(bD)),
        (bH.realm = Y(bD)),
        (bH.langba = oi(bD)),
        (bH.cikeBody = ai(bD)),
        (bH.pkPeace = ri(bD)),
        (bH.gm = aq(bD)),
        (bH.look = bD),
        (bH.name = bq),
        (bH.cfgId = bs),
        (bH.sex = bv),
        (bH.level = bw),
        (bH.hp = bA),
        (bH.maxHp = bB),
        bH.setTile(bx, by),
        (bH.dir = bz & 7),
        (bH.pixelHit = bp === aY && !!this.scene.pixelHitIds && this.scene.pixelHitIds.has(bs)),
        bp === aW
          ? (bH.sleepFile = "mid" + bt)
          : (bH.body = this.avatars.acquire("clothes", "mid" + bt, 10)),
        bC ? bH.die(this.nowMs, bp === aY) : bG && bH.walk(bG, bF, !1));
      let bI = this.scene.target !== null && this.scene.target.id === bn;
      (this.scene.add(bH),
        !bC &&
          (bI
            ? ((this.scene.target = bH), this.emitTarget())
            : bn === this.pursueId &&
              this.scene.target === null &&
              ((this.scene.target = bH), (this.autoAttack = !0), this.emitTarget())));
    }
    async ["watchScene"](bm, bn, bp) {
      this.watchHold = [];
      let bq = this.loadSeq + 1;
      try {
        await this.enterScene(bm, bn, bp, 0, !0);
      } finally {
        this.watchHold = null;
      }
      return bq === this.loadSeq && !this.loading;
    }
    async ["enterScene"](bm, bn, bp, bq, bs = !1) {
      let bt = ++this.loadSeq;
      if (
        ((this.loading = !0),
        (this.sceneId = bm),
        (this.route = null),
        (this.autoAttack = !1),
        (this.pursueId = 0),
        (this.keyWalking = !1),
        bd.emit("target", null),
        this.sceneShows.length > 0 && !(await this.runSceneShows("leave", bm, bt)))
      )
        return;
      bd.emit("scene:loading", { id: bm, name: "", progress: 0.05, stage: "config", per: 0 });
      let bv = await aa(bm);
      if (!bv.ok) throw new Error("cấu hình cảnh trả về HTTP " + bv.status);
      let bw = bv.data;
      if (
        bt === this.loadSeq &&
        (bd.emit("scene:loading", {
          id: bm,
          name: bw.name,
          progress: 0.3,
          stage: "config",
          per: 0.5,
        }),
        await this.scene.open(bw),
        bt === this.loadSeq)
      ) {
        if (
          (bd.emit("scene:loading", {
            id: bm,
            name: bw.name,
            progress: 0.8,
            stage: "config",
            per: 1,
          }),
          bs)
        ) {
          ((this.scene.camX = this.scene.clampCamX(bn * 25 - this.scene.r.width / 2)),
            (this.scene.camY = this.scene.clampCamY(bp * 25 - this.scene.r.height / 2)));
          for (let bx of this.watchHold || []) {
            if (typeof bx == "function") {
              bx();
              continue;
            }
            let by = new fn(new DataView(bx.buffer));
            for (let bz = by.u16(); bz > 0 && !by.bad; bz--) this.readEntity(by);
          }
          this.watchHold = null;
        }
        if (!bs) {
          let bA = this.self,
            bB = new a9(bA.id, aW);
          ((bB.isSelf = !0),
            (bB.gm = !!bA.gm),
            (bB.name = bA.name),
            bB.setTile(bn, bp),
            (bB.dir = bq & 7),
            (bB.body = this.avatars.acquire("clothes", "mid" + bA.body, 1000)),
            bA.look && ((bB.cikeBody = bA.cike || 0), (bB.look = bA.look)),
            this.attr &&
              ((bB.level = this.attr.level), (bB.hp = this.attr.hp), (bB.maxHp = this.attr.maxHp)),
            (bB.onTile = () => this.onMainTile()),
            (bB.onArrive = () => this.onMainArrive()),
            (this.portalPull = null),
            this.notePortalNear(bn, bp),
            (this.glide.on = !1),
            (bB.glide = this.glide),
            this.scene.add(bB),
            (this.scene.main = bB),
            this.scene.snapCamera(),
            (this.lastTileX = -1));
        }
        for (let bC = 0; bC < da; bC++) {
          if ((await ga(xl), bt !== this.loadSeq)) return;
          bd.emit("scene:loading", {
            id: bm,
            name: bw.name,
            progress: 0.85 + 0.05 * bC,
            stage: "ready",
            per: bC / da,
          });
        }
        (await ga(Tl),
          bt === this.loadSeq &&
            ((this.sceneShows.length > 0 && !(await this.runSceneShows("arrive", bm, bt))) ||
              (this.socket.send(aQ.SceneReady, (bD) => bD.i32(bm)),
              (this.loading = !1),
              b6.info(
                "game",
                "vào cảnh " +
                  bm +
                  "\x20" +
                  bw.name +
                  " tại (" +
                  bn +
                  "," +
                  bp +
                  "), map " +
                  bw.w +
                  "x" +
                  bw.h,
              ),
              bd.emit("scene:loading", { id: bm, name: bw.name, progress: 1 }),
              bd.emit("scene:enter", {
                id: bw.id,
                name: bw.name,
                pathName: bw.pathName,
                w: bw.w,
                h: bw.h,
                npcs: bw.npcs,
                trans: bw.trans,
              }),
              this.emitPos(),
              ra(bw, bg))));
      }
    }
    async ["runSceneShows"](bm, bn, bp) {
      for (let bq of this.sceneShows) {
        try {
          let bs = bq[bm](bn);
          bs && (await bs);
        } catch (bt) {
          b6.error("game", "màn diễn lúc vào cảnh " + bn + "\x20(" + bm + ") lỗi:", bt);
        }
        if (bp !== this.loadSeq) return !1;
      }
      return !0;
    }
    ["selfStop"](bm, bn, bp, bq) {
      if (bm.dead || bm.jumping) return;
      let bs = bm.path,
        bt = bs ? bs[bs.length - 2] : bm.tx,
        bv = bs ? bs[bs.length - 1] : bm.ty;
      if (ye(bt, bv, bn, bp) <= 1) return;
      ((this.route = null),
        (this.keyWalking = !1),
        (this.arrive = He),
        (this.portalPull = null),
        (this.glide.on = !1),
        (this.scene.clickAt = 0));
      let bw = Math.hypot(bn * 25 - bm.px, bp * 25 - bm.py);
      (bm.stopAt(bn, bp, bq),
        bm.path === null &&
          bw > 1 &&
          (b6.warn("game", "server dừng nhân vật ở (" + bn + "," + bp + ")"),
          this.corrections++,
          this.scene.snapCamera(),
          this.notePortalNear(bn, bp)),
        this.emitPos());
    }
    ["emitPos"]() {
      let bm = this.scene.main;
      bm &&
        (bm.tx !== this.lastTileX || bm.ty !== this.lastTileY) &&
        ((this.lastTileX = bm.tx),
        (this.lastTileY = bm.ty),
        bd.emit("self:pos", { tx: bm.tx, ty: bm.ty }));
    }
    get ["canAct"]() {
      let bm = this.scene.main;
      return (
        !this.loading && bm !== null && !bm.dead && this.scene.grid !== null && !this.controlled
      );
    }
    ["walkOrigin"]() {
      let bm = this.scene.main,
        bn = bm.path;
      return bn && bm.pi * 2 < bn.length && (bm.px !== bm.tx * 25 || bm.py !== bm.ty * 25)
        ? [bn[bm.pi * 2], bn[bm.pi * 2 + 1]]
        : [bm.tx, bm.ty];
    }
    ["findRoute"](bm, bn, bp) {
      let bq = this.scene.grid,
        bs = this.scene.main,
        bt = this.walkOrigin(),
        bv = bq.findPath(bt[0], bt[1], bm, bn, bp);
      return (
        (!bv || bv.length < 4) &&
          (bt[0] !== bs.tx || bt[1] !== bs.ty) &&
          (bv = bq.findPath(bs.tx, bs.ty, bm, bn, bp)),
        bv
      );
    }
    ["moveTo"](bm, bn, bp = !1) {
      if (!this.canAct) return !1;
      let bq = this.scene.grid,
        bs = this.scene.main;
      this.drunkNotice();
      let bt = bq.nearestWalkable(bm, bn);
      if (!bt) return !1;
      let bv = this.findRoute(bt[0], bt[1]);
      return !bv || bv.length < 4
        ? !1
        : (bp || ((this.autoAttack = !1), (this.pursueId = 0)),
          (this.keyWalking = !1),
          this.startRoute(bv),
          !0);
    }
    ["drunkNotice"]() {
      !this.inDrink ||
        !this.scene.main ||
        (this.nowMs - this.drunkNoticeAt >= ul &&
          ((this.drunkNoticeAt = this.nowMs), bd.emit("notice", { type: 0, text: cl })));
    }
    ["walkClick"](bm, bn) {
      let bp = this.scene.target;
      bp !== null && bp.kind === aX && this.setTarget(null);
      let bq = this.scene.main;
      return this.canAct
        ? this.moveTo(bm, bn)
          ? ((this.arrive = ua), !0)
          : !1
        : (bq && !this.loading && bd.emit("notice", { type: 5, text: ll }), !1);
    }
    ["usePortal"](bm) {
      if (!this.canAct) return !1;
      if (this.moveTo(bm.x, bm.y)) return !0;
      let bn = this.scene.main;
      return (
        bn &&
          ye(bn.tx, bn.ty, bm.x, bm.y) <= 1 &&
          this.socket.send(aQ.Transport, (bp) => bp.i16(bm.x).i16(bm.y)),
        !1
      );
    }
    ["checkPortalPull"]() {
      let bm = this.scene.main,
        bn = this.portalNear,
        bp = this.portalNearD,
        bq = this.notePortalNear(bm.tx, bm.ty);
      if (
        bq === null ||
        (bq === bn && this.portalNearD >= bp) ||
        !this.keyWalking ||
        this.portalPull !== null
      )
        return !1;
      let bs = this.steerOn ? this.steerX : this.keyDx,
        bt = this.steerOn ? this.steerY : this.keyDy;
      return na(bq, bm.tx, bm.ty, bs, bt)
        ? ((this.portalPull = { t: bq, until: this.nowMs + Qo, ux: bs, uy: bt }),
          this.moveTo(bq.x, bq.y) ||
            (this.haltHere(), this.socket.send(aQ.Transport, (bv) => bv.i16(bq.x).i16(bq.y))),
          (this.scene.clickAt = 0),
          !0)
        : !1;
    }
    ["haltHere"]() {
      let bm = this.scene.main,
        bn = bm.path;
      if (((this.keyWalking = !1), (this.steerStopAt = this.nowMs), !bn || bn !== this.route))
        return;
      let bp = Math.max(0, Math.min(bm.pi - 1, bn.length / 2 - 1)),
        bq = bn.slice(0, (bp + 1) * 2),
        bs = this.glide,
        bt = bs.on && bs.path === bn;
      ((this.route = bq),
        (bm.path = bq),
        (this.routeSent = Math.min(this.routeSent, bp)),
        this.socket.send(aQ.Stop, (bv) =>
          bv
            .i16(bq[bp * 2])
            .i16(bq[bp * 2 + 1])
            .u8(bm.dir),
        ),
        bt && a8(bm, bs, bq[bp * 2] * 25, bq[bp * 2 + 1] * 25, !0));
    }
    ["notePortalNear"](bm, bn) {
      let bp = this.scene.info,
        bq = ea(bp ? bp.trans : null, bm, bn);
      return (
        (this.portalNear = bq),
        (this.portalNearD = bq !== null ? ye(bm, bn, bq.x, bq.y) : 0),
        bq
      );
    }
    ["updatePortalPull"](bm) {
      let bn = this.portalPull,
        bp = this.scene.main;
      if (this.loading || !bp) {
        this.portalPull = null;
        return;
      }
      let bq = this.steerOn ? this.steerX : this.keyDx,
        bs = this.steerOn ? this.steerY : this.keyDy,
        bt = bq !== 0 || bs !== 0;
      (bm < bn.until && !(bt && ia(bn, bp.tx, bp.ty, bq, bs))) ||
        ((this.portalPull = null),
        bt &&
          !this.keyWalking &&
          !this.autoAttack &&
          !this.steerWait &&
          this.canAct &&
          this.stepKeys());
    }
    ["holdMove"](bm) {
      if (this.movePassed) return !1;
      for (let bn of this.moveChecks) if (bn(bm)) return !0;
      return !1;
    }
    ["passMove"](bm) {
      this.movePassed = !0;
      try {
        bm();
      } finally {
        this.movePassed = !1;
      }
    }
    ["startRoute"](bm) {
      let bn = this.scene.main;
      if (this.holdMove(() => this.startRoute(bm))) return;
      ((this.arrive = He),
        (this.autoHitAt = 0),
        this.chaseWalk || (this.tabList.length = 0),
        (this.route = bm),
        (this.routeSent = 0));
      let bp = this.tayDi > 0 || this.keyWalking;
      if (((this.routeDrunk = !1), this.inDrink)) {
        ((this.drunkAsked = bm),
          bd.emit("self:walk", { tx: bm[bm.length - 2], ty: bm[bm.length - 1], tay: bp }),
          this.sendRouteChunk());
        return;
      }
      (bn.walk(bm, bn.baseSpeed, !1),
        bd.emit("self:walk", { tx: bm[bm.length - 2], ty: bm[bm.length - 1], tay: bp }),
        typeof this.scene.markClick == "function" &&
          this.scene.markClick(bm[bm.length - 2], bm[bm.length - 1], this.nowMs),
        this.sendRouteChunk());
    }
    ["sendRouteChunk"]() {
      let bm = this.route,
        bn = bm.length / 2 - 1;
      if (this.routeSent >= bn) return;
      let bp = this.routeSent,
        bq = Math.min(bn, bp + li);
      (this.socket.send(aQ.Walk, (bs) => {
        (ci(bs, bm, bp, bq), bs.u8(this.inDrink ? aR : 0));
      }),
        (this.routeSent = bq));
    }
    ["onMainTile"]() {
      let bm = this.scene.main;
      (this.emitPos(),
        !this.checkPortalPull() &&
          (this.route &&
            bm.path === this.route &&
            bm.pi >= this.routeSent - hl &&
            this.sendRouteChunk(),
          this.keyWalking && this.extendKeyWalk(),
          this.autoAttack && this.pursueTarget()));
    }
    ["onMainArrive"]() {
      ((this.route = null), this.emitPos());
      let bm = this.arrive;
      ((this.arrive = He),
        bm === ua ? this.checkAutoAttack() : bm === ha && this.npcArrived(),
        this.keyWalking && ((this.keyWalking = !1), this.stepKeys()),
        this.autoAttack && this.pursueTarget());
    }
    ["setKeys"](bm, bn) {
      (bm === this.keyDx && bn === this.keyDy) ||
        ((this.keyDx = bm),
        (this.keyDy = bn),
        bm === 0 && bn === 0
          ? this.stopKeyWalk()
          : ((this.autoAttack = !1), (this.pursueId = 0), this.stepKeys()));
    }
    ["setSteer"](bm, bn) {
      if (bm === 0 && bn === 0) {
        this.steerOn &&
          ((this.steerOn = !1),
          (this.steerX = 0),
          (this.steerY = 0),
          (this.steerWait = !1),
          this.stopKeyWalk());
        return;
      }
      ((this.steerX = bm),
        (this.steerY = bn),
        this.steerOn ||
          ((this.steerOn = !0),
          (this.autoAttack = !1),
          (this.pursueId = 0),
          this.steerStopAt === 0 || this.nowMs - this.steerStopAt >= a4
            ? this.stepKeys()
            : (this.steerWait = !0)));
    }
    ["stepSteer"]() {
      let bm = this.scene.main,
        bn = this.glide,
        bp = this.steerPlan,
        bq = this.steerX,
        bs = this.steerY;
      bm.glide !== bn && (bm.glide = bn);
      let bt = bn.on && bm.path !== null && bn.path === bm.path,
        bv = bn.stepping ? bn.vx : bm.px,
        bw = bn.stepping ? bn.vy : bm.py;
      ((this.steerUx = bq), (this.steerUy = bs), (this.steerAt = this.nowMs), this.drunkNotice());
      let bx = bp.start(this.scene.grid, bm.tx, bm.ty, bv, bw, bq, bs);
      if (bx < 2) {
        bm.moving || (bm.dir = a5(bq, bs, bm.dir));
        return;
      }
      let by = this.route;
      if (
        this.keyWalking &&
        by !== null &&
        bm.path === by &&
        !bp.exact &&
        by[by.length - 2] === bp.pts[(bx - 1) * 2] &&
        by[by.length - 1] === bp.pts[(bx - 1) * 2 + 1]
      )
        return;
      let bz = bp.take();
      ((this.keyWalking = !0),
        this.startRoute(bz),
        bm.path === bz &&
          ((this.scene.clickAt = 0),
          bp.exact
            ? ((bn.dir = a5(bp.tx - bv, bp.ty - bw, bm.dir)), a8(bm, bn, bp.tx, bp.ty, bt))
            : ((bn.dir = bm.dir), a8(bm, bn, bp.tx, bp.ty, bt, !0)),
          (bm.dir = bn.dir)));
    }
    ["extendSteer"](bm, bn) {
      let bp = this.scene.main,
        bq = this.glide,
        bs = this.steerPlan;
      if (!bq.on || bq.path !== bm) return;
      let bt = bs.exact,
        bv = bs.extend(this.scene.grid, bm[bn * 2], bm[bn * 2 + 1], this.steerUx, this.steerUy);
      if (bv >= 2) {
        let bw = new Int16Array(bm.length + (bv - 1) * 2);
        (bw.set(bm),
          bw.set(bs.pts.subarray(2, bv * 2), bm.length),
          (this.route = bw),
          (bp.path = bw),
          this.sendRouteChunk());
      }
      a8(bp, bq, bs.tx, bs.ty, !0, !(bt && bs.exact));
    }
    ["haltRoute"]() {
      let bm = this.scene.main,
        bn = bm ? bm.path : null;
      if (((this.arrive = He), (this.autoHitAt = 0), (this.keyWalking = !1), !bm || !bn)) return !1;
      let bp = Math.min(bm.pi, bn.length / 2 - 1);
      if (bp < bn.length / 2 - 1) {
        let bq = this.glide,
          bs = bq.on && bq.path === bn,
          bt = bn.slice(0, (bp + 1) * 2);
        ((this.route = bt),
          (bm.path = bt),
          (this.routeSent = Math.min(this.routeSent, bp)),
          this.socket.send(aQ.Stop, (bv) =>
            bv
              .i16(bt[bp * 2])
              .i16(bt[bp * 2 + 1])
              .u8(bm.dir),
          ),
          bs && a8(bm, bq, bt[bp * 2] * 25, bt[bp * 2 + 1] * 25, !0));
      }
      return !0;
    }
    ["keyPath"](bm, bn) {
      let bp = this.scene.grid,
        bq = [bm, bn],
        bs = this.keyDx,
        bt = this.keyDy;
      if ((this.drunkNotice(), this.inDrink)) {
        for (let bv = 1; bv <= fa; bv++) bq.push(bm + bs * bv, bn + bt * bv);
        return new Int16Array(bq);
      }
      for (let bw = 0; bw < fa; bw++) {
        if (!bp.canStep(bm, bn, bm + bs, bn + bt)) {
          if (bs !== 0 && bt !== 0 && bp.canStep(bm, bn, bm + bs, bn)) bt = 0;
          else {
            if (bs !== 0 && bt !== 0 && bp.canStep(bm, bn, bm, bn + bt)) bs = 0;
            else break;
          }
        }
        ((bm += bs), (bn += bt), bq.push(bm, bn));
      }
      return bq.length >= 4 ? new Int16Array(bq) : null;
    }
    ["stepKeys"]() {
      if (!this.canAct || this.portalPull !== null) return;
      if (this.steerOn) {
        this.stepSteer();
        return;
      }
      if (this.keyDx === 0 && this.keyDy === 0) return;
      let bm = this.scene.main,
        bn = this.keyPath(bm.tx, bm.ty);
      if (!bn) {
        bm.dir = af(this.keyDx, this.keyDy);
        return;
      }
      ((this.keyWalking = !0), this.startRoute(bn));
    }
    ["extendKeyWalk"]() {
      let bm = this.scene.main,
        bn = this.route;
      if (!bn || bm.path !== bn) return;
      let bp = bn.length / 2 - 1;
      if (this.routeDrunk && !this.inDrink) {
        this.stepKeys();
        return;
      }
      if (this.inDrink) {
        bp - bm.pi + 1 <= this.keyAhead(this.steerOn ? Z : 1) && this.drunkExtend(bn, bp);
        return;
      }
      if (this.steerOn) {
        bp - bm.pi + 1 <= this.keyAhead(Z) && this.extendSteer(bn, bp);
        return;
      }
      if (bp - bm.pi + 1 > this.keyAhead(1)) return;
      let bq = this.keyPath(bn[bp * 2], bn[bp * 2 + 1]);
      if (!bq) return;
      let bs = new Int16Array(bn.length + bq.length - 2);
      (bs.set(bn),
        bs.set(bq.subarray(2), bn.length),
        (this.route = bs),
        (bm.path = bs),
        this.sendRouteChunk());
    }
    ["drunkExtend"](bm, bn) {
      if (this.drunkAsked === bm) return;
      let bp = bm[bn * 2],
        bq = bm[bn * 2 + 1],
        bs = null;
      if (this.steerOn) {
        let bv = this.steerPlan;
        bs =
          bv.start(this.scene.grid, bp, bq, bp * 25, bq * 25, this.steerUx, this.steerUy) >= 2
            ? bv.take()
            : null;
      } else bs = this.keyPath(bp, bq);
      if (!bs) return;
      this.drunkAsked = bm;
      let bt = Math.min(bs.length / 2 - 1, li);
      this.socket.send(aQ.Walk, (bw) => {
        (ci(bw, bs, 0, bt), bw.u8(aR));
      });
    }
    ["keyAhead"](bm) {
      return Math.max(bm, Math.ceil((this.scene.main.baseSpeed * pl) / 1000 / 25));
    }
    ["stopKeyWalk"]() {
      if (!this.keyWalking) return;
      ((this.keyWalking = !1), (this.steerStopAt = this.nowMs));
      let bm = this.scene.main,
        bn = bm ? bm.path : null;
      if (!bn || bn !== this.route) return;
      let bp = Math.min(bm.pi, bn.length / 2 - 1),
        bq = bn.slice(0, (bp + 1) * 2),
        bs = this.glide,
        bt = bs.on && bs.path === bn;
      ((this.route = bq),
        (bm.path = bq),
        (this.routeSent = Math.min(this.routeSent, bp)),
        this.socket.send(aQ.Stop, (bv) =>
          bv
            .i16(bq[bp * 2])
            .i16(bq[bp * 2 + 1])
            .u8(bm.dir),
        ),
        bt && a8(bm, bs, bq[bp * 2] * 25, bq[bp * 2 + 1] * 25, !0));
    }
    ["setTarget"](bm) {
      (bm && this.blind && !bm.isSelf && bm.kind !== aX && (bm = null),
        bm !== this.scene.target &&
          ((this.targetFarSince = 0), (this.targetEngagedAt = -1000000000)),
        (this.scene.target = bm),
        bm || ((this.autoAttack = !1), (this.pursueId = 0)),
        this.emitTarget());
    }
    ["emitTarget"]() {
      let bm = this.scene.target;
      this.shownTarget = bm ? bm.id : 0;
      let bn = (bm && bm.kind === aY && this.scene.mobHpK && this.scene.mobHpK.get(bm.cfgId)) || 1;
      bd.emit(
        "target",
        bm
          ? {
              id: bm.id,
              name: bm.name,
              level: bm.level,
              hp: bm.hp * bn,
              maxHp: bm.maxHp * bn,
              kind: bm.kind,
              cfgId: bm.cfgId || 0,
              sex: bm.sex || 0,
              mp: bm.mp,
              mpMax: bm.mpMax,
              pp: bm.pp,
              ppMax: bm.ppMax,
              masked: bm.cike === !0,
              object: bm.frameMonster === !0,
              statue: bm.statue === !0,
            }
          : null,
      );
    }
    ["afterTargetChange"]() {
      this.scene.target === null &&
        (this.autoAttack || this.shownTarget !== 0) &&
        ((this.autoAttack = !1), this.emitTarget());
    }
    ["keepTarget"](bm, bn) {
      if (
        (this.autoAttack && this.pursueId === bm.id) ||
        this.arriveNpc === bm.id ||
        this.nowMs - this.targetEngagedAt <= kl
      )
        return !0;
      let bp = this.route;
      if (bn.moving && bp !== null && bn.path === bp && bp.length >= 2) {
        let bs = bp[bp.length - 2] - bm.tx,
          bt = bp[bp.length - 1] - bm.ty;
        if (bs * bs + bt * bt <= dn * dn) return !0;
      }
      let bq = this.targetHolds;
      for (let bv = 0; bv < bq.length; bv++) if (bq[bv](bm)) return !0;
      return !1;
    }
    ["checkTargetRange"](bm) {
      if (bm < this.nextFarCheckAt) return;
      this.nextFarCheckAt = bm + yl;
      let bn = this.scene.target,
        bp = this.scene.main;
      if (bn === null || !bp || this.loading) {
        this.targetFarSince = 0;
        return;
      }
      let bq = (bn.px - bp.px) / 25,
        bs = (bn.py - bp.py) / 25;
      if (bq * bq + bs * bs <= pa * pa || this.keepTarget(bn, bp)) {
        this.targetFarSince = 0;
        return;
      }
      if (this.targetFarSince === 0) {
        this.targetFarSince = bm;
        return;
      }
      if (bm - this.targetFarSince < ml) return;
      let bt = bn.id;
      (this.setTarget(null), bd.emit("target:far", { id: bt }));
    }
    ["noHitReason"](bm) {
      if (!bm || bm.kind !== aW || bm.isSelf || bm.dead || this.pkBlockReason === null) return "";
      let bn = this.pkBlockReason(bm) || "";
      return (bn !== "" && typeof this.pkBlockPrelude == "function" && this.pkBlockPrelude(bm), bn);
    }
    ["canAttack"](bm) {
      return !bm || bm.dead || bm.isSelf || bm.noPick || bm.noHit
        ? !1
        : bm.kind === aY
          ? !0
          : bm.kind === aW && this.canHitPlayer !== null && this.canHitPlayer(bm);
    }
    ["interact"](bm) {
      let bn = this.tabClick;
      ((this.tabClick = !1),
        !(!bm || !this.scene.main || (this.blind && !bm.isSelf && bm.kind !== aX)) &&
          ((this.tapTarget = bm),
          bm.kind === aW && !bm.pkFoe
            ? (this.setTarget(bm),
              this.canAct &&
                (bn || this.shiftDown || this.ctrlDown) &&
                this.hitOrAutoSkills(bm, bn))
            : bm.kind === aY || bm.pkFoe
              ? (this.setTarget(bm), this.canAct && this.hitOrAutoSkills(bm, bn))
              : bm.kind === aX
                ? (this.setTarget(bm), this.canAct && this.walkToNpc(bm, bn))
                : this.setTarget(null)));
    }
    ["hitOrAutoSkills"](bm, bn) {
      (bn && this.trochien && this.trochien.autoSkillsForTabSelect()) || this.hitChar(bm);
    }
    ["hitChar"](bm) {
      let bn = this.scene.main;
      if (!(!bn || !this.canAct)) {
        if (bm.dead) {
          bd.emit("notice", { type: 25, text: rl });
          return;
        }
        if (!this.canAttack(bm)) {
          let bp = this.noHitReason(bm);
          bp && bd.emit("notice", { type: 1, text: bp });
          return;
        }
        if (bn.jumping && !this.inHitReach(bn, bm)) {
          this.quietJumpBusy || bd.emit("notice", { type: 1, text: ca });
          return;
        }
        (this.stickHeld && !this.inHitReach(bn, bm)) ||
          ((this.autoAttack = !0),
          (this.pursueId = bm.id),
          (this.nextRepathAt = 0),
          this.pursueTarget());
      }
    }
    ["inHitReach"](bm, bn) {
      if (this.hitSkill !== null) {
        let bp = this.hitSkill.reachPx(),
          bq = bn.px - bm.px,
          bs = bn.py - bm.py;
        return bq * bq + bs * bs <= bp * bp;
      }
      return ye(bm.tx, bm.ty, bn.tx, bn.ty) <= gi;
    }
    ["routeNear"](bm, bn, bp) {
      let bq = this.scene.grid,
        bs = bq.nearestWalkable(bm, bn);
      if (!bs) return null;
      let bt = this.findRoute(bs[0], bs[1], bp);
      if (bt) return bt;
      let bv = this.walkOrigin(),
        bw = bq.reachableNear(bv[0], bv[1], bm, bn);
      return bw && (bw[0] !== bs[0] || bw[1] !== bs[1]) ? this.findRoute(bw[0], bw[1], bp) : null;
    }
    ["approach"](bm, bn) {
      let bp = this.routeNear(bm.tx, bm.ty, 40000);
      if (!bp) return !1;
      let bq = bp.length / 2 - 1,
        bs = !1;
      for (let bt = 0; bt <= bq; bt++)
        if (ye(bp[bt * 2], bp[bt * 2 + 1], bm.tx, bm.ty) <= bn) {
          ((bq = bt), (bs = !0));
          break;
        }
      return bq < 1 ? bs : ((this.keyWalking = !1), this.startRoute(bp.slice(0, (bq + 1) * 2)), !0);
    }
    ["approachPx"](bm, bn, bp) {
      let bq = this.routeNear(bm, bn, 40000);
      if (!bq) return -1;
      let bs = bq.length / 2 - 1,
        bt = !1;
      for (let bw = 0; bw <= bs; bw++) {
        let bx = (bq[bw * 2] - bm) * 25,
          by = (bq[bw * 2 + 1] - bn) * 25;
        if (bx * bx + by * by <= bp * bp) {
          ((bs = bw), (bt = !0));
          break;
        }
      }
      if (bs < 1) return bt ? 0 : -1;
      this.keyWalking = !1;
      let bv = bq.slice(0, (bs + 1) * 2);
      return (this.startRoute(bv), this.route === bv ? 1 : -1);
    }
    ["pursueTarget"]() {
      let bm = this.scene.target,
        bn = this.scene.main;
      if (!this.autoAttack || !bm || bm.dead || !this.canAct || !this.scene.chars.has(bm.id)) {
        this.autoAttack = !1;
        return;
      }
      let bp = this.hitSkill;
      if (!this.inHitReach(bn, bm)) {
        if (bn.jumping) return;
        if (this.stickHeld) {
          ((this.autoAttack = !1), (this.pursueId = 0));
          return;
        }
        let bq = this.route,
          bs = !1;
        if (bq && bn.path === bq) {
          if (bp !== null) {
            let bv = bp.reachPx(),
              bw = (bq[bq.length - 2] - bm.tx) * 25,
              bx = (bq[bq.length - 1] - bm.ty) * 25;
            bs = bw * bw + bx * bx <= bv * bv;
          } else bs = ye(bq[bq.length - 2], bq[bq.length - 1], bm.tx, bm.ty) <= gi;
        }
        if (bs || this.nowMs < this.nextRepathAt) return;
        ((this.nextRepathAt = this.nowMs + fl), (this.chaseWalk = !0));
        let bt =
          bp !== null ? this.approachPx(bm.tx, bm.ty, bp.reachPx()) >= 0 : this.approach(bm, gi);
        ((this.chaseWalk = !1),
          bt ||
            ((this.autoAttack = !1),
            bd.emit("notice", { type: 1, text: "Không tới được mục tiêu" })));
        return;
      }
      if (bn.moving && !bn.jumping) {
        let by = bn.path,
          bz = Math.min(bn.pi, by.length / 2 - 1);
        if (bz < by.length / 2 - 1) {
          let bA = this.glide,
            bB = bA.on && bA.path === by,
            bC = by.slice(0, (bz + 1) * 2);
          ((bn.path = bC),
            (this.route = bC),
            (this.routeSent = Math.min(this.routeSent, bz)),
            this.socket.send(aQ.Stop, (bD) =>
              bD
                .i16(bC[bz * 2])
                .i16(bC[bz * 2 + 1])
                .u8(bn.dir),
            ),
            bB && a8(bn, bA, bC[bz * 2] * 25, bC[bz * 2 + 1] * 25, !0));
        }
        return;
      }
      ((this.autoAttack = !1),
        (this.pursueId = 0),
        bn.jumping || bn.face(bm.tx, bm.ty),
        bp !== null
          ? bp.send(bm)
          : this.nowMs >= this.nextAttackAt &&
            ((this.nextAttackAt = this.nowMs + sl),
            this.socket.send(aQ.Attack, (bD) => bD.u32(bm.id).u16(0))));
    }
    ["checkAutoAttack"]() {
      let bm = this.scene.target;
      (this.shiftDown || this.ctrlDown) &&
        bm !== null &&
        (bm.kind === aW || bm.kind === aY) &&
        ((this.autoHitId = bm.id), (this.autoHitAt = this.nowMs + ol));
    }
    ["clearAutoAttack"]() {
      this.autoHitAt = 0;
    }
    ["walkToNpc"](bm, bn) {
      let bp = this.scene.main;
      if (((this.autoAttack = !1), (this.pursueId = 0), bp.jumping)) {
        bd.emit("notice", { type: 1, text: ca });
        return;
      }
      let bq = bm.tx * 25 - bp.px,
        bs = bm.ty * 25 - bp.py;
      if (((this.arriveNpc = bm.id), bq * bq + bs * bs <= pn * pn)) {
        this.npcArrived();
        return;
      }
      this.chaseWalk = bn;
      let bt = this.approachPx(bm.tx, bm.ty, pn);
      ((this.chaseWalk = !1), bt === 1 ? (this.arrive = ha) : this.npcArrived());
    }
    ["npcArrived"]() {
      let bm = this.scene.main,
        bn = this.scene.chars.get(this.arriveNpc);
      if (((this.arriveNpc = 0), !bm || !bn || this.scene.target !== bn)) return;
      let bp = pn + al,
        bq = bn.px - bm.px,
        bs = bn.py - bm.py;
      if (!(bq * bq + bs * bs > bp * bp)) {
        if (this.onNpcClick) this.onNpcClick(bn);
        else {
          if (bn.talk) {
            let bt = this.self && this.self.sex === 1 ? "Cô nương" : "Thiếu hiệp";
            bd.emit("chat", {
              channel: aP,
              id: bn.id,
              name: bn.name,
              text: bn.talk.replace(/\{[^}/]*\/[^}]*\}/g, bt),
            });
          }
        }
      }
    }
    ["inView"](bm) {
      let bn = this.scene,
        bp = bn.r,
        bq = bp && bp.width > 0 ? bp.width : 0,
        bs = bp && bp.height > 0 ? bp.height : 0,
        bt = Math.ceil((bq / 25 - 1) / 2) + 1,
        bv = Math.ceil((bs / 25 - 1) / 2) + 1,
        bw = Math.floor((bn.camX + bq / 2) / 25),
        bx = Math.floor((bn.camY + bs / 2) / 25);
      return bm.tx > bw - bt && bm.tx < bw + bt && bm.ty > bx - bv && bm.ty < bx + bv;
    }
    ["tabSelect"]() {
      let bm = this.scene,
        bn = bm.main;
      if (!bn || this.loading) return;
      let bp = this.tabList;
      for (; bp.length > 0;) {
        let bt = bp.shift();
        if (bm.chars.get(bt.id) === bt && !bt.dead) {
          this.inView(bt) && ((this.tabClick = !0), this.interact(bt));
          return;
        }
      }
      let bq = [aW, aY, aX];
      for (let bv = 0; bv < bq.length && bp.length === 0; bv++)
        for (let bw of bm.chars.values())
          bw.kind !== bq[bv] ||
            bw.isSelf ||
            bw.dead ||
            bw.noPick ||
            bw.noHit ||
            (bw.kind === aW && this.tabSkipPlayer !== null && this.tabSkipPlayer(bw)) ||
            (this.inView(bw) && bp.push(bw));
      if (bp.length === 0) return;
      let bs = (bx) => Math.hypot(bx.px - bn.px, bx.py - bn.py);
      (bp.sort((bx, by) => bs(bx) - bs(by)), (this.tabClick = !0), this.interact(bp.shift()));
    }
    ["sendChat"](bm, bn) {
      ((bn = String(bn || "").trim()), bn && this.socket.send(aQ.Chat, (bp) => bp.u8(bm).str(bn)));
    }
    ["update"](bm, bn) {
      if (
        ((this.nowMs = bm),
        this.scene.update(bm, bn),
        this.loading || this.emitPos(),
        this.updateScreenFx(),
        this.autoHitAt !== 0 && bm >= this.autoHitAt)
      ) {
        this.autoHitAt = 0;
        let bp = this.scene.target;
        bp !== null &&
          bp.id === this.autoHitId &&
          this.scene.chars.get(bp.id) === bp &&
          this.hitChar(bp);
      }
      if (
        (this.autoAttack && !this.scene.main?.moving && this.pursueTarget(),
        this.portalPull !== null && this.updatePortalPull(bm),
        this.checkTargetRange(bm),
        this.steerWait &&
          bm - this.steerStopAt >= a4 &&
          ((this.steerWait = !1),
          this.steerOn && !this.keyWalking && !this.autoAttack && this.canAct && this.stepKeys()),
        this.steerOn && this.keyWalking)
      ) {
        let bq = this.steerX * this.steerUx + this.steerY * this.steerUy;
        bq < a0 && bm - this.steerAt >= (bq < a1 ? a2 : a3) && this.stepKeys();
      }
    }
    ["landHit"](bm, bn, bp, bq, bs, bt, bv, bw) {
      let bx = this.scene,
        by = (bs & aJ) !== 0;
      if (
        (bd.emit("combat:hit", {
          attackerId: bm,
          targetId: bn,
          dmg: bq,
          flags: bs,
          hp: bt,
          skill: bv,
          skillId: bv,
          swung: !0,
        }),
        !bp || bp.dead)
      )
        return;
      let bz = this.self ? this.self.id : 0,
        bA = bm !== 0 && bm === bz,
        bB = Zo(bA, bp.isSelf, bq, bs, bv);
      (bx.float(bp, bB.text, bB.kind, bw),
        by ||
          ((bp.hp = bs & aK ? 0 : Math.max(0, bt)),
          bA && bs & aI && Ne(bv) !== an && typeof bx.shake == "function" && bx.shake(bl, Al, bw),
          !(bp.kind === aY && (bp.mobType === nl || bp.mobType === il)) &&
            !(bs & aK) &&
            !bp.moving &&
            !bp.jumping &&
            bp.status !== ag &&
            bp.setStatus(aj, bw, !0)),
        bs & aK && this.entityDied(bp, bm, bw),
        bp.isSelf && this.attr
          ? ((this.attr.hp = bp.hp), bd.emit("self:attr", this.attr))
          : bx.target === bp && this.emitTarget());
    }
    ["landDot"](bm, bn, bp, bq) {
      if (!bm || bm.dead) return;
      let bs = zo(bm.isSelf, bn);
      (this.scene.float(bm, bs.text, bs.kind, bq),
        (bm.hp = Math.max(0, bp)),
        bm.isSelf && this.attr
          ? ((this.attr.hp = bm.hp), bd.emit("self:attr", this.attr))
          : this.scene.target === bm && this.emitTarget());
    }
    ["layCorpse"](bm, bn, bp, bq) {
      let bs = Math.hypot(bn * 25 - bm.px, bp * 25 - bm.py);
      if (bs < 1) {
        ((bm.tx = bn), (bm.ty = bp));
        return;
      }
      bs > dl * 25 ? bm.setTile(bn, bp) : bm.slideTo(bn, bp, gl, bq);
    }
    ["entityDied"](bm, bn, bp) {
      if (bm.dead) return;
      let bq = bm.kind === aY;
      (bm.die(bp, bq, bq),
        bd.emit("combat:death", { targetId: bm.id, killerId: bn }),
        this.scene.target === bm && this.setTarget(null),
        bm.isSelf &&
          ((this.route = null),
          (this.autoAttack = !1),
          (this.pursueId = 0),
          (this.keyWalking = !1),
          bd.emit("self:dead", { killerId: bn }),
          this.reviveUi ||
            bd.emit("notice", {
              type: 1,
              text: "Bạn đã trọng thương, sẽ hồi sinh sau giây lát",
              noi: !0,
            })));
    }
    ["updateScreenFx"]() {
      let bm = this.scene,
        bn = this.settings;
      bm.shakeEnabled = bn !== null && !bn.on("noShake");
      let bp = 0,
        bq = this.attr,
        bs = bm.main;
      if (
        bn !== null &&
        !bn.on("noHeart") &&
        bq !== null &&
        bs !== null &&
        !bs.dead &&
        bq.maxHp > 0 &&
        bq.hp > 0
      ) {
        let bt = bq.hp / bq.maxHp;
        bt <= mi && (bp = (mi - bt) / mi + Sl);
      }
      bp !== bm.bloodAlpha && typeof bm.setBlood == "function" && bm.setBlood(bp);
    }
    ["tip"](bm, bn, bp, bq, bs = 0) {
      let bt = this.scene;
      typeof bt.tip == "function" ? bt.tip(bm, bn, bp, bq, bs) : bt.float(bm, bn, bp, bq);
    }
    ["attrTips"](bm, bn, bp) {
      let bq = this.nowMs;
      (bp.atk !== bn.atk && this.tip(bm, Rt(Ml, bp.atk - bn.atk), "attr", bq),
        bp.def !== bn.def && this.tip(bm, Rt(wl, bp.def - bn.def), "attr", bq),
        bp.maxHp !== bn.maxHp && this.tip(bm, Rt(Pl, bp.maxHp - bn.maxHp), "maxHp", bq),
        bp.level === bn.level && bp.exp > bn.exp && this.gopKn.them(bp.exp - bn.exp));
    }
    ["bindTips"]() {
      (bd.on("self:info", () => {
        ((this.tipMp = this.tipMpMax = this.tipPp = this.tipPpMax = this.tipZhenqi = -1),
          this.gopKn.xoa());
      }),
        bd.on("skill:mp", (bm) => {
          let bn = this.scene.main;
          (bn &&
            this.tipMp >= 0 &&
            (bm.mpMax !== this.tipMpMax &&
              this.tip(bn, Rt(vl, bm.mpMax - this.tipMpMax), "maxMp", this.nowMs),
            bm.mp !== this.tipMp && this.tip(bn, Rt("", bm.mp - this.tipMp), "mp", this.nowMs)),
            (this.tipMp = bm.mp),
            (this.tipMpMax = bm.mpMax));
        }),
        bd.on("self:pp", (bm) => {
          let bn = this.scene.main;
          (bn &&
            this.tipPp >= 0 &&
            (bm.ppMax !== this.tipPpMax &&
              this.tip(bn, Rt(Cl, bm.ppMax - this.tipPpMax), "attr", this.nowMs),
            bm.pp !== this.tipPp && this.tip(bn, Rt("", bm.pp - this.tipPp), "pp", this.nowMs)),
            (this.tipPp = bm.pp),
            (this.tipPpMax = bm.ppMax));
        }),
        bd.on("zhenqi", (bm) => {
          let bn = this.scene.main;
          (bn &&
            this.tipZhenqi >= 0 &&
            bm.now !== this.tipZhenqi &&
            this.tip(bn, Rt(_l, bm.now - this.tipZhenqi), "gp", this.nowMs),
            (this.tipZhenqi = bm.now));
        }));
    }
    ["debugInfo"]() {
      let bm = this.scene.main;
      return {
        scene: {
          id: this.sceneId,
          name: this.scene.info ? this.scene.info.name : "",
          players: this.scene.counts.players,
          monsters: this.scene.counts.monsters,
          npcs: this.scene.counts.npcs,
        },
        self: bm
          ? { tx: bm.tx, ty: bm.ty, dir: bm.dir, status: bm.status }
          : { tx: 0, ty: 0, dir: 0, status: "" },
      };
    }
  },
  ya = "http://www.w3.org/2000/svg",
  xa = {
    grid: [
      ["rect", { x: "3", y: "3", width: "7.5", height: "7.5", rx: "2.2" }],
      ["rect", { x: "13.5", y: "3", width: "7.5", height: "7.5", rx: "2.2" }],
      ["rect", { x: "3", y: "13.5", width: "7.5", height: "7.5", rx: "2.2" }],
      ["rect", { x: "13.5", y: "13.5", width: "7.5", height: "7.5", rx: "2.2" }],
    ],
    chat: [
      [
        "path",
        {
          d: "M4 5.5h16a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5H10l-4.5 3.5V17.5H4A1.5 1.5 0 0 1 2.5 16V7A1.5 1.5 0 0 1 4 5.5z",
        },
      ],
      ["circle", { cx: "8", cy: "11.5", r: "1.3", fill: "currentColor" }],
      ["circle", { cx: "12", cy: "11.5", r: "1.3", fill: "currentColor" }],
      ["circle", { cx: "16", cy: "11.5", r: "1.3", fill: "currentColor" }],
    ],
    buff: [
      ["path", { d: "M6 12.5l6-6 6 6" }],
      ["path", { d: "M6 18l6-6 6 6" }],
      ["path", { d: "M3.5 21.5h17" }],
    ],
    target: [
      ["circle", { cx: "12", cy: "12", r: "7" }],
      ["path", { d: "M12 2v5M12 17v5M2 12h5M17 12h5" }],
      ["circle", { cx: "12", cy: "12", r: "1.8", fill: "currentColor" }],
    ],
    action: [
      ["circle", { cx: "12", cy: "4.5", r: "2.2" }],
      ["path", { d: "M12 7.5v7M12 14.5l-4 6.5M12 14.5l4 6.5M12 9.5l-6-3M12 9.5l5.5 1.5 2.5-4" }],
    ],
    map: [
      ["path", { d: "M3 6l6-2.5 6 2.5 6-2.5v14.5l-6 2.5-6-2.5-6 2.5z" }],
      ["path", { d: "M9 3.5v14.5M15 6v14.5" }],
    ],
    layout: [
      ["path", { d: "M12 3v18M3 12h18" }],
      ["path", { d: "M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3" }],
    ],
    channel: [["path", { d: "M4 8h13l-3-3M20 16H7l3 3" }]],
    rank: [
      ["path", { d: "M7 3.5h10v5a5 5 0 0 1-10 0z" }],
      [
        "path",
        {
          d: "M7 5.5H4v1.5a3 3 0 0 0 3 3M17 5.5h3v1.5a3 3 0 0 1-3 3M12 13.5v4M8 20.5h8M9.5 17.5h5v3h-5z",
        },
      ],
    ],
  },
  of = Object.freeze(Object.keys(xa));
function Ta(bm, bn) {
  let bp = xa[bn];
  if (!bp || !bm || typeof bm.createElementNS != "function") return null;
  let bq = bm.createElementNS(ya, "svg");
  (bq.setAttribute("viewBox", "0 0 24 24"),
    bq.setAttribute("class", "vl-ico vl-ico-" + bn),
    bq.setAttribute("aria-hidden", "true"),
    bq.setAttribute("fill", "none"),
    bq.setAttribute("stroke", "currentColor"),
    bq.setAttribute("stroke-width", "1.8"),
    bq.setAttribute("stroke-linecap", "round"),
    bq.setAttribute("stroke-linejoin", "round"));
  for (let [bs, bt] of bp) {
    let bv = bm.createElementNS(ya, bs);
    for (let [bw, bx] of Object.entries(bt)) bv.setAttribute(bw, bx);
    bq.append(bv);
  }
  return bq;
}
var Ll = 26,
  Il = 25,
  Ol = new Set([2, 3, 10, 17]);
function ba(bm) {
  return bm.kind === aW ? 0 : Ol.has(bm.mobType) ? 1 : 2;
}
function Nl(bm) {
  let bn = bm.hp / bm.maxHp,
    bp = bm.kind === aY;
  return bn < 0.3 ? (bp ? 10 : 40) : bn < 0.6 ? (bp ? 20 : 50) : bp ? 30 : 60;
}
function Aa(bm, bn, bp) {
  return (
    bp !== bm.main &&
    (bp.kind === aY || bp.kind === aW) &&
    bn.canAttack(bp) &&
    !(typeof bn.noAutoPick == "function" && bn.noAutoPick(bp))
  );
}
function Hl(bm, bn) {
  let bp = bm.main;
  if (!bp || !bm.chars) return [];
  let bq = [];
  for (let bt of bm.chars.values()) {
    if (!Aa(bm, bn, bt)) continue;
    let bv = Math.hypot(bt.tx - bp.tx, bt.ty - bp.ty);
    bv <= Ll && bq.push({ c: bt, d: bv, tier: ba(bt) });
  }
  bq.sort((bw, bx) => bw.tier - bx.tier || bw.d - bx.d);
  let bs = bq.length > 1 ? bq[0].tier : -1;
  return (bs < 0 ? bq : bq.filter((bw) => bw.tier === bs)).map((bw) => bw.c);
}
function Sa(bm, bn) {
  let bp = Hl(bm, bn);
  if (bp.length === 0) return null;
  let bq = bm.target,
    bs = bq ? bp.indexOf(bq) : -1;
  return bp[bs >= 0 ? (bs + 1) % bp.length : 0];
}
function Ea(bm, bn) {
  let bp = bm.main;
  if (!bp || !bm.chars) return null;
  let bq = [];
  for (let bs of bm.chars.values()) {
    if (!Aa(bm, bn, bs)) continue;
    let bt = Math.hypot(bs.px - bp.px, bs.py - bp.py);
    bt <= Il * 25 && bq.push({ c: bs, d: bt, tier: ba(bs), pri: Nl(bs) });
  }
  return (
    bq.sort((bv, bw) => {
      if (bv.tier !== bw.tier) return bv.tier - bw.tier;
      let bx = Math.round(bv.d - bw.d);
      return Math.abs(bx) > 25 ? bx : bv.pri !== bw.pri ? bv.pri - bw.pri : bx;
    }),
    bq.length > 0 ? bq[0].c : null
  );
}
var Kl = 3000,
  _a = 120,
  ki = -1,
  yi = 8000,
  Rl = 6000,
  Dl = 300,
  Bl = 3000,
  Ma = 64,
  xi = 0,
  Ke = 1,
  Xl = 2,
  Ul = 4;
function wa(bm) {
  return bm.mode === Ke || (bm.mode === xi && (bm.flags & Ul) !== 0);
}
var gn = "Mục tiêu không tồn tại",
  Pa = "Thứ lỗi, khoảng cách với đối phương xa";
function va(bm) {
  let { game: bn, scene: bp, bus: bq } = bm,
    bs = { on: !1, slot: 0, targetId: 0, at: 0 },
    bt = { held: !1, nextHoldAt: 0 },
    bv = { id: 0, at: -yi },
    bw = { on: !1, id: 0, lostAt: 0 },
    bx = new Map(),
    by = new Map(),
    bz = { hitMe: bx, byOther: by, engageId: 0, now: 0, faceX: 0, faceY: 0, selfId: 0 };
  function bA(bU, bV = 1) {
    bq.emit("notice", { type: bV, text: bU });
  }
  function bB(bU) {
    return bU && typeof bn.noHitReason == "function" ? bn.noHitReason(bU) : "";
  }
  function bC(bU, bV, bW) {
    if (bU.size >= Ma && !bU.has(bV)) {
      for (let [bX, bY] of bU) bW - bY > Rl && bU.delete(bX);
      bU.size >= Ma && bU.clear();
    }
    bU.set(bV, bW);
  }
  (bq.on("combat:hit", (bU) => {
    let bV = bn.self ? bn.self.id : 0;
    if (!bU || bV === 0 || bU.attackerId === 0) return;
    let bW = bn.nowMs || 0;
    if (bU.targetId === bV) bC(bx, bU.attackerId, bW);
    else {
      if (bU.attackerId !== bV) {
        let bX = bp.chars.get(bU.attackerId);
        bX && bX.kind === aW && bC(by, bU.targetId, bW);
      }
    }
  }),
    bq.on("combat:swing", (bU) => {
      let bV = bn.self ? bn.self.id : 0;
      bU &&
        bV !== 0 &&
        bU.targetId === bV &&
        bU.attackerId !== 0 &&
        bC(bx, bU.attackerId, bn.nowMs || 0);
    }),
    bq.on("target:far", (bU) => {
      bU &&
        (bw.on && bw.id === bU.id && bS(),
        bv.id === bU.id && (bv.id = 0),
        bs.on && bs.targetId === bU.id && (bs.on = !1));
    }),
    bq.on("scene:enter", () => {
      (bx.clear(), by.clear(), (bs.on = !1), (bv.id = 0), (bw.on = !1));
    }));
  let bD = bm.entry || ((bU) => (bn.skillBar && bn.skillBar.bar && bn.skillBar.bar[bU]) || null),
    bE = bm.use || ((bU) => bn.skillBar.use(bU)),
    bF = bm.driving || (() => !1);
  function bG(bU) {
    return bU.jumping === !0 || bU.status === ag;
  }
  function bH(bU, bV, bW) {
    let bX = bV.px - bU.px,
      bY = bV.py - bU.py;
    return bX * bX + bY * bY <= bW * bW;
  }
  function bI(bU, bV) {
    ((bs.on = !0), (bs.slot = bU), (bs.targetId = bV ? bV.id : 0), (bs.at = bn.nowMs || 0));
  }
  function bJ(bU) {
    ((bv.id = bU ? bU.id : 0), (bv.at = bn.nowMs || 0));
  }
  function bK(bU, bV) {
    if (bU && bn.canAttack(bU)) return bU;
    let bW = bp.target;
    return bW && bn.canAttack(bW) ? bW : bM(bV);
  }
  function bL(bU, bV) {
    if (bU && bn.canAttack(bU)) return bU;
    let bW = bp.target;
    return bV && bW && bn.canAttack(bW) ? bW : Ea(bp, bn);
  }
  function bM(bU) {
    let bV = bp.main;
    return (
      (bz.engageId = (bn.nowMs || 0) - bv.at <= yi ? bv.id : 0),
      (bz.now = bn.nowMs || 0),
      (bz.selfId = bn.self ? bn.self.id : 0),
      d(bp, bn, bU, bm.steerX(), bm.steerY(), bz, bV ? bV.dir : 0)
    );
  }
  function bN(bU, bV) {
    let bW = bp.main;
    if (!bW || !bn.canAct) return !1;
    let bX = bn.hitSkill ? bn.hitSkill.reachPx() : 50,
      bY = bK(bU, bX);
    if (!bY) {
      let bZ = bp.target;
      if (!bV && bZ && !bZ.dead && bZ.kind === aX && !bm.steering()) return (bn.interact(bZ), !0);
      if (!bV) {
        let c0 = bB(bZ);
        bA(c0 || gn, c0 ? 1 : 5);
      }
      return !1;
    }
    return (
      bp.target !== bY && bn.setTarget(bY),
      bG(bW)
        ? (bV || (bJ(bY), bI(ki, bY)), !bV)
        : bm.steering() && !bn.inHitReach(bW, bY)
          ? (bV || (bJ(bY), bA(Pa)), !1)
          : (bJ(bY), bm.pause(), bn.hitChar(bY), !0)
    );
  }
  function bO(bU, bV) {
    let bW = bp.main,
      bX = bD(bU);
    if (!bW || !bX || !bn.canAct) return !1;
    let bY = bX.known || null;
    return !bY || (bY.def.mode !== xi && bY.def.mode !== Ke)
      ? !bY || bY.def.mode !== Xl
        ? (bE(bU), !0)
        : !1
      : bP(bY, bV, bU);
  }
  function bP(bU, bV, bW) {
    let bX = bp.main;
    if (!bX || !bU || !bn.canAct || (bU.def.mode !== xi && bU.def.mode !== Ke)) return !1;
    if ((bn.nowMs || 0) < bU.cdEnd) return (bn.skillBar.cast(bU), !1);
    let bY = null;
    if (wa(bU.def)) {
      let bZ = bm.flash ? bm.flash() : null;
      if (((bY = bZ ? bL(bV, bZ.lock) : bK(bV, bU.def.range * 25)), !bY && bU.def.mode === Ke)) {
        let c0 = bB(bp.target);
        return (bA(c0 || (bn.skillBar.text ? bn.skillBar.text.needTarget : gn), c0 ? 1 : 5), !1);
      }
      bY && (bp.target !== bY && bn.setTarget(bY), bJ(bY));
    }
    return bG(bX)
      ? (typeof bn.skillBar.noteAutoPk == "function" && bn.skillBar.noteAutoPk(bY),
        bW < 0 ? !1 : (bI(bW, bY), !0))
      : bY && bU.def.mode === Ke && bm.steering() && !bH(bX, bY, bU.def.range * 25)
        ? (bA(Pa), !1)
        : (bm.pause(), bn.skillBar.cast(bU), !0);
  }
  function bQ(bU, bV) {
    if (bU - bs.at > Kl || !bn.canAct) {
      bs.on = !1;
      return;
    }
    if (bG(bV)) return;
    let bW = bs.slot,
      bX = (bs.targetId !== 0 && bp.chars.get(bs.targetId)) || null;
    if (bW !== ki) {
      let bY = bD(bW);
      if (bY && bY.known && bU < bY.known.cdEnd) return;
    }
    ((bs.on = !1),
      !(bs.targetId !== 0 && (!bX || bX.dead)) && (bW === ki ? bN(bX, !0) : bO(bW, bX)));
  }
  function bR(bU) {
    let bV = bn.skillBar;
    return (
      !bs.on &&
      !bn.autoAttack &&
      !(bV && bV.pending && bV.pending()) &&
      !bG(bU) &&
      (!bn.hitSkill || !bn.hitSkill.cooling || !bn.hitSkill.cooling())
    );
  }
  function bS() {
    ((bw.on = !1), (bw.id = 0), (bw.lostAt = 0));
  }
  function bT(bU) {
    let bV = bp.main;
    if (!bV) {
      bs.on = !1;
      return;
    }
    if ((bs.on && bQ(bU, bV), !(bU < bt.nextHoldAt))) {
      if (((bt.nextHoldAt = bU + _a), bw.on)) {
        let bW = bp.chars.get(bw.id);
        bW
          ? bW.dead
            ? bS()
            : ((bw.lostAt = 0),
              bp.target !== bW && bn.canAttack(bW) && bR(bV) && bn.setTarget(bW),
              bn.canAttack(bW) && bn.canAct && bR(bV) && !bF() && bN(bW, !0))
          : bw.lostAt === 0
            ? (bw.lostAt = bU)
            : bU - bw.lostAt > Bl && bS();
        return;
      }
      bt.held && bm.holdOn() && bR(bV) && !bF() && bN(null, !0);
    }
  }
  return {
    queue: bs,
    state: bt,
    engage: bv,
    lock: bw,
    hitMe: bx,
    byOther: by,
    attack: bN,
    cast: bO,
    castKnown: bP,
    update: bT,
    busy: bG,
    pick: bM,
    unlock: bS,
    attackDown() {
      return ((bt.held = !0), (bt.nextHoldAt = (bn.nowMs || 0) + _a), bN(null, !1));
    },
    attackUp() {
      bt.held = !1;
    },
    stickReleased() {
      let bU = bp.target,
        bV = bp.main;
      return !bV ||
        !bU ||
        bU.dead ||
        bU.id !== bv.id ||
        (bn.nowMs || 0) - bv.at > yi ||
        bw.on ||
        bU.kind !== aY ||
        !bn.canAttack(bU) ||
        !bn.canAct ||
        !bH(bV, bU, Dl)
        ? !1
        : bN(bU, !0);
    },
    lockOn(bU) {
      ((bw.on = !0), (bw.id = bU.id), (bw.lostAt = 0), (bt.nextHoldAt = 0));
    },
    far(bU) {
      let bV = bp.main,
        bW = bp.target,
        bX = bD(bU);
      return !bV || !bW || bW.dead || !bX || !bX.known || !wa(bX.known.def)
        ? !1
        : !bH(bV, bW, bX.known.def.range * 25);
    },
  };
}
var Yl = "Đóng",
  Ti = "Thiết lập",
  ql = "Lưu",
  P = {
    settings: "Cài đặt điều khiển, hiển thị và PK",
    move: "Kiểu đi",
    moveFree: "Tự do theo góc",
    moveDir8: "8 hướng",
    stick: "Cần điều khiển",
    stickFloat: "Hiện ở chỗ chạm",
    stickFixed: "Cố định",
    jump: "Chạm nhanh nút Khinh công",
    tiles: "\x20ô",
    zoom: "Tầm nhìn (chụm / mở hai ngón trên màn chơi cũng được)",
    hold: "Giữ nút Đánh",
    holdOn: "Đánh liên tục",
    holdOff: "Mỗi lần chạm một đòn",
    hand: "Tay thuận",
    handRight: "Tay phải bấm nút",
    handLeft: "Tay trái bấm nút",
    edit: "Sửa bố cục",
    editTitle: "Chỉnh bố cục: kéo nút / khung tới chỗ muốn đặt, chạm để chỉnh cỡ, độ rõ",
    dragOne: "Từng nút",
    dragGroup: "Cả cụm",
    stow: "Cất vào lưới",
    tray: "Bảng lưới",
    preset: "Bộ bố cục",
    none: "chưa chọn nút nào",
    size: "Cỡ nút",
    alpha: "Độ rõ",
    skill: "Chiêu ở ô này",
    empty: "Bỏ trống",
    reset: "Về mặc định",
    done: ql + " và thoát",
    pageControl: "Điều khiển",
    pageView: "Hiển thị",
    pagePk: "PK",
    text: "Cỡ chữ, giữ sáng màn hình",
    autoHide: "Khi đang giao tranh",
    autoHideOn: "Tự ẩn bớt giao diện",
    autoHideOff: "Giữ nguyên",
    focus: "Chế độ PK (ẩn hết giao diện phụ)",
    on: "Bật",
    off: "Tắt",
    blocks: "Các khối đang hiện (bấm để ẩn / hiện)",
    pkMode: "Chế độ PK",
    pkLock: "Khoá mục tiêu khi PK người",
    pkLockOn: "Tự đánh tiếp và bám theo",
    pkLockOff: "Mỗi lần chạm một đòn",
    pkAfk: "Đang treo máy mà bị người khác đánh",
    pkAfkGo: "Treo máy tiếp",
    pkPath: "Đang tự đi mà bị người khác đánh",
    pkPathGo: "Đi tiếp",
    pkStop: "Dừng và báo",
    pkCounter: "Dừng và phản công",
    chain: "Chuỗi chiêu PK (chạm nút Chuỗi chiêu để bật / tắt, giữ để cài)",
    chainSet: "Cài chuỗi chiêu",
    chainBasic: "Khi mọi chiêu của chuỗi đang hồi",
    chainBasicOn: "Đánh thường",
    chainBasicOff: "Đứng chờ",
  },
  La = [
    ["mobHideTask", "Nhiệm vụ"],
    ["mobHideEvents", "Nút sự kiện"],
    ["mobHideChat", "Chat"],
    ["mobHideMap", "Bản đồ nhỏ"],
    ["mobHideInfo", "Giờ / FPS / ping"],
    ["mobHideTeam", "Đồng đội"],
  ],
  Ia = ["Hòa bình", "Tổ đội", "Bang hội", "Toàn thể"],
  Vl = {
    joy: "Cần điều khiển",
    attack: "Nút Tấn Công",
    jump: "Nút Khinh Công",
    tab: "Nút khoá / đổi mục tiêu",
    pk: "Nút PK",
    pick: "Nút Nhặt",
    auto: "Nút Tự Đánh",
    ride: "Nút Ngựa",
    sit: "Nút Ngồi",
    fly: "Nút Khinh Công (cột trái)",
    m0: "Ô chiêu thú 1",
    m1: "Ô chiêu thú 2",
    m2: "Ô chiêu thú 3",
    m3: "Ô chiêu thú 4",
    m4: "Ô chiêu thú 5",
    act: "Nút Hành động",
    eye: "Nút chế độ PK",
    grid: "Nút lưới chức năng",
    chat: "Nút chat nhanh",
    buff: "Nút BUFF",
    pkf: "Nút PK tự đánh",
    bag: "Nút Hành trang",
    chain: "Nút Chuỗi chiêu",
    p0: "Ô thuốc sinh lực",
    p1: "Ô thuốc nội lực",
    pages: "Dải nút đổi trang chiêu",
    mail: "Nút Phi Cáp Truyền Thư",
    tuchoi: "Nút Tự chơi (nhiệm vụ ngày / tuần)",
  },
  bi = {
    self: "Khung nhân vật",
    map: "Bản đồ nhỏ",
    target: "Khung mục tiêu",
    quest: "Dải nhiệm vụ",
    chat: "Khung chat",
  },
  $l = {
    self: [".hud-self"],
    map: [".minimap-panel"],
    target: [".hud-target"],
    quest: [".task-tracker", ".tm-hud"],
    chat: [".chat-log", ".chat-bg", ".chat-tabs", ".chat-input-row"],
  },
  Oa = {
    skills: "Cụm chiêu",
    top: "Hàng nút trên",
    left: "Cột trái",
    mount: "Ô chiêu thú",
    joy: "Cần điều khiển",
  },
  zl = (bm) =>
    H(bm.id) >= 0
      ? "Ô chiêu " + (H(bm.id) + 1) + " của trang đang hiện"
      : Vl[bm.id] || (E(bm.id) && bm.el && bm.el.getAttribute("aria-label")) || bm.id,
  Zl = (bm) => bj("/res/data/ico_jpg/icon_" + (bm | 0) + ".jpg");
function Na(bm) {
  let { doc: bn, ui: bp, layer: bq, game: bs } = bm;
  function bv(c7, c8, c9) {
    let cb = bn.createElement(c7);
    return ((cb.className = c8), c9 !== void 0 && (cb.textContent = c9), cb);
  }
  function bw(c7, c8, c9 = "") {
    let cb = bv("div", "vl-btn " + c9, c7);
    return (cb.setAttribute("role", "button"), cb.addEventListener("click", c8), cb);
  }
  function bx(c7) {
    let c8 = bv("div", "vl-panel-x");
    return (
      c8.setAttribute("role", "button"),
      c8.setAttribute("aria-label", Yl),
      c8.addEventListener("click", (c9) => {
        (c9 && typeof c9.stopPropagation == "function" && c9.stopPropagation(), c7());
      }),
      c8
    );
  }
  function by(c7) {
    let c8 = bv("div", "vl-pp-row");
    return (c8.append(bv("div", "vl-pp-label", c7)), c8);
  }
  function bz(c7, c8, c9) {
    let cb = bv("div", "vl-pp-seg"),
      cd = c8.map((ce) => {
        let cf = bw(ce.text, () => c9(ce.value));
        return (cb.append(cf), cf);
      });
    return (
      c7.append(cb),
      (ce) => cd.forEach((cf, cg) => cf.classList.toggle("is-on", c8[cg].value === ce))
    );
  }
  function bA(c7, c8, c9, cb) {
    let cd = bn.createElement("input");
    ((cd.className = "vl-pp-range"),
      (cd.type = "range"),
      (cd.min = String(c8)),
      (cd.max = String(c9)),
      (cd.step = String(cb)));
    let ce = bv("div", "vl-pp-value");
    c7.append(cd, ce);
    let cf = () => {
      typeof cd.style.setProperty == "function" &&
        cd.style.setProperty("--vl-pp-fill", String((Number(cd.value) - c8) / (c9 - c8 || 1)));
    };
    return (cd.addEventListener("input", cf), { input: cd, out: ce, fill: cf });
  }
  function bB() {
    (bW(bF), bm.bus.emit("settings:open", { tab: "mobile" }));
  }
  function bC() {
    (bW(bF), bm.bus.emit("pkchain:open", {}));
  }
  let bD = null;
  function bE() {
    return {
      TEXT: P,
      TEXT_SETUP: Ti,
      BLOCKS: La,
      PK_MODES: Ia,
      opt: bm.opt,
      setOpt: bm.setOpt,
      pkMode: () => (bs.pk ? bs.pk.mode() : 0),
      setPkMode: (c7) => bs.pk && bs.pk.setMode(c7),
      openEdit: () => c5(),
      openSetup: bB,
      openChain: bC,
    };
  }
  let bF = null;
  bm.bus.on("pk:mode", () => {
    bF !== null && bF.mo && bF.sync();
  });
  function bG() {
    if (bD !== null && bD.caiDat) return bD.caiDat(bE());
    let c7 = bv("div", "vl-pad-panel vl-pad-settings hidden");
    (c7.append(bv("div", "vl-pp-title", P.settings)), c7.append(bx(() => bW(bF))));
    let c8 = [],
      c9 = bv("div", "vl-pp-row vl-pp-tabs"),
      cb = [
        bv("div", "vl-pp-page"),
        bv("div", "vl-pp-page hidden"),
        bv("div", "vl-pp-page hidden"),
      ],
      cd = (cy) => {
        (cb.forEach((cz, cA) => cz.classList.toggle("hidden", cA !== cy)), ce(cy));
      },
      ce = bz(
        c9,
        [
          { value: 0, text: P.pageControl },
          { value: 1, text: P.pageView },
          { value: 2, text: P.pagePk },
        ],
        cd,
      );
    (ce(0), c7.append(c9, ...cb));
    let cf = (cy, cz, cA, cB) => {
      let cC = by(cz),
        cD = bz(cC, cB, (cE) => bm.setOpt(cA, cE));
      (c8.push(() => cD(bm.opt(cA))), cb[cy].append(cC));
    };
    (cf(0, P.move, "padMove", [
      { value: 0, text: P.moveFree },
      { value: 1, text: P.moveDir8 },
    ]),
      cf(0, P.stick, "padStick", [
        { value: 0, text: P.stickFloat },
        { value: 1, text: P.stickFixed },
      ]));
    let cg = by(P.jump),
      ch = bA(cg, 6, 20, 1);
    (ch.input.addEventListener("input", () => {
      ch.out.textContent = ch.input.value + P.tiles;
    }),
      ch.input.addEventListener("change", () =>
        bm.setOpt("padJump", Math.round(Number(ch.input.value))),
      ),
      c8.push(() => {
        ((ch.input.value = String(bm.opt("padJump"))),
          (ch.out.textContent = bm.opt("padJump") + P.tiles),
          ch.fill());
      }),
      cb[0].append(cg),
      cf(0, P.hold, "padHold", [
        { value: 1, text: P.holdOn },
        { value: 0, text: P.holdOff },
      ]),
      cf(0, P.hand, "padHand", [
        { value: 0, text: P.handRight },
        { value: 1, text: P.handLeft },
      ]));
    let cj = by(P.text);
    (cj.append(bw(Ti, () => bB())), cb[1].append(cj));
    let ck = by(P.zoom),
      cm = bA(ck, ar[0], ar[ar.length - 1], ar[1] - ar[0]);
    (cm.input.setAttribute("aria-label", P.zoom),
      cm.input.addEventListener("input", () => {
        cm.out.textContent = cm.input.value + "%";
      }),
      cm.input.addEventListener("change", () =>
        bm.setOpt("mobZoom", Math.round(Number(cm.input.value))),
      ),
      c8.push(() => {
        ((cm.input.value = String(bm.opt("mobZoom"))),
          (cm.out.textContent = bm.opt("mobZoom") + "%"),
          cm.fill());
      }),
      cb[1].append(ck),
      cf(1, P.autoHide, "mobAutoHide", [
        { value: 1, text: P.autoHideOn },
        { value: 0, text: P.autoHideOff },
      ]),
      cf(1, P.focus, "mobFocus", [
        { value: 0, text: P.off },
        { value: 1, text: P.on },
      ]));
    let cp = by(P.blocks);
    cp.classList.add("vl-pp-wide");
    let cq = bv("div", "vl-pp-seg");
    for (let [cy, cz] of La) {
      let cA = bw(cz, () => bm.setOpt(cy, bm.opt(cy) === 1 ? 0 : 1));
      (c8.push(() => cA.classList.toggle("is-on", bm.opt(cy) !== 1)), cq.append(cA));
    }
    (cp.append(cq), cb[1].append(cp));
    let cr = by(P.pkMode);
    cr.classList.add("vl-pp-wide");
    let cs = bE(),
      cv = bz(
        cr,
        Ia.map((cB, cC) => ({ value: cC, text: cB })),
        cs.setPkMode,
      );
    (c8.push(() => cv(cs.pkMode())),
      cb[2].append(cr),
      cf(2, P.pkLock, "padPkLock", [
        { value: 1, text: P.pkLockOn },
        { value: 0, text: P.pkLockOff },
      ]),
      cf(2, P.pkAfk, "padPkAfk", [
        { value: 0, text: P.pkAfkGo },
        { value: 1, text: P.pkStop },
        { value: 2, text: P.pkCounter },
      ]),
      cf(2, P.pkPath, "padPkPath", [
        { value: 0, text: P.pkPathGo },
        { value: 1, text: P.pkStop },
        { value: 2, text: P.pkCounter },
      ]));
    let cw = by(P.chain);
    (cw.classList.add("vl-pp-wide"),
      cw.append(bw(P.chainSet, bC)),
      cb[2].append(cw),
      cf(2, P.chainBasic, "padChainBasic", [
        { value: 1, text: P.chainBasicOn },
        { value: 0, text: P.chainBasicOff },
      ]));
    let cx = bv("div", "vl-pp-row vl-pp-foot");
    return (
      cx.append(
        bw(P.edit, () => c5()),
        bw(Ti, () => bB()),
      ),
      c7.append(cx),
      bp.append(c7),
      bH(c7, { sync: () => c8.forEach((cB) => cB()), show: cd })
    );
  }
  function bH(c7, c8) {
    return (
      Object.defineProperty(c8, "mo", { get: () => !c7.classList.contains("hidden") }),
      Object.assign(c8, {
        root: c7,
        hien: () => c7.classList.remove("hidden"),
        an: () => c7.classList.add("hidden"),
      })
    );
  }
  let bI = null,
    bJ = null,
    bK = "",
    bL = !1,
    bM = {
      c: null,
      block: "",
      id: -1,
      ox: 0,
      oy: 0,
      sx: 0,
      sy: 0,
      bdx: 0,
      bdy: 0,
      members: [],
      centers: [],
    },
    bN = new Map(),
    bO = null,
    bP = {
      TEXT: P,
      PRESETS: 3,
      size: { min: Math.round(0.6 * 100), max: Math.round(1.7 * 100), step: 5 },
      alpha: { min: Math.round(0.25 * 100), max: Math.round(100), step: 5 },
      preset() {
        return bm.opt("padPreset");
      },
      setPreset(c7) {
        (bV(null), bm.setOpt("padPreset", c7));
      },
      setDrag(c7) {
        ((bL = !!c7), bI !== null && (bI.markDrag(bL), bU()));
      },
      setSize(c7, c8) {
        let c9 = Number(c7) / 100;
        (bJ
          ? ((bm.layout()[bJ.id].scale = c9), bm.place(bJ))
          : bK &&
            bm.blocks &&
            (v.find((cb) => cb.id === bK) || {}).scale &&
            ((bm.blocks()[bK].scale = Math.min(x, Math.max(w, c9))), bm.applyBlocks(), bY()),
          c8 && bm.save());
      },
      setAlpha(c7, c8) {
        let c9 = Number(c7) / 100;
        (bJ
          ? ((bm.layout()[bJ.id].alpha = c9), bm.place(bJ))
          : bK && bm.blocks && ((bm.blocks()[bK].alpha = Math.max(y, c9)), bm.applyBlocks()),
          c8 && bm.save());
      },
      save: () => bm.save(),
      stow() {
        bJ && bm.hide && bm.hide(bJ.id) && bV(null);
      },
      tray: () => bm.bus.emit("pad:tray", { toggle: !0 }),
      reset() {
        (bm.resetPreset(), bV(null), bY());
      },
      done: () => c6(),
    };
  function bQ() {
    if (bD !== null && bD.suaBoCuc) return bD.suaBoCuc(bP);
    let c7 = bv("div", "vl-pad-panel vl-pad-edit hidden"),
      c8 = bv("div", "vl-pp-title");
    (c8.append(bv("span", "vl-pp-tfull", P.editTitle), bv("span", "vl-pp-tshort", P.edit)),
      c7.append(c8));
    let c9 = by(P.preset),
      cb = [];
    for (let cv = 0; cv < 3; cv++) cb.push({ value: cv, text: String(cv + 1) });
    let cd = bz(c9, cb, bP.setPreset),
      ce = bv("div", "vl-pp-value vl-pp-name", P.none);
    c9.append(ce);
    let cf = bv("div", "vl-pp-row"),
      cg = bz(
        cf,
        [
          { value: !1, text: P.dragOne },
          { value: !0, text: P.dragGroup },
        ],
        bP.setDrag,
      );
    cg(!1);
    let ch = by(P.size),
      cj = bA(ch, bP.size.min, bP.size.max, bP.size.step),
      ck = by(P.alpha),
      cm = bA(ck, bP.alpha.min, bP.alpha.max, bP.alpha.step);
    (cj.input.addEventListener("input", () => {
      ((cj.out.textContent = cj.input.value + "%"), bP.setSize(cj.input.value, !1));
    }),
      cm.input.addEventListener("input", () => {
        ((cm.out.textContent = cm.input.value + "%"), bP.setAlpha(cm.input.value, !1));
      }),
      cj.input.addEventListener("change", () => bm.save()),
      cm.input.addEventListener("change", () => bm.save()));
    let cp = by(P.skill);
    cp.classList.add("vl-pp-pick");
    let cq = bv("div", "vl-pp-skills");
    cp.append(cq);
    let cr = bv("div", "vl-pp-row vl-pp-foot"),
      cs = bw(P.stow, bP.stow);
    return (
      cr.append(cs, bw(P.tray, bP.tray), bw(P.reset, bP.reset), bw(P.done, bP.done)),
      c7.append(c9, cf, ch, ck, cr, cp),
      bp.append(c7),
      bH(c7, {
        markDrag: cg,
        sync() {
          (cd(bm.opt("padPreset")), bU());
        },
        hienChon(cw) {
          ((ce.textContent = cw.label),
            (cj.input.value = String(cw.size)),
            (cm.input.value = String(cw.alpha)),
            (cj.out.textContent = cw.size + "%"),
            (cm.out.textContent = cw.alpha + "%"),
            cj.fill(),
            cm.fill(),
            (cj.input.disabled = cw.sizeOff),
            cs.classList.toggle("hidden", !cw.stow),
            cp.classList.toggle("hidden", cw.slot < 0));
        },
        veChieu(cw, cx) {
          cq.replaceChildren();
          for (let cy of cw) {
            let cz = bn.createElement("img");
            ((cz.className = "vl-pp-skill"),
              (cz.alt = cy.name),
              (cz.draggable = !1),
              (cz.src = cy.icon),
              cz.classList.toggle("is-on", cy.on),
              cz.addEventListener("click", cy.pick),
              cq.append(cz));
          }
          cx && cq.append(bw(P.empty, cx));
        },
      })
    );
  }
  function bR(c7) {
    let c8 = bs.skills ? bs.skills.model : null,
      c9 = bs.skillBar;
    if (!c8 || !c9 || typeof c9.place != "function") {
      bI.veChieu([], null);
      return;
    }
    let cb = I(bm.page ? bm.page() : 0, c7),
      cd = cb.extra >= 0 ? "padX" + cb.extra : "",
      ce = cb.bar >= 0 && c9.bar ? c9.bar[cb.bar] : null,
      cf = cd ? bm.opt(cd) : 0,
      cg = typeof c9.coupleList == "function" ? c9.coupleList() : [],
      ch = [];
    for (let cj of s(
      [...c8.known.values(), ...cg].filter((ck) => ck.def.mode !== 2 && ck.def.icon > 0),
    )) {
      let ck = cj.def.id;
      ch.push({
        id: ck,
        name: cj.def.name,
        icon: Zl(cj.def.icon),
        on: !!(ce && ce.known === cj) || (cf > 0 && cf === ck),
        pick() {
          (r(c9, bm.opt, bm.setOpt, cb.bar >= 0 ? cb.bar : 10 + cb.extra, ck), bT(c7));
        },
      });
    }
    bI.veChieu(ch, () => {
      (cd ? bm.setOpt(cd, 0) : c9.clear(cb.bar + 1), bT(c7));
    });
  }
  let bS = 0;
  function bT(c7) {
    (clearTimeout(bS),
      (bS = setTimeout(() => {
        bI !== null && bJ !== null && H(bJ.id) === c7 && bR(c7);
      }, 400)));
  }
  function bU() {
    let c7 = bJ,
      c8 = c7 ? bm.layout()[c7.id] : null,
      c9 = !c7 && bK && bm.blocks ? bm.blocks()[bK] : null,
      cb = c9 ? v.find((cf) => cf.id === bK) : null,
      cd = P.none;
    if (c7) {
      let cf = bL ? u(c7.id) : "";
      cd = zl(c7) + (cf && Oa[cf] ? "\x20(" + Oa[cf] + ")" : "");
    } else c9 && (cd = bi[bK] || bK);
    let ce = c7 ? H(c7.id) : -1;
    (bI.hienChon({
      label: cd,
      slot: ce,
      selected: !!(c7 || c9),
      size: c8 ? Math.round(c8.scale * 100) : c9 ? Math.round(c9.scale * 100) : 100,
      alpha: c8 ? Math.round(c8.alpha * 100) : c9 ? Math.round(c9.alpha * 100) : 100,
      sizeOff: !!cb && !cb.scale,
      stow: !!(c7 && G(c7.id)),
    }),
      ce >= 0 && bR(ce));
  }
  function bV(c7, c8 = "") {
    (bJ !== null && bJ.el.classList.remove("is-sel"),
      bK && bN.has(bK) && bN.get(bK).classList.remove("is-sel"),
      (bJ = c7),
      (bK = c7 ? "" : c8),
      c7 !== null && c7.el.classList.add("is-sel"),
      bK && bN.has(bK) && bN.get(bK).classList.add("is-sel"),
      bI !== null && bU());
  }
  function bW(c7) {
    c7 !== null && c7.an();
  }
  function bX(c7) {
    let c8 = bp.getBoundingClientRect(),
      c9 = 1 / 0,
      cb = 1 / 0,
      cd = -1 / 0,
      ce = -1 / 0,
      cf = bn.defaultView || (typeof window < "u" ? window : null);
    for (let cg of $l[c7].flatMap((ch) => [...bp.querySelectorAll(ch)])) {
      let ch = cg.getBoundingClientRect(),
        cj = cf && typeof cf.getComputedStyle == "function" ? cf.getComputedStyle(cg) : null;
      !(ch.width > 0 && ch.height > 0) ||
        (cj && cj.visibility === "hidden") ||
        ((c9 = Math.min(c9, ch.left)),
        (cb = Math.min(cb, ch.top)),
        (cd = Math.max(cd, ch.left + ch.width)),
        (ce = Math.max(ce, ch.top + ch.height)));
    }
    return c9 < cd && cb < ce ? { x: c9 - c8.left, y: cb - c8.top, w: cd - c9, h: ce - cb } : null;
  }
  function bY() {
    for (let [c7, c8] of bN) {
      let c9 = bX(c7);
      (c8.classList.toggle("hidden", c9 === null),
        c9 &&
          ((c8.style.left = Math.round(c9.x) + "px"),
          (c8.style.top = Math.round(c9.y) + "px"),
          (c8.style.width = Math.round(c9.w) + "px"),
          (c8.style.height = Math.round(c9.h) + "px")));
    }
  }
  function bZ() {
    if (!(!bm.blocks || bN.size > 0))
      for (let c7 of v) {
        let c8 = bv("div", "vl-blk hidden vl-raw");
        (c8.setAttribute("role", "button"),
          c8.setAttribute("aria-label", bi[c7.id]),
          c8.append(bv("div", "vl-blk-name", bi[c7.id])),
          c8.addEventListener("pointerdown", (c9) => {
            bV(null, c7.id);
            let cb = bm.blocks()[c7.id];
            ((bM.c = null),
              (bM.block = c7.id),
              (bM.id = c9.pointerId),
              (bM.sx = c9.clientX),
              (bM.sy = c9.clientY),
              (bM.bdx = cb.dx),
              (bM.bdy = cb.dy),
              c1(c8, c9));
          }),
          c8.addEventListener("pointermove", (c9) => c3(c9)),
          c8.addEventListener("pointerup", (c9) => c4(c9)),
          c8.addEventListener("pointercancel", (c9) => c4(c9)),
          bN.set(c7.id, c8),
          bp.append(c8));
      }
  }
  function c0(c7) {
    for (let c8 of bN.values()) c8.classList.toggle("is-edit", c7);
    c7 && bY();
  }
  function c1(c7, c8) {
    if (typeof c7.setPointerCapture == "function")
      try {
        c7.setPointerCapture(c8.pointerId);
      } catch {}
    typeof c8.preventDefault == "function" && c8.preventDefault();
  }
  function c2() {
    let c7 = bm.fit() > 0 ? bm.fit() : 1;
    return (bm.scale() > 0 ? bm.scale() : 1) / c7;
  }
  function c3(c7) {
    if (c7.pointerId !== bM.id) return;
    if (bM.block) {
      let cf = bm.scale() > 0 ? bm.scale() : 1,
        cg = bm.blocks()[bM.block];
      ((cg.dx = Math.round(bM.bdx + (c7.clientX - bM.sx) * cf)),
        (cg.dy = Math.round(bM.bdy + (c7.clientY - bM.sy) * cf)),
        bm.applyBlocks(),
        bY());
      return;
    }
    let c8 = bM.c;
    if (c8 === null) return;
    let c9 = c2(),
      cb = bq.getBoundingClientRect(),
      cd = cb.width * c9,
      ce = cb.height * c9;
    if (bM.members.length > 1) {
      let ch = T(bM.centers, (c7.clientX - bM.sx) * c9, (c7.clientY - bM.sy) * c9, cd, ce);
      for (let cj = 0; cj < bM.members.length; cj++) {
        let ck = bM.members[cj];
        (S(
          bm.layout()[ck.id],
          bM.centers[cj].x + ch.dx,
          bM.centers[cj].y + ch.dy,
          cd,
          ce,
          bm.flip(),
        ),
          bm.place(ck));
      }
      return;
    }
    (S(
      bm.layout()[c8.id],
      (c7.clientX - bM.ox - cb.left) * c9,
      (c7.clientY - bM.oy - cb.top) * c9,
      cd,
      ce,
      bm.flip(),
    ),
      bm.place(c8));
  }
  function c4(c7) {
    if (c7.pointerId !== bM.id) return;
    let c8 = bM.c,
      c9 = c8 !== null && bM.members.length <= 1;
    ((bM.c = null),
      (bM.block = ""),
      (bM.id = -1),
      (bM.members = []),
      (bM.centers = []),
      c9 && bO !== null && bO(c7.clientX, c7.clientY) && bm.hide && bm.hide(c8.id) && bV(null),
      bm.save());
  }
  function c5() {
    (bW(bF),
      !(typeof bm.openPageEditor == "function" && bm.openPageEditor()) &&
        (bI === null && (bI = bQ()),
        bZ(),
        bm.setEditing(!0),
        bV(null),
        bI.sync(),
        bI.hien(),
        c0(!0)));
  }
  function c6() {
    (bV(null),
      (bM.c = null),
      (bM.block = ""),
      (bM.id = -1),
      bm.save(),
      bW(bI),
      c0(!1),
      bm.setEditing(!1));
  }
  return {
    get editing() {
      return bI !== null && bI.mo;
    },
    get selected() {
      return bJ;
    },
    get selectedBlock() {
      return bK;
    },
    setDragGroup(c7) {
      ((bL = !!c7), bI !== null && bI.markDrag(bL));
    },
    setTrayHit(c7) {
      bO = typeof c7 == "function" ? c7 : null;
    },
    openEdit: c5,
    closeEdit: c6,
    select: bV,
    placeFrames: bY,
    settingsApi: bE,
    setView(c7) {
      bD = c7 || null;
    },
    toggleSettings(c7) {
      if (this.editing) {
        c6();
        return;
      }
      (bF === null && (bF = bG()),
        c7 !== void 0 && bF.show(c7),
        bF.sync(),
        bF.mo ? bF.an() : bF.hien());
    },
    sync() {
      (bF !== null && bF.mo && bF.sync(), bI !== null && bI.mo && (bI.sync(), bY()));
    },
    editStart(c7, c8) {
      bV(c7);
      let c9 = c7.el.getBoundingClientRect();
      ((bM.c = c7),
        (bM.block = ""),
        (bM.id = c8.pointerId),
        (bM.ox = c8.clientX - (c9.left + c9.width / 2)),
        (bM.oy = c8.clientY - (c9.top + c9.height / 2)),
        (bM.sx = c8.clientX),
        (bM.sy = c8.clientY),
        (bM.members = [c7]),
        (bM.centers = []));
      let cb = bL ? u(c7.id) : "";
      if (cb) {
        let cd = c2(),
          ce = bq.getBoundingClientRect(),
          cf = ce.width * cd,
          cg = ce.height * cd,
          ch = bm.layout(),
          cj = Object.values(bm.ctl).filter(
            (ck) =>
              ck &&
              ck.el &&
              u(ck.id) === cb &&
              ch[ck.id] &&
              ch[ck.id].on !== !1 &&
              !ck.el.classList.contains("hidden"),
          );
        ((bM.members = cj.length > 0 ? cj : [c7]),
          (bM.centers = bM.members.map((ck) => R(ch[ck.id], cf, cg, bm.flip(), { x: 0, y: 0 }))));
      }
      c1(c7.el, c8);
    },
    editMove(c7) {
      c3(c7);
    },
    editEnd(c7) {
      c4(c7);
    },
  };
}
var Ai = 8000,
  Jl = 1500,
  Ql = 20000,
  tc = " đang tấn công bạn!",
  Ha = 16727088,
  ec = 16757575;
function Ka(bm, bn) {
  return bm.hasTeam() && !bm.sameTeam(bn) ? 1 : bm.hasGuild() && !bm.sameGuild(bn) ? 2 : 3;
}
function Ra(bm) {
  let { game: bn, scene: bp, bus: bq, combat: bs } = bm,
    bt = { id: 0, name: "", at: 0 },
    bv = { id: 0, until: 0 },
    bw = { mode: -1, set: -1, quietAt: 0 },
    bx = { hitMe: bs.hitMe, now: 0 },
    by = !1;
  function bz(bH, bI) {
    bq.emit("notice", bI ? { type: 1, text: bH, noi: !0 } : { type: 1, text: bH });
  }
  let bA = () => bn.nowMs || 0,
    bB = () => bn.pk || null;
  function bC(bH) {
    (bp.target !== bH && bn.setTarget(bH),
      bm.opt("padPkLock") === 1 && bs.lockOn(bH),
      (bw.quietAt = 0),
      bs.attack(bH, !1));
  }
  function bD(bH) {
    let bI = bB();
    if (
      !bH ||
      bH.dead ||
      bH.kind !== aW ||
      bH.isSelf ||
      bH === bp.main ||
      !bI ||
      !bp.main ||
      bI.sameTeam(bH) ||
      bI.sameGuild(bH)
    )
      return !1;
    let bJ = typeof bI.blockReason == "function" ? bI.blockReason(bH) : "";
    if (bJ) return (bp.target !== bH && bn.setTarget(bH), bz(bJ), !1);
    let bK = bn.auto;
    return (
      bK && bK.state && bK.state.isStart && typeof bK.stop == "function" && bK.stop(),
      typeof bn.canHitPlayer == "function" && !bn.canHitPlayer(bH) && !bI.locked()
        ? (bw.mode < 0 && (bw.mode = bI.mode()),
          (bw.set = Ka(bI, bH)),
          bI.setMode(bw.set),
          (bv.id = bH.id),
          (bv.until = bA() + Jl),
          bp.target !== bH && bn.setTarget(bH),
          !0)
        : (bC(bH), !0)
    );
  }
  (bq.on("pk:mode", (bH) => {
    if (
      (bw.mode >= 0 && bH && bH.mode !== bw.set && ((bw.mode = -1), (bw.quietAt = 0)), bv.id === 0)
    )
      return;
    let bI = bp.chars.get(bv.id),
      bJ =
        bA() <= bv.until &&
        bI &&
        !bI.dead &&
        typeof bn.canHitPlayer == "function" &&
        bn.canHitPlayer(bI);
    ((bv.id = 0), bJ && bC(bI));
  }),
    bq.on("pk:refuse", (bH) => {
      (bH && bs.lock.on && bs.lock.id === bH.id && bs.unlock(),
        bH && bv.id === bH.id && (bv.id = 0));
    }),
    bq.on("scene:enter", () => {
      ((bt.id = 0), (bv.id = 0));
    }));
  function bE(bH) {
    return bH.moving === !0 && !bn.keyWalking && !bn.autoAttack && !bm.steering() && !bH.jumping;
  }
  function bF(bH) {
    let bI = bA(),
      bJ = bt.id !== bH.id || bI - bt.at > Ai;
    if (((bt.id = bH.id), (bt.name = bH.name || ""), (bt.at = bI), (bw.quietAt = 0), !bJ)) return;
    bz(bt.name + tc, !0);
    let bK = bp.main,
      bL = bn.auto;
    if (bL && bL.state && bL.state.isStart) {
      let bM = bm.opt("padPkAfk");
      (bM >= 1 && typeof bL.stop == "function" && bL.stop(), bM === 2 && bD(bH));
    } else {
      if (bK && bE(bK)) {
        let bN = bm.opt("padPkPath");
        (bN >= 1 && typeof bn.haltRoute == "function" && bn.haltRoute(), bN === 2 && bD(bH));
      }
    }
  }
  function bG(bH) {
    let bI = bn.self ? bn.self.id : 0;
    if (!bH || bI === 0 || bH.targetId !== bI || bH.attackerId === 0 || bH.attackerId === bI)
      return;
    let bJ = bp.chars.get(bH.attackerId);
    bJ && bJ.kind === aW && !bJ.dead && bF(bJ);
  }
  return (
    bq.on("combat:swing", bG),
    bq.on("combat:hit", bG),
    {
      threat: bt,
      pending: bv,
      restore: bw,
      engage: bD,
      counterMode: Ka,
      get alert() {
        return by;
      },
      tap() {
        let bH = bA(),
          bI = bs.lock;
        if (by && !(bI.on && bI.id === bt.id)) {
          let bK = bp.chars.get(bt.id);
          if (bK && bD(bK)) return !0;
        }
        bx.now = bH;
        let bJ = g(bp, bn, bm.steerX(), bm.steerY(), bx, bI.on ? bI.id : 0);
        return bJ ? bD(bJ) : (bI.on || bz(gn), !1);
      },
      aimAt(bH) {
        return e(bp, bn, bH, f / 1.4, aW);
      },
      release() {
        (bs.unlock(), (bv.id = 0));
      },
      update(bH) {
        bv.id !== 0 && bH > bv.until && (bv.id = 0);
        let bI = !1;
        if (bt.id !== 0) {
          let bJ = bp.chars.get(bt.id);
          bJ && !bJ.dead && bH - bt.at <= Ai
            ? (bI = !0)
            : ((bJ && bJ.dead) || bH - bt.at > Ai * 2) && (bt.id = 0);
        }
        if ((bI !== by && ((by = bI), bm.onAlert(bI)), bw.mode >= 0)) {
          let bK = bB();
          bI || bs.lock.on || bv.id !== 0
            ? (bw.quietAt = 0)
            : bw.quietAt === 0
              ? (bw.quietAt = bH)
              : bH - bw.quietAt >= Ql &&
                (bK && !bK.locked() && bK.mode() !== bw.mode && bK.setMode(bw.mode),
                (bw.mode = -1),
                (bw.quietAt = 0));
        }
      },
      draw(bH) {
        let bI = bp.main;
        if (bI) {
          if (by) {
            let bJ = bp.chars.get(bt.id);
            bJ && (i(bH, bJ.px, bJ.py, Ha), j(bH, bI.px, bI.py, bJ.px, bJ.py, Ha));
          }
          if (bs.lock.on && !(by && bs.lock.id === bt.id)) {
            let bK = bp.chars.get(bs.lock.id);
            bK && i(bH, bK.px, bK.py, ec);
          }
        }
      },
    }
  );
}
var sc = 10,
  Li = 40,
  Ei = 351,
  oc = 8,
  ac = 10,
  rc = 400,
  lc = 220,
  cc = 14,
  uc = 250,
  hc = 700,
  fc = 6000,
  pc = 9000,
  dc = 2500,
  gc = 100,
  mc = 1000,
  _i = 20,
  kc = 1500,
  yc = 3310,
  Da = 3317,
  xc = 3312,
  Tc = 3315,
  bc = 3318,
  Ac = 3311,
  Sc = 50001,
  xe = (bm) => bj("/res/data/ico_jpg/icon_" + (bm | 0) + ".jpg"),
  Ec = bj("/art/program526/skin/ui.tse/ui.main.function.backpack.png"),
  _c = be("img/brand/thu-up@2x.png"),
  Mc = be("img/brand/tro-chien-up@2x.png"),
  wc = bj("/art/program526/skin/ui.tse/ui.main.map.button.show.up.png"),
  Pc = bj("/art/program526/skin/ui.tse/ui.button.pk.all.up.png"),
  vc = bj("/art/program526/skin/ui.tse/ui.button.lock.up.png"),
  Cc = bj("/art/program526/skin/ui.tse/ui.main.map.button.jing.up.png"),
  Lc = bj("/art/program526/skin/skin.tse/ui.button.page.previous.up.png"),
  Ic = bj("/art/program526/skin/ui.tse/ui.main.function.study.png"),
  Oc = "Hủy",
  Nc = "Chọn nhanh mục tiêu",
  Hc = "Nhặt nhanh",
  Kc = "Tấn Công",
  Mi = "Khinh Công",
  Rc = "Tự Đánh",
  Dc = "Cưỡi Ngựa",
  Bc = "Ngồi Thiền",
  Xc = "Không có chỗ đáp",
  wi = "Không có mục tiêu ở phía đó",
  Uc = "PK",
  Ba = "Phản công",
  Fc = "Chế độ PK: ẩn giao diện",
  Gc = "Chiêu thú ",
  Wc = "Trang chiêu",
  jc = "Trang ",
  Yc = ["Thuốc sinh lực", "Thuốc nội lực", "Thuốc thể lực"],
  qc = "Mọi chức năng",
  Vc = "Chat nhanh",
  $c = "BUFF",
  zc = "Hành động",
  Zc = "Hành trang",
  Jc = "Phi Cáp Truyền Thư",
  Qc = "Trợ Chiến",
  tu = "Phi cáp tới",
  eu = "Đã khoá mục tiêu",
  nu = "Bỏ khoá mục tiêu",
  iu = "Khoá mục tiêu: giữ đúng kẻ đang chọn, không tự đổi sang kẻ khác. Chạm lần nữa để bỏ khoá",
  su = "Chưa học võ công hỗ trợ nào",
  Fa = "Chuỗi chiêu",
  ou = "PK: tự đánh theo phím tắt hoặc combo",
  au = "Màn hình đã đủ nút, hãy cất bớt vào nút lưới",
  ru = "Khoá mục tiêu",
  lu = "Ẩn / hiện ô kỹ năng",
  Xa = "Chuyển trang giao diện",
  cu = "Quay lại màn chơi",
  Pi = {
    fly: "Khinh Công",
    sit: "Ngồi",
    act: "Hành động",
    ride: "Ngựa",
    bag: "Hành trang",
    auto: "Tự đánh",
    buff: "BUFF",
    tc: "Trợ Chiến",
    chain: Fa,
  },
  vi = Object.freeze([52006, 52007, 52008, 52009]),
  uu = 350,
  hu = 6000,
  fu = 450,
  Ii = Object.freeze([
    [30100, 30199],
    [30200, 30299],
    [30300, 30399],
  ]),
  Ci = [
    ["mobHideTask", "vl-hide-task"],
    ["mobHideEvents", "vl-hide-events"],
    ["mobHideChat", "vl-hide-chat"],
    ["mobHideMap", "vl-hide-map"],
    ["mobHideInfo", "vl-hide-info"],
    ["mobHideTeam", "vl-hide-team"],
  ],
  Ga = [1, 1, 0, -1, -1, -1, 0, 1],
  Wa = [0, 1, 1, 1, 0, -1, -1, -1],
  Oi = class {
    constructor(bm = {}) {
      ((this.setKeys = bm.setKeys || (() => {})),
        (this.setVector = bm.setVector || (() => {})),
        (this.scale = bm.scale || (() => 1)),
        (this.free = !1),
        (this.aimOnly = !1),
        (this.id = -1),
        (this.cx = 0),
        (this.cy = 0),
        (this.vx = 0),
        (this.vy = 0),
        (this.sector = -1),
        (this.dx = 0),
        (this.dy = 0),
        (this.ux = 0),
        (this.uy = 0),
        (this.nudged = !1),
        (this.nx = 0),
        (this.ny = 0),
        (this.pushed = !1),
        (this.bounds = null));
    }
    ["dip"]() {
      let bm = this.scale();
      return 1 / (bm > 0 ? bm : 1);
    }
    get ["active"]() {
      return this.id !== -1;
    }
    get ["steering"]() {
      return this.sector !== -1 && !this.aimOnly;
    }
    ["start"](bm, bn, bp, bq = bn, bs = bp, bt = null) {
      return this.id !== -1
        ? !1
        : ((this.id = bm),
          (this.cx = bq),
          (this.cy = bs),
          (this.bounds = bt),
          (this.nx = bn),
          (this.ny = bp),
          (this.nudged = !1),
          (this.pushed = !1),
          this.apply(bn, bp),
          !0);
    }
    ["move"](bm, bn, bp) {
      return bm !== this.id ? !1 : (this.apply(bn, bp), !0);
    }
    ["end"](bm) {
      return bm !== this.id ? !1 : (this.reset(), !0);
    }
    ["reset"]() {
      ((this.id = -1), (this.vx = 0), (this.vy = 0), (this.nudged = !1), this.setSector(-1, 0, 0));
    }
    ["apply"](bm, bn) {
      let bp = this.dip(),
        bq = bm - this.cx,
        bs = bn - this.cy,
        bt = Math.hypot(bq, bs),
        bv = Li * bp;
      if (bt > bv) {
        let bA = (bt - bv) / bt,
          bB = this.cx + bq * bA,
          bC = this.cy + bs * bA,
          bD = this.bounds;
        (bD !== null &&
          ((bB = Math.min(Math.max(bB, bD.x0), bD.x1)),
          (bC = Math.min(Math.max(bC, bD.y0), bD.y1))),
          (this.cx = bB),
          (this.cy = bC),
          (bq = bm - bB),
          (bs = bn - bC));
        let bE = Math.hypot(bq, bs);
        bE > bv && ((bq *= bv / bE), (bs *= bv / bE));
      }
      ((this.vx = bq), (this.vy = bs));
      let bw = sc * bp * (this.sector === -1 ? 1 : 0.6),
        bx = -1;
      if (Math.min(bt, bv) >= bw) {
        let bF = (Math.atan2(bs, bq) * 180) / Math.PI;
        if (
          ((bx = ((Math.round(bF / 45) % 8) + 8) % 8), this.sector !== -1 && bx !== this.sector)
        ) {
          let bG = Math.abs(bF - this.sector * 45) % 360;
          (bG > 180 && (bG = 360 - bG), bG <= 22.5 + oc && (bx = this.sector));
        }
      }
      let by = ac * bp;
      (bm - this.nx) * (bm - this.nx) + (bn - this.ny) * (bn - this.ny) >= by * by &&
        ((this.nx = bm), (this.ny = bn), (this.nudged = !0));
      let bz = Math.hypot(bq, bs);
      this.setSector(
        bx,
        bx === -1 || !(bz > 0) ? 0 : bq / bz,
        bx === -1 || !(bz > 0) ? 0 : bs / bz,
      );
    }
    ["setSector"](bm, bn, bp) {
      let bq = bm !== this.sector;
      if (this.aimOnly) {
        ((this.sector = bm), (this.ux = bn), (this.uy = bp), bm !== -1 && (this.pushed = !0));
        return;
      }
      (bq &&
        ((this.sector = bm),
        (this.dx = bm === -1 ? 0 : Ga[bm]),
        (this.dy = bm === -1 ? 0 : Wa[bm]),
        bm !== -1 && (this.pushed = !0)),
        this.free
          ? (bn !== this.ux || bp !== this.uy) &&
            ((this.ux = bn), (this.uy = bp), this.setVector(bn, bp))
          : ((this.ux = bn), (this.uy = bp), bq && this.setKeys(this.dx, this.dy)));
    }
    ["takeNudge"]() {
      let bm = this.nudged;
      return ((this.nudged = !1), bm);
    }
  };
function Ua(bm, bn = { x: 0, y: 0 }) {
  let bp = (((bm & 7) * 45 + 90) * Math.PI) / 180;
  return (
    (bn.x = Math.round(Math.cos(bp) * 1000) / 1000),
    (bn.y = Math.round(Math.sin(bp) * 1000) / 1000),
    bn
  );
}
var pu = 384,
  du = 844;
function gu(bm, bn) {
  if (!(bm > 0) || !(bn > 0)) return 1;
  let bp = Math.max(0.86, Math.min(1, bn / pu, bm / du));
  return Math.floor(bp * 1000) / 1000;
}
function mu(bm, bn, bp, bq) {
  let [bs, bt] = Ii[bm] || [1, 0],
    bv = new Map();
  for (let by of bn)
    by && by.id >= bs && by.id <= bt && bv.set(by.id, (bv.get(by.id) || 0) + by.count);
  let bw = 0,
    bx = -1;
  for (let [bz, bA] of bv) {
    let bB = bp(bz),
      bC = bB && bB.limitGrade > 0 ? bB.limitGrade : 0;
    bC > bq || ((bC > bx || (bC === bx && bA > bv.get(bw))) && ((bw = bz), (bx = bC)));
  }
  return bw;
}
function ku(bm) {
  return bm >= 10 ? String(Math.ceil(bm / 10)) : "0." + bm;
}
function Wf(bm) {
  let { doc: bp, win: bq, ui: bv, game: bw, scene: bx, bus: by, keys: bz } = bm,
    bA = bm.scale || (() => 1),
    bB = bm.storage || null,
    bC = bp.documentElement,
    bD = (eY, eZ, f0) => {
      typeof bm.menu == "function" && bm.menu(eY, eZ, f0);
    },
    bE = {
      padMove: 0,
      padStick: 0,
      padJump: 14,
      padHold: 1,
      padHand: 0,
      padPreset: 0,
      padPkAfk: 0,
      padPkPath: 1,
      padPkLock: 1,
      padPkSrc: 0,
      padPkJump: 1,
      padPkFind: 1,
      mobText: 100,
      mobFocus: 0,
      mobAutoHide: 1,
      mobHideTask: 0,
      mobHideEvents: 1,
      mobHideChat: 0,
      mobHideMap: 0,
      mobHideInfo: 0,
      mobHideTeam: 0,
      padPage: 0,
      padPot0: 0,
      padPot1: 0,
      padPot2: 0,
      mobZoom: as,
    };
  for (let eY = 0; eY < 10; eY++) bE["padX" + eY] = 0;
  for (let eZ = 0; eZ < m; eZ++) {
    for (let f0 = 0; f0 < n; f0++) bE[o(eZ, f0)] = 0;
    ((bE["padCG" + eZ] = 0), (bE["padCU" + eZ] = 4));
  }
  ((bE.padCP = 3), (bE.padChain = 0), (bE.padChainBasic = 1));
  function bF(f1) {
    let f2 = bw.settings,
      f3 = f2 && typeof f2.get == "function" ? f2.get(f1) : void 0;
    return typeof f3 == "number" ? f3 : bE[f1];
  }
  function bG(f1, f2) {
    bE[f1] = f2;
    let f3 = bw.settings;
    (f3 && typeof f3.set == "function" && f3.set(f1, f2)) || ej();
  }
  let bH = "",
    bI = 0,
    bJ = L(bB, bH, bI),
    bK = 1,
    bL = !1,
    bM = null,
    bN = null,
    bO = () => Math.min(bJ.presets.length - 1, Math.max(0, bF("padPreset"))),
    bP = () => (bM !== null ? bM.ctl : bJ.presets[bO()]),
    bQ = () => bJ.blocks[bO()],
    bR = () =>
      bM !== null
        ? bN !== null && typeof bN.save == "function"
          ? bN.save() !== !1
          : !1
        : M(bB, bH, bJ, bI),
    bS = () => bF("padHand") === 1,
    bT = () => Math.min(3, Math.max(0, bF("padPage") | 0)),
    bU = Array.from({ length: 10 }, (f1, f2) => "padX" + f2),
    bV = bU.map(() => ({ known: null }));
  function bW(f1) {
    let f2 = I(bT(), f1),
      f3 = bw.skillBar;
    if (f2.bar >= 0) return (f3 && f3.bar && f3.bar[f2.bar]) || null;
    let f4 = bF(bU[f2.extra]),
      f5 = f4 > 0 && f3 && typeof f3.known == "function" ? f3.known(f4) : null;
    if (!f5) return null;
    let f6 = bV[f2.extra];
    return ((f6.known = f5), f6);
  }
  function bX(f1) {
    let f2 = I(bT(), f1),
      f3 = bw.skillBar;
    if (f3) {
      if (f2.bar >= 0) f3.use(f2.bar);
      else {
        let f4 = bW(f1);
        f4 && f4.known && f3.cast(f4.known);
      }
    }
  }
  function bY(f1, f2) {
    let f3 = bp.createElement("div");
    return (
      (f3.className = f1),
      f2 && (f3.setAttribute("role", "button"), f3.setAttribute("aria-label", f2)),
      f3
    );
  }
  function bZ(f1, f2, f3) {
    typeof f1.style.setProperty == "function" ? f1.style.setProperty(f2, f3) : (f1.style[f2] = f3);
  }
  function c0(f1, f2) {
    return typeof f1.hasPointerCapture != "function" || f1.hasPointerCapture(f2);
  }
  function c1(f1, f2) {
    if (typeof f1.setPointerCapture == "function")
      try {
        f1.setPointerCapture(f2);
      } catch {}
  }
  function c2(f1) {
    typeof f1.preventDefault == "function" && f1.preventDefault();
  }
  let c3 = () => {
    let f1 = bA();
    return f1 > 0 ? f1 : 1;
  };
  function c4(f1, f2) {
    let f3 = f1.getBoundingClientRect(),
      f4 = cc / c3();
    return (
      f2.clientX >= f3.left - f4 &&
      f2.clientX <= f3.left + f3.width + f4 &&
      f2.clientY >= f3.top - f4 &&
      f2.clientY <= f3.top + f3.height + f4
    );
  }
  let c5 = { kind: "" };
  function c6(f1) {
    ((c5.kind = f1), by.emit("pad:act", c5));
  }
  function c7(f1, f2 = 1) {
    by.emit("notice", { type: f2, text: f1 });
  }
  let c8 = bY("vl-pad hidden"),
    c9 = bY("vl-stick hidden " + aG),
    cb = bY("vl-pad-cancel");
  cb.textContent = Oc;
  let cd = {},
    cf = [];
  function cg(f1, f2, f3, f4) {
    let f5 = bY("vl-ctl " + f2 + "\x20" + aG, f3),
      f6 = {
        id: f1,
        el: f5,
        img: null,
        cd: null,
        num: null,
        lbl: null,
        icon: 0,
        step: 0,
        code: 0,
        far: !1,
        queued: !1,
        empty: !1,
        skill: 0,
        item: 0,
        count: -1,
        level: -1,
        pic: f4 === void 0 ? 0 : f4,
        tap: null,
        pin: !1,
        dot: null,
        dotOn: !1,
      };
    if (typeof f4 == "string" && !f4.includes("/")) {
      let f7 = Ta(bp, f4);
      f7 !== null && f5.append(f7);
    } else
      f4 !== void 0 &&
        ((f6.img = bp.createElement("img")),
        (f6.img.className = "vl-ctl-ico"),
        (f6.img.alt = ""),
        (f6.img.draggable = !1),
        typeof f4 == "string"
          ? ((f6.img.src = f4), f6.img.classList.add("is-art"))
          : f4 > 0 && ((f6.icon = f4), (f6.img.src = xe(f4))),
        f5.append(f6.img));
    return (
      Pi[f1] && ((f6.lbl = bY("vl-ctl-lbl")), (f6.lbl.textContent = Pi[f1]), f5.append(f6.lbl)),
      (cd[f1] = f6),
      c8.append(f5),
      f6
    );
  }
  let ch = cg("joy", "vl-joy"),
    cj = bY("vl-stick-knob");
  ch.el.append(cj);
  let ck = 0;
  by.on("zhenqi", (f1) => {
    let f2 = f1 ? aA(f1.now, f1.max) : 0;
    f2 > 0 &&
      f2 !== ck &&
      ((ck = f2), (cj.style.backgroundImage = 'url("' + bj(az + "?frame=" + f2) + "\x22)"));
  });
  let cm = { stopAt: -1000000000, wait: !1, dx: 0, dy: 0 },
    cp = new Oi({
      scale: bA,
      setKeys(f1, f2) {
        if (typeof bw.setKeys != "function") return;
        let f3 = bw.nowMs || 0;
        f1 === 0 && f2 === 0
          ? ((cm.wait = !1), bw.keyWalking === !0 && (cm.stopAt = f3), bw.setKeys(0, 0))
          : f3 - cm.stopAt < a4
            ? ((cm.wait = !0), (cm.dx = f1), (cm.dy = f2))
            : ((cm.wait = !1), bw.setKeys(f1, f2));
      },
      setVector(f1, f2) {
        typeof bw.setSteer == "function" && bw.setSteer(f1, f2);
      },
    }),
    cq = { x: 0, y: 0 },
    cv = 0,
    cw = 0,
    cx = 0,
    cy = 0,
    cz = 0;
  function cA() {
    let f1 = cp.active;
    ch.el.classList.toggle("is-active", f1);
    let f2 = f1 ? Math.round(cp.cx - cq.x) : 0,
      f3 = f1 ? Math.round(cp.cy - cq.y) : 0,
      f4 = f1 ? Math.round(cp.vx) : 0,
      f5 = f1 ? Math.round(cp.vy) : 0;
    ((f2 !== cy || f3 !== cz) &&
      ((cy = f2),
      (cz = f3),
      (ch.el.style.transform =
        f2 === 0 && f3 === 0 ? "" : "translate(" + f2 + "px, " + f3 + "px)")),
      (f4 !== cw || f5 !== cx) &&
        ((cw = f4),
        (cx = f5),
        (cj.style.transform =
          f4 === 0 && f5 === 0 ? "" : "translate(" + f4 + "px, " + f5 + "px)")));
  }
  function cB(f1, f2, f3) {
    return f1 < f2 ? f2 : f1 > f3 ? f3 : f1;
  }
  let cC = () => (bw.jump && typeof bw.jump.jumpToward == "function" ? bw.jump : null),
    cD = () => {
      let f1 = cC();
      return f1 !== null && f1.state && f1.state.mode === !0;
    },
    cE = () => cD() && at();
  function cF(f1) {
    if (bL) {
      f1.currentTarget === ch.el && ev.editStart(ch, f1);
      return;
    }
    if (
      (cp.active && (f1.pointerId === cp.id || (!c0(c9, cp.id) && !c0(ch.el, cp.id))) && eW(),
      cp.active || (f1.button !== void 0 && f1.button !== 0))
    )
      return;
    (c2(f1), c1(f1.currentTarget || c9, f1.pointerId), (ch.el.style.transform = ""), (cy = cz = 0));
    let f2 = c9.getBoundingClientRect(),
      f3 = ch.el.getBoundingClientRect(),
      f4 = f3.width / 2;
    ((cq.x = f3.left + f4), (cq.y = f3.top + f4));
    let f5 = bF("padStick") === 0 && f2.width > 0 && f2.height > 0,
      f6 = f5 ? cB(f1.clientX, f2.left, f2.left + f2.width) : cq.x,
      f7 = f5 ? cB(f1.clientY, f2.top, f2.top + f2.height) : cq.y,
      f8 = f5
        ? { x0: f2.left, y0: f2.top, x1: f2.left + f2.width, y1: f2.top + f2.height }
        : { x0: cq.x, y0: cq.y, x1: cq.x, y1: cq.y };
    (bz.pointer && typeof bz.pointer.release == "function" && bz.pointer.release(),
      (cv = bw.nowMs || 0),
      (cp.aimOnly = bM !== null && cE()),
      (cO.lands = !1),
      cp.start(f1.pointerId, f1.clientX, f1.clientY, f6, f7, f8),
      (bw.stickHeld = cp.steering),
      (eO = -1),
      cA());
  }
  function cG(f1) {
    if (bL) {
      ev.editMove(f1);
      return;
    }
    cp.move(f1.pointerId, f1.clientX, f1.clientY) &&
      ((bw.stickHeld = cp.steering), cA(), cp.aimOnly && d8());
  }
  let cH = {
    button: 0,
    pointerType: "touch",
    pointerId: 0,
    isPrimary: !0,
    clientX: 0,
    clientY: 0,
    shiftKey: !1,
    ctrlKey: !1,
    target: null,
  };
  function cI(f1, f2) {
    if (bL) {
      ev.editEnd(f1);
      return;
    }
    if (f1.pointerId !== cp.id) return;
    if (cp.aimOnly) {
      let f5 = cp.pushed;
      (cp.end(f1.pointerId),
        (cp.aimOnly = !1),
        (bw.stickHeld = !1),
        cA(),
        cN.on && cO.fn === d3 && cS(),
        !f2 && cE() && d7(f5));
      return;
    }
    let f3 = !f2 && !cp.pushed && (bw.nowMs || 0) - cv <= lc,
      f4 = cp.pushed;
    if (
      (cp.end(f1.pointerId),
      (bw.stickHeld = !1),
      (eP = -1),
      cA(),
      f4 && !f2 && cK.stickReleased(),
      f3 && bz.pointer && typeof bz.pointer.down == "function")
    ) {
      ((cH.pointerId = f1.pointerId), (cH.clientX = f1.clientX), (cH.clientY = f1.clientY));
      let f6 = bw.jump;
      (f6 && typeof f6.noteDown == "function" && f6.noteDown(!1),
        bz.pointer.down(cH),
        bz.pointer.up(cH),
        f6 && typeof f6.release == "function" && f6.release());
    }
  }
  for (let f1 of [c9, ch.el])
    (f1.addEventListener("pointerdown", cF),
      f1.addEventListener("pointermove", cG),
      f1.addEventListener("pointerup", (f2) => cI(f2, !1)),
      f1.addEventListener("pointercancel", (f2) => cI(f2, !0)),
      f1.addEventListener("lostpointercapture", (f2) => bL || cI(f2, !0)));
  function cJ() {
    cp.steering &&
      bw.keyWalking &&
      ((bw.keyWalking = !1), (eP = bw.nowMs || 0), (eQ = -1), (eR = !1));
  }
  bz.pointer &&
    ((bz.pointer.steering = () => cp.steering && !cE()),
    (bz.pointer.stickHeld = () => cp.active),
    (bz.pointer.beforeInteract = cJ),
    (bz.pointer.onHoldChar = (f2, f3, f4) => by.emit("pkmt:giu", { c: f2, x: f3, y: f4 })));
  let cK = va({
      game: bw,
      scene: bx,
      bus: by,
      steering: () => cp.steering,
      steerX: () => (cp.steering ? cp.ux : 0),
      steerY: () => (cp.steering ? cp.uy : 0),
      pause: cJ,
      holdOn: () => bF("padHold") === 1,
      entry: bW,
      use: bX,
      driving: () => (cL !== null && cL.state.on) || (cM !== null && cM.state.on),
      flash: () => (bM !== null ? { lock: dm } : null),
    }),
    cL = null,
    cM = null,
    cN = k(),
    cO = { fn: null, dx: 0, dy: 0, d: 0, tx: 0, ty: 0, lands: !1 },
    cP = { x: 0, y: 0, ok: !1, moved: !1, lands: !1 },
    cQ = !1;
  function cR() {
    ((cN.on = !0), (cN.cancel = !1), (cQ = !1), cb.classList.add("is-show"), c6("aim"));
  }
  function cS() {
    ((cN.on = !1),
      (cN.cancel = !1),
      (cN.cand = null),
      (cO.fn = null),
      (cQ = !1),
      cb.classList.remove("is-show", "is-hot"));
  }
  function cT(f2) {
    let f3 = cb.getBoundingClientRect(),
      f4 = f3.width / 2 + 10 / c3();
    return (
      Math.hypot(f2.clientX - (f3.left + f3.width / 2), f2.clientY - (f3.top + f3.height / 2)) <= f4
    );
  }
  let cU = [];
  function cV(f2, f3) {
    ((f2.h = f3), cW(f2.el, f2, f3));
  }
  function cW(f2, f3, f4) {
    let f5 = -1,
      f6 = 0,
      f7 = 0,
      f8 = !1,
      f9 = { at: -1, fired: !1, run: () => f4.hold() };
    (f2 === f3.el && (f3.tap = f4.tap || null),
      f2.addEventListener("pointerdown", (fd) => {
        if (bL) {
          ev.editStart(f3, fd);
          return;
        }
        if (f5 !== -1 || (fd.button !== void 0 && fd.button !== 0)) return;
        ((f5 = fd.pointerId), c1(f2, f5), c2(fd));
        let ff = f2.getBoundingClientRect();
        ((f6 = ff.left + ff.width / 2),
          (f7 = ff.top + ff.height / 2),
          (f8 = !1),
          f2.classList.add("is-down"),
          (f9.fired = !1),
          f4.hold && ((f9.at = bw.nowMs || 0), cU.push(f9)),
          f4.down && f4.down(fd));
      }),
      f2.addEventListener("pointermove", (fd) => {
        if (bL) {
          ev.editMove(fd);
          return;
        }
        if (fd.pointerId !== f5) return;
        let ff = fd.clientX - f6,
          fg = fd.clientY - f7,
          fh = Math.hypot(ff, fg) * c3();
        if (
          (f9.at >= 0 && fh > V && (f9.at = -1),
          !!f4.aim && (!f8 && fh > V && ((f8 = !0), cR()), f8))
        ) {
          let fj = cT(fd);
          ((cN.cancel = fj || (f4.centerCancel === !0 && fh <= V)),
            fj !== cQ && ((cQ = fj), cb.classList.toggle("is-hot", cQ)),
            (cO.fn = f4.aim),
            (cO.dx = ff),
            (cO.dy = fg),
            (cO.d = fh),
            f4.aim(ff, fg, fh));
        }
      }));
    let fb = (fd, ff) => {
      if (bL) {
        ev.editEnd(fd);
        return;
      }
      if (fd.pointerId !== f5) return;
      ((f5 = -1), f2.classList.remove("is-down"));
      let fg = f8,
        fh = ff || cN.cancel;
      ((f8 = !1),
        (f9.at = -1),
        f4.up && f4.up(fd),
        fg
          ? (!fh && f4.release && f4.release(), cS())
          : !ff && !f9.fired && f4.tap && (f4.aim || c4(f2, fd)) && f4.tap(fd));
    };
    (f2.addEventListener("pointerup", (fd) => fb(fd, !1)),
      f2.addEventListener("pointercancel", (fd) => fb(fd, !0)),
      cf.push(() => {
        ((f9.at = -1),
          f5 !== -1 &&
            ((f5 = -1),
            f2.classList.remove("is-down"),
            f8 && ((f8 = !1), cS()),
            f4.up && f4.up(null)));
      }));
  }
  cV(cg("attack", "vl-ctl-attack", Kc, yc), {
    down() {
      (c6("attack"), cK.attackDown());
    },
    up: () => cK.attackUp(),
  });
  let cX = { x: 0, y: 0 },
    cY = (f2) => {
      bw.tayDi++;
      try {
        f2();
      } finally {
        bw.tayDi--;
      }
    },
    cZ = cg("jump", "vl-ctl-jump", Mi, Da),
    d0 = bY("vl-ctl-pp");
  cZ.el.append(d0);
  let d1 = () => Math.min(1, (Math.hypot(cp.vx, cp.vy) * c3()) / Li) * Ei;
  function d2(f2, f3, f4) {
    let f5 = cC();
    f5 !== null && d4(f2, f3, h(f4, f5.maxDis), f5.maxDis);
  }
  function d3(f2, f3, f4) {
    d4(f2, f3, Math.min(1, f4 / Li) * Ei, Ei);
  }
  function d4(f2, f3, f4, f5) {
    let f6 = cC(),
      f7 = bx.main,
      f8 = Math.hypot(f2, f3);
    f6 === null ||
      !f7 ||
      !(f8 > 0) ||
      ((cO.tx = f7.tx + Math.round(((f2 / f8) * f4) / 25)),
      (cO.ty = f7.ty + Math.round(((f3 / f8) * f4) / 25)),
      f6.preview(cO.tx, cO.ty, cP),
      (cO.lands = cP.lands),
      (cN.kind = "jump"),
      (cN.x = cP.x * 25),
      (cN.y = cP.y * 25),
      (cN.ok = cP.ok),
      (cN.moved = cP.moved),
      (cN.max = f5));
  }
  function d5() {
    let f2 = cC();
    if (!(f2 === null || !bx.main)) {
      if ((c6("jump"), !cO.lands)) {
        c7(Xc);
        return;
      }
      cY(() => f2.tryJump(cO.tx, cO.ty));
    }
  }
  function d6(f2) {
    let f3 = cC(),
      f4 = bx.main;
    if (f3 === null || !f4 || (f2 === !0 && f3.isFlying(f4))) return !1;
    c6("jump");
    let f5 = !1;
    return (
      f3.isFlying(f4)
        ? (Ua(f4.dir, cX),
          cY(() => {
            f5 = f3.jumpToward(cX.x, cX.y, 75) === !0;
          }))
        : cY(() => {
            f5 = f3.tryJump(f4.tx, f4.ty) === !0;
          }),
      f5
    );
  }
  function d7(f2) {
    f2 ? d5() : d6();
  }
  function d8() {
    let f2 = Math.hypot(cp.vx, cp.vy) * c3();
    if (cp.sector === -1 || !(f2 > 0)) {
      cN.on && cO.fn === d3 && cS();
      return;
    }
    (cN.on || ((cN.on = !0), (cN.cancel = !1)),
      (cO.fn = d3),
      (cO.dx = cp.vx),
      (cO.dy = cp.vy),
      (cO.d = f2),
      d3(cO.dx, cO.dy, cO.d));
  }
  function d9() {
    let f2 = cC();
    f2 !== null &&
      typeof f2.setMode == "function" &&
      (c6("jump-mode"), f2.setMode(!(f2.state && f2.state.mode === !0)));
  }
  (cV(cZ, {
    get centerCancel() {
      return bM === null;
    },
    get aim() {
      return bM === null ? d2 : null;
    },
    get release() {
      return bM === null ? d5 : null;
    },
    down() {
      bM !== null && d9();
    },
    tap(f2) {
      if (bM !== null) {
        f2 && f2.stowed === !0 && d9();
        return;
      }
      let f3 = cC(),
        f4 = bx.main;
      if (f3 === null || !f4) return;
      c6("jump");
      let f5 = bF("padJump") * 25;
      cp.steering
        ? cY(() => f3.jumpToward(cp.ux, cp.uy, f5))
        : (Ua(f4.dir, cX), cY(() => f3.jumpToward(cX.x, cX.y, f5)));
    },
  }),
    by.on("jump:mode", (f2) => cZ.el.classList.toggle("is-on", !!(f2 && f2.on))),
    by.on("jump:mode", (f2) => {
      let f3 = !!(f2 && f2.on) && at();
      if (!(bM === null || !cp.active || cp.aimOnly === f3)) {
        if (((cp.aimOnly = f3), f3)) {
          (bw.setKeys(0, 0), bw.setSteer(0, 0), (bw.stickHeld = !1), d8());
          return;
        }
        (cN.on && cO.fn === d3 && cS(),
          (cp.dx = cp.sector === -1 ? 0 : Ga[cp.sector]),
          (cp.dy = cp.sector === -1 ? 0 : Wa[cp.sector]),
          (bw.stickHeld = cp.steering),
          cp.steering &&
            (cp.free && (cp.ux !== 0 || cp.uy !== 0) ? bw.setSteer(cp.ux, cp.uy) : eS()));
      }
    }));
  function db(f2) {
    let f3 = cg("s" + f2, "vl-ctl-skill is-empty", "Chiêu " + (f2 + 1), 0);
    ((f3.empty = !0),
      (f3.cd = bY("vl-ctl-cd")),
      (f3.num = bY("vl-ctl-num is-level")),
      f3.el.append(f3.cd, f3.num));
    function f4(f5, f6) {
      let f7 = bW(f2),
        f8 = f7 && f7.known ? f7.known.def : null;
      ((cN.kind = "skill"), (cN.range = f8 ? Math.max(f8.range, 1) * 25 : 25));
      let f9 = f8 && (f8.mode === 1 || (f8.mode === 0 && (f8.flags & 4) !== 0));
      cN.cand = f9 ? e(bx, bw, Math.atan2(f6, f5), f8.range * 25) : null;
    }
    return (
      cV(f3, {
        get aim() {
          return bM === null ? f4 : null;
        },
        release() {
          let f5 = bW(f2),
            f6 = f5 && f5.known ? f5.known.def : null;
          if ((c6("skill"), f6 && f6.mode === 1 && !cN.cand)) {
            c7(wi);
            return;
          }
          cK.cast(f2, cN.cand);
        },
        tap() {
          (c6("skill"),
            f3.el.classList.remove("is-bam"),
            f3.el.offsetWidth,
            f3.el.classList.add("is-bam"),
            cK.cast(f2, null));
        },
        hold() {
          let f5 = bW(f2),
            f6 = bw.skillBar;
          f5 && f6 && typeof f6.showEntryTip == "function" && f6.showEntryTip(f3.el, f5);
        },
      }),
      f3
    );
  }
  for (let f2 = 0; f2 < 5; f2++) db(f2);
  function dd() {
    for (let f3 = 5; f3 < D; f3++)
      if (!cd["s" + f3]) {
        let f4 = db(f3);
        c8.insertBefore(f4.el, cd.s0.el.nextSibling);
      }
  }
  let df = cg("tab", "vl-ctl-tab", Nc, "target");
  function dg() {
    if (bM !== null) {
      let fd = Sa(bx, bw);
      fd && ((bw.tapTarget = fd), bw.setTarget(fd));
      return;
    }
    let f3 = bx.main;
    if (!f3) return;
    let f4 = bx.target,
      f5 = f4 ? Math.hypot(f4.px - f3.px, f4.py - f3.py) : -1,
      f6 = null,
      f7 = 1 / 0,
      f8 = null,
      f9 = 1 / 0;
    for (let ff of bx.chars.values()) {
      if (ff === f4 || !bw.canAttack(ff)) continue;
      let fg = Math.hypot(ff.px - f3.px, ff.py - f3.py);
      fg > Math.min(U, dn * 25) ||
        (fg < f9 && ((f9 = fg), (f8 = ff)), fg > f5 && fg < f7 && ((f7 = fg), (f6 = ff)));
    }
    let fb = f6 || f8;
    fb && bw.setTarget(fb);
  }
  cV(df, {
    tap() {
      (c6("tab"),
        dv.release(),
        bM !== null || cp.steering ? dg() : typeof bw.tabSelect == "function" && bw.tabSelect());
    },
    get hold() {
      return bM === null ? dh : null;
    },
  });
  function dh() {
    (c6("tab"), dj());
  }
  function dj() {
    if (cK.lock.on) {
      (cK.unlock(), dv.release(), c7(nu));
      return;
    }
    let f3 = bx.target;
    f3 && !f3.dead && bw.canAttack(f3) ? (cK.lockOn(f3), c7(eu)) : c7(wi);
  }
  let dk = cg("lock", "vl-ctl-small vl-ctl-lock", ru, vc),
    dm = !1;
  (Array.isArray(bw.targetHolds) &&
    bw.targetHolds.push((f3) => dm && bM !== null && bx.target === f3),
    cV(dk, {
      tap() {
        if ((c6("lock"), bM === null)) {
          dj();
          return;
        }
        (dm
          ? (dm = !1)
          : ((!bx.target || bx.target.dead) && dg(), (dm = !!(bx.target && !bx.target.dead))),
          dk.el.classList.toggle("is-on", dm));
      },
      hold() {
        c7(iu);
      },
    }));
  let dp = cg("pk", "vl-ctl-pk", Uc);
  dp.pic = Pc;
  let dq = bY("vl-ctl-txt");
  dp.el.append(dq);
  let dv = Ra({
    game: bw,
    scene: bx,
    bus: by,
    combat: cK,
    opt: bF,
    steering: () => cp.steering,
    steerX: () => (cp.steering ? cp.ux : 0),
    steerY: () => (cp.steering ? cp.uy : 0),
    onAlert(f3) {
      (dp.el.classList.toggle("is-alert", f3),
        (dq.textContent = f3 ? Ba : ""),
        f3 && c6("pk-alert"));
    },
  });
  (cV(dp, {
    aim(f3, f4) {
      ((cN.kind = "skill"), (cN.range = f), (cN.cand = dv.aimAt(Math.atan2(f4, f3))));
    },
    release() {
      (c6("pk"), cN.cand ? dv.engage(cN.cand) : c7(wi));
    },
    tap() {
      (c6("pk"), dv.tap());
    },
  }),
    cV(cg("counter", "vl-ctl-small vl-ctl-counter", Ba, Cc), {
      tap() {
        (c6("pk"), dv.tap());
      },
    }),
    (cL = p({
      game: bw,
      scene: bx,
      bus: by,
      combat: cK,
      opt: bF,
      setOpt: bG,
      steering: () => cp.steering,
      notice: c7,
    })));
  let dw = cg("chain", "vl-ctl-chain", Fa, 0);
  ((dw.num = bY("vl-ctl-num vl-ctl-chain-no")),
    dw.el.append(bY("vl-ctl-ring"), dw.num),
    cV(dw, {
      tap() {
        (c6("chain"), cL.toggle());
      },
      hold() {
        (c6("chain"), by.emit("pkchain:open", {}));
      },
    }),
    (cM = p({
      game: bw,
      scene: bx,
      bus: by,
      combat: cK,
      opt: bF,
      setOpt: bG,
      steering: () => cp.steering,
      notice: c7,
      full: !0,
      jump: () => d6(!1),
    })));
  let dx = cg("pkf", "vl-ctl-pkf", ou);
  (cV(dx, {
    tap() {
      (c6("pkf"), cM.toggle());
    },
    hold() {
      (c6("pkf"), by.emit("pkf:guide", {}));
    },
  }),
    by.on("pkfull:state", (f3) => {
      (dx.el.classList.toggle("is-on", !!(f3 && f3.on)), f3 && f3.on && cL.state.on && cL.stop());
    }),
    by.on("pkchain:state", (f3) => {
      f3 && f3.on && cM.state.on && cM.stop();
    }),
    (bw.pkFull = {
      state: cM.state,
      toggle: () => cM.toggle(),
      start: () => cM.start(),
      stop: () => cM.stop(),
      learned: () => cM.learned(),
    }),
    (bw.pkChain = {
      state: cL.state,
      ids: cL.ids,
      set: cL.set,
      select: cL.select,
      learned: cL.learned,
      nextSlot: cL.nextSlot,
      toggle: (f3) => cL.toggle(f3),
      start: (f3) => cL.start(f3),
      stop: () => cL.stop(),
      open: (f3) => by.emit("pkchain:open", { chain: f3 }),
      close: () => by.emit("pkchain:close", {}),
    }));
  let dy = { on: !1, no: -1, icon: -1, next: 0 };
  function dz(f3) {
    let f4 = cL.state;
    (f4.on !== dy.on &&
      ((dy.on = f4.on),
      dw.el.classList.toggle("is-on", f4.on),
      dw.el.classList.toggle("is-run", f4.on)),
      f4.chain !== dy.no && ((dy.no = f4.chain), (dw.num.textContent = String(f4.chain + 1))));
    let f5 = f4.on ? cL.nextSlot(f3) : -1,
      f6 = f5 >= 0 ? bF(o(f4.chain, f5)) : 0,
      f7 = bw.skillBar && typeof bw.skillBar.known == "function" ? bw.skillBar : null,
      f8 = f6 > 0 && f7 ? f7.known(f6) : null;
    for (let fb = 0; !f8 && f7 && fb < n; fb++) {
      let fd = bF(o(f4.chain, fb));
      f8 = fd > 0 ? f7.known(fd) : null;
    }
    let f9 = f8 ? f8.def.icon | 0 : 0;
    (f9 !== dy.icon &&
      ((dy.icon = f9),
      (dw.icon = f9),
      dw.el.classList.toggle("is-empty", !(f9 > 0)),
      f9 > 0 ? (dw.img.src = xe(f9)) : dw.img.removeAttribute("src")),
      (dy.next = f6));
    for (let ff = 0; ff < 5; ff++) {
      let fg = bW(ff);
      cd["s" + ff].el.classList.toggle(
        "is-chain",
        f6 > 0 && !!(fg && fg.known && fg.known.def.id === f6),
      );
    }
  }
  by.on("skill:learned", () => {
    dy.icon = -1;
  });
  let dA = { slot: -1, until: 0 },
    dB = -1000000000;
  by.on("combat:swing", (f3) => {
    let f4 = bw.self ? bw.self.id : 0;
    if (!(!f3 || f4 === 0 || f3.attackerId !== f4) && ((dB = bw.nowMs || 0), dA.slot >= 0)) {
      let f5 = dA.slot;
      dA.slot = -1;
      let f6 = bw.mountFight;
      f6 && typeof f6.useSlot == "function" && (bw.nowMs || 0) <= dA.until && f6.useSlot(f5);
    }
  });
  function dC(f3) {
    let f4 = bw.mountFight;
    if (!f4 || typeof f4.useSlot != "function") return;
    c6("mount");
    let f5 = typeof f4.slotSkill == "function" ? f4.slotSkill(f3) : 0,
      f6 = f5 !== 0 && typeof f4.isAttack == "function" && f4.isAttack(f5),
      f7 = bw.nowMs || 0,
      f8 = bx.target,
      f9 = f7 - dB < pc && f8 && !f8.dead && bw.canAttack(f8),
      fb = f5 !== 0 && typeof f4.skillCd == "function" ? f4.skillCd(f5) : null,
      fd = f6 && f8 && typeof bw.noHitReason == "function" ? bw.noHitReason(f8) : "";
    if (fd) {
      c7(fd);
      return;
    }
    if (!f6 || f9 || (fb && fb.end > f7) || !bx.main || !bw.canAct) {
      f4.useSlot(f3);
      return;
    }
    cK.attack(null, !1) ? ((dA.slot = f3), (dA.until = f7 + dc)) : f4.useSlot(f3);
  }
  for (let f3 = 0; f3 < A; f3++) {
    let f4 = cg("m" + f3, "vl-ctl-mount hidden", Gc + (f3 + 1), 0);
    ((f4.cd = bY("vl-ctl-cd")),
      (f4.num = bY("vl-ctl-num")),
      (f4.num.textContent = String(f3 + 1)),
      f4.el.append(f4.cd, f4.num),
      cV(f4, { tap: () => dC(f3) }));
  }
  for (let [f5, f6, f7, f8] of [
    ["pick", Hc, xc, "Space"],
    ["auto", Rc, Tc, "KeyZ"],
    ["ride", Dc, bc, "KeyW"],
    ["sit", Bc, Ac, "KeyX"],
    ["bag", Zc, Ec, "KeyB"],
  ])
    cV(cg(f5, "vl-ctl-small vl-ctl-" + f5, f6, f7), {
      tap() {
        (c6(f5), bz.press(f8));
      },
    });
  let dD = cg("kc", "vl-ctl-kc", Mi, 0);
  cV(dD, {
    tap() {
      let f9 = cC();
      if (
        (dD.el.classList.remove("is-bam"),
        dD.el.offsetWidth,
        dD.el.classList.add("is-bam"),
        f9 !== null && f9.state && f9.state.mode === !0 && typeof f9.setMode == "function")
      ) {
        (c6("jump-mode"), f9.setMode(!1));
        return;
      }
      f9 !== null && cp.steering && bx.main
        ? (c6("jump"), cY(() => f9.jumpToward(cp.ux, cp.uy, d1())))
        : d6(!0);
    },
  });
  function dE() {
    if (dD.icon !== 0 || !dD.img) return;
    let f9 = bw.skills && bw.skills.model,
      fb = f9 && f9.defs && f9.defs.get(Sc);
    fb &&
      fb.icon > 0 &&
      ((dD.icon = fb.icon), (dD.img.src = xe(fb.icon)), dD.el.classList.remove("is-empty"));
  }
  let dF = cg("tuchoi", "vl-ctl-small vl-ctl-tuchoi", "Tự chơi");
  (cV(dF, { tap: () => by.emit("tuchoi:bam", {}) }),
    by.on("tuchoi:state", (f9) => dF.el.classList.toggle("is-on", !!(f9 && f9.on))));
  let dG = cg("fly", "vl-ctl-small vl-ctl-fly", Mi, Da);
  (cV(dG, {
    tap() {
      let f9 = cC();
      f9 !== null &&
        typeof f9.setMode == "function" &&
        (c6("jump-mode"), f9.setMode(!(f9.state && f9.state.mode === !0)));
    },
  }),
    by.on("jump:mode", (f9) => dG.el.classList.toggle("is-on", !!(f9 && f9.on))));
  for (let [f9, fb, fd, ff] of [
    ["grid", qc, "grid", "grid"],
    ["chat", Vc, "chat", "chat"],
    ["act", zc, "action", "action"],
  ]) {
    let fg = cg(f9, "vl-ctl-small vl-ctl-" + f9, fb, fd);
    cV(fg, {
      tap() {
        (c6(f9), bD(ff, fg.el));
      },
    });
  }
  let dH = cg("tc", "vl-ctl-small vl-ctl-tc", Qc, Mc);
  cV(dH, {
    tap() {
      (c6("tc"), aB("trochien"));
    },
  });
  let dI = cg("mail", "vl-ctl-small vl-ctl-mail", Jc, _c),
    dJ = bY("vl-ctl-note");
  ((dJ.textContent = tu),
    dI.el.append(dJ),
    cV(dI, {
      tap() {
        (c6("mail"), bz.press("KeyH"));
      },
    }),
    by.on("mail:attention", (fh) => dI.el.classList.toggle("is-new", !!(fh && fh.on))));
  let dK = cg("eye", "vl-ctl-small vl-ctl-eye", Fc);
  ((dK.pic = wc), cV(dK, { tap: () => bG("mobFocus", bF("mobFocus") === 1 ? 0 : 1) }));
  let dL = { on: !1, until: 0, next: 0, idx: 0 },
    dM = cg("buff", "vl-ctl-small vl-ctl-buff", $c, "buff");
  cV(dM, {
    tap() {
      c6("buff");
      let fh = bw.skillBar;
      if (!(fh && typeof fh.known == "function" && vi.some((fk) => fh.known(fk)))) {
        c7(su);
        return;
      }
      let fj = bw.nowMs || 0;
      ((dL.on = !0), (dL.until = fj + hu), (dL.next = fj), (dL.idx = 0));
    },
  });
  function dN(fh) {
    if (!dL.on || fh < dL.next) return;
    let fj = bw.skillBar,
      fk = bx.main;
    if (fh > dL.until || !fj || dL.idx >= vi.length) {
      dL.on = !1;
      return;
    }
    if (!fk || !bw.canAct || cK.busy(fk) || (typeof fj.pending == "function" && fj.pending()))
      return;
    let fm = fj.known(vi[dL.idx]);
    (dL.idx++, fm && fh >= fm.cdEnd && (cK.castKnown(fm, null, -1), (dL.next = fh + uu)));
  }
  for (let fh = 0; fh < Ii.length; fh++) {
    let fj = cg("p" + fh, "vl-ctl-potion is-empty", Yc[fh], 0);
    ((fj.cd = bY("vl-ctl-cd")),
      (fj.num = bY("vl-ctl-num is-count")),
      fj.el.append(fj.cd, fj.num),
      cV(fj, {
        tap() {
          c6("potion");
          let fk = bw.skillBar;
          fj.item > 0 && fk && typeof fk.useItem == "function"
            ? fk.useItem(fj.item)
            : bD("potion", fj.el, fh);
        },
        hold() {
          (c6("potion"), bD("potion", fj.el, fh));
        },
      }));
  }
  let dO = cg("pages", "vl-ctl-pages", Wc),
    dP = [];
  for (let fk = 0; fk < 4; fk++) {
    let fm = bY("vl-ctl-page");
    ((fm.textContent = String(fk + 1)),
      fm.setAttribute("aria-label", jc + (fk + 1)),
      dP.push(fm),
      dO.el.append(fm));
  }
  cV(dO, {
    tap(fp) {
      let fq = dO.el.getBoundingClientRect(),
        fv = fq.width > 0 ? Math.floor(((fp.clientX - fq.left) / fq.width) * 4) : -1;
      fv >= 0 && fv < 4 && fv !== bT() && (c6("page"), (cK.queue.on = !1), bG("padPage", fv));
    },
  });
  let dQ = cg("spage", "vl-ctl-small vl-ctl-spage", lu);
  cV(dQ, {
    tap() {
      (c6("page"), (cK.queue.on = !1), by.emit("pad:chuyen-cum", {}));
    },
  });
  let dR = cg("pgsw", "vl-ctl-small vl-ctl-pgsw", Xa, Ic);
  ((dR.lbl = bY("vl-ctl-lbl")),
    dR.el.append(dR.lbl),
    cV(dR, {
      tap() {
        (c6("pgsw"), bN !== null && typeof bN.tap == "function" && bN.tap(dR));
      },
      hold() {
        (c6("pgsw"), bN !== null && typeof bN.hold == "function" && bN.hold(dR));
      },
    }),
    cV(cg("back", "vl-ctl-small vl-ctl-back", cu, Lc), {
      tap() {
        (c6("back"), bN !== null && typeof bN.back == "function" && bN.back());
      },
    }),
    c8.append(cb),
    bv.append(c9, c8));
  let dS = null,
    dT = new Map();
  function dU(fp) {
    return dS !== null ? dS.entry(fp.slice("g:".length)) : null;
  }
  function dV(fp) {
    let fq = dT.get(fp);
    if (fq) return fq;
    let fv = dU(fp),
      fw = fv ? fv.label : fp.slice("g:".length),
      fx = fv ? fv.pic : 0;
    return (
      (fq = cg(
        fp,
        "vl-ctl-small vl-ctl-pin",
        fw,
        typeof fx == "number" || typeof fx == "string" ? fx : 0,
      )),
      (fq.lbl = bY("vl-ctl-lbl")),
      (fq.lbl.textContent = fw),
      fq.el.append(fq.lbl),
      (fq.pin = !0),
      (fq.shown = !0),
      dT.set(fp, fq),
      cV(fq, {
        tap() {
          c6("pin:" + fp.slice("g:".length));
          let fy = dU(fp);
          fy && fy.run();
        },
      }),
      fq
    );
  }
  function dW(fp, fq) {
    fq !== !!fp.dotOn &&
      ((fp.dotOn = fq),
      fp.dot || ((fp.dot = bY("vl-ctl-dot")), fp.el.append(fp.dot)),
      fp.el.classList.toggle("has-dot", fq));
  }
  function dX() {
    let fp = !1;
    for (let [fq, fv] of dT) {
      let fw = dU(fq),
        fx = !!fw && (!fw.visible || fw.visible());
      (fx !== fv.shown && ((fv.shown = fx), fv.el.classList.toggle("is-gone", !fx)),
        dW(fv, fx && !!fw.dot && fw.dot()));
    }
    (dS !== null && typeof dS.anyDot == "function" && (fp = dS.anyDot()), dW(cd.grid, fp));
  }
  function dY(fp) {
    let fq = bP()[fp.id];
    (e0(fp.el, fp.id, fq),
      (bM !== null || fp.lblSet) && dZ(fp.el, fp, bM !== null && fq ? fq.label : ""));
  }
  function dZ(fp, fq, fv) {
    let fw = fp === fq.el ? fq.lbl : fp.querySelector(".vl-ctl-lbl"),
      fx = fv || (fq.lbl0 !== void 0 ? fq.lbl0 : fw ? fw.textContent : "");
    if ((fp === fq.el && fq.lbl0 === void 0 && (fq.lbl0 = fw ? fw.textContent : ""), !fw)) {
      if (!fx) return;
      ((fw = bY("vl-ctl-lbl")), fp.append(fw), fp === fq.el && (fq.lbl = fw));
    }
    (fw.textContent !== fx && (fw.textContent = fx), fp === fq.el && (fq.lblSet = !!fv));
  }
  function e0(fp, fq, fv) {
    if (!fv) {
      fp.classList.add("is-off");
      return;
    }
    fp.classList.toggle("is-off", fv.on === !1);
    let fw = Q(fv, bS()),
      fx = fv.anchor[0] === "t";
    (fp.classList.toggle("is-l", fw),
      fp.classList.toggle("is-r", !fw),
      fp.classList.toggle("is-t", fx),
      fp.classList.toggle("is-b", !fx),
      bZ(fp, "--x", String(fv.x)),
      bZ(fp, "--y", String(fv.y)));
    let fy = O(fq, fv, bK);
    (bZ(fp, "--s", String(fy)),
      bZ(fp, "--w", String(fy * (z[fq] || 1))),
      bZ(fp, "--a", String(fv.alpha)));
  }
  let e1 = new Map(),
    e2 = typeof globalThis.MutationObserver == "function" ? globalThis.MutationObserver : null,
    e3 = {
      attributes: !0,
      attributeFilter: ["class", "src", "style"],
      childList: !0,
      subtree: !0,
      characterData: !0,
    };
  function e4(fp, fq) {
    fq.queued = !1;
    let fv = cd[fp];
    if (!fv || !fq.on) {
      e0(fq.el, fp, null);
      return;
    }
    let fw = fq.el.classList.contains("is-down");
    (fq.el.replaceChildren(...[...fv.el.childNodes].map((fx) => fx.cloneNode(!0))),
      (fq.el.className = fv.el.className),
      fq.el.classList.add("vl-ctl-dup"),
      fq.el.classList.toggle("is-down", fw),
      e0(fq.el, fp, fq.pos),
      dZ(fq.el, fv, fq.pos.label || ""));
  }
  function e5(fp) {
    let fq = cd[fp],
      fv = bY(fq.el.className + " vl-ctl-dup", fq.el.getAttribute("aria-label") || "");
    c8.insertBefore(fv, cb);
    let fw = { el: fv, pos: null, on: !1, obs: null, queued: !1 };
    return (
      fq.h && cW(fv, fq, fq.h),
      e2 !== null &&
        (fw.obs = new e2(() => {
          fw.queued || ((fw.queued = !0), Promise.resolve().then(() => e4(fp, fw)));
        })),
      fw
    );
  }
  function e6(fp) {
    let fq = new Map();
    for (let fv of fp) {
      let fw = cd[fv.id];
      if (!fw || fv.id === "joy") continue;
      let fx = e1.get(fv.id);
      fx || ((fx = []), e1.set(fv.id, fx));
      let fy = fq.get(fv.id) || 0;
      (fq.set(fv.id, fy + 1), fx[fy] || (fx[fy] = e5(fv.id)));
      let fz = fx[fy];
      ((fz.pos = fv.pos),
        !fz.on && fz.obs && fz.obs.observe(fw.el, e3),
        (fz.on = !0),
        e4(fv.id, fz));
    }
    for (let [fA, fB] of e1)
      for (let fC = fq.get(fA) || 0; fC < fB.length; fC++) {
        let fD = fB[fC];
        (fD.on && fD.obs && fD.obs.disconnect(), (fD.on = !1), e0(fD.el, fA, null));
      }
  }
  function e7() {
    for (let [fp, fq] of e1)
      if (E(fp)) {
        for (let fv of fq) (fv.obs && fv.obs.disconnect(), fv.el.remove());
        e1.delete(fp);
      }
  }
  let e8 = -1,
    e9 = new Map();
  function eb() {
    if (bM !== null) return;
    let fp = bQ();
    for (let fq of v) {
      let fv = fp[fq.id],
        fw = fv.dx + "," + fv.dy + "," + fv.scale + "," + fv.alpha;
      e9.get(fq.id) !== fw &&
        (e9.set(fq.id, fw),
        bZ(bC, "--mb-" + fq.id + "-x", String(fv.dx)),
        bZ(bC, "--mb-" + fq.id + "-y", String(fv.dy)),
        bZ(bC, "--mb-" + fq.id + "-s", String(fv.scale)),
        bZ(bC, "--mb-" + fq.id + "-a", String(fv.alpha)));
    }
  }
  function ed() {
    for (let fv of B) dY(cd[fv]);
    for (let fw of C) cd[fw] && dY(cd[fw]);
    dY(cd.p2);
    let fp = bP();
    for (let fx of Object.keys(fp)) E(fx) && fp[fx].on !== !1 && !dT.has(fx) && dV(fx);
    for (let fy of dT.values()) dY(fy);
    for (let [fz, fA] of e1) for (let fB of fA) e0(fB.el, fz, fB.on && bM !== null ? fB.pos : null);
    eb();
    let fq = bT();
    if (fq !== e8) {
      e8 = fq;
      for (let fC = 0; fC < dP.length; fC++) dP[fC].classList.toggle("is-on", fC === fq);
    }
    (c9.classList.toggle("is-nojoy", bM !== null && !bM.joy),
      c9.classList.toggle("is-r", bS()),
      cb.classList.toggle("is-l", bS()),
      bC.classList.toggle("vl-pad-lefty", bS()));
  }
  let ef = 1,
    eg = 0;
  function eh() {
    let fp = Math.max(0.5, Math.min(1.5, (bF("mobZoom") || as) / 100));
    fp !== eg && ((eg = fp), typeof bm.setViewZoom == "function" && bm.setViewZoom(fp));
    for (let fw = 0; fw < Ci.length; fw++) bC.classList.toggle(Ci[fw][1], bF(Ci[fw][0]) === 1);
    let fq = bF("mobFocus") === 1;
    (bC.classList.toggle("vl-focus", fq), dK.el.classList.toggle("is-on", fq));
    let fv = Math.max(1, Math.min(1.5, bF("mobText") / 100));
    fv !== ef &&
      ((ef = fv),
      bZ(bC, "--vl-text-k", String(fv)),
      typeof bm.setTextScale == "function" && bm.setTextScale(fv));
  }
  function ej() {
    let fp = bF("padMove") === 0;
    (cp.free !== fp && (eX(), (cp.free = fp)), ed(), eh(), ev.sync());
  }
  function ek(fp, fq) {
    let fv = c8.getBoundingClientRect(),
      fw = (bA() > 0 ? bA() : 1) / (bK > 0 ? bK : 1);
    return { x: (fp - fv.left) * fw, y: (fq - fv.top) * fw, w: fv.width * fw, h: fv.height * fw };
  }
  function el(fp, fq, fv) {
    let fw = bP(),
      fx = "";
    if (typeof fp == "string" && fp.startsWith("pad:") && B.includes(fp.slice(4))) fx = fp.slice(4);
    else {
      if (((fx = F(fp)), !fx)) return null;
      if (!fw[fx]) {
        if (Object.keys(fw).filter(E).length >= 24) return (c7(au), null);
        fw[fx] = { anchor: "tr", x: 220, y: 150, scale: 1, alpha: 0.92, on: !0 };
      }
    }
    let fy = fw[fx];
    if (((fy.on = !0), Number.isFinite(fq) && Number.isFinite(fv))) {
      let fA = ek(fq, fv);
      S(fy, fA.x, fA.y, fA.w, fA.h, bS());
    }
    let fz = E(fx) ? dV(fx) : cd[fx];
    return (dY(fz), bR(), fz);
  }
  function em(fp) {
    let fq = bP();
    if (!G(fp) || !fq[fp]) return !1;
    if (E(fp)) {
      delete fq[fp];
      let fv = dT.get(fp);
      fv && fv.el.classList.add("is-off");
    } else ((fq[fp].on = !1), dY(cd[fp]));
    return (bR(), !0);
  }
  function en() {
    let fp = bP(),
      fq = [];
    for (let fv of B)
      if (
        G(fv) &&
        fp[fv] &&
        fp[fv].on === !1 &&
        !(fv.length === 2 && fv[0] === "m") &&
        !(bM !== null && fv === "pages")
      ) {
        let fw = cd[fv];
        fq.push({ id: fv, label: Pi[fv] || fw.el.getAttribute("aria-label") || fv, pic: fw.pic });
      }
    return fq;
  }
  function ep(fp) {
    let fq = cd[fp];
    if (fq && typeof fq.tap == "function") {
      let fv = cd.grid.el.getBoundingClientRect();
      ((eq.clientX = fv.left + fv.width / 2), (eq.clientY = fv.top + fv.height / 2), fq.tap(eq));
    }
  }
  let eq = { clientX: 0, clientY: 0, pointerId: -1, pointerType: "touch", stowed: !0 },
    ev = Na({
      doc: bp,
      ui: bv,
      layer: c8,
      game: bw,
      bus: by,
      scale: bA,
      openPageEditor: () =>
        bM !== null && bN !== null && typeof bN.edit == "function" ? bN.edit() !== !1 : !1,
      ctl: cd,
      opt: bF,
      setOpt: bG,
      page: bT,
      layout: () => bP(),
      blocks: () => bQ(),
      flip: bS,
      fit: () => bK,
      place: dY,
      applyLayout: ed,
      applyBlocks: eb,
      hide: em,
      pins: () => [...dT.values()],
      save: bR,
      resetPreset() {
        if (bM !== null && bN !== null && typeof bN.reset == "function") {
          bN.reset();
          return;
        }
        ((bJ.presets[bO()] = J()), (bJ.blocks[bO()] = K()), bR());
        for (let fp of dT.values()) fp.el.classList.add("is-off");
        ed();
      },
      setEditing(fp) {
        fp !== bL &&
          (eX(),
          (bL = fp),
          bC.classList.toggle("vl-pad-editing", fp),
          c6(fp ? "pad-edit" : "pad-play"),
          by.emit("pad:editing", { on: fp }));
      },
    });
  function ew(fp) {
    let fq = bw.items,
      fv = fq && typeof fq.def == "function" ? fq.def(fp) : null;
    return fv && fv.icon > 0 ? fv.icon : 0;
  }
  function ex(fp, fq, fv) {
    let fw = fq > 0 && fv > kc,
      fx = fw ? Math.min(_i, Math.ceil((fq / fv) * _i)) : 0;
    fx !== fp.step &&
      ((fx === 0) != (fp.step === 0) && fp.el.classList.toggle("is-cd", fx !== 0),
      (fp.step = fx),
      bZ(fp.cd, "--cd", String((fx * 100) / _i)));
    let fy = fw ? (fq >= 1000 ? Math.ceil(fq / 1000) * 10 : Math.max(1, Math.ceil(fq / 100))) : 0;
    fy !== fp.code && ((fp.code = fy), (fp.cd.textContent = fy === 0 ? "" : ku(fy)));
  }
  let ey = !1,
    ez = 0,
    eA = !1,
    eB = !1,
    eC = 0,
    eD = !1,
    eE = 0;
  function eF(fp) {
    let fq = bw.mountFight,
      fv = !1;
    for (let fz = 0; fz < A; fz++) {
      let fA = cd["m" + fz],
        fB = fq && typeof fq.slotSkill == "function" ? fq.slotSkill(fz) : 0;
      if (fB !== fA.skill) {
        ((fA.skill = fB), fA.el.classList.toggle("hidden", fB === 0));
        let fD = fB !== 0 ? fq.skillIcon(fB) : 0;
        fD > 0 && (fA.img.src = xe(fD));
      }
      if (fB !== 0) {
        fv = !0;
        let fE = fq.skillCd(fB);
        ex(fA, fE ? fE.end - fp : 0, fE ? fE.total : 0);
      }
      let fC = fB !== 0 && typeof fq.mainSkill == "function" && fq.mainSkill() === fB;
      fC !== fA.queued && ((fA.queued = fC), fA.el.classList.toggle("is-on", fC));
    }
    (fv !== ey && ((ey = fv), bC.classList.toggle("vl-mf", fv)),
      fp >= ez && ((ez = fp + 1000), dX()),
      dv.update(fp),
      cK.lock.on !== eA && ((eA = cK.lock.on), dp.el.classList.toggle("is-on", eA)));
    let fw = bF("mobAutoHide") === 1,
      fx = fw && (fp < eE || cK.lock.on || dv.alert),
      fy = fw && (fx || fp < eC);
    (fy !== eB && ((eB = fy), bC.classList.toggle("vl-fight", fy)),
      fx !== eD && ((eD = fx), bC.classList.toggle("vl-pk", fx)));
  }
  function eG(fp) {
    let fq = bw.self ? bw.self.id : 0;
    if (fp && fq !== 0 && (fp.attackerId === fq || fp.targetId === fq)) {
      eC = (bw.nowMs || 0) + fc;
      let fv = bx.chars.get(fp.attackerId === fq ? fp.targetId : fp.attackerId);
      fv && fv.kind === aW && fv !== bx.main && (eE = eC);
    }
  }
  (by.on("combat:hit", eG), by.on("combat:swing", eG));
  function eH(fp, fq) {
    fq !== fp.level && ((fp.level = fq), (fp.num.textContent = fq < 0 ? "" : String(fq)));
  }
  function eI(fp) {
    let fq = bw.items,
      fv = fq && fq.store;
    return fv && typeof fv.countOf == "function" ? fv.countOf(fp) : 0;
  }
  function eJ(fp) {
    let fq = bw.items && bw.items.store;
    return fq && typeof fq.quickCountOf == "function" ? fq.quickCountOf(fp) : eI(fp);
  }
  function eK(fp) {
    let fq = cK.queue;
    for (let fy = 0; fy < D; fy++) {
      let fz = cd["s" + fy];
      if (fy >= 5 && (!fz || bM === null || !bM.ctl[fz.id] || !bM.ctl[fz.id].on)) continue;
      let fA = bW(fy),
        fB = fA && fA.known ? fA.known : null,
        fC = fB ? fB.def.icon | 0 : fA ? ew(fA.itemId) : 0;
      ((fC !== fz.icon || fz.empty !== !fA) &&
        ((fz.icon = fC),
        (fz.empty = !fA),
        fz.el.classList.toggle("is-empty", !fA),
        fC > 0 && (fz.img.src = xe(fC))),
        eH(fz, fB ? (fB.level > 0 && !fB.couple ? fB.level : -1) : fA ? eJ(fA.itemId) : -1));
      let fD = 0,
        fE = 0;
      if (fB) ((fD = fB.cdEnd - fp), (fE = fB.cdTotal));
      else {
        if (fA) {
          let fH = bw.items,
            fI = fH && fH.store && fH.store.cooldowns ? fH.store.cooldowns.get(fA.itemId) : void 0;
          fI && ((fD = fI.until - Date.now()), (fE = fI.total));
        }
      }
      ex(fz, fD, fE);
      let fF = cK.far(fy);
      fF !== fz.far && ((fz.far = fF), fz.el.classList.toggle("is-far", fF));
      let fG = fq.on && fq.slot === fy;
      fG !== fz.queued && ((fz.queued = fG), fz.el.classList.toggle("is-queued", fG));
    }
    let fv = cd.attack,
      fw = fq.on && fq.slot === -1;
    (fw !== fv.queued && ((fv.queued = fw), fv.el.classList.toggle("is-queued", fw)), eL(), dE());
    let fx = cK.lock.on;
    fx !== cd.tab.queued &&
      ((cd.tab.queued = fx),
      cd.tab.el.classList.toggle("is-on", fx),
      bM === null && dk.el.classList.toggle("is-on", fx));
  }
  function eL() {
    let fp = bw.items,
      fq = fp && fp.store,
      fv = bw.attr && bw.attr.level > 0 ? bw.attr.level : 1;
    for (let fw = 0; fw < Ii.length; fw++) {
      let fx = cd["p" + fw],
        fy = bF("padPot" + fw);
      !(fy > 0) && fq && fq.slots && (fy = mu(fw, fq.slots.values(), (fD) => fq.def(fD), fv));
      let fz = fy > 0 ? eI(fy) : 0,
        fA = fy > 0 ? ew(fy) : 0;
      (fy !== fx.item || fA !== fx.icon) &&
        ((fx.item = fy),
        (fx.icon = fA),
        fx.el.classList.toggle("is-empty", !(fA > 0)),
        fA > 0 && (fx.img.src = xe(fA)));
      let fB = fy > 0 && fz === 0;
      (fB !== fx.far && ((fx.far = fB), fx.el.classList.toggle("is-out", fB)),
        eH(fx, fy > 0 ? fz : -1));
      let fC = fy > 0 && fq && fq.cooldowns ? fq.cooldowns.get(fy) : void 0;
      ex(fx, fC ? fC.until - Date.now() : 0, fC ? fC.total : 0);
    }
  }
  (by.on("scene:loading", eX),
    by.on("scene:enter", () => {
      (eX(), c9.classList.remove("hidden"), c8.classList.remove("hidden"), (eC = 0), (eE = 0));
      let fp = bw.pk;
      fp && typeof fp.askEnemies == "function" && !eM && ((eM = !0), fp.askEnemies());
    }));
  let eM = !1;
  (by.on("self:info", () => {
    eM = !1;
  }),
    by.on("auto:state", (fp) => cd.auto.el.classList.toggle("is-on", !!(fp && fp.on))),
    by.on("self:pp", (fp) => {
      let fq = fp && fp.ppMax > 0 ? fp.ppMax : 0,
        fv = fq > 0 ? Math.round(Math.max(0, Math.min(1, fp.pp / fq)) * 100) : 0;
      bZ(d0, "--pp", String(fv));
      let fw = cC();
      cZ.el.classList.toggle("is-far", fw !== null && !fw.state.free && fp.pp < fw.cost);
    }),
    by.on("settings:changed", (fp) => {
      fp &&
        typeof fp.key == "string" &&
        (fp.key.startsWith("pad") || fp.key.startsWith("mob")) &&
        ((bE[fp.key] = fp.value), ej());
    }));
  function eN() {
    bJ = L(bB, bH, bI);
    for (let fp of dT.values()) fp.el.classList.add("is-off");
    (ed(), ev.sync());
  }
  (by.on("login:account", (fp) => {
    ((bH = (fp && fp.account) || ""), (bI = 0), eN());
  }),
    by.on("self:info", (fp) => {
      let fq = fp && fp.id > 0 ? fp.id : 0;
      fq !== bI && ((bI = fq), eN());
    }));
  let eO = -1,
    eP = -1,
    eQ = -1,
    eR = !1;
  function eS() {
    ((eO = -1),
      (eP = -1),
      (eQ = -1),
      (eR = !1),
      !(bw.steerWait === !0 || cm.wait) &&
        (cp.free ? bw.stepKeys() : (bw.setKeys(0, 0), bw.setKeys(cp.dx, cp.dy))));
  }
  let eT = 0,
    eU = 0;
  function eV(fp) {
    cm.wait &&
      fp - cm.stopAt >= a4 &&
      ((cm.wait = !1), cp.steering && !cp.free && bw.setKeys(cm.dx, cm.dy));
    let fq = bx.main,
      fv = cC();
    if (fv !== null && fv.state) {
      let fx = bM !== null && at();
      ((fv.state.stickAim = fx), (fv.state.thoatKhiHetPp = bM !== null && !fx));
    }
    let fw = fv !== null && fq ? fv.isFlying(fq) : !1;
    if (cp.steering && fq && bw.canAct && !bw.keyWalking && !fw) {
      let fy = cp.takeNudge();
      eP >= 0
        ? bw.autoAttack ||
          (bw.skillBar && typeof bw.skillBar.pending == "function" && bw.skillBar.pending())
          ? ((eR = !0), (eQ = -1), fp - eP >= hc && ((bw.autoAttack = !1), (bw.pursueId = 0), eS()))
          : eR
            ? (eQ < 0 && (eQ = fp), fp - eQ >= uc && eS())
            : eS()
        : (fq.moving ? (eO = -1) : eO < 0 && (eO = fp),
          (fy || (eO >= 0 && !bw.autoAttack && fp - eO >= rc)) && eS());
    } else ((eO = -1), (cp.nudged = !1), bw.keyWalking && (eP = -1));
    (cK.update(fp),
      cL.update(fp),
      cM.update(fp),
      cN.on && cO.fn !== null && cO.fn(cO.dx, cO.dy, cO.d));
    for (let fz = cU.length - 1; fz >= 0; fz--) {
      let fA = cU[fz];
      fA.at < 0
        ? cU.splice(fz, 1)
        : fp - fA.at >= fu && ((fA.at = -1), (fA.fired = !0), cU.splice(fz, 1), fA.run());
    }
    (dN(fp),
      fp >= eT &&
        ((eT = fp + gc),
        fp >= eU && ((eU = fp + mc), q(bw.skillBar, bF, bG)),
        eK(fp),
        eF(fp),
        dz(fp)));
  }
  (bx.hooks && Array.isArray(bx.hooks.update) && bx.hooks.update.push(eV),
    bx.hooks &&
      Array.isArray(bx.hooks.drawOver) &&
      bx.hooks.drawOver.push((fp) => {
        (l(fp, cN, bx.main), dv.draw(fp));
      }));
  function eW() {
    let fp = cp.id;
    ((cp.active || cp.steering) && (cp.reset(), cA()),
      cN.on && cO.fn === d3 && cS(),
      (bw.stickHeld = !1),
      (eP = -1));
    for (let fq of [c9, ch.el])
      if (fp !== -1 && typeof fq.releasePointerCapture == "function" && c0(fq, fp))
        try {
          fq.releasePointerCapture(fp);
        } catch {}
  }
  function eX() {
    eW();
    for (let fp of cf) fp();
  }
  return (
    bq && typeof bq.addEventListener == "function" && bq.addEventListener("blur", eX),
    bp.addEventListener("visibilitychange", () => {
      bp.visibilityState === "hidden" && eX();
    }),
    (cp.free = bF("padMove") === 0),
    ed(),
    eh(),
    {
      stick: cp,
      combat: cK,
      pk: dv,
      chain: cL,
      aim: cN,
      layer: c8,
      zone: c9,
      ctl: cd,
      panels: ev,
      update: eV,
      releaseAll: eX,
      slotEntry: bW,
      page: bT,
      buff: dL,
      opt: bF,
      setOpt: bG,
      setMenu(fp) {
        bm.menu = fp;
      },
      fit(fp, fq) {
        let fv = gu(fp, fq);
        return (fv !== bK && ((bK = fv), bZ(bC, "--vl-fit", String(fv)), ed()), fv);
      },
      layouts: () => bJ,
      role: () => bI,
      setCatalog(fp) {
        ((dS = fp || null), e7());
        for (let [fq, fv] of dT) (fv.el.remove(), delete cd[fq]);
        (dT.clear(), ed(), dX());
      },
      showAt: el,
      hide: em,
      stowed: en,
      pressStowed: ep,
      layoutPoint: ek,
      refreshPins: dX,
      usePage(fp) {
        (eX(), (bM = fp && fp.ctl ? fp : null), bM !== null && dd(), bM === null && e9.clear());
        for (let fq of dT.values()) fq.el.classList.add("is-off");
        (bC.classList.toggle("vl-pg", bM !== null),
          ed(),
          e6(bM !== null && Array.isArray(fp.dups) ? fp.dups : []),
          dX(),
          ev.sync());
      },
      mirrors(fp) {
        return (e1.get(fp) || []).filter((fq) => fq.on).map((fq) => fq.el);
      },
      setPageHooks(fp) {
        bN = fp || null;
      },
      setPageFace(fp, fq) {
        (dR.lbl.textContent !== fp &&
          ((dR.lbl.textContent = fp), dR.el.setAttribute("aria-label", Xa + ":\x20" + fp)),
          dR.img &&
            fq &&
            dR.pic !== fq &&
            ((dR.pic = fq), (dR.img.src = bj(fq)), dR.img.classList.add("is-art")));
      },
      getCatalog() {
        return dS;
      },
      get pageMode() {
        return bM !== null;
      },
      get editing() {
        return bL;
      },
    }
  );
}
var yu = 45,
  xu = 300,
  Tu = Object.freeze({
    qian: "ui.main.qian.btn",
    jie: "ui.main.jie.btn",
    ji: "ui.main.ji.btn",
    jiang: "ui.main.jiang.btn",
    ci: "ui.main.ci.btn",
    fu: "ui.main.fu.btn",
    shi: "ui.main.shi.btn",
    bang: "ui.main.bang.btn",
  }),
  Te = new WeakMap();
function bu(bm) {
  let bn = Te.get(bm);
  if (bn && bn.root.parentNode === bm) return bn;
  let bp = document.createElement("div");
  return (
    (bp.className = "guide-bar"),
    bm.append(bp),
    (bn = { root: bp, items: [] }),
    Te.set(bm, bn),
    bn
  );
}
var Ni = null;
function zf(bm) {
  Ni = bm;
}
function yn(bm) {
  let bn = Ni ? Ni(bm.root, bm.items.length) : null;
  bm.items.forEach((bp, bq) => {
    ((bp.box.style.left = (bn ? bn[bq].x : yu * bq) + "px"),
      bn &&
        ((bp.box.style.top = bn[bq].y + "px"),
        (bp.box.style.visibility = bn[bq].an ? "hidden" : "")));
  });
}
function Zf(bm) {
  let bn = Te.get(Re(bm));
  bn && yn(bn);
}
function Re(bm) {
  return bm || document.getElementById("ui") || document.body;
}
function Jf(bm, bn, bp) {
  let bq = bu(Re(bp));
  if (bq.items.some((bw) => bw.key === bm)) return !1;
  let bs = document.createElement("div");
  ((bs.className = "guide-box"), bs.dataset && (bs.dataset.guide = bm));
  let bt = document.createElement("button");
  ((bt.type = "button"),
    (bt.className = "guide-btn"),
    (bt.style.backgroundImage = 'url("' + b5(b4.UI, Tu[bn.skin] || bn.skin) + "\x22)"),
    bt.dataset && (bt.dataset.skin = bn.skin),
    bt.setAttribute("aria-label", bn.tip),
    aH(bt, bn.tip));
  let bv = document.createElement("span");
  return (
    (bv.className = "guide-glow"),
    b2(bv, b4.UI, "ui.main.btn.texiao.mc"),
    bt.addEventListener("click", () => {
      (bt.blur(), Au(bm, bp), bn.onClick());
    }),
    bs.append(bt, bv),
    (bs.style.transition = "none"),
    (bs.style.left = xu + "px"),
    bq.root.append(bs),
    bq.items.push({ key: bm, box: bs }),
    bs.offsetWidth,
    (bs.style.transition = ""),
    yn(bq),
    !0
  );
}
function Au(bm, bn) {
  let bp = Te.get(Re(bn));
  if (!bp) return;
  let bq = bp.items.findIndex((bs) => bs.key === bm);
  bq < 0 || (bp.items[bq].box.remove(), bp.items.splice(bq, 1), yn(bp));
}
function Qf(bm, bn) {
  let bp = Te.get(Re(bn));
  return !!(bp && bp.items.some((bq) => bq.key === bm));
}
function Su(bm) {
  let bn = Te.get(Re(bm));
  if (bn) {
    for (let bp of bn.items) bp.box.remove();
    ((bn.items.length = 0), yn(bn));
  }
}
bd.on("self:info", () => {
  typeof document < "u" && Su();
});
var xn = 0,
  wu = 1,
  Ya = 2,
  Xi = 3,
  qa = 4;
function ip(bm) {
  let bn = 0,
    bp = xn,
    bq = 0;
  for (let bs = 0; bs < bm.length; bs++) {
    let bt = bm[bs];
    switch (bt.kind) {
      case ak:
        bn = bt.avatar;
        break;
      case 20:
        ((bp = Ya), (bq = bt.avatar >>> 0));
        break;
      case 21:
        ((bp = Xi), (bq = bt.avatar >>> 0));
        break;
      case 22:
        ((bp = qa), (bq = bt.avatar >>> 0));
        break;
      default:
        break;
    }
  }
  return bn <= 0 ? { mode: xn, partner: 0 } : { mode: bp === xn ? wu : bp, partner: bq };
}
var Hi = 100001,
  Ki = 100002,
  Ri = 100003,
  Di = 100004;
function ja(bm) {
  return bm === xn ? 0 : bm === Ya ? 2 : 1;
}
function Bi(bm) {
  return bm === Xi || bm === qa ? bm : 0;
}
function sp(bm, bn) {
  let bp = [],
    bq = () => {
      let bt = ja(bn);
      bt !== ja(bm) &&
        (bt === 0
          ? bp.push({ add: !1, id: Hi }, { add: !1, id: Ki })
          : bt === 1
            ? bp.push({ add: !0, id: Hi }, { add: !1, id: Ki })
            : bp.push({ add: !1, id: Hi }, { add: !0, id: Ki }));
    },
    bs = () => {
      let bt = Bi(bn);
      bt !== Bi(bm) &&
        (bt === 0
          ? bp.push({ add: !1, id: Ri }, { add: !1, id: Di })
          : bt === Xi
            ? bp.push({ add: !0, id: Ri }, { add: !1, id: Di })
            : bp.push({ add: !1, id: Ri }, { add: !0, id: Di }));
    };
  return (Bi(bn) === 0 ? (bs(), bq()) : (bq(), bs()), bp);
}
var Va = 8,
  Pu = 0.003,
  vu = 0,
  Cu = -Va / 2 - 5;
function op(bm) {
  return Va * Math.sin(Pu * bm + vu) + Cu;
}
function ap(bm) {
  return (bn) => (bm && bm[bn]) || "";
}
function Lu(bm, bn = []) {
  let bp = String(bm || "").replace(/\\n/g, "<br>"),
    bq = { leading: 0, lines: [[]] },
    bs = [],
    bt = /<[^>]*>|[^<]+/g,
    bv;
  for (; (bv = bt.exec(bp));) {
    let bw = bv[0];
    if (bw[0] !== "<") {
      let by = bw.replace(/\$(\d+)/g, (bz, bA) =>
        bn[Number(bA)] !== void 0 ? String(bn[Number(bA)]) : bz,
      );
      bq.lines[bq.lines.length - 1].push({
        text: by,
        tone: bs.length > 0 ? bs[bs.length - 1] : "",
      });
      continue;
    }
    let bx = bw.toLowerCase();
    if (/^<br\s*\/?>$/.test(bx)) bq.lines.push([]);
    else {
      if (bx.startsWith("<font")) {
        let bz = /color=['"]\s*\$(\d+)/.exec(bw),
          bA =
            bz && bn[Number(bz[1])] !== void 0
              ? String(bn[Number(bz[1])])
              : bs.length > 0
                ? bs[bs.length - 1]
                : "";
        bs.push(bA);
      } else {
        if (bx.startsWith("</font")) bs.pop();
        else {
          if (bx.startsWith("<textformat")) {
            let bB = /leading=['"](\d+)/.exec(bw);
            bq.leading = bB ? Number(bB[1]) : 0;
          }
        }
      }
    }
  }
  for (; bq.lines.length > 1 && bq.lines[bq.lines.length - 1].every((bC) => bC.text.trim() === "");)
    bq.lines.pop();
  return bq;
}
function rp(bm, bn = []) {
  return Lu(bm, bn)
    .lines.map((bp) => bp.map((bq) => bq.text).join(""))
    .join("\x20")
    .replace(/\s+/g, "\x20")
    .trim();
}
export {
  yu as a,
  zf as b,
  Zf as c,
  Jf as d,
  Au as e,
  Qf as f,
  Yo as g,
  ih as h,
  an as i,
  Ne as j,
  la as k,
  fn as l,
  Ku as m,
  Ru as n,
  Du as o,
  Bu as p,
  Xu as q,
  Xo as r,
  Uo as s,
  Uu as t,
  Fu as u,
  Gu as v,
  Wu as w,
  ju as x,
  Yu as y,
  qu as z,
  xn as A,
  Ya as B,
  Xi as C,
  qa as D,
  ip as E,
  sp as F,
  op as G,
  ap as H,
  Lu as I,
  rp as J,
  gh as K,
  Jo as L,
  Er as M,
  zu as N,
  Zu as O,
  Ju as P,
  Qu as Q,
  ah as R,
  bh as S,
  Ah as T,
  ka as U,
  Ii as V,
  Wf as W,
};
