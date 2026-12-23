import { J as j } from "./chunk-NOBUJN2N.js";
var m = Object.freeze({
    PhoBanOpen: 50611,
    PhoBanStart: 50613,
    Stop: 50615,
    TrainOpen: 50617,
    TrainStart: 50619,
    VanTieuOpen: 50621,
    VanTieuStart: 50623,
    Save: 50625,
    SettingGet: 50627,
    TrainMark: 50629,
    TruyKichOpen: 50633,
    TruyKichStart: 50635,
    TruyKichTarget: 50637,
    SanLungOpen: 50639,
    SanLungStart: 50641,
    ReportGet: 50643,
    ThuLocClaim: 50647,
    NhatTrinhOpen: 50649,
    NhatTrinhStart: 50651,
    SatTranOpen: 50655,
    SatTranStart: 50657,
    SatTranName: 50659,
    SatTranConfirm: 50661,
    GoiOpen: 50663,
    GoiMua: 50665,
    NhiemVuOpen: 50685,
    NhiemVuStart: 50687,
    AnOanOpen: 50689,
    AnOanAction: 50691,
    HanhTrangOpen: 50693,
    HanhTrangKeep: 50695,
    HoPhapOpen: 50697,
    HoPhapClaim: 50699,
  }),
  d = Object.freeze({
    PhoBan: 50612,
    Status: 50614,
    Train: 50618,
    VanTieu: 50622,
    Setting: 50626,
    TruyKich: 50634,
    SanLung: 50640,
    Report: 50644,
    Treasure: 50646,
    ThuLoc: 50648,
    NhatTrinh: 50650,
    SatTran: 50656,
    Streak: 50660,
    SatAsk: 50662,
    Goi: 50664,
    NhiemVu: 50686,
    AnOan: 50690,
    Alert: 50692,
    HanhTrang: 50694,
    HoPhap: 50698,
  });
for (let [e, t] of Object.entries(m)) j[t] = "C.TroChien" + e;
for (let [e, t] of Object.entries(d)) j[t] = "S.TroChien" + e;
var o = Object.freeze({
    NONE: 0,
    PHO_BAN: 1,
    TRAIN: 2,
    VAN_TIEU: 3,
    TRUY_KICH: 4,
    SAN_LUNG: 5,
    HIEN_THI: 6,
    NHAT_TRINH: 7,
    NHIEM_VU: 8,
    AN_OAN: 9,
    HANH_TRANG: 10,
    HO_PHAP: 11,
    SAT_TRAN: 12,
  }),
  g = 12,
  h = 1,
  T = 2;
function b(l) {
  switch (l) {
    case o.PHO_BAN:
      return "Phó bản";
    case o.TRAIN:
      return "Train quái";
    case o.VAN_TIEU:
      return "Vận tiêu";
    case o.TRUY_KICH:
      return "Truy kích";
    case o.SAN_LUNG:
      return "Săn lùng";
    case o.HIEN_THI:
      return "Hiển thị";
    case o.NHAT_TRINH:
      return "Nhật Trình";
    case o.NHIEM_VU:
      return "Nhiệm vụ vòng";
    case o.AN_OAN:
      return "Ân Oán";
    case o.HANH_TRANG:
      return "Hành Trang";
    case o.HO_PHAP:
      return "Hộ Pháp";
    case o.SAT_TRAN:
      return "Sát Trận";
  }
  return "Trợ Chiến";
}
function i(l) {
  return l.str().replace(/\x00+$/, "");
}
function u(l) {
  return {
    isRunning: l.u8() === 1,
    mode: l.u8(),
    state: l.u8(),
    targetID: l.i32(),
    statusText: i(l),
    runsDone: l.i16(),
    runsPlanned: l.i16(),
  };
}
function N() {
  return {
    isRunning: !1,
    mode: 0,
    state: 0,
    targetID: 0,
    statusText: "",
    runsDone: 0,
    runsPlanned: 0,
  };
}
function S(l) {
  let q = {
      isEnabled: l.u8() === 1,
      isFollower: l.u8() === 1,
      isUseFlower: l.u8() === 1,
      isAutoAcceptTeam: l.u8() === 1,
      phoBans: [],
    },
    s = l.u16();
  for (let x = 0; x < s && !l.bad; x++)
    q.phoBans.push({
      id: l.i32(),
      mapID: l.i32(),
      name: i(l),
      levelLimit: l.i16(),
      enterCount: l.i16(),
      maxCount: l.i16(),
      isOpenToday: l.u8() === 1,
      openDays: i(l),
      order: l.u8(),
    });
  if (((q.status = u(l)), (q.muc = 0), (q.mucs = []), l.left > 0)) {
    q.muc = l.u8();
    for (let z = l.u8(); z > 0 && !l.bad; z--) q.mucs.push({ name: i(l), minLevel: l.u16() });
  }
  return q;
}
function A(q, x) {
  let z = {
    isEnabled: q.u8() === 1,
    autoMinutes: q.i32(),
    maxSelect: q.u8(),
    switchSeconds: q.i16(),
    selected: [],
    bookmarks: [],
  };
  for (let J = q.u8(); J > 0 && !q.bad; J--)
    z.selected.push({ sceneID: q.i32(), monsterID: q.i32(), x: q.i16(), y: q.i16() });
  let F = q.i32();
  if (q.u8() === 1) {
    let Q = [];
    for (let X = q.u16(); X > 0 && !q.bad; X--)
      Q.push({ sceneID: q.i32(), name: i(q), levelLimit: q.i16() });
    let W = [];
    for (let Y = q.u16(); Y > 0 && !q.bad; Y--)
      W.push({
        sceneID: q.i32(),
        monsterID: q.i32(),
        monsterName: i(q),
        level: q.i16(),
        count: q.i16(),
        isSuggested: q.u8() === 1,
      });
    ((x.hash = F), (x.maps = Q), (x.spots = W));
  }
  ((z.maps = x.maps), (z.spots = x.spots));
  for (let Z = q.u8(); Z > 0 && !q.bad; Z--)
    z.bookmarks.push({ sceneID: q.i32(), x: q.i16(), y: q.i16(), mapName: i(q) });
  return ((z.status = u(q)), z);
}
function I(l) {
  let q = {
    isEnabled: l.u8() === 1,
    canUse: l.u8() === 1,
    hint: i(l),
    timesLeft: l.i16(),
    copperCost: l.i32(),
    bangGongNeed: l.i32(),
    bangGongNow: l.i32(),
    selectedTransportID: l.i32(),
    selectedSceneID: l.i32(),
    selectedRewardItemID: l.i32(),
    carts: [],
  };
  for (let x = l.u8(); x > 0 && !l.bad; x--) {
    let z = {
      id: l.i32(),
      name: i(l),
      isLearn: l.u8() === 1,
      hp: l.i32(),
      speed: l.i32(),
      destinations: [],
      rewards: [],
    };
    for (let F = l.u8(); F > 0 && !l.bad; F--)
      z.destinations.push({ sceneID: l.i32(), mapName: i(l), levelLimit: l.i16() });
    for (let J = l.u8(); J > 0 && !l.bad; J--)
      z.rewards.push({ itemID: l.i32(), name: i(l), count: l.i16() });
    q.carts.push(z);
  }
  return ((q.status = u(l)), q);
}
function k(l) {
  let q = {
    isEnabled: l.u8() === 1,
    maxTargets: l.u8(),
    maxWindows: l.u8(),
    priority: l.u8(),
    windows: [],
    targets: [],
  };
  for (let s = l.u8(); s > 0 && !l.bad; s--) q.windows.push({ start: l.i16(), end: l.i16() });
  for (let x = l.u8(); x > 0 && !l.bad; x--)
    q.targets.push({ roleID: l.i32(), name: i(l), isOnline: l.u8() === 1, level: l.i16() });
  return ((q.status = u(l)), q);
}
function O(l) {
  let q = { isEnabled: l.u8() === 1, flags: l.i32() };
  for (let s of ["SocTuongDuong", "SocBanDo", "Boss", "MongCo", "TuLinh"])
    ((q["next" + s] = i(l)), (q["alive" + s] = l.i16()));
  return ((q.status = u(l)), q);
}
function H(l) {
  let q = {
    isEnabled: l.u8() === 1,
    flags: l.i32(),
    freeSlots: l.i16(),
    bagSize: l.i16(),
    junk: [],
    keep: [],
    equips: [],
  };
  for (let s = l.u8(); s > 0 && !l.bad; s--)
    q.junk.push({ itemID: l.i32(), name: i(l), quality: l.u8(), count: l.i32(), price: l.i32() });
  for (let x = l.u8(); x > 0 && !l.bad; x--)
    q.keep.push({ itemID: l.i32(), name: i(l), quality: l.u8() });
  for (let z = l.u8(); z > 0 && !l.bad; z--)
    q.equips.push({ itemID: l.i32(), name: i(l), quality: l.u8() });
  return (
    (q.isOn = (q.flags & 1) !== 0),
    (q.maxQuality = Math.max(1, Math.min(3, (q.flags >> 8) & 255))),
    (q.freeSlotThreshold = Math.max(1, Math.min(20, (q.flags >> 16) & 255))),
    q
  );
}
function y(l) {
  let q = { isEnabled: l.u8() === 1, flags: l.i32(), maxEntries: l.u8(), entries: [] };
  for (let s = l.u8(); s > 0 && !l.bad; s--)
    q.entries.push({
      roleID: l.i32(),
      name: i(l),
      killedMe: l.i32(),
      revenge: l.i32(),
      lastTime: i(l),
      mapName: i(l),
      isOnline: l.u8() === 1,
      level: l.i16(),
      inTruyKich: l.u8() === 1,
    });
  return q;
}
function D(l) {
  return { type: l.u8(), roleID: l.i32(), name: i(l), mapName: i(l), count: l.i32() };
}
function f(l) {
  let q = [];
  for (let s = l.u8(); s > 0 && !l.bad; s--)
    q.push({ flag: l.i32(), name: i(l), state: l.u8(), detail: i(l) });
  return q;
}
function E(l) {
  let q = { isManual: l.u8() === 1, flags: l.i32(), claimed: [] };
  for (let s = l.u8(); s > 0 && !l.bad; s--)
    q.claimed.push({ source: i(l), itemID: l.i32(), name: i(l), quality: l.u8(), count: l.i32() });
  return ((q.sources = f(l)), q);
}
function r(l) {
  let q = { isEnabled: l.u8() === 1, flags: l.i32(), steps: [], actives: [], awards: [] };
  for (let s = l.u8(); s > 0 && !l.bad; s--)
    q.steps.push({ flag: l.i32(), name: i(l), state: l.u8(), note: i(l) });
  ((q.score = l.i32()), (q.maxScore = l.i32()));
  for (let x = l.u8(); x > 0 && !l.bad; x--)
    q.actives.push({ name: i(l), current: l.i32(), max: l.i32(), score: l.i32(), coveredBy: i(l) });
  for (let z = l.u8(); z > 0 && !l.bad; z--)
    q.awards.push({ itemID: l.i32(), name: i(l), score: l.i32(), state: l.u8() });
  return ((q.thuLocFlags = l.i32()), (q.thuLocSources = f(l)), (q.status = u(l)), q);
}
function _(l) {
  let q = { isEnabled: l.u8() === 1, flags: l.i32(), tasks: [] };
  for (let s = l.u8(); s > 0 && !l.bad; s--)
    q.tasks.push({
      taskID: l.i32(),
      name: i(l),
      level: l.i16(),
      isAvailable: l.u8() === 1,
      loop: l.i16(),
      maxLoop: l.i16(),
      isGet: l.u8() === 1,
      target: i(l),
      exp: l.i32(),
      copper: l.i32(),
    });
  return ((q.lenhCount = l.i16()), (q.status = u(l)), q);
}
function v(l) {
  let q = {
    isEnabled: l.u8() === 1,
    openThes: l.u8(),
    flags: l.i32(),
    radius: l.i16(),
    maxRadius: l.i16(),
    leaderName: i(l),
    isLungSatZone: l.u8() === 1,
    zoneText: i(l),
    maxNames: l.u8(),
    names: [],
    tops: [],
  };
  for (let x = l.u8(); x > 0 && !l.bad; x--)
    q.names.push({
      roleID: l.i32(),
      name: i(l),
      type: l.u8(),
      isOnline: l.u8() === 1,
      level: l.i16(),
    });
  ((q.kills = l.i32()),
    (q.deaths = l.i32()),
    (q.assists = l.i32()),
    (q.streak = l.i16()),
    (q.bestStreak = l.i16()),
    (q.weekKills = l.i32()),
    (q.weekRank = l.i16()),
    (q.isTitleOn = l.u8() === 1));
  for (let z = l.u8(); z > 0 && !l.bad; z--) q.tops.push({ name: i(l), value: l.i32() });
  let s = l.u8();
  return (
    (q.runningThe = s === 255 ? -1 : s),
    (q.postText = i(l)),
    (q.confirmSeconds = l.i16()),
    (q.status = u(l)),
    q
  );
}
function C(l) {
  return { type: l.u8(), name: i(l), streak: l.i16(), best: l.i16(), weekKills: l.i32() };
}
function L(l) {
  return { seconds: l.i16(), message: i(l) };
}
function P(l) {
  let q = { flags: l.i32(), buffs: [] };
  for (let s = l.u8(); s > 0 && !l.bad; s--) q.buffs.push(l.i32());
  if ((l.left >= 4 && (q.display = l.i32()), l.left >= 8)) {
    q.baoVat = l.i32();
    let x = l.i32();
    ((q.ghepDoi = (x & h) !== 0), (q.muaHoa = (x & T) !== 0));
  }
  return (
    l.left >= 3 && ((q.hoPhapLevel = l.u8()), (q.hoPhapTitle = i(l))),
    l.left >= 5 && ((q.isFree = l.u8() === 1), (q.freeEnd = i(l)), (q.freeMessage = i(l))),
    l.left >= 1 && (q.intro = l.u8()),
    q
  );
}
function M(l) {
  if (l.u8() !== 1) return { hasReport: !1 };
  let q = {
    hasReport: !0,
    isNew: l.u8() === 1,
    mode: l.u8(),
    modeName: i(l),
    startText: i(l),
    durationSec: l.i32(),
    exp: l.f64(),
    copper: l.i32(),
    soldCopper: l.i32(),
    kills: l.i32(),
    eliteKills: l.i32(),
    bossKills: l.i32(),
    playerKills: l.i32(),
    deaths: l.i32(),
    runs: l.i16(),
    stopReason: i(l),
    items: [],
    assists: 0,
    bestStreak: 0,
  };
  for (let x = l.u8(); x > 0 && !l.bad; x--)
    q.items.push({ itemID: l.i32(), name: i(l), quality: l.u8(), count: l.i32() });
  (l.left >= 6 && ((q.assists = l.i32()), (q.bestStreak = l.i16())),
    (q.soldItems = l.left >= 4 ? l.i32() : 0));
  let s = l.left >= 12;
  return (
    (q.repairs = s ? l.i32() : 0),
    (q.repairCost = s ? l.i32() : 0),
    (q.repairPoor = s ? l.i32() : 0),
    q
  );
}
function R(l) {
  return {
    itemID: l.i32(),
    name: i(l),
    quality: l.u8(),
    count: l.i32(),
    source: i(l),
    mapName: i(l),
  };
}
function w(l) {
  let q = {
    isEnabled: l.u8() === 1,
    level: l.u8(),
    title: i(l),
    exp: l.i32(),
    levelExp: l.i32(),
    nextExp: l.i32(),
    minuteExp: l.i32(),
    minuteMax: l.i32(),
    unlocks: [],
    tasks: [],
  };
  for (let s = l.u8(); s > 0 && !l.bad; s--)
    q.unlocks.push({ level: l.u8(), text: i(l), isOpen: l.u8() === 1 });
  for (let x = l.u8(); x > 0 && !l.bad; x--)
    q.tasks.push({
      type: l.u8(),
      title: i(l),
      progress: l.i32(),
      target: l.i32(),
      exp: l.i32(),
      copper: l.i32(),
      isClaimed: l.u8() === 1,
    });
  return (
    (q.allClaimed = l.u8() === 1),
    (q.allExp = l.i32()),
    (q.giftID = l.i32()),
    (q.giftName = i(l)),
    (q.giftCount = l.i32()),
    (q.levelRate =
      q.nextExp > q.levelExp
        ? Math.max(0, Math.min(1, (q.exp - q.levelExp) / (q.nextExp - q.levelExp)))
        : 1),
    q
  );
}
function G(l) {
  let q = {
    on: l.u8() === 1,
    tier: l.u8(),
    premiumLeft: l.i32(),
    vipLeft: l.i32(),
    usedToday: l.i32(),
    limitToday: l.i32(),
    packs: [],
    features: [],
    at: performance.now(),
  };
  for (let s = l.u8(); s > 0 && !l.bad; s--)
    q.packs.push({
      ma: l.u8(),
      ten: i(l),
      gia: l.i32(),
      giaGach: l.i32(),
      soNgay: l.i16(),
      gioMoiNgay: l.i16(),
    });
  for (let x = l.u8(); x > 0 && !l.bad; x--)
    q.features.push({ ma: i(l), ten: i(l), goi: l.u8(), the: i(l) });
  return ((q.message = i(l)), (q.ok = l.u8() === 1), q);
}
function K(l) {
  return String(l || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d");
}
function B(l) {
  return String(l || "")
    .split("\x20")
    .map((n) => n && n.charAt(0).toUpperCase() + n.slice(1))
    .join("\x20");
}
function V(l) {
  let q = Math.round(Math.abs(Number(l) || 0)),
    s = String(q).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return (l < 0 ? "-" : "") + s;
}
function U(l) {
  let q = Math.floor(l / 3600),
    s = Math.floor((l % 3600) / 60),
    x = l % 60;
  return q > 0 ? q + " giờ " + s + " phút" : s > 0 ? s + " phút " + x + " giây" : x + " giây";
}
function $(l, q, s, x) {
  return q > 0 ? l + "#" + q : l + "@" + s + "," + x;
}
export {
  m as a,
  d as b,
  o as c,
  g as d,
  h as e,
  T as f,
  b as g,
  u as h,
  N as i,
  S as j,
  A as k,
  I as l,
  k as m,
  O as n,
  H as o,
  y as p,
  D as q,
  E as r,
  r as s,
  _ as t,
  v as u,
  C as v,
  L as w,
  P as x,
  M as y,
  R as z,
  w as A,
  G as B,
  K as C,
  B as D,
  V as E,
  U as F,
  $ as G,
};
