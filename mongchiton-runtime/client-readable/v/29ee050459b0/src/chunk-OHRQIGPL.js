import { A as e } from "./chunk-DUIZS5LM.js";
var a = [10, 30],
  t = 100,
  c = 20;
function p(f, g) {
  return a[f === 1 ? 1 : 0] + (g < 10 ? g : t + g - 10);
}
function E(f) {
  let g = f | 0;
  if (g < t + 10 || g >= t + 40 || (g >= t + 20 && g < t + 30)) return "";
  let h = g - t;
  return e("img/brand/avatar-head_" + Math.floor(h / 10) + "_" + ((h % 10) + 10) + ".png");
}
export { a, t as b, c, p as d, E as e };
