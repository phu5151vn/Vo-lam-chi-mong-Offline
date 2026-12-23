import { x as d } from "./chunk-DUIZS5LM.js";
var x = "Công bố tỷ lệ",
  y = "Công bố tỷ lệ",
  C = "Tỷ lệ",
  N = "Đang tải số liệu…";
function E(e) {
  try {
    let g = JSON.parse(e);
    return g && Array.isArray(g.the) && g.the.every((i) => i && Array.isArray(i.nhom)) ? g : null;
  } catch {
    return null;
  }
}
function h(e) {
  return d("/res/data/ico_jpg/icon_" + (e | 0) + ".jpg");
}
function b(g, i) {
  let j = [];
  for (let k = 1; k < i.o.length; k++) i.o[k] && j.push((g.cot[k] || "") + ":\x20" + i.o[k]);
  return { ten: i.o[0] || "", dong: j };
}
function o(g, i, j) {
  let k = document.createElement(g);
  return (i && (k.className = i), j && (k.textContent = j), k);
}
function _(g, j, k, m) {
  (g.replaceChildren(), j.ghi && g.append(o("div", "cbtl-ghi", j.ghi)));
  for (let p of k.bang || []) {
    p.tieu && g.append(o("div", "cbtl-tieu", p.tieu));
    let q = o("table", "cbtl-bang" + (p.luoi ? " is-luoi" : "")),
      s = o("tr");
    (p.cot.forEach((v, w) => s.append(o("th", "cbtl-c" + w, v))),
      q.append(o("thead"), o("tbody")),
      q.tHead.append(s));
    for (let v of p.dong || []) {
      let w = o("tr");
      (v.o.forEach((z, A) => {
        let B = o(A === 0 && p.luoi ? "th" : "td", "cbtl-c" + A);
        if (A === 0 && v.icon) {
          let D = o("img", "cbtl-icon");
          ((D.alt = ""), (D.draggable = !1), (D.src = h(v.icon)), B.append(D), m(D, b(p, v)));
        }
        (B.append(o("span", A === 0 && !p.luoi ? "cbtl-ten" : "", z)), w.append(B));
      }),
        q.tBodies[0].append(w));
    }
    (g.append(q), p.ghi && g.append(o("div", "cbtl-ghi", p.ghi)));
  }
}
export { x as a, y as b, C as c, N as d, E as e, _ as f };
