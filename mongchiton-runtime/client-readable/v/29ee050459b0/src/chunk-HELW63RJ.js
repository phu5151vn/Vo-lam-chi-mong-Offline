import { a as i, d as j, f as l, k as o } from "./chunk-L3BNZUPX.js";
import { c as q } from "./chunk-SQGTAHHV.js";
import { i as s } from "./chunk-ENOQP7AN.js";
import { p as t, q as z } from "./chunk-CHBC6OTK.js";
var g = 34,
  m = class {
    constructor(D, E) {
      ((this.opts = E),
        (this.visible = !1),
        (this.root = i("div", "dl-window " + E.className + " hidden")));
      let F = this.root.style;
      ((F.width = E.width + "px"),
        (F.height = E.height + "px"),
        (F.marginLeft = -Math.round(E.width / 2) + "px"),
        (F.marginTop = -Math.round(E.height / 2) + "px"),
        (this.bar = l(i("div", "dl-title"), q.title)),
        this.bar.append(i("span", "dl-title-text", E.title)),
        this.bar.append(j("dl-close", "Đóng", q.close, () => this.close())),
        (this.canvas = l(i("div", "dl-canvas"), E.canvasSkin || q.canvas)),
        (this.canvas.style.top = g - 1 + "px"),
        (this.canvas.style.height = E.height - g + 1 + "px"),
        this.root.append(this.canvas, this.bar),
        D.append(this.root),
        t(this.root),
        (this.cancelShow = () => {}),
        (this.artShown = !1),
        this.root.addEventListener("pointerdown", () => this.raise()),
        this.enableDrag());
    }
    ["open"]() {
      (this.visible ||
        ((this.visible = !0),
        this.artShown ? this.root.classList.remove("hidden") : (this.cancelShow = z(this.root)),
        this.opts.onOpen && this.opts.onOpen()),
        this.raise());
    }
    ["close"]() {
      this.visible &&
        ((this.visible = !1),
        this.cancelShow(),
        (this.artShown = this.artShown || !this.root.classList.contains("hidden")),
        this.root.classList.add("hidden"),
        this.opts.onClose && this.opts.onClose());
    }
    ["raise"]() {
      s(this.root);
    }
    ["enableDrag"]() {
      let D = !1,
        E = 0,
        F = 0;
      (this.bar.addEventListener("pointerdown", (H) => {
        if (H.button !== 0 || (H.target && H.target.tagName === "BUTTON")) return;
        let I = this.root.getBoundingClientRect();
        ((D = !0),
          (E = H.clientX - I.left),
          (F = H.clientY - I.top),
          this.bar.setPointerCapture(H.pointerId));
      }),
        this.bar.addEventListener("pointermove", (H) => {
          if (!D) return;
          let I = this.root.style;
          ((I.marginLeft = "0"),
            (I.marginTop = "0"),
            (I.left = Math.max(0, H.clientX - E) + "px"),
            (I.top = Math.max(0, H.clientY - F) + "px"));
        }));
      let G = (H) => {
        D && ((D = !1), this.bar.releasePointerCapture(H.pointerId));
      };
      (this.bar.addEventListener("pointerup", G), this.bar.addEventListener("pointercancel", G));
    }
  };
function c(D) {
  let E = { id: D.i32(), count: D.i32(), name: D.str(), icon: D.i32() };
  return { ...E, bind: E.id > 0 };
}
function d(D) {
  let E = [];
  for (let F = D.u8(); F > 0 && !D.bad; F--) E.push(c(D));
  return E;
}
function w(D) {
  if (D.u8() !== 1)
    return { open: !1, month: 0, days: 0, today: 0, firstWeekday: 1, mask: 0, focus: 1, tiers: [] };
  let E = {
    open: !0,
    month: D.u8(),
    days: D.u8(),
    today: D.u8(),
    firstWeekday: D.u8(),
    mask: D.u32(),
    focus: D.u8(),
    tiers: [],
  };
  for (let F = D.u8(); F > 0 && !D.bad; F--)
    E.tiers.push({ day: D.u8(), state: D.u8(), rewards: d(D) });
  return E;
}
function M(D) {
  let E = 0;
  for (let F = 1; F <= 31; F++) D.mask & (1 << F) && E++;
  return E;
}
function y(D) {
  let E = { seconds: D.i32(), tiers: [], loginDays: 0, logins: [] };
  for (let F = D.u8(); F > 0 && !D.bad; F--) E.tiers.push({ minutes: D.u16(), rewards: d(D) });
  E.loginDays = D.u8();
  for (let G = D.u8(); G > 0 && !D.bad; G--)
    E.logins.push({ day: D.u8(), state: D.u8(), rewards: d(D) });
  return E;
}
function k(D) {
  return { has: D.u8() === 1, cd: D.i32() };
}
function L(D) {
  let E = {
    score: D.i32(),
    max: D.i32(),
    vip: D.u8() === 1,
    checked: D.u8() === 1,
    week: D.u8(),
    tasks: [],
    chests: [],
  };
  for (let F = D.u16(); F > 0 && !D.bad; F--)
    E.tasks.push({ name: D.str(), tip: D.str(), done: D.u16(), max: D.u16(), score: D.u16() });
  for (let G = D.u8(); G > 0 && !D.bad; G--)
    E.chests.push({ reward: c(D), need: D.i32(), state: D.u8() });
  return E;
}
function S(D) {
  let E = {
      exp: D.f64(),
      monsters: D.i32(),
      pve: D.i32(),
      chanKhi: D.i32(),
      boss: D.i32(),
      tasks: D.i32(),
      advice: 9,
    },
    F = D.u8();
  return (D.bad || (E.advice = F > 127 ? F - 256 : F), E);
}
function A(D) {
  let E = [];
  for (let F = D.u8(); F > 0 && !D.bad; F--) E.push({ at: D.f64(), text: D.str() });
  return E;
}
function C(D) {
  return { copper: D.i32(), locked: D.i32(), gold: D.i32(), items: d(D) };
}
function B(D) {
  let E = [];
  for (let F = D.u16(); F > 0 && !D.bad; F--) E.push(c(D));
  return E;
}
var v = class {
  constructor() {
    ((this.sign = null),
      (this.online = null),
      (this.box = null),
      (this.active = null),
      (this.benefit = null),
      (this.code = null),
      (this.pending = []),
      (this.hint = 0),
      (this.affiche = []),
      (this.openPanel = 0),
      (this.onlineAt = 0));
  }
  ["apply"](D, E, F) {
    switch (D) {
      case o.Sign:
        return ((this.sign = w(E)), "sign");
      case o.Online:
        return ((this.online = y(E)), (this.onlineAt = F), "online");
      case o.Box:
        return ((this.box = { ...k(E), at: F }), "box");
      case o.Active:
        return ((this.active = L(E)), "active");
      case o.Benefit:
        return ((this.benefit = S(E)), "benefit");
      case o.Code:
        return ((this.code = C(E)), "code");
      case o.CodeDone:
        return ((this.code = null), "codeDone");
      case o.Pending:
        return ((this.pending = B(E)), "pending");
      case o.Hint:
        return ((this.hint = E.u8()), "hint");
      case o.Affiche:
        return ((this.affiche = A(E)), E.bad ? "" : "affiche");
      case o.Open:
        return ((this.openPanel = E.u8()), E.bad ? "" : "open");
      default:
        return "";
    }
  }
  ["boxLeft"](D) {
    return !this.box || !this.box.has
      ? -1
      : Math.max(0, Math.ceil(this.box.cd - (D - this.box.at) / 1000));
  }
};
export { m as a, M as b, v as c };
