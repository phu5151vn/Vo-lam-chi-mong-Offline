import { a as j } from "./chunk-22EERFU2.js";
var s = "vlcm_last_play";
function u(l) {
  if (!l || typeof l != "object" || l.v !== 1) return null;
  let n = (q, v, w) => Number.isInteger(q) && q >= v && q <= w;
  return typeof l.account != "string" ||
    l.account === "" ||
    l.account.length > 64 ||
    !n(l.server, 0, 2147483647) ||
    !n(l.channel, 0, 255) ||
    !n(l.roleId, 0, 2147483647)
    ? null
    : {
        v: 1,
        account: l.account.toLowerCase(),
        server: l.server,
        channel: l.channel,
        roleId: l.roleId,
        afk: l.afk === 1 ? 1 : 0,
        t: Number.isFinite(l.t) ? l.t : 0,
      };
}
function g(l) {
  if (!l) return null;
  try {
    return u(JSON.parse(l.getItem(s) || "null"));
  } catch {
    return null;
  }
}
function f(l) {
  r = null;
  try {
    l && l.removeItem(s);
  } catch {}
}
var r = null;
function c() {
  if (r) {
    r.play.t = Date.now();
    try {
      r.store && r.store.setItem(s, JSON.stringify(r.play));
    } catch {}
  }
}
function d(l, o) {
  let q = u({
    v: 1,
    account: String(o.account || ""),
    server: o.server | 0,
    channel: o.channel | 0,
    roleId: o.roleId | 0,
    afk: o.afk === 1 ? 1 : 0,
    t: 0,
  });
  ((r = q ? { store: l, play: q } : null), c());
}
function x(l) {
  r &&
    Number.isInteger(l) &&
    l >= 0 &&
    l <= 255 &&
    ((r.play.channel = l), (r.play.roleId = 0), c());
}
(j.on("self:channel", (l) => {
  r &&
    l &&
    Number.isInteger(l.id) &&
    l.id > 0 &&
    l.id <= 255 &&
    l.id !== r.play.channel &&
    ((r.play.channel = l.id), c());
}),
  j.on("auto:state", (l) => {
    let n = l && l.on ? 1 : 0;
    r && r.play.afk !== n && ((r.play.afk = n), c());
  }));
var a = "vlcm_portal_session",
  m = 1800 * 1000,
  h = 720 * 60 * 1000,
  y = /^[0-9a-f]{32}$/,
  I = 64;
function O(l, o = Date.now()) {
  if (!l) return null;
  let q = null;
  try {
    q = JSON.parse(l.getItem(a) || "null");
  } catch {
    q = null;
  }
  return !(
    q &&
    typeof q.session == "string" &&
    y.test(q.session) &&
    typeof q.account == "string" &&
    q.account !== "" &&
    q.account.length <= I
  ) ||
    (Number.isFinite(q.at) && Number.isFinite(q.last) && (o - q.last > m || o - q.at > h))
    ? (p(l), null)
    : q;
}
function k(q, v, w = !1, z = Date.now()) {
  if (!q || !y.test(v.session)) return;
  let A = w
    ? { session: v.session, account: v.account }
    : { session: v.session, account: v.account, at: z, last: z };
  try {
    q.setItem(a, JSON.stringify(A));
  } catch {}
}
function P(l, o = Date.now()) {
  if (l)
    try {
      let q = JSON.parse(l.getItem(a) || "null");
      q &&
        Number.isFinite(q.at) &&
        Number.isFinite(q.last) &&
        ((q.last = o), l.setItem(a, JSON.stringify(q)));
    } catch {}
}
function p(l) {
  try {
    l && l.removeItem(a);
  } catch {}
  f(l);
}
export { s as a, g as b, f as c, d, x as e, a as f, O as g, k as h, P as i, p as j };
