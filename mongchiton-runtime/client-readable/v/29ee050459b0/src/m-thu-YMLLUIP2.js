import { c as e, f } from "./chunk-6W54ZZM5.js";
import { A as h, D as i, E as j, F as k, G as l, r as m, s as n } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { e as o, g as p, p as r, q as s, r as t, s as u } from "./chunk-4UGZCEUH.js";
import { a as v } from "./chunk-2RNPHYRH.js";
import "./chunk-KBIIUWAQ.js";
import "./chunk-NYNBJRZB.js";
import "./chunk-VJNV44KA.js";
import "./chunk-ASOPM3FN.js";
import { K as w } from "./chunk-QMGGJAR7.js";
import "./chunk-NR7G7JTR.js";
import "./chunk-TALRHGFH.js";
import { g as x } from "./chunk-PI46AC43.js";
import "./chunk-77CHULEZ.js";
import "./chunk-NOBUJN2N.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import "./chunk-QFW2SN56.js";
import { i as y } from "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
var wt = { ds: "Danh sách thư", noiDung: "Nội dung thư" };
function _(z, A, B) {
  let C = z[A].bind(z);
  z[A] = (...D) => {
    let E = C(...D);
    return (B(), E);
  };
}
var g = (z, A, B) => n(m("div", "mth-t " + z, A), B);
function Ct(z, A, B, C) {
  let D = f({ x: 6, y: 6, w: A - 12, h: B - 12, veDong: () => {}, vao: z });
  D.el.classList.add(C);
  let E = m("div", "mth-noi");
  return (
    D.vs.content.append(E),
    {
      ds: D,
      noi: E,
      datCao(F) {
        (n(z, { h: F + 2 }), n(D.el, { h: F - 12 }), n(D.el.firstChild, { h: F - 12 }));
      },
      capNhat(F = !1) {
        D.vs.update(E.offsetHeight || 0, F);
      },
    }
  );
}
function Et(A) {
  let C = {};
  A.bus.emit("mail:m-noi", C);
  let { win: a0, store: a1 } = C;
  if (!a0) return;
  A.addStyle("css/m/thu.css");
  let a2 = h({
      tieuDe: t.title,
      x: 150,
      y: 50,
      w: 980,
      h: 640,
      tieuDeW: 327,
      ten: "mth",
      onDong: () => a0.setOpen(!1),
    }),
    a3 = a2.el;
  k({ chu: wt.ds, x: 175, y: 106, w: 400, vao: a3 });
  let a4 = i({ x: 175, y: 140, w: 400, h: 374, vao: a3 }),
    a5 = f({
      x: 6,
      y: 6,
      w: 388,
      h: 362,
      dongCao: 80,
      khe: 6,
      vao: a4,
      veDong: (aI, aJ, aK) => {
        aK.dataset.id = String(aI.id);
        let aL = (aI.flags & p.Gift) !== 0,
          aM = (aI.flags & p.Claimed) !== 0,
          aN = (aI.flags & p.Read) !== 0,
          aO = (aI.flags & p.Pinned) !== 0;
        (aK.classList.add("mth-dong"),
          aK.classList.toggle("is-pin", aO),
          aK.classList.toggle("is-read", aN),
          aK.classList.toggle("is-unread", !aN),
          aK.classList.toggle("is-gift", aL && !aM));
        let aP = n(m("span", "mk-tick mth-tick" + (a1.ticked.has(aI.id) ? " is-bat" : "")), {
          x: 0,
          y: 0,
          w: 66,
          h: 80,
        });
        (aP.setAttribute("role", "checkbox"),
          aP.setAttribute("aria-checked", String(a1.ticked.has(aI.id))),
          aP.setAttribute("aria-label", t.tick),
          (aP.dataset.vlTap = "1"),
          aP.append(m("span", "mk-tick-o")),
          aP.addEventListener("click", (aS) => {
            (aS.stopPropagation(), a1.setTick(aI.id, !a1.ticked.has(aI.id)));
          }),
          aK.append(aP));
        let aQ = e({ x: 66, y: 16, co: 48, vao: aK }),
          aR = a0.iconOf(aI.item);
        (aQ.datDo({ hinh: aR }),
          aQ.el.classList.add(
            "mth-icon",
            aR ? "is-do" : aL && !aM ? "is-qua" : aN ? "is-da-doc" : "is-chua-doc",
          ),
          aK.append(
            g("mth-title", aI.title, { x: 118, y: 8, w: aL || aO ? 152 : 232, h: 30 }),
            g(
              "mth-mark" + (aM ? " is-claimed" : "") + (aO ? " is-pin" : ""),
              aO ? t.pinned : aL ? (aM ? t.claimed : t.hasGift) : "",
              { x: 274, y: 10, w: 76, h: 26 },
            ),
            g("mth-from", aI.from, { x: 118, y: 44, w: 118, h: 27 }),
            g("mth-time", r(aI.at), { x: 236, y: 46, w: 114, h: 24 }),
          ));
      },
      onChon: (aI) => a0.pick(aI.id),
    }),
    a6 = g("mth-trong", "", { x: 175, y: 316, w: 371, h: 27 }),
    a7 = { x: 10, y: 16 },
    a8 = l({
      chu: "Trước",
      kieu: "to",
      x: 175,
      y: 528,
      w: 110,
      h: 65,
      khe: a7,
      vao: a3,
      onBam: () => a0.setPage(a1.page - 1),
    }),
    a9 = g("mth-trang", "1/1", { x: 290, y: 547, w: 70, h: 27 }),
    aa = l({
      chu: "Sau",
      kieu: "to",
      x: 365,
      y: 528,
      w: 110,
      h: 65,
      khe: a7,
      vao: a3,
      onBam: () => a0.setPage(a1.page + 1),
    }),
    ab = g("mth-dem", "", { x: 478, y: 547, w: 97, h: 27 }),
    ac = g("mth-goi-y", t.pick, { x: 595, y: 330, w: 510, h: 27 }),
    ad = n(m("div", "mth-pane"), { x: 0, y: 0, w: 980, h: 640 });
  j({ x: 595, y: 106, w: 510, h: 104, kieu: "toi", vao: ad });
  let ae = g("mth-d-title", "", { x: 615, y: 116, w: 470, h: 32 }),
    af = g("mth-d-from", "", { x: 615, y: 150, w: 470, h: 27 }),
    ag = g("mth-d-time", "", { x: 615, y: 178, w: 470, h: 24 }),
    ah = k({ chu: wt.noiDung, x: 595, y: 216, w: 510, vao: ad }),
    ai = i({ x: 595, y: 248, w: 510, h: 150, vao: ad }),
    aj = Ct(ai, 510, 150, "mth-than"),
    ak = m("div", "mth-body");
  aj.noi.append(ak);
  let al = k({ chu: t.gift, x: 595, y: 404, w: 510, vao: ad }),
    am = i({ x: 595, y: 436, w: 510, h: 164, vao: ad }),
    an = Ct(am, 510, 164, "mth-qua"),
    ao = m("div", "mth-luoi"),
    ap = [];
  for (let aI = 0; aI < o; aI++) {
    let aJ = m("div", "mth-mon"),
      aK = e({ x: 4, y: 4, co: 64, khe: 18, vao: aJ }),
      aL = m("div", "mth-mon-ten"),
      aM = m("div", "mth-mon-so");
    aJ.append(aL, aM);
    let aN = { node: aJ, item: null, o: aK, cell: aJ, ten: aL, so: aM };
    (a0.attachTip(aN),
      x(aJ),
      aJ.addEventListener("click", () => a0.claimSlot(aI)),
      ap.push(aN),
      ao.append(aJ));
  }
  let aq = m("div", "mth-tien"),
    ar = {};
  for (let aO of Object.keys(a0.moneyChips)) {
    let aP = m("span", "mth-chip mth-chip-" + aO),
      aQ = aO === "exp" || aO === "zhenqi";
    (aP.append(m("span", "mth-chip-hinh", aQ ? t[aO] : ""), m("span", "mth-chip-so")),
      aQ || aP.setAttribute("aria-label", t[aO]),
      aq.append(aP),
      (ar[aO] = aP));
  }
  (an.noi.append(ao, aq), ad.append(ae, af, ag), a3.append(ac, ad));
  let as = { x: 10, y: 16 },
    au = (aR, aS, aT, aU) =>
      l({
        chu: aS,
        kieu: aT,
        x: 175 + aR * 157,
        y: 610,
        w: 146,
        h: 65,
        khe: as,
        vao: a3,
        onBam: aU,
      }),
    av = au(0, t.claimAll, "to", () => a1.claimAll()),
    aw = au(1, t.removeRead, "to", () => a1.removeRead()),
    ax = au(2, t.readAll, "to", () => a1.readAll()),
    ay = au(3, t.tickAll, "to", () => a0.tickAll()),
    az = au(4, t.claim, "vang", () => a0.claim()),
    aA = au(5, t.remove, "to", () => a0.remove());
  for (let aR of [av, aw, ax, ay, az, aA]) aR.classList.add("mth-nut");
  a3.append(a6, a9, ab);
  let aB = "",
    aC = 0,
    aD = null,
    aE = "",
    aF = () => {
      if (!a2.mo) return;
      let aS = a1.rows,
        aT = aS
          .map(
            (b1) =>
              b1.id +
              ":" +
              b1.flags +
              ":" +
              b1.item +
              ":" +
              b1.at +
              ":" +
              b1.from +
              ":" +
              b1.title +
              ":" +
              a0.iconOf(b1.item) +
              ":" +
              a1.ticked.has(b1.id),
          )
          .join("|");
      (aT !== aB && ((aB = aT), a5.datDs(aS, aC === a1.page)),
        aC !== a1.page && ((aC = a1.page), a5.vs.setOffset(0)),
        a5.datChon(aS.findIndex((b1) => b1.id === a0.picked)),
        (a6.textContent = a0.empty.textContent),
        a6.classList.toggle("hidden", a0.empty.classList.contains("hidden")),
        (a9.textContent = a0.pageText.textContent),
        (ab.textContent = a0.countText.textContent),
        a8.datTat(a0.prevBtn.disabled),
        aa.datTat(a0.nextBtn.disabled),
        av.datTat(a0.claimAllBtn.disabled),
        aw.datTat(a0.removeReadBtn.disabled),
        ax.datTat(a0.readAllBtn.disabled),
        ay.datTat(a0.tickAllBtn.disabled),
        ay.datChu(a0.tickAllBtn.textContent),
        az.datTat(a0.claimBtn.disabled),
        aA.datTat(a0.removeBtn.disabled));
      let aU = a0.picked ? a1.details.get(a0.picked) : null;
      if (
        ((ac.textContent = a0.hint.textContent),
        ac.classList.toggle("hidden", !!aU),
        ad.classList.toggle("hidden", !aU),
        !aU)
      )
        return;
      ((ae.textContent = aU.title),
        af.replaceChildren(m("span", "mth-nhan", t.from), m("span", "mth-ten-gui", aU.from)));
      let aV = aU.exp - a0.nowSec();
      ag.replaceChildren(
        m("span", "mth-gio", r(aU.at)),
        m("span", "mth-cach", "  ·  "),
        m("span", "mth-han" + (aV < 86400 ? " is-gap" : ""), s(aV)),
      );
      let aW = (aU.flags & p.Gift) !== 0;
      (al.el.classList.toggle("hidden", !aW), am.classList.toggle("hidden", !aW));
      let aX = aW ? 150 : 352,
        aY = ai.offsetHeight !== aX + 2;
      if ((aY && aj.datCao(aX), aD !== aU.body || aY)) {
        let b1 = aD !== aU.body;
        ((aD = aU.body), u(ak, aU.body), aj.capNhat(!b1));
      }
      if (!aW) return;
      let aZ = a0.slots.map((b2) => b2.node.classList.contains("is-got")).join("");
      ap.forEach((b2, b3) => {
        let b4 = aU.items[b3] || null;
        if (((b2.item = b4), b2.cell.classList.toggle("hidden", !b4), !b4)) return;
        let b5 = a0.defOf(b4.id),
          b6 = b4.inst,
          b7 = b6 ? (b6.quality > 1 ? b6.quality : (b5 && b5.quality) || 1) : 1,
          b8 = a0.slots[b3].node.classList.contains("is-got");
        (b2.o.datDo({
          hinh: b5 ? a0.iconOf(b4.id) : "",
          so: b4.count,
          pc: b6 && b6.quality >= 2 ? b6.quality : "",
          khoa: !!b4.bind,
          tat: b8,
          hetHan: w(b6),
          nhan: b5 ? b5.name : String(b4.id),
        }),
          b2.cell.classList.toggle("is-got", b8),
          (b2.ten.textContent = b5 ? b5.name : String(b4.id)),
          (b2.ten.style.color = v[b7] || v[1]),
          (b2.so.textContent = "x" + b4.count));
      });
      for (let [b2, b3] of Object.entries(ar)) {
        let b4 = a0.moneyChips[b2];
        (b3.classList.toggle("hidden", b4.node.classList.contains("hidden")),
          b3.classList.toggle("is-got", b4.node.classList.contains("is-got")),
          (b3.lastChild.textContent = b4.value.textContent));
      }
      let b0 = aU.id + ":" + aU.items.length + ":" + aZ;
      if (b0 !== aE) {
        let b5 = !aE.startsWith(aU.id + ":");
        ((aE = b0), an.capNhat(!b5));
      }
    };
  _(a0, "renderButtons", aF);
  let aG = () => {
    (a0.win.classList.toggle("mth-an", a0.open),
      a0.open && !a2.mo
        ? (a2.hien(), (aB = ""), (aD = null), (aE = ""), aF())
        : !a0.open && a2.mo && a2.an());
  };
  new MutationObserver(aG).observe(a0.win, { attributes: !0, attributeFilter: ["class"] });
  let aH = () => {
    a2.mo && y(a2.el);
  };
  (_(a0, "setOpen", aH), _(a0, "toggle", aH), aG());
}
export { Et as dung };
