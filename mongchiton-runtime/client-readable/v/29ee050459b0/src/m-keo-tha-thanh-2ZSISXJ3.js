import "./chunk-6W54ZZM5.js";
import { A as c, D as d, G as e, r as f, s as g, v as h } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { o as i } from "./chunk-KSZHFDRR.js";
import "./chunk-6KYLOUH7.js";
import "./chunk-6XJ2E2W6.js";
import "./chunk-HROAJWRT.js";
import "./chunk-UHNAHVYH.js";
import "./chunk-KWP3NJEU.js";
import { e as k } from "./chunk-PI46AC43.js";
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
import "./chunk-WOT6VMZA.js";
var W = "vlcm.m.thanh.",
  j = "them-",
  rt = {
    xianshi: "Phúc Lợi",
    discord: "Discord",
    rank: "Đua Top",
    zhizhan: "Cổ Lôi",
    qianzhuang: "Tiền Trang",
  },
  nt = [
    ["hao-huu", "Bạn bè", ".mkh-i-g-hao-huu"],
    ["bang-hoi", "Bang hội", ".mkh-i-g-bang-hoi"],
    ["to-doi", "Tổ đội", ".mkh-i-g-to-doi"],
    ["nhiem-vu", "Nhiệm vụ", ".mkh-i-g-nhiem-vu"],
    ["hoat-dong", "Hoạt động", ".mkh-i-g-hoat-dong"],
    ["ruong-dong", "Rương động", ".mkh-i-g-ruong-dong"],
    ["bxh", "Xếp hạng", ".mkh-i-g-bxh"],
    ["chien-luc", "Chiến lực", ".mkh-i-g-chien-luc"],
    ["cai-dat", "Thiết lập", ".mkh-i-g-cai-dat"],
    ["vo-cong", "Võ Công", ".mkh-i-vo-cong"],
    ["thu-cuoi", "Thú Cưỡi", ".mkh-i-thu-cuoi"],
    ["nhan-vat", "Nhân Vật", ".mkh-i-nhan-vat"],
    ["tui-do", "Túi Đồ", ".mkh-i-tui-do"],
  ];
function ft(l) {
  l.addStyle("css/m/keo-tha-thanh.css");
  let m = setInterval(() => {
    let n = document.querySelector(".mkh-sub");
    n && (clearInterval(m), ut(l, n));
  }, 500);
}
function ht(l, m, n) {
  let o = {};
  for (let [q, r] of Object.entries(l)) r !== n && q !== m && (o[q] = r);
  return (n !== m && (o[m] = n), o);
}
function ut(l, m) {
  let n = (() => {
      try {
        return window.localStorage;
      } catch {
        return null;
      }
    })(),
    o = () => (l.game && l.game.self ? l.game.self.id | 0 : 0),
    r = -1,
    s = {},
    u = () => {
      let al = o();
      if (al !== r) {
        ((r = al), (s = {}));
        try {
          let am = al && n ? JSON.parse(n.getItem(W + al) || "null") : null;
          if (am && typeof am == "object" && !Array.isArray(am)) {
            for (let [an, ao] of Object.entries(am)) typeof ao == "string" && (s[an] = ao);
          }
        } catch {}
      }
    },
    v = () => {
      let al = o();
      try {
        al &&
          n &&
          (Object.keys(s).length ? n.setItem(W + al, JSON.stringify(s)) : n.removeItem(W + al));
      } catch {}
    },
    D = () => {
      let al = i().map((an) => ({
          key: an.key,
          ten: rt[an.key] || an.el.dataset.mttNhan || an.label,
          el: an.el,
          sk: !0,
        })),
        am = m.querySelector(".mkh-sub-ch");
      am && al.push({ key: "cua-hang", ten: "Cửa Hàng", el: am, sk: !1 });
      for (let [an, ao, ap] of nt) {
        let aq = document.querySelector(".mkh " + ap);
        aq && al.push({ key: an, ten: ao, el: aq, sk: !1 });
      }
      return al;
    },
    J = (al) => !al.sk || !al.el.classList.contains("hidden"),
    L = (al) => {
      if (!al || !m.contains(al)) return null;
      let am = al.closest(".hud-event, .mkh-sub-ch");
      if (!am) return null;
      if (am.classList.contains("mtt-them"))
        return am.classList.contains("hidden") ? null : am.dataset.o;
      let an = D().find((ao) => ao.el === am);
      return an ? an.key : null;
    },
    P = new Map(),
    S = (al) => {
      if (!P.has(al.key) && !al.el.classList.contains("mtt-thay")) {
        let am = getComputedStyle(al.el),
          an = parseFloat(am.width) || 60,
          ao = parseFloat(am.height) || 60,
          ap = am.backgroundSize
            .split("\x20")
            .map((ar, as) =>
              ar.endsWith("%")
                ? (parseFloat(ar) / 100) * (as ? ao : an)
                : parseFloat(ar) || (as ? ao : an),
            ),
          aq = am.backgroundPosition
            .split("\x20")
            .map((ar) => (ar.endsWith("%") ? 0 : parseFloat(ar) || 0));
        am.backgroundImage &&
          am.backgroundImage !== "none" &&
          P.set(al.key, {
            img: am.backgroundImage,
            w: an,
            h: ao,
            sw: ap[0],
            sh: ap[1] === void 0 ? ap[0] : ap[1],
            px: aq[0],
          });
      }
      return P.get(al.key) || null;
    },
    a0 = (al, am, an) => {
      let ao = an / am.h;
      (al.style.setProperty("--mtt-img", am.img),
        al.style.setProperty("--mtt-w", am.w * ao + "px"),
        al.style.setProperty("--mtt-h", an + "px"),
        al.style.setProperty("--mtt-size", am.sw * ao + "px " + am.sh * ao + "px"),
        al.style.setProperty("--mtt-pos", am.px * ao + "px 0"));
    },
    a1 = !1,
    a2 = null,
    a3 = !1,
    a4 = () => {
      u();
      let al = D(),
        am = new Map(al.map((an) => [an.key, an]));
      for (let an of al) S(an);
      for (let ao of al) {
        if (!ao.el || !m.contains(ao.el)) continue;
        let ap = am.get(s[ao.key]),
          aq = ap && J(ap) ? S(ap) : null;
        aq
          ? (a0(ao.el, aq, 60),
            (ao.el.dataset.thay = ap.key),
            ao.el.setAttribute("aria-label", ap.ten),
            ao.el.classList.contains("mtt-thay") || ao.el.classList.add("mtt-thay"))
          : ao.el.classList.contains("mtt-thay") &&
            (ao.el.classList.remove("mtt-thay"),
            delete ao.el.dataset.thay,
            ao.el.setAttribute("aria-label", ao.el.dataset.mttNhan || ao.ten));
      }
      (a9(al, am), a2 && !a3 && a2.ve());
    },
    a5 = () => m.querySelector(".hud-events"),
    a6 = [],
    a7 = (al) => {
      for (; a6.length < al;) {
        let am = f("button", "hud-event mtt-them hidden");
        ((am.type = "button"),
          (am.dataset.o = j + (a6.length + 1)),
          (am.style.order = String(-1 - a6.length)),
          a6.push(am));
      }
      return a6[al - 1];
    },
    a8 = 0;
  function a9(al, am) {
    let an = a5(),
      ao = m.querySelector(".mkh-sub-hang"),
      ap = m.offsetParent;
    if (!an || !ao || !ap) return;
    for (let ar = nt.length; ar > a8; ar--)
      if (s[j + ar] && am.get(s[j + ar])) {
        a8 = ar;
        break;
      }
    let aq = new Set();
    for (let as of al)
      m.contains(as.el) &&
        !(as.sk && as.el.classList.contains("hidden")) &&
        aq.add(as.el.dataset.thay || as.key);
    for (let au = 1; au <= Math.max(a8, a6.length); au++) {
      let av = a7(au),
        aw = av.dataset.o,
        ax = au <= a8 ? am.get(s[aw]) : null;
      (ax && (!J(ax) || aq.has(ax.key)) && (ax = null),
        au <= a8 &&
          !ax &&
          !s[aw] &&
          (ax =
            al.find((aA) => !aA.sk && aA.key !== "cua-hang" && !aq.has(aA.key) && S(aA)) || null));
      let ay = ax ? S(ax) : null;
      ay &&
        (aq.add(ax.key),
        a0(av, ay, 60),
        (av.dataset.thay = ax.key),
        av.setAttribute("aria-label", ax.ten));
      let az = !ay;
      (av.classList.contains("hidden") !== az && av.classList.toggle("hidden", az),
        av.classList.contains("mtt-thay") || av.classList.add("mtt-thay"),
        av.parentNode !== an && an.append(av));
    }
  }
  let aa = () => {
      let al = [];
      for (let am of D())
        m.contains(am.el) &&
          !am.el.classList.contains("hidden") &&
          al.push({
            el: am.el,
            o: am.key,
            f:
              am.el.classList.contains("mtt-thay") && am.el.dataset.thay
                ? am.el.dataset.thay
                : am.key,
          });
      for (let an of a6)
        !an.classList.contains("hidden") &&
          an.dataset.thay &&
          al.push({ el: an, o: an.dataset.o, f: an.dataset.thay });
      return al;
    },
    ab = () => {
      for (let al of a6)
        !al.classList.contains("hidden") &&
          al.dataset.thay &&
          !s[al.dataset.o] &&
          (s[al.dataset.o] = al.dataset.thay);
    };
  for (let al of D()) al.el.dataset.mttNhan = al.el.getAttribute("aria-label") || al.ten;
  m.addEventListener(
    "click",
    (am) => {
      if (a1 || ac) return;
      let an = am.target.closest && am.target.closest(".mtt-thay");
      if (!an || !m.contains(an)) return;
      (am.stopPropagation(), am.preventDefault());
      let ao = D().find((ap) => ap.key === an.dataset.thay);
      if (ao) {
        a1 = !0;
        try {
          ao.el.click();
        } finally {
          a1 = !1;
        }
      }
    },
    !0,
  );
  let ac = !1;
  (m.addEventListener("contextmenu", (am) => {
    (am.preventDefault(), (ac = !0), ag());
  }),
    m.addEventListener(
      "pointerdown",
      () => {
        ac = !1;
      },
      !0,
    ),
    m.addEventListener(
      "click",
      (am) => {
        ac && ((ac = !1), am.stopPropagation(), am.preventDefault());
      },
      !0,
    ));
  let ad = f("button", "mkh-nut mtt-but");
  ((ad.type = "button"),
    ad.setAttribute("aria-label", "Sắp xếp thanh"),
    h(ad),
    ad.addEventListener("click", () => {
      (ad.blur(), ag());
    }),
    m.append(ad),
    l.bus.on("thanh:sap-xep", () => ag()));
  let ae = 0;
  (new MutationObserver(() => {
    ae ||
      (ae = requestAnimationFrame(() => {
        ae = 0;
        for (let am of D())
          am.el.dataset.mttNhan ||
            (am.el.dataset.mttNhan = am.el.getAttribute("aria-label") || am.ten);
        a4();
      }));
  }).observe(m, { subtree: !0, childList: !0, attributes: !0, attributeFilter: ["class"] }),
    l.bus.on("game:features", () => a4()),
    addEventListener("resize", () => setTimeout(a4, 300)));
  let af = m.querySelector(".mkh-sub-hang");
  (af && af.addEventListener("transitionend", () => a4()), a4());
  function ag() {
    if (m.classList.contains("is-thu")) {
      let am = document.querySelector(".mkh-sub-mui");
      am && am.click();
    }
    (a2 || (a2 = ah()), u(), a2.ve(), a2.w.hien());
  }
  function ah() {
    let am = c({
      tieuDe: "Sắp xếp thanh",
      x: 280,
      y: 100,
      w: 720,
      h: 590,
      tieuDeW: 300,
      ten: "mtt",
    });
    (am.el.append(
      g(
        f(
          "div",
          "mtt-goi-y",
          "Kéo một biểu tượng thả lên một ô của thanh phía trên để thay / đổi chỗ ô đó",
        ),
        { x: 300, y: 146, w: 680 },
      ),
    ),
      d({ x: 300, y: 180, w: 680, h: 420, vao: am.el }));
    let an = g(f("div", "mtt-luoi"), { x: 300, y: 180, w: 680, h: 420 });
    (am.el.append(an),
      e({
        chu: "Khôi phục mặc định",
        kieu: "to",
        x: 540,
        y: 612,
        w: 200,
        h: 65,
        vao: am.el,
        onBam: () => {
          ((s = {}), v(), a4());
        },
      }));
    let ao = [
      ["thay", "Đang thấy trên thanh", " (ô mờ)"],
      ["chua", "Chưa có trên thanh", " — kéo lên một ô để thay"],
    ];
    return {
      w: am,
      ve: () => {
        let ap = an.scrollTop;
        an.textContent = "";
        let aq = new Set(aa().map((as) => as.f)),
          ar = { thay: [], chua: [] };
        for (let as of D()) {
          let au = S(as);
          if (!au || !J(as)) continue;
          let av = aq.has(as.key) ? "thay" : "chua",
            aw = f("div", "mtt-o " + k + (av === "thay" ? " is-tren" : ""));
          aw.dataset.key = as.key;
          let ax = f("div", "mtt-o-hinh");
          (a0(ax, au, 56),
            aw.append(ax, f("div", "mtt-o-ten", as.ten)),
            av === "chua" && ak(aw, au, as, ax),
            ar[av].push(aw));
        }
        for (let [ay, az, aA] of ao)
          if (ar[ay].length) {
            let aB = f("div", "mtt-dau-nhom");
            (aB.append(f("b", null, az), aA), an.append(aB, ...ar[ay]));
          }
        an.scrollTop = ap;
      },
    };
  }
  let ai = () => aa().map((am) => am.el),
    aj = (am) => {
      let an = am ? ai() : [];
      for (let ao of aa())
        ao.el.classList.contains("mtt-tha-duoc") !== an.includes(ao.el) &&
          ao.el.classList.toggle("mtt-tha-duoc", an.includes(ao.el));
    };
  function ak(am, an, ao, ap) {
    am.addEventListener("pointerdown", (aq) => {
      if (aq.button > 0) return;
      a3 = !0;
      let ar = aq.clientX,
        as = aq.clientY,
        au = null,
        av = null,
        aw = ap.getBoundingClientRect();
      try {
        am.setPointerCapture(aq.pointerId);
      } catch {}
      let ax = (aB) => {
          av !== aB &&
            (av && av.classList.remove("mtt-dich"), (av = aB), av && av.classList.add("mtt-dich"));
        },
        ay = (aB, aC) => {
          for (let aD of document.elementsFromPoint(aB, aC))
            if (L(aD)) {
              let aE = aD.closest(".hud-event, .mkh-sub-ch");
              return { o: ai().includes(aE) ? aE : null };
            }
          return {};
        },
        az = (aB) => {
          aB.pointerId === aq.pointerId &&
            (!au &&
              Math.hypot(aB.clientX - ar, aB.clientY - as) > 6 &&
              ((au = f("div", "mtt-bong")),
              a0(au, an, aw.height),
              document.body.append(au),
              am.classList.add("is-keo"),
              aj(!0)),
            au &&
              ((au.style.left = aB.clientX - aw.width / 2 + "px"),
              (au.style.top = aB.clientY - aw.height / 2 + "px"),
              ax(ay(aB.clientX, aB.clientY).o || null)));
        },
        aA = (aB) => {
          if (aB.pointerId !== aq.pointerId) return;
          (am.removeEventListener("pointermove", az),
            am.removeEventListener("pointerup", aA),
            am.removeEventListener("pointercancel", aA),
            am.classList.remove("is-keo"),
            (a3 = !1));
          let aC = aB.type === "pointerup" && au && av && ai().includes(av) ? av : null;
          (ax(null), au && (au.remove(), (au = null)), aj(!1));
          let aD = aC ? L(aC) : null;
          aD
            ? (ab(),
              (s = ht(s, aD, ao.key)),
              v(),
              a4(),
              aC.classList.remove("mtt-nhay"),
              aC.offsetWidth,
              aC.classList.add("mtt-nhay"),
              setTimeout(() => aC.classList.remove("mtt-nhay"), 1400))
            : a2 && a2.ve();
        };
      (am.addEventListener("pointermove", az),
        am.addEventListener("pointerup", aA),
        am.addEventListener("pointercancel", aA));
    });
  }
}
export { ft as dung, ht as thaVao };
