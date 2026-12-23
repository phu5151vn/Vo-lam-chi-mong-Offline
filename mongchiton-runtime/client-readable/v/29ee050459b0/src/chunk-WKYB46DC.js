import { f as c } from "./chunk-HROAJWRT.js";
function p(d, f, g, h, i) {
  let j = document.createElement("div");
  return (
    (j.className = "cross-mask hidden"),
    (j.style.left = f + "px"),
    (j.style.top = g + "px"),
    (j.style.width = h + "px"),
    (j.style.height = i + "px"),
    d.appendChild(j),
    c((k) => j.classList.toggle("hidden", !k)),
    j
  );
}
export { p as a };
