import { d } from "./chunk-7OQ5SQ62.js";
var e = { rate: 0, sceneId: 0 };
function x(g) {
  e.rate = g > 0 ? Math.floor(g) : 0;
}
function c(g) {
  e.sceneId = g || 0;
}
function o() {
  return e.sceneId === d;
}
function r(g) {
  return g > 0 && e.rate > 0 ? Math.floor((g * e.rate) / 10000) : 0;
}
function f(g) {
  return o() ? r(g) : 0;
}
export { x as a, c as b, o as c, r as d, f as e };
