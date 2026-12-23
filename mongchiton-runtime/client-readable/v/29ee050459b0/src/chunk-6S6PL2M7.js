import { a as e, b as i, f as j } from "./chunk-QFW2SN56.js";
function d(k, o, q) {
  let s = document.createElement(k);
  return ((s.className = o), q && q.appendChild(s), s);
}
function x(k, o, q, s, u) {
  return (
    (k.style.left = o + "px"),
    (k.style.top = q + "px"),
    s !== void 0 && (k.style.width = s + "px"),
    u !== void 0 && (k.style.height = u + "px"),
    k
  );
}
function f(k, o, q, s = "") {
  let u = d("img", o, q);
  return ((u.alt = s), (u.draggable = !1), (u.src = k), u);
}
function m(k, n, o) {
  return (
    (k.style.borderStyle = "solid"),
    (k.style.borderColor = "transparent"),
    (k.style.borderWidth = o.map((q) => q + "px").join("\x20")),
    (k.style.borderImage = 'url("' + n + '") ' + o.join("\x20") + " fill"),
    k
  );
}
function v(k, q, w, y) {
  let z = d("button", "lg-btn " + q, w);
  ((z.type = "button"), z.setAttribute("aria-label", k.alt || ""));
  let A = f(k.up, "lg-btn-img", z, k.alt || ""),
    B = k,
    C = !1,
    D = (E) => {
      let F = B[E] || B.up;
      A.src !== F && (A.src = F);
    };
  return (
    (z.setArt = (E) => {
      ((B = E), D(C ? "over" : "up"));
    }),
    z.addEventListener("mouseenter", () => {
      ((C = !0), D("over"));
    }),
    z.addEventListener("mouseleave", () => {
      ((C = !1), D("up"));
    }),
    z.addEventListener("mousedown", () => D("down")),
    z.addEventListener("mouseup", () => D(C ? "over" : "up")),
    z.addEventListener("click", () => y()),
    k.x !== void 0 && x(z, k.x, k.y, k.w, k.h),
    z.classList.toggle("lg-btn-sized", k.w !== void 0),
    z
  );
}
function h(k, q, w, y) {
  let z = d("button", "lg-text-btn", w);
  ((z.type = "button"), m(z, q.up, q.slice));
  let A = d("span", "lg-text-btn-label", z);
  A.textContent = k;
  let [B, C, D, E] = q.slice,
    F = B + D + 1;
  return (
    (z.style.height = F + "px"),
    (A.style.margin = -B + "px " + (8 - C) + "px " + -D + "px " + (8 - E) + "px"),
    (A.style.lineHeight = F + "px"),
    z.addEventListener("mouseenter", () => {
      z.style.borderImageSource = 'url("' + q.over + "\x22)";
    }),
    z.addEventListener("mouseleave", () => {
      z.style.borderImageSource = 'url("' + q.up + "\x22)";
    }),
    z.addEventListener("mousedown", () => {
      z.style.borderImageSource = 'url("' + q.down + "\x22)";
    }),
    z.addEventListener("mouseup", () => {
      z.style.borderImageSource = 'url("' + q.over + "\x22)";
    }),
    z.addEventListener("click", () => y()),
    z
  );
}
function L(k, o) {
  let q = [{ label: o.okLabel || o.ok || e, cls: "lg-alert-ok" }];
  o.confirm && q.push({ label: o.cancelLabel || o.cancel || i, cls: "lg-alert-cancel" });
  let s = j({
    root: k,
    cls: "lg-alert",
    text: o.lines,
    buttons: q,
    onClose: (u) => {
      o.onClose && o.onClose(u === 0);
    },
  });
  if (o.color && !s.kit) {
    let u = s.node.querySelector(".lg-alert-text");
    u.style.color = o.color;
  }
  return { close: (w) => (w ? s.answer(0) : s.close()), node: s.layer };
}
export { d as a, x as b, f as c, m as d, v as e, h as f, L as g };
