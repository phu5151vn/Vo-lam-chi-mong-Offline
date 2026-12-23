import { x as c } from "./chunk-DUIZS5LM.js";
var d = c("/art/program526/skin/ui.tse/"),
  x = {
    taskTitle: d + "ui.main.task.title.png",
    tabCurrentUp: d + "ui.main.button.currentTask.up.png",
    tabCurrentDown: d + "ui.main.button.currentTask.down.png",
    tabAbleUp: d + "ui.main.button.ableTask.up.png",
    tabAbleDown: d + "ui.main.button.ableTask.down.png",
  },
  E = c("/res/data/ico_big/ico"),
  L = c("/res/data/ico_jpg/icon_");
function f(i, j, n) {
  let q = document.createElement(i);
  return (j && (q.className = j), n !== void 0 && (q.textContent = n), q);
}
function m(i, j, q, r = "") {
  let s = new Image();
  ((s.className = q),
    (s.alt = r),
    (s.draggable = !1),
    (i.dataset.src = j),
    (s.onload = () => {
      i.dataset.src === j && (i.replaceChildren(s), i.classList.add("has-image"));
    }),
    (s.src = j));
}
function k(j, q, v, w) {
  let y = f("button", "art-btn " + j);
  y.type = "button";
  let z = {};
  for (let [B, D] of Object.entries(q)) {
    let F = f("span", "art-face hidden", D.text);
    (m(F, D.url, "art-img", D.text), (z[B] = F), y.append(F));
  }
  let A = (G) => {
    for (let [H, J] of Object.entries(z)) J.classList.toggle("hidden", H !== G);
  };
  return (A(v), y.addEventListener("click", w), { el: y, set: A });
}
function l(i, j, n) {
  let q = document.createElement(i);
  return (j && (q.className = j), n !== void 0 && (q.textContent = n), q);
}
function C(i, j, n) {
  let q = l("button", i, j);
  return (
    (q.type = "button"),
    q.addEventListener("click", () => {
      (typeof q.blur == "function" && q.blur(), n());
    }),
    q
  );
}
function g(j, q) {
  let r = [];
  for (let s of j) {
    let u = l("span", s.tone ? "q-" + s.tone : "", s.text);
    if (s.go) {
      let v = s.go;
      (u.classList.add("q-go"),
        u.addEventListener("click", (w) => {
          (w && typeof w.stopPropagation == "function" && w.stopPropagation(), q(v));
        }));
    }
    if (!s.go && typeof s.run == "function") {
      let w = s.run;
      (u.classList.add("q-go"),
        u.addEventListener("click", (y) => {
          (y && typeof y.stopPropagation == "function" && y.stopPropagation(), w());
        }));
    }
    r.push(u);
  }
  return r;
}
function T(i, j, q, r) {
  let s = l("div", i);
  return (j && s.append(j), s.append(...g(q, r)), s);
}
function h(j, q, u, v) {
  let w = l("div", j),
    y = 0,
    z = !1,
    A = () => {
      (clearInterval(y), (y = 0));
    },
    B = () => {
      w.replaceChildren(q, ...g(u(), v));
    };
  return (
    B(),
    (y = setInterval(() => {
      if (w.isConnected) z = !0;
      else {
        if (z) {
          A();
          return;
        }
      }
      B();
    }, 1000)),
    { node: w, stop: A }
  );
}
function I(i, j, q) {
  let r = null;
  (j.addEventListener("pointerdown", (u) => {
    if (u.button !== 0 || (u.target && u.target.tagName === "BUTTON")) return;
    let v = i.getBoundingClientRect();
    ((r = { dx: u.clientX - v.left, dy: u.clientY - v.top }), j.setPointerCapture(u.pointerId));
  }),
    j.addEventListener("pointermove", (u) => {
      if (!r) return;
      let v = q(i.getBoundingClientRect());
      ((i.style.left = Math.round(Math.max(0, Math.min(v.maxX, u.clientX - r.dx))) + "px"),
        (i.style.top = Math.round(Math.max(0, Math.min(v.maxY, u.clientY - r.dy))) + "px"),
        (i.style.right = "auto"),
        (i.style.margin = "0"));
    }));
  let s = () => {
    r = null;
  };
  (j.addEventListener("pointerup", s), j.addEventListener("pointercancel", s));
}
export { x as a, E as b, L as c, m as d, k as e, l as f, C as g, g as h, T as i, h as j, I as k };
