import { c as d } from "./chunk-6W54ZZM5.js";
import { A as e, G as f, r as g, s as h, z as i } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { a as k, b as l, d as m, e as n } from "./chunk-CLAWZM5R.js";
import "./chunk-6QIUWBRJ.js";
import { q as o } from "./chunk-WK56O7VB.js";
import "./chunk-6FNWBOG3.js";
import { j as p, l as r, m as s } from "./chunk-PI46AC43.js";
import "./chunk-77CHULEZ.js";
import { E as t, F as u, g as w } from "./chunk-APETKZ5O.js";
import "./chunk-NOBUJN2N.js";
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
var W = 4,
  U = 4500,
  Q = 6000,
  O = 12,
  X = 6;
function st(x) {
  (x.addStyle("css/lien-tram.css"),
    x.addStyle("css/m/tro-chien-phu.css"),
    x.bus.on("trochien:m-report", (B) => {
      B.out || (B.out = J(B.env));
    }),
    x.bus.on("trochien:m-hud", (B) => {
      B.out || (B.out = Y(B.env));
    }));
}
var y = g,
  a = (x, B, D) => {
    let I = y("div", B, D);
    return (x.append(I), I);
  };
function J(B) {
  let M = e({ tieuDe: "Chiến Báo", x: 210, y: 25, w: 860, h: 665, tieuDeW: 300, ten: "mcb" }),
    S = h(y("div", "mk-abs mcb-nd"), { x: 234, y: 90, w: 812, h: 560 });
  M.el.append(S);
  let Z = new Map(),
    a0 = !1;
  function a1(a6, a7) {
    let a8 = p();
    a8 &&
      (!a0 &&
        typeof a8.onChange == "function" &&
        ((a0 = !0),
        a8.onChange((a9) => {
          if (a9 === "defs")
            for (let [aa, ab] of Z) {
              let ac = B.itemDef(aa);
              ac && (Z.delete(aa), ab.forEach((ad) => ad.datDo({ ...ad.du, hinh: o(ac.icon) })));
            }
        })),
      Z.set(a6, [...(Z.get(a6) || []), a7]),
      r([a6], a8));
  }
  function a2(a6, a7) {
    f({ chu: "ĐÓNG", kieu: "nho", x: a6, y: a7, w: 140, h: 40, onBam: () => a5.close(), vao: S });
  }
  function a3(a6, a7, a8, a9, aa) {
    let ab = h(y("div", "mk-abs mcb-o" + (aa ? " is-nguy" : "")), {
      x: (a6 % 2) * 412,
      y: 60 + Math.floor(a6 / 2) * 56,
      w: 400,
      h: 50,
    });
    a(ab, "mcb-o-nhan", a7);
    let ac = (Array.isArray(a9) ? a9 : a9 ? [a9] : []).filter(Boolean);
    (ac.length && a(ab, "mcb-o-phu", ac[0]),
      a(ab, "mcb-o-so" + (a8 ? (aa ? " is-nguy" : "") : " is-khong"), t(a8)),
      ac.length > 1 && (ab.classList.add("mcb-o-2"), a(ab, "mcb-o-phu mcb-o-phu2", ac[1])),
      S.append(ab));
  }
  function a4(a6) {
    if ((Z.clear(), S.replaceChildren(), !a6 || !a6.hasReport)) {
      let ac = h(y("div", "mcb-trong", "Chưa có Chiến Báo nào."), { x: 0, y: 210, w: 812 }),
        ad = h(y("div", "mcb-trong-phu", "Khởi hành Trợ Chiến rồi quay lại xem nhé."), {
          x: 0,
          y: 260,
          w: 812,
        });
      (S.append(ac, ad), a2(336, 516));
      return;
    }
    let a7 = h(y("div", "mk-abs mcb-dau"), { x: 0, y: 0, w: 812, h: 50 });
    a(a7, "mcb-dau-ten", a6.modeName || w(a6.mode));
    let a8 = [];
    (a6.startText && a8.push("bắt đầu " + a6.startText),
      a6.durationSec > 0 && a8.push(u(a6.durationSec)),
      a(a7, "mcb-dau-phu", a8.length ? "·\x20" + a8.join(" · ") : ""),
      a6.isNew && a(a7, "mcb-dau-moi", "VỪA XONG"),
      S.append(a7));
    let a9 = [];
    (a6.assists > 0 && a9.push("hỗ trợ " + t(a6.assists)),
      a6.bestStreak >= 2 && a9.push("liên trảm " + a6.bestStreak),
      [
        ["Kinh nghiệm", a6.exp, ""],
        ["Đồng nhặt được", a6.copper, ""],
        ["Quái đã hạ", a6.kills, a6.eliteKills > 0 ? "tinh anh " + t(a6.eliteKills) : ""],
        ["Boss · Sóc báu", a6.bossKills, ""],
        ["Hạ người chơi", a6.playerKills, a9.join(" · ")],
        ["Trọng thương", a6.deaths, m(a6)],
        ["Lượt hoàn thành", a6.runs, ""],
        [
          "Đồng bán đồ",
          a6.soldCopper,
          a6.soldItems > 0 ? "đã bán " + t(a6.soldItems) + " món" : "",
        ],
      ].forEach(([ae, af, ag], ah) => a3(ah, ae, af, ag, ah === 5 && af > 0)));
    let aa = h(y("div", "mk-abs mcb-kho"), { x: 0, y: 290, w: 812, h: 214 }),
      ab = a6.items || [];
    (a(aa, "mcb-kho-ten", "Chiến lợi phẩm"),
      a(
        aa,
        "mcb-kho-dem",
        ab.length > O ? "Hiện " + O + "/" + ab.length + " món" : ab.length + " món",
      ),
      ab.length === 0 && a(aa, "mcb-kho-trong", "Không nhặt được vật phẩm nào."),
      ab.slice(0, O).forEach((ae, af) => {
        let ag = 16 + (af % X) * 130,
          ah = 44 + Math.floor(af / X) * 82,
          ai = B.itemDef(ae.itemID),
          aj = { hinh: ai ? o(ai.icon) : "", so: ae.count, pc: n(ae.quality), nhan: ae.name },
          ak = d({ x: ag + 35, y: ah, ...aj, vao: aa });
        ((ak.du = aj),
          !ai && ae.itemID > 0 && a1(ae.itemID, ak),
          s(ak.el, () => ({ id: ae.itemID, count: ae.count, quality: ae.quality })));
        let al = h(
          y("div", "mk-abs mcb-ten mcb-q" + Math.max(0, Math.min(6, ae.quality)), ae.name),
          { x: ag, y: ah + 62, w: 130, h: 20 },
        );
        aa.append(al);
      }),
      S.append(aa),
      S.append(
        h(y("div", "mk-abs mcb-ly-do", "Dừng vì: " + (a6.stopReason || "")), {
          x: 8,
          y: 516,
          w: 640,
          h: 40,
        }),
      ),
      a2(672, 516));
  }
  let a5 = {
    root: M.el,
    get visible() {
      return M.mo;
    },
    show(a6) {
      (a4(a6), M.hien());
    },
    close() {
      M.dong();
    },
  };
  return a5;
}
function Y(B) {
  let M = i({ ten: "mtn", full: !0, z: 30 });
  M.dataset.stack = "none";
  let S = y("div", "mtn-thanh hidden");
  a(S, "mtn-huy");
  let Z = a(S, "mtn-dong"),
    a0 = a(Z, "mtn-ten", "Trợ Chiến"),
    a1 = a(Z, "mtn-dem"),
    a2 = a(Z, "mtn-free hidden", "MIỄN PHÍ"),
    a3 = a(Z, "mtn-chu"),
    a4 = f({ chu: "Dừng", kieu: "nho", x: 0, y: 0, w: 120, h: 68, onBam: () => B.stop(), vao: S });
  (a4.classList.add("mtn-dung"),
    (a4.style.position = ""),
    a4.addEventListener("click", (ae) => ae.stopPropagation()),
    S.addEventListener("click", () => B.open()),
    M.append(S));
  let a5 = y("div", "mtn-lop");
  M.append(a5);
  let a6 = [],
    a7 = 0,
    a8 = 0;
  function a9() {
    let ae = performance.now(),
      af = Math.min(100, ae - a8);
    a8 = ae;
    for (let ag = a6.length - 1; ag >= 0; ag--) {
      let ah = a6[ag];
      (ah.hover || (ah.life -= af), ah.life <= 0 && (ah.node.remove(), a6.splice(ag, 1)));
    }
    a6.length === 0 && (clearInterval(a7), (a7 = 0));
  }
  let aa = null;
  function ab() {
    let ae = document.querySelector(".mkh-sub");
    ae &&
      !aa &&
      typeof ResizeObserver == "function" &&
      ((aa = new ResizeObserver(ab)),
      [ae, ae.querySelector(".mkh-sub-hang"), M].forEach((ah) => ah && aa.observe(ah)));
    let af = 96,
      ag = M.getBoundingClientRect();
    if (ae && ag.height > 0 && M.offsetHeight > 0) {
      let ah = Math.max(
        ...[ae, ae.querySelector(".mkh-sub-hang")]
          .filter(Boolean)
          .map((ai) => ai.getBoundingClientRect().bottom),
      );
      af = Math.max(af, Math.ceil((ah - ag.top) / (ag.height / M.offsetHeight)) + 6);
    }
    ((S.style.top = af + "px"), (a5.style.top = af + 90 + "px"));
  }
  function ac(ae, af, ag = "") {
    let ah = { node: ae, life: af, hover: !1, key: ag };
    (ae.addEventListener("pointerenter", () => {
      ah.hover = !0;
    }),
      ae.addEventListener("pointerleave", () => {
        ah.hover = !1;
      }),
      ae.addEventListener("click", () => {
        ((ah.life = 0), a9());
      }));
    let ai = ag ? a6.findIndex((aj) => aj.key === ag) : -1;
    for (
      ai >= 0 ? (a6[ai].node.replaceWith(ae), (a6[ai] = ah)) : (a5.prepend(ae), a6.unshift(ah));
      a6.length > W;
    )
      a6.pop().node.remove();
    (ab(), a7 || ((a8 = performance.now()), (a7 = setInterval(a9, 100))));
  }
  function ad(ae, af, ag, ah, ai, aj) {
    let ak = y("div", "mtn-tb " + ae);
    if (aj) {
      let am = d({ ...aj });
      (am.el.classList.add("mtn-tb-o"), (am.el.style.position = ""), ak.append(am.el));
    }
    let al = a(ak, "mtn-tb-cot");
    return (
      af && a(al, "mtn-tb-ten mtn-t-" + ag, af),
      a(al, "mtn-tb-chu", ah),
      ai && a(al, "mtn-tb-phu", ai),
      ak
    );
  }
  return {
    update(ae, af) {
      if ((S.classList.toggle("hidden", !ae.isRunning), !ae.isRunning)) return;
      (ab(), (a0.textContent = w(ae.mode)), (a3.textContent = ae.statusText));
      let ag = Math.max(ae.runsPlanned, ae.runsDone);
      ((a1.textContent = ag > 0 ? ae.runsDone + "/" + ag : ""), a2.classList.toggle("hidden", !af));
    },
    treasure(ae) {
      let af = B.itemDef(ae.itemID),
        ag = [ae.source ? "từ " + ae.source : "", ae.mapName ? "tại " + ae.mapName : ""]
          .filter(Boolean)
          .join("\x20"),
        ah = ad(
          "is-quy",
          "BẢO VẬT HIỆN THẾ!",
          "vang",
          ae.name + "\x20x" + Math.max(1, ae.count),
          ag ? ag.charAt(0).toUpperCase() + ag.slice(1) : "",
          { hinh: af ? o(af.icon) : "", pc: n(ae.quality), nhan: ae.name },
        );
      (ah
        .querySelector(".mtn-tb-chu")
        .classList.add("mcb-q" + Math.max(0, Math.min(6, ae.quality))),
        ac(ah, Q));
    },
    alert(ae) {
      let af = ae.name || "Kẻ lạ mặt",
        ag = "BỊ TẤN CÔNG!",
        ah = "do",
        ai = af + " đang tấn công hiệp sĩ" + (ae.mapName ? " tại " + ae.mapName : "");
      (ae.type === 2
        ? ((ag = "TRỌNG THƯƠNG"),
          (ah = "cam"),
          (ai =
            af +
            " đã hạ hiệp sĩ" +
            (ae.count > 0 ? " (lần thứ " + ae.count + ")" : "") +
            ". Đã ghi vào Sổ Ân Oán."))
        : ae.type === 3 &&
          ((ag = "BÁO THÙ THÀNH CÔNG!"),
          (ah = "vang"),
          (ai = "Đã hạ " + af + (ae.count > 0 ? " (lần báo thù thứ " + ae.count + ")" : ""))),
        ac(ad("is-an-oan-" + ae.type, ag, ah, ai), U));
    },
    streak(ae) {
      let af = l(ae);
      (af.classList.add("is-chuoi-" + ae.type), ac(af, k, ae.type === 1 ? "chuoi" : ""));
    },
    text(ae, af) {
      ac(ad("is-chu", ae, "vang", af), U);
    },
  };
}
export { st as dung };
