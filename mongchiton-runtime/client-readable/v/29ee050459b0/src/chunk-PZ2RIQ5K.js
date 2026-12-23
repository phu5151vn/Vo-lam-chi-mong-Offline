var i = Object.freeze({ BossInfo: 950, List: 951 }),
  a = Object.freeze({ Boss: 970, List: 971, Open: 972, Dots: 973, X2: 974 }),
  u = 1,
  d = 2,
  x = 4,
  l = 8,
  f = 1,
  T = 2,
  _ = 3,
  r = 1,
  c = 2,
  I = 6,
  O = 21105,
  S = 1.5;
function A(g) {
  let j = { next: g.str(), secs: g.i32(), rows: [] };
  for (let k = g.u8(); k > 0 && !g.bad; k--)
    j.rows.push({
      id: g.i32(),
      name: g.str(),
      level: g.u16(),
      model: g.i32(),
      map: g.str(),
      sceneId: g.i32(),
      x: g.i16(),
      y: g.i16(),
      percent: g.u8(),
      killer: g.str(),
      killerId: g.i32(),
      killerOnline: g.u8() !== 0,
      des: g.str(),
      skill: g.str(),
    });
  return j;
}
function h(g) {
  let j = { tab: g.u8(), page: g.u16(), pages: g.u16(), rows: [] };
  for (let k = g.u8(); k > 0 && !g.bad; k--) {
    let q = {
      id: g.i32(),
      activeId: g.u8(),
      name: g.str(),
      time: g.str(),
      type: g.str(),
      cond: g.str(),
      text: g.str(),
      counted: g.u8() !== 0,
      done: 0,
      max: 0,
      awards: [],
      btn: !1,
      btnType: 0,
      npcId: 0,
      panel: 0,
      sceneId: 0,
      x: 0,
      y: 0,
      hot: !1,
      open: !1,
      isNew: !1,
      countdown: 0,
    };
    q.counted && ((q.done = g.i32()), (q.max = g.i32()));
    for (let v = g.u8(); v > 0 && !g.bad; v--) q.awards.push(g.u8());
    if (((q.btn = g.u8() !== 0), q.btn)) {
      q.btnType = g.u8();
      let w = g.i32();
      (q.btnType === c ? (q.panel = w) : (q.npcId = w),
        (q.sceneId = g.i32()),
        (q.x = g.i16()),
        (q.y = g.i16()));
    }
    ((q.hot = g.u8() !== 0),
      (q.open = g.u8() !== 0),
      (q.isNew = g.u8() !== 0),
      (q.countdown = g.i32()),
      j.rows.push(q));
  }
  return j;
}
var p = new Set([3, 7, 19]),
  m = (g) => g.open && (g.hot || g.countdown < 0 || (!g.btn && !p.has(g.activeId)));
function B(g) {
  return { kind: g.u8(), name: g.str() };
}
function E(g) {
  let j = Math.max(0, Math.floor(g)),
    k = (q) => (q < 10 ? "0" + q : String(q));
  return k(Math.floor(j / 3600)) + ":" + k(Math.floor(j / 60) % 60) + ":" + k(j % 60);
}
export {
  i as a,
  a as b,
  u as c,
  d,
  x as e,
  l as f,
  f as g,
  T as h,
  _ as i,
  r as j,
  c as k,
  I as l,
  O as m,
  S as n,
  A as o,
  h as p,
  m as q,
  B as r,
  E as s,
};
