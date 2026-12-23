import { f as c } from "./chunk-6W54ZZM5.js";
import {
  A as d,
  C as e,
  D as f,
  G as g,
  r as i,
  s as j,
  v as k,
  w as l,
  z as m,
} from "./chunk-UM5DAVOV.js";
import { B as n, C as o, G as q } from "./chunk-ZAK6VKNZ.js";
import { a as r } from "./chunk-AGHFFY74.js";
import { e as s, i as t } from "./chunk-PV2JRICR.js";
import { a as u } from "./chunk-GVXMU6LM.js";
import { b as v } from "./chunk-6KYLOUH7.js";
import { j as x, k as y } from "./chunk-CHBC6OTK.js";
var z = 7,
  $ = [
    [0, 80],
    [80, 235],
    [315, 100],
    [415, 100],
    [515, 100],
    [615, 200],
  ];
function F(A, C, E, I, J, K) {
  let L = j(i("div", "mhs-i mhs-i-" + C), { x: E, y: I, w: J, h: K });
  return (A.append(L), L);
}
function R(A, C, I, J, K, L, M) {
  let N = j(i("div", "mhs-t " + (I || ""), C), { x: J, y: K, w: L, h: M });
  return (A.append(N), N);
}
function xn(A, B) {
  let C = Math.max(1, Math.ceil(A.length / z)),
    D = Math.min(Math.max(1, B), C);
  return { trang: D, tong: C, ds: A.slice((D - 1) * z, D * z) };
}
function bn(A) {
  return String(A || "")
    .trim()
    .split(/\s{2,}/);
}
function Ln(A) {
  let { bus: I } = A;
  (A.addStyle("css/m/hslk.css"), A.addStyle("css/xem-tran-tab.css"));
  let J = (a8) => a8,
    M = (a8) => a8,
    P = Promise.all([
      v("data/arena.json").then((a8) => {
        J = t(a8.text || {});
      }),
      v("data/hslk.json").then((a8) => {
        M = t(a8.text || {});
      }),
    ]),
    S = null,
    T = [],
    W = 1,
    X = 0,
    a0 = null;
  function a1() {
    let a8 = d({
        tieuDe: J("#征服"),
        x: 87,
        y: 34,
        w: 1105,
        h: 667,
        tieuDeW: 385,
        ten: "mhs-cp mhs-the-dai",
        ho: "chinh-phuc",
      }),
      a9 = a8.el,
      aa = e({
        ds: [J("#跨服论剑天下第一"), J("#3V3跨服竞技场"), q],
        x: 107,
        y: 67,
        buoc: 201,
        chon: 0,
        vao: a9,
        onChon: (av) => {
          av >= 1 && (aa.datChon(0), a8.an(), I.emit(av === 2 ? "tyvo:open" : "arena:open"));
        },
      });
    (f({ x: 107, y: 115, w: 1065, h: 491, vao: a9 }), F(a9, "cp-nen", 116, 124, 1047, 473));
    let ab = j(i("div", "mk-abs"), { x: 130, y: 175, w: 200, h: 35 });
    ((ab.style.display = "flex"), (ab.style.justifyContent = "center"));
    let ac = i("img");
    ((ac.alt = ""),
      (ac.draggable = !1),
      (ac.src = y(x.SCENE, "ui.paihang.ph13")),
      (ac.style.width = "100%"),
      (ac.style.height = "100%"),
      ab.append(ac),
      a9.append(ab));
    let ad = new r(() => (A.game ? A.game.items : null)),
      ae = ad.nodes[0];
    (ae.classList.add("mhs-hinh"), a9.append(ae));
    let af = j(i("div", "mhs-t mhs-giua mhs-vang-gt mhs-off hidden", J("#玩家不在线")), {
      x: 127,
      y: 300,
      w: 200,
    });
    (a9.append(af),
      I.on("rank:player", (av) => {
        S && av.id === X && (ad.clear(), af.classList.toggle("hidden", !!av.online));
      }),
      I.on("rank:equip", (av) => {
        S && av.id === X && ad.set(av);
      }));
    let ag = j(i("div", "mhs-t mhs-slab mhs-ngoc"), { x: 127, y: 471, w: 200 });
    ((ag.style.lineHeight = "24px"),
      a9.append(ag),
      F(a9, "cp-dau", 347, 125, 815, 36),
      bn(J("KuafuLunjianCanvas#战场")).forEach((av, aw) =>
        R(a9, av, "mhs-ngoc mhs-giua", 347 + $[aw][0], 129.5, $[aw][1]),
      ));
    let ah = j(i("div", "mk-abs"), { x: 347, y: 163, w: 815, h: 259 });
    a9.append(ah);
    let ai = (av, aw, ax) => {
        let ay = k(l(j(i("button", "mhs-nut-vuong", av), { x: aw, y: 432 }), 45, 39, { x: 8 }));
        return ((ay.type = "button"), ay.addEventListener("click", ax), a9.append(ay), ay);
      },
      aj = (av, aw, ax, ay) => {
        let az = l(j(i("button", "mhs-mui " + av), { x: aw, y: 430, w: 21, h: 43.5 }), 21, 43.5, {
          x: 8,
        });
        return (
          (az.type = "button"),
          az.setAttribute("aria-label", ay),
          az.addEventListener("click", ax),
          a9.append(az),
          az
        );
      },
      ak = ai(J("#首页"), 610, () => at(1)),
      al = aj("trai", 663, () => at(W - 1), "Trang trước"),
      am = R(a9, "1/1", "mhs-so mhs-giua", 686, 441, 100),
      ao = aj("phai", 792, () => at(W + 1), "Trang sau"),
      ap = ai(J("#尾页"), 821, () => at(Number.MAX_SAFE_INTEGER)),
      aq = R(a9, n, "mhs-slab mhs-xanh", 357, 486, 795);
    aq.style.textAlign = "justify";
    let ar = R(a9, "", "mhs-slab mhs-cam", 357, 561, 795);
    (R(a9, J("#等级级以上，每周一：分可参与跨服论剑活动"), "mhs-slab mhs-cam", 720, 80, 450),
      a9.append(
        u({ bus: I, kind: () => 2, onBam: () => I.emit("watch:open", { kind: 2 }), mobile: "hs" })
          .el,
      ),
      g({
        chu: J("#跨服论剑规则查询"),
        x: 107,
        y: 616,
        w: 230,
        h: 65,
        vao: a9,
        onBam: () => I.emit("arena:rules"),
      }),
      g({
        chu: J("#声望商店购物"),
        x: 402,
        y: 616,
        w: 250,
        h: 65,
        khe: { x: 10 },
        vao: a9,
        onBam: () => I.emit("arena:hs-nut", "shop"),
      }),
      g({
        chu: J("#跨服包裹与收益取回"),
        x: 662,
        y: 616,
        w: 250,
        h: 65,
        khe: { x: 10 },
        vao: a9,
        onBam: () => I.emit("arena:hs-nut", "bag"),
      }),
      g({
        chu: J("#传入跨服论剑台").trim(),
        x: 922,
        y: 616,
        w: 250,
        h: 65,
        khe: { x: 10 },
        vao: a9,
        onBam: () => I.emit("arena:hs-nut", "lunjian"),
      }));
    let as = (av) => {
      ag.replaceChildren();
      let aw = (az, aA) => {
          let aB = i("div");
          (aB.append(i("span", "", az), i("span", "mhs-vang-gt", aA)), ag.append(aB));
        },
        ax = J("KuafuLunjianCanvas#所属区服角色名").split(/<br\s*\/?>/i);
      (ad.clear(),
        af.classList.add("hidden"),
        av
          ? (I.emit("rank:player-request", { id: av.id }),
            aw(J("#所属区服："), av.server),
            aw(J("#角色名：") + "\x20", s(av.name)),
            aw(J("#角色等级："), String(av.level)),
            aw(J("#胜率："), av.rate))
          : ax.forEach((az) => aw(az, "")));
      let ay = i("div", "mhs-xanh", J("#胜率每周一0:00准时清空"));
      ag.append(ay);
    };
    function at(av) {
      let aw = xn(T, av);
      ((W = aw.trang),
        ah.replaceChildren(),
        aw.ds.forEach((ax, ay) => {
          let az = j(i("div", "mhs-dong" + (ax.id === X ? " is-chon" : "")), { y: ay * 37 });
          ((az.dataset.vlTap = "1"),
            [
              String(ax.line),
              s(ax.name),
              ax.server,
              String(ax.level),
              ax.rate,
              String(ax.score),
            ].forEach((aA, aB) => {
              let aC = j(i("span", aB === 1 ? "" : "mhs-so", aA), { x: $[aB][0], w: $[aB][1] });
              (aC.classList.add(aB === 0 ? "mhs-ngoc" : "mhs-vang-gt"),
                aB !== 1 && ((aC.style.top = "6.5px"), (aC.style.height = "22px")),
                az.append(aC));
            }),
            az.addEventListener("click", () => {
              ((X = ax.id), as(ax), at(W));
            }),
            ah.append(az));
        }),
        (am.textContent = aw.trang + "/" + aw.tong),
        (ak.disabled = al.disabled = aw.trang <= 1),
        (ao.disabled = ap.disabled = aw.trang >= aw.tong));
    }
    let au = () => {
      if ((ar.replaceChildren(), !a0)) return;
      let av = a0;
      ar.append(
        i("span", "", J("#您的上榜状态：")),
        i("span", av.onRank ? "mhs-xanh" : "mhs-do", J(av.onRank ? "#【已上榜】" : "#【未上榜】")),
        i("span", "", "    " + o),
        i("span", av.count > 0 ? "mhs-xanh" : "mhs-do", "[" + av.count + "]"),
      );
    };
    return (as(null), at(1), { w: a8, veTrang: at, veInfo: as, veTrangThai: au });
  }
  (I.on("arena:open-hoason", () => {
    (A.game && A.game.self === null) ||
      P.then(() => {
        (S || (S = a1()), S.w.hien(), I.emit("hslk:conquer"));
      });
  }),
    I.on("hslk:rank", (a8) => {
      ((T = (a8 && a8.rows) || []), (X = 0), S && (S.veInfo(null), S.veTrang(1)));
    }),
    I.on("hslk:my-rank", (a8) => {
      ((a0 = a8), S && S.veTrangThai());
    }));
  let a2 = null;
  I.on("arena:rules", () => {
    P.then(() => {
      (a2 ||
        ((a2 = d({
          tieuDe: M("#规则查询"),
          x: 132,
          y: 22,
          w: 1002,
          h: 698,
          tieuDeW: 289,
          ten: "mhs-qt",
        })),
        F(a2.el, "quy-tac", 141, -2, 1030, 714.5)),
        a2.mo ? a2.an() : a2.hien());
    });
  });
  let a3 = null;
  I.on("hslk:m-hoi", (a8) => {
    if ((a3 && (a3.huy(), (a3 = null)), !a8)) return;
    let a9 = a8.dong.length <= 1,
      aa = () => {
        a3 && (a3.huy(), (a3 = null));
      },
      ab = a9
        ? d({
            tieuDe: "Nhắc nhở",
            x: 415,
            y: 241,
            w: 450,
            h: 266,
            tieuDeW: 300,
            ten: "mhs-anh mhs-nho-ngan",
            onDong: () => {
              (aa(), a8.onHuy && a8.onHuy());
            },
          })
        : d({
            tieuDe: "Nhắc nhở",
            x: 415,
            y: 102,
            w: 450,
            h: 547,
            tieuDeW: 268,
            ten: "mhs-anh mhs-nho-dai",
            onDong: () => {
              (aa(), a8.onHuy && a8.onHuy());
            },
          });
    ((ab.el.dataset.stack = "modal"),
      (ab.el.style.zIndex = "54"),
      ab.el.insertBefore(i("div", "mk-che"), ab.el.firstChild));
    let ac = j(
      i("div", "mhs-t mhs-giua mhs-boc"),
      a9 ? { x: 435, y: 332, w: 410 } : { x: 440, y: 150, w: 400 },
    );
    for (let ae of a8.dong) ac.append(i("div", "", ae || "\u00a0"));
    ab.el.append(ac);
    let ad = a9 ? 422 : 564;
    (g({
      chu: a8.dongY,
      x: 435,
      y: ad,
      khe: { x: 10 },
      vao: ab.el,
      onBam: () => {
        (aa(), a8.onDongY());
      },
    }),
      g({
        chu: a8.huy,
        x: 645,
        y: ad,
        khe: { x: 10 },
        vao: ab.el,
        onBam: () => {
          (aa(), a8.onHuy && a8.onHuy());
        },
      }),
      (a3 = ab),
      ab.hien());
  });
  let a4 = null;
  I.on("hslk:m-lines", (a8) => {
    if (!a8) {
      a4 && a4.w.an();
      return;
    }
    if (!a4) {
      let a9 = d({
          tieuDe: "Danh sách",
          x: 563,
          y: 67,
          w: 330,
          h: 597,
          tieuDeW: 235,
          dong: !1,
          ten: "mhs-anh mhs-ds",
        }),
        aa = { chon: () => {} },
        ab = 0,
        ac = c({
          x: 575,
          y: 104,
          w: 306,
          h: 490,
          dongCao: 40,
          khe: 5,
          kieu: "tron",
          vao: a9.el,
          veDong: (af, ag, ah) => {
            let ai = i("div", "mhs-ds-dong");
            (ai.append(i("span", af.lop, af.chu)), ah.append(ai));
          },
          onChon: (af) => {
            ((ab = af.id), a9.an(), aa.chon(af.id));
          },
        }),
        ad = g({
          chu: "",
          kieu: "nho",
          x: 575,
          y: 614,
          w: 138,
          h: 40,
          khe: { x: 30 },
          vao: a9.el,
          onBam: () => {
            (a9.an(), aa.chon(ab));
          },
        }),
        ae = g({
          chu: "",
          kieu: "nho",
          x: 743,
          y: 614,
          w: 138,
          h: 40,
          khe: { x: 30 },
          vao: a9.el,
          onBam: () => a9.an(),
        });
      a4 = {
        w: a9,
        dat(af) {
          ((aa = af),
            ad.datChu(af.vao),
            ae.datChu(af.roi),
            ac.datDs(af.ds),
            (ab = af.ds.length > 0 ? af.ds[0].id : 0),
            ac.datChon(af.ds.length > 0 ? 0 : -1),
            ac.el
              .querySelectorAll(".mhs-ds-dong")
              .forEach((ag, ah) => ag.classList.toggle("is-chon", ah === 0)));
        },
      };
    }
    (a4.dat(a8), a4.w.hien());
  });
  let a5 = null,
    a6 = (a8) => {
      let a9 = String(a8).split("\x20"),
        aa = Math.ceil(a9.length / 2);
      return a8.length <= 8 || a9.length < 3
        ? a8
        : a9.slice(0, aa).join("\x20") + "\x0a" + a9.slice(aa).join("\x20");
    };
  I.on("hslk:m-hud", (a8) => {
    if (!a8) {
      a5 && a5.el.classList.add("hidden");
      return;
    }
    if (!a5) {
      let aa = m({ ten: "mhs-cb", full: !0, z: 38 });
      aa.dataset.stack = "none";
      let ab = j(i("button", "mhs-cb-the"), { x: 298, y: 85.5, w: 105.5, h: 48 });
      ((ab.type = "button"),
        ab.setAttribute("aria-label", "Thu gọn"),
        ab.addEventListener("click", () => {
          let ag = aa.classList.toggle("is-gon");
          ab.setAttribute("aria-label", ag ? "Mở" : "Thu gọn");
        }));
      let ac = j(i("div", "mhs-cb-hop"), { x: 101, y: 127, w: 300, h: 360 }),
        ad = j(i("div", "mhs-giau"), { x: 9, y: 12, w: 280 });
      (ac.append(ad), aa.append(ac, ab));
      let ae = [
          () => I.emit("arena:rules"),
          () => I.emit("arena:bag-open"),
          () => I.emit("arena:bag-open"),
        ],
        af = [106, 204.3, 302.7].map((ag, ah) =>
          g({
            chu: "",
            kieu: "nho",
            x: ag,
            y: 441,
            w: 93.3,
            h: 40,
            khe: { x: 5 },
            vao: aa,
            onBam: ae[ah],
          }),
        );
      a5 = { el: aa, chuCb: ad, nuts: af, hop: ac };
    }
    (a8.ve(a5.chuCb),
      a5.chuCb.querySelectorAll("br").forEach((ag) => {
        let ah = ag.previousSibling;
        ah && ah.nodeName === "BR" && ag.remove();
      }),
      a8.nut.forEach((ag, ah) => {
        let ai = a6(ag);
        (a5.nuts[ah].datChu(ai), a5.nuts[ah].classList.toggle("mhs-2d", ai.includes("\x0a")));
      }),
      a5.el.classList.remove("hidden"));
    let a9 = a5.chuCb.offsetHeight;
    if (a9 > 0) {
      let ag = Math.max(0, Math.ceil(a9 - 294));
      ((a5.hop.style.height = 360 + ag + "px"),
        a5.nuts.forEach((ah) => {
          ah.style.top = 441 + ag + "px";
        }));
    }
  });
  let a7 = () => {
    for (let a8 of [S && S.w, a2, a4 && a4.w]) a8 && a8.an();
    (a3 && (a3.huy(), (a3 = null)), a5 && a5.el.classList.add("hidden"));
  };
  (I.on("net:state", (a8) => {
    a8 && a8.state === "closed" && a7();
  }),
    I.on("kick", a7));
}
export { z as a, xn as b, bn as c, Ln as d };
