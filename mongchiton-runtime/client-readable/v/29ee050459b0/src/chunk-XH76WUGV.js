var m = ["", "Thiếu Lâm", "Toàn Chân", "Cổ Mộ", "Đào Hoa", "Bạch Đà", "Minh Giáo"];
function k(j) {
  let q = j.u8(),
    y = {
      hienTen: (q & 1) !== 0,
      goiY: (q & 2) !== 0,
      tuDongMacDinh: (q & 4) !== 0,
      canh: j.u8(),
      giay: j.u8(),
      place: j.str(),
      time: j.u32(),
      maxHP: Math.max(1, j.i32()),
      people: [],
      fin: 255,
      finHow: 0,
      hits: [],
      srcs: [],
      restN: 0,
      restDmg: 0,
      srcCount: 0,
      total: 0,
      over: 0,
      buffs: [],
    };
  for (let z = j.u8(); z > 0; z--) {
    let A = {
        kind: j.u8(),
        id: j.u32(),
        name: j.str(),
        party: j.u8(),
        level: j.u16(),
        masked: !1,
        self: !1,
      },
      B = j.u8();
    ((A.masked = (B & 1) !== 0), (A.self = (B & 2) !== 0), y.people.push(A));
  }
  ((y.fin = j.u8()), (y.finHow = j.u8()));
  for (let F = j.u8(); F > 0; F--) {
    let G = {
        ago: j.u32(),
        who: j.u8(),
        how: j.u8(),
        skill: j.i32(),
        name: j.str(),
        icon: j.i32(),
        dmg: j.i32(),
        crit: !1,
        mpt: !1,
        hp: 0,
        cap: 0,
      },
      I = j.u8();
    ((G.crit = (I & 1) !== 0), (G.mpt = (I & 2) !== 0), (G.hp = j.i32()), y.hits.push(G));
  }
  for (let J = j.u8(); J > 0; J--) y.srcs.push({ who: j.u8(), dmg: j.u32() });
  ((y.restN = j.u8()),
    (y.restDmg = j.u32()),
    (y.srcCount = j.u8()),
    (y.total = j.u32()),
    (y.over = j.u32()));
  for (let K = j.u8(); K > 0; K--) {
    let L = {
      id: j.i32(),
      icon: j.i32(),
      name: j.str(),
      who: j.u8(),
      skill: j.str(),
      left: j.u32(),
      ctrl: !1,
      cap: 0,
    };
    ((L.ctrl = (j.u8() & 1) !== 0), y.buffs.push(L));
  }
  if (!j.bad && j.left > 0 && j.u8() === y.hits.length + y.buffs.length) {
    for (let M of y.hits) M.cap = j.u16();
    for (let Q of y.buffs) Q.cap = j.u16();
  }
  return j.bad ? null : y;
}
function N(i) {
  return String(Math.round(i)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}
function O(i) {
  return (Math.max(0, i) / 1000).toFixed(1).replace(".", ",");
}
function p(i, j) {
  return Math.round((j * 100) / i.maxHP);
}
function d(i) {
  let j = new Date(i.time * 1000),
    q = (u) => String(u).padStart(2, "0");
  return q(j.getHours()) + ":" + q(j.getMinutes()) + ":" + q(j.getSeconds());
}
function c(j, q) {
  let y = j.people[q];
  if (!y) return "Không rõ";
  if (y.self) return "Chính bạn";
  if (y.name) return y.name;
  if (y.kind !== 1) return "Không rõ";
  let z = 0;
  for (let A = 0; A < q; A++) {
    let B = j.people[A];
    B.kind === 1 && !B.self && !B.name && z++;
  }
  return "Người chơi " + (z < 26 ? String.fromCharCode(65 + z) : String(z + 1));
}
function a(i, j) {
  let q = i.people[j];
  return q
    ? q.kind !== 1
      ? "quái, cấp " + q.level
      : (m[q.party] || "không phái") + ", cấp " + q.level
    : "";
}
function x(i, j) {
  let q = i.people[j];
  return !!q && q.kind === 1 && !q.self && q.id > 0;
}
function g(i) {
  if (i.name) return i.name;
  switch (i.how) {
    case 1:
      return "Hiệu ứng";
    case 2:
      return "Phản đòn";
    case 3:
      return "Đòn phụ (pháo, phản đòn)";
    case 4:
      return "Thú xuất chiến";
  }
  return "Đánh thường";
}
function f(i, j) {
  return j > 0 ? i + " cấp " + j : i;
}
function r(i) {
  return f(g(i), i.cap);
}
function H(i) {
  if (!i.skill) return i.who !== 255 ? "Nguồn: " : "Nguồn: không còn trong cảnh";
  let j = "do " + f(i.skill, i.cap);
  return i.who !== 255 ? j + " của " : j + " (người gây không còn trong cảnh)";
}
function w(i) {
  return i.crit
    ? "bạo kích"
    : i.how === 1
      ? "độc"
      : i.how === 2
        ? "phản đòn"
        : i.how === 4
          ? "thú"
          : "thường";
}
function l(i, j) {
  let q = i.people[j];
  return !!q && q.kind !== 1;
}
function s(i) {
  let j = i.hits[i.hits.length - 1];
  return j && j.how === 1 ? j : null;
}
function E(i) {
  let j = [],
    q = s(i);
  return q
    ? (j.push(
        { t: "Không có người hạ", k: "do" },
        { t: ": chết do hiệu ứng ", k: "" },
        { t: g(q), k: "nhan" },
      ),
      q.who !== 255 &&
        j.push(
          { t: " (của ", k: "" },
          { t: c(i, q.who), k: "ten", who: q.who },
          { t: ",\x20" + a(i, q.who) + ")", k: "mota" },
        ),
      j)
    : i.fin === 255
      ? [{ t: "Không rõ người hạ.", k: "" }]
      : (j.push(
          { t: "Bị ", k: "" },
          { t: c(i, i.fin), k: "ten", who: i.fin },
          { t: "\x20(" + a(i, i.fin) + ")", k: "mota" },
          { t: " hạ", k: "" },
        ),
        j);
}
function D(i) {
  return i.srcCount > 1
    ? "Tổng " + i.srcCount + " nguồn cùng đánh trong " + i.giay + " giây cuối."
    : "";
}
function T(j) {
  let q = j.hits[j.hits.length - 1],
    u = s(j),
    y;
  u
    ? (y =
        "Không có người hạ: chết do " + g(u) + (u.who !== 255 ? " của " + c(j, u.who) + "." : "."))
    : j.fin === 255 || !q
      ? (y = j.fin === 255 ? "Không rõ người hạ." : "Bị " + c(j, j.fin) + " hạ.")
      : j.srcCount > 1
        ? (y = "Bị " + j.srcCount + " nguồn đánh; " + c(j, j.fin) + " kết liễu bằng " + r(q) + ".")
        : (y =
            "Bị " +
            c(j, j.fin) +
            (l(j, j.fin) ? " (quái)" : "") +
            " hạ bằng " +
            r(q) +
            "\x20(" +
            p(j, q.dmg) +
            "% máu).");
  let z = j.buffs.map((A) => A.name).filter(Boolean);
  return {
    l1: y,
    l2: z.length ? "Đang dính: " + z.join(",\x20") + "." : "Không dính hiệu ứng của người khác.",
  };
}
function _(j) {
  if (!j.goiY) return "";
  let q = j.buffs.some((F) => F.id === 57002) || j.hits.some((F) => F.mpt),
    y = j.buffs.find((F) => F.ctrl),
    z = s(j),
    A = j.srcCount;
  if (z && y && /Điểm Huyệt/.test(y.name))
    return "Điểm Huyệt khoá thuốc: dính độc lúc máu thấp thì nhờ đồng đội giải; Đường Môn Dược Ký giảm tỉ lệ trúng độc.";
  if (A >= 5)
    return (
      "Bị " +
      A +
      " nguồn vây: đừng hồi sinh tại chỗ giữa vòng vây (về thành an toàn hơn); gọi đồng đội trước khi vào đám đông."
    );
  if (q)
    return A >= 2
      ? "Bị " +
          A +
          " nguồn đánh cùng lúc và dính Mất Phòng Thủ: các đòn sau nặng hơn, tránh giao tranh giữa đám đông."
      : "Bị Mất Phòng Thủ (Xuyên Thích Tiễn): các đòn sau nặng hơn; giữ khoảng cách với cung thủ, tránh hồi sinh tại chỗ giữa vòng vây.";
  if (A >= 2)
    return "Bị " + A + " nguồn đánh cùng lúc: tránh giao tranh giữa đám đông, lùi về chỗ đồng đội.";
  if (z)
    return "Chết vì độc: lui ra hồi máu sớm khi đang trúng độc; Đường Môn Dược Ký giảm tỉ lệ trúng độc.";
  if (y)
    return (
      "Đang bị khống chế (" + y.name + ") lúc chết: giữ khoảng cách với người có chiêu khống chế."
    );
  if (j.fin !== 255 && l(j, j.fin))
    return "Quái đánh mạnh: lui ra hồi máu khi còn dưới 50% hoặc rủ thêm tổ đội.";
  let B = j.hits[j.hits.length - 1];
  return B && B.crit && B.dmg * 100 >= j.maxHP * 30
    ? "Đòn kết liễu bạo kích lớn: tăng phòng thủ để giảm sát thương nhận vào."
    : "Giữ máu trên 50% khi giao tranh, mang đủ thuốc hồi máu.";
}
function C(i) {
  return d(i) + " · " + i.place;
}
function $(i, j) {
  return j === 1 ? !0 : j === 2 ? !1 : i ? i.tuDongMacDinh : !0;
}
function b(i) {
  let j = i.srcs.map((q) => ({
    who: q.who,
    dmg: q.dmg,
    kill: i.srcCount > 1 && q.who === i.fin && !s(i),
  }));
  return (
    i.restN > 0 && i.restDmg > 0 && j.push({ who: 255, dmg: i.restDmg, kill: !1, rest: i.restN }),
    j
  );
}
var v = Object.freeze([
  {
    phan: "k",
    chu: "Dòng đầu: ai hạ bạn, kèm môn phái và cấp. Bấm tên để Xem tin. Bị nhiều người đánh thì có bảng tổng sát thương theo từng nguồn.",
  },
  {
    phan: "don",
    chu: "Đòn cuối: giờ, chiêu kèm cấp võ công lúc ra đòn, người đánh, sát thương, bạo kích và máu còn lại sau mỗi đòn; bên dưới là hiệu ứng đang dính lúc chết, do chiêu cấp mấy của ai gây ra.",
  },
  { phan: "gy", chu: "Dòng chữ xanh là gợi ý cách kháng cho lần sau." },
  { phan: "tick", chu: "Ô «Tự đóng khi hồi sinh»: bỏ tick thì bảng giữ lại tới khi bấm X." },
]);
function P() {
  return {
    hienTen: !1,
    goiY: !0,
    tuDongMacDinh: !0,
    canh: 0,
    giay: 10,
    place: "Ví dụ",
    time: Math.floor(Date.now() / 1000),
    maxHP: 10000,
    mau: !0,
    people: [
      { kind: 1, id: 0, name: "", party: 2, level: 60, masked: !1, self: !1 },
      { kind: 1, id: 0, name: "", party: 5, level: 58, masked: !1, self: !1 },
    ],
    fin: 0,
    finHow: 0,
    hits: [
      {
        ago: 4200,
        who: 1,
        how: 0,
        skill: 0,
        name: "",
        icon: 0,
        dmg: 2500,
        crit: !1,
        mpt: !1,
        hp: 7500,
      },
      {
        ago: 2100,
        who: 0,
        how: 0,
        skill: 0,
        name: "",
        icon: 0,
        dmg: 3000,
        crit: !1,
        mpt: !1,
        hp: 4500,
      },
      {
        ago: 600,
        who: 0,
        how: 0,
        skill: 0,
        name: "",
        icon: 0,
        dmg: 5200,
        crit: !0,
        mpt: !1,
        hp: 0,
      },
    ],
    srcs: [
      { who: 0, dmg: 8200 },
      { who: 1, dmg: 2500 },
    ],
    restN: 0,
    restDmg: 0,
    srcCount: 2,
    total: 10700,
    over: 700,
    buffs: [],
  };
}
export {
  k as a,
  N as b,
  O as c,
  p as d,
  c as e,
  a as f,
  x as g,
  r as h,
  H as i,
  w as j,
  E as k,
  D as l,
  T as m,
  _ as n,
  C as o,
  $ as p,
  b as q,
  v as r,
  P as s,
};
