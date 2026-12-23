import "./chunk-6W54ZZM5.js";
import { A as d, D as e, I as f, N as g, r as i, s } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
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
var b = 350;
function A(j) {
  let k = {};
  (j.bus.emit("audio:m", k), k.settings && k.dat && k.dat(B(j.addStyle, k.settings, k.on)));
}
function B(j, k, l) {
  j("css/m/am-luong.css");
  let p = d({
    tieuDe: "Âm Thanh",
    x: 340,
    y: 100,
    w: 600,
    h: 420,
    tieuDeW: 300,
    ten: "mal-am-luong",
    onDong: () => l.closed(),
  });
  e({ x: 350, y: 166, w: 580, h: 324, vao: p.el });
  let q = (G, H, I, J, K) => p.el.append(s(i("div", "mal-t " + K, G), { x: H, y: I, w: J })),
    t = (G, H, I, J, K, M) => {
      q(H, 385, G + 6, 180, "mal-nhan");
      let N = 0,
        O = g({
          x: 570,
          y: G,
          w: 90,
          min: 0,
          max: 100,
          buoc: 1,
          giaTri: J(),
          vao: p.el,
          onDoi: (P) => {
            (K(P / 100), F(), l.change(), clearTimeout(N), (N = setTimeout(M, b)));
          },
        });
      return (O.el.classList.add("mal-so-" + I), q("%", 770, G + 6, 40, "mal-nhan"), O);
    },
    u = t(
      186,
      "Nhạc nền",
      "music",
      () => Math.round(k.music * 100),
      (G) => {
        k.music = G;
      },
      () => {
        k.music > 0 && ((k.musicRestore = k.music), l.change());
      },
    ),
    v = t(
      246,
      "Tiếng động tác",
      "sfx",
      () => Math.round(k.sfx * 100),
      (G) => {
        k.sfx = G;
      },
      () => l.preview(),
    ),
    z = f({
      chu: "Tắt nhạc nền và âm thanh",
      x: 385,
      y: 316,
      khe: { y: 10 },
      vao: p.el,
      onDoi: (G) => {
        ((k.mute = G), F(), l.change());
      },
    });
  z.el.classList.add("mal-tat-tieng");
  let C = f({
    chu: "Tiếng tim đập khi sinh lực thấp",
    x: 385,
    y: 362,
    khe: { y: 10 },
    vao: p.el,
    onDoi: (G) => {
      ((k.heart = G), l.change());
    },
  });
  C.el.classList.add("mal-tim");
  let E = s(i("div", "mal-t mal-trang-thai hidden"), { x: 385, y: 420, w: 520 });
  p.el.append(E);
  function F() {
    (u.datGiaTri(Math.round(k.music * 100)),
      v.datGiaTri(Math.round(k.sfx * 100)),
      z.datBat(k.mute),
      p.el.classList.toggle("mal-dang-tat", !!k.mute),
      C.datBat(k.heart));
  }
  return (
    F(),
    {
      win: p,
      sync: F,
      toggle() {
        if (p.mo) {
          p.dong();
          return;
        }
        (F(), p.hien(), l.opened());
      },
      setStatus(G) {
        ((E.textContent = G), E.classList.toggle("hidden", !G));
      },
    }
  );
}
export { A as dung };
