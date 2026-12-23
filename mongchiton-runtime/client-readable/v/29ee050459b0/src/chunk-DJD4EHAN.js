import { a as c, c as d, e, f } from "./chunk-5JY3JGHJ.js";
import { a as g } from "./chunk-NYJIBZMS.js";
import { a as h, b as i, c as k, g as l } from "./chunk-FMDU6NXA.js";
import { o as m } from "./chunk-OB2HLUMW.js";
import { a as n, k as o, l as p } from "./chunk-LN5CHFOF.js";
import { a as r } from "./chunk-Y4HCLIUF.js";
import { a as s, b as t, d as u, e as v } from "./chunk-XJZTMF5B.js";
import { P as z, b as A } from "./chunk-NS4DOI7Q.js";
import { c as B } from "./chunk-6XJ2E2W6.js";
import { f as G } from "./chunk-HROAJWRT.js";
import { a as I } from "./chunk-KWP3NJEU.js";
import { d as K } from "./chunk-77CHULEZ.js";
import { J as L, u as N } from "./chunk-NOBUJN2N.js";
import { i as T } from "./chunk-ENOQP7AN.js";
var P = Object.freeze({
    加为好友: "Thêm bạn",
    发送私聊信息: "Gửi tin chat mật",
    展开更多操作: "Mở nhiều thao tác",
    帮邀: "Mời",
    赠花: "Tặng hoa",
    求婚: "Cầu hôn",
    看摊: "Xem hàng",
    双修: "Song tu",
    疗伤: "Trị liệu",
    成就对比: "Thành tựu",
    "MainUI_MainUIMediator#同性之间暂时不能求婚": "Cùng giới không thể cầu hôn",
  }),
  ce = 550,
  ue = 250;
function E(V) {
  return String(V).replace(/^\[[^\]]*\]/, "");
}
I({
  name: "look",
  init(a0) {
    let { bus: a1, socket: a2 } = a0;
    (a0.addStyle("css/look.css"),
      (L[h.Player] = "C.LookPlayer"),
      (L[k.Player] = "S.LookPlayer"),
      (L[h.Page] = "C.LookPage"),
      (L[k.Page] = "S.LookPage"));
    let a3 = () => (a0.game.self ? a0.game.self.id : 0),
      a4 = (as) => a1.emit("notice", { type: 1, text: as }),
      a5 = 0,
      a6 = 0,
      a7 = 0,
      a8 = [],
      a9 = new Set(),
      aa = new Map(),
      ab = new g(a0.ui),
      ac = () => (ad.info && ad.info.id === a5 ? ad.info : null),
      ad = new f(a0.ui, a0.game.items || null, ab, {
        onChat: () => ac() && a1.emit("social:whisper", { name: E(ac().name) }),
        onTrade: () => ac() && a1.emit("trade:request", { id: a5 }),
        onFriend: () => ac() && a2.send(A, (as) => as.u8(z).str(E(ac().name))),
        onTeam: () => ac() && a2.send(421, (as) => as.u8(0).i32(a5)),
        onLike: () => ac() && a2.send(n.Vote, (as) => as.i32(a5).u8(p)),
        onDislike: () => ac() && a2.send(n.Vote, (as) => as.i32(a5).u8(o)),
        onAchieve: () => {
          if (!ac()) return;
          let as = { id: a5, name: ac().name, handled: !1 };
          (a1.emit("achieve:compare", as), as.handled || a4("Hệ thống chưa hỗ trợ tính năng này!"));
        },
        onPower: () => ac() && a1.emit("power:open", { id: a5, rank: !0 }),
        onCompare: () => ac() && a1.emit("compare:open", { id: a5 }),
        onNotice: (as) => a4(as),
        onAsk: (as, at) => ai(as, at),
        onClose: () => {
          a5 = 0;
        },
      });
    a1.on("look:m-noi", (as) => {
      as.win = ad;
    });
    let af = [],
      ag = 0,
      ah = 0;
    function ai(as, at) {
      if (!(a5 > 0)) return;
      let au = af.findIndex((aw) => aw.def.page === as.page),
        av = { def: as, id: a5, arg: Number(at) >>> 0 };
      (au >= 0 ? (af[au] = av) : af.push(av), aj());
    }
    function aj() {
      if (ag || af.length === 0) return;
      let as = ue - (Date.now() - ah);
      if (as > 0) {
        ag = setTimeout(() => {
          ((ag = 0), aj());
        }, as);
        return;
      }
      let at = af.shift();
      (at.id === a5 &&
        ((ah = Date.now()),
        at.def.request
          ? at.def.request(at.id, at.arg)
          : a2.send(h.Page, (au) => au.u8(at.def.page).i32(at.id).u32(at.arg))),
        aj());
    }
    (e({
      deliver: (as, at, au) => {
        ad.visible && ad.tabs.deliver(as, at, au);
      },
      added: () => ad.tabs.sync(),
    }),
      a1.on("notice", (as) => as && ad.visible && ad.tabs.refused(as.text)),
      a1.on("vongchan:change", () => ad.paintVong()),
      a1.on("congtac:change", () => ad.paintVong()),
      a2.on(k.Page, (as) => {
        let at = as.u8(),
          au = as.u32(),
          av = d().find((ax) => ax.page === at);
        if (as.bad || !av || !av.read || au !== a5 || !ad.visible) return;
        let aw = av.read(as);
        as.bad || ad.tabs.deliver(av.key, au, aw);
      }),
      a1.on("attr:fight", ({ id: as, values: at }) => {
        as === a5 && ad.visible && Array.isArray(at) && ad.other.setFight(at);
      }),
      a2.on(k.FightDetail, (as) => {
        let at = as.u32(),
          au = r(as);
        as.bad ||
          (a1.emit("look:detail", { id: at, lines: au }),
          at === a5 && ad.visible && ad.setDetail(au));
      }),
      a2.on(k.Potential, (as) => {
        let at = as.u32(),
          au = m(as, !1);
        as.bad || a1.emit("look:potential", { id: at, pot: au });
      }),
      a1.on("look:potential", ({ id: as, pot: at }) => {
        ad.info && ad.info.id === as && as === a5 && ad.setPotential(at);
      }));
    function ak() {
      (clearTimeout(a7), (a7 = 0));
      let as = a8.shift();
      if (as > 0) {
        a6 = Date.now();
        let at = a9.delete(as);
        a2.send(h.Player, (au) => {
          (au.i32(as), at && au.u8(i));
        });
      }
      a8.length > 0 && (a7 = setTimeout(ak, ce));
    }
    function al(as) {
      if ((a8.includes(as) || a8.push(as), a7)) return;
      let at = ce - (Date.now() - a6);
      at > 0 ? (a7 = setTimeout(ak, at)) : ak();
    }
    function am(as, at = !1) {
      let au = Math.trunc(Number(as));
      if (!(!(au > 0) || !a0.game.self)) {
        if (au === a3()) {
          a4(c["很抱歉，不能查看自己"]);
          return;
        }
        for (let av = a8.length - 1; av >= 0; av--)
          a8[av] === a5 && !aa.has(a5) && a8.splice(av, 1);
        ((a5 = au), at ? a9.add(au) : a9.delete(au), al(au));
      }
    }
    function an(as, at) {
      let au = Math.trunc(Number(as));
      if (!(au > 0) || au === a3() || typeof at != "function") return;
      let av = aa.get(au) || [];
      (av.push(at), aa.set(au, av), al(au));
    }
    (a2.on(k.Player, (as) => {
      let at = l(as);
      if (as.bad) return;
      let au = aa.get(at.id);
      if (au) {
        aa.delete(at.id);
        for (let av of au) av(at);
      }
      at.id === a5 &&
        (ad.visible ? T(ad.root) : ad.open(), ad.setInfo(at), a1.emit("look:info", { info: at }));
    }),
      a1.on("social:name-menu", ({ id: as, items: at }) => {
        if (!(as > 0) || as === a3() || !Array.isArray(at)) return;
        let au = at.length > 0 && at[0].label === "Mật" ? 1 : 0;
        at.splice(au, 0, { label: c["查看"], order: 2, run: () => am(as) });
      }),
      a1.on("look:open", (as) => am(as && as.id, !!(as && as.rank))));
    let ao = (as) => !!as && as.kind === N && !as.isSelf,
      ap = u("lk-target-btn hidden", "target-view", c["查看信息"], () => {
        let as = a0.scene.target;
        ao(as) && am(as.id);
      }),
      aq = a0.ui.querySelector(".hud-target");
    (aq && aq.append(ap),
      a1.on("target", () => ap.classList.toggle("hidden", !ao(a0.scene.target))),
      G((as) => v(ap, !as)),
      a0.game.items &&
        a0.game.items.onChange((as) => {
          as === "defs" && ad.visible && ad.renderEquip();
        }));
    let ar = () => {
      (clearTimeout(a7),
        (a7 = 0),
        (a8.length = 0),
        aa.clear(),
        clearTimeout(ag),
        (ag = 0),
        (af.length = 0),
        ad.close(),
        (a5 = 0));
    };
    (a1.on("self:info", ar),
      a1.on("net:state", ({ state: as }) => {
        as === "closed" && ar();
      }),
      (a0.game.look = { open: am, fetch: an, window: ad, id: () => a5 }));
  },
});
var F = Object.freeze({ Watch: 2947 }),
  H = Object.freeze({ Info: 2948 });
function fe(V) {
  let W = {
      id: V.u32(),
      level: V.u16(),
      hp: V.i32(),
      maxHp: V.i32(),
      mp: V.i32(),
      mpMax: V.i32(),
      pp: V.i32(),
      ppMax: V.i32(),
    },
    a0 = B(V, 2);
  return (a0 && ([W.hp, W.maxHp] = a0), W);
}
var ge = 200,
  he = "Hệ thống chưa hỗ trợ tính năng này!",
  ke = Object.freeze([
    { key: "帮邀", act: "guild" },
    { key: "赠花", act: "flower" },
    { key: "求婚", act: "propose" },
    { key: "看摊", act: "stall" },
    { key: "双修", act: "dual" },
    { key: "疗伤", act: "heal" },
    { key: "成就对比", act: "achieve" },
  ]);
function R(V) {
  return !!V && V.kind === N && !V.isSelf && !V.cike;
}
I({
  name: "target",
  init(V) {
    let { bus: W, socket: a0 } = V;
    (V.addStyle("css/target.css"), (L[F.Watch] = "C.TargetWatch"), (L[H.Info] = "S.TargetInfo"));
    let a1 = (ai) => W.emit("notice", { type: 1, text: ai }),
      a2 = V.ui.querySelector(".hud-target"),
      a3 = () => V.scene.target,
      a4 = 0,
      a5 = 0,
      a6 = -1 / 0,
      a7 = null,
      a8 = () => {
        if (((a7 = null), a4 !== a5)) {
          let ai = a4;
          ((a5 = ai), (a6 = performance.now()), a0.send(F.Watch, (aj) => aj.u32(ai)));
        }
      };
    if (
      (W.on("target", () => {
        let ai = a3();
        if (((a4 = ai && ai.kind === N && !ai.isSelf ? ai.id : 0), a4 === a5 || a7 !== null))
          return;
        let aj = a6 + ge - performance.now();
        aj <= 0 ? a8() : (a7 = setTimeout(a8, aj));
      }),
      a0.on(H.Info, (ai) => {
        let aj = fe(ai);
        if (ai.bad) return;
        let ak = V.scene.chars ? V.scene.chars.get(aj.id) : null;
        !ak ||
          ak.kind !== N ||
          ((ak.level = aj.level),
          (ak.hp = aj.hp),
          (ak.maxHp = aj.maxHp),
          (ak.mp = aj.mp),
          (ak.mpMax = aj.mpMax),
          (ak.pp = aj.pp),
          (ak.ppMax = aj.ppMax),
          a3() === ak && V.game.emitTarget());
      }),
      W.on("scene:enter", () => {
        ((a4 = 0), (a5 = 0), clearTimeout(a7), (a7 = null));
      }),
      !a2)
    )
      return;
    let a9 = (ai) => () => {
        let aj = a3();
        R(aj) && ai(aj);
      },
      aa = u(
        "tg-btn tg-friend hidden",
        "target-friend",
        P["加为好友"],
        a9((ai) => W.emit("social:add-friend", { name: E(ai.name) })),
      ),
      ab = u(
        "tg-btn tg-chat hidden",
        "target-chat",
        P["发送私聊信息"],
        a9((ai) => W.emit("social:whisper", { name: E(ai.name) })),
      ),
      ac = u("tg-btn tg-more hidden", "menu-more", P["展开更多操作"], () => {
        R(a3()) && ad.classList.toggle("hidden");
      });
    K(ac, P["展开更多操作"]);
    let ad = s("div", "tg-menu hidden");
    for (let ai of ke)
      ad.append(
        t("tg-menu-item", P[ai.key], (aj) => {
          (aj.stopPropagation(), ad.classList.add("hidden"));
          let ak = a3();
          R(ak) && ag(ai.act, ak);
        }),
      );
    a2.append(aa, ab, ac, ad);
    let af = (aj, ak) => {
      (W.emit(aj, ak), ak.handled || a1(he));
    };
    function ag(aj, ak) {
      let al = E(ak.name);
      switch (aj) {
        case "guild":
          af("guild:invite-player", { id: ak.id, name: al, handled: !1 });
          break;
        case "flower":
          W.emit("social:send-flower", { id: ak.id, name: al });
          break;
        case "propose": {
          let am = V.game.self;
          if (am && (am.sex === 1) == (ak.sex === 1)) {
            W.emit("notice", { type: 5, text: P["MainUI_MainUIMediator#同性之间暂时不能求婚"] });
            return;
          }
          af("wedding:propose", { id: ak.id, handled: !1 });
          break;
        }
        case "stall":
          W.emit("stall:view", { id: ak.id });
          break;
        case "dual":
        case "heal":
          af("dazuo:pair", { kind: aj, id: ak.id, handled: !1 });
          break;
        case "achieve":
          af("achieve:compare", { id: ak.id, name: ak.name, handled: !1 });
          break;
      }
    }
    document.addEventListener(
      "pointerdown",
      (aj) => {
        let ak = aj.target;
        !ad.classList.contains("hidden") &&
          !ad.contains(ak) &&
          !ac.contains(ak) &&
          ad.classList.add("hidden");
      },
      !0,
    );
    let ah = 0;
    W.on("target", () => {
      let aj = a3(),
        ak = R(aj);
      for (let am of [aa, ab, ac]) am.classList.toggle("hidden", !ak);
      let al = aj ? aj.id : 0;
      ((!ak || al !== ah) && ad.classList.add("hidden"), (ah = al));
    });
  },
});
export { P as a, R as b };
