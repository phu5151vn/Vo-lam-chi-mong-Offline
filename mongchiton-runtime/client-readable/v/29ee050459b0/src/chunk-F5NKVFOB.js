import { k as f } from "./chunk-YHLXW6RY.js";
import { x as h } from "./chunk-DUIZS5LM.js";
var i = h("/art/program526/skin/skin.tse/"),
  s = h("/art/program526/skin/ui.tse/");
function l(j) {
  return i + j + ".png";
}
function c(j) {
  return s + j + ".png";
}
var g = c("ui.ico.money.copper"),
  m = Object.freeze({ 1209: 3822, 2031: 3890, 2032: 3889, 2033: 3887, 2034: 3888 });
function x(j) {
  return j > 0 ? h("/res/data/ico_jpg/icon_" + j + ".jpg") : "";
}
function I(j, k) {
  let q = Math.floor(k / 10),
    u = k % 10;
  f(j, "res/data/mc/flag/lv" + q + "flag.swf", "ui.party.flag.lv" + q + "." + u);
}
function p(j, k) {
  let q = new Image();
  ((q.onload = () => {
    q.naturalWidth > 0 && k();
  }),
    (q.src = j));
}
function d(j, k) {
  k &&
    p(k, () => {
      ((j.style.backgroundImage = 'url("' + k + "\x22)"), j.classList.add("has-art"));
    });
}
export { l as a, g as b, m as c, x as d, I as e, p as f, d as g };
