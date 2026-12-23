import { A as e, x as j } from "./chunk-DUIZS5LM.js";
var a = j("/art/program526/skin/skin.tse/"),
  i = j("/art/program526/skin/ui.tse/"),
  f = a + "ui.button.close",
  x = a + "ui.button.hide",
  N = i + "ui.main.button.send",
  _ = i + "ui.main.button.biaoqing",
  l = [
    "Ôm quyền chào",
    "Cầm kiếm múa",
    "Uống rượu say",
    "Cười lăn",
    "Ngủ zzz",
    "Vỗ tay",
    "Cờ trắng đầu hàng",
    "Ngất xỉu sao quay",
    "Cười nham hiểm",
    "Nhếch mép đắc ý",
    "Nháy mắt",
    "Ngáp dài",
    "Run sợ",
    "Suy nghĩ",
    "Nghi ngờ",
    "Cảm động rưng rưng",
    "Thở dài",
    "Bực bội",
    "Choáng váng",
    "Tức hộc máu",
    "Sợ tái mặt",
    "Mắt long lanh",
    "Cảm ơn",
    "Xin lỗi",
    "Xin chào",
    "Tạm biệt",
    "Gật đầu đồng ý",
    "Lắc đầu từ chối",
    "Xin đồ",
    "Tìm tổ đội",
    "Chờ chút",
    "Cố lên",
    "PK thắng",
    "PK thua",
    "Bị đánh bay",
    "Tung chưởng",
    "Đá liên hoàn",
    "Thiền định",
    "Luyện công",
    "Nhận nhiệm vụ",
    "Vận tiêu",
    "Đào khoáng",
    "Đếm tiền",
    "Ăn bánh bao",
    "Uống trà",
    "Câu cá",
    "Thổi sáo",
    "Nhận quà",
    "Mở rương",
    "Nhặt đồ rơi",
    "Lên cấp",
    "Đột phá",
    "Hồi sinh",
    "Ôm tiền bỏ chạy",
    "Khóc nghèo",
    "Đại hiệp ra mắt",
  ],
  A = 28,
  g = (() => {
    let o = [],
      q = (w, z, B) =>
        o.push({
          code: "[#" + w + "]",
          url: e("img/brand/bc-" + z + ".webp"),
          url2: e("img/brand/bc-" + z + "@2x.webp"),
          jpg: B ? j("/res/ui/face28/" + z + ".jpg") : "",
        });
    for (let w = 11, z = 1; w <= 39; w++) w !== 35 && (q(w, z, !0), z++);
    for (let B = 0; B < l.length; B++) q(41 + B, 29 + B, !1);
    return o;
  })(),
  m = new Map(g.map((o) => [o.code, o])),
  d = new Map(g.map((o) => [o.code, o.url]));
function C(o) {
  return d.get(o);
}
function E(o, q = "sx-face") {
  let r = document.createElement("img");
  return (
    (r.className = q),
    (r.alt = o.code),
    (r.src = o.url),
    (r.srcset = o.url2 + " 2x"),
    o.jpg &&
      r.addEventListener(
        "error",
        () => {
          (r.removeAttribute("srcset"), (r.src = o.jpg));
        },
        { once: !0 },
      ),
    r
  );
}
var p = 3,
  h = /\[#\d+\]/g;
function I() {
  let o = 0;
  return {
    pattern: h,
    node: (q) => {
      let r = m.get(q[0]);
      return !r || o >= p ? null : (o++, E(r));
    },
  };
}
function y(q) {
  let w = [],
    z = 0,
    B = 0;
  for (let D of q.matchAll(h)) {
    let G = C(D[0]);
    !G ||
      B >= p ||
      (D.index > z && w.push(q.slice(z, D.index)),
      w.push({ url: G }),
      B++,
      (z = D.index + D[0].length));
  }
  return B === 0 ? null : (z < q.length && w.push(q.slice(z)), w);
}
function L(o, q) {
  let w = (B) => 'url("' + q + "." + B + '.png")',
    z = new Image();
  ((z.onload = () => {
    (o.classList.add("has-art"),
      (o.style.backgroundImage = w("up")),
      o.addEventListener("mouseenter", () => {
        o.style.backgroundImage = w("over");
      }),
      o.addEventListener("mouseleave", () => {
        o.style.backgroundImage = w("up");
      }),
      o.addEventListener("mousedown", () => {
        o.style.backgroundImage = w("down");
      }),
      o.addEventListener("mouseup", () => {
        o.style.backgroundImage = w("over");
      }));
  }),
    (z.src = q + ".up.png"));
}
var T = ["xi", "shuai", "ku", "nu"].map((o) => i + ("ui.friend.face." + o + ".png")),
  k = i + "ui.scene.addfriend.tip.png",
  v = i + "ui.friend.ico.tan.png",
  F = i + "ui.friend.ico.yan.png";
export {
  f as a,
  x as b,
  N as c,
  _ as d,
  l as e,
  A as f,
  g,
  C as h,
  E as i,
  p as j,
  h as k,
  I as l,
  y as m,
  L as n,
  T as o,
  k as p,
  v as q,
  F as r,
};
