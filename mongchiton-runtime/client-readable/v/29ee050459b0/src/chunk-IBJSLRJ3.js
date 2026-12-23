import { a as e } from "./chunk-22EERFU2.js";
var l = { machine: !1, all: !1, self: !1, tools: !0 },
  s = !1;
function a() {
  return f() && l.tools;
}
function f() {
  return l.machine && (l.all || l.self);
}
function t() {
  let g = a();
  g !== s && ((s = g), e.emit("gm:tools", { on: g }));
}
function m(g) {
  ((l.machine = !!(g && g.gm)),
    (l.all = !!(g && g.gm && g.gmAll)),
    (l.tools = !(g && g.gmTools === !1)),
    t());
}
function c(g) {
  ((l.self = !!g), t());
}
export { a, f as b, m as c, c as d };
