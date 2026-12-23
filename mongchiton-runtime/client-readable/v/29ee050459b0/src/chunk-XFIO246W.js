var p = Object.freeze({
    Open: 740,
    Meridian: 741,
    Dantian: 742,
    Jingjie: 743,
    Biguan: 744,
    Lianti: 745,
    Zhenqi: 746,
  }),
  f = Object.freeze({
    Config: 750,
    Zhenqi: 751,
    MeridianState: 752,
    MeridianEvent: 753,
    DantianState: 754,
    JingjieState: 755,
    BiguanState: 756,
    LiantiState: 757,
    Result: 758,
    BiguanTip: 759,
  }),
  h = 747,
  m = 40,
  g = 41,
  b = 42,
  C = 43,
  x = Object.freeze({ Meridian: 1, Dantian: 2, Jingjie: 3, Biguan: 4, Lianti: 5, Zhenqi: 6 }),
  M = Object.freeze({ Fail: 0, OK: 1, Refused: 2 }),
  k = Object.freeze({ Activate: 1, Break: 2, Qihai: 3, LongChau: 4, HoThe: 5 }),
  I = Object.freeze({ Start: 1, Success: 2, Fail: 3, Branch: 4, Break: 5 }),
  S = Object.freeze({ Upgrade: 1, Learn: 2, Book: 3, Panel: 4 }),
  A = Object.freeze({ Upgrade: 1, Weilie: 2 }),
  O = Object.freeze({ Claim: 1, ClaimDouble: 2 }),
  L = Object.freeze({ Feed: 1, Upgrade: 2, UpgradeMagic: 3 }),
  T = 43200;
function d(i) {
  let l = new Map(),
    r = i.u8();
  for (let s = 0; s < r && !i.bad; s++) {
    let u = i.i32();
    l.set(u, { id: u, name: i.str(), icon: i.i32() });
  }
  return l;
}
function c(i) {
  let l = i.u8(),
    o = [];
  for (let r = 0; r < l && !i.bad; r++) o.push(i.i32());
  return o;
}
function N(r) {
  let w = r.u16(),
    F = [];
  for (let K = 0; K < w && !r.bad; K++) {
    let Q = {
      id: r.u16(),
      tier: r.u8(),
      branch: r.u8(),
      name: r.str(),
      add: [],
      zhenqi: 0,
      odds: 0,
      itemId: 0,
      itemCount: 0,
    };
    for (let R = 0; R < 7; R++) Q.add.push(r.i32());
    ((Q.zhenqi = r.i32()),
      (Q.odds = r.u16()),
      (Q.itemId = r.i32()),
      (Q.itemCount = r.u16()),
      F.push(Q));
  }
  let G = [],
    H = r.u8();
  for (let V = 0; V < H && !r.bad; V++)
    G.push({
      id: r.u8(),
      name: r.str(),
      atk: r.i32(),
      def: r.i32(),
      hp: r.i32(),
      crit: r.i32(),
      dodge: r.i32(),
      maxZhufu: r.i32(),
      zhenqi: r.i32(),
      copper: r.f64(),
      probShow: r.u16(),
    });
  let J = {
    nodes: F,
    qihai: G,
    luckStoneMax: r.u8(),
    itemLuck: r.i32(),
    itemLuckDragon: r.i32(),
    itemLongChau: r.i32(),
    itemHoThe: r.i32(),
    breakZhenqi: r.i32(),
    breakLongChau: r.u8(),
    longChauMax: r.u16(),
    longChauAdd: [r.i32(), r.i32(), r.i32(), r.i32(), r.i32()],
    items: d(r),
    branches: [[], []],
  };
  for (let W = 0; W < 2; W++)
    for (let X = 0; X < 8; X++) J.branches[W].push({ award: null, nodes: [] });
  for (let Y of F) {
    let Z = Y.tier < 2 && Y.branch >= 1 && Y.branch <= 8 ? J.branches[Y.tier][Y.branch - 1] : null;
    Z && (Y.id % 100 === 1 ? (Z.award = Y) : Z.nodes.push(Y));
  }
  return J;
}
function q(l) {
  let r = {
      chanLong: l.u8() !== 0,
      process: [],
      add: [],
      share: 0,
      hoTheOpen: !1,
      hoThe: !1,
      longChauPct: 0,
      longChauAdd: [],
      hidden: !1,
      longChauUsed: 0,
      qihaiOpen: !1,
      qihai: [],
      pendingMs: 0,
      pendingNode: 0,
      damaged: [],
    },
    s = l.u8();
  for (let F = 0; F < s && !l.bad; F++) r.process.push(l.u16());
  for (let G = 0; G < 7; G++) r.add.push(l.i32());
  ((r.share = l.i32()),
    (r.hoTheOpen = l.u8() !== 0),
    (r.hoThe = l.u8() !== 0),
    (r.longChauPct = l.i32()));
  for (let H = 0; H < 5; H++) r.longChauAdd.push(l.i32());
  ((r.hidden = l.u8() !== 0), (r.longChauUsed = l.i32()), (r.qihaiOpen = l.u8() !== 0));
  let u = l.u8();
  for (let J = 0; J < u && !l.bad; J++) r.qihai.push({ done: l.u8() !== 0, zhufu: l.i32() });
  ((r.pendingMs = l.i32()), (r.pendingNode = l.u16()));
  let w = l.u8();
  for (let K = 0; K < w && !l.bad; K++) r.damaged.push({ branch: l.u8(), sec: l.i32() });
  return r;
}
function _(i) {
  return { role: i.u32(), kind: i.u8(), node: i.u16(), ms: i.i32() };
}
function z(l) {
  let r = l.u8(),
    s = [];
  for (let F = 0; F < r && !l.bad; F++)
    s.push({
      id: l.u8(),
      name: l.str(),
      maxSkill: l.u8(),
      atk: l.i32(),
      def: l.i32(),
      crit: l.i32(),
      dodge: l.i32(),
      hp: l.i32(),
      school: l.u8(),
      gangster: l.u8(),
      others: l.u8(),
      itemName: l.str(),
      itemId: l.i32(),
      itemCount: l.i32(),
      rate: l.u16(),
      luckyMin: l.i32(),
      luckyMax: l.i32(),
      schoolSkills: c(l),
      gangsterSkills: c(l),
      otherSkills: c(l),
    });
  let u = [],
    w = l.u8();
  for (let G = 0; G < w && !l.bad; G++)
    u.push({
      id: l.i32(),
      name: l.str(),
      desc: l.str(),
      icon: l.i32(),
      iconBig: l.i32(),
      coolMs: l.i32(),
      useway: l.u8(),
      depParam: l.u8(),
      depValue: l.i32(),
    });
  return { top: r, levels: s, skills: u, itemPill: l.i32(), itemAdvanced: l.i32(), items: d(l) };
}
function j(i) {
  let l = {
    open: i.u8() !== 0,
    unlocked: i.u8() !== 0,
    level: i.u8(),
    lucky: i.i32(),
    learned: i.u8(),
    party: 0,
    spouseParty: 0,
    wife: 0,
  };
  return (i.left >= 3 && ((l.party = i.u8()), (l.spouseParty = i.u8()), (l.wife = i.u8())), l);
}
function U(i) {
  let l = i.u8(),
    o = [];
  for (let r = 0; r < l && !i.bad; r++)
    o.push({
      id: i.u8(),
      name: i.str(),
      desc: i.str(),
      descTupo: i.str(),
      atk: i.i32(),
      def: i.i32(),
      hp: i.i32(),
      mp: i.i32(),
      sp: i.i32(),
      attPhai: i.u8(),
      attGiangHo: i.u8(),
      attOther: i.u8(),
      itemId: i.i32(),
      itemCount: i.i32(),
      prob: i.u16(),
      zhufuMax: i.i32(),
    });
  return { top: l, levels: o, itemStone: i.i32(), items: d(i) };
}
function v(i) {
  let l = {
    open: i.u8() !== 0,
    level: i.u8(),
    floor: i.u8(),
    zhufu: i.i32(),
    weilie: i.u8() !== 0,
    feeZhenqi: 0,
    feeCopper: 0,
  };
  return (i.left >= 8 && ((l.feeZhenqi = i.i32()), (l.feeCopper = i.i32())), l);
}
function y(i) {
  return { sec: i.i32(), exp: i.i32(), zhenqi: i.i32() };
}
function D(l) {
  let r = l.u8(),
    s = [];
  for (let u = 0; u < r && !l.bad; u++) {
    let w = {
      id: l.u8(),
      name: l.str(),
      desc: l.str(),
      descTupo: l.str(),
      values: [],
      itemId: 0,
      itemCount: 0,
      luckyMin: 0,
      foodId: 0,
      foodName: "",
      foodCount: 0,
      foodMap: "",
      foodMonster: "",
      location: "",
      prob: 0,
    };
    for (let F = 0; F < 10; F++) w.values.push(l.i32());
    ((w.itemId = l.i32()),
      (w.itemCount = l.i32()),
      (w.luckyMin = l.i32()),
      (w.foodId = l.i32()),
      (w.foodName = l.str()),
      (w.foodCount = l.i32()),
      (w.foodMap = l.str()),
      (w.foodMonster = l.str()),
      (w.location = l.str()),
      (w.prob = l.i32()),
      s.push(w));
  }
  return {
    top: r,
    levels: s,
    luckyGoal: l.i32(),
    itemMagic: l.i32(),
    magicMinRealm: l.u8(),
    itemAdvanced: l.i32(),
    items: d(l),
  };
}
function B(i) {
  let l = { realm: i.u8(), used: i.i32(), lucky: i.i32(), values: [] };
  for (let o = 0; o < 10; o++) l.values.push(i.i32());
  return l;
}
function P(i) {
  return { now: i.i32(), max: i.i32(), dollLeft: i.u8(), soulCount: i.u16(), dollPerDay: i.u8() };
}
function E(i) {
  return { system: i.u8(), act: i.u8(), status: i.u8(), a: i.i32(), b: i.i32() };
}
export {
  p as a,
  f as b,
  h as c,
  m as d,
  g as e,
  b as f,
  C as g,
  x as h,
  M as i,
  k as j,
  I as k,
  S as l,
  A as m,
  O as n,
  L as o,
  T as p,
  N as q,
  q as r,
  _ as s,
  z as t,
  j as u,
  U as v,
  v as w,
  y as x,
  D as y,
  B as z,
  P as A,
  E as B,
};
