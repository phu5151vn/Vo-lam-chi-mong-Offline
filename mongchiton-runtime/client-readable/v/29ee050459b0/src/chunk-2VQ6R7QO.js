var u = Object.freeze({ Complete: 1940, Easier: 1941, Richer: 1942 }),
  i = Object.freeze({ State: 1960 }),
  T = 1943,
  x = 1961;
function d(o) {
  let r = { tasks: [], pves: [], bossNext: "", boss: [] };
  for (let a0 = o.u8(); a0 > 0 && !o.bad; a0--)
    r.tasks.push({ id: o.i32(), name: o.str(), loop: o.u16(), max: o.u16() });
  for (let a1 = o.u8(); a1 > 0 && !o.bad; a1--)
    r.pves.push({ name: o.str(), times: o.u16(), max: o.u16(), npcId: o.i32() });
  r.bossNext = o.str();
  for (let a2 = o.u8(); a2 > 0 && !o.bad; a2--) r.boss.push(o.str());
  return r;
}
var A = 3,
  _ = 5,
  f = 6,
  c = 1,
  a = 2,
  l = 1014,
  E = 5,
  N = 1,
  O = 10;
function k(o) {
  let r = { id: o.i32(), type: o.u8(), loop: o.u16(), max: o.u16(), active: !1, restOnly: !1 },
    a0 = o.u8();
  return (
    (r.active = (a0 & c) !== 0),
    (r.restOnly = (a0 & a) !== 0),
    (r.difficulty = o.u8()),
    (r.bonus = o.u8()),
    (r.zhenqi = o.i32()),
    (r.bonusExp = o.i32()),
    (r.bonusZhenqi = o.i32()),
    (r.pickItem = o.i32()),
    (r.pickMount = o.i32()),
    r
  );
}
var I = Object.freeze({
    Talk: 300,
    Transfer: 301,
    TaskAccept: 302,
    TaskTalk: 303,
    TaskComplete: 304,
    TaskAbandon: 305,
    TaskDebug: 306,
    TaskAcceptable: 307,
  }),
  b = Object.freeze({
    Menu: 320,
    TaskInfo: 321,
    TaskUpdate: 322,
    TaskMarks: 323,
    TaskResult: 324,
    TaskSelf: 325,
    Event: 326,
  }),
  C = 1,
  S = 2,
  D = 0,
  R = 1,
  m = 2,
  L = 3,
  G = 1,
  P = 2,
  h = 3,
  K = 4,
  M = 0,
  v = 1,
  y = 2,
  U = 3,
  g = 4,
  F = 1,
  B = 2,
  H = 3,
  j = 8,
  z = 9,
  V = 51,
  Y = 52,
  q = 53,
  w = 1,
  X = 2,
  Q = 3,
  W = 1,
  Z = 2,
  J = 3,
  $ = 4,
  ee = 1,
  te = 2,
  se = 1,
  oe = 2,
  ne = 30;
function p(o) {
  return {
    id: o.i32(),
    name: o.str(),
    sceneId: o.i32(),
    sceneName: o.str(),
    x: o.i16(),
    y: o.i16(),
  };
}
function pe(o) {
  let r = {
    npcId: o.i32(),
    bigIcon: o.i32(),
    shopType: o.i32(),
    funcs: [],
    tasks: [],
    trans: [],
    face: !1,
    shopNeed: !1,
  };
  for (let a0 = o.u8(); a0 > 0 && !o.bad; a0--)
    r.funcs.push({ id: o.i32(), name: o.str(), kind: o.u8() });
  for (let a1 = o.u8(); a1 > 0 && !o.bad; a1--) r.tasks.push({ id: o.i32(), state: o.u8() });
  for (let a2 = o.u8(); a2 > 0 && !o.bad; a2--)
    r.trans.push({
      func: o.i32(),
      sceneId: o.i32(),
      name: o.str(),
      des: o.str(),
      levelMin: o.u16(),
      levelMax: o.u16(),
      cost: o.f64(),
      open: o.u8() === 1,
    });
  return ((r.face = o.u8() === 1), (r.shopNeed = !o.bad && o.left > 0 ? o.u8() === 1 : !1), r);
}
function ce(r) {
  let a0 = {
    id: r.i32(),
    type: r.u8(),
    name: r.str(),
    level: r.u16(),
    upLevel: r.u16(),
    endLevel: r.u16(),
    canAbandon: (r.u8() & 1) !== 0,
    premise: r.i32(),
    acceptNpc: p(r),
    endNpc: p(r),
    exp: r.f64(),
    copper: r.f64(),
    rewards: [],
    objectives: [],
    publishDes: "",
    unEndDes: "",
    endDes: "",
    targetDes: "",
    dialogs: [],
  };
  for (let a1 = r.u8(); a1 > 0 && !r.bad; a1--)
    a0.rewards.push({ id: r.i32(), count: r.i32(), party: r.u8(), name: r.str(), icon: r.i32() });
  for (let a2 = r.u8(); a2 > 0 && !r.bad; a2--)
    a0.objectives.push({
      kind: r.u8(),
      id: r.i32(),
      need: r.i32(),
      name: r.str(),
      sceneId: r.i32(),
      sceneName: r.str(),
      x: r.i16(),
      y: r.i16(),
    });
  ((a0.publishDes = r.str()),
    (a0.unEndDes = r.str()),
    (a0.endDes = r.str()),
    (a0.targetDes = r.str()));
  for (let a3 = r.u8(); a3 > 0 && !r.bad; a3--) {
    let a4 = { type: r.u8(), npcId: r.i32(), pages: [] };
    for (let a5 = r.u8(); a5 > 0 && !r.bad; a5--)
      a4.pages.push({
        speakerId: r.i32(),
        speakerName: r.str(),
        speakerIcon: r.i32(),
        text: r.str(),
        reply: r.str(),
      });
    a0.dialogs.push(a4);
  }
  return a0;
}
function ae(o) {
  let r = { id: o.i32(), state: o.u8(), counts: [] };
  for (let a0 = o.u8(); a0 > 0 && !o.bad; a0--) r.counts.push(o.i32());
  return r;
}
function ue(o) {
  let r = [];
  for (let a0 = o.u16(); a0 > 0 && !o.bad; a0--) r.push({ npcId: o.i32(), mark: o.u8() });
  return r;
}
function ie(o) {
  return { act: o.u8(), taskId: o.i32(), ok: o.u8() === 1, npcId: o.i32() };
}
function Te(o) {
  return { party: o.u8() };
}
function xe(o) {
  let r = [];
  for (let a0 = o.u16(); a0 > 0 && !o.bad; a0--)
    r.push({
      id: o.i32(),
      name: o.str(),
      nickname: o.str(),
      talk: o.str(),
      model: o.i32(),
      x: o.i16(),
      y: o.i16(),
      direction: o.u8(),
    });
  return o.bad ? null : r;
}
export {
  u as a,
  i as b,
  T as c,
  x as d,
  d as e,
  A as f,
  _ as g,
  f as h,
  l as i,
  E as j,
  N as k,
  O as l,
  k as m,
  I as n,
  b as o,
  C as p,
  S as q,
  D as r,
  R as s,
  m as t,
  L as u,
  G as v,
  P as w,
  h as x,
  K as y,
  M as z,
  v as A,
  y as B,
  U as C,
  g as D,
  F as E,
  B as F,
  H as G,
  j as H,
  z as I,
  V as J,
  Y as K,
  q as L,
  w as M,
  X as N,
  Q as O,
  W as P,
  Z as Q,
  J as R,
  $ as S,
  ee as T,
  te as U,
  se as V,
  oe as W,
  ne as X,
  pe as Y,
  ce as Z,
  ae as _,
  ue as $,
  ie as aa,
  Te as ba,
  xe as ca,
};
