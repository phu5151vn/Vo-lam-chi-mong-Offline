var n = new Map(),
  f = new Map(),
  a = {
    on(d, g) {
      let h = n.get(d);
      (h || ((h = new Set()), n.set(d, h)), h.add(g));
    },
    off(d, g) {
      let h = n.get(d);
      h && h.delete(g);
    },
    gate(d, g) {
      typeof g == "function" ? f.set(d, g) : f.delete(d);
    },
    emit(d, g) {
      let h = n.get(d);
      if (!h || h.size === 0) return;
      let j = f.get(d);
      if (j) {
        let k = !1;
        try {
          k = j(g) === !0;
        } catch (l) {
          i("bus", d, l);
        }
        if (k) return;
      }
      for (let m of h)
        try {
          m(g);
        } catch (p) {
          i("bus", d, p);
        }
    },
  };
function i(d, g, h) {
  try {
    console.error('[bus] Lỗi listener sự kiện "' + g + "\x22:", h);
  } catch {}
}
export { a };
