import { a as e, b as f, c, d as g } from "./chunk-GA4TJT5L.js";
import { c as h } from "./chunk-JXYCFMD2.js";
import "./chunk-6W54ZZM5.js";
import { A as i, C as j, D as k, r as m, s as n } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { c as o, d as p, e as s } from "./chunk-JM666XDA.js";
import "./chunk-H6TBNS6R.js";
import "./chunk-HELW63RJ.js";
import { a as t } from "./chunk-4ADNWBYN.js";
import { j as v } from "./chunk-L3BNZUPX.js";
import "./chunk-PZ2RIQ5K.js";
import "./chunk-SQGTAHHV.js";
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
import { e as x } from "./chunk-LJXN6APE.js";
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
import "./chunk-WOT6VMZA.js";
var O = (y) =>
    String(y || "")
      .trim()
      .replace(/[:：]\s*$/, "")
      .trim(),
  K = (y) =>
    String(o[y] || "")
      .split(/<br\s*\/?>/i)
      .map(O)
      .filter((z) => z !== ""),
  dt = (() => {
    let y = K("todoPanel#今日收益"),
      z = K("todoPanel#今日收益2"),
      A = K("todoPanel#今日收益5");
    return [
      [
        ["exp", y[0]],
        ["chanKhi", z[0]],
        ["tasks", A[0]],
      ],
      [
        ["monsters", y[1]],
        ["boss", z[1]],
        ["pve", y[2]],
      ],
    ];
  })(),
  b = [
    { key: "todo", chu: o["每日收益"] },
    { key: "notice", chu: o["全服公告"], tieuDe: o["AfficheCanvas#0"] },
    { key: "news", chu: o["个人信息"], tieuDe: o["IndividualNewsCanvas#0"] },
  ],
  U = [170, 142, 120, 178, 100],
  st = [
    { chu: o["个人成就"], su: "achieve:open" },
    { chu: o["个人称号"], su: "title:open" },
  ],
  ht = { x: 250, y: 122, w: 753, h: 567, thanh: { x: 763, y: 1, w: 22, h: 557 } },
  ct = 46;
function wt(y) {
  let { socket: E, bus: F } = y;
  y.addStyle(e);
  let I = (ai) => E.send(ai),
    L = new t(() => performance.now()),
    R = null,
    a0 = null,
    a1 = 0,
    a2 = !1,
    a3 = -1,
    a4 = 0,
    a5 = null,
    a6 = [],
    a7 = [],
    a8 = null,
    a9 = {};
  function aa() {
    R = i({
      tieuDe: o["信息查询"],
      x: 220,
      y: 32,
      w: 840,
      h: 678,
      tieuDeW: 385,
      ten: "mtt mtt-xem-tin",
      onDong: ag,
    });
    let ai = R.el;
    (k({ x: 240, y: 112, w: 800, h: 577, vao: ai }),
      (a0 = j({
        ds: [...b, ...st].map((ak) => ak.chu),
        x: 240,
        y: 64,
        vao: ai,
        onChon: (ak) => {
          if (ak < b.length) {
            af(ak);
            return;
          }
          (a0.datChon(a1), F.emit(st[ak - b.length].su));
        },
      })));
    let aj = 240;
    (a0.nodes.forEach((ak, al) => {
      (ak.classList.add("mtt-the5"),
        n(ak, { x: aj, w: U[al] }),
        ak.style.setProperty("--mk-w", U[al] + "px"),
        ak.style.setProperty("--mk-khe-x", "0px"),
        (aj += U[al]));
    }),
      b.forEach((ak, al) => {
        let am = h({ ...ht, vao: ai });
        (am.el.classList.add("mtt-pane-cuon"),
          a7.push(am),
          al > 0 &&
            (f(am.noi, "muc-mo", 0, 0, 753, 35),
            c(am.noi, ak.tieuDe, "mtt-chu-nut mtt-giua", 0, 1, 753, 33),
            (a9[ak.key] = n(m("div", "mtt-pane"), { x: 0, y: 45 })),
            am.noi.append(a9[ak.key])));
      }),
      (a8 = ab(a7[0].noi)));
  }
  function ab(ai) {
    let aj = n(m("div", "mtt-muc"), { x: 0, y: 0, w: 753, h: 35 });
    aj.dataset.vlTap = "1";
    let ak = f(aj, "muc-mo", 0, 0, 753, 35),
      al = f(aj, "mui-ten", 14.6, 12, 21.5, 10.8),
      am = c(aj, O(o["变强推荐"]), "mtt-chu-nut mtt-giua", 0, 1, 753, 33);
    (aj.addEventListener("click", () => {
      ((a2 = !a2), ac());
    }),
      ai.append(aj));
    let an = g(ai, "mtt-sub mtt-truot", 0, 34, 753, 229),
      ao = c(ai, "", "mtt-cam mtt-xuong mtt-truot", 10, 44, 733),
      ap = c(ai, "", "mtt-mota mtt-truot", 10, 81, 733),
      aq = n(m("div", "mtt-pane mtt-truot"), { x: 0, y: 0 });
    ai.append(aq);
    let ar = g(aq, "mtt-sub", 0, 38, 753, 256);
    (f(aq, "muc-mo", 0, 0, 753, 35),
      (f(aq, "mui-ten", 14.6, 14, 21.5, 10.8).style.transform = "rotate(180deg)"),
      c(aq, O(o["全天收益"]), "mtt-chu-nut mtt-giua", 0, 1, 753, 33));
    let as = {};
    dt.forEach((av, aw) =>
      av.forEach(([ax, ay], az) => {
        let aA = 10 + 244 * az,
          aB = 54 + 45 * aw;
        (g(aq, "mtt-o-thong-ke" + ((aw + az) % 2 ? " is-2" : ""), aA, aB, az === 2 ? 245 : 244, 45),
          c(aq, ay || "", "mtt-ngoc mtt-cat", aA + 10, aB + 9, 142, 27),
          (as[ax] = c(aq, "0", "mtt-so mtt-giua", aA + 157, aB + 11.5, 77, 22)));
      }),
    );
    let au = n(m("div", "mtt-pane"), { x: 0, y: 145 });
    return (
      aq.append(au),
      {
        mui: al,
        nen1: ak,
        chu1: am,
        than1: an,
        dongDo: ao,
        doanXanh: ap,
        k2: aq,
        than2: ar,
        so: as,
        viec: au,
      }
    );
  }
  function ac() {
    if (!a8) return;
    let ai = a8;
    ((ai.nen1.className = "mtt-i mtt-i-" + (a2 ? "muc-dong" : "muc-mo")),
      (ai.mui.style.transform = a2 ? "rotate(270deg)" : "rotate(180deg)"),
      (ai.chu1.className = "mtt-t " + (a2 ? "mtt-chu-nut-toi" : "mtt-chu-nut") + " mtt-giua"));
    for (let al of [ai.dongDo, ai.doanXanh]) al.style.opacity = a2 ? "0" : "1";
    let [aj, ak] = a5 ? p(a5.advice, Math.max(0, a3)) : ["", ""];
    if (((ai.dongDo.textContent = aj), (ai.doanXanh.textContent = ak), a2))
      (n(ai.than1, { x: 0, y: 34, w: 753, h: 0 }), (ai.k2.style.top = "45px"));
    else {
      let am = aj ? (ai.dongDo.offsetHeight || 27) + 10 : 0;
      n(ai.doanXanh, { x: 10, y: 44 + am });
      let an = Math.max(229, 10 + am + (ai.doanXanh.offsetHeight || 0) + 10);
      (n(ai.than1, { x: 0, y: 34, w: 753, h: an }), (ai.k2.style.top = 34 + an + 10 + "px"));
    }
    for (let [ao, ap] of Object.entries(ai.so))
      ap.textContent = String(Math.round((a5 && a5[ao]) || 0));
    ad();
  }
  function ad() {
    let ai = a8.viec;
    ai.textContent = "";
    let aj = a6.filter((ap) => !ap.wide),
      ak = a6.find((ap) => ap.wide),
      al = 0,
      am = 0;
    if (
      (aj.slice(0, 2).forEach((ap, aq) => {
        let ar = aq === 0 ? 10 : 381.5,
          as = Math.max(101, 10 + ap.rows.length * 32);
        am = Math.max(am, as);
        let au = g(ai, "mtt-o-thong-ke", ar, 0, aq === 0 ? 362 : 361.5, as);
        (c(au, O(ap.title), "mtt-ngoc mtt-cat", 10, 5, 132, 27),
          ap.rows.forEach((av, aw) => {
            let ax = c(
              au,
              av.text,
              "mtt-phai mtt-cat",
              120,
              5 + aw * 32,
              aq === 0 ? 232 : 231.5,
              27,
            );
            av.run &&
              ((ax.style.pointerEvents = "auto"),
              (ax.style.cursor = "pointer"),
              (ax.dataset.vlTap = "1"),
              ax.classList.add("mtt-cam"),
              ax.addEventListener("click", av.run));
          }));
      }),
      (al = am > 0 ? am + 10 : 0),
      ak && ak.rows.length > 0)
    ) {
      let ap = n(m("div", "mtt-tieu-muc"), { x: 10, y: al, w: 733, h: 27 });
      (ap.append(m("div", "mtt-tieu-muc-chu", O(ak.title))), ai.append(ap), (al += 37));
      let aq = Math.ceil(ak.rows.length / 2);
      ([0, 1].forEach((ar) => {
        let as = ar === 0 ? 10 : 381,
          au = g(ai, "mtt-boss-dau", as, al, 362, 36);
        (au.append(m("div", "mtt-boss-dau-o")),
          c(au, "Tên BOSS", "mtt-ngoc mtt-giua", 10, 4.5, 192, 27),
          c(au, "Thời gian xuất hiện", "mtt-ngoc mtt-giua", 223.5, 4.5, 127, 27),
          ak.rows.slice(ar * aq, (ar + 1) * aq).forEach((av, aw) => {
            let ax = g(ai, "mtt-o-boss", as, al + 40 + aw * ct, 362, 42);
            ax.append(m("div", "mtt-o-boss-ten"));
            let [ay, az] = av.cot || [av.text, ""];
            (c(ax, ay, "mtt-giua mtt-cat", 0, 3.5, 212, 27),
              c(ax, az, "mtt-so mtt-giua", 212, 6, 150, 22));
          }));
      }),
        (al += 40 + aq * ct));
    }
    let an = 145 + al + 6;
    n(a8.than2, { x: 0, y: 38, w: 753, h: Math.max(256, an - 38) });
    let ao = parseFloat(a8.k2.style.top) || 0;
    ((a7[0].noi.style.height = ao + Math.max(294, an) + "px"),
      R && R.mo && a1 === 0 && a7[0].capNhat(!0));
  }
  function ae(ai) {
    let aj = a9[ai],
      ak = s.news;
    if (!aj || !ak) return;
    aj.textContent = "";
    let al = 0;
    for (let an of ak.lines(ai)) {
      let ao = n(m("div", "mtt-t mtt-mota"), { x: 0, y: al, w: 753 });
      ((ao.style.pointerEvents = "auto"),
        x(ao, an),
        aj.append(ao),
        (al += Math.max(25, ao.offsetHeight || 25) + 5),
        g(aj, "mtt-ke", 0, al - 0.5, 753, 1),
        (al += 5));
    }
    let am = b.findIndex((ap) => ap.key === ai);
    ((a7[am].noi.style.height = 45 + al + "px"),
      a7[am].capNhat(),
      a7[am].vs.setOffset(a7[am].vs.range));
  }
  function af(ai) {
    ((a1 = ai),
      a0.datChon(ai),
      a7.forEach((ak, al) => ak.el.classList.toggle("hidden", al !== ai)));
    let aj = b[ai].key;
    aj === "todo" ? ac() : (ae(aj), aj === "notice" && (L.ask(), I(v.Affiche)));
  }
  function ag() {
    (clearInterval(a4), (a4 = 0));
  }
  function ah() {
    R || aa();
    let ai = R.mo;
    (R.hien(),
      ai ||
        (a3++,
        I(v.BenefitInfo),
        F.emit("daily:benefit-open"),
        af(0),
        clearInterval(a4),
        (a4 = setInterval(() => {
          L.due() && R.mo && b[a1].key === "notice" && I(v.Affiche);
        }, 1000))));
  }
  (F.on("daily:open", (ai) => {
    ai && ai.panel === "benefit" && ah();
  }),
    F.on("daily:data", (ai) => {
      ai &&
        ai.what === "benefit" &&
        ai.store &&
        ((a5 = ai.store.benefit), R && R.mo && a1 === 0 && ac());
    }),
    F.on("daily:todo", (ai) => {
      ((a6 = ai && Array.isArray(ai.groups) ? ai.groups : []), R && a8 && ad());
    }),
    F.on("daily:news", (ai) => {
      ai && (ai.affiche && L.answered(), R && R.mo && b[a1].key === ai.kind && ae(ai.kind));
    }));
}
export { wt as dung };
