import { j as e, k as h, s as j, t as m } from "./chunk-CHBC6OTK.js";
import { A as q, x as t } from "./chunk-DUIZS5LM.js";
var g = Object.freeze({
    bg: "ui.char.attribute.accomplishment.ui",
    itemBar: "ui.char.attribute.accomplishment.bg.bar",
    barBg: "ui.char.attribute.accomplishment.colorBar.bg",
    slot: "ui.char.attribute.accomplishment.slot.big",
    complete: "ui.char.attribute.accomplishment.complete",
    contrast: "ui.char.attribute.accomplishment.contrast.ui",
    barGreen: "ui.main.color.green",
    barRed: "ui.main.color.red",
    trackUp: "ui.main.tasktrack.button.chengjiu.up",
    trackDown: "ui.main.tasktrack.button.chengjiu.down",
    checkOn: "ui.checkBox.select",
    checkOff: "ui.checkBox.unSelect",
  }),
  p = Object.freeze(
    ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"].map(
      (v) => "ui.char.attribute.accomplishment.number." + v,
    ),
  ),
  s = Object.freeze({
    title: "title",
    body: "canvas",
    title2: "sceond_title",
    body2: "second_canvas",
    body2btn: "second_canvas_btn",
    close: "closeButton",
    second: "secondButton",
    small: "smallButton",
    drop: "bottomButton",
    input: "inputBg",
    menu: "backGroud",
    box: "box_transparence",
    tab: "tabBarButton",
    titleRow: "chenghaoDTButton",
    titleToggle: "chenghaoXYButton",
    search: "searchButton",
    prev: "previousButton",
    next: "nextButton",
  }),
  d = Object.freeze({
    bg: "res/ui/UIditu/gerenchenghao/putongchenghao.swf",
    owned: "res/ui/UIditu/gerenchenghao/huode.swf",
  }),
  l = Object.freeze({ 6: "ma-dau", 990702: "thich-khach", 37: "phu-hao", 38: "tieu-dao" });
function f(v) {
  let w = l[v];
  return w ? q("img/brand/dh-" + w + ".webp") : h(e.SCENE, "ui.paihang.ph" + v);
}
var B = "Võ Lâm Minh Chủ";
function x() {
  return q("img/brand/dh-vlmc.webp");
}
function k(v) {
  return t("/res/data/ico_big/ico" + v + ".png");
}
function T(v) {
  return h(e.UI, p[v]);
}
function _(v, w) {
  return m(v, s[w]);
}
function U(v, w, y = !1) {
  return j(v, s[w]).then((z) => (z && y && v.classList.add("has-art"), z));
}
export { g as a, f as b, B as c, x as d, k as e, T as f, _ as g, U as h };
