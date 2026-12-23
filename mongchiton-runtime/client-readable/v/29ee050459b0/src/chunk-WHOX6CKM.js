import {
  a as d,
  b as e,
  c as g,
  d as h,
  e as i,
  f as k,
  g as l,
  h as n,
} from "./chunk-H6TBNS6R.js";
import { a as p } from "./chunk-4STKYQAT.js";
import { g as r } from "./chunk-XJZTMF5B.js";
import { a as s } from "./chunk-KWP3NJEU.js";
import { d as t } from "./chunk-77CHULEZ.js";
import { u } from "./chunk-NOBUJN2N.js";
import { a as v } from "./chunk-LJXN6APE.js";
import { a as x } from "./chunk-R5MHLD4X.js";
import { a as A, b as B, i as E, s as M } from "./chunk-ENOQP7AN.js";
import { j as N, k as O } from "./chunk-CHBC6OTK.js";
var D = Object.freeze({
    Catalog: 570,
    Info: 571,
    UseTitle: 572,
    Claim: 573,
    Search: 574,
    Compare: 575,
    TitleList: 576,
    TitleToggle: 577,
    TitleToggleAll: 578,
  }),
  I = Object.freeze({
    Catalog: 580,
    Info: 581,
    Done: 582,
    Claim: 583,
    Search: 584,
    Compare: 585,
    TitleList: 586,
    HeadTitles: 587,
  }),
  Ft = 1,
  Ut = 2,
  yt = 1,
  Xt = 2,
  jt = 1;
function kt(R) {
  let a0 = R.u32(),
    a1 = R.u8(),
    a2 = { hash: a0, same: (a1 & Ft) !== 0, last: (a1 & Ut) !== 0, achieves: [], titles: [] };
  if (a2.same) return a2;
  for (let a3 = R.u16(); a3 > 0 && !R.bad; a3--)
    a2.achieves.push({
      id: R.i32(),
      kind: R.u8(),
      count: R.i32(),
      point: R.i32(),
      ico: R.i32(),
      goodId: R.i32(),
      name: R.str(),
      title: R.str(),
      desc: R.str(),
      note: R.str(),
      goodName: R.str(),
    });
  for (let a4 = R.u16(); a4 > 0 && !R.bad; a4--)
    a2.titles.push({
      id: R.i32(),
      name: R.str(),
      valid: R.i32(),
      atk: R.i32(),
      def: R.i32(),
      crit: R.i32(),
      eva: R.i32(),
      moveSpeed: R.i32(),
      atkSpeed: R.i32(),
    });
  return a2;
}
function Pt(R) {
  let a0 = {
    points: R.i32(),
    max: R.i32(),
    title: R.i32(),
    owed: R.f64(),
    done: new Map(),
    prog: new Map(),
  };
  for (let a1 = R.u16(); a1 > 0 && !R.bad; a1--) {
    let a2 = R.i32();
    a0.done.set(a2, (R.u8() & yt) !== 0);
  }
  for (let a3 = R.u16(); a3 > 0 && !R.bad; a3--) {
    let a4 = R.i32();
    a0.prog.set(a4, R.f64());
  }
  return a0;
}
function St(R) {
  let a0 = R.i32(),
    a1 = R.u8();
  return { id: a0, pending: (a1 & yt) !== 0, mailed: (a1 & Xt) !== 0, points: R.i32() };
}
function Lt(R) {
  return { id: R.i32(), ok: R.u8() === 1 };
}
function Dt(R) {
  let a0 = { page: R.u16(), rows: [] };
  for (let a1 = R.u8(); a1 > 0 && !R.bad; a1--)
    a0.rows.push({ id: R.i32(), name: R.str(), level: R.u16(), party: R.u8() });
  return a0;
}
function Bt(R) {
  let a0 = { id: R.i32(), name: R.str(), points: R.i32(), done: new Set(), prog: new Map() };
  for (let a1 = R.u16(); a1 > 0 && !R.bad; a1--) a0.done.add(R.i32());
  for (let a2 = R.u16(); a2 > 0 && !R.bad; a2--) {
    let a3 = R.i32();
    a0.prog.set(a3, R.f64());
  }
  return a0;
}
function Et(R) {
  let a0 = { showAll: R.u8() === 1, rows: [] };
  for (let a1 = R.u16(); a1 > 0 && !R.bad; a1--)
    a0.rows.push({ id: R.i32(), owned: R.u8() === jt, show: R.u8() === 1, days: R.i32() });
  return a0;
}
function It(R) {
  let a0 = [];
  for (let a1 = R.u16(); a1 > 0 && !R.bad; a1--) {
    let a2 = { id: R.u32(), achieve: R.i32(), text: R.str(), titles: [] };
    for (let a3 = R.u8(); a3 > 0 && !R.bad; a3--) a2.titles.push(R.i32());
    a0.push(a2);
  }
  return a0;
}
var Rt = "vlcm.achieve.catalog.v1",
  Yt = 1200,
  Wt = 5000,
  Vt = 400,
  Mt = 1200,
  tt = Object.freeze([
    { id: 0, name: "Chăm Chỉ" },
    { id: 1, name: "Kinh Nghiệm" },
    { id: 2, name: "Cao Thủ" },
    { id: 3, name: "Thần Binh" },
    { id: 4, name: "Chiến Công" },
    { id: 5, name: "Tỷ Võ" },
  ]);
function Zt() {
  try {
    let R = globalThis.localStorage ? globalThis.localStorage.getItem(Rt) : null,
      a0 = R ? JSON.parse(R) : null;
    if (a0 && typeof a0.hash == "number" && Array.isArray(a0.achieves) && Array.isArray(a0.titles))
      return a0;
  } catch {}
  return null;
}
function Jt(R) {
  try {
    globalThis.localStorage && globalThis.localStorage.setItem(Rt, JSON.stringify(R));
  } catch {}
}
var F = class {
    constructor(R, a0 = () => Date.now()) {
      ((this.send = R),
        (this.now = a0),
        (this.achieves = new Map()),
        (this.byKind = []),
        (this.titles = new Map()),
        (this.titleList = []),
        (this.hash = 0),
        (this.catalogReady = !1),
        (this.pendingParts = null),
        (this.catalogAskedAt = -1 / 0),
        (this.infoReady = !1),
        (this.points = 0),
        (this.maxPoints = 0),
        (this.title = 0),
        (this.owed = 0),
        (this.done = new Map()),
        (this.mailed = new Set()),
        (this.prog = new Map()),
        (this.infoAskedAt = -1 / 0),
        (this.showAll = !0),
        (this.owned = new Map()),
        (this.titlesReady = !1),
        (this.titlesAskedAt = -1 / 0),
        (this.searchAskedAt = -1 / 0),
        (this.heads = new Map()),
        (this.selfId = 0),
        (this.onCatalog = () => {}),
        (this.onInfo = () => {}),
        (this.onDone = () => {}),
        (this.onClaim = () => {}),
        (this.onTitles = () => {}),
        (this.onSelfHead = () => {}),
        (this.onSearch = () => {}),
        (this.onCompare = () => {}));
      let a1 = Zt();
      a1 && (this.setCatalog(a1.hash, a1.achieves, a1.titles, !1), (this.catalogReady = !1));
    }
    ["reset"]() {
      ((this.infoReady = !1),
        (this.points = this.title = this.owed = 0),
        this.done.clear(),
        this.mailed.clear(),
        this.prog.clear(),
        this.owned.clear(),
        (this.titlesReady = !1),
        (this.showAll = !0),
        this.heads.clear(),
        (this.catalogReady = !1),
        (this.pendingParts = null),
        (this.catalogAskedAt =
          this.infoAskedAt =
          this.titlesAskedAt =
          this.searchAskedAt =
            -1 / 0));
    }
    ["setCatalog"](R, a0, a1, a2) {
      ((this.hash = R), this.achieves.clear(), (this.byKind = []));
      for (let a3 of a0)
        (this.achieves.set(a3.id, a3),
          (this.byKind[a3.kind] = this.byKind[a3.kind] || []).push(a3));
      for (let a4 of this.byKind) a4 && a4.sort((a5, a6) => a5.id - a6.id);
      (this.titles.clear(), (this.titleList = a1.slice().sort((a5, a6) => a5.id - a6.id)));
      for (let a5 of this.titleList) this.titles.set(a5.id, a5);
      ((this.catalogReady = !0), a2 && Jt({ hash: R, achieves: a0, titles: a1 }));
    }
    ["askCatalog"]() {
      if (this.catalogReady) return !0;
      let R = this.now();
      if (R - this.catalogAskedAt >= Wt) {
        ((this.catalogAskedAt = R), (this.pendingParts = null));
        let a0 = this.hash;
        this.send(D.Catalog, (a1) => a1.u32(a0));
      }
      return !1;
    }
    ["handleCatalog"](R) {
      let a0 = kt(R);
      if (!R.bad) {
        if (a0.same) {
          ((this.catalogReady = this.achieves.size > 0),
            this.catalogReady ? this.onCatalog() : (this.hash = 0));
          return;
        }
        if (
          ((!this.pendingParts || this.pendingParts.hash !== a0.hash) &&
            (this.pendingParts = { hash: a0.hash, achieves: [], titles: [] }),
          this.pendingParts.achieves.push(...a0.achieves),
          this.pendingParts.titles.push(...a0.titles),
          a0.last)
        ) {
          let a1 = this.pendingParts;
          ((this.pendingParts = null),
            this.setCatalog(a1.hash, a1.achieves, a1.titles, !0),
            this.onCatalog());
        }
      }
    }
    ["askInfo"](R) {
      if (this.infoReady && !R) return;
      let a0 = this.now();
      a0 - this.infoAskedAt >= Yt && ((this.infoAskedAt = a0), this.send(D.Info));
    }
    ["handleInfo"](R) {
      let a0 = Pt(R);
      R.bad ||
        ((this.infoReady = !0),
        (this.points = a0.points),
        (this.maxPoints = a0.max),
        (this.title = a0.title),
        (this.owed = a0.owed),
        (this.done = a0.done),
        (this.prog = a0.prog),
        this.onInfo());
    }
    ["handleDone"](R) {
      let a0 = St(R);
      R.bad ||
        ((this.points = a0.points),
        this.done.set(a0.id, a0.pending),
        a0.mailed ? this.mailed.add(a0.id) : this.mailed.delete(a0.id),
        this.prog.delete(a0.id),
        this.onDone(a0));
    }
    ["handleClaim"](R) {
      let a0 = Lt(R);
      R.bad || (a0.ok && this.done.has(a0.id) && this.done.set(a0.id, !1), this.onClaim(a0));
    }
    ["claim"](R) {
      this.send(D.Claim, (a0) => a0.i32(R));
    }
    ["useTitle"](R) {
      this.send(D.UseTitle, (a0) => a0.i32(R));
    }
    ["progressOf"](R) {
      return this.done.has(R.id) ? R.count : Math.min(this.prog.get(R.id) || 0, R.count);
    }
    ["ownedAchieveTitles"]() {
      let R = [];
      for (let a0 of this.done.keys()) {
        let a1 = this.achieves.get(a0);
        a1 && a1.title && R.push(a1);
      }
      return R.sort((a2, a3) => a2.id - a3.id);
    }
    ["askTitles"](R) {
      if (this.titlesReady && !R) return;
      let a0 = this.now();
      a0 - this.titlesAskedAt >= Vt && ((this.titlesAskedAt = a0), this.send(D.TitleList));
    }
    ["handleTitleList"](R) {
      let a0 = Et(R);
      if (!R.bad) {
        ((this.showAll = a0.showAll), this.owned.clear());
        for (let a1 of a0.rows)
          this.owned.set(a1.id, { owned: a1.owned, show: a1.show, days: a1.days });
        ((this.titlesReady = !0), this.onTitles());
      }
    }
    ["toggleTitle"](R, a0) {
      this.send(D.TitleToggle, (a1) => a1.i32(R).u8(a0 ? 1 : 0));
    }
    ["toggleAllTitles"](R) {
      this.send(D.TitleToggleAll, (a0) => a0.u8(R ? 1 : 0));
    }
    ["curTitleText"]() {
      let R = this.heads.get(this.selfId);
      return R && R.text ? R.text : (this.achieves.get(this.title)?.title ?? "");
    }
    ["handleHeadTitles"](R) {
      let a0 = It(R);
      if (R.bad) return;
      let a1 = !1;
      for (let a2 of a0)
        (a2.achieve === 0 && a2.titles.length === 0 && !a2.text
          ? this.heads.delete(a2.id)
          : this.heads.set(a2.id, { achieve: a2.achieve, text: a2.text, titles: a2.titles }),
          a2.id === this.selfId && ((a1 = !0), (this.title = a2.achieve)));
      a1 && this.onSelfHead();
    }
    ["search"](R, a0) {
      let a1 = this.now();
      return a1 - this.searchAskedAt < Mt
        ? !1
        : ((this.searchAskedAt = a1), this.send(D.Search, (a2) => a2.u16(R).str(a0)), !0);
    }
    ["compare"](R) {
      let a0 = this.now();
      return a0 - this.searchAskedAt < Mt
        ? !1
        : ((this.searchAskedAt = a0), this.send(D.Compare, (a1) => a1.i32(R)), !0);
    }
    ["handleSearch"](R) {
      let a0 = Dt(R);
      R.bad || this.onSearch(a0);
    }
    ["handleCompare"](R) {
      let a0 = Bt(R);
      R.bad || this.onCompare(a0);
    }
  },
  o = Object.freeze({
    成就与称号: "Thành tựu và danh hiệu",
    启用: "Dùng",
    隐藏: "Ẩn",
    成就比比看: "So sánh",
    天道酬勤: "Chăm Chỉ      ",
    江湖历练: "Kinh Nghiệm",
    强者之路: "Cao Thủ        ",
    神兵神骑: "Thần Binh     ",
    浴血沙场: "Chiến Công   ",
    每页: "Hiện",
    显示: "Hiện",
    "3项": "3",
    "6项": "6",
    "9项": "9",
    "12项": "12",
    所有: "Tất cả",
    已达成: "Đạt",
    未达成: "Chưa đạt",
    刷新: "Mới",
    上一页: "Trước",
    下一页: "Sau",
    领取: "Nhận",
    达成新成就: "Đạt được thành tựu mới",
    启用称号: "Sử dụng",
    个人称号: "Cá nhân",
    普通称号: "Thường",
    专属称号: "Sự kiện",
    称号隐藏: "Ẩn",
    称号显示: "Hiện",
    天: "ngày",
    勾选显示称号: "Hiện danh hiệu",
    "专属称号玩家只能选择显示一个。普通称号类型和专属称号类型玩家可同时显示。":
      "Danh hiệu chuyên dùng chỉ hiển thị 1. Danh hiệu thường và danh hiệu chuyên dùng có thể cùng hiển thị.",
    "AccomplishmentPanel#当前称号": "     Hiện tại: ",
    "AccomplishmentPanel#已获称号": "     Đã nhận: ",
    "AccomplishmentPanel#获得称号个数": "Danh hiệu đã nhận:",
    "AccomplishmentPanel#累计成就点数": "Điểm thành tựu: ",
    "AccomplishmentPanel#每点成就=1点血量": "1 thành tựu=1 điểm SL",
    "AccomplishmentPanel#成就系统已加成血量": "SL được cộng thêm:",
    "AccomplishmentPanel#每点成就=1个礼金": "1 thành tựu=1 tpoint khóa",
    "AccomplishmentPanel#成就系统已奖励礼金": "Tpoint khóa được thưởng",
    "AccomplishmentPanel#成就激活自动获得": "[Tự động nhận]",
    "AccomplishmentListRender#成就目标": "Mục tiêu",
    "AccomplishmentListRender#成就点数": "Thành tựu",
    "AccomplishmentListRender#奖励称号": "Danh hiệu",
    "AccomplishmentListRender#特殊奖励": "Thưởng",
    "AchieveAccomplishmentPanel#成就目标": "Mục tiêu: ",
    "AchieveAccomplishmentPanel#成就点数": "Điểm: ",
    "AchieveAccomplishmentPanel#奖励称号": "Danh hiệu: ",
    "AchieveAccomplishmentPanel#特殊奖励": "Phần thưởng: ",
    "AccomplishmentContrastPanel#比较对象": "So sánh với:",
    "AccomplishmentContrastPanel#更换": "Chọn",
    "AccomplishmentContrastPanel#成就点数": "Điểm t.tựu",
    "AccomplishmentContrastPanel#称号个数": "Danh hiệu",
    "AccomplishmentContrastSearchPlayerPanel#查询玩家": "Xem tin",
    "AccomplishmentContrastSearchPlayerPanel#玩家名": "Tên",
    "AccomplishmentContrastSearchPlayerPanel#查找结果": "Kết quả",
    "AccomplishmentContrastSearchPlayerPanel#名字": "Tên",
    "AccomplishmentContrastSearchPlayerPanel#等级": "Cấp",
    "AccomplishmentContrastSearchPlayerPanel#门派": "Phái",
    "AccomplishmentContrastSearchPlayerPanel#本处支持模糊玩家名搜索": "Hỗ trợ tìm tên người chơi",
    "AccomplishmentContrastSearchPlayerPanel#查看资料": "Thông tin",
    "AccomplishmentContrastSearchPlayerPanel#开始成就比较": "So Sánh",
    "AccomplishmentContrastSearchPlayerPanel#取消": "Hủy",
    "AccomplishmentContrastSearchPlayerPanel#请输入名字": "Hãy nhập tên vào",
    "成就点数：": "Điểm thành tựu: ",
    "加成血量：": "Sinh lực: ",
    "奖励礼金：": "Tpoint khoá",
    "成就状态：": "Trạng thái: ",
    "【已达成】": "(đã đạt)",
    确定: "Đồng ý",
  });
function a(R, a0 = "", a1 = "") {
  let a2 = document.createElement(R);
  return (a0 && (a2.className = a0), a1 !== "" && (a2.textContent = a1), a2);
}
function w(R, a0, a1) {
  let a2 = a("button", R, a0);
  return (
    (a2.type = "button"),
    a2.addEventListener("click", () => {
      (a2.blur(), a2.disabled || a1());
    }),
    a2
  );
}
function C(R, a0, a1) {
  let a2 = w("ach-btn2 " + R, a0, a1);
  return (n(a2, "second"), a2);
}
function U(R, a0, a1) {
  let a2 = w("ach-btn-small " + R, a0, a1);
  return (n(a2, "small"), a2);
}
function X(R, a0) {
  R.classList.toggle("hidden", a0);
}
var P = class {
    constructor(R, a0, a1, a2 = "panel") {
      ((this.open = !1), (this.onToggle = null));
      let a3 = a2 === "second" || a2 === "second-btn";
      ((this.win = a("div", "ach-win " + (a3 ? "ach-win2 " : "") + a0 + " hidden")),
        (this.head = a("div", "ach-head")),
        this.head.append(a("span", "ach-head-text", a1)));
      let a4 = w("ach-close", "Đóng", () => this.setOpen(!1));
      (this.head.append(a4),
        (this.body = a("div", "ach-body")),
        l(this.head, a3 ? "title2" : "title").then((a5) =>
          this.head.classList.toggle("ach-plain", !a5),
        ),
        l(this.body, a2 === "second-btn" ? "body2btn" : a3 ? "body2" : "body").then((a5) =>
          this.body.classList.toggle("ach-plain", !a5),
        ),
        n(a4, "close", !0),
        this.enableDrag(),
        this.win.append(this.head, this.body),
        R.append(this.win));
    }
    ["enableDrag"]() {
      let R = null,
        a0 = this.head;
      (a0.addEventListener("pointerdown", (a2) => {
        a2.button !== 0 ||
          (a2.target && a2.target.tagName === "BUTTON") ||
          ((R = { x: a2.clientX - this.win.offsetLeft, y: a2.clientY - this.win.offsetTop }),
          a0.setPointerCapture(a2.pointerId));
      }),
        a0.addEventListener("pointermove", (a2) => {
          R &&
            ((this.win.style.left = Math.max(0, a2.clientX - R.x) + "px"),
            (this.win.style.top = Math.max(0, a2.clientY - R.y) + "px"),
            (this.win.style.transform = B(A(this.win))));
        }));
      let a1 = () => {
        R = null;
      };
      (a0.addEventListener("pointerup", a1), a0.addEventListener("pointercancel", a1));
    }
    ["setOpen"](R) {
      if (this.open === R) {
        R && E(this.win);
        return;
      }
      ((this.open = R), X(this.win, !R), this.onToggle && this.onToggle(R));
    }
    ["toggle"]() {
      if (this.open && M(this.win)) {
        E(this.win);
        return;
      }
      this.setOpen(!this.open);
    }
  },
  S = Object.freeze({
    title: o["个人称号"],
    tabNormal: o["普通称号"],
    tabEvent: o["专属称号"],
    hideAll: o["称号隐藏"],
    showAll: o["称号显示"],
    day: o["天"],
    checkTip: o["勾选显示称号"],
    note: o["专属称号玩家只能选择显示一个。普通称号类型和专属称号类型玩家可同时显示。"],
    noEvent: "Không có danh hiệu dành riêng!",
  }),
  Qt = { centerX: 325, middleY: 200 },
  qt = [
    ["atk", "Tấn công"],
    ["def", "Phòng thủ"],
    ["crit", "Bạo kích"],
    ["eva", "Né tránh"],
    ["moveSpeed", "Tốc độ chạy"],
    ["atkSpeed", "Tốc độ đánh"],
  ];
function te(R) {
  let a0 = [];
  for (let [a1, a2] of qt) R[a1] > 0 && a0.push(a2 + "\x20+" + R[a1]);
  return a0;
}
var j = class extends P {
    constructor(R, a0, a1) {
      (super(R, "ach-titles", S.title),
        (this.store = a0),
        (this.env = a1),
        (this.picked = 0),
        this.build(),
        (this.onToggle = (a2) => {
          a2 &&
            (this.store.askCatalog(), this.store.askTitles(!0), this.render(), this.updateFigure());
        }));
    }
    ["build"]() {
      let R = this.body,
        a0 = a("div", "ach-tabs");
      ((this.tabNormal = w("ach-tab is-down", S.tabNormal, () => {
        (this.store.askTitles(!0), this.updateFigure());
      })),
        (this.tabEvent = w("ach-tab", S.tabEvent, () => {
          (this.env.notice(S.noEvent), this.updateFigure());
        })),
        n(this.tabNormal, "tab"),
        n(this.tabEvent, "tab"),
        a0.append(this.tabNormal, this.tabEvent),
        R.append(a0, a("div", "ach-titles-bg")),
        (this.list = a("div", "ach-title-list")),
        R.append(this.list),
        (this.preview = a("img", "ach-title-preview hidden")),
        (this.preview.alt = ""),
        (this.preview.draggable = !1),
        (this.previewText = a("div", "ach-title-preview-text hidden")),
        (this.preview.dataset.optional = ""),
        (this.previewBad = new Set()),
        this.preview.addEventListener("error", () => {
          (this.previewBad.add(this.preview.getAttribute("src")), this.renderPreview());
        }),
        (this.bonus = a("div", "ach-title-bonus")),
        (this.figure = new p({ ...Qt, className: "ach-title-figure" })),
        R.append(this.preview, this.previewText, this.figure.node, this.bonus),
        (this.allBtn = w("ach-title-all", S.hideAll, () =>
          this.store.toggleAllTitles(!this.store.showAll),
        )),
        n(this.allBtn, "titleToggle"),
        R.append(this.allBtn, a("div", "ach-title-note", S.note)));
    }
    ["render"]() {
      if (!this.open) return;
      let R = this.store;
      ((this.allBtn.textContent = R.showAll ? S.hideAll : S.showAll),
        this.list.replaceChildren(),
        R.titles.has(this.picked) ||
          (this.picked = R.titleList.length > 0 ? R.titleList[0].id : 0));
      for (let a0 of R.titleList) this.list.append(this.row(a0));
      this.renderPreview();
    }
    ["row"](R) {
      let a0 = this.store.owned.get(R.id),
        a1 = !!a0 && a0.owned,
        a2 = a("div", "ach-title-row" + (R.id === this.picked ? " is-picked" : ""));
      a2.dataset.id = String(R.id);
      let a3 = w("ach-title-face", "", () => {
        ((this.picked = R.id), this.render());
      });
      n(a3, "titleRow");
      let a4 = a("span", "ach-title-name", R.name);
      if (
        (a1 && a0.days > 0 && a4.append(a("span", "ach-title-days", "(" + a0.days + S.day + ")")),
        a2.append(a3, a4),
        a1)
      ) {
        let a5 = w("ach-check" + (a0.show ? " is-on" : ""), "", () =>
          this.store.toggleTitle(R.id, !a0.show),
        );
        (t(a5, S.checkTip), a2.append(a5, a("div", "ach-title-owned")));
      }
      return a2;
    }
    ["updateFigure"]() {
      let R = this.open && this.env.self ? this.env.self() : null;
      R && R.body && this.figure.set(R.body, R.look || [], !0, R.cike || 0);
    }
    ["renderPreview"]() {
      let R = this.store.titles.get(this.picked),
        a0 = R ? e(R.id) : "",
        a1 = this.previewBad.has(a0);
      if (
        (X(this.preview, !R || a1),
        X(this.previewText, !R || !a1),
        this.bonus.replaceChildren(),
        !!R)
      ) {
        ((this.preview.alt = R.name),
          (this.previewText.textContent = R.name),
          !a1 && this.preview.getAttribute("src") !== a0 && (this.preview.src = a0));
        for (let a2 of te(R)) this.bonus.append(a("div", "ach-title-bonus-line", a2));
        R.valid > 0 &&
          this.bonus.append(
            a(
              "div",
              "ach-title-bonus-line",
              "Hạn dùng: " + Math.round(R.valid / 1440) + "\x20" + S.day,
            ),
          );
      }
    }
  },
  m = Object.freeze({
    title: o["成就与称号"],
    current: o["AccomplishmentPanel#当前称号"],
    owned: o["AccomplishmentPanel#已获称号"],
    use: o["启用"],
    hide: o["隐藏"],
    compare: o["成就比比看"],
    personal: o["个人称号"],
    titleCount: o["AccomplishmentPanel#获得称号个数"],
    pointTotal: o["AccomplishmentPanel#累计成就点数"],
    hpRule: o["AccomplishmentPanel#每点成就=1点血量"],
    hpGiven: o["AccomplishmentPanel#成就系统已加成血量"],
    goldRule: o["AccomplishmentPanel#每点成就=1个礼金"],
    goldGiven: o["AccomplishmentPanel#成就系统已奖励礼金"],
    auto: o["AccomplishmentPanel#成就激活自动获得"],
    perPage: o["每页"],
    show: o["显示"],
    all: o["所有"],
    reached: o["已达成"],
    notReached: o["未达成"],
    refresh: o["刷新"],
    prev: o["上一页"],
    next: o["下一页"],
    goal: o["AccomplishmentListRender#成就目标"],
    point: o["AccomplishmentListRender#成就点数"],
    reward: o["AccomplishmentListRender#奖励称号"],
    special: o["AccomplishmentListRender#特殊奖励"],
    claim: o["领取"],
  }),
  ee = Object.freeze([
    o["天道酬勤"],
    o["江湖历练"],
    o["强者之路"],
    o["神兵神骑"],
    o["浴血沙场"],
    "Tỷ Võ      ",
  ]),
  Ot = [3, 6, 9, 12],
  Nt = [o["3项"], o["6项"], o["9项"], o["12项"]],
  Ht = 1,
  zt = 2,
  _t = 3,
  ie = [
    { id: Ht, label: m.all },
    { id: zt, label: m.reached },
    { id: _t, label: m.notReached },
  ];
function et(R) {
  let a0 = R.goodName ? "[Thưởng: " + R.goodName + "]" : "";
  return (R.point > 0 && (a0 += "Tpoint khóa: " + R.point + "; Sinh lực: " + R.point), a0);
}
function _(R) {
  let a0 = a("div", "ach-bar " + R),
    a1 = a("div", "ach-bar-fill"),
    a2 = a("span", "ach-bar-text", "0/0");
  return (
    a0.append(a1, a2),
    {
      root: a0,
      set(a3, a4) {
        let a5 = a4 > 0 ? Math.max(0, Math.min(1, a3 / a4)) : 1;
        ((a1.style.width = Math.round(a5 * 100) + "%"),
          (a2.textContent = Math.round(a3) + "/" + Math.round(a4)));
      },
    }
  );
}
var K = class {
    constructor(R, a0) {
      ((this.onPick = a0), (this.root = a("div", "ach-drop hidden " + R)), l(this.root, "menu"));
    }
    ["setItems"](R) {
      this.root.replaceChildren();
      for (let a0 of R)
        this.root.append(
          w("ach-drop-item", a0.label, () => {
            (this.close(), this.onPick(a0));
          }),
        );
    }
    ["toggle"]() {
      this.root.classList.toggle("hidden");
    }
    ["close"]() {
      this.root.classList.add("hidden");
    }
  },
  Y = class extends P {
    constructor(R, a0, a1) {
      (super(R, "ach-achieve", m.title),
        (this.store = a0),
        (this.env = a1),
        (this.kind = 0),
        (this.page = 1),
        (this.pages = 1),
        (this.pageSize = Ot[0]),
        (this.filter = Ht),
        (this.picked = 0),
        (this.onList = null),
        this.build(),
        (this.onToggle = (a2) => {
          a2
            ? ((this.kind = 0),
              (this.page = 1),
              (this.picked = 0),
              this.store.askCatalog(),
              this.store.askInfo(!0),
              this.render())
            : this.closeDrops();
        }));
    }
    ["build"]() {
      let R = this.body;
      (R.append(a("div", "ach-bg")), R.append(a("span", "ach-lb ach-cur-label", m.current)));
      let a0 = a("div", "ach-input ach-cur-box");
      (l(a0, "input"),
        (this.curText = a("span", "ach-input-text")),
        a0.append(this.curText),
        R.append(a0, a("span", "ach-lb ach-own-label", m.owned)));
      let a1 = a("div", "ach-input ach-own-box");
      (l(a1, "input"),
        (this.ownText = a("span", "ach-input-text")),
        a1.append(this.ownText),
        (this.ownDrop = new K("ach-drop-titles", (a5) => {
          ((this.picked = a5.value),
            (this.ownText.textContent = a5.label),
            (this.useBtn.disabled = !1));
        })));
      let a2 = w("ach-drop-btn ach-own-btn", "v", () => this.toggleDrop(this.ownDrop));
      (n(a2, "drop", !0),
        (this.useBtn = C("ach-use", m.use, () => {
          this.picked > 0 && this.store.useTitle(this.picked);
        })),
        (this.useBtn.disabled = !0),
        (this.hideBtn = C("ach-hide", m.hide, () => this.store.useTitle(0))),
        R.append(a1, a2, this.useBtn, this.hideBtn),
        R.append(C("ach-compare", m.compare, () => this.env.openCompare())),
        (this.kindBtns = tt.map((a5, a6) => {
          let a7 = C("ach-kind ach-kind" + a6, ee[a6] || a5.name, () => this.setKind(a5.id));
          return (R.append(a7), a7);
        })),
        R.append(a("span", "ach-lb ach-orange ach-count-label", m.titleCount)),
        (this.countDigits = this.digits("ach-count-digits")),
        R.append(
          this.countDigits.root,
          a("span", "ach-lb ach-orange ach-point-label", m.pointTotal),
        ),
        (this.pointDigits = this.digits("ach-point-digits")),
        R.append(this.pointDigits.root),
        R.append(
          a("span", "ach-lb ach-red ach-hp-rule", m.hpRule),
          a("span", "ach-lb ach-red ach-hp-given", m.hpGiven),
        ),
        R.append(a("div", "ach-bar-bg ach-hp-bg")),
        (this.hpBar = _("ach-green ach-hp-bar")),
        R.append(this.hpBar.root),
        R.append(
          a("span", "ach-lb ach-red ach-gold-rule", m.goldRule),
          a("span", "ach-lb ach-red ach-gold-given", m.goldGiven),
        ),
        R.append(a("div", "ach-bar-bg ach-gold-bg")),
        (this.goldBar = _("ach-green ach-gold-bar")),
        R.append(this.goldBar.root, a("span", "ach-lb ach-blue50 ach-auto", m.auto)),
        (this.list = a("div", "ach-list")),
        R.append(this.list),
        R.append(a("span", "ach-lb ach-size-label", m.perPage)),
        (this.sizeText = a("span", "ach-pick ach-size-text", Nt[0])),
        (this.sizeDrop = new K("ach-drop-size", (a5) => {
          ((this.pageSize = a5.value), (this.sizeText.textContent = a5.label), this.renderList());
        })),
        this.sizeDrop.setItems(Ot.map((a5, a6) => ({ label: Nt[a6], value: a5 }))));
      let a3 = w("ach-drop-btn ach-size-btn", "v", () => this.toggleDrop(this.sizeDrop));
      (n(a3, "drop", !0),
        R.append(this.sizeText, a3, a("span", "ach-lb ach-filter-label", m.show)),
        (this.filterText = a("span", "ach-pick ach-filter-text", m.all)),
        (this.filterDrop = new K("ach-drop-filter", (a5) => {
          ((this.filter = a5.value), (this.filterText.textContent = a5.label), this.renderList());
        })),
        this.filterDrop.setItems(ie.map((a5) => ({ label: a5.label, value: a5.id }))));
      let a4 = w("ach-drop-btn ach-filter-btn", "v", () => this.toggleDrop(this.filterDrop));
      (n(a4, "drop", !0),
        R.append(this.filterText, a4),
        R.append(
          C("ach-refresh", m.refresh, () => {
            (this.store.askInfo(!0), this.renderList(), this.env.refresh && this.env.refresh());
          }),
        ),
        (this.prevBtn = C("ach-prev", m.prev, () => this.setPage(this.page - 1))),
        (this.pageText = a("span", "ach-pick ach-page-text", "1/1")),
        (this.nextBtn = C("ach-next", m.next, () => this.setPage(this.page + 1))),
        R.append(this.prevBtn, this.pageText, this.nextBtn),
        R.append(this.ownDrop.root, this.sizeDrop.root, this.filterDrop.root));
    }
    ["digits"](R) {
      let a0 = a("div", "ach-digits " + R),
        a1 = [];
      for (let a3 = 0; a3 < 5; a3++) {
        let a4 = a("img", "ach-digit");
        ((a4.alt = ""), (a4.draggable = !1), a1.push(a4), a0.append(a4));
      }
      let a2 = -1;
      return {
        root: a0,
        set(a5) {
          let a6 = Math.max(0, Math.min(99999, Math.floor(a5)));
          if (a6 === a2) return;
          a2 = a6;
          let a7 = String(a6).padStart(5, "0");
          for (let a8 = 0; a8 < 5; a8++)
            ((a1[a8].src = k(a7.charCodeAt(a8) - 48)), (a1[a8].alt = a7[a8]));
        },
      };
    }
    ["toggleDrop"](R) {
      for (let a0 of [this.ownDrop, this.sizeDrop, this.filterDrop]) a0 !== R && a0.close();
      R.toggle();
    }
    ["closeDrops"]() {
      (this.ownDrop.close(), this.sizeDrop.close(), this.filterDrop.close());
    }
    ["setKind"](R) {
      ((this.kind = R),
        (this.page = 1),
        this.closeDrops(),
        this.store.askInfo(!0),
        this.renderList());
    }
    ["setPage"](R) {
      ((this.page = R), this.renderList());
    }
    ["render"]() {
      this.open && (this.renderHeader(), this.renderList());
    }
    ["renderHeader"]() {
      let R = this.store,
        a0 = R.achieves.get(R.title);
      ((this.curText.textContent = R.curTitleText()), (this.hideBtn.disabled = !a0));
      let a1 = R.ownedAchieveTitles();
      (this.ownDrop.setItems(a1.map((a2) => ({ label: a2.title, value: a2.id }))),
        a1.some((a2) => a2.id === this.picked) ||
          ((this.picked = 0), (this.ownText.textContent = ""), (this.useBtn.disabled = !0)),
        this.countDigits.set(a1.length),
        this.pointDigits.set(R.points),
        this.hpBar.set(R.points, R.maxPoints),
        this.goldBar.set(R.points, R.maxPoints));
    }
    ["rows"]() {
      let R = this.store,
        a0 = R.byKind[this.kind] || [];
      return this.filter === zt
        ? a0.filter((a1) => R.done.has(a1.id))
        : this.filter === _t
          ? a0.filter((a1) => !R.done.has(a1.id))
          : a0;
    }
    ["renderList"]() {
      if (!this.open) return;
      for (let a0 = 0; a0 < this.kindBtns.length; a0++)
        this.kindBtns[a0].classList.toggle("is-down", tt[a0].id === this.kind);
      let R = this.rows();
      ((this.pages = Math.max(1, Math.ceil(R.length / this.pageSize))),
        (this.page = Math.max(1, Math.min(this.page, this.pages))),
        (this.pageText.textContent = this.page + "/" + this.pages),
        (this.prevBtn.disabled = this.page <= 1),
        (this.nextBtn.disabled = this.page >= this.pages),
        this.list.replaceChildren(),
        (this.list.scrollTop = 0));
      for (let a1 of this.pageRows(R)) this.list.append(this.item(a1));
      this.onList && this.onList();
    }
    ["pageRows"](R = this.rows()) {
      let a0 = Math.max(1, Math.ceil(R.length / this.pageSize)),
        a1 = (Math.max(1, Math.min(this.page, a0)) - 1) * this.pageSize;
      return R.slice(a1, a1 + this.pageSize);
    }
    ["item"](R) {
      let a0 = this.store,
        a1 = a0.done.has(R.id),
        a2 = a("div", "ach-item" + (a1 ? " is-done" : ""));
      ((a2.dataset.id = String(R.id)),
        l(a2, "box"),
        a2.append(
          a("div", "ach-item-bar"),
          a("div", "ach-bar-bg ach-item-bar-bg"),
          a("span", "ach-item-name", R.name),
        ));
      let a3 = _((a1 ? "ach-green" : "ach-red") + " ach-item-progress");
      a3.set(a0.progressOf(R), R.count);
      let a4 = a("img", "ach-item-ico");
      return (
        (a4.alt = ""),
        (a4.draggable = !1),
        (a4.src = i(R.ico)),
        a2.append(a3.root, a("div", "ach-item-slot"), a4),
        a2.append(
          a("span", "ach-item-lb ach-item-goal-lb", m.goal),
          a("span", "ach-item-val ach-item-goal", R.desc),
        ),
        a2.append(
          a("span", "ach-item-lb ach-item-point-lb", m.point),
          a("span", "ach-item-val ach-item-point", String(R.point)),
        ),
        a2.append(
          a("span", "ach-item-lb ach-item-title-lb", m.reward),
          a("span", "ach-item-val ach-item-title", R.title),
        ),
        a2.append(
          a("span", "ach-item-lb ach-item-reward-lb", m.special),
          a("span", "ach-item-val ach-item-reward", et(R)),
        ),
        a1 &&
          (a2.append(a("div", "ach-item-stamp")),
          a0.done.get(R.id) && a2.append(U("ach-item-claim", m.claim, () => a0.claim(R.id)))),
        a2
      );
    }
  },
  W = "AccomplishmentContrastPanel#",
  L = "AccomplishmentContrastSearchPlayerPanel#",
  f = Object.freeze({
    title: o["成就与称号"],
    target: o[W + "比较对象"],
    change: o[W + "更换"],
    points: o[W + "成就点数"],
    titles: o[W + "称号个数"],
    rowPoint: o["成就点数："],
    rowHp: o["加成血量："],
    rowGold: o["奖励礼金："],
    rowState: o["成就状态："],
    rowDone: o["【已达成】"],
    search: o[L + "查询玩家"],
    name: o[L + "玩家名"],
    result: o[L + "查找结果"],
    colName: o[L + "名字"],
    colLevel: o[L + "等级"],
    colParty: o[L + "门派"],
    fuzzy: o[L + "本处支持模糊玩家名搜索"],
    look: o[L + "查看资料"],
    start: o[L + "开始成就比较"],
    cancel: o[L + "取消"],
    askName: o[L + "请输入名字"],
    ok: o["确定"],
  }),
  se = 12,
  ne = Object.freeze(["Thiếu Lâm", "Toàn Chân", "Cổ Mộ", "Đào Hoa", "Bạch Đà", "Minh Giáo"]);
function ae(R, a0) {
  let a1 = a0.done.has(R.id),
    a2 = a1 ? R.count : Math.min(a0.prog.get(R.id) || 0, R.count);
  return { def: R, done: a1, now: a2, max: R.count };
}
function oe(R, a0) {
  let a1 = 0;
  for (let a2 of a0) {
    let a3 = R.get(a2);
    a3 && a3.title && a1++;
  }
  return a1;
}
var V = class extends P {
    constructor(R, a0, a1) {
      (super(R, "ach-cmp", f.title), (this.store = a0), (this.env = a1), (this.target = null));
      let a2 = this.body;
      (a2.append(a("div", "ach-cmp-bg"), a("span", "ach-lb ach-cmp-target-lb", f.target)),
        (this.nameText = a("span", "ach-lb ach-cmp-name")),
        a2.append(
          this.nameText,
          C("ach-cmp-change", f.change, () => a1.openSearch()),
        ),
        (this.list = a("div", "ach-cmp-list")),
        a2.append(this.list),
        (this.pointText = a("span", "ach-lb ach-cmp-point", "0")),
        (this.titleText = a("span", "ach-lb ach-cmp-titles", "0")),
        a2.append(a("span", "ach-lb ach-orange ach-cmp-point-lb", f.points), this.pointText),
        a2.append(a("span", "ach-lb ach-orange ach-cmp-titles-lb", f.titles), this.titleText),
        (this.onToggle = (a3) => {
          a3 ? (this.follow(), this.render()) : (this.target = null);
        }));
    }
    ["follow"]() {
      let R = this.env.anchor(),
        a0 = typeof document < "u" ? document.documentElement : null;
      if (!R || !R.parentElement || (a0 && a0.classList.contains("vl-mw"))) return;
      let a1 = R.parentElement.clientWidth || 0,
        a2 = R.offsetLeft + R.offsetWidth + this.win.offsetWidth - a1;
      (a1 > 0 && a2 > 0 && (R.style.left = Math.max(0, R.offsetLeft - a2) + "px"),
        (this.win.style.transform = "none"),
        (this.win.style.margin = "0"),
        (this.win.style.left = R.offsetLeft + R.offsetWidth + "px"),
        (this.win.style.top = R.offsetTop + "px"));
    }
    ["setTarget"](R) {
      ((this.target = R), this.setOpen(!0), this.render());
    }
    ["render"]() {
      if (!this.open) return;
      let R = this.target;
      if (
        ((this.nameText.textContent = R ? R.name : ""),
        (this.pointText.textContent = String(R ? R.points : 0)),
        (this.titleText.textContent = String(R ? oe(this.store.achieves, R.done) : 0)),
        this.list.replaceChildren(),
        (this.list.scrollTop = 0),
        !!R)
      ) {
        for (let a0 of this.env.pageRows()) this.list.append(this.item(ae(a0, R)));
      }
    }
    ["item"](R) {
      let { def: a0, done: a1 } = R,
        a2 = a("div", "ach-cmp-item" + (a1 ? " is-done" : ""));
      ((a2.dataset.id = String(a0.id)),
        a2.append(
          a("div", "ach-cmp-item-bar"),
          a("span", "ach-cmp-item-name", a0.name),
          a("div", "ach-item-slot"),
        ));
      let a3 = a("img", "ach-item-ico");
      ((a3.alt = ""), (a3.draggable = !1), (a3.src = i(a0.ico)), a2.append(a3));
      let a4 = [f.rowPoint, f.rowHp, f.rowGold],
        a5 = [String(a0.point), String(a0.point), String(a0.point)];
      a1 && (a4.push(f.rowState), a5.push(f.rowDone));
      let a6 = a("div", "ach-cmp-item-lb"),
        a7 = a("div", "ach-cmp-item-val");
      for (let a8 = 0; a8 < a4.length; a8++)
        (a6.append(a("div", "ach-cmp-line", a4[a8])), a7.append(a("div", "ach-cmp-line", a5[a8])));
      if ((a2.append(a6, a7), !a1)) {
        a2.append(a("div", "ach-bar-bg ach-cmp-item-bar-bg"));
        let a9 = a("div", "ach-bar ach-red ach-cmp-item-progress"),
          aa = a("div", "ach-bar-fill");
        ((aa.style.width =
          (R.max > 0 ? Math.round(Math.max(0, Math.min(1, R.now / R.max)) * 100) : 100) + "%"),
          a9.append(aa, a("span", "ach-bar-text", Math.round(R.now) + "/" + Math.round(R.max))),
          a2.append(a9));
      }
      return a2;
    }
  },
  Z = class extends P {
    constructor(R, a0, a1) {
      (super(R, "ach-search", f.search, "second-btn"),
        (this.store = a0),
        (this.env = a1),
        (this.page = 1),
        (this.name = ""),
        (this.rows = []),
        (this.selected = -1));
      let a2 = this.body;
      a2.append(a("div", "ach-search-bg"), a("span", "ach-lb ach-search-name-lb", f.name));
      let a3 = a("div", "ach-input ach-search-box");
      (l(a3, "input"),
        (this.input = a("input", "ach-search-input")),
        (this.input.type = "text"),
        (this.input.maxLength = se),
        (this.input.autocomplete = "off"),
        this.input.addEventListener("keydown", (a7) => {
          (a7.stopPropagation(), a7.key === "Enter" && this.search());
        }),
        a3.append(this.input));
      let a4 = w("ach-search-find", "Tìm", () => this.search());
      (n(a4, "search", !0),
        a2.append(a3, a4, a("span", "ach-lb ach-search-result-lb", f.result)),
        a2.append(
          a("span", "ach-lb ach-search-col-name", f.colName),
          a("span", "ach-lb ach-search-col-level", f.colLevel),
        ),
        a2.append(a("span", "ach-lb ach-search-col-party", f.colParty)),
        (this.list = a("div", "ach-search-list")),
        a2.append(this.list, a("span", "ach-lb ach-orange ach-search-fuzzy", f.fuzzy)));
      let a5 = w("ach-search-prev", "<", () => this.turn(-1));
      (n(a5, "prev", !0), (this.count = a("span", "ach-lb ach-search-count", "1/1")));
      let a6 = w("ach-search-next", ">", () => this.turn(1));
      (n(a6, "next", !0),
        a2.append(a5, this.count, a6),
        (this.lookBtn = C("ach-search-look", f.look, () => {
          let a7 = this.rows[this.selected];
          a7 && a1.look(a7.id);
        })),
        (this.startBtn = C("ach-search-start", f.start, () => {
          let a7 = this.rows[this.selected];
          a7 && a1.compare(a7.id);
        })),
        a2.append(
          this.lookBtn,
          this.startBtn,
          C("ach-search-cancel", f.cancel, () => this.setOpen(!1)),
        ),
        this.setList(0, []),
        (this.onToggle = (a7) => {
          a7 || (this.setList(0, []), (this.input.value = ""), (this.name = ""), (this.page = 1));
        }));
    }
    ["search"]() {
      let R = this.input.value.trim();
      if (R === "") {
        this.env.alert(f.askName);
        return;
      }
      ((this.name = R), (this.page = 1), this.store.search(this.page, this.name));
    }
    ["turn"](R) {
      (R < 0 && this.page <= 1 ? (this.page = 1) : (this.page += R),
        this.store.search(this.page, this.name));
    }
    ["onResult"](R) {
      if (this.open && ((this.page = R.page), !(R.page === 1 && R.rows.length === 0))) {
        if (R.rows.length === 0) {
          this.page = Math.max(1, R.page - 1);
          return;
        }
        this.setList(this.page, R.rows);
      }
    }
    ["setList"](R, a0) {
      ((this.rows = a0),
        this.list.replaceChildren(),
        a0.forEach((a1, a2) => {
          let a3 = w("ach-search-row", "", () => this.select(a2));
          (a3.append(
            a("span", "ach-search-cell ach-search-cell-name", a1.name),
            a("span", "ach-search-cell ach-search-cell-level", String(a1.level)),
          ),
            a3.append(a("span", "ach-search-cell ach-search-cell-party", ne[a1.party - 1] || "")),
            this.list.append(a3));
        }),
        (this.lookBtn.disabled = this.startBtn.disabled = a0.length === 0),
        this.select(a0.length > 0 ? 0 : -1),
        (this.count.textContent = String(R)));
    }
    ["select"](R) {
      this.selected = R;
      for (let a0 = 0; a0 < this.list.children.length; a0++)
        this.list.children[a0].classList.toggle("is-selected", a0 === R);
    }
  },
  st = Object.freeze({ size: 12, color: "#3df0f7", stroke: "#300b00", bold: !1 }),
  nt = 6,
  he = 3,
  Kt = 2,
  le = 0,
  $t = 1,
  at = 2;
function Gt(R, a0) {
  let { scene: a1, labels: a2, renderer: a3 } = R,
    a4 = a0.heads,
    a5 = new Map(),
    a6 = 0;
  function a7(a8) {
    let a9 = a5.get(a8);
    if (a9 === void 0) {
      ((a9 = { state: le, tex: null, w: 0, h: 0 }), a5.set(a8, a9));
      let aa = new Image(),
        ab = a9;
      ((aa.onload = () => {
        try {
          ((ab.tex = a3.createTexture(aa, { premultiplied: !1 })),
            (ab.w = ab.tex.width),
            (ab.h = ab.tex.height),
            (ab.state = $t));
        } catch {
          ab.state = at;
        }
      }),
        (aa.onerror = () => {
          ab.state = at;
        }),
        (aa.src = a8 === "chu" ? h() : e(a8)));
    }
    return a9;
  }
  return (
    a3 && a3.onRestored && a3.onRestored(() => a5.clear()),
    a1.hooks.drawOver.push(function (a8) {
      if (a4.size === 0) return;
      a6 === 0 && (a6 = a2.get("Ag", st).h || 23);
      let a9 = a1.visible,
        aa = a1.guildTags,
        ab = a1.hideMask;
      for (let ac = 0; ac < a9.length; ac++) {
        let ad = a9[ac];
        if (ad.kind !== u || ad.dead || ad.alpha < 1 || ad.cike || (ab && (ab(ad) & 2) !== 0))
          continue;
        let af = a4.get(ad.id);
        if (af === void 0) continue;
        let ag = Math.round(ad.px),
          ah = ad.nameTop,
          ai = ad.headTop;
        aa !== void 0 && aa.has(ad.id) && (ah -= a6 - nt);
        let aj = af.text === g;
        if (af.text !== "" && !aj) {
          let am = a2.get(af.text, st);
          am &&
            am.w &&
            ((ah -= am.h - nt),
            a8.draw(
              am.tex,
              am.sx,
              am.sy,
              am.w,
              am.h,
              ag - (am.w >> 1),
              ah,
              am.w,
              am.h,
              1,
              !1,
              0,
              16777215,
            ),
            (ai = ah));
        }
        let ak = ah + he - Kt,
          al = aj ? [...af.titles, "chu"] : af.titles;
        for (let an = al.length - 1; an >= 0; an--) {
          let ao = a7(al[an]);
          if (ao.state === $t)
            ((ak -= ao.h),
              a8.draw(
                ao.tex,
                0,
                0,
                ao.w,
                ao.h,
                ag - (ao.w >> 1),
                ak,
                ao.w,
                ao.h,
                1,
                !1,
                0,
                16777215,
              ),
              (ai = Math.min(ai, ak)),
              (ak -= Kt));
          else {
            if (ao.state === at) {
              let ap = al[an] === "chu" ? af.text : (a0.titles.get(al[an]) || {}).name,
                aq = ap ? a2.get(ap, st) : null;
              aq &&
                aq.w &&
                ((ak -= aq.h - nt),
                a8.draw(
                  aq.tex,
                  aq.sx,
                  aq.sy,
                  aq.w,
                  aq.h,
                  ag - (aq.w >> 1),
                  ak,
                  aq.w,
                  aq.h,
                  1,
                  !1,
                  0,
                  16777215,
                ),
                (ai = Math.min(ai, ak)));
            }
          }
        }
        ad.headTop = Math.min(ad.headTop, ai);
      }
    }),
    { images: a5 }
  );
}
var z = Object.freeze({
  title: o["达成新成就"],
  goal: o["AchieveAccomplishmentPanel#成就目标"],
  point: o["AchieveAccomplishmentPanel#成就点数"],
  reward: o["AchieveAccomplishmentPanel#奖励称号"],
  special: o["AchieveAccomplishmentPanel#特殊奖励"],
  use: o["启用称号"],
});
function ot(R) {
  return (
    "Bạn đạt đến " +
    R.name +
    " nhận điểm thành tựu: " +
    R.point +
    ", danh hiệu: " +
    R.title +
    ", tpoint khóa: " +
    R.point +
    ", sinh lực: " +
    R.point +
    "\x20"
  );
}
var J = class extends P {
    constructor(R, a0) {
      (super(R, "ach-toast", z.title, "second"), (this.id = 0));
      let a1 = this.body,
        a2 = a("div", "ach-toast-box");
      (l(a2, "box"),
        a1.append(
          a2,
          a("div", "ach-item-bar ach-toast-bar"),
          a("div", "ach-bar-bg ach-toast-bar-bg"),
        ),
        (this.name = a("span", "ach-item-name ach-toast-name")),
        (this.bar = _("ach-green ach-toast-progress")),
        (this.ico = a("img", "ach-item-ico ach-toast-ico")),
        (this.ico.alt = ""),
        (this.ico.draggable = !1),
        a1.append(this.name, this.bar.root, a("div", "ach-item-slot ach-toast-slot"), this.ico),
        (this.goal = a("span", "ach-toast-val ach-toast-goal")),
        (this.point = a("span", "ach-toast-val ach-toast-point")),
        (this.reward = a("span", "ach-toast-val ach-toast-reward")),
        (this.special = a("span", "ach-toast-val ach-toast-special")),
        a1.append(a("span", "ach-toast-lb ach-toast-goal-lb", z.goal), this.goal),
        a1.append(a("span", "ach-toast-lb ach-toast-point-lb", z.point), this.point),
        a1.append(a("span", "ach-toast-lb ach-toast-reward-lb", z.reward), this.reward),
        a1.append(a("span", "ach-toast-lb ach-toast-special-lb", z.special), this.special),
        (this.useBtn = U("ach-toast-use", z.use, () => {
          ((this.useBtn.disabled = !0), a0(this.id), this.setOpen(!1));
        })),
        a1.append(this.useBtn, a("div", "ach-item-stamp ach-toast-stamp")));
    }
    ["show"](R) {
      ((this.id = R.id),
        (this.name.textContent = R.name),
        this.bar.set(R.count, R.count),
        (this.ico.src = i(R.ico)),
        (this.goal.textContent = R.desc),
        (this.point.textContent = String(R.point)),
        (this.reward.textContent = R.title),
        (this.special.textContent = et(R)),
        (this.useBtn.disabled = !1),
        this.setOpen(!0));
    }
  },
  ce = { store: null },
  re = "Thành Tựu";
s({
  name: "achieve",
  init(a0) {
    a0.addStyle("css/achieve.css");
    let { socket: a1, bus: a2 } = a0,
      a3 = (ai, aj = 0) => a2.emit("notice", { type: aj, text: ai }),
      a4 = new F((ai, aj) => a1.send(ai, aj));
    if (
      (a1.on(I.Catalog, (ai) => a4.handleCatalog(ai)),
      a1.on(I.Info, (ai) => a4.handleInfo(ai)),
      a1.on(I.Done, (ai) => a4.handleDone(ai)),
      a1.on(I.Claim, (ai) => a4.handleClaim(ai)),
      a1.on(I.Search, (ai) => a4.handleSearch(ai)),
      a1.on(I.Compare, (ai) => a4.handleCompare(ai)),
      a1.on(I.TitleList, (ai) => a4.handleTitleList(ai)),
      a1.on(I.HeadTitles, (ai) => a4.handleHeadTitles(ai)),
      Gt(a0, a4),
      a2.on("scene:loading", ({ progress: ai }) => {
        ai < 0.1 && a4.heads.clear();
      }),
      x())
    ) {
      pe(a0, a4, a3);
      return;
    }
    let a5 = () => {
        let ai = a0.game ? a0.game.self : null,
          aj = a0.scene ? a0.scene.main : null;
        return ai
          ? {
              body: "mid" + ai.body,
              look: aj && aj.look ? aj.look : [],
              cike: aj ? aj.cikeBody : 0,
            }
          : null;
      },
      a6 = new j(a0.ui, a4, { notice: (ai) => a3(ai, 1), self: a5 });
    (a2.on("entity:look", (ai) => {
      ai && a0.game && a0.game.self && ai.id === a0.game.self.id && a6.updateFigure();
    }),
      a2.on("self:info", () => a6.figure.clear()));
    let a7 = null,
      a8 = new Y(a0.ui, a4, {
        openTitles: () => a6.setOpen(!0),
        openCompare: () => a7.setOpen(!0),
        refresh: () => {
          a7.open && a7.target && a4.compare(a7.target.id);
        },
      }),
      a9 = new Z(a0.ui, a4, {
        alert: (ai) => r(a0.ui, [ai], [{ label: f.ok, run() {} }]),
        look: (ai) => a2.emit("look:open", { id: ai }),
        compare: (ai) => aa(ai),
      });
    ((a7 = new V(a0.ui, a4, {
      pageRows: () => a8.pageRows(),
      anchor: () => a8.win,
      openSearch: () => a9.setOpen(!0),
    })),
      (a8.onList = () => a7.render()));
    function aa(ai) {
      return !(ai > 0) || ai === a4.selfId ? !1 : (a8.setOpen(!0), a4.compare(ai), !0);
    }
    ((a4.onSearch = (ai) => a9.onResult(ai)),
      (a4.onCompare = (ai) => {
        a8.open && a7.setTarget(ai);
      }),
      a2.on("achieve:compare", (ai) => {
        ai && aa(Number(ai.id)) && (ai.handled = !0);
      }));
    let ab = new J(a0.ui, (ai) => a4.useTitle(ai)),
      ac = [];
    function ad(ai) {
      ai.title && (a3(ot(ai)), ab.show(ai));
    }
    ((a4.onCatalog = () => {
      for (let ai of ac.splice(0)) {
        let aj = a4.achieves.get(ai);
        aj && ad(aj);
      }
      (a8.render(), a6.render());
    }),
      (a4.onInfo = () => a8.render()),
      (a4.onDone = (ai) => {
        let aj = a4.achieves.get(ai.id);
        (v.on || (aj ? ad(aj) : (ac.push(ai.id), a4.askCatalog())), a8.render());
      }),
      (a4.onClaim = () => a8.renderList()),
      (a4.onSelfHead = () => {
        a8.open && a8.renderHeader();
      }),
      (a4.onTitles = () => a6.render()));
    let af = a0.ui.querySelector(".tt-head"),
      ag = null;
    if (af) {
      ((ag = document.createElement("button")),
        (ag.type = "button"),
        (ag.className = "ach-track-btn"),
        (ag.textContent = re),
        ag.addEventListener("click", () => {
          (ag.blur(), a8.toggle());
        }),
        af.append(ag));
      let ai = new Image();
      ((ai.onload = () => ag.classList.add("has-art")), (ai.src = O(N.UI, d.trackUp)));
    }
    let ah = a8.onToggle;
    ((a8.onToggle = (aj) => {
      (ah(aj), aj || (a7.setOpen(!1), a9.setOpen(!1)), ag && ag.classList.toggle("is-down", aj));
    }),
      a2.on("achieve:open", () => a8.setOpen(!0)),
      a0.onKey("KeyD", () => a8.toggle()),
      a2.on("title:open", () => a6.setOpen(!0)),
      a0.onKey("Escape", () => {
        a6.open
          ? a6.setOpen(!1)
          : a9.open
            ? a9.setOpen(!1)
            : a7.open
              ? a7.setOpen(!1)
              : a8.open && a8.setOpen(!1);
      }),
      a2.on("self:info", ({ id: aj }) => {
        (a8.setOpen(!1),
          a6.setOpen(!1),
          ab.setOpen(!1),
          (ac.length = 0),
          a4.reset(),
          (a4.selfId = aj));
      }),
      a2.on("net:state", ({ state: aj }) => {
        aj === "closed" && (a8.setOpen(!1), a6.setOpen(!1), ab.setOpen(!1), a4.reset());
      }));
  },
});
function pe(R, a0, a1) {
  let { bus: a2 } = R;
  ce.store = a0;
  let a3 = (a6, a7) => a2.emit("achieve:data", { what: a6, data: a7 }),
    a4 = [],
    a5 = (a6) => {
      a6.title && (a1(ot(a6)), a3("toast", a6));
    };
  ((a0.onCatalog = () => {
    for (let a6 of a4.splice(0)) {
      let a7 = a0.achieves.get(a6);
      a7 && a5(a7);
    }
    a3("catalog");
  }),
    (a0.onInfo = () => a3("info")),
    (a0.onDone = (a6) => {
      let a7 = a0.achieves.get(a6.id);
      (v.on || (a7 ? a5(a7) : (a4.push(a6.id), a0.askCatalog())), a3("info"));
    }),
    (a0.onClaim = () => a3("info")),
    (a0.onSelfHead = () => a3("head")),
    (a0.onTitles = () => a3("titles")),
    (a0.onSearch = (a6) => a3("search", a6)),
    (a0.onCompare = (a6) => a3("compare", a6)),
    R.onKey("KeyD", () => a2.emit("achieve:open")),
    a2.on("self:info", ({ id: a6 }) => {
      ((a4.length = 0), a0.reset(), (a0.selfId = a6), a3("reset"));
    }),
    a2.on("net:state", ({ state: a6 }) => {
      a6 === "closed" && (a0.reset(), a3("reset"));
    }));
}
export { tt as a, o as b, S as c, te as d, m as e, ee as f, f as g, ae as h, oe as i, ce as j };
