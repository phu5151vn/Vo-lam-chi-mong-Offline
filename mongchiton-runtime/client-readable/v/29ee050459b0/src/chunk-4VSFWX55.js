import { a as e } from "./chunk-UHNAHVYH.js";
import { A as f } from "./chunk-DUIZS5LM.js";
var M = 3176,
  b = "hieuung.vongchan",
  g = 0.4,
  x = ["mnv-hinh", "mxh-hinh-nv", "msd-hinh"],
  v = 4,
  m = [];
function V(i) {
  let j = i.str();
  if (i.bad) return null;
  try {
    let k = JSON.parse(j);
    return Array.isArray(k) ? k : null;
  } catch {
    return null;
  }
}
function A(i) {
  m = i.filter((j) => j && j.buff > 0 && /^[a-z0-9-]{1,32}$/.test(String(j.anh)));
}
function E() {
  return m.length > 0 && !e(b);
}
function y(i, j) {
  if (e(b)) return null;
  let k = null;
  for (let l of m)
    !(j ? l.tuMinh : l.nguoiKhac) ||
      !i.includes(l.buff) ||
      ((!k || l.uuTien > k.uuTien || (l.uuTien === k.uuTien && l.buff > k.buff)) && (k = l));
  return k;
}
function $(i, j, k, l) {
  let p = document.createElement("img");
  return (
    (p.className = i),
    (p.alt = ""),
    (p.draggable = !1),
    (p.src = f("img/brand/vong-chan-" + j + "-" + k + ".webp")),
    (p.style.animationDuration = l + "s"),
    p
  );
}
function N(j, k, q, w) {
  let z = document.createElement("div");
  ((z.className = "vc-vong"),
    (z.dataset.buff = String(j.buff)),
    Object.assign(z.style, {
      left: q - k / 2 + "px",
      top: w - k / 2 + "px",
      width: k + "px",
      height: k + "px",
    }));
  let B = document.createElement("div");
  ((B.className = "vc-det"),
    (B.style.transform = "scaleY(" + g + ")"),
    B.append($("vc-ngoai", j.anh, "ngoai", j.tocDo), $("vc-trong", j.anh, "trong", j.tocDo * 0.7)),
    z.appendChild(B));
  let D = Array.isArray(j.mau) && j.mau.length ? j.mau : ["#ffffff"],
    F = k * 0.45,
    G = k * g * 0.45;
  for (let H = 0; H < (j.hat | 0); H++) {
    let I = Math.random() * Math.PI * 2,
      J = D[H % D.length],
      K = document.createElement("i");
    ((K.className = "vc-hat"),
      Object.assign(K.style, {
        left: k / 2 + F * Math.cos(I) - 2 + "px",
        top: k / 2 + G * Math.sin(I) - 2 + "px",
        background: J,
        boxShadow: "0 0 5px 1px " + J,
        animationDuration: 1.4 + Math.random() * 1.4 + "s",
        animationDelay: -Math.random() * 2.5 + "s",
      }),
      K.style.setProperty("--vc-bay", -(14 + (H % 7) * 3 + Math.random() * 16) + "px"),
      z.appendChild(K));
  }
  return z;
}
function C(i, j, k) {
  let l = y(j, k),
    p = i.node.parentElement,
    q = !!(p && x.some((z) => p.classList.contains(z))),
    u = l ? (q ? l.coDt : l.co) : 0,
    w = l ? l.buff + "|" + l.anh + "|" + l.tocDo + "|" + u + "|" + l.hat + "|" + l.mau : "";
  w !== i.vongKey && ((i.vongKey = w), i.setVong(l ? N(l, u, i.centerX, i.bottomY - v) : null));
}
export { M as a, V as b, A as c, E as d, y as e, C as f };
