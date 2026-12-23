import { d as f, h } from "./chunk-LWTARIF6.js";
import { x as i } from "./chunk-XED3VBF3.js";
var g = null,
  y = [];
function v(k) {
  ((g = k), y.splice(0).forEach((l) => l(k)));
}
function D(k) {
  return g
    ? Promise.resolve(g)
    : new Promise((l) => {
        let m = setTimeout(() => l(null), k);
        y.push((o) => {
          (clearTimeout(m), l(o));
        });
      });
}
var C = "https://id.tpl.vn/register?utm_source=MCT",
  w = 5,
  E = 5,
  _ = w * E;
function b(k) {
  return k.slice().sort((l, m) => (l.no || 1000000000) - (m.no || 1000000000) || l.id - m.id);
}
function O(s, z = s) {
  let A = new Map(z.filter((N) => !N.mergedInto).map((N) => [N.id, N])),
    B = (N) => (N.mergedInto && A.has(N.mergedInto) ? N.mergedInto : N.id),
    F = new Map();
  for (let N of z) F.set(B(N), (F.get(B(N)) || []).concat(N));
  let G = new Map();
  for (let Q of s) {
    let R = B(Q);
    if (!G.has(R)) {
      let V = F.get(R) || [Q],
        X = V.length > 1,
        Z = V.map((a2) => a2.id - 999)
          .filter((a2) => a2 > 0)
          .sort((a2, a3) => a2 - a3),
        a0 = Z.length > 2 && Z[Z.length - 1] - Z[0] + 1 === Z.length,
        a1 = X
          ? Z.length === 2 && Z[1] - Z[0] === 1
            ? "S" + Z[0] + " + S" + Z[1] + " đã gộp"
            : a0
              ? "S" + Z[0] + "–S" + Z[Z.length - 1] + " đã gộp, chơi chung một máy"
              : Z.length
                ? Z.map((a2) => "S" + a2).join(",\x20") + " đã gộp"
                : "đã gộp"
          : "";
      G.set(R, {
        gop: X,
        tieuDe: X ? "Cụm " + ((A.get(R) || Q).name || L(R)) : "",
        phu: a1,
        may: [],
      });
    }
    G.get(R).may.push(Q);
  }
  let I = [...G.values()],
    J = I.filter((a2) => !a2.gop);
  return J.length === 0 || ![...F.values()].some((a2) => a2.length > 1)
    ? I
    : [
        ...I.filter((a2) => a2.gop),
        {
          gop: !1,
          moi: !0,
          tieuDe: "Máy chủ mới",
          phu: "chưa gộp",
          may: J.flatMap((a2) => a2.may),
        },
      ];
}
function H(k) {
  let l = [[]],
    m = 0;
  for (let o of O(b(k)))
    (m > 0 && m + o.may.length > _ && (l.push([]), (m = 0)),
      l[l.length - 1].push(o),
      (m += o.may.length));
  return l;
}
var $ = "IP được vào";
function T(k) {
  return k.state === "open" && (k.ipBypass === "maintenance" || k.ipBypass === "full")
    ? { text: k.ipBypass === "full" ? "Đầy" : "Bảo Trì", kind: "bypass", open: !0, bypass: !0 }
    : k.state === "soon"
      ? { text: k.stateText || "Sắp lên H5", kind: "soon", open: !1, soon: !0 }
      : k.state === "maintenance" || k.state === "down"
        ? { text: "Bảo Trì", kind: "closed", open: !1 }
        : k.state === "full"
          ? { text: "Đầy", kind: "full", open: !1 }
          : k.load === 3
            ? { text: "Đông", kind: "busy", open: !0 }
            : k.load === 2
              ? { text: "Khá", kind: "mid", open: !0 }
              : { text: "Nhanh", kind: "fast", open: !0 };
}
function W(k) {
  return (k.roles || [])
    .slice()
    .sort((l, m) => (m.lastLogin || 0) - (l.lastLogin || 0))
    .map((l) => {
      let m = i(l.party);
      return {
        name: String(l.name || ""),
        level: Math.max(1, Number(l.level) || 1),
        party: m.name,
        key: m.key,
        server: Number(l.server) || k.id,
      };
    });
}
function L(k) {
  return k >= 1000 ? "S" + (k - 999) : "";
}
function K(k, l) {
  let m = [];
  return (
    k.id === l && m.push({ text: "Vừa chơi", kind: "last" }),
    k.new && m.push({ text: "Mới", kind: "new" }),
    k.recommended && m.push({ text: "Đề cử", kind: "hot" }),
    k.internal && m.push({ text: "Nội bộ", kind: "inner" }),
    m
  );
}
function U(k, l) {
  let m = f(k, l);
  return m.find((o) => o.id === l && T(o).open) || m.find((o) => T(o).open) || m[0] || null;
}
var M = "Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại.",
  P = "Đã đăng xuất. Nhân vật đã được lưu.";
function j(k) {
  switch (String(k || "").replace(/^#/, "")) {
    case h.reload:
      return "Thẻ game vừa được tải lại nên phải vào lại máy chủ. Hãy chọn máy chủ rồi bấm Vào game.";
    case h.gone:
      return "Vé vào máy chủ đã hết hạn hoặc đã được dùng. Hãy chọn máy chủ lại.";
    case h.none:
      return "Hãy đăng nhập và chọn máy chủ để vào game.";
    case h.expired:
      return M;
    case h.logout:
      return P;
    default:
      return "";
  }
}
var q = {
  noAccount: "Vui lòng nhập tên đăng nhập",
  noPassword: "Vui lòng nhập mật khẩu",
  success: "Đăng nhập thành công",
};
function Y(k) {
  switch (k.kind) {
    case "closed":
      return "Server đang bảo trì, vui lòng thử lại sau!";
    case "full":
      return "Xin lỗi server quá tải, vui lòng thử lại sau!";
    default:
      return "Server không thể đăng nhập, vui lòng thử lại sau.";
  }
}
export {
  v as a,
  D as b,
  C as c,
  b as d,
  O as e,
  H as f,
  $ as g,
  T as h,
  W as i,
  K as j,
  U as k,
  M as l,
  j as m,
  q as n,
  Y as o,
};
