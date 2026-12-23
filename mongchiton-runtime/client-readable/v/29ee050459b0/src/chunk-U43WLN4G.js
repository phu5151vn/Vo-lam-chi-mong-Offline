import { a as h } from "./chunk-DJ2JPWI3.js";
import { a as i } from "./chunk-U2XBSUAT.js";
import { c as k } from "./chunk-NYNBJRZB.js";
import { c as l } from "./chunk-UHNAHVYH.js";
import { m as n } from "./chunk-PI46AC43.js";
import { k as o, l as p } from "./chunk-YHLXW6RY.js";
import { l as q } from "./chunk-LJXN6APE.js";
import { f as s } from "./chunk-QFW2SN56.js";
import { i as t, s as u, u as C } from "./chunk-ENOQP7AN.js";
import { j, k as E, l as F } from "./chunk-CHBC6OTK.js";
import { x as H } from "./chunk-DUIZS5LM.js";
var Zt = 24,
  Jt = 30;
function z(K) {
  return "res/data/mc/anqi/" + K + ".swf";
}
function Y(K) {
  return "res/data/mc/gongjian/gongjian" + K + ".swf";
}
function Q(K) {
  return "res/data/mc/dongxiao/" + K + ".swf";
}
function _t(K) {
  return K > 0 ? H("/res/data/ico_jpg/icon_" + K + ".jpg") : "";
}
function Et(K, U) {
  return H("/res/ui/jianhu/" + (U ? "youjian" : "wujian") + K + ".png");
}
function te(K, U) {
  let V = U.get(0);
  if (!V || V.error) return null;
  let a0 = { version: U.version },
    a1 = V.live;
  if (a1 && a1.ticks > 1) {
    let a4 = [];
    for (let a5 = 0; a5 < a1.ticks; a5++) a4.push(E(K, 0, { tick: a5, version: U.version }));
    return { urls: a4, frameMs: Math.round(1000 / Jt), x: a1.x, y: a1.y, w: a1.w, h: a1.h };
  }
  let a2 = U.images.filter((a6) => a6.kind === "bitmap" && !a6.error),
    a3 = V.frames || 1;
  return a3 > 1 && !V.partial && a2.length > 1 && a3 % a2.length === 0
    ? {
        urls: a2.map((a6) => E(K, a6.id, a0)),
        frameMs: Math.round(((1000 / Zt) * a3) / a2.length),
        x: V.x || 0,
        y: V.y || 0,
        w: V.w,
        h: V.h,
      }
    : { urls: [E(K, 0, a0)], frameMs: 0, x: V.x || 0, y: V.y || 0, w: V.w, h: V.h };
}
var B = class {
    constructor(K) {
      ((this.root = document.createElement("div")),
        (this.root.className = "wp-mc " + K),
        (this.img = document.createElement("img")),
        (this.img.alt = ""),
        (this.img.draggable = !1),
        (this.img.className = "hidden"),
        this.root.append(this.img),
        (this.file = ""),
        (this.plan = null),
        (this.index = 0),
        (this.timer = 0),
        (this.playing = !1));
    }
    ["show"](K) {
      K !== this.file &&
        ((this.file = K),
        (this.plan = null),
        (this.index = 0),
        this.img.classList.add("hidden"),
        this.sync(),
        K &&
          F(K)
            .then((U) => {
              if (this.file !== K) return;
              let V = te(K, U);
              if (V) {
                ((this.plan = V),
                  (this.img.style.left = V.x + "px"),
                  (this.img.style.top = V.y + "px"),
                  (this.img.src = V.urls[0]));
                for (let a0 of V.urls.slice(1)) new Image().src = a0;
                (this.img.classList.remove("hidden"), this.sync());
              }
            })
            .catch(() => {}));
    }
    ["play"]() {
      ((this.playing = !0), this.sync());
    }
    ["stop"]() {
      ((this.playing = !1), this.sync());
    }
    ["sync"]() {
      let K = this.playing && !!this.plan && this.plan.urls.length > 1;
      K && !this.timer
        ? (this.timer = setInterval(() => this.step(), this.plan.frameMs))
        : !K && this.timer && (clearInterval(this.timer), (this.timer = 0));
    }
    ["step"]() {
      let K = this.plan;
      K && ((this.index = (this.index + 1) % K.urls.length), (this.img.src = K.urls[this.index]));
    }
  },
  A = Object.freeze({ hiddenStone: 9105, advanced: 9298, godTendon: 9393, xiaoStone: 9141 });
function $(K) {
  let U = new Map();
  for (let V of K || []) U.set(V.id, V);
  return U;
}
var Lt = class {
  constructor(K) {
    let U = K || {};
    ((this.props = U.props || {}),
      (this.hidden = U.hidden || []),
      (this.hiddenById = $(this.hidden)),
      (this.hiddenGrades = []));
    for (let V of this.hidden) {
      let a0 = this.hiddenGrades[this.hiddenGrades.length - 1];
      (!a0 || a0.name !== V.name) && this.hiddenGrades.push(V);
    }
    ((this.bow = U.bow || []),
      (this.bowById = $(this.bow)),
      (this.arrows = $(U.arrows)),
      (this.bowSkills = (U.bowSkills || []).slice().sort((a1, a2) => a1.id - a2.id)),
      (this.bowSkillById = $(this.bowSkills)),
      (this.dongxiao = U.dongxiao || []),
      (this.xiaoById = $(this.dongxiao)),
      (this.xiaoSkillById = $(U.xiaoSkills)),
      (this.buffById = $(U.buffs)),
      (this.itemById = $(U.items)));
  }
  get ["ready"]() {
    return this.hidden.length > 0 && this.bow.length > 0 && this.dongxiao.length > 0;
  }
  ["itemName"](K) {
    let U = this.itemById.get(K) || this.arrows.get(K);
    if (U) return U.name;
    let V = this.bowSkillById.get(K);
    return V ? V.bookName : "";
  }
  ["itemIcon"](K) {
    let U = this.itemById.get(K) || this.arrows.get(K);
    if (U) return U.icon;
    let V = this.bowSkillById.get(K);
    return V ? V.bookIcon : 0;
  }
  ["hiddenNext"](K) {
    let U = this.hiddenById.get(K);
    return (U && this.hiddenGrades.find((V) => V.grade === U.grade + 1)) || null;
  }
  ["bowSkillsOf"](K) {
    let U = this.bowById.get(K);
    return U ? this.bowSkills.slice(0, U.maxSkill) : [];
  }
};
function Ht(K, U) {
  return Math.round((K * U) / 10000) + "(" + U / 100 + "% lực tấn công của nhân vật)";
}
function Mt(K) {
  let U = [],
    V = (a0, a1, a2 = "") => {
      a0 > 0 && U.push(a1 + a0 + a2);
    };
  return (
    V(K.atk, "Tăng tấn công  "),
    V(K.def, "Tăng phòng thủ  "),
    V(K.crit, "Tăng bạo kích    "),
    V(K.hp, "Tăng sinh lực  "),
    V(K.atkSpeed, "Tăng tốc độ tấn công  "),
    V(K.atkScale, "Tăng tấn công tổng thể  ", "%"),
    V(K.defScale, "Tỷ lệ bỏ qua phòng thủ  ", "%"),
    U
  );
}
function Rt(K) {
  let U = [],
    V = (a0, a1) => {
      a0 && U.push(a1 + a0);
    };
  return (
    V(K.atk, "Tăng tấn công                "),
    V(K.def, "Tăng phòng thủ             "),
    V(K.hp, "Tăng sinh lực                 "),
    V(K.mp, "Tăng nội lực                   "),
    V(K.sp, "Tăng thể lực                   "),
    U
  );
}
function bt(K) {
  let U = K % 4;
  return U !== 0 ? U : 4;
}
function a(K, U = "", V = "") {
  let a0 = document.createElement(K);
  return (U && (a0.className = U), V !== "" && (a0.textContent = V), a0);
}
function d(K, U) {
  K.classList.toggle("hidden", U);
}
function c(K, U, V, a0, a1) {
  return (
    (K.style.left = U + "px"),
    (K.style.top = V + "px"),
    a0 !== void 0 && (K.style.width = a0 + "px"),
    a1 !== void 0 && (K.style.height = a1 + "px"),
    K
  );
}
var Z = 2;
function r(K, U, V, a0, a1 = "", a2) {
  let a3 = a("div", "wp-t " + a0, a1);
  return (
    a2 !== void 0
      ? c(a3, U + Z, V + Z, a2 - 2 * Z)
      : (c(a3, U + Z, V + Z), a3.classList.add("wp-nowrap")),
    K.append(a3),
    a3
  );
}
function O(K, U) {
  let V = [];
  for (let a0 of U) {
    let a1 = Array.isArray(a0) ? a0[0] : "",
      a2 = Array.isArray(a0) ? a0[1] : a0;
    String(a2)
      .split("\x0a")
      .forEach((a3, a4) => {
        (a4 > 0 && V.push(document.createElement("br")), a3 !== "" && V.push(a("span", a1, a3)));
      });
  }
  K.replaceChildren(...V);
}
function I(K, U, V) {
  let a0 = a("button", K, U);
  return (
    (a0.type = "button"),
    a0.addEventListener("click", () => {
      (q(a0), a0.disabled || V());
    }),
    a0
  );
}
function W(K, U, V, a0, a1) {
  let a2 = c(I("wp-btn wp-btn-s", a0, a1), U, V);
  return (K.append(a2), a2);
}
function v(K, U, V, a0, a1) {
  let a2 = c(I("wp-btn wp-btn2", a0, a1), U, V);
  return (K.append(a2), a2);
}
function P(K, U, V, a0, a1, a2) {
  let a3 = c(I("wp-page-btn " + (a0 ? "wp-next" : "wp-prev"), a1, a2), U, V);
  return (K.append(a3), a3);
}
function M(K, U, V, a0, a1, a2, a3) {
  let a4 = {
      on: !1,
      box: null,
      label: null,
      set(a6) {
        ((a4.on = !!a6), a4.box.classList.toggle("is-on", a4.on));
      },
      setEnabled(a6) {
        a4.box.disabled = !a6;
      },
    },
    a5 = () => {
      (a4.set(!a4.on), a3(a4.on));
    };
  return (
    (a4.box = c(I("wp-check", a2, a5), U, V)),
    (a4.label = r(K, a0, a1, "wp-c-green wp-click", a2)),
    a4.label.addEventListener("click", () => {
      a4.box.disabled || a5();
    }),
    K.append(a4.box),
    a4
  );
}
function L(K, U, V, a0, a1, a2 = {}) {
  let a3 = c(a("div", "wp-bar"), U, V, a0, a1),
    a4 = a("div", "wp-bar-fill wp-fill-" + (a2.color || "red")),
    a5 = a("span", "wp-bar-num", "0/0");
  return (
    (a5.style.lineHeight = a1 + "px"),
    d(a5, a2.number === !1),
    a3.append(a4, a5),
    K.append(a3),
    {
      root: a3,
      set(a6, a7) {
        let a8 = a7 > 0 ? Math.max(0, Math.min(1, a6 / a7)) : 1;
        ((a4.style.width = (a8 * 100).toFixed(2) + "%"),
          (a5.textContent = a2.percent
            ? (a7 > 0 ? Math.floor((a6 / a7) * 100) : 0) + "%"
            : a6 + "/" + a7));
      },
      setColor(a6) {
        a4.className = "wp-bar-fill wp-fill-" + a6;
      },
      showNumber(a6) {
        d(a5, !a6);
      },
    }
  );
}
function N(K, U = {}) {
  let V = a("div", "wp-item"),
    a0 = document.createElement("img");
  if (
    ((a0.alt = ""),
    (a0.draggable = !1),
    K > 0 && (a0.src = _t(K)),
    V.append(a0),
    U.count !== void 0 && V.append(a("span", "wp-item-count", String(U.count))),
    V.classList.toggle("is-gray", !!U.gray),
    U.itemId > 0)
  ) {
    let a1 = U.itemId;
    n(V, () => ({ id: a1, count: U.count > 0 ? U.count : 1, inst: U.inst || void 0 }));
  }
  return V;
}
var Pt = class {
    constructor(K) {
      ((this.root = a("div", "wp-tip hidden")), (this.owner = null), K.append(this.root));
    }
    ["attach"](K, U) {
      (K.addEventListener("pointerenter", (V) => {
        let a0 = U();
        if (!a0) return;
        (O(this.root, a0), (this.owner = K), d(this.root, !1), i(this.root, () => this.hide()));
        let a1 = this.root.offsetWidth,
          a2 = this.root.offsetHeight,
          a3 = V.clientX + 15,
          a4 = V.clientY + 25;
        (a1 > 0 && a3 + a1 > window.innerWidth && (a3 = Math.max(0, V.clientX - a1)),
          a2 > 0 && a4 + a2 > window.innerHeight && (a4 = Math.max(0, V.clientY - a2)),
          c(this.root, a3, a4),
          C(this.root, K.getBoundingClientRect()));
      }),
        K.addEventListener("pointerleave", () => this.hide(K)));
    }
    ["hide"](K) {
      (!K || this.owner === K) && ((this.owner = null), d(this.root, !0));
    }
    ["hideIfDetached"]() {
      this.owner && this.owner.isConnected === !1 && this.hide();
    }
  },
  S = class {
    constructor(K, U, V, a0, a1, a2 = !1) {
      ((this.open = !1),
        (this.onClose = null),
        (this.win = a("div", "wp-win " + U + " hidden")),
        (this.win.style.width = a0 + "px"),
        (this.win.style.height = a1 + "px"),
        (this.head = a("div", "wp-head wp-skin")),
        this.head.append(a("span", "wp-head-text", V)),
        this.head.append(I("wp-close", "Đóng", () => this.setOpen(!1))),
        (this.body = a("div", "wp-body wp-skin" + (a2 ? " wp-body-btn" : ""))),
        this.win.append(this.head, this.body),
        this.enableDrag(),
        K.append(this.win));
    }
    ["enableDrag"]() {
      let K = null,
        U = this.head;
      (U.addEventListener("pointerdown", (a0) => {
        a0.button !== 0 ||
          (a0.target && a0.target.tagName === "BUTTON") ||
          ((K = { x: a0.clientX - this.win.offsetLeft, y: a0.clientY - this.win.offsetTop }),
          U.setPointerCapture(a0.pointerId));
      }),
        U.addEventListener("pointermove", (a0) => {
          K && c(this.win, Math.max(0, a0.clientX - K.x), Math.max(0, a0.clientY - K.y));
        }));
      let V = () => {
        K = null;
      };
      (U.addEventListener("pointerup", V), U.addEventListener("pointercancel", V));
    }
    ["setOpen"](K) {
      if (this.open === K) {
        K && t(this.win);
        return;
      }
      ((this.open = K), d(this.win, !K), K && t(this.win), !K && this.onClose && this.onClose());
    }
  },
  Ut = class {
    constructor(K) {
      ((this.root = K), (this.box = null));
    }
    get ["visible"]() {
      return this.box !== null && this.box.isOpen;
    }
    get ["message"]() {
      return this.visible ? this.box.node.querySelector(".wp-alert-text") : null;
    }
    get ["okButton"]() {
      return this.visible ? this.box.node.querySelectorAll(".wp-alert-btn")[0] : null;
    }
    get ["cancelButton"]() {
      return this.visible ? this.box.node.querySelectorAll(".wp-alert-btn")[1] : null;
    }
    ["ask"](K, U, V = {}) {
      this.answer(!1);
      let a0 = a("div", "wp-alert-rich");
      (O(a0, K),
        (this.box = s({
          root: this.root,
          cls: "wp-alert",
          title: V.title || "",
          text: a0,
          buttons: [{ label: V.okLabel || "Đồng ý", run: U }, { label: V.cancelLabel || "Hủy" }],
        })));
    }
    ["answer"](K) {
      let U = this.box;
      ((this.box = null), U && U.answer(K ? 0 : 1));
    }
  },
  ee = 780,
  ne = 781,
  ie = 782,
  se = 783,
  tn = 1,
  en = 2,
  nn = 3,
  $t = 4,
  Wt = 5,
  sn = 6,
  on = 7,
  hn = 100,
  oe = 784,
  he = 785,
  ae = 786,
  re = 787,
  an = 1,
  qt = 2,
  rn = 3,
  cn = 4,
  pn = 5,
  ln = 6,
  un = 7,
  dn = 100,
  it = 0,
  vt = 2,
  ce = 788,
  pe = 789,
  le = 790,
  ue = 791,
  gn = 1,
  mn = 2,
  fn = 3,
  wn = 4,
  xn = 5,
  bn = 6,
  st = 0,
  Ft = 1,
  Gt = 2,
  kt = 1,
  X = 2,
  ot = 2,
  de = 794,
  ge = 795,
  me = 3120,
  fe = 3121,
  vn = 1,
  kn = 2,
  Tn = 3,
  yn = 4,
  On = 5,
  Nn = 6,
  Bn = 7,
  we = 792,
  xe = 793,
  In = {
    [ee]: "C.HiddenWeapon",
    [ne]: "S.HiddenWeaponInfo",
    [ie]: "S.HiddenWeaponResult",
    [se]: "S.HiddenWeaponView",
    [oe]: "C.Bow",
    [he]: "S.BowInfo",
    [ae]: "S.BowResult",
    [re]: "S.BowView",
    [ce]: "C.DongXiao",
    [pe]: "S.DongXiaoInfo",
    [le]: "S.DongXiaoResult",
    [ue]: "S.DongXiaoView",
    [de]: "S.WeaponBag",
    [ge]: "S.WeaponFeatures",
    [me]: "C.NguHanh",
    [fe]: "S.NguHanhInfo",
    [we]: "S.HiddenWeaponFire",
    [xe]: "S.BowFire",
  };
function Cn(K) {
  return {
    have: K.u8() === 1,
    id: K.i32(),
    progress: K.i32(),
    level: K.i32(),
    levelMax: K.i32(),
    luck: K.i32(),
    use: K.u8() === 1,
    attr: K.u8() === 1,
    unsealed: K.u8() === 1,
    nowKf: K.u8() === 1,
    skill: K.i32(),
    needUpgrade: K.u8() === 1,
  };
}
function An(K) {
  return { op: K.u8(), status: K.u8(), next: K.u8(), value: K.i32() };
}
function Sn(K) {
  return {
    roleId: K.u32(),
    name: K.str(),
    id: K.i32(),
    progress: K.i32(),
    level: K.i32(),
    levelMax: K.i32(),
    use: K.u8() === 1,
    attr: K.u8() === 1,
    unsealed: K.u8() === 1,
    atk: K.i32(),
  };
}
function Dt(K) {
  let U = [];
  for (let V = K.u8(); V > 0 && !K.bad; V--) U.push(K.i32());
  return U;
}
function Xt(K) {
  return [
    { item: K.i32(), count: K.i32() },
    { item: K.i32(), count: K.i32() },
  ];
}
function _n(K) {
  let U = {
    id: K.i32(),
    use: K.u8() === 1,
    visible: K.u8() === 1,
    lucky: K.i32(),
    books: [],
    slots: [],
  };
  return ((U.books = Dt(K)), (U.slots = Xt(K)), U);
}
function En(K) {
  return { op: K.u8(), status: K.u8(), value: K.i32() };
}
function Ln(K) {
  let U = { roleId: K.u32(), name: K.str(), id: K.i32(), use: K.u8() === 1, books: [], slots: [] };
  return ((U.books = Dt(K)), (U.slots = Xt(K)), U);
}
function Hn(K) {
  return {
    id: K.u8(),
    progress: K.i32(),
    luck: K.i32(),
    use: K.u8() === 1,
    visible: K.u8() === 1,
    state: K.u8(),
    next: K.u8(),
  };
}
function Mn(K) {
  return { roleId: K.u32(), name: K.str(), id: K.u8(), progress: K.i32(), use: K.u8() === 1 };
}
function Rn(K) {
  let U = { level: K.i32(), owner: K.u32(), targets: [] };
  for (let V = K.u8(); V > 0 && !K.bad; V--) U.targets.push(K.u32());
  return U;
}
function Pn(K) {
  let U = { kind: K.u8(), skill: K.i32(), owner: K.u32(), x: 0, y: 0, target: 0 };
  return (U.kind === 3 ? (U.target = K.u32()) : ((U.x = K.i16()), (U.y = K.i16())), U);
}
function Un(K) {
  return { anqi: K.u8() === 1, bow: K.u8() === 1, xiao: K.u8() === 1, nguhanh: K.u8() === 1 };
}
function $n(K) {
  let U = {
    open: K.u8() === 1,
    sel: K.u8(),
    cd: K.u32(),
    show: K.u8() === 1,
    lamps: K.u8() === 1,
    intro: K.str(),
    rows: [],
    at: Date.now(),
  };
  for (let V = K.u8(); V > 0 && !K.bad; V--)
    U.rows.push({
      id: K.u8(),
      name: K.str(),
      acted: K.u8() === 1,
      ring: K.i32(),
      ringIcon: K.i32(),
      have: K.i32(),
      khac: K.str(),
      desc: K.str(),
      atk: K.i32(),
      def: K.i32(),
      hp: K.i32(),
      wugong: K.i32(),
      lamp: K.i32(),
      lampIcon: K.i32(),
      lampInst: K.u8() === 1 ? k(K) : null,
      star: K.u8(),
      next: K.i32(),
      nextIcon: K.i32(),
      upItem: K.i32(),
      upIcon: K.i32(),
      upNeed: K.i32(),
      upHave: K.i32(),
      upRate: K.u8(),
    });
  return U;
}
function Wn(K) {
  let U = new Map();
  for (let V = K.u8(); V > 0 && !K.bad; V--) {
    let a0 = K.i32();
    U.set(a0, K.i32());
  }
  return U;
}
var be = 500,
  ve = Object.freeze({
    trainTitle: "Tăng tốc tu luyện",
    trainLabels: "Tên: \nCấp: \nĐộ luyện: ",
    trainHint: "Tăng 50 điểm độ luyện, tiêu hao 1 Đá Ám Khí",
    train: "Tăng tốc",
    useAll: "Dùng tất cả",
    cancel: "Hủy",
    useAllAsk: "Bạn muốn dùng hết Đá Tăng Tốc trong túi không?",
    notice: "Chú ý",
    gradeUnit: "Cấp",
    upTitle: "Nâng cấp",
    name: "Tên:",
    grade: "Cấp:",
    level: "Cấp: ",
    full: "Đã nâng cấp",
    failHint:
      "Nếu nâng cấp thất bại sẽ tăng điểm may mắn, giúp tăng\ntỷ lệ thành công cho lần nâng cấp sau.",
    costTitle: "Lần này tiêu hao:",
    costLabels: "Đồng: \nC.Khí: \nV.Phẩm: ",
    rateTitle: "Tỷ lệ thành công lần này: ",
    luckTitle: "Điểm may mắn: ",
    after: "Sau khi nâng cấp nhận được:",
    start: "Nâng cấp",
    auto: "Tự động",
    stop: "Dừng",
    autoOk: "Mở tự nâng cấp",
    autoOn: "Đã bắt đầu tự động",
    autoOff: "Đã đừng tự động",
    autoOffRight: "Đã ngừng tự động thăng cấp!",
    upOk: "Thăng cấp Ám Khí thành công",
    autoAsk: "Bạn muốn tự động dùng Bia Ám Khí trong túi để thăng cấp Ám Khí?",
    autoRules:
      "\nHệ thống sẽ dừng quá trình tự động thăng cấp trong những trường hợp sau: \n1. Đạo cụ thăng cấp còn trong Túi đã dùng hết\n2. Đồng dùng để thăng cấp t",
    luckKept: "Điểm may mắn tích lũy lần này: $0 điểm",
  }),
  m = ve;
function Kt(K) {
  let U = K.store.hidden;
  return (U && U.have && K.data.hiddenById.get(U.id)) || null;
}
var ht = class {
    constructor(K) {
      ((this.env = K), (this.panel = new S(K.ui, "wp-anqi-train", m.trainTitle, 320, 170, !0)));
      let U = this.panel.body;
      (U.append(c(a("div", "wp-art wp-anqi-tisu-bg"), 10, 2)),
        r(U, 90, 11, "wp-c-blue20 wp-lead-6", m.trainLabels),
        (this.values = r(U, 152, 8, "wp-lead-7")),
        (this.itemHost = c(a("div", "wp-item-host"), 32, 32)),
        U.append(this.itemHost),
        r(U, 82, 76, "wp-c-green", m.trainHint),
        (v(U, 32, 105, m.train, () => {
          (K.store.hiddenTrain(1), this.panel.setOpen(!1));
        }).dataset.ct = "anqi.nangcap"),
        (v(U, 140, 105, m.useAll, () => {
          K.confirm.ask(
            [m.useAllAsk],
            () => {
              (K.store.hiddenTrain(2), this.panel.setOpen(!1));
            },
            { title: m.notice },
          );
        }).dataset.ct = "anqi.nangcap"),
        v(U, 245, 105, m.cancel, () => this.panel.setOpen(!1)));
    }
    ["show"]() {
      (this.panel.setOpen(!0), this.render());
    }
    ["render"]() {
      if (!this.panel.open) return;
      let K = Kt(this.env);
      if (!K) {
        this.panel.setOpen(!1);
        return;
      }
      let { store: U, data: V } = this.env,
        a0 = U.hidden;
      O(this.values, [K.name, "\x0a", K.grade + m.gradeUnit, "\x0a", a0.level + "/" + a0.levelMax]);
      let a1 = U.count(A.hiddenStone);
      this.itemHost.replaceChildren(
        N(V.itemIcon(A.hiddenStone), { count: a1, gray: a1 <= 0, itemId: A.hiddenStone }),
      );
    }
  },
  at = class {
    constructor(K) {
      ((this.env = K),
        (this.auto = !1),
        (this.timer = 0),
        (this.panel = new S(K.ui, "wp-anqi-up", m.upTitle, 450, 365, !0)),
        (this.panel.onClose = () => this.closed()));
      let U = this.panel.body;
      (U.append(c(a("div", "wp-art wp-anqi-tupo-bg"), 10, 2)),
        (this.mcNow = new B("")),
        (this.mcNext = new B("")),
        U.append(c(this.mcNow.root, 17, 13), c(this.mcNext.root, 17, 156)),
        U.append(
          c(a("div", "wp-art wp-anqi-kuang"), 14, 7),
          c(a("div", "wp-art wp-anqi-kuang"), 14, 150),
        ),
        U.append(c(a("div", "wp-art wp-anqi-arrow"), 65, 127)),
        r(U, 153, 15, "wp-c-blue20", m.name),
        (this.name = r(U, 206, 13, "wp-center", "", 90)),
        r(U, 331, 15, "wp-c-blue20", m.grade),
        (this.grade = r(U, 362, 13, "wp-center", "", 65)),
        r(U, 153, 37, "wp-c-blue20", m.level),
        (this.levelBar = L(U, 230, 40, 95, 12, { number: !1 })),
        r(U, 227, 37, "wp-center", m.full, 95),
        r(U, 153, 65, "wp-c-orange", m.failHint, 290),
        r(U, 153, 150, "wp-c-orange", m.costTitle),
        r(U, 153, 167, "wp-lead-4", m.costLabels),
        (this.costs = r(U, 195, 167, "wp-lead-4")),
        r(U, 305, 150, "wp-c-orange", m.rateTitle),
        (this.rateBar = L(U, 311, 174, 113, 5, { percent: !0 })),
        r(U, 305, 198, "wp-c-orange", m.luckTitle),
        (this.luckBar = L(U, 311, 222, 113, 5)),
        r(U, 153, 242, "wp-c-green", m.after),
        r(U, 153, 264, "wp-c-green", m.name),
        (this.nextName = r(U, 207, 262, "wp-center", "", 90)),
        r(U, 331, 264, "wp-c-green", m.grade),
        (this.nextGrade = r(U, 350, 262, "wp-center", "", 61)),
        (this.startBtn = v(U, 130, 298, m.start, () => {
          (this.stopAuto(), K.store.hiddenUpgrade());
        })),
        (this.autoBtn = v(U, 225, 298, m.auto, () => this.toggleAuto())),
        h(U, "pan", [this.startBtn, this.autoBtn]),
        (this.startBtn.dataset.ct = this.autoBtn.dataset.ct = "anqi.nangcap"));
    }
    ["show"]() {
      (this.panel.setOpen(!0), this.mcNow.play(), this.mcNext.play(), this.render());
    }
    ["closed"]() {
      (this.stopAuto(), this.mcNow.stop(), this.mcNext.stop());
      let K = this.env.store.hidden;
      K && K.needUpgrade && K.luck > 0 && this.env.notice(m.luckKept.replace("$0", String(K.luck)));
    }
    ["render"]() {
      if (!this.panel.open) return;
      let { store: K, data: U } = this.env,
        V = K.hidden,
        a0 = Kt(this.env),
        a1 = a0 ? U.hiddenNext(a0.id) : null;
      if (!a0 || !a1 || !V.needUpgrade) {
        this.panel.setOpen(!1);
        return;
      }
      ((this.name.textContent = a0.name),
        (this.grade.textContent = String(a0.grade)),
        this.levelBar.set(V.progress, a0.mastery));
      let a2 = K.count(a0.upGoodsId) + K.count(A.advanced),
        a3 = (a5) => (a5 ? "wp-c-green" : "wp-c-red");
      (O(this.costs, [
        [a3(K.attr.copper >= a0.upCopper), String(a0.upCopper)],
        "\x0a",
        [a3(K.zhenqi < 0 || K.zhenqi >= a0.upZhenqi), String(a0.upZhenqi)],
        "\x0a",
        [a3(a2 >= a0.upGoodsCount), U.itemName(a0.upGoodsId) + "×" + a0.upGoodsCount],
      ]),
        this.rateBar.set(a0.upRate, 10000));
      let a4 = a0.upMaxCnt * 5;
      (this.luckBar.set(Math.min(V.luck, a4), a4),
        (this.nextName.textContent = a1.name),
        (this.nextGrade.textContent = String(a1.grade)),
        this.mcNow.show(z(a0.grade)),
        this.mcNext.show(z(a1.grade)));
    }
    ["toggleAuto"]() {
      if (this.auto) {
        this.stopAuto();
        return;
      }
      this.env.confirm.ask(
        [
          ["wp-c-red", m.autoAsk],
          ["wp-c-blue", m.autoRules],
        ],
        () => {
          this.panel.open &&
            ((this.auto = !0),
            (this.autoBtn.textContent = m.stop),
            this.env.notice(m.autoOn),
            this.env.store.hiddenUpgrade());
        },
        { okLabel: m.autoOk },
      );
    }
    ["stopAuto"](K = !1) {
      (clearTimeout(this.timer),
        (this.timer = 0),
        this.auto &&
          ((this.auto = !1),
          (this.autoBtn.textContent = m.auto),
          K || (this.env.notice(m.autoOff, 22), this.env.notice(m.autoOffRight, 5))));
    }
    ["onResult"](K) {
      if (K.op === $t) {
        if (K.status === 1) {
          (this.env.notice(m.upOk), this.stopAuto(!0));
          return;
        }
        this.auto &&
          (K.next === ot && this.panel.open
            ? (clearTimeout(this.timer),
              (this.timer = setTimeout(() => {
                ((this.timer = 0), this.auto && this.panel.open && this.env.store.hiddenUpgrade());
              }, be)))
            : this.stopAuto());
      }
    }
  },
  ke = Object.freeze({
    intro0: "Ám khí sẽ tự động thi triển.",
    intro1: " Mỗi lần phát ra ám khí, độ luyện sẽ tăng 1 điểm.",
    intro2: " Khi độ luyện đầy cần phải nâng lên cảnh giới cao hơn.",
    topLabels: "Ám khí hiện tại: \nTiến độ luyện:\nCấp luyện:\nTỷ lệ phát ra:",
    none: "Chưa có ám khí",
    levelUnit: " (cấp)",
    use: "Sử dụng ám khí",
    prev: "Trước",
    next: "Sau",
    bottomLabels:
      "Tên:\nTiến độ: \nCấp luyện:\nCách nhận:\nSức tấn công:\nCự ly:\nTỷ lệ phát ra:\nĐặc thù:",
    grade: "Cấp:",
    gradeUnit: "cấp",
    targets: "Số mục tiêu:",
    tile: "ô",
    quest: "Nhiệm vụ tại NPC [Trưởng Lão].",
    train: "Tăng tốc",
    upgrade: "Nâng cấp",
    untrained: "Chưa luyện",
    full: "Đã nâng cấp",
    done: "Đạt",
    attrOk: "Ám khí đã kích hoạt thành công thuộc tính tấn công ẩn +1000",
    grant: "Thử nghiệm",
  }),
  b = ke,
  rt = class {
    constructor(K) {
      ((this.env = K),
        (this.active = !1),
        (this.shown = -1),
        (this.lastGrade = 0),
        (this.root = a("div", "wp-page wp-anqi hidden")));
      let U = this.root;
      ((this.mc = new B("")),
        U.append(c(this.mc.root, 16, 186), c(a("div", "wp-art wp-anqi-kuang"), 13, 180)),
        O(r(U, 11, 10, "wp-c-blue20 wp-lead-4", "", 180), [
          b.intro0,
          ["wp-c-green", b.intro1],
          ["wp-c-red", b.intro2],
        ]),
        r(U, 197, 12, "wp-c-orange wp-lead-8", b.topLabels),
        (this.topValues = r(U, 307, 11, "wp-center wp-lead-8", "", 88)),
        (this.topProgress = r(U, 307, 36, "wp-center", "", 88)),
        (this.useCheck = M(U, 205, 106, 230, 108, b.use, (V) => K.store.hiddenUse(V))),
        (this.useCheck.box.dataset.ct = this.useCheck.label.dataset.ct = "anqi.dung"),
        (this.prev = P(U, 204, 135, !1, b.prev, () => this.turn(-1))),
        (this.pageText = c(a("div", "wp-page-num"), 225, 135, 34, 16)),
        U.append(this.pageText),
        (this.next = P(U, 262, 135, !0, b.next, () => this.turn(1))),
        (this.grantBtn = W(U, 330, 133, b.grant, () => K.store.hiddenGrant())),
        d(this.grantBtn, !0),
        r(U, 145, 172, "wp-c-blue wp-lead-6h", b.bottomLabels),
        (this.info = r(U, 213, 170, "wp-lead-7h")),
        (this.info2 = r(U, 213, 260, "wp-lead-5")),
        (this.progress = r(U, 213, 193, "")),
        r(U, 316, 172, "wp-c-blue", b.grade),
        (this.gradeText = r(U, 342, 170, "")),
        (this.targetLabel = r(U, 260, 292, "wp-c-blue", b.targets)),
        (this.targetText = r(U, 342, 292, "")),
        (this.special = r(U, 213, 320, "")),
        (this.slots = c(a("div", "wp-slots"), 214, 322)),
        U.append(this.slots),
        (this.bar = L(U, 223, 221, 93, 12)),
        (this.barText = r(U, 223, 218, "wp-center", "", 93)),
        (this.trainBtn = W(U, 341, 194, b.train, () => this.train.show())),
        (this.trainBtn.dataset.ct = "anqi.nangcap"),
        (this.upBtn = W(U, 341, 218, b.upgrade, () => this.upgrade.show())),
        (this.upBtn.dataset.ct = "anqi.nangcap"),
        (this.train = new ht(K)),
        (this.upgrade = new at(K)));
    }
    ["setActive"](K) {
      this.active !== K &&
        ((this.active = K),
        d(this.root, !K),
        K
          ? ((this.shown = -1), this.mc.play(), this.env.store.requestHidden(), this.render())
          : (this.mc.stop(), this.train.panel.setOpen(!1), this.upgrade.panel.setOpen(!1)));
    }
    ["turn"](K) {
      let U = this.env.data.hiddenGrades.length;
      ((this.shown = Math.max(0, Math.min(U - 1, this.shown + K))), this.render());
    }
    ["onStore"](K, U) {
      if ((K === "reset" && ((this.lastGrade = 0), (this.shown = -1)), K === "hiddenResult")) {
        (U.op === Wt && U.status === 1 && this.env.notice(b.attrOk), this.upgrade.onResult(U));
        return;
      }
      if (K === "hidden") {
        let V = U.have ? this.env.data.hiddenById.get(U.id) : null;
        V && this.lastGrade !== V.grade && ((this.lastGrade = V.grade), (this.shown = -1));
      }
      ((K === "hidden" || K === "bag" || K === "attr" || K === "reset") && this.render(),
        K === "reset" && ((this.lastGrade = 0), (this.shown = -1)));
    }
    ["render"]() {
      let { store: K, data: U } = this.env;
      if (!this.active || !U.ready) return;
      let V = K.hidden,
        a0 = !!(V && V.have),
        a1 = (a0 && U.hiddenById.get(V.id)) || null,
        a2 = U.hiddenGrades;
      ((this.shown < 0 || this.shown >= a2.length) && (this.shown = a1 ? a1.grade - 1 : 0),
        a1
          ? (O(this.topValues, [
              ["wp-c-green", a1.name],
              "\x0a\x0a",
              Math.min(V.level, V.levelMax) + "/" + V.levelMax + b.levelUnit,
              "\x0a",
              a1.tribLv / 100 + "%",
            ]),
            (this.topProgress.textContent = V.progress + "/" + a1.mastery))
          : (O(this.topValues, [b.none]), (this.topProgress.textContent = "")));
      let a3 = !!this.env.readOnly;
      (this.useCheck.set(a0 && V.use),
        this.useCheck.setEnabled(a0 && !a3),
        d(this.grantBtn, a0 || !this.env.gm || a3));
      let a4 = a2[this.shown],
        a5;
      if (
        (a1 && a4.grade === a1.grade
          ? ((a4 = a1), (a5 = [V.progress, a1.mastery, V.level, V.levelMax, !0]))
          : a1 && a1.grade > a4.grade
            ? (a5 = [a4.mastery, a4.mastery, 2, 1, !0])
            : (a5 = [0, a4.mastery, 0, 0, !1]),
        (this.pageText.textContent = this.shown + 1 + "/" + a2.length),
        (this.prev.disabled = !a0 || a3 || this.shown === 0),
        (this.next.disabled = !a0 || a3 || this.shown === a2.length - 1),
        this.mc.show(z(this.shown + 1)),
        a0)
      )
        (O(this.info, [a4.name, "\n\n\n", ["wp-c-green", a4.method]]),
          O(this.info2, [
            Ht(K.attr.atk, a4.coef),
            "\x0a",
            a4.attackDis + b.tile,
            "\x0a",
            a4.tribLv / 100 + "%",
          ]),
          (this.progress.textContent = a5[0] + "/" + a5[1]),
          (this.gradeText.textContent = a4.grade + b.gradeUnit),
          (this.targetText.textContent = String(a4.attackTargets)),
          (this.special.textContent = a4.spcialDesc || ""));
      else {
        O(this.info, ["\n\n\n", ["wp-c-green", b.quest]]);
        for (let a6 of [this.info2, this.progress, this.gradeText, this.targetText, this.special])
          a6.textContent = "";
      }
      (this.renderSlots(a0 ? a4.buffs : []),
        this.renderLevel(a0, a5),
        this.train.render(),
        this.upgrade.render(),
        this.env.tip.hideIfDetached());
    }
    ["renderLevel"](K, U) {
      let [V, a0, a1, a2, a3] = U;
      (d(this.bar.root, !K),
        (this.trainBtn.textContent = b.train),
        (this.upBtn.textContent = b.upgrade),
        (this.trainBtn.disabled = !(V < a0)),
        (this.upBtn.disabled = !0),
        (this.barText.textContent = ""),
        this.bar.setColor("red"),
        this.bar.showNumber(!0),
        a1 < a2
          ? this.bar.set(a1, a2)
          : a1 === a2
            ? (this.bar.set(a1, a2),
              V === a0 &&
                (this.bar.showNumber(!1),
                (this.barText.textContent = b.full),
                (this.upBtn.disabled = a1 >= this.env.data.hidden.length)))
            : (this.bar.setColor("green"),
              this.bar.showNumber(!1),
              this.bar.set(a2, a2),
              (this.barText.textContent = b.done)),
        (!K || !a3) &&
          ((this.trainBtn.disabled = !0),
          (this.upBtn.disabled = !0),
          (this.trainBtn.textContent = b.untrained),
          (this.upBtn.textContent = b.untrained)),
        d(this.trainBtn, !!this.env.readOnly),
        d(this.upBtn, !!this.env.readOnly));
    }
    ["renderSlots"](K) {
      let U = [];
      (K.forEach((V, a0) => {
        let a1 = this.env.data.buffById.get(V),
          a2 = c(a("div", "wp-slot"), 40 * a0, 0),
          a3 = N(a1 ? a1.icon : 0);
        a2.append(a3);
        let a4 = this.env.skills ? this.env.skills() : null;
        (a4 && a4.bindTip
          ? a4.bindTip(a2, () => ({ skill: { id: V, isLearn: 1, isAnqiSkill: 1 } }))
          : a1 && this.env.tip.attach(a2, () => [["wp-c-orange", a1.name], "\x0a", a1.des]),
          U.push(a2));
      }),
        this.slots.replaceChildren(...U));
    }
  },
  Te = 500,
  ye = 7,
  Oe = Object.freeze({
    title: "Thăng cấp cung tiễn",
    current: "Cung hiện tại: ",
    next: "Thăng cấp thành: ",
    material: "Nâng cấp nguyên liệu",
    labels: "Điểm may mắn: \nTích lũy may mắn:\nĐồng: \nNguyên liệu: ",
    rateLabel: "\nTỷ lệ thành công: ",
    sure: "May mắn đạt 2500 sẽ thành công",
    noAdvanced: "Không được dùng N.liệu cao cấp khi tăng cấp",
    start: "Thăng cấp",
    auto: "Tự thăng cấp",
    stop: "Dừng",
    god: "Cần LTC Thần Kỳ",
    note0:
      "Mỗi lần thăng cấp có tỷ lệ tăng điểm may mắn\nMay mắn càng cao tỷ lệ thành công thăng cấp lần sau sẽ cao\n",
    note1: "Điểm chúc phúc được giữ qua ngày",
    autoAsk: "Muốn tự động dùng Long Thú Cân trong túi ghép thành cung cao cấp không?",
    autoRules:
      "\nHệ thống sẽ tự động dừng khi: \n1. Đạo cụ thăng cấp trong túi đã dùng hết\n2. Số đồng trong túi không đủ\n3. Cấp cung ghép thành công cao hơn",
    autoOk: "Bắt đầu tự động nâng cấp",
    autoOn: "Đã bắt đầu tự động",
    autoOff: "Đã đừng tự động",
    autoOffRight: "Đã ngừng tự động thăng cấp!",
    upOk: "Thăng cấp cung tiễn thành công!",
    godAsk:
      "Long Thú Cân Thần Kỳ: Có thể thay Long Thú Cân chế tạo Cung miễn phí 1 lần, có cơ hội chế tạo thành công.\nChỉ có Long Thú Cân không khóa không giới hạn thời gian mới đổi được Long Thú Cân Thần Kỳ, không giới hạn số lần đổi",
  }),
  T = Oe,
  Ne = 1506,
  Be = 4,
  Ie = 7,
  Ce = "Thăng cấp thành công sẽ MẤT Tiễn Thuật đã học: ",
  Ae =
    "\nGiữ được nếu dùng Bảo Cấp Đơn-Cung (cung cấp 4-7) hoặc lên Hậu Nghệ Thần Cung (cấp 8). Thất bại thì không mất gì.",
  Se = "\nVẫn muốn thăng cấp?",
  ct = "ui.char.archery.movie",
  pt = class {
    constructor(K) {
      ((this.env = K),
        (this.auto = !1),
        (this.timer = 0),
        (this.godAsked = !1),
        (this.panel = new S(K.ui, "wp-bow-up", T.title, 427, 436, !1)),
        (this.panel.onClose = () => this.closed()));
      let U = this.panel.body;
      (U.append(c(a("div", "wp-art wp-bow-up-bg"), 10, 2)),
        (this.mcNow = new B("")),
        (this.mcNext = new B("")),
        U.append(c(this.mcNow.root, 45, 21), c(this.mcNext.root, 252, 21)),
        U.append(
          c(a("div", "wp-art wp-bow-slot"), 43, 14),
          c(a("div", "wp-art wp-bow-slot"), 250, 14),
        ),
        r(U, 40, 194, "wp-c-sky", T.current),
        (this.name = r(U, 118, 192, "")),
        r(U, 226, 194, "wp-c-sky", T.next),
        (this.nextName = r(U, 316, 192, "")),
        r(U, 57, 212, "wp-c-yellow", T.material),
        (this.itemHost = c(a("div", "wp-item-host"), 65, 239)),
        U.append(this.itemHost),
        (this.labels = r(U, 115, 228, "wp-c-yellow wp-lead-1", "")),
        (this.values = r(U, 223, 228, "wp-lead-1", "")),
        (this.luck = c(a("div", "wp-art wp-bow-luck"), 196, 224)),
        U.append(this.luck),
        (this.sure = r(U, 65, 295, "wp-c-yellow", T.sure)),
        (this.noAdvanced = r(U, 65, 311, "wp-c-yellow", T.noAdvanced)),
        (this.startBtn = v(U, 318, 223, T.start, () =>
          this.guard(() => {
            (this.stopAuto(), this.send(it));
          }),
        )),
        (this.autoBtn = v(U, 318, 253, T.auto, () => this.toggleAuto())),
        (this.godBtn = v(U, 300, 301, T.god, () => this.useGod())),
        U.append(c(a("div", "wp-art wp-exclamation"), 30, 342)),
        O(r(U, 80, 327, ""), [
          ["wp-c-green", T.note0],
          ["wp-c-red", T.note1],
        ]),
        (this.lastGain = 0));
    }
    ["show"]() {
      ((this.lastGain = 0),
        this.panel.setOpen(!0),
        this.mcNow.play(),
        this.mcNext.play(),
        this.env.store.requestBow(),
        this.render());
    }
    ["closed"]() {
      (this.stopAuto(),
        p(this.luck, { file: j.UI, name: ct, frame: 1 }),
        this.mcNow.stop(),
        this.mcNext.stop());
    }
    ["lostSkills"]() {
      let { store: K, data: U } = this.env,
        V = K.bow;
      return !V || !V.books.length || V.id + 1 >= U.bow.length
        ? []
        : V.id >= Be && V.id <= Ie && this.env.hasBuff && this.env.hasBuff(Ne)
          ? []
          : V.books.map((a0) => (U.bowSkillById.get(a0) || {}).name || String(a0));
    }
    ["guard"](K) {
      let U = this.lostSkills();
      if (U.length === 0) {
        K();
        return;
      }
      this.env.confirm.ask([["wp-c-red", Ce + U.join(",\x20") + "."], ["wp-c-blue", Ae], Se], K);
    }
    ["send"](K) {
      (o(this.luck, j.UI, ct), this.env.store.bowUpgrade(K));
    }
    ["render"]() {
      if (!this.panel.open) return;
      let { store: K, data: U } = this.env,
        V = K.bow,
        a0 = V ? U.bowById.get(V.id) : null,
        a1 = a0 ? U.bowById.get(a0.id + 1) : null;
      if (!a0 || !a1) {
        this.panel.setOpen(!1);
        return;
      }
      ((this.name.textContent = a0.name),
        (this.nextName.textContent = a1.name),
        this.mcNow.show(Y(a0.id)),
        this.mcNext.show(Y(a1.id)));
      let a2 = a0.id >= ye,
        a3 = K.count(a0.goodsId) + (a2 ? 0 : K.count(A.advanced)) >= a0.goodsCount;
      this.itemHost.replaceChildren(
        N(U.itemIcon(a0.goodsId), { count: K.count(a0.goodsId), gray: !a3, itemId: a0.goodsId }),
      );
      let a4 = (a6) => (a6 ? "wp-c-green" : "wp-c-red");
      this.labels.textContent = T.labels + (a2 ? "" : T.rateLabel);
      let a5 = [
        "\x0a",
        ["wp-c-yellow", String(V.lucky)],
        "\x0a",
        [a4(K.attr.copper >= a0.copper), String(a0.copper)],
        "\x0a",
        [a4(a3), (U.itemName(a0.goodsId) || a0.goodsName) + "×" + a0.goodsCount],
      ];
      (a2 || a5.push("\x0a", ["wp-c-orange", Math.floor(a0.rate / 100) + "%"]),
        O(this.values, a5),
        d(this.sure, !a2),
        d(this.noAdvanced, !a2),
        (this.startBtn.disabled = this.auto));
    }
    ["toggleAuto"]() {
      if (this.auto) {
        this.stopAuto();
        return;
      }
      this.env.confirm.ask(
        [
          ["wp-c-red", T.autoAsk],
          ["wp-c-blue", T.autoRules],
        ],
        () =>
          this.guard(() => {
            this.panel.open &&
              ((this.auto = !0),
              (this.autoBtn.textContent = T.stop),
              (this.startBtn.disabled = !0),
              this.env.notice(T.autoOn),
              this.send(it));
          }),
        { okLabel: T.autoOk },
      );
    }
    ["stopAuto"](K = !1) {
      (clearTimeout(this.timer),
        (this.timer = 0),
        this.auto &&
          ((this.auto = !1),
          (this.autoBtn.textContent = T.auto),
          (this.startBtn.disabled = !1),
          K || (this.env.notice(T.autoOff, 22), this.env.notice(T.autoOffRight, 5))));
    }
    ["useGod"]() {
      if ((this.stopAuto(), this.godAsked)) {
        this.guard(() => this.send(vt));
        return;
      }
      this.env.confirm.ask([T.godAsk], () => {
        ((this.godAsked = !0), this.guard(() => this.send(vt)));
      });
    }
    ["floatGain"](K) {
      let U = r(this.panel.body, 196, 234, "wp-c-yellow wp-bow-luck-gain", "+" + K, 80);
      U.addEventListener("animationend", () => U.remove());
    }
    ["onResult"](K) {
      K.op === qt &&
        ((this.lastGain = K.status === 0 ? K.value : 0),
        K.status === 1 && (this.env.notice(T.upOk), this.stopAuto(!0)),
        this.lastGain > 0
          ? (p(this.luck, { file: j.UI, name: ct, frame: Math.min(10, this.lastGain) }),
            this.floatGain(this.lastGain))
          : p(this.luck, { file: j.UI, name: ct, frame: 1 }),
        this.auto &&
          (K.status === 0 && this.panel.open
            ? (clearTimeout(this.timer),
              (this.timer = setTimeout(() => {
                ((this.timer = 0), this.auto && this.panel.open && this.send(it));
              }, Te)))
            : this.stopAuto()),
        this.render());
    }
  },
  _e = Object.freeze({
    name: "Tên",
    step: "Cấp: ",
    stepUnit: "Cấp",
    bonus: "Sử dụng tăng T.tính nhân vật",
    history: "Xuất xứ",
    arrows: "Tiễn",
    show: "Hiển thị  ngoài",
    use: "Sử dụng cung",
    upgrade: "Nâng cấp",
    skills: "Tiễn thuật ($0/$1)",
    prev: "Trước",
    next: "Sau",
    tip0: "Sau khi nhận cung, không những thuộc tính được cộng thêm, đồng thời tự động phát huy tiễn thuật; ",
    tip1: "Khi chưa có tên, tiễn thuật sẽ phát huy theo xác suất mặc định, đồng thời tiêu hao lượng NL nhất định; ",
    tip2: "Khi đã có tên, tiễn thuật tương ứng sẽ được tăng vô số, ",
    tip3: "Đồng thời không tiêu hao lượng NL bất kỳ",
    tip4: "Sau khi nhận được tên, mở túi kéo vào cung.",
    notArrow: "Vật phẩm này không phải cung tiễn",
    noBook: "Không thể học bí kíp tiễn thuật",
    noArrow: "Vật phẩm không tồn tại.",
    learn0:
      "Muốn kích hoạt Tiễn Thuật $3 trên cung hiện tại không?\nCung của bạn chưa đạt cấp cao nhất",
    learn1:
      "\nSau khi học Tiễn Thuật của Cung cấp thấp, không thể dùng khi nâng lên Cung cấp cao\nSau khi nâng cấp thành Cung cao cấp, Tiễn Thuật cần được kích hoạt lại",
    learn2:
      "\n\nHãy ghép lên cung cấp cao trước rồi mới sử dụng 《Bí kíp Tiễn Thuật》 để kích hoạt khả năng đặc biệt của cung\nNhư vậy sẽ giúp bạn tiết kiệm 《Bí kíp Tiễn Thuật》",
    learnOk: "Bắt đầu học",
    learnLater: "Khoan học",
    grant: "Thử nghiệm",
  }),
  x = _e,
  lt = class {
    constructor(K) {
      ((this.env = K),
        (this.active = !1),
        (this.page = 0),
        (this.lastId = -1),
        (this.picking = 0),
        (this.root = a("div", "wp-page wp-bow hidden")));
      let U = this.root;
      ((this.mc = new B("")),
        U.append(c(this.mc.root, 22, 12), c(a("div", "wp-art wp-bow-slot"), 21, 7)),
        (this.stamp = c(a("div", "wp-art wp-bow-stamp hidden"), 30, 30)),
        U.append(this.stamp),
        (this.showCheck = M(U, 55, 155, 72, 157, x.show, (a3) => K.store.show(a3 ? Ft : st))));
      let V = r(U, 15, 180, "wp-c-orange", x.arrows);
      (K.tip.attach(V, () => [
        ["wp-c-orange", x.tip0],
        "\x0a",
        ["wp-c-green", x.tip1],
        "\x0a",
        ["wp-c-purple", x.tip2],
        "\x0a",
        ["wp-c-purple", x.tip3],
        "\x0a",
        ["wp-c-sky", x.tip4],
      ]),
        (this.quiver = document.createElement("img")),
        (this.quiver.alt = ""),
        (this.quiver.draggable = !1),
        (this.quiver.className = "wp-quiver"),
        U.append(this.quiver),
        (this.arrowBox = c(a("div", "wp-arrow-box"), 122, 193, 39, 78)),
        (this.arrowSlots = [1, 2].map((a3) => {
          let a4 = c(
            I("wp-arrow-slot", "", () => this.clickArrow(a3)),
            0,
            (a3 - 1) * 40,
          );
          return (
            a4.addEventListener("dragover", (a5) => {
              this.draggedItem() !== 0 && a5.preventDefault();
            }),
            a4.addEventListener("drop", (a5) => {
              (a5.preventDefault(), this.dropArrow(a3));
            }),
            this.bindArrowTip(a4),
            this.arrowBox.append(a4),
            a4
          );
        })),
        U.append(this.arrowBox),
        (this.picker = c(a("div", "wp-picker hidden"), 163, 193)),
        U.append(this.picker),
        (this.prev = P(U, 19, 280, !1, x.prev, () => this.turn(-1))),
        (this.pageText = c(a("div", "wp-page-num"), 40, 280, 34, 16)),
        U.append(this.pageText),
        (this.next = P(U, 77, 280, !0, x.next, () => this.turn(1))),
        (this.upBtn = v(U, 100, 277, x.upgrade, () => {
          this.env.readOnly || this.upgrade.show();
        })),
        (this.upBtn.dataset.ct = "bow.nangcap"));
      let a0 = c(a("div", "wp-bow-list"), 185, 25, 184),
        a1 = a("div", "wp-bow-row");
      (a1.append(a("span", "wp-c-orange wp-bow-key", x.name)),
        (this.nameText = a("span", "", "")),
        a1.append(this.nameText));
      let a2 = a("div", "wp-bow-row");
      (a2.append(a("span", "wp-c-orange wp-bow-key", x.step)),
        (this.stepText = a("span", "", "")),
        a2.append(this.stepText),
        (this.attrText = a("div", "wp-c-orange wp-bow-attrs")),
        (this.historyText = a("div", "wp-bow-history")),
        a0.append(
          a1,
          a2,
          a("div", "wp-c-blue50 wp-bow-row", x.bonus),
          this.attrText,
          a("div", "wp-c-orange wp-bow-row wp-bow-history-title", x.history),
          this.historyText,
        ),
        U.append(a0),
        (this.useCheck = M(U, 226, 284, 245, 285, x.use, (a3) => K.store.bowUse(a3))),
        (this.useCheck.box.dataset.ct = this.useCheck.label.dataset.ct = "bow.dung"),
        (this.grantBtn = W(U, 320, 255, x.grant, () => K.store.bowGrant())),
        d(this.grantBtn, !0),
        (this.skillLabel = r(U, 5, 305, "wp-c-orange", "")),
        (this.skills = c(a("div", "wp-slots"), 39, 324)),
        U.append(this.skills),
        (this.upgrade = new pt(K)));
    }
    ["setActive"](K) {
      this.active !== K &&
        ((this.active = K),
        d(this.root, !K),
        K
          ? ((this.page = 0), this.mc.play(), this.env.store.requestBow(), this.render())
          : (this.mc.stop(), this.closePicker(), this.upgrade.panel.setOpen(!1)));
    }
    ["turn"](K) {
      if (this.env.readOnly) return;
      let U = this.env.data.bow.length;
      ((this.page = Math.max(1, Math.min(U, this.page + K))), this.closePicker(), this.render());
    }
    ["onStore"](K, U) {
      if ((K === "reset" && (this.lastId = -1), K === "bowResult")) {
        this.upgrade.onResult(U);
        return;
      }
      (K === "bow" && U.id !== this.lastId && ((this.lastId = U.id), (this.page = 0)),
        (K === "bow" || K === "bag" || K === "attr" || K === "reset") && this.render(),
        K === "reset" && ((this.lastId = -1), (this.page = 0)));
    }
    ["render"]() {
      let { store: U, data: a0 } = this.env;
      if (!this.active || !a0.ready) return;
      let a1 = U.bow,
        a2 = a1 ? a1.id : 0,
        a3 = a0.bow.length;
      (this.page < 1 || this.page > a3) && (this.page = a2 > 0 ? a2 : 1);
      let a4 = this.page,
        a5 = a0.bowById.get(a4),
        a6 = a2 > 0 && a4 === a2;
      this.mc.show(Y(a4));
      let a7 = a2 <= 0 ? (a4 > 1 ? 2 : 1) : a4 > a2 ? 2 : 0;
      (d(this.stamp, a7 === 0),
        this.stamp.classList.toggle("wp-bow-stamp-2", a7 === 2),
        (this.pageText.textContent = a4 + "/" + a3),
        (this.prev.disabled = a4 === 1 || !!this.env.readOnly),
        (this.next.disabled = a4 === a3 || !!this.env.readOnly),
        (this.upBtn.disabled = !(a2 > 0 && a4 < a3 && a2 !== a3) || !!this.env.readOnly),
        (this.nameText.textContent = a5.name),
        (this.stepText.textContent = a5.step + x.stepUnit),
        (this.attrText.textContent = Mt(a5).join("\x0a")),
        (this.historyText.textContent = a5.history || ""));
      let a8 = !!this.env.readOnly;
      (d(this.upBtn, a8),
        this.showCheck.set(!!a1 && a1.visible),
        this.showCheck.setEnabled(a2 > 0 && !a8),
        this.useCheck.set(!!a1 && a1.use),
        this.useCheck.setEnabled(a2 > 0 && !a8),
        d(this.grantBtn, a2 > 0 || !this.env.gm || a8));
      let a9 = a1 ? a1.slots : [],
        aa = a9.some((ag) => ag.item > 0);
      ((this.quiver.src = Et(a4, aa)),
        c(this.quiver, 45, aa ? 190 : 185),
        this.arrowSlots.forEach((ag, ah) => {
          let ai = a9[ah],
            aj = !!ai && ai.item > 0;
          (ag.replaceChildren(...(aj ? [N(a0.itemIcon(ai.item), { count: ai.count })] : [])),
            (ag.disabled = !a6 || a8),
            (ag.dataset.item = aj ? String(ai.item) : ""),
            (ag.dataset.count = aj ? String(ai.count) : ""),
            aj ? delete ag.dataset.ct : (ag.dataset.ct = "bow.tien"));
        }));
      let ab = a0.bowSkillsOf(a4),
        ac = a1 ? a1.books : [],
        ad = ab.filter((ag) => ac.includes(ag.id)).length;
      this.skillLabel.textContent = x.skills
        .replace("$0", String(ad))
        .replace("$1", String(ab.length));
      let af = ab.map((ag, ah) => {
        let ai = ac.includes(ag.id),
          aj = N(ag.icon, { gray: !ai });
        (aj.classList.add("wp-skill"), c(aj, 51 * ah - 7 + (ah > 2 ? 1 : 0), -2));
        let ak = this.env.skills ? this.env.skills() : null;
        return (
          ak && ak.bindTip
            ? ak.bindTip(aj, () => ({
                skill: { id: ag.id, isLearn: ai ? 1 : 0, level: 1, isGongJian: 1 },
              }))
            : this.env.tip.attach(aj, () => [["wp-c-orange", ag.name], "\x0a", ag.des]),
          !ai &&
            a6 &&
            !a8 &&
            (aj.classList.add("wp-click"),
            (aj.dataset.ct = "bow.tien"),
            aj.addEventListener("click", () => this.learn(ag))),
          aj
        );
      });
      (this.skills.replaceChildren(...af),
        this.picking && this.renderPicker(),
        this.upgrade.render(),
        this.env.tip.hideIfDetached());
    }
    ["clickArrow"](K) {
      let { store: U } = this.env,
        V = U.bow;
      if (!V || V.id <= 0 || this.page !== V.id) return;
      let a0 = V.slots[K - 1];
      if (a0 && a0.item > 0) {
        (this.closePicker(), U.bowUninstall(K));
        return;
      }
      if (this.picking === K) {
        this.closePicker();
        return;
      }
      ((this.picking = K),
        this.renderPicker() || (this.closePicker(), this.env.notice(x.noArrow, 1)));
    }
    ["bindArrowTip"](K) {
      n(
        K,
        () => {
          let U = Number(K.dataset.item || 0);
          return U > 0 ? { id: U, count: Number(K.dataset.count || 1) } : null;
        },
        () => (this.env.items ? this.env.items() : null),
      );
    }
    ["draggedItem"]() {
      let K = this.env.items ? this.env.items() : null,
        U = K && K.drag ? K.drag.from : 0,
        V = U && K.store && K.store.slots ? K.store.slots.get(U) : null;
      return V ? V.id : 0;
    }
    ["dropArrow"](K) {
      let U = this.draggedItem(),
        V = this.env.items ? this.env.items() : null;
      V && V.drag && (V.drag.from = 0);
      let a0 = this.env.store.bow;
      if (!(U === 0 || !a0 || a0.id <= 0 || this.page !== a0.id)) {
        if (!this.env.data.arrows.has(U)) {
          this.env.notice(x.notArrow, 1);
          return;
        }
        l("bow.tien") || (this.closePicker(), this.env.store.bowInstall(K, U));
      }
    }
    ["renderPicker"]() {
      let { store: K, data: U } = this.env,
        V = [];
      for (let a0 of U.arrows.values()) {
        let a1 = K.count(a0.id);
        if (a1 <= 0) continue;
        let a2 = I("wp-picker-row", "", () => {
          if (l("bow.tien")) return;
          let a3 = this.picking;
          (this.closePicker(), K.bowInstall(a3, a0.id));
        });
        ((a2.dataset.ct = "bow.tien"),
          a2.append(N(a0.icon, { itemId: a0.id }), a("span", "", a0.name + "\x20×" + a1)),
          V.push(a2));
      }
      return (this.picker.replaceChildren(...V), d(this.picker, V.length === 0), V.length > 0);
    }
    ["closePicker"]() {
      ((this.picking = 0), d(this.picker, !0));
    }
    ["useBook"](K) {
      let { store: U, data: V } = this.env,
        a0 = U.bow;
      return a0
        ? a0.id <= 0
          ? (this.env.notice(x.noBook), !0)
          : (this.learn({ id: K, bookName: V.itemName(K) }), !0)
        : !1;
    }
    ["learn"](K) {
      if (l("bow.tien")) return;
      let { store: U, data: V } = this.env,
        a0 = U.bow;
      if (!(!a0 || a0.id <= 0)) {
        if (a0.id >= V.bow.length) {
          U.bowLearn(K.id);
          return;
        }
        this.env.confirm.ask(
          [
            ["wp-c-red", x.learn0.replace("$3", K.bookName || K.name)],
            ["wp-c-blue", x.learn1],
            ["wp-c-green", x.learn2],
          ],
          () => U.bowLearn(K.id),
          { okLabel: x.learnOk, cancelLabel: x.learnLater },
        );
      }
    }
  },
  Ee = 300,
  Le = Object.freeze({
    trainTitle: "Tăng tốc tu luyện",
    trainLabels: "Tiêu: \nCấp Ống Tiêu:\nĐộ tu luyện: ",
    stone: "Đá TT",
    trainHint: "50 độ luyện cần 1 Đá tăng tốc Tiêu",
    train: "Tăng tốc",
    useAll: "Dùng tất cả",
    cancel: "Hủy",
    duan: " đoạn",
    upTitle: "Nâng cấp",
    name: "Tiêu: ",
    grade: "Cấp Tiêu:",
    level: "Tu luyện: ",
    full: "Đã nâng cấp",
    failHint:
      "Khi nâng cấp thất bại, sẽ tăng xác suất chúc phúc thành công cho lần nâng cấp tiếp theo",
    costTitle: "Lần này tiêu hao:",
    copper: "Đồng: ",
    rateTitle: "Tỷ lệ thành công lần này: ",
    luckTitle: "Chúc phúc: ",
    after: "Sau khi nâng cấp nhận được:",
    start: "Nâng cấp",
    auto: "Tự động",
    stop: "Dừng",
    autoOn: "Đã bắt đầu tự động nâng cấp",
    autoOff: "Đã ngưng Tự động",
    autoAsk: "Ngài muốn tự động sử dụng đạo cụ trong Túi để tăng cảnh giới Ống Tiêu không?",
    autoRules:
      "\nKhi gặp tình huống sau, hệ thống sẽ ngưng quá trình tự động: \n1 Đạo cụ để tăng còn lại trong Túi đã sử dụng hết\n2 Cảnh giới đã tăng lê",
  }),
  w = Le;
function Vt(K) {
  let U = K.store.xiao;
  return (U && U.id > 0 && K.data.xiaoById.get(U.id)) || null;
}
var ut = class {
    constructor(K) {
      ((this.env = K), (this.panel = new S(K.ui, "wp-xiao-train", w.trainTitle, 320, 170, !0)));
      let U = this.panel.body;
      (U.append(c(a("div", "wp-art wp-xiao-tisu-bg"), 10, 2)),
        r(U, 20, 12, "wp-c-orange", w.stone),
        r(U, 70, 9, "wp-c-blue20 wp-lead-7", w.trainLabels),
        (this.values = r(U, 155, 9, "wp-lead-7")),
        (this.itemHost = c(a("div", "wp-item-host"), 32, 32)),
        U.append(this.itemHost),
        r(U, 82, 76, "wp-c-green", w.trainHint),
        (v(U, 32, 105, w.train, () => this.send(1)).dataset.ct = "dongxiao.luyen"),
        (v(U, 140, 105, w.useAll, () =>
          this.send(Math.max(1, K.store.count(A.xiaoStone))),
        ).dataset.ct = "dongxiao.luyen"),
        v(U, 245, 105, w.cancel, () => this.panel.setOpen(!1)));
    }
    ["send"](K) {
      (this.panel.setOpen(!1), this.env.store.xiaoTrain(K));
    }
    ["show"]() {
      (this.panel.setOpen(!0), this.render());
    }
    ["render"]() {
      if (!this.panel.open) return;
      let K = Vt(this.env);
      if (!K) {
        this.panel.setOpen(!1);
        return;
      }
      let { store: U, data: V } = this.env;
      O(this.values, [K.name, "\x0a", K.grade + w.duan, "\x0a", U.xiao.progress + "/" + K.mastery]);
      let a0 = U.count(A.xiaoStone);
      this.itemHost.replaceChildren(
        N(V.itemIcon(A.xiaoStone), { count: a0, gray: a0 <= 0, itemId: A.xiaoStone }),
      );
    }
  },
  dt = class {
    constructor(K) {
      ((this.env = K),
        (this.auto = !1),
        (this.timer = 0),
        (this.panel = new S(K.ui, "wp-xiao-up", w.upTitle, 450, 365, !0)),
        (this.panel.onClose = () => this.closed()));
      let U = this.panel.body;
      (U.append(c(a("div", "wp-art wp-xiao-tupo-bg"), 10, 2)),
        (this.mcNow = new B("")),
        (this.mcNext = new B("")),
        U.append(c(this.mcNow.root, 12, 7), c(this.mcNext.root, 12, 150)),
        U.append(
          c(a("div", "wp-art wp-xiao-kuang"), 11, 3),
          c(a("div", "wp-art wp-xiao-kuang"), 11, 144),
        ),
        U.append(c(a("div", "wp-art wp-anqi-arrow"), 65, 127)),
        r(U, 153, 13, "wp-c-blue20", w.name),
        (this.name = r(U, 214, 13, "")),
        r(U, 293, 13, "wp-c-blue20", w.grade),
        (this.grade = r(U, 362, 13, "wp-center", "", 65)),
        r(U, 153, 35, "wp-c-blue20", w.level),
        (this.levelBar = L(U, 230, 40, 95, 12, { number: !1 })),
        r(U, 227, 36, "wp-center", w.full, 95),
        r(U, 153, 63, "wp-c-blue", w.failHint, 280),
        r(U, 153, 172, "wp-c-orange", w.costTitle),
        (this.costs = r(U, 153, 194, "wp-lead-4")),
        r(U, 305, 150, "wp-c-orange", w.rateTitle),
        (this.rateBar = L(U, 311, 174, 113, 5, { percent: !0 })),
        r(U, 341, 198, "wp-c-orange", w.luckTitle),
        (this.luckBar = L(U, 311, 222, 113, 5)),
        r(U, 153, 242, "wp-c-green", w.after),
        r(U, 153, 262, "wp-c-green", w.name),
        (this.nextName = r(U, 217, 262, "")),
        r(U, 288, 262, "wp-c-green", w.grade),
        (this.nextGrade = r(U, 365, 262, "wp-center", "", 61)),
        (this.startBtn = v(U, 216, 298, w.start, () => {
          (this.stopAuto(), K.store.xiaoUpgrade());
        })),
        (this.autoBtn = v(U, 307, 298, w.auto, () => this.toggleAuto())),
        h(U, "pan", [this.startBtn, this.autoBtn]),
        (this.startBtn.dataset.ct = this.autoBtn.dataset.ct = "dongxiao.luyen"));
    }
    ["show"]() {
      (this.panel.setOpen(!0), this.mcNow.play(), this.mcNext.play(), this.render());
    }
    ["closed"]() {
      (this.stopAuto(), this.mcNow.stop(), this.mcNext.stop());
    }
    ["render"]() {
      if (!this.panel.open) return;
      let { store: K, data: U } = this.env,
        V = K.xiao,
        a0 = Vt(this.env),
        a1 = a0 ? U.xiaoById.get(a0.id + 1) : null;
      if (!a0 || !a1 || V.state !== X) {
        this.panel.setOpen(!1);
        return;
      }
      ((this.name.textContent = a0.name),
        (this.grade.textContent = String(a0.grade)),
        this.levelBar.set(V.progress, a0.mastery));
      let a2 = K.count(a0.goodsId) + K.count(A.advanced) >= a0.goodsCount;
      (O(this.costs, [
        [
          a2 ? "wp-c-green" : "wp-c-red",
          w.copper +
            "\x20" +
            a0.copper +
            "\x0a" +
            (U.itemName(a0.goodsId) || a0.goodsName) +
            "×" +
            a0.goodsCount,
        ],
      ]),
        this.rateBar.set(a0.successRate * 100, 10000),
        this.luckBar.set(Math.min(V.luck, a0.maxLucky), a0.maxLucky),
        (this.nextName.textContent = a1.name),
        (this.nextGrade.textContent = String(a0.grade + 1)),
        this.mcNow.show(Q(a0.grade)),
        this.mcNext.show(Q(a1.grade)));
    }
    ["toggleAuto"]() {
      if (this.auto) {
        this.stopAuto();
        return;
      }
      this.env.confirm.ask(
        [
          ["wp-c-red", w.autoAsk],
          ["wp-c-yellow", w.autoRules],
        ],
        () => {
          this.panel.open &&
            ((this.auto = !0),
            (this.autoBtn.textContent = w.stop),
            this.env.notice(w.autoOn, 22),
            this.env.store.xiaoUpgrade());
        },
      );
    }
    ["stopAuto"]() {
      (clearTimeout(this.timer),
        (this.timer = 0),
        this.auto &&
          ((this.auto = !1), (this.autoBtn.textContent = w.auto), this.env.notice(w.autoOff, 22)));
    }
    ["onInfo"](K) {
      this.auto &&
        (K.state === X && K.next === ot && this.panel.open
          ? (clearTimeout(this.timer),
            (this.timer = setTimeout(() => {
              ((this.timer = 0), this.auto && this.panel.open && this.env.store.xiaoUpgrade());
            }, Ee)))
          : this.stopAuto());
    }
  },
  He = Object.freeze({
    introTitle: "Tiếng Sáo Phiêu Bồng ",
    intro:
      "Tiêu là loại vũ khí mang đầy tính lãng mạn\nthần bí. Loại vũ khí này chia thành bảy đẳng,\nmỗi đẳng đều có vũ khí tương ứng. Mỗi đẳng\nlại chia thành 4 đẳng cấp. Theo sự tăng trưởng\ncủa đẳng cấp, sức công thủ cũng tăng tương\nứng. Sau khi luyện thành công có thể tự do\nphiêu bạt giang hồ. Tu luyện vũ khí này cần\nphải có nhẫn nại và nghị lực hơn người.",
    use: "Sử dụng Tiêu",
    show: "Hiển thị  ngoài",
    prev: "Trước",
    next: "Sau",
    name: "Tiêu: ",
    grade: "Cấp bậc: ",
    level: "Cấp: ",
    duan: " đoạn",
    levelUnit: "cấp",
    bonus: "Sử dụng tăng T.tính nhân vật",
    progress: "Tiến độ",
    train: "Tăng tốc",
    upgrade: "Nâng cấp",
    done: "Đạt",
    notYet: "Chưa đạt",
    skills: "Kỹ năng Ống Tiêu",
  }),
  y = He,
  Me = 4,
  gt = class {
    constructor(K) {
      ((this.env = K),
        (this.active = !1),
        (this.shown = 0),
        (this.lastId = -1),
        (this.root = a("div", "wp-page wp-xiao hidden")));
      let U = this.root;
      ((this.mc = new B("")),
        U.append(c(this.mc.root, 8, 12), c(a("div", "wp-art wp-xiao-kuang"), 8, 8)),
        (this.showCheck = M(U, 48, 127, 65, 129, y.show, (a0) => K.store.show(a0 ? Gt : st))),
        (this.info = r(U, 10, 156, "wp-c-orange wp-lead-1")));
      let V = r(U, 170, 15, "", "", 230);
      (O(V, [["wp-c-orange wp-xiao-title", y.introTitle], "\x0a", ["wp-c-sky", y.intro]]),
        (this.useCheck = M(U, 170, 168, 195, 170, y.use, (a0) => K.store.xiaoUse(a0))),
        (this.prev = P(U, 273, 169, !1, y.prev, () => this.turn(-1))),
        (this.pageText = c(a("div", "wp-page-num"), 294, 169, 64, 16)),
        U.append(this.pageText),
        (this.next = P(U, 361, 169, !0, y.next, () => this.turn(1))),
        r(U, 170, 192, "wp-c-green", y.progress),
        U.append(c(a("div", "wp-xiao-bar-bg"), 225, 191, 105, 17)),
        (this.bar = L(U, 238, 194, 80, 11)),
        (this.actBtn = W(U, 331, 191, y.train, () => this.act())),
        (this.actBtn.dataset.ct = "dongxiao.luyen"),
        (this.useCheck.box.dataset.ct =
          this.showCheck.box.dataset.ct =
          this.useCheck.label.dataset.ct =
          this.showCheck.label.dataset.ct =
            "dongxiao.dung"),
        (this.desc = r(U, 170, 210, "wp-c-orange", "", 230)),
        r(U, 10, 305, "wp-c-orange", y.skills),
        (this.skills = c(a("div", "wp-slots"), 23, 323)),
        U.append(this.skills),
        (this.train = new ut(K)),
        (this.upgrade = new dt(K)));
    }
    ["setActive"](K) {
      this.active !== K &&
        ((this.active = K),
        d(this.root, !K),
        K
          ? ((this.shown = 0), this.mc.play(), this.env.store.requestXiao(), this.render())
          : (this.mc.stop(), this.train.panel.setOpen(!1), this.upgrade.panel.setOpen(!1)));
    }
    ["turn"](K) {
      let U = this.env.data.dongxiao.length;
      ((this.shown = Math.max(1, Math.min(U, this.shown + K))), this.render());
    }
    ["act"]() {
      let K = this.env.store.xiao;
      !K ||
        K.id <= 0 ||
        (K.state === X ? this.upgrade.show() : K.state === kt && this.train.show());
    }
    ["onStore"](K, U) {
      (K === "reset" && (this.lastId = -1),
        K === "xiao" &&
          (U.id !== this.lastId && ((this.lastId = U.id), (this.shown = 0)),
          this.upgrade.onInfo(U)),
        (K === "xiao" || K === "bag" || K === "attr" || K === "reset") && this.render(),
        K === "reset" && ((this.lastId = -1), (this.shown = 0)));
    }
    ["render"]() {
      let { store: U, data: a0 } = this.env;
      if (!this.active || !a0.ready) return;
      let a1 = U.xiao,
        a2 = a1 && a1.id > 0 ? a1.id : 0,
        a3 = a0.dongxiao.length;
      (this.shown < 1 || this.shown > a3) && (this.shown = a2 > 0 ? a2 : 1);
      let a4 = a0.xiaoById.get(this.shown),
        a5 = a2 > 0 && this.shown === a2;
      this.mc.show(Q(a4.grade));
      let a6 = [
        y.name,
        ["wp-c-green", a4.name],
        "\x0a",
        y.grade,
        ["wp-c-green", a4.grade + y.duan],
        "\x0a",
        y.level,
        ["wp-c-green", bt(a4.id) + y.levelUnit],
        "\x0a",
        y.bonus,
      ];
      for (let ac of Rt(a4)) a6.push("\x0a", ac);
      (O(this.info, a6),
        (this.pageText.textContent = "" + a4.grade + y.duan + "(" + bt(a4.id) + "/" + Me + ")"),
        (this.prev.disabled = a2 <= 0 || this.shown <= 1),
        (this.next.disabled = a2 <= 0 || this.shown >= a3),
        (this.desc.textContent = String(a4.des || "").replace(/<br\s*\/?>/gi, "\x0a")));
      let a7 = !!this.env.readOnly;
      (this.showCheck.set(!!a1 && a1.visible),
        this.showCheck.setEnabled(a2 > 0 && !a7),
        this.useCheck.set(!!a1 && a1.use),
        this.useCheck.setEnabled(a2 > 0 && !a7),
        d(this.actBtn, a7 && !a2));
      let a8 = 0,
        a9 = !1;
      (a5
        ? ((a8 = a1.progress), (a9 = a8 === a4.mastery ? a1.state === X : a1.state === kt))
        : a2 > this.shown && (a8 = a4.mastery),
        this.bar.set(a8, a4.mastery));
      let aa = a8 === a4.mastery;
      ((this.actBtn.textContent = aa ? (a9 ? y.upgrade : y.done) : y.train),
        (this.actBtn.disabled = !a9),
        a7 &&
          a2 > 0 &&
          ((this.actBtn.textContent = a2 < this.shown ? y.notYet : aa ? y.done : y.train),
          this.actBtn.classList.toggle("wp-c-red", a2 < this.shown)));
      let ab = a4.skills.map((ad, af) => {
        let ag = a0.xiaoSkillById.get(ad),
          ah = N(ag ? ag.icon : 0, { gray: a2 < this.shown });
        (ah.classList.add("wp-skill"), c(ah, 51 * af, 0));
        let ai = this.env.skills ? this.env.skills() : null,
          aj = a2 >= this.shown;
        return (
          ai && ai.bindTip
            ? ai.bindTip(ah, () => ({ skill: { id: ad, isLearn: aj ? 1 : 0 } }))
            : ag && this.env.tip.attach(ah, () => [["wp-c-orange", ag.name], "\x0a", ag.des]),
          ah
        );
      });
      (this.skills.replaceChildren(...ab),
        this.train.render(),
        this.upgrade.render(),
        this.env.tip.hideIfDetached());
    }
  },
  Re = Object.freeze({
    title: "Ngũ Hành",
    show: "Hiển thị  ngoài",
    activate: "Mở Rộng",
    cancel: "Hủy",
    ok: "Đồng ý",
    unequip: "Tháo ra",
    upgrade: "Tăng sao",
    upTitle: "Tăng sao Hoa Đăng",
    upMat: "Nguyên liệu: ",
    upRate: "Tỷ lệ thành công: ",
    upMax: "Hoa Đăng đã đạt số sao tối đa",
    actTitle: "Kích hoạt Ngũ Hành Nhẫn",
    actText:
      "Người chơi có thể dùng Ngũ Hành Nhẫn kích hoạt thuộc tính ngũ hành tương ứng (Nhấp thuộc tính ngũ hành tương ứng để thay đổi thuộc tính ngũ hành giãn cách 60 phút sau)",
    switchTitle: "Đổi ngũ hành",
    switchAsk: "Bạn muốn đổi thuộc tính ngũ hành thành thuộc tính [$1]",
    switchNote:
      "Khi mở thuộc tính [$1] sẽ tăng 20% sát thương lên người có thuộc tính [$2] và không có thuộc tính ngũ hành. Hai lần đổi cần cách nhau 60 phút.",
    cooldown: "Hiện không thể đổi ngũ hành, thời gian đổi lần tiếp theo còn ",
    timer: "Thời gian chờ",
    minute: " phút ",
    second: " giây",
    lowLevel: "Người chơi cấp 70 trở lên mới có thể tu luyện Ngũ Hành Nhẫn",
    attr: "Thuộc tính ngũ hành",
    state: "Trạng thái kích hoạt",
    khac: "Thuộc tính tương khắc",
    desc: "Hướng dẫn thuộc tính",
    bonus: "Thuộc tính thêm: ",
    notActed: "Chưa kích hoạt",
    acted: "Đã mở rộng",
    notForged: "Chưa luyện",
    atk: "Tấn công: ",
    def: "Phòng Thủ: ",
    hp: "Sinh lực: ",
    wugong: "Tầng: ",
  }),
  g = Re,
  Tt = Object.freeze([null, [167, 75], [270, 160], [230, 265], [105, 265], [65, 160]]),
  jt = Object.freeze([null, [115, 111], [246, 111], [272, 238], [176, 286], [78, 238]]);
function zt(K, U = Date.now()) {
  return !K || !(K.cd > 0) ? 0 : Math.max(0, K.cd - Math.floor((U - K.at) / 1000));
}
function Yt(K) {
  return Math.floor(K / 60) + g.minute + (K % 60) + g.second;
}
function Pe(K) {
  return [
    g.attr + ":\x20",
    ["wp-c-orange", "[" + K.name + "]"],
    ["wp-c-red", "【" + g.notForged + "】"],
    "\x0a",
    g.state + ": [",
    K.acted ? g.acted : ["wp-c-red", g.notActed],
    "]\x0a",
    g.khac + ":\x20",
    ["wp-c-green", K.khac],
    "\x0a",
    g.desc + ":\x20",
    ["wp-c-green", K.desc],
    "\x0a",
    g.bonus,
    "\x0a",
    ["wp-c-green", g.atk + K.atk],
    "\x0a",
    ["wp-c-green", g.def + K.def],
    "\x0a",
    ["wp-c-green", g.hp + K.hp],
    "\x0a",
    ["wp-c-green", g.wugong + K.wugong],
  ];
}
function Ue(K) {
  return [
    ["wp-c-red", g.switchAsk.replace("$1", K.name) + "?"],
    "\x0a",
    ["wp-c-green", g.switchNote.replace("$1", K.name).replace("$2", K.khac)],
  ];
}
var mt = class {
    constructor(K) {
      ((this.env = K),
        (this.active = !1),
        (this.timer = 0),
        (this.root = a("div", "wp-page wp-nh hidden")));
      let U = this.root;
      (r(U, 10, 5, "wp-c-orange wp-nh-title", g.title),
        (this.intro = r(U, 10, 25, "wp-c-orange", "", 370)),
        (this.timerText = r(U, 220, 10, "wp-c-red", "")),
        (this.sel = c(a("div", "wp-art wp-nh-sel hidden"), 0, 0)),
        U.append(this.sel),
        (this.rows = [null]));
      for (let a1 = 1; a1 <= 5; a1++) {
        let [a2, a3] = Tt[a1],
          a4 = c(
            I("wp-nh-btn", "", () => this.clickRow(a1)),
            a2 - 1,
            a3 - 1,
          );
        ((a4.dataset.id = String(a1)),
          K.tip.attach(a4, () => {
            let a6 = this.rowOf(a1);
            return a6 ? Pe(a6) : null;
          }));
        let a5 = v(U, a2 - 2, a3 + 55, g.activate, () => this.openActivate(a1));
        ((a5.dataset.ct = "nguhanh.kichhoat"), U.append(a4), this.rows.push({ btn: a4, act: a5 }));
      }
      this.lamps = [null];
      for (let a6 = 1; a6 <= 5; a6++) {
        let [a7, a8] = jt[a6],
          a9 = c(a("div", "wp-nh-lamp hidden"), a7, a8);
        (a9.addEventListener("click", (aa) => this.lampMenu(a6, aa)),
          U.append(a9),
          this.lamps.push(a9));
      }
      ((this.menu = c(a("div", "wp-nh-menu hidden"), 0, 0)),
        (this.menuUp = I("wp-btn2", g.upgrade, () => this.openUpgrade())),
        (this.menuBtn = I("wp-btn2", g.unequip, () => this.unequip())),
        (this.menuUp.dataset.ct = "nguhanh.tangsao"),
        (this.menuBtn.dataset.ct = "nguhanh.hoadang"),
        this.menu.append(this.menuUp, this.menuBtn),
        U.append(this.menu),
        (this.menuFor = 0),
        (this.showCheck = M(U, 170, 340, 187, 342, g.show, (aa) => K.store.nhShow(aa))),
        (this.showCheck.box.dataset.ct = this.showCheck.label.dataset.ct = "nguhanh.hienthi"),
        (this.actPanel = new S(K.ui, "wp-nh-act", g.actTitle, 440, 150, !0)));
      let V = this.actPanel.body;
      (V.append(c(a("div", "wp-nh-lamp"), 30, 20)),
        (this.actItem = c(a("div", "wp-item-host"), 32, 22)),
        V.append(this.actItem),
        r(V, 100, 15, "wp-c-green", g.actText, 320),
        (this.actId = 0),
        (v(V, 120, 85, g.activate, () => {
          (this.actId > 0 && K.store.nhActivate(this.actId), this.actPanel.setOpen(!1));
        }).dataset.ct = "nguhanh.kichhoat"),
        v(V, 280, 85, g.cancel, () => this.actPanel.setOpen(!1)),
        (this.upPanel = new S(K.ui, "wp-nh-up", g.upTitle, 320, 190, !0)));
      let a0 = this.upPanel.body;
      ((this.upId = 0),
        a0.append(
          c(a("div", "wp-nh-lamp"), 18, 10),
          c(a("div", "wp-nh-lamp"), 98, 10),
          c(a("div", "wp-nh-lamp"), 18, 60),
        ),
        (this.upCur = c(a("div", "wp-item-host"), 20, 12)),
        (this.upNext = c(a("div", "wp-item-host"), 100, 12)),
        (this.upMatFace = c(a("div", "wp-item-host"), 20, 62)),
        a0.append(this.upCur, this.upNext, this.upMatFace),
        r(a0, 64, 20, "wp-c-orange", "►"),
        (this.upCurName = r(a0, 145, 10, "wp-c-orange", "", 165)),
        (this.upNextName = r(a0, 145, 30, "wp-c-green", "", 165)),
        (this.upMatText = r(a0, 64, 62, "", "", 245)),
        (this.upRateText = r(a0, 64, 82, "wp-c-green", "", 245)),
        (this.upBtn = v(a0, 80, 125, g.upgrade, () => {
          this.upId > 0 && K.store.nhUpgrade(this.upId);
        })),
        (this.upBtn.dataset.ct = "nguhanh.tangsao"),
        v(a0, 190, 125, g.cancel, () => this.upPanel.setOpen(!1)));
    }
    ["itemName"](K) {
      let U = this.env.items ? this.env.items() : null,
        V = U && U.store,
        a0 = V ? V.def(K) : null;
      return (
        !a0 &&
          V &&
          (this.defHooked ||
            ((this.defHooked = !0), V.onChange((a1) => a1 === "defs" && this.renderUpgrade())),
          V.askDefs([K])),
        a0 ? a0.name : ""
      );
    }
    ["openUpgrade"]() {
      let K = this.menuFor;
      (d(this.menu, !0),
        (this.menuFor = 0),
        !(this.env.readOnly || !(K > 0)) &&
          ((this.upId = K), this.upPanel.setOpen(!0), this.renderUpgrade()));
    }
    ["renderUpgrade"]() {
      if (!this.upPanel.open) return;
      let K = this.rowOf(this.upId);
      if (!K || !(K.lamp > 0)) {
        this.upPanel.setOpen(!1);
        return;
      }
      (this.upCur.replaceChildren(N(K.lampIcon, { itemId: K.lamp })),
        (this.upCurName.textContent = this.itemName(K.lamp)));
      let U = !(K.next > 0);
      (this.upNext.replaceChildren(U ? "" : N(K.nextIcon, { itemId: K.next })),
        (this.upNextName.textContent = U ? "" : this.itemName(K.next)));
      let V = this.env.store.count(K.upItem) || K.upHave,
        a0 = V < K.upNeed;
      (this.upMatFace.replaceChildren(N(K.upIcon, { count: V, gray: U || a0, itemId: K.upItem })),
        (this.upMatText.textContent = U
          ? ""
          : "" + g.upMat + this.itemName(K.upItem) + "\x20" + V + "/" + K.upNeed),
        this.upMatText.classList.toggle("wp-c-red", a0),
        (this.upRateText.textContent = U ? g.upMax : "" + g.upRate + K.upRate + "%"),
        (this.upBtn.disabled = U));
    }
    ["rowOf"](K) {
      let U = this.env.store.nguhanh;
      return (U && U.rows.find((V) => V.id === K)) || null;
    }
    ["setActive"](K) {
      this.active !== K &&
        ((this.active = K),
        d(this.root, !K),
        clearInterval(this.timer),
        K
          ? (this.env.readOnly || this.env.store.requestNguHanh(),
            (this.timer = setInterval(() => this.tick(), 1000)),
            this.render())
          : (this.actPanel.setOpen(!1), this.upPanel.setOpen(!1), d(this.menu, !0)));
    }
    ["clickRow"](K) {
      let U = this.env.store.nguhanh,
        V = this.rowOf(K);
      if (this.env.readOnly || !U || !V || !V.acted || K === U.sel || l("nguhanh.doihanh")) return;
      let a0 = zt(U);
      if (a0 > 0) {
        this.env.notice(g.cooldown + Yt(a0), 0);
        return;
      }
      this.env.confirm.ask(Ue(V), () => this.env.store.nhSwitch(K), {
        title: g.switchTitle,
        okLabel: g.ok,
        cancelLabel: g.cancel,
      });
    }
    ["openActivate"](K) {
      let U = this.rowOf(K);
      if (this.env.readOnly || !U) return;
      this.actId = K;
      let V = this.env.store.count(U.ring) || U.have;
      (this.actItem.replaceChildren(N(U.ringIcon, { count: V, gray: V <= 0, itemId: U.ring })),
        this.actPanel.setOpen(!0));
    }
    ["lampMenu"](K, U) {
      let V = this.rowOf(K);
      if (this.env.readOnly || !V || !(V.lamp > 0)) return;
      (U.stopPropagation(), (this.menuFor = K));
      let [a0, a1] = jt[K];
      (c(this.menu, a0 + 20, a1 + 30), d(this.menu, !1));
    }
    ["unequip"]() {
      (this.menuFor > 0 && this.env.store.nhUnequip(this.menuFor),
        (this.menuFor = 0),
        d(this.menu, !0));
    }
    ["tick"]() {
      let K = this.env.store.nguhanh,
        U = this.env.readOnly ? 0 : zt(K);
      this.timerText.textContent = U > 0 ? g.timer + ":\x20" + Yt(U) : "";
    }
    ["onStore"](K) {
      (K === "nguhanh" || K === "bag" || K === "reset") && this.render();
    }
    ["render"]() {
      if (!this.active) return;
      let K = this.env.store.nguhanh,
        U = !!this.env.readOnly;
      this.intro.textContent = K ? K.intro : "";
      for (let a0 = 1; a0 <= 5; a0++) {
        let a1 = this.rowOf(a0),
          a2 = !!a1 && a1.acted,
          { btn: a3, act: a4 } = this.rows[a0];
        (a3.style.setProperty(
          "--nh-img",
          'url("/art/program526/skin/ui.tse/ui.char.wuxingzhiren.btn.' +
            (a2 ? "liang" : "hui") +
            "." +
            a0 +
            '.png")',
        ),
          a3.style.setProperty(
            "--nh-over",
            'url("/art/program526/skin/ui.tse/ui.char.wuxingzhiren.btn.' +
              (a2 ? "liang" : "hui") +
              "." +
              a0 +
              '.png?state=over")',
          ),
          a3.classList.toggle("is-on", a2),
          d(a4, U || !a1 || a2));
        let a5 = this.lamps[a0];
        if ((d(a5, !K || !K.lamps), a5.replaceChildren(), a1 && a1.lamp > 0)) {
          let a6 = N(a1.lampIcon, { itemId: a1.lamp, inst: a1.lampInst });
          (c(a6, 2, 2), a5.append(a6));
        }
      }
      let V = K ? K.sel : 0;
      (d(this.sel, !(V > 0)),
        V > 0 && c(this.sel, Tt[V][0] - 4, Tt[V][1] - 4),
        (!K || !K.rows.some((a7) => a7.lamp > 0 && a7.id === this.menuFor)) && d(this.menu, !0),
        this.renderUpgrade(),
        this.showCheck.set(!!K && K.show),
        this.showCheck.setEnabled(!U && V > 0),
        this.tick(),
        this.env.tip.hideIfDetached());
    }
  },
  $e = Object.freeze({
    char: "Nhân vật",
    weapon: "Binh khí",
    anqi: "Ám Khí",
    bow: "Cung tiễn",
    xiao: "Ống Tiêu",
    nguhanh: "Ngũ Hành",
    anqiTip: "Hoàn thành nhiệm vụ phụ tuyến cấp 14 có thể nhận được Ám khí",
    bowTip: "Hoàn thành nhiệm vụ phụ tuyến cấp 60 có thể nhận được Cung tên",
    xiaoTip: "Nhân vật đạt cấp 68, được tu luyện chức năng này",
    nguhanhTip: "Đạt cấp 70 sẽ có thể tu luyện Ngũ Hành Nhẫn",
    nguhanhLow: "Người chơi cấp 70 trở lên mới có thể tu luyện Ngũ Hành Nhẫn",
    closed: "Ám Khí tạm chưa mở.",
    notOpen: "Tính năng hiện chưa mở",
    xiaoLow: "Cấp ngài chưa đủ 68, không thể dùng chức năng này",
    viewNone: "Đối phương chưa hoàn thành nhiệm vụ phụ tuyến cấp 14, không thể xem",
    close: "Đóng",
  }),
  _ = $e,
  R = Object.freeze(["anqi", "bow", "xiao", "nguhanh"]),
  We = Object.freeze({ anqi: 14, bow: 60, nguhanh: 70 }),
  Qt = class {
    constructor(K, U = {}) {
      ((this.env = K),
        (this.hooks = U),
        (this.tab = !1),
        (this.lit = !1),
        (this.current = R[0]),
        (this.pages = { anqi: new rt(K), bow: new lt(K), xiao: new gt(K), nguhanh: new mt(K) }),
        (this.host = a("div", "wp-host hidden")),
        this.host.append(a("div", "wp-menu-bar")));
      let V = a("div", "wp-menu");
      this.menuButtons = {};
      for (let a0 of R) {
        let a1 = I("wp-menu-btn", _[a0], () => this.select(a0));
        (K.tip.attach(a1, () => [_[a0 + "Tip"]]), (this.menuButtons[a0] = a1), V.append(a1));
      }
      this.host.append(V);
      for (let a2 of R) this.host.append(this.pages[a2].root);
      (this.mount(), this.select(this.current, !0), this.syncMenu());
    }
    ["mount"]() {
      let K = this.env.ui,
        U = K.querySelector(".cp-char"),
        V = U ? U.querySelector(".cp-body") : null;
      if (((this.shared = !!V), V)) {
        this.frame = U;
        let a2 = a("div", "wp-tabs");
        ((this.charTab = I("wp-tab is-down", _.char, () => this.setTab(!1))),
          (this.weaponTab = I("wp-tab", _.weapon, () => this.enter())),
          a2.append(this.charTab, this.weaponTab),
          V.append(a2, this.host),
          typeof MutationObserver == "function" &&
            new MutationObserver(() => this.sync()).observe(U, {
              attributes: !0,
              attributeFilter: ["class"],
            }));
        return;
      }
      this.frame = a("div", "wp-window hidden");
      let a0 = a("div", "wp-head wp-skin");
      a0.append(
        a("span", "wp-head-text", _.weapon),
        I("wp-close", _.close, () => this.close()),
      );
      let a1 = a("div", "wp-body wp-skin");
      (a1.append(this.host),
        this.frame.append(a0, a1),
        K.append(this.frame),
        (this.tab = !0),
        d(this.host, !1));
    }
    get ["visible"]() {
      return this.tab && !this.frame.classList.contains("hidden");
    }
    ["isOpen"](K) {
      return this.env.store.features[K] !== !1;
    }
    ["levelOf"](K) {
      return K === "xiao" ? this.env.data.props.xiaoLevel || 68 : We[K];
    }
    ["shown"](K) {
      return this.isOpen(K) && this.env.store.attr.level >= this.levelOf(K);
    }
    ["syncMenu"]() {
      for (let K of R) d(this.menuButtons[K], !this.shown(K));
    }
    ["applyFeatures"]() {
      this.syncMenu();
      let K = R.find((U) => this.isOpen(U));
      K ? this.isOpen(this.current) || this.select(K, !0) : this.setTab(!1);
    }
    ["setTab"](K) {
      this.shared &&
        ((this.lit = !1),
        (this.tab = K),
        this.frame.classList.toggle("wp-on", K),
        d(this.host, !K),
        this.charTab.classList.toggle("is-down", !K),
        this.weaponTab.classList.toggle("is-down", K),
        this.sync());
    }
    ["enter"](K) {
      let U = R.filter((a1) => this.isOpen(a1));
      if (U.length === 0) return (this.env.notice(_.notOpen, 0), this.light(), !1);
      let V = K && U.includes(K) ? K : U[0],
        a0 = this.block(V);
      return a0 ? (this.refuse(a0), !1) : (this.select(V, !0), this.setTab(!0), !0);
    }
    ["block"](K) {
      let U = this.env.store;
      return K === "anqi"
        ? U.hidden && U.hidden.have
          ? this.shown("anqi")
            ? null
            : { text: _.closed, recover: !0 }
          : { text: _.anqiTip }
        : K === "bow"
          ? U.bow && U.bow.id > 0
            ? null
            : { text: _.bowTip }
          : K === "nguhanh"
            ? U.attr.level >= this.levelOf("nguhanh")
              ? null
              : { text: _.nguhanhLow }
            : U.attr.level >= this.levelOf("xiao")
              ? null
              : { text: _.xiaoLow };
    }
    ["refuse"](K) {
      (this.env.notice(K.text, 0), !K.recover && !this.tab && this.light());
    }
    ["light"]() {
      if (this.shared) {
        this.lit = !0;
        for (let K of this.weaponTab.parentNode.children)
          K.classList.toggle("is-down", K === this.weaponTab);
        t(this.frame);
      }
    }
    ["unlight"]() {
      ((this.lit = !1),
        this.weaponTab.classList.remove("is-down"),
        [...this.weaponTab.parentNode.children].some((K) => K.classList.contains("is-down")) ||
          (this.tab ? this.weaponTab : this.charTab).classList.add("is-down"));
    }
    ["select"](K, U = !1) {
      if (!(!R.includes(K) || !this.isOpen(K))) {
        if (!U) {
          let V = this.block(K);
          if (V) {
            this.refuse(V);
            return;
          }
        }
        this.current = K;
        for (let a0 of R) this.menuButtons[a0].classList.toggle("is-down", a0 === K);
        this.sync();
      }
    }
    ["sync"]() {
      this.lit && this.frame.classList.contains("hidden") && this.unlight();
      let K = this.visible;
      for (let U of R) this.pages[U].setActive(K && U === this.current);
      K || (this.env.tip.hide(), this.env.confirm.visible && this.env.confirm.answer(!1));
    }
    ["open"](K) {
      if (this.shared)
        (this.frame.classList.contains("hidden") && this.hooks.openChar && this.hooks.openChar(),
          this.enter(K));
      else {
        let U = R.filter((a1) => this.isOpen(a1)),
          V = K && U.includes(K) ? K : U[0],
          a0 = V ? this.block(V) : { text: _.notOpen };
        if (a0) {
          this.env.notice(a0.text, 0);
          return;
        }
        (this.select(V, !0), d(this.frame, !1));
      }
      (u(this.frame) && t(this.frame), this.sync());
    }
    ["close"]() {
      (this.shared || d(this.frame, !0), this.sync());
    }
    ["escape"]() {
      if (this.env.confirm.visible) {
        this.env.confirm.answer(!1);
        return;
      }
      !this.shared && this.visible && this.close();
    }
    ["onStore"](K, U) {
      if (K === "features") {
        this.applyFeatures();
        return;
      }
      ((K.startsWith("hidden") || K === "reset" || K === "bag" || K === "attr") &&
        this.pages.anqi.onStore(K, U),
        (K.startsWith("bow") || K === "reset" || K === "bag" || K === "attr") &&
          this.pages.bow.onStore(K, U),
        (K.startsWith("xiao") || K === "reset" || K === "bag" || K === "attr") &&
          this.pages.xiao.onStore(K, U),
        (K === "nguhanh" || K === "reset" || K === "bag") && this.pages.nguhanh.onStore(K, U),
        (K === "attr" || K === "reset") && this.syncMenu());
    }
    ["render"]() {
      this.visible && this.pages[this.current].render();
    }
  };
export {
  z as a,
  Y as b,
  Q as c,
  _t as d,
  Et as e,
  B as f,
  A as g,
  Lt as h,
  Ht as i,
  Mt as j,
  Rt as k,
  bt as l,
  O as m,
  Pt as n,
  Ut as o,
  ee as p,
  ne as q,
  ie as r,
  se as s,
  tn as t,
  en as u,
  nn as v,
  $t as w,
  Wt as x,
  sn as y,
  on as z,
  hn as A,
  oe as B,
  he as C,
  ae as D,
  re as E,
  an as F,
  qt as G,
  rn as H,
  cn as I,
  pn as J,
  ln as K,
  un as L,
  dn as M,
  ce as N,
  pe as O,
  le as P,
  ue as Q,
  gn as R,
  mn as S,
  fn as T,
  wn as U,
  xn as V,
  bn as W,
  X,
  de as Y,
  ge as Z,
  me as _,
  fe as $,
  vn as aa,
  kn as ba,
  Tn as ca,
  yn as da,
  On as ea,
  Nn as fa,
  Bn as ga,
  we as ha,
  xe as ia,
  In as ja,
  Cn as ka,
  An as la,
  Sn as ma,
  _n as na,
  En as oa,
  Ln as pa,
  Hn as qa,
  Mn as ra,
  Rn as sa,
  Pn as ta,
  Un as ua,
  $n as va,
  Wn as wa,
  ve as xa,
  ke as ya,
  rt as za,
  Oe as Aa,
  _e as Ba,
  lt as Ca,
  Le as Da,
  He as Ea,
  gt as Fa,
  Re as Ga,
  Tt as Ha,
  jt as Ia,
  zt as Ja,
  Yt as Ka,
  Pe as La,
  mt as Ma,
  $e as Na,
  R as Oa,
  Qt as Pa,
};
