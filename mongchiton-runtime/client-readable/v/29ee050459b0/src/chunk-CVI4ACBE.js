import { f, o as g, p as i } from "./chunk-Q4RYJVDZ.js";
import { a as p, c as q, e as r, g as s } from "./chunk-UVAPVEH3.js";
import { a as t } from "./chunk-DJ2JPWI3.js";
import { a as u } from "./chunk-Q5AQQHQ5.js";
import { a as z, b as A } from "./chunk-TALRHGFH.js";
var j = "#ffd700",
  E = "#87ceeb",
  a = (B, G) => "<font color='" + B + "\x27>" + G + "</font>";
function L(B) {
  return (
    a(j, q("#虎翼本属上古邪兵之列，曾被神器击碎散落于世，自此销声匿迹于世。")) +
    "<br>" +
    a(p.green, q("#后人机缘巧合之下重铸虎翼，但其展现其的实力却大不如前！")) +
    "<br>" +
    a(E, q(B))
  );
}
var n = (B) => a(p.yellow, q(B)) + "<br>",
  c = (B) => a(p.white, "    " + q(B)) + "<br>",
  k = {
    open: {
      op: f.Open,
      title: "#开光",
      start: "#开光",
      intro: "#传说通过开光灵石便能让虎翼重新觉醒为神兵，大展远古神兵之威！",
      body: (B) =>
        n("#激活条件：") +
        c("#拥有虎翼神兵") +
        n("#隐藏属性激活后加成：") +
        c("#攻击：6500，血量上限：100000") +
        c("#所有武功层数增加2层") +
        c("#减少50%被击落下坐骑的几率") +
        n("#激活将消耗：") +
        B +
        "<br>" +
        n("#激活成功几率：") +
        a(p.white, "    100%"),
      cost: (B, G) => B + G + q("#颗"),
      joiner: ",",
    },
    spirit: {
      op: f.Spirit,
      title: "#灵化",
      start: "#灵化",
      intro: "#传说中通过灵化,能让虎翼获得神秘的力量，大展远古神兵之威！",
      body: (B) =>
        n("#灵化条件：") +
        c("#拥有虎翼神兵") +
        n("#灵化效果：") +
        c("#虎翼将拥有6条附加属性(攻击力)") +
        c("#附加属性的初始值为1") +
        n("#灵化将消耗：") +
        B +
        "\x0a" +
        n("#灵化成功几率：") +
        a(p.white, "    100%"),
      cost: (B, G) => B + G + q("#颗"),
      joiner: "",
    },
    wash: {
      op: f.Wash,
      title: "#洗炼",
      start: "#洗炼",
      intro: "#传说中通过洗炼,能让虎翼攻击力得到大幅提升！",
      body: (B) =>
        n("#洗炼条件：") +
        c("#拥有已灵化的虎翼神兵") +
        n("#洗炼效果：") +
        c("#每次洗炼能随机增加1至10点") +
        c("#每条附加属性满值为600") +
        n("#洗炼将消耗：") +
        B +
        "\x0a" +
        n("#洗炼成功几率：") +
        a(p.white, "    100%"),
      cost: (B, G) => B + "\x20" + G + q("#颗"),
      joiner: "",
    },
    expand: {
      op: f.Expand,
      title: "#激活",
      start: "#激活",
      intro: "#传说中通过激活,能让虎翼获得神秘的力量，大展远古神兵之威！",
      body: (B) =>
        n("#激活条件：") +
        c("#拥有虎翼神兵") +
        n("#激活效果：") +
        c("#攻击：+5000") +
        n("#激活将消耗：") +
        B +
        "\x0a" +
        n("#激活成功几率：") +
        a(p.white, "    100%"),
      cost: (B, G) => B + "×" + G,
      joiner: "",
    },
  };
function D(B, G) {
  return B.store.countOf(G);
}
var I = class extends u {
    constructor(B, G, H) {
      let J = k[G];
      (super(B, {
        className: "eq-huyi eq-huyi-" + G,
        title: q(J.title),
        skin: "panel",
        onClose: () => this.afterClose(),
      }),
        (this.kind = G),
        (this.def = J),
        (this.items = H.items),
        (this.store = H.store),
        (this.slot = 0));
      let K = this.body,
        M = z("div", "eq-rich eq-huyi-intro");
      (r(M, L(J.intro)),
        (this.text = z("div", "eq-rich eq-huyi-text")),
        K.append(M, z("div", "eq-huyi-box it-skin"), this.text));
      let N = G === "open" ? 2 : 1;
      this.mats = [];
      for (let O = 0; O < N; O++) {
        let P = z("div", "eq-huyi-name eq-huyi-name" + (O + 1)),
          Q = new s("eq-huyi-face eq-huyi-face" + (O + 1), this.items);
        (K.append(P, z("div", "eq-huyi-slot eq-huyi-slot" + (O + 1)), Q.root),
          this.mats.push({ name: P, face: Q }));
      }
      ((this.startBtn = A("it-btn2 eq-huyi-start", q(J.start), "", () => this.onStart())),
        K.appendChild(this.startBtn),
        this.store.onChange((R, T) => this.onStore(R, T)));
    }
    ["afterClose"]() {
      ((this.slot = 0), this.items.tooltip.hide());
    }
    ["onStore"](B, G) {
      B === "reset"
        ? this.close()
        : B === "shenbingInfo" && G.op === this.def.op
          ? this.show(G)
          : B === "shenbingResult" &&
            G.op === this.def.op &&
            (G.status === 1 ? this.close() : (this.slot = G.slot));
    }
    ["show"](B) {
      let G = this.kind !== "expand" || i.includes(B.itemId);
      if (((this.slot = B.slot), this.open(), !G)) return;
      let H = this.items.store,
        J = [];
      (this.mats.forEach((K, M) => {
        let N = B.mats[M],
          P = N ? H.def(N.id) : void 0,
          Q = P ? P.name : "",
          R = N ? D(this.items, N.id) : 0;
        if (
          ((K.name.textContent = Q),
          K.face.set(P, P ? { count: R, quality: 1, bind: !1 } : null, R <= 0),
          N)
        ) {
          let T =
            (M === 0 ? "    " : "") +
            this.def.cost(Q, N.count) +
            (M < this.mats.length - 1 ? this.def.joiner : "");
          J.push(a(R >= N.count ? p.green : p.red, T));
        }
      }),
        r(this.text, this.def.body(J.join(""))));
    }
    ["onStart"]() {
      this.store.shenbingStart(this.def.op, this.slot);
    }
  },
  F = class extends u {
    constructor(B, G) {
      (super(B, {
        className: "eq-legend",
        title: q("#史诗开封"),
        skin: "panel-btn",
        onClose: () => this.afterClose(),
      }),
        (this.items = G.items),
        (this.store = G.store),
        (this.slot = 0));
      let H = this.body;
      ((this.attr = z("div", "eq-rich eq-lg-attr")),
        (this.desc = z("div", "eq-rich eq-lg-desc")),
        (this.equipFace = new s("eq-lg-equip", this.items)),
        (this.matFace = new s("eq-lg-mat", this.items)),
        H.append(
          z("div", "eq-lg-top it-skin"),
          z("div", "eq-lg-mid it-skin"),
          z("span", "eq-lg-label eq-lg-label1", q("#当前装备") + "："),
          z("div", "eq-lg-slot eq-lg-slot1"),
          z("span", "eq-lg-label eq-lg-label2", q("#开封材料") + "："),
          z("div", "eq-lg-slot eq-lg-slot2"),
          this.equipFace.root,
          this.matFace.root,
          this.attr,
          this.desc,
        ),
        t(this.body, "pan", [A("it-btn2 eq-lg-start", q("#开封"), "", () => this.onStart())]),
        this.store.onChange((J, K) => this.onStore(J, K)));
    }
    ["afterClose"]() {
      ((this.slot = 0), this.items.tooltip.hide());
    }
    ["onStore"](B, G) {
      B === "reset"
        ? this.close()
        : B === "shenbingInfo" && G.op === f.Legend
          ? this.show(G)
          : B === "shenbingResult" && G.op === f.Legend && this.close();
    }
    ["show"](B) {
      let G = this.items.store;
      ((this.slot = B.slot), this.open());
      let H = G.slots.get(B.slot);
      this.equipFace.set(H ? G.def(H.id) : void 0, H ? { ...H, count: 1 } : null);
      let J = B.mats[0],
        K = J ? G.def(J.id) : void 0,
        M = J ? G.countOf(J.id) : 0;
      if (
        (this.matFace.set(K, K ? { count: M, quality: 1, bind: !1 } : null, !!J && M < J.count),
        J && J.id === g)
      ) {
        let N = B.kind === 1 ? q("#攻击") : "";
        (r(this.attr, a(p.yellow, q("#开封后增加属性") + "：<br>" + N + "+" + B.value)),
          r(
            this.desc,
            a(
              p.green,
              q("#上古神兵都将可以进行开封，开封后进阶为史诗神兵，从而施放神兵内强大的能量。"),
            ),
          ));
      } else (r(this.attr, ""), r(this.desc, ""));
    }
    ["onStart"]() {
      this.store.shenbingStart(f.Legend, this.slot);
    }
  };
export { a, L as b, k as c, I as d, F as e };
