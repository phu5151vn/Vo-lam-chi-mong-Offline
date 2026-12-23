import { a as r } from "./chunk-ZO6KR5WR.js";
import { a as s } from "./chunk-DJ2JPWI3.js";
import { a as u } from "./chunk-IERPFVGK.js";
import { a as B } from "./chunk-Q5AQQHQ5.js";
import { a as I, b as J } from "./chunk-TALRHGFH.js";
import { J as Q } from "./chunk-NOBUJN2N.js";
import { f as Y } from "./chunk-QFW2SN56.js";
import { t as Z } from "./chunk-CHBC6OTK.js";
var O = [
    ["data-lpignore", "true"],
    ["data-1p-ignore", "true"],
    ["data-bwignore", "true"],
    ["data-form-type", "other"],
  ],
  _ = ".lg-portal-form, .pt-form, .lg-account";
function L() {
  try {
    return (
      typeof CSS < "u" &&
      typeof CSS.supports == "function" &&
      CSS.supports("-webkit-text-security", "disc")
    );
  } catch {
    return !1;
  }
}
function y(a0) {
  if (!a0 || !a0.setAttribute) return a0;
  a0.setAttribute("autocomplete", "off");
  for (let [a1, a2] of O) a0.setAttribute(a1, a2);
  return a0;
}
function g(a0) {
  if ((y(a0), L()))
    return (
      (a0.type = "text"),
      a0.classList.add("vl-masked"),
      a0.setAttribute("autocapitalize", "none"),
      a0.setAttribute("autocorrect", "off"),
      (a0.spellcheck = !1),
      a0
    );
  a0.type = "password";
  let a1 = document.createElement("form");
  return (
    (a1.className = "vl-masked-form"),
    a1.setAttribute("autocomplete", "off"),
    (a1.noValidate = !0),
    a1.addEventListener("submit", (a2) => a2.preventDefault()),
    a1.appendChild(a0),
    a1
  );
}
function R(a0) {
  if (!a0 || typeof MutationObserver > "u") return null;
  let a1 = (a3) => {
    if (!a3 || a3.nodeType !== 1) return;
    let a4 = a3.matches && a3.matches("input, textarea") ? [a3] : [];
    a3.querySelectorAll && a4.push(...a3.querySelectorAll("input, textarea"));
    for (let a5 of a4) {
      let a6 = (a5.type || "").toLowerCase();
      a6 === "range" ||
        a6 === "checkbox" ||
        a6 === "radio" ||
        a6 === "button" ||
        a6 === "submit" ||
        a6 === "file" ||
        (a5.closest && a5.closest(_)) ||
        ((a5.getAttribute("autocomplete") !== "off" || !a5.hasAttribute("data-lpignore")) && y(a5));
    }
  };
  a1(a0);
  let a2 = new MutationObserver((a3) => {
    for (let a4 of a3) for (let a5 of a4.addedNodes) a1(a5);
  });
  return (a2.observe(a0, { childList: !0, subtree: !0 }), a2);
}
var D = Object.freeze({
    Set: 2240,
    Change: 2241,
    Open: 2242,
    Lock: 2243,
    Forget: 2244,
    Rename: 2245,
  }),
  T = Object.freeze({ State: 2260, Forget: 2261, EntityName: 2262 });
for (let [e, t] of Object.entries(D)) Q[t] = "C.BagPass" + e;
for (let [e, t] of Object.entries(T)) Q[t] = "S.BagPass" + e;
var K = 0,
  j = 1,
  z = 2,
  X = 1,
  q = 2,
  U = 3,
  V = 4,
  N = 4,
  E = 10,
  H = 1007;
function W(a0) {
  let a1 = { has: a0.u8() === 1, unlocked: a0.u8() === 1, done: a0.u8() };
  return a0.bad ? null : a1;
}
function M(a0, a1) {
  return String(a0).replace(/\$(\d)/g, (a2, a3) =>
    a1[Number(a3)] !== void 0 ? String(a1[Number(a3)]) : a2,
  );
}
function w(a0) {
  let a1 = Math.max(0, Math.floor(a0));
  return M(u["TaskTracker#天时分秒"], [
    Math.floor(a1 / 86400),
    Math.floor((a1 % 86400) / 3600),
    Math.floor((a1 % 3600) / 60),
    a1 % 60,
  ]);
}
function b(a0, a1, a2) {
  let a3 = a2 && a2.length ? a2 : [{ label: u["确定"] }];
  return { close: Y({ root: a0, cls: "bp-alert", text: a1, buttons: a3 }).close };
}
function h(a0) {
  return String(a0.tagName).toUpperCase() === "INPUT" ? a0 : a0.firstChild;
}
function l(a0, a1) {
  let a2 = I("input", "bp-input " + a0);
  return (
    (a2.maxLength = 32),
    a2.addEventListener("keydown", (a3) => {
      (a3.stopPropagation(), a3.key === "Enter" && a1());
    }),
    g(a2)
  );
}
var d = (a0) => a0.length < N || a0.length > E;
function F(a0, a1) {
  return a0 === "" || a1 === ""
    ? u["密码不得为空！请重新输入"]
    : d(a0) || d(a1)
      ? u["密码长度不得少于4或大于10！请重新输入"]
      : a0 !== a1
        ? u["两次密码不一致，请重新输入"]
        : "";
}
function P(a0) {
  return a0 === ""
    ? u["密码不得为空！请重新输入"]
    : d(a0)
      ? u["密码长度不得少于4或大于10！请重新输入"]
      : "";
}
function G(a0, a1, a2) {
  if (a0 === "") return u["老密码不得为空！请重新输入"];
  if (a1 !== "" || a2 !== "") {
    if (d(a1) || d(a2)) return u["更改密码长度不得少于4或大于10！请重新输入"];
    if (a1 !== a2) return u["两次密码不一致，请重新输入"];
  }
  return "";
}
var v = class extends B {
    constructor(a0, a1) {
      (super(a0, {
        className: "bp-safe",
        title: u["宝箱锁"],
        skin: "panel-btn",
        onClose: () => this.reset(),
      }),
        (this.ui = a0),
        (this.ops = a1),
        (this.kind = 1),
        (this.desc = this.body.appendChild(I("div", "bp-tf bp-safe-desc"))),
        (this.label1 = this.body.appendChild(I("div", "bp-tf bp-safe-l1", u["请输入密码："]))),
        (this.label2 = this.body.appendChild(I("div", "bp-tf bp-safe-l2", u["请再次输入密码："]))),
        (this.input1 = h(this.body.appendChild(l("bp-safe-i1", () => this.submit())))),
        (this.input2 = h(this.body.appendChild(l("bp-safe-i2", () => this.submit())))),
        s(this.body, "pan", [
          J("bp-btn bp-safe-ok", u["确定"], "", () => this.submit()),
          J("bp-btn bp-safe-cancel", u["取消"], "", () => this.close()),
        ]));
    }
    ["show"](a0) {
      ((this.kind = a0),
        this.root.classList.toggle("bp-safe-one", a0 !== 1),
        (this.desc.textContent =
          a0 === 1
            ? u["请您填上正确密码设置宝箱锁。"]
            : u["为了保证您的账号安全，请先输入您的密码用以解锁您的宝箱锁。"]),
        this.reset(),
        this.open(),
        this.input1.focus());
    }
    ["reset"]() {
      ((this.input1.value = ""), (this.input2.value = ""));
    }
    ["submit"]() {
      let a0 = this.input1.value,
        a1 = this.input2.value,
        a2 = this.kind === 1 ? F(a0, a1) : P(a0);
      a2 ? b(this.ui, a2) : this.kind === 1 ? this.ops.onSet(a0, a1) : this.ops.onOpen(a0);
    }
  },
  S = class extends B {
    constructor(a0, a1) {
      (super(a0, {
        className: "bp-update",
        title: u["宝箱锁"],
        skin: "panel-btn",
        onClose: () => this.reset(),
      }),
        (this.ui = a0),
        (this.ops = a1),
        this.body.appendChild(
          I(
            "div",
            "bp-tf bp-update-desc",
            u["经常更改密码，为了保护您的账号安全，建议您一个月更改一次。"],
          ),
        ),
        this.body.appendChild(I("div", "bp-tf bp-update-l0", u["老密码："])),
        this.body.appendChild(I("div", "bp-tf bp-update-l1", u["更改密码："])),
        this.body.appendChild(I("div", "bp-tf bp-update-l2", u["确认密码："])),
        (this.input0 = h(this.body.appendChild(l("bp-update-i0", () => this.submit())))),
        (this.input1 = h(this.body.appendChild(l("bp-update-i1", () => this.submit())))),
        (this.input2 = h(this.body.appendChild(l("bp-update-i2", () => this.submit())))),
        s(this.body, "pan", [
          J("bp-btn bp-update-forget", u["破锁"], "", () => a1.onForgetAsk()),
          J("bp-btn bp-update-ok", u["确定"], "", () => this.submit()),
          J("bp-btn bp-update-cancel", u["消灭"], "", () => this.close()),
        ]));
    }
    ["show"]() {
      (this.reset(), this.open(), this.input0.focus());
    }
    ["reset"]() {
      ((this.input0.value = ""), (this.input1.value = ""), (this.input2.value = ""));
    }
    ["submit"]() {
      let a0 = this.input0.value,
        a1 = this.input1.value,
        a2 = this.input2.value,
        a3 = G(a0, a1, a2);
      if (a3) {
        b(this.ui, a3);
        return;
      }
      this.ops.onChange(a0, a1, a2);
    }
    ["forget"](a0) {
      if (a0 < 0) {
        b(this.ui, u["确定破除安全锁，会在三天之后对安全锁进行重置。"], [
          { label: u["请求破锁"], run: () => this.ops.onForgetStart() },
          { label: u["取消返回"] },
        ]);
        return;
      }
      b(this.ui, u["破锁所需剩余时间："] + w(a0), [
        { label: u["继续破锁"] },
        { label: u["取消破锁"], run: () => this.ops.onForgetCancel() },
      ]);
    }
  },
  A = class extends B {
    constructor(a0, a1) {
      (super(a0, {
        className:
          "bp-rename" +
          (a1.keepOld ? " bp-rename-keep" : "") +
          (a1.className ? "\x20" + a1.className : ""),
        title: a1.title || u["更名卡"],
        onClose: () => a1.sound && a1.sound(!1),
      }),
        (this.ui = a0),
        (this.ops = a1),
        this.body.appendChild(I("div", "bp-tf bp-rename-l0", u["当前名称："])),
        this.body.appendChild(I("div", "bp-tf bp-rename-l1", u["新名称："])),
        (this.current = this.body.appendChild(I("div", "bp-tf bp-rename-current"))),
        (this.input = this.body.appendChild(I("input", "bp-input bp-rename-input"))),
        (this.input.type = "text"),
        (this.input.autocomplete = "off"),
        this.input.addEventListener("keydown", (a3) => a3.stopPropagation()),
        this.body.appendChild(J("it-btn2 bp-rename-ok", u["确定"], "", () => this.submit())),
        this.body.appendChild(J("it-btn2 bp-rename-cancel", u["取消"], "", () => this.close())));
      let a2 = this.body.appendChild(I("div", "bp-rename-box"));
      if (
        (Z(a2, "box").then((a3) => a2.classList.toggle("has-art", a3)),
        (this.note = this.body.appendChild(
          I(
            "div",
            "bp-tf bp-rename-note",
            a1.note || u["备注：玩家换名成功后，在想换名，要过24小时后才能继续换。"],
          ),
        )),
        (this.keep = !1),
        (this.keepBox = null),
        (this.keepNote = null),
        a1.keepOld)
      ) {
        let a3 = this.body.appendChild(I("label", "bp-rename-keeprow"));
        ((this.keepBox = a3.appendChild(I("span", "bp-check"))),
          a3.appendChild(I("span", "bp-tf bp-rename-keeplbl", r.tick)),
          a3.addEventListener("click", (a4) => {
            (a4.preventDefault(), this.setKeep(!this.keep));
          }),
          (this.keepNote = this.body.appendChild(
            I("div", "bp-tf bp-rename-note bp-rename-keepnote", r.chuY),
          )));
      }
    }
    ["setKeep"](a0) {
      ((this.keep = !!a0), this.keepBox && this.keepBox.classList.toggle("is-on", this.keep));
    }
    ["show"](a0) {
      (this.visible || (this.setKeep(!1), this.open(), this.ops.sound && this.ops.sound(!0)),
        this.setName(a0));
    }
    ["setName"](a0) {
      this.current.textContent = a0;
    }
    ["submit"]() {
      let a0 = this.input.value;
      if (a0 === "") {
        Y({ root: this.ui, cls: "bp-alert", title: u["提示"], text: u["新名称不可为空！"] });
        return;
      }
      this.ops.onRename(a0, this.keep);
    }
  };
export {
  g as a,
  R as b,
  D as c,
  T as d,
  K as e,
  j as f,
  z as g,
  X as h,
  q as i,
  U as j,
  V as k,
  H as l,
  W as m,
  w as n,
  b as o,
  F as p,
  P as q,
  G as r,
  v as s,
  S as t,
  A as u,
};
