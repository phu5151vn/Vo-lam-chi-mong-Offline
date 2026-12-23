import { k as e, r as g } from "./chunk-QOWQA7Q5.js";
import { b as h, c as i, d as l, e as m } from "./chunk-V5HPWMRW.js";
import { a as n } from "./chunk-HELW63RJ.js";
import {
  a as o,
  b as r,
  c as s,
  d as t,
  e as a0,
  f as a1,
  h as a2,
  i as a3,
  j as a4,
  k as a5,
  l as a6,
  m as a7,
  p as a8,
} from "./chunk-KBIIUWAQ.js";
import { a as a9, b as aa, d as ab, f as ac, h as ad, i as ae, u as af } from "./chunk-L3BNZUPX.js";
import { c as ag } from "./chunk-SQGTAHHV.js";
import { d as ah, f as ai } from "./chunk-77CHULEZ.js";
import { G as aj } from "./chunk-LJXN6APE.js";
import { x as ak } from "./chunk-DUIZS5LM.js";
function ft(al, am, an = "gf-entry gf-countdown") {
  let ao = a9("div", an),
    ap = performance.now(),
    aq = () => {
      ao.textContent = a8(al, al.now + Math.floor((performance.now() - ap) / 1000));
    };
  return (aq(), Math.max(al.start, al.end) > al.now && am(aq), ao);
}
var _t = "Đã bán hết",
  It = "Chưa mở bán",
  kt = "Hết giờ bán",
  At = "Ngừng bán";
function Lt(al, am, an, ao) {
  if (!al) return { text: e, row: null };
  let ap = al.find((aq) => aq.id === am);
  return ap
    ? ap.left <= 0
      ? { text: _t, row: null }
      : ap.perRole > 0 && ap.roleLeft <= 0
        ? { text: g, row: null, note: pt(ap) }
        : { text: e, row: ap, note: pt(ap) }
    : an && an.start > 0 && ao < an.start
      ? { text: It, row: null }
      : an && an.end > 0 && ao > an.end
        ? { text: kt, row: null }
        : { text: At, row: null };
}
function pt(al) {
  return al.perRole > 0 && !(al.total > 0) && !(al.saleTotal > 0)
    ? "Mỗi người cả đợt còn: " + Math.max(al.roleLeft, 0) + "/" + al.perRole
    : "";
}
function ut(al, am, an, ao, ap) {
  let aq = null,
    ar = ao(() => aq && al.shopBuy(aq)),
    as = Date.now();
  return (
    ar.classList.add("gf-shop-buy"),
    (ar.disabled = !0),
    al.shopWatch(ar, (au) => {
      let av = an ? an.now + Math.floor((Date.now() - as) / 1000) : 0,
        aw = Lt(au, am.shop, an, av);
      ((aq = aw.row),
        (ar.textContent = aw.text),
        (ar.disabled = !aw.row),
        ap && ((ap.textContent = aw.note || ""), (ap.hidden = !aw.note)));
    }),
    ar
  );
}
var qt = Object.freeze({
    List: 1240,
    Info: 1241,
    Claim: 1242,
    Quote: 1243,
    Buy: 1244,
    SkillPill: 1245,
    NpcClaim: 1246,
  }),
  $t = Object.freeze({
    List: 1260,
    Info: 1261,
    Quote: 1262,
    Buy: 1263,
    SkillPill: 1264,
    Dots: 1265,
  }),
  V = 3,
  P = 9,
  A = 10,
  yt = 51,
  F = 60,
  Y = 61,
  G = 62,
  L = 64,
  b = 9100000,
  bt = 880000,
  w = (al) => al > bt && al <= bt + 99999,
  gt = "Đua TOP",
  I = 0,
  v = 1,
  y = 2,
  U = 1,
  q = 2,
  mt = 3,
  wt = 4,
  jt = 2046,
  Kt = 1.5,
  Xt = 2,
  vt = 1,
  $ = 2;
function zt(al) {
  let am = { tab: al.i32(), desc: al.str(), events: [], npcEvents: new Map() };
  for (let an = al.u16(); an > 0 && !al.bad; an--) {
    let ao = { id: al.i32(), name: al.str(), isNew: al.u8() === 1 };
    al.bad || am.events.push(ao);
  }
  if (!al.bad && al.left > 0)
    for (let ap = al.u16(); ap > 0 && !al.bad; ap--) {
      let aq = al.i32(),
        ar = al.i32();
      !al.bad && !am.npcEvents.has(ar) && am.npcEvents.set(ar, aq);
    }
  return am;
}
function W(al) {
  let am = [];
  for (let an = al.u8(); an > 0 && !al.bad; an--) {
    let ao = { id: al.i32(), count: al.i32(), name: al.str(), icon: al.i32(), bind: al.u8() === 1 };
    al.bad || am.push(ao);
  }
  return am;
}
function Qt(al) {
  let am = { id: al.i32(), contents: [] };
  for (let an = al.u16(); an > 0 && !al.bad; an--) {
    let ao = {
      eventId: al.i32(),
      view: al.u8(),
      text: al.str(),
      awards: [],
      order: 0,
      btn: "",
      iconBig: 0,
    };
    switch (ao.view) {
      case V:
      case P:
        ((ao.awards = W(al)), (ao.order = al.i32()), (ao.btn = al.str()));
        break;
      case A:
        ((ao.awards = [{ id: al.i32(), count: 0, name: al.str(), icon: 0 }]),
          (ao.iconBig = al.i32()),
          (ao.btn = al.str()));
        break;
      case yt:
        break;
      case F:
        ao.race = {
          state: al.u8(),
          start: al.u32(),
          end: al.u32(),
          now: al.u32(),
          column: al.str(),
          rank: al.u16(),
          has: al.u8() === 1,
          value: al.f64(),
          note: al.str(),
        };
        break;
      case Y: {
        let ap = { column: al.str(), rows: [], footer: "" };
        for (let aq = al.u8(); aq > 0 && !al.bad; aq--) {
          let ar = { rank: al.u16(), name: al.str(), value: al.f64() };
          al.bad || ap.rows.push(ar);
        }
        ((ap.footer = al.str()), (ao.table = ap));
        break;
      }
      case G:
        ao.awards = W(al);
        break;
      case L:
        ((ao.code = {
          id: al.i32(),
          desc: al.str(),
          howTo: al.str(),
          timeText: al.str(),
          start: al.u32(),
          end: al.u32(),
          now: al.u32(),
          claimed: al.u8() === 1,
          claimedAt: 0,
          hourText: al.str(),
          showCode: "",
        }),
          (ao.awards = W(al)));
        break;
      default:
        al.bad = !0;
    }
    al.bad || am.contents.push(ao);
  }
  if (!al.bad && al.left > 0 && al.u8() === 1) {
    let as = { start: al.u32(), end: al.u32(), now: al.u32() };
    al.bad || (am.span = as);
  }
  if (!al.bad && al.left > 0)
    for (let au = al.u16(); au > 0 && !al.bad; au--) {
      let av = al.u16(),
        aw = al.u8(),
        ax = al.i32(),
        ay = !al.bad && am.contents[av] && am.contents[av].awards[aw];
      ay && (ay.hours = ax);
    }
  if (!al.bad && al.left > 0)
    for (let az = al.u16(); az > 0 && !al.bad; az--) {
      let aA = al.u16(),
        aB = { func: al.i32(), state: al.u8(), cur: al.i32(), need: al.i32() };
      !al.bad && am.contents[aA] && (am.contents[aA].npc = aB);
    }
  if (!al.bad && al.left > 0)
    for (let aC = al.u16(); aC > 0 && !al.bad; aC--) {
      let aD = al.u16(),
        aE = al.i32();
      !al.bad && am.contents[aD] && (am.contents[aD].shop = aE);
    }
  if (!al.bad && al.left > 0)
    for (let aF = al.u16(); aF > 0 && !al.bad; aF--) {
      let aG = al.u16(),
        aH = al.str(),
        aI = !al.bad && am.contents[aG];
      aI && aI.code && (aI.code.showCode = aH);
    }
  if (!al.bad && al.left > 0)
    for (let aJ = al.u16(); aJ > 0 && !al.bad; aJ--) {
      let aK = al.u16(),
        aL = al.u32(),
        aM = !al.bad && am.contents[aK];
      aM && aM.code && (aM.code.claimedAt = aL);
    }
  return am;
}
function Jt(al) {
  return {
    eventId: al.i32(),
    itemId: al.i32(),
    price: al.i32(),
    money: al.u8(),
    name: al.str(),
    iconBig: al.i32(),
    effect: al.str(),
  };
}
function Zt(al) {
  return { itemId: al.i32(), ok: al.u8() === 1, kind: al.u8(), count: al.i32() };
}
function te(al) {
  let am = [];
  for (let an = al.u8(); an > 0 && !al.bad; an--) {
    let ao = { id: al.i32(), name: al.str(), icon: al.i32(), level: al.u16() };
    al.bad || am.push(ao);
  }
  return am;
}
function ee(al) {
  let am = [];
  for (let an = al.u16(); an > 0 && !al.bad; an--) {
    let ao = al.i32();
    al.bad || am.push(ao);
  }
  return ((am.fresh = al.left > 0 && al.u8() === 1), am);
}
var Ot = "Nhận thưởng";
function Et(al, am) {
  let an = al.code,
    ao = a9("div", "gf-entry gf-code-event"),
    ap = (aw) => h(a9("div", "gf-text"), "<HTML><BODY>" + aw + "</BODY></HTML>"),
    aq = null;
  if (an.showCode) {
    let aw = a9("div", "gf-show-code"),
      ax = a9("span", "gf-show-val", an.showCode);
    ((ax.title = t.tip),
      ax.addEventListener("click", () => aq()),
      aw.append(
        a9("span", "gf-show-label", t.label),
        ax,
        ab("dl-second gf-btn", t.fill, ag.second, () => aq()),
      ),
      navigator.clipboard &&
        window.isSecureContext &&
        aw.append(
          ab("dl-second gf-btn", t.copy, ag.second, () =>
            navigator.clipboard
              .writeText(an.showCode)
              .catch(() => null)
              .then(() => aq()),
          ),
        ),
      ao.append(ap(r(al.text, an)), aw));
    let ay = s(an);
    ay && ao.append(ap(ay));
  } else ao.append(h(a9("div", "gf-text"), o(al.text, an)));
  if (
    (al.awards.some(a2) && ao.append(a9("div", "gf-che-qua", a3)),
    ao.append(am.strip(al.awards)),
    an.claimed)
  ) {
    let az = a9("div", "gf-da-nhan");
    (az.append(
      a9("span", "gf-da-nhan-dau", a0.stamp),
      a9("span", "gf-da-nhan-gio", a1(an.claimedAt) || a0.note),
    ),
      ao.append(az));
  }
  let ar = a9("div", "gf-code-form"),
    as = aa(a9("input", "dl-abs dl-input"), 60, 2, 360, 18);
  ((as.type = "text"), (as.maxLength = af), (as.autocomplete = "off"), (as.spellcheck = !1));
  let au = () =>
    am.redeem(
      String(as.value || "")
        .trim()
        .slice(0, af),
      an.id,
    );
  as.addEventListener("keydown", (aA) => {
    (aA.stopPropagation(), aA.key === "Enter" && au());
  });
  let av = aa(ab("dl-abs dl-second gf-btn", Ot, ag.second, au), 440, 0);
  if (
    (ar.append(aa(a9("div", "dl-abs dl-orange gf-code-ask", "Mã số:"), 5, 2), as, av),
    ao.append(ar),
    an.claimed)
  ) {
    as.disabled = !0;
    for (let aA of ao.querySelectorAll("button")) ((aA.disabled = !0), aA.classList.add("gf-mo"));
  }
  return (
    (aq = () => {
      ((as.value = an.showCode),
        as.focus(),
        av.classList.remove("gf-sang"),
        av.offsetWidth,
        av.classList.add("gf-sang"));
    }),
    { node: ao, input: as }
  );
}
function St(al) {
  let am = ad(al);
  if (a2(al)) return (am.classList.add("gf-bi-an"), ah(am, a4), ai(am), am);
  let an = a6[al.id];
  if (an) {
    am.classList.add(an);
    let ao = am.querySelector(".dl-item-count");
    ao && (ao.textContent = a7(al.count));
  }
  return am;
}
function Nt(al) {
  let am = al.npc;
  if (!am) return { btn: al.btn, off: !1, note: "" };
  let an =
    am.need > 0 && am.state !== $
      ? "Đã nạp hôm nay " + O(Math.min(am.cur, am.need)) + " / " + O(am.need)
      : "";
  return { btn: am.state === $ ? "Đã nhận" : al.btn, off: am.state !== vt, note: an };
}
var Dt = 755,
  Bt = 518,
  K = 382,
  X = 37,
  z = 410,
  Mt = 3,
  Ct = 8,
  Rt = ak("/res/data/ico_big/ico");
function xt(al) {
  let am = Math.max(0, Math.floor(al)),
    an = [
      [Math.floor(am / 86400), "ngày"],
      [Math.floor((am % 86400) / 3600), "giờ"],
      [Math.floor((am % 3600) / 60), "phút"],
      [am % 60, "giây"],
    ];
  for (; an.length > 1 && an[0][0] === 0;) an.shift();
  return an.map(([ao, ap]) => ao + "\x20" + ap).join("\x20");
}
function O(al) {
  let am = Math.round(Number(al) || 0),
    an = String(Math.abs(am)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return am < 0 ? "-" + an : an;
}
function Ht(al) {
  let am = String(al);
  return am.charAt(0) === "[" && am.indexOf("]") !== -1 ? am.split("]")[1] : am;
}
var j = new Map();
function Wt(al, am) {
  let an = (as) => {
      as && ((al.style.backgroundImage = 'url("' + am + "\x22)"), al.classList.add("has-icon"));
    },
    ao = j.get(am);
  if (ao === !0 || ao === !1) {
    an(ao);
    return;
  }
  if (Array.isArray(ao)) {
    ao.push(an);
    return;
  }
  let ap = [an];
  j.set(am, ap);
  let aq = new Image(),
    ar = (as) => {
      j.set(am, as);
      for (let au of ap) au(as);
    };
  ((aq.onload = () => ar(!0)), (aq.onerror = () => ar(!1)), (aq.src = am));
}
var Tt = class {
    constructor(al, am) {
      ((this.actions = am),
        (this.eventId = 0),
        (this.pendingId = 0),
        (this.events = []),
        (this.titles = new Map()),
        (this.claimable = new Set()),
        (this.tickers = []),
        (this.focusFunc = 0),
        (this.tickTimer = 0),
        (this.codeField = null),
        (this.codeMode = !1),
        (this.raceMode = !1),
        (this.openTab = I),
        (this.allEvents = []),
        (this.codePick = 0),
        (this.codeEvents = []),
        (this.claimedBefore = null),
        (this.win = new n(al, {
          className: "gf-events",
          title: m["限时大奖兑换"],
          width: Dt,
          height: Bt,
          canvasSkin: ag.canvasBtn,
          onOpen: () => this.showTab(this.openTab),
          onClose: () => {
            ((this.eventId = 0), (this.pendingId = 0), this.stopTick());
          },
        })));
      let an = this.win.canvas;
      ((this.tabBar = aa(a9("div", "dl-abs dl-tabs"), 10, 2)),
        (this.tab = ab("dl-tab", m["限时大奖兑换"], ag.tab, () => this.showTab(I))),
        (this.codeTab = ab("dl-tab", "Giftcode", ag.tab, () => this.showTab(v))),
        (this.raceTab = ab("dl-tab", gt, ag.tab, () => this.showTab(y))));
      let ao = (as) => {
        let au = a9("span", "dl-tab-cell");
        return (au.append(as, a9("span", "dl-tab-dot hidden")), au);
      };
      ((this.tabCell = ao(this.tab)),
        (this.raceCell = ao(this.raceTab)),
        this.raceCell.classList.add("hidden"),
        this.tabBar.append(this.tabCell, this.codeTab, this.raceCell));
      let ap = (this.pane = ac(
          aa(a9("div", "dl-abs gf-pane"), 10, 22, 735, 420),
          "box_transparence",
        )),
        aq = aa(a9("div", "dl-abs gf-list-head"), 0, 5);
      ((this.titleView = aa(a9("div", "dl-abs gf-view gf-title-view"), 3, 35, 131, K)),
        (this.titleList = a9("div", "gf-inner")),
        this.titleView.append(this.titleList));
      let ar = ac(aa(a9("div", "dl-abs gf-box"), 143, 2, 570, 416), ag.box);
      ((this.bodyView = aa(a9("div", "dl-abs gf-view gf-body-view"), 146, 5, 600, z)),
        (this.body = a9("div", "gf-inner gf-body")),
        this.bodyView.append(this.body),
        (this.desc = aa(a9("div", "dl-abs gf-desc"), 35, 435, 700)),
        ap.append(aq, this.titleView, ar, this.bodyView, this.desc),
        (this.titleScroll = new aj({
          parent: ap,
          viewport: this.titleView,
          content: this.titleList,
          x: 126,
          y: 35,
          height: K,
        })),
        (this.bodyScroll = new aj({
          parent: ap,
          viewport: this.bodyView,
          content: this.body,
          x: 715,
          y: 5,
          height: z,
        })),
        an.append(this.tabBar, ap));
    }
    get ["visible"]() {
      return this.win.visible;
    }
    ["open"](al = 0) {
      let am = al === b ? v : w(al) ? y : I;
      if (((this.pendingId = al > 0 && am !== v ? al : 0), this.win.visible)) {
        if (am !== v && this.pendingId > 0 && this.events.some((an) => an.id === this.pendingId)) {
          let an = this.pendingId;
          ((this.pendingId = 0), this.select(an));
        } else this.showTab(am);
        this.win.raise();
        return;
      }
      ((this.openTab = am), this.win.open());
    }
    ["showTab"](al) {
      let am = al === v;
      if (
        ((this.codeMode = am),
        (this.raceMode = al === y),
        this.tab.classList.toggle("is-down", al === I),
        this.codeTab.classList.toggle("is-down", am),
        this.raceTab.classList.toggle("is-down", this.raceMode),
        !am)
      ) {
        this.actions.list(1);
        return;
      }
      ((this.pendingId = 0),
        (this.events = []),
        (this.codeEvents = []),
        this.titles.clear(),
        ae(this.titleList, []),
        this.titleScroll.update(0),
        (this.desc.textContent = ""),
        this.showContents(0, []),
        this.select(b));
    }
    ["close"]() {
      this.win.close();
    }
    ["setList"](al) {
      if (!this.win.visible || this.codeMode) return;
      this.allEvents = al.events;
      let am = al.events.filter((ao) => w(ao.id));
      if (
        (this.raceCell.classList.toggle("hidden", am.length === 0),
        this.raceMode &&
          am.length === 0 &&
          ((this.raceMode = !1),
          this.tab.classList.add("is-down"),
          this.raceTab.classList.remove("is-down")),
        (this.events = this.raceMode ? am : al.events.filter((ao) => !w(ao.id))),
        this.paintTabDots(),
        this.setTitles(this.events, (ao, ap) => {
          ((ap.fresh = !1),
            (ao.isNew = !1),
            this.paintDot(ao.id),
            this.paintTabDots(),
            this.select(ao.id));
        }),
        (this.desc.textContent = al.tab === 1 ? i(al.desc) : ""),
        this.showContents(0, []),
        this.events.length === 0)
      ) {
        ((this.pendingId = 0), (this.eventId = 0));
        return;
      }
      let an = this.events[0].id;
      (this.pendingId > 0 &&
        this.events.some((ao) => ao.id === this.pendingId) &&
        (an = this.pendingId),
        (this.pendingId = 0),
        this.select(an));
    }
    ["setTitles"](al, am) {
      this.titles.clear();
      let an = al.map((ao, ap) => {
        let aq = a9("button", "gf-title");
        ((aq.type = "button"), (aq.style.top = ap * X + "px"));
        let ar = a9("span", "gf-title-text", i(ao.name));
        ((ar.style.color = l(ao.name)), ah(aq, ar.textContent));
        let as = a9("span", "gf-title-dot");
        aq.append(ar, as);
        let au = { btn: aq, dot: as, text: ar, fresh: !!ao.isNew };
        return (
          aq.addEventListener("click", () => {
            (aq.blur(), am(ao, au));
          }),
          this.titles.set(ao.id, au),
          this.paintDot(ao.id),
          aq
        );
      });
      (ae(this.titleList, an),
        this.titleScroll.update(al.length * X),
        (this.titleView.style.left = (this.titleScroll.visible ? 3 : 15) + "px"));
    }
    ["setCodeEvents"](al) {
      this.codeEvents = al.filter((ao) => ao.view === L && ao.code);
      let am = this.codeEvents.map((ao) => ({ id: ao.code.id, name: ao.text })),
        an =
          this.claimedBefore &&
          this.codeEvents.find(
            (ao) => ao.code && ao.code.claimed && !this.claimedBefore.has(ao.code.id),
          );
      ((this.claimedBefore = null),
        an && (this.codePick = an.code.id),
        this.setTitles(am, (ao) => {
          (this.showCode(ao.id), this.actions.info(b));
        }));
      for (let ao of this.codeEvents) {
        let ap = ao.code,
          aq = this.titles.get(ap.id);
        ap.claimed && aq && aq.btn.append(a9("span", "gf-title-tick", a0.tick));
      }
      if (am.length === 0) {
        ((this.codePick = 0),
          this.showContents(b, []),
          ae(this.body, [a9("div", "gf-entry gf-text", "Hiện chưa có sự kiện nhận quà bằng mã.")]));
        return;
      }
      this.showCode(am.some((ar) => ar.id === this.codePick) ? this.codePick : am[0].id);
    }
    ["showCode"](al) {
      this.codePick = al;
      for (let [ap, aq] of this.titles) aq.btn.classList.toggle("is-sel", ap === al);
      let am = this.codeEvents.find((ar) => ar.code && ar.code.id === al),
        an = am && am.code,
        ao = an && a5(an) ? { start: an.start, end: an.end, now: an.now } : void 0;
      this.showContents(b, am ? [am] : [], ao);
    }
    ["setClaimable"](al) {
      this.claimable = new Set(al);
      for (let am of this.titles.keys()) this.paintDot(am);
      this.paintTabDots();
    }
    ["paintTabDots"]() {
      let al = (am) =>
        this.allEvents.some((an) => w(an.id) === am && an.isNew) ||
        [...this.claimable].some((an) => w(an) === am);
      (this.tabCell.lastChild.classList.toggle("hidden", !al(!1)),
        this.raceCell.lastChild.classList.toggle("hidden", !al(!0)));
    }
    ["paintDot"](al) {
      let am = this.titles.get(al);
      am && this.codeMode
        ? am.dot.classList.add("hidden")
        : am && am.dot.classList.toggle("hidden", !(am.fresh || this.claimable.has(al)));
    }
    ["select"](al) {
      let am = al !== this.eventId && this.body.querySelector(".gf-countdown");
      (am &&
        (am.remove(),
        (this.tickers = this.tickers.filter((an) => an !== this.cdTick)),
        this.tickers.length === 0 && this.stopTick()),
        (this.eventId = al),
        this.actions.info(al));
      for (let [an, ao] of this.titles) ao.btn.classList.toggle("is-sel", an === al);
    }
    ["setInfo"](al) {
      if (!(!this.win.visible || al.id !== this.eventId)) {
        if (this.codeMode && al.id === b) {
          this.setCodeEvents(al.contents);
          return;
        }
        this.showContents(al.id, al.contents, al.span);
      }
    }
    ["showContents"](al, am, an) {
      (this.stopTick(), (this.codeField = null));
      let ao = am.map((au) => this.entry(al, au, an));
      (an &&
        ao.unshift(
          ft(an, (au) => {
            ((this.cdTick = au), this.tickers.push(au));
          }),
        ),
        this.tickers.length > 0 &&
          this.win.visible &&
          (this.tickTimer = setInterval(() => this.tickers.forEach((au) => au()), 1000)),
        ae(this.body, ao));
      let ap = 0,
        aq = -1,
        ar = this.focusFunc ? am.findIndex((au) => au.npc && au.npc.func === this.focusFunc) : -1,
        as = ar >= 0 ? ao[ar + (an ? 1 : 0)] : null;
      for (let au of ao) (au === as && (aq = ap), (ap += (au.offsetHeight || 0) + Ct));
      (this.bodyScroll.update(ap),
        al > 0 && ((this.focusFunc = 0), aq >= 0 && this.bodyScroll.setOffset(aq)));
    }
    ["focusNpc"](al) {
      this.focusFunc = al;
    }
    ["codeDone"]() {
      this.win.visible &&
        this.codeField &&
        ((this.codeField.value = ""),
        (this.claimedBefore = new Set(
          this.codeEvents.filter((al) => al.code && al.code.claimed).map((al) => al.code.id),
        )),
        this.actions.info(this.eventId));
    }
    ["stopTick"]() {
      (this.tickTimer && (clearInterval(this.tickTimer), (this.tickTimer = 0)),
        (this.tickers = []));
    }
    ["raceHead"](al) {
      let am = a9("div", "gf-entry gf-race-head"),
        an = a9("div", "gf-race-status"),
        ao = al.rank > 0 ? "Hạng của đại hiệp: " + al.rank : "Đại hiệp chưa có tên trên bảng";
      al.has && (ao += "  ·  " + al.column + ":\x20" + O(al.value));
      let ap = a9("div", "gf-race-mine", ao),
        aq = a9("div", "gf-race-note", al.note),
        ar = Date.now(),
        as = () => {
          let au = al.now + Math.floor((Date.now() - ar) / 1000);
          switch (al.state) {
            case U:
              an.textContent =
                al.start > au
                  ? "Bắt đầu sau: " + xt(al.start - au)
                  : "Cuộc đua đã bắt đầu: mở lại thẻ để xem bảng.";
              break;
            case q:
              an.textContent =
                al.end > au
                  ? "Thời gian còn lại: " + xt(al.end - au)
                  : "Đã tới giờ chốt: mở lại thẻ để xem bảng đã chốt.";
              break;
            case mt:
              an.textContent = "Đang chốt bảng, gửi thư quà...";
              break;
            case wt:
              an.textContent = "Đã chốt bảng";
              break;
            default:
              an.textContent = "";
          }
        };
      return (
        as(),
        (al.state === U || al.state === q) && this.tickers.push(as),
        am.append(an, ap, aq),
        am
      );
    }
    ["raceTable"](al) {
      let am = a9("div", "gf-entry gf-race-table"),
        an = a9("div", "gf-race-row gf-race-headrow");
      return (
        an.append(
          a9("span", "gf-race-cell gf-rc-rank", "Hạng"),
          a9("span", "gf-race-cell gf-rc-name", "Nhân vật"),
          a9("span", "gf-race-cell gf-rc-value", al.column),
        ),
        am.append(an),
        al.rows.forEach((ao, ap) => {
          let aq = a9(
            "div",
            "gf-race-row" +
              (ap % 2 === 1 ? " is-even" : "") +
              (ao.rank === 1 ? " is-top1" : ao.rank <= 3 ? " is-top3" : ""),
          );
          (aq.append(
            a9("span", "gf-race-cell gf-rc-rank", String(ao.rank)),
            a9("span", "gf-race-cell gf-rc-name", Ht(ao.name)),
            a9("span", "gf-race-cell gf-rc-value", O(ao.value)),
          ),
            am.append(aq));
        }),
        al.footer && am.append(a9("div", "gf-race-foot", al.footer)),
        am
      );
    }
    ["awardStrip"](al, am) {
      let an = Math.max(1, Math.ceil(al.length / 12)),
        ao = a9("div", "gf-strip");
      return (
        (ao.style.height = Math.max(31, (an - 1) * 45 + 37) + "px"),
        al.forEach((ap, aq) => {
          let ar = aa(
            St(ap),
            am ? 450 - (aq % 12) * 40 - 2 : 10 + (aq % 12) * 40,
            Math.floor(aq / 12) * 45 - 2,
          );
          (ar.classList.add("dl-abs"), this.actions.tip(ar, ap), ao.append(ar));
        }),
        ao
      );
    }
    ["entry"](al, am, an) {
      if (am.view === F && am.race) return this.raceHead(am.race);
      if (am.view === Y && am.table) return this.raceTable(am.table);
      if (am.view === L && am.code) {
        let { node: ar, input: as } = Et(am, {
          redeem: this.actions.redeem,
          strip: (au) => this.awardStrip(au, !0),
        });
        return ((this.codeField = as), ar);
      }
      let ao = a9("div", "gf-entry gf-view-" + am.view),
        ap = h(a9("div", "gf-text"), am.text);
      ao.append(ap);
      let aq = (au) => this.actions.claim(al, au, am.order);
      if (am.view === V) {
        let au = Nt(am);
        au.note && ao.append(a9("div", "gf-npc-note", au.note));
        let av = this.awardStrip(am.awards, !0);
        if (am.awards.length > 0) {
          let aw = aa(
            ab("dl-abs dl-second gf-btn", au.btn, ag.second, () => aq(am.view)),
            490,
            10,
          );
          ((aw.disabled = au.off), av.append(aw));
        }
        ao.append(av);
      } else {
        if (am.view === P) {
          let ax = aa(a9("div", "dl-abs gf-choose"), 480, 0);
          (am.awards.forEach((ay, az) => {
            let aA = (az % 2) * 45,
              aB = Math.floor(az / 2) * 70,
              aC = aa(ad({ ...ay, count: 0 }), aA, aB);
            (aC.classList.add("dl-abs"),
              this.actions.tip(aC, ay),
              ax.append(
                aC,
                aa(
                  ab("dl-abs dl-second gf-btn", am.btn, ag.second, () => aq(ay.id)),
                  aA - 3,
                  aB + 39 + 2,
                ),
              ));
          }),
            am.awards.length > 0 &&
              ((ao.style.minHeight =
                Math.floor((am.awards.length - 1) / 2) * 70 + 39 + 2 + 21 + "px"),
              ao.append(ax)));
        } else {
          if (am.view === G) ao.append(this.awardStrip(am.awards, !1));
          else {
            if (am.view === A) {
              let ay = am.awards[0],
                az = aa(a9("div", "dl-abs gf-slot-big"), 490, 0),
                aA = a9("div", "gf-icon-big", ay ? ay.name : "");
              (az.append(aA),
                am.iconBig > 0 && Wt(aA, "" + Rt + am.iconBig + ".png"),
                ay && this.actions.tip(az, ay));
              let aB = aa(
                ab(
                  "dl-abs dl-second gf-btn",
                  am.btn,
                  ag.second,
                  () => ay && this.actions.quote(al, ay.id),
                ),
                490,
                71,
              );
              ((ao.style.minHeight = "92px"), ao.append(az, aB));
            }
          }
        }
      }
      if (am.shop > 0 && am.view !== A) {
        let aC = ao.querySelector(".gf-strip") || ao,
          aD = a9("div", "gf-npc-note");
        ((aD.hidden = !0),
          ao.insertBefore(aD, aC === ao ? null : aC),
          aC.append(
            ut(
              this.actions,
              am,
              an,
              (aE) => aa(ab("dl-abs dl-second gf-btn", e, ag.second, aE), 490, 10),
              aD,
            ),
          ));
      }
      return ao;
    }
  },
  Ce = Object.freeze({
    ENTRY_TOP: Mt,
    ENTRY_GAP: Ct,
    TITLE_STEP: X,
    TITLE_VIEW_H: K,
    BODY_VIEW_H: z,
  });
export {
  ut as a,
  qt as b,
  $t as c,
  V as d,
  P as e,
  A as f,
  yt as g,
  F as h,
  Y as i,
  G as j,
  L as k,
  b as l,
  w as m,
  gt as n,
  U as o,
  q as p,
  mt as q,
  wt as r,
  jt as s,
  Kt as t,
  Xt as u,
  zt as v,
  Qt as w,
  Jt as x,
  Zt as y,
  te as z,
  ee as A,
  Nt as B,
  xt as C,
  O as D,
  Tt as E,
};
