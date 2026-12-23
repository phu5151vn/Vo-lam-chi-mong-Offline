import { b as e, e as f } from "../chunk-MHXCYSWN.js";
import { d as g } from "../chunk-5LYL4IQS.js";
import "../chunk-WOT6VMZA.js";
var m = null;
function x(h, i) {
  return i
    ? ((!m || m.hex !== i.k || m.key.gen !== i.g) && (m = { hex: i.k, key: e(i.k, i.g) }),
      f(m.key, h))
    : h;
}
async function b(j, q) {
  let v = new Blob([j], { type: "image/jpeg" }),
    z = await createImageBitmap(v),
    { width: A, height: B } = z,
    C = new OffscreenCanvas(A, B),
    D = C.getContext("2d", { willReadFrequently: !0 });
  if (!D)
    throw (z.close(), new Error("không tạo được canvas " + A + "x" + B + " (hết bộ nhớ canvas)"));
  (D.drawImage(z, 0, 0), z.close());
  let E = D.getImageData(0, 0, A, B);
  ((C.width = 0), (C.height = 0));
  let F = E.data;
  if (q && q.length === A * B)
    for (let H = 0, I = A * B; H < I; H++) {
      let J = q[H],
        K = H << 2;
      ((F[K + 3] = J),
        F[K] > J && (F[K] = J),
        F[K + 1] > J && (F[K + 1] = J),
        F[K + 2] > J && (F[K + 2] = J));
    }
  let G = new Uint8Array(F.buffer.slice(0));
  return { width: A, height: B, pixels: G };
}
async function k(h, i, j) {
  let o;
  try {
    let r = await fetch(h);
    if (r.ok) return x(await r.arrayBuffer(), i);
    o = new Error("HTTP " + r.status + "\x20" + h);
  } catch (u) {
    o = u;
  }
  if (!i || !j) throw o;
  let q = await fetch(j);
  if (!q.ok) throw new Error((o && o.message ? o.message : o) + "; đường trần HTTP " + q.status);
  return q.arrayBuffer();
}
self.addEventListener("message", async (j) => {
  let { id: q, url: v, key: z, plain: A } = j.data;
  try {
    let { statuses: B } = await g(await k(v, z, A)),
      C = [],
      D = [];
    for (let E of B) {
      let F = 0,
        G = 0,
        H;
      if (E.jpeg) {
        let I = await b(E.jpeg, E.alpha);
        ((F = I.width), (G = I.height), (H = I.pixels));
      } else H = new Uint8Array(0);
      (D.push(H.buffer),
        C.push({
          name: E.name,
          time: E.time,
          frames: E.frameCount,
          parts: E.parts,
          width: F,
          height: G,
          pixels: H.buffer,
        }));
    }
    self.postMessage({ id: q, ok: !0, statuses: C }, D);
  } catch (J) {
    self.postMessage({ id: q, ok: !1, error: String(J?.message ?? J) });
  }
});
