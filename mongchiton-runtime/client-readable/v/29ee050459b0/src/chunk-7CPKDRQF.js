function n(c) {
  let d = { kind: c.u8(), page: c.i16(), rows: [] };
  for (let f = c.u8(); f > 0 && !c.bad; f--)
    d.rows.push({ id: c.u32(), name: c.str(), level: c.u16(), party: c.u8() });
  return d;
}
function s(c) {
  return {
    kind: c.u8(),
    id: c.u32(),
    name: c.str(),
    level: c.u16(),
    guild: c.str(),
    party: c.u8(),
    head: c.u8(),
  };
}
function _(c) {
  return {
    tab: c.u8(),
    soulCount: c.u16(),
    times: c.u16(),
    superSoulCount: c.u16(),
    slot: c.i16(),
  };
}
function p(c) {
  return { id: c.u32(), branch: c.i32(), exp: c.i32() };
}
export { n as a, s as b, _ as c, p as d };
