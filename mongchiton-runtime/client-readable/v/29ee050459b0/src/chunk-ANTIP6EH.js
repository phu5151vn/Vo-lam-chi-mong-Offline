import { c as e, e as f, f as h } from "./chunk-6W54ZZM5.js";
import {
  A as i,
  E as j,
  G as l,
  I as n,
  R as o,
  T as r,
  e as s,
  g as t,
  n as u,
  r as v,
  s as x,
  t as W,
  u as a0,
  v as a1,
  w as a2,
  z as a3,
} from "./chunk-UM5DAVOV.js";
import { d as a4, f as a5 } from "./chunk-D3OASEAN.js";
import {
  $ as a6,
  D as a7,
  F as a8,
  V as a9,
  X as aa,
  Y as ab,
  _ as ac,
  t as ad,
  v as ae,
  va as af,
  w as ag,
  x as ah,
} from "./chunk-W452CKSA.js";
import { b as ai, d as aj, e as ak } from "./chunk-F5NKVFOB.js";
import { m as al } from "./chunk-PI46AC43.js";
import { F as am, G as an } from "./chunk-LJXN6APE.js";
import { i as ao } from "./chunk-ENOQP7AN.js";
function y(ap, aq, ar, as, au, av) {
  let aw = x(v("div", "mbh-i mbh-i-" + aq), { x: ar, y: as, w: au, h: av });
  return (ap.append(aw), aw);
}
function b(ap, aq, ar, as, au, av, aw) {
  let ax = x(v("div", "mbh-t " + (ar || ""), aq), { x: as, y: au, w: av, h: aw });
  return (ap.append(ax), ax);
}
function ft(ap, aq = ap, ar = () => ap.textContent) {
  return (
    (ap.title = ar()),
    ap.dataset.chamTen ||
      ((ap.dataset.chamTen = "1"),
      (ap.dataset.vlTap = "1"),
      (ap.style.pointerEvents = "auto"),
      r(ap, (as) =>
        aq.scrollWidth > aq.clientWidth + 1
          ? o({ neo: ap, w: 260, dong: [{ chu: ar() }], xuyen: as })
          : null,
      )),
    ap
  );
}
function xt(ap) {
  let aq = n(ap);
  return (
    aq.el.classList.add("mbh-tick"),
    ap.phai && aq.el.classList.add("mbh-tick--phai"),
    aq.el.lastChild.classList.add("mbh-nhan"),
    aq
  );
}
function w(ap, aq = {}) {
  let ar = {
    root: ap.el,
    get visible() {
      return ap.mo;
    },
    open() {
      let as = ap.mo;
      (ap.hien(), !as && aq.onOpen && aq.onOpen());
    },
    close() {
      ap.mo && (ap.an(), aq.onClose && aq.onClose());
    },
    toggle() {
      ap.mo ? ar.close() : ar.open();
    },
  };
  return ar;
}
function Y(ap) {
  let aq = a3({ an: !0, ten: ap.ten });
  (ap.modal && ((aq.dataset.stack = "modal"), (aq.style.zIndex = "54")),
    (ap.modal || ap.den) && aq.append(v("div", ap.den ? "mk-che mbh-den" : "mk-che")));
  let ar = x(v("div", "mk-cs"), { x: ap.x, y: ap.y, w: ap.w, h: ap.h });
  y(ar, ap.nen, 0, 0, ap.w, ap.h);
  let as = null;
  if (ap.tieuDe != null) {
    let aw = v("div", "mk-cs-tieu-de");
    ((as = W(ap.tieuDe, "tieu-de")),
      aw.append(as),
      ap.tieuDeW && ((aw.style.width = ap.tieuDeW + "px"), (aw.style.padding = "0")),
      ar.append(aw));
  } else ar.append(v("div", "mk-cs-keo"));
  let au = {
      el: aq,
      cs: ar,
      get mo() {
        return !aq.classList.contains("hidden");
      },
      hien() {
        (au.mo || a4(aq), aq.classList.remove("hidden"), ao(aq));
      },
      an() {
        aq.classList.add("hidden");
      },
      dong() {
        au.mo && (au.an(), ap.onDong && ap.onDong());
      },
      tieuDe(ax) {
        as && a0(as, ax);
      },
    },
    av = a1(a2(v("button", "mk-close"), 80, 80));
  return (
    (av.type = "button"),
    av.setAttribute("aria-label", "Đóng"),
    av.addEventListener("click", () => au.dong()),
    ap.dong && ((av.style.right = "auto"), x(av, { x: ap.dong.x - ap.x, y: ap.dong.y - ap.y })),
    ar.append(av),
    aq.append(ar),
    a5(aq, ar),
    au
  );
}
function _t(ap) {
  let aq = ap.getBoundingClientRect(),
    ar = u(),
    as = s(ar, aq.left, aq.top);
  return { x: as.x, y: as.y, w: aq.width / ar.k, h: aq.height / ar.k };
}
function U(ap) {
  let aq = a3({ ten: "mbh-lop-menu", z: 58 });
  aq.dataset.stack = "none";
  let ar = ap.w || 128,
    as = v("div", "mbh-menu"),
    au = () => aq.remove();
  ap.ds.forEach((az, aA) => {
    let aB = v("button", "mbh-menu-muc" + (aA === ap.chon ? " is-chon" : ""), az.chu);
    ((aB.type = "button"),
      aB.addEventListener("click", () => {
        (au(), az.onBam());
      }),
      as.append(aB));
  });
  let av = v("div", "mk-che");
  (av.addEventListener("pointerdown", (az) => {
    (az.preventDefault(), au());
  }),
    aq.append(av, as));
  let aw = typeof ap.neo.getBoundingClientRect == "function" ? _t(ap.neo) : ap.neo,
    ax = ap.ds.length * 37,
    ay = u();
  if (ap.duoi) {
    let az = aw.y + aw.h + ax > 720 + ay.ey ? aw.y - ax : aw.y + aw.h;
    x(as, { x: aw.x, y: az, w: ar });
  } else (x(as, t(aw, { w: ar, h: ax }, { ex: ay.ex, ey: ay.ey })), (as.style.width = ar + "px"));
  return ((as.style.height = ""), { el: aq, an: au });
}
function Gt() {
  let ap = null,
    aq = null,
    ar = Y({
      x: 395,
      y: 243,
      w: 450,
      h: 264,
      nen: "pop-hoi",
      modal: !0,
      dong: { x: 805, y: 213 },
      onDong: () => aw(!1),
    }),
    as = v("div", "mbh-hoi-loi");
  x(as, { x: 425, y: 273, w: 390, h: 140 });
  let au = l({
      kieu: "to",
      chu: "",
      x: 415,
      y: 422,
      w: 200,
      h: 65,
      khe: { x: 10 },
      onBam: () => aw(!0),
    }),
    av = l({
      kieu: "to",
      chu: "",
      x: 625,
      y: 422,
      w: 200,
      h: 65,
      khe: { x: 10 },
      onBam: () => aw(!1),
    });
  ar.el.append(as, au, av);
  function aw(ay) {
    let az = ay ? ap : aq;
    ((ap = aq = null), ar.an(), az && az());
  }
  function ax(ay) {
    as.textContent = "";
    for (let az of Array.isArray(ay) ? ay : String(ay).split("\x0a")) {
      let aA = v(
        "div",
        typeof az == "string" ? "" : az.cls === "c-red" ? "mbh-do" : "",
        typeof az == "string" ? az : az.text,
      );
      as.append(aA);
    }
  }
  return {
    get visible() {
      return ar.mo;
    },
    ask(ay, az, aA = "Đồng ý", aB = "Hủy", aC = void 0) {
      (ax(ay),
        (ap = az || null),
        (aq = aC || null),
        au.datChu(aA),
        av.datChu(aB),
        (au.style.left = "415px"),
        av.classList.remove("hidden"),
        ar.hien());
    },
    tell(ay, az = "Đồng ý") {
      (ax(ay),
        (ap = aq = null),
        au.datChu(az),
        (au.style.left = "520px"),
        av.classList.add("hidden"),
        ar.hien());
    },
    close() {
      ((ap = aq = null), ar.an());
    },
  };
}
function Rt(ap) {
  let aq = x(v("div", ap.thanh ? "mk-ds" : "mk-ds mbh-vuot"), {
      x: ap.x,
      y: ap.y,
      w: ap.w,
      h: ap.h,
    }),
    ar = x(v("div", "mk-abs"), { x: 0, y: 0, w: ap.w, h: ap.h });
  ar.style.overflow = "hidden";
  let as = v("div", "mbh-cuon-noi");
  (ar.append(as), aq.append(ar));
  let au = new an({
      parent: aq,
      viewport: ar,
      content: as,
      x: ap.w - 25,
      y: ap.thanhY || 0,
      height: ap.thanhH || ap.h,
    }),
    av = au.update.bind(au);
  return (
    (au.update = (aw, ax) => {
      av(aw, ax);
      let ay = ap.thanhH || au.height;
      ((au.node.style.height = ay + "px"), am(au, ay));
    }),
    ap.vao && ap.vao.append(aq),
    {
      el: aq,
      noi: as,
      capNhat(aw = !1) {
        au.update(as.offsetHeight || as.scrollHeight || 0, aw);
      },
    }
  );
}
function H(ap, aq, ar, as, au, av) {
  let aw = a2(x(v("label", "mk-abs mbh-bao"), { x: ar, y: as, w: au, h: av }), au, av);
  return (aw.append(aq), ap.append(aw), aq);
}
function S(ap) {
  let aq = ap.chon,
    ar = v("button", "mbh-tha");
  ((ar.type = "button"), x(ar, { x: ap.x, y: ap.y, w: ap.w, h: 30 }));
  let as = v("span", "mbh-tha-chu");
  (ar.append(as, v("i", "mbh-i mbh-i-xuong mbh-tha-mui")),
    a2(ar, ap.w, 30),
    ar.classList.toggle("mbh-tha-loc", !!ap.loc),
    (ar.dataset.vlTap = "1"));
  let au = () => {
    let av = ap.ds.find((aw) => aw.id === aq);
    as.textContent = av ? av.text : "";
  };
  return (
    ar.addEventListener("click", () =>
      U({
        neo: ar,
        duoi: !0,
        w: ap.w,
        chon: ap.ds.findIndex((av) => av.id === aq),
        ds: ap.ds.map((av) => ({
          chu: av.text,
          onBam: () => {
            ((aq = av.id), au(), ap.onChon(av.id));
          },
        })),
      }),
    ),
    au(),
    ap.vao.append(ar),
    { el: ar }
  );
}
function K(ap, aq, ar, as, au, av = 127.5, aw = !1) {
  let ax = v("button", "mbh-mui mbh-i mbh-i-mui-trai"),
    ay = v("button", "mbh-mui mbh-i mbh-i-mui-phai");
  for (let [aA, aB, aC] of [
    [ax, aq, as],
    [ay, aq + av, au],
  ])
    ((aA.type = "button"),
      x(aA, { x: aB - 1.75, y: ar - 4, w: 21, h: 43.5 }),
      a2(aA, 21, 43.5),
      aA.classList.toggle("mbh-mui-thap", aw),
      aA.addEventListener("click", () => !aA.disabled && aC()),
      ap.append(aA));
  let az = b(ap, "1/1", "mbh-so mbh-ngoc mbh-giua", aq + (av + 17.5) / 2 - 40, ar + 6.5, 80, 22);
  return {
    so: az,
    dat(aD, aE) {
      ((az.textContent = aD + "/" + aE), (ax.disabled = aD <= 1), (ay.disabled = aD >= aE));
    },
  };
}
var kt = "Tạo bang nhanh",
  It = "Thêm 10 bot",
  yt = [
    ["帮会名称", 109, 140, "name", !1],
    ["现任帮主", 249, 140, "leader", !1],
    ["门派", 389, 140, "leaderPartyId", !0],
    ["帮中人数", 529, 140, "members", !0],
    ["等级总和", 669, 140, "totalLevel", !0],
    ["帮旗等级", 809, 140, "level", !0],
    ["本周击杀BOSS数", 949, 217, "bossWeek", !0],
  ];
function Pt(ap) {
  let { vao: aq, cols: ar } = ap,
    as = [];
  for (let [au, av, aw, ax, ay] of ar) {
    let az = x(v(ay ? "button" : "div", "mbh-dau-cot"), { x: av, y: 102, w: aw, h: 36 }),
      aA = v("span", "mbh-dau-chu", aa(au));
    if ((az.append(aA), ay)) {
      az.type = "button";
      let aB = v("i", "mbh-i mbh-i-xuong mbh-dau-mui");
      (az.append(aB),
        as.push({ field: ax, mui: aB }),
        az.addEventListener("click", () => ap.onSort(ax)));
    }
    aq.append(az);
  }
  return {
    w: ar[ar.length - 1][1] + ar[ar.length - 1][2] - ap.x0 + f + 4,
    datSort(aC) {
      as.forEach((aD) => aD.mui.classList.toggle("mbh-i-len", aD.field === aC));
    },
  };
}
function z(ap, aq, ar, as) {
  ((ap.textContent = ""),
    aq.forEach((au, av) => {
      let aw = x(v("div", "mbh-o mbh-cat " + as[av][1], as[av][0]), {
        x: au[1] - ar,
        y: 0,
        w: au[2],
        h: 36,
      });
      (ft(aw), ap.append(aw));
    }));
}
function Ot(ap) {
  let aq = s(u(), ap.clientX, ap.clientY);
  return { x: aq.x, y: aq.y, w: 1, h: 1 };
}
var wt = class {
    constructor(ap) {
      this.env = ap;
      let aq = ap.store;
      ((this.selected = 0), (this.sortKey = ""), (this.per = 10), (this.filter = ae));
      let ar = i({
        tieuDe: aa("帮会"),
        x: 86,
        y: 51,
        w: 1108,
        h: 625,
        tieuDeW: 385,
        ten: "mbh-ds",
        onDong: () => ap.watch(),
      });
      this.p = w(ar, {
        onOpen: () => {
          (this.query(1), ap.watch(), this.render());
        },
        onClose: () => ap.watch(),
      });
      let as = ar.el;
      (y(as, "nen-ds", 94, 87, 1088, 579),
        (this.bang = Pt({
          vao: as,
          cols: yt,
          x0: 109,
          onSort: (au) => {
            ((this.sortKey = au), (this.selected = 0), this.render());
          },
        })),
        (this.area = h({
          x: 109,
          y: 143,
          w: this.bang.w,
          h: 405,
          dongCao: 36,
          khe: 5,
          vao: as,
          veDong: (au, av, aw) => this.veDong(au, aw),
        })),
        this.area.el.classList.add("mbh-vuot"),
        b(as, aa("每页"), "mbh-nhan", 113, 571.5, 40, 27),
        S({
          vao: as,
          x: 155,
          y: 570,
          w: 90,
          ds: af().map((au) => ({ id: au.id, text: String(au.id) })),
          chon: 10,
          onChon: (au) => {
            ((this.per = au), this.query(1));
          },
        }),
        b(as, aa("显示"), "mbh-nhan", 306, 571.5, 40, 27),
        S({
          vao: as,
          x: 348,
          y: 570,
          w: 128,
          chon: ae,
          loc: !0,
          ds: [
            { id: ae, text: aa("所有帮会") },
            { id: ag, text: aa("自动招人帮会") },
            { id: ah, text: aa("招人验证帮会") },
          ],
          onChon: (au) => {
            ((this.filter = au), this.query(1));
          },
        }),
        (this.auto = xt({
          chu: aa("自动同意任意帮主向本人发出的入帮邀请"),
          x: 957,
          y: 569,
          vao: as,
          onDoi: (au) => ap.actions.setAutoInvite(au),
        })),
        l({
          kieu: "nho-vang",
          chu: aa("创建帮会"),
          x: 113,
          y: 611,
          w: 122,
          h: 40,
          vao: as,
          onBam: () =>
            aq.self.id
              ? ap.say(aa("Banghui_BanghuiListPanelMediator#您已经在帮会内"))
              : ap.toggle("create"),
        }),
        (this.pager = K(
          as,
          294,
          613.5,
          () => this.query(Math.max(1, this.page() - 1)),
          () => this.query(Math.min(this.pages(), this.page() + 1)),
          127.5,
          !0,
        )),
        (this.gmBtn = l({
          kieu: "nho",
          chu: kt,
          x: 498,
          y: 611,
          w: 122,
          h: 40,
          vao: as,
          onBam: () => ap.actions.gm(aq.self.id ? "guild bot 10" : "guild tao"),
        })),
        (this.apply = l({
          kieu: "nho",
          chu: aa("申请入帮"),
          x: 860,
          y: 611,
          w: 122,
          h: 40,
          vao: as,
          onBam: () => {
            let au = this.row();
            au && this.applyTo(au.id);
          },
        })),
        l({
          kieu: "nho",
          chu: aa("襄阳归属"),
          x: 1041,
          y: 611,
          w: 122,
          h: 40,
          vao: as,
          onBam: () => ap.actions.openPanel("xiangyang"),
        }),
        aq.on("list", () => this.p.visible && this.render()),
        aq.on("self", () => this.p.visible && this.render()));
    }
    get ["needs"]() {
      return ["list"];
    }
    ["page"]() {
      return this.env.store.list ? this.env.store.list.page : 1;
    }
    ["pages"]() {
      return this.env.store.list ? Math.max(1, this.env.store.list.pages) : 1;
    }
    ["query"](ap) {
      ((this.selected = 0), this.env.store.queryList(this.filter, this.per, ap));
    }
    ["rows"]() {
      let ap = this.env.store.list,
        aq = ap ? ap.rows.slice() : [];
      if (this.sortKey) {
        let ar = this.sortKey;
        aq.sort((as, au) => (Number(au[ar]) || 0) - (Number(as[ar]) || 0));
      }
      return aq;
    }
    ["row"]() {
      let ap = this.rows();
      return ap.find((aq) => aq.id === this.selected) || ap[0] || null;
    }
    ["applyTo"](ap) {
      this.env.store.self.id
        ? this.env.say(aa("Banghui_BanghuiListPanelMediator#不能申请入帮"))
        : this.env.actions.apply(ap);
    }
    ["openMenu"](ap, aq) {
      let ar = this.env,
        as = "Banghui_BanghuiListPanelMediator#";
      U({
        neo: Ot(aq),
        w: 128,
        ds: [
          { chu: aa(as + "查看帮主"), onBam: () => ar.actions.lookPlayer(ap.leaderId) },
          { chu: aa(as + "查看帮会"), onBam: () => ar.actions.lookGuild(ap.id) },
          { chu: aa(as + "加为好友"), onBam: () => ar.actions.addFriend(ap.leader) },
          { chu: aa(as + "申请入帮"), onBam: () => this.applyTo(ap.id) },
        ],
      });
    }
    ["veDong"](ap, aq) {
      (aq.classList.add("mbh-dong"), aq.classList.toggle("mbh-chon", ap.id === this.selected));
      let ar = [
        [ac(ap.name), "mbh-vang"],
        [ac(ap.leader), ap.leaderOnline ? "mbh-vang" : "mbh-xam"],
        [ap.leaderParty || "", "mbh-vang"],
        [ap.members + "/" + ap.max, "mbh-so mbh-vang-to"],
        [String(ap.totalLevel), "mbh-so mbh-vang-to"],
        [("" + ap.level + aa("级") + "\x20" + (ap.flagName || "")).trim(), "mbh-so mbh-ngoc"],
        [String(ap.bossWeek || 0), "mbh-so mbh-vang-to"],
      ];
      (z(aq, yt, 109, ar),
        (aq.dataset.vlTap = "1"),
        (aq.onclick = (as) => {
          ((this.selected = ap.id), this.render(), this.openMenu(ap, as));
        }));
    }
    ["render"]() {
      let ap = this.env.store;
      (this.auto.datBat(!!ap.self.autoInvite),
        this.gmBtn.classList.toggle("hidden", !this.env.gm),
        this.gmBtn.datChu(ap.self.id ? It : kt));
      let aq = this.rows();
      (aq.length > 0 && !aq.some((ar) => ar.id === this.selected) && (this.selected = aq[0].id),
        this.bang.datSort(this.sortKey),
        this.area.datDs(aq, !0),
        this.apply.datTat(aq.length === 0),
        this.pager.dat(this.page(), this.pages()));
    }
  },
  Lt = class {
    constructor(ap) {
      ((this.env = ap), (this.flagId = 1));
      let aq = i({
        tieuDe: aa("帮会创建"),
        x: 161,
        y: 25,
        w: 939,
        h: 680,
        tieuDeW: 385,
        ten: "mbh-tao",
      });
      this.p = w(aq);
      let ar = aq.el;
      y(ar, "nen-tao", 181, 65, 899, 620);
      let as = (av, aw, ax, ay, az, aA, aB, aC) => {
        let aD = v(aC ? "textarea" : "input", "mbh-o-go " + av);
        return (
          (aD.maxLength = aA),
          (aD.placeholder = aB),
          aC ||
            ((aD.type = "text"),
            aD.addEventListener("keydown", (aE) => aE.key === "Enter" && this.submit())),
          (aD.autocomplete = "off"),
          (aD.spellcheck = !1),
          aC
            ? (x(aD, { x: aw, y: ax, w: ay, h: az }), ar.append(aD), aD)
            : H(ar, aD, aw, ax, ay, az)
        );
      };
      (b(ar, aa("输入帮会名称"), "mbh-reu", 204, 93, 140, 27),
        (this.name = as("mbh-giua", 351, 91.5, 525, 30, 24, aa("帮会名称2-6个字"))),
        l({
          kieu: "nho",
          chu: "Kiểm tra",
          x: 932,
          y: 86,
          w: 126,
          h: 40,
          vao: ar,
          onBam: () => {
            let av = this.name.value;
            av.length < 2 ? ap.alert.tell(aa("帮会名字最少两个字")) : ap.actions.checkName(av);
          },
        }),
        b(ar, aa("输入帮会公告"), "mbh-vang", 211, 161, 585, 27),
        (this.notice = as("mbh-tb", 213, 200, 839, 118, 400, aa("在此输入公告"), !0)),
        b(ar, "Mô tả", "mbh-reu mbh-giua", 284, 352, 100, 27),
        b(ar, "Chọn hình", "mbh-reu mbh-giua", 580, 352, 100, 27),
        b(ar, "Chọn màu", "mbh-reu mbh-giua", 860.5, 352, 127, 27),
        b(ar, aa("输入帮旗名称"), "mbh-nhan mbh-giua", 202, 399, 264, 27),
        (this.flagName = as("mbh-giua mbh-co-ten", 202, 446, 264, 32, 24, aa("帮旗名字2-6字"))));
      let au = x(v("div", "mbh-co-loi"), { x: 200, y: 498, w: 268, h: 79 });
      (au.append(
        v("span", "", aa("初始帮旗为一级") + "\x20"),
        v("span", "mbh-xanh", "【" + aa("可不断升级") + "】"),
        v("span", "", "\x20" + aa("Party_createPanel#帮旗加成").replace(/\n/g, "\x20")),
      ),
        ar.append(au),
        y(ar, "co-khung", 530, 399, 200, 200),
        (this.flag = v("img", "mbh-co")),
        x(this.flag, { x: 540, y: 409, w: 180, h: 140 }),
        (this.flag.alt = ""),
        (this.flag.draggable = !1),
        ar.append(this.flag),
        y(ar, "o-trang", 599, 557, 64, 30),
        (this.pageText = b(ar, "1/4", "mbh-so mbh-ngoc mbh-giua", 599, 561, 64, 22)),
        (this.prev = v("button", "mbh-mui mbh-i mbh-i-mui-trai")),
        (this.next = v("button", "mbh-mui mbh-i mbh-i-mui-phai")));
      for (let [av, aw, ax] of [
        [this.prev, 505.75, -1],
        [this.next, 733.25, 1],
      ])
        ((av.type = "button"),
          x(av, { x: aw, y: 477.25, w: 21, h: 43.5 }),
          a2(av, 21, 43.5),
          av.addEventListener("click", () => !av.disabled && this.pickFlag(this.flagId + ax)),
          ar.append(av));
      (l({ kieu: "nho", chu: aa("颜色还原"), x: 859, y: 470, w: 130, h: 40, tat: !0, vao: ar }),
        b(ar, aa("Party_createPanel#建立帮会条件"), "mbh-phi", 191, 642.5, 740, 25),
        l({
          kieu: "nho",
          chu: aa("创建"),
          x: 946,
          y: 635,
          w: 122,
          h: 40,
          vao: ar,
          onBam: () => this.submit(),
        }),
        this.pickFlag(1),
        ap.store.on("nameok", (ay) => {
          this.p.visible &&
            ay.ok &&
            ap.say(aa("Banghui_BanghuiCreatPanelMediator#帮会名可以使用", ay.name), 0);
        }));
    }
    ["pickFlag"](ap) {
      ((this.flagId = Math.min(4, Math.max(1, ap))),
        ak(this.flag, 10 + this.flagId),
        (this.prev.disabled = this.flagId === 1),
        (this.next.disabled = this.flagId === 4),
        (this.pageText.textContent = this.flagId + "/4"));
    }
    ["submit"]() {
      let ap = this.env,
        aq = this.name.value,
        ar = this.notice.value,
        as = this.flagName.value;
      if (a9(aq) > 12 || a9(aq) < 2) {
        ap.alert.tell(aa("帮会名字不符合"));
        return;
      }
      if (ar.length === 0) {
        ap.alert.tell(aa("请输入公告"));
        return;
      }
      if (a9(as) > 12 || a9(as) < 2) {
        ap.alert.tell(aa("帮旗名字不符合"));
        return;
      }
      ap.actions.create(aq, ar, as, this.flagId);
    }
    ["done"]() {
      ((this.name.value = ""),
        (this.notice.value = ""),
        (this.flagName.value = ""),
        this.pickFlag(1),
        this.p.close());
    }
  },
  Ht = {
    "pop-dong": [457.5, 437.5],
    "pop-lenh": [451.5, 350.5],
    "pop-sl": [451.5, 289.5],
    "pop-ten": [445, 365],
    "nen-tc": [928.5, 491],
    "nen-doi": [787, 701],
    "nen-tg": [955.5, 712.5],
  };
function Z(ap, aq, ar, as, au) {
  let [av, aw] = Ht[ap];
  return { x: aq - (av - as) / 2, y: ar + au - aw, w: av, h: aw };
}
function A(ap, aq, ar, as, au, av) {
  let aw = x(v("div", "mcb-i mcb-i-" + aq), { x: ar, y: as, w: au, h: av });
  return (ap.append(aw), aw);
}
function Kt(ap) {
  return [].concat(ap).map((aq) => (typeof aq == "string" ? aq : aq.text));
}
function Et(ap, aq, ar, as, au, av, aw) {
  let ax = x(v("div", "mbh-t mcb-nhieu " + (ar || "")), { x: as, y: au, w: av, h: aw });
  for (let ay of Kt(aq)) ax.append(v("div", "", ay === "" ? "\u00a0" : ay));
  return (ap.append(ax), ax);
}
function Q(ap) {
  let aq = Y(ap),
    ar = aq.cs.querySelector(".mk-cs-tieu-de");
  return (ar && (ar.style.top = "-12.5px"), aq);
}
function Mt(ap, aq, ar, as, au, av, aw) {
  let ax = v("input", "mbh-o-go mbh-giua mcb-so-go");
  return (
    (ax.type = "text"),
    (ax.inputMode = "numeric"),
    (ax.maxLength = 15),
    (ax.autocomplete = "off"),
    ax.addEventListener("input", () => {
      let ay = ax.value.replace(/\D/g, "");
      ((ax.value = ay !== "" && Number(ay) > av() ? String(Math.floor(av())) : ay), aw && aw());
    }),
    H(ap, ax, aq, ar, as, au)
  );
}
var N = ["Bang Chủ Lệnh", "Thanh Long Lệnh", "Bạch Hổ Lệnh", "Chu Tước Lệnh", "Huyền Vũ Lệnh"],
  Bt = [
    ["玩家名字", 109, 127, "name", !1, 119, 107],
    ["等级", 236, 50, "level", !0, 249, 25],
    ["帮中职务", 286, 120, "rank", !1, 321.5, 51],
    [N[0], 406, 100, "t0", !0, 417.5, 49, 476.5],
    [N[1], 506, 100, "t1", !0, 517, 55, 577],
    [N[2], 606, 100, "t2", !0, 613.5, 57, 680.5],
    [N[3], 706, 100, "t3", !0, 708.5, 72, 785.5],
    [N[4], 806, 100, "t4", !0, 818, 48, 876],
    ["铜钱", 906, 130, "copper", !0, 915, 84, 1009],
    ["本帮贡献", 1036, 130, "contrib", !0, 1052.5, 72, 1134.5],
  ],
  At = 275,
  Tt = 79,
  Ct = 6;
function Wt(ap) {
  let aq = a6(ap)[0],
    ar = [...aq.matchAll(/(\d+) ([^,\d]+?Lệnh)/g)].map((aw) => [aw[2], aw[1]]),
    as = aq.match(/([\d.]+) đồng/);
  as && ar.push(["Tiền", as[1]]);
  let au = a3({ ten: "mcb-lop", z: 58 });
  au.dataset.stack = "none";
  let av = v("div", "mk-che");
  return (
    av.addEventListener("pointerdown", (aw) => {
      (aw.preventDefault(), au.remove());
    }),
    au.append(av),
    j({ x: 861, y: 225, w: 278, h: 215, kieu: "toi", vao: au }),
    b(au, aq.split(/\s\d/)[0], "mcb-bua-tieu", 881, 245, 238, 25),
    ar.forEach(([aw, ax], ay) => {
      let az = 270 + ay * 25;
      (au.append(x(v("div", "mcb-bua-dong"), { x: 881, y: az, w: 238, h: 25 })),
        b(au, aw, "mcb-bua-ten", 881, az, 170, 25),
        b(au, ax, "mbh-so mbh-trang mcb-bua-so", 1051, az + 1.5, aw === "Tiền" ? 57 : 55, 22));
    }),
    au
  );
}
var Dt = class {
    constructor(ap) {
      ((this.env = ap),
        (this.sortKey = ""),
        (this.per = 10),
        (this.pageNo = 1),
        (this.selected = -1));
      let aq = i({
        tieuDe: aa("帮会贡献"),
        x: 86,
        y: 51,
        w: 1108,
        h: 625,
        tieuDeW: 385,
        ten: "mcb-ch",
        onDong: () => ap.watch(),
      });
      this.p = w(aq, {
        onOpen: () => {
          ((this.pageNo = 1),
            (this.sortKey = ""),
            ap.bus.emit("audio:play", { id: "ui.open" }),
            ap.watch(),
            this.render());
        },
        onClose: () => {
          (ap.bus.emit("audio:play", { id: "ui.close" }), ap.watch());
        },
      });
      let ar = aq.el;
      (A(ar, "nen-ch", 94, 87, 1088, 579),
        b(ar, "Quỹ cống hiến", "mbh-ngoc mbh-giua", 560, 98, 156, 27),
        b(ar, "Chi tiết cống hiến", "mbh-ngoc mbh-giua", 553, 243, 170, 27),
        (this.tokens = [131, 236, 306, 376, 446].map((au) => {
          let av = e({ x: au, y: 152, co: 60 });
          return (ar.append(av.el), av);
        })),
        b(ar, aa("帮贡铜钱存量"), "mbh-nhan mbh-giua", 520, 146, 170, 27),
        (this.coin = x(v("div", "mcb-coin"), { x: 669, y: 152.5, w: 20, h: 14 })),
        ar.append(this.coin),
        (this.copper = b(ar, "", "mbh-ngoc", 694, 146, 110, 27)),
        l({
          kieu: "nho",
          chu: aa("贡献铜钱"),
          x: 554,
          y: 182,
          w: 130,
          h: 40,
          khe: { x: 32 },
          vao: ar,
          onBam: () => ap.panels.copper.show(),
        }),
        l({
          kieu: "nho",
          chu: aa("贡献令牌"),
          x: 716,
          y: 182,
          w: 130,
          h: 40,
          khe: { x: 32 },
          vao: ar,
          onBam: () => ap.panels.token.show(),
        }),
        l({
          kieu: "nho",
          chu: aa("兑换帮派扩展符"),
          x: 937,
          y: 182.5,
          w: 200,
          h: 39,
          vao: ar,
          onBam: () => ap.alert.ask(a6(ap.store.info, !0), () => ap.actions.charm()),
        }).addEventListener("contextmenu", (au) => {
          (au.preventDefault(), Wt(ap.store.info));
        }),
        (this.sorts = []));
      for (let [au, av, aw, ax, ay, az, aA, aB] of Bt) {
        let aC = x(v(ay ? "button" : "div", "mcb-dau"), { x: av, y: At, w: aw, h: Tt }),
          aD = x(v("span", "mcb-dau-chu", au.length > 8 || /Lệnh$/.test(au) ? au : aa(au)), {
            x: az - av,
            y: 0,
            w: aA,
            h: Tt,
          });
        if (
          (aC.append(aD),
          ay &&
            ((aC.type = "button"),
            aC.addEventListener("click", () => {
              ((this.sortKey = ax), this.render());
            }),
            aB != null))
        ) {
          let aE = x(v("i", "mbh-i mbh-i-xuong mcb-dau-mui"), { x: aB - av, y: 35, w: 20, h: 10 });
          (aC.append(aE), this.sorts.push({ field: ax, mui: aE }));
        }
        ar.append(aC);
      }
      ((this.area = h({
        x: 109,
        y: 360,
        w: 1057 + f + 4,
        h: 200,
        dongCao: 36,
        khe: 5,
        vao: ar,
        veDong: (aF, aG, aH) => this.veDong(aF, aG, aH),
      })),
        this.area.el.classList.add("mbh-vuot"),
        b(ar, aa("每页"), "mbh-nhan", 1035, 573, 40, 27),
        S({
          vao: ar,
          x: 1077,
          y: 573,
          w: 90,
          ds: af().map((aF) => ({ id: aF.id, text: String(aF.id) })),
          chon: 10,
          onChon: (aF) => {
            ((this.per = aF), (this.pageNo = 1), (this.sortKey = ""), this.render());
          },
        }),
        (this.pager = K(
          ar,
          568,
          574.5,
          () => this.turn(-1),
          () => this.turn(1),
          157.5,
        )),
        b(ar, aa("个人当前剩余帮贡值") + ":", "mbh-ngoc", 119, 618, 175, 27),
        (this.gong = b(ar, "", "mbh-so mbh-cam mbh-giua", 301, 620.5, 168, 22)),
        (b(
          ar,
          "【" + aa("个人帮贡可用于学习帮会武学") + "】",
          "mbh-xanh mbh-giua",
          633,
          618,
          400,
          27,
        ).style.fontWeight = "400"));
      let as = ap.store;
      (as.on("info", () => this.p.visible && this.render()),
        as.on("members", () => {
          ((this.sortKey = ""), this.p.visible && this.render());
        }),
        as.on("self", () => this.p.visible && this.render()));
    }
    get ["needs"]() {
      return ["info", "members"];
    }
    ["all"]() {
      let ap = this.env.store.members;
      if (!ap) return [];
      let aq = a7.map((ar) => ap.tokens.indexOf(ar));
      return ap.list.map((ar) => {
        let as = {
          id: ar.id,
          name: ar.name,
          level: ar.level,
          rank: ar.rank,
          copper: ar.copper,
          contrib: ar.contrib,
        };
        return (
          aq.forEach((au, av) => {
            as["t" + av] = au >= 0 ? ar.tokens[au] : 0;
          }),
          as
        );
      });
    }
    ["pages"]() {
      return Math.max(1, Math.ceil(this.all().length / this.per));
    }
    ["turn"](ap) {
      ((this.pageNo = Math.min(this.pages(), Math.max(1, this.pageNo + ap))),
        (this.sortKey = ""),
        this.render());
    }
    ["veDong"](ap, aq, ar) {
      (ar.classList.add("mbh-dong"),
        ar.classList.toggle("mbh-chon", ap.id === this.selected),
        z(ar, Bt, 109, [
          [ac(ap.name), "mbh-vang"],
          [String(ap.level), "mbh-so mbh-ngoc"],
          [ad(ap.rank), "mbh-vang"],
          ...[0, 1, 2, 3, 4].map((as) => [String(ap["t" + as]), "mbh-so mbh-vang"]),
          [String(ap.copper), "mbh-so mbh-vang-to"],
          [String(ap.contrib), "mbh-so mbh-vang-to"],
        ]),
        (ar.dataset.vlTap = "1"),
        (ar.onclick = () => {
          ((this.selected = ap.id),
            this.area.rows.forEach((as) => as.classList.toggle("mbh-chon", as === ar)));
        }));
    }
    ["render"]() {
      let ap = this.env.store,
        aq = ap.info,
        ar = new Map((aq && aq.stock ? aq.stock : []).map((av) => [av.item, av])),
        as = ar.get(a8);
      ((this.coin.style.backgroundImage = 'url("' + ai + "\x22)"),
        (this.copper.textContent = String(as ? as.count : 0)),
        a7.forEach((av, aw) => {
          let ax = ar.get(av),
            ay = ax ? ax.count : 0,
            az = this.tokens[aw];
          (az.datDo({
            hinh: aj(this.env.actions.itemIconOf(av)),
            so: ay === 0 ? "" : ay,
            tat: ay === 0,
          }),
            al(az.el, () => ({ id: av, count: Math.max(ay, 1) })));
        }),
        (this.gong.textContent = String(ap.self.gong)),
        (this.pageNo = Math.min(this.pages(), Math.max(1, this.pageNo))));
      let au = this.all().slice((this.pageNo - 1) * this.per, this.pageNo * this.per);
      if (this.sortKey) {
        let av = this.sortKey;
        au.sort((aw, ax) => (Number(ax[av]) || 0) - (Number(aw[av]) || 0));
      }
      (this.sorts.forEach((aw) => aw.mui.classList.toggle("mbh-i-len", aw.field === this.sortKey)),
        this.area.datDs(au, !0),
        this.pager.dat(this.pageNo, this.pages()));
    }
  },
  St = class {
    constructor(ap) {
      ((this.env = ap), (this.have = 0));
      let aq = Z("pop-dong", 440, 165, 450, 426),
        ar = Q({
          x: aq.x,
          y: aq.y,
          w: aq.w,
          h: aq.h,
          nen: "pop-dong",
          tieuDe: aa("帮贡"),
          tieuDeW: 268,
          dong: { x: 850, y: 129 },
          modal: !0,
        });
      this.p = w(ar);
      let as = ar.el;
      (A(as, "nen-dong", 460, 212, 410, 195),
        b(
          as,
          aa("Party_contribute_copperPanel#您的背包中拥有铜币").trim(),
          "mbh-vang mbh-giua",
          565,
          217,
          199,
          27,
        ));
      let au = x(v("div", "mcb-tien"), { x: 629, y: 253, w: 185, h: 30 });
      ((this.coin = v("div", "mcb-coin")),
        (this.copper = v("span", "mbh-so mbh-trang", "0")),
        au.append(this.coin, this.copper),
        as.append(au),
        b(
          as,
          aa("Party_contribute_copperPanel#您希望贡献多少到帮贡仓库"),
          "mbh-vang mbh-giua",
          535,
          293,
          259,
          27,
        ),
        (this.sub = l({
          kieu: "tru",
          x: 474,
          y: 348,
          w: 45,
          h: 39,
          khe: { x: 24 },
          vao: as,
          onBam: () => this.stepDown(),
        })),
        (this.amount = Mt(as, 529, 348, 132, 39, () => this.have)),
        this.amount.addEventListener("keydown", (av) => av.key === "Enter" && this.submit()),
        (this.sum = l({
          kieu: "cong",
          x: 671,
          y: 348,
          w: 45,
          h: 39,
          khe: { x: 24 },
          vao: as,
          onBam: () => this.stepUp(),
        })),
        (this.max = l({
          kieu: "nho",
          chu: "MAX",
          x: 726,
          y: 348,
          w: 130,
          h: 40,
          khe: { x: 10 },
          vao: as,
          onBam: () => {
            this.amount.value = String(Math.floor(this.have));
          },
        })),
        Et(
          as,
          ab("Party_contribute_copperPanel#每捐献30万铜币增加贡献值1"),
          "mcb-goi-y",
          486,
          418,
          380,
          77,
        ),
        (this.ok = l({
          kieu: "to",
          chu: aa("确定"),
          x: 460,
          y: 506,
          w: 200,
          h: 65,
          khe: { x: 10 },
          vao: as,
          onBam: () => this.submit(),
        })),
        l({
          kieu: "to",
          chu: aa("取消"),
          x: 670,
          y: 506,
          w: 200,
          h: 65,
          khe: { x: 10 },
          vao: as,
          onBam: () => this.p.close(),
        }));
    }
    ["value"]() {
      let ap = Number(this.amount.value);
      return Number.isFinite(ap) ? ap : 0;
    }
    ["stepDown"]() {
      let ap = this.value();
      ap > 10000 && (this.amount.value = String(ap - 10000));
    }
    ["stepUp"]() {
      let ap = this.value();
      ap + 10000 < this.have && (this.amount.value = String(ap + 10000));
    }
    ["setHave"](ap) {
      ((this.have = Math.max(0, Number(ap) || 0)),
        (this.copper.textContent = String(Math.floor(this.have))),
        (this.coin.style.backgroundImage = 'url("' + ai + "\x22)"));
      let aq = this.have < 10000;
      (this.sub.datTat(aq),
        this.max.datTat(aq),
        this.ok.datTat(aq),
        this.sum.datTat(this.have < 20000));
    }
    ["show"]() {
      let ap = this.env.game.attr;
      (this.setHave(ap ? ap.copper : 0), (this.amount.value = "10000"), this.p.open());
    }
    ["submit"]() {
      if (this.ok.disabled) return;
      let ap = this.value();
      (this.p.close(), this.env.actions.donate(ap));
    }
  },
  V = null;
function $t(ap) {
  if (!V) {
    let aq = Z("pop-sl", 398, 215, 444, 278),
      ar = { max: 1, xong: null, kq: null },
      as = Q({
        x: aq.x,
        y: aq.y,
        w: aq.w,
        h: aq.h,
        nen: "pop-sl",
        tieuDe: "Số lượng",
        tieuDeW: 268,
        dong: { x: 801, y: 185 },
        modal: !0,
        onDong: () => {
          let ay = ar.xong;
          ((ar.xong = null), ay && ay(ar.kq));
        },
      }),
      au = as.el;
    (A(au, "nen-sl", 414, 269, 410, 119),
      b(au, "Nhập số lượng vật phẩm muốn đặt", "mcb-goi-y mcb-giua", 424, 293, 390, 25));
    let av = Mt(au, 483, 338, 132, 39, () => ar.max),
      aw = (ay) => {
        av.value = String(Math.min(ar.max, Math.max(1, ay)));
      },
      ax = () => Number(av.value) || 1;
    (l({
      kieu: "tru",
      x: 428,
      y: 338,
      w: 45,
      h: 39,
      khe: { x: 24 },
      vao: au,
      onBam: () => aw(ax() - 1),
    }),
      l({
        kieu: "cong",
        x: 625,
        y: 338,
        w: 45,
        h: 39,
        khe: { x: 24 },
        vao: au,
        onBam: () => aw(ax() + 1),
      }),
      l({
        kieu: "nho",
        chu: "MAX",
        x: 680,
        y: 338,
        w: 130,
        h: 40,
        khe: { x: 10 },
        vao: au,
        onBam: () => aw(ar.max),
      }),
      l({
        kieu: "to",
        chu: aa("确定贡献"),
        x: 414,
        y: 408,
        w: 200,
        h: 65,
        khe: { x: 10 },
        vao: au,
        onBam: () => {
          let ay = ax();
          ay >= 1 && ay <= ar.max && ((ar.kq = ay), as.dong());
        },
      }),
      l({
        kieu: "to",
        chu: aa("取消"),
        x: 624,
        y: 408,
        w: 200,
        h: 65,
        khe: { x: 10 },
        vao: au,
        onBam: () => as.dong(),
      }),
      (V = { st: ar, win: as, o: av }));
  }
  return new Promise((ay) => {
    let { st: az, win: aA, o: aB } = V;
    ((az.max = Math.max(1, ap)),
      (az.kq = null),
      (az.xong = ay),
      (aB.value = String(az.max)),
      aA.hien());
  });
}
var Nt = class {
  constructor(ap) {
    ((this.env = ap), (this.stacks = []), (this.picking = !1));
    let aq = Z("pop-lenh", 399, 149, 444, 339),
      ar = Q({
        x: aq.x,
        y: aq.y,
        w: aq.w,
        h: aq.h,
        nen: "pop-lenh",
        tieuDe: aa("帮贡"),
        tieuDeW: 250,
        dong: { x: 800, y: 113 },
        onDong: () => this.onClose(),
      });
    ((this.win = ar), (this.p = w(ar, { onClose: () => this.onClose() })));
    let as = ar.el;
    (Et(
      as,
      ab("Party_contribute_tokenPanel#请放入您希望贡献到帮贡仓库中的令牌"),
      "mcb-goi-y mcb-giua",
      418,
      193,
      405,
      77,
    ),
      A(as, "dai-lenh", 418.5, 290, 404, 83),
      (this.slots = [0, 1, 2, 3, 4, 5].map((au) => {
        let av = e({ x: 428.8 + 65.1 * au, y: 302.7, co: 60, onBam: () => this.remove(au) });
        return (as.append(av.el), av);
      })),
      l({
        kieu: "to",
        chu: aa("放入令牌"),
        x: 415.5,
        y: 403,
        w: 200,
        h: 65,
        khe: { x: 10 },
        vao: as,
        onBam: () => this.startPick(),
      }),
      (this.ok = l({
        kieu: "to",
        chu: aa("确定贡献"),
        x: 625.5,
        y: 403,
        w: 200,
        h: 65,
        khe: { x: 10 },
        vao: as,
        onBam: () => this.submit(),
      })),
      (this.pickOwner = "guild-token"),
      (this.pickBag = (au) => (this.picking && this.p.visible ? this.put(au) : !1)),
      this.render());
  }
  ["onClose"]() {
    (this.stopPick(), (this.stacks = []), this.render());
  }
  ["show"]() {
    (this.openBag(), this.p.open());
  }
  ["openBag"]() {
    let ap = this.env.game.items;
    ap && ap.bag && typeof ap.bag.open == "function" && ap.bag.open();
  }
  ["startPick"]() {
    let ap = this.env.game.items;
    !ap ||
      !ap.picker ||
      (this.openBag(),
      !this.picking &&
        ((this.picking = !0),
        ap.picker.acquire(this.pickOwner, this.pickBag, () => this.losePick()),
        this.env.ui.classList.add("gd-pick-token")));
  }
  ["losePick"]() {
    ((this.picking = !1), this.env.ui.classList.remove("gd-pick-token"));
  }
  ["stopPick"]() {
    let ap = this.env.game.items;
    (ap && ap.picker && ap.picker.release(this.pickOwner),
      (this.picking = !1),
      this.env.ui.classList.remove("gd-pick-token"));
  }
  ["put"](ap) {
    let aq = this.env,
      ar = aq.game.items.store.slots.get(ap);
    return (
      ar &&
        (this.stacks.length >= Ct
          ? aq.say(aa("Banghui_BangqiBanggongPanelMediator#同时最多贡献6组令牌"))
          : a7.includes(ar.id)
            ? this.stacks.some((as) => as.slot === ap) ||
              $t(ar.count).then((as) => {
                (as &&
                  this.p.visible &&
                  this.stacks.length < Ct &&
                  !this.stacks.some((au) => au.slot === ap) &&
                  (this.stacks.push({ slot: ap, id: ar.id, count: as }), this.render()),
                  this.p.visible && this.p.open());
              })
            : aq.say("Không phải lệnh bài, không thể cống hiến")),
      !0
    );
  }
  ["remove"](ap) {
    this.stacks[ap] && (this.stacks.splice(ap, 1), this.render());
  }
  ["render"]() {
    (this.slots.forEach((ap, aq) => {
      let ar = this.stacks[aq];
      (ap.datDo(ar ? { hinh: aj(this.env.actions.itemIconOf(ar.id)), so: ar.count } : {}),
        ar && al(ap.el, () => ({ id: ar.id, count: ar.count })));
    }),
      this.ok.datTat(this.stacks.length === 0));
  }
  ["submit"]() {
    if (this.stacks.length === 0) return;
    let ap = new Map();
    for (let aq of this.stacks) ap.set(aq.id, (ap.get(aq.id) || 0) + aq.count);
    (this.env.actions.donateTokens([...ap.entries()].map(([ar, as]) => ({ item: ar, count: as }))),
      this.p.close());
  }
};
export {
  y as a,
  b,
  ft as c,
  xt as d,
  w as e,
  Y as f,
  U as g,
  Gt as h,
  Rt as i,
  H as j,
  S as k,
  K as l,
  Pt as m,
  z as n,
  Ot as o,
  wt as p,
  Lt as q,
  Z as r,
  A as s,
  Et as t,
  Dt as u,
  St as v,
  Nt as w,
};
