import {
  $ as c,
  A as d,
  Aa as e,
  B as f,
  Ba as g,
  C as h,
  Ca as i,
  D as k,
  Da as l,
  E as m,
  Ea as n,
  F as r,
  G as s,
  H as t,
  I as u,
  J as v,
  K as w,
  L as x,
  M as A,
  N as B,
  O as E,
  P as G,
  R as I,
  S as M,
  T as N,
  U as O,
  V as R,
  W as T,
  X as U,
  Y as a0,
  Z as a1,
  _ as a2,
  a as a3,
  aa as a4,
  b as a5,
  ba as a6,
  c as a7,
  ca as a8,
  d as a9,
  da as aa,
  e as ab,
  ea as ac,
  fa as ad,
  g as af,
  ga as ag,
  h as ah,
  ha as ai,
  i as aj,
  ia as ak,
  j,
  ja as al,
  k as am,
  ka as ao,
  l as ap,
  la as aq,
  m as ar,
  ma as as,
  n as au,
  na as av,
  o as aw,
  oa as ax,
  p as ay,
  pa as az,
  q as aA,
  qa as aB,
  r as aC,
  ra as aD,
  rb as aE,
  s as aF,
  sa as aG,
  sb as aH,
  t as aI,
  ta as aJ,
  u as aK,
  ua as aL,
  v as aM,
  w as aN,
  wa as aO,
  x as aP,
  xa as aQ,
  y as aR,
  ya as aS,
  z as aT,
  za as aU,
} from "./chunk-E2ZJSUJ3.js";
import { a as aV } from "./chunk-DJ2JPWI3.js";
import { w as aW } from "./chunk-LJXN6APE.js";
import { f as aX } from "./chunk-QFW2SN56.js";
import { l as aY } from "./chunk-CHBC6OTK.js";
import { x as aZ } from "./chunk-DUIZS5LM.js";
var Vt = aZ("/res/ui/world.jpg"),
  D = 3;
function _(b0, b1, b2, b3, b4, b5, b6, b7, b8) {
  return {
    id: b0,
    skin: b1,
    art: b2,
    x: b3 - D,
    y: b4 - D,
    w: b5,
    h: b6,
    markX: b7 - D,
    markY: b8 - D,
  };
}
var Pt = [
    _(20015, "huashan", "huashan", 224, 50, 87, 56, 258, 57),
    _(20014, "gumu", "gumu", 105, 58, 87, 56, 156, 87),
    _(20011, "shendiaogu", "shendiaogu", 196, 102, 87, 56, 212, 102),
    _(20013, "zhongnanhoushan", "zhongnanhoushan", 30, 115, 87, 56, 93, 124),
    _(20012, "zhongnanshan", "zhongnanshan", 140, 135, 87, 56, 134, 166),
    _(20010, "xiangyangzhanchang", "xiangyangzhanchang", 211, 138, 87, 56, 260, 167),
    _(20006, "yuchun", "yuchun", 342, 133, 87, 56, 356, 180),
    _(20009, "taohuadao", "taohuadao", 426, 121, 87, 60, 474, 147),
    _(20002, "xiangyangcheng", "xiangyangcheng", 265, 194, 87, 56, 298, 219),
    _(20001, "zhongnanshanxia", "zhongnanshanxia", 165, 226, 87, 56, 206, 238),
    _(20003, "dashengguan", "dashengguan", 378, 245, 87, 56, 378, 268),
    _(20004, "niujiachun", "nuijiachun", 331, 306, 87, 56, 330, 324),
    _(20007, "jueqingshenjian", "queqingshenjian", 95, 297, 87, 69, 177, 334),
    _(20005, "jueqinggu", "queqinggu", 222, 348, 87, 56, 251, 339),
    _(20212, "yuanyueshanzhuang", "yuanyueshanzhuang", 355, 50, 87, 56, 393, 100),
    _(20250, "diwangbaoku", "diwangbaoku", 433, 194, 76, 53, 439, 220),
    _(20280, "baituoshanxia", "baituoshanxia", 30, 200, 87, 56, 113, 215),
  ],
  kt = [
    { to: 20212, sceneId: 20002, npcId: 1656 },
    { to: 20002, sceneId: 20212, npcId: 1775 },
  ],
  zt = Object.freeze({
    Carts: 1040,
    Accept: 1041,
    InviteAnswer: 1042,
    Switch: 1043,
    Reward: 1044,
    Deliver: 1045,
    Cancel: 1046,
    UpgradeInfo: 1047,
    Rename: 1048,
    Upgrade: 1049,
    FlagList: 1050,
    FlagPut: 1051,
    FlagRename: 1052,
    FlagImage: 1053,
  }),
  Ht = Object.freeze({
    Carts: 1060,
    Invite: 1061,
    Confirm: 1062,
    State: 1063,
    Teleport: 1064,
    Reward: 1065,
    Bar: 1066,
    UpgradeInfo: 1067,
    Cart: 1068,
    Result: 1069,
    FlagList: 1070,
    FlagInfo: 1071,
    FlagTags: 1072,
    FlagFight: 1073,
    FlagHour: 1074,
  }),
  Bt = 0,
  ce = 1,
  Rt = 2,
  jt = 0,
  qt = 10,
  Wt = 13,
  re = 0,
  vt = 1,
  K = 2,
  Ct = 1,
  Xt = 1,
  Kt = 2,
  Yt = 3,
  Qt = 4,
  Zt = 5,
  Jt = 6,
  en = 7,
  tn = 8,
  nn = 1643,
  an = 20002;
function Y(b0) {
  let b1 = b0.u8(),
    b2 = [];
  for (let b3 = 0; b3 < b1; b3++)
    b2.push({ id: b0.i32(), count: b0.i32(), name: b0.str(), icon: b0.i32() });
  return b2;
}
var Ot = (b0) => !b0.bad && b0.left > 0 && b0.u8() === 1;
function on(b0) {
  let b1 = b0.u8(),
    b2 = b0.u8(),
    b3 = [];
  for (let b4 = 0; b4 < b2; b4++) {
    let b5 = {
        enable: b0.u8() === 1,
        id: b0.i32(),
        name: b0.str(),
        hp: b0.i32(),
        recover: b0.i32(),
        speed: b0.i32(),
        punish: b0.i32(),
        line: [],
      },
      b6 = b0.u8();
    for (let b7 = 0; b7 < b6; b7++)
      b5.line.push({ scene: b0.i32(), level: b0.u16(), name: b0.str() });
    ((b5.needLevel = b0.u16()),
      (b5.deposit = b0.f64()),
      (b5.needGong = b0.i32()),
      (b5.rewardGong = b0.i32()),
      (b5.rewardExp = b0.f64()),
      (b5.rewardQi = b0.i32()),
      (b5.rewardCopper = b0.f64()),
      (b5.goods = Y(b0)),
      b3.push(b5));
  }
  return { kind: b1, carts: b3, times: b0.u8(), vll: Ot(b0) };
}
function sn(b0) {
  return {
    leader: b0.str(),
    dest: b0.i32(),
    exp: b0.f64(),
    qi: b0.i32(),
    copper: b0.f64(),
    goods: Y(b0),
    seconds: b0.u16(),
  };
}
function Nt(b0) {
  return {
    id: b0.i32(),
    name: b0.str(),
    sceneId: b0.i32(),
    sceneName: b0.str(),
    x: b0.i16(),
    y: b0.i16(),
  };
}
var At = Object.freeze({ id: 0, name: "", sceneId: 0, sceneName: "", x: 0, y: 0 });
function pn(b0) {
  let b1 = {
    type: b0.u8(),
    status: b0.u8(),
    endNpc: b0.i32(),
    dest: b0.i32(),
    left: b0.i32(),
    canSelf: b0.u8() === 1,
    canGuild: b0.u8() === 1,
    cartId: b0.i32(),
    canReceive: b0.u8() === 1,
    owner: b0.u8() === 1,
    endRef: At,
    acceptRef: At,
  };
  return (!b0.bad && b0.left > 0 && ((b1.endRef = Nt(b0)), (b1.acceptRef = Nt(b0))), b1);
}
function cn(b0) {
  return {
    gong: b0.i32(),
    exp: b0.f64(),
    qi: b0.i32(),
    copper: b0.f64(),
    goods: Y(b0),
    vll: Ot(b0),
  };
}
function rn(b0) {
  let b1 = b0.u8();
  return b1 !== re
    ? { state: b1, minutes: 0, range: 0, x: 0, y: 0, scene: 0, seconds: 0 }
    : {
        state: b1,
        minutes: b0.u16(),
        range: b0.u16(),
        x: b0.i16(),
        y: b0.i16(),
        scene: b0.i32(),
        seconds: b0.i32(),
      };
}
function ln(b0) {
  let b1 = b0.u8(),
    b2 = [];
  for (let b3 = 0; b3 < b1; b3++)
    b2.push({
      enable: b0.u8() === 1,
      id: b0.i32(),
      nick: b0.str(),
      name: b0.str(),
      hp: b0.i32(),
      recover: b0.i32(),
      speed: b0.i32(),
      copper: b0.f64(),
      items: Y(b0),
    });
  return b2;
}
function dn(b0) {
  return b0.u8() !== 1
    ? null
    : {
        entity: b0.u32(),
        scene: b0.i32(),
        name: b0.str(),
        owner: b0.str(),
        x: b0.i16(),
        y: b0.i16(),
      };
}
function un(b0) {
  return { op: b0.u8(), ok: b0.u8() === 1 };
}
function gn(b0) {
  let b1 = { open: b0.u8() === 1, seconds: b0.i32(), points: [], mine: 0, top: [] },
    b2 = b0.u16();
  for (let b3 = 0; b3 < b2; b3++) {
    let b4 = {
      id: b0.i32(),
      scene: b0.i32(),
      sceneName: b0.str(),
      x: b0.i16(),
      y: b0.i16(),
      taken: b0.u8() === 1,
    };
    (b4.taken &&
      ((b4.level = b0.u8()),
      (b4.flagName = b0.str()),
      (b4.img = b0.u8()),
      (b4.guildName = b0.str()),
      (b4.hp = b0.i32()),
      (b4.maxHp = b0.i32()),
      (b4.own = b0.u8() === 1)),
      b1.points.push(b4));
  }
  b1.mine = b0.i32();
  for (let b5 = 0; b5 < 2; b5++) b1.top.push({ name: b0.str(), count: b0.i32() });
  return b1;
}
function Tn(b0) {
  return {
    level: b0.u8(),
    name: b0.str(),
    img: b0.u8(),
    putCost: b0.f64(),
    renameCost: b0.f64(),
    imageCost: b0.f64(),
    leader: b0.u8() === 1,
  };
}
function fn(b0) {
  let b1 = b0.u16(),
    b2 = [];
  for (let b3 = 0; b3 < b1; b3++) b2.push({ entity: b0.u32(), guild: b0.str(), level: b0.u8() });
  return b2;
}
var Z = Object.freeze([
    { scene: 20005, art: "ui.party.task.jueqinggu.1", x: 233, y: 226 },
    { scene: 20013, art: "ui.party.task.zhongnanshan.1", x: 57, y: 79 },
    { scene: 20015, art: "ui.party.task.huashan.1", x: 216, y: 41 },
  ]),
  $t = 30,
  Ft = 83,
  Q = { 10: { dir: "longlan", frames: 25 } };
function Lt(b0) {
  let b1 = a3("img", "pt-cart-anim");
  ((b1.alt = ""), (b1.draggable = !1));
  let b2 = 0,
    b3 = 1,
    b4 = $t,
    b5 = 0,
    b6 = () => "res/data/mc/biaoche/" + b0 + "/" + b2 + ".swf",
    b7 = () =>
      Q[b2]
        ? aZ("/res/data/h5/biaoche/" + Q[b2].dir + "/" + b3 + ".webp")
        : aZ("/art/" + b6() + "/0.png?frame=" + b3);
  return {
    img: b1,
    set(b8) {
      if (b8 !== b2) {
        if (((b2 = b8), (b3 = 1), (b4 = $t), (b1.src = b7()), Q[b2])) {
          b4 = Q[b2].frames;
          return;
        }
        let b9 = b2;
        aY(b6()).then(
          (ba) => {
            let bb = ba.get(0) && ba.get(0).frames;
            b9 === b2 && bb > 0 && (b4 = bb);
          },
          () => {},
        );
      }
    },
    play(b8) {
      (clearInterval(b5),
        (b5 = 0),
        b8 &&
          b2 > 0 &&
          (b5 = setInterval(() => {
            ((b3 = (b3 % b4) + 1), (b1.src = b7()));
          }, Ft)));
    },
  };
}
function Pn(b0, b1, b2) {
  let b3 = aj(b0, { cls: "pt-window", width: 680, height: 378, title: ap, onClose: () => bg() }),
    b4 = b3.body,
    b5 = "self",
    b6 = a3("div", "pt-tabs"),
    b7 = [
      { key: "self", label: ar },
      { key: "guild", label: au, leader: !0 },
      { key: "upgrade", label: aw, leader: !0 },
    ],
    b8 = b7.map((bi) => {
      let bj = a7("pt-tab", bi.label, () => bh(bi.key));
      return (b6.append(bj), bj);
    });
  b4.append(b6);
  let b9 = bd(ce),
    ba = bd(Rt),
    bb = bf();
  b4.append(b9.root, ba.root, bb.root);
  let bc = Ut(b0);
  function bd(bi) {
    let bj = a3("div", "pt-pane pt-pane-escort hidden"),
      bk = Lt("yunbiao");
    (bj.append(a5(bk.img, 3, 0)), bj.append(a5(a3("span", "pt-label c-green", E), 10, 144)));
    let bl = a5(a3("div", "pt-text pt-cart-attr"), 3, 163, 350, 135);
    bj.append(bl);
    let bm = 0,
      bn = 0;
    bj.append(a5(a3("span", "pt-label c-orange", aA + "："), 289, 7));
    let bo = j((by) => {
      ((bm = by), (bn = 0), bx());
    });
    (bj.append(a5(bo.text, 422, 6), a5(bo.btn, 526, 6)),
      bj.append(a5(a3("span", "pt-label c-orange", aC + "："), 289, 31)));
    let bp = j((by) => {
      ((bn = by), bx());
    });
    (bj.append(a5(bp.text, 422, 30), a5(bp.btn, 526, 30)),
      bj.append(
        a5(
          a7("pt-btn2", aF, () => {
            let by = bw();
            by && by.line[bn] && bc.show(by.line[bn].scene);
          }),
          551,
          29,
        ),
      ),
      bj.append(a5(a3("span", "pt-label c-orange", aI), 319, 58)));
    let bq = a5(a3("div", "pt-text c-blue20"), 348, 73, 300, 65);
    (bj.append(bq), bj.append(a5(a3("span", "pt-label c-orange", aK), 319, 122)));
    let br = a5(a3("span", "pt-label c-green hidden", G), 505, 122);
    bj.append(br);
    let bs = a5(a3("div", "pt-text c-blue20"), 348, 136, 300, 50);
    bj.append(bs);
    let bu = am(bj, {
      x: 340,
      y: 188,
      h: 94,
      pitchX: 47,
      pitchTight: 43,
      pitchY: 45,
      rows: 2,
      fixedGrid: !0,
    });
    bj.append(
      a5(
        a7("pt-btn2", aM, () => {
          (b3.close(), b2.goNpc());
        }),
        160,
        288,
      ),
    );
    let bv = a5(
      a7("pt-btn2", aN, () => {
        let by = bw();
        by && by.line[bn] && b1.accept(bi, by.id, by.line[bn].scene);
      }),
      296,
      288,
    );
    (bj.append(bv),
      bj.append(
        a5(
          a7("pt-btn2", aP, () => b2.alert(I)),
          450,
          288,
        ),
      ),
      bj.append(a5(bo.list, 420, 23), a5(bp.list, 420, 47)));
    function bw() {
      let by = b1.carts[bi];
      return by ? by.carts[bm] : null;
    }
    function bx() {
      let by = b1.carts[bi];
      if ((bo.close(), bp.close(), !by || by.carts.length === 0)) return;
      bm = Math.min(bm, by.carts.length - 1);
      let bz = by.carts[bm];
      (bo.set(
        by.carts.map((bA) => ({ label: bA.name, dim: !bA.enable })),
        bm,
      ),
        (bn = Math.min(bn, Math.max(0, bz.line.length - 1))),
        bp.set(
          bz.line.map((bA) => ({ label: bA.name, dim: bA.level > b2.level() })),
          bn,
        ),
        bk.set(bz.id),
        ab(bl),
        bl.append(
          af([[aR, "c-yellow"]]),
          af([
            [
              "SL:" + bz.hp + "\x20\x20" + aT + bz.recover + "\x20\x20" + d + bz.speed + "\x20",
              "c-orange",
            ],
          ]),
          af([[f, "c-yellow"]]),
          af([["" + h + bz.punish + k, "c-orange"]]),
          af([[m, "c-orange"]]),
          af([[r, "c-orange"]]),
          af([[s, "c-red"]]),
        ),
        ab(bq),
        bq.append(
          a3("div", "", t + ":\x20" + bz.needLevel),
          a3("div", "", "" + u + aE(bz.deposit)),
          a3("div", "", "" + v + bz.needGong),
        ),
        a9(br, !by.vll),
        ab(bs),
        bs.append(
          a3("div", "", "" + v + bz.rewardGong),
          a3(
            "div",
            "",
            "" +
              w +
              aE(bz.rewardExp) +
              "\x20\x20" +
              x +
              bz.rewardQi +
              "\x20\x20" +
              A +
              aE(bz.rewardCopper),
          ),
          a3("div", "", B),
        ),
        bu.fill(bz.goods, ah),
        (bv.disabled = !bz.enable));
    }
    return {
      root: bj,
      render: bx,
      anim: bk,
      show(by) {
        (a9(bj, !by), bk.play(by), by && (b1.needCarts(bi), bx()));
      },
    };
  }
  function bf() {
    let bi = a3("div", "pt-pane pt-pane-upgrade hidden"),
      bj = Lt("shengji");
    bi.append(a5(bj.img, 25, 60));
    let bk = 0;
    (bi.append(a5(a3("span", "pt-label c-orange", O + "："), 338, 20)),
      bi.append(a5(a3("div", "pt-input-bg"), 408, 19, 126, 20)));
    let bl = a5(a3("input", "pt-input"), 410, 19, 122, 20);
    ((bl.type = "text"),
      (bl.maxLength = 12),
      (bl.placeholder = a2),
      bl.setAttribute("aria-label", O),
      bi.append(bl),
      bi.append(
        a5(
          a7("pt-btn2", R, () => {
            let bq = b1.upgrade ? b1.upgrade.rows : [],
              br = bl.value.trim().normalize("NFC");
            bq[bk] &&
              (br === ""
                ? b2.alert([{ text: a8 }])
                : [...br].length < 2
                  ? b2.alert([{ text: aa }])
                  : b1.rename(bq[bk].id, br));
          }),
          540,
          20,
        ),
      ),
      bi.append(a5(a3("span", "pt-label c-orange", T + "："), 338, 48)));
    let bm = j((bq) => {
      ((bk = bq), (bl.value = ""), bp());
    });
    (bi.append(a5(bm.text, 412, 47), a5(bm.btn, 512, 48)),
      bi.append(
        a5(
          a7("pt-btn2", aw, () => b1.upgradeCart()),
          540,
          46,
        ),
      ),
      bi.append(a5(a3("span", "pt-label c-orange", U + "："), 338, 70)));
    let bn = a5(a3("div", "pt-text"), 360, 105, 250);
    (bi.append(bn), bi.append(a5(a3("span", "pt-label c-orange", a0 + "："), 338, 155)));
    let bo = a5(a3("div", "pt-text"), 360, 181, 250);
    (bi.append(bo),
      bi.append(a5(a3("span", "pt-label c-orangered", a1), 215, 245)),
      bi.append(a5(bm.list, 408, 65)));
    function bp() {
      let bq = b1.upgrade ? b1.upgrade.rows : [];
      if ((bm.close(), bq.length === 0)) return;
      bk = Math.min(bk, bq.length - 1);
      let br = bq[bk];
      (bm.set(
        bq.map((bs) => ({ label: bs.name, dim: !bs.enable })),
        bk,
      ),
        bj.set(br.id),
        document.activeElement !== bl && bl.value === "" && (bl.placeholder = br.nick || a2),
        ab(bn),
        bn.append(
          a3("div", "", c + "\x20" + br.hp + "\x20\x20" + a4 + "\x20" + br.speed),
          a3("div", "", a6 + "\x20" + br.recover),
        ),
        ab(bo),
        (br.copper > 0 || br.items.length > 0) &&
          (bo.append(a3("div", "", ac + ":\x20" + aE(br.copper))),
          bo.append(
            a3("div", "", br.items.map((bs) => bs.name + "\x20x" + bs.count).join("\x20\x20")),
          )));
    }
    return {
      root: bi,
      render: bp,
      anim: bj,
      focusNext() {
        let bq = b1.upgrade ? b1.upgrade.rows : [],
          br = bq.findIndex((bs) => !bs.enable);
        bk = br > 0 ? br - 1 : bq.length - 1;
      },
      show(bq) {
        (a9(bi, !bq), bj.play(bq), bq && (b1.needUpgrade(), bp()));
      },
    };
  }
  function bg() {
    (b9.anim.play(!1), ba.anim.play(!1), bb.anim.play(!1), bc.close());
  }
  function bh(bi) {
    let bj = b2.leader();
    (!bj && bi !== "self" && (b2.notice(ay, aW), (bi = b5 === "self" || bj ? b5 : "self")),
      (b5 = bi),
      b7.forEach((bk, bl) => {
        b8[bl].classList.toggle("is-down", bk.key === bi);
      }),
      b9.show(bi === "self"),
      ba.show(bi === "guild"),
      bb.show(bi === "upgrade"));
  }
  return (
    b1.on("carts", (bi) => {
      b3.visible && (bi === ce ? b9 : ba).render();
    }),
    b1.on("upgrade", () => {
      b3.visible && (bb.focusNext(), bb.render());
    }),
    {
      get visible() {
        return b3.visible;
      },
      open(bi = "self") {
        (b3.open(), bh(bi));
      },
      close() {
        b3.close();
      },
      refresh() {
        b3.visible && bh(b2.leader() ? b5 : "self");
      },
    }
  );
}
function Ut(b0) {
  let b1 = aj(b0, { cls: "pt-path pt-plain", width: 590, height: 451, title: aF });
  b1.body.append(a5(a3("div", "pt-path-map"), 10, 3, 569, 403));
  for (let b3 of Pt.slice(0, 14)) {
    let b4 = a5(a3("div", "pt-path-place"), b3.x + D, b3.y + D, b3.w, b3.h);
    for (let b5 of ["up", "over", "down"])
      b4.style.setProperty(
        "--" + b5,
        'url("' +
          aZ("/art/program526/skin/ui.tse/ui.mpa.world.button." + b3.art + "." + b5 + ".png") +
          "\x22)",
      );
    b1.body.append(b4);
  }
  let b2 = Z.map((b6) => {
    let b7 = a5(a3("img", "pt-path-route"), b6.x, b6.y);
    return (
      (b7.alt = ""),
      (b7.draggable = !1),
      (b7.src = aZ("/art/program526/skin/ui.tse/" + b6.art + ".png")),
      b1.body.append(b7),
      b7
    );
  });
  return {
    show(b6) {
      let b7 = Z.findIndex((b8) => b8.scene === b6);
      (b7 >= 0 && b2.forEach((b8, b9) => b8.classList.toggle("is-gray", b9 !== b7)), b1.open());
    },
    close: () => b1.close(),
  };
}
var Dt = Object.freeze([2, 1, 3]);
function wn(b0) {
  let b1 = null,
    b2 = () => {
      b1 && (b1.close(), (b1 = null));
    },
    b3 = (b4) => ({ text: b4.text, cls: b4.gold ? "c-gold" : "" });
  return {
    get visible() {
      return b1 !== null && b1.isOpen;
    },
    show(b4) {
      (b2(),
        (b1 = aX({
          root: b0,
          cls: "pt-alert",
          text: b4.map(b3),
          buttons: [{ label: M, cls: "pt-alert-ok" }],
        })));
    },
    ask(b4, b5, b6) {
      (b2(),
        (b1 = aX({
          root: b0,
          cls: "pt-alert",
          text: b4.map(b3),
          buttons: [
            { label: M, cls: "pt-alert-ok", run: b5 || void 0 },
            { label: N, cls: "pt-alert-cancel", run: b6 || void 0 },
          ],
        })));
    },
    close: b2,
  };
}
function yn(b0, b1) {
  let b2 = aj(b0, { cls: "pt-invite", width: 583, height: 300, title: ad, onClose: () => bc(!1) }),
    b3 = b2.body;
  b3.append(a5(a3("div", "pt-invite-bg"), 9, 3));
  let b4 = a5(a3("img", "pt-invite-path"), 12, 6);
  ((b4.alt = ""), (b4.draggable = !1), b3.append(b4));
  let b5 = a5(a3("div", "pt-text c-blue20"), 315, 5, 260);
  (b3.append(b5), b3.append(a5(a3("div", "pt-text c-green", aq + "："), 318, 60, 260)));
  let b6 = a5(a3("div", "pt-text c-green"), 348, 75, 230);
  b3.append(b6);
  let b7 = am(b3, { x: 315, y: 117, h: 86, pitchX: 43, pitchTight: 40, pitchY: 42, rows: 2 }),
    b8 = a5(a3("div", "pt-text c-orange"), 318, 205, 260, 20);
  (b3.append(b8), aV(b3, "pan", [a7("pt-btn2", ag, () => bd(!0)), a7("pt-btn2", N, () => bd(!1))]));
  let b9 = 0,
    ba = 0,
    bb = !0;
  function bc(bf) {
    (clearInterval(b9), (b9 = 0), bf && !bb && ((bb = !0), b1.answerInvite(!1)));
  }
  function bd(bf) {
    (bb || ((bb = !0), b1.answerInvite(bf)), clearInterval(b9), (b9 = 0), b2.close());
  }
  return {
    get visible() {
      return b2.visible;
    },
    show(bf) {
      (ab(b5),
        b5.append(
          a3("div", "", ai + "："),
          a3("div", "", ak + "\x20" + String(bf.leader).trim() + al + "，"),
          a3("div", "", ao + "。"),
        ),
        ab(b6),
        b6.append(
          a3("div", "", as + "\x20" + aE(bf.exp) + "   " + av + "\x20" + aE(bf.copper) + "\x20"),
          a3("div", "", ax + "\x20" + bf.qi + "\x20\x20" + az),
        ),
        b7.fill(bf.goods, ah));
      let bg = Z.findIndex((bi) => bi.scene === bf.dest);
      (a9(b4, bg < 0),
        bg >= 0 &&
          (b4.src = aZ("/art/program526/skin/ui.tse/ui.party.task.yaoqing." + Dt[bg] + ".png")),
        (bb = !1),
        (ba = bf.seconds));
      let bh = () => {
        if (ba <= 0) {
          ((b8.textContent = aG), clearInterval(b9), (b9 = 0));
          return;
        }
        ((b8.textContent = aB + ":" + ba + aD), (ba -= 1));
      };
      (clearInterval(b9), bh(), (b9 = setInterval(bh, 1000)), b2.open());
    },
    dismiss() {
      ((bb = !0), clearInterval(b9), (b9 = 0), b2.close());
    },
    close() {
      b2.close();
    },
  };
}
function Sn(b0, b1) {
  let b2 = aj(b0, { cls: "pt-prize", width: 326, height: 236, title: aO }),
    b3 = b2.body;
  (b3.append(a5(a3("div", "pt-prize-bg"), 11, 20)),
    b3.append(a5(a3("div", "pt-text c-orange", aQ + "："), 12, 3, 200, 20)));
  let b4 = am(b3, { x: 20, y: 28, h: 100, pitchX: 49, pitchTight: 44, pitchY: 49, rows: 2 }),
    b5 = a5(a3("div", "pt-text c-green"), 12, 127, 142, 38),
    b6 = a5(a3("div", "pt-text c-green"), 155, 127, 142, 38);
  b3.append(b5, b6);
  let b7 = a5(a3("span", "pt-label c-green", G), 229, 128);
  b3.append(b7);
  let b8 = 0,
    b9 = a7("pt-btn2", e, () => {
      b8 > 0 && b1.deliver(b8);
    });
  return (
    aV(b3, "pan", [b9, a7("pt-btn2", N, () => b2.close())]),
    {
      get visible() {
        return b2.visible;
      },
      show(ba) {
        ((b8 = 0),
          (b9.disabled = !0),
          b4.fill(ba.goods, (bb) => {
            let bc = ah(bb);
            return (
              bc.classList.add("is-pick"),
              bc.addEventListener("click", () => {
                for (let bd of bc.parentNode.children) bd.classList.remove("is-on");
                (bc.classList.add("is-on"), (b8 = bb.id), (b9.disabled = !1));
              }),
              bc
            );
          }),
          a9(b7, !ba.vll),
          ab(b5),
          b5.append(
            a3("div", "", aS + "：" + aE(ba.exp)),
            a3("div", "", ac + "：" + aE(ba.copper)),
          ),
          ab(b6),
          b6.append(a3("div", "", aU + "：" + ba.gong), a3("div", "", ax + "：" + ba.qi)),
          b2.open());
      },
      close() {
        b2.close();
      },
    }
  );
}
function Fn(b0, b1) {
  let b2 = a7("pt-bar hidden", "", () => {
    b3 === K && b1.onCancel();
  });
  b2.setAttribute("aria-label", n);
  let b3 = -1,
    b4 = "";
  return (
    b1.tip(b2, () => b4),
    b0.appendChild(b2),
    {
      el: b2,
      tipText: () => b4,
      hide() {
        ((b3 = -1), a9(b2, !0));
      },
      set(b5) {
        ((b3 = b5.state),
          a9(b2, !1),
          (b2.dataset.state = String(b5.state)),
          b2.classList.toggle("is-failed", b5.state === K),
          b5.state === vt
            ? (b4 = g)
            : b5.state === K
              ? (b4 = i)
              : b5.state === re &&
                (b4 = aH(l, [
                  b5.minutes,
                  b5.range,
                  "" + b1.sceneName(b5.scene) + b5.x + "," + b5.y,
                  b5.seconds,
                ]).replace(/<br>/g, "\x0a")));
      },
    }
  );
}
function Un(b0) {
  let b1 = b0 === Ct ? aJ : aL;
  return [{ text: b1[0] + "，" }, { text: b1[1] + "，" }, { text: b1[2] + "？" }];
}
export {
  Vt as a,
  D as b,
  Pt as c,
  kt as d,
  zt as e,
  Ht as f,
  Bt as g,
  ce as h,
  Rt as i,
  jt as j,
  qt as k,
  Wt as l,
  re as m,
  K as n,
  Xt as o,
  Kt as p,
  Yt as q,
  Qt as r,
  Zt as s,
  Jt as t,
  en as u,
  tn as v,
  nn as w,
  an as x,
  on as y,
  sn as z,
  pn as A,
  cn as B,
  rn as C,
  ln as D,
  dn as E,
  un as F,
  gn as G,
  Tn as H,
  fn as I,
  Z as J,
  Lt as K,
  Pn as L,
  Dt as M,
  wn as N,
  yn as O,
  Sn as P,
  Fn as Q,
  Un as R,
};
