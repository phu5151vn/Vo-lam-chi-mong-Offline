import { a as e } from "./chunk-R5MHLD4X.js";
import { m as f } from "./chunk-6SHQUPYJ.js";
var a = "Nạp",
  i = "Chỉ nạp ở hai nơi này để được đảm bảo.",
  c = "Đi tới",
  h = "Sao chép link",
  s = "Đã sao chép",
  l = Object.freeze([
    { name: "Tự nạp tại trang thanh toán", host: "pay.tpl.vn", url: "https://pay.tpl.vn/" },
    { name: "Nạp qua CTV chính thức", host: "ctv.tepaylink.vn", url: "https://ctv.tepaylink.vn/" },
  ]);
function u(g, j = window) {
  j.open(g, "_blank", "noopener");
}
function v(g = window) {
  return e() || f.test((g.navigator && g.navigator.userAgent) || "");
}
export { a, i as b, c, h as d, s as e, l as f, u as g, v as h };
