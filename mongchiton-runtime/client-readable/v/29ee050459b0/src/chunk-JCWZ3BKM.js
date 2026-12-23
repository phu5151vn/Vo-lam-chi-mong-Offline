var k = [-1, 0, 1, 1, 1, 0, -1, -1],
  P = [-1, -1, -1, 0, 1, 1, 1, 0];
function M(c, d) {
  return c < -1 || c > 1 || d < -1 || d > 1 || (c === 0 && d === 0) ? -1 : T[(d + 1) * 3 + c + 1];
}
var T = [0, 1, 2, 7, -1, 3, 6, 5, 4];
function O(c, d) {
  let f = (Math.atan2(d, c) * 180) / Math.PI - 90;
  return ((f = ((f % 360) + 360) % 360), Math.round(f / 45) & 7);
}
var C = class {
  constructor(c) {
    ((this.name = c.name),
      (this.w = c.w),
      (this.h = c.h),
      (this.unbounded = c.unbounded),
      (this.cells = c.cells),
      (this.pixelW = this.w * 25),
      (this.pixelH = this.h * 25));
    let d = this.w * this.h;
    ((this.g = new Int32Array(d)),
      (this.f = new Int32Array(d)),
      (this.parent = new Int32Array(d)),
      (this.mark = new Uint32Array(d)),
      (this.stamp = 1),
      (this.heap = new Int32Array(1024)),
      (this.heapLen = 0));
  }
  ["cell"](c, d) {
    return c < 0 || d < 0 || c >= this.w || d >= this.h ? 1 : this.cells[d * this.w + c];
  }
  ["solid"](c, d) {
    return c < 0 || d < 0 || c >= this.w || d >= this.h || (this.cells[d * this.w + c] & 1) !== 0;
  }
  ["isMask"](c, d) {
    return c >= 0 && d >= 0 && c < this.w && d < this.h && (this.cells[d * this.w + c] & 4) !== 0;
  }
  ["canStep"](c, d, f, g) {
    return this.solid(f, g) ? !1 : f === c || g === d || (!this.solid(c, g) && !this.solid(f, d));
  }
  ["nearestWalkable"](c, d, f = 12) {
    if (!this.solid(c, d)) return [c, d];
    for (let g = 1; g <= f; g++)
      for (let h = -g; h <= g; h++) {
        if (!this.solid(c + h, d - g)) return [c + h, d - g];
        if (!this.solid(c + h, d + g)) return [c + h, d + g];
        if (!this.solid(c - g, d + h)) return [c - g, d + h];
        if (!this.solid(c + g, d + h)) return [c + g, d + h];
      }
    return null;
  }
  ["reachableNear"](j, p, q, u, v = 12) {
    if (this.solid(j, p)) return null;
    let x = this.w,
      y = x * this.h;
    ((!this.reach || this.reach.length !== y) &&
      ((this.reach = new Uint32Array(y)), (this.reachStamp = 0)),
      ++this.reachStamp > 4294967280 && (this.reach.fill(0), (this.reachStamp = 1)));
    let z = this.reachStamp,
      B = this.reach,
      F = this.reachQueue;
    (!F || F.length !== y) && (F = this.reachQueue = new Int32Array(y));
    let G = 0,
      H = 0;
    for (F[H++] = p * x + j, B[p * x + j] = z; G < H;) {
      let Q = F[G++],
        R = Q % x,
        U = (Q - R) / x;
      for (let V = 0; V < 8; V++) {
        let W = R + k[V],
          X = U + P[V];
        if (!this.canStep(R, U, W, X)) continue;
        let Y = X * x + W;
        B[Y] !== z && ((B[Y] = z), (F[H++] = Y));
      }
    }
    if (q >= 0 && u >= 0 && q < x && u < this.h && B[u * x + q] === z) return [q, u];
    let J = null,
      K = 1 / 0,
      N = (Z, a0) => {
        if (Z < 0 || a0 < 0 || Z >= x || a0 >= this.h || B[a0 * x + Z] !== z) return;
        let a1 = (Z - q) * (Z - q) + (a0 - u) * (a0 - u);
        a1 < K && ((K = a1), (J = [Z, a0]));
      };
    for (let Z = 1; Z <= v && Z * Z < K; Z++)
      for (let a0 = -Z; a0 <= Z; a0++)
        (N(q + a0, u - Z), N(q + a0, u + Z), N(q - Z, u + a0), N(q + Z, u + a0));
    return J;
  }
  ["openUpdate"](d, f) {
    if (f === this.heap.length) {
      let o = new Int32Array(this.heap.length * 2);
      (o.set(this.heap), (this.heap = o));
    }
    let g = this.heap,
      j = this.f;
    g[f] = d;
    let l = f + 1,
      m = l >> 1;
    for (; m > 0;) {
      let p = g[l - 1],
        q = g[m - 1];
      if (j[p] < j[q]) ((g[l - 1] = q), (g[m - 1] = p), (l = m), (m = l >> 1));
      else return;
    }
  }
  ["openPop"]() {
    let d = this.heap,
      g = this.f,
      j = d[0],
      l = --this.heapLen;
    d[0] = d[l];
    let m = 0;
    for (; (m + 1) * 2 < l;) {
      let o = d[m],
        p = (m + 1) * 2,
        q = p + 1,
        u = d[p - 1];
      if (q !== l) {
        let v = d[q - 1];
        if (g[o] < g[u] && g[o] < g[v]) break;
        g[u] <= g[v]
          ? g[o] > g[u]
            ? ((d[m] = u), (d[p - 1] = o), (m = p - 1))
            : ((d[m] = v), (d[q - 1] = o), (m = q - 1))
          : g[o] > g[v]
            ? ((d[m] = v), (d[q - 1] = o), (m = q - 1))
            : ((d[m] = u), (d[p - 1] = o), (m = p - 1));
      } else {
        if (g[o] > g[u]) ((d[m] = u), (d[p - 1] = o), (m = p - 1));
        else break;
      }
    }
    return j;
  }
  ["findPath"](j, p, q, v, x = 200000) {
    if (this.solid(j, p) || this.solid(q, v)) return null;
    if (j === q && p === v) return new Int16Array([j, p]);
    let y = this.w,
      z = this.g,
      B = this.f,
      F = this.parent,
      G = this.mark;
    ((this.stamp += 2), this.stamp > 4294967280 && (G.fill(0), (this.stamp = 1)));
    let H = this.stamp,
      J = H + 1;
    this.heapLen = 0;
    let K = p * y + j,
      N = v * y + q;
    ((z[K] = 0),
      (B[K] = D(j - q, p - v)),
      (F[K] = -1),
      (G[K] = H),
      this.openUpdate(K, this.heapLen++));
    let Q = 0;
    for (; this.heapLen > 0;) {
      if (++Q > x) return null;
      let R = this.openPop();
      if (((G[R] = J), R === N)) return this.buildPath(N);
      let U = R % y,
        V = (R - U) / y,
        W = z[R];
      for (let X = 0; X < 8; X++) {
        let Y = U + k[X],
          Z = V + P[X];
        if (!this.canStep(U, V, Y, Z)) continue;
        let a0 = Z * y + Y;
        if (G[a0] === J) continue;
        let a1 = W + ((X & 1) === 0 ? 14 : 10);
        if (G[a0] === H) {
          a1 < z[a0] &&
            ((B[a0] += a1 - z[a0]),
            (z[a0] = a1),
            (F[a0] = R),
            this.openUpdate(a0, this.openIndex(a0)));
          continue;
        }
        ((z[a0] = a1),
          (B[a0] = a1 + D(Y - q, Z - v)),
          (F[a0] = R),
          (G[a0] = H),
          this.openUpdate(a0, this.heapLen++));
      }
    }
    return null;
  }
  ["openIndex"](c) {
    let d = this.heap;
    for (let f = 0; f < this.heapLen; f++) if (d[f] === c) return f;
    return this.heapLen;
  }
  ["buildPath"](d) {
    let f = this.w,
      g = this.parent,
      j = 0;
    for (let o = d; o !== -1; o = g[o]) j++;
    let l = new Int16Array(j * 2),
      m = j - 1;
    for (let p = d; p !== -1; p = g[p], m--) {
      let q = p % f;
      ((l[m * 2] = q), (l[m * 2 + 1] = (p - q) / f));
    }
    return l;
  }
};
function D(c, d) {
  return ((c < 0 ? -c : c) + (d < 0 ? -d : d)) * 10;
}
export { k as a, P as b, M as c, O as d, C as e };
