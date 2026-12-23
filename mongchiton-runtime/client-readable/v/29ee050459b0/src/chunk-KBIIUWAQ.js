var h =
    '<P ALIGN="left"><FONT FACE="Arial" SIZE="12" COLOR="#9ef802" LETTERSPACING="0" KERNING="1">',
  c = (j) => String(j).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"),
  o = (j, k) =>
    h + (j && k ? '<FONT COLOR="' + k + "\x22>" + c(j) + "</FONT>" : c(j || "")) + "</FONT></P>",
  i = (j, k) =>
    String(j)
      .split(/\r?\n/)
      .map((q) => o(q, k))
      .join("");
function l(j, k) {
  return "<HTML><BODY>" + p(j, k) + g(k) + "</BODY></HTML>";
}
function p(j, k) {
  return (
    (k.start > 0 && k.end > 0 ? o(k.timeText, "#ff00ff") + o("") : "") +
    o("◆\x20" + j + "\x20◆", "#ff9900")
  );
}
var g = (j) => (!j.desc && j.howTo ? o("") : "") + a(j),
  d = Object.freeze({
    label: "MÃ:",
    fill: "Điền mã",
    copy: "Sao chép",
    tip: "Chạm / bấm để điền mã vào ô Mã số",
  }),
  u = Object.freeze({ stamp: "ĐÃ NHẬN", tick: "✓", note: "Đã nhận thưởng, không nhận lại được" });
function x(j) {
  if (!(j > 0)) return "";
  let k = new Date(j * 1000),
    q = (s) => String(s).padStart(2, "0");
  return (
    "Nhận lúc " +
    q(k.getHours()) +
    ":" +
    q(k.getMinutes()) +
    " ngày " +
    q(k.getDate()) +
    "/" +
    q(k.getMonth() + 1) +
    "/" +
    k.getFullYear()
  );
}
function a(j) {
  let k = j.desc ? i(j.desc, "#ffcc00") : "";
  return (
    j.howTo && (k += (j.desc ? o("") : "") + o("► Cách nhận", "#6699ff") + i(j.howTo, "")),
    k
  );
}
var O = (j) => j.id === 0,
  T = "Phần thưởng đang được che để tạo bất ngờ — sẽ hiện khi có người đầu tiên nhập đúng mã.",
  m = Object.freeze([
    { text: "Phần thưởng bí ẩn\n", tone: "is-yellow" },
    {
      text: "Quà được che để tạo bất ngờ. Khi người đầu tiên nhập đúng mã, phần thưởng sẽ hiện cho mọi người.",
    },
  ]),
  N = (j) => j.end > 0 || j.start > j.now,
  $ = Object.freeze({
    [-1]: "gf-copper",
    [-2]: "gf-tpoint",
    [-3]: "gf-tpoint-locked",
    [-4]: "gf-exp",
  });
function C(j) {
  let k = (q) => String(q).replace(".", ",");
  return j >= 1000000000 && j % 100000000 === 0
    ? k(j / 1000000000) + "tỷ"
    : j >= 1000000 && j % 10000 === 0
      ? k(j / 1000000) + "tr"
      : String(j);
}
function E(j, k = !1) {
  let q = j % 24 === 0 ? j / 24 + " ngày" : j + " giờ";
  return (k ? "Thú cưỡi có hạn" : "Có hạn") + "\x20" + q + " (tính từ lúc nhận)";
}
function f(j) {
  let k = Math.max(0, Math.floor(j)),
    q = Math.floor(k / 86400),
    s = [Math.floor((k % 86400) / 3600), Math.floor((k % 3600) / 60), k % 60]
      .map((v) => String(v).padStart(2, "0"))
      .join(":");
  return q > 0 ? q + " ngày " + s : s;
}
function M(j, k) {
  return j.start > k
    ? "Bắt đầu sau: " + f(j.start - k)
    : j.end > 0
      ? j.end > k
        ? "Còn lại: " + f(j.end - k)
        : "Đã kết thúc"
      : "";
}
export {
  l as a,
  p as b,
  g as c,
  d,
  u as e,
  x as f,
  a as g,
  O as h,
  T as i,
  m as j,
  N as k,
  $ as l,
  C as m,
  E as n,
  f as o,
  M as p,
};
