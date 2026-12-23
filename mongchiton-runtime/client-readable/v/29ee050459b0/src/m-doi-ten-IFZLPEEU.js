import { c as d } from "./chunk-2JZK73XR.js";
import { a as e, b as g } from "./chunk-4SVFHYZU.js";
import "./chunk-6W54ZZM5.js";
import { A as i, G as j, I as m, J as n, M as o, W as q } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import "./chunk-4GUBAJLP.js";
import "./chunk-RASGG3N6.js";
import { a as r } from "./chunk-ZO6KR5WR.js";
import "./chunk-WKYB46DC.js";
import { a as t } from "./chunk-IERPFVGK.js";
import "./chunk-OB2HLUMW.js";
import "./chunk-Q6UOY3MJ.js";
import "./chunk-7ANFNOD6.js";
import "./chunk-4STKYQAT.js";
import "./chunk-FFIQRTQH.js";
import "./chunk-F5NKVFOB.js";
import "./chunk-Y4HCLIUF.js";
import "./chunk-OIG7TE4W.js";
import "./chunk-7VKXULTS.js";
import "./chunk-G4B32ENP.js";
import "./chunk-6FNWBOG3.js";
import "./chunk-NYNBJRZB.js";
import "./chunk-VJNV44KA.js";
import "./chunk-ASOPM3FN.js";
import "./chunk-QMGGJAR7.js";
import "./chunk-NR7G7JTR.js";
import "./chunk-TALRHGFH.js";
import "./chunk-ZSJPWQZ5.js";
import "./chunk-6XJ2E2W6.js";
import "./chunk-HROAJWRT.js";
import "./chunk-UHNAHVYH.js";
import "./chunk-KWP3NJEU.js";
import "./chunk-77CHULEZ.js";
import "./chunk-NOBUJN2N.js";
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
import "./chunk-5LYL4IQS.js";
import "./chunk-WOT6VMZA.js";
function S(u) {
  let v = {};
  if ((u.bus.emit("bagpass:m-noi", v), !(!v.rename && !v.guildRename))) {
    u.addStyle("css/m/thuoc-tinh.css");
    for (let [z, A] of [
      [v.rename, "mnv-doi-ten"],
      [v.guildRename, "mnv-doi-ten-bang"],
    ])
      z && w(z, A);
  }
}
function w(z, A) {
  let B = (L) => String(L || "").replace(/[:：]\s*$/, ""),
    C = z.keepBox ? 86 : 0,
    D = i({
      tieuDe: z.titleText.textContent,
      x: 418,
      y: 164 - C / 2,
      w: 444,
      h: 371 + C,
      tieuDeW: 327,
      ten: A,
      onDong: () => z.close(),
    }),
    E = -C / 2;
  e(D.el, "doi-ten", 436, 207.75 + E, 408, 223.5);
  let F = g(
    D.el,
    z.note.textContent + (z.keepNote ? "\x0a" + z.keepNote.textContent : ""),
    "mnv-vang",
    458,
    214 + E,
    364,
    102,
  );
  ((F.style.whiteSpace = z.keepNote ? "pre-line" : "normal"),
    (F.style.textAlign = "justify"),
    g(D.el, B(t["当前名称："]), "mnv-ngoc", 490, 351.5 + E, 85, 27));
  let G = n({ x: 575, y: 350 + E, w: 215, h: 30, giua: !0, vao: D.el });
  (G.el.classList.add("mnv-ten-hien"),
    g(D.el, B(t["新名称："]), "mnv-ngoc", 490, 391.5 + E, 85, 27));
  let H = o({ x: 575, y: 390 + E, w: 215, h: 30, khe: { y: 36 }, vao: D.el });
  (H.el.classList.add("mnv-ten-o"),
    H.input.addEventListener("keydown", (L) => L.stopPropagation()));
  let I = z.keepBox
    ? m({ chu: r.tick, x: 470, y: 462 + E, khe: { y: 50 }, vao: D.el, onDoi: (L) => z.setKeep(L) })
    : null;
  (I && I.el.classList.add("mnv-giu-ten"),
    j({
      kieu: "to",
      chu: t["确定"],
      x: 435,
      y: 450 + C + E,
      vao: D.el,
      onBam: () => {
        if (H.giaTri === "") {
          q({ tieuDe: t["提示"], chu: t["新名称不可为空！"], huy: null });
          return;
        }
        ((z.input.value = H.giaTri), z.submit());
      },
    }),
    j({ kieu: "to", chu: t["取消"], x: 645, y: 450 + C + E, vao: D.el, onBam: () => z.close() }));
  let J = () => G.datChu(z.current.textContent || "");
  d(z, "setName", J);
  function K() {
    let L = z.visible;
    (z.root.classList.toggle("mnv-an", L),
      L && !D.mo
        ? (H.datGiaTri(z.input.value), I && I.datBat(z.keep), J(), D.hien())
        : !L && D.mo && ((z.input.value = H.giaTri), D.an()));
  }
  (new MutationObserver(K).observe(z.root, { attributes: !0, attributeFilter: ["class"] }), K());
}
export { S as dung };
