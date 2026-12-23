var s = Object.freeze({
    List: 840,
    Buy: 841,
    Quote: 842,
    Withdraw: 843,
    WalletBalance: 844,
    WalletEvents: 2640,
  }),
  c = Object.freeze({
    Wallet: 850,
    List: 851,
    Buy: 852,
    Quote: 853,
    WalletBalance: 854,
    Limits: 855,
    WalletEvents: 2641,
  }),
  f = 1,
  l = 4,
  n = 5,
  d = 7,
  i = 1,
  u = 2;
function p(h) {
  return h === n ? u : i;
}
function a(h) {
  return {
    id: h.i32(),
    itemId: h.i32(),
    price: h.i32(),
    origin: h.i32(),
    hot: h.u8() === 1,
    off: h.u8() === 1,
    name: h.str(),
    iconBig: h.i32(),
    effect: h.str(),
    desc: h.str(),
  };
}
function r(h) {
  let j = { tab: h.u8(), hash: h.u32(), full: h.u8() === 1, rows: [] };
  if (j.full) {
    for (let k = h.u16(); k > 0 && !h.bad; k--) j.rows.push(a(h));
  }
  return j;
}
function x(h) {
  return {
    rowId: h.i32(),
    itemId: h.i32(),
    price: h.i32(),
    left: h.i32(),
    tab: h.u8(),
    name: h.str(),
    iconBig: h.i32(),
    effect: h.str(),
  };
}
function m(h) {
  let j = { tab: h.u8(), resetIn: h.u32(), rows: [] };
  for (let k = h.u16(); k > 0 && !h.bad; k--)
    j.rows.push({ id: h.i32(), limit: h.i32(), bought: h.i32() });
  return j;
}
function b(h) {
  return { itemId: h.i32(), ok: h.u8() === 1, kind: h.u8(), count: h.i32() };
}
function B(h) {
  let j = { gold: h.f64(), locked: h.f64() };
  return (h.f64(), j);
}
function L(h) {
  return { tpoint: h.f64(), bonus: h.f64(), open: h.u8() === 1, min: h.i32() };
}
export {
  s as a,
  c as b,
  f as c,
  l as d,
  n as e,
  d as f,
  i as g,
  u as h,
  p as i,
  r as j,
  x as k,
  m as l,
  b as m,
  B as n,
  L as o,
};
