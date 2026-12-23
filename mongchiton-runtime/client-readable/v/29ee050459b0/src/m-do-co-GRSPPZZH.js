import { f as d } from "./chunk-6W54ZZM5.js";
import { A as e, G as f, O as g, R as h, r as j, s as m, t as n } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { f as o, g as p, j as q } from "./chunk-LJZ5ZDCZ.js";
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
var y = [556, 706, 826],
  k = [150, 120, 200],
  Y = 226,
  N = 567.5,
  W = 501.5,
  X = 5,
  b = { suuTam: "Sưu tầm", huongDan: "Hướng dẫn", hopTieuDe: "Thông báo", dongY: "Đồng ý" },
  $ = (r) =>
    o(r)
      .map((s) => s.text)
      .join(""),
  E = class {
    constructor(r, v) {
      ((this.t = r),
        (this.hooks = v),
        (this.sets = []),
        (this.progress = new Map()),
        (this.selected = 0),
        (this.openGrades = new Set()));
      let w = e({
        tieuDe: r("#古玩套件收集"),
        x: 220,
        y: 84,
        w: 836,
        h: 582,
        tieuDeW: 327,
        ten: "mdc",
        onDong: () => {},
      });
      ((this.w = w),
        (this.win = {
          get visible() {
            return w.mo;
          },
          open() {
            let R = !w.mo;
            (w.hien(), R && v.open());
          },
          close() {
            w.an();
          },
        }));
      let z = (R) => (w.them(R), R),
        C = (R, U, V, Z, a0) => z(m(j("div", "mdc-i mdc-i-" + R), { x: U, y: V, w: Z, h: a0 })),
        F = (R, U, V, Z, a0, a1) =>
          z(m(j("div", "mdc-t " + (U || ""), R), { x: V, y: Z, w: a0, h: a1 }));
      (C("nen", 239, 129, 800, 517),
        z(m(j("div", "mdc-t mdc-giua"), { x: 288, y: 140, w: 200, h: 33 })).append(
          n(b.suuTam, "the-chon"),
        ));
      let I = F(b.huongDan, "mdc-ngoc mdc-giua", 351, 549, 73, 27);
      I.style.left = "351px";
      let J = F(
        r("CurioCollectPanel#您可以将背包中的古玩分阶段提交"),
        "mdc-guide",
        250,
        586,
        275,
        50,
      );
      ((J.style.whiteSpace = "normal"),
        (this.ds = d({
          x: 250,
          y: 186,
          w: 275,
          h: 333,
          dongCao: 35,
          kieu: "tron",
          veDong: (R, U, V) => this.veDong(R, U, V),
        })));
      let K = this.ds.el.firstChild;
      ((K.style.left = "35px"),
        (K.style.width = "240px"),
        (this.ds.vs.node.style.left = "0px"),
        w.them(this.ds.el),
        (this.ten = F("", "mdc-vang", 566, 136, 165, 27)),
        (this.bar = g({ x: 736, y: 145, w: 280, h: 8, chu: "so", vao: w.el })),
        (this.thuong = F("", "mdc-vang mdc-thuong", 556, 189, 470, 27)));
      let M = r("CurioCollectPanel#需要套件")
        .trim()
        .split(/\s{2,}/);
      (["Yêu cầu", "Độ hoàn thiện", "Quái rơi"].forEach((R, U) =>
        F(M[U] || R, "mdc-ngoc mdc-giua", y[U], Y + 4.5, k[U], 27),
      ),
        (this.dong = z(j("div", "mdc-pane"))),
        F(r("CurioCollectPanel#背包中的数量").trim(), "mdc-vang", 566, 464, 450, 27),
        (this.o = z(j("div", "mdc-pane"))));
      let Q = (R, U) =>
        R.addEventListener("contextmenu", (V) => {
          (V.preventDefault(), h({ neo: R, dong: [{ chu: $(U), kieu: "mo-ta" }] }));
        });
      ((this.okBtn = f({
        chu: r("CurioCollectPanel#提交物品").trim(),
        kieu: "to",
        x: 543,
        y: 581,
        w: 200,
        h: 65,
        vao: w.el,
        onBam: () => this.act(v.submit),
      })),
        (this.drawBtn = f({
          chu: r("CurioCollectPanel#领取奖励").trim(),
          kieu: "vang",
          x: 839,
          y: 581,
          w: 200,
          h: 65,
          vao: w.el,
          onBam: () => this.act(v.reward),
        })),
        Q(
          this.okBtn,
          "" + r("CurioCollectPanel#自动将背包中的古玩进行提交") + r("CurioCollectPanel#已提交数"),
        ),
        Q(this.drawBtn, r("CurioCollectPanel#当收集进度为100%时")),
        this.renderContent());
    }
    ["act"](r) {
      this.selected > 0 && r(this.selected);
    }
    ["stateOf"](r) {
      let t = this.progress.get(r);
      return t ? t.state : 1;
    }
    ["update"](r, u) {
      if (
        ((this.sets = r),
        (this.progress = u),
        this.selected !== -1 && !r.some((v) => v.id === this.selected) && r.length > 0)
      ) {
        let v = r.slice().sort((w, x) => w.grade - x.grade || w.id - x.id)[0];
        ((this.selected = v.id), this.openGrades.add(v.grade));
      }
      this.render();
    }
    ["refresh"]() {
      this.win.visible && this.renderContent();
    }
    ["render"]() {
      (this.renderTree(), this.renderContent());
    }
    ["renderTree"]() {
      let r = [...new Set(this.sets.map((w) => w.grade))].sort((w, x) => w - x),
        u = [];
      for (let w of r)
        (u.push({ cap: w }),
          this.openGrades.has(w) &&
            this.sets.filter((x) => x.grade === w).forEach((x) => u.push({ bo: x })));
      ((this.items = u),
        this.ds.datDs(u, !0),
        this.ds.rows.forEach((x, z) =>
          x.classList.toggle("mdc-chon", u[z].bo != null && u[z].bo.id === this.selected),
        ));
      let v = this.ds.rows.reduce((x, z) => x + 35 + (parseFloat(z.style.marginTop) || 0), 0);
      this.ds.vs.update(v, !0);
    }
    ["veDong"](r, v, w) {
      let x = this.t;
      (w.classList.add("mdc-d"), (w.style.height = "35px"));
      let z = v > 0 ? this.items[v - 1] : null;
      if (
        ((w.style.marginTop = (v === 0 ? 0 : (z && z.cap != null) || r.cap != null ? 3 : 1) + "px"),
        (w.dataset.vlTap = "1"),
        r.cap != null)
      ) {
        let F = this.openGrades.has(r.cap);
        (w.classList.add("mdc-cap", F ? "mdc-mo" : "mdc-dong"),
          w.append(j("span", "mdc-cap-chu", r.cap + x("Shouji_ShoujiPlaneMediator#级收集"))),
          w.addEventListener("click", () => {
            (F ? this.openGrades.delete(r.cap) : this.openGrades.add(r.cap),
              (this.selected = -1),
              this.render());
          }));
        return;
      }
      let C = r.bo,
        D = this.stateOf(C.id) === 1;
      (w.classList.add("mdc-bo"),
        w.append(
          j("span", "mdc-bo-ten", C.name),
          j(
            "span",
            "mdc-bo-tt " + (D ? "mdc-chua" : "mdc-xong"),
            "(" + x(D ? "#未完成" : "#已完成") + ")",
          ),
        ),
        w.addEventListener("click", () => {
          ((this.selected = C.id), this.render());
        }));
    }
    ["renderContent"]() {
      let r = this.t,
        u = this.sets.find((C) => C.id === this.selected);
      if (((this.dong.textContent = ""), (this.o.textContent = ""), !u)) {
        ((this.ten.textContent = ""),
          (this.thuong.textContent = ""),
          this.bar.datGiaTri(0, 0),
          this.okBtn.datTat(!0),
          this.drawBtn.datTat(!0));
        return;
      }
      let v = this.stateOf(u.id),
        w = this.progress.get(u.id);
      ((this.ten.textContent = u.name),
        (this.thuong.textContent = (r("CurioCollectPanel#奖励") + u.rewardDesc).trim()));
      let x = 0,
        z = 0;
      (u.goods.slice(0, X).forEach((C, F) => {
        let I = w && w.got.has(C.id) ? w.got.get(C.id) : 0,
          J = v === 1 && I < C.count,
          K = Y + 36 * (F + 1) + 4.5,
          M = (V, Z, a0) => (m(a0, { x: V, y: K, w: Z, h: 27 }), this.dong.append(a0), a0);
        M(y[0], k[0], j("div", "mdc-t mdc-xanh mdc-giua", C.name));
        let Q = M(y[1], k[1], j("div", "mdc-t mdc-vang mdc-giua")),
          R = M(y[2], k[2], j("div", "mdc-t mdc-xanh mdc-giua"));
        if (J) {
          Q.append(
            j("span", "mdc-so mdc-do", String(I)),
            j("span", "", "/"),
            j("span", "mdc-so", String(C.count)),
          );
          let V = j("button", "mdc-link", C.monster);
          ((V.type = "button"),
            V.addEventListener("click", () => this.hooks.go(C)),
            R.append(V),
            (x += I));
        } else
          (Q.append(
            j("span", "mdc-so", String(C.count)),
            j("span", "", "/"),
            j("span", "mdc-so", String(C.count)),
          ),
            (R.textContent = C.monster),
            (x += C.count));
        z += C.count;
        let U = q(C.name, this.hooks.iconOf(C.id), this.hooks.bagCount(C.id));
        (U.classList.add("mdc-o"),
          m(U, { x: N + 97.5 * F, y: W }),
          this.hooks.faceTip(U, C.id),
          this.o.append(U));
      }),
        this.okBtn.datTat(v !== 1),
        this.drawBtn.datTat(v !== 3),
        v === 1 ? this.bar.datGiaTri(x, z) : (v === 3 || v === 2) && this.bar.datGiaTri(z, z));
    }
    ["alert"](r) {
      let u = e({
        tieuDe: b.hopTieuDe,
        x: 380,
        y: 130,
        w: 520,
        h: 440,
        tieuDeW: 202,
        hoaVan: !1,
        ten: "mdc-hop",
      });
      ((u.el.dataset.stack = "modal"), u.el.insertBefore(j("div", "mk-che"), u.el.firstChild));
      let v = m(j("div", "mk-bang"), { x: 400, y: 169, w: 480, h: 280 }),
        w = j("div", "mdc-hop-chu");
      (w.append(p(j("div"), r)), v.append(w), u.them(v));
      let x = () => u.huy();
      (u.them(f({ kieu: "to", chu: b.dongY, x: 540, y: 470, w: 200, h: 65, onBam: x })),
        u.nutDong.addEventListener("click", x),
        u.hien());
    }
  };
function H(r) {
  let s = {};
  (r.bus.emit("shouji:m-noi", s),
    s.dat && (r.addStyle("css/m/do-co.css"), s.dat((u, v) => new E(u, v))));
}
export { H as dung };
