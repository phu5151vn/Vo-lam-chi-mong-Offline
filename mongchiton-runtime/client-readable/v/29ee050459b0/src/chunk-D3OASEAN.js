var b = 8;
function m(d) {
  let { bar: g, cs: h, dong: j, vung: l, k: p } = d,
    q = j ? j.right : h.right,
    u = h.right - h.left <= l.right - l.left;
  return {
    x0: l.left - (u ? h.left : g.left),
    x1: l.right - q,
    y0: l.top - g.top,
    y1: l.bottom - (h.top + 56 * p),
  };
}
var f = ".mk-cs-top, .mk-cs-tieu-de, .mk-cs-keo, [data-keo]";
function k(d, g) {
  d.style.translate = g;
  let h = parseFloat(getComputedStyle(d).getPropertyValue("--mk-k")) || 1;
  for (let i of d.querySelectorAll(":scope > .mk-che"))
    i.style.translate =
      g &&
      g
        .split("\x20")
        .map((j) => -parseFloat(j) / h + "px")
        .join("\x20");
}
function C(d) {
  k(d, "");
}
var y = (d, g, h) => Math.max(g, Math.min(h, d));
function E(d, g) {
  let h = null,
    i = (q) => {
      let v = q.target;
      if (h || (q.button !== void 0 && q.button > 0) || !v.closest(f) || v.closest("button"))
        return;
      let w = d.parentElement,
        z = document.querySelector(".mk-do");
      if (!w || !z) return;
      let A = g.getBoundingClientRect(),
        B = g.querySelector(".mk-close"),
        D = w.getBoundingClientRect().width / w.offsetWidth || 1,
        F = (d.style.translate || "").split("\x20"),
        G = parseFloat(F[0]) || 0,
        H = parseFloat(F[1]) || 0;
      h = {
        id: q.pointerId,
        x: q.clientX,
        y: q.clientY,
        bx: G,
        by: H,
        k: D,
        on: !1,
        gh: m({
          bar: (g.querySelector(".mk-cs-tieu-de, .mk-cs-keo") || g).getBoundingClientRect(),
          cs: A,
          dong: B ? B.getBoundingClientRect() : null,
          vung: z.getBoundingClientRect(),
          k: A.width / g.offsetWidth || 1,
        }),
      };
    },
    j = (q) => {
      if (!h || q.pointerId !== h.id) return;
      let v = q.clientX - h.x,
        w = q.clientY - h.y;
      if (!h.on) {
        if (Math.hypot(v, w) < 8) return;
        h.on = !0;
        try {
          g.setPointerCapture(q.pointerId);
        } catch {}
      }
      let x = h.gh,
        z = y(v, x.x0, x.x1),
        A = y(w, x.y0, x.y1);
      (k(d, h.bx + z / h.k + "px " + (h.by + A / h.k) + "px"), q.preventDefault());
    },
    l = (p) => {
      h && p.pointerId === h.id && (h = null);
    };
  (g.addEventListener("pointerdown", i),
    g.addEventListener("pointermove", j),
    g.addEventListener("pointerup", l),
    g.addEventListener("pointercancel", l),
    g.addEventListener("lostpointercapture", (p) => p.target === g && l(p)));
  for (let p of g.querySelectorAll(f)) p.style.touchAction = "none";
}
export { b as a, m as b, k as c, C as d, y as e, E as f };
