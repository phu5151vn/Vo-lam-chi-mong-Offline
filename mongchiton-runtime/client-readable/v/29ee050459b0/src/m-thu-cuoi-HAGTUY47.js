import { e as d } from "./chunk-CLAKDWB6.js";
import "./chunk-JVBNFMXD.js";
import { c as e, f as g } from "./chunk-6W54ZZM5.js";
import {
  A as h,
  C as i,
  D as n,
  E as o,
  F as r,
  G as s,
  I as t,
  J as u,
  N as v,
  O as w,
  R as x,
  r as B,
  s as F,
  t as I,
  u as Q,
  w as T,
} from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import {
  a as a0,
  b as a1,
  c as a2,
  d as a3,
  f as a4,
  g as a5,
  h as a6,
  l as a7,
  m as a8,
  n as a9,
  o as aa,
  p as ab,
  q as ac,
} from "./chunk-6O3VZWKM.js";
import { a as ad } from "./chunk-CFPO2GHV.js";
import { a as ae, c as af } from "./chunk-XTUAYOXE.js";
import { b as ag, c as ah, d as aj, f as ak, g as al, i as am } from "./chunk-ASKQ7ZGO.js";
import {
  $a as an,
  D as ao,
  I as ap,
  J as aq,
  K as ar,
  Ka as au,
  L as av,
  La as aw,
  M as ax,
  Ma as ay,
  N as az,
  Na as aA,
  O as aB,
  P as aC,
  Q as aD,
  R as aE,
  S as aF,
  T as aG,
  U as aH,
  V as aI,
  Va as aJ,
  Wa as aK,
  Xa as aL,
  Ya as aM,
  Za as aN,
  _a as aO,
  ab as aP,
  ja as aQ,
  ka as aR,
  la as aS,
  ma as aT,
  na as aU,
  oa as aV,
  pa as aW,
  qa as aX,
  ra as aY,
  sa as aZ,
  ta as b0,
  wa as b1,
} from "./chunk-3TNL7DKS.js";
import "./chunk-VCEALJVB.js";
import "./chunk-MCIXRWYT.js";
import "./chunk-IERPFVGK.js";
import { b as b2, d as b3, e as b4, g as b5, l as b6, q as b7, v as b8 } from "./chunk-OONJQ7AF.js";
import "./chunk-XMENDNK5.js";
import "./chunk-Q5AQQHQ5.js";
import "./chunk-Y43BGIS7.js";
import "./chunk-U2XBSUAT.js";
import "./chunk-2RNPHYRH.js";
import "./chunk-KBIIUWAQ.js";
import "./chunk-NYNBJRZB.js";
import "./chunk-VJNV44KA.js";
import "./chunk-ASOPM3FN.js";
import "./chunk-QMGGJAR7.js";
import "./chunk-NR7G7JTR.js";
import "./chunk-TALRHGFH.js";
import "./chunk-ZSJPWQZ5.js";
import "./chunk-4R5XLBLK.js";
import "./chunk-HROAJWRT.js";
import "./chunk-UHNAHVYH.js";
import "./chunk-KWP3NJEU.js";
import "./chunk-PI46AC43.js";
import "./chunk-77CHULEZ.js";
import "./chunk-NOBUJN2N.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import { a as b9, b as ba } from "./chunk-QFW2SN56.js";
import "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import { x as bb } from "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-5LYL4IQS.js";
import "./chunk-WOT6VMZA.js";
var fs = Object.freeze({ grenze: '"MK Grenze"', slab: '"MK Roboto Slab"' }),
  _t = null;
function ci(bc, bd, be) {
  _t = _t || document.createElement("canvas").getContext("2d");
  let bf = fs[be];
  return ((_t.font = "500 " + bd + "px " + bf), _t.measureText(bc).width);
}
function ps(bc, bd, be, bf) {
  let bg = 1,
    bh = "";
  for (let bj of bc.match(/[^ ]* |[^ ]+/g) || [""])
    bh && ci((bh + bj).trimEnd(), bd, bf) > be ? (bg++, (bh = bj)) : (bh += bj);
  return bg;
}
function Z(bc, bd, be) {
  let { w: bf, h: bg, base: bh = 18, min: bj = 11, tren: bk = 0 } = be,
    bl = bd.match(/[^ ]* |[^ ]+/g) || [""],
    bm = null;
  for (let bn = bh; bn >= bj && !bm; bn--)
    if (ci(bd.trimEnd(), bn, "grenze") <= bf) bm = { size: bn, lines: [bd] };
    else {
      if (bg >= bn * 2 && bl.length > 1) {
        let bo = null;
        for (let bp = 1; bp < bl.length; bp++) {
          let bq = [bl.slice(0, bp).join(""), bl.slice(bp).join("")],
            br = Math.max(...bq.map((bv) => ci(bv.trimEnd(), bn, "grenze"))),
            bu = [br > bf ? 2 : bl[bp].startsWith("(") ? 0 : 1, br];
          br <= bf &&
            (!bo || bu[0] < bo.score[0] || (bu[0] === bo.score[0] && bu[1] < bo.score[1])) &&
            (bo = { size: bn, lines: bq, score: bu });
        }
        bm = bo;
      }
    }
  return (
    (bm = bm || { size: bj, lines: [bd] }),
    (bc.textContent = ""),
    bm.lines.forEach((bv, bw) => {
      (bw > 0 && bc.append(document.createElement("br")), bc.append(bv.trimEnd()));
    }),
    (bc.style.fontSize = bm.size + "px"),
    bm.lines.length > 1 &&
      ((bc.style.lineHeight = Math.floor(bg / bm.lines.length) + "px"),
      (bc.style.height = bg + "px"),
      (bc.style.marginTop = -bk + "px"),
      (bc.style.overflow = "visible")),
    bm
  );
}
function R(bc, bd) {
  let { w: be, h: bf, base: bg = 15, min: bh = 10, lh: bj = 1.35, fam: bk = "slab" } = bd,
    bl = bc.textContent.split("\x0a"),
    bm = bg;
  for (
    ;
    bm > bh && !(bl.reduce((bn, bo) => bn + ps(bo, bm, be, bk), 0) * bm * bj <= bf);
    bm -= 0.5
  );
  return (
    (bc.style.fontSize = bm + "px"),
    (bc.style.lineHeight = Math.round(bm * bj * 10) / 10 + "px"),
    bm
  );
}
var p = Object.freeze({
  VANG: "#f4ed8a",
  NGOC: "#73eebb",
  CAM: "#ffba2f",
  XANH: "#38ff26",
  DO: "#ff3a3a",
  TRANG: "#ffffff",
});
function Tt() {
  return b5(b4("Ride#增加生命增加内力增加体力增加攻击增加防御增加暴击增加闪避增加", [""]))
    .map((bc) => bc.text)
    .join("")
    .split("\x0a")
    .map((bc) => bc.trim())
    .filter(Boolean);
}
function y(bc, bd, be, bf, bg, bh) {
  let bj = F(B("div", "mtc-i mtc-i-" + bd), { x: be, y: bf, w: bg, h: bh });
  return (bc.append(bj), bj);
}
function m(bc, bd, be, bf, bg, bh, bj) {
  let bk = F(B("div", "mtc-t " + (be || ""), bd), { x: bf, y: bg, w: bh, h: bj });
  return (bc.append(bk), bk);
}
function $(bc, bd, be, bf, bg) {
  let bh = F(B("div", "mtc-tieu"), { x: be, y: bf, w: bg, h: 33 }),
    bj = I(bd, "the-chon");
  return (bh.append(bj), bc.append(bh), { el: bh, dat: (bk) => Q(bj, bk) });
}
function A(bc, bd = !1) {
  let be = B("div", "mtc-nhom" + (bd ? " hidden" : ""));
  return (bc.append(be), be);
}
function L(bc, bd) {
  bc.textContent = "";
  for (let be of b5(bd)) {
    let bf = B("span", "", be.text);
    (be.color && (bf.style.color = be.color),
      be.underline && (bf.style.textDecoration = "underline"),
      bc.append(bf));
  }
  bc.style.whiteSpace = "pre-line";
}
function O(bc) {
  return bc > 0 ? bb("/res/data/ico_jpg/icon_" + bc + ".jpg") : "";
}
function S(bc, bd, be, bf = {}) {
  (bc.classList.add("mtc-nc"),
    bc.style.setProperty("--nc-w", bd + "px"),
    bc.style.setProperty("--nc-h", be + "px"));
  for (let bg of ["t", "b", "l", "r"]) bc.style.setProperty("--nc-" + bg, (bf[bg] || 0) + "px");
  return bc;
}
function wt(bc, bd = {}) {
  return (bc.el.classList.remove("mk-cham"), S(bc.el, 40, 33, bd), bc);
}
function It(bc, bd, be, bf) {
  let bg = Array.from({ length: ao }, (bh, bj) => {
    let bk = {
        id: 0,
        d: e({
          x: bd.x + bd.buoc * bj,
          y: bd.y,
          co: bd.co,
          khe: bd.buoc - bd.co,
          vao: bc,
          onBam: bf ? () => bf(bj) : void 0,
        }),
      },
      bl = be();
    return (
      !bf && bl && bl.bindTip
        ? ((bk.d.el.dataset.vlTap = "1"),
          bl.bindTip(bk.d.el, () => (bk.id > 0 ? { skill: a5(be(), bk.id) } : null)))
        : bf &&
          M(bk.d.el, () => {
            let bm = be(),
              bn = bk.id > 0 && bm && bm.known ? bm.known(bk.id) : null;
            bn && bm.showEntryTip && bm.showEntryTip(bk.d.el, { known: bn });
          }),
      bk
    );
  });
  return {
    set(bh, bj) {
      let bk = be();
      bg.forEach((bl, bm) => {
        let bn = !!bh && bm < bh.count;
        ((bl.id = (bn && bh.skills[bm]) || 0),
          bl.d.datDo({
            hinh: bl.id ? a6(bk, bl.id) : "",
            chuaMo: !bn,
            so: bl.id && bj && bk && bk.levelText ? bk.levelText(bl.id) : "",
          }));
      });
    },
  };
}
function M(bc, bd) {
  bc.addEventListener("contextmenu", (be) => {
    (be.preventDefault(), bd(be));
  });
}
function C(bc, bd, be = 350) {
  let bf = x({ neo: bc, w: be });
  if (typeof bd == "string") {
    let bg = B("div", "mtc-giai");
    (L(bg, bd), bf.noiDung.append(bg));
  } else bf.noiDung.append(...bd);
  return (bf.datCho(), bf);
}
function V(bc) {
  let bd = !1,
    be = h({
      tieuDe: bc.tieuDe,
      x: bc.x,
      y: bc.y,
      w: bc.w,
      h: bc.h,
      tieuDeW: bc.tieuDeW || 300,
      hoaVan: !1,
      ten: "mtc-hop",
      onDong: () => bf(null),
    });
  ((be.el.dataset.stack = "modal"), be.el.insertBefore(B("div", "mk-che"), be.el.firstChild));
  function bf(bm) {
    bd || ((bd = !0), be.huy(), bm ? bm() : bc.onHuy && bc.onHuy());
  }
  be.them(o({ kieu: "toi", x: be.x + 1, y: be.y + 36, w: be.w - 2, h: be.h - 36 - 1 }));
  let bg = F(B("div", "mtc-hop-chu" + (bc.trai ? " is-trai" : "")), {
    x: be.x + 30,
    y: be.y + (bc.loiY != null ? bc.loiY : 45),
    w: be.w - 60,
    h: bc.loiH,
  });
  (L(bg, bc.loi), be.them(bg));
  let bh = bc.nut.map((bm) => bm.w || 200),
    bj = 10,
    bk = bh.reduce((bm, bn) => bm + bn, 0) + bj * (bh.length - 1),
    bl = be.x + (be.w - bk) / 2;
  return (
    bc.nut.forEach((bm, bn) => {
      (be.them(
        s({
          chu: bm.chu,
          kieu: bm.kieu || "to",
          x: bl,
          y: be.y + (bc.nutY != null ? bc.nutY : be.h - 65 - 25),
          w: bh[bn],
          khe: { x: bj },
          onBam: () => bf(bm.chay || (() => {})),
        }),
      ),
        (bl += bh[bn] + bj));
    }),
    bc.them && bc.them(be),
    be.hien(),
    { win: be, dong: () => bf(() => {}) }
  );
}
var nt = Object.freeze({
  base: { [aX]: [0, 0], [aZ]: [448, 0], [aY]: [0, 92], [b0]: [448, 92] },
  extra: {},
});
function ot(bc, bd) {
  let be = !!(bd && bd.god),
    bf = (bj) => (bc ? bc[bj] : 1),
    bg = (bj) => String((be && Number(bj)) || 0),
    bh = be ? p.XANH : p.DO;
  return (
    "<font color='" +
    bh +
    "\x27>" +
    b4(be ? "#梦幻神丹已激活" : "#梦幻神丹未激活") +
    "</font><br><font color='" +
    p.CAM +
    "\x27>" +
    b4("#总梦幻度越高，则坐骑为您加成的额外附加属性就会越高，最大可翻倍加成") +
    "</font><br><font color='" +
    p.VANG +
    "\x27>" +
    b4("#总梦幻度：") +
    bf("dream") +
    "%<br>" +
    b4("#总梦幻度") +
    "=\x20" +
    b4("#悟性梦幻度") +
    "+" +
    b4("#四项潜力梦幻度") +
    "+" +
    b4("#技能梦幻度") +
    "+" +
    b4("#本坐骑使用梦幻丹颗数") +
    "*1%</font><br><font color='" +
    p.NGOC +
    "\x27>" +
    b4("#坐骑悟性梦幻度：") +
    bf("dreamSavvy") +
    "% (" +
    b4("#当前悟性") +
    " / " +
    b4("#悟性最大值") +
    " / 10 * 100%)<br>" +
    b4("#四项潜力梦幻度：") +
    bf("dreamPot") +
    "% (" +
    b4("#四项潜力当前值之和") +
    " / " +
    b4("#四项潜力最大值之和") +
    " / 3 * 100%)<br>" +
    b4("#坐骑技能梦幻度：") +
    bf("dreamSkill") +
    "% (" +
    b4("#当前技能数量") +
    " / " +
    b4("#最大技能数量") +
    " / 10 * 100%)<br>" +
    b4("#梦幻丹追加比例：") +
    bf("dreamPills") +
    "%<br>" +
    b4("#本坐骑使用梦幻丹颗数：") +
    bf("dreamPills") +
    "</font><br><font color='" +
    bh +
    "\x27>" +
    b4("#攻击:+") +
    bg(bd && bd.godAtk) +
    "   " +
    b4("#防御:+") +
    bg(bd && bd.godDef) +
    "   " +
    b4("#血量上限:+") +
    bg(bd && bd.godHp) +
    "</font>"
  );
}
var vs = [200612, 200613],
  at = Object.freeze({
    chonThu: "Chọn một thú cưỡi",
    chonKyNang: "Chọn kỹ năng muốn tái tạo",
    taiTaoThanh: "Tái tạo kỹ năng đã chọn thành",
    truongThanh: "Trưởng thành",
    potGioiHan: "Tiềm năng Đơn thú cưỡi chỉ giới hạn dùng cho [Sư Tử] trở lên",
  }),
  ri = (bc) => bc.replace(/^\s*\d+\s*[:：.]\s*/, "").trim(),
  qt = class {
    constructor(bc, bd) {
      ((this.deps = bc),
        (this.kind = bd.kind),
        (this.selected = 0),
        (this.data = null),
        (this.avatarSeq = 0));
      let be = (this.win = h({
          tieuDe: bd.tieuDe,
          x: bd.x,
          y: bd.y,
          w: bd.w,
          h: bd.h,
          tieuDeW: bd.tieuDeW,
          ten: "mtc-frame",
          onDong: () => this.dong(),
        })),
        bf = (this.f = be.el),
        { sx: bg, sy: bh } = bd;
      (y(bf, "dan-tab", bg - 223, bh - 2, 214, 222.5),
        (this.dem = $(bf, "", bg - 222, bh + 4, 212)),
        (this.ds = F(B("div", "mtc-ds"), { x: bg - 211, y: bh + 53, w: 190, h: 166 })),
        bf.append(this.ds),
        y(bf, "dan-stat", bg, bh, 530, 219),
        (this.avatar = B("div", "mtc-avatar")),
        bf.append(this.avatar),
        (this.avatarBox = { cx: bg + 265, cy: bh + 116, boxW: 300, boxH: 130 }),
        (this.gear = new ag({ layout: nt, items: bc.items })),
        this.gear.root.classList.add("mtc-gear"),
        F(this.gear.root, { x: bg + 10, y: bh + 55 }),
        bf.append(this.gear.root),
        (this.ten = $(bf, at.chonThu, bg + 75, bh + 3, 380)),
        (this.cap = m(bf, "", "mtc-giua", bg + 425, bh + 8, 94)));
      let bj = y(bf, "thanh-mh", bg + 153, bh + bd.mhDy, 223.5, 22.6);
      (bj.classList.add("mtc-mh"),
        S(bj, 223.5, 22.6, { t: 30, b: 5 }),
        (bj.dataset.vlTap = "1"),
        bj.addEventListener("click", () => this.data && C(bj, this.mhLoi(), 653)),
        (this.mhDay = F(B("div", "mtc-mh-day"), { x: bg + 172, y: bh + bd.mhDy + 7, w: 0 })),
        bf.append(this.mhDay));
    }
    ["mhLoi"]() {
      return ot(this.data, null);
    }
    get ["visible"]() {
      return this.win.mo;
    }
    ["show"]() {
      let bc = !this.visible;
      (this.win.hien(), bc && ((this.selected = 0), this.loadList()));
    }
    ["raise"]() {
      this.win.hien();
    }
    ["close"]() {
      this.win.dong();
    }
    ["dong"]() {
      this.gear.hideTip();
    }
    ["loadList"]() {
      let { list: bc } = this.deps.mounts();
      (this.reset(), (this.selected = 0), this.renderList());
      let bd = bc.length > 0 ? bc[0].id : 0;
      bd > 0 && this.pick(bd, !1);
    }
    ["renderList"]() {
      let { list: bc, maxSlot: bd, rideId: be } = this.deps.mounts();
      (this.dem.dat(b4("#携带数量") + "\x20" + bc.length + "/" + bd),
        (this.ds.textContent = ""),
        bc.forEach((bf, bg) => {
          let bh = F(
              B(
                "div",
                "mtc-dong mk-dong mk-dong--ds" + (bf.id === this.selected ? " is-chon" : ""),
              ),
              { x: 0, y: 51.1 * bg },
            ),
            bj = B("div", "mtc-o40 is-thu"),
            bk = B("div", "mtc-icon"),
            bl = O(bf.icon);
          (bl && (bk.style.backgroundImage = 'url("' + bl + "\x22)"),
            bj.append(bk),
            bf.id === be && bj.append(B("div", "mtc-trang-thai zq-art-ride-state-qi")));
          let bm = B("div", "mtc-t mtc-ten"),
            bn = B("span");
          (Z(bn, bf.name, { w: 134, h: 26, tren: 3 }),
            bm.append(bn, B("span", "mtc-mong", bf.grade + "\x20" + b4("#级"))),
            bh.append(bj, bm),
            (bh.dataset.vlTap = "1"),
            bh.addEventListener("click", () => this.pick(bf.id, !0)),
            this.ds.append(bh));
        }));
    }
    ["pick"](bc, bd) {
      (bd && this.reset(),
        (this.selected = bc),
        (this.data = null),
        this.renderList(),
        this.deps.show(this.kind, bc));
    }
    ["mountsChanged"]() {
      if (!this.visible) return;
      let { list: bc } = this.deps.mounts();
      if (this.selected > 0 && !bc.some((bd) => bd.id === this.selected)) {
        this.loadList();
        return;
      }
      this.renderList();
    }
    ["reselect"](bc) {
      let { list: bd } = this.deps.mounts();
      bd.some((be) => be.id === bc) && ((this.selected = bc), this.renderList());
    }
    ["reset"]() {
      (this.gear.set([]),
        this.ten.dat(at.chonThu),
        (this.cap.textContent = ""),
        (this.mhDay.style.width = "0"),
        this.avatarSeq++,
        aL(this.avatar, null, this.avatarBox),
        (this.data = null));
    }
    ["onDan"](bc) {
      if (!this.visible || bc.kind !== this.kind || bc.id !== this.selected) return !1;
      ((this.data = bc),
        this.ten.dat(bc.name),
        (this.cap.textContent = b4("#等级") + "\x20" + bc.grade),
        (this.mhDay.style.width = (186 * Math.min(Math.max(bc.dream, 0), 100)) / 100 + "px"),
        this.gear.set(bc.gear));
      let bd = ++this.avatarSeq;
      return (
        aL(this.avatar, null, this.avatarBox),
        aJ(bc.avatar).then((be) => {
          bd === this.avatarSeq && aL(this.avatar, be, this.avatarBox);
        }),
        !0
      );
    }
  };
function mi(bc, bd, be, bf) {
  let bg = F(B("div", "mtc-ky"), { x: bd, y: be });
  S(bg, 60, 60, { t: 8, b: 8, l: 4, r: 4 });
  let bh = B("div", "mtc-ky-icon");
  return (
    bg.append(bh),
    bf && ((bg.dataset.vlTap = "1"), bg.addEventListener("click", bf)),
    bc.append(bg),
    {
      o: bg,
      datId(bj) {
        let bk = bj ? b3(bj) : null,
          bl = bk ? O(bk.icon) : "";
        bh.style.backgroundImage = bl ? 'url("' + bl + "\x22)" : "";
      },
    }
  );
}
function xs(bc) {
  let bd = b4(bc.useway === 1 ? "#主动技能" : "#被动技能"),
    be = "";
  return (
    bc.tuijian === 1
      ? (be = "<font color='" + p.XANH + "'>【" + b4("#推荐骑乘坐骑学习") + "】</font>")
      : bc.tuijian === 2 &&
        (be = "<font color='" + p.VANG + "'>【" + b4("#推荐出战坐骑学习") + "】</font>"),
    "<font color='" +
      p.XANH +
      "'>【" +
      bc.name +
      "】</font><font color='" +
      p.TRANG +
      "'>【" +
      bd +
      "】</font>" +
      be
  );
}
var li = class {
    constructor(bc) {
      this.onPick = bc;
      let bd = (this.win = h({
        tieuDe: b4("#坐骑技能大全"),
        x: 320,
        y: 25,
        w: 641,
        h: 695,
        tieuDeW: 288,
        hoaVan: !1,
        ten: "mtc-frame",
        onDong: () => this.dong(),
      }));
      this.ds = g({
        x: 350,
        y: 89,
        w: 586,
        rong: 557,
        h: 596,
        dongCao: 147,
        khe: 10,
        kieu: "tron",
        thanh: { x: 561, y: 2, h: 596 },
        vao: bd.el,
        veDong: (be, bf, bg) => this.veDong(be, bg),
      });
    }
    get ["visible"]() {
      return this.win.mo;
    }
    ["veDong"](bc, bd) {
      (y(bd, "sk-dong", 0, 0, 557, 147),
        y(bd, "sk-o", 18.5, 40, 63, 63),
        mi(bd, 20, 41.5, null).datId(bc.id));
      let be = m(bd, "", "mtc-slab", 100, 16.5, 321, 25);
      (L(be, xs(bc)), (be.style.whiteSpace = "nowrap"));
      let bf = m(bd, "", "mtc-slab mtc-ngoc", 100, 51.5, 321, 75);
      (L(bf, bc.desc.replace(/^(\[[^\]]*\])/, "<font color='" + p.CAM + "'>$1</font>")),
        (bf.style.whiteSpace = "normal"),
        R(bf, { w: 321, h: 75 }),
        s({
          chu: b4("#选择"),
          kieu: "nho",
          x: 441,
          y: 51.5,
          w: 96,
          h: 40,
          vao: bd,
          onBam: () => this.onPick(bc.id),
        }));
    }
    ["hien"](bc) {
      (this.win.hien(), this.ds.datDs(bc));
    }
    ["dong"]() {
      this.win.dong();
    }
  },
  Pt = class extends qt {
    constructor(bc) {
      (super(bc, {
        kind: aQ,
        tieuDe: b4("#坐骑技能重置"),
        x: 240,
        y: 76,
        w: 792,
        h: 618,
        tieuDeW: 312,
        sx: 482,
        sy: 115,
        mhDy: 186,
      }),
        (this.skill = 0),
        (this.newSkill = 0),
        (this.itemId = b1.Skill));
      let bd = this.f;
      (y(bd, "sk-trai", 258, 342, 374, 228),
        y(bd, "sk-phai", 639, 342, 375, 228),
        r({ chu: at.chonKyNang, x: 280, y: 353, w: 346, vao: bd }),
        r({ chu: at.taiTaoThanh, x: 654, y: 353, w: 346, vao: bd }),
        y(bd, "sk-8o", 280.5, 398.5, 333, 152.5),
        (this.o8 = []));
      for (let be = 0; be < 8; be++) {
        let bf = mi(bd, 282 + 90 * (be % 4), 400 + 90 * Math.floor(be / 4), () =>
          this.chonKyNang(be),
        );
        this.o8.push(bf);
      }
      ((this.ids = []),
        y(bd, "sk-o", 795.5, 413.5, 63, 63),
        (this.oMoi = mi(bd, 797, 415, () => this.giaiMoi())),
        (this.moTa = m(bd, "", "mtc-slab mtc-ngoc mtc-giua", 661, 480, 340, 40)),
        (this.moTa.style.whiteSpace = "normal"),
        s({
          chu: b4("RideSkillResetPanel#查阅"),
          kieu: "nho",
          x: 761,
          y: 525,
          w: 130,
          h: 39,
          vao: bd,
          onBam: () => this.traCuu(),
        }),
        y(bd, "dan-info", 259, 590, 552, 61),
        m(
          bd,
          b4("RideSkillResetPanel#技能丹仅限【麒麟】以上坐骑使用"),
          "mtc-xanh mtc-giua",
          259,
          607,
          552,
        ),
        s({
          chu: b4("RideSkillResetPanel#确定重置"),
          kieu: "vang",
          x: 820,
          y: 590,
          w: 194,
          h: 59,
          vao: bd,
          onBam: () => this.xacNhan(),
        }),
        (this.list = new li((bg) => {
          (this.datMoi(bg), this.list.dong());
        })));
    }
    ["setItem"](bc) {
      this.itemId = bc;
    }
    ["itemName"]() {
      let bc = this.deps.items(),
        bd = bc ? bc.def(this.itemId) : void 0;
      return bd ? bd.name : "";
    }
    ["dong"]() {
      (super.dong(), this.list.dong());
    }
    ["close"]() {
      (this.list.dong(), super.close());
    }
    ["reset"]() {
      (super.reset(),
        this.o8 &&
          ((this.ids = []),
          this.o8.forEach((bc) => {
            (bc.datId(0), bc.o.classList.remove("is-chon"));
          }),
          (this.skill = 0),
          this.datMoi(0)));
    }
    ["onDan"](bc) {
      return super.onDan(bc)
        ? ((this.ids = bc.skills.slice(0, 8)),
          this.o8.forEach((bd, be) => {
            (bd.datId(this.ids[be] || 0), bd.o.classList.remove("is-chon"));
          }),
          !0)
        : !1;
    }
    ["chonKyNang"](bc) {
      let bd = this.ids[bc];
      if (!bd) return;
      ((this.skill = bd), this.o8.forEach((bf, bg) => bf.o.classList.toggle("is-chon", bg === bc)));
      let be = b3(bd);
      be &&
        C(
          this.o8[bc].o,
          "<font color='" +
            p.VANG +
            "\x27>" +
            be.name +
            "</font><br><font color='" +
            p.TRANG +
            "\x27>" +
            be.desc +
            "</font>",
          330,
        );
    }
    ["traCuu"]() {
      this.list.hien(b8().filter((bc) => !vs.includes(bc.id)));
    }
    ["datMoi"](bc) {
      let bd = bc > 0 ? b3(bc) : void 0;
      ((this.newSkill = bd ? bc : 0),
        this.oMoi.datId(this.newSkill),
        (this.moTa.textContent = bd
          ? "【" +
            bd.name +
            "】 【" +
            b4(bd.useway === 1 ? "#主动技能" : "#被动技能") +
            "】\x20" +
            bd.desc
          : ""),
        bd && R(this.moTa, { w: 340, h: 44, base: 15, min: 10 }));
    }
    ["giaiMoi"]() {
      let bc = b3(this.newSkill);
      bc &&
        C(
          this.oMoi.o,
          "<font color='" +
            p.VANG +
            "\x27>" +
            bc.name +
            "</font><br><font color='" +
            p.TRANG +
            "\x27>" +
            bc.desc +
            "</font>",
          330,
        );
    }
    ["xacNhan"]() {
      let bc = b3(this.skill),
        bd = b3(this.newSkill);
      if (!bc || !bd || this.selected <= 0) return;
      let be = this.selected,
        bf = this.data ? this.data.name : "",
        bg = b4("RideSkillResetPanel#KyNangDon", [bf, bc.name, bd.name, this.itemName()]);
      this.deps.dialogs.alert(bg, () => this.deps.resetSkill(be, bc.id, bd.id, this.itemId), {
        ok: b4("RideSkillResetPanel#确定重置"),
        cancel: b4("RideSkillResetPanel#我再想想"),
        lead: 6,
      });
    }
  },
  di = [
    [aT, "#攻击潜力"],
    [aU, "#防御潜力"],
    [aW, "#轻身潜力"],
    [aV, "#健体潜力"],
  ],
  ys = { [aT]: "#进攻", [aU]: "#防御", [aV]: "#健体", [aW]: "#轻身" };
function Zi(bc, bd, be) {
  y(bc, "pot-bar", bd - 4.25, be - 4.25, 223, 26.5);
  let bf = F(B("div", "mtc-day"), { x: bd + 3.2, y: be + 4.5, w: 0 }),
    bg = F(B("div", "mtc-chu-thanh"), { x: bd + 43, y: be + 1, w: 128 });
  return (
    bc.append(bf, bg),
    {
      dat(bh, bj, bk) {
        let bl = !(bh <= bj && bj !== 0);
        bf.style.width = (bl ? 205.9 : Math.max(0, (bh / bj) * 205.9)) + "px";
        let bm = bk > 0 ? "+" + bk : "";
        bg.textContent = bh + bm + "/" + bj + bm;
      },
      xoa() {
        ((bf.style.width = "0"), (bg.textContent = ""));
      },
    }
  );
}
var Kt = class extends qt {
    constructor(bc) {
      (super(bc, {
        kind: aR,
        tieuDe: b4("#坐骑潜能丹"),
        x: 224,
        y: 31,
        w: 792,
        h: 665,
        tieuDeW: 388,
        sx: 466,
        sy: 117,
        mhDy: 184,
      }),
        (this.type = aT),
        (this.tong = 0));
      let bd = this.f;
      (y(bd, "dan-dau", 244, 70, 752, 40.5),
        $(bd, ri(b4("RideQianNengDanPanel#1")), 244, 73, 752),
        y(bd, "pot-trai", 242, 341, 374, 269),
        y(bd, "pot-trai-dau", 243, 342, 372, 69));
      let [be, bf] = ri(b4("RideQianNengDanPanel#2")).split(/\s*(?=\()/);
      ($(bd, be, 243, 345, 372),
        bf && $(bd, bf, 243, 372, 372),
        y(bd, "pot-phai", 622, 341, 375, 269),
        $(bd, ri(b4("RideQianNengDanPanel#3")), 623, 358, 374),
        (this.trai = m(bd, "", "mtc-ngoc", 258, 412, 291)),
        (this.phai = m(bd, "", "mtc-ngoc", 641, 412, 291)),
        (this.ticks = []),
        (this.bars = {}),
        di.forEach(([bg, bh], bj) => {
          let bk = 443 + 42 * bj,
            bl = wt(t({ chu: "", x: 255, y: bk, vao: bd, onDoi: () => this.chon(bg) }), {
              t: 4.5,
              b: 4.5,
              l: 25,
            }),
            bm = m(bd, b4(bh), "mtc-nhan mtc-bam", 295, bk + 2, 80);
          ((bm.dataset.vlTap = "1"),
            bm.addEventListener("click", () => this.chon(bg)),
            S(bm, 80, 27, { t: 7.5, b: 7.5 }),
            this.ticks.push({ type: bg, tick: bl }),
            (this.bars[bg] = Zi(bd, 385, bk + 6)));
        }),
        (this.tickXem = t({ chu: "", x: 638, y: 443, bat: !0, vao: bd })),
        (this.tickXem.el.style.pointerEvents = "none"),
        (this.tenXem = m(bd, "", "mtc-nhan", 678, 445, 80)),
        (this.barXem = Zi(bd, 766, 449)),
        y(bd, "dan-info", 240, 620, 552, 61),
        m(bd, at.potGioiHan, "mtc-ngoc mtc-giua", 329, 637, 391),
        s({
          chu: b4("RideQianNengDanPanel#增加潜能"),
          kieu: "vang",
          x: 802,
          y: 620,
          w: 194,
          h: 59,
          vao: bd,
          onBam: () => this.xacNhan(),
        }),
        this.chon(aT));
    }
    ["chon"](bc) {
      this.type = bc;
      for (let bh of this.ticks) bh.tick.datBat(bh.type === bc);
      this.tenXem.textContent = b4(di.find((bj) => bj[0] === bc)[1]);
      let bd = this.data;
      if (!bd) {
        (this.barXem.xoa(), (this.phai.textContent = ""));
        return;
      }
      let be = bd.pots[bc],
        bf = 0;
      for (let bj of Object.keys(bd.pots)) bf += bd.pots[bj].extra;
      let bg = be.add + be.extra;
      (this.barXem.dat(be.now, be.max, bg),
        (this.phai.textContent =
          at.truongThanh + "\x20" + this.tong + (bg !== 0 ? "\x20+" + (be.add + bf) : "")));
    }
    ["reset"]() {
      (super.reset(),
        this.bars &&
          ((this.tong = 0),
          (this.trai.textContent = ""),
          (this.phai.textContent = ""),
          this.barXem.xoa(),
          Object.values(this.bars).forEach((bc) => bc.xoa())));
    }
    ["onDan"](bc) {
      if (!super.onDan(bc)) return !1;
      let bd = 0,
        be = 0;
      for (let [bf] of di) {
        let bg = bc.pots[bf];
        (this.bars[bf].dat(bg.now, bg.max, bg.extra), (bd += bg.now), (be += bg.extra));
      }
      return (
        (this.tong = bd),
        (this.trai.textContent = at.truongThanh + "\x20" + bd + (be !== 0 ? "\x20+" + be : "")),
        this.chon(this.type),
        !0
      );
    }
    ["xacNhan"]() {
      let bc = this.data;
      if (this.selected <= 0 || !bc) return;
      let bd = this.selected,
        be = this.type,
        bf = bc.pots[be].add,
        bg = this.deps.items(),
        bh = bg ? bg.def(b1.Pot) : void 0,
        { list: bj } = this.deps.mounts(),
        bk = bj.find((bm) => bm.id === bd),
        bl = b4("Mount_MainCharRideQiannengdanPanelMediator#您确认要将坐骑", [
          bk ? bk.name : bc.name,
          b4(ys[be]),
          bf,
          bf,
          bh ? bh.name : "",
        ]);
      this.deps.dialogs.alert(bl, () => this.deps.potPill(bd, b1.Pot, be));
    }
  },
  kt = null,
  Ji = 0;
function bt(bc, bd, be) {
  (kt && kt.remove(), clearTimeout(Ji));
  let bf = bd.split(/<br>|\n/).length > 2 || bd.length > 60,
    bg = bf ? 195 : 100,
    bh = F(B("div", "mtc-an"), { x: 440, y: 360 - bg / 2, w: 400, h: bg });
  ((bh.dataset.stack = "none"), y(bh, bf ? "kq-cao" : "kq", 0, 0, 400, bg));
  let bj = F(B("div", "mtc-kq"), { x: 0, y: 0, w: 400, h: bg });
  ((bj.style.color = be === null ? p.VANG : be ? p.XANH : p.DO),
    L(bj, bd),
    bh.append(bj),
    bc.append(bh),
    (kt = bh),
    (Ji = setTimeout(() => {
      (bh.remove(), kt === bh && (kt = null));
    }, 2500)));
}
var Xt = class {
  constructor(bc) {
    ((this.pc = new a1(bc)), (this.mo = []));
  }
  ["giu"](bc) {
    return (this.mo.push(bc), bc);
  }
  ["closeAll"]() {
    for (let bc of this.mo.splice(0)) bc.dong();
    this.pc.closeAll();
  }
  ["alert"](bc, bd, be = {}) {
    this.giu(
      V({
        tieuDe: "Thông báo",
        w: 448,
        h: 283,
        loi: bc,
        loiH: 150,
        loiY: 50,
        nut: [{ chu: be.ok || b9, kieu: "vang", chay: bd }, { chu: be.cancel || ba }],
      }),
    );
  }
  ["release"](bc, bd) {
    this.giu(
      V({
        tieuDe: b4("#坐骑放生"),
        w: 448,
        h: 283,
        loiY: 50,
        loiH: 150,
        loi:
          "" +
          b4("#您希望将该坐骑放生吗？") +
          (bd ? "<br>" + bd.name + " - cấp " + bd.grade : "") +
          "<br><font color='" +
          p.CAM +
          "\x27>" +
          b4("ReleaseRidePanel#放生后") +
          "</font>",
        nut: [{ chu: b4("#确定"), kieu: "vang", chay: bc }, { chu: b4("#取消") }],
      }),
    );
  }
  ["pickMount"](bc, bd) {
    this.giu(ws(bc, bd));
  }
  ["moViTri"](bc) {
    (this.hopVT ||
      ((this.hopVT = d({
        ten: "mtc-mo-vi-tri",
        x: 674,
        y: 188,
        h: 434,
        dx: -10,
        dy: 14,
        nenToi: !0,
        text: { buy: ae["购买"], how: ae["获得途径"], ok: ae["确定"], cancel: ae["取消"] },
        onMua: (be) => this.curVT && this.curVT.onBuy(be),
        onDongY: () => {
          let be = this.curVT;
          be && be.have >= be.need && (this.dongViTri(), be.onOk());
        },
        onHuy: () => this.dongViTri(),
      })),
      this.giu({ dong: () => this.dongViTri() })),
      (this.curVT = bc));
    let bd = af({
      ride: !0,
      slot: !0,
      index: bc.index,
      def: bc.def,
      itemId: bc.itemId,
      need: bc.need,
    });
    (this.hopVT.ve({
      title: ae["格数扩展"],
      need: bd.need,
      name: bd.itemName,
      def: bc.def,
      itemId: bc.itemId,
      have: bc.have,
      needN: bc.need,
      enough: bc.have >= bc.need,
      hideMua: !1,
      ways: bd.ways,
      ask: bd.ask,
      gain: bd.note,
    }),
      this.hopVT.w.hien());
  }
  ["dongViTri"]() {
    ((this.curVT = null), this.hopVT && this.hopVT.w.an());
  }
  ["skillStudy"](bc, bd, be) {
    this.pc.skillStudy(bc, bd, be);
  }
  ["levelLess"](bc, bd, be) {
    this.giu(
      V({
        tieuDe: b4("#等级不足"),
        w: 448,
        h: 300,
        loiY: 45,
        loiH: 165,
        loi:
          "" +
          b4("#成功进阶后的新坐骑：") +
          bc +
          "<br><font color='" +
          p.XANH +
          "\x27>" +
          b4("UpgradeLevelLessPanel#坐骑进阶提醒", [bd, p.XANH]),
        nut: [{ chu: b4("#继续进阶"), kieu: "vang", chay: be }, { chu: b4("#取消") }],
      }),
    );
  }
  ["noCharm"](bc, bd = "") {
    let be = null,
      bf = !1,
      bg = V({
        tieuDe: "Thông báo",
        x: 684,
        y: 87,
        w: 448,
        h: 372,
        loiY: 40,
        loiH: 190,
        loi:
          b4("#您的坐骑在炼骨进阶时将承受着极大的痛苦：") +
          "<br><font color='" +
          p.CAM +
          "\x27>" +
          b4("#如果您没有放入进阶符的话，坐骑的悟性，技能，品级均会重新生成。") +
          "</font><br><font color='" +
          p.XANH +
          "\x27>" +
          b4("#如果您放入了进阶符，则坐骑的悟性，技能，品级均保持不变进阶。") +
          "</font><br>" +
          (bd ? "<font color='" + p.DO + "\x27>" + bd + "</font><br>" : "") +
          ("<font color='" +
            p.DO +
            "\x27>" +
            b4("#您当前选择没有使用进阶符，您确认这样操作吗？") +
            "</font>"),
        nut: [
          {
            chu: b4("#确定"),
            kieu: "vang",
            chay: () => {
              ((bf = !0), bc(!0, !!(be && be.bat)));
            },
          },
        ],
        them: (bh) => {
          bd || (be = t({ chu: b4("#下次不弹出本提示"), x: bh.x + 40, y: bh.y + 232, vao: bh.el }));
        },
        onHuy: () => {
          bf || bc(!1, !!(be && be.bat));
        },
      });
    this.giu(bg);
  }
  ["guide"](bc, bd) {
    this.giu(
      V({
        tieuDe: bd,
        w: 640,
        h: 400,
        tieuDeW: 400,
        loiY: 45,
        loiH: 250,
        trai: !0,
        loi: bc,
        nut: [{ chu: b9, kieu: "vang" }],
      }),
    );
  }
  ["feedTip"](bc) {
    this.giu(
      V({
        tieuDe: b4("#坐骑驯养"),
        w: 520,
        h: 420,
        loiY: 40,
        loiH: 280,
        trai: !0,
        loi:
          b4("RideFeedTipPanel#炼骨进阶提示") +
          "<br><font color='" +
          p.XANH +
          "\x27>" +
          b4("RideFeedTipPanel#祝福值提示") +
          "</font><br><font color='" +
          p.DO +
          "\x27>" +
          b4("RideFeedTipPanel#特别公告1") +
          "</font>",
        nut: [
          { chu: b4("#我明白了") },
          { chu: b4("#继续进阶"), kieu: "vang", chay: bc || (() => {}) },
        ],
      }),
    );
  }
  ["shenQiZiZhi"](bc) {
    this.giu(
      V({
        tieuDe: "Thông báo",
        x: 429,
        y: 145,
        w: 444,
        h: 386,
        tieuDeW: 253,
        loiY: 45,
        loiH: 230,
        nutY: 274,
        loi: b4("ShenQiZiZhiDan#神奇资质丹活动说明", [p.XANH, p.DO])
          .replace(/<\/?textfor[a-z]*[^>]*>/g, "")
          .replace(/<br>(?!<br>)/g, "\x20"),
        nut: [{ chu: b4("#立即使用"), chay: bc }, { chu: b4("#稍后使用") }],
      }),
    );
  }
  ["godBone"](bc) {
    this.giu(
      V({
        tieuDe: b4("#神奇炼骨丹"),
        x: 429,
        y: 145,
        w: 444,
        h: 474,
        tieuDeW: 297,
        loiY: 45,
        loiH: 330,
        loi: b4("ShenQiLianGuDanPanel#神奇炼骨丹活动说明1", [
          p.CAM,
          p.XANH,
          p.DO,
          p.VANG,
          p.DO,
          p.DO,
        ])
          .replace(/<\/?textfor[a-z]*[^>]*>/g, "")
          .replace(/<br>(?!<br>)/g, "\x20"),
        nut: [{ chu: b4("#立即使用"), chay: bc }, { chu: b4("#稍后使用") }],
      }),
    );
  }
};
function Ts(bc, bd, be) {
  let bf = F(B("div", "mtc-thanh-xt"), { x: bd, y: be }),
    bg = F(B("div", "mtc-thanh-xt-day"), { x: 1, y: 1, w: 0 });
  bf.append(bg);
  let bh = F(B("div", "mtc-chu-thanh"), { x: bd + 11, y: be + 1.3, w: 108 });
  return (
    bc.append(bf, bh),
    {
      dat(bj, bk, bl = 0) {
        let bm = bk > 0 ? Math.min(1, Math.max(0, bj / bk)) : 0;
        bg.style.width = 128 * bm + "px";
        let bn = bl > 0 ? "+" + bl : "";
        bh.textContent = bj + bn + "/" + bk + bn;
      },
    }
  );
}
var Ut = class {
    constructor(bc, bd) {
      ((this.deps = bd),
        (this.want = { where: -1, role: 0, id: 0 }),
        (this.v = null),
        (this.avatarSeq = 0));
      let be = (this.win = h({
        tieuDe: b4("#坐骑属性"),
        x: 49,
        y: 36,
        w: 590,
        h: 678,
        tieuDeW: 288,
        ten: "mtc-frame",
        onDong: () => this.chiTiet.an(),
      })).el;
      (y(be, "nen-xt", 68, 74, 552, 621),
        (this.ten = $(be, "", 124, 88, 390)),
        (this.cap = m(be, "", "mtc-giua", 504, 91.5, 95)),
        (this.avatar = B("div", "mtc-avatar")),
        be.append(this.avatar),
        (this.gear = new ag({ layout: nt, items: bd.items })),
        this.gear.root.classList.add("mtc-gear"),
        F(this.gear.root, { x: 89, y: 140 }),
        be.append(this.gear.root));
      let bf = F(B("div", "mtc-mh"), { x: 241, y: 271, w: 206, h: 24 });
      (S(bf, 206, 24, { t: 28, b: 16 }),
        (bf.dataset.vlTap = "1"),
        bf.addEventListener(
          "click",
          () => this.v && this.v.mount && C(bf, ot(this.v.mount, this.v.mount), 653),
        ),
        (this.mhDay = F(B("div", "mtc-mh-day"), { x: 251, y: 279, w: 0 })),
        be.append(this.mhDay, bf),
        m(be, b4("#悟 性"), "mtc-nhan", 89, 314, 60),
        m(be, b4("#身 价"), "mtc-nhan", 406, 314, 40),
        (this.ngo = m(be, "", "mtc-so mtc-giua", 166, 318, 140)),
        (this.gia = m(be, "", "mtc-so mtc-giua", 449, 318, 140)),
        (this.kyNang = []));
      for (let bk = 0; bk < 8; bk++) {
        let bl = F(B("div", "mtc-ky"), {
          x: 86.4 + 64 * (bk % 4),
          y: 360.3 + 64 * Math.floor(bk / 4),
        });
        S(bl, 60, 60, bk < 4 ? { t: 19, b: 2, l: 4, r: 4 } : { t: 2, b: 11, l: 4, r: 4 });
        let bm = B("div", "mtc-ky-icon");
        (bl.append(bm),
          (bl.dataset.vlTap = "1"),
          bl.addEventListener("click", () => {
            let bn = this.v && this.v.mount ? this.v.mount.skills[bk] : 0,
              bo = bn ? b3(bn) : null;
            bo &&
              C(
                bl,
                "<font color='" +
                  p.VANG +
                  "\x27>" +
                  bo.name +
                  "</font><br><font color='" +
                  p.TRANG +
                  "\x27>" +
                  bo.desc +
                  "</font>",
                330,
              );
          }),
          be.append(bl),
          this.kyNang.push(bm));
      }
      let bg = Tt();
      ((this.giaTri = []), (this.mong = []));
      for (let bn = 0; bn < 5; bn++)
        (m(be, bg[bn] || "", "mtc-ngoc", 89, 496 + 31 * bn, 90),
          this.giaTri.push(m(be, "", "mtc-so mtc-giua", 184, 498.5 + 31 * bn, 91)),
          this.mong.push(m(be, "", "mtc-so mtc-giua mtc-xanh", 280, 498.5 + 31 * bn, 54)));
      s({
        chu: "Chi tiết",
        kieu: "nho",
        x: 79,
        y: 654,
        w: 265,
        h: 30,
        onBam: () => this.moChiTiet(),
        vao: be,
      });
      let bh = [
        b4("#经　验"),
        b4("#出战潜力"),
        "Trưởng thành",
        ...b4("RideAttributePanel#3").split(/<br>/),
      ];
      ((this.thanh = []),
        bh.forEach((bo, bp) => {
          let bq = 368.4 + 45.7 * bp;
          (m(be, bo, "", 374, bq, 95),
            bp === 2
              ? (this.tong = m(be, "", "mtc-so mtc-giua", 479, 462.3, 110))
              : this.thanh.push(Ts(be, 469, bq + 4.6)));
        }));
      let bj = (this.chiTiet = h({
        tieuDe: "Chỉ số thú cưỡi",
        x: 687,
        y: 170,
        w: 370,
        h: 510,
        tieuDeW: 250,
        hoaVan: !1,
        ten: "mtc-frame",
      }));
      (y(bj.el, "bang-cs", 707, 210, 330, 360),
        (this.csGiaTri = []),
        (this.csMong = []),
        (this.csThanh = []),
        bg.forEach((bo, bp) => {
          (m(bj.el, bo, "mtc-ngoc", 727, 216.5 + 40 * bp, 90),
            this.csGiaTri.push(m(bj.el, "", "mtc-so mtc-giua", 822, 219 + 40 * bp, 110)),
            this.csMong.push(m(bj.el, "", "mtc-so mtc-giua mtc-xanh", 937, 219 + 40 * bp, 80)),
            this.csThanh.push(m(bj.el, "", "mtc-so mtc-giua mtc-do", 962, 219 + 40 * bp, 70)));
        }),
        m(bj.el, b4("#组合技能"), "mtc-giua", 707, 580, 330),
        (this.toHop = It(bj.el, { x: 734, y: 612, co: 60, buoc: 72 }, () =>
          bd.bar ? bd.bar() : null,
        )),
        this.clear());
    }
    ["setThanh"](bc) {
      let bd = !!bc && bc.superType > 0;
      this.csGiaTri.forEach((be, bf) => {
        let bg = bd ? "+" + Math.floor(bc.supers[bf] || 0) : "",
          bh = bd
            ? b6(
                [
                  this.csGiaTri.map((bk) => bk.textContent),
                  this.csMong.map((bk) => bk.textContent),
                  bc.supers.map((bk) => "+" + Math.floor(bk || 0)),
                ],
                812,
                220,
              )
            : null,
          bj = [be, this.csMong[bf], this.csThanh[bf]];
        (bd
          ? bj.forEach((bk, bl) => {
              (F(bk, { x: bh[bl].x, w: bh[bl].w }), (bk.style.fontSize = bh[bl].size + "px"));
            })
          : (F(be, { x: 822, w: 110 }),
            F(this.csMong[bf], { x: 937, w: 80 }),
            bj.forEach((bk) => {
              bk.style.removeProperty("font-size");
            })),
          (this.csThanh[bf].style.display = bd ? "" : "none"),
          (this.csThanh[bf].textContent = bg));
      });
    }
    get ["visible"]() {
      return this.win.mo;
    }
    ["open"]() {
      this.win.hien();
    }
    ["close"]() {
      this.win.dong();
    }
    ["moChiTiet"]() {
      this.v && this.v.mount && this.chiTiet.hien();
    }
    ["expect"](bc, bd, be) {
      ((this.want = { where: bc, role: bd, id: be }), this.open());
    }
    ["clear"]() {
      ((this.v = null),
        this.toHop.set(null, !1),
        this.gear.set([]),
        this.ten.dat(""),
        (this.cap.textContent = ""),
        (this.ngo.textContent = ""),
        (this.gia.textContent = ""),
        (this.mhDay.style.width = "0"),
        (this.tong.textContent = ""));
      for (let bc of this.thanh) bc.dat(0, 0);
      this.setThanh(null);
      for (let bd of [
        ...this.giaTri,
        ...this.mong,
        ...this.csGiaTri,
        ...this.csMong,
        ...this.csThanh,
      ])
        bd.textContent = "";
      for (let be of this.kyNang) be.style.backgroundImage = "";
      (this.avatarSeq++, aL(this.avatar, null, { cx: 344, cy: 200, boxW: 300, boxH: 130 }));
    }
    ["onView"](bc) {
      if (!this.visible || bc.where !== this.want.where || bc.role !== this.want.role) return;
      let bd = bc.mount;
      if (!bd) {
        this.clear();
        return;
      }
      ((this.v = bc),
        this.toHop.set(bd.combo || null, !1),
        this.ten.dat(bd.name),
        (this.cap.textContent = b4("#等 级") + "\x20" + bd.grade),
        (this.ngo.textContent = String(bd.savvy)),
        (this.gia.textContent = String(bd.cost)),
        (this.mhDay.style.width = (186 * Math.min(Math.max(bd.dream, 0), 100)) / 100 + "px"),
        this.thanh[0].dat(
          Math.floor(Math.min(Math.max(bd.expNow, 0), bd.expMax)),
          Math.floor(bd.expMax),
        ),
        this.thanh[1].dat(bd.fightNow, bd.fightMax));
      let be = 0,
        bf = 0;
      (bd.pots.forEach((bh, bj) => {
        (this.thanh[2 + bj].dat(bh.now, bh.max, bh.extra), (be += bh.now), (bf += bh.extra));
      }),
        (this.tong.textContent =
          String(Math.max(0, Math.trunc(be))) + (bf > 0 ? "\x20+" + bf : "")),
        bd.adds.forEach((bh, bj) => {
          let bk = String(Math.floor(bh)),
            bl = "+" + Math.floor(bd.dreams[bj] || 0);
          (bj < 5 && ((this.giaTri[bj].textContent = bk), (this.mong[bj].textContent = bl)),
            this.csGiaTri[bj] &&
              ((this.csGiaTri[bj].textContent = bk), (this.csMong[bj].textContent = bl)));
        }),
        this.setThanh(bd),
        this.gear.set(bd.gear),
        this.gear.setInlay(bd.inlay),
        this.kyNang.forEach((bh, bj) => {
          let bk = bd.skills[bj] ? b3(bd.skills[bj]) : null,
            bl = bk ? O(bk.icon) : "";
          bh.style.backgroundImage = bl ? 'url("' + bl + "\x22)" : "";
        }));
      let bg = ++this.avatarSeq;
      aJ(bd.avatar).then((bh) => {
        bg === this.avatarSeq && aL(this.avatar, bh, { cx: 344, cy: 200, boxW: 300, boxH: 130 });
      });
    }
  },
  Vt = class {
    constructor(bc) {
      ((this.deps = bc),
        (this.kind = aS),
        (this.selected = 0),
        (this.data = null),
        (this.avatarSeq = 0));
      let bd = (this.win = h({
        tieuDe: b4("#坐骑梦幻丹"),
        x: 253,
        y: 25,
        w: 792,
        h: 678,
        tieuDeW: 385,
        ten: "mtc-frame",
      })).el;
      (y(bd, "nen-mh", 273, 63, 752, 621),
        y(bd, "tab-mh", 274, 106, 210, 176),
        (this.dem = $(bd, "", 274, 68, 210)),
        (this.ten = $(bd, "", 520, 66, 420)),
        (this.cap = m(bd, "", "mtc-giua", 920, 71, 95)),
        (this.ds = F(B("div", "mtc-ds"), { x: 284, y: 116, w: 190, h: 156 })),
        bd.append(this.ds),
        (this.avatar = B("div", "mtc-avatar")),
        bd.append(this.avatar),
        (this.gear = new ag({ layout: nt, items: bc.items })),
        this.gear.root.classList.add("mtc-gear"),
        F(this.gear.root, { x: 505, y: 118 }),
        bd.append(this.gear.root));
      let be = F(B("div", "mtc-mh"), { x: 657, y: 250, w: 206, h: 24 });
      (S(be, 206, 24, { t: 28, b: 16 }),
        (be.dataset.vlTap = "1"),
        be.addEventListener("click", () => this.data && C(be, ot(this.data, null), 653)),
        (this.mhDay = F(B("div", "mtc-mh-day"), { x: 667, y: 258, w: 0 })),
        bd.append(this.mhDay, be),
        m(
          bd,
          b4("#2：当前选中坐骑：").replace(/^\s*\d+\s*[:：]\s*/, ""),
          "mtc-ngoc",
          284,
          302,
          135,
        ),
        (this.tenDong = m(bd, "", "mtc-cat", 425, 302, 439)),
        (this.mhSo = m(bd, "", "mtc-cam mtc-phai", 864, 302, 151)),
        m(bd, b4("#当前梦幻度为您带来加成："), "mtc-cam", 284, 335, 731),
        m(
          bd,
          b4("#3：使用一颗梦幻丹后，将为您额外带来加成：").replace(/^\s*\d+\s*[:：]\s*/, ""),
          "mtc-cam",
          284,
          485,
          580,
        ));
      let bf = Tt(),
        bg = (bj) =>
          bf.map((bk, bl) => {
            let bm = [294, 538, 781][bl % 3],
              bn = bj + 30 * Math.floor(bl / 3);
            return (
              m(bd, bk, "", bm, bn, 90),
              m(bd, "", "mtc-so mtc-giua mtc-xanh", bm + 95, bn + 3.5, 129)
            );
          });
      ((this.nay = bg(366.5)), (this.sau = bg(516.5)));
      let bh = m(bd, "", "mtc-slab mtc-cam mtc-giua", 348, 631.5, 323, 50);
      ((bh.textContent =
        b4("#坐骑梦幻丹仅限【狮子】以上坐骑使用") +
        "\x0a" +
        b4("#坐骑进阶后使用梦幻丹提升的梦幻度保留")),
        (bh.style.whiteSpace = "pre-line"),
        R(bh, { w: 323, h: 50 }),
        s({
          chu: b4("#增加梦幻度"),
          kieu: "vang",
          x: 755,
          y: 625,
          w: 270,
          h: 65,
          vao: bd,
          onBam: () => {
            this.selected > 0 && bc.dreamPill(this.selected);
          },
        }));
    }
    get ["visible"]() {
      return this.win.mo;
    }
    ["show"]() {
      let bc = !this.visible;
      (this.win.hien(), bc && ((this.selected = 0), this.loadList()));
    }
    ["raise"]() {
      this.win.hien();
    }
    ["close"]() {
      this.win.dong();
    }
    ["loadList"]() {
      let { list: bc } = this.deps.mounts();
      (this.reset(), (this.selected = 0), this.renderList());
      let bd = bc.length > 0 ? bc[0].id : 0;
      bd > 0 && this.pick(bd, !1);
    }
    ["renderList"]() {
      let { list: bc, maxSlot: bd, rideId: be } = this.deps.mounts();
      (this.dem.dat(b4("#携带数量") + "\x20" + bc.length + "/" + bd),
        (this.ds.textContent = ""),
        bc.forEach((bf, bg) => {
          let bh = F(
              B(
                "div",
                "mtc-dong mk-dong mk-dong--ds" + (bf.id === this.selected ? " is-chon" : ""),
              ),
              { x: 0, y: 51.1 * bg },
            ),
            bj = B("div", "mtc-o40 is-thu"),
            bk = B("div", "mtc-icon"),
            bl = O(bf.icon);
          (bl && (bk.style.backgroundImage = 'url("' + bl + "\x22)"),
            bj.append(bk),
            bf.id === be && bj.append(B("div", "mtc-trang-thai zq-art-ride-state-qi")));
          let bm = B("div", "mtc-t mtc-ten"),
            bn = B("span");
          (Z(bn, bf.name, { w: 134, h: 26, tren: 3 }),
            bm.append(bn, B("span", "mtc-mong", bf.grade + "\x20" + b4("#级"))),
            bh.append(bj, bm),
            (bh.dataset.vlTap = "1"),
            bh.addEventListener("click", () => this.pick(bf.id, !0)),
            this.ds.append(bh));
        }));
    }
    ["pick"](bc, bd) {
      (bd && this.reset(),
        (this.selected = bc),
        (this.data = null),
        this.renderList(),
        this.deps.show(this.kind, bc));
    }
    ["mountsChanged"]() {
      if (!this.visible) return;
      let { list: bc } = this.deps.mounts();
      if (this.selected > 0 && !bc.some((bd) => bd.id === this.selected)) {
        this.loadList();
        return;
      }
      this.renderList();
    }
    ["reselect"](bc) {
      let { list: bd } = this.deps.mounts();
      bd.some((be) => be.id === bc) && ((this.selected = bc), this.renderList());
    }
    ["reset"]() {
      (this.gear.set([]),
        this.ten.dat(""),
        (this.cap.textContent = ""),
        (this.tenDong.textContent = ""),
        (this.mhSo.textContent = ""),
        (this.mhDay.style.width = "0"));
      for (let bc of [...this.nay, ...this.sau]) bc.textContent = "";
      this.data = null;
    }
    ["onDan"](bc) {
      if (!this.visible || bc.kind !== this.kind || bc.id !== this.selected) return !1;
      ((this.data = bc),
        this.ten.dat(bc.name),
        (this.cap.textContent = b4("#等 级") + "\x20" + bc.grade),
        (this.tenDong.textContent = bc.name + "\x20(" + bc.grade + "\x20" + b4("#级") + ")"),
        (this.mhSo.textContent = b4("#梦幻度：").trim() + "\x20" + bc.dream),
        (this.mhDay.style.width = (186 * Math.min(Math.max(bc.dream, 0), 100)) / 100 + "px"),
        this.gear.set(bc.gear),
        (bc.dreamNow || []).forEach((bf, bg) => {
          this.nay[bg] && (this.nay[bg].textContent = "+" + bf);
        }),
        (bc.dreamNext || []).forEach((bf, bg) => {
          this.sau[bg] && (this.sau[bg].textContent = "+" + bf);
        }));
      let bd = ++this.avatarSeq,
        be = { cx: 729, cy: 192, boxW: 300, boxH: 130 };
      return (
        aL(this.avatar, null, be),
        aJ(bc.avatar).then((bf) => {
          bd === this.avatarSeq && aL(this.avatar, bf, be);
        }),
        !0
      );
    }
  };
function ws(bc, bd) {
  let be = h({
      tieuDe: "Thông báo",
      x: 430,
      y: 215,
      w: 420,
      h: 315,
      tieuDeW: 288,
      hoaVan: !1,
      ten: "mtc-frame mtc-chon-exp",
      onDong: () => be.huy(),
    }),
    bf = be.el;
  (y(bf, "nen-nop", 450, 257, 380, 193),
    m(bf, "Chọn thú cưỡi nhận exp:", "mtc-giua", 450, 267, 380));
  let bg = F(B("div", "mtc-ds"), { x: 460, y: 304, w: 360, h: 136 });
  return (
    bf.append(bg),
    bc.forEach((bh, bj) => {
      let bk = F(B("div", "mtc-dong-nop"), { x: 0, y: 47 * bj });
      (Z(m(bk, "", "mtc-cat", 20, 7.5, 240), bh.name, { w: 240, h: 27 }),
        m(bk, bh.grade + "\x20" + b4("#级"), "mtc-giua", 260, 7.5, 100),
        (bk.dataset.vlTap = "1"),
        bk.addEventListener("click", () => {
          (be.huy(), bd(bh.id));
        }),
        bg.append(bk));
    }),
    s({ chu: ba, kieu: "nho", x: 580, y: 470, w: 120, h: 40, vao: bf, onBam: () => be.huy() }),
    be.hien(),
    be
  );
}
function ts(bc, bd, be) {
  let bf = bc.length > 0 ? bc[0].id : 0,
    bg = h({
      tieuDe: ad["SubmitRidePopWindow#任务坐骑提交"],
      x: 430,
      y: 215,
      w: 420,
      h: 315,
      tieuDeW: 288,
      hoaVan: !1,
      ten: "mtc-frame",
      onDong: () => bg.huy(),
    }),
    bh = bg.el;
  (y(bh, "nen-nop", 450, 257, 380, 193),
    m(bh, ad["SubmitRidePopWindow#0"] + ":", "", 450, 267, 380).classList.add("mtc-giua"));
  let bj = F(B("div", "mtc-ds"), { x: 460, y: 304, w: 360, h: 136 });
  bh.append(bj);
  let bk = bc.map((bm, bn) => {
      let bo = F(B("div", "mtc-dong-nop" + (bm.id === bf ? " is-chon" : "")), { x: 0, y: 47 * bn });
      return (
        Z(m(bo, "", "mtc-cat", 20, 7.5, 240), bm.name, { w: 240, h: 27 }),
        m(bo, bm.grade + "\x20" + ad["级"], "mtc-giua", 260, 7.5, 100),
        (bo.dataset.vlTap = "1"),
        bo.addEventListener("click", () => {
          ((bf = bm.id), bk.forEach((bp, bq) => bp.classList.toggle("is-chon", bq === bn)));
        }),
        bj.append(bo),
        bo
      );
    }),
    bl = A(bh);
  return (
    s({
      chu: ad["提交"],
      kieu: "nho-vang",
      x: 450,
      y: 470,
      w: 120,
      h: 40,
      khe: { x: 10 },
      tat: bf === 0,
      vao: bl,
      onBam: () => {
        let bm = bf;
        (bg.huy(), bm > 0 && bd(bm));
      },
    }),
    s({
      chu: ad["查看"],
      kieu: "nho",
      x: 580,
      y: 470,
      w: 120,
      h: 40,
      khe: { x: 10 },
      tat: bf === 0,
      vao: bl,
      onBam: () => bf > 0 && be(bf),
    }),
    s({
      chu: ad["取消"],
      kieu: "nho",
      x: 710,
      y: 470,
      w: 120,
      h: 40,
      khe: { x: 10 },
      vao: bl,
      onBam: () => bg.huy(),
    }),
    bg.hien(),
    bg
  );
}
var _ = 110,
  P = 33,
  ks = 92,
  bs = 8,
  Cs = { cx: 38, cy: 46, boxW: 64, boxH: 80 },
  is = { cx: 337, cy: 150, boxW: 320, boxH: 180 },
  Ss = 120,
  Ls = 60000,
  Wt = class {
    constructor(bc, bd) {
      ((this.deps = bd),
        (this.state = null),
        (this.sel = 0),
        (this.frames = null),
        (this.k = 0),
        (this.seq = 0),
        (this.frameTimer = 0),
        (this.tickTimer = 0));
      let be = h({
        tieuDe: "Ảo hoá thú",
        x: _,
        y: P,
        w: 1070,
        h: 678,
        tieuDeW: 385,
        ten: "mtc-frame mao-frame",
        onDong: () => this.stop(),
      });
      ((this.win = be), (this.root = be.el));
      let bf = be.el;
      (be.cs.insertBefore(
        F(B("div", "mao-nen"), { x: 12, y: 30, w: 1046, h: 636 }),
        be.cs.querySelector(".mk-cs-hoa, .mk-cs-tieu-de"),
      ),
        n({ x: _ + 25, y: P + 40, w: 330, h: 610, vao: bf }),
        (this.ds = g({
          x: _ + 29,
          y: P + 46,
          w: 322,
          h: 598,
          dongCao: ks,
          khe: bs,
          kieu: "ds",
          vao: bf,
          veDong: (bh, bj, bk) => this.veDong(bh, bk),
          onChon: (bh) => {
            ((this.sel = bh.id), this.veXem());
          },
        })),
        (this.xem = o({ x: _ + 370, y: P + 40, w: 675, h: 300, kieu: "toi", vao: bf })),
        this.xem.classList.add("mao-xem"));
      let bg = n({ x: _ + 370, y: P + 350, w: 675, h: 130, vao: bf });
      (r({ chu: "Chỉ số cộng khi khoác", x: 20, y: 6, w: 635, vao: bg }),
        (this.chiSo = F(B("div", "mao-chi-so"), { x: 20, y: 42, w: 635 })),
        bg.append(this.chiSo),
        (this.nutCuoi = this.nut(_ + 380, "ride")),
        (this.nutChien = this.nut(_ + 715, "fight")),
        (this.nhac = F(B("div", "mao-nhac", "Cưỡi thú hoặc cho thú xuất chiến rồi chọn ảo hoá."), {
          x: _ + 370,
          y: P + 572,
          w: 675,
        })),
        bf.append(this.nhac),
        (this.tom = B("div", "mao-tom-tat")),
        (this.tomCuoi = F(B("div", "mk-dien mao-o-tom"), {
          x: _ + 370,
          y: P + 604,
          w: 318,
          h: 42,
        })),
        (this.tomChien = F(B("div", "mk-dien mao-o-tom"), {
          x: _ + 698,
          y: P + 604,
          w: 318,
          h: 42,
        })),
        this.tom.append(this.tomCuoi, this.tomChien),
        bf.append(this.tom),
        (this.rong = F(B("div", "mao-rong hidden", aM), { x: _ + 390, y: P + 170, w: 640 })),
        bf.append(this.rong));
    }
    ["nut"](bc, bd) {
      let be = s({
        chu: "",
        kieu: "to",
        x: bc,
        y: P + 492,
        w: 320,
        h: 65,
        khe: { x: 15 },
        vao: this.root,
        onBam: () => this.bam(bd),
      });
      return (
        be.classList.add("mao-nut"),
        M(be, () => C(be, "<font color='" + p.TRANG + "\x27>" + this.loiGiai(bd) + "</font>")),
        be
      );
    }
    get ["visible"]() {
      return this.win.mo;
    }
    ["setState"](bc) {
      ((this.state = bc), this.visible && this.render(!0));
    }
    ["open"]() {
      let bc = this.visible;
      (this.win.hien(),
        bc || (this.render(!1), (this.tickTimer = setInterval(() => this.render(!0), Ls))));
    }
    ["close"]() {
      this.win.dong();
    }
    ["stop"]() {
      (clearInterval(this.frameTimer),
        clearInterval(this.tickTimer),
        (this.frameTimer = 0),
        (this.tickTimer = 0),
        this.deps.onClose && this.deps.onClose());
    }
    ["cur"]() {
      return (this.state ? this.state.list : []).find((bc) => bc.id === this.sel) || null;
    }
    ["render"](bc) {
      let bd = this.state,
        be = bd ? bd.list : [];
      if (!be.some((bg) => bg.id === this.sel)) {
        let bg = [bd && bd.ride, bd && bd.fight].find((bh) => bh && be.some((bj) => bj.id === bh));
        this.sel = bg || (be[0] ? be[0].id : 0);
      }
      ((this.now = Date.now()), this.ds.datDs(be, bc));
      let bf = aP(bd);
      (this.tomCuoi.replaceChildren(
        B("span", "mao-nhan", "Thú cưỡi:"),
        B("span", "mao-ten-tom", bf.ride),
      ),
        this.tomChien.replaceChildren(
          B("span", "mao-nhan", "Thú chiến:"),
          B("span", "mao-ten-tom", bf.fight),
        ),
        this.veXem());
    }
    ["veDong"](bc, bd) {
      let be = this.state;
      bd.classList.add("mao-dong");
      let bf = B("div", "mao-dau");
      aK(bc.avatar).then((bk) => aL(bf, bk ? bk[0] : null, Cs));
      let bg = B("div", "mao-ten", bc.name);
      bg.style.color = b2[bc.quality] || p.TRANG;
      let bh = B("div", "mao-han", aN(bc.end, this.now));
      bh.style.color = aO(bc.end);
      let bj = B("div", "mao-the");
      (be.ride === bc.id && bj.append(B("span", "", "Đang cưỡi")),
        be.fight === bc.id && bj.append(B("span", "is-chien", "Đang chiến")),
        bd.append(bf, bg, bh, bj));
    }
    ["veXem"]() {
      let bc = this.state,
        bd = this.cur();
      this.rong.classList.toggle("hidden", !!bd);
      for (let bo of [this.nutCuoi, this.nutChien]) bo.classList.toggle("hidden", !bd);
      ((this.xem.textContent = ""),
        (this.chiSo.textContent = ""),
        clearInterval(this.frameTimer),
        (this.frameTimer = 0),
        (this.frames = null));
      let be = bc ? bc.list : [];
      if ((this.ds.datChon(be.findIndex((bp) => bp.id === this.sel)), !bd)) return;
      let bf = bc.ride === bd.id,
        bg = bc.fight === bd.id,
        bh = F(B("div", "mao-ten-to", bd.name), { x: 0, y: 12, w: 675 });
      ((bh.style.color = b2[bd.quality] || p.TRANG),
        (bf || bg) && this.xem.append(B("div", "mao-hao-quang")));
      let bj = B("div", "mao-hinh"),
        bk = F(B("div", "mao-han mao-han-to", aN(bd.end, this.now)), { x: 0, y: 252, w: 675 });
      bk.style.color = aO(bd.end);
      let bl = B("div", "mao-dau-khoac");
      (bf && bl.append(B("span", "", "Đang cưỡi")),
        bg && bl.append(B("span", "is-chien", "Đang chiến")),
        this.xem.append(bh, bj, bk, bl));
      let bm = ++this.seq;
      aK(bd.avatar).then((bp) => {
        bm === this.seq &&
          ((this.frames = bp),
          (this.k = 0),
          aL(bj, bp ? bp[0] : null, is),
          bp &&
            bp.length > 1 &&
            this.visible &&
            (this.frameTimer = setInterval(() => {
              ((this.k = (this.k + 1) % bp.length), aL(bj, bp[this.k], is));
            }, Ss)));
      });
      let bn = (bp, bq) => {
        let br = B("div");
        return (
          br.append(
            bp[0],
            B("b", "", "\x20+" + bp[1]),
            "  ·  ",
            bq[0],
            B("b", "", "\x20+" + bq[1]),
          ),
          br
        );
      };
      (this.chiSo.append(
        bn(["Tấn công", bd.atk], ["Phòng thủ", bd.def]),
        bn(["Né tránh", bd.dodge], ["Bạo kích", bd.crit]),
      ),
        this.datNut(this.nutCuoi, bf, bf ? "off-ride" : "ride", "Ảo hoá cho thú cưỡi"),
        this.datNut(this.nutChien, bg, bg ? "off-fight" : "fight", "Ảo hoá cho thú chiến"));
    }
    ["datNut"](bc, bd, be, bf) {
      (bc.datChu(bd ? "Bỏ ảo hoá" : bf),
        (bc.dataset.op = be),
        bc.classList.toggle("mk-nut--to", !bd),
        bc.classList.toggle("mk-nut--vang", bd));
    }
    ["loiGiai"](bc) {
      let bd = this.cur(),
        be = this.state;
      return bc === "ride"
        ? bd && be.ride === bd.id
          ? "Trả thú cưỡi về hình thật"
          : "Thú đang cưỡi mang hình này, cộng chỉ số khi đang cưỡi"
        : bd && be.fight === bd.id
          ? "Trả thú chiến về hình thật"
          : "Thú đang xuất chiến mang hình này, cộng chỉ số khi đang xuất chiến";
    }
    ["bam"](bc) {
      let bd = this.cur();
      if (!bd) return;
      let be = this.state;
      bc === "ride"
        ? this.deps.send(be.ride === bd.id ? ay : au, bd.id)
        : this.deps.send(be.fight === bd.id ? aA : aw, bd.id);
    }
  },
  ht = 190,
  W = 60,
  ss = 900,
  es = 600,
  Ds = 46,
  Ns = 342,
  $s = 133,
  Ft = class {
    constructor(bc, bd) {
      this.deps = bd;
      let be = new ac(bd);
      ((be.drawList = () => this.drawList()),
        (be.drawInfo = () => this.drawInfo()),
        (be.drawAvatar = () => this.drawAvatar()),
        (this.core = be));
      let bf = h({
        tieuDe: b4("#坐骑驯养"),
        x: ht,
        y: W,
        w: ss,
        h: es,
        tieuDeW: 385,
        ten: "mtc-frame mtt-frame",
        onDong: () => this.closed(),
      });
      ((this.win = bf), (this.root = bf.el));
      let bg = bf.el;
      (bf.cs.insertBefore(
        F(B("div", "mao-nen"), { x: 12, y: 30, w: ss - 24, h: es - 54 }),
        bf.cs.querySelector(".mk-cs-hoa, .mk-cs-tieu-de"),
      ),
        n({ x: ht + 25, y: W + 40, w: 290, h: 300, vao: bg }),
        (this.ds = g({
          x: ht + 29,
          y: W + 46,
          w: 282,
          h: 288,
          dongCao: Ds,
          khe: 4,
          kieu: "tron",
          vao: bg,
          veDong: (bh, bj, bk) => this.veDong(bh, bk),
          onChon: (bh) => be.select(bh.id),
        })),
        (this.guide = F(B("div", "mtt-guide"), { x: ht + 29, y: W + 352, w: 282, h: 222 })),
        bg.append(this.guide),
        (this.xem = o({ x: ht + 330, y: W + 40, w: 545, h: 290, kieu: "toi", vao: bg })),
        this.xem.classList.add("mtt-xem"),
        (this.pic = F(B("img", "mtt-pic"), { x: 66, y: 15, w: 412, h: 260 })),
        (this.pic.alt = ""),
        (this.pic.draggable = !1),
        (this.name = F(B("div", "mtt-ten"), { x: 18, y: 12 })),
        this.xem.append(this.pic, this.name),
        n({ x: ht + 330, y: W + 340, w: 545, h: 236, vao: bg }),
        (this.faces = []),
        (this.changes = []));
      for (let bh = 1; bh <= 4; bh++) {
        let bj = ht + Ns + (bh - 1) * $s,
          bk = s({
            chu: b4(a7[bh - 1]),
            kieu: "nho",
            x: bj,
            y: W + 356,
            w: 120,
            h: 40,
            vao: bg,
            onBam: () => be.show(bh),
          });
        (bk.classList.add("mtt-namebtn"), (bk.dataset.n = String(bh)));
        let bl = new b7("mtc-face-o", bd.items),
          bm = F(B("div", "mtc-face"), { x: bj + 30, y: W + 418 });
        (bm.append(bl.root), bg.append(bm), this.faces.push(bl));
        let bn = s({
          chu: b4(a8[bh - 1]),
          kieu: "nho-vang",
          x: bj,
          y: W + 500,
          w: 120,
          h: 40,
          vao: bg,
          onBam: () => be.change(bh),
        });
        (bn.classList.add("mtt-change"),
          (bn.dataset.n = String(bh)),
          bn.datTat(!0),
          this.changes.push(bn));
      }
      (this.drawAvatar(), this.drawInfo());
    }
    get ["visible"]() {
      return this.win.mo;
    }
    ["toggle"](bc) {
      if (this.visible) {
        this.win.dong();
        return;
      }
      (this.win.hien(), this.deps.sound && this.deps.sound(!0), this.core.setList(bc, !0));
    }
    ["setList"](bc) {
      this.core.setList(bc, this.visible);
    }
    ["close"]() {
      this.win.dong();
    }
    ["closed"]() {
      (this.core.reset(), this.deps.sound && this.deps.sound(!1));
    }
    ["refresh"]() {
      this.visible && this.drawInfo();
    }
    ["veDong"](bc, bd) {
      (bd.classList.add("mtt-dong"), (bd.dataset.id = String(bc.id)));
      let be = b2[bc.quality] || p.TRANG,
        bf = B("div", "mtt-rten", bc.name),
        bg = B("div", "mtt-rlv", String(bc.grade));
      ((bf.style.color = be), (bg.style.color = be), bd.append(bf, bg));
    }
    ["drawList"]() {
      let bc = this.core;
      (this.ds.datDs(bc.mounts, !0),
        this.ds.datChon(bc.mounts.findIndex((bd) => bd.id === bc.selected)));
    }
    ["drawInfo"]() {
      (this.core.slots().forEach((bc, bd) => {
        (this.faces[bd].set(bc.item, bc.have, !1), this.changes[bd].datTat(!bc.ok));
      }),
        L(this.guide, ab(this.core.info)));
    }
    ["drawAvatar"]() {
      let bc = this.core.view;
      (L(this.name, a9(bc)), (this.pic.src = aa(bc)));
    }
  },
  As = 107,
  Es = 3,
  Ms = 500,
  ns = 9,
  os = [
    [aq, "#品 级", 376, 206, 416, 80],
    [ar, "#悟 性", 771, 206, 811, 80],
    [av, "#攻击潜力", 376, 248, 416, 80],
    [ax, "#防御潜力", 376, 290, 416, 80],
    [az, "#轻身潜力", 376, 332, 416, 80],
    [aB, "#健体潜力", 376, 374, 416, 80],
  ],
  Bs = {
    [av]: { tieu: "#提升攻击潜力", tip: "EnergyAccatkCanvas#提升提示" },
    [ax]: { tieu: "#提升防御潜力", tip: "EnergyRecoveryCanvas#提升提示" },
    [az]: { tieu: "#提升轻身潜力", tip: "EnergyLightCanvas#提升提示" },
    [aB]: { tieu: "#提升健体潜力", tip: "EnergyHealthCanvas#提升提示" },
  };
function ut(bc) {
  return bc
    .replace(/<\/?textformat[^>]*>/g, "")
    .split(/<br>|\n/)
    .map((bd) => bd.replace(/<[^>]+>/g, "").trim())
    .filter(Boolean);
}
function Ct(bc) {
  let bd = bc.search(/[:：]/);
  return bd < 0 ? [bc, ""] : [bc.slice(0, bd).trim(), bc.slice(bd + 1).trim()];
}
var Qt = class {
    constructor(bc, bd, be) {
      ((this.feed = bc),
        (this.deps = bc.deps),
        (this.p = bd),
        (this.nen = be),
        (this.tab = 0),
        (this.luck = 0),
        (this.money = 0),
        (this.rate = 0),
        (this.lastClick = 0),
        (this.enough = !1),
        (this.skillsBefore = []),
        (this.god = !1),
        this.dungTong(),
        this.dungQ(),
        this.dungN(),
        this.dungS(),
        this.dungDuoi(),
        this.veTong());
    }
    ["dungTong"]() {
      let bc = (this.gTong = A(this.p));
      (y(bc, "nen-tt-2", 356, 426, 790, 253),
        m(bc, b4("#请选择要强化的属性"), "mtc-giua", 672, 426, 158),
        ut(b4("EnergyCanvas#属性性强化功能", [""]))
          .slice(1, 7)
          .forEach((bd, be) => {
            let [bf, ...bg] = bd.split(":");
            (m(bc, bf.trim(), "mtc-ngoc", 526, 467.5 + 36 * be, 88),
              m(bc, bg.join(":").trim(), "mtc-cat", 619, 467.5 + 36 * be, 357));
          }));
    }
    ["dungQ"]() {
      let bc = (this.gQ = A(this.p, !0));
      this.qNen = y(bc, "tt-q", 356, 426, 790, 263);
      let [, , bd] = ut(b4("EnergyQualityCanvas#提升品质提示", ["", ""]));
      this.qTieu = m(bc, bd || "", "mtc-giua", 707, 426, 338);
      let be = (bh, bj) => {
          let bk = m(bc, bh, "mtc-ngoc mtc-giua", bj, 438, 78, 54);
          return ((bk.style.whiteSpace = "normal"), (bk.style.lineHeight = "27px"), bk);
        },
        [bf, bg] = ut(b4("EnergyQualityCanvas#提升品质提示", ["", ""])).map((bh) => Ct(bh)[0]);
      (be(bf || "", 381.5),
        be(bg || "", 522.5),
        (this.qHienTai = m(bc, "", "mtc-giua mtc-mong", 371, 502, 97.5)),
        (this.qSau = m(bc, "", "mtc-giua mtc-mong", 513.5, 502, 97.5)),
        (this.qHien = []),
        (this.qKhoang = []));
      for (let bh = 0; bh < 4; bh++) {
        let bj = (bh % 2) * 117,
          bk = 466 + 33 * Math.floor(bh / 2);
        (this.qHien.push(m(bc, "", "", 636 + bj, bk, 113)),
          this.qKhoang.push(m(bc, "", "", 896 + bj, bk, 113)));
      }
    }
    ["dungN"]() {
      let bc = (this.gN = A(this.p, !0));
      (y(bc, "tt-n", 356, 426, 790, 113),
        (this.nTieu = m(bc, "", "mtc-giua", 568, 426, 366)),
        m(bc, b4("#当前悟性"), "mtc-ngoc", 578, 466, 120),
        (this.nToiDaNhan = m(bc, "", "mtc-cam", 578, 499, 120)),
        (this.nHienTai = m(bc, "", "mtc-so mtc-giua", 703, 468.5, 222)),
        (this.nToiDa = m(bc, "", "mtc-so mtc-giua mtc-cam", 703, 501.5, 222)));
    }
    ["dungS"]() {
      let bc = (this.gS = A(this.p, !0));
      (y(bc, "tt-s", 356, 426, 790, 113),
        (this.sTrai = m(bc, "", "mtc-giua", 441, 430, 235)),
        m(bc, b4("#提升效果预览"), "mtc-giua", 836, 430, 215),
        (this.sTraiNhan = [
          m(bc, "", "mtc-ngoc", 385, 468, 120),
          m(bc, "", "mtc-cam", 567.5, 468, 125),
        ]),
        (this.sTraiSo = [
          m(bc, "", "mtc-so mtc-giua", 510, 470.5, 50),
          m(bc, "", "mtc-so mtc-giua mtc-cam", 692.5, 470.5, 50),
        ]),
        (this.sPhaiNhan = [
          m(bc, "", "mtc-ngoc", 770, 468, 120),
          m(bc, "", "mtc-cam", 952.5, 468, 125),
        ]),
        (this.sPhaiSo = [
          m(bc, "", "mtc-so mtc-giua", 895, 470.5, 50),
          m(bc, "", "mtc-so mtc-giua mtc-cam", 1077.5, 470.5, 50),
        ]),
        (this.sPhaiNhan2 = [
          m(bc, "", "mtc-ngoc", 770, 499, 120),
          m(bc, "", "mtc-cam", 952.5, 499, 125),
        ]),
        (this.sPhaiSo2 = [
          m(bc, "", "mtc-so mtc-giua", 895, 501.5, 50),
          m(bc, "", "mtc-so mtc-giua mtc-cam", 1077.5, 501.5, 50),
        ]),
        (this.sGhiTrai = m(bc, "", "mtc-xanh mtc-giua", 429, 506, 260)),
        (this.sGhiPhai = m(
          bc,
          b4("#坐骑等级越高，则加成的效果将会越发明显"),
          "mtc-xanh mtc-giua",
          795,
          506,
          299,
        )));
    }
    ["dungDuoi"]() {
      let bc = (this.gDuoi = A(this.p, !0));
      ((this.itemTen = m(bc, "", "mtc-nhan mtc-giua mtc-cat", 0, 568, 82)),
        (this.item = this.feed.face(bc, 0, 595)),
        (this.luckTen = m(bc, "", "mtc-nhan mtc-giua mtc-cat", 473, 568, 86)),
        (this.luckFace = this.feed.face(bc, 486, 595)),
        (this.rateNhan = m(bc, b4("#本次操作成功几率"), "mtc-ngoc", 588, 0, 114)),
        (this.rateBar = w({ x: 704, y: 0, w: 204, h: 8, vao: bc })),
        (this.moneyNhan = m(bc, b4("#本次操作消耗铜钱"), "mtc-ngoc", 588, 0, 114)),
        (this.moneyBox = u({ x: 704, y: 0, w: 204, h: 30, chu: "0", giua: !0, vao: bc })),
        (this.luckNhan = m(bc, "", "mtc-ngoc", 588, 640, 114)),
        (this.luckSo = v({
          x: 707,
          y: 634,
          w: 91,
          khe: 10,
          min: 0,
          max: ns,
          giaTri: 0,
          vao: bc,
          onDoi: (bd) => this.doiLuck(bd),
        })),
        (this.nutNang = s({
          chu: b4("#开始提升"),
          kieu: "vang",
          x: 939,
          y: 581,
          w: 200,
          h: 65,
          vao: bc,
          onBam: () => this.nangCap(),
        })),
        (this.nutGod = s({
          chu: "TCD Thần",
          kieu: "to",
          x: 939,
          y: 616,
          w: 200,
          h: 65,
          vao: bc,
          onBam: () => this.dungGod(),
        })));
    }
    ["datNen"](bc) {
      this.nen.className = "mtc-i mtc-i-" + bc;
    }
    ["veTong"]() {
      ((this.tab = 0), this.datNen("nen-tt"));
      for (let bc of [this.gQ, this.gN, this.gS, this.gDuoi]) bc.classList.add("hidden");
      (this.gTong.classList.remove("hidden"), (this.ticks || []).forEach((bd) => bd.datBat(!1)));
    }
    ["chon"](bc) {
      let bd = this.deps.mount();
      !bd ||
        !os.some((be) => be[0] === bc) ||
        (this.ticks.forEach((be, bf) => be.datBat(os[bf][0] === bc)),
        bc !== this.tab && ((this.luck = 0), this.luckSo.datGiaTri(0)),
        (this.tab = bc),
        (this.feed.planeType = bc),
        this.deps.show(bd.id, bc));
    }
    ["gan"](bc) {
      this.ticks = bc;
    }
    ["hienTrang"](bc) {
      let bd = this.deps.mount();
      if (!bd) return;
      let be = this.deps.features();
      this.god = !!(be && be.get(As));
      let bf = this.deps.items();
      this.skillsBefore = bd.skills.slice();
      let bg = bc.tab === av || bc.tab === ax || bc.tab === az || bc.tab === aB;
      this.gTong.classList.add("hidden");
      for (let bh of [this.gQ, this.gN, this.gS]) bh.classList.add("hidden");
      (bc.tab === aq ? this.veQ(bd, bc) : bc.tab === ar ? this.veN(bd, bc) : this.veS(bd, bc),
        this.bocDuoi(bg, bc, bf));
    }
    ["veQ"](bc, bd) {
      (this.datNen(this.god ? "nen-tt-g" : "nen-tt"),
        (this.qNen.className = "mtc-i mtc-i-" + (this.god ? "tt-q-g" : "tt-q")),
        (this.qHienTai.textContent = ak(bc.quality)),
        (this.qSau.textContent = ak(bd.nextQuality)),
        [b4("#攻击潜力"), b4("#防御潜力"), b4("#轻身潜力"), b4("#健体潜力")].forEach((be, bf) => {
          (L(
            this.qHien[bf],
            "<font color='" +
              p.NGOC +
              "\x27>" +
              be +
              "</font> <font color='" +
              p.VANG +
              "\x27>" +
              bc.pots[bf].now +
              "</font>",
          ),
            L(
              this.qKhoang[bf],
              "<font color='" +
                p.NGOC +
                "\x27>" +
                be +
                "</font> <font color='" +
                p.XANH +
                "\x27>" +
                bd.ranges[bf][0] +
                "-" +
                bd.ranges[bf][1] +
                "</font>",
            ),
            R(this.qHien[bf], { w: 113, h: 27, base: 16, min: 11 }),
            R(this.qKhoang[bf], { w: 113, h: 27, base: 16, min: 11 }));
        }),
        this.gQ.classList.remove("hidden"));
    }
    ["veN"](bc, bd) {
      this.datNen("nen-tt-n");
      let be = ut(b4("EnergySavvyCanvas#提升提示", [bc.savvy, bd.savvyMax]));
      ((this.nTieu.textContent = be[2] || ""),
        (this.nToiDaNhan.textContent = Ct(be[1] || "")[0]),
        (this.nHienTai.textContent = String(bc.savvy)),
        (this.nToiDa.textContent = String(bd.savvyMax)),
        this.gN.classList.remove("hidden"));
    }
    ["veS"](bc, bd) {
      this.datNen("nen-tt-s");
      let be = Bs[bd.tab],
        bf = { [av]: 0, [ax]: 1, [az]: 2, [aB]: 3 }[bd.tab],
        bg = ut(b4(be.tip, [bc.pots[bf].now, bc.pots[bf].max]));
      this.sTrai.textContent = b4(be.tieu);
      let [bh, bj] = Ct(bg[0] || ""),
        [bk, bl] = Ct(bg[1] || ""),
        bm = (bq, br, bu, bv, bw, bx) => {
          ((bq[0].textContent = bu),
            (bq[1].textContent = bv),
            (br[0].textContent = bw),
            (br[1].textContent = bx));
          for (let by of bq) R(by, { w: 125, h: 27, base: 18, min: 12 });
        };
      (bm(this.sTraiNhan, this.sTraiSo, bh, bk, bj, bl), (this.sGhiTrai.textContent = bg[2] || ""));
      let bn = b4("#提升到最大后加成"),
        bo,
        bp = ["", "", "", ""];
      if (bd.tab === av || bd.tab === ax) {
        let bq =
            bd.tab === av
              ? "EnergyAccatkCanvas#设置坐骑当前潜力加成值"
              : "EnergyRecoveryCanvas#设置坐骑当前潜力加成值",
          [br, bu] = ut(b4(bq, [bc.adds[bd.tab === av ? 3 : 4], bd.top])).map(Ct);
        bo = [br[0], br[1], bu[0], bu[1]];
      } else
        bd.tab === az
          ? (bo = [b4("#闪避"), bc.adds[6], bn, bd.top])
          : ((bo = [b4("#生命"), bc.adds[0], bn, bd.topHp]),
            (bp = [b4("#内力"), bc.adds[1], bn, bd.topMp]));
      (bm(this.sPhaiNhan, this.sPhaiSo, bo[0], bo[2], bo[1], bo[3]),
        bm(this.sPhaiNhan2, this.sPhaiSo2, bp[0], bp[2], bp[1], bp[3]),
        this.gS.classList.remove("hidden"));
    }
    ["bocDuoi"](bc, bd, be) {
      let bf = this.gDuoi,
        bg = (bn) => {
          let bo = be && typeof be.def == "function" ? be.def(bn) : null;
          return bo ? bo.name : "";
        },
        bh = (bn, bo, bp) => F(bn, { x: bo, y: bp }),
        bj = bc ? 371 : 421.5;
      (bh(this.itemTen, bj, 568), bh(this.item.root.parentElement, bj + 11, 595));
      let bk = bc ? 552.5 : 574.5;
      (F(this.rateNhan, { x: 588, y: bk }),
        F(this.rateBar.el, { x: 704, y: bk + 9.5 }),
        F(this.moneyNhan, { x: 588, y: bk + 42 }),
        F(this.moneyBox.el, { x: 704, y: bk + 40.5 }),
        this.luckTen.classList.toggle("hidden", !bc),
        this.luckFace.root.parentElement.classList.toggle("hidden", !bc),
        this.luckNhan.classList.toggle("hidden", !bc),
        this.luckSo.el.classList.toggle("hidden", !bc));
      let bl = be && be.store ? be.store.countOf(aH.Lucky) : 0;
      (bc
        ? ((this.luckTen.textContent = bg(aH.Lucky)),
          (this.luckNhan.textContent = bg(aH.Lucky)),
          this.luckFace.set(aH.Lucky, 0, bl === 0),
          this.luckSo.datMax(Math.min(ns, bl)),
          this.luck > bl &&
            ((this.luck = Math.min(this.luck, bl)), this.luckSo.datGiaTri(this.luck)))
        : (this.luck = 0),
        (this.itemTen.textContent = bg(bd.material) || b4("#资质丹") || "Tư Chất Đơn"));
      let bm = be && be.store ? be.store.countOf(bd.material) : 0;
      ((this.enough = bm >= bd.count),
        this.item.set(bd.material, bd.count, !this.enough),
        (this.money = bd.copper),
        (this.rate = (bd.rate / aI) * 100),
        this.moneyBox.datChu(this.money),
        this.veTiLe(),
        this.nutNang.datTat(!this.enough),
        F(this.nutNang, { x: 939, y: this.god ? 547 : 581, w: 200, h: 65 }),
        this.nutGod.classList.toggle("hidden", !this.god),
        bf.classList.remove("hidden"));
    }
    ["veTiLe"]() {
      this.rateBar.datGiaTri(
        Math.min(100, Math.round((this.rate + this.luck * Es) * 100) / 100),
        100,
      );
    }
    ["doiLuck"](bc) {
      ((this.luck = bc), this.veTiLe());
    }
    ["nangCap"]() {
      let bc = Date.now();
      if (bc - this.lastClick < Ms) return;
      this.lastClick = bc;
      let bd = this.deps.mount();
      bd &&
        this.tab > 0 &&
        ((this.skillsBefore = bd.skills.slice()),
        this.deps.begin(bd.id, this.tab, this.tab >= av ? this.luck : 0));
    }
    ["dungGod"]() {
      let bc = this.deps.mount(),
        bd = this.tab;
      bc &&
        bd >= aq &&
        bd <= aB &&
        ((this.skillsBefore = bc.skills.slice()),
        this.deps.dialogs.shenQiZiZhi(() => this.deps.beginGodApt(bc.id, bd)));
    }
    ["kyNangMoi"](bc) {
      let bd = new Set(this.skillsBefore);
      return bc ? bc.skills.filter((be) => !bd.has(be) && b3(be)) : [];
    }
    ["ketQua"](bc, bd, be, bf) {
      let bg = be !== 1 || /thất bại/i.test(bf),
        bh = bg && be === 0 && /tối đa/i.test(bf);
      if (bd === ar && !bg) {
        setTimeout(() => {
          let bj = this.deps.mount(),
            bk = this.kyNangMoi(bj);
          bj && bk.length > 0 ? Gs(bc, bf, this.skillsBefore, bj.skills) : bt(bc, bf, !0);
        }, 350);
        return;
      }
      bt(bc, bf, bh ? null : !bg);
    }
  },
  St = null,
  as = 0;
function Gs(bc, bd, be, bf) {
  (St && St.remove(), clearTimeout(as));
  let bg = F(B("div", "mtc-an"), { x: 354, y: 150, w: 571, h: 411 });
  ((bg.dataset.stack = "none"), y(bg, "kq-nt", 0, 0, 571, 411));
  let bh = m(bg, bd, "mtc-xanh mtc-giua", 28, 20, 515, 54);
  ((bh.style.whiteSpace = "normal"),
    m(bg, "Kỹ năng thú cưỡi ban đầu", "mtc-giua mtc-pill", 202, 104, 166),
    m(bg, "Kỹ năng thú cưỡi mới", "mtc-giua mtc-pill", 216, 284, 138));
  let bj = (bk, bl) => {
    for (let bm = 0; bm < 8; bm++) {
      let bn = F(B("div", "mtc-ky"), { x: 31.5 + 64.3 * bm, y: bl });
      S(bn, 60, 60, { t: 4, b: 4, l: 5, r: 5 });
      let bo = bk[bm] ? b3(bk[bm]) : null,
        bp = B("div", "mtc-ky-icon"),
        bq = bo ? O(bo.icon) : "";
      (bq &&
        ((bp.style.backgroundImage = 'url("' + bq + "\x22)"),
        (bn.dataset.vlTap = "1"),
        bn.addEventListener("click", (br) => {
          (br.stopPropagation(),
            C(
              bn,
              "<font color='" +
                p.VANG +
                "\x27>" +
                bo.name +
                "</font><br><font color='" +
                p.TRANG +
                "\x27>" +
                bo.desc +
                "</font>",
              330,
            ));
        })),
        bn.append(bp),
        bg.append(bn));
    }
  };
  (bj(be, 141),
    bj(bf, 321.5),
    (bg.dataset.vlTap = "1"),
    bg.addEventListener("click", () => {
      bg.remove();
    }),
    bc.append(bg),
    (St = bg),
    (as = setTimeout(() => {
      (bg.remove(), St === bg && (St = null));
    }, 6000)));
}
var hs = 51.1,
  cs = 10,
  Hs = 10,
  rs = { cx: 621, cy: 238, boxW: 300, boxH: 130 },
  ds = { cx: 621, cy: 254, boxW: 420, boxH: 150 },
  Rs = [3, 6, 4, 5, 7],
  Os = [0, 1, 2, 8],
  _s = [
    "#与坐骑的健体潜力相关，潜力越高则加成越多",
    "#与坐骑的健体潜力相关，潜力越高则加成越多",
    "#与坐骑的健体潜力相关，潜力越高则加成越多",
    "#与坐骑的攻击潜力相关，潜力越高则加成越多",
    "#与坐骑的防御潜力相关，潜力越高则加成越多",
    "#与坐骑的轻身潜力相关，潜力越高则加成越多",
    "#与坐骑的轻身潜力相关，潜力越高则加成越多",
    "#坐骑品阶越高则增加攻击速度越多",
    "#坐骑品阶越高则增加移动速度越多",
  ],
  ls = [
    ["#攻击潜力", "attack", "#攻击潜力越高则每次坐骑升级后给主人带来的攻击加成也会越高"],
    ["#防御潜力", "defence", "#防御潜力越高则每次坐骑升级后给主人带来的防御加成也会越高"],
    ["#轻身潜力", "light", "#轻身潜力越高则每次坐骑升级后给主人带来的闪避，爆击加成也会越高"],
    [
      "#健体潜力",
      "health",
      "#健体潜力越高则每次坐骑升级后给主人带来的生命，内力，体力加成也会越高",
    ],
  ],
  Is = 500,
  qs = 105,
  Ps = { quality: aq, savvy: ar, attack: av, defence: ax, light: az, health: aB },
  Ks = 147,
  ms = ["", "", "#1e90ff", "#00ff00", "#9933fa", "#ff9912", "#ff9912"],
  us = new WeakMap();
function ui(bc, bd, be, bf) {
  let bg = w({ x: bd, y: be, w: bf, h: 8, chu: "khong", vao: bc });
  bg.el.style.pointerEvents = "none";
  let bh = bg.el.querySelector(".mk-thanh-chu");
  return {
    el: bg.el,
    dat(bj, bk, bl = 0) {
      bg.datGiaTri(Math.min(bj, bk), bk);
      let bm = bl > 0 ? "+" + bl : "";
      bh && (bh.textContent = bj + bm + "/" + bk + bm);
    },
  };
}
var gi = class {
    constructor(bc, bd) {
      ((this.deps = bd),
        (this.mounts = []),
        (this.maxSlot = 0),
        (this.rideId = 0),
        (this.fightId = 0),
        (this.selected = 0),
        (this.info = null),
        (this.more = null),
        (this.avatarSeq = 0),
        (this.left = "intro"));
      let be = h({
        tieuDe: b4("#我的坐骑"),
        x: 110,
        y: 33,
        w: 1070,
        h: 678,
        tieuDeW: 385,
        ten: "mtc-frame",
        onDong: () => bd.onClose(),
      });
      ((this.win = be), (this.root = be.el), us.set(this.root, this));
      let bf = be.el,
        bg = (this.chinh = A(bf));
      ((this.nen = y(bg, "nen", 125, 64, 1031, 625)),
        (this.nenCs = y(bg, "nen-cs", 125, 64, 1031, 625)),
        this.nenCs.classList.add("hidden"),
        (this.trang = A(bf)),
        y(bg, "khung-thu", 356, 167, 530, 174),
        (this.avatar = B("div", "mtc-avatar")),
        bg.append(this.avatar),
        (this.ten = $(bg, "?", 431, 125, 380)),
        (this.cap = m(bg, "", "mtc-giua", 781, 128, 94)),
        (this.ao = m(bg, "", "mtc-giua mtc-ao", 431, 170, 380)),
        (this.gear = new ag({
          layout: nt,
          items: bd.items || (() => null),
          onUnequip: bd.readOnly
            ? void 0
            : (br) => {
                this.selected > 0 && bd.onUnequip && bd.onUnequip(this.selected, br);
              },
          onEquip: bd.readOnly
            ? void 0
            : (br) => {
                this.selected > 0 && bd.onEquip && bd.onEquip(this.selected, br);
              },
        })),
        this.gear.root.classList.add("mtc-gear"),
        F(this.gear.root, { x: 366, y: 177 }),
        bg.append(this.gear.root),
        (this.mh = y(bg, "thanh-mh", 509, 309, 223.5, 22.6)),
        this.mh.classList.add("mtc-mh"),
        (this.mhDay = F(B("div", "mtc-mh-day"), { x: 528, y: 316, w: 0 })),
        bg.append(this.mhDay),
        (this.mh.dataset.vlTap = "1"),
        this.mh.addEventListener("click", () => this.giaiMongHuyen(this.mh)),
        M(this.mh, () => this.giaiMongHuyen(this.mh)),
        S(this.mh, 223.5, 22.6, { t: 60, b: 0 }));
      let bh = m(bg, b4("#悟 性"), "mtc-nhan mtc-bam", 366, 351, 60);
      ((bh.dataset.vlTap = "1"),
        bh.addEventListener("click", () => this.strengthen("savvy")),
        M(bh, () => C(bh, b4("#悟性值（1-100之间）越高，则坐骑升级时领悟新技能的几率越大"))),
        S(bh, 60, 27, { t: 19.4, b: 0, l: 9, r: 15 }));
      let bj = m(bg, b4("#身 价"), "mtc-nhan mtc-bam", 683, 351, 40);
      ((bj.dataset.vlTap = "1"),
        bj.addEventListener("click", () =>
          C(bj, b4("#衡量坐骑优劣的综合评价值（与潜力值/悟性/技能数量有关）")),
        ),
        M(bj, () => C(bj, b4("#衡量坐骑优劣的综合评价值（与潜力值/悟性/技能数量有关）"))),
        S(bj, 40, 27, { t: 19.4, b: 0, l: 30, r: 40 }),
        (this.ngo = m(bg, "", "mtc-so mtc-giua", 443, 355, 140)),
        (this.gia = m(bg, "", "mtc-so mtc-giua", 726, 355, 140)));
      let bk = (br, bu, bv) =>
        s({
          chu: bu,
          kieu: "nho",
          x: br,
          y: 396,
          w: 170,
          h: 40,
          khe: { x: 10 },
          onBam: bv,
          vao: bg,
        });
      ((this.rideBtn = bk(356, b4("#骑 乘"), () => {
        this.info && this.info.status === aF ? bd.onBreak(this.selected) : bd.onRide(this.selected);
      })),
        (this.showBtn = bk(536, b4("#出 战"), () =>
          bd.onFight(this.selected, !(this.info && this.info.status === aG)),
        )),
        (this.releaseBtn = bk(716, b4("#遣 散"), () => bd.onRelease(this.selected))),
        (this.moveBtn = bk(0, "Chuyển exp", () => bd.onMoveExp && bd.onMoveExp(this.selected))),
        this.moveBtn.classList.add("hidden"),
        M(this.moveBtn, () =>
          C(
            this.moveBtn,
            "<font color='" +
              p.TRANG +
              "'>Chuyển exp con thú có hạn đã nhận sang một thú cưỡi thường</font>",
          ),
        ),
        (this.aohoaBtn = bk(0, "Ảo hoá", () => bd.onAohoa && bd.onAohoa())),
        this.aohoaBtn.classList.add("hidden"),
        M(this.aohoaBtn, () =>
          C(
            this.aohoaBtn,
            "<font color='" + p.TRANG + "'>Mở bảng ảo hoá thú cưỡi / thú chiến</font>",
          ),
        ),
        (this.hanDong = m(bg, "", "mtc-han mtc-giua", 356, Ks, 530)),
        this.xepNut());
      for (let [br, bu] of [
        [this.rideBtn, "#骑上该坐骑（骑上之后将会得到该坐骑带来的属性加成）"],
        [this.showBtn, "#令该坐骑出战（出战后的坐骑将会与您并肩战斗）"],
        [this.releaseBtn, "#遣散后，该坐骑将会消失，空出一个槽位"],
      ])
        M(br, () => C(br, b4(bu)));
      let bl = (this.hq = A(bg));
      (y(bl, "hq-1", 356, 446, 260, 153),
        y(bl, "hq-2", 625, 446, 260, 153),
        m(bl, "Hiệu quả thú cưỡi", "mtc-ngoc mtc-giua", 356, 446, 260),
        m(bl, "Hiệu quả thú chiến", "mtc-ngoc mtc-giua", 625, 446, 260),
        (this.hq1 = m(bl, "", "mtc-slab mtc-deu", 366, 474, 240, 125)),
        (this.hq2 = m(bl, "", "mtc-slab mtc-deu", 635, 474, 240, 125)));
      let bm = (this.cs = A(bg, !0)),
        bn = Tt();
      ((this.csGiaTri = []), (this.csMong = []), (this.csThanh = []), (this.csCho = []));
      let bo = (bv, bw, bx, by, bz, bA) => {
        let bB = m(bm, bn[bv] || "", "mtc-ngoc mtc-bam", bw, bx, 90);
        ((bB.dataset.vlTap = "1"),
          bB.addEventListener("click", () => C(bB, b4(_s[bv]))),
          S(bB, 90, 27, { t: 1.5, b: 1.5, r: 20 }),
          (this.csGiaTri[bv] = m(bm, "0", "mtc-so mtc-giua", by, bz, 91)),
          (this.csMong[bv] = m(bm, "+0", "mtc-so mtc-giua mtc-xanh mtc-bam", by + 96, bz, 49)),
          (this.csMong[bv].dataset.vlTap = "1"),
          this.csMong[bv].addEventListener("click", (bC) =>
            C(bC.currentTarget, b4("Ride#绿色属性描述")),
          ),
          S(this.csMong[bv], 49, 27, { t: 1.5, b: 1.5, l: 20, r: 6 }),
          (this.csThanh[bv] = m(bm, "", "mtc-so mtc-giua mtc-do", by + 96, bz, 49)),
          (this.csThanh[bv].style.display = "none"),
          (this.csCho[bv] = { vx: by, x0: bw + (bA > 700 ? 65 : 75), het: bA }));
      };
      (Rs.forEach((bv, bw) => bo(bv, 366, 447.8 + 30.6 * bw, 461, 450.3 + 30.6 * bw, 612)),
        Os.forEach((bv, bw) => bo(bv, 636, 446.9 + 30.2 * bw, 731, 449.4 + 30.2 * bw, 880)),
        (this.kyNang = []));
      for (let bv = 0; bv < 8; bv++) {
        let bw = F(B("div", "mtc-ky"), { x: 365.7 + 64.3 * bv, y: 611 }),
          bx = B("div", "mtc-ky-icon");
        (bw.append(bx),
          (bw.dataset.vlTap = "1"),
          bw.addEventListener("click", () => this.giaiKyNang(bw, bv)),
          M(bw, () => this.giaiKyNang(bw, bv)),
          S(bw, 60, 60, { t: 8, b: 18, l: 5, r: 5 }),
          bg.append(bw),
          this.kyNang.push({ o: bw, icon: bx }));
      }
      let bp = m(bg, b4("#经　验"), "mtc-giua mtc-bam", 906, 172, 230);
      ((bp.dataset.vlTap = "1"),
        bp.addEventListener("click", () =>
          C(
            bp,
            "<font color='" +
              p.TRANG +
              "\x27>" +
              b4("#达到升级所需的经验时，坐骑将会自动提升等级") +
              "</font><br><font color='" +
              p.XANH +
              "\x27>" +
              b4("#在与主人共同打怪战斗的过程中将会获得经验") +
              "</font>",
          ),
        ),
        M(bp, () =>
          C(
            bp,
            "<font color='" +
              p.TRANG +
              "\x27>" +
              b4("#达到升级所需的经验时，坐骑将会自动提升等级") +
              "</font><br><font color='" +
              p.XANH +
              "\x27>" +
              b4("#在与主人共同打怪战斗的过程中将会获得经验") +
              "</font>",
          ),
        ),
        S(bp, 230, 27, { t: 40, b: 5 }),
        m(bg, b4("#出战潜力"), "mtc-giua", 906, 242, 230),
        m(bg, "Trưởng thành", "mtc-giua", 906, 315, 230),
        (this.expBar = ui(bg, 906, 204.5, 230)),
        (this.fightBar = ui(bg, 906, 274.5, 230)),
        (this.tong = m(bg, "", "mtc-so mtc-giua", 916, 351, 210)),
        (this.potBars = ls.map(([by, bz, bA], bB) => {
          let bC = 409 + 70 * bB,
            bD = m(bg, b4(by), "mtc-giua mtc-bam", 906, bC, 230);
          return (
            (bD.dataset.vlTap = "1"),
            bD.addEventListener("click", () => this.strengthen(bz)),
            S(bD, 230, 27, { t: 21.5, b: 21.5 }),
            M(bD, () =>
              C(
                bD,
                "<font color='" +
                  p.TRANG +
                  "\x27>" +
                  b4(bA) +
                  "</font><br><font color='" +
                  p.XANH +
                  "\x27>" +
                  b4("#（可通过驯养功能提升本项资质）") +
                  "</font>",
              ),
            ),
            ui(bg, 906, bC + 32.5, 230)
          );
        })));
      let bq = A(bf);
      if (
        (y(bq, "tab-trai", 125, 64, 212, 625),
        (this.dem = $(bq, "", 125, 74, 212)),
        (this.ds = F(B("div", "mtc-ds"), { x: 136, y: 122, w: 190, h: hs * cs - 5 })),
        bq.append(this.ds),
        (this.moRong = s({
          chu: "Mở rộng",
          kieu: "nho",
          x: 136,
          y: 632.9,
          w: 190,
          h: 46.1,
          khe: { y: 5 },
          onBam: () => this.onRow(-2),
          vao: bq,
        })),
        this.moRong.classList.remove("mk-cham"),
        S(this.moRong, 190, 46.1, { t: 4.5, b: 19 }),
        (this.the = i({
          ds: [b4("RideFeedPanel#炼骨进阶"), b4("RideFeedPanel#属性强化"), b4("#通灵天赋")],
          x: 481.3,
          y: 64,
          kieu: "ngang",
          buoc: 175.5,
          chon: -1,
          vao: bf,
          onChon: (by) => {
            this.feed && this.feed.chonThe(by);
          },
        })),
        this.the.nodes.forEach((by, bz) => {
          let bA = -1;
          (by.addEventListener(
            "click",
            () => {
              bA = this.the.chon;
            },
            !0,
          ),
            by.addEventListener("click", () => {
              this.feed && bA === bz && this.feed.dangThe === bz && this.feed.close();
            }));
        }),
        (this.feed = null),
        bd.readOnly)
      ) {
        for (let by of [this.rideBtn, this.showBtn, this.releaseBtn, this.moveBtn, this.aohoaBtn])
          by.classList.add("hidden");
        this.the.nodes.forEach((bz) => bz.classList.add("hidden"));
      }
      (this.setLeft("intro"), this.reset(), this.renderList());
    }
    get ["visible"]() {
      return this.win.mo;
    }
    ["open"]() {
      this.win.hien();
    }
    ["close"]() {
      this.win.dong();
    }
    ["timed"]() {
      return ah(this.mounts.find((bc) => bc.id === this.selected));
    }
    ["showTimed"](bc) {
      ((this.hanDong.textContent = bc ? bc.text : ""),
        this.hanDong.classList.toggle("mtc-do", !!(bc && bc.expired)));
      let bd = !!bc && !this.deps.readOnly;
      (this.moveBtn.classList.toggle("hidden", !bd),
        this.xepNut(),
        this.the.nodes.forEach((be) => {
          be.disabled = !!bc;
        }));
    }
    ["xepNut"]() {
      let bc = [this.rideBtn, this.showBtn, this.releaseBtn, this.moveBtn, this.aohoaBtn].filter(
          (bg) => !bg.classList.contains("hidden"),
        ),
        bd = bc.length >= 5,
        be = bd ? 9.6 : 10,
        bf = (530 - be * (bc.length - 1)) / bc.length;
      bc.forEach((bg, bh) => {
        (F(bg, { x: 356 + (bf + be) * bh, w: bf }),
          T(bg, bf, 40, { x: be }),
          bg.classList.toggle("mtc-nut-hep", bd));
      });
    }
    ["setAohoa"](bc) {
      (this.aohoaBtn.classList.toggle("hidden", !bc || !!this.deps.readOnly), this.xepNut());
    }
    ["strengthen"](bc) {
      this.selected > 0 && !this.deps.readOnly && !this.timed() && this.deps.onStrengthen(bc);
    }
    ["giaiMongHuyen"](bc) {
      let bd = this.info,
        be = bd && this.more && this.more.id === bd.id ? this.more : null;
      C(bc, ot(bd, be), 653);
    }
    ["giaiKyNang"](bc, bd) {
      let be = this.info ? this.info.skills[bd] : 0,
        bf = be ? b3(be) : null;
      bf &&
        C(
          bc,
          "<font color='" +
            p.VANG +
            "\x27>" +
            bf.name +
            "</font><br><font color='" +
            p.TRANG +
            "\x27>" +
            bf.desc +
            "</font>",
          330,
        );
    }
    ["setList"](bc, bd) {
      ((this.mounts = bc),
        (this.maxSlot = bd),
        this.selected > 0 &&
          !bc.some((be) => be.id === this.selected) &&
          ((this.selected = 0), (this.info = null)),
        this.renderList());
    }
    ["setRide"](bc) {
      ((this.rideId = bc), this.renderList());
    }
    ["setFight"](bc) {
      this.fightId !== bc && ((this.fightId = bc), this.renderList());
    }
    ["renderList"]() {
      this.dem.dat(b4("#携带数量") + "\x20" + this.mounts.length + "/" + this.maxSlot);
      let bc = this.ds,
        bd = bc.scrollTop;
      bc.textContent = "";
      let be = 0,
        bf = (bg, bh) => {
          let bj = F(B("div", "mtc-dong " + bh), { x: 0, y: hs * be });
          return (
            be++,
            bc.append(bj),
            bg !== null &&
              (bj.classList.toggle("is-chon", this.selected === bg && bg !== 0),
              (bj.dataset.vlTap = "1"),
              bj.addEventListener("click", () => this.onRow(bg)),
              T(bj, 190, 46.1, { y: 5 })),
            bj
          );
        };
      for (let bg of this.mounts) {
        let bh = bf(bg.id, "mk-dong mk-dong--ds"),
          bj = B("div", "mtc-o40 is-thu"),
          bk = B("div", "mtc-icon"),
          bl = O(bg.icon);
        (bl && (bk.style.backgroundImage = 'url("' + bl + "\x22)"), bj.append(bk));
        let bm = bg.id === this.rideId ? "qi" : bg.id === this.fightId ? "zhan" : "";
        bm && bj.append(B("div", "mtc-trang-thai zq-art-ride-state-" + bm));
        let bn = B("div", "mtc-t mtc-ten"),
          bo = B("span");
        (Z(bo, bg.name, { w: 134, h: 26, tren: 3 }),
          ms[bg.quality] && (bo.style.color = ms[bg.quality]));
        let bp = B("span", "mtc-mong", bg.grade + "\x20" + b4("#级")),
          bq = aj(bg);
        (bq && bp.append("\x20", B("span", "mtc-han-tag " + bq.tone, bq.text)),
          bn.append(bo, bp),
          bh.append(bj, bn));
      }
      for (let br = this.mounts.length; br < this.maxSlot; br++) {
        let bu = bf(-3 - br, "mk-dong mk-dong--ds"),
          bv = B(
            "div",
            "mtc-t mtc-ten is-mot " + (this.selected === -3 - br ? "" : "mtc-mo"),
            b4("Mount_MainCharRidePlaneMediator#空闲槽位"),
          );
        bu.append(B("div", "mtc-o40 is-trong"), bv);
      }
      for (let bw = Math.max(this.maxSlot, this.mounts.length); bw < cs; bw++) {
        let bx = bf(null, "mtc-i mtc-i-dong-khoa is-khoa");
        ((bx.style.width = "190px"), (bx.style.height = "46.1px"));
      }
      ((bc.scrollTop = bd),
        this.moRong.datTat(!(this.maxSlot > 0 && this.maxSlot < Hs && !this.deps.readOnly)));
    }
    ["onRow"](bc) {
      if (
        (bc !== -2 && this.feed && this.feed.dangThe >= 0 && this.feed.close(),
        bc > 0
          ? this.setLeft(bc === this.fightId ? "fight" : "adds")
          : (this.hideButtons(), this.setLeft("intro")),
        bc === -2)
      ) {
        this.deps.onExtend();
        return;
      }
      this.pick(bc);
    }
    ["pick"](bc) {
      ((this.selected = bc),
        (this.info = null),
        (this.more = null),
        this.reset(),
        this.renderList(),
        this.deps.onSelect(bc));
    }
    ["select"](bc) {
      this.mounts.some((bd) => bd.id === bc) && this.pick(bc);
    }
    ["selectDefault"]() {
      let bc = (be) => be > 0 && this.mounts.some((bf) => bf.id === be),
        bd =
          [this.selected, this.rideId, this.fightId].find(bc) ||
          (this.mounts.length > 0 ? this.mounts[0].id : 0);
      bd > 0 ? this.pick(bd) : (this.reset(), this.hideButtons());
    }
    ["setLeft"](bc) {
      this.left = bc;
      let bd = bc === "adds";
      (this.hq.classList.toggle("hidden", bd),
        this.cs.classList.toggle("hidden", !bd),
        this.nen.classList.toggle("hidden", bd),
        this.nenCs.classList.toggle("hidden", !bd));
      let [be, bf] = b4("Ride#属性加成描述", [""]).split(/<br>\s*<br>/);
      (L(this.hq1, be || ""),
        L(this.hq2, bc === "fight" ? b4("Ride#主被动技能描述", [p.XANH]) : bf || ""));
    }
    ["hideButtons"]() {
      for (let bc of [this.rideBtn, this.showBtn, this.releaseBtn]) bc.datTat(!0);
      (this.showTimed(null),
        this.the.nodes.forEach((bd) => {
          bd.disabled = !0;
        }));
    }
    ["swapButtons"](bc) {
      let bd = bc === aF,
        be = bc === aG;
      (this.rideBtn.datChu(b4(bd ? "#收 回" : "#骑 乘")),
        this.showBtn.datChu(b4(be ? "#隐 藏" : "#出 战")),
        this.rideBtn.datTat(be),
        this.showBtn.datTat(bd),
        this.releaseBtn.datTat(bc !== aE));
      let bf = this.timed();
      (this.showTimed(bf),
        bf &&
          (this.rideBtn.datTat(!(bd || !bf.expired)),
          this.showBtn.datTat(!0),
          this.releaseBtn.datTat(!(bf.expired && bc === aE)),
          this.moveBtn.datTat(bc !== aE)));
    }
    ["reset"]() {
      (this.ten.dat("?"),
        (this.ao.textContent = ""),
        (this.cap.textContent = ""),
        (this.ngo.textContent = ""),
        (this.gia.textContent = ""));
      for (let bc of [this.expBar, this.fightBar, ...this.potBars]) bc.dat(0, 0);
      this.tong.textContent = "";
      for (let bd = 0; bd < 9; bd++)
        ((this.csGiaTri[bd].textContent = "0"), (this.csMong[bd].textContent = "+0"));
      this.setThanh(null);
      for (let be of this.kyNang) be.icon.style.backgroundImage = "";
      (this.setDream(0), this.gear.set([]), this.avatarSeq++, aL(this.avatar, null, rs));
    }
    ["setGear"](bc, bd) {
      bc === this.selected && this.gear.set(bd);
    }
    ["setMore"](bc) {
      bc.id === this.selected && ((this.more = bc), this.gear.setInlay(bc.inlay));
    }
    ["setThanh"](bc) {
      let bd = !!bc && bc.superType > 0,
        be = bd
          ? [
              this.csGiaTri.map((bg) => bg.textContent),
              this.csMong.map((bg) => bg.textContent),
              this.csThanh.map((bg, bh) => "+" + (bc.supers[bh] || 0)),
            ]
          : null,
        bf = new Map();
      this.csCho.forEach((bg, bh) => {
        let bj = [this.csGiaTri[bh], this.csMong[bh], this.csThanh[bh]],
          bk = bg.x0 + "|" + bg.het;
        bd && !bf.has(bk) && bf.set(bk, b6(be, bg.x0, bg.het - bg.x0));
        let bl = bd ? bf.get(bk) : null;
        (bj.forEach((bm, bn) => {
          (F(bm, bd ? { x: bl[bn].x, w: bl[bn].w } : { x: bg.vx + 96 * bn, w: bn ? 49 : 91 }),
            bm.classList.toggle("mtc-so-nho", bd),
            (bm.style.fontSize = bd ? bl[bn].size + "px" : ""));
        }),
          (bj[2].style.display = bd ? "" : "none"),
          (bj[2].textContent = bd ? be[2][bh] : ""));
      });
    }
    ["setDream"](bc) {
      this.mhDay.style.width = (186 * Math.min(Math.max(bc, 0), 100)) / 100 + "px";
    }
    ["setInfo"](bc) {
      if (bc.id !== this.selected) return;
      ((this.info = bc),
        this.swapButtons(bc.status),
        this.ten.dat(bc.name),
        (this.ao.textContent = ""),
        bc.skin &&
          an(bc.skin).forEach((bg, bh) => {
            let bj = B("span", "", (bh ? "\x20\x20" : "") + bg.text);
            ((bj.style.color = bg.color), this.ao.append(bj));
          }),
        (this.cap.textContent = b4("#等 级") + "\x20" + bc.grade),
        (this.ngo.textContent = String(bc.savvy)),
        (this.gia.textContent = String(bc.cost)),
        this.expBar.dat(Math.min(Math.max(bc.expNow, 0), bc.expMax), bc.expMax),
        this.fightBar.dat(bc.fightNow, bc.fightMax));
      let bd = 0,
        be = 0;
      (bc.pots.forEach((bg, bh) => {
        (this.potBars[bh].dat(bg.now, bg.max, bg.extra), (bd += bg.now), (be += bg.extra));
      }),
        (this.tong.textContent =
          String(Math.max(0, Math.trunc(bd))) + (be > 0 ? "\x20+" + be : "")));
      for (let bg = 0; bg < 9; bg++)
        ((this.csGiaTri[bg].textContent = String(bc.adds[bg] != null ? bc.adds[bg] : 0)),
          (this.csMong[bg].textContent = "+" + (bc.dreams[bg] != null ? bc.dreams[bg] : 0)));
      (this.setThanh(bc),
        this.setDream(bc.dream),
        this.kyNang.forEach((bh, bj) => {
          let bk = bc.skills[bj] ? b3(bc.skills[bj]) : null,
            bl = bk ? O(bk.icon) : "";
          bh.icon.style.backgroundImage = bl ? 'url("' + bl + "\x22)" : "";
        }));
      let bf = ++this.avatarSeq;
      aJ(bc.avatar).then((bh) => {
        bf === this.avatarSeq && aL(this.avatar, bh, rs);
      });
    }
  },
  fi = class {
    constructor(bc, bd) {
      ((this.deps = bd),
        (this.ride = us.get(bc)),
        (this.ride.feed = this),
        (this.root = B("div", "hidden")),
        (this.visible = !1),
        (this.planeType = null),
        (this.dangThe = -1),
        (this.luck = 0),
        (this.money = 0),
        (this.rate = 0),
        (this.warnNoCharm = !0),
        (this.lastClick = 0),
        (this.upgrade = null),
        (this.avatarSeq = 0));
      let be = this.ride.trang;
      ((this.lc = A(be, !0)),
        (this.tt = A(be, !0)),
        (this.tl = A(be, !0)),
        this.dungLuyenCot(this.lc),
        this.dungThuocTinh(this.tt),
        this.dungThongLinh(this.tl));
    }
    ["dungLuyenCot"](bc) {
      (y(bc, "nen-lc", 125, 64, 1031, 625),
        (this.upTitle = m(bc, "", "mtc-cam mtc-mong mtc-giua mtc-cat", 366, 126, 770)),
        (this.upAvatar = B("div", "mtc-avatar")),
        bc.append(this.upAvatar),
        $(bc, b4("#进阶流程"), 896, 175, 250));
      let bd = m(bc, "", "mtc-dong-nhieu", 911, 238, 230, 81);
      (L(bd, b4("GradeUpgradeCanvas#进阶流程内容")),
        m(bc, b4("GradeUpgradeCanvas#进阶提示"), "mtc-cat", 366, 371, 771));
      let [be, bf] = b4("GradeUpgradeCanvas#进阶成功几率祝福值").split(/<br>/);
      ($(bc, (be || "").replace(/[:：]\s*$/, ""), 636, 410, 230),
        m(bc, bf || "", "mtc-xanh mtc-mong mtc-giua", 548, 497, 407),
        s({
          chu: b4("#提示"),
          kieu: "nho",
          x: 1006,
          y: 406,
          w: 130,
          h: 40,
          onBam: () => this.deps.dialogs.feedTip(),
          vao: bc,
        }),
        (this.upBar = F(B("div", "mtc-day"), { x: 388, y: 465, w: 0 })),
        (this.upBarChu = F(B("div", "mtc-chu-thanh"), { x: 385, y: 462, w: 730 })),
        bc.append(this.upBar, this.upBarChu),
        (this.upItemTen = m(bc, "", "mtc-nhan mtc-giua mtc-cat", 356, 568, 106)),
        (this.upCharmTen = m(bc, "", "mtc-nhan mtc-giua mtc-cat", 466, 568, 109)),
        (this.upItem = this.face(bc, 379, 595)),
        (this.upCharm = this.face(bc, 490.5, 595)),
        m(bc, b4("#本次操作成功几率"), "mtc-ngoc", 588, 555.5, 114),
        (this.upRate = w({ x: 704, y: 565, w: 204, h: 8, vao: bc })),
        m(bc, b4("#本次操作消耗铜钱"), "mtc-ngoc", 588, 597.5, 114),
        (this.upMoney = u({ x: 704, y: 596, w: 204, h: 30, chu: "0", giua: !0, vao: bc })),
        (this.upCheck = wt(
          t({ chu: "", x: 588, y: 637, onDoi: (bg) => this.onLuck(bg ? 1 : 0), vao: bc }),
          { t: 5, b: 30, l: 28 },
        )),
        m(bc, b4("#本次操作使用进阶符"), "mtc-nhan", 623, 639.5, 260),
        (this.upStart = s({
          chu: b4("#开始提升"),
          kieu: "vang",
          x: 939,
          y: 581,
          w: 200,
          h: 65,
          onBam: () => this.onStart(!1),
          vao: bc,
        })),
        (this.upGod = s({
          chu: b4("#使用神奇炼骨丹进阶"),
          kieu: "to",
          x: 939,
          y: 616,
          w: 200,
          h: 65,
          onBam: () => this.deps.dialogs.godBone(() => this.onStart(!0)),
          vao: bc,
        })),
        (this.upHint = m(
          bc,
          b4("GradeUpgradeCanvas#祝福值每日6点重置为0"),
          "mtc-slab mtc-do mtc-giua",
          919,
          650,
          240,
          25,
        )),
        R(this.upHint, { w: 240, h: 25 }));
    }
    ["face"](bc, bd, be) {
      let bf = new b7("mtc-face-o", this.deps.items),
        bg = F(B("div", "mtc-face"), { x: bd, y: be });
      return (bg.append(bf.root), bc.append(bg), bf);
    }
    ["showUpgrade"](bc) {
      let bd = this.deps.mount(),
        be = this.deps.items();
      ((this.upgrade = bc),
        (this.upTitle.textContent = b4("GradeUpgradeCanvas#设置进阶前后的品级名称", [
          bd ? bd.name : "",
          bc.nextName,
        ])));
      let bf = bc.luckMax > 0 ? Math.min(1, Math.max(0, bc.lucky / bc.luckMax)) : 0;
      ((this.upBar.style.width = 726 * bf + "px"),
        (this.upBarChu.textContent = bc.lucky + "/" + bc.luckMax));
      let bg = be
        ? be.store.countOf(bc.material) +
          (bc.material === aH.Premium ? 0 : be.store.countOf(aH.Premium))
        : 0;
      this.upItem.set(bc.material, bc.count, bg < bc.count);
      let bh = be ? be.store.countOf(aH.AdvanceCharm) : 0;
      this.upCharm.set(aH.AdvanceCharm, 0, bh === 0);
      let bj = (bn) => {
        let bo = be && typeof be.def == "function" ? be.def(bn) : null;
        return bo ? bo.name : "";
      };
      ((this.upItemTen.textContent = bj(bc.material)),
        (this.upCharmTen.textContent = bj(aH.AdvanceCharm)),
        this.upCheck.datTat(bh === 0),
        clearTimeout(this.charmTimer),
        bh === 0 &&
          this.upCheck.bat &&
          (this.charmTimer = setTimeout(() => {
            let bn = this.deps.items();
            (!bn || bn.store.countOf(aH.AdvanceCharm) === 0) &&
              (this.upCheck.datBat(!1), this.planeType === aC && this.onLuck(0));
          }, am)),
        (this.money = bc.copper),
        (this.rate = (bc.rate / aI) * 100),
        this.onLuck(this.upCheck.bat ? 1 : 0));
      let bk = this.deps.features(),
        bl = !!(bk && bk.get(qs));
      (this.upGod.classList.toggle("hidden", !bl),
        F(this.upStart, { x: 939, y: bl ? 547 : 581, w: 200, h: 65 }),
        F(this.upHint, { x: 919, y: bl ? 520 : 650, w: 240, h: 25 }),
        this.hienTrang(this.lc, 0));
      let bm = ++this.avatarSeq;
      (aL(this.upAvatar, null, ds),
        aJ(bc.nextAvatar).then((bn) => {
          bm === this.avatarSeq && aL(this.upAvatar, bn, ds);
        }));
    }
    ["onLuck"](bc) {
      ((this.luck = bc),
        this.upMoney.datChu(this.money),
        this.upRate.datGiaTri(Math.round(this.rate * 100) / 100, 100));
    }
    ["dungThuocTinh"](bc) {
      let bd = y(bc, "nen-tt", 125, 64, 1031, 625),
        be = b4("EnergyCanvas#属性性强化功能", [""])
          .replace(/<\/?textformat[^>]*>/g, "")
          .split(/<br>/)
          .map((bj) => bj.replace(/<[^>]+>/g, "").trim())
          .filter(Boolean),
        bf = m(bc, "", "mtc-cam mtc-giua mtc-dong-nhieu", 376, 127, 750, 54);
      ((bf.textContent = (be[0] || "") + "\x0a" + b4("EnergyCanvas#坐骑强化说明")),
        (bf.style.whiteSpace = "pre-line"),
        (bf.style.lineHeight = "27px"));
      let bg = [],
        bh = (bj, bk, bl, bm, bn, bo) => {
          let bp = wt(t({ chu: "", x: bl, y: bm, vao: bc, onDoi: () => this.ch.chon(bj) }), {
              t: 4.5,
              b: 4.5,
              l: 25,
            }),
            bq = m(bc, bk, "mtc-nhan mtc-bam", bl + 40, bm + 2.5, bn - bl - 45);
          if (
            ((bq.dataset.vlTap = "1"),
            bq.addEventListener("click", () => this.ch.chon(bj)),
            S(bq, bn - bl - 45, 27, { t: 7.5, b: 7.5 }),
            bg.push(bp),
            bo)
          )
            return u({
              x: bn,
              y: bm - 1,
              w: bo,
              h: 36,
              chu: "",
              giua: !0,
              mau: "var(--mk-cam)",
              vao: bc,
            });
          let br = F(B("div", "mtc-day"), { x: bn, y: bm + 11.5, w: 0 }),
            bu = F(B("div", "mtc-chu-thanh"), { x: bn, y: bm + 8.8, w: 610 });
          return (bc.append(br, bu), { b: br, so: bu });
        };
      ((this.ttQuality = bh(aq, b4("#品 级"), 376, 206, 503, 350)),
        (this.ttSavvy = bh(ar, b4("#悟 性"), 771, 206, 901, 223)),
        (this.ttPots = [av, ax, az, aB].map((bj, bk) =>
          bh(bj, b4(ls[bk][0]), 376, 248 + 42 * bk, 510.5, 0),
        )),
        (this.ch = new Qt(this, bc, bd)),
        this.ch.gan(bg));
    }
    ["showOverview"]() {
      let bc = this.deps.mount();
      ((this.planeType = ap),
        bc &&
          (this.ttQuality.datChu(ak(bc.quality)),
          this.ttSavvy.datChu(bc.savvy),
          bc.pots.forEach((bd, be) => {
            let bf = bd.max > 0 ? Math.min(1, Math.max(0, bd.now / bd.max)) : 0;
            ((this.ttPots[be].b.style.width = 610 * bf + "px"),
              (this.ttPots[be].so.textContent = bd.now + "/" + bd.max));
          })),
        this.ch.veTong(),
        this.hienTrang(this.tt, 1));
    }
    ["moCuongHoa"](bc) {
      this.deps.mount() && ((this.visible = !0), this.showOverview(), this.ch.chon(bc));
    }
    ["dungThongLinh"](bc) {
      (y(bc, "nen-tl", 125, 69, 1032, 621),
        y(bc, "tl-sub", 356, 122, 790, 68),
        m(
          bc,
          b4("#龙鳞圣兽以上的坐骑，使用通灵丹，可激活通灵天赋"),
          "mtc-slab mtc-cam mtc-giua",
          366,
          143,
          770,
        ),
        y(bc, "tl-rong", 356, 196, 790, 224),
        y(bc, "tl-cau", 694, 306, 110, 110),
        (this.spTip = m(bc, "", "mtc-bong", 376, 208, 480)),
        (this.spPct = m(bc, "", "mtc-bong mtc-phai", 876, 208, 250)),
        (this.spStart = s({
          chu: b4("#开始通灵"),
          kieu: "vang",
          x: 396,
          y: 345,
          w: 200,
          h: 65,
          onBam: () => this.onSpirit(0),
          vao: bc,
        })),
        (this.spCraft = s({
          chu: b4("#点此制造"),
          kieu: "vang",
          x: 906,
          y: 345,
          w: 200,
          h: 65,
          onBam: () => this.onSpirit(1),
          vao: bc,
        })),
        (this.spMade = m(bc, "", "mtc-giua", 356, 636, 790)),
        this.writeSpirit({ percent: 0, need: 1, rate: 100, add: 5, made: 0, canCraft: !1 }, 0),
        this.dungToHop(bc));
    }
    ["dungToHop"](bc) {
      let bd = () => (this.deps.skillBar ? this.deps.skillBar() : null);
      ($(bc, b4("#组合技能"), 356, 420, 790),
        (this.thLead = m(bc, "", "mtc-slab mtc-giua", 366, 453, 770, 50)),
        (this.thO = It(bc, { x: 409, y: 517, co: 60, buoc: 72 }, bd, (bh) => this.chamToHop(bh))),
        m(bc, b4("#请放入要组合的技能"), "mtc-cam", 409, 582, 260));
      let be = m(bc, b4("#组合技能说明"), "mtc-xanh mtc-bam", 709, 582, 110);
      ((be.style.textDecoration = "underline"),
        (be.dataset.vlTap = "1"),
        be.addEventListener("click", () => this.deps.dialogs.guide(a4(), b4("#坐骑组合技能说明"))),
        S(be, 110, 27, { t: 4, b: 4, l: 10, r: 10 }));
      let bf = m(bc, "", "mtc-slab mtc-xanh", 709, 519, 400, 54);
      (L(bf, b4("UpgradeAssembledSkillCanvas#坐骑组合技触发说明")), (this.thHienTai = null));
      let bg = (this.thChon = h({
        tieuDe: "Chọn võ học",
        x: 239,
        y: 247,
        w: 651,
        h: 255,
        tieuDeW: 300,
        ten: "mtc-frame mtc-th-chon",
      }));
      (y(bg.el, "chon-nen", 256.5, 290, 615, 194.5),
        (this.thDich = -1),
        (this.thO16 = Array.from({ length: 16 }, (bh, bj) => {
          let bk = e({
            x: 289 + 70 * (bj % 8),
            y: 322 + 70 * (bj >> 3),
            khe: 10,
            vao: bg.el,
            onBam: () => {
              let bl = a3[bj] || 0;
              if (bl && this.thDich >= 0) {
                let bm = this.thDich;
                (bg.an(), this.datToHop(bm, bl));
              }
            },
          });
          return (
            M(bk.el, () => {
              let bl = bd(),
                bm = a3[bj] || 0,
                bn = bm && bl && bl.known ? bl.known(bm) : null;
              bn && bl.showEntryTip && bl.showEntryTip(bk.el, { known: bn });
            }),
            { id: 0, o: bk }
          );
        })));
    }
    ["chamToHop"](bc) {
      let bd = this.thHienTai;
      if (!bd || bc >= bd.count) return;
      if (bd.skills[bc]) {
        this.datToHop(bc, 0);
        return;
      }
      let be = this.deps.skillBar ? this.deps.skillBar() : null;
      ((this.thDich = bc),
        this.thO16.forEach((bf, bg) => {
          bf.id = a3[bg] || 0;
          let bh = bf.id && be && be.known ? be.known(bf.id) : null,
            bj = bf.id && be && be.def ? be.def(bf.id) : null;
          bf.o.datDo({
            hinh: bf.id ? a6(be, bf.id) : "",
            tat: !!bf.id && !bh,
            so: bh && be.levelText ? be.levelText(bf.id) : "",
            nhan: bj ? bj.name : "",
          });
        }),
        this.thChon.hien());
    }
    ["datToHop"](bc, bd) {
      let be = this.deps.mount();
      be && this.deps.setCombo && this.deps.setCombo(be.id, bc + 1, bd);
    }
    ["renderCombo"]() {
      let bc = this.deps.mount(),
        bd = bc && this.deps.combo ? this.deps.combo(bc.id) : null;
      ((this.thHienTai = bd), L(this.thLead, a2(bd, bc ? bc.name : "")), this.thO.set(bd, !0));
    }
    ["writeSpirit"](bc, bd) {
      let be = bd >= bc.need;
      L(
        this.spTip,
        b4("TongLingTianFuCanvas#每次操作消耗：", [
          be ? p.XANH : p.DO,
          bc.need,
          p.XANH,
          bc.rate,
          p.XANH,
          bc.add,
        ]).replace(/<br>.*$/s, ""),
      );
      let bf = Math.min(100, Math.max(0, Math.trunc(bc.percent)));
      L(this.spPct, b4("#激活进度：") + "\x20" + bf + "%");
      let bg = bc.percent >= 100;
      (this.spStart.datChu(b4(bg ? "#已通灵" : "#开始通灵")),
        this.spStart.datTat(bg || !be),
        L(
          this.spMade,
          "" +
            b4("#累计制造【") +
            bc.made +
            b4("#颗】") +
            "  <font color='" +
            p.VANG +
            "\x27>" +
            b4("#龙气丹") +
            "</font>",
        ),
        this.spCraft.datTat(!bc.canCraft));
    }
    ["showSpirit"](bc) {
      let bd = this.deps.items(),
        be = bd ? bd.store.countOf(aH.SpiritPill) : 0;
      (this.writeSpirit(bc, be), this.hienTrang(this.tl, 2));
    }
    ["onSpirit"](bc) {
      let bd = this.deps.mount();
      bd && this.deps.begin(bd.id, aD, bc);
    }
    ["hienTrang"](bc, bd) {
      for (let be of [this.lc, this.tt, this.tl]) be.classList.toggle("hidden", be !== bc);
      (bc !== this.tl && this.thChon.an(),
        this.ride.chinh.classList.toggle("hidden", !!bc),
        bd >= 0 && ((this.dangThe = bd), this.ride.the.datChon(bd)));
    }
    ["open"]() {
      this.visible = !0;
    }
    ["openFirst"]() {}
    ["close"]() {
      ((this.visible = !1), this.reset());
    }
    ["reset"]() {
      ((this.planeType = null),
        (this.dangThe = -1),
        this.hienTrang(null, -1),
        this.ride.the.datChon(-1));
    }
    ["chonThe"](bc) {
      ((this.visible = !0), this.showTab([aC, ap, aD][bc]));
    }
    ["showTab"](bc) {
      let bd = this.deps.mount();
      if (
        (bc !== this.planeType && ((this.luck = 0), (this.money = 0), (this.rate = 0)),
        this.ride.the.datChon([aC, ap, aD].indexOf(bc)),
        !!bd)
      ) {
        if (bc === ap) {
          this.showOverview();
          return;
        }
        if (bc === aD) (this.hienTrang(this.tl, 2), this.renderCombo());
        else {
          if (bc !== aC) {
            this.moCuongHoa(bc);
            return;
          }
        }
        ((this.planeType = bc), this.deps.show(bd.id, bc));
      }
    }
    ["showStrengthenByName"](bc) {
      let bd = Ps[bc];
      bd && this.moCuongHoa(bd);
    }
    ["refresh"]() {
      let bc = this.deps.mount();
      !bc ||
        this.planeType === null ||
        (this.planeType === ap ? this.showOverview() : this.deps.show(bc.id, this.planeType));
    }
    ["onPractice"](bc) {
      let bd = this.deps.mount();
      if (!(!bd || bc.id !== bd.id)) {
        if (!bc.ok) {
          (bc.tab !== aC && this.deps.notice(bc.text),
            bc.tab !== aD
              ? this.showTab(ap)
              : this.writeSpirit(
                  { percent: 0, need: 1, rate: 100, add: 5, made: 0, canCraft: !1 },
                  0,
                ));
          return;
        }
        bc.tab === this.planeType &&
          (bc.tab === aC
            ? this.showUpgrade(bc)
            : bc.tab === aD
              ? this.showSpirit(bc)
              : this.ch.hienTrang(bc));
      }
    }
    ["onResult"](bc, bd, be) {
      !this.ride.visible ||
        !be ||
        (bc === aC || bc === aD
          ? bt(this.ride.root, be, bd === 1)
          : this.ch.ketQua(this.ride.root, bc, bd, be));
    }
    ["onStart"](bc) {
      let bd = Date.now();
      if (bd - this.lastClick < Is) return;
      this.lastClick = bd;
      let be = this.deps.mount();
      if (!be) return;
      let bf = () => {
        if (bc) this.deps.beginGod(be.id);
        else {
          if (this.planeType === aC && this.luck <= 0 && (al(be) || this.warnNoCharm)) {
            let bg = al(be);
            this.deps.dialogs.noCharm((bh, bj) => {
              (bj && !bg && (this.warnNoCharm = !1),
                bh && this.deps.begin(be.id, this.planeType, this.luck, !!bg));
            }, bg);
          } else this.deps.begin(be.id, this.planeType, this.luck);
        }
      };
      this.planeType === aC && this.upgrade && this.deps.level() < this.upgrade.nextLevel
        ? this.deps.dialogs.levelLess(this.upgrade.nextName, this.upgrade.nextLevel, bf)
        : bf();
    }
  },
  pi = class extends a0 {
    constructor(bc, bd) {
      (super(bc, bd),
        (this.skill = new Pt(bd)),
        (this.pot = new Kt(bd)),
        (this.dream = new Vt(bd)),
        (this.byKind = { [aQ]: this.skill, [aR]: this.pot, [aS]: this.dream }));
    }
  };
function Ke(bc, bd) {
  let be = bd.view("mount");
  if (!be || !be.m) return !1;
  let { ride: bf } = be.m,
    bg = bd.win.tabs;
  (be.m.datDong(() => bg.select(null)),
    bf.win.tieuDe((bg.items.get("mount").button.textContent || "").trim() || "Thú cưỡi"));
  let bh = bd.win.root,
    bj = () => {
      let bk = bd.win.visible && !!bg.active && bg.active.key === "mount";
      (bh.classList.toggle("mtc-xem-an", bk),
        bk && !bf.visible ? bf.win.hien() : !bk && bf.visible && bf.win.an());
    };
  return (
    new MutationObserver(bj).observe(bh, {
      attributes: !0,
      attributeFilter: ["class"],
      subtree: !0,
    }),
    bj(),
    !0
  );
}
function Xe(bc) {
  (bc.addStyle("css/m/thu-cuoi.css"),
    bc.bus.on("mount:m-nop", (bd) => {
      bd && ts(bd.list || [], bd.onSubmit, bd.onInfo);
    }),
    bc.bus.emit("mount:m-lop", {
      RideWindow: gi,
      FeedPanel: fi,
      MountDialogs: Xt,
      RideAttrWindow: Ut,
      DanPanels: pi,
      AohoaWindow: Wt,
      SuperPanel: Ft,
    }));
}
export { pi as DanPanelsM, fi as FeedPanelM, gi as RideWindowM, Xe as dung, Ke as dungXem };
