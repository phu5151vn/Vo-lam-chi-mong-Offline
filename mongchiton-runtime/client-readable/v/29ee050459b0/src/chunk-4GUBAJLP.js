import { h as d } from "./chunk-OB2HLUMW.js";
var p = Object.freeze([
    {
      short: "T.công",
      name: "tấn công",
      tip: "Cộng điểm tấn công sẽ tăng tấn công",
      effect: { atk: 2 },
    },
    {
      short: "P.thủ",
      name: "phòng thủ",
      tip: "Cộng điểm phòng thủ sẽ tăng phòng thủ",
      effect: { def: 2 },
    },
    {
      short: "T.pháp",
      name: "thân pháp",
      tip: "Cộng điểm thân pháp sẽ tăng Né tránh và Bạo kích",
      effect: { crit: 1, dodge: 2 },
    },
    {
      short: "S.khỏe",
      name: "sức khỏe",
      tip: "Tăng thêm điểm SL, NL và TL",
      effect: { maxHp: 8, maxMp: 4, maxPp: 1 },
    },
  ]),
  u = 30;
function n() {
  return new Array(d).fill(0);
}
function h(g) {
  let j = 0;
  for (let k of g) j += k;
  return j;
}
function c(g, j) {
  for (let k = 0; k < d; k++) if (g[k] !== j[k]) return !1;
  return !0;
}
var o = class {
    constructor() {
      ((this.base = n()), (this.add = n()), (this.free = 0));
    }
    get ["pending"]() {
      return h(this.add);
    }
    get ["left"]() {
      return this.free - this.pending;
    }
    get ["spent"]() {
      return h(this.base);
    }
    ["sync"](g) {
      let i = !c(this.base, g.points);
      ((this.base = g.points.slice(0, d)),
        (this.free = Math.max(0, g.free)),
        (i || this.pending > this.free) && this.clear());
    }
    ["clear"]() {
      this.add = n();
    }
    ["give"](g, i) {
      let j = Math.min(i, this.left);
      return j <= 0 ? !1 : ((this.add[g] += j), !0);
    }
    ["giveAll"](e) {
      return this.give(e, this.left);
    }
    ["take"](g, i) {
      let j = Math.min(i, this.add[g]);
      return j <= 0 ? !1 : ((this.add[g] -= j), !0);
    }
    ["takeAll"](e) {
      return this.take(e, this.add[e]);
    }
    ["recommend"]() {
      if (this.free <= 0) return !1;
      let e = Math.floor(this.free * 0.2);
      return ((this.add = [this.free - 3 * e, e, e, e]), !0);
    }
    ["preview"]() {
      let g = { atk: 0, def: 0, crit: 0, dodge: 0, maxHp: 0, maxMp: 0, maxPp: 0 };
      for (let i = 0; i < d; i++) {
        let j = p[i].effect;
        for (let k in j) g[k] += j[k] * this.add[i];
      }
      return g;
    }
  },
  f = class {
    constructor() {
      ((this.have = n()), (this.take = n()));
    }
    get ["total"]() {
      return h(this.take);
    }
    ["sync"](g) {
      let i = !c(this.have, g.points);
      ((this.have = g.points.slice(0, d)), i && this.clear());
    }
    ["clear"]() {
      this.take = n();
    }
    ["remove"](g, i) {
      let j = Math.min(i, this.have[g] - this.take[g]);
      return j <= 0 ? !1 : ((this.take[g] += j), !0);
    }
    ["removeAll"](e) {
      return this.remove(e, this.have[e]);
    }
    ["keep"](g, i) {
      let j = Math.min(i, this.take[g]);
      return j <= 0 ? !1 : ((this.take[g] -= j), !0);
    }
    ["keepAll"](e) {
      return this.keep(e, this.take[e]);
    }
    ["cost"](e) {
      return e > u ? this.total : 0;
    }
  };
export { p as a, o as b, f as c };
