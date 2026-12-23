import { a as d } from "./chunk-JL7FCIEX.js";
import { a as e, b as f, c as g, d as h, e as m, f as n } from "./chunk-6S6PL2M7.js";
import { K as o, L as p, p as r, s, u as t, x as u } from "./chunk-XED3VBF3.js";
var P = 64,
  G = 128;
function D(v, w, x) {
  let J = e("div", "lg-portal-panel " + w, v),
    U = e("div", "lg-portal-title", J);
  (h(U, o.title.url, o.title.slice), (e("span", "lg-portal-title-text", U).textContent = x));
  let Y = e("div", "lg-portal-canvas", J);
  h(Y, o.canvas.url, o.canvas.slice);
  let a0 = e("div", "lg-portal-body", J);
  return { node: J, body: a0 };
}
var V = "••••••••",
  j = 1500,
  I = class {
    constructor(v, x, J, U) {
      typeof x == "string" && (x = { account: x });
      let { node: Y, body: a0 } = D(v, "lg-portal-login", "Đăng Nhập");
      ((this.node = Y), (this.savedAccount = (x && x.savedAccount) || ""));
      let a1 = e("form", "lg-portal-form", a0);
      (a1.setAttribute("autocomplete", "on"), (a1.noValidate = !0), (this.form = a1));
      let a2 = (a5, a6, a7, a8, a9) => {
        let aa = e("label", "lg-portal-field", a1);
        e("span", "lg-portal-label", aa).textContent = a5;
        let ab = e("input", "lg-portal-input", aa);
        return (
          (ab.style.borderImage =
            'url("' +
            o.input.url +
            '") ' +
            o.input.slice.join("\x20") +
            " fill / " +
            o.input.slice.map((ac) => ac + "px").join("\x20") +
            " / 0 stretch"),
          (ab.type = a6),
          (ab.name = a7),
          (ab.maxLength = a9),
          (ab.autocomplete = a8),
          (ab.spellcheck = !1),
          ab.setAttribute("autocapitalize", "none"),
          ab.setAttribute("autocorrect", "off"),
          ab
        );
      };
      ((this.account = a2("Tài khoản", "text", "username", "username", P)),
        (this.password = a2("Mật khẩu", "password", "password", "current-password", G)),
        (this.account.value = (x && x.account) || ""));
      let a3 = e("div", "lg-portal-actions lg-portal-footer", a1);
      ((this.button = n("Đăng nhập", r, a3, () => {})),
        (this.button.type = "submit"),
        (this.rememberBtn = e("button", "lg-portal-remember", a1)),
        (this.rememberBtn.type = "button"),
        this.rememberBtn.setAttribute("role", "checkbox"),
        (this.remember = !!(x && x.remember)),
        (this.rememberArt = e("span", "lg-portal-check", this.rememberBtn)),
        this.rememberArt.setAttribute("aria-hidden", "true"),
        (e("span", "lg-portal-remember-text", this.rememberBtn).textContent = "Lưu mật khẩu"),
        this.paintRemember(),
        this.rememberBtn.addEventListener("click", () => {
          ((this.remember = !this.remember),
            this.paintRemember(),
            this.remember || (this.savedAccount = ""),
            this.paintSaved(),
            U && U(this.remember));
        }),
        (this.error = e("div", "lg-portal-error", a1)),
        this.error.setAttribute("role", "alert"));
      let a4 = () => {
        let a5 = this.account.value.trim(),
          a6 = this.password.value,
          a7 = a6 === "" && this.usesSaved();
        a5 === ""
          ? (this.setError("Vui lòng nhập tên đăng nhập"), this.account.focus())
          : a6 === "" && !a7
            ? (this.setError("Vui lòng nhập mật khẩu"), this.password.focus())
            : this.busy || (this.setError(""), J(a5, a6, { remember: this.remember, saved: a7 }));
      };
      ((this.busy = !1),
        a1.addEventListener("submit", (a5) => {
          (a5.preventDefault(), a4());
        }),
        this.account.addEventListener("input", () => this.paintSaved()),
        this.password.addEventListener("input", () => this.paintSaved()),
        this.paintSaved());
    }
    ["usesSaved"]() {
      return (
        this.remember &&
        this.savedAccount !== "" &&
        this.password.value === "" &&
        this.account.value.trim().toLowerCase() === this.savedAccount.toLowerCase()
      );
    }
    ["paintRemember"]() {
      let v = this.remember;
      ((this.rememberArt.style.backgroundImage =
        'url("' + (v ? o.check.on : o.check.off) + "\x22)"),
        this.rememberBtn.setAttribute("aria-checked", v ? "true" : "false"));
    }
    ["paintSaved"]() {
      let v = this.usesSaved();
      ((this.password.placeholder = v ? V : ""),
        this.password.setAttribute("aria-label", v ? "Mật khẩu (đã lưu trên máy này)" : "Mật khẩu"),
        this.node.classList.toggle("lg-portal-saved", v));
    }
    ["forgetSaved"]() {
      ((this.savedAccount = ""), this.paintSaved());
    }
    ["setError"](v) {
      this.error.textContent = v;
    }
    ["setBusy"](v) {
      ((this.busy = v), (this.button.disabled = v));
    }
    ["clearPassword"]() {
      ((this.password.value = ""), this.paintSaved());
    }
    ["focus"]() {
      (this.account.value === "" ? this.account : this.password).focus();
    }
    ["destroy"]() {
      this.node.remove();
      let v = this.password;
      setTimeout(() => {
        v.value = "";
      }, j);
    }
  },
  W = "Sắp lên H5",
  K =
    "Máy chủ đang được chuyển sang phiên bản H5, dữ liệu nhân vật được giữ nguyên. Trong lúc chờ, đại hiệp vẫn hành tẩu bình thường ở bản PC, hoặc ghé S13 trước.";
function et(v, w = 46) {
  let x = String((v && v.message) || K)
      .replace(/\s+/g, "\x20")
      .trim(),
    J = [];
  for (let U of x.replace(/([.!?]) /g, "$1\n").split("\x0a")) {
    let Y = U;
    for (; Y.length > w;) {
      let a0 = Y.lastIndexOf(",\x20", w);
      ((a0 = a0 > w / 3 ? a0 + 1 : Y.lastIndexOf("\x20", w)),
        a0 <= 0 && (a0 = w),
        J.push(Y.slice(0, a0).trim()),
        (Y = Y.slice(a0).trim()));
    }
    Y && J.push(Y);
  }
  return J;
}
function z(v) {
  return v.state === "open" && (v.ipBypass === "maintenance" || v.ipBypass === "full")
    ? {
        text: v.ipBypass === "full" ? t[4].text : "Bảo Trì",
        color: o.status.bypass,
        open: !0,
        bypass: !0,
      }
    : v.state === "soon"
      ? { text: v.stateText || W, color: o.status.soon, open: !1, soon: !0 }
      : v.state === "maintenance" || v.state === "down"
        ? { text: "Bảo Trì", color: o.status.closed, open: !1 }
        : v.state === "full"
          ? { text: t[4].text, color: t[4].color, open: !1 }
          : v.load === 3
            ? { text: t[3].text, color: t[3].color, open: !0 }
            : v.load === 2
              ? { text: t[2].text, color: t[2].color, open: !0 }
              : { text: t[1].text, color: t[1].color, open: !0 };
}
function O(v, w) {
  let x = (U) =>
      U.id === w ? 0 : U.roles && U.roles.length > 0 ? 1 : U.recommended ? 2 : U.new ? 3 : 4,
    J = (U) =>
      U.roles && U.roles.length > 0 ? Math.max(...U.roles.map((Y) => Y.lastLogin || 0)) : 0;
  return v
    .map((U, Y) => ({ sv: U, i: Y }))
    .sort((U, Y) => x(U.sv) - x(Y.sv) || J(Y.sv) - J(U.sv) || U.i - Y.i)
    .map((U) => U.sv);
}
function R(v) {
  return v.label ? v.label + "\x20" + v.name : v.name;
}
function X(v) {
  let w = v.roles || [];
  if (w.length > 0) {
    let x = w[0],
      J = w.length > 1 ? "  (+" + (w.length - 1) + ")" : "";
    return "Lv" + x.level + "\x20\x20" + x.name + "\x20\x20" + u(x.party).name + J;
  }
  return v.note || "";
}
var S = 292,
  M = 336;
function F(v, w) {
  let x = O(v, w).filter((Y) => Y.id === w || (Y.roles && Y.roles.length > 0)),
    J = new Set(x.map((Y) => Y.id)),
    U = O(v, w).filter((Y) => (Y.recommended || Y.new) && !J.has(Y.id));
  return [
    { title: "Vừa chơi", servers: x },
    { title: "Đề cử", servers: U },
    { title: "Tất cả máy chủ", servers: v.slice() },
  ].filter((Y) => Y.servers.length > 0);
}
function Z(v) {
  let w = (v.roles || []).slice().sort((x, J) => (J.lastLogin || 0) - (x.lastLogin || 0));
  return w.length > 0 ? { role: w[0], more: w.length - 1 } : null;
}
function _(v, w, x) {
  let J = n(v, r, w, x);
  return (
    J.classList.add("lg-portal-small"),
    (J.style.width = o.small.w + "px"),
    (J.style.height = o.small.h + "px"),
    (J.children[0].style.lineHeight = o.small.h + "px"),
    J
  );
}
var H = class {
    constructor(v, x, J) {
      this.handlers = J;
      let { node: U, body: Y } = D(v, "lg-portal-servers", "Chọn Máy Chủ");
      ((this.node = U), (this.node.tabIndex = -1));
      let a0 = e("div", "lg-portal-head", Y);
      if (
        ((e("span", "lg-portal-head-label", a0).textContent = "Tài khoản"),
        (e("span", "lg-portal-account", a0).textContent = x.account),
        x.notice)
      ) {
        let a6 = e("div", "lg-portal-notice", Y);
        (h(a6, o.notice.url, o.notice.slice),
          (e("div", "lg-portal-notice-text", a6).textContent = x.notice));
      }
      let a1 = e("div", "lg-portal-listframe", Y);
      ((a1.style.height = S + "px"),
        (this.viewport = e("div", "lg-portal-list", a1)),
        this.viewport.setAttribute("role", "listbox"),
        this.viewport.setAttribute("aria-label", "Danh sách máy chủ"),
        (this.list = e("div", "lg-portal-list-content", this.viewport)),
        (this.rows = []),
        (this.selected = null));
      let a2 = M - s.width - 4,
        a3 = 0;
      for (let a7 of F(x.servers, x.last)) {
        let a8 = f(e("div", "lg-abs lg-portal-section", this.list), 0, a3, a2, o.section.h);
        (a8.setAttribute("role", "presentation"),
          h(a8, o.section.url, o.section.slice),
          (e("span", "lg-portal-section-text", a8).textContent = a7.title),
          (a3 += o.section.h + o.rowGap));
        for (let a9 of a7.servers)
          (this.addRow(a9, a9.id === x.last, a3, a2), (a3 += o.rowH + o.rowGap));
        a3 += 2;
      }
      (this.rows.length === 0 &&
        (e("div", "lg-portal-empty", this.list).textContent = "Chưa có máy chủ nào mở"),
        (this.contentH = Math.max(0, a3 - o.rowGap - 2)),
        (this.list.style.height = this.contentH + "px"),
        (this.scroll = new d(a1, this.viewport, this.list, { x: M - s.width, y: 0, height: S })),
        this.scroll.update(this.contentH),
        this.scroll.enableDrag(this.viewport));
      let a4 = e("div", "lg-portal-actions lg-portal-actions-row", Y);
      (_("Làm mới", a4, () => J.onRefresh()),
        (this.enterBtn = m(o.enter, "lg-portal-enter", a4, () => this.enter())),
        _("Đổi tài khoản", a4, () => J.onLogout()),
        this.node.addEventListener("keydown", (aa) => this.onKey(aa)));
      let a5 = this.rows.find((aa) => aa.status.open) || this.rows[0];
      a5 && this.select(a5, !1);
    }
    ["addRow"](J, U, Y, a0) {
      let a1 = z(J),
        a2 = e("button", "lg-abs lg-portal-row", this.list);
      (f(a2, 0, Y, a0, o.rowH), (a2.type = "button"), a2.setAttribute("role", "option"));
      let a3 = e("div", "lg-portal-row-bg", a2);
      (h(a3, o.row.tile, o.row.slice), (e("div", "lg-portal-row-name", a2).textContent = R(J)));
      let a4 = e("div", "lg-portal-row-status", a2);
      ((a4.textContent = a1.text),
        (a4.style.color = a1.color),
        a1.open || a2.classList.add("lg-portal-row-closed"));
      let a5 = e("div", "lg-portal-row-sub", a2),
        a6 = Z(J);
      if (a6) {
        let ab = u(a6.role.party),
          ac = g(p(ab.key), "lg-portal-row-icon", a2, ab.name);
        ((ac.style.width = o.icon.w + "px"),
          (ac.style.height = o.icon.h + "px"),
          a2.classList.add("lg-portal-row-hasrole"),
          (e("span", "lg-portal-row-role", a5).textContent = a6.role.name + "  Lv" + a6.role.level),
          a6.more > 0 && (e("span", "lg-portal-row-more", a5).textContent = "+" + a6.more));
      } else J.note && (e("span", "lg-portal-row-note", a5).textContent = J.note);
      let a7 = e("div", "lg-portal-row-tags", a2),
        a8 = [],
        a9 = (ad, ae) => {
          let af = e("span", "lg-portal-badge", a7);
          ((af.textContent = ad), (af.style.color = ae), a8.push(ad));
        };
      (a1.bypass && a9("IP được vào", o.status.bypass),
        U && a9("Vừa chơi", o.badge.last),
        J.recommended && a9("Đề cử", o.badge.recommended),
        J.new && a9("Mới", o.badge.new),
        a2.setAttribute("aria-label", [R(J), a1.text, ...a8, X(J)].filter(Boolean).join(",\x20")));
      let aa = { sv: J, row: a2, bg: a3, status: a1, hover: !1, y: Y };
      (this.rows.push(aa),
        a2.addEventListener("mouseenter", () => {
          ((aa.hover = !0), this.paint(aa));
        }),
        a2.addEventListener("mouseleave", () => {
          ((aa.hover = !1), this.paint(aa));
        }),
        a2.addEventListener("click", () => {
          this.scroll.dragged() ||
            (a1.soon
              ? (this.select(aa, !0), this.enter())
              : this.selected && this.selected.sv.id === J.id
                ? this.enter()
                : this.select(aa, !0));
        }));
    }
    ["paint"](v) {
      let w = !!this.selected && v.sv.id === this.selected.sv.id,
        x = w ? o.row.select : v.hover ? o.row.over : o.row.tile;
      ((v.bg.style.borderImageSource = 'url("' + x + "\x22)"),
        v.row.classList.toggle("selected", w),
        v.row.setAttribute("aria-selected", w ? "true" : "false"));
    }
    ["select"](v, w) {
      this.selected = v;
      for (let J of this.rows) this.paint(J);
      let x = this.scroll.offset;
      (v.y < x
        ? this.scroll.setOffset(v.y - o.section.h - o.rowGap)
        : v.y + o.rowH > x + S && this.scroll.setOffset(v.y + o.rowH - S),
        w && this.handlers.onSelect && this.handlers.onSelect(v.sv));
    }
    ["selectById"](v) {
      let w = this.rows.find((x) => x.sv.id === v);
      return (w && this.select(w, !1), !!w);
    }
    ["onKey"](v) {
      let w = this.rows.indexOf(this.selected);
      if (v.key === "ArrowDown" || v.key === "ArrowUp") {
        let x = v.key === "ArrowDown" ? 1 : -1,
          J = w + x;
        for (
          ;
          J >= 0 &&
          J < this.rows.length &&
          this.selected &&
          this.rows[J].sv.id === this.selected.sv.id;
        )
          J += x;
        let U = this.rows[Math.max(0, Math.min(this.rows.length - 1, J))];
        (U && U.sv.id !== (this.selected && this.selected.sv.id) && this.select(U, !0),
          v.preventDefault());
      } else v.key === "Enter" && (this.enter(), v.preventDefault());
    }
    ["enter"]() {
      this.selected && this.handlers.onEnter(this.selected.sv);
    }
    ["focus"]() {
      this.node.focus();
    }
    ["destroy"]() {
      (this.scroll.destroy(), this.node.remove());
    }
  },
  q = /^v1\.[0-9a-f]{16}\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/,
  ot = {
    reload: "tai-lai",
    gone: "ve-het",
    none: "chua-chon",
    expired: "het-han",
    logout: "dang-xuat",
  };
function rt(v) {
  if (!v) return "";
  let w = typeof v.page == "string" ? v.page.trim() : "";
  if (/^https?:\/\/[^\s/?#]+/i.test(w)) return w.replace(/#.*$/, "");
  let x = typeof v.http == "string" ? v.http.trim().replace(/\/+$/, "") : "";
  return /^https?:\/\/[^\s/?#]+$/i.test(x) || /^https?:\/\/[^\s/?#]+\/[^\s?#]*$/i.test(x)
    ? x + "/"
    : "";
}
function nt(v, w) {
  let x = ["t=" + encodeURIComponent(w.ticket), "s=" + Math.trunc(Number(w.server) || 0)];
  return (
    Number.isInteger(w.no) && w.no > 0 && x.push("n=" + w.no),
    Number.isFinite(w.wallet) && w.wallet > 0 && x.push("w=" + Math.trunc(w.wallet)),
    v.replace(/#.*$/, "") + "#" + x.join("&")
  );
}
function it(v) {
  if (typeof v != "string" || v.length < 4 || v.length > 2400) return null;
  let w = new URLSearchParams(v.replace(/^#/, "")),
    x = w.get("t") || "";
  if (x.length > 1024 || !q.test(x)) return null;
  let J = Number(w.get("s")),
    U = Number(w.get("w")),
    Y = Number(w.get("n"));
  return {
    ticket: x,
    server: Number.isInteger(J) && J >= 0 ? J : -1,
    no: Number.isInteger(Y) && Y > 0 && Y < 1000000 ? Y : 0,
    wallet: Number.isInteger(U) && U > 0 && U < 1000000000000 ? U : 0,
  };
}
function lt(v, w = "", x = "") {
  let J = v;
  try {
    J = new URL(v, x || void 0).href;
  } catch {
    J = v;
  }
  return ((J = J.replace(/#.*$/, "")), w ? J + "#" + w : J);
}
var Q = /[\u0000-\u001f\u007f]/;
function at(v, w) {
  return "?username=" + encodeURIComponent(String(v || "")) + "&srv=" + Math.trunc(Number(w) || 0);
}
function ct(v, w) {
  let x = new URLSearchParams(String(w || "").replace(/^\?/, ""));
  (x.delete("username"), x.delete("srv"));
  let J = x.toString();
  return String(v || "/") + (J ? "?" + J : "");
}
function ht(v) {
  if (typeof v != "string" || v.length < 10 || v.length > 400) return null;
  let w = new URLSearchParams(v.replace(/^\?/, "")),
    x = w.get("username") || "",
    J = Number(w.get("srv"));
  return x === "" || x.length > 64 || Q.test(x) || !Number.isInteger(J) || J < 1 || J > 999999
    ? null
    : { username: x, srv: J };
}
export {
  I as a,
  et as b,
  z as c,
  O as d,
  R as e,
  X as f,
  H as g,
  ot as h,
  rt as i,
  nt as j,
  it as k,
  lt as l,
  at as m,
  ct as n,
  ht as o,
};
