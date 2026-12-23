import { c as e, d, l as f, p as g } from "./chunk-WK56O7VB.js";
import { i as h } from "./chunk-ENOQP7AN.js";
import { t as j } from "./chunk-CHBC6OTK.js";
var x = {
  panel: { title: "title", body: "canvas", head: 34, textY: 7 },
  panel_btn: { title: "title", body: "canvas_btn", head: 34, textY: 7 },
  sceondPanel: { title: "sceond_title", body: "second_canvas", head: 25, textY: 2 },
};
function v(k, q) {
  let u = x[q.kind],
    z = e("div", "mr-window hidden " + (q.className || ""));
  ((z.style.width = q.w + "px"),
    (z.style.height = q.h + "px"),
    (z.style.left = "calc(50% - " + Math.round(q.w / 2) + "px)"),
    (z.style.top = "calc(50% - " + Math.round(q.h / 2) + "px)"));
  let A = d(e("div", "mr-window-head"), 0, 0, q.w, u.head);
  j(A, u.title, { mode: "slice" });
  let B = e("div", "t-title mr-window-title", q.title);
  ((B.style.top = u.textY + 2 + "px"), A.appendChild(B));
  let C = d(e("div", "mr-window-body"), 0, u.head - 1, q.w, q.h - u.head + 1);
  j(C, u.body, { mode: "slice" });
  let D = {
      root: z,
      body: C,
      get visible() {
        return !z.classList.contains("hidden");
      },
      open() {
        (g(z, !1), h(z));
      },
      close() {
        D.visible && (g(z, !0), q.onClose && q.onClose());
      },
    },
    E = Math.floor((u.head - 18) / 2),
    F = d(
      f({ skin: "closeButton" }, "Đóng", () => D.close()),
      q.w - 19 - E,
      E,
      19,
      18,
    );
  return (F.classList.add("mr-close"), z.append(C, A, F), k.appendChild(z), D);
}
export { v as a };
