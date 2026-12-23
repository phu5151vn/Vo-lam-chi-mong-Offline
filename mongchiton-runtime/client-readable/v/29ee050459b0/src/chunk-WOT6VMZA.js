var d = Object.defineProperty,
  e = (f, g) => {
    for (var h in g) d(f, h, { get: g[h], enumerable: !0 });
  };
export { e as a };
