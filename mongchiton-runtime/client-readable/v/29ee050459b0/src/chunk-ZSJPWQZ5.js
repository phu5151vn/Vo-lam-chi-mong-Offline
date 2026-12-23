import { c } from "./chunk-5LYL4IQS.js";
async function R(k, q) {
  if (
    !k ||
    !k.jpeg ||
    !q ||
    !(q.w > 0) ||
    !(q.h > 0) ||
    typeof createImageBitmap != "function" ||
    typeof document > "u"
  )
    return "";
  let z = c(k.jpeg);
  if (!z || q.sx < 0 || q.sy < 0 || q.sx + q.w > z.width || q.sy + q.h > z.height) return "";
  let { sx: A, sy: C, w: D, h: E } = q,
    F = await createImageBitmap(new Blob([k.jpeg], { type: "image/jpeg" }), A, C, D, E, {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none",
    }),
    G = document.createElement("canvas");
  ((G.width = D), (G.height = E));
  let H = G.getContext("2d", { willReadFrequently: !0 });
  if (!H) return (F.close(), "");
  (H.drawImage(F, 0, 0), F.close());
  let J = H.getImageData(0, 0, D, E),
    K = J.data,
    L = k.alpha;
  if (L && L.length > 0) {
    let N = z.width;
    for (let O = 0; O < E; O++) {
      let P = (C + O) * N + A;
      for (let Q = 0; Q < D; Q++) {
        let S = P + Q;
        if (S >= L.length) continue;
        let T = L[S],
          U = (O * D + Q) << 2;
        if (T === 0) {
          ((K[U] = 0), (K[U + 1] = 0), (K[U + 2] = 0), (K[U + 3] = 0));
          continue;
        }
        if (T < 255) {
          let V = T >> 1;
          for (let W = 0; W < 3; W++) {
            let X = ((K[U + W] * 255 + V) / T) | 0;
            K[U + W] = X > 255 ? 255 : X;
          }
        }
        K[U + 3] = T;
      }
    }
  }
  H.putImageData(J, 0, 0);
  let M = await new Promise((Y) => G.toBlob(Y, "image/png"));
  return ((G.width = 0), (G.height = 0), M ? URL.createObjectURL(M) : "");
}
export { R as a };
