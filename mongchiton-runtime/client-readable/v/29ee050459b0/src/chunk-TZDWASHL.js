var a = [0, 1],
  l = Object.freeze([60, 65, 70, 75, 80, 85, 90, 95, 100, 105, 110, 115, 120]),
  k = 85,
  i = 10,
  v = 24,
  h = 16,
  f = 999999,
  r = 999999999;
function u(j, n) {
  return Array.isArray(j.values)
    ? j.values.includes(n)
    : Number.isInteger(n) && n >= j.min && n <= j.max;
}
var m = [
    { name: "hidePlayers", key: 0, def: 0, values: a },
    { name: "hideNames", key: 1, def: 0, values: a },
    { name: "noShake", key: 2, def: 1, values: a },
    { name: "noHeart", key: 3, def: 0, values: a },
    { name: "hideTaskTrack", key: 4, def: 0, values: a },
    { name: "hideTeamInfo", key: 5, def: 0, values: a },
    { name: "refuseWhisper", key: 8, def: 0, values: a },
    { name: "refuseFriend", key: 9, def: 0, values: a },
    { name: "refuseTrade", key: 10, def: 0, values: a },
    { name: "refuseGuild", key: 11, def: 0, values: a },
    { name: "refuseTeam", key: 12, def: 0, values: a },
    { name: "hideMonsterNames", key: 100, def: 0, values: a },
    { name: "fpsCap", key: 101, def: 0, values: [0, 30, 60] },
    { name: "renderScale", key: 102, def: 200, values: [75, 100, 150, 200] },
    { name: "effects", key: 103, def: 2, values: [0, 1, 2] },
    { name: "guideOff", key: 104, def: 0, values: a },
    { name: "padMove", key: 110, def: 0, values: a },
    { name: "padStick", key: 111, def: 0, values: a },
    {
      name: "padJump",
      key: 112,
      def: 14,
      values: [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
    },
    { name: "padHold", key: 113, def: 1, values: a },
    { name: "padHand", key: 114, def: 0, values: a },
    { name: "padPreset", key: 116, def: 0, values: [0, 1, 2] },
    { name: "padPkAfk", key: 117, def: 0, values: [0, 1, 2] },
    { name: "padPkPath", key: 118, def: 1, values: [0, 1, 2] },
    { name: "padPkLock", key: 119, def: 1, values: a },
    { name: "mobText", key: 120, def: 100, values: [100, 115, 130, 150] },
    { name: "mobFocus", key: 121, def: 0, values: a },
    { name: "mobAutoHide", key: 122, def: 1, values: a },
    { name: "mobHideTask", key: 123, def: 0, values: a },
    { name: "mobHideEvents", key: 124, def: 1, values: a },
    { name: "mobHideChat", key: 125, def: 0, values: a },
    { name: "mobHideMap", key: 126, def: 0, values: a },
    { name: "mobHideInfo", key: 127, def: 0, values: a },
    { name: "mobHideTeam", key: 128, def: 0, values: a },
    { name: "padPage", key: 130, def: 0, values: [0, 1, 2, 3] },
    ...Array.from({ length: i }, (j, n) => ({
      name: "padX" + n,
      key: 131 + n,
      def: 0,
      min: 0,
      max: f,
    })),
    { name: "padPot0", key: 141, def: 0, min: 0, max: r },
    { name: "padPot1", key: 142, def: 0, min: 0, max: r },
    { name: "voiceAuto", key: 143, def: 0, values: a },
    { name: "mobWake", key: 144, def: 1, values: a },
    ...Array.from({ length: v }, (j, n) => ({
      name: "padC" + n,
      key: 150 + n,
      def: 0,
      min: 0,
      max: f,
    })),
    { name: "padChain", key: 174, def: 0, values: [0, 1, 2, 3] },
    { name: "padChainBasic", key: 175, def: 1, values: a },
    { name: "mobZoom", key: 176, def: k, values: l },
    ...Array.from({ length: h }, (j, n) => ({
      name: "padCE" + n,
      key: 177 + n,
      def: 0,
      min: 0,
      max: f,
    })),
    ...Array.from({ length: 4 }, (j, n) => ({
      name: "padCG" + n,
      key: 193 + n,
      def: 0,
      min: 0,
      max: 999,
    })),
    ...Array.from({ length: 4 }, (j, n) => ({
      name: "padCU" + n,
      key: 197 + n,
      def: 4,
      min: 0,
      max: 10,
    })),
    { name: "padCP", key: 201, def: 3, min: 3, max: 4 },
    { name: "tuTranClose", key: 202, def: 0, values: [0, 1, 2] },
    { name: "padPkSrc", key: 203, def: 0, values: a },
    { name: "padPkJump", key: 204, def: 1, values: a },
    { name: "padPkFind", key: 205, def: 1, values: a },
  ],
  o = class {
    constructor(j = {}) {
      ((this.onChange = j.onChange || (() => {})),
        (this.send = j.send || (() => {})),
        (this.byName = new Map(m.map((p) => [p.name, p]))),
        (this.byKey = new Map(m.map((p) => [p.key, p]))),
        (this.values = new Map(m.map((p) => [p.name, p.def]))));
    }
    ["get"](j) {
      return this.values.get(j);
    }
    ["on"](j) {
      return (this.values.get(j) || 0) !== 0;
    }
    ["all"]() {
      return Object.fromEntries(this.values);
    }
    ["set"](j, p, q = !1) {
      let s = this.byName.get(j);
      return !s || s.locked || !u(s, p)
        ? !1
        : (this.values.get(j) !== p && (this.values.set(j, p), this.onChange(j, p)),
          q || this.send(s.key, p),
          !0);
    }
    ["toggle"](j) {
      let p = this.on(j) ? 0 : 1;
      return (this.set(j, p), this.on(j));
    }
    ["applyServer"](j, p) {
      let q = this.byKey.get(j);
      return !q || !u(q, p)
        ? !1
        : (this.values.get(q.name) !== p &&
            (this.values.set(q.name, p), this.onChange(q.name, p, !0)),
          !0);
    }
    ["reset"]() {
      for (let j of m)
        this.values.get(j.name) !== j.def &&
          (this.values.set(j.name, j.def), this.onChange(j.name, j.def));
    }
  },
  y = "vlcm_dung_can_nhay";
function c() {
  try {
    return window.localStorage.getItem(y) !== "0";
  } catch {
    return !0;
  }
}
function g(e) {
  try {
    window.localStorage.setItem(y, e ? "1" : "0");
  } catch {}
}
export { l as a, k as b, o as c, c as d, g as e };
