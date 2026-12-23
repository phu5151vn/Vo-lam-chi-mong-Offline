import { a as i } from "./chunk-7VKXULTS.js";
import { a as j, b as k, d as o } from "./chunk-G4B32ENP.js";
import { a as q, e as s } from "./chunk-6FNWBOG3.js";
import { a as t, b as v, c as w, d as z, e as A } from "./chunk-OHRQIGPL.js";
import { x as B } from "./chunk-DUIZS5LM.js";
var b = B("/art/program526/skin/loginui.tse/");
function C(D) {
  let F = A(D);
  if (F) return F;
  let G = String(D).split("").join("_");
  return b + "ui.login.head.head_" + G + ".png";
}
function y(D, F) {
  let G = t[D === 1 ? 1 : 0];
  return Number.isInteger(F) && ((F >= G && F < G + 10) || (F >= G + v && F < G + v + 10));
}
var E = class {
  constructor(D, F) {
    ((this.onPick = F),
      (this.sex = -1),
      (this.root = j("div", "cp-head-picker hidden")),
      this.root.appendChild(j("div", "cp-head-title", i["请选择头像"])),
      this.root.appendChild(k("cp-head-close", "", "", () => this.close())),
      this.root.appendChild(j("div", "cp-head-bg")));
    for (let G = 0; G < w; G++) {
      let H = j("div", "cp-head-slot");
      ((H.style.left = 16 + (G % 5) * 70 + "px"),
        (H.style.top = 26 + Math.floor(G / 5) * 70 + "px"),
        this.root.appendChild(H));
    }
    this.heads = [];
    for (let I = 0; I < w; I++) {
      let J = k("cp-head-img", "", "", () => this.pick(I));
      ((J.style.left = 20 + (I % 5) * 70 + "px"),
        (J.style.top = 30 + Math.floor(I / 5) * 70 + "px"),
        J.addEventListener("mouseenter", () => {
          for (let K of this.heads) K.classList.toggle("is-over", K === J);
        }),
        this.heads.push(J),
        this.root.appendChild(J));
    }
    D.appendChild(this.root);
  }
  get ["visible"]() {
    return !this.root.classList.contains("hidden");
  }
  ["open"](D) {
    let F = D === 1 ? 1 : 0;
    (F !== this.sex &&
      ((this.sex = F),
      this.heads.forEach((G, H) => {
        G.style.backgroundImage = 'url("' + C(z(F, H)) + "\x22)";
      })),
      o(this.root, !1));
  }
  ["close"]() {
    o(this.root, !0);
  }
  ["pick"](D) {
    this.sex < 0 || (this.close(), this.onPick(z(this.sex, D)));
  }
};
function $() {
  return s(
    "<textformat leading='6'><font color='" +
      q.GREEN +
      "\x27>" +
      i["点击头像可更换头像"] +
      "<br></font></textformat>",
  );
}
export { C as a, y as b, E as c, $ as d };
