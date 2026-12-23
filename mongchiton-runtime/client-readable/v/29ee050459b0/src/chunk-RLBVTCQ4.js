import { u as d } from "./chunk-NOBUJN2N.js";
import { g as e } from "./chunk-DUIZS5LM.js";
var A = 20,
  _ = 1,
  v = 99;
function I() {
  return {
    doi: 0,
    bang: 0,
    banbe: 0,
    phuthe: 0,
    sudo: 0,
    cap: 0,
    capX: 10,
    hoabinh: 0,
    kethu: 1,
    bangdich: 0,
    khongDanh: [],
    uuTien: [],
    hd: 0,
  };
}
var p = Object.freeze([
    "doi",
    "bang",
    "banbe",
    "phuthe",
    "sudo",
    "cap",
    "kethu",
    "hd",
    "hoabinh",
    "bangdich",
  ]),
  F = 64,
  w = new TextEncoder();
function E(f) {
  let g = String(f || "");
  for (; w.encode(g).length > F;) g = Array.from(g).slice(0, -1).join("");
  return g;
}
function P(f, g) {
  let k = a(g);
  (f.u16(p.reduce((l, m, o) => l | (k[m] ? 1 << o : 0), 0)), f.u8(k.capX));
  for (let l of [k.khongDanh, k.uuTien]) {
    f.u8(l.length);
    for (let m of l) (f.u32(m.id), f.str(E(m.ten)), f.u16(Math.min(65535, m.cap)));
  }
}
function j(f) {
  if (f.u8() !== 1) return null;
  let g = f.u16(),
    k = { capX: f.u8() };
  p.forEach((l, m) => {
    k[l] = (g >> m) & 1;
  });
  for (let l of ["khongDanh", "uuTien"]) {
    k[l] = [];
    for (let m = f.u8(); m > 0 && !f.bad; m--)
      k[l].push({ id: f.u32(), ten: f.str(), cap: f.u16() });
  }
  return a(k);
}
var X = (f) => (f ? 1 : 0);
function G(f) {
  let g = Number(f && f.id);
  return Number.isInteger(g) && g > 0
    ? { id: g, ten: String(f.ten || "").slice(0, 32), cap: Math.max(0, Number(f.cap) | 0) }
    : null;
}
function a(f) {
  let g = I();
  if (!f || typeof f != "object") return g;
  for (let l of p) l in f && (g[l] = X(f[l]));
  let k = Number(f.capX);
  Number.isInteger(k) && (g.capX = Math.min(v, Math.max(_, k)));
  for (let m of ["khongDanh", "uuTien"])
    if (Array.isArray(f[m])) {
      let o = new Set();
      g[m] = f[m]
        .map(G)
        .filter((q) => q && !o.has(q.id) && o.add(q.id))
        .slice(0, A);
    }
  return g;
}
function M(f, g, i) {
  if (!i || i.kind !== d) return !1;
  let k = g.pk;
  return (f.doi && k && k.sameTeam(i)) ||
    (f.bang && k && k.sameGuild(i)) ||
    (f.banbe && g.isFriend && g.isFriend(i.id)) ||
    (f.phuthe && g.spouseId && g.spouseId === i.id) ||
    (f.sudo && g.suDo && g.suDo.has(i.id)) ||
    (f.cap && g.myLevel > 0 && i.level > 0 && g.myLevel - i.level >= f.capX) ||
    (f.hoabinh && i.pkPeace)
    ? !0
    : f.khongDanh.some((l) => l.id === i.id);
}
function O(f, g, i) {
  return !i || i.kind !== d
    ? !1
    : (f.kethu && g.pk && g.pk.hate(i.id) > 0) ||
        (f.bangdich && g.pk && g.pk.enemyGuild && g.pk.enemyGuild(i))
      ? !0
      : f.uuTien.some((k) => k.id === i.id);
}
function B(f, g, i) {
  let k = g === "khongDanh" ? "uuTien" : "khongDanh";
  return f[g].some((l) => l.id === i.id)
    ? "co"
    : f[g].length >= A
      ? "day"
      : ((f[k] = f[k].filter((l) => l.id !== i.id)),
        f[g].push({ id: i.id, ten: String(i.name || i.ten || ""), cap: i.level | 0 }),
        "ok");
}
function J(f, g, o) {
  let q = -1,
    r = I(),
    z = null,
    C = () => {
      try {
        return g !== void 0 ? g : e(globalThis.localStorage);
      } catch {
        return null;
      }
    },
    H = (Y) => "vlcm_pkmt_" + Y;
  function K() {
    let Y = f.self ? f.self.id : 0;
    if (Y !== q) {
      if (((q = Y), z && Y)) {
        let Z = z.o;
        return ((z = null), R(Z), r);
      }
      r = a(L(Y));
    }
    return r;
  }
  function L(Y) {
    try {
      let Z = Y ? C() : null;
      return Z ? JSON.parse(Z.getItem(H(Y)) || "null") : null;
    } catch {
      return null;
    }
  }
  function Q(Y, Z) {
    try {
      let a0 = C();
      return !a0 || !Y ? !1 : (a0.setItem(H(Y), JSON.stringify(Z)), !0);
    } catch {
      return !1;
    }
  }
  function R(Y) {
    if (Y) {
      ((r = a(Y)), Q(q, r));
      return;
    }
    let Z = L(q);
    ((r = a(Z)), Z && o && o(r));
  }
  function S() {
    let Y = f.wedding && f.wedding.state && f.wedding.state.self,
      Z = f.mentor && f.mentor.state && f.mentor.state.members,
      a0 = f.scene && f.scene.main;
    return {
      pk: f.pk,
      isFriend: typeof f.isFriend == "function" ? f.isFriend : null,
      spouseId: Y ? Y.spouseId | 0 : 0,
      suDo: new Set(Z && Array.isArray(Z.rows) ? Z.rows.map((a1) => a1.id) : []),
      myLevel: a0 ? a0.level | 0 : 0,
    };
  }
  let U = -1,
    V = null,
    W = () => {
      let Y = f.nowMs | 0;
      return ((V === null || Y !== U) && ((U = Y), (V = S())), V);
    };
  return {
    cfg: K,
    luu(Y) {
      if (((r = a(Y)), (q = f.self ? f.self.id : 0), !q)) return !1;
      let Z = Q(q, r);
      return o ? (o(r), !0) : Z;
    },
    nhanMayChu(Y) {
      let Z = f.self ? f.self.id : 0;
      if (!Z) {
        z = { o: Y };
        return;
      }
      ((q = Z), R(Y));
    },
    tru: (Y) => M(K(), W(), Y),
    uu: (Y) => !M(K(), W(), Y) && O(K(), W(), Y),
    taiSan() {
      let Y = K();
      (Y.banbe && typeof f.askFriends == "function" && f.askFriends(),
        Y.sudo && f.mentor && typeof f.mentor.askMembers == "function" && f.mentor.askMembers(),
        (Y.kethu || Y.bangdich) &&
          f.pk &&
          typeof f.pk.askEnemies == "function" &&
          f.pk.askEnemies());
    },
  };
}
export { A as a, _ as b, v as c, I as d, P as e, j as f, a as g, B as h, J as i };
