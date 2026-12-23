import { a as d } from "./chunk-4ADNWBYN.js";
import { a as e, b as i, c as n, d as o, i as p } from "./chunk-L3BNZUPX.js";
import { a as s } from "./chunk-ZSJPWQZ5.js";
import { f as t } from "./chunk-I2U25YQQ.js";
import { j as u, k as x, q as a0, s as a1 } from "./chunk-PZ2RIQ5K.js";
import { c as a2 } from "./chunk-SQGTAHHV.js";
import { d as a3 } from "./chunk-77CHULEZ.js";
import { k as a4 } from "./chunk-YHLXW6RY.js";
import { G as a5 } from "./chunk-LJXN6APE.js";
import { c as a6, g as a7, j as a8, k as a9, m as aa, n as ab, o as ac } from "./chunk-CHBC6OTK.js";
var g = "res/ui/huodong/",
  h = Object.freeze({
    bossBg: ["res/ui/UIditu/boss/bg.swf", "bg"],
    bossFrame: [a8.UI, "ui.anqi.kuang"],
    listBg: ["res/ui/UIditu/richang/huodongyouhua.swf", "活动优化界面"],
    cardSelected: [g + "selected.swf", "选中状态"],
    cardHot: [g + "huore.swf", "huore"],
    cardClosed: [g + "weikaiqi.swf", "weikaiqi"],
  }),
  _ = 180,
  N = 106,
  q = 69,
  U = 25,
  G = (ad) => "" + g + (nt[ad] ?? ad) + ".swf",
  nt = { 27: 6 },
  K = g + "xinzeng.swf",
  Y = (ad) => g + "jiangli/" + ad + ".swf",
  Rt = (ad) => "res/ui/ynHuodong/" + ad + ".swf",
  j = (ad) => "res/data/avatar/clothes/mid" + ad + ".tse",
  C = (ad) => "mid" + ad + ".stand",
  w = 0,
  z = 115,
  J = 110,
  ot = 72,
  at = 73,
  R = new Map(),
  Q = { fetchRes: a7, frame: s };
function Z(ad) {
  let ae = R.get(ad);
  return (
    ae ||
      ((ae = ct(ad)
        .catch(() => null)
        .then((af) => (af || R.delete(ad), af))),
      R.set(ad, ae)),
    ae
  );
}
async function ct(ad) {
  let ae = j(ad),
    af = a6(ae),
    [ag, ah, ai] = await Promise.all([
      af ? null : aa(ae, C(ad)),
      Q.fetchRes(ae),
      import("./tse-decode-RNBD37CC.js"),
    ]);
  if ((!af && !ag) || !ah || !ah.ok || !ah.data) return null;
  let { statuses: aj } = await ai.decodeTseBuffer(ah.data),
    ak = aj.find((am) => am.name === "stand"),
    al = ak && ak.parts && ak.parts[0];
  if (!al || !(al.w > 0) || !(al.h > 0)) return null;
  if (af) {
    let am = await Q.frame(ak, al);
    return am ? { url: am, sheetW: al.w, sheetH: al.h, sx: 0, sy: 0, w: al.w, h: al.h } : null;
  }
  return {
    url: a9(ae, C(ad), { version: ag.version }),
    sheetW: ag.entry.w,
    sheetH: ag.entry.h,
    sx: al.sx,
    sy: al.sy,
    w: al.w,
    h: al.h,
  };
}
function y(ad, ae) {
  let af = ad.style;
  if (!ae) {
    ((af.backgroundImage = ""), (af.width = "0"), (af.height = "0"));
    return;
  }
  let ag = ae.h !== J ? J / ae.h : 1,
    ah = ae.w > z ? z / ae.w : 1,
    ai = Math.min(ag, ah),
    aj = ae.w * ai,
    ak = ae.h * ai;
  ((af.width = Math.round(aj) + "px"),
    (af.height = Math.round(ak) + "px"),
    (af.left = Math.round(ot - aj / 2) + "px"),
    (af.top = Math.round(at - ak / 2) + "px"),
    (af.backgroundImage = 'url("' + ae.url + "\x22)"),
    (af.backgroundRepeat = "no-repeat"),
    (af.backgroundSize = ae.sheetW * ai + "px " + ae.sheetH * ai + "px"),
    (af.backgroundPosition = -ae.sx * ai + "px " + -ae.sy * ai + "px"));
}
var rt = "   Tên BOSS               Cấp         Bản đồ             Trạng thái           Đánh BOSS",
  lt = rt.trim().split(/ {2,}/),
  tt = { name: [2, 116], level: [120, 44], map: [166, 90], state: [258, 64], killer: [324, 91] },
  dt = 20,
  ht = "Cấp ",
  pt = "(Chưa hiện)",
  ft = "(Đã hiện)",
  ut = "[Trạng thái hiện tại]",
  mt = "[Đợi xuất hiện]",
  bt = "Đợt sau:",
  gt = "[Đã làm mới]",
  Tt = "SL còn lại: ",
  xt = "[Võ công]",
  Et = "[Xác suất rơi]",
  kt = "Xem tin",
  vt = "Mật";
function Yt(ad, ae, af, ag) {
  let ah = ae.killerId,
    ai = ae.killer;
  if (!ai || !ae.killerOnline || !(ah > 0)) return;
  let aj = ah !== (ad.game.self ? ad.game.self.id : 0);
  t(
    ad.ui,
    af.clientX,
    af.clientY,
    [
      { label: kt, run: () => aj && ad.bus.emit("look:open", { id: ah }) },
      { label: vt, run: () => aj && ad.bus.emit("social:whisper", { name: ai }) },
    ],
    ag,
  );
}
var st = class {
    constructor(ad, ae) {
      ((this.actions = ad),
        (this.now = ae),
        (this.loadPortrait = ad.portrait || Z),
        (this.data = null),
        (this.receivedAt = 0),
        (this.selected = 0),
        (this.autoAsked = !1),
        (this.retry = new d(ae)));
    }
    ["build"](ad) {
      (ac(ad, h.bossBg[0], h.bossBg[1]), (this.avatar = e("div", "dl-abs ac-boss-avatar")));
      let ae = i(e("div", "dl-abs ac-boss-frame"), 10, 5);
      (ac(ae, h.bossFrame[0], h.bossFrame[1]),
        (this.listView = i(e("div", "dl-abs ac-boss-list"), 150, 30, 415, 305)),
        (this.list = e("div", "ac-boss-inner")),
        this.listView.append(this.list),
        (this.detailView = i(e("div", "dl-abs ac-boss-detail dl-plain"), 10, 170, 115, 165)),
        (this.detail = e("div", "ac-boss-inner")),
        this.detailView.append(this.detail));
      let af = i(e("div", "dl-abs ac-boss-head dl-blue50 dl-plain"), 150, 7, 415, 16),
        ag = Object.keys(tt);
      (lt.forEach((ah, ai) => af.append(this.cell("span", "ac-boss-" + ag[ai], ah))),
        ad.append(af, this.avatar, ae, this.listView, this.detailView),
        (this.listScroll = new a5({
          parent: ad,
          viewport: this.listView,
          content: this.list,
          x: 570,
          y: 30,
          height: 305,
        })),
        (this.detailScroll = new a5({
          parent: ad,
          viewport: this.detailView,
          content: this.detail,
          x: 125,
          y: 170,
          height: 165,
        })));
    }
    ["cell"](ad, ae, af) {
      let ag = e(ad, ae, af),
        ah = ae.split("\x20")[0].replace("ac-boss-", ""),
        ai = tt[ah];
      return (ai && ((ag.style.left = ai[0] + "px"), (ag.style.width = ai[1] + "px")), ag);
    }
    ["request"]() {
      (this.retry.ask(), this.actions.request());
    }
    ["update"](ad) {
      if (
        ((this.data = ad),
        (this.receivedAt = this.now()),
        this.retry.answered(),
        (this.autoAsked = !1),
        !this.list)
      )
        return;
      let ae = this.selected;
      ((this.selected = 0),
        y(this.avatar, null),
        p(this.detail, []),
        this.detailScroll.update(0),
        p(
          this.list,
          ad.rows.map((ah) => this.rowNode(ah)),
        ));
      let af = this.list.firstElementChild;
      this.listScroll.update(ad.rows.length * ((af && af.offsetHeight) || dt));
      let ag = ad.rows.find((ah) => ah.id === ae) || ad.rows[0];
      ag && this.select(ag.id);
    }
    ["rowNode"](ad) {
      let ae = e("div", "ac-boss-row dl-plain");
      ae.dataset.id = String(ad.id);
      let af = this.cell("span", "ac-boss-map dl-green", ad.map.trim());
      af.addEventListener("click", (ai) => {
        (ai.stopPropagation(), this.actions.travel(ad.sceneId, ad.x, ad.y));
      });
      let ag = ad.percent > 0,
        ah = this.cell(
          "span",
          "ac-boss-killer " + (ad.killerOnline ? "dl-white" : "ac-gray"),
          ad.killer,
        );
      return (
        ah.addEventListener("click", (ai) => this.actions.killerMenu(ad, ai)),
        ae.append(
          this.cell("span", "ac-boss-name dl-blue", ad.name),
          this.cell("span", "ac-boss-level dl-white", ht + ad.level),
          af,
          this.cell("span", "ac-boss-state " + (ag ? "dl-white" : "dl-orange"), ag ? ft : pt),
          ah,
        ),
        ae.addEventListener("click", () => this.select(ad.id)),
        ae
      );
    }
    ["select"](ad) {
      let ae = this.data && this.data.rows.find((af) => af.id === ad);
      if (ae) {
        this.selected = ad;
        for (let af of this.list.children)
          af.classList.toggle("is-selected", af.dataset.id === String(ad));
        (this.drawDetail(ae),
          y(this.avatar, null),
          ae.model > 0 &&
            this.loadPortrait(ae.model).then((ag) => {
              this.selected === ad && y(this.avatar, ag);
            }));
      }
    }
    ["drawDetail"](ad) {
      let ae = (ag, ah) => e("div", ag, ah),
        af = [ae("dl-white", ut)];
      (ad.percent === 0
        ? ((this.nextLine = ae("dl-orange", "")), af.push(ae("dl-orange", mt), this.nextLine))
        : ((this.nextLine = null),
          af.push(ae("dl-green", gt), ae("dl-green", "" + Tt + ad.percent + "%"))),
        af.push(
          ae("dl-white", xt),
          ae("dl-blue50", "【" + ad.skill + "】"),
          ae("dl-white", Et),
          ae("dl-blue50", ad.des),
        ),
        p(this.detail, af),
        this.tick(),
        this.detailScroll.update(this.detail.offsetHeight || this.detail.scrollHeight || 0));
    }
    ["secondsLeft"]() {
      return this.data
        ? Math.max(0, this.data.secs - Math.floor((this.now() - this.receivedAt) / 1000))
        : 0;
    }
    ["tick"]() {
      if ((this.retry.due() && this.actions.request(), !this.data)) return;
      let ad = this.secondsLeft();
      (this.nextLine &&
        (this.nextLine.textContent = "" + bt + this.data.next + "\x20(" + a1(ad) + ")"),
        ad === 0 &&
          this.data.secs > 0 &&
          !this.autoAsked &&
          ((this.autoAsked = !0), this.request()));
    }
  },
  At = "Trước",
  _t = "Sau",
  wt = "Thời gian: ",
  yt = "Hoạt động: ",
  It = "Điều kiện: ",
  Lt = "Chọn Hoạt động có thể xem thông tin chi tiết.",
  St = "Đến nhận ",
  Xt = "Xong",
  Nt = "Đang thực hiện",
  f = 2,
  et = class {
    constructor(ad, ae, af) {
      ((this.tab = ad),
        (this.actions = ae),
        (this.now = af),
        (this.page = 1),
        (this.pages = 1),
        (this.rows = []),
        (this.receivedAt = 0),
        (this.selected = -1),
        (this.autoAsked = !1),
        (this.asking = 1),
        (this.retry = new d(af)));
    }
    ["build"](ad) {
      let ae = i(e("div", "dl-abs"), 0, 0);
      (ac(ae, h.listBg[0], h.listBg[1]),
        (this.cards = i(e("div", "dl-abs"), 0, 0)),
        (this.prevBtn = i(
          o("dl-abs dl-small", At, a2.small, () => this.turn(-1)),
          238,
          228,
        )),
        (this.nextBtn = i(
          o("dl-abs dl-small", _t, a2.small, () => this.turn(1)),
          312,
          228,
        )),
        (this.pageText = n("dl-white dl-plain", "1/1", 288 + f, 228 + f)));
      let af = (ag) => {
        let ah = i(e("div", "dl-abs ac-info"), ag + f, 252 + f),
          ai = e("span", "dl-white"),
          aj = e("span", "ac-green-strong");
        return (ah.append(ai, aj), { box: ah, head: ai, value: aj });
      };
      ((this.timeInfo = af(5)),
        (this.typeInfo = af(238)),
        (this.condInfo = af(426)),
        (this.desc = i(e("div", "dl-abs ac-desc dl-orange"), 5, 272, 583, 70)),
        ad.append(
          ae,
          this.cards,
          this.prevBtn,
          this.pageText,
          this.nextBtn,
          this.timeInfo.box,
          this.typeInfo.box,
          this.condInfo.box,
          this.desc,
          n("dl-orange ac-lead4", Lt, 190 + f, 356 + f),
        ),
        this.setPage(1, 1));
    }
    ["request"]() {
      this.ask(this.page);
    }
    ["reset"]() {
      ((this.page = 1), (this.selected = -1));
    }
    ["ask"](ad) {
      ((this.asking = ad), this.retry.ask(), this.actions.request(this.tab, ad));
    }
    ["turn"](ad) {
      let ae = this.page + ad;
      ae >= 1 && ae <= this.pages && this.ask(ae);
    }
    ["setPage"](ad, ae) {
      ((this.page = ad),
        (this.pages = ae),
        (this.pageText.textContent = ad + "/" + ae),
        (this.prevBtn.disabled = ad <= 1),
        (this.nextBtn.disabled = ad >= ae));
    }
    ["update"](ad) {
      if (ad.tab !== this.tab || !this.cards) return;
      ((this.rows = ad.rows),
        (this.receivedAt = this.now()),
        this.retry.answered(),
        (this.autoAsked = !1),
        this.setPage(ad.page, Math.max(ad.pages, 1)),
        (this.cardNodes = ad.rows.map((af, ag) => this.cardNode(af, ag))),
        p(this.cards, this.cardNodes));
      let ae = -1;
      if (
        (ad.rows.forEach((af, ag) => {
          af.open && af.isNew && (ae = ag);
        }),
        ae >= 0)
      ) {
        let af = i(e("div", "dl-abs ac-card-new"), 0, 0, _, N);
        (this.cardNodes[ae].children[0].after(af),
          a4(af, K, w, { mode: "tick" }).then((ag) => {
            ag && i(af, ag.box.x, ag.box.y, ag.box.w, ag.box.h);
          }));
      }
      ((this.selected = -1),
        ad.rows.length > 0 && ad.rows[0].open ? this.select(0) : this.showDetail(null));
    }
    ["cardNode"](ad, ae) {
      let af = i(
          e("div", "dl-abs ac-card"),
          (ae % 3) * 191 + 15,
          Math.floor(ae / 3) * 109 + 8,
          181,
          109,
        ),
        ag = e("div", "dl-abs");
      if ((ab(ag, G(ad.activeId), { id: w, w: _, h: N }), af.append(ag), ad.hot && !a0(ad))) {
        let ai = i(e("div", "dl-abs ac-card-hot"), 30, 40);
        (ac(ai, h.cardHot[0], h.cardHot[1]), af.append(ai));
      }
      a0(ad) && af.append(i(e("div", "dl-abs ac-card-doing", Nt), 0, 52, _, 26));
      let ah = e("div", "dl-abs ac-card-mark hidden");
      if (
        (ac(ah, h.cardSelected[0], h.cardSelected[1]),
        af.append(ah, n("ac-gold", ad.name, 10 + f, 8 + f)),
        ad.counted &&
          af.append(n("dl-white ac-card-count", ad.done + "/" + ad.max, 135 + f, 8 + f)),
        ad.btn)
      ) {
        let aj = ad.counted && ad.done === ad.max,
          ak = i(
            o("dl-abs dl-second", aj ? Xt : St, a2.second, () => this.actions.go(ad)),
            102,
            78,
          );
        ((ak.disabled = aj), af.append(ak));
      }
      if (ad.open)
        ad.awards.forEach((al, am) => {
          let an = i(e("div", "dl-abs ac-card-award"), -7, 79 - 20 * am);
          (ab(an, Y(al), { id: w, w: q, h: U }), af.append(an));
        });
      else {
        let al = e("div", "dl-abs ac-card-closed");
        (ac(al, h.cardClosed[0], h.cardClosed[1]), af.append(al));
      }
      return (
        af.addEventListener("click", () => {
          ad.open && this.select(ae);
        }),
        af
      );
    }
    ["select"](ad) {
      ((this.selected = ad),
        this.cardNodes.forEach((ae, af) => {
          let ag = ae.querySelector(".ac-card-mark");
          ag && ag.classList.toggle("hidden", af !== ad);
        }),
        this.showDetail(this.rows[ad] || null));
    }
    ["showDetail"](ad) {
      let ae = (af, ag, ah) => {
        ((af.head.textContent = ad ? ag : ""), (af.value.textContent = ad ? ah : ""));
      };
      (ae(this.timeInfo, wt, ad ? ad.time : ""),
        ae(this.typeInfo, yt, ad ? ad.type : ""),
        ae(this.condInfo, It, ad ? ad.cond : ""),
        (this.desc.textContent = ad ? ad.text : ""),
        (this.desc.scrollTop = 0),
        this.tick(),
        this.fitInfo());
    }
    ["fitInfo"]() {
      let ad = [this.timeInfo.box, this.typeInfo.box, this.condInfo.box],
        ae = [5, 238, 426],
        af = 570,
        ag = 10,
        ah = (am) =>
          ad.forEach((an, ao) => {
            an.style.left = am[ao] + f + "px";
          }),
        ai = () => ad.map((am) => am.offsetWidth);
      for (let am of ad)
        (am.classList.remove("ac-info-tight", "ac-info-cut"), (am.style.maxWidth = ""), a3(am, ""));
      let aj = ai();
      if (ae[0] + aj[0] + ag <= ae[1] && ae[1] + aj[1] + ag <= ae[2] && ae[2] + aj[2] <= af) {
        ah(ae);
        return;
      }
      let ak = () => {
        aj = ai();
        let an = af - ae[0] - aj[0] - aj[1] - aj[2],
          ao = Math.max(ag, an / 2);
        return (ah([ae[0], ae[0] + aj[0] + ao, ae[0] + aj[0] + aj[1] + 2 * ao]), an >= 2 * ag);
      };
      if (ak() || (ad.forEach((an) => an.classList.add("ac-info-tight")), ak())) return;
      let al = this.condInfo.box;
      (al.classList.add("ac-info-cut"),
        (al.style.maxWidth = Math.max(40, af - (al.offsetLeft - f)) + "px"),
        a3(al, al.textContent));
    }
    ["secondsLeft"](ad) {
      return !ad || ad.countdown === 0
        ? 0
        : Math.max(0, Math.abs(ad.countdown) - Math.floor((this.now() - this.receivedAt) / 1000));
    }
    ["tick"]() {
      this.retry.due() && this.actions.request(this.tab, this.asking);
      let ad = this.selected >= 0 ? this.rows[this.selected] : null;
      if (ad && ad.countdown !== 0) {
        let ae = ad.time + "\x20(" + a1(this.secondsLeft(ad)) + ")",
          af = ae.length !== this.timeInfo.value.textContent.length;
        ((this.timeInfo.value.textContent = ae), af && this.fitInfo());
      }
      !this.autoAsked &&
        this.rows.some((ag) => ag.countdown !== 0 && this.secondsLeft(ag) === 0) &&
        ((this.autoAsked = !0), this.ask(this.page));
    }
  };
function os(ad) {
  return ad.btnType === u && ad.sceneId > 0
    ? { kind: "npc", sceneId: ad.sceneId, tx: ad.x, ty: ad.y, npcId: ad.npcId }
    : ad.btnType === x
      ? { kind: "panel", panel: ad.panel }
      : null;
}
export {
  h as a,
  _ as b,
  N as c,
  G as d,
  K as e,
  Rt as f,
  w as g,
  Z as h,
  y as i,
  Yt as j,
  st as k,
  et as l,
  os as m,
};
