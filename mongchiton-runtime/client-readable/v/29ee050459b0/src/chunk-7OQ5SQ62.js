var p = Object.freeze({
    Lord: 1580,
    Gift: 1581,
    List: 1582,
    Date: 1583,
    Register: 1584,
    TaxInfo: 1585,
    TaxSet: 1586,
    TaxTake: 1587,
    CannonInfo: 1588,
    CannonBuy: 1589,
    CannonFire: 1590,
    TakeSword: 1591,
    Enter: 1592,
    Auto: 1593,
  }),
  l = Object.freeze({
    Lord: 1600,
    Gift: 1601,
    List: 1602,
    Date: 1603,
    Register: 1604,
    TaxInfo: 1605,
    TaxSet: 1606,
    TaxTake: 1607,
    CannonInfo: 1608,
    CannonBuy: 1609,
    CannonDelay: 1610,
    CannonResult: 1611,
    SwordBar: 1612,
    SwordResult: 1613,
    Realtime: 1614,
    Head: 1615,
    Tax: 1616,
    CannonFx: 1617,
    Tip: 1618,
    Close: 1620,
  }),
  N = 20037,
  O = 20002,
  m = 1680,
  C = 22,
  _ = 500,
  E = 600,
  c = 501,
  d = 502,
  T = Object.freeze({ 1761: c, 1762: d }),
  I = 21000,
  S = "mid10062",
  y = 3;
function L(f) {
  return { guildId: f.i32(), lordId: f.i32(), guildName: f.str() };
}
function M(f) {
  let j = { guildId: f.i32(), leader: f.str(), guildName: f.str(), names: {}, ids: {} },
    q = f.u8();
  for (let r = 0; r < q && !f.bad; r++) {
    let s = f.u8();
    ((j.ids[s] = f.i32()), (j.names[s] = f.str()));
  }
  return (f.i32(), j);
}
function R(f) {
  let j = [],
    q = f.u8();
  for (let v = 0; v < q && !f.bad; v++) {
    let w = f.f64();
    f.f64();
    let x = "";
    f.u8() === 1 && (f.i32(), (x = f.str()));
    let z = [],
      B = f.u16();
    for (let F = 0; F < B && !f.bad; F++) (f.i32(), z.push(f.str()));
    j.push({ at: w, defend: x, attack: z });
  }
  return j;
}
function A(f) {
  return { rate: f.i32(), yesterday: f.f64(), left: f.f64(), a: f.u8(), b: f.u8(), c: f.u8() };
}
function D(f) {
  return {
    npcId: f.i32(),
    ammo: f.i32(),
    damage: f.i32(),
    miss: f.i16(),
    scope: f.i16(),
    count: f.i32(),
    price: f.i32(),
  };
}
function g(f) {
  let j = { ok: f.u8() === 1, text: "", ammo: 0, x: 0, y: 0, hurt: [], dead: [] };
  if (!j.ok) return ((j.text = f.str()), j);
  ((j.ammo = f.i32()), (j.x = f.i16()), (j.y = f.i16()), f.i16());
  for (let q of [j.hurt, j.dead]) {
    let r = f.u16();
    for (let s = 0; s < r && !f.bad; s++) q.push(f.str());
  }
  return j;
}
function h(f) {
  let i = f.u8() === 1;
  return i
    ? {
        held: i,
        x: f.i16(),
        y: f.i16(),
        leader: f.str(),
        keep: f.u8(),
        guild: f.str(),
        stay: f.u8(),
        left: f.u8(),
      }
    : { held: i, x: f.i16(), y: f.i16(), home: f.u8(), stay: f.u8(), left: f.u8() };
}
function k(f) {
  return { ammo: f.i32(), x: f.i16(), y: f.i16(), scope: f.i16() };
}
function b(f) {
  return { title: f.str(), html: f.str(), npcId: f.i32() };
}
export {
  p as a,
  l as b,
  N as c,
  O as d,
  m as e,
  C as f,
  _ as g,
  E as h,
  c as i,
  d as j,
  T as k,
  I as l,
  S as m,
  y as n,
  L as o,
  M as p,
  R as q,
  A as r,
  D as s,
  g as t,
  h as u,
  k as v,
  b as w,
};
