import { a as d, b as e } from "./chunk-6QIUWBRJ.js";
import { c as f, d as g, i as h, k, l as m, p as n, q as p } from "./chunk-WK56O7VB.js";
import { j as r, l as s, m as t } from "./chunk-PI46AC43.js";
import { E as v, F as w, g as B } from "./chunk-APETKZ5O.js";
import { i as C } from "./chunk-ENOQP7AN.js";
import { j as D, k as E, t as F } from "./chunk-CHBC6OTK.js";
var _t = 5100,
  T = (G, H) => {
    let I = document.createElement("div");
    return ((I.className = G), H !== void 0 && (I.textContent = H), I);
  };
function It(H) {
  let M = H.name || "Kẻ lạ mặt",
    a0 = "LIÊN TRẢM",
    a1,
    a2 = H.streak,
    a3;
  H.type === 2
    ? ((a0 = "CHẶN ĐỨNG LIÊN TRẢM!"),
      (a1 = "Đã chặn đứng chuỗi " + H.streak + " người của " + M + "."),
      (a3 = "l1"))
    : H.type === 3
      ? ((a0 = "CHUỖI LIÊN TRẢM BỊ CHẶN"),
        (a1 =
          M +
          " đã chặn đứng chuỗi " +
          H.streak +
          " người của hiệp sĩ" +
          (H.best > 0 ? " · kỷ lục " + H.best : "") +
          "."),
        (a3 = "bi"))
      : (H.streak < 2 && ((a0 = "HẠ GỤC!"), (a2 = 0)),
        (a1 =
          "Đã hạ " +
          M +
          " · tuần này " +
          H.weekKills +
          " người" +
          (H.best > H.streak ? " · kỷ lục " + H.best : "")),
        (a3 = H.streak < 10 ? "l1" : H.streak < 100 ? "l2" : H.streak < 1000 ? "l3" : "l4"));
  let a4 = a2 > 0 ? String(a2) : "",
    a5 = T("lt " + a3 + (a4.length >= 7 ? " lt-n7" : a4.length >= 5 ? " lt-n5" : "")),
    a6 = T("lt-rb");
  if ((a6.append(T("lt-sh")), a5.append(a6, T("lt-fl")), a4)) {
    let a8 = T("lt-no");
    for (let a9 of a4) {
      let aa = document.createElement("img");
      ((aa.alt = ""), (aa.draggable = !1), (aa.src = E(D.UI, "ui.combo.no." + a9)), a8.append(aa));
    }
    a5.append(a8);
  }
  let a7 = T("lt-tx");
  return (a7.append(T("lt-ti", a0), T("lt-ms", a1)), a5.append(a7), a5);
}
var o = 480,
  W = 392,
  Y = 25,
  a = 22,
  pt = 39,
  ht = 26,
  mt = 71,
  lt = 34,
  at = 8,
  ut = 4,
  $ = (o - a * 2 - at) / 2,
  gt = 224,
  ft = 125,
  X = 6,
  j = 12,
  yt = 36,
  it = 48,
  z = 356,
  A = 92,
  rt = 26;
function Ct(G) {
  return (
    ["tc-q0", "tc-q0", "tc-q2", "tc-q3", "tc-q4", "tc-q5", "tc-q6"][Math.max(0, Math.min(6, G))] ||
    "tc-q0"
  );
}
function Lt(G) {
  let H = [];
  return (
    G.repairs > 0 && H.push("tự sửa " + v(G.repairs) + " lần · " + v(G.repairCost) + " đồng"),
    G.repairPoor > 0 && H.push("thiếu đồng sửa " + v(G.repairPoor) + " lần"),
    H
  );
}
var xt = (G) => [...G].reduce((H, I) => H + (I === "." ? 5 : 10), 0);
function kt(G) {
  return { 2: "Lục", 3: "Lam", 4: "Tím", 5: "Cam", 6: "Đỏ" }[G] || "Trắng";
}
function Ht(H, M) {
  let a0 = f("div", "tc-report hidden");
  ((a0.style.width = o + "px"), (a0.style.height = W + "px"));
  let a1 = g(f("div", "tc-window-head"), 0, 0, o, Y);
  F(a1, "sceond_title", { mode: "slice" });
  let a2 = f("div", "t-title tc-window-title", "CHIẾN BÁO");
  ((a2.style.top = "4px"), a1.appendChild(a2));
  let a3 = g(f("div", "tc-window-body"), 0, Y - 1, o, W - Y + 1);
  F(a3, "second_canvas", { mode: "slice" });
  let a4 = g(f("div", "tc-report-content"), 0, 0, o, W),
    a5 = g(
      m({ skin: "closeButton" }, "Đóng", () => ac.close()),
      o - 19 - 3,
      3,
      19,
      18,
    );
  a5.classList.add("tc-close");
  let a6 = k("secondButton", "ĐÓNG", () => ac.close());
  (a6.classList.add("tc-fs-14", "t-bold"), a0.append(a3, a1, a4, a5, a6), H.appendChild(a0));
  function a7(ad, ae, af, ag, ah) {
    let ai = h("backGroud", a + (ad % 2) * ($ + at), mt + Math.floor(ad / 2) * (lt + ut), $, lt);
    ai.classList.toggle("is-danger", ah);
    let aj = (Array.isArray(ag) ? ag : ag ? [ag] : []).filter(Boolean),
      ak = aj.length > 1;
    ai.appendChild(e(ae, 12, d.PAPER_DIM, !1, { x: 34, y: ak ? -1 : aj.length ? 0 : 9 }));
    let al = v(af);
    if (Array.isArray(ag)) {
      let an = $ - 34 - xt(al) - 14;
      aj.forEach((ao, ap) => {
        let aq = e(ao, 10, d.GOLD, !1, { x: 34, y: ak ? 11 + ap * 10 : 16, w: an });
        (aq.classList.add("tc-clip"), ai.appendChild(aq));
      });
    } else aj.length && ai.appendChild(e(aj[0], 10, d.GOLD, !1, { x: 34, y: 16 }));
    let am = !af;
    (ai.appendChild(
      e(al, 18, ah ? d.DANGER : am ? "tc-c-zero" : d.GOLD_LIGHT, !0, {
        x: $ - 150,
        y: 6,
        w: 140,
        align: "right",
      }),
    ),
      a4.appendChild(ai));
  }
  let a8 = new Map(),
    a9 = !1;
  function aa(ad, ae) {
    let af = r();
    af &&
      (!a9 &&
        typeof af.onChange == "function" &&
        ((a9 = !0),
        af.onChange((ag) => {
          if (ag === "defs")
            for (let [ah, ai] of a8) {
              let aj = M.itemDef(ah);
              if (aj) {
                a8.delete(ah);
                for (let ak of ai) ((ak.src = p(aj.icon)), ak.classList.remove("hidden"));
              }
            }
        })),
      a8.set(ad, [...(a8.get(ad) || []), ae]),
      s([ad], af));
  }
  function ab(ad) {
    if ((a8.clear(), a4.replaceChildren(), !ad || !ad.hasReport)) {
      (a4.append(
        e("Chưa có Chiến Báo nào.", 18, d.GOLD_LIGHT, !0, { x: 0, y: 160, w: o, align: "center" }),
        e("Khởi hành Trợ Chiến rồi quay lại xem nhé.", 13, d.PAPER, !1, {
          x: 0,
          y: 186,
          w: o,
          align: "center",
        }),
      ),
        g(a6, (o - A) / 2, z, A, rt));
      return;
    }
    let ae = h("backGroud", a, pt, o - a * 2, ht),
      af = e(ad.modeName || B(ad.mode), 14, d.GOLD_LIGHT, !0, { x: 11, y: 4 }),
      ag = [];
    (ad.startText && ag.push("bắt đầu " + ad.startText),
      ad.durationSec > 0 && ag.push(w(ad.durationSec)));
    let ah = e(ag.length ? "·\x20" + ag.join(" · ") : "", 12, d.PAPER, !1, { x: 140, y: 6 });
    if ((ae.append(af, ah), ad.isNew)) {
      let am = e("VỪA XONG", 10, d.PAPER, !0, { x: o - a * 2 - 76, y: 5 });
      (am.classList.add("tc-stamp"), ae.appendChild(am));
    }
    a4.appendChild(ae);
    let ai = [];
    (ad.assists > 0 && ai.push("hỗ trợ " + v(ad.assists)),
      ad.bestStreak >= 2 && ai.push("liên trảm " + ad.bestStreak),
      [
        ["Kinh nghiệm", ad.exp, ""],
        ["Đồng nhặt được", ad.copper, ""],
        ["Quái đã hạ", ad.kills, ad.eliteKills > 0 ? "tinh anh " + v(ad.eliteKills) : ""],
        ["Boss · Sóc báu", ad.bossKills, ""],
        ["Hạ người chơi", ad.playerKills, ai.join(" · ")],
        ["Trọng thương", ad.deaths, Lt(ad)],
        ["Lượt hoàn thành", ad.runs, ""],
        [
          "Đồng bán đồ",
          ad.soldCopper,
          ad.soldItems > 0 ? "đã bán " + v(ad.soldItems) + " món" : "",
        ],
      ].forEach(([an, ao, ap], aq) => a7(aq, an, ao, ap, aq === 5 && ao > 0)));
    let aj = h("box", a, gt, o - a * 2, ft);
    aj.appendChild(e("Chiến lợi phẩm", 12, d.GOLD_LIGHT, !0, { x: 20, y: 4 }));
    let ak = ad.items || [];
    (aj.appendChild(
      e(
        ak.length > j ? "Hiện " + j + "/" + ak.length + " món" : ak.length + " món",
        11,
        d.PAPER_DIM,
        !1,
        { x: o - a * 2 - 120, y: 5, w: 100, align: "right" },
      ),
    ),
      ak.length === 0 &&
        aj.appendChild(
          e("Không nhặt được vật phẩm nào.", 12, d.PAPER_DIM, !1, {
            x: 0,
            y: 60,
            w: o - a * 2,
            align: "center",
          }),
        ));
    let al = Math.floor((o - a * 2 - 8) / X);
    (ak.slice(0, j).forEach((an, ao) => {
      let ap = g(f("div", "tc-loot"), 4 + (ao % X) * al, 24 + Math.floor(ao / X) * it, al, it),
        aq = g(f("div", "mr-slot tc-loot-slot"), Math.round((al - 39) / 2), 0),
        ar = M.itemDef(an.itemID),
        as = ar ? p(ar.icon) : "",
        au = f("img", "mr-slot-icon" + (as ? "" : " hidden"));
      ((au.alt = ""),
        as ? (au.src = as) : an.itemID > 0 && aa(an.itemID, au),
        aq.appendChild(au),
        an.count > 1 && aq.appendChild(f("div", "tc-loot-count tc-fs-10 t-bold", String(an.count))),
        t(aq, () => ({ id: an.itemID, count: an.count, quality: an.quality })));
      let av = e(an.name, 10, Ct(an.quality), an.quality >= 4, {
        x: 0,
        y: yt + 2,
        w: al,
        align: "center",
      });
      (av.classList.add("tc-nowrap"), ap.append(aq, av), aj.appendChild(ap));
    }),
      a4.appendChild(aj),
      a4.appendChild(
        e("Dừng vì: " + (ad.stopReason || ""), 12, d.PAPER_DIM, !1, {
          x: a + 11,
          y: z + 5,
          w: o - a * 2 - A - 20,
        }),
      ),
      g(a6, o - a - A, z, A, rt));
  }
  let ac = {
    root: a0,
    get visible() {
      return !a0.classList.contains("hidden");
    },
    show(ad) {
      (ab(ad), n(a0, !1), C(a0));
    },
    close() {
      n(a0, !0);
    },
  };
  return ac;
}
export { _t as a, It as b, Ct as c, Lt as d, kt as e, Ht as f };
