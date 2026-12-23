function n(d) {
  let f = { slot: d.i16(), max: d.u8(), relics: [] };
  for (let g = d.u8(); g > 0 && !d.bad; g--)
    f.relics.push({ id: d.i32(), skill: d.i32(), level: d.u8() });
  return f;
}
function _(d) {
  let e = { kind: d.u8(), ok: d.u8() === 1, id: 0, cost: 0, need: 0, rate: 0, next: 0, slot: 0 };
  return (
    e.ok &&
      ((e.id = d.i32()),
      (e.cost = d.i32()),
      (e.need = d.i32()),
      (e.rate = d.i32() / 100),
      (e.next = d.i32()),
      (e.slot = d.i16())),
    e
  );
}
function s(d) {
  return { kind: d.u8(), ok: d.u8() === 1, slot: d.i16() };
}
function c(d) {
  return { kind: d.u8(), ms: d.i32() };
}
export { n as a, _ as b, s as c, c as d };
