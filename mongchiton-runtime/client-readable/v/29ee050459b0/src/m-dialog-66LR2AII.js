import { f as c } from "./chunk-6W54ZZM5.js";
import { v as d, w as e, z as g } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { T as h, f as i, g as l } from "./chunk-2VQ6R7QO.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import "./chunk-QFW2SN56.js";
import { i as m } from "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import { A as n } from "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
var nt = /^\u261e\s*/,
  U = 20,
  A = 279,
  G = 319,
  y = 540,
  S = 35,
  f = 10,
  Y = 11,
  $ = 14,
  N = 46,
  et = 672,
  j = 5,
  ot = 865;
function ct(p) {
  return p === h ? "chinh" : p === i ? "ngay" : p === l ? "tuan" : "phu";
}
function o(p, q, r) {
  let s = document.createElement(p);
  return (q && (s.className = q), r !== void 0 && (s.textContent = r), s);
}
function st(p) {
  return new Promise((q) => {
    let r = document.createElement("link");
    ((r.rel = "stylesheet"),
      (r.href = n(p)),
      (r.onload = () => q(!0)),
      (r.onerror = () => q(!1)),
      document.head.appendChild(r));
  });
}
var x = null;
function M(q, r, s, u) {
  x || ((x = o("span", "npcm-thuoc")), document.body.appendChild(x));
  let v = (O) => (
      (x.style.fontSize = O + "px"),
      (x.style.fontWeight = String(u)),
      (x.textContent = q),
      x.getBoundingClientRect().width
    ),
    z = v(s);
  if (z <= r) return { size: s, two: !1 };
  let E = Math.floor(((s * r) / z) * 2) / 2;
  if (E >= Y) return { size: E, two: !1 };
  let L = v($);
  return { size: Math.max(Y, Math.min($, Math.floor((($ * 2 * r * 0.92) / L) * 2) / 2)), two: !0 };
}
function Q(p) {
  let q = p.querySelector(".npc-btn-text");
  return (q ? q.textContent : p.textContent).replace(nt, "");
}
function w(p) {
  return (q) => {
    (q.stopPropagation(), p.click());
  };
}
function J(q) {
  let r = q.classList.contains("npc-leave"),
    s = o(
      "button",
      "npcm-nut" +
        (r ? " npcm-nut--roi" : "") +
        (q.classList.contains("npc-row-dim") ? " is-mo" : ""),
    );
  s.type = "button";
  let u = Q(q),
    v = o("span", "npcm-nut-chu", u),
    z = M(u, A - 31 - 8, 20, 600);
  return (
    (v.style.fontSize = z.size + "px"),
    s.append(v),
    z.two && s.classList.add("npcm-2"),
    s.addEventListener("click", w(q)),
    d(s),
    e(s, A, z.two ? N : S, { x: 10, y: f }),
    s
  );
}
function it(q) {
  if (q.classList.contains("npc-tip")) {
    let R = o("div", "npcm-nv npcm-nv--meta"),
      T = o("span", "npcm-nv-chu", q.textContent),
      V = M(q.textContent, y - 10 - 8, 18, 400);
    return (
      (T.style.fontSize = V.size + "px"),
      R.append(T),
      R.classList.toggle("npcm-2", V.two),
      R
    );
  }
  let s = (/npc-task-(accept|talk|handin|doing|fail)/.exec(q.className) || [])[1] || "accept",
    u = q.querySelector(".npc-task-link"),
    z = o(u ? "div" : "button", "npcm-nv npcm-nv--" + s);
  u || ((z.type = "button"), z.addEventListener("click", w(q)), d(z));
  let E = o("span", "npcm-nv-ico npcm-nv-ico--" + ct(Number(q.dataset.loai)));
  z.append(E);
  let L = u ? (q.querySelector(".npc-btn-text") || { textContent: "" }).textContent : Q(q),
    O = o("span", "npcm-nv-chu", L);
  if (u) {
    let W = o("button", "npcm-nv-link", u.textContent);
    ((W.type = "button"), W.addEventListener("click", w(u)), O.append("\x20", W));
  }
  let P = M(u ? L + "\x20" + u.textContent : L, y - 49 - 8, 18, 400);
  return (
    (O.style.fontSize = P.size + "px"),
    z.append(O),
    P.two && z.classList.add("npcm-2"),
    at(z),
    z
  );
}
function at(p) {
  p.tagName === "BUTTON" && e(p, y, p.classList.contains("npcm-2") ? N : S, { x: 10, y: f });
}
function lt(p) {
  let q = o(
    "button",
    "npcm-nv npcm-nv--meta" + (p.classList.contains("npc-row-dim") ? " is-mo" : ""),
  );
  q.type = "button";
  let r = p.querySelector(".npc-dest-meta");
  return (
    q.append(o("span", "npcm-nv-chu", r ? r.textContent : "")),
    q.addEventListener("click", w(p)),
    d(q),
    e(q, y, S, { x: 10, y: f }),
    q
  );
}
async function ft(q) {
  let s = q.game && q.game.tasks && q.game.tasks.dialog;
  if (!s || !s.box) return;
  (await st("css/m/npc.css"), (s.box.style.display = "none"));
  let u = g({ ten: "npcm", an: !0 }),
    z = o("div", "npcm-box"),
    P = o("div", "npcm-top"),
    R = o("div", "npcm-ten"),
    T = o("div", "npcm-loi"),
    W = o("div", "npcm-ghi");
  (P.append(R, T, W), P.append(s.portrait));
  let a0 = o("div", "npcm-duoi"),
    a1 = o("div", "npcm-ds");
  (a0.append(a1), a0.addEventListener("click", () => s.underEl.click()), z.append(P, a0));
  let a2 = o("button", "npcm-close");
  ((a2.type = "button"),
    a2.addEventListener("click", () => s.close()),
    u.append(z, a2),
    s.box.parentNode === u.parentNode && u.parentNode.insertBefore(u, s.box),
    (z.style.bottom = 720 - et + "px"));
  let a3 = null,
    a4 = !1;
  function a5() {
    if (!!s.box.classList.contains("hidden")) {
      (u.classList.add("hidden"), (a4 = !1));
      return;
    }
    ((R.textContent = s.nameEl.textContent),
      (T.textContent = s.textEl.textContent),
      W.replaceChildren(
        ...[...s.extraEl.children].map((ab) =>
          o("div", ab.classList.contains("npc-warn") ? "npcm-ghi-do" : "", ab.textContent),
        ),
      ));
    let a9 = s.listEl,
      aa = a9.querySelector(".npc-reply");
    if (
      (a3 && (a3.el.remove(), (a3 = null)),
      a1.replaceChildren(),
      a0.classList.toggle("npcm-duoi--tl", !!aa),
      aa)
    )
      ((a1.style.height = ""), a1.append(o("div", "npcm-dap", aa.textContent)));
    else {
      let ab;
      if (a9.classList.contains("npc-list-menu")) {
        let ag = [...a9.querySelectorAll(".npc-col-func > *")],
          ah = [...a9.querySelectorAll(".npc-col-task > *")];
        ab = [];
        for (let ai = 0; ai < Math.max(ag.length, ah.length); ai++)
          ab.push({ l: ag[ai] ? J(ag[ai]) : null, r: ah[ai] ? it(ah[ai]) : null });
      } else
        ab = [...a9.children].map((aj) => ({
          l: J(aj),
          r: aj.querySelector(".npc-dest-meta") ? lt(aj) : null,
        }));
      let ac = ab.some(
          (aj) =>
            (aj.l && aj.l.classList.contains("npcm-2")) ||
            (aj.r && aj.r.classList.contains("npcm-2")),
        )
          ? N
          : S,
        ad = Math.min(ab.length, j),
        ae = Math.max(ac, ad * (ac + f) - f);
      ((a1.style.height = ae + "px"),
        (a3 = c({
          x: 0,
          y: 0,
          w: ot,
          h: ae,
          dongCao: ac,
          khe: f,
          kieu: "tron",
          ds: ab,
          vao: a1,
          veDong(aj, ak, al) {
            (al.classList.add("npcm-dong"),
              aj.l && ((aj.l.style.left = "0px"), al.append(aj.l)),
              aj.r && ((aj.r.style.left = G - U + "px"), al.append(aj.r)));
          },
        })));
      let af = (aj, ak, al, am) => {
        if (am > 0) {
          let an = o("div", aj);
          ((an.style.cssText =
            "position:absolute;left:" +
            ak +
            "px;top:0;width:" +
            al +
            "px;height:" +
            (Math.min(am, j) * (ac + f) - f) +
            "px;margin:0;pointer-events:none"),
            a1.append(an));
        }
      };
      a9.classList.contains("npc-list-menu") &&
        (af("npc-col-func", 0, A, a9.querySelectorAll(".npc-col-func > *").length),
        af("npc-col-task", G - U, y, a9.querySelectorAll(".npc-col-task > *").length));
    }
    (a0.classList.toggle("npc-under-next", s.underEl.classList.contains("npc-under-next")),
      u.classList.remove("hidden"),
      a4 || m(u),
      (a4 = !0));
  }
  let a6 = s.guide.bind(s);
  s.guide = (a9, aa) => {
    (a5(), a6(a9, aa));
  };
  let a7 = !1,
    a8 = () => {
      a7 ||
        ((a7 = !0),
        queueMicrotask(() => {
          ((a7 = !1), a5());
        }));
    };
  (new MutationObserver(a8).observe(s.box, {
    childList: !0,
    subtree: !0,
    characterData: !0,
    attributes: !0,
    attributeFilter: ["class"],
  }),
    a5());
}
export { ft as dung };
