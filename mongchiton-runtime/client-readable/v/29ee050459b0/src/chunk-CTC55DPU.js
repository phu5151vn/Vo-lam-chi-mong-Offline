import { j as c } from "./chunk-7OQ5SQ62.js";
import { a as d, d as e } from "./chunk-CGC5VJEE.js";
import { aa as f, ca as g, e as h, f as i, h as j } from "./chunk-W452CKSA.js";
import { e as k, f as m } from "./chunk-6FNWBOG3.js";
import { a as n } from "./chunk-R5MHLD4X.js";
import { g as p } from "./chunk-QFW2SN56.js";
import { c as q } from "./chunk-ENOQP7AN.js";
import { i as r } from "./chunk-CHBC6OTK.js";
import { x as t } from "./chunk-DUIZS5LM.js";
var v = 400,
  $ = 11,
  X = 26,
  re = 21,
  ae = 204,
  pe = 1000 / 24;
function A(w, x, y, B, C, D, F, G) {
  w.appendChild(i(h("div", "gd-abs sg-input"), x, y, B, 20));
  let H = i(h("div", "gd-abs gd-l gd-clip" + (G ? " gd-center" : "")), C, D, F);
  return (w.appendChild(H), H);
}
var Y = null;
function we(u) {
  Y = u;
}
function Ie(u, w) {
  if (!n()) return ie(u, w);
  let x = null,
    y = () => x || (x = Y ? Y(u, w) : ie(u, w));
  return {
    get root() {
      return y().root;
    },
    get buy() {
      return y().buy;
    },
    isOpen: () => x !== null && x.isOpen(),
    npcId: () => (x ? x.npcId() : 0),
    ammo: () => (x ? x.ammo() : 0),
    open: (B, C, D) => y().open(B, C, D),
    close: () => x && x.close(),
    setInfo: (B) => x && x.setInfo(B),
    refresh: () => x && x.refresh(),
    explode: (B, C, D) => x && x.explode(B, C, D),
  };
}
function ie(w, x) {
  let y = f(w, {
      title: d["炮弹购买"],
      width: 586,
      height: 462,
      kind: "small",
      cls: "sg-cannon sg-plain",
      onClose: () => ac(),
    }),
    D = y.canvas;
  (D.appendChild(i(h("div", "gd-abs sg-box"), 424, 26, 149, 144)),
    D.appendChild(i(h("div", "gd-abs sg-box-clear"), 6, 21, 410, 409)),
    D.appendChild(i(h("div", "gd-abs sg-box-clear"), 415, 21, 164, 330)),
    D.appendChild(i(h("div", "gd-abs sg-box"), 415, 349, 164, 80)));
  let G = i(h("div", "gd-abs gd-l gd-wrap sg-cannon-head"), 200, 5, 260);
  ((G.textContent = d["火炮军团"]), D.appendChild(G));
  let H = i(h("img", "gd-abs sg-cannon-face"), 427, 29, 144, 137);
  ((H.alt = ""),
    (H.draggable = !1),
    D.appendChild(H),
    D.appendChild(i(h("div", "gd-abs sg-cannon-frame"), 424, 23, 153, 151)));
  let J = (ag, ah, ai) => {
    let aj = i(h("div", "gd-abs gd-l c-blue"), ah, ai, 260);
    ((aj.textContent = ag + "："), D.appendChild(aj));
  };
  J(d["攻城车种类"], 422, 177);
  let M = A(D, 435, 193, 125, 445, 193, 125, !1);
  J(d["攻城车威力"], 422, 217);
  let P = A(D, 435, 234, 125, 445, 235, 125, !1);
  J(d["落点误差范围"], 422, 258);
  let S = A(D, 505, 258, 69, 508, 258, 60, !0);
  J(d["伤害溅射范围"], 422, 280);
  let a0 = A(D, 505, 279, 69, 508, 280, 60, !0);
  J(d["现有炮弹数"], 422, 304);
  let a1 = A(D, 435, 321, 120, 445, 322, 110, !1),
    a2 = i(h("button", "gd-abs gd-step gd-sum", "+"), 554, 323, 19, 18);
  ((a2.type = "button"),
    a2.addEventListener("click", () => {
      a8.price > 0 && af.open(a8.price, a8.name, a8.ammo);
    }),
    D.appendChild(a2),
    D.appendChild(i(h("div", "gd-abs sg-line"), 417, 348, 161, 2)));
  let a3 = i(h("div", "gd-abs gd-l gd-wrap c-green"), 422, 354, 155);
  ((a3.textContent = d["鼠标移动到地图上点击后就会该点发炮发炮的10秒_new"]), D.appendChild(a3));
  let a4 = i(h("img", "gd-abs sg-cannon-map"), $, X, v, v);
  ((a4.alt = ""), (a4.draggable = !1), D.appendChild(a4));
  let a5 = h("div", "gd-abs sg-cannon-me");
  D.appendChild(a5);
  let a6 = h("div", "gd-abs sg-tip hidden");
  D.appendChild(a6);
  let a7 = h("img", "gd-abs sg-cannon-boom hidden");
  ((a7.alt = ""), (a7.draggable = !1), D.appendChild(a7));
  let a8 = { npcId: 0, ammo: 0, name: "", price: 0, ready: !1, w: 0, h: 0 },
    a9 = 0,
    aa = (ag) => {
      let ah = a4.getBoundingClientRect(),
        ai = ah.width > 0 ? v / ah.width : 1,
        aj = (ag.clientX - ah.left) * ai,
        ak = (ag.clientY - ah.top) * ai;
      return { mx: aj, my: ak, tx: Math.trunc((aj * a8.w) / v), ty: Math.trunc((ak * a8.h) / v) };
    };
  (a4.addEventListener("mousemove", (ag) => {
    if (a8.w <= 0) return;
    let ah = aa(ag);
    ((a6.textContent = ah.tx + "," + ah.ty),
      (a6.style.left = $ + ah.mx + 15 + "px"),
      (a6.style.top = X + ah.my + 25 + "px"),
      a6.classList.remove("hidden"));
  }),
    a4.addEventListener("mouseleave", () => a6.classList.add("hidden")),
    a4.addEventListener("click", (ag) => {
      if (!a8.ready || a8.w <= 0 || a8.npcId <= 0 || a8.ammo <= 0) return;
      let ah = aa(ag);
      x.fire(a8.npcId, a8.ammo, ah.tx, ah.ty);
    }));
  function ab() {
    (a9 !== 0 && (clearInterval(a9), (a9 = 0)), a7.classList.add("hidden"));
  }
  function ac() {
    (ab(), af.close(), a6.classList.add("hidden"));
  }
  function ad() {
    for (let ag of [M, P, S, a0, a1]) ag.textContent = "";
    ((a8.ready = !1),
      (a8.price = 0),
      H.classList.add("hidden"),
      a4.classList.add("hidden"),
      a5.classList.add("hidden"));
  }
  let af = (() => {
    let ag = h("div", "vl-pop-veil sg-ammo-veil hidden");
    ag.dataset.stack = "none";
    let ah = f(w, {
      title: d["炮弹购买"],
      width: 294,
      height: 315,
      kind: "small",
      cls: "sg-ammo sg-plain",
      onOpen: () => {
        (ag.classList.remove("hidden"), (ag.style.zIndex = ah.root.style.zIndex || ""));
      },
      onClose: () => ag.classList.add("hidden"),
    });
    ((ah.root.dataset.stack = "modal"),
      w.insertBefore(ag, ah.root),
      q(() => {
        ah.visible && (ag.style.zIndex = ah.root.style.zIndex || "");
      }),
      typeof window < "u" &&
        typeof window.addEventListener == "function" &&
        window.addEventListener(
          "keydown",
          (at) => {
            let au = at.target,
              av =
                !!au &&
                (au.tagName === "INPUT" ||
                  au.tagName === "TEXTAREA" ||
                  au.isContentEditable === !0);
            ah.visible && p() === 0 && !av && at.stopImmediatePropagation();
          },
          !0,
        ));
    let ai = ah.canvas;
    ai.appendChild(i(h("div", "gd-abs sg-ammo-bg"), 6, 2, 282, 281));
    let aj = i(h("div", "gd-abs gd-l gd-wrap sg-html"), 15, 8, 260);
    (m(aj, k(d["AmmoBuyPanel#任何战争的背后"]), void 0, !0), ai.appendChild(aj));
    let ak = i(h("img", "gd-abs sg-cannon-face"), 78, 51, 144, 137);
    ((ak.alt = ""),
      (ak.draggable = !1),
      ai.appendChild(ak),
      ai.appendChild(i(h("div", "gd-abs sg-cannon-frame"), 73, 45, 153, 151)));
    let al = i(h("div", "gd-abs gd-l c-orange"), 9, 207, 260);
    ai.appendChild(al);
    let am = i(h("div", "gd-abs gd-l gd-center"), 185, 207, 90);
    ai.appendChild(am);
    let an = i(h("div", "gd-abs gd-l gd-wrap c-orange"), 9, 228, 260);
    ((an.textContent = d["AmmoBuyPanel#购买数量"]), ai.appendChild(an));
    let ao = i(j("gd-abs sg-ammo-count", { maxLength: 6 }), 104, 228, 118, 20);
    ao.inputMode = "numeric";
    let ap = () => Math.max(1, Math.trunc(Number(ao.value.replace(/\D/g, "")) || 0));
    ao.addEventListener("input", () => {
      ao.value = String(ap());
    });
    let aq = i(h("button", "gd-abs gd-step gd-sub", "-"), 78, 229, 19, 18),
      ar = i(h("button", "gd-abs gd-step gd-sum", "+"), 224, 229, 19, 18);
    ((aq.type = "button"),
      (ar.type = "button"),
      aq.addEventListener("click", () => {
        ap() > 1 && (ao.value = String(ap() - 1));
      }),
      ar.addEventListener("click", () => {
        ao.value = String(Math.min(ap() + 1, 999999));
      }),
      ai.append(aq, ao, ar));
    let as = 0;
    return (
      ai.appendChild(
        i(
          g(d["确定购买"], () => {
            let at = ap();
            (ah.close(), a8.npcId > 0 && as > 0 && x.buy(a8.npcId, as, at));
          }),
          60,
          257,
        ),
      ),
      ai.appendChild(
        i(
          g(d["取消"], () => ah.close()),
          195,
          257,
        ),
      ),
      {
        root: ah.root,
        open(at, au, av) {
          ((as = av),
            (am.textContent = String(at)),
            (al.textContent = au + d["AmmoBuyPanel#每颗炮弹售价"]),
            (ak.src = t("/res/ui/huopao/imgpaodan" + av + ".png")),
            (ao.value = "1"),
            ah.open());
        },
        close: () => ah.close(),
      }
    );
  })();
  return {
    root: y.root,
    buy: af,
    isOpen: () => y.visible,
    npcId: () => a8.npcId,
    ammo: () => a8.ammo,
    open(ag, ah, ai) {
      (ad(), (a8.npcId = ag), (a8.ammo = ah), (a8.name = ai));
      let aj = x.scene();
      ((a8.w = aj ? aj.w : 0),
        (a8.h = aj ? aj.h : 0),
        (y.title.textContent = d["炮弹购买"]),
        y.open(),
        x.ask(ag, ah));
    },
    close() {
      (y.close(), ac());
    },
    setInfo(ag) {
      if (!y.visible || ag.ammo !== a8.ammo) return;
      let ah = x.scene();
      if (!ah) return;
      ((a8.w = ah.w),
        (a8.h = ah.h),
        (a8.price = ag.price),
        r(a4, "smallMap/" + ah.pathName + ".jpg"),
        a4.classList.remove("hidden"));
      let ai = x.self();
      (ai &&
        ah.w > 0 &&
        ah.h > 0 &&
        ((a5.style.left = (ai.tx * v) / ah.w + "px"),
        (a5.style.top = (ai.ty * v) / ah.h + "px"),
        a5.classList.remove("hidden")),
        (M.textContent = a8.name),
        (P.textContent = x.damageText ? x.damageText(ag.damage) : e(ag.damage)),
        (S.textContent = ag.miss + d["格"]),
        (a0.textContent = ag.scope + d["格"]),
        (a1.textContent = String(ag.count)),
        (H.src = t("/res/ui/huopao/img" + ag.ammo + ".png")),
        H.classList.remove("hidden"),
        (a8.ready = !0));
    },
    refresh() {
      y.visible && a8.npcId > 0 && a8.ammo > 0 && x.ask(a8.npcId, a8.ammo);
    },
    explode(ag, ah, ai) {
      if (!y.visible || ag !== a8.ammo || a8.w <= 0 || a8.h <= 0) return;
      ab();
      let aj = "/art/res/data/mc/paodan" + (c - (ag % 2)) + ".swf/0.png";
      ((a7.style.left = (ah * v) / a8.w + $ - ae / 2 + "px"),
        (a7.style.top = (ai * v) / a8.h + X - ae / 2 + "px"));
      let ak = 1;
      ((a7.src = t(aj + "?frame=1")),
        a7.classList.remove("hidden"),
        (a9 = setInterval(() => {
          if ((ak++, ak > re)) {
            ab();
            return;
          }
          a7.src = t(aj + "?frame=" + ak);
        }, pe)));
    },
  };
}
export { we as a, Ie as b };
