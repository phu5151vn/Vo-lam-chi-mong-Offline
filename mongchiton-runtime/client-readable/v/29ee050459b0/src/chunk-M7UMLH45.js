import { t as e } from "./chunk-ENOQP7AN.js";
var i = new Set(),
  l = null;
function b(f) {
  let j = String(f || "").trim();
  return j.length >= 2 && (j[0] === "\x22" || j[0] === "\x27") && j[j.length - 1] === j[0]
    ? j.slice(1, -1)
    : j;
}
function p(f) {
  return b(f)
    .split(/[\s,]+/)
    .map(Number)
    .filter((j) => Number.isFinite(j))
    .sort((j, k) => j - k);
}
function h(f, j) {
  let k = 0;
  for (let q of j) f >= q && k++;
  return k;
}
function v(f, j) {
  let k = f.offsetTop;
  return (
    f.offsetParent !== j &&
      f.offsetParent &&
      j.offsetParent === f.offsetParent &&
      (k -= j.offsetTop),
    k
  );
}
function d(j) {
  if (j.classList.contains("hidden") || !(j.offsetWidth > 0)) return;
  let k = document.documentElement.classList.contains("vl-mw-compact"),
    q = getComputedStyle(j),
    w = k ? p(q.getPropertyValue("--vl-mw-bands")) : [],
    x = b(q.getPropertyValue("--vl-mw-band-host")),
    y = [j];
  if (x)
    try {
      y = [...j.querySelectorAll(x)];
    } catch {
      y = [];
    }
  for (let z of y)
    for (let A of z.children) {
      let B =
          w.length > 0 && !A.classList.contains("vl-mw-band-keep") && A.offsetParent
            ? h(v(A, z), w)
            : 0,
        C = B > 0 ? String(B) : null;
      A.getAttribute("data-mw-band") !== C &&
        (C ? A.setAttribute("data-mw-band", C) : A.removeAttribute("data-mw-band"));
    }
}
function g(f) {
  if (!f || i.has(f) || !e() || typeof MutationObserver != "function") return;
  i.add(f);
  let j = 0,
    k = () => {
      j ||
        (j = requestAnimationFrame(() => {
          ((j = 0), d(f));
        }));
    };
  if (
    (new MutationObserver(k).observe(f, {
      attributes: !0,
      attributeFilter: ["class", "style"],
      childList: !0,
      subtree: !0,
    }),
    !l)
  ) {
    let q = document.documentElement.classList.contains("vl-mw-compact");
    ((l = new MutationObserver(() => {
      let s = document.documentElement.classList.contains("vl-mw-compact");
      if (s !== q) {
        q = s;
        for (let u of i) d(u);
      }
    })),
      l.observe(document.documentElement, { attributes: !0, attributeFilter: ["class"] }));
  }
  k();
}
export { g as a };
