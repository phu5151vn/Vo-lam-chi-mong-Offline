import { e, f, t as g } from "./chunk-ENOQP7AN.js";
var h = new WeakMap();
function C(i, j) {
  if (!i || typeof i.querySelector != "function") return;
  let k = g();
  i.classList.toggle("vl-tip-x", k);
  let m = h.get(i);
  (m && m(), h.set(i, k ? f(e(), j) : () => {}));
  let n =
    [...(i.children || [])].find((p) => p.classList && p.classList.contains("it-tip-x")) || null;
  if (!k) {
    n && n.remove();
    return;
  }
  (n ||
    ((n = document.createElement("div")),
    (n.className = "it-tip-x"),
    n.setAttribute("role", "button"),
    n.setAttribute("aria-label", "Đóng"),
    n.addEventListener("click", (p) => {
      (p.stopPropagation(), j());
    })),
    i.appendChild(n),
    r(i, n));
}
var l = null;
function r(j, k) {
  if (!l) {
    import("./khuon-doc-G2AV2BRZ.js")
      .then((B) => {
        ((l = B), j.isConnected && !j.classList.contains("hidden") && r(j, k));
      })
      .catch(() => {});
    return;
  }
  let q = [...j.children].find((B) => B.classList.contains("mk-kd-cuon"));
  if (q) {
    let B = q.querySelector(".tip-cuon-giu");
    for (let D of B ? [...B.childNodes] : []) j.insertBefore(D, q);
    q.remove();
  }
  let v = j.offsetHeight > 0 ? j.getBoundingClientRect().height / j.offsetHeight : 1,
    w = Math.floor((window.innerHeight - 16) / (v || 1));
  if (!(j.offsetHeight > w)) return;
  let x = document.createElement("div");
  x.className = "tip-cuon-giu";
  for (let E of [...j.childNodes]) E !== k && x.appendChild(E);
  j.insertBefore(x, k);
  let y = j.offsetHeight - x.offsetHeight,
    z = x.offsetWidth,
    A = l.vungCuon();
  (A.noi.appendChild(x),
    j.insertBefore(A.el, k),
    (A.el.style.cssText =
      "position:relative;overflow:hidden;pointer-events:auto;width:" +
      (z + 27) +
      "px;height:" +
      Math.max(40, w - y) +
      "px"),
    A.capNhat());
}
export { C as a };
