import "./chunk-6W54ZZM5.js";
import { A as d, B as e, C as f, D as h, G as i, r as k, s as l } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { e as n, f as o, g as p, h as q, k as r, n as s, o as t } from "./chunk-ETJ6J24R.js";
import "./chunk-WK56O7VB.js";
import { a as u } from "./chunk-7VKXULTS.js";
import "./chunk-6FNWBOG3.js";
import "./chunk-2RNPHYRH.js";
import "./chunk-KBIIUWAQ.js";
import "./chunk-VJNV44KA.js";
import "./chunk-ASOPM3FN.js";
import "./chunk-QMGGJAR7.js";
import "./chunk-NR7G7JTR.js";
import "./chunk-TALRHGFH.js";
import { j as v } from "./chunk-PI46AC43.js";
import "./chunk-77CHULEZ.js";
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
var j = 1.5,
  F = 1.3,
  ot = 54,
  Z = 1.7,
  et = "\x0a";
function dt(w) {
  let y = {};
  w.bus.emit("attr:m-noi", y);
  let z = {};
  if ((w.bus.emit("thienphu:m-noi", z), !y.panel || !z.page)) return;
  w.addStyle("css/m/thien-phu.css");
  let A = tt(z.page, z.charWin, z.tab, y.panel, "mtp-win", !0);
  (nt(z.kham, z.ext, A, !0, z.page), st(z.hop, z.ext));
}
function mt(y, z) {
  let A = z.view("thienphu"),
    B = z.win.tabs.items.get("thienphu");
  if (!A || !B) return !1;
  y.addStyle("css/m/thien-phu.css");
  let C = tt(A.m.page, z.win.root, B.button, z.panel, "mtp-win mtp-xem", !1),
    D = {};
  return (
    nt(A.m.kham, D, C, !1, A.m.page),
    Object.assign(A.m.ext, {
      open: () => D.openKham(),
      close: () => D.closeKham(),
      shown: () => D.shownKham(),
    }),
    (A.m.page.hooks.openKham = () => D.openKham()),
    !0
  );
}
function tt(z, A, B, G, N, U) {
  let V = d({
    tieuDe: u["人物属性"],
    x: 84,
    y: 51,
    w: 1108,
    h: 625,
    tieuDeW: 385,
    ten: N,
    onDong: () => G.close(),
  });
  (h({ x: 94, y: 132, w: 1088, h: 534, vao: V.el }),
    h({ x: 940, y: 148, w: 236, h: 502, vao: V.el }));
  let a0 = l(k("div", "mtp-abs"), { x: 0, y: 0, w: 0, h: 0 });
  V.el.append(a0);
  let a1 = () => {
      a0.textContent = "";
      let ad = [...A.querySelectorAll(".cp-menu > .cp-menu-btn")].filter(
          (ai) => !ai.classList.contains("hidden"),
        ),
        ae = [...G.root.querySelectorAll(".wp-tabs > button")].filter(
          (ai) => !ai.classList.contains("hidden"),
        ),
        af = (ai) => (ai.textContent || "").trim(),
        ag = f({
          ds: ad.map(af),
          x: 104,
          y: 142,
          kieu: "trai",
          vao: a0,
          chon: Math.max(0, ad.indexOf(B)),
          onChon: (ai) => {
            (ag.datChon(Math.max(0, ad.indexOf(B))), ad[ai] !== B && ad[ai].click());
          },
        }),
        ah = f({
          ds: ae.length ? ae.map(af) : [u["角色"]],
          x: ae.length > 2 ? 369 : 459.5,
          y: 84,
          kieu: "ngang",
          vao: a0,
          onChon: (ai) => {
            (ah.datChon(0), ae[ai] && ae[ai].click());
          },
        });
    },
    a2 = l(k("div", "mtp-khung"), { x: 330, y: 138, w: 404 * j, h: 292 * j });
  (a2.append(z.root), V.el.append(a2));
  let a3 = l(k("div", "mtp-cot"), { x: 950, y: 156, w: 216, h: 486 });
  V.el.append(a3);
  let a4 = k("div", "mtp-dong");
  a3.append(a4);
  let a5 = 138 + 292 * j + 10,
    a6 = null,
    a7 = null,
    a8 = null;
  (U &&
    ((a6 = i({
      chu: s.moi,
      kieu: "nho",
      x: 330,
      y: a5,
      w: 230,
      h: 56,
      onBam: () => z.btnMoi.click(),
      vao: V.el,
      ct: "thienphu.lammoi",
    })),
    (a7 = i({
      chu: s.doan,
      kieu: "nho-vang",
      x: 580,
      y: a5,
      w: 150,
      h: 56,
      onBam: () => z.btnDoan.click(),
      vao: V.el,
      ct: "thienphu.doanmenh",
    })),
    (a8 = i({
      chu: s.nhan,
      kieu: "nho-vang",
      x: 580,
      y: a5,
      w: 150,
      h: 56,
      onBam: () => z.btnNhan.click(),
      vao: V.el,
      ct: "thienphu.nhan",
    }))),
    i({
      chu: s.kham,
      kieu: "nho",
      x: U ? 750 : 330,
      y: a5,
      w: U ? 170 : 230,
      h: 56,
      onBam: () => z.btnKham.click(),
      vao: V.el,
    }));
  let a9 = () => {
      let ad = z.info,
        ae = [];
      (U && ad && ae.push("Đoán mệnh miễn phí: " + ad.doanFree, "Làm mới miễn phí: " + ad.moiFree),
        ad && ad.strong > 0 && ae.push("Thiên phú mạnh nhất: " + ad.strong));
      for (let af of z.col) af.textContent && ae.push(...af.textContent.split("\x0a"));
      if (
        ((a4.textContent = ""),
        ae.forEach((ag, ah) => {
          let ai = k("div", "mtp-l" + (ah < (U ? 2 : 0) ? " mtp-l-xanh" : ""), ag);
          a4.append(ai);
        }),
        U)
      ) {
        let ag = !!ad && (ad.flags & o) !== 0 && ad.cho > 0 && !z.spinning,
          ah = !!ad && (ad.flags & n) !== 0;
        (a6.datChu(t(ad)),
          a6.datTat(z.spinning || !ah),
          a7.datTat(z.spinning || !ah),
          a8.datTat(z.spinning),
          a7.classList.toggle("hidden", ag),
          a8.classList.toggle("hidden", !ag));
      }
    },
    aa = z.render.bind(z);
  ((z.render = () => {
    (aa(), a9());
  }),
    a9());
  let ab = new Set(),
    ac = () => {
      let ad =
        !A.classList.contains("hidden") &&
        z.visible &&
        !A.classList.contains("kf-on") &&
        !A.classList.contains("wp-on");
      if (
        (A.classList.toggle("mtp-an", ad),
        ad && !V.mo ? (a1(), V.hien(), z.render()) : !ad && V.mo && V.an(),
        ad)
      ) {
        let ae = parseInt(V.el.style.zIndex, 10);
        for (let af of document.querySelectorAll(".mk-frame:not(.hidden):not(.mk-full)"))
          af !== V.el &&
            !af.classList.contains("mtp-kwin") &&
            !af.classList.contains("mtp-hwin") &&
            parseInt(af.style.zIndex, 10) < ae &&
            (af.classList.add("mtp-an"), ab.add(af));
      } else (ab.forEach((ag) => ag.classList.remove("mtp-an")), ab.clear());
    };
  return (
    new MutationObserver(ac).observe(A, { attributes: !0, attributeFilter: ["class"] }),
    new MutationObserver(ac).observe(z.root, { attributes: !0, attributeFilter: ["class"] }),
    ac(),
    V
  );
}
function nt(z, A, B, G, N) {
  let U = d({
    tieuDe: r.title,
    x: 84,
    y: 51,
    w: 1108,
    h: 625,
    tieuDeW: 385,
    ten: "mtp-win mtp-kwin",
    onDong: () => {},
  });
  (h({ x: 94, y: 132, w: 1088, h: 534, vao: U.el }), z.datDienThoai(F, ot));
  let V = l(k("div", "mtp-kk"), { x: 104, y: 140, w: 626 * F, h: 337 * F });
  (V.append(z.art), U.el.append(V));
  let a0 = 140 + 337 * F + 10,
    a1 = i({
      chu: "<",
      kieu: "nho",
      x: 104,
      y: a0,
      w: 72,
      h: 60,
      onBam: () => z.lat(-1),
      vao: U.el,
    }),
    a2 = k("div", "mtp-trang", "1/2");
  (l(a2, { x: 184, y: a0, w: 80, h: 60 }), U.el.append(a2));
  let a3 = i({
    chu: ">",
    kieu: "nho",
    x: 272,
    y: a0,
    w: 72,
    h: 60,
    onBam: () => z.lat(1),
    vao: U.el,
  });
  if (G) {
    let af = k("div", "mtp-ghi", "Đá đã khảm không tháo được, chỉ có thể Quên.");
    (l(af, { x: 360, y: a0 + 2, w: 540, h: 58 }), U.el.append(af));
  }
  let a4 = 936,
    a5 = 146;
  G &&
    (i({
      chu: r.quen,
      kieu: "nho",
      x: a4,
      y: a5,
      w: 242,
      h: 62,
      onBam: () => z.doForget(),
      vao: U.el,
      ct: "thienphu.quen",
    }),
    i({
      chu: r.hoan,
      kieu: "nho",
      x: a4,
      y: a5 + 70,
      w: 242,
      h: 62,
      onBam: () => z.doWake(),
      vao: U.el,
      ct: "thienphu.hoantinh",
    }),
    i({
      chu: r.hop,
      kieu: "nho",
      x: a4,
      y: a5 + 140,
      w: 242,
      h: 62,
      onBam: () => z.hooks.openHop && z.hooks.openHop(),
      vao: U.el,
      ct: "thienphu.ghep",
    }),
    (a5 += 214));
  let a6 = k("div", "mtp-tong-t", "Tổng chỉ số");
  (l(a6, { x: a4, y: a5, w: 242, h: 34 }), U.el.append(a6), (a5 += 36));
  let a7 = e({ x: a4, y: a5, w: 242, h: 660 - a5, thanhX: 217, vao: U.el }),
    a8 = k("div", "mtp-tong");
  a7.noi.append(a8);
  let a9 = null,
    aa = null;
  G &&
    ((a9 = l(k("div", "mtp-ct hidden"), { x: a4, y: a5 - 36, w: 242, h: 590 - (a5 - 36) })),
    U.el.append(a9),
    (aa = i({
      chu: "Dời",
      kieu: "nho",
      x: a4,
      y: 598,
      w: 242,
      h: 62,
      onBam: () => z.batDoi(),
      vao: U.el,
      ct: "thienphu.khamnam",
    })),
    aa.classList.add("hidden"));
  let ab = 0,
    ac = () => {
      if (!G) return;
      let ag = z.sel >= 0 ? z.at(z.sel) : null,
        ah = !!ag && ag.id > 0;
      if (
        (a9.classList.toggle("hidden", !ah),
        aa.classList.toggle("hidden", !ah),
        a6.classList.toggle("hidden", ah),
        a7.el.classList.toggle("hidden", ah),
        !ah)
      )
        return;
      aa.datChu(z.doi ? "Huỷ dời" : "Dời");
      let ai = z.hooks.itemDef ? z.hooks.itemDef(ag.id) : null,
        aj = v(),
        ak =
          ai && aj
            ? aj.describe(
                {
                  slot: 0,
                  id: ag.id,
                  count: 1,
                  quality: 1,
                  bind: !1,
                  dur: 0,
                  innate: 0,
                  stars: [],
                  opts: [],
                },
                "bag",
              )
            : null,
        al =
          ak && ak.desc
            ? ak.desc
                .map((ap) => ap.text)
                .join("")
                .split(et)
                .map((ap) => ap.trim())
                .filter(Boolean)
            : [],
        am =
          ak && ak.desc
            ? ak.desc
                .filter((ap) => ap.color === "#ff0000")
                .map((ap) => ap.text.trim())
                .join("\x20")
            : "";
      a9.textContent = "";
      let an = (ap, aq, ar) => {
        let as = k("div", ap, aq);
        return (ar && (as.style.color = ar), a9.append(as), as);
      };
      (an("mtp-ct-ten", ai ? ai.name : "...", ak ? ak.nameColor : ""),
        an(
          "mtp-ct-m",
          ["Hệ " + (q[ag.he] ? q[ag.he].ten : ""), ag.state === p ? "Chìm lắng" : ""]
            .filter(Boolean)
            .join(" · "),
        ),
        al.length && an("mtp-ct-s", al[al.length - 1]));
      let ao = al.find((ap) => /^Cấp sử dụng/.test(ap));
      if ((ao && an("mtp-ct-s", ao.replace(/\s+/g, "\x20")), am)) {
        let ap = an("mtp-ct-s", "Kích hoạt giới hạn "),
          aq = k("span", "", am);
        ((aq.style.color = "#ff0000"), ap.append(aq));
      }
      (z.doi && an("mtp-ct-goi", r.doiGoiY),
        ak && ak.descPending && ab < 8
          ? (ab++, setTimeout(ac, 400))
          : (ak && ak.descPending) || (ab = 0));
    },
    ad = () => {
      let ag = N.info,
        ah = [];
      ag && ag.strong > 0 && ah.push("Thiên phú mạnh nhất: " + ag.strong);
      for (let ai of N.col) ai.textContent && ah.push(...ai.textContent.split("\x0a"));
      ((a8.textContent = ""),
        ah.forEach((aj) => a8.append(k("div", "mtp-l", aj))),
        a7.datCao(Math.max(660 - a5, a8.offsetHeight)));
    };
  z.root.addEventListener("tp-render", ac);
  let ae = N.render.bind(N);
  return (
    (N.render = () => {
      (ae(), ad());
    }),
    z.root.addEventListener("tp-render", () => {
      ((a2.textContent = z.page + 1 + "/2"), a1.datTat(z.page === 0), a3.datTat(z.page === 1));
    }),
    U.el.addEventListener("click", (ag) => {
      if (G && z.sel >= 0 && !ag.target.closest(".tp-kcell, .mk-nut, button, .mtp-ct")) {
        let ah = z.doi;
        ((z.sel = -1), z.render(), ah && z.notice(r.doiHuy));
      }
    }),
    (A.openKham = () => {
      (B.el.classList.add("mtp-an"), U.hien(), z.render(), ad());
    }),
    (A.closeKham = () => {
      (U.mo && U.an(), B.el.classList.remove("mtp-an"));
    }),
    (A.shownKham = () => U.mo),
    U
  );
}
function st(w, y) {
  let z = d({
      tieuDe: r.hopTitle,
      x: 330,
      y: 70,
      w: 620,
      h: 610,
      tieuDeW: 380,
      ten: "mtp-win mtp-hwin",
      onDong: () => {},
    }),
    A = l(k("div", "mtp-hop"), { x: 360, y: 150, w: 216 * Z, h: 190 * Z });
  (A.append(w.root),
    z.el.append(A),
    i({
      chu: r.hop,
      kieu: "vang",
      x: 405,
      y: 592,
      w: 200,
      h: 62,
      onBam: () => w.doFuse(),
      vao: z.el,
      ct: "thienphu.ghep",
    }),
    (y.openHop = () => {
      (z.hien(), w.render());
    }),
    (y.closeHop = () => {
      z.mo && z.an();
    }),
    (y.shownHop = () => z.mo));
}
export { dt as dung, mt as dungXem };
