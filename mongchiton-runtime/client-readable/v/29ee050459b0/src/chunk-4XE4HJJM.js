import {
  $a as c,
  Ka as d,
  La as f,
  Ma as g,
  Oa as i,
  Pa as k,
  Qa as l,
  Ra as m,
  S as n,
  Sa as o,
  T as p,
  Ta as r,
  Ua as s,
  Va as u,
  Wa as v,
  Xa as w,
  Ya as x,
  Za as y,
  _a as z,
  a as A,
  ab as C,
  b as E,
  bb as F,
  c as G,
  cb as H,
  d as I,
  db as K,
  e as L,
  eb as M,
  f as N,
  fb as O,
  gb as P,
  hb as Q,
  i as R,
  ib as S,
  jb as T,
  kb as U,
  lb as W,
  mb as a0,
  nb as a1,
  ob as a2,
  sb as a3,
} from "./chunk-E2ZJSUJ3.js";
import { a as a4 } from "./chunk-DJ2JPWI3.js";
import { e as a5 } from "./chunk-F5NKVFOB.js";
import { d as a6 } from "./chunk-77CHULEZ.js";
import { l as a7 } from "./chunk-YHLXW6RY.js";
import { x as a8 } from "./chunk-DUIZS5LM.js";
var Bt = (a9, aa) => ((a9.title = aa), a9),
  tt = 16;
function ne(a9) {
  let aa = Math.floor(a9 / 10),
    ab = a9 % 10;
  return a8("/art/res/data/mc/flag/lv" + aa + "flag.swf/ui.party.flag.lv" + aa + "." + ab + ".png");
}
function ae(a9, aa, ab) {
  let ac = R(a9, { cls: "pt-flag", width: 680, height: 378, title: d, onClose: () => aB() }),
    ad = ac.body;
  ad.append(E(A("div", "pt-flag-bg"), 10, 2));
  let af = () => (ab.guild ? ab.guild() : null),
    ag = (aE, aF, aG, aH = "") => E(A("div", "pt-label pt-flag-center " + aH), aE, aF, aG, 20);
  ad.append(E(A("span", "pt-label c-white", l + ":"), 26, 30));
  let ah = ag(18, 45, 127, "c-green");
  (ad.append(ah), ad.append(E(A("span", "pt-label c-white", m + ":"), 26, 68)));
  let ai = ag(18, 85, 127, "c-green");
  ad.append(ai);
  let aj = E(A("img", "pt-flag-img hidden"), 29, 115);
  ((aj.alt = ""), ad.append(aj), ad.append(E(A("span", "pt-label c-white", x), 25, 243)));
  let ak = ag(18, 256, 127, "c-green");
  ad.append(ak);
  let al = E(A("span", "pt-label c-white"), 25, 280);
  ad.append(al);
  let am = ag(245, 33, 423),
    an = E(A("span", "pt-label c-white"), 194, 57),
    ao = ["purple", "green", "blue"].map((aE) => E(A("div", "pt-flag-power is-" + aE), 248, 57));
  ad.append(am, an, ...ao);
  let ap = [196, 283, 350, 430, 483, 583];
  f.forEach((aE, aF) => ad.append(E(A("span", "pt-label c-blue50", aE), ap[aF], 100)));
  let aq = E(A("div", "pt-flag-list"), 176, 122, 491, 180);
  ad.append(aq);
  let ar = 0,
    as = E(
      G("pt-btn2", v, () => aA.show()),
      135,
      315,
    ),
    at = E(
      G("pt-btn2", i, () => ax.show()),
      208,
      315,
    ),
    au = E(
      G("pt-btn2", k, () => ay.show()),
      285,
      315,
    ),
    av = E(
      G("pt-btn2", w, () => {
        let aE = aa.flagInfo,
          aF = af(),
          aG = aF && aF.store.info ? aF.store.info.upgrade : null;
        aE && aE.level < 3 && aG && aG.length > 0 ? az.show(aE, aG) : ab.notice && ab.notice(H);
      }),
      360,
      315,
    ),
    aw = E(
      G("pt-btn2", g, () => {
        ar > 0 && aa.putFlag(ar);
      }),
      438,
      315,
    );
  ad.append(as, at, au, av, aw);
  let ax = Yt(a9, aa, ab),
    ay = zt(a9, aa),
    az = Xt(a9, af),
    aA = Vt(a9, af, () => {
      ac.visible || aD();
    });
  function aB() {
    (ax.close(), ay.close(), az.close());
  }
  function aC() {
    let aE = aa.flags,
      aF = aa.flagInfo;
    if (
      (I(aj, !aF),
      (ah.textContent = aF ? aF.name : ""),
      (ai.textContent = aF ? aF.level + F : ""),
      aF && a5(aj, aF.img),
      L(aq),
      !aE)
    )
      return;
    let aG = aE.points.length;
    ((ak.textContent = aE.mine + z), (al.textContent = y.replace("$0", String(aG))));
    let [aH, aI] = aE.top;
    L(am);
    let aJ = (aS, aT, aU, aV) =>
        am.append(A("span", aS, aT + ":" + (aV > 0 || aT === 3 ? aU : c) + "(" + aV + z + ")")),
      aK = tt - aH.count - aI.count;
    (aJ("c-purple", 1, aH.name, aH.count),
      aJ("c-green", 2, aI.name, aI.count),
      aJ("c-blue", 3, C, aK),
      (an.textContent = tt + z));
    let aL = (aS) => (aS === 0 ? 0 : Math.trunc((aS / tt) * 100) / 100),
      aM = aL(aH.count),
      aN = aL(aI.count),
      aO = [aH.count === 0 ? 1 : 400 * aM, aI.count === 0 ? 1 : 400 * aN, 400 * (1 - aM - aN)],
      aP = 248;
    aO.forEach((aS, aT) => {
      let aU = Math.max(0, Math.round(aS * 100) / 100);
      ((ao[aT].style.left = aP + "px"), (ao[aT].style.width = aU + "px"), (aP += aU));
    });
    let aQ = aE.points;
    aQ.some((aS) => aS.id === ar) || (ar = aQ.length > 0 ? aQ[0].id : 0);
    for (let aS of aQ) {
      let aT = G("pt-flag-row" + (aS.id === ar ? " is-on" : ""), "", () => {
        ((ar = aS.id), aC());
      });
      if (
        (aT.append(
          E(A("span", "pt-cell pt-flag-cell c-green", aS.sceneName), 0, 2, 90),
          E(A("span", "pt-cell pt-flag-cell c-white", aS.x + "," + aS.y), 90, 2, 60),
        ),
        aS.taken)
      ) {
        (aT.append(
          E(Bt(A("span", "pt-cell pt-flag-cell c-white", aS.flagName), aS.flagName), 155, 2, 90),
          E(A("span", "pt-cell pt-flag-cell c-white", String(aS.level)), 246, 2, 45),
          E(Bt(A("span", "pt-cell pt-flag-cell c-white", aS.guildName), aS.guildName), 289, 2, 87),
        ),
          aT.append(E(A("div", "pt-flag-bar-bg"), 377, 5)));
        let aU = E(A("div", "pt-flag-bar"), 381, 8),
          aV = A("div", "pt-flag-bar-fill"),
          aW = Math.max(0, Math.min(1, aS.maxHp > 0 ? aS.hp / aS.maxHp : 0));
        ((aV.style.width = Math.round(aW * 100) + "%"),
          aU.append(aV, A("span", "pt-flag-bar-num", Math.floor(aW * 100) + "%")),
          aT.append(aU),
          a6(aT, aS.guildName));
      }
      aq.append(aT);
    }
    let aR = aQ.find((aX) => aX.id === ar);
    aw.disabled = !aR || aR.taken;
  }
  function aD() {
    (ac.open(), aa.needFlags(!0));
    let aE = af();
    (aE && aE.store && typeof aE.store.ask == "function" && aE.store.ask("info", !0), aC());
  }
  return (
    aa.on("flags", () => ac.visible && aC()),
    aa.on("flagInfo", () => ac.visible && aC()),
    {
      get visible() {
        return ac.visible;
      },
      open: aD,
      enter() {
        let aE = af(),
          aF = aE && aE.store ? aE.store.more.get(aE.store.self.id) : null;
        !aE || (aF && aF.skipHelp) ? (ac.visible ? ac.close() : aD()) : aA.show();
      },
      close() {
        (ac.close(), aA.close());
      },
      closeDialogs() {
        aB();
      },
      render: aC,
    }
  );
}
function Vt(a9, aa, ab) {
  let ac = A("div", "pt-flag-help hidden");
  ac.append(E(A("div", "pt-flag-help-bg"), 3, 3));
  let ad = !1,
    af = E(
      G("pt-check", "", () => {
        ((ad = !ad), af.classList.toggle("is-on", ad));
        let ah = aa();
        ah && ah.actions && ah.actions.setFlagHelp(ad);
      }),
      13,
      356,
    ),
    ag = G("pt-btn2 pt-flag-help-ok", K, () => {
      (ac.classList.add("hidden"), ab());
    });
  return (
    (ag.style.top = "354px"),
    ac.append(af, ag),
    a9.appendChild(ac),
    {
      show() {
        let ah = aa(),
          ai = ah && ah.store ? ah.store.more.get(ah.store.self.id) : null;
        ((ad = !!(ai && ai.skipHelp)),
          af.classList.toggle("is-on", ad),
          ac.classList.remove("hidden"));
      },
      close: () => ac.classList.add("hidden"),
    }
  );
}
function Xt(a9, aa) {
  let ab = R(a9, { cls: "pt-flag-upgrade", width: 469, height: 264, title: M }),
    ac = ab.body;
  ac.append(E(A("div", "pt-flag-upgrade-bg"), 10, 2));
  let ad = E(A("img", "pt-flag-img"), 10, 28);
  ad.alt = "";
  let af = E(A("div", "pt-text c-green pt-lead4"), 318, 129, 136),
    ag = E(A("div", "pt-text c-white pt-lead4"), 178, 27);
  N(ag, "R：\nG：\nB：");
  let ah = E(A("div", "pt-text c-white pt-lead4"), 180, 88);
  N(ah, T);
  let ai = E(A("div", "pt-text pt-flag-up-costs"), 318, 32),
    aj = S.split("\x0a").map((aw) => {
      let ax = A("span", "c-white", "0");
      return (ai.append(A("span", "c-orange", aw), ax), ax);
    });
  ac.append(ad, af, ag, ah, ai);
  let ak = 2,
    al = 1,
    am = 0,
    an = E(
      G("pt-page-btn is-prev", "", () => av(al - 1)),
      53,
      162,
    ),
    ao = E(A("span", "pt-label c-white pt-flag-center"), 73, 164, 36, 20),
    ap = E(
      G("pt-page-btn is-next", "", () => av(al + 1)),
      108,
      162,
    ),
    aq = E(
      G("pt-btn", Q, () => {}),
      197,
      162,
    );
  aq.disabled = !0;
  let ar = (aw) => () => {
      ab.close();
      let ax = aa();
      ax && ax.actions && ax.actions.flagUp(aw());
    },
    as = E(
      G(
        "pt-btn2",
        O,
        ar(() => ak * 10 + al),
      ),
      60,
      200,
    ),
    at = G(
      "pt-btn2 pt-flag-up-keep",
      P,
      ar(() => am),
    );
  at.style.top = "200px";
  let au = G("pt-btn2 pt-flag-up-cancel", p, () => ab.close());
  ((au.style.top = "200px"), ac.append(an, ao, ap, aq, as, at, au));
  function av(aw) {
    ((al = Math.min(4, Math.max(1, aw))),
      a5(ad, ak * 10 + al),
      (an.disabled = al === 1),
      (ap.disabled = al === 4),
      (ao.textContent = al + "/4"));
  }
  return {
    show(aw, ax) {
      ((ak = aw.level + 1),
        (am = aw.img),
        N(af, U.replace("$0", String(ak))),
        [-1, 2031, 2032, 2033, 2034].forEach((ay, az) => {
          let aA = ax.find((aB) => aB.item === ay);
          aj[az].textContent = aA ? String(aA.count) : "0";
        }),
        av(1),
        ab.open());
    },
    close: () => ab.close(),
  };
}
function Yt(a9, aa, ab) {
  let ac = R(a9, { cls: "pt-flag-rename pt-second", width: 210, height: 165, title: i }),
    ad = ac.body;
  (ad.append(E(A("div", "pt-flag-rename-bg"), 6, 2)),
    ad.append(E(A("span", "pt-label c-white", o), 16, 6)),
    ad.append(E(A("div", "pt-input-bg"), 44, 28, 146, 20)));
  let af = E(A("input", "pt-input"), 46, 28, 142, 20);
  ((af.type = "text"), (af.maxLength = 24), af.setAttribute("aria-label", l), ad.append(af));
  let ag = E(A("div", "pt-text c-orange pt-lead6"), 16, 60, 180);
  ad.append(ag);
  let ah = G("pt-btn2", n, () => {
    let ai = af.value.normalize("NFC");
    ai === ""
      ? ab.alert([{ text: s }])
      : [...ai].length < 2
        ? ab.alert([{ text: u }])
        : (ac.close(), aa.renameFlag(ai));
  });
  return (
    a4(ad, "sec", [ah, G("pt-btn2", p, () => ac.close())]),
    {
      show() {
        af.value = "";
        let ai = aa.flagInfo;
        (N(ag, r.replace("10000000", String(ai ? Math.round(ai.renameCost) : 10000000))),
          ac.open());
      },
      close: () => ac.close(),
    }
  );
}
function et(a9, aa) {
  L(a9);
  for (let ab of String(aa).split("\x0a")) a9.append(A("div", "", ab === "" ? "\u00a0" : ab));
}
function zt(a9, aa) {
  let ab = R(a9, { cls: "pt-flag-change", width: 471, height: 428, title: k, onClose: () => at() }),
    ac = ab.body;
  ac.append(E(A("div", "pt-flag-change-bg"), 10, 2));
  let ad = E(A("div", "pt-text c-white pt-lead3"), 188, 35);
  et(ad, a0);
  let af = E(A("div", "pt-text c-white pt-lead8"), 188, 95);
  et(af, a1);
  let ag = E(A("div", "pt-text c-orange pt-lead8 pt-flag-change-tip"), 325, 54);
  ac.append(ad, af, ag);
  let ah = E(A("img", "pt-flag-img hidden"), 6, 34);
  ((ah.alt = ""), ac.append(ah));
  let ai = 1,
    aj = [1, 1, 1],
    ak = [15, 164, 313].map((au, av) => {
      let aw = E(
        G("pt-flag-level", "", () => ar(av + 1)),
        au,
        194,
      );
      aw.dataset.level = String(av + 1);
      let ax = E(A("img", "pt-flag-img"), 0, 0);
      return ((ax.alt = ""), aw.append(ax), ac.append(aw), { box: aw, img: ax });
    }),
    al = [50, 203, 354].map((au, av) => {
      let aw = E(
          G("pt-page-btn is-prev", "", () => as(av + 1, -1)),
          au,
          324,
        ),
        ax = E(A("span", "pt-label c-white pt-flag-center"), au + 20, 324, 36, 20),
        ay = E(
          G("pt-page-btn is-next", "", () => as(av + 1, 1)),
          au + 55,
          324,
        );
      return (ac.append(aw, ax, ay), { prev: aw, page: ax, next: ay });
    }),
    am = E(
      G("pt-btn2", W, () => {
        (ai >= 1 && ai <= 3 && aa.flagInfo && aa.setFlagImage(ai * 10 + aj[ai - 1]), ab.close());
      }),
      100,
      365,
    ),
    an = G("pt-btn2 pt-flag-change-cancel", p, () => ab.close());
  ((an.style.top = "365px"), ac.append(am, an));
  function ao(au) {
    let av = aj[au - 1];
    a5(ak[au - 1].img, au * 10 + av);
    let aw = al[au - 1];
    ((aw.prev.disabled = av === 1),
      (aw.next.disabled = av === 4),
      (aw.page.textContent = av + "/4"));
  }
  function ap() {
    ak.forEach((au, av) => au.box.classList.toggle("is-on", av + 1 === ai));
  }
  function aq() {
    (a5(ah, ai * 10 + aj[ai - 1]), ah.classList.remove("hidden"));
  }
  function ar(au) {
    ((ai = au), ap(), aq());
  }
  function as(au, av) {
    ((aj[au - 1] = Math.min(4, Math.max(1, aj[au - 1] + av))),
      ao(au),
      au === ai && !ah.classList.contains("hidden") && aq());
  }
  function at() {
    for (let au of [ah, ...ak.map((av) => av.img)]) a7(au);
  }
  return {
    show() {
      let au = aa.flagInfo;
      if (!au) return;
      ((ai = Math.min(3, Math.max(1, au.level))), aj.fill(1));
      let av = au.imageCost > 0 ? String(Math.round(au.imageCost)) : "20000000";
      (et(ag, a3(a2, [ai, ai]).replace("20000000", av)),
        a7(ah),
        ah.classList.add("hidden"),
        ah.removeAttribute("src"));
      for (let aw = 1; aw <= 3; aw++) ao(aw);
      (ap(), ab.open());
    },
    close: () => ab.close(),
  };
}
export { ne as a, ae as b };
