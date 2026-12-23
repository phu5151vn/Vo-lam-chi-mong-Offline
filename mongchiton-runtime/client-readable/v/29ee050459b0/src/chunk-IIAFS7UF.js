import {
  a as f,
  b as h,
  c as i,
  d as l,
  e as m,
  f as n,
  g as o,
  h as p,
  i as r,
} from "./chunk-NDB5GIWL.js";
import { e as s } from "./chunk-3P34ON5Y.js";
import { a as t } from "./chunk-4STKYQAT.js";
import { f as u, k as z } from "./chunk-FFIQRTQH.js";
import { a as B, c as E } from "./chunk-UHNAHVYH.js";
import { m as H } from "./chunk-PI46AC43.js";
import { d as K } from "./chunk-77CHULEZ.js";
import { g as O } from "./chunk-6S6PL2M7.js";
import { i as a0 } from "./chunk-ENOQP7AN.js";
import { j as a1, k as a2 } from "./chunk-CHBC6OTK.js";
import { x as a3 } from "./chunk-DUIZS5LM.js";
var D = Object.freeze({
    DckView: 760,
    DckLearn: 761,
    DuguView: 762,
    DuguLearn: 763,
    DuguHidden: 764,
    DuguAura: 765,
    Gl18View: 766,
    Gl18Learn: 767,
    Gl18Mix: 768,
    Look: 769,
    GM: 775,
    TtkView: 776,
    TtkLearn: 777,
    TtkTick: 736,
    CkView: 1562,
    CkTrain: 1563,
    CkLearn: 1564,
    CaView: 1970,
    CaLearn: 1971,
    CaHidden: 1972,
    JyView: 730,
    JyLearn: 731,
    JyHidden: 732,
    JyAura: 733,
    PlView: 1184,
    PlLearn: 1185,
    PlUse: 1186,
  }),
  An = Object.freeze({
    DckState: 770,
    DuguState: 771,
    Gl18State: 772,
    Result: 773,
    Look: 774,
    TtkState: 778,
    TtkTable: 779,
    CkState: 1565,
    CkTable: 1566,
    CaState: 1973,
    CaTable: 1974,
    JyState: 734,
    JyTable: 735,
    PlState: 1187,
    PlTable: 1188,
  }),
  mt = 1,
  On = 4,
  xt = 0,
  I = 1,
  bt = 2,
  Qt = 1,
  Jt = 2,
  Wt = 1,
  Zt = 2,
  te = 4,
  ee = 1,
  ne = 1,
  ie = 1,
  se = 2,
  oe = 4,
  ae = 1,
  he = 2,
  le = 4,
  ce = 16,
  re = 32,
  de = 64,
  Tt = 4;
function Nn(a4) {
  let a5 = a4.u8(),
    a6 = a4.i32(),
    a7 = a4.i32(),
    a8 = a4.u8();
  return {
    grade: a5,
    lucky: a6,
    jiyuan: a7,
    bless: (a8 & Qt) !== 0,
    hoatHuyet: (a8 & Jt) !== 0,
    hoatHuyetSeconds: a4.i32(),
    have: a4.i32(),
  };
}
function In(a4) {
  let a5 = a4.u8(),
    a6 = a4.i32(),
    a7 = a4.u8();
  return {
    grade: a5,
    lucky: a6,
    hidden: (a7 & ne) !== 0,
    aura: (a7 & se) !== 0,
    canAura: (a7 & oe) !== 0,
    have: a4.i32(),
    zhenqi: a4.i32(),
    ticketUp: a4.i32(),
    ticketDown: a4.i32(),
  };
}
function Un(a4) {
  let a5 = a4.u8(),
    a6 = a4.i32(),
    a7 = a4.u8(),
    a8 = a4.i32(),
    a9 = [];
  for (let aa = 0; aa < Tt; aa++) a9.push(a4.i32());
  return {
    grade: a5,
    lucky: a6,
    unlock: a7,
    mainSkill: a8,
    mix: a9,
    ready: a4.u8() === 1,
    have: a4.i32(),
  };
}
function $n(a4) {
  return { manual: a4.u8(), op: a4.u8(), status: a4.u8(), lucky: a4.i32(), jiyuan: a4.i32() };
}
function Hn(a4) {
  let a5 = {
    manual: a4.u8(),
    roleId: a4.i32(),
    name: a4.str(),
    grade: a4.u8(),
    flags: a4.u8(),
    mainSkill: a4.i32(),
    mix: [],
  };
  for (let a6 = 0; a6 < Tt; a6++) a5.mix.push(a4.i32());
  return a5;
}
function Dn(a4) {
  let a5 = a4.u8(),
    a6 = a4.i32(),
    a7 = a4.u8();
  return {
    grade: a5,
    lucky: a6,
    ...ue(a7),
    chanKinh: a4.i32(),
    have: a4.i32(),
    dac: a4.i32() >>> 0,
    tick: a4.u8(),
    no: a4.u8(),
  };
}
var En = 1,
  Rn = 2;
function ue(a4) {
  return { active: (a4 & Wt) !== 0, double: (a4 & Zt) !== 0, tamPhap: (a4 & te) !== 0 };
}
function Gn(a4) {
  let a5 = { level: a4.i32(), intro: a4.str(), skills: [], rows: [] };
  for (let a9 = 0; a9 < 2; a9++) a5.skills.push({ id: a4.i32(), name: a4.str(), icon: a4.i32() });
  let a6 = [
    "activateItem",
    "chanKinhItem",
    "chanKinhMax",
    "chanKinhAttack",
    "chanKinhDefence",
    "chanKinhSkill",
    "chanKinhPower",
    "doubleItem",
    "tamPhapItem",
    "tamPhapAttack",
    "tamPhapDefence",
    "tamPhapHp",
    "tamPhapCrit",
    "tamPhapDodge",
    "tamPhapSkill",
  ];
  for (let aa of a6) a5[aa] = a4.i32();
  let a7 = a4.u8();
  for (let ab = 0; ab < a7; ab++) {
    let ac = {
      id: ab + 1,
      name: a4.str(),
      desc: a4.str(),
      rate: a4.u8(),
      luckyMax: a4.i32(),
      item: a4.i32(),
      itemName: a4.str(),
      itemIcon: a4.i32(),
    };
    for (let ad of ["itemCount", "attack", "defence", "hp", "mp", "sp", "chienY", "voThan"])
      ac[ad] = a4.i32();
    a5.rows.push(ac);
  }
  a5.specials = [];
  let a8 = a4.u8();
  for (let af = 0; af < a8; af++) {
    let ag = {
      bit: a4.u8(),
      item: a4.i32(),
      needItem: a4.i32(),
      label: a4.str(),
      labelOff: a4.str(),
      red: a4.u8() === 1,
      tip: a4.str(),
    };
    for (let ah of ["attack", "defence", "hp", "crit", "dodge", "skill"]) ag[ah] = a4.i32();
    ((ag.topX2 = a4.u8() === 1), a5.specials.push(ag));
  }
  return (
    (a5.showPeak = a4.u8() === 1),
    (a5.dacSkills = [0, 1].map(() => ({
      id: a4.i32(),
      item: a4.i32(),
      name: a4.str(),
      icon: a4.i32(),
    }))),
    (a5.noMax = a4.u8()),
    (a5.hnPos = a4.i32()),
    (a5.hnSlot = a4.u8()),
    (a5.tickItems = [a4.i32(), a4.i32()]),
    a5
  );
}
function Pn(a4) {
  return {
    tier: a4.u8(),
    seg: a4.u8(),
    exp: a4.i32(),
    lucky: a4.i32(),
    haveSpeed: a4.i32(),
    haveBook: a4.i32(),
    haveDirect: a4.i32(),
    chanNguyen: a4.i32(),
    dac: a4.i32() >>> 0,
  };
}
function Kn(a4) {
  let a5 = {
    level: a4.i32(),
    segCount: a4.u8(),
    segExp: a4.i32(),
    speedExp: a4.i32(),
    items: {},
    rows: [],
  };
  for (let a8 of ["speed", "book", "direct"])
    a5.items[a8] = { id: a4.i32(), name: a4.str(), icon: a4.i32() };
  ((a5.intro = a4.str()),
    (a5.learnDesc = a4.str()),
    (a5.skill = {
      id: a4.i32(),
      name: a4.str(),
      icon: a4.i32(),
      cooldown: a4.i32(),
      mp: a4.i32(),
      desc: a4.str(),
    }));
  let a6 = a4.u8();
  for (let a9 = 0; a9 < a6; a9++) {
    let aa = { id: a9 + 1 };
    for (let ab of [
      "attack",
      "defence",
      "crit",
      "dodge",
      "hp",
      "mp",
      "sp",
      "itemCount",
      "rate",
      "luckyMax",
    ])
      aa[ab] = a4.i32();
    a5.rows.push(aa);
  }
  ((a5.skill.fromTier = a4.i32()),
    (a5.skill.tierPct = a4.i32()),
    (a5.skill.pvpPct = a4.i32()),
    (a5.chanNguyen = { item: a4.i32(), name: a4.str(), label: a4.str(), tip: a4.str() }));
  for (let ac of ["max", "attack", "defence", "skill", "power"]) a5.chanNguyen[ac] = a4.i32();
  a5.specials = [];
  let a7 = a4.u8();
  for (let ad = 0; ad < a7; ad++) {
    let af = {
      bit: a4.u8(),
      item: a4.i32(),
      name: a4.str(),
      needTier: a4.i32(),
      needItem: a4.i32(),
      label: a4.str(),
      tip: a4.str(),
    };
    for (let ag of ["attack", "defence", "hp", "crit", "dodge", "skill"]) af[ag] = a4.i32();
    a5.specials.push(af);
  }
  return a5;
}
function jn(a4) {
  let a5 = a4.u8(),
    a6 = a4.i32(),
    a7 = a4.u8();
  return {
    grade: a5,
    lucky: a6,
    hidden: (a7 & ie) !== 0,
    have: a4.i32(),
    ticketUp: a4.i32(),
    ticketDown: a4.i32(),
    pts: [a4.i32(), a4.i32(), a4.i32(), a4.i32()],
  };
}
function Fn(a4) {
  let a5 = {
    level: a4.i32(),
    label: a4.str(),
    intro: a4.str(),
    ticketNeed: a4.i32(),
    hiddenPoints: a4.i32(),
    tickets: [],
    rows: [],
  };
  for (let a7 = 0; a7 < 2; a7++) a5.tickets.push({ id: a4.i32(), name: a4.str(), icon: a4.i32() });
  a5.thanTrao = { id: a4.i32(), name: a4.str(), icon: a4.i32(), note: a4.str(), desc: a4.str() };
  let a6 = a4.u8();
  for (let a8 = 0; a8 < a6; a8++) {
    let a9 = { id: a8 + 1, name: a4.str(), cond: a4.str() };
    ((a9.degree = { text: a4.str(), color: a4.str() }),
      (a9.reward = { text: a4.str(), color: a4.str() }),
      (a9.desc = a4.str()));
    for (let aa of ["skill", "icon", "attack", "defence", "hp", "mp", "sp", "item"])
      a9[aa] = a4.i32();
    ((a9.itemName = a4.str()),
      (a9.itemIcon = a4.i32()),
      (a9.itemCount = a4.i32()),
      (a9.rate = a4.u8()),
      (a9.luckyMax = a4.i32()),
      a5.rows.push(a9));
  }
  return ((a5.shop = a4.u8() === 1), a5);
}
function fe(a4) {
  return {
    hidden: (a4 & ae) !== 0,
    aura: (a4 & he) !== 0,
    canAura: (a4 & le) !== 0,
    cuc: (a4 & ce) !== 0,
    thienTon: (a4 & re) !== 0,
    hoThe: (a4 & de) !== 0,
  };
}
function Vn(a4) {
  let a5 = a4.u8(),
    a6 = a4.i32(),
    a7 = a4.u8();
  return {
    grade: a5,
    lucky: a6,
    ...fe(a7),
    chanNguyen: a4.i32(),
    have: a4.i32(),
    zhenqi: a4.i32(),
    ticketUp: a4.i32(),
    ticketDown: a4.i32(),
  };
}
function qn(a4) {
  let a5 = {
    level: a4.i32(),
    ticketNeed: a4.i32(),
    hiddenPoints: a4.i32(),
    ticketUp: a4.i32(),
    ticketDown: a4.i32(),
    extras: [],
    rows: [],
    items: [],
  };
  for (let a7 of [a5.ticketUp, a5.ticketDown])
    a5.items.push({ id: a7, name: a4.str(), icon: a4.i32() });
  for (let a8 = 0; a8 < 4; a8++) {
    let a9 = { id: a4.i32(), name: a4.str() };
    for (let aa of ["attack", "defence", "hp", "crit", "dodge", "skill", "extra", "power"])
      a9[aa] = a4.i32();
    a5.extras.push(a9);
  }
  let a6 = a4.u8();
  for (let ab = 0; ab < a6; ab++) {
    let ac = { id: ab + 1, name: a4.str() };
    for (let af of ["effect", "icon", "attack", "defence", "hp", "mp", "sp", "luckyMax", "item"])
      ac[af] = a4.i32();
    let ad = { id: ac.item, name: a4.str(), icon: a4.i32() };
    (a5.items.push(ad),
      (ac.itemCount = a4.i32()),
      (ac.zhenqi = a4.i32()),
      (ac.rateShow = a4.i32()));
    for (let ag of ["degree", "degreeXj", "richLevel"])
      ac[ag] = { text: a4.str(), color: a4.str() };
    ((ac.subDesc = a4.str()), (ac.mainDesc = a4.str()), a5.rows.push(ac));
  }
  a5.skill = {};
  for (let ah of ["rate", "ms", "cutPerSec", "floor", "cdMs", "reflectCut"])
    a5.skill[ah] = a4.i32();
  return a5;
}
function Yn(a4) {
  let a5 = a4.u8(),
    a6 = a4.i32(),
    a7 = a4.u8();
  return { grade: a5, lucky: a6, use: (a7 & ee) !== 0, chanNguyen: a4.i32(), have: a4.i32() };
}
function zn(a4) {
  let a5 = {
    level: a4.i32(),
    intro: a4.str(),
    skillId: a4.i32(),
    skillName: a4.str(),
    skillIcon: a4.i32(),
    skillDesc: a4.str(),
    rows: [],
  };
  for (let a7 of ["chanNguyenItem", "chanNguyenMax", "chanNguyenAttack", "chanNguyenSkill"])
    a5[a7] = a4.i32();
  let a6 = a4.u8();
  for (let a8 = 0; a8 < a6; a8++) {
    let a9 = {
      id: a8 + 1,
      name: a4.str(),
      rate: a4.u8(),
      luckyMax: a4.i32(),
      item: a4.i32(),
      itemName: a4.str(),
      itemIcon: a4.i32(),
    };
    for (let aa of ["itemCount", "attack", "defence", "hp", "mp", "sp"]) a9[aa] = a4.i32();
    a5.rows.push(a9);
  }
  return a5;
}
var pe = 1000,
  at = 272,
  ge = 500,
  ke = () =>
    typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
function me(a4) {
  let a5 = a4.filter(Boolean);
  return {
    running: () => a5.some((a6) => a6.playState === "running"),
    reverse: () => a5.forEach((a6) => a6.reverse()),
    done: Promise.all(
      a5.map((a6) =>
        a6.finished.then(
          () => !0,
          () => !1,
        ),
      ),
    ).then((a6) => a6.every(Boolean)),
    cancel: () => a5.forEach((a6) => a6.cancel()),
  };
}
function xe(a4, a5) {
  let a6 = a4.root,
    a7 = a6.parentNode,
    a8 = a6.offsetLeft,
    a9 = a7.offsetWidth - (a8 - at),
    aa = { left: a8 - at + "px", clipPath: "inset(0 0 0 " + a9 + "px)" },
    ab = { left: a8 + "px", clipPath: "inset(0 0 0 " + (a9 - at) + "px)" };
  return me([
    a6.animate(a5 ? [aa, ab] : [ab, aa], { duration: pe, easing: "ease-in-out", fill: "both" }),
  ]);
}
var be = {
    jiyuan: "Lĩnh ngộ điểm cơ duyên",
    lucky: "Chúc phúc lĩnh ngộ",
    desc: "Miêu tả chiêu thức",
    start: "Bắt đầu",
    auto: "Tự động",
    stop: "Ngừng",
    direct: "Lĩnh ngộ",
    buy: "Mua",
    dan: "Dùng Tử Hà Thăng Đơn",
    danTip:
      "Sau khi dùng [Tử Hà Thăng Đơn], nhấp chọn [Mở lĩnh ngộ]\ncó thể trực tiếp lĩnh ngộ cấp tùy ý của [Tử Hà Thần Công]",
    luckyUp: "Chúc phúc +",
    jiyuanUp: "Điểm cơ duyên+",
    autoOn: "Đã bắt đầu tự lĩnh ngộ!",
    autoOff: "Đã ngừng tự lĩnh ngộ!",
    caCloseAsk: [
      "Nhắc nhở:",
      "Cấp Cửu Âm Chân Kinh lĩnh ngộ thất bại sẽ tăng điểm chúc phúc nhất định;",
      "Điểm chúc phúc càng cao thì tỷ lệ nâng cấp thành công lần sau càng cao.",
    ],
    caCloseOk: "Đóng giao diện",
    caCloseCancel: "Tiếp tục lĩnh ngộ",
    directTip:
      "Khi điểm cơ duyên đạt giới hạn, có thể Lĩnh ngộ chiêu thức hiện tại, đồng thời mất điểm cơ duyên và điểm chúc phúc",
    autoAsk: [
      "Muốn tự động dùng Đạo cụ lĩnh ngộ trong túi để nâng cấp chiêu thức không?",
      "",
      "Hệ thống sẽ tự động dừng khi:",
      "1.Đạo cụ nâng cấp trong túi đã dùng hết",
      "2. Lĩnh ngộ thành công chiêu thức này",
      "3. Nhấp nút Ngừng lĩnh ngộ hoặc đóng giao diện Lĩnh ngộ",
    ],
    directAsk: [
      "Muốn lĩnh ngộ trực tiếp chiêu thức không?",
      "1. Lĩnh ngộ trực tiếp sẽ không tiêu hao bất kỳ đạo cụ, và nhất định thành công.",
      "2. Sau khi thành công sẽ mất điểm cơ duyên và điểm chúc phúc hiện tại.",
    ],
  },
  Te = {
    lm: {
      lucky: "Tu luyện điểm chúc phúc",
      desc: "Tu luyện",
      start: "Bắt đầu luyện",
      auto: "Tự tu luyện",
      stop: "Dừng tu luyện",
      autoAsk: [
        "Tự dùng đạo cụ tu luyện trong túi để luyện chiêu này không?",
        "",
        "Khi gặp tình trạng sau sẽ tự dừng quá trình thăng cấp:",
        "1.Đạo cụ tu luyện trong túi đã hết",
        "2. Luyện thành công chiêu này",
        "3. Nhấp nút dừng hoặc đóng giao diện tu luyện",
      ],
    },
  },
  wt = {
    dck: {
      jiyuan: [
        [
          "kf-blue20",
          "Lĩnh ngộ thành công hoặc thất bại, đều sẽ tăng điểm cơ duyên, sau khi tích lũy đến giới hạn, có thể lĩnh ngộ trực tiếp chiêu thức.",
        ],
        ["kf-red", "Sau khi sử dụng lĩnh ngộ trực tiếp chiêu thức, điểm cơ"],
      ],
      lucky: [
        [
          "kf-blue20",
          "Lĩnh ngộ thất bại sẽ tăng điểm chúc phúc nhất định. Điểm chúc phúc càng cao xác suất nâng cấp thành công càng lớn",
        ],
      ],
    },
    dugu: {
      lucky: [
        [
          "kf-blue20",
          "Lĩnh ngộ thất bại sẽ tăng điểm chúc phúc nhất định;\nđiểm chúc phúc càng cao xác suất nâng cấp thành công càng lớn",
        ],
      ],
    },
    jy: {
      lucky: [
        [
          "kf-blue20",
          "Lĩnh ngộ thất bại sẽ tăng điểm chúc phúc nhất định;\nđiểm chúc phúc càng cao xác suất nâng cấp thành công càng lớn",
        ],
      ],
    },
    gl18: {
      lucky: [
        [
          "kf-blue20",
          "Lĩnh ngộ thất bại sẽ tăng điểm Chúc phúc nhất định;\nđiểm Chúc phúc càng cao xác suất nâng cấp thành công ở lần sau càng cao",
        ],
      ],
    },
    ttk: {
      lucky: [
        ["kf-blue20", "Lĩnh ngộ thất bại sẽ tăng điểm chúc phúc\n"],
        ["kf-blue20", "Điểm chúc phúc càng cao tỷ lệ lĩnh ngộ thành công lần sau càng cao."],
      ],
    },
    lm: {
      lucky: [
        [
          "kf-blue20",
          "Tu luyện thất bại sẽ tăng điểm chúc phúc\nChúc phúc càng cao tỷ lệ thành công càng cao\n",
        ],
        [
          "kf-red",
          "Mỗi ngày 6:00 sáng điểm chúc phúc sẽ được xoá\nMong bạn hoàn thành tu luyện trong thời gian này, để tránh tổn thất",
        ],
      ],
    },
    ck: {
      lucky: [
        [
          "kf-blue20",
          "Lĩnh ngộ thất bại sẽ tăng điểm chúc phúc\nĐiểm chúc phúc càng cao, tỷ lệ thành công lần sau càng cao",
        ],
      ],
    },
    th: {
      lucky: [
        ["kf-blue20", "Lãnh ngộ thất bại sẽ gia tăng điểm chúc phúc.\n"],
        [
          "kf-blue20",
          "Điểm chúc phúc càng cao thì tỷ lệ lãnh ngộ thành công của lần tiếp theo càng cao.\n",
        ],
      ],
    },
    tuha: { lucky: [["kf-blue20", "Lãnh ngộ thất bại sẽ gia tăng điểm chúc phúc."]] },
    ca: {
      lucky: [
        [
          "kf-blue20",
          "Lĩnh ngộ thất bại sẽ tăng điểm Chúc phúc nhất định;\nđiểm Chúc phúc càng cao xác suất nâng cấp thành công ở lần sau càng cao",
        ],
      ],
    },
    pl: {
      lucky: [
        [
          "kf-blue20",
          "Lĩnh ngộ thất bại sẽ tăng điểm chúc phúc, điểm càng cao tỷ lệ thành công lần sau càng cao",
        ],
      ],
    },
  },
  A = class {
    constructor(a4, a5, a6) {
      ((this.kind = a5), (this.actions = a6));
      let a7 = { ...be, ...(Te[a5] || {}) };
      ((this.t = a7),
        (this.auto = !1),
        (this.waiting = !1),
        (this.timer = 0),
        (this.closing = !1),
        (this.closeTimer = 0),
        (this.sliding = null),
        (this.slider = null),
        (this.delayMs = a5 === "dck" || a5 === "ttk" || a5 === "ca" || a5 === "lm" ? 300 : 100),
        a5 === "pl" && (this.delayMs = 200),
        (this.view = null));
      let a8 = f(
        "div",
        "kf-learn kf-learn-" + a5 + (a5 === "jy" ? " kf-learn-dugu" : "") + " hidden",
      );
      ((this.root = a8),
        i(a8, "kf-close", "Đóng", () => this.askClose()),
        a5 === "dck"
          ? (h(a8, "kf-learn-h kf-h1 kf-orange", a7.jiyuan),
            (this.jiyuanBar = p(a8, "kf-bar1")),
            this.note(a8, "kf-note1", wt.dck.jiyuan))
          : (h(a8, "kf-learn-h kf-h1 kf-orange", a5 === "pl" ? "Hướng dẫn võ công" : a7.desc),
            (this.desc = h(a8, "kf-wrap kf-learn-desc kf-yellow"))),
        h(a8, "kf-learn-h kf-h2 kf-orange", a7.lucky),
        (this.luckyBar = p(a8, "kf-bar2")),
        this.note(a8, "kf-note2", wt[a5].lucky),
        (this.itemName = h(a8, "kf-learn-item-name kf-orange")),
        (this.item = o(a8, "kf-learn-slot")),
        (this.item.noTitle = !0),
        (this.itemCount = f("span", "kf-jh-count")),
        this.item.node.appendChild(this.itemCount),
        H(this.item.node, () =>
          this.view && this.view.itemId > 0
            ? { id: this.view.itemId, count: Math.max(this.view.itemHave || 0, 1) }
            : null,
        ),
        (this.info = h(a8, "kf-learn-info kf-blue20")),
        (this.startBtn = i(a8, "kf-btn kf-btn-second kf-start", a7.start, () => {
          (this.stopAuto(!1), this.send(!1));
        })),
        (this.autoBtn = i(a8, "kf-btn kf-btn-second kf-auto", a7.auto, () => this.toggleAuto())),
        a5 === "dck" &&
          ((this.directBtn = i(a8, "kf-btn kf-btn-second kf-direct", a7.direct, () =>
            this.askDirect(),
          )),
          K(this.directBtn, a7.directTip)),
        a6.buy && (this.buyBtn = i(a8, "kf-btn kf-btn-second kf-buy", a7.buy, () => a6.buy())),
        (this.danOn = !1),
        a6.dan &&
          ((this.danBox = i(a8, "kf-check kf-dan", a7.dan, () => {
            ((this.danOn = !this.danOn),
              this.danBox.classList.toggle("is-on", this.danOn),
              (this.autoBtn.disabled = this.danOn));
          })),
          (this.danLabel = h(a8, "kf-dan-label kf-green", a7.dan)),
          K(this.danLabel, a7.danTip)),
        a4.appendChild(a8));
    }
    ["note"](a4, a5, a6) {
      let a7 = h(a4, "kf-wrap kf-learn-note " + a5);
      a7.style.whiteSpace = "pre-line";
      for (let [a8, a9] of a6) a7.appendChild(f("span", a8, a9));
    }
    get ["visible"]() {
      return !this.root.classList.contains("hidden");
    }
    ["canSlide"]() {
      return !ke() && !!(this.slider || (this.root.offsetParent && this.root.animate));
    }
    ["slide"](a4) {
      return ((this.sliding = (this.slider || xe)(this, a4)), this.sliding);
    }
    ["cancelSlide"]() {
      (clearTimeout(this.closeTimer),
        this.sliding && (this.sliding.cancel(), (this.sliding = null)));
    }
    ["open"]() {
      this.closing &&
        (this.cancelSlide(),
        (this.closing = !1),
        this.root.classList.remove("is-closing"),
        l(this.root, !0));
      let a4 = this.visible;
      l(this.root, !1);
      let a5 = this.root.parentNode,
        a6 = a5 && a5.offsetParent ? a5.offsetParent.clientWidth : 0,
        a7 = a5 ? a5.offsetLeft + this.root.offsetLeft + this.root.offsetWidth : 0;
      if (
        (a6 > 0 && a7 > a6 && (a5.style.left = Math.max(0, a5.offsetLeft - (a7 - a6)) + "px"),
        !a4 && this.canSlide())
      ) {
        let a8 = this.slide(!0);
        a8.done.then(() => a8.cancel());
      }
    }
    ["close"](a4) {
      if (!this.visible || (this.closing && a4 !== "now")) return;
      if (
        (this.stopAuto(!0),
        this.danBox &&
          ((this.danOn = !1), this.danBox.classList.remove("is-on"), (this.autoBtn.disabled = !1)),
        a4 === "now" || !this.canSlide())
      ) {
        (this.cancelSlide(), this.finishClose());
        return;
      }
      (clearTimeout(this.closeTimer), (this.closing = !0), this.root.classList.add("is-closing"));
      let a5 = () => {
        (this.sliding && this.sliding.running()
          ? (this.sliding.reverse(), this.sliding)
          : (this.cancelSlide(), this.slide(!1))
        ).done.then((a6) => a6 && this.closing && this.finishClose());
      };
      a4 === "ok" ? (this.closeTimer = setTimeout(a5, ge)) : a5();
    }
    ["finishClose"]() {
      ((this.closing = !1),
        this.root.classList.remove("is-closing"),
        l(this.root, !0),
        this.sliding && (this.sliding.cancel(), (this.sliding = null)),
        this.actions.onClose());
    }
    ["askClose"]() {
      let a4 = this.actions.closeAsk ? this.actions.closeAsk() : null,
        a5 = this.actions.closeAskLabels;
      if (
        (!a4 &&
          this.kind === "ca" &&
          this.view &&
          this.view.lucky > 0 &&
          ((a4 = this.t.caCloseAsk), (a5 = [this.t.caCloseOk, this.t.caCloseCancel])),
        !a4)
      ) {
        this.close();
        return;
      }
      this.ask(a4, (a6) => a6 && this.close(), a5);
    }
    ["show"](a4) {
      this.closing ||
        ((this.view = a4),
        this.desc && (this.desc.textContent = a4.desc || ""),
        this.jiyuanBar &&
          (this.jiyuanBar.set(a4.jiyuan || 0, a4.jiyuanMax || 0),
          (this.directBtn.disabled = !(a4.jiyuanMax > 0 && a4.jiyuan >= a4.jiyuanMax))),
        this.luckyBar.set(a4.lucky, a4.luckyMax),
        (this.itemName.textContent = a4.itemName),
        this.item.set(a4.itemIcon, a4.itemName, !a4.itemEnough),
        (this.itemCount.textContent = a4.itemHave > 0 ? String(a4.itemHave) : ""),
        (this.info.textContent = ""),
        a4.lines.forEach((a5, a6) => {
          a6 > 0 && this.info.append("\x0a");
          for (let a7 of a5) {
            let a8 = a7.tone === "ok" ? "kf-green" : a7.tone === "bad" ? "kf-red" : "";
            this.info.appendChild(f("span", a8, a7.text));
          }
        }));
    }
    ["float"](a4, a5) {
      let a6 = h(this.root, "kf-learn-float kf-yellow", a4);
      ((a6.style.top = a5 + "px"),
        requestAnimationFrame(() => a6.classList.add("is-up")),
        setTimeout(() => a6.remove(), 1000));
    }
    ["send"](a4) {
      this.waiting ||
        this.closing ||
        ((this.waiting = !0),
        clearTimeout(this.timer),
        (this.timer = setTimeout(() => {
          ((this.waiting = !1), this.stopAuto(!1));
        }, 4000)),
        this.actions.learn(a4));
    }
    ["onResult"](a4) {
      if ((clearTimeout(this.timer), (this.waiting = !1), a4.status === xt)) {
        let a5 = this.kind === "dugu" || this.kind === "jy" ? 152 : 157;
        (a4.lucky > 0 && this.float(this.t.luckyUp + a4.lucky, a5),
          a4.jiyuan > 0 && this.jiyuanBar && this.float(this.t.jiyuanUp + a4.jiyuan, 35),
          this.auto &&
            this.visible &&
            (this.timer = setTimeout(() => {
              this.auto && this.visible && this.autoSend();
            }, this.delayMs)));
        return;
      }
      this.stopAuto((this.kind === "dugu" || this.kind === "jy") && a4.status === bt);
    }
    ["toggleAuto"]() {
      if (this.auto) {
        this.stopAuto(!0);
        return;
      }
      this.ask(
        this.t.autoAsk,
        (a4) => {
          a4 &&
            this.visible &&
            !this.closing &&
            ((this.auto = !0),
            (this.autoBtn.textContent = this.t.stop),
            (this.startBtn.disabled = !0),
            this.danBox && (this.danBox.disabled = !0),
            this.actions.notice(this.t.autoOn),
            this.autoSend());
        },
        this.actions.autoAskLabels,
      );
    }
    ["ask"](a4, a5, a6) {
      O(this.actions.alertRoot, {
        lines: a4,
        confirm: !0,
        onClose: a5,
        ok: a6 && a6[0],
        cancel: a6 && a6[1],
      });
    }
    ["autoSend"]() {
      this.send(!1);
    }
    ["stopAuto"](a4) {
      this.auto &&
        ((this.auto = !1),
        clearTimeout(this.timer),
        (this.waiting = !1),
        (this.autoBtn.textContent = this.t.auto),
        (this.startBtn.disabled = !1),
        this.danBox && (this.danBox.disabled = !1),
        a4 && this.actions.notice(this.t.autoOff));
    }
    ["askDirect"]() {
      (this.stopAuto(!1),
        this.ask(this.t.directAsk, (a4) => {
          a4 && this.visible && this.send(!0);
        }));
    }
  },
  M = Object.freeze({
    独孤九剑隐藏属性激活: "Kích hoạt thuộc tính ẩn Độc Cô Cửu Kiếm",
    "特殊加成属性全解答:": "Giải đáp hết thuộc tính đặc biệt kèm theo",
    可激活隐藏属性: "Kích hoạt thuộc tính ẩn",
    "独孤九剑领悟第九式方可在此激活隐藏属性。":
      "Lĩnh ngộ tầng 9 Cô Độc Cửu Kiếm có thể kích hoạt thuộc tính ẩn.",
    "激活后，将获得体内潜在属性点（点）属性点将随机进行分配（九剑+九阳）":
      "Kích hoạt xong sẽ nhận được điểm thuộc tính tiềm ẩn 999 điểm.",
    九阳神功隐藏属性激活: "Kích hoạt thuộc tính ẩn Cửu Dương Thần Công",
    "九阳神功领悟第九重方可在此激活隐藏属性。":
      "Lĩnh ngộ tầng 9 Cửu Dương Thần Công có thể kích hoạt thuộc tính ẩn.",
    角色62级后方可修炼九阳神功: "Nhân vật cấp 62 mới được tu luyện Cửu Dương Thần Công",
    "三杯吐然诺，五岳倒为轻。十步杀一人，千里不留行。纵死侠骨香，不惭世上英。问君何所侍，神功名太玄。":
      "Tam bôi thổ nhiên nặc, ngũ nhạc đảo vi khinh.<br>Thập bộ sát nhất nhân, thiên lý bất lưu hành.<br>Túng tử hiệp cốt hương, bất tàm thế thượng anh.<br>Vấn quân hà sở thị, thần công danh thái huyền",
    "太玄顶级属性(未激活)": "Thuộc tính Thái Huyền Đỉnh",
    "太玄顶级属性(已激活)": "Thuộc tính Thái Huyền Đỉnh",
    太玄神功领悟祝福值重要提示: "Nhắc nhở điểm chúc phúc lĩnh ngộ Thái Huyền Thần Công:",
    "太玄神功领悟失败将会增加一定的祝福值：祝福值越高下次领悟成功率越高。":
      "Thái Huyền Thần Công lĩnh ngộ thất bại sẽ tăng điểm chúc phúc: <br>Điểm chúc phúc càng cao, tỷ lệ lĩnh ngộ thành công lần sau càng cao.",
    "您当前已经积累了祝福值：": "Điểm chúc phúc tích lũy hiện tại:",
    点: " điểm",
    关闭面板: "Đóng giao diện",
    继续领悟: "Tiếp tục lĩnh ngộ",
    "JiHuoRouShenShuXingPanel#激活": "Kích hoạt",
  }),
  yt = "*1000",
  ht = {
    title: M["独孤九剑隐藏属性激活"],
    answer: M["特殊加成属性全解答:"],
    canActive: M["可激活隐藏属性"],
    cond: M["独孤九剑领悟第九式方可在此激活隐藏属性。"],
    gain: M["激活后，将获得体内潜在属性点（点）属性点将随机进行分配（九剑+九阳）"],
    active: M["JiHuoRouShenShuXingPanel#激活"],
  },
  vt = {
    ...ht,
    title: "Kích hoạt thuộc tính ẩn",
    titleSize: "16px",
    cond: "Lĩnh ngộ tầng 9 Cửu Âm Chân Kinh có thể kích hoạt thuộc tính ẩn.",
  },
  hi = {
    ...ht,
    title: M["九阳神功隐藏属性激活"],
    cond: M["九阳神功领悟第九重方可在此激活隐藏属性。"],
  },
  et = class {
    constructor(a4, a5, a6 = null) {
      this.actions = a5;
      let a7 = a6 || a5.text || ht;
      ((this.text = a7), (this.win = f("div", "kf-jh hidden")));
      let a8 = f("div", "kf-title kf-skin"),
        a9 = f("span", "kf-title-text", a7.title);
      (a7.titleSize && (a9.style.fontSize = a7.titleSize),
        a8.appendChild(a9),
        i(a8, "kf-close", "Đóng", () => this.close()));
      let aa = f("div", "kf-jh-body kf-skin");
      this.win.append(a8, aa);
      let ab = h(aa, "kf-wrap kf-jh-ft1");
      (ab.appendChild(f("span", "kf-orange", a7.answer)),
        ab.appendChild(f("br")),
        (this.goodsText = f("span", "kf-green")),
        ab.append(this.goodsText, document.createTextNode("，" + a7.canActive)),
        aa.appendChild(f("div", "kf-jh-bg")),
        (this.faces = [0, 1].map((ac) => this.buildFace(aa, ac))),
        h(aa, "kf-wrap kf-jh-ft").append(
          f("span", "kf-orange", a7.cond),
          f("span", "kf-green", a7.gain),
        ),
        (this.activeBtn = i(aa, "kf-btn kf-btn-second kf-jh-active", a7.active, () => {
          (this.actions.onActive(), this.close());
        })),
        a5.ct && (this.activeBtn.dataset.ct = a5.ct),
        a4.appendChild(this.win));
    }
    ["buildFace"](a4, a5) {
      let a6 = o(a4, "kf-jh-slot kf-jh-slot" + (a5 + 1));
      a6.noTitle = !0;
      let a7 = f("span", "kf-jh-count");
      a6.node.appendChild(a7);
      let a8 = { face: a6, count: a7, good: null, have: 0 };
      return (
        H(a6.node, () => (a8.good ? { id: a8.good.id, count: Math.max(a8.have, 1) } : null)),
        a8
      );
    }
    get ["visible"]() {
      return !this.win.classList.contains("hidden");
    }
    ["open"](a4, a5, a6, a7) {
      (this.setGoods(a4, a5, a6, a7), l(this.win, !1), a0(this.win));
    }
    ["setGoods"](a4, a5, a6, a7) {
      ((this.goodsText.textContent = "" + a4.name + yt + " + " + a5.name + yt),
        [
          [a4, a6],
          [a5, a7],
        ].forEach(([a8, a9], aa) => {
          let ab = this.faces[aa];
          ((ab.good = a8),
            (ab.have = Math.max(0, Number(a9) || 0)),
            ab.face.set(a8.icon, a8.name, ab.have === 0),
            (ab.count.textContent = ab.have > 0 ? String(ab.have) : ""));
        }));
    }
    ["close"]() {
      l(this.win, !0);
    }
  },
  N = {
    gainTitle: "Lĩnh ngộ sẽ có thuộc tính thêm sau:",
    gainA: ["Tấn công: ", "Sinh lực: ", "Thể lực: "],
    gainB: ["Phòng thủ: ", "Nội lực: "],
    learn: "Lĩnh ngộ thức này",
    hidden: "Kích TT ẩn",
    hiddenDone: "TT ẩn đã kích hoạt",
    hiddenPts: (a4) => "Công +" + a4[0] + " Thủ +" + a4[1] + "\nThân +" + a4[2] + " Sức +" + a4[3],
    hiddenPtsTip: (a4) =>
      "Điểm thuộc tính ẩn đã chia ngẫu nhiên:\nTấn công +" +
      a4[0] +
      ", Phòng thủ +" +
      a4[1] +
      "\nThân pháp +" +
      a4[2] +
      ", Sức khỏe +" +
      a4[3] +
      "\n(Dùng Tẩy Tủy Đơn để phân phối lại)",
    done: "[Ngộ]",
    notYet: "[Chưa]",
    tier: (a4) => "Tầng " + a4 + ":\x20",
    hard: "Độ khó: ",
    reward: "Cấp thưởng: ",
    skip: "Không thể lĩnh ngộ Cửu Âm Chân Kinh",
    cond: "ĐK ngộ: ",
    cost: "Tiêu hao: ",
    rate: "Thành công: ",
  },
  we = [
    [93, 43],
    [71, 68],
    [109, 89],
    [147, 91],
    [192, 71],
    [226, 44],
    [270, 61],
    [315, 85],
    [352, 45],
  ];
function Ct(a4, a5, a6) {
  return !!(
    a4.skillTip &&
    a4.skillTip(a5, () => {
      let a7 = a6();
      return a7
        ? {
            skill: {
              id: a7.id,
              isLearn: a7.learned ? 1 : 0,
              level: 0,
              def: {
                id: a7.id,
                name: a7.name,
                desc: a7.desc,
                icon: a7.icon,
                tab: 17,
                mode: s,
                skillType: 2,
                bigFromIcon: !0,
              },
            },
          }
        : null;
    })
  );
}
var ye = 80,
  Lt = new Set(),
  Bt = class {
    constructor(a4, a5, a6, a7) {
      ((this.data = a6),
        (this.api = a7),
        (this.st = {
          grade: 0,
          lucky: 0,
          hidden: !1,
          have: -1,
          ticketUp: -1,
          ticketDown: -1,
          pts: [0, 0, 0, 0],
        }),
        (this.selected = 1),
        (this.touched = !1),
        (this.shown = !1),
        (this.built = 0),
        Lt.add(this));
      let a8 = f("div", "kf-page kf-ca hidden");
      this.root = a8;
      let a9 = (aa, ab, ac, ad, af) => {
        let ag = f("div", aa);
        (Object.assign(ag.style, {
          left: ab + "px",
          top: ac + "px",
          width: ad + "px",
          height: af + "px",
        }),
          a8.appendChild(ag));
      };
      (a9("kf-box-clear", 0, 1, 405, 365),
        a9("kf-box", 1, 111, 402, 55),
        a9("kf-box-clear", 1, 165, 402, 199),
        a8.appendChild(f("div", "kf-ca-bg")),
        (this.balls = we.map(([aa, ab]) => {
          let ac = f("div", "kf-ca-ball");
          return (
            Object.assign(ac.style, { left: aa + "px", top: ab + "px" }),
            a8.appendChild(ac),
            ac
          );
        })),
        (this.label = h(a8, "kf-ca-label")),
        (this.intro = h(a8, "kf-wrap kf-ca-intro")),
        a8.appendChild(f("div", "kf-ca-line")),
        (this.list = f("div", "kf-ca-list")),
        a8.appendChild(this.list),
        (this.items = []),
        h(a8, "kf-ca-gain-title kf-orange", N.gainTitle),
        (this.gainA = h(a8, "kf-ca-gain-a kf-sky")),
        (this.gainB = h(a8, "kf-ca-gain-b kf-sky")),
        (this.hiddenBtn = i(a8, "kf-btn kf-btn-second kf-ca-hidden", N.hidden, () =>
          this.askHidden(),
        )),
        (this.hiddenBtn.dataset.ct = "kungfu.ca.thuoctinhan"),
        (this.hiddenDone = h(a8, "kf-ca-hidden-done kf-green hidden", N.hiddenDone)),
        (this.hiddenPts = h(a8, "kf-ca-hidden-pts kf-green hidden")),
        (this.learnBtn = i(a8, "kf-btn kf-btn-second kf-ca-learn", N.learn, () =>
          this.toggleLearn(this.selected),
        )),
        (this.learnBtn.dataset.ct = "kungfu.ca.linhngo"),
        (this.thanTrao = h(a8, "kf-wrap kf-ca-thantrao kf-orange")),
        (this.buff = o(a8, "kf-ca-buff")),
        Ct(a7, this.buff.node, () => this.tipThanTrao()) && (this.buff.noTitle = !0),
        a5.appendChild(a8),
        (this.learn = new A(a4, "ca", {
          learn: () => a7.send(D.CaLearn, (aa) => aa.u8(Math.min(this.st.grade + 1, 255))),
          notice: a7.notice,
          alertRoot: a7.alertRoot,
          onClose: () => this.render(),
          buy: () => this.table && a7.buy && a7.buy(this.table.rows[0].item),
        })));
    }
    ["tipThien"](a4) {
      let a5 = this.rows[a4 - 1];
      return a5
        ? {
            id: a5.skill,
            learned: a4 <= this.st.grade,
            name: a5.name,
            desc: a5.desc,
            icon: a5.icon,
          }
        : null;
    }
    ["tipThanTrao"]() {
      let a4 = this.table;
      return a4
        ? {
            id: a4.thanTrao.id,
            learned: this.st.grade >= this.rows.length,
            name: a4.thanTrao.name,
            desc: a4.thanTrao.desc,
            icon: a4.thanTrao.icon,
          }
        : null;
    }
    ["syncBuy"]() {
      this.learn.buyBtn.classList.toggle("hidden", !(this.table && this.table.shop));
    }
    get ["table"]() {
      return this.data.ca || null;
    }
    get ["rows"]() {
      return this.table ? this.table.rows : [];
    }
    static ["setTable"](a4, a5) {
      a4.ca = a5;
      for (let a6 of Lt) a6.render();
    }
    ["buildList"]() {
      let a4 = this.rows;
      (this.built === a4.length && this.items.length === a4.length) ||
        ((this.list.textContent = ""),
        (this.items = a4.map((a5, a6) => {
          let a7 = f("div", "kf-dugu-item kf-ca-item");
          a7.appendChild(f("div", "kf-dugu-item-bar"));
          let a8 = h(a7, "kf-dugu-item-name kf-orange"),
            a9 = f("span"),
            aa = f("span");
          a8.append(a9, aa);
          let ab = o(a7, "kf-dugu-item-slot");
          Ct(this.api, ab.node, () => this.tipThien(a6 + 1)) && (ab.noTitle = !0);
          let ac = h(a7, "kf-dugu-item-line kf-ca-item-line kf-sky", N.hard);
          ac.style.top = "30px";
          let ad = f("span");
          ac.appendChild(ad);
          let af = h(a7, "kf-dugu-item-line kf-ca-item-line kf-sky", N.reward);
          af.style.top = "50px";
          let ag = f("span");
          return (
            af.appendChild(ag),
            a7.addEventListener("click", () => this.select(a6 + 1, !0)),
            this.list.appendChild(a7),
            { node: a7, title: a9, status: aa, icon: ab, hardV: ad, richV: ag }
          );
        })),
        (this.built = a4.length));
    }
    ["open"]() {
      ((this.shown = !0),
        (this.touched = !1),
        (this.selected = Math.max(
          1,
          Math.min(this.st.grade + (this.api.readOnly ? 0 : 1), this.rows.length || 9),
        )),
        this.api.readOnly
          ? !this.table && this.api.needCaTable && this.api.needCaTable()
          : this.api.send(D.CaView, (a4) => a4.u8(0)),
        this.render(),
        this.scrollToSelected());
    }
    ["close"]() {
      ((this.shown = !1), this.learn.close("now"));
    }
    ["scrollToSelected"]() {
      this.shown && (this.list.scrollTop = (this.selected - 1) * ye);
    }
    ["select"](a4, a5) {
      ((this.selected = a4),
        a5 &&
          (this.api.readOnly
            ? this.learn.close()
            : a4 === this.st.grade + 1
              ? this.toggleLearn(a4)
              : this.learn.close()),
        this.render());
    }
    ["toggleLearn"](a4) {
      if (!this.api.readOnly) {
        if (this.learn.visible && !this.learn.closing) {
          this.learn.close();
          return;
        }
        if (a4 !== this.st.grade + 1) {
          this.api.notice(N.skip);
          return;
        }
        (this.api.send(D.CaView, (a5) => a5.u8(1)),
          this.syncBuy(),
          this.learn.open(),
          this.render());
      }
    }
    ["askHidden"]() {
      if (this.api.readOnly || !this.table) return;
      this.hiddenPanel ||
        (this.hiddenPanel = new et(
          this.api.alertRoot,
          { onActive: () => this.api.send(D.CaHidden), ct: "kungfu.ca.thuoctinhan" },
          vt,
        ));
      let [a4, a5] = this.table.tickets;
      (this.hiddenPanel.open(a4, a5, this.st.ticketUp, this.st.ticketDown),
        (this.hiddenWait = !0),
        this.api.send(D.CaView, (a6) => a6.u8(0)));
    }
    ["setState"](a4) {
      let a5 = a4.grade !== this.st.grade;
      if (
        ((this.st = a4),
        this.hiddenWait && this.hiddenPanel && this.hiddenPanel.visible && this.table)
      ) {
        let [a6, a7] = this.table.tickets;
        this.hiddenPanel.setGoods(a6, a7, a4.ticketUp, a4.ticketDown);
      }
      if (((this.hiddenWait = !1), a5 || !this.touched)) {
        this.touched = !0;
        let a8 = this.rows.length || 9;
        ((this.selected = Math.max(1, Math.min(a4.grade + (this.api.readOnly ? 0 : 1), a8))),
          this.scrollToSelected());
      }
      this.render();
    }
    ["onResult"](a4) {
      (this.learn.onResult(a4),
        a4.status === I && (this.learn.close("ok"), this.hiddenPanel && this.hiddenPanel.close()));
    }
    ["render"]() {
      let a4 = this.table,
        a5 = this.st;
      if (
        (this.syncBuy(),
        this.buildList(),
        this.balls.forEach((ac, ad) => ac.classList.toggle("is-on", ad < a5.grade)),
        !a4)
      )
        return;
      ((this.label.textContent = a4.label),
        (this.intro.textContent = a4.intro),
        this.rows.forEach((ac, ad) => {
          let af = this.items[ad],
            ag = ad + 1 <= a5.grade;
          ((af.title.textContent = N.tier(ad + 1) + ac.name),
            (af.status.textContent = ag ? N.done : N.notYet),
            (af.status.className = ag ? "" : "kf-sky"),
            af.icon.set(ac.icon, "", !ag),
            (af.hardV.textContent = ac.degree.text),
            (af.hardV.style.color = ac.degree.color || ""),
            (af.richV.textContent = ac.reward.text),
            (af.richV.style.color = ac.reward.color || ""),
            af.node.classList.toggle("is-select", ad + 1 === this.selected));
        }));
      let a6 = this.rows[this.selected - 1];
      a6 &&
        ((this.gainA.textContent = [a6.attack, a6.hp, a6.sp]
          .map((ac, ad) => N.gainA[ad] + ac)
          .join("\x0a")),
        (this.gainB.textContent = [a6.defence, a6.mp]
          .map((ac, ad) => N.gainB[ad] + ac)
          .join("\x0a")),
        (this.learnBtn.disabled = this.selected <= a5.grade));
      let a7 = !!this.api.readOnly;
      (a7 && (this.learnBtn.disabled = !0),
        (this.hiddenBtn.disabled = a7 || a5.grade < this.rows.length),
        l(this.hiddenBtn, a5.hidden),
        l(this.hiddenDone, !a5.hidden));
      let a8 = a5.hidden && a5.pts && a5.pts.some((ac) => ac > 0);
      ((this.hiddenPts.textContent = a8 ? N.hiddenPts(a5.pts) : ""),
        K(this.hiddenPts, a8 ? [{ text: N.hiddenPtsTip(a5.pts) }] : []),
        l(this.hiddenPts, !a8));
      let a9 = a4.thanTrao;
      this.thanTrao.textContent = a9.note;
      let aa = a5.grade >= this.rows.length;
      this.buff.set(a9.icon, "", !aa);
      let ab = this.rows[a5.grade];
      if (ab && this.learn.visible && !a7) {
        let ac = a5.have >= ab.itemCount;
        this.learn.show({
          desc: ab.desc,
          lucky: a5.lucky,
          luckyMax: ab.luckyMax,
          itemName: ab.itemName,
          itemIcon: ab.itemIcon,
          itemEnough: a5.have >= 1,
          itemId: ab.item,
          itemHave: a5.have,
          lines: [
            [{ text: N.cond }, { text: ab.cond, tone: "ok" }],
            [
              { text: N.cost },
              { text: ab.itemName + " x " + ab.itemCount, tone: ac ? "ok" : "bad" },
            ],
            [{ text: N.rate + ab.rate + "%" }],
          ],
        });
      }
    }
  },
  w = {
    title: "GL 18 Chưởng",
    intro:
      "Giáng Long Thập Bát Chưởng là võ học chấn bang của Cái Bang. Chưởng pháp gồm 18 thức, là võ công cương mãnh nhất trong thiên hạ. Tu luyện tuyệt học này cần ý chí kiên cường, khi luyện thành công tăng khả năng công thủ. Có thể hòa hợp với các võ học khác,",
    propTitle: "    Thuộc tính thêm: ",
    skillTitle: "    Tầng võ học cộng thêm: ",
    learn: "Chiêu thức lĩnh ngộ",
    learned: "Đã ngộ",
    notYet: "Chưa lĩnh ngộ",
    party: "Võ học môn phái",
    gangster: "Võ học giang hồ",
    other: "Võ học khác",
    layer: "Tầng",
    dup: "Kỹ năng này đã có trong ô tổ hợp",
    combo:
      "Tổ hợp kỹ năng:                                   đặt vào phím tắt, khi dùng + thêm uy lực",
    special: "Võ học đặc biệt",
    skip: "Không thể lĩnh ngộ vượt cấp thức này",
    already: "Đã lĩnh ngộ thức này",
    level70: "Nhân vật đạt cấp 70",
    atk: "Công: +",
    def: "Thủ: +",
    hp: "Sinh lực: +",
    mp: "Nội lực: +",
    pp: "Thể lực: +",
    crit: "Bạo Kích: +",
    dodge: "Né Tránh: +",
    cond: "ĐK ngộ: ",
    cost: "Tiêu hao: ",
    unit: " Quyển",
    copper: "Đồng:",
    rate: "Thành công: ",
  },
  ve = { hold: 3, fps: 24 },
  Ce = [75, 123, 171, 216],
  lt = 18,
  St = class {
    constructor(a4, a5, a6, a7) {
      ((this.data = a6),
        (this.api = a7),
        (this.rows = a6.gl18),
        (this.st = {
          grade: 0,
          lucky: 0,
          unlock: 0,
          mainSkill: 0,
          mix: [0, 0, 0, 0],
          ready: !1,
          have: -1,
        }),
        (this.view = 1),
        (this.follow = !0),
        (this.shown = !1),
        (this.dragFrom = -1),
        (this.dropped = !1));
      let a8 = f("div", "kf-page hidden");
      this.root = a8;
      let a9 = f("div", "kf-box-clear");
      Object.assign(a9.style, { left: "0", top: "1px", width: "403px", height: "366px" });
      let aa = f("div", "kf-box");
      (Object.assign(aa.style, { left: "3px", top: "302px", width: "398px", height: "64px" }),
        a8.append(f("div", "kf-gl-frame"), a9, aa));
      for (let ag of [206, 262]) {
        let ah = f("div", "kf-gl-strip");
        ((ah.style.top = ag + "px"), a8.appendChild(ah));
      }
      ((this.movie = new r(a8, "kf-gl-mc", ve)),
        h(a8, "kf-gl-name-title kf-orange", w.title),
        h(a8, "kf-wrap kf-gl-intro", w.intro),
        (this.level = h(a8, "kf-gl-level")),
        (this.prevBtn = i(a8, "kf-gl-arrow kf-gl-prev", "Thức trước", () => this.turn(-1))),
        (this.nextBtn = i(a8, "kf-gl-arrow kf-gl-next", "Thức sau", () => this.turn(1))),
        (this.learnBtn = i(a8, "kf-btn kf-btn-small kf-gl-learn", w.learn, () => this.openLearn())),
        (this.learnBtn.dataset.ct = "kungfu.gl18.linhngo"),
        (h(a8, "kf-gl-prop-title kf-orange", w.propTitle).style.whiteSpace = "pre"),
        (this.prop = h(a8, "kf-gl-prop")),
        (h(a8, "kf-gl-skill-title kf-orange", w.skillTitle).style.whiteSpace = "pre"),
        (this.skillAdd = h(a8, "kf-gl-skill-add")),
        (h(a8, "kf-gl-combo-text kf-orange", w.combo).style.whiteSpace = "pre"));
      let ab = h(a8, "kf-gl-combo-link", w.special);
      K(ab, a6.special.mixSkills.map((ai) => this.skillInfo(ai).name).join(",\x20"));
      let ac = f("div", "kf-gl-slots");
      ((this.mainIcon = f("img", "kf-gl-main")),
        (this.mainIcon.alt = ""),
        (this.mainIcon.draggable = !1),
        ac.appendChild(this.mainIcon),
        (this.mixButtons = Ce.map((ai, aj) => {
          let ak = f("div", "kf-gl-mix");
          (ak.setAttribute("role", "button"),
            (ak.dataset.ct = "kungfu.gl18.ghep"),
            (ak.style.left = ai + "px"),
            ak.addEventListener("click", () => this.clickMix(aj)));
          let al = f("img", "hidden");
          ((al.alt = ""), (al.draggable = !1));
          let am = f("span", "skill-lv");
          (ak.append(al, am), ac.appendChild(ak));
          let ao = { node: ak, img: al, lv: am };
          return (this.bindMixDrag(ao, aj), ao);
        })),
        a8.appendChild(ac));
      let ad = a7.readOnly ? { level: 0 } : {},
        af = (ai, aj) =>
          !!(
            a7.skillTip &&
            a7.skillTip(ai, () => {
              let ak = aj();
              return ak ? { skill: { id: ak, isLearn: 1, ...ad } } : null;
            })
          );
      ((this.mainTip = af(this.mainIcon, () => this.st.mainSkill)),
        (this.mixTip = this.mixButtons.map((ai, aj) =>
          af(ai.node, () => (aj < this.st.unlock ? this.st.mix[aj] : 0)),
        )),
        (this.pick = f("div", "kf-gl-pick hidden")),
        a8.appendChild(this.pick),
        a5.appendChild(a8),
        (this.learn = new A(a4, "gl18", {
          learn: () => {
            let ai = this.rows[this.st.grade];
            a7.send(D.Gl18Learn, (aj) => aj.u8(ai ? ai.show : 0));
          },
          notice: a7.notice,
          alertRoot: a7.alertRoot,
          onClose: () => this.render(),
        })));
    }
    ["skillInfo"](a4) {
      return this.data.skills.find((a5) => a5.id === a4) || { id: a4, name: String(a4), icon: 0 };
    }
    ["itemInfo"](a4) {
      return this.data.items.find((a5) => a5.id === a4) || { id: a4, name: String(a4), icon: 0 };
    }
    ["open"]() {
      ((this.shown = !0),
        (this.follow = !0),
        this.api.send(D.Gl18View, (a4) => a4.u8(0)),
        this.render());
    }
    ["close"]() {
      ((this.shown = !1), this.learn.close("now"), this.movie.stop(), l(this.pick, !0));
    }
    ["turn"](a4) {
      this.api.readOnly ||
        ((this.follow = !1),
        (this.view = Math.max(1, Math.min(lt, this.view + a4))),
        this.render());
    }
    ["openLearn"]() {
      if (this.api.readOnly) return;
      let a4 = this.st.grade + 1;
      if (this.view > a4) {
        this.api.notice(w.skip);
        return;
      }
      if (this.view < a4) {
        this.api.notice(w.already);
        return;
      }
      (this.api.send(D.Gl18View, (a5) => a5.u8(1)), this.learn.open(), this.render());
    }
    ["mixOpen"](a4) {
      return a4 >= 0 && a4 < this.st.unlock && !this.api.readOnly;
    }
    ["sendMix"](a4, a5) {
      E("kungfu.gl18.ghep") || this.api.send(D.Gl18Mix, (a6) => a6.u8(a4 + 1).i32(a5));
    }
    ["placeMix"](a4, a5) {
      if (!(!a5 || !this.mixOpen(a4) || this.st.mix[a4] === a5)) {
        if (this.st.mix.includes(a5)) {
          this.api.notice(w.dup);
          return;
        }
        this.sendMix(a4, a5);
      }
    }
    ["bindMixDrag"](a4, a5) {
      let a6 = a4.node;
      (a6.addEventListener("dragstart", (a7) => {
        let a8 = this.st.mix[a5];
        if (!this.mixOpen(a5) || !a8) {
          a7.preventDefault();
          return;
        }
        ((this.dragFrom = a5),
          (this.dropped = !1),
          l(this.pick, !0),
          a7.dataTransfer &&
            ((a7.dataTransfer.effectAllowed = "move"),
            a7.dataTransfer.setData("text/plain", String(a8))));
      }),
        a6.addEventListener("dragover", (a7) => {
          this.mixOpen(a5) &&
            (this.dragFrom >= 0 || (this.api.dragSkill && this.api.dragSkill() !== 0)) &&
            a7.preventDefault();
        }),
        a6.addEventListener("drop", (a7) => {
          (a7.preventDefault(), this.dropMix(a5));
        }),
        a6.addEventListener("dragend", () => {
          let a7 = this.dragFrom,
            a8 = this.dropped;
          ((this.dragFrom = -1),
            (this.dropped = !1),
            a7 === a5 && !a8 && this.mixOpen(a5) && this.st.mix[a5] && this.sendMix(a5, 0));
        }));
    }
    ["dropMix"](a4) {
      let a5 = this.dragFrom;
      if (a5 >= 0) {
        if (((this.dropped = !0), a5 === a4 || !this.mixOpen(a4))) return;
        let a7 = this.st.mix[a5],
          a8 = this.st.mix[a4];
        (this.sendMix(a4, a7), a8 && this.sendMix(a5, a8));
        return;
      }
      let a6 = this.api.takeDrop ? this.api.takeDrop() : 0;
      a6 && this.placeMix(a4, a6);
    }
    ["clickMix"](a4) {
      if (!this.mixOpen(a4)) return;
      let a5 = this.armed();
      if (a5) {
        (l(this.pick, !0), this.api.clearPick && this.api.clearPick(), this.placeMix(a4, a5));
        return;
      }
      if (this.st.mix[a4]) {
        this.sendMix(a4, 0);
        return;
      }
      this.pick.textContent = "";
      for (let a6 of this.data.special.mixSkills) {
        let a7 = i(this.pick, "kf-gl-pick-row", this.skillInfo(a6).name, () => {
          (l(this.pick, !0), this.placeMix(a4, a6));
        });
        a7.type = "button";
      }
      l(this.pick, !1);
    }
    ["armed"]() {
      return this.api.readOnly || !this.api.picked || !(this.api.touch && this.api.touch())
        ? 0
        : this.api.picked() || 0;
    }
    ["setState"](a4) {
      let a5 = a4.grade !== this.st.grade;
      ((this.st = a4),
        (this.follow || a5) &&
          (this.view = Math.max(1, Math.min(lt, a4.grade + (this.api.readOnly ? 0 : 1)))),
        this.render());
    }
    ["onResult"](a4) {
      a4.op === mt &&
        (this.learn.onResult(a4), a4.status === I && ((this.follow = !0), this.learn.close("ok")));
    }
    ["render"]() {
      let a4 = this.st,
        a5 = this.rows.find((af) => af.show === this.view);
      if (!a5) return;
      (this.shown && this.movie.play("res/data/mc/18zhang/long" + this.view + ".swf"),
        (this.level.textContent = "Thức " + a5.show + ":\x20" + a5.name));
      let a6 = this.learn.visible,
        a7 = a4.grade + 1;
      ((this.prevBtn.disabled = a6 || this.view <= 1),
        (this.nextBtn.disabled = a6 || this.view >= lt || !!this.api.readOnly),
        (this.prevBtn.disabled = this.prevBtn.disabled || !!this.api.readOnly));
      let a8 = a4.grade >= this.rows[this.rows.length - 1].grade;
      (this.view === a7
        ? ((this.learnBtn.textContent = w.learn), (this.learnBtn.disabled = a6 || a8))
        : this.view < a7
          ? ((this.learnBtn.textContent = w.learned), (this.learnBtn.disabled = !0))
          : ((this.learnBtn.textContent = w.notYet), (this.learnBtn.disabled = !0)),
        l(this.learnBtn, !!this.api.readOnly));
      let a9 = [
        [w.atk, a5.attack],
        [w.def, a5.defence],
        [w.hp, a5.hp],
        [w.mp, a5.mp],
        [w.pp, a5.sp],
        [w.crit, a5.crit],
        [w.dodge, a5.dodge],
      ].filter((af) => af[1]);
      this.prop.textContent = "";
      let aa = [f("div", "kf-gl-prop-row"), f("div", "kf-gl-prop-row")];
      (a9.forEach(([af, ag], ah) => aa[ah >= 4 ? 1 : 0].appendChild(f("span", "", af + ag))),
        this.prop.append(...aa),
        (this.skillAdd.textContent = ""));
      for (let af of [w.party, w.gangster, w.other])
        this.skillAdd.append(
          f("b", "", af),
          f("span", "kf-green", "："),
          f("i", "", "+" + a5.skillGrade + w.layer + "\x20\x20"),
        );
      let ab = this.skillInfo(a4.mainSkill);
      (ab.icon > 0 ? (this.mainIcon.src = n(ab.icon)) : this.mainIcon.removeAttribute("src"),
        K(this.mainIcon, this.mainTip ? "" : ab.name),
        this.mainIcon.classList.toggle("kf-gray", a4.grade < 6));
      let ac = this.armed() !== 0;
      this.mixButtons.forEach((ag, ah) => {
        let ai = ah >= a4.unlock,
          aj = a4.mix[ah];
        if (
          (ag.node.classList.toggle("is-locked", ai),
          ag.node.setAttribute("aria-disabled", String(ai)),
          (ag.node.draggable = !ai && !!aj && !this.api.readOnly),
          ag.node.classList.toggle("is-armed", ac && !ai),
          l(ag.img, ai || !aj),
          (ag.lv.textContent = !ai && aj && this.api.levelText ? this.api.levelText(aj) : ""),
          !ai && aj)
        ) {
          let ak = this.skillInfo(aj);
          ((ag.img.src = n(ak.icon)), K(ag.node, this.mixTip[ah] ? "" : ak.name));
        } else K(ag.node, "");
      });
      let ad = this.rows[a4.grade];
      if (ad && this.learn.visible) {
        let ag = this.itemInfo(ad.item),
          ah = a4.have >= ad.itemCount,
          ai = ad.grade ? "Thức " + ad.grade + ":\x20" + ad.name : w.level70;
        this.learn.show({
          desc: ad.desc,
          lucky: a4.lucky,
          luckyMax: ad.luckyMax,
          itemName: ag.name,
          itemIcon: ag.icon,
          itemEnough: ah,
          itemId: ad.item,
          itemHave: a4.have,
          lines: [
            [{ text: w.cond }, { text: ai, tone: "ok" }],
            [{ text: w.cost }, { text: ag.name + ad.itemCount + w.unit, tone: ah ? "ok" : "bad" }],
            [{ text: w.copper + "\x20" + ad.copper + "\x20" + w.rate + ad.rateShow / 100 + "%" }],
          ],
        });
      }
    }
  },
  nt = Object.freeze({ View: 1080, Learn: 1081 }),
  vi = Object.freeze({ State: 1082, Table: 1083 });
function Ci(a4) {
  let a5 = { grade: a4.u8(), lucky: a4.i32(), have: a4.i32(), dac: 0 };
  return ((a5.dac = a4.left >= 4 ? a4.u32() >>> 0 : 0), a5);
}
function Li(a4) {
  let a5 = { level: a4.i32(), intro: a4.str(), resetHour: a4.i32(), swords: [], skills: [] },
    a6 = a4.u8();
  for (let a8 = 0; a8 < a6; a8++) {
    let a9 = { id: a8 + 1, name: a4.str(), short: a4.str(), tiers: [] },
      aa = a4.u8();
    for (let ab = 0; ab < aa; ab++)
      a9.tiers.push({
        attack: a4.i32(),
        defence: a4.i32(),
        hp: a4.i32(),
        crit: a4.i32(),
        dodge: a4.i32(),
        item: a4.i32(),
        itemName: a4.str(),
        itemIcon: a4.i32(),
        itemCount: a4.i32(),
        rate: a4.i32(),
        luckyMax: a4.i32(),
      });
    a5.swords.push(a9);
  }
  let a7 = a4.u8();
  for (let ac = 0; ac < a7; ac++)
    a5.skills.push({
      id: a4.i32(),
      name: a4.str(),
      icon: a4.i32(),
      cooldown: a4.i32(),
      grade: a4.u8(),
      desc: a4.str(),
    });
  a5.specials = [];
  for (let ad = a4.left > 0 ? a4.u8() : 0; ad > 0 && !a4.bad; ad--)
    a5.specials.push({
      bit: a4.u8(),
      item: a4.i32(),
      itemName: a4.str(),
      needGrade: a4.i32(),
      needItem: a4.i32(),
      label: a4.str(),
      labelOff: a4.str(),
      tip: a4.str(),
      attack: a4.i32(),
      defence: a4.i32(),
      hp: a4.i32(),
      crit: a4.i32(),
      dodge: a4.i32(),
      pct: a4.i32(),
      every: a4.i32(),
      mul: a4.i32(),
    });
  return a5;
}
var b = {
    gain: " Tăng",
    total: "Tăng Lục Mạch",
    intro: "Giới thiệu:",
    skills: "Kỹ năng Lục Mạch Thần Kiếm",
    start: "Bắt đầu luyện",
    done: "Đã luyện",
    notYet: "Chưa luyện",
    tier: ["Tầng 1", "Tầng 2", "Tầng 3"],
    attr: ["Tấn công: ", "Phòng Thủ: ", "Sinh lực: ", "Bạo kích: ", "Né tránh: "],
    name: "Tên: ",
    status: "Trạng thái tu luyện: ",
    cond: "Điều kiện tu luyện: ",
    none: "(không)",
    toTop: " Luyện đến cấp 3",
    cost: "Tiêu hao: ",
    rate: "Tỷ lệ tu luyện thành công: ",
    cooldown: "Thời gian chờ: ",
    learned: "(Đã học)",
    unlearned: "(Chưa học)",
    noData: "Tầng này của Lục Mạch Thần Kiếm chưa mở tu luyện",
    tat: " (đang tắt)",
    tatTip: "Đang tắt: tạm chưa có tác dụng (món đã dùng vẫn giữ).\n",
  },
  ct = "kungfu.lm.tuluyen",
  Le = "kungfu.lm.chisomon",
  Be = "kungfu.lm.cuoi",
  _t = "kungfu.lm.chieu",
  Se = 42600,
  _e = 200323,
  Me = 21106;
function Ae(a4, a5) {
  let a6 = { atk: "attack", def: "defence" };
  return String(a4 || "").replace(/\{(atk|def|hp|crit|dodge|pct|every|mul)\}/g, (a7, a8) =>
    m(a5[a6[a8] || a8] | 0),
  );
}
function Oe(a4, a5) {
  let a6 = [];
  for (let a7 of (a4 && a4.specials) || []) {
    let a8 = ((a5 >>> a7.bit) & 1) === 1;
    if (!a8 && !a7.labelOff) continue;
    let a9 = a8 && (B(Le) || (a7.every > 0 && B(Be))),
      aa = Ae(a7.tip, a7);
    a6.push({ text: a8 ? a7.label : a7.labelOff, tip: a9 ? b.tatTip + aa : aa, on: a8, tat: a9 });
  }
  return a6;
}
var Ot = ["attack", "defence", "hp", "crit", "dodge"],
  Mt = new Set();
function Ne(a4, a5) {
  let a6 = [0, 0, 0, 0, 0];
  return (
    a4.swords.forEach((a7, a8) => {
      let a9 = Math.max(0, Math.min(a5 - a8 * 3, a7.tiers.length));
      a9 > 0 &&
        Ot.forEach((aa, ab) => {
          a6[ab] += a7.tiers[a9 - 1][aa];
        });
    }),
    a6
  );
}
var At = class {
    constructor(a4, a5, a6, a7) {
      ((this.data = a6),
        (this.api = a7),
        (this.st = { grade: 0, lucky: 0, have: -1, dac: 0 }),
        (this.sword = 1),
        (this.tier = 1),
        (this.follow = !0),
        Mt.add(this));
      let a8 = f("div", "kf-page kf-lm hidden");
      ((this.root = a8),
        a8.appendChild(f("div", "kf-lm-bg")),
        (this.pose = f("img", "kf-lm-pose")),
        (this.pose.alt = ""),
        (this.pose.draggable = !1),
        a8.appendChild(this.pose));
      let a9 = f("div", "kf-box-clear");
      (Object.assign(a9.style, { left: "0", top: "0", width: "403px", height: "366px" }),
        a8.appendChild(a9),
        (this.swordBox = f("div", "kf-lm-swords")),
        a8.appendChild(this.swordBox),
        (this.swordBtns = []),
        (this.title = h(a8, "kf-lm-title kf-sky")),
        (this.attr = h(a8, "kf-lm-attr")),
        h(a8, "kf-lm-total-title kf-sky", b.total),
        (this.total = h(a8, "kf-lm-total")),
        h(a8, "kf-lm-intro-title kf-blue20", b.intro),
        (this.intro = h(a8, "kf-wrap kf-lm-intro kf-green")),
        (this.prevBtn = i(a8, "kf-lm-arrow kf-lm-prev", "Tầng trước", () => this.turn(-1))),
        (this.tierText = h(a8, "kf-lm-tier kf-blue20")),
        (this.nextBtn = i(a8, "kf-lm-arrow kf-lm-next", "Tầng sau", () => this.turn(1))),
        (this.learnBtn = i(a8, "kf-btn kf-btn-small kf-lm-learn", b.start, () => this.openLearn())),
        (this.learnBtn.dataset.ct = ct),
        (this.dacBox = f("div", "kf-abs kf-lm-dac")),
        a8.appendChild(this.dacBox),
        (this.dacLines = []),
        h(a8, "kf-lm-skills-title kf-orange", b.skills),
        (this.skillBox = f("div", "kf-lm-skills")),
        a8.appendChild(this.skillBox),
        (this.skillSlots = []),
        (this.ktaSlot = { node: f("div", "kf-slot kf-lm-kta hidden"), img: f("img") }),
        (this.ktaSlot.img.alt = ""),
        (this.ktaSlot.img.draggable = !1),
        this.ktaSlot.node.appendChild(this.ktaSlot.img),
        (this.ktaSlot.node.dataset.ct = _t),
        (this.ktaSlot.node.dataset.skill = String(_e)),
        (this.ktaSlot.node.draggable = !a7.readOnly),
        a8.appendChild(this.ktaSlot.node),
        a5.appendChild(a8),
        (this.learn = new A(a4, "lm", {
          learn: () => a7.send(nt.Learn, (aa) => aa.u8(Math.min(this.st.grade + 1, 255))),
          notice: a7.notice,
          alertRoot: a7.alertRoot,
          onClose: () => this.render(),
        })),
        (this.learn.startBtn.dataset.ct = ct),
        (this.learn.autoBtn.dataset.ct = ct),
        a7.onCongTac && a7.onCongTac(() => this.render()));
    }
    get ["table"]() {
      return this.data.lm || null;
    }
    get ["ktaOn"]() {
      let a4 = ((this.table && this.table.specials) || []).find((a5) => a5.item === Se);
      return !!a4 && (((this.st.dac | 0) >>> a4.bit) & 1) === 1;
    }
    get ["max"]() {
      return this.table ? this.table.swords.length * 3 : 18;
    }
    get ["viewGrade"]() {
      return (this.sword - 1) * 3 + this.tier;
    }
    get ["none"]() {
      return !!this.api.readOnly && this.st.grade < 1;
    }
    get ["totalGrade"]() {
      return this.api.readOnly ? Math.min(this.viewGrade, this.st.grade) : this.viewGrade;
    }
    static ["setTable"](a4, a5) {
      a4.lm = a5;
      for (let a6 of Mt) a6.render();
    }
    ["open"]() {
      ((this.follow = !0),
        this.api.readOnly
          ? (this.followGrade(), !this.table && this.api.needTable && this.api.needTable())
          : this.api.send(nt.View, (a4) => a4.u8(0)),
        this.render());
    }
    ["close"]() {
      this.learn.close();
    }
    ["followGrade"]() {
      let a4 = Math.max(1, Math.min(this.max, this.st.grade + (this.api.readOnly ? 0 : 1)));
      ((this.sword = Math.ceil(a4 / 3)), (this.tier = a4 - (this.sword - 1) * 3));
    }
    ["pickSword"](a4) {
      if (this.learn.visible) return;
      ((this.follow = !1), (this.sword = a4));
      let a5 = Math.max(0, Math.min(3, this.st.grade - (a4 - 1) * 3));
      ((this.tier = Math.max(1, Math.min(3, a5 + 1))), this.render());
    }
    ["turn"](a4) {
      this.learn.visible ||
        ((this.follow = !1), (this.tier = Math.max(1, Math.min(3, this.tier + a4))), this.render());
    }
    ["tierReady"](a4) {
      let a5 = this.table,
        a6 = a5 && a5.swords[Math.ceil(a4 / 3) - 1],
        a7 = a6 && a6.tiers[(a4 - 1) % 3];
      return !!a7 && a7.itemCount > 0;
    }
    ["openLearn"]() {
      this.api.readOnly ||
        this.viewGrade !== this.st.grade + 1 ||
        !this.tierReady(this.viewGrade) ||
        (this.api.send(nt.View, (a4) => a4.u8(1)), this.learn.open(), this.render());
    }
    ["setState"](a4) {
      let a5 = a4.grade !== this.st.grade;
      ((this.st = a4), (this.follow || a5) && this.followGrade(), this.render());
    }
    ["onResult"](a4) {
      (this.learn.onResult(a4), a4.status === I && ((this.follow = !0), this.learn.close()));
    }
    ["condText"](a4) {
      let a5 = this.table;
      if (a4 <= 1) return b.none;
      let a6 = Math.ceil(a4 / 3),
        a7 = a4 - (a6 - 1) * 3;
      return a7 === 1
        ? a5.swords[a6 - 2].name + b.toTop
        : a5.swords[a6 - 1].name + "\x20" + b.tier[a7 - 2];
    }
    ["statusOf"](a4) {
      let a5 = Math.max(0, Math.min(3, this.st.grade - a4 * 3));
      return a5 === 0 ? b.notYet : b.tier[a5 - 1];
    }
    ["buildSwords"](a4) {
      this.swordBtns.length !== a4.swords.length &&
        ((this.swordBox.textContent = ""),
        (this.swordBtns = a4.swords.map((a5) =>
          i(this.swordBox, "kf-btn kf-btn-second kf-lm-sword", a5.short || a5.name, () =>
            this.pickSword(a5.id),
          ),
        )),
        (this.skillBox.textContent = ""),
        (this.skillSlots = a4.skills.map((a5, a6) => {
          let a7 = f("div", "kf-slot kf-lm-skill");
          a7.style.left = a6 * 49 + (a6 === a4.skills.length - 1 ? 47 : 0) + "px";
          let a8 = f("img");
          return (
            (a8.alt = ""),
            (a8.draggable = !1),
            (a8.src = n(a5.icon)),
            a7.appendChild(a8),
            (a7.dataset.skill = String(a5.id)),
            (a7.dataset.ct = _t),
            (a7.draggable = !this.api.readOnly),
            this.skillBox.appendChild(a7),
            { node: a7, img: a8 }
          );
        })));
    }
    ["render"]() {
      let a4 = this.table;
      if (!a4 || a4.swords.length === 0) return;
      this.buildSwords(a4);
      let a5 = !!this.api.readOnly,
        a6 = this.st.grade,
        a7 = a4.swords[this.sword - 1],
        a8 = a7.tiers[this.tier - 1],
        a9 = this.viewGrade;
      ((this.pose.src = a3("/res/ui/liumaishenjian/" + a7.id + ".jpg")),
        a4.swords.forEach((af, ag) => {
          let ah = this.swordBtns[ag];
          (ah.classList.toggle("is-down", !this.none && af.id === this.sword),
            K(
              ah,
              [
                b.name + af.name,
                b.status + this.statusOf(ag),
                b.cond + (ag === 0 ? b.none : a4.swords[ag - 1].name + b.toTop),
              ].join("\x0a"),
            ));
        }),
        (this.title.textContent = (a7.short || a7.name) + b.gain),
        (this.attr.textContent = Ot.map((af, ag) => b.attr[ag] + (this.none ? 0 : a8[af])).join(
          "\x0a",
        )),
        (this.total.textContent = Ne(a4, this.totalGrade)
          .map((af, ag) => b.attr[ag] + af)
          .join("\x0a")),
        (this.intro.textContent = a4.intro),
        (this.tierText.textContent = this.none ? b.notYet : b.tier[this.tier - 1]));
      let aa = this.learn.visible;
      ((this.prevBtn.disabled = aa || this.tier <= 1),
        (this.nextBtn.disabled = aa || this.tier >= 3));
      let ab = this.tierReady(a9);
      (a6 >= a9
        ? ((this.learnBtn.textContent = b.done), (this.learnBtn.disabled = !0))
        : a6 === a9 - 1
          ? ((this.learnBtn.textContent = b.start), (this.learnBtn.disabled = aa || !ab))
          : ((this.learnBtn.textContent = b.notYet), (this.learnBtn.disabled = !0)),
        K(this.learnBtn, a6 === a9 - 1 && !ab ? b.noData : ""),
        l(this.learnBtn, a5),
        (this.dacLines = Oe(a4, this.st.dac | 0)),
        this.dacBox.replaceChildren(
          ...this.dacLines.map((af) => {
            let ag = f(
              "div",
              "kf-lm-dac-dong" + (af.on ? "" : " is-off") + (af.tat ? " is-tat" : ""),
              af.text + (af.tat ? b.tat : ""),
            );
            return (K(ag, af.text + (af.tat ? b.tat : "") + "\x0a" + af.tip), ag);
          }),
        ),
        a4.skills.forEach((af, ag) => {
          let ah = this.skillSlots[ag],
            ai = a6 >= af.grade;
          (ah.img.classList.toggle("kf-gray", !ai),
            K(
              ah.node,
              [
                af.name + "\x20" + (ai ? b.learned : b.unlearned),
                b.cooldown + af.cooldown + " giây",
                af.desc,
              ].join("\x0a"),
            ));
        }));
      let ac = this.ktaOn;
      (l(this.ktaSlot.node, !ac), ac && !this.ktaSlot.img.src && (this.ktaSlot.img.src = n(Me)));
      let ad = a6 + 1;
      if (this.learn.visible && ad <= this.max) {
        let af = a4.swords[Math.ceil(ad / 3) - 1],
          ag = af.tiers[(ad - 1) % 3],
          ah = this.st.have >= ag.itemCount;
        this.learn.show({
          desc: af.name + "\x20" + b.tier[(ad - 1) % 3],
          lucky: this.st.lucky,
          luckyMax: ag.luckyMax,
          itemName: ag.itemName,
          itemIcon: ag.itemIcon,
          itemEnough: ah,
          itemId: ag.item,
          itemHave: this.st.have,
          lines: [
            [{ text: b.cond }, { text: this.condText(ad), tone: "ok" }],
            [
              { text: b.cost },
              { text: ag.itemName + " X " + ag.itemCount, tone: ah ? "ok" : "bad" },
            ],
            [{ text: b.rate + ag.rate / 100 + "%" }],
          ],
        });
      }
    }
  },
  G = Object.freeze({ Panel: 52191, LearnInfo: 52193, Learn: 52195 }),
  $i = Object.freeze({ Panel: 52192, LearnInfo: 52194, Result: 52196 }),
  Nt = 255,
  Hi = 20;
function It(a4, a5) {
  return (
    (a5.name = a4.str()),
    a5.view !== void 0 && (a5.known = a4.u8() === 1),
    (a5.atk = a4.i32()),
    (a5.def = a4.i32()),
    (a5.hp = a4.i32()),
    (a5.mp = a4.i32()),
    (a5.sp = a4.i32()),
    (a5.desc = a4.str()),
    (a5.dinh = a4.u8() === 1),
    (a5.zuoqi = a4.u8() === 1),
    (a5.max = a4.u8()),
    (a5.dinhTip = a4.str()),
    a5
  );
}
function Di(a4) {
  let a5 = a4.i32();
  return It(a4, { grade: a5, view: a4.i32() });
}
function Ei(a4) {
  let a5 = a4.i32(),
    a6 = It(a4, { grade: a5 });
  return ((a6.view = Math.max(a5, 1)), (a6.known = a5 > 0), a6);
}
function Ri(a4) {
  return {
    thuc: a4.i32(),
    lucky: a4.i32(),
    luckyMax: a4.i32(),
    item: a4.i32(),
    itemCount: a4.i32(),
    rate: a4.i32(),
    cond: a4.str(),
    name: a4.str(),
    condOk: a4.u8() === 1,
    have: a4.i32(),
    itemName: a4.str(),
    itemIcon: a4.i32(),
    upItem: a4.i32(),
    upHave: a4.i32(),
    poem: a4.str(),
    shop: a4.u8() === 1,
  };
}
function Gi(a4) {
  return { status: a4.u8(), lucky: a4.i32(), jiyuan: 0 };
}
var S = {
    learned: "Đã ngộ",
    start: "Bắt đầu",
    notYet: "Chưa lĩnh ngộ",
    gainTitle: "Thuộc tính tăng:",
    atk: "Công: +",
    def: "Thủ: +",
    hp: "Sinh lực: +",
    mp: "Nội lực: +",
    pp: "Thể lực: +",
    dinhOn: M["太玄顶级属性(已激活)"],
    dinhOff: M["太玄顶级属性(未激活)"],
    poem: M[
      "三杯吐然诺，五岳倒为轻。十步杀一人，千里不留行。纵死侠骨香，不惭世上英。问君何所侍，神功名太玄。"
    ].replace(/<br>/g, "\x0a"),
    closeOk: M["关闭面板"],
    closeCancel: M["继续领悟"],
    buy: "Mua",
    useUp: "Dùng [Thái Huyền Thăng Đơn]",
    useUpTip:
      "Sau khi dùng [Thái Huyền Thăng Đơn] nhấp [Mở lĩnh ngộ] có thể trực tiếp lĩnh ngộ [Thái Huyền Thần Công] tầng bất kỳ",
    cond: "ĐK ngộ: ",
    cost: "Tiêu hao: ",
    unit: " Quyển",
    rate: "Thành công: ",
    closeAsk: (a4) => [
      { text: M["太玄神功领悟祝福值重要提示"], cls: "kf-red" },
      ...M["太玄神功领悟失败将会增加一定的祝福值：祝福值越高下次领悟成功率越高。"]
        .split("<br>")
        .map((a5) => ({ text: a5.trim(), cls: "kf-green" })),
      { text: M["您当前已经积累了祝福值："] + a4 + M["点"], cls: "kf-red" },
    ],
  },
  Ut = class {
    constructor(a4, a5, a6, a7) {
      ((this.data = a6),
        (this.api = a7),
        (this.st = {
          grade: 0,
          view: 1,
          name: "",
          known: !1,
          atk: 0,
          def: 0,
          hp: 0,
          mp: 0,
          sp: 0,
          desc: "",
          dinh: !1,
          max: 24,
          dinhTip: "",
        }),
        (this.info = null),
        (this.follow = !0),
        (this.touched = !1));
      let a8 = f("div", "kf-page kf-th hidden");
      ((this.root = a8),
        (this.pose = f("img", "kf-th-pose")),
        (this.pose.alt = ""),
        (this.pose.draggable = !1),
        a8.appendChild(this.pose));
      for (let [af, ag] of [
        [1, 366],
        [3, 221],
        [223, 142],
      ]) {
        let ah = f("div", "kf-box-clear");
        (Object.assign(ah.style, {
          left: af === 1 ? "0" : "2px",
          top: af + "px",
          width: af === 1 ? "403px" : "399px",
          height: ag + "px",
        }),
          a8.appendChild(ah));
      }
      (a8.appendChild(f("div", "kf-th-gain-bg")),
        (this.dinhLine = h(a8, "kf-th-dinh")),
        (this.title = h(a8, "kf-th-title")),
        (this.prevBtn = i(a8, "kf-th-page kf-th-prev", "Thức trước", () => this.turn(-1))),
        (this.nextBtn = i(a8, "kf-th-page kf-th-next", "Thức sau", () => this.turn(1))),
        (this.learnBtn = i(a8, "kf-btn kf-btn-small kf-th-learn", S.start, () => this.openLearn())),
        (this.learnBtn.dataset.ct = "kungfu.th.linhngo"),
        (this.desc = h(a8, "kf-wrap kf-th-desc")),
        h(a8, "kf-th-gain-title", S.gainTitle),
        (this.gain = h(a8, "kf-th-gain")),
        a5.appendChild(a8),
        (this.learn = new A(a4, "th", {
          learn: () => {
            let ai = this.useUp.checked;
            this.api.send(G.Learn, (aj) =>
              aj.u8(ai ? Nt : this.st.grade + 1 >= this.max ? this.max : this.st.grade),
            );
          },
          notice: a7.notice,
          alertRoot: a7.alertRoot,
          onClose: () => this.render(),
        })));
      let a9 = this.learn;
      ((a9.delayMs = 300),
        (this.buyBtn = i(a9.root, "kf-btn kf-btn-second kf-th-buy", S.buy, () => {
          this.info && this.api.quote && this.api.quote(this.info.item);
        })),
        (this.useUp = i(a9.root, "kf-check kf-th-useup", "", () => {
          (this.useUp.classList.toggle("is-on"), this.syncTick());
        })),
        Object.defineProperty(this.useUp, "checked", {
          get: () => this.useUp.classList.contains("is-on"),
          set: (ai) => this.useUp.classList.toggle("is-on", !!ai),
        }));
      let aa = h(a9.root, "kf-th-useup-label kf-green", S.useUp);
      K(aa, S.useUpTip);
      let ab = a9.stopAuto.bind(a9);
      a9.stopAuto = (ai) => {
        (ab(ai), this.syncTick());
      };
      let ac = a9.autoSend.bind(a9);
      a9.autoSend = () => {
        (this.syncTick(), ac());
      };
      let ad = a9.close.bind(a9);
      ((this.forceClose = !1),
        (a9.close = (ai) => {
          let aj = this.info ? this.info.lucky : 0;
          if (this.forceClose || !a9.visible || aj <= 0) {
            ad(ai);
            return;
          }
          a9.ask(S.closeAsk(aj), (ak) => ak && this.closeNow(), [S.closeOk, S.closeCancel]);
        }),
        a7.onBag &&
          a7.onBag(() => {
            a9.visible && !a9.waiting && this.api.send(G.LearnInfo, (ai) => ai.i32(this.st.view));
          }));
    }
    get ["max"]() {
      return this.st.max || 24;
    }
    ["syncTick"]() {
      ((this.useUp.disabled = this.learn.auto), (this.learn.autoBtn.disabled = this.useUp.checked));
    }
    ["open"]() {
      ((this.follow = !0),
        this.api.readOnly || this.api.send(G.Panel, (a4) => a4.u8(0)),
        this.render());
    }
    ["close"]() {
      this.closeNow("now");
    }
    ["closeNow"](a4) {
      this.forceClose = !0;
      try {
        this.learn.close(a4);
      } finally {
        this.forceClose = !1;
      }
    }
    ["goto"](a4) {
      this.api.readOnly ||
        this.learn.visible ||
        ((this.follow = !1),
        this.api.send(G.Panel, (a5) => a5.u8(Math.max(1, Math.min(this.max, a4)))));
    }
    ["turn"](a4) {
      if (this.api.readOnly || this.learn.visible) return;
      this.follow = !1;
      let a5 = Math.max(1, Math.min(this.max, this.st.view + a4));
      this.api.send(G.Panel, (a6) => a6.u8(a5));
    }
    ["openLearn"]() {
      this.api.readOnly ||
        this.st.view !== this.st.grade + 1 ||
        ((this.useUp.checked = !1),
        this.syncTick(),
        this.api.send(G.LearnInfo, (a4) => a4.i32(this.st.view)),
        this.learn.open(),
        this.render());
    }
    ["setState"](a4) {
      ((this.st = a4), this.render());
    }
    ["setInfo"](a4) {
      ((this.info = a4), this.buyBtn.classList.toggle("hidden", !a4.shop), this.render());
    }
    ["onResult"](a4) {
      (this.learn.onResult(a4),
        a4.status === I && (this.closeNow("ok"), this.api.send(G.Panel, (a5) => a5.u8(0))));
    }
    ["render"]() {
      let a4 = this.st,
        a5 = !!this.api.readOnly,
        a6 = Math.max(1, Math.min(this.max, a5 ? a4.grade || 1 : a4.view));
      ((this.pose.src = a3("/res/ui/taixuanshengong/" + a6 + ".jpg")),
        (this.title.textContent = a4.name),
        (this.dinhLine.textContent = a4.dinh ? S.dinhOn : S.dinhOff),
        this.dinhLine.classList.toggle("is-on", a4.dinh),
        K(this.dinhLine, a4.dinhTip || ""),
        (this.desc.textContent = a4.desc),
        (this.gain.textContent = [
          S.atk + a4.atk,
          S.def + a4.def,
          S.hp + a4.hp,
          S.mp + a4.mp,
          S.pp + a4.sp,
        ].join("\x0a")));
      let a7 = this.learn.visible;
      ((this.prevBtn.disabled = a7 || a6 <= 1),
        (this.nextBtn.disabled = a7 || a6 >= this.max),
        l(this.prevBtn, a5),
        l(this.nextBtn, a5),
        l(this.learnBtn, a5),
        a4.grade >= a6
          ? ((this.learnBtn.textContent = S.learned), (this.learnBtn.disabled = !0))
          : a4.grade === a6 - 1
            ? ((this.learnBtn.textContent = S.start), (this.learnBtn.disabled = a7))
            : ((this.learnBtn.textContent = S.notYet), (this.learnBtn.disabled = !0)));
      let a8 = this.info;
      if (a8 && a7) {
        let a9 = a8.have >= a8.itemCount;
        (this.learn.show({
          desc: S.poem,
          lucky: a8.lucky,
          luckyMax: a8.luckyMax,
          itemName: a8.itemName,
          itemIcon: a8.itemIcon,
          itemEnough: a9,
          itemId: a8.item,
          itemHave: a8.have,
          lines: [
            [{ text: S.cond }, { text: a8.cond, tone: a8.condOk ? "ok" : "bad" }],
            [
              { text: S.cost },
              { text: a8.itemName + a8.itemCount + S.unit, tone: a9 ? "ok" : "bad" },
            ],
            [{ text: S.rate + a8.rate / 100 + "%" }],
          ],
        }),
          this.syncTick());
      }
    }
  },
  Qi = Object.freeze({ View: 57381, Learn: 57385 }),
  Ji = Object.freeze({ State: 57382, Table: 57384, Result: 57386 }),
  Wi = 255,
  Ie = 1,
  Ue = 2,
  $e = 4,
  He = 8,
  De = 16,
  Ee = 32,
  Zi = 200259,
  ts = 5447,
  es = 1;
function $t(a4) {
  return {
    dinh: (a4 & Ie) !== 0,
    cuc: (a4 & Ue) !== 0,
    noiCong: (a4 & $e) !== 0,
    vnd: (a4 & He) !== 0,
    nhamThu: (a4 & De) !== 0,
    thanCong: (a4 & Ee) !== 0,
  };
}
function ns(a4) {
  let a5 = a4.u8(),
    a6 = a4.i32(),
    a7 = a4.u8();
  return { grade: a5, lucky: a6, ...$t(a7), runs: a4.i32(), have: a4.i32(), haveDan: a4.i32() };
}
function is(a4) {
  let a5 = a4.u8(),
    a6 = a4.u8();
  return { grade: a5, lucky: 0, ...$t(a6), runs: a4.i32(), have: -1, haveDan: -1 };
}
function ss(a4) {
  let a5 = { level: a4.i32(), intro: a4.str(), desc: a4.str(), rows: [] },
    a6 = () => ({ id: a4.i32(), name: a4.str(), icon: a4.i32() });
  ((a5.item = a6()), (a5.dan = a6()));
  let a7 = (a9, aa) => {
    for (let ab of aa) a9[ab] = a4.i32();
    return a9;
  };
  ((a5.dinh = a7({ id: a4.i32(), name: a4.str() }, ["attack", "defence", "hp", "crit", "dodge"])),
    (a5.cuc = a7({ id: a4.i32(), name: a4.str() }, [
      "attack",
      "defence",
      "hp",
      "crit",
      "dodge",
      "skill",
    ])),
    (a5.noiCong = a7({ id: a4.i32(), name: a4.str() }, [
      "attack",
      "defence",
      "hp",
      "skill",
      "runAttack",
      "runSkillEvery",
      "maxRuns",
    ])));
  let a8 = a4.u8();
  for (let a9 = 0; a9 < a8; a9++)
    a5.rows.push(
      a7({ id: a9 + 1, name: a4.str(), cond: a4.str() }, [
        "attack",
        "defence",
        "hp",
        "mp",
        "sp",
        "itemCount",
        "rate",
        "luckyMax",
      ]),
    );
  return (
    (a5.shop = a4.u8() === 1),
    a4.left > 0 &&
      ((a5.vnd = { id: a4.i32(), name: a4.str(), skill: a4.i32() }),
      (a5.nhamThu = {
        id: a4.i32(),
        name: a4.str(),
        attack: a4.i64(),
        defence: a4.i64(),
        hp: a4.i64(),
        skill: a4.i64(),
      }),
      (a5.thanCong = { id: a4.i32(), name: a4.str() })),
    a5
  );
}
function os(a4) {
  return { status: a4.u8(), lucky: a4.i32(), jiyuan: 0 };
}
var q = Object.freeze({ View: 73501, Learn: 73505 }),
  hs = Object.freeze({ Info: 73502, Result: 73506 }),
  Re = 1,
  Ge = 2;
function ls(a4) {
  let a5 = a4.u8() === 1,
    a6 = a4.u8(),
    a7 = a4.u8(),
    a8 = a4.u8(),
    a9 = [];
  for (let ac = 0; ac < a8; ac++)
    a9.push({
      name: a4.str(),
      attack: a4.i32(),
      defence: a4.i32(),
      hp: a4.i32(),
      mp: a4.i32(),
      pp: a4.i32(),
      itemCount: a4.i32(),
      rate: a4.u8(),
      luckyMax: a4.i32(),
    });
  let aa = { open: a5, learned: a6, view: a7, rows: a9 };
  if (a8 === 0) return aa;
  aa.lucky = a4.i32();
  let ab = a4.u8();
  return (
    (aa.shop = (ab & Re) !== 0),
    (aa.skill = (ab & Ge) !== 0),
    (aa.intro = a4.str()),
    (aa.skillId = a4.i32()),
    (aa.skillFrom = a4.u8()),
    (aa.skillCd = a4.i32()),
    (aa.item = { id: a4.i32(), name: a4.str(), icon: a4.i32(), have: a4.i32() }),
    aa
  );
}
function cs(a4) {
  return { status: a4.u8(), lucky: a4.i32(), jiyuan: 0 };
}
var _ = {
    title: "Sinh Tử Phù",
    gain: "Thuộc tính thêm:",
    skill: "Kỹ năng",
    start: "Tăng công pháp",
    learned: "Đã ngộ",
    notYet: "Chưa ngộ",
    stats: ["Tấn công: ", "Phòng Thủ: ", "Sinh lực: ", "Nội lực: ", "Thể lực: "],
    skip: "Không thể lĩnh ngộ vượt cấp",
    done: "Tầng này đã lĩnh ngộ",
    cond: "ĐK ngộ: ",
    cost: "Tiêu hao: ",
    unit: " viên",
    rate: "Thành công: ",
    tang: (a4) => "Tầng " + a4,
    skillLock: (a4) => "Đột phá Sinh Tử Phù tầng " + a4 + " sẽ có kỹ năng",
    skillCd: (a4) => "Thời gian chờ: " + a4 + " giây",
    closeAsk: (a4) => [
      "Nhắc nhở điểm chúc phúc Sinh Tử Phù:",
      "Lĩnh ngộ Sinh Tử Phù thất bại sẽ tăng điểm chúc phúc.",
      "Điểm chúc phúc càng cao thì tỉ lệ lĩnh ngộ sẽ cao",
      "Điểm chúc phúc tích lũy hiện tại: " + a4 + " điểm",
    ],
    closeAskLabels: ["Đóng giao diện", "Tiếp tục lĩnh ngộ"],
  },
  Pe = (a4) => (a4 < 3 ? 0 : a4 <= 5 ? 1 : a4 <= 8 ? 2 : a4 <= 11 ? 3 : 4),
  Ke = 32,
  je = () => a3("/art/res/ui/UIditu/shengsifu/bg.swf/3.png"),
  Fe = (a4, a5) => a3("/art/res/ui/UIditu/shengsifu/" + a4 + ".swf/0.png?frame=" + a5),
  Ve = (a4) =>
    a4 ? [a4.attack, a4.defence, a4.hp, a4.mp, a4.pp].map((a5, a6) => _.stats[a6] + m(a5)) : [];
function qe(a4) {
  let a5 = [_.title, a4.intro, _.skillCd(Math.round((a4.skillCd || 0) / 1000))];
  return (a4.skill || a5.push(_.skillLock(a4.skillFrom || 1)), a5.filter(Boolean).join("\x0a"));
}
var Ye = new Set(),
  Ht = class {
    constructor(a4, a5, a6, a7) {
      ((this.api = a7),
        (this.st = null),
        (this.view = 1),
        (this.shown = !1),
        (this.frame = 1),
        (this.timer = 0),
        Ye.add(this));
      let a8 = f("div", "kf-page kf-stp hidden");
      ((this.root = a8), a8.appendChild(f("div", "kf-box-clear kf-stp-box")));
      let a9 = (aa) => {
        let ab = f("img", aa);
        return ((ab.alt = ""), (ab.draggable = !1), a8.appendChild(ab), ab);
      };
      ((this.bg = a9("kf-stp-bg")),
        (this.mc = a9("kf-stp-mc")),
        (this.prevBtn = i(a8, "kf-gl-arrow kf-gl-prev kf-stp-prev", "Trước", () => this.turn(-1))),
        (this.tang = h(a8, "kf-stp-tang")),
        (this.nextBtn = i(a8, "kf-gl-arrow kf-gl-next kf-stp-next", "Sau", () => this.turn(1))),
        (this.learnBtn = i(a8, "kf-btn kf-btn-small kf-stp-learn", _.start, () =>
          this.openLearn(),
        )),
        (this.learnBtn.dataset.ct = "kungfu.stp.dotpha"),
        h(a8, "kf-stp-title", _.title),
        (this.intro = h(a8, "kf-wrap kf-stp-intro")),
        h(a8, "kf-stp-gain-title", _.gain),
        (this.gain = h(a8, "kf-stp-gain")),
        h(a8, "kf-stp-skill-title", _.skill),
        (this.skillSlot = o(a8, "kf-stp-skill")),
        (this.skillSlot.node.dataset.ct = "kungfu.stp.kynang"),
        a5.appendChild(a8),
        (this.learn = new A(a4, "pl", {
          learn: () =>
            a7.send(q.Learn, (aa) =>
              aa.u8(Math.min(this.learned + 1, 254)).u8(this.learn.auto ? 1 : 0),
            ),
          notice: a7.notice,
          alertRoot: a7.alertRoot,
          onClose: () => this.render(),
          buy: () => this.st && a7.buy && a7.buy(this.st.item.id),
          closeAsk: () => (this.st && this.st.lucky > 0 ? _.closeAsk(this.st.lucky) : null),
          closeAskLabels: _.closeAskLabels,
        })),
        this.learn.root.classList.add("kf-learn-stp"),
        (this.learn.autoBtn.dataset.ct = "kungfu.stp.tudong"),
        (this.learn.startBtn.dataset.ct = "kungfu.stp.dotpha"),
        a7.onBag &&
          !a7.readOnly &&
          a7.onBag(() => {
            this.shown &&
              this.learn.visible &&
              !this.learn.auto &&
              a7.send(q.View, (aa) => aa.u8(0));
          }));
    }
    get ["learned"]() {
      return this.st ? this.st.learned : 0;
    }
    get ["max"]() {
      return this.st ? this.st.rows.length : 12;
    }
    ["open"]() {
      ((this.shown = !0),
        this.api.readOnly || this.api.send(q.View, (a4) => a4.u8(0)),
        this.startMc(),
        this.render());
    }
    ["close"]() {
      ((this.shown = !1), this.learn.close("now"), clearInterval(this.timer), (this.timer = 0));
    }
    ["startMc"]() {
      this.timer ||
        (typeof matchMedia == "function" &&
          matchMedia("(prefers-reduced-motion: reduce)").matches) ||
        (this.timer = setInterval(() => {
          !this.shown ||
            this.root.classList.contains("hidden") ||
            ((this.frame = (this.frame % Ke) + 1), this.drawMc());
        }, 83));
    }
    ["drawMc"]() {
      let a4 = Fe(Pe(this.view), this.frame);
      this.mc.dataset.src !== a4 && ((this.mc.dataset.src = a4), (this.mc.src = a4));
    }
    ["turn"](a4) {
      let a5 = Math.max(1, Math.min(this.max, this.view + a4));
      a5 === this.view ||
        this.learn.visible ||
        ((this.view = a5),
        this.api.readOnly
          ? this.api.ask && this.api.ask(a5)
          : this.api.send(q.View, (a6) => a6.u8(a5)),
        this.render());
    }
    ["openLearn"]() {
      if (!(this.api.readOnly || !this.st)) {
        if (this.learn.visible && !this.learn.closing) {
          this.learn.askClose();
          return;
        }
        if (this.view > this.learned + 1) {
          this.api.notice(_.skip);
          return;
        }
        if (this.view <= this.learned) {
          this.api.notice(_.done);
          return;
        }
        (this.learn.open(), this.api.send(q.View, (a4) => a4.u8(this.view)), this.render());
      }
    }
    ["setState"](a4) {
      !a4 ||
        !a4.rows ||
        a4.rows.length === 0 ||
        ((this.st = a4), (this.view = a4.view), this.render());
    }
    ["onResult"](a4) {
      (this.learn.onResult(a4), a4.status === I && this.learn.close("ok"));
    }
    ["render"]() {
      let a4 = this.st;
      if (!a4 || !a4.rows.length) return;
      let a5 = a4.rows,
        a6 = !!this.api.readOnly,
        a7 = this.learn.visible,
        a8 = a4.learned,
        a9 = je();
      (this.bg.dataset.src !== a9 && ((this.bg.dataset.src = a9), (this.bg.src = a9)),
        this.drawMc(),
        (this.tang.textContent = a5[this.view - 1] ? a5[this.view - 1].name : _.tang(this.view)),
        (this.prevBtn.disabled = a6 || a7 || this.view <= 1),
        (this.nextBtn.disabled = a6 || a7 || this.view >= a5.length),
        (this.intro.textContent = a4.intro),
        (this.gain.textContent = Ve(a5[this.view - 1]).join("\x0a")));
      let aa = a8 >= (a4.skillFrom || 1);
      (this.skillSlot.set(12245, "", !aa),
        this.skillSlot.noTitle || K(this.skillSlot.node, qe(a4)),
        this.view <= a8
          ? ((this.learnBtn.textContent = _.learned), (this.learnBtn.disabled = !0))
          : this.view === a8 + 1
            ? ((this.learnBtn.textContent = _.start), (this.learnBtn.disabled = a6 || a7))
            : ((this.learnBtn.textContent = _.notYet), (this.learnBtn.disabled = !0)),
        l(this.learnBtn, !1));
      let ab = a5[a8];
      if (ab && this.learn.visible) {
        let ac = a4.item.have >= ab.itemCount;
        (l(this.learn.buyBtn, !a4.shop),
          this.learn.show({
            desc: a4.intro,
            lucky: a4.lucky,
            luckyMax: ab.luckyMax,
            itemName: a4.item.name,
            itemIcon: a4.item.icon,
            itemEnough: ac,
            itemId: a4.item.id,
            itemHave: a4.item.have,
            lines: [
              [{ text: _.cond }, { text: _.title + "\x20" + ab.name, tone: "ok" }],
              [
                { text: _.cost },
                { text: a4.item.name + "\x20" + m(ab.itemCount) + _.unit, tone: ac ? "ok" : "bad" },
              ],
              [{ text: _.rate + ab.rate + "%" }],
            ],
          }));
      }
    }
  },
  it = Object.freeze({ View: 57261, Learn: 57263 }),
  xs = Object.freeze({ State: 57262, Result: 57264, Table: 57265 }),
  Dt = 0,
  rt = 1,
  ze = 1,
  Xe = 2,
  Qe = 4,
  X = 0,
  Et = 1;
function Rt(a4) {
  return { tang9: (a4 & ze) !== 0, cuc: (a4 & Xe) !== 0, fire: (a4 & Qe) !== 0 };
}
function bs(a4) {
  let a5 = a4.u8(),
    a6 = a4.u8();
  return {
    grade: a5,
    ...Rt(a6),
    exp: a4.i32(),
    expMax: a4.i32(),
    attack: a4.i32(),
    today: a4.i32(),
    have: a4.i32(),
  };
}
function Ts(a4) {
  let a5 = a4.u8(),
    a6 = a4.u8();
  return {
    grade: a5,
    ...Rt(a6),
    fire: !1,
    exp: a4.i32(),
    expMax: 0,
    attack: a4.i32(),
    today: 0,
    have: -1,
  };
}
function ws(a4) {
  let a5 = { level: a4.i32(), item: { id: a4.i32(), name: a4.str(), icon: a4.i32() } };
  ((a5.fireCount = a4.i32()),
    (a5.attackNormal = a4.i32()),
    (a5.attackFire = a4.i32()),
    (a5.resetHour = a4.u8()),
    (a5.intro = a4.str()),
    (a5.tang9 = {
      id: a4.i32(),
      item: a4.str(),
      name: a4.str(),
      attack: a4.i32(),
      defence: a4.i32(),
      hp: a4.i32(),
      skill: a4.i32(),
    }),
    (a5.cuc = {
      id: a4.i32(),
      name: a4.str(),
      attack: a4.i32(),
      defence: a4.i32(),
      hp: a4.i32(),
      crit: a4.i32(),
      dodge: a4.i32(),
      skill: a4.i32(),
    }),
    (a5.rows = []));
  for (let a6 = a4.u8(), a7 = 0; a7 < a6; a7++)
    a5.rows.push({ id: a7 + 1, name: a4.str(), progress: a4.i32(), itemCount: a4.i32() });
  return ((a5.shop = a4.u8() === 1), a5);
}
function ys(a4) {
  return {
    status: a4.u8(),
    exp: a4.i32(),
    expMax: a4.i32(),
    gain: a4.i32(),
    attack: a4.i32(),
    today: a4.i32(),
    lit: a4.u8() === 1,
  };
}
var C = {
    intro: "Giới thiệu",
    introTitle: "Thất Quyền",
    gainTitle: "Thuộc tính Thất Thương Quyền:",
    atk: "Tấn công: ",
    start: "Bắt đầu",
    auto: "Tự động",
    stop: "Ngừng lĩnh ngộ",
    learned: "Đã lĩnh ngộ",
    notYet: "Chưa lĩnh ngộ",
    buy: "Mua",
    cost: (a4) => "Tốn: " + a4 + " Quyển",
    have: (a4) => "Có: " + (a4 < 0 ? "?" : m(a4)),
    level: (a4, a5) => "Tầng " + a4 + ": [" + a5 + "]",
    tang9Need: (a4) => "Đủ 8 tầng, dùng [" + a4 + "] để kích hoạt tầng ẩn",
    tang9On: (a4) => a4 + " (Đã kích hoạt)",
    cucOn: (a4) => a4 + " (Đã kích hoạt)",
    tat: (a4) => a4 + " (đang tắt)",
    tatTip: "Đang tắt, tạm chưa cộng chỉ số (tiến độ vẫn giữ)",
    atkUp: "Tấn công +",
    lit: (a4, a5) =>
      "Hôm nay đã lĩnh ngộ đủ " + a4 + " lần, lửa đã cháy: mỗi lần sau +" + a5 + " tấn công!",
    autoOn: "Đã bắt đầu tự lĩnh ngộ!",
    autoOff: "Đã ngừng tự lĩnh ngộ!",
    autoAsk: [
      "Muốn tự động dùng Đạo cụ lĩnh ngộ trong túi để nâng cấp chiêu thức không?",
      "Hệ thống sẽ tự động dừng khi:",
      "1.Đạo cụ nâng cấp trong túi đã dùng hết",
      "2. Lĩnh ngộ thành công chiêu thức này",
      "3. Nhấp nút Ngừng lĩnh ngộ hoặc đóng giao diện Lĩnh ngộ",
    ],
    autoAskLabels: ["Bắt đầu tự lĩnh ngộ", "Hủy"],
  },
  Je = 120,
  Gt = 9,
  We = (a4) => a3("/res/ui/qishangquan/" + a4 + ".png");
function Ze(a4) {
  return [
    a4.fireCount +
      " lần đầu mỗi ngày: +" +
      a4.attackNormal +
      " tấn công / lần. Từ lần " +
      (a4.fireCount + 1) +
      ": rực lửa +" +
      a4.attackFire +
      " / lần.",
    a4.resetHour + " giờ sáng mất lửa, tiến độ giữ nguyên.",
  ];
}
var Pt = new Set(),
  Kt = class {
    constructor(a4, a5, a6, a7) {
      ((this.data = a6),
        (this.api = a7),
        (this.st = {
          grade: 0,
          tang9: !1,
          cuc: !1,
          fire: !1,
          exp: 0,
          expMax: 0,
          attack: 0,
          today: 0,
          have: -1,
        }),
        (this.view = 1),
        (this.shown = !1),
        (this.auto = !1),
        (this.waiting = !1),
        (this.timer = 0),
        Pt.add(this));
      let a8 = f("div", "kf-page kf-tq hidden");
      this.root = a8;
      for (let [aa, ab, ac, ad] of [
        [0, 2, 402, 365],
        [2, 4, 398, 203],
        [2, 231, 203, 134],
        [204, 231, 196, 134],
      ]) {
        let af = f("div", "kf-box-clear");
        (Object.assign(af.style, {
          left: aa + "px",
          top: ab + "px",
          width: ac + "px",
          height: ad + "px",
        }),
          a8.appendChild(af));
      }
      (a8.appendChild(f("div", "kf-tq-bg")),
        (this.imgs = ["l", "c", "r"].map((ag) => {
          let ah = f("img", "kf-tq-img kf-tq-img-" + ag);
          return (
            (ah.alt = ""),
            (ah.draggable = !1),
            ah.addEventListener("error", () => l(ah, !0)),
            a8.appendChild(ah),
            ah
          );
        })),
        (this.title = h(a8, "kf-tq-title")),
        (this.introBtn = i(a8, "kf-btn kf-btn-second kf-tq-intro-btn", C.intro, () =>
          this.toggleIntro(),
        )),
        (this.prevBtn = i(a8, "kf-gl-arrow kf-gl-prev kf-tq-prev", "Tầng trước", () =>
          this.turn(-1),
        )),
        (this.nextBtn = i(a8, "kf-gl-arrow kf-gl-next kf-tq-next", "Tầng sau", () => this.turn(1))),
        (this.tang9Line = h(a8, "kf-tq-line kf-tq-l9 kf-green")),
        (this.cucLine = h(a8, "kf-tq-line kf-tq-lcuc kf-green")),
        (this.tang9Line.dataset.ct = "kungfu.tq.tang9"),
        (this.cucLine.dataset.ct = "kungfu.tq.bikip"),
        (this.hint = h(a8, "kf-tq-hint kf-yellow")),
        (this.bar = f("div", "kf-tq-bar")),
        (this.barFill = f("div", "kf-tq-bar-fill")),
        (this.barNum = f("div", "kf-tq-bar-num")),
        this.bar.append(this.barFill, this.barNum),
        a8.appendChild(this.bar),
        (this.fx = f("div", "kf-tq-fx")),
        a8.appendChild(this.fx),
        h(a8, "kf-tq-gain-title kf-orange", C.gainTitle),
        (this.gain = h(a8, "kf-tq-gain kf-green")),
        (this.fireText = h(a8, "kf-wrap kf-tq-fire")),
        (this.itemName = h(a8, "kf-tq-item-name kf-orange")),
        (this.itemSlot = o(a8, "kf-tq-item")),
        H(this.itemSlot.node, () =>
          this.table() ? { id: this.table().item.id, count: Math.max(this.st.have, 1) } : null,
        ),
        (this.haveText = h(a8, "kf-tq-have kf-yellow")),
        (this.buyBtn = i(
          a8,
          "kf-btn kf-btn-second kf-tq-buy",
          C.buy,
          () => this.table() && a7.buy && a7.buy(this.table().item.id),
        )),
        (this.costText = h(a8, "kf-tq-cost")),
        (this.startBtn = i(a8, "kf-btn kf-btn-second kf-tq-start", C.start, () => this.start())),
        (this.autoBtn = i(a8, "kf-btn kf-btn-second kf-tq-auto", C.auto, () => this.toggleAuto())),
        (this.startBtn.dataset.ct = "kungfu.tq.linhngo"),
        (this.autoBtn.dataset.ct = "kungfu.tq.tudong"),
        (this.introBox = f("div", "kf-tq-introbox hidden")));
      let a9 = f("div", "kf-tq-introbox-head", C.introTitle);
      (i(a9, "kf-close kf-tq-introbox-x", "Đóng", () => l(this.introBox, !0)),
        (this.introText = f("div", "kf-tq-introbox-text")),
        this.introBox.append(a9, this.introText),
        a8.appendChild(this.introBox),
        tn(this.introBox, a9),
        a5.appendChild(a8),
        a7.onCongTac && a7.onCongTac(() => this.render()),
        a7.onBag &&
          a7.onBag(() => {
            this.shown && !this.auto && !this.waiting && a7.send(it.View, (ag) => ag.u8(1));
          }),
        this.build());
    }
    ["table"]() {
      return this.data.tq || null;
    }
    static ["setTable"](a4, a5) {
      a4.tq = a5;
      for (let a6 of Pt) ((a6.data.tq = a5), a6.build());
    }
    ["build"]() {
      let a4 = this.table();
      if (a4) {
        ((this.itemName.textContent = a4.item.name),
          (this.introText.textContent = a4.intro),
          (this.fireText.textContent = ""));
        let [a5, a6] = Ze(a4);
        this.fireText.append(f("span", "kf-orange", a5), f("br"), f("span", "kf-yellow", a6));
      }
      this.render();
    }
    get ["max"]() {
      return this.table() ? Math.min(this.table().rows.length + 1, Gt) : Gt;
    }
    ["homeView"]() {
      let a4 = this.st,
        a5 = this.table() ? this.table().rows.length : 8;
      return a4.tang9 ? a5 + 1 : Math.max(1, Math.min(a4.grade + (this.api.readOnly ? 0 : 1), a5));
    }
    ["open"]() {
      ((this.shown = !0),
        (this.view = this.homeView()),
        this.api.readOnly
          ? !this.table() && this.api.needTable && this.api.needTable()
          : this.api.send(it.View, (a4) => a4.u8(0)),
        this.render());
    }
    ["close"]() {
      ((this.shown = !1), this.stopAuto(!0), l(this.introBox, !0));
    }
    ["turn"](a4) {
      ((this.view = Math.max(1, Math.min(this.view + a4, this.max))), this.render());
    }
    ["toggleIntro"]() {
      l(this.introBox, !this.introBox.classList.contains("hidden"));
    }
    ["setState"](a4) {
      let a5 = a4.grade !== this.st.grade || a4.tang9 !== this.st.tang9;
      ((this.st = a4), (a5 || this.api.readOnly) && (this.view = this.homeView()), this.render());
    }
    ["start"]() {
      this.api.readOnly || this.waiting || (this.stopAuto(!1), this.send(Dt));
    }
    ["send"](a4) {
      ((this.waiting = !0),
        clearTimeout(this.timer),
        (this.timer = setTimeout(() => {
          ((this.waiting = !1), this.stopAuto(!1));
        }, 4000)),
        this.api.send(it.Learn, (a5) => a5.u8(a4).u8(Math.min(this.st.grade + 1, 255))));
    }
    ["ask"](a4, a5, a6) {
      O(this.api.alertRoot, { lines: a4, confirm: !0, onClose: a5, ok: a6[0], cancel: a6[1] });
    }
    ["toggleAuto"]() {
      if (!this.api.readOnly) {
        if (this.auto) {
          this.stopAuto(!0);
          return;
        }
        this.ask(
          C.autoAsk,
          (a4) => {
            !a4 ||
              !this.shown ||
              E("kungfu.tq.tudong") ||
              ((this.auto = !0),
              this.api.notice(C.autoOn),
              this.render(),
              this.waiting || this.send(rt));
          },
          C.autoAskLabels,
        );
      }
    }
    ["stopAuto"](a4) {
      this.auto && ((this.auto = !1), a4 && this.api.notice(C.autoOff), this.render());
    }
    ["onResult"](a4) {
      (clearTimeout(this.timer),
        (this.waiting = !1),
        Object.assign(this.st, {
          exp: a4.exp,
          expMax: a4.expMax,
          attack: a4.attack,
          today: a4.today,
        }),
        a4.gain > 0 &&
          ((this.st.fire = this.table() ? a4.today >= this.table().fireCount : this.st.fire),
          a4.status === X &&
            (this.st.have = Math.max(
              -1,
              this.st.have -
                ((this.table() && this.table().rows[this.st.grade]) || { itemCount: 0 }).itemCount,
            )),
          this.float(C.atkUp + a4.gain, "kf-yellow"),
          a4.status === X && a4.exp > 0 && a4.exp % 10 === 0 && this.firework(),
          a4.lit &&
            this.table() &&
            this.float(
              C.lit(this.table().fireCount, this.table().attackFire),
              "kf-red kf-tq-float-big",
            )),
        a4.status === X && this.auto && this.shown
          ? (this.timer = setTimeout(() => {
              this.auto && this.shown && !this.waiting && this.send(rt);
            }, Je))
          : a4.status !== X && (this.stopAuto(!1), a4.status === Et && this.firework()),
        this.render());
    }
    ["float"](a4, a5) {
      let a6 = f("div", "kf-tq-float " + a5, a4);
      (this.root.appendChild(a6), setTimeout(() => a6.remove(), 1600));
    }
    ["firework"]() {
      (this.fx.classList.remove("is-on"), this.fx.offsetWidth, this.fx.classList.add("is-on"));
    }
    ["render"]() {
      let a4 = this.table(),
        a5 = this.st,
        a6 = !!this.api.readOnly,
        a7 = a4 ? a4.rows.length : 8,
        a8 = Math.max(1, Math.min(this.view, this.max));
      this.view = a8;
      let a9 = (am) => am <= a5.grade || (am === a7 + 1 && a5.tang9),
        aa = (am) => (a4 ? (am <= a7 ? a4.rows[am - 1].name : a4.tang9.name) : "");
      ((this.title.textContent = a4 ? C.level(a8, aa(a8)) : ""),
        (this.prevBtn.disabled = a8 <= 1),
        (this.nextBtn.disabled = a8 >= this.max),
        [
          [this.imgs[0], a8 - 1],
          [this.imgs[1], a8],
          [this.imgs[2], a8 + 1],
        ].forEach(([am, ao]) => {
          let ap = ao >= 1 && ao <= this.max;
          if ((l(am, !ap), ap)) {
            let aq = We(ao);
            (am.dataset.src !== aq && ((am.dataset.src = aq), (am.src = aq)),
              am.classList.toggle("kf-gray", am !== this.imgs[1] || !a9(ao)));
          }
        }));
      let ab = a5.grade + 1,
        ac = !a4 || ab > a7,
        ad = a5.expMax || (a4 && a4.rows[a5.grade] ? a4.rows[a5.grade].progress : 0),
        af = a8 <= a5.grade || (a8 === a7 + 1 && a5.tang9) ? ad || 300 : a8 === ab ? a5.exp : 0,
        ag = a8 === ab ? ad : a4 && a4.rows[a8 - 1] ? a4.rows[a8 - 1].progress : ad || 300;
      ((this.barFill.style.width = (ag > 0 ? Math.min(af / ag, 1) * 100 : a9(a8) ? 100 : 0) + "%"),
        (this.barNum.textContent = a8 === a7 + 1 ? (a5.tang9 ? C.learned : "") : af + "/" + ag),
        this.bar.classList.toggle("is-fire", !a6 && a5.fire),
        (this.gain.textContent = C.atk + m(a5.attack)));
      let ah = B("kungfu.tq.tang9"),
        ai = B("kungfu.tq.bikip");
      if (
        ((this.tang9Line.textContent = a4 ? (ah ? C.tat : C.tang9On)(a4.tang9.name) : ""),
        l(this.tang9Line, !a5.tang9),
        this.tang9Line.classList.toggle("kf-green", !ah),
        (this.cucLine.textContent = a4 ? (ai ? C.tat : C.cucOn)(a4.cuc.name) : ""),
        l(this.cucLine, !a5.cuc),
        this.cucLine.classList.toggle("kf-green", !ai),
        a4)
      ) {
        let am = a4.tang9;
        K(
          this.tang9Line,
          ah
            ? C.tatTip
            : "Tấn công " +
                m(am.attack) +
                ", Phòng thủ " +
                m(am.defence) +
                ", Sinh lực " +
                m(am.hp) +
                ", Tất cả võ công tăng " +
                am.skill +
                " tầng",
        );
        let ao = a4.cuc;
        K(
          this.cucLine,
          ai
            ? C.tatTip
            : "Tấn công " +
                m(ao.attack) +
                ", Phòng thủ " +
                m(ao.defence) +
                ", Sinh lực " +
                m(ao.hp) +
                ", Bạo kích " +
                m(ao.crit) +
                ", Né tránh " +
                m(ao.dodge) +
                ", Tất cả võ công tăng " +
                ao.skill +
                " tầng",
        );
      }
      this.hint.textContent = a4 && a8 === a7 + 1 && !a5.tang9 ? C.tang9Need(a4.tang9.item) : "";
      let aj = a4 && a4.rows[Math.min(a8, a7) - 1],
        ak = aj ? aj.itemCount : 10;
      (a4 && this.itemSlot.set(a4.item.icon, "", a5.have === 0),
        (this.haveText.textContent = a6 ? "" : C.have(a5.have)),
        (this.costText.textContent = C.cost(ak)),
        (this.costText.className = "kf-abs kf-tq-cost " + (a5.have >= ak ? "kf-green" : "kf-red")),
        l(this.buyBtn, a6 || !(a4 && a4.shop)),
        (this.buyBtn.disabled = a8 === a7 + 1));
      let al = a8 === a7 + 1;
      (l(this.startBtn, a6 || al),
        l(this.autoBtn, a6 || al || a8 <= a5.grade),
        a8 === ab && !ac
          ? ((this.startBtn.textContent = C.start),
            (this.startBtn.disabled = this.auto || this.waiting),
            (this.autoBtn.disabled = !1))
          : ((this.startBtn.textContent = a8 <= a5.grade ? C.learned : C.notYet),
            (this.startBtn.disabled = !0),
            (this.autoBtn.disabled = !this.auto)),
        (this.autoBtn.textContent = this.auto ? C.stop : C.auto),
        l(this.itemSlot.node, a6),
        l(this.itemName, a6),
        l(this.costText, a6 || al));
    }
  };
function tn(a4, a5) {
  let a6 = null;
  (a5.addEventListener("pointerdown", (a8) => {
    a8.button !== 0 ||
      (a8.target && a8.target.tagName === "BUTTON") ||
      ((a6 = { x: a8.clientX - a4.offsetLeft, y: a8.clientY - a4.offsetTop }),
      a5.setPointerCapture(a8.pointerId));
  }),
    a5.addEventListener("pointermove", (a8) => {
      a6 &&
        ((a4.style.left = Math.max(-150, a8.clientX - a6.x) + "px"),
        (a4.style.top = Math.max(0, a8.clientY - a6.y) + "px"));
    }));
  let a7 = () => {
    a6 = null;
  };
  (a5.addEventListener("pointerup", a7), a5.addEventListener("pointercancel", a7));
}
var Q = Object.freeze({ View: 54301, Learn: 54305 }),
  Ns = Object.freeze({ Info: 54302, Result: 54306 }),
  en = 1,
  nn = 2;
function Is(a4) {
  let a5 = a4.u8() === 1,
    a6 = a4.u8(),
    a7 = a4.u8(),
    a8 = a4.u8(),
    a9 = [];
  for (let ac = 0; ac < a8; ac++)
    a9.push({
      name: a4.str(),
      attack: a4.i32(),
      defence: a4.i32(),
      hp: a4.i32(),
      crit: a4.i32(),
      dodge: a4.i32(),
      itemCount: a4.i32(),
      copper: a4.i32(),
      rate: a4.u8(),
      luckyMax: a4.i32(),
      intro: a4.str(),
      desc: a4.str(),
    });
  let aa = { open: a5, learned: a6, view: a7, rows: a9 };
  if (a8 === 0) return aa;
  aa.lucky = a4.i32();
  let ab = a4.u8();
  return (
    (aa.shop = (ab & en) !== 0),
    (aa.skillOn = (ab & nn) !== 0),
    (aa.level = a4.i32()),
    (aa.learnText = a4.str()),
    (aa.skillName = a4.str()),
    (aa.skillDesc = a4.str()),
    (aa.skillIcon = a4.i32()),
    (aa.pkPct = a4.u8()),
    (aa.item = { id: a4.i32(), name: a4.str(), icon: a4.i32(), have: a4.i32() }),
    (aa.copper = a4.i32()),
    aa
  );
}
function Us(a4) {
  return { status: a4.u8(), lucky: a4.i32(), jiyuan: 0 };
}
var L = {
    title: "Ngũ Hình Quyền",
    gain: "Thuộc tính thêm:",
    skill: "Kỹ năng",
    learn: "Lĩnh ngộ thức này",
    learned: "Đã ngộ",
    notYet: "Chưa lĩnh ngộ",
    canLearn: "Có thể lĩnh ngộ",
    tipName: "Tên chiêu: ",
    tipState: "Trạng thái lĩnh ngộ: ",
    tipCond: "Điều kiện lĩnh ngộ: ",
    tipDesc: "Miêu tả chiêu thức: ",
    none: "(không)",
    stats: ["Tấn công: ", "Phòng Thủ: ", "Sinh lực: ", "Bạo kích: ", "Né tránh: "],
    skip: "Không thể lĩnh ngộ vượt cấp",
    done: "Thức này đã lĩnh ngộ",
    cond: "ĐK ngộ: ",
    cost: "Tiêu hao: ",
    copper: "Đồng: ",
    rate: "Thành công: ",
    level: (a4) => "Đạt cấp " + a4,
    skillOff: "Ngộ đủ 6 thức để kích hoạt",
    closeAsk: (a4) => [
      "Nhắc nhở điểm chúc phúc khi lĩnh ngộ Ngũ Hình Quyền:",
      "Lĩnh ngộ thất bại sẽ tăng điểm chúc phúc,",
      "chúc phúc đầy thì lần lĩnh ngộ sau chắc chắn thành công.",
      "Điểm chúc phúc hiện có: " + a4 + " điểm",
    ],
    closeAskLabels: ["Đóng giao diện", "Tiếp tục lĩnh ngộ"],
  },
  sn = (a4) => "/res/ui/wuxingquan/" + Math.max(1, a4) + ".jpg",
  on = (a4) => a2(a1.UI, "ui.wuxingquan.btn." + a4),
  an = [35, 90, 150, 205, 260, 315],
  Ft = (a4, a5) => (a5 < a4.learned ? 1 : a5 === a4.learned ? 2 : 0);
function hn(a4) {
  return a4
    ? [a4.attack, a4.defence, a4.hp, a4.crit, a4.dodge]
        .map((a5, a6) => (a5 ? L.stats[a6] + a5 : ""))
        .filter(Boolean)
    : [];
}
function ln(a4, a5) {
  let a6 = a4.rows[a5],
    a7 = Ft(a4, a5),
    a8 = a7 === 1 ? L.learned : a7 === 2 ? L.canLearn : L.notYet,
    a9 = a5 === 0 ? L.none : a4.rows[a5 - 1].name;
  return [L.tipName + a6.name, L.tipState + a8, L.tipCond + a9, L.tipDesc + a6.desc].join("\x0a");
}
var cn = (a4) =>
    [a4.skillName, a4.skillDesc, a4.skillOn ? "" : L.skillOff].filter(Boolean).join("\x0a"),
  rn = new Set(),
  jt = class {
    constructor(a4, a5, a6, a7) {
      ((this.api = a7), (this.st = null), (this.view = 1), (this.shown = !1), rn.add(this));
      let a8 = f("div", "kf-page kf-nh hidden");
      ((this.root = a8),
        a8.appendChild(f("div", "kf-box-clear kf-nh-box")),
        (this.bg = f("img", "kf-nh-bg")),
        (this.bg.alt = ""),
        (this.bg.draggable = !1),
        a8.appendChild(this.bg),
        (this.btns = an.map((a9, aa) => {
          let ab = i(a8, "kf-nh-thuc", String(aa + 1), () => this.pick(aa + 1));
          return (
            (ab.style.left = a9 + "px"),
            (ab.style.backgroundImage = 'url("' + on(aa + 1) + "\x22)"),
            ab
          );
        })),
        (this.name = h(a8, "kf-nh-name")),
        (this.learnBtn = i(a8, "kf-btn kf-btn-small kf-nh-learn", L.learn, () => this.openLearn())),
        (this.learnBtn.dataset.ct = "kungfu.nh.linhngo"),
        (this.intro = h(a8, "kf-wrap kf-nh-intro")),
        h(a8, "kf-nh-gain-title", L.gain),
        (this.gain = h(a8, "kf-nh-gain")),
        h(a8, "kf-nh-skill-title", L.skill),
        (this.skillSlot = o(a8, "kf-nh-skill")),
        (this.skillSlot.node.dataset.ct = "kungfu.nh.kynang"),
        a5.appendChild(a8),
        (this.learn = new A(a4, "pl", {
          learn: () =>
            a7.send(Q.Learn, (a9) =>
              a9.u8(Math.min(this.learned + 1, 254)).u8(this.learn.auto ? 1 : 0),
            ),
          notice: a7.notice,
          alertRoot: a7.alertRoot,
          onClose: () => this.render(),
          buy: () => this.st && a7.buy && a7.buy(this.st.item.id),
          closeAsk: () => (this.st && this.st.lucky > 0 ? L.closeAsk(this.st.lucky) : null),
          closeAskLabels: L.closeAskLabels,
        })),
        this.learn.root.classList.add("kf-learn-nh"),
        (this.learn.autoBtn.dataset.ct = "kungfu.nh.tudong"),
        (this.learn.startBtn.dataset.ct = "kungfu.nh.linhngo"),
        (this.learn.buyBtn.dataset.ct = "kungfu.nh.linhngo"),
        a7.onBag &&
          !a7.readOnly &&
          a7.onBag(() => {
            this.shown &&
              this.learn.visible &&
              !this.learn.auto &&
              a7.send(Q.View, (a9) => a9.u8(0));
          }));
    }
    get ["learned"]() {
      return this.st ? this.st.learned : 0;
    }
    ["open"]() {
      ((this.shown = !0),
        this.api.readOnly || this.api.send(Q.View, (a4) => a4.u8(0)),
        this.render());
    }
    ["close"]() {
      ((this.shown = !1), this.learn.close("now"));
    }
    ["pick"](a4) {
      !this.st ||
        this.learn.visible ||
        a4 === this.view ||
        ((this.view = Math.max(1, Math.min(this.st.rows.length, a4))),
        this.api.readOnly && this.api.ask && this.api.ask(this.view),
        this.render());
    }
    ["openLearn"]() {
      if (!(this.api.readOnly || !this.st)) {
        if (this.learn.visible && !this.learn.closing) {
          this.learn.askClose();
          return;
        }
        if (this.view > this.learned + 1) {
          this.api.notice(L.skip);
          return;
        }
        if (this.view <= this.learned) {
          this.api.notice(L.done);
          return;
        }
        (this.learn.open(), this.api.send(Q.View, (a4) => a4.u8(this.view)), this.render());
      }
    }
    ["setState"](a4) {
      !a4 ||
        !a4.rows ||
        a4.rows.length === 0 ||
        ((this.st = a4), (this.view = a4.view), this.render());
    }
    ["onResult"](a4) {
      (this.learn.onResult(a4), a4.status === I && this.learn.close("ok"));
    }
    ["render"]() {
      let a4 = this.st;
      if (!a4 || !a4.rows.length) return;
      let a5 = a4.rows,
        a6 = !!this.api.readOnly,
        a7 = this.learn.visible,
        a8 = a4.learned,
        a9 = a3(sn(this.view));
      (this.bg.dataset.src !== a9 && ((this.bg.dataset.src = a9), (this.bg.src = a9)),
        this.btns.forEach((ac, ad) => {
          (l(ac, ad >= a5.length),
            ad < a5.length &&
              (ac.classList.toggle("is-gray", Ft(a4, ad) === 0),
              ac.classList.toggle("is-on", ad + 1 === this.view),
              (ac.disabled = a7),
              K(ac, ln(a4, ad))));
        }));
      let aa = a5[this.view - 1];
      ((this.name.textContent = aa ? aa.name : ""),
        (this.intro.textContent = aa ? aa.intro : ""),
        (this.gain.textContent = hn(aa).join("\x0a")),
        this.skillSlot.set(a4.skillIcon, "", !a4.skillOn),
        K(this.skillSlot.node, cn(a4)),
        this.view <= a8
          ? ((this.learnBtn.textContent = L.learned), (this.learnBtn.disabled = !0))
          : this.view === a8 + 1
            ? ((this.learnBtn.textContent = L.learn), (this.learnBtn.disabled = a6 || a7))
            : ((this.learnBtn.textContent = L.notYet), (this.learnBtn.disabled = !0)),
        l(this.learnBtn, a6));
      let ab = a5[a8];
      if (ab && this.learn.visible) {
        let ac = a4.item.have >= ab.itemCount,
          ad = a4.copper >= ab.copper;
        l(this.learn.buyBtn, !a4.shop);
        let af = [
          [
            { text: L.cond },
            a8 === 0
              ? { text: L.level(a4.level), tone: "ok" }
              : { text: a5[a8 - 1].name, tone: "ok" },
          ],
          [
            { text: L.cost },
            {
              text:
                ab.copper > 0
                  ? a4.item.name + "\x0a×" + m(ab.itemCount) + ",\x20" + L.copper + m(ab.copper)
                  : a4.item.name + "×" + m(ab.itemCount),
              tone: ac && ad ? "ok" : "bad",
            },
          ],
          [{ text: L.rate + ab.rate + "%" }],
        ];
        this.learn.show({
          desc: a4.learnText,
          lucky: a4.lucky,
          luckyMax: ab.luckyMax,
          itemName: a4.item.name,
          itemIcon: a4.item.icon,
          itemEnough: ac,
          itemId: a4.item.id,
          itemHave: a4.item.have,
          lines: af,
        });
      }
    }
  },
  Y = Object.freeze({ View: 55601, Learn: 55605, Forge: 55609 }),
  Fs = Object.freeze({ Info: 55602, Result: 55606, Forge: 55610 }),
  dn = 1,
  un = 2,
  fn = 4;
function Vs(a4) {
  let a5 = a4.u8() === 1,
    a6 = a4.u8(),
    a7 = a4.u8(),
    a8 = a4.u8(),
    a9 = [];
  for (let ad = 0; ad < a8; ad++)
    a9.push({
      name: a4.str(),
      hp: a4.i32(),
      def: a4.i32(),
      mp: a4.i32(),
      sp: a4.i32(),
      ve: a4.i32(),
      rate: a4.u8(),
      itemCount: a4.i32(),
      luckyMax: a4.i32(),
    });
  let aa = { open: a5, learned: a6, view: a7, rows: a9 };
  if (a8 === 0) return aa;
  ((aa.ve = a4.i32()), (aa.bar = [a4.i32(), a4.i32(), a4.i32(), a4.i32()]), (aa.lucky = a4.i32()));
  let ab = a4.u8();
  ((aa.forged = (ab & dn) !== 0),
    (aa.shop = (ab & un) !== 0),
    (aa.ready = (ab & fn) !== 0),
    (aa.level = a4.i32()),
    (aa.intro = a4.str()),
    (aa.skillDesc = a4.str()),
    (aa.skillLearn = a4.i32()));
  let ac = () => ({ id: a4.i32(), name: a4.str(), icon: a4.i32(), have: a4.i32() });
  return (
    (aa.veItem = ac()),
    (aa.item = ac()),
    (aa.forgeItem = ac()),
    (aa.forgeCount = a4.i32()),
    (aa.forgeAttack = a4.i32()),
    aa
  );
}
function qs(a4) {
  return { status: a4.u8(), lucky: a4.i32(), jiyuan: 0 };
}
var y = {
    title: "Chung Tráo",
    learn: "Lĩnh ngộ thức này",
    learned: "Đã ngộ",
    notYet: "Chưa lĩnh ngộ",
    gainHead: "Khi tầng Kim Chung Tráo cao có thể tăng:",
    forgeAdd: "thuộc tính tăng:công +",
    forgeDone: "Thuộc tính sau khi cường hóa: Tấn công +",
    forged: "Đã cường hóa: công +",
    forge: "Cường hóa",
    forgeTitle: "Cường hóa Kim Chung Tráo",
    bars: ["SL", "Phòng", "NL", "TL"],
    barNames: ["Sinh lực", "Phòng", "Nội lực", "Thể lực"],
    canUse: "Có thể dùng ",
    toTrain: " để tu luyện Kim Chung Tráo, ",
    drop: " Có thể đánh quái bản đồ cấp 70-90 nhận được",
    skillHead: "Giải thích kỹ năng Kim Chung Tráo",
    lock: "Khóa",
    skillOpen: (a4) => "Lĩnh ngộ ải " + a4 + " mở kỹ năng",
    skip: "Không thể lĩnh ngộ vượt cấp",
    done: "Ải này đã lĩnh ngộ",
    fill: (a4) => "Hãy dùng [" + a4 + "] tu luyện đầy thanh của ải này trước khi lĩnh ngộ",
    cond: "Đột phá: ",
    cost: "Tiêu hao: ",
    unit: " cái",
    rate: "Thành công: ",
    lv70: "đã đạt đến 70",
    train: "Tu luyện: ",
  },
  pn = { hold: 2, fps: 24 },
  gn = (a4) =>
    "res/data/mc/jinzhongzhao/JZZ" + (a4 <= 4 ? 1 : a4 <= 8 ? 2 : a4 <= 11 ? 3 : 4) + ".swf",
  Vt = (a4, a5) => (a4[a5 - 1] ? "T." + a5 + ":" + a4[a5 - 1].name : ""),
  kn = new Set(),
  qt = class {
    constructor(a4, a5, a6, a7) {
      ((this.api = a7), (this.st = null), (this.view = 1), (this.shown = !1), kn.add(this));
      let a8 = f("div", "kf-page kf-ct hidden");
      this.root = a8;
      for (let [a9, aa, ab, ac] of [
        [1, 1, 402, 200],
        [1, 201, 402, 92],
        [1, 293, 402, 73],
      ]) {
        let ad = f("div", "kf-box-clear");
        (Object.assign(ad.style, {
          left: a9 + "px",
          top: aa + "px",
          width: ab + "px",
          height: ac + "px",
        }),
          a8.appendChild(ad));
      }
      ((this.movie = new r(a8, "kf-ct-mc hidden", pn)),
        h(a8, "kf-ct-title", y.title),
        (this.intro = h(a8, "kf-wrap kf-ct-intro")),
        (this.prevBtn = i(a8, "kf-gl-arrow kf-gl-prev kf-ct-prev", "Ải trước", () =>
          this.turn(-1),
        )),
        (this.name = h(a8, "kf-ct-name")),
        (this.nextBtn = i(a8, "kf-gl-arrow kf-gl-next kf-ct-next", "Ải sau", () => this.turn(1))),
        (this.learnBtn = i(a8, "kf-btn kf-btn-small kf-ct-learn", y.learn, () => this.openLearn())),
        (this.learnBtn.dataset.ct = "kungfu.ct.linhngo"),
        (this.train = h(a8, "kf-ct-train")),
        h(a8, "kf-ct-gainhead", y.gainHead),
        (this.forgeText = h(a8, "kf-ct-forgetext")),
        (this.forgeBtn = i(a8, "kf-btn kf-btn-small kf-ct-forge", y.forge, () => this.askForge())),
        (this.forgeBtn.dataset.ct = "kungfu.ct.cuonghoa"),
        (this.bars = y.bars.map((af, ag) => {
          let ah = f("div", "kf-ct-bar kf-ct-bar" + ag);
          ah.appendChild(f("span", "kf-ct-bar-name", af));
          let ai = f("span", "kf-ct-bar-track"),
            aj = f("span", "kf-ct-bar-fill"),
            ak = f("span", "kf-ct-bar-num");
          return (
            ai.append(aj, ak),
            ah.appendChild(ai),
            a8.appendChild(ah),
            { box: ah, fill: aj, num: ak }
          );
        })),
        (this.useLine = h(a8, "kf-wrap kf-ct-use")),
        (this.veLinks = [0, 1].map(() => {
          let af = f("span", "kf-ct-link");
          return (
            H(af, () => (this.st && this.st.veItem ? { id: this.st.veItem.id, count: 1 } : null)),
            af
          );
        })),
        this.useLine.append(y.canUse, this.veLinks[0], y.toTrain, this.veLinks[1], y.drop),
        h(a8, "kf-ct-skillhead", y.skillHead),
        (this.skillDesc = h(a8, "kf-wrap kf-ct-skilldesc")),
        (this.lock = h(a8, "kf-ct-lock", y.lock)),
        a5.appendChild(a8),
        (this.learn = new A(a4, "pl", {
          learn: () =>
            a7.send(Y.Learn, (af) =>
              af.u8(Math.min(this.learned + 1, 255)).u8(this.learn.auto ? 1 : 0),
            ),
          notice: a7.notice,
          alertRoot: a7.alertRoot,
          onClose: () => this.render(),
          buy: () => this.st && a7.buy && a7.buy(this.st.item.id),
        })),
        this.learn.root.classList.add("kf-learn-ct"),
        (this.learn.autoBtn.dataset.ct = "kungfu.ct.tudong"),
        (this.learn.startBtn.dataset.ct = "kungfu.ct.linhngo"));
    }
    get ["learned"]() {
      return this.st ? this.st.learned : 0;
    }
    get ["max"]() {
      return this.st ? this.st.rows.length : 12;
    }
    ["open"]() {
      ((this.shown = !0),
        this.api.readOnly || this.api.send(Y.View, (a4) => a4.u8(0)),
        this.render());
    }
    ["close"]() {
      ((this.shown = !1), this.movie.stop(), this.learn.close("now"));
    }
    ["turn"](a4) {
      let a5 = Math.max(1, Math.min(this.max, this.view + a4));
      a5 === this.view ||
        this.learn.visible ||
        ((this.view = a5),
        this.api.readOnly
          ? this.api.ask && this.api.ask(a5)
          : this.api.send(Y.View, (a6) => a6.u8(a5)),
        this.render());
    }
    ["openLearn"]() {
      if (!(this.api.readOnly || !this.st)) {
        if (this.learn.visible && !this.learn.closing) {
          this.learn.close();
          return;
        }
        if (this.view > this.learned + 1) {
          this.api.notice(y.skip);
          return;
        }
        if (this.view < this.learned + 1) {
          this.api.notice(y.done);
          return;
        }
        if (!this.st.ready) {
          this.api.notice(y.fill(this.st.veItem.name));
          return;
        }
        (this.learn.open(), this.api.send(Y.View, (a4) => a4.u8(this.view)), this.render());
      }
    }
    ["askForge"]() {
      let a4 = this.st;
      if (this.api.readOnly || !a4 || a4.forged) return;
      let a5 = a4.forgeItem,
        a6 = [
          y.forgeTitle,
          y.forgeDone + m(a4.forgeAttack),
          "" + y.cost + a5.name + "\x20x" + a4.forgeCount + " (có " + m(a5.have) + ")",
        ];
      this.ask(a6, (a7) => a7 && this.api.send(Y.Forge, () => {}), [y.forge, "Hủy bỏ"]);
    }
    ["ask"](a4, a5, a6) {
      O(this.api.alertRoot, {
        lines: a4,
        confirm: !0,
        onClose: a5,
        ok: a6 && a6[0],
        cancel: a6 && a6[1],
      });
    }
    ["setState"](a4) {
      !a4 ||
        !a4.rows ||
        a4.rows.length === 0 ||
        ((this.st = a4), (this.view = a4.view), this.render());
    }
    ["onResult"](a4) {
      (this.learn.onResult(a4), a4.status === I && this.learn.close("ok"));
    }
    ["render"]() {
      let a4 = this.st;
      if (!a4 || !a4.rows.length) return;
      let a5 = a4.rows,
        a6 = !!this.api.readOnly,
        a7 = this.learn.visible;
      (this.shown && this.movie.play(gn(this.view)),
        (this.intro.textContent = a4.intro),
        (this.name.textContent = Vt(a5, this.view)),
        (this.prevBtn.disabled = a7 || this.view <= 1),
        (this.nextBtn.disabled = a7 || this.view >= a5.length));
      let a8 = a4.learned;
      this.view <= a8
        ? ((this.learnBtn.textContent = y.learned), (this.learnBtn.disabled = !0))
        : this.view === a8 + 1
          ? ((this.learnBtn.textContent = y.learn), (this.learnBtn.disabled = a6 || a7))
          : ((this.learnBtn.textContent = y.notYet), (this.learnBtn.disabled = !0));
      let a9 = a5[a8];
      ((this.train.textContent =
        !a6 && a9 && this.view === a8 + 1 ? "" + y.train + a4.ve + "/" + a9.ve : ""),
        (this.forgeText.textContent = (a4.forged ? y.forged : y.forgeAdd) + a4.forgeAttack),
        this.forgeText.classList.toggle("kf-green", a4.forged),
        this.forgeText.classList.toggle("kf-red", !a4.forged),
        l(this.forgeBtn, a4.forged || a6),
        (this.forgeBtn.disabled = a8 < a5.length));
      let aa = a5[this.view - 1],
        ab = [aa.hp, aa.def, aa.mp, aa.sp];
      this.bars.forEach((ad, af) => {
        let ag = Math.max(0, Math.min(a4.bar[af], ab[af]));
        ((ad.fill.style.width = (ab[af] > 0 ? Math.round((ag / ab[af]) * 100) : 0) + "%"),
          (ad.num.textContent = ag + "/" + ab[af]),
          K(ad.box, y.barNames[af] + ":\x20" + m(ag) + "/" + m(ab[af])));
      });
      for (let ad of this.veLinks) ad.textContent = "[" + a4.veItem.name + "]";
      this.skillDesc.textContent = a4.skillDesc;
      let ac = a4.skillLearn <= 0 || a8 >= a4.skillLearn;
      if (
        (l(this.lock, ac),
        K(this.lock, y.skillOpen(a4.skillLearn)),
        this.skillDesc.classList.toggle("kf-ct-off", !ac),
        a9 && this.learn.visible)
      ) {
        let af = a4.item.have >= a9.itemCount;
        (l(this.learn.buyBtn, !a4.shop),
          this.learn.show({
            desc: a4.intro,
            lucky: a4.lucky,
            luckyMax: a9.luckyMax,
            itemName: a4.item.name,
            itemIcon: a4.item.icon,
            itemEnough: af,
            itemId: a4.item.id,
            itemHave: a4.item.have,
            lines: [
              [{ text: y.cond }, { text: a8 > 0 ? Vt(a5, a8) : y.lv70, tone: "ok" }],
              [
                { text: y.cost },
                { text: a4.item.name + "\x20" + m(a9.itemCount) + y.unit, tone: af ? "ok" : "bad" },
              ],
              [{ text: y.rate + a9.rate + "%" }],
            ],
          }));
      }
    }
  },
  P = Object.freeze({ View: 56101, Learn: 56105, Skill: 56107 }),
  no = Object.freeze({ Info: 56102, Result: 56106, Skill: 56108 }),
  Yt = 255,
  mn = 1,
  xn = 2,
  bn = 4,
  Tn = 8;
function io(a4) {
  let a5 = a4.u8() === 1,
    a6 = a4.u8(),
    a7 = a4.u8(),
    a8 = a4.u8(),
    a9 = [];
  for (let ad = 0; ad < a8; ad++)
    a9.push({
      name: a4.str(),
      attack: a4.i32(),
      defence: a4.i32(),
      hp: a4.i32(),
      mp: a4.i32(),
      itemCount: a4.i32(),
      rate: a4.u8(),
      luckyMax: a4.i32(),
      skill: a4.i32(),
    });
  let aa = { open: a5, learned: a6, view: a7, rows: a9 };
  if (a8 === 0) return aa;
  aa.lucky = a4.i32();
  let ab = a4.u8();
  ((aa.use = (ab & mn) !== 0),
    (aa.shop = (ab & xn) !== 0),
    (aa.voCuc = (ab & bn) !== 0),
    (aa.level = a4.i32()),
    (aa.intro = a4.str()),
    (aa.skillName = a4.str()),
    (aa.skillDesc = a4.str()),
    (aa.skillIcon = a4.i32()));
  let ac = () => ({ id: a4.i32(), name: a4.str(), icon: a4.i32(), have: a4.i32() });
  ((aa.item = ac()),
    (aa.dan = ac()),
    (aa.voCucItem = ac()),
    (aa.voCucStat = [a4.i32(), a4.i32(), a4.i32(), a4.i32(), a4.i32(), a4.i32()]),
    (aa.voCucPct = a4.u8()),
    (aa.voCucDesc = a4.str()),
    (aa.danOn = (ab & Tn) !== 0),
    (aa.trung = ac()),
    (aa.danMul = a4.u8()),
    (aa.vong = []));
  for (let af = 0; af < 4; af++)
    aa.vong.push({ name: a4.str(), now: a4.i32(), max: a4.i32(), desc: a4.str() });
  return aa;
}
function so(a4) {
  return { status: a4.u8(), lucky: a4.i32(), jiyuan: 0 };
}
var T = {
    title: "Bắc Minh",
    voCucOn: "Bắc Minh Vô Cực (Đã kích hoạt)",
    voCucOff: "Bắc Minh Vô Cực (Chưa kích hoạt)",
    voCucHead: "Thuộc tính Bắc Minh Vô Cực: ",
    use: "Sử dụng Bắc Minh",
    useTip: "Bắc Minh Thần Công đạt tầng cao nhất mới có thể mở dùng kỹ năng.",
    gain: "Thuộc tính thêm:",
    skill: "Kỹ năng",
    learn: "Lĩnh ngộ thức này",
    start: "Bắt đầu",
    learned: "Đã ngộ",
    notYet: "Chưa lĩnh ngộ",
    stats: ["Tấn công: +", "Phòng thủ: +", "Sinh lực: +", "Nội lực: +"],
    skip: "Không thể lĩnh ngộ vượt cấp",
    done: "Tầng này đã lĩnh ngộ",
    cond: "ĐK ngộ: ",
    cost: "Tiêu hao: ",
    unit: " Quyển",
    rate: "Thành công: ",
    dan: "Dùng [Bắc Minh Thăng Đơn]",
    danTip:
      "Sau khi dùng [Bắc Minh Thăng Đơn] nhấp [Mở lĩnh ngộ]\ncó thể trực tiếp lĩnh ngộ [Bắc Minh Thần Công] tầng bất kỳ",
    tang: (a4) => "Tầng " + a4,
    closeAsk: (a4) => [
      "Nhắc nhở điểm chúc phúc khi nâng cấp Bắc Minh Thần Công:",
      "Lĩnh ngộ Bắc Minh Thần Công thất bại sẽ tăng điểm chúc phúc",
      "Điểm chúc phúc càng cao, tỷ lệ nâng cấp thành công của lần sau càng cao.",
      "Điểm chúc phúc hiện có: " + a4 + " điểm",
    ],
    closeAskLabels: ["Đóng giao diện", "Tiếp tục lĩnh ngộ"],
    autoAskLabels: ["Bắt đầu tự lĩnh ngộ", "Hủy"],
    vongTien: (a4) => "Tiến độ luyện " + a4,
    vongDay: (a4) => "Tiến độ luyện " + a4 + " đã đầy",
    vongChua: (a4) => "Tiến độ luyện " + a4 + " chưa đầy",
    vongThem: "Bắc Minh Thần Công đạt tầng cao nhất tăng thêm:",
  },
  wn = [
    [48, 36],
    [36, 132],
    [298, 36],
    [310, 132],
  ],
  Xt = (a4) => a4.max > 0 && a4.now >= a4.max,
  yn = (a4) =>
    a2(a1.UI, "ui.main.function.circle.purple", {
      frame: Math.max(1, Math.min(100, Math.floor(a4.max > 0 ? (a4.now / a4.max) * 100 : 0))),
    });
function vn(a4) {
  return [
    ...(Xt(a4)
      ? [T.vongDay(a4.name)]
      : [T.vongTien(a4.name) + "\x20" + a4.now + "/" + a4.max, T.vongChua(a4.name)]),
    T.vongThem,
    a4.desc,
  ]
    .filter(Boolean)
    .join("\x0a");
}
var Cn = { centerX: 200, bottomY: 205 },
  Ln = (a4) => "/res/ui/beimingshengong/" + Math.max(1, a4) + ".jpg";
function Bn(a4) {
  let a5 = a4.voCucStat || [];
  return (
    T.voCucHead +
    ("\nTấn công " +
      a5[0] +
      ", phòng thủ " +
      a5[1] +
      ", sinh lực " +
      a5[2] +
      ", bạo kích " +
      a5[3] +
      ", né tránh " +
      a5[4] +
      ", tất cả võ công tăng " +
      a5[5] +
      " tầng.") +
    (a4.voCucDesc ? "\x0a" + a4.voCucDesc : "")
  );
}
var Sn = (a4, a5, a6) =>
    a4 && a4.danOn && a5 === a4.rows.length && a6 < 3 ? " X " + a4.danMul : "",
  _n = (a4, a5, a6) =>
    a4
      ? [a4.attack, a4.defence, a4.hp, a4.mp].map((a7, a8) => T.stats[a8] + a7 + Sn(a5, a6, a8))
      : [],
  Mn = new Set(),
  zt = class {
    constructor(a4, a5, a6, a7) {
      ((this.api = a7), (this.st = null), (this.view = 1), (this.shown = !1), Mn.add(this));
      let a8 = f("div", "kf-page kf-bm hidden");
      ((this.root = a8),
        a8.appendChild(f("div", "kf-box-clear kf-bm-box")),
        (this.bg = f("img", "kf-bm-bg")),
        (this.bg.alt = ""),
        (this.bg.draggable = !1),
        a8.appendChild(this.bg),
        (this.figure = new t({ ...Cn, status: u, parts: [z], className: "kf-bm-figure" })),
        a8.appendChild(this.figure.node),
        (this.voCuc = h(a8, "kf-bm-vocuc")),
        (this.prevBtn = i(a8, "kf-gl-arrow kf-gl-prev kf-bm-prev", "Trước", () => this.turn(-1))),
        (this.tang = h(a8, "kf-bm-tang")),
        (this.nextBtn = i(a8, "kf-gl-arrow kf-gl-next kf-bm-next", "Sau", () => this.turn(1))),
        h(a8, "kf-bm-title", T.title),
        (this.useBox = i(a8, "kf-check kf-bm-check", T.use, () => this.toggleUse())),
        (this.useBox.dataset.ct = "kungfu.bm.kynang"),
        (this.useLabel = h(a8, "kf-bm-use", T.use)),
        (this.intro = h(a8, "kf-wrap kf-bm-intro")),
        h(a8, "kf-bm-gain-title", T.gain),
        (this.gain = h(a8, "kf-bm-gain")),
        h(a8, "kf-bm-skill-title", T.skill),
        (this.skillSlot = o(a8, "kf-bm-skill")),
        (this.learnBtn = i(a8, "kf-btn kf-btn-small kf-bm-learn", T.learn, () => this.openLearn())),
        (this.learnBtn.dataset.ct = "kungfu.bm.linhngo"),
        (this.vong = wn.map(([a9, aa]) => {
          let ab = f("div", "kf-bm-vong hidden");
          return (
            (ab.style.left = a9 + "px"),
            (ab.style.top = aa + "px"),
            (ab.dataset.ct = "kungfu.bm.vong"),
            a8.appendChild(ab),
            ab
          );
        })),
        a5.appendChild(a8),
        (this.learn = new A(a4, "pl", {
          learn: () => {
            let a9 = this.learn.danOn;
            a7.send(P.Learn, (aa) =>
              aa.u8(a9 ? Yt : Math.min(this.learned + 1, 254)).u8(this.learn.auto ? 1 : 0),
            );
          },
          notice: a7.notice,
          alertRoot: a7.alertRoot,
          onClose: () => this.render(),
          buy: () => this.st && a7.buy && a7.buy(this.st.item.id),
          dan: !0,
          closeAsk: () => (this.st && this.st.lucky > 0 ? T.closeAsk(this.st.lucky) : null),
          closeAskLabels: T.closeAskLabels,
          autoAskLabels: T.autoAskLabels,
        })),
        this.learn.root.classList.add("kf-learn-bm"),
        (this.learn.autoBtn.dataset.ct = "kungfu.bm.tudong"),
        (this.learn.startBtn.dataset.ct = "kungfu.bm.linhngo"),
        (this.learn.danBox.textContent = T.dan),
        (this.learn.danBox.dataset.ct = "kungfu.bm.thangdon"),
        (this.learn.danLabel.textContent = T.dan),
        K(this.learn.danLabel, T.danTip),
        a7.onCongTac &&
          !a7.readOnly &&
          a7.onCongTac(() => {
            this.shown && a7.send(P.View, (a9) => a9.u8(this.learn.visible ? 0 : this.view));
          }),
        a7.onBag &&
          !a7.readOnly &&
          a7.onBag(() => {
            this.shown &&
              this.learn.visible &&
              !this.learn.auto &&
              a7.send(P.View, (a9) => a9.u8(0));
          }));
    }
    get ["learned"]() {
      return this.st ? this.st.learned : 0;
    }
    get ["max"]() {
      return this.st ? this.st.rows.length : 18;
    }
    ["open"]() {
      ((this.shown = !0),
        this.api.readOnly || this.api.send(P.View, (a4) => a4.u8(0)),
        this.updateFigure(),
        this.render());
    }
    ["close"]() {
      ((this.shown = !1), this.learn.close("now"));
    }
    ["updateFigure"]() {
      let a4 = this.api.body ? this.api.body() : "";
      a4 && this.figure.set(a4, this.api.look ? this.api.look() : [], !1);
    }
    ["turn"](a4) {
      let a5 = Math.max(1, Math.min(this.max, this.view + a4));
      a5 === this.view ||
        this.learn.visible ||
        ((this.view = a5),
        this.api.readOnly
          ? this.api.ask && this.api.ask(a5)
          : this.api.send(P.View, (a6) => a6.u8(a5)),
        this.render());
    }
    ["openLearn"]() {
      if (!(this.api.readOnly || !this.st)) {
        if (this.learn.visible && !this.learn.closing) {
          this.learn.askClose();
          return;
        }
        if (this.view > this.learned + 1) {
          this.api.notice(T.skip);
          return;
        }
        if (this.view <= this.learned) {
          this.api.notice(T.done);
          return;
        }
        (this.learn.open(), this.api.send(P.View, (a4) => a4.u8(this.view)), this.render());
      }
    }
    ["toggleUse"]() {
      this.api.readOnly ||
        !this.st ||
        this.useBox.disabled ||
        this.api.send(P.Skill, (a4) => a4.u8(this.st.use ? 0 : 1));
    }
    ["onSkill"](a4) {
      this.st && ((this.st.use = a4), this.render());
    }
    ["setState"](a4) {
      !a4 ||
        !a4.rows ||
        a4.rows.length === 0 ||
        ((this.st = a4), (this.view = a4.view), this.updateFigure(), this.render());
    }
    ["onResult"](a4) {
      (this.learn.onResult(a4), a4.status === I && this.learn.close("ok"));
    }
    ["render"]() {
      let a4 = this.st;
      if (!a4 || !a4.rows.length) return;
      let a5 = a4.rows,
        a6 = !!this.api.readOnly,
        a7 = this.learn.visible,
        a8 = a4.learned,
        a9 = a8 >= a5.length,
        aa = a3(Ln(this.view));
      (this.bg.dataset.src !== aa && ((this.bg.dataset.src = aa), (this.bg.src = aa)),
        (this.voCuc.textContent = a4.voCuc ? T.voCucOn : T.voCucOff),
        this.voCuc.classList.toggle("kf-green", a4.voCuc),
        this.voCuc.classList.toggle("kf-red", !a4.voCuc),
        K(this.voCuc, Bn(a4)),
        (this.tang.textContent = a5[this.view - 1] ? a5[this.view - 1].name : T.tang(this.view)),
        (this.prevBtn.disabled = a6 || a7 || this.view <= 1),
        (this.nextBtn.disabled = a6 || a7 || this.view >= a5.length),
        this.useBox.classList.toggle("is-on", a4.use),
        (this.useBox.disabled = a6 || !a9),
        K(this.useLabel, a9 ? "" : T.useTip),
        (this.intro.textContent = a4.intro),
        (this.gain.textContent = _n(a5[this.view - 1], a4, this.view).join("\x0a")),
        (a4.vong || []).forEach((ac, ad) => {
          let af = this.vong[ad];
          (l(af, !a9 || ac.max <= 0),
            (af.style.backgroundImage = 'url("' + yn(ac) + "\x22)"),
            af.classList.toggle("is-day", Xt(ac)),
            K(af, vn(ac)));
        }),
        this.skillSlot.set(a4.skillIcon, "", !a9),
        K(this.skillSlot.node, [a4.skillName, a4.skillDesc].filter(Boolean).join("\x0a")),
        this.view <= a8
          ? ((this.learnBtn.textContent = T.learned), (this.learnBtn.disabled = !0))
          : this.view === a8 + 1
            ? ((this.learnBtn.textContent = T.start), (this.learnBtn.disabled = a6 || a7))
            : ((this.learnBtn.textContent = T.notYet), (this.learnBtn.disabled = !0)),
        l(this.learnBtn, !1));
      let ab = a5[a8];
      if (ab && this.learn.visible) {
        let ac = a4.item.have >= ab.itemCount;
        (l(this.learn.buyBtn, !a4.shop),
          this.learn.show({
            desc: a4.intro,
            lucky: a4.lucky,
            luckyMax: ab.luckyMax,
            itemName: a4.item.name,
            itemIcon: a4.item.icon,
            itemEnough: ac,
            itemId: a4.item.id,
            itemHave: a4.item.have,
            lines: [
              [{ text: T.cond }, { text: ab.name, tone: "ok" }],
              [
                { text: T.cost },
                { text: a4.item.name + "\x20" + m(ab.itemCount) + T.unit, tone: ac ? "ok" : "bad" },
              ],
              [{ text: T.rate + ab.rate + "%" }],
            ],
          }),
          K(this.learn.danBox, a4.dan.name + ":\x20" + m(a4.dan.have)));
      }
    }
  };
export {
  D as a,
  An as b,
  mt as c,
  On as d,
  I as e,
  bt as f,
  Qt as g,
  Jt as h,
  ne as i,
  ie as j,
  se as k,
  Nn as l,
  In as m,
  Un as n,
  $n as o,
  Hn as p,
  Dn as q,
  En as r,
  Rn as s,
  ue as t,
  Gn as u,
  Pn as v,
  Kn as w,
  jn as x,
  Fn as y,
  fe as z,
  Vn as A,
  qn as B,
  Yn as C,
  zn as D,
  me as E,
  A as F,
  ht as G,
  hi as H,
  et as I,
  w as J,
  St as K,
  nt as L,
  vi as M,
  Ci as N,
  Li as O,
  b as P,
  _t as Q,
  _e as R,
  Ne as S,
  At as T,
  $i as U,
  Hi as V,
  Di as W,
  Ei as X,
  Ri as Y,
  Gi as Z,
  S as _,
  Ut as $,
  Qi as aa,
  Ji as ba,
  Wi as ca,
  Zi as da,
  ts as ea,
  es as fa,
  ns as ga,
  is as ha,
  ss as ia,
  os as ja,
  Ct as ka,
  Bt as la,
  hs as ma,
  ls as na,
  cs as oa,
  _ as pa,
  qe as qa,
  Ht as ra,
  it as sa,
  xs as ta,
  bs as ua,
  Ts as va,
  ws as wa,
  ys as xa,
  Ze as ya,
  Kt as za,
  Q as Aa,
  Ns as Ba,
  Is as Ca,
  Us as Da,
  L as Ea,
  Ft as Fa,
  ln as Ga,
  cn as Ha,
  jt as Ia,
  Fs as Ja,
  Vs as Ka,
  qs as La,
  y as Ma,
  Vt as Na,
  qt as Oa,
  no as Pa,
  io as Qa,
  so as Ra,
  T as Sa,
  Xt as Ta,
  yn as Ua,
  vn as Va,
  Sn as Wa,
  zt as Xa,
};
