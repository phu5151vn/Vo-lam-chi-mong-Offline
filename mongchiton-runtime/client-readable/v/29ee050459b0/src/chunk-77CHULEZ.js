function p(j, k, l, q, r) {
  return {
    x: j.right + k > q ? j.left - k : j.right + 10,
    y: j.bottom + l > r ? j.top - l : j.bottom + 10,
  };
}
function y(j, k, l, q, r, s) {
  return { x: j + l > r ? j - l : j + 10, y: k + q > s ? k - q : k + 10 };
}
function v() {
  return {
    sw: typeof window < "u" && window.innerWidth ? window.innerWidth : 1000000,
    sh: typeof window < "u" && window.innerHeight ? window.innerHeight : 1000000,
  };
}
var f = new WeakMap();
function b(j, k) {
  let l = Array.isArray(k) ? k.filter((q) => q && q.text) : null,
    o = l ? l.map((q) => q.text).join("") : k ? String(k) : "";
  (l && l.some((q) => q.tone) ? f.set(j, l) : f.delete(j),
    j.dataset ? (o ? (j.dataset.vlTitle = o) : delete j.dataset.vlTitle) : (j.vlTitle = o));
}
var c = null;
function M(e) {
  c = e;
}
function C(e) {
  e.addEventListener("click", (i) => {
    let j = m(e);
    c && j && i.pointerType !== "mouse" && c(j, i.clientX, i.clientY, h(e));
  });
}
function h(e) {
  return (e && f.get(e)) || null;
}
function g(j, k, l) {
  let o = j.ownerDocument || (typeof document < "u" ? document : null);
  if (!l || !o || typeof j.replaceChildren != "function") {
    j.textContent = k;
    return;
  }
  j.replaceChildren(
    ...l.map((q) => {
      let r = o.createElement("span");
      return ((r.textContent = q.text), q.tone && (r.className = q.tone), r);
    }),
  );
}
function m(e) {
  return (e && (e.dataset ? e.dataset.vlTitle : e.vlTitle)) || "";
}
function x(i, j) {
  for (let k = i; k && k !== j.parentNode; k = k.parentElement)
    k.hasAttribute && k.hasAttribute("title") && k.removeAttribute("title");
}
function L(j) {
  let k = j.ownerDocument || (typeof document < "u" ? document : null);
  if (!k || typeof k.addEventListener != "function" || typeof k.createElement != "function") return;
  let l = k.createElement("div");
  ((l.className = "hud-tip vl-title-tip hidden"), j.appendChild(l));
  let q = null,
    r = () => {
      ((q = null), l.classList.add("hidden"));
    },
    s = (w) => {
      let z = j.getBoundingClientRect(),
        A = j.offsetWidth > 0 ? z.width / j.offsetWidth : 1,
        B = w.getBoundingClientRect(),
        D = {
          left: (B.left - z.left) / A,
          top: (B.top - z.top) / A,
          right: (B.right - z.left) / A,
          bottom: (B.bottom - z.top) / A,
        },
        E = p(D, l.offsetWidth, l.offsetHeight, j.offsetWidth, j.offsetHeight);
      ((l.style.left = Math.max(0, Math.round(E.x)) + "px"),
        (l.style.top = Math.max(0, Math.round(E.y)) + "px"));
    };
  (k.addEventListener(
    "pointerover",
    (u) => {
      if (
        !(u.target instanceof Element) ||
        !j.contains(u.target) ||
        u.target.closest("#debug-overlay") ||
        (x(u.target, j), u.pointerType === "touch")
      )
        return;
      let w = u.target.closest("[data-vl-title]"),
        z = (w && j.contains(w) && w.dataset.vlTitle) || "";
      if (!w || !z) {
        r();
        return;
      }
      q !== w && ((q = w), g(l, z, h(w)), l.classList.remove("hidden"), s(w));
    },
    !0,
  ),
    k.addEventListener(
      "pointermove",
      () => {
        q && (!q.isConnected || !q.dataset.vlTitle) && r();
      },
      !0,
    ),
    k.addEventListener(
      "pointerout",
      (u) => {
        q && (!(u.relatedTarget instanceof Node) || !q.contains(u.relatedTarget)) && r();
      },
      !0,
    ),
    k.addEventListener("pointerdown", r, !0));
}
export { p as a, y as b, v as c, b as d, M as e, C as f, h as g, g as h, m as i, L as j };
