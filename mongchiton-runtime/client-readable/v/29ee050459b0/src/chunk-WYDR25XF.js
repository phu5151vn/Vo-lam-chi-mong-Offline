import { b as f } from "./chunk-2RNPHYRH.js";
import { a as h, b as i, c as k } from "./chunk-ASOPM3FN.js";
import { i as n, j as o, k as q, m as r, n as s, o as t } from "./chunk-QMGGJAR7.js";
var I = 46,
  N = 168,
  g = 36,
  l = {
    1: [0, 0],
    2: [0, 41],
    3: [0, 82],
    4: [0, 123],
    5: [0, 164],
    6: [0, 205],
    7: [168, 0],
    8: [168, 41],
    9: [168, 82],
    10: [168, 123],
    11: [168, 164],
    12: [168, 205],
    13: [84, 205],
    14: [47, 205],
  },
  E = [121, 205],
  O = 16,
  S = { ...l, [o]: l[n], [q]: l[n], [r]: l[n], [s]: l[n] },
  _ = class {
    constructor(x, y, z) {
      ((this.store = y), (this.host = x), (this.actions = z), (this.bar = null), (this.views = []));
      for (let A of Object.keys(S)) {
        let B = Number(A),
          C = h("it-eslot");
        ((C.slot = B),
          (C.root.dataset.slot = A),
          (C.root.dataset.name = f[B] || ""),
          (C.root.style.left = S[B][0] + "px"),
          (C.root.style.top = S[B][1] + "px"),
          z.bind(C),
          x.appendChild(C.root),
          this.views.push(C));
      }
      ((this.jadeInfo = null),
        (this.jadeView = h("it-jade hidden")),
        (this.jadeView.slot = O),
        (this.jadeView.root.style.left = E[0] + "px"),
        (this.jadeView.root.style.top = E[1] + "px"),
        this.bindJadeTip(),
        x.appendChild(this.jadeView.root),
        y.onChange((D) => {
          (D === "body" || D === "defs") && (this.closeWeaponSelect(), this.render());
        }),
        x.addEventListener("pointerdown", (D) => {
          this.bar && !this.bar.contains(D.target) && this.closeWeaponSelect();
        }),
        this.render());
    }
    ["setJade"](x) {
      ((this.jadeInfo = x), this.renderJade());
    }
    ["renderJade"]() {
      let x = this.jadeInfo,
        y = this.jadeView;
      if (!x) {
        (y.root.classList.add("hidden"), i(y, void 0, null));
        return;
      }
      let z = this.store.def(x.id);
      (z || this.store.askDefs([x.id]),
        i(y, z, z ? this.jadeInst(x) : null, { mark: !1 }),
        (y.root.draggable = !1),
        y.root.classList.toggle("hidden", !z));
    }
    ["jadeInst"](x) {
      return {
        slot: O,
        id: x.id,
        count: 1,
        quality: 1,
        bind: !0,
        dur: 0,
        innate: 0,
        stars: [],
        opts: [],
        couple: x.couple,
      };
    }
    ["bindJadeTip"]() {
      let x = this.jadeView.root,
        y = this.actions.ui.tooltip;
      (x.addEventListener("pointerenter", (z) => {
        let A = this.jadeInfo;
        A &&
          this.store.def(A.id) &&
          y.show(
            A.id,
            () => this.actions.describeInst(this.jadeInst(A), "body"),
            z.clientX,
            z.clientY,
            { anchor: x },
          );
      }),
        x.addEventListener("pointermove", (z) => y.move(z.clientX, z.clientY)),
        x.addEventListener("pointerleave", () => y.hide()),
        x.addEventListener("dragstart", (z) => z.preventDefault()));
    }
    ["render"]() {
      this.renderJade();
      let x = this.store,
        y = x.shownWeaponSlot();
      for (let z of this.views) {
        let A = x.slots.get(z.slot) || null;
        if ((i(z, A ? x.def(A.id) : void 0, A), k(z, A), t.includes(z.slot))) {
          let B = y ? z.slot === y : z.slot === n;
          z.root.style.display = B ? "" : "none";
        }
      }
    }
    ["showWeaponSelect"]() {
      this.closeWeaponSelect();
      let x = this.store,
        y = x.shownWeaponSlot(),
        z = x.weaponLookSlots().filter((B) => B !== y);
      if (z.length === 0) return;
      let A = document.createElement("div");
      ((A.className = "it-jian-bar"),
        z.forEach((B, C) => {
          let D = x.slots.get(B),
            F = h("it-eslot it-jian");
          ((F.slot = B),
            (F.root.style.left = I + "px"),
            (F.root.style.top = N - g * C + "px"),
            i(F, x.def(D.id), D),
            (F.root.draggable = !1));
          let G = this.actions.ui.tooltip;
          (F.root.addEventListener("mouseenter", (H) => {
            G.show(D.id, () => this.actions.describe(B), H.clientX, H.clientY, { anchor: F.root });
          }),
            F.root.addEventListener("mouseleave", () => G.hide()),
            F.root.addEventListener("click", (H) => {
              (H.stopPropagation(), G.hide(), this.closeWeaponSelect(), x.selectWeaponLook(D.id));
            }),
            A.appendChild(F.root));
        }),
        this.host.appendChild(A),
        (this.bar = A));
    }
    ["closeWeaponSelect"]() {
      this.bar &&
        (this.bar.parentNode && this.bar.parentNode.removeChild(this.bar), (this.bar = null));
    }
  };
export { l as a, _ as b };
