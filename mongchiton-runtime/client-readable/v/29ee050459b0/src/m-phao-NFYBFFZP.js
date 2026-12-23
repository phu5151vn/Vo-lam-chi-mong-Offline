import "./chunk-6W54ZZM5.js";
import { A as e, G as f, N as g, r as h, s as i, t as l } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { a as n } from "./chunk-CTC55DPU.js";
import { j as o } from "./chunk-7OQ5SQ62.js";
import { a as s, d as t } from "./chunk-CGC5VJEE.js";
import "./chunk-W452CKSA.js";
import "./chunk-HK34K3E6.js";
import "./chunk-M7UMLH45.js";
import "./chunk-F5NKVFOB.js";
import "./chunk-6FNWBOG3.js";
import "./chunk-77CHULEZ.js";
import "./chunk-NOBUJN2N.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import "./chunk-R5MHLD4X.js";
import "./chunk-QFW2SN56.js";
import "./chunk-ENOQP7AN.js";
import { i as u } from "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import { x as v } from "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
var x = { x: 505, y: 151, w: 460, h: 459 },
  q = 21,
  D = (204 * x.w) / 400,
  F = 1000 / 24;
function E(w) {
  return String(w || "").replace(/[\s:：]+$/u, "");
}
function J(w, y, A, B, G) {
  let I = w.width > 0 ? (y - w.left) / w.width : 0,
    K = w.height > 0 ? (A - w.top) / w.height : 0;
  return { tx: Math.trunc(I * B), ty: Math.trunc(K * G) };
}
function p(w, y, A, B, G, I, K) {
  let L = i(h("div", "mhs-t " + (A || ""), y), { x: B, y: G, w: I, h: K });
  return (w.append(L), L);
}
function k(w, y, A, B, G, I) {
  let K = i(h("div", "mhs-t" + (I ? " mhs-giua" : "")), { x: A, y: B, w: G }),
    L = l(y, "the");
  return (L.classList.add("mhs-nhan"), K.append(L), w.append(K), K);
}
function Q(w, G) {
  let N = { npcId: 0, ammo: 0, name: "", price: 0, ready: !1, w: 0, h: 0 },
    V = 0,
    X = e({
      tieuDe: s["炮弹购买"],
      x: 475,
      y: 51,
      w: 710,
      h: 634,
      tieuDeW: 289,
      ten: "mphao",
      onDong: () => ab(),
    }),
    Y = X.el;
  Y.append(i(h("div", "mhs-i mhs-i-phao-nen"), { x: 493, y: 89.75, w: 677, h: 576.5 }));
  let Z = i(h("div", "mhs-t mhs-giua"), { x: 632, y: 102, w: 400 });
  (Z.append(l(s["火炮军团"], "the-chon")), Y.append(Z));
  let a0 = i(h("img", "mphao-ban-do"), x);
  ((a0.alt = ""), (a0.draggable = !1), (a0.dataset.vlTap = "1"));
  let a1 = h("div", "gd-abs sg-cannon-me");
  a1.style.position = "absolute";
  let a2 = h("img", "mphao-no");
  ((a2.alt = ""), (a2.draggable = !1), i(a2, { w: D, h: D }), Y.append(a0, a1, a2));
  let a3 = i(h("img", "mphao-mat"), { x: 993, y: 172 });
  ((a3.alt = ""), (a3.draggable = !1), Y.append(a3), k(Y, s["攻城车种类"], 975, 329));
  let a4 = p(Y, "", "mhs-cam mhs-giua mhs-cat", 985, 357.5, 160);
  k(Y, s["攻城车威力"], 975, 396);
  let a5 = p(Y, "", "mhs-cam mhs-giua mhs-cat", 985, 424.5, 160);
  k(Y, s["落点误差范围"], 975, 463);
  let a6 = p(Y, "", "mhs-cam mhs-giua", 1095, 464.5, 60);
  k(Y, s["伤害溅射范围"], 975, 503);
  let a7 = p(Y, "", "mhs-cam mhs-giua", 1095, 504.5, 60);
  k(Y, s["现有炮弹数"], 975, 543);
  let a8 = p(Y, "", "mhs-so mhs-cam mhs-giua", 975, 579, 70);
  f({
    chu: "Mua thêm",
    kieu: "nho",
    x: 1055,
    y: 570,
    w: 100,
    h: 40,
    vao: Y,
    onBam: () => {
      N.price > 0 && ad.mo(N.price, N.name, N.ammo);
    },
  });
  let a9 = p(
    Y,
    s["鼠标移动到地图上点击后就会该点发炮发炮的10秒_new"],
    "mhs-slab mhs-xanh",
    514,
    625,
    640,
  );
  ((a9.style.lineHeight = "20px"),
    a0.addEventListener("click", (ae) => {
      if (!N.ready || N.w <= 0 || N.npcId <= 0 || N.ammo <= 0) return;
      let af = J(a0.getBoundingClientRect(), ae.clientX, ae.clientY, N.w, N.h);
      G.fire(N.npcId, N.ammo, af.tx, af.ty);
    }));
  function aa() {
    (V !== 0 && (clearInterval(V), (V = 0)), a2.classList.add("mhs-an"));
  }
  function ab() {
    (aa(), ad.dong());
  }
  function ac() {
    for (let ae of [a4, a5, a6, a7, a8]) ae.textContent = "";
    ((N.ready = !1), (N.price = 0));
    for (let af of [a3, a0, a1]) af.classList.add("mhs-an");
  }
  let ad = (() => {
    let ae = null,
      af = 0;
    return {
      get root() {
        return ae ? ae.el : null;
      },
      mo(ag, ah, ai) {
        ((af = ai),
          ae && ae.huy(),
          (ae = e({
            tieuDe: s["炮弹购买"],
            x: 415,
            y: 102,
            w: 450,
            h: 547,
            tieuDeW: 268,
            ten: "mhs-anh mhs-nho-dai mphao-mua",
          })),
          (ae.el.dataset.stack = "modal"),
          (ae.el.style.zIndex = "54"),
          ae.el.insertBefore(h("div", "mk-che"), ae.el.firstChild));
        let aj = ae.el;
        aj.append(i(h("div", "mhs-i mhs-i-mua-nen"), { x: 434, y: 139, w: 412, h: 416 }));
        let ak = p(
          aj,
          s["AmmoBuyPanel#任何战争的背后"].replace(/<br\s*\/?>/gi, "\x0a"),
          "mhs-slab mhs-cam mhs-giua",
          455,
          145,
          370,
        );
        ak.style.whiteSpace = "pre-line";
        let al = i(h("img", "mphao-mat"), { x: 568, y: 236 });
        ((al.alt = ""),
          (al.src = v("/res/ui/huopao/imgpaodan" + ai + ".png")),
          aj.append(al),
          p(aj, ah, "mhs-giua mhs-cat", 550, 405, 180),
          p(aj, E(s["AmmoBuyPanel#每颗炮弹售价"]), "mhs-ngoc", 490, 453.5),
          p(aj, String(ag), "mhs-so mhs-cam mhs-giua", 584, 456, 205),
          p(aj, E(s["AmmoBuyPanel#购买数量"]), "mhs-ngoc", 490, 498));
        let am = g({ x: 590, y: 492, w: 100, khe: 5, min: 1, max: 999999, giaTri: 1 });
        (aj.append(am.el),
          f({
            chu: s["确定购买"],
            x: 435,
            y: 564,
            khe: { x: 10 },
            vao: aj,
            onBam: () => {
              let an = am.giaTri;
              (this.dong(), N.npcId > 0 && af > 0 && G.buy(N.npcId, af, an));
            },
          }),
          f({ chu: s["取消"], x: 645, y: 564, khe: { x: 10 }, vao: aj, onBam: () => this.dong() }),
          ae.hien());
      },
      open(ag, ah, ai) {
        this.mo(ag, ah, ai);
      },
      dong() {
        ae && (ae.huy(), (ae = null));
      },
      close() {
        this.dong();
      },
    };
  })();
  return {
    get root() {
      return Y;
    },
    buy: ad,
    isOpen: () => X.mo,
    npcId: () => N.npcId,
    ammo: () => N.ammo,
    open(ae, af, ag) {
      (ac(), (N.npcId = ae), (N.ammo = af), (N.name = ag));
      let ah = G.scene();
      ((N.w = ah ? ah.w : 0), (N.h = ah ? ah.h : 0), X.hien(), G.ask(ae, af));
    },
    close() {
      (X.an(), ab());
    },
    setInfo(ae) {
      if (!X.mo || ae.ammo !== N.ammo) return;
      let af = G.scene();
      if (!af) return;
      ((N.w = af.w),
        (N.h = af.h),
        (N.price = ae.price),
        u(a0, "smallMap/" + af.pathName + ".jpg"),
        a0.classList.remove("mhs-an"));
      let ag = G.self();
      (ag &&
        af.w > 0 &&
        af.h > 0 &&
        (i(a1, { x: x.x + (ag.tx * x.w) / af.w, y: x.y + (ag.ty * x.h) / af.h }),
        a1.classList.remove("mhs-an")),
        (a4.textContent = N.name),
        (a5.textContent = G.damageText ? G.damageText(ae.damage) : t(ae.damage)),
        (a6.textContent = ae.miss + s["格"]),
        (a7.textContent = ae.scope + s["格"]),
        (a8.textContent = String(ae.count)),
        (a3.src = v("/res/ui/huopao/img" + ae.ammo + ".png")),
        a3.classList.remove("mhs-an"),
        (N.ready = !0));
    },
    refresh() {
      X.mo && N.npcId > 0 && N.ammo > 0 && G.ask(N.npcId, N.ammo);
    },
    explode(ae, af, ag) {
      if (!X.mo || ae !== N.ammo || N.w <= 0 || N.h <= 0) return;
      aa();
      let ah = "/art/res/data/mc/paodan" + (o - (ae % 2)) + ".swf/0.png";
      i(a2, { x: x.x + (af * x.w) / N.w - D / 2, y: x.y + (ag * x.h) / N.h - D / 2 });
      let ai = 1;
      ((a2.src = v(ah + "?frame=1")),
        a2.classList.remove("mhs-an"),
        (V = setInterval(() => {
          if ((ai++, ai > q)) {
            aa();
            return;
          }
          a2.src = v(ah + "?frame=" + ai);
        }, F)));
    },
  };
}
function mt(w) {
  (w.addStyle("css/m/hslk.css"), n(Q));
}
export { Q as bangPhao, mt as dung, E as nhanGon, J as oDuoiCham };
