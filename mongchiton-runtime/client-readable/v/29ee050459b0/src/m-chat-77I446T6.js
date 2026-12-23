import "./chunk-6W54ZZM5.js";
import {
  G as c,
  Y as e,
  e as f,
  l as h,
  n as i,
  r as j,
  s as l,
  t as m,
  u as n,
  v as o,
  w as p,
  z as r,
} from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { g as s } from "./chunk-SZ4CT54K.js";
import "./chunk-IBJSLRJ3.js";
import "./chunk-HVJ2L7BF.js";
import "./chunk-GWQED2RM.js";
import "./chunk-NS4DOI7Q.js";
import { d as t } from "./chunk-I2U25YQQ.js";
import "./chunk-PLARAXIY.js";
import "./chunk-4R5XLBLK.js";
import "./chunk-KSZHFDRR.js";
import "./chunk-6KYLOUH7.js";
import "./chunk-6XJ2E2W6.js";
import "./chunk-HROAJWRT.js";
import "./chunk-UHNAHVYH.js";
import "./chunk-KWP3NJEU.js";
import "./chunk-PI46AC43.js";
import "./chunk-77CHULEZ.js";
import "./chunk-NOBUJN2N.js";
import "./chunk-YHLXW6RY.js";
import { n as u } from "./chunk-LJXN6APE.js";
import "./chunk-XED3VBF3.js";
import "./chunk-OHRQIGPL.js";
import "./chunk-R5MHLD4X.js";
import "./chunk-QFW2SN56.js";
import { i as v } from "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
var _ = "Trò chuyện",
  g = null,
  k = null,
  S = !1;
function W(x, y) {
  let G = g && g.ui.querySelector(".chat-panel .sx-chat-field");
  G && (y && x ? (G.dataset.toi = "Mật › " + x) : delete G.dataset.toi);
}
function $(x, y) {
  let G = g && g.ui.querySelector(".chat-panel"),
    J = String(y || "")
      .replace(/<[^>]*>/g, "")
      .replace(/ξ[^;]*;?/g, "")
      .trim();
  if (!G || !J || u("loa")) return;
  let L = G.querySelector(":scope > .mkc-loa-chay");
  L || ((L = j("div", "mkc-loa-chay")), L.append(j("span")), G.append(L));
  let Z = L.firstChild;
  ((Z.textContent = J),
    Z.getAnimations().forEach((a3) => a3.cancel()),
    L.classList.remove("is-tat"),
    G.classList.add("mkc-co-loa"));
  let a0 = 575,
    a1 = -(Z.offsetWidth + 32),
    a2 = Z.animate(
      [{ transform: "translateX(" + a0 + "px)" }, { transform: "translateX(" + a1 + "px)" }],
      { duration: Math.max(450, (((a0 - a1) * 0.01) / 0.55) * 1000), easing: "linear" },
    );
  a2.onfinish = () => {
    (L.classList.add("is-tat"),
      setTimeout(() => {
        L.classList.contains("is-tat") && G.classList.remove("mkc-co-loa");
      }, 200));
  };
}
function Q() {
  return S;
}
function F(x = !0, y = {}) {
  if (g) {
    if (x) {
      let G = z();
      if (!G) return;
      if ((S || ((S = !0), G.vao()), G.f.classList.remove("hidden"), v(G.f), G.capNhat(), y.nhap)) {
        let J = G.panel.querySelector(".chat-input");
        J && J.focus();
      }
    } else k && S && ((S = !1), k.ra(), k.f.classList.add("hidden"));
  }
}
function V(x) {
  ((g = x),
    x.addStyle("css/m/chat.css"),
    x.bus.on("m:chat", (J) => F(!J || J.open !== !1, J || {})));
  let y = null;
  x.bus.on("voice:loi", (J) => {
    (y && y.remove(), (y = e(J, { giu: !0 })));
  });
  let G = x.ui.querySelector(".chat-panel > .chat-horn");
  (G && G.remove(),
    (t.open = U),
    (t.close = N),
    (s.anTienTo = !0),
    (s.doiMat = W),
    (s.chayLoa = $));
}
function z() {
  if (k) return k;
  let G = g.ui.querySelector(".chat-panel");
  if (!G || !G.querySelector(".chat-tabs .sx-tab")) return null;
  let J = r({ ten: "mkc", an: !0 }),
    L = l(j("div", "mkc-nen"), { x: 127, y: 115, w: 704, h: 553.5 }),
    Z = m(_, "chat-tieu"),
    a0 = l(j("div", "mkc-tieu"), { x: 158, y: 128, w: 300 });
  a0.append(Z);
  let a1 = o(p(j("button", "mkc-close"), 56, 56, { y: 2 }));
  ((a1.type = "button"),
    a1.setAttribute("aria-label", "Thu nhỏ"),
    l(a1, { x: 765, y: 116, w: 56, h: 56 }));
  let a2 = R(G.querySelector(".chat-log")),
    a3 = [a0, a1, a2.el],
    a4 = { parent: G.parentNode, next: G.nextSibling },
    a5 = !1,
    a6 = G.querySelector(".chat-log"),
    a7 = G.querySelector(".chat-tabs"),
    a8 = G.querySelector(".sx-channel-menu"),
    a9 = G.querySelector(".sx-channel"),
    aa = () => {
      let ac = a7.querySelector(".sx-tab.is-active .sx-tab-pc");
      n(Z, ac ? ac.textContent : _);
    };
  new MutationObserver(aa).observe(a7, { attributes: !0, attributeFilter: ["class"], subtree: !0 });
  let ab = () => {
    let ac = !!a8 && !a8.classList.contains("hidden");
    a9 && a9.classList.toggle("is-mo", ac);
    let ad = a9 && a9.querySelector(".sx-channel-label.is-on");
    if (a8 && ad) {
      for (let ae of a8.children) ae.classList.toggle("is-chon", ae.textContent === ad.textContent);
    }
  };
  return (
    a8 && new MutationObserver(ab).observe(a8, { attributes: !0, attributeFilter: ["class"] }),
    J.addEventListener("pointerdown", () => v(J)),
    a1.addEventListener("click", () => {
      (F(!1), g.bus.emit("m:chat:dong"));
    }),
    (k = {
      f: J,
      panel: G,
      vao() {
        ((a5 = G.classList.contains("hidden")),
          G.classList.remove("is-tall", "hidden"),
          G.classList.add("mkc-panel"),
          J.append(G),
          G.prepend(L),
          G.append(...a3));
      },
      ra() {
        (L.remove(),
          a3.forEach((ad) => ad.remove()),
          G.classList.remove("mkc-panel"),
          G.classList.toggle("hidden", a5),
          a4.parent &&
            a4.parent.insertBefore(G, a4.next && a4.next.parentNode === a4.parent ? a4.next : null),
          N());
        let ac = document.activeElement;
        ac && G.contains(ac) && typeof ac.blur == "function" && ac.blur();
      },
      capNhat() {
        (aa(), ab(), (a6.scrollTop = a6.scrollHeight), a2.dong());
      },
    }),
    k
  );
}
function R(G) {
  let J = l(j("div", "mk-ds mkc-sb"), { x: 800, y: 174, w: 25, h: 423 }),
    L = 367,
    Z = j("div", "vsb"),
    a0 = j("button", "vsb-up"),
    a1 = j("button", "vsb-down");
  ((a0.type = "button"),
    (a1.type = "button"),
    a0.setAttribute("aria-label", "Cuộn lên"),
    a1.setAttribute("aria-label", "Cuộn xuống"));
  let a2 = j("div", "vsb-slip");
  (Z.append(j("div", "vsb-track"), a0, a1, a2), J.append(Z));
  let a3 = () => {
    let a7 = G.scrollHeight - G.clientHeight;
    Z.classList.toggle("hidden", !(a7 > 1));
    let a8 = 387,
      a9 = a7 > 1 ? Math.min(a8, Math.max(36, (G.clientHeight / G.scrollHeight) * a8)) : 20;
    ((a2.style.height = a9 + "px"), (L = a8 - a9));
    let aa = a7 > 0 ? Math.max(0, Math.min(1, G.scrollTop / a7)) : 0;
    a2.style.top = 18 + Math.round(L * aa) + "px";
  };
  (G.addEventListener("scroll", a3),
    new MutationObserver(() => a3()).observe(G, { childList: !0 }));
  let a4 = 0,
    a5 = () => {
      (clearInterval(a4), (a4 = 0));
    };
  for (let [a7, a8] of [
    [a0, -1],
    [a1, 1],
  ]) {
    a7.addEventListener("pointerdown", (a9) => {
      if ((a9.button || 0) !== 0) return;
      let aa = () => G.scrollBy(0, a8 * 25);
      (aa(), a5(), (a4 = setInterval(aa, 100)));
    });
    for (let a9 of ["pointerup", "pointerleave", "pointercancel"]) a7.addEventListener(a9, a5);
  }
  let a6 = null;
  (a2.addEventListener("pointerdown", (aa) => {
    ((a6 = { y: aa.clientY, top: G.scrollTop }),
      a2.classList.add("is-down"),
      typeof a2.setPointerCapture == "function" && a2.setPointerCapture(aa.pointerId));
  }),
    a2.addEventListener("pointermove", (aa) => {
      if (a6) {
        let ab = i().k || 1;
        G.scrollTop =
          a6.top + ((aa.clientY - a6.y) / ab / Math.max(1, L)) * (G.scrollHeight - G.clientHeight);
      }
    }));
  for (let aa of ["pointerup", "pointercancel"])
    a2.addEventListener(aa, () => {
      ((a6 = null), a2.classList.remove("is-down"));
    });
  return { el: J, dong: a3 };
}
var w = null;
function N() {
  w && (w.remove(), (w = null));
}
function U(x, y, G, J) {
  if (!g || !h()) return !1;
  let L = r({ ten: "mkc-menu-khung", z: 58 });
  L.dataset.stack = "none";
  let Z = j("div", "sx-menu mkc-menu");
  L.append(Z);
  let a0 = 150,
    a1 = 10 + x.length * 50,
    a2 = f(i(), y, G),
    a3 = J ? J.y + J.h + 4 : 0,
    a4 = J
      ? a3 + a1 <= 712
        ? a3
        : Math.max(8, J.y - 4 - a1)
      : Math.round(Math.max(8, Math.min(a2.y - 20, 712 - a1))),
    a5 = Math.round(J ? Math.min(J.x, 1272 - a0) : Math.max(8, Math.min(a2.x + 10, 1272 - a0))),
    a6 = l(j("div", "mkc-m"), { x: a5, y: a4, w: a0, h: a1 });
  return (
    x.forEach((a7, a8) =>
      c({
        chu: a7.label,
        kieu: "nho",
        x: 10,
        y: 10 + a8 * 50,
        w: 130,
        h: 40,
        khe: { y: 10 },
        onBam: () => {
          (N(), a7.run());
        },
        vao: a6,
      }),
    ),
    Z.append(a6),
    (w = L),
    !0
  );
}
export { Q as chatDangMo, V as dung, F as moChat };
