import {
  a as c,
  c as e,
  d as f,
  j as g,
  n as h,
  o as i,
  p as j,
  t as l,
  u as n,
} from "./chunk-6WZAXON5.js";
import { b as o, c as p } from "./chunk-UHNAHVYH.js";
import { i as r } from "./chunk-CHBC6OTK.js";
var B = Object.freeze({ State: 74276, Cfg: 74277 }),
  F = Object.freeze({ Open: 74275 }),
  R = 1,
  nn = 35,
  tn = 38,
  en = 12,
  an = 2161,
  on = 722229,
  sn = Object.freeze({
    bang: "hoangdao.bang",
    deo: "hoangdao.deo",
    an: "hoangdao.an",
    chiso: "hoangdao.chiso",
  });
function G(s, u, S) {
  let a0 = L.get(s);
  if (!a0) {
    let a1 = (a0 = new Map());
    (L.set(s, a1),
      s.on(B.Cfg, (a2) => {
        let a3 = a2.u8(),
          a4 = a1.get(a3);
        a4 && a4.cfg && a4.cfg(a2, a3);
      }),
      s.on(B.State, (a2) => {
        a2.i32();
        let a3 = a2.u8(),
          a4 = a1.get(a3);
        a4 && a4.state && a4.state(a2, a3);
      }));
  }
  a0.set(u, S);
}
var L = new WeakMap();
function K(s, u) {
  let S = [];
  for (let a0 = s.u8(); a0 > 0 && !s.bad; a0--) S.push(s.u8() === 1);
  return { kind: u, have: S };
}
function cn(s, u) {
  let S = [],
    a0 = [];
  if (u !== R) return { kind: u, mon: S, an: a0, voCongMax: 0 };
  for (let a1 = s.u8(); a1 > 0 && !s.bad; a1--)
    S.push({
      pos: s.i32(),
      slot: s.u8(),
      ma: s.i32(),
      attack: s.f64(),
      defence: s.f64(),
      crit: s.f64(),
      dodge: s.f64(),
      hp: s.f64(),
      mp: s.f64(),
      sp: s.f64(),
      attackSpeed: s.f64(),
      voCong: s.i32(),
    });
  for (let a2 = s.u8(); a2 > 0 && !s.bad; a2--)
    a0.push({ so: s.u8(), defence: s.f64(), voCong: s.i32() });
  return { kind: u, mon: S, an: a0, voCongMax: s.i32() };
}
var U = 2,
  ln = 37,
  fn = 53,
  pn = 2162,
  rn = 308353,
  hn = Object.freeze({
    bang: "banquay.bang",
    deo: "banquay.deo",
    an: "banquay.an",
    chiso: "banquay.chiso",
    chien: "banquay.chien",
  });
function dn(s, u) {
  let S = [],
    a0 = [];
  if (u !== U) return { kind: u, mon: S, an: a0, voCongMax: 0 };
  for (let a1 = s.u8(); a1 > 0 && !s.bad; a1--)
    S.push({
      pos: s.i32(),
      slot: s.u8(),
      ma: s.i32(),
      attack: s.f64(),
      defence: s.f64(),
      crit: s.f64(),
      dodge: s.f64(),
      hp: s.f64(),
      mp: s.f64(),
      sp: s.f64(),
      attackSpeed: s.f64(),
      chienLoai: s.u8(),
      chienPct: s.i32(),
    });
  for (let a2 = s.u8(); a2 > 0 && !s.bad; a2--)
    a0.push({ so: s.u8(), attack: s.f64(), voCong: s.i32() });
  return { kind: u, mon: S, an: a0, voCongMax: s.i32() };
}
var w = Object.freeze({ Open: 3180, Spin: 3182, Claim: 3184 }),
  C = Object.freeze({ Info: 3181, Spin: 3183, Claim: 3185 }),
  M = 0,
  N = 1,
  m = Object.freeze({ quay: "banquay.quay", lai: "banquay.lai" });
function Q(u) {
  u.i32();
  let S = u.u8() === 1,
    a0 = u.i32(),
    a1 = u.i32(),
    a2 = [];
  for (let a6 = u.u8(); a6 > 0 && !u.bad; a6--) a2.push({ ma: u.i32(), own: u.u8() === 1 });
  let a3 = { id: u.i32(), n: u.i32() },
    a4 = { id: u.i32(), n: u.i32() },
    a5 = u.u8();
  return {
    waiting: S && a0 >= 0,
    o: a0,
    ma: a1,
    mon: a2,
    tinh: a3,
    maT: a4,
    maPer: a5,
    tinhPer: u.left > 0 ? u.u8() : 1,
  };
}
function $(s) {
  return { ok: s.u8() === 1, kind: s.u8(), o: s.i32(), ma: s.i32() };
}
function z(s) {
  return { ok: s.u8() === 1, ma: s.i32() };
}
var d = Object.freeze({
    title: "Bàn quay may mắn",
    quay: "Quay",
    nhan: "Nhận",
    lai: "Quay lại lần nữa",
    laiTip: (s = 1) =>
      "Nếu không hài lòng với đạo cụ mới nhận, có thể dùng chức năng này giúp quay lại lần nữa, dùng chức năng này tốn " +
      s +
      " Bàn Quay Ma Thạch. Sau khi nhận thưởng sẽ không thể dùng chức năng này. Dùng trước khi nhận thưởng",
    quayCost: (s = 1) => "Quay: " + s + " Bàn Quay Tinh Thạch",
    hoi: "Sau khi nhận không thể dùng Bàn Quay Ma Thạch lần nữa để tạo mới, đồng ý nhận không?",
    dongY: "Đồng ý",
    huy: "Hủy",
    tinh: "Bàn Quay Tinh Thạch",
    ma: "Bàn Quay Ma Thạch",
    daCo: "Đã có",
  }),
  Y = Object.freeze([
    [186, 59],
    [246, 72],
    [293, 116],
    [307, 177],
    [293, 237],
    [246, 281],
    [186, 294],
    [125, 281],
    [78, 237],
    [64, 177],
    [78, 116],
    [125, 72],
  ]),
  W = 5000,
  V = 1440,
  H = "ui/UIditu/zhuanpan/",
  X = (s) => (s < 0.5 ? 2 * s * s : 1 - 2 * (1 - s) * (1 - s));
function J(s, u) {
  let S = u && u.durability > 0 ? u.durability : 0;
  return {
    slot: 0,
    id: s,
    count: 1,
    quality: 0,
    bind: !0,
    dur: S,
    innate: 0,
    stars: [],
    opts: [],
    durMax: S,
    gems: [],
    cvType: 0,
    cvVal: 0,
    ascend: 0,
    typeTip: 1,
  };
}
function Z(u, S, a0, a1) {
  let a2 = performance.now(),
    a3 = 0,
    a4 = !1,
    a5 = () => {
      a4 || ((a4 = !0), cancelAnimationFrame(a3), u(S), a1());
    },
    a6 = (a8) => {
      let a9 = Math.min(1, (a8 - a2) / a0);
      (u(S * X(a9)), a9 >= 1 ? a5() : (a3 = requestAnimationFrame(a6)));
    };
  (u(0), (a3 = requestAnimationFrame(a6)));
  let a7 = setTimeout(a5, a0 + 400);
  return () => {
    (clearTimeout(a7), a5());
  };
}
var I = class {
  constructor(u, S) {
    this.ctl = u;
    let a0 = () => S.game.items || null;
    this.win = new n(S.ui, {
      title: d.title,
      width: 405,
      height: 432,
      className: "bqyp-win",
      onClose: () => u.closed(),
    });
    let a1 = this.win.canvas,
      a2 = (a4, a5, a6, a7) => {
        let a8 = f(e("img", "tg-abs " + a4), a6, a7);
        return ((a8.draggable = !1), (a8.alt = ""), r(a8, H + a5), a8);
      };
    (a1.append(a2("bqyp-bg", "bg.png", 10, 2)),
      (this.faces = []),
      (this.ring = f(e("div", "tg-abs bqyp-ring"), 0, 0)));
    for (let a4 = 0; a4 < Y.length; a4++) {
      let a5 = f(e("div", "tg-abs bqyp-o"), Y[a4][0], Y[a4][1]);
      ((a5.dataset.o = String(a4)),
        this.ring.append(a5),
        this.faces.push({ slot: a5, face: null, ma: 0 }));
    }
    this.needle = a2("bqyp-kim", "jiantouno.png", 184, 93);
    let a3 = (a6, a7, a8, a9) => {
      let aa = f(e("button", "tg-abs bqyp-nut " + a6), 151, 143);
      ((aa.type = "button"), aa.setAttribute("aria-label", a8));
      let ab = e("img");
      ((ab.draggable = !1), (ab.alt = a8));
      let ac = (ad) => r(ab, H + "btn/" + a7 + "_" + ad + ".png");
      return (
        ac("up"),
        aa.addEventListener("pointerenter", () => ac("over")),
        aa.addEventListener("pointerleave", () => ac("up")),
        aa.addEventListener("pointerdown", () => ac("down")),
        aa.addEventListener("pointerup", () => ac("over")),
        aa.addEventListener("click", () => {
          (aa.blur(), aa.disabled || a9());
        }),
        aa.append(ab),
        aa
      );
    };
    ((this.quayBtn = o(
      a3("bqyp-quay", "quay", d.quay, () => u.spin(M)),
      m.quay,
    )),
      (this.nhanBtn = o(
        a3("bqyp-nhan hidden", "nhan", d.nhan, () => u.claim()),
        m.quay,
      )),
      (this.laiBtn = o(
        f(
          g("tg-abs tg-second bqyp-lai", d.lai, c.second, () => u.spin(N)),
          300,
          350,
        ),
        m.lai,
      )),
      h(
        S.ui,
        this.laiBtn,
        () => "<font color='#ffffff'>" + d.laiTip(this.st ? this.st.maPer : 1) + "</font>",
      ),
      h(
        S.ui,
        this.quayBtn,
        () => "<font color='#ffffff'>" + d.quayCost(this.st ? this.st.tinhPer : 1) + "</font>",
      ),
      (this.dem = f(e("div", "tg-abs bqyp-dem"), 12, 344)),
      a1.append(this.ring, this.needle, this.quayBtn, this.nhanBtn, this.laiBtn, this.dem),
      (this.items = a0));
  }
  get ["visible"]() {
    return this.win.visible;
  }
  ["open"]() {
    this.win.open();
  }
  ["close"]() {
    this.win.close();
  }
  ["setNeedle"](s) {
    this.needle.style.transform = "rotate(" + s + "deg)";
  }
  ["render"](u, S) {
    this.st = u;
    let a0 = this.items,
      a1 = a0();
    for (let a3 = 0; a3 < this.faces.length; a3++) {
      let a4 = this.faces[a3],
        a5 = u.mon[a3] || { ma: 0, own: !1 },
        a6 = a5.ma && a1 ? a1.def(a5.ma) : null;
      if (
        (a5.ma && a1 && !a6 && a1.askDefs && a1.askDefs([a5.ma]),
        a4.ma !== a5.ma || !a4.face || a4.hasDef !== !!a6)
      ) {
        if (((a4.slot.textContent = ""), (a4.face = null), a5.ma)) {
          let a7 = a5.ma;
          ((a4.face = i(a6 || void 0)),
            j(a4.face, a0, a7, () =>
              a0() && a0().def(a7) ? a0().describe(J(a7, a0().def(a7))) : null,
            ),
            a4.slot.append(a4.face));
        }
        ((a4.ma = a5.ma), (a4.hasDef = !!a6));
      }
      (a4.face &&
        (a4.face.classList.toggle("tg-gray", a5.own),
        a4.face.select(u.waiting && !S.spinning && u.o === a3)),
        a4.slot.classList.toggle("is-own", a5.own),
        (a4.slot.dataset.ma = String(a5.ma)));
    }
    let a2 = u.waiting && !S.spinning;
    (this.quayBtn.classList.toggle("hidden", a2),
      this.nhanBtn.classList.toggle("hidden", !a2),
      (this.quayBtn.disabled = S.spinning || S.sent),
      this.quayBtn.classList.toggle("is-off", S.spinning || S.sent),
      (this.nhanBtn.disabled = S.sent),
      (this.laiBtn.disabled = !a2 || S.sent),
      (this.dem.textContent = d.tinh + ":\x20" + u.tinh.n + "   " + d.ma + ":\x20" + u.maT.n),
      S.spinning || this.setNeedle(u.waiting ? u.o * 30 : 0));
  }
  ["confirm"](s) {
    l(this.win.root.parentElement || document.body, {
      text: "<font color='#ffffff'>" + d.hoi + "</font>",
      buttons: [{ label: d.dongY, run: s }, { label: d.huy }],
    });
  }
};
function wn(S) {
  let { socket: a0, bus: a1 } = S,
    a2 = null,
    a3 = null,
    a4 = { spinning: !1, sent: !1 },
    a5 = null,
    a6 = 0,
    a7 = null,
    a8 = (ad) => new I(ad, S),
    a9 = {
      get state() {
        return a2;
      },
      get flags() {
        return { ...a4 };
      },
      spin(ad) {
        !a2 ||
          a4.spinning ||
          a4.sent ||
          p(m.quay) ||
          (ad === N && p(m.lai)) ||
          ((a4.sent = !0), (a6 = Date.now()), a0.send(w.Spin, (ae) => ae.u8(ad)), aa());
      },
      claim() {
        !a2 ||
          !a2.waiting ||
          a4.spinning ||
          a4.sent ||
          p(m.quay) ||
          a7.confirm(() => {
            a2 &&
              a2.waiting &&
              !a4.spinning &&
              !a4.sent &&
              !p(m.quay) &&
              ((a4.sent = !0), (a6 = Date.now()), a0.send(w.Claim, () => {}), aa());
          });
      },
      request() {
        a0.send(w.Open, (ad) => ad.i32(-1));
      },
      closed() {
        a5 && a5();
      },
      close() {
        a7 && a7.visible && a7.close();
      },
    };
  function aa() {
    a7 && a2 && a7.render(a2, a4);
  }
  let ab = !1;
  function ac() {
    a7 || (a7 = a8(a9));
    let ad = S.game.items;
    return (
      !ab && ad && ad.onChange && ((ab = !0), ad.onChange((ae) => ae === "defs" && aa())),
      a7
    );
  }
  return (
    a0.on(C.Info, (ad) => {
      let ae = Q(ad);
      if (!ad.bad) {
        if (a4.spinning) {
          a3 = ae;
          return;
        }
        ((a2 = ae),
          a4.spinning || (a4.sent = !1),
          ac(),
          aa(),
          a7.visible || a7.open(),
          a1.emit("banquay:yp-info", ae));
      }
    }),
    a0.on(C.Spin, (ad) => {
      let ae = $(ad);
      if (ad.bad) return;
      if (((a4.sent = !1), !ae.ok || !a2 || ae.o < 0 || ae.o >= a2.mon.length)) {
        aa();
        return;
      }
      let af = ac();
      ((a4.spinning = !0),
        (a2 = { ...a2, waiting: !0, o: ae.o, ma: ae.ma }),
        aa(),
        af.visible || af.open(),
        a1.emit("banquay:yp-spin", ae),
        (a5 = Z(
          (ag) => af.setNeedle(ag),
          V + ae.o * 30,
          W,
          () => {
            ((a5 = null),
              (a4.spinning = !1),
              a3 && ((a2 = a3), (a3 = null)),
              aa(),
              a1.emit("banquay:yp-stop", { o: ae.o, ma: ae.ma }));
          },
        )));
    }),
    a0.on(C.Claim, (ad) => {
      let ae = z(ad);
      ad.bad ||
        ((a4.sent = !1),
        ae.ok && a2 && (a2 = { ...a2, waiting: !1, o: -1, ma: 0 }),
        aa(),
        a1.emit("banquay:yp-claim", ae));
    }),
    setInterval(() => {
      a4.sent && Date.now() - a6 > 3000 && ((a4.sent = !1), aa());
    }, 1000),
    a1.on("banquay:yp-view", (ad) => {
      ((a8 = ad), a7 && (a7.close(), (a7 = null)));
    }),
    a1.on("congtac:change", aa),
    a1.on("banquay:yp-mo", () => a9.request()),
    a1.on("net:state", (ad) => ad && ad.state === "closed" && a9.close()),
    a9
  );
}
export {
  F as a,
  R as b,
  nn as c,
  tn as d,
  en as e,
  an as f,
  on as g,
  sn as h,
  G as i,
  K as j,
  cn as k,
  U as l,
  ln as m,
  fn as n,
  pn as o,
  rn as p,
  hn as q,
  dn as r,
  M as s,
  N as t,
  m as u,
  d as v,
  Y as w,
  H as x,
  J as y,
  wn as z,
};
