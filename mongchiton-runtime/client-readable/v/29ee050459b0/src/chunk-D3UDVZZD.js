import { x as e } from "./chunk-DUIZS5LM.js";
function xt(E, a0) {
  let a1 = E.i32(),
    a2 = E.i32(),
    a3 = E.i32(),
    a4 = E.u8(),
    a5 = E.u8(),
    a6 = E.u8(),
    a7 = E.f64(),
    a8 = E.f64(),
    a9 = E.f64(),
    aa = (a4 & 8) !== 0,
    ab = aa ? 0 : a9,
    ac = aa ? a9 : 0,
    ad = a7 > 0 ? a7 : 0;
  return {
    id: a1,
    icon: a2,
    effect: a3,
    flags: a4,
    status: a5,
    group: a6,
    at: a0,
    span: ad,
    endAt: ad > 0 ? a0 + ad : 0,
    total: a8,
    value: ab,
    stacks: ac,
  };
}
var l = Object.freeze({
    天: "ngày",
    时: " giờ",
    分: "Phút",
    秒: " giây",
    "佩戴部位\x20\x20\x20武器": "Vị trí   Vũ khí",
    "装备阶数\x20\x20\x20唯一": "Cấp trang bị   Duy nhất",
    "使用等级\x20\x20\x20不限": "Cấp sử dụng   không ",
    "门派限制\x20\x20\x20不限": "Giới hạn phái   Không",
    游龙之刃描述:
      "Người đời chỉ biết Du Long Đao có từ thượng cổ, được luyện từ huyền thiết và nội đơn của thần thú, không ai biết rõ lai lịch thực sự của nó. Truyền thuyết đồn rằng: Du long xuất thế, thiên địa vạn biến, tranh đoạt vương giả.",
    "耐久度\x20\x20\x20\x20\x20永不磨损": "Độ bền     Vĩnh viễn",
    "强化等级\x20\x20\x20无法锻造": "Cấp cường hóa   Không thể rèn",
    基本属性: "Thuộc tính cơ bản",
    攻击: "Công",
    防御: "Phòng",
    暴击: "Bạo",
    闪避: "Né",
    特殊属性: "Thuộc tính đặc biệt",
    "【王威】：战斗时有额外5%的几率打出3倍暴击伤害":
      "[Vương Uy]: Đòn bạo kích của người cầm đao gây 160% sát thương (bạo kích thường 150%)",
    "【臣服】：战斗时有额外5%的几率将对手从坐骑上击落":
      "[Thần Phục]: Mỗi đòn đánh có xác suất 5% khiến đối thủ rơi khỏi thú cưỡi (Hổ Dực kháng 50%)",
    "ItemTipData#剩余时间": "Thời gian chờ: ",
    "ItemTipData#剩余加成时间": "Thời gian thêm còn",
    "ItemTipData#剩余储量": "Còn lại: ",
    "ItemTipData#失效时间": "Có hiệu lực đến: ",
    游龙之刃冷却: "[Hồi chiêu]:   30 giây (chỉ áp cho [Thần Phục])",
  }),
  y = "Hiện BUFF",
  C = "Mở dòng BUFF",
  N = "Ẩn BUFF",
  A = "Đã nhận trạng thái tăng thêm",
  M = "Trạng thái chưa nhận",
  G = l["ItemTipData#剩余时间"],
  V = l["ItemTipData#剩余储量"],
  Y = l["ItemTipData#失效时间"],
  $ = l["天"],
  j = l["时"],
  q = l["分"],
  z = l["秒"],
  v = "#ffe21d",
  x = "#ffffff",
  g = "#ff0000",
  Z = "#9933fa",
  U = "#ff9912",
  S = { 1: { label: "Khống chế", color: "#ff4040" }, 2: { label: "Bất lợi", color: "#ff9912" } },
  J = "Tác dụng:",
  Q = "Nguồn: ",
  tt = "Cách giải / kháng:",
  ot = "Thời gian hồi chiêu: ",
  R = "Còn lại: ",
  et = 3,
  nt = 4200;
function it(f) {
  let p = Math.max(0, Math.floor(f)),
    r = Math.floor(p / 86400),
    u = Math.floor((p % 86400) / 3600),
    E = Math.floor(((p % 86400) % 3600) / 60),
    I = Math.floor(((p % 86400) % 3600) % 60),
    K = "";
  return (
    r > 0 && (K += r + $),
    u > 0 && (K += u + j),
    E > 0 && (K += E + q),
    I > 0 && (K += I + z),
    K
  );
}
function st(f) {
  let h = f.getMinutes();
  return (
    f.getDate() +
    "-" +
    (f.getMonth() + 1) +
    "-" +
    f.getFullYear() +
    "\x20\x20" +
    f.getHours() +
    ":" +
    (h < 10 ? "0" + h : h)
  );
}
function D(f, p, u, E, I) {
  if (I && S[I.cat]) return ct(f, p, u, I);
  let K = [];
  if ((p && K.push({ text: p.desc || "", color: x }), f)) {
    f.note && K.push({ text: f.note, color: g });
    let a0 = f.endAt > 0 ? f.endAt - u : 0,
      a1 = f.group === et;
    (!a1 && (f.flags & 1) !== 0 && a0 >= 1000 && K.push({ text: G + it(a0 / 1000), color: x }),
      f.value > 0 && K.push({ text: V + f.value, color: x }),
      a1 && a0 > 0 && K.push({ text: Y + st(new Date(E + a0)), color: g }));
  }
  return { name: p ? p.name : "", lines: K };
}
function P(f) {
  let p = x,
    r = S[f.cat],
    u = [
      { text: "[" + r.label + "]", color: r.color },
      { text: J, color: v },
    ];
  for (let K of String(f.effect || "").split("\x0a")) K && u.push({ text: "•\x20" + K, color: p });
  let E = [],
    I = String(f.cure || "")
      .split("\x0a")
      .filter((a0) => a0);
  if (I.length > 0) {
    E.push({ text: tt, color: v });
    for (let a0 of I) E.push({ text: "•\x20" + a0, color: p });
  }
  return { cat: r, head: u, tail: E };
}
function B(f, h) {
  let i = f && f.endAt > 0 ? f.endAt - h : 0;
  return f && (f.flags & 1) !== 0 && i >= 1000 ? R + b(i / 1000) : "";
}
function ct(f, u, E, I) {
  let { cat: K, head: a0, tail: a1 } = P(I),
    a2 = [...a0];
  if (f) {
    (f.from && a2.push({ text: Q + f.from, color: x }),
      f.note && a2.push({ text: f.note, color: g }));
    let a3 = B(f, E);
    a3 && a2.push({ text: a3, color: g, kind: "left" });
  }
  return (a2.push(...a1), { name: I.name || (u ? u.name : ""), lines: a2, nameColor: K.color });
}
function b(f) {
  let h = Math.max(0, Math.floor(f)),
    i = [];
  for (let [p, r] of [
    [Math.floor(h / 3600), "giờ"],
    [Math.floor((h % 3600) / 60), "phút"],
    [h % 60, "giây"],
  ])
    p > 0 && i.push(p + "\x20" + r);
  return i.length > 0 ? i.join("\x20") : "0 giây";
}
function mt(f, p, u, E) {
  if (!f || !S[f.cat]) return null;
  let { cat: I, head: K, tail: a0 } = P(f),
    a1 = u > 0 ? [{ text: ot + b(Math.round(u / 1000)), color: x }] : [];
  return [{ text: f.name || p, color: I.color }, ...K, ...a1, { text: R + b(E), color: g }, ...a0];
}
function k(f, h) {
  return f === nt && h.name ? ht(h.name) : [{ text: h.name, color: h.nameColor || v }, ...h.lines];
}
function ht(f) {
  let h = x;
  return [
    { text: f, color: Z, kind: "title" },
    { text: "", color: h, kind: "gap" },
    { text: l["佩戴部位   武器"], color: h },
    { text: l["装备阶数   唯一"], color: h },
    { text: l["使用等级   不限"], color: h },
    { text: l["门派限制   不限"], color: h },
    { text: l["游龙之刃描述"], color: h, kind: "desc" },
    { text: l["耐久度     永不磨损"], color: h },
    { text: l["强化等级   无法锻造"], color: h },
    { text: l["基本属性"], color: U },
    { text: "\x20\x20" + l["攻击"] + "+500", color: h },
    { text: "\x20\x20" + l["防御"] + "+250", color: h },
    { text: "\x20\x20" + l["暴击"] + "+100", color: h },
    { text: "\x20\x20" + l["闪避"] + "+100", color: h },
    { text: l["特殊属性"], color: U },
    { text: "\x20\x20" + l["【王威】：战斗时有额外5%的几率打出3倍暴击伤害"], color: h },
    { text: "\x20\x20" + l["【臣服】：战斗时有额外5%的几率将对手从坐骑上击落"], color: h },
    { text: "\x20\x20" + l["游龙之刃冷却"], color: h },
  ];
}
var T = 5,
  w = 37,
  _ = 40,
  ft = 3,
  L = 35,
  lt = 5,
  pt = 120,
  at = 103,
  H = [6001, 6003, 4100, 3001, 4200],
  dt = [3001, 3002, 3003, 3101, 3102, 3103],
  F = "icons",
  m = "list",
  X = "none";
function a(f, h, i) {
  let p = document.createElement(f);
  return ((p.className = h), i !== void 0 && (p.textContent = i), p);
}
function ut(f) {
  return e("/res/data/ico_jpg/icon_" + f + ".jpg");
}
function Tt(f, h, i) {
  typeof f.style.setProperty == "function" ? f.style.setProperty(h, i) : (f.style[h] = i);
}
var W = class {
  constructor(f, h) {
    ((this.store = h),
      (this.mode = F),
      (this.rev = -1),
      (this.textRev = -1),
      (this.faces = []),
      (this.hover = null),
      (this.root = a("div", "buff-root")));
    let o = a("div", "buff-mask");
    ((this.icons = a("div", "buff-icons")),
      (this.list = a("div", "buff-list")),
      (this.listBody = a("div", "buff-list-body")),
      this.list.append(this.listBody),
      o.append(this.icons, this.list),
      (this.toggle = a("button", "buff-toggle")),
      (this.toggle.type = "button"),
      this.toggle.setAttribute("aria-label", "BUFF"),
      (this.menu = a("div", "buff-menu hidden")));
    let p = (u, E) => {
      let I = a("button", "buff-btn2", u);
      ((I.type = "button"),
        I.addEventListener("click", () => {
          (I.blur(), this.menu.classList.add("hidden"), this.setMode(E));
        }),
        this.menu.append(I));
    };
    (p(y, F),
      p(C, m),
      p(N, X),
      this.toggle.addEventListener("click", () => {
        (this.toggle.blur(), this.menu.classList.toggle("hidden"));
      }),
      (this.tip = a("div", "buff-tip hidden")),
      this.root.append(o, this.toggle, this.menu));
    let r = f.querySelector(".minimap-panel");
    (r
      ? r.appendChild(this.root)
      : (this.root.classList.add("buff-root-float"), f.appendChild(this.root)),
      f.appendChild(this.tip),
      this.setMode(F),
      (this.leftTimer = setInterval(() => {
        this.hover && !this.tip.classList.contains("hidden") && this.tickLeft(performance.now());
      }, 1000)));
  }
  ["setMode"](f) {
    if (
      ((this.mode = f),
      this.root.classList.toggle("is-list", f === m),
      this.root.classList.toggle("is-none", f === X),
      f === m)
    ) {
      for (let h of H) this.store.ask(h);
    }
    this.hideTip();
  }
  ["sync"]() {
    let f = this.store;
    if (this.rev === f.selfRev && this.textRev === f.textRev) return;
    ((this.rev = f.selfRev), (this.textRev = f.textRev));
    let o = this.hover ? this.hover.id : 0,
      u = this.hover ? this.hover.entry !== null : !1;
    ((this.faces.length = 0),
      (this.hover = null),
      (this.icons.textContent = ""),
      (this.listBody.textContent = ""));
    let E = f.bar.filter((a2) => (a2.flags & 4) !== 0);
    E.forEach((a2, a3) => {
      let a4 = this.face(a2, a2.id, a2.icon, !1);
      ((a4.node.style.left = (a3 % T) * w + "px"),
        (a4.node.style.top = Math.floor(a3 / T) * w + "px"),
        this.icons.append(a4.node));
    });
    let I = Math.ceil(E.length / T);
    this.listBody.append(this.title(A, 5));
    for (let a2 = 0; a2 < I * T; a2++)
      this.listBody.append(this.slot((a2 % T) * _ + 5, Math.floor(a2 / T) * _ + 25));
    E.forEach((a3, a4) => {
      let a5 = this.face(a3, a3.id, a3.icon, !1);
      ((a5.node.style.left = (a4 % T) * _ + 7 + "px"),
        (a5.node.style.top = Math.floor(a4 / T) * _ + 27 + "px"),
        this.listBody.append(a5.node));
    });
    let K = 25 + (I > 0 ? (I - 1) * _ + 39 : 0);
    this.listBody.append(this.title(M, K));
    let a0 = f.own.some((a3) => dt.includes(a3.id)),
      a1 = H.filter((a3) => (a3 === 3001 ? !a0 : !f.own.some((a4) => a4.id === a3)));
    for (let a3 = 0; a3 < T; a3++) this.listBody.append(this.slot(a3 * _ + 5, K + 25));
    if (
      (a1.forEach((a4, a5) => {
        let a6 = f.texts.get(a4),
          a7 = this.face(null, a4, a6 ? a6.icon : 0, !0);
        ((a7.node.style.left = a5 * _ + 7 + "px"),
          (a7.node.style.top = K + 27 + "px"),
          this.listBody.append(a7.node));
      }),
      (this.list.style.height = K + 75 + "px"),
      o !== 0)
    ) {
      let a4 = this.faces.find((a5) => a5.id === o && (a5.entry !== null) === u && this.shown(a5));
      a4 ? ((this.hover = a4), this.fillTip(performance.now())) : this.hideTip();
    }
  }
  ["shown"](f) {
    let h = f.node.parentNode === this.listBody;
    return this.mode === m ? h : this.mode === F && !h;
  }
  ["title"](f, h) {
    let i = a("div", "buff-title", f);
    return ((i.style.top = h + "px"), i);
  }
  ["slot"](f, h) {
    let i = a("div", "buff-slot");
    return ((i.style.left = f + "px"), (i.style.top = h + "px"), i);
  }
  ["face"](f, o, u, E) {
    let I = a("div", E ? "buff-face is-gray" : "buff-face");
    if (u > 0) {
      let a1 = a("img", "buff-face-img");
      ((a1.alt = ""), (a1.draggable = !1), (a1.src = ut(u)), I.append(a1));
    }
    let K = a("div", "buff-cd");
    (I.append(K), f && f.stacks > 0 && I.append(a("div", "buff-stack", String(f.stacks))));
    let a0 = { node: I, cd: K, entry: f, id: o };
    return (
      this.faces.push(a0),
      I.addEventListener("mouseenter", () => this.showTip(a0)),
      I.addEventListener("mouseleave", () => {
        this.hover === a0 && this.hideTip();
      }),
      a0
    );
  }
  ["tick"](f) {
    this.sync();
    for (let h of this.faces) {
      let o = h.entry,
        p = 0;
      o &&
        o.span > 0 &&
        o.endAt > f &&
        (o.flags & 1) !== 0 &&
        o.group !== ft &&
        (p = Math.min(1, (o.endAt - f) / o.span));
      let r = p > 0 ? p.toFixed(3) : "0";
      h.cdText !== r && ((h.cdText = r), Tt(h.cd, "--cd", r));
    }
  }
  ["describe"](f, h) {
    return D(f.entry, this.store.texts.get(f.id), h, Date.now(), this.store.tips.get(f.id));
  }
  ["showTip"](f) {
    ((this.hover = f), this.fillTip(performance.now()));
  }
  ["hideTip"]() {
    ((this.hover = null), (this.tipKey = ""), this.tip.classList.add("hidden"));
  }
  ["fillTip"](f) {
    let o = this.hover,
      p = this.store.texts.get(o.id),
      u = D(o.entry, p, f, Date.now(), this.store.tips.get(o.id));
    if (!u.name) {
      this.tip.classList.add("hidden");
      return;
    }
    let E = k(o.id, u),
      I = o.id + "\x0a" + E.map((K) => K.text).join("\x0a");
    if (I !== this.tipKey) {
      ((this.tipKey = I), (this.tip.textContent = ""));
      let K = this.tip;
      (E.findIndex((a0) => a0.kind === "desc") > 0 &&
        ((K = a("div", "buff-tip-top")), (K.style.minHeight = at + "px"), this.tip.append(K)),
        E.forEach((a0, a1) => {
          let a2 = a1 === 0 ? "buff-tip-row buff-tip-name" : "buff-tip-row buff-tip-line",
            a3 = a("div", a0.kind === "title" ? a2 + " buff-tip-title" : a2, a0.text);
          if (
            ((a3.style.color = a0.color),
            a0.kind === "left" && a3.classList.add("buff-tip-left"),
            a0.kind === "desc")
          ) {
            ((K = this.tip), K.append(a3, a("div", "buff-tip-rule")));
            return;
          }
          K.append(a3);
        }));
    }
    (this.tip.classList.remove("hidden"), this.placeTip(o.node), this.tickLeft(f));
  }
  ["tickLeft"](f) {
    let h = this.hover,
      i = h && this.tip.querySelector(".buff-tip-left");
    if (!i) return;
    let o = B(h.entry, f);
    o ? i.textContent !== o && (i.textContent = o) : ((this.tipKey = ""), this.fillTip(f));
  }
  ["placeTip"](o) {
    let u = this.tip.offsetWidth || 0,
      E = this.tip.offsetHeight || 0,
      I = typeof window < "u" ? window.innerWidth : 0,
      K = typeof window < "u" ? window.innerHeight : 0,
      a0 =
        typeof o.getBoundingClientRect == "function"
          ? o.getBoundingClientRect()
          : { left: 0, top: 0 },
      a1 = Math.round(a0.left),
      a2 = Math.round(a0.top),
      a3 = I > 0 && u > I - a1 - L ? a1 - u : a1 + L,
      a4 = K > 0 && E > K - a2 - L ? a2 - E : a2 + lt;
    (a4 < 0 && (a4 = pt),
      K > 0 && a4 + E > K && (a4 = Math.max(0, K - E)),
      (this.tip.style.left = a3 + "px"),
      (this.tip.style.top = a4 + "px"));
  }
};
export { xt as a, l as b, A as c, D as d, B as e, mt as f, k as g, ut as h, W as i };
