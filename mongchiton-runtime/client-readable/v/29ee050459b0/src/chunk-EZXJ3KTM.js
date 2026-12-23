import { a as e, e as f, g, h as i, i as l } from "./chunk-CGC5VJEE.js";
import { aa as m, ca as o, da as p, e as r, ea as t, f as u, ha as v } from "./chunk-W452CKSA.js";
import { a as x } from "./chunk-GVXMU6LM.js";
import { a as y } from "./chunk-DJ2JPWI3.js";
import { a as C, e as D, f as E } from "./chunk-6FNWBOG3.js";
import { m as G } from "./chunk-PI46AC43.js";
import { k as H, l as I } from "./chunk-YHLXW6RY.js";
import { G as K } from "./chunk-LJXN6APE.js";
import { i as N } from "./chunk-ENOQP7AN.js";
import { A as O, x as R } from "./chunk-DUIZS5LM.js";
var it = R("/art/program526/skin/ui.tse/"),
  ct = "res/data/mc/youlongziren.swf",
  pt = 0,
  rt = 115101,
  gt = R("/res/data/ico_jpg/icon_3982.jpg");
function B(S, T, U, W) {
  return u(r("div", "gd-abs gd-l gd-center gd-clip " + W), S, T, U);
}
function P(S, U, W, Y = C.WHITE, a0) {
  let a1 = u(r("div", "gd-abs gd-l sg-html"), S, U, a0);
  return (E(a1, D(W, Y), void 0, a0 !== void 0), a1);
}
function Tt(a0, a1) {
  let a2 = m(a0, {
      title: e["襄阳归属"],
      width: 680,
      height: 380,
      kind: "big",
      cls: "sg-lord",
      onClose: () => ai(),
    }),
    a3 = a2.canvas,
    a4 = u(r("div", "gd-abs sg-lord-bg"), 10, 2, 659, 301);
  a3.appendChild(a4);
  let a5 = u(r("img", "gd-abs sg-lord-mc"), 13, 24);
  ((a5.alt = ""), (a5.draggable = !1), a3.appendChild(a5));
  let a6 = u(r("div", "gd-abs sg-item"), 270, 127);
  G(a6, () => ({ id: rt, count: 1 }));
  let a7 = r("img", "sg-item-icon");
  ((a7.alt = ""),
    (a7.draggable = !1),
    (a7.src = gt),
    a6.appendChild(a7),
    a3.appendChild(a6),
    a3.appendChild(
      P(
        20,
        200,
        "<textformat leading='5'>" + e["XiangYangGuiShuPanel#帮主特权"] + "</textformat>",
        C.ORANGE,
      ),
    ));
  let a8 = B(314, 30, 353, "c-yellow");
  ((a8.textContent = e["帮会名字"]), a3.appendChild(a8));
  let a9 = [
      { key: "城主", x: 392, y: 74, gift: "每日免费领取金锭", n: 6 },
      { key: "副城主", x: 392, y: 119, gift: "每日免费领取银锭", n: 2 },
      { key: "兵马元帅", x: 387, y: 165, gift: "每日免费领取铁锭", n: 1 },
      { key: "政令大臣", x: 387, y: 212, gift: "每日免费领取铁锭", n: 1 },
      { key: "后勤总管", x: 387, y: 257, gift: "每日免费领取铁锭", n: 1 },
    ],
    aa = [];
  a9.forEach((am) => {
    a3.appendChild(t(e[am.key], am.x, am.y, "c-green"));
    let an = B(456, am.y, 119, "");
    (aa.push(an),
      a3.appendChild(an),
      a3.appendChild(t(e[am.gift] + "*" + am.n, 454, am.y + 20, "c-blue")));
  });
  let ab = u(r("div", "gd-abs sg-row"), 64, 314);
  ab.append(
    o(e["税率与税收"], () => ad.open()),
    o(e["城战声望商店购物"], () => a1.shop()),
  );
  let ac = u(r("div", "gd-abs sg-row"), 310, 314);
  if (
    (ac.append(
      o(e["攻城规则查询"], () => ag.open()),
      o(e["攻城日程查询"], () => af.open()),
      o(e["提交攻城申请"], () => ae.open()),
    ),
    a3.append(ab, ac),
    a1.bus)
  ) {
    let am = x({
      bus: a1.bus,
      kind: () => 4,
      onBam: () => a1.bus.emit("watch:open", { kind: 4 }),
      win: a2.root,
    });
    a2.root.append(am.el);
  }
  let ad = (() => {
      let an = m(a0, {
          title: e["襄阳城税率与税收"],
          width: 284,
          height: 264,
          kind: "small",
          cls: "sg-revenue",
        }),
        ao = an.canvas;
      ao.appendChild(u(r("div", "gd-abs sg-revenue-bg"), 6, 2, 272, 199));
      let ap = "RevenuePanel#";
      ao.appendChild(t(e[ap + "0"], 14, 10, "c-blue50"));
      let aq = B(137, 10, 75, "c-orange");
      (ao.appendChild(aq), ao.appendChild(t(e[ap + "1"], 14, 32, "c-blue50")));
      let ar = B(137, 32, 75, "c-orange");
      ao.appendChild(ar);
      let as = 0,
        au = 0,
        av = () => {
          ar.textContent = as + "%";
        },
        aw = u(r("button", "gd-abs gd-step gd-sub", "-"), 115, 31, 19, 18),
        ax = u(r("button", "gd-abs gd-step gd-sum", "+"), 214, 31, 19, 18);
      ((aw.type = "button"),
        (ax.type = "button"),
        aw.addEventListener("click", () => {
          as > 0 && (as--, av());
        }),
        ax.addEventListener("click", () => {
          as < au && (as++, av());
        }),
        ao.append(aw, ax),
        ao.appendChild(
          u(
            p(e["确定"], () => a1.setTax(as)),
            233,
            31,
          ),
        ),
        ao.appendChild(t(e[ap + "2"], 14, 60, "c-blue50")));
      let ay = t("", 118, 60, "c-orange");
      (ao.appendChild(ay), ao.appendChild(t(e[ap + "3"], 14, 82, "c-blue50")));
      let az = t("", 118, 82, "c-orange");
      ao.appendChild(az);
      let aA = u(r("div", "gd-abs gd-l sg-html"), 14, 105);
      return (
        ao.appendChild(aA),
        y(ao, "sec", [
          o(e[ap + "9"], () => {
            (an.close(), a1.takeTax());
          }),
          o(e["取消"], () => an.close()),
        ]),
        {
          root: an.root,
          open() {
            (E(aA, D(l())), an.open(), a1.askTax());
          },
          close: () => an.close(),
          set(aB) {
            ((as = Math.trunc((aB.rate / 10000) * 100)),
              (au = aB.c),
              (aq.textContent = as + "%"),
              av(),
              (ay.textContent = String(aB.yesterday)),
              (az.textContent = String(aB.left)),
              E(aA, D(i(aB.a, aB.b, aB.c))));
          },
        }
      );
    })(),
    ae = (() => {
      let an = m(a0, {
          title: e["提交攻城申请"],
          width: 284,
          height: 264,
          kind: "small",
          cls: "sg-submit",
        }),
        ao = an.canvas;
      ao.appendChild(u(r("div", "gd-abs sg-submit-bg"), 6, 2, 272, 199));
      let ap = "SumbitGongChengPanel#";
      (ao.appendChild(
        P(
          13,
          4,
          "<textformat leading='0.1'>" + e[ap + "0"].replace("$0", C.ORANGE) + "</textformat>",
        ),
      ),
        ao.appendChild(
          P(16, 64, e[ap + "1"].replace("$0", C.ORANGE) + e[ap + "2"].replace("$0", C.WHITE)),
        ));
      let aq = u(r("div", "gd-abs gd-l sg-html gd-wrap"), 10, 107, 270);
      ao.appendChild(aq);
      let ar = o(e[ap + "3"], () => {
        (an.close(), a1.register());
      });
      y(ao, "sec", [ar]);
      let as = v((ax) => a1.setAuto(ax));
      as.root.classList.add("sg-tudk");
      let au = t("Tự động đăng ký Công Thành", 37, 185, "c-orange sg-tudk-chu");
      ao.append(u(as.root, 12, 184), au);
      let av = (ax, ay) => {
        (as.set(ax),
          as.enable(ay),
          au.classList.toggle("is-off", !ay),
          (as.root.title = au.title =
            ay
              ? "Bật thì mỗi kỳ công thành máy chủ tự đăng ký cho bang (trừ 1 Bang Chủ Lệnh)."
              : "Chỉ bang chủ hoặc phó bang đổi được."));
      };
      av(!0, !1);
      let aw = (ax) => E(aq, D(g(ax)), void 0, !0);
      return {
        root: an.root,
        open() {
          (aw(Date.now()), an.open(), a1.askDate());
        },
        close: () => an.close(),
        setTime: aw,
        setAuto: av,
      };
    })(),
    af = (() => {
      let an = m(a0, {
          title: e["攻城日程查询"],
          width: 284,
          height: 264,
          kind: "small",
          cls: "sg-todo sg-plain",
        }),
        ao = u(r("div", "gd-abs sg-todo-view"), 6, 2, 252, 230),
        ap = r("div", "sg-todo-content");
      (ao.appendChild(ap), an.canvas.appendChild(ao));
      let aq = new K({ parent: an.canvas, viewport: ao, content: ap, x: 258, y: 2, height: 230 }),
        ar = (as) => {
          ap.textContent = "";
          let au = 5;
          for (let av of as) {
            let aw = u(r("div", "gd-abs gd-l sg-html"), 15, au);
            E(aw, D(e["GongChengToDoPanel#0"], C.ORANGE));
            let ax = u(r("div", "gd-abs gd-l sg-html"), 84, au),
              ay = D(f(av));
            (E(ax, ay), ap.append(aw, ax));
            let az = ay.lines.length * (15 + ay.leading) + 4,
              aA = u(r("div", "gd-abs sg-line"), 0, au + az + 5, 252, 2);
            (ap.appendChild(aA), (au += az + 10));
          }
          ((ap.style.height = au + "px"), aq.update(au));
        };
      return {
        root: an.root,
        open() {
          (ar([]), an.open(), a1.askList());
        },
        close: () => an.close(),
        set: ar,
      };
    })(),
    ag = (() => {
      let an = r("div", "sg-help hidden"),
        ao = r("img", "sg-help-bg");
      ((ao.alt = ""), (ao.draggable = !1));
      let ap = r("button", "sg-help-close", "Đóng");
      return (
        (ap.type = "button"),
        ap.addEventListener("click", () => an.classList.add("hidden")),
        an.append(ao, ap),
        a0.appendChild(an),
        {
          root: an,
          open() {
            ((ao.src = O("img/brand/gongchengHelpBg.png")), an.classList.remove("hidden"), N(an));
          },
          close: () => an.classList.add("hidden"),
        }
      );
    })(),
    ah = () => H(a5, ct, pt, { mode: "tick" }),
    ai = () => I(a5);
  function aj() {
    a8.textContent = "";
    for (let an of aa) an.textContent = "";
  }
  function ak() {
    if (a2.visible) {
      al();
      return;
    }
    (aj(),
      (a4.style.backgroundImage = 'url("' + it + 'ui.xiangyang.adscription.ui.png")'),
      a2.open(),
      ah(),
      a1.askLord());
  }
  function al() {
    (ai(), a2.close());
  }
  return {
    root: a2.root,
    open: ak,
    close: al,
    isOpen: () => a2.visible,
    setLord(an) {
      ((a8.textContent = an.guildName),
        aa.forEach((ao, ap) => {
          ao.textContent = an.names[ap + 1] || e["无"];
        }));
    },
    refresh() {
      a2.visible && a1.askLord();
    },
    revenue: ad,
    submit: ae,
    todo: af,
    help: ag,
    closeAll() {
      (al(), ad.close(), ae.close(), af.close(), ag.close());
    },
  };
}
export { ct as a, pt as b, rt as c, Tt as d };
