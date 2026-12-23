import { c as d } from "./chunk-ABEYQMJF.js";
import "./chunk-6W54ZZM5.js";
import "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import "./chunk-7VKXULTS.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import "./chunk-QFW2SN56.js";
import "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
function g(e) {
  let f = {};
  e.bus.emit("attr:m-noi", f);
  let h = {};
  (e.bus.emit("vuonggia:m-noi", h),
    !(!f.panel || !h.page) &&
      (e.addStyle("css/m/hoang-dao.css"),
      d(h.page, h.charWin, h.tab, f.panel, "mvg-win", "mvg-an")));
}
function s(e, f) {
  let h = f.view("vuonggia"),
    j = f.win.tabs.items.get("vuonggia");
  return !h || !j
    ? !1
    : (e.addStyle("css/m/hoang-dao.css"),
      d(h.m.page, f.win.root, j.button, f.panel, "mvg-win mvg-xem", "mvg-an"),
      !0);
}
export { g as dung, s as dungXem };
