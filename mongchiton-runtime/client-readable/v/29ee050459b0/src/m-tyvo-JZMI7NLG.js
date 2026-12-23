import { b as c } from "./chunk-UU6R62DN.js";
import "./chunk-6W54ZZM5.js";
import {
  $ as d,
  A as e,
  C as f,
  D as h,
  G as i,
  M as j,
  Z as k,
  _ as l,
  n as m,
  r as o,
  s as p,
  v as q,
  w as r,
} from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import {
  A as s,
  B as t,
  C as u,
  D as v,
  E as w,
  F as x,
  G as z,
  a as A,
  b as B,
  c as C,
  d as D,
  e as E,
  g as F,
  h as H,
  i as I,
  k as J,
  l as K,
  n as M,
  o as P,
  p as Q,
  q as S,
  s as T,
  t as U,
  u as X,
  w as Y,
  x as a0,
  z as a1,
} from "./chunk-HMANJGGB.js";
import "./chunk-ZAK6VKNZ.js";
import { a as a2 } from "./chunk-AGHFFY74.js";
import { e as a3 } from "./chunk-PV2JRICR.js";
import { a as a4 } from "./chunk-GVXMU6LM.js";
import "./chunk-JG3P4MPH.js";
import "./chunk-DJ2JPWI3.js";
import "./chunk-LN5CHFOF.js";
import "./chunk-4VSFWX55.js";
import "./chunk-WYDR25XF.js";
import "./chunk-4STKYQAT.js";
import "./chunk-FFIQRTQH.js";
import "./chunk-OIG7TE4W.js";
import "./chunk-G4B32ENP.js";
import "./chunk-2RNPHYRH.js";
import "./chunk-KBIIUWAQ.js";
import "./chunk-NYNBJRZB.js";
import "./chunk-VJNV44KA.js";
import "./chunk-ASOPM3FN.js";
import "./chunk-QMGGJAR7.js";
import "./chunk-NR7G7JTR.js";
import "./chunk-TALRHGFH.js";
import "./chunk-ZSJPWQZ5.js";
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
import "./chunk-LJXN6APE.js";
import "./chunk-XED3VBF3.js";
import "./chunk-OHRQIGPL.js";
import "./chunk-R5MHLD4X.js";
import "./chunk-QFW2SN56.js";
import "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-5LYL4IQS.js";
import "./chunk-WOT6VMZA.js";
var zt = [385, 895],
  Qt = { x: 140, y: 20, w: 1000, h: 680 },
  Ft = 2.1,
  At = 205;
function Ht(a5) {
  let { bus: a6 } = a5,
    a7 = null,
    a8 = null;
  function a9() {
    let ab = e({ tieuDe: a1.title, ...Qt, tieuDeW: 520, ten: "mty-cs mty-vs" }),
      ac = o("div", "mty-vs-lop");
    return (ab.el.append(ac), { w: ab, lop: ac });
  }
  let aa = (ab, ac, ad, ae, af) => (p(ab, { x: ac, y: ad, w: ae, h: af }), ab);
  (a6.on("tyvo:ketqua", (ab) => {
    if (!a7) {
      let ai = a9();
      ((a7 = ai.w), (a8 = ai.lop));
    }
    (a7.tieuDe(x(ab)), a8.replaceChildren());
    let [ac, ad] = [ab.rows[0], ab.rows[1]];
    [ac, ad].forEach((aj, ak) => {
      if (!aj) return;
      let al = zt[ak],
        am = v(aj.hp, aj.hpMax),
        an = o("div", "mty-vs-hinh");
      p(an, { x: al, y: 335 });
      let ao = z(an, aj, 0, 0);
      (a8.append(an),
        ao.xong.then(() => {
          let aq = Math.max(
            0,
            ...[...ao.node.children].map((ar) => -(Number.parseFloat(ar.style.top) || 0)),
          );
          aq * Ft > At && (an.style.transform = "scale(" + At / aq + ")");
        }),
        a8.append(aa(am, al - 150, 100, 300, 22)));
      let ap = o("div", "mty-vs-saohang");
      (u(ap, aj.stars),
        a8.append(aa(ap, al - 114, 350, 228, 36)),
        aj.online ||
          a8.append(aa(t("ui.biwuDahui.diaoxian", "mty-vs-off"), al - 36, 170, null, null)),
        w(aj, ab.cross).forEach(([aq, ar], as) => {
          a8.append(aa(o("div", "mty-vs-dong " + ar, aq), al - 180, 395 + as * 32, 360, 30));
        }));
    });
    let ae = s(ac ? ac.score : 0),
      af = s(ad ? ad.score : 0);
    (ae.classList.add("mty-vs-so"), af.classList.add("mty-vs-so"));
    let ag = o("div", "mty-vs-diem");
    (ag.append(ae, t("ui.combo.no.maohao", "mty-vs-hai"), af),
      a8.append(aa(ag, 540, 190, 200, 100)));
    let ah = o("div", "mty-vs-thang");
    (ah.append(o("span", "mty-vs-thang-ten", ab.winner), o("span", "mty-vs-thang-loi", a1.winner)),
      a8.append(aa(ah, 190, 528, 900, 50)),
      ab.cross &&
        i({
          chu: a1.back,
          kieu: "vang",
          x: 540,
          y: 598,
          w: 200,
          h: 65,
          vao: a8,
          onBam: () => {
            (a6.emit("tyvo:leave"), a7.an());
          },
        }),
      a7.hien());
  }),
    a6.on("tyvo:ketqua-hide", () => {
      a7 && a7.an();
    }));
}
var tt = [
  [0, 190],
  [190, 235],
  [425, 160],
  [585, 230],
];
function L(a5, a6, a7, a8, a9, aa, ab) {
  let ac = p(o("div", "mhs-t " + (a7 || ""), a6), { x: a8, y: a9, w: aa, h: ab });
  return (a5.append(ac), ac);
}
function sn(a5) {
  let { bus: a6 } = a5;
  (a5.addStyle("css/m/hslk.css"),
    a5.addStyle("css/m/tyvo.css"),
    a5.addStyle("css/xem-tran-tab.css"),
    Ht(a5));
  let a7 = null,
    a8 = [],
    a9 = 1,
    aa = 0,
    ab = !1;
  function ac() {
    let ao = e({
        tieuDe: "Chinh phục",
        x: 87,
        y: 34,
        w: 1105,
        h: 667,
        tieuDeW: 385,
        ten: "mhs-cp mhs-the-dai",
        ho: "chinh-phuc",
      }),
      ap = ao.el,
      aq = f({
        ds: D.tabs,
        x: 107,
        y: 67,
        buoc: 201,
        chon: 2,
        vao: ap,
        onChon: (aK) => {
          aK !== 2 &&
            (aq.datChon(2), ao.an(), a6.emit(aK === 0 ? "arena:open-hoason" : "arena:open"));
        },
      });
    (aq.datChon(2),
      ap.append(
        a4({
          bus: a6,
          kind: () => 3,
          onBam: () => a6.emit("watch:open", { kind: 3 }),
          mobile: "hs",
        }).el,
      ),
      h({ x: 107, y: 115, w: 1065, h: 491, vao: ap }));
    let ar = (aK, aL, aM, aN, aO) =>
      ap.append(p(o("div", "mhs-i mhs-i-" + aK), { x: aL, y: aM, w: aN, h: aO }));
    ar("cp-nen", 116, 124, 1047, 473);
    let as = new a2(() => (a5.game ? a5.game.items : null));
    (as.nodes[0].classList.add("mhs-hinh"),
      ap.append(as.nodes[0]),
      a6.on("rank:equip", (aK) => {
        a7 && aK.id === aa && as.set(aK);
      }));
    let au = p(o("div", "mhs-t mhs-slab mhs-ngoc"), { x: 125, y: 479, w: 205 });
    ((au.style.lineHeight = "22px"),
      (au.style.fontSize = "var(--fs-18)"),
      ap.append(au),
      ar("cp-dau", 347, 125, 815, 36),
      D.cols.forEach((aK, aL) =>
        L(ap, aK, "mhs-ngoc mhs-giua", 347 + tt[aL][0], 129.5, tt[aL][1]),
      ));
    let av = p(o("div", "mk-abs"), { x: 347, y: 163, w: 815, h: 259 });
    ap.append(av);
    let aw = (aK, aL, aM) => {
        let aN = q(r(p(o("button", "mhs-nut-vuong", aK), { x: aL, y: 432 }), 45, 39, { x: 8 }));
        return ((aN.type = "button"), aN.addEventListener("click", aM), ap.append(aN), aN);
      },
      ax = (aK, aL, aM, aN) => {
        let aO = r(p(o("button", "mhs-mui " + aK), { x: aL, y: 430, w: 21, h: 43.5 }), 21, 43.5, {
          x: 8,
        });
        return (
          (aO.type = "button"),
          aO.setAttribute("aria-label", aN),
          aO.addEventListener("click", aM),
          ap.append(aO),
          aO
        );
      },
      ay = aw(D.first, 610, () => aI(1)),
      az = ax("trai", 663, () => aI(a9 - 1), "Trang trước"),
      aA = L(ap, "1/1", "mhs-so mhs-giua", 686, 441, 100),
      aB = ax("phai", 792, () => aI(a9 + 1), "Trang sau"),
      aC = aw(D.last, 821, () => aI(Number.MAX_SAFE_INTEGER)),
      aD = L(ap, D.note, "mhs-slab mhs-cam", 357, 486, 795);
    ((aD.style.textAlign = "justify"), (aD.style.lineHeight = "21px"));
    let aE = L(ap, "", "mhs-slab", 357, 578, 795),
      aF = [
        [D.rule, "notes"],
        [D.time, "rules"],
        [D.bracket, "bracket"],
        [D.entries, "entries"],
        [D.prizes, "prizes"],
        [D.enter, "enter", "vang"],
      ],
      aG = (1065 - 10 * (aF.length - 1)) / aF.length;
    aF.forEach(([aK, aL, aM], aN) => {
      i({
        chu: aK,
        x: Math.round(107 + aN * (aG + 10)),
        y: 616,
        w: Math.round(aG),
        h: 66,
        khe: { x: 5 },
        kieu: aM,
        vao: ap,
        onBam: () => a6.emit("tyvo:act", aL),
      }).classList.add("mty-nut");
    });
    let aH = (aK) => {
      au.replaceChildren();
      let aL = (aM, aN) => {
        let aO = o("div");
        (aO.append(o("span", "", aM), o("span", "mhs-vang-gt", aN)), au.append(aO));
      };
      (as.clear(),
        aL(D.server, aK ? String(B(aK.server)) : ""),
        aL(D.name, aK ? a3(aK.name) : ""),
        aL(D.level, aK ? String(aK.level) : ""),
        aL(D.power, aK ? E(aK.power) : ""),
        aK && a6.emit("rank:player-request", { id: aK.id }));
    };
    function aI(aK) {
      let aL = c(a8, aK);
      ((a9 = aL.trang),
        av.replaceChildren(),
        aL.ds.forEach((aM, aN) => {
          let aO = p(o("div", "mhs-dong" + (aM.id === aa ? " is-chon" : "")), { y: aN * 37 });
          ((aO.dataset.vlTap = "1"),
            [aM.group, a3(aM.name), aM.map, aM.time].forEach((aP, aQ) => {
              aO.append(p(o("span", "mhs-vang-gt", aP), { x: tt[aQ][0], w: tt[aQ][1] }));
            }),
            aO.addEventListener("click", () => {
              ((aa = aM.id), aH(aM), aI(a9));
            }),
            av.append(aO));
        }),
        (aA.textContent = aL.trang + "/" + aL.tong),
        (ay.disabled = az.disabled = aL.trang <= 1),
        (aB.disabled = aC.disabled = aL.trang >= aL.tong));
    }
    let aJ = () => {
      aE.replaceChildren(
        o("span", "mhs-ngoc", D.rank),
        o("span", ab ? "mhs-xanh" : "mhs-do", ab ? D.ranked : D.unranked),
      );
    };
    return (aH(null), aI(1), aJ(), { win: ao, ve: aI, veInfo: aH, veTt: aJ });
  }
  let ad = null;
  a6.on("tyvo:m-notes", () => {
    if (!ad) {
      let ao = e({ tieuDe: F, x: 150, y: 30, w: 980, h: 660, tieuDeW: 385, ten: "mty-cs" });
      h({ x: 180, y: 90, w: 920, h: 570, vao: ao.el });
      let ap = p(o("div", "mty-cuon"), { x: 196, y: 100, w: 888, h: 550 }),
        aq = (ar, as, au, av) => {
          let aw = o("p", av);
          ar && aw.append(o("span", "mty-dau", ar), o("br"));
          let ax = o("span", "", au.join("\x0a"));
          ((ax.style.color = as), aw.append(ax), ap.append(aw));
        };
      (H.forEach(([ar, as, au]) => aq(ar, as, au, "mty-vong")),
        aq("", "#ff0000", I, "mty-vong mty-chu-y"),
        ao.el.append(ap),
        (ad = ao));
    }
    ad.hien();
  });
  let ae = null;
  a6.on("tyvo:m-rules", (ao) => {
    if (!ae) {
      let ap = e({ tieuDe: J, x: 150, y: 30, w: 980, h: 660, tieuDeW: 385, ten: "mty-cs" });
      h({ x: 180, y: 90, w: 920, h: 570, vao: ap.el });
      let aq = l({ vao: ap.el, ten: "mty-rl-cuon" });
      (p(aq.el, { x: 196, y: 100, w: 888, h: 550 }),
        (ae = { win: ap, cuon: aq, box: o("div", "ty-rl") }),
        aq.noi.append(ae.box));
    }
    (K(ae.box, ao), ae.win.hien(), ae.cuon.capNhat());
  });
  let af = null;
  a6.on("tyvo:m-bracket", () => {
    if (!af) {
      let ao = e({ tieuDe: A, x: 150, y: 15, w: 980, h: 690, tieuDeW: 560, ten: "mty-cs" });
      h({ x: 180, y: 80, w: 920, h: 610, vao: ao.el });
      let ap = p(o("div", "mty-br"), { x: 181, y: 84 });
      ao.el.append(ap);
      let aq = new C(null, (ar) => a6.emit("tyvo:watch", ar), ap);
      (a6.on("tyvo:bracket", (ar) => aq.set(ar)), (af = { win: ao, br: aq }));
    }
    (af.win.hien(), af.br.render());
  });
  let ag = 6,
    ah = [
      [0, 60],
      [60, 250],
      [310, 100],
      [410, 150],
      [560, 80],
      [640, 160],
      [800, 180],
    ],
    ai = null;
  function aj() {
    let ao = e({ tieuDe: M.title, x: 120, y: 25, w: 1040, h: 670, tieuDeW: 385, ten: "mty-cs" }),
      ap = ao.el,
      aq = { trang: 0, tong: 1, ten: "" };
    L(ap, "", "mhs-vang-gt", 150, 96, 520);
    let ar = ap.lastChild,
      as = L(ap, "", "mhs-xanh", 700, 96, 430);
    as.style.textAlign = "right";
    let au = () => a6.emit("tyvo:entries-ask", { page: aq.trang, per: ag, name: aq.ten }),
      av = j({
        x: 150,
        y: 130,
        w: 700,
        h: 42,
        goiY: M.search,
        toiDa: 32,
        vao: ap,
        onXong: () => aw(),
      }),
      aw = () => {
        ((aq.ten = av.giaTri.trim()), (aq.trang = 0), au());
      };
    (i({ chu: M.find, kieu: "nho-vang", x: 870, y: 131, w: 130, h: 40, vao: ap, onBam: aw }),
      h({ x: 150, y: 180, w: 980, h: 280, vao: ap }),
      M.cols.forEach((aH, aI) => L(ap, aH, "mhs-ngoc mhs-giua", 150 + ah[aI][0], 190, ah[aI][1])));
    let ax = p(o("div", "mk-abs"), { x: 150, y: 224, w: 980, h: 236 });
    ap.append(ax);
    let ay = (aH, aI, aJ, aK = 100) =>
        i({ chu: aH, kieu: "nho", x: aI, y: 474, w: aK, h: 40, vao: ap, onBam: aJ }),
      az = ay(M.first, 380, () => aE(0)),
      aA = ay("<", 490, () => aE(aq.trang - 1), 70),
      aB = L(ap, "1/1", "mhs-so mhs-giua", 570, 483, 140),
      aC = ay(">", 720, () => aE(aq.trang + 1), 70),
      aD = ay(M.last, 800, () => aE(aq.tong - 1)),
      aE = (aH) => {
        ((aq.trang = Math.max(0, Math.min(aH, aq.tong - 1))), au());
      },
      aF = L(ap, "", "mhs-slab mhs-cam", 150, 535, 980),
      aG = (aH) => {
        ax.replaceChildren();
        let aI = aH ? aH.rows : [];
        for (let aJ = 0; aJ < ag; aJ++) {
          let aK = aI[aJ],
            aL = p(
              o(
                "div",
                "mhs-dong " +
                  (aK ? "mty-ent-dong" : "mty-ent-blank") +
                  (aK && aK.mine ? " mty-mine" : ""),
              ),
              { y: aJ * 37 },
            );
          (aK &&
            S(aH, aK, aJ).forEach((aM, aN) =>
              aL.append(
                p(o("span", aN === 1 && aK.mine ? "mty-mine-ten" : "mhs-vang-gt", aM), {
                  x: ah[aN][0],
                  w: ah[aN][1],
                }),
              ),
            ),
            ax.append(aL));
        }
        aH &&
          aI.length === 0 &&
          ax.append(
            p(o("div", "mhs-t mhs-vang-gt mhs-giua mty-ent-trong", P(aq.ten)), {
              x: 0,
              y: 99,
              w: 980,
            }),
          );
      };
    return (
      aG(null),
      {
        win: ao,
        ve: (aH) => {
          ((aq.trang = aH.page),
            (aq.tong = Math.max(aH.pages, 1)),
            (ar.textContent = Q(aH.ky) + " · Đại Hội Tỷ Võ"),
            (as.textContent = M.total + aH.total + M.people),
            (aB.textContent = aH.page + 1 + "/" + aq.tong),
            (az.disabled = aA.disabled = aH.page <= 0),
            (aC.disabled = aD.disabled = aH.page >= aq.tong - 1),
            (aF.textContent = aH.signed ? M.signed : M.unsigned),
            aG(aH));
        },
        veBang: aG,
        st: aq,
        o: av,
      }
    );
  }
  (a6.on("tyvo:entries-open", () => {
    (a5.game && a5.game.self === null) ||
      (ai || (ai = aj()),
      (ai.st.trang = 0),
      (ai.st.ten = ""),
      ai.o.datGiaTri(""),
      ai.veBang(null),
      ai.win.hien(),
      a6.emit("tyvo:entries-ask", { page: 0, per: ag, name: "" }));
  }),
    a6.on("tyvo:entries", (ao) => {
      ai && ai.ve(ao);
    }));
  let ak = null;
  a6.on("tyvo:join-gift", (ao) => {
    if (!ak) {
      let ar = e({ tieuDe: T.title, x: 215, y: 90, w: 850, h: 540, tieuDeW: 520, ten: "mty-cs" }),
        as = ar.el,
        au = (av, aw, ax) => {
          let ay = L(as, "", av, 240, aw, 800, ax);
          return ((ay.style.textAlign = "center"), ay);
        };
      ((ak = {
        win: ar,
        season: au("mhs-cam", 165),
        intro: au("mhs-ngoc", 205),
        big: au("mhs-vang-gt mty-kq-lon", 240, 70),
        gifts: au("mhs-ngoc", 330),
        mail: au("mhs-cam", 455),
      }),
        (ak.strip = p(o("div", "mty-kq-o"), { x: 640, y: 372, w: 10, h: 60 })),
        as.append(ak.strip),
        i({
          chu: T.open,
          kieu: "vang",
          x: 540,
          y: 520,
          w: 200,
          h: 65,
          vao: as,
          onBam: () => {
            (ar.an(), a6.emit("mail:open"));
          },
        }));
    }
    let ap = U(ao);
    ((ak.season.textContent = ap.season),
      (ak.intro.textContent = ap.intro),
      (ak.big.textContent = ap.big),
      (ak.gifts.textContent = T.gifts),
      (ak.mail.textContent = T.mail));
    let aq = 82;
    ((ak.strip.style.left = 640 - (Math.max(ao.items.length, 1) * aq - 10) / 2 + "px"),
      X(
        a5.game ? a5.game.items : null,
        ak.strip,
        ao,
        aq,
        () => ak.win.el && !ak.win.el.classList.contains("hidden"),
        1.8,
      ),
      ak.win.hien());
  });
  let al = null;
  function am() {
    let ao = k({ tieuDe: Y.title, ten: "mty-qua" }),
      ap = l({ vao: ao.than, ten: "mty-qua-cuon" });
    return (d("mk-kd-cam mty-qua-note", Y.note, ao.than), { win: ao, cuon: ap, key: "" });
  }
  function an(ao) {
    let ap = al,
      aq = JSON.stringify(ao.rows);
    if (!ap || aq === ap.key) return;
    ((ap.key = aq), ap.cuon.noi.replaceChildren());
    let ar = m().u,
      as = a0(ao),
      au = (av, aw, ax) => {
        if (ax.length === 0) return;
        let ay = o("div", "mty-qua-dau");
        (ay.append(o("span", "mk-kd-nhan", av), o("span", "mty-qua-phu", "\x20(" + aw + ")")),
          ap.cuon.noi.append(ay));
        for (let az of ax) {
          let aA = o("div", "mty-qua-hang"),
            aB = o("div", "mty-qua-o");
          ((aB.style.height = 44 * ar + "px"),
            aA.append(o("div", "mty-qua-ten", az.name), aB),
            ap.cuon.noi.append(aA),
            X(
              a5.game ? a5.game.items : null,
              aB,
              { items: az.items },
              50 * ar,
              () => ap.win.mo,
              (44 * ar) / 36,
            ));
        }
      };
    (au(Y.join, Y.joinSub, as.join),
      au(Y.rank, Y.rankSub, as.rank),
      ao.rows.length === 0 && ap.cuon.noi.append(o("div", "mty-qua-ten", Y.empty)),
      ap.cuon.capNhat());
  }
  (a6.on("tyvo:prizes-open", () => {
    (a5.game && a5.game.self === null) ||
      (al || (al = am()), al.win.hien(), a6.emit("tyvo:prizes-ask"), al.cuon.capNhat());
  }),
    a6.on("tyvo:prizes", (ao) => an(ao)),
    a6.on("tyvo:open", () => {
      (a5.game && a5.game.self === null) ||
        (a7 || (a7 = ac()),
        (aa = 0),
        a7.veInfo(null),
        a7.win.hien(),
        a6.emit("tyvo:act", "refresh"));
    }),
    a6.on("tyvo:list", (ao) => {
      ((a8 = ao.rows.slice(0, 32)), (ab = ao.onList), a7 && (a7.ve(1), a7.veTt()));
    }));
}
export { sn as dung };
