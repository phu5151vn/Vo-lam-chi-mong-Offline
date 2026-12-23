import { a as i, b as j, o as k } from "./chunk-3OOPEHBK.js";
var a = Object.freeze({
    取出金币: "Rút Tpoint",
    取出金币1: "Hiện tại bạn có $0 TPoint có thể rút.",
    取出金币2: "Nhập Tpoint cần rút:",
    取出金币3: "Xác nhận rút Tpoint?",
    取出金币5: "Làm mới",
    输入元宝: "Nhập tpoint",
    "您输入的数量超过您拥有的数量，请重新输入！":
      "Bạn đã nhập quá số lượng hiện bạn đang có, hãy nhập lại!",
    确定: "Đồng ý",
    取消: "Hủy",
  }),
  x = 1,
  _ = "Rút TPoint",
  A = "Hướng dẫn",
  P = "Nhập TPoint cần rút:",
  b = "Xác nhận rút TPoint?",
  g = "Vui lòng nhập số TPoint cần rút",
  N = 10,
  u = 2 ** 31 - 1;
function c(m) {
  let n = String(Math.abs(Number(m) || 0)).split(".");
  return ((n[0] = n[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".")), n.join(","));
}
function L(m, o = []) {
  let q = String(m).replace(/\bTpoint\b/g, "TPoint"),
    w = o.filter((y) => y && q.includes(y)).map((y) => y.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  return (w.length ? q.split(new RegExp("(" + w.join("|") + ")")) : [q])
    .map((y, z) => (z % 2 ? y : y.replace(/\d{4,}/g, (B) => c(B))))
    .join("");
}
function W(m) {
  return a["取出金币1"].replace("$0", c(Math.floor(Math.max(0, m))));
}
function f(m) {
  return "Thứ lỗi, số TPoint tối thiểu có thể rút là " + c(m);
}
function D(m) {
  let n = f(m).replace(/^Thứ lỗi, /, "");
  return n.charAt(0).toUpperCase() + n.slice(1);
}
function S(m, o) {
  let q = String(m || "")
      .replace(/[^0-9]/g, "")
      .slice(0, N),
    w = q === "" ? 0 : Number.parseInt(q, 10);
  return (
    (!Number.isFinite(w) || w < 0) && (w = 0),
    w > o && (w = Math.max(0, Math.floor(o))),
    String(Math.min(w, u))
  );
}
function v(m, o, q) {
  let w = Number.parseInt(String(m || "0"), 10) || 0;
  return w <= 0
    ? { error: g }
    : o > 0 && w > o
      ? { error: a["您输入的数量超过您拥有的数量，请重新输入！"] }
      : q > 0 && w < q
        ? { error: f(q) }
        : { confirm: b, amount: w };
}
var h = class {
  constructor(m, o = () => Date.now()) {
    ((this.socket = m),
      (this.now = o),
      (this.state = { available: !1, tpoint: 0, open: !1, min: 0 }),
      (this.askedAt = -1 / 0),
      (this.listeners = []),
      m.on(j.WalletBalance, (q) => {
        let r = k(q);
        if (q.bad) return;
        let w = Number.isFinite(r.tpoint) ? Math.max(0, Math.floor(r.tpoint)) : 0;
        ((this.state = { available: !0, tpoint: w, open: r.open, min: Math.max(0, r.min) }),
          this.emit("balance"));
      }));
  }
  ["onChange"](m) {
    this.listeners.push(m);
  }
  ["emit"](m) {
    for (let o of this.listeners) o(m);
  }
  ["reset"]() {
    ((this.state = { available: !1, tpoint: 0, open: !1, min: 0 }),
      (this.askedAt = -1 / 0),
      this.emit("reset"));
  }
  ["refresh"]() {
    return this.state.available ? (this.socket.send(i.WalletBalance), !0) : !1;
  }
  ["withdraw"](m) {
    return !this.state.available || !Number.isInteger(m) || m <= 0 || m > u
      ? !1
      : (this.socket.send(i.Withdraw, (o) => o.i32(m).u8(x).i32(0)), !0);
  }
};
export {
  a,
  _ as b,
  A as c,
  P as d,
  N as e,
  c as f,
  L as g,
  W as h,
  D as i,
  S as j,
  v as k,
  h as l,
};
