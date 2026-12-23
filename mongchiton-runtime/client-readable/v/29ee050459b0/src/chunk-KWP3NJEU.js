import { a as d, e } from "./chunk-7B2T4ORR.js";
var o = [];
function u(f) {
  o.push(f);
}
function h(f) {
  let g = (j) => {
    let k = f.indexOf(j.name);
    return k < 0 ? f.length : k;
  };
  o.sort((j, k) => g(j) - g(k));
}
function p(f) {
  for (let g of o)
    try {
      g.init(f);
    } catch (j) {
      (d.error("feature", "hệ thống " + g.name + " khởi động lỗi:", j),
        e(j, { where: "feature:" + g.name }));
    }
  d.info("feature", "hệ thống đã nạp: " + (o.map((k) => k.name).join(",\x20") || "(chưa có)"));
}
export { u as a, h as b, p as c };
