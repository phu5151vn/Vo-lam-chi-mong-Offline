import { c } from "./chunk-6W54ZZM5.js";
import { A as d, G as e, r, s as g } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { a as i, e as j, f, g as k } from "./chunk-RDZLXQMG.js";
import { e as m } from "./chunk-UVAPVEH3.js";
import { e as n } from "./chunk-OONJQ7AF.js";
import "./chunk-XMENDNK5.js";
import "./chunk-U2XBSUAT.js";
import { n as o } from "./chunk-2RNPHYRH.js";
import "./chunk-KBIIUWAQ.js";
import "./chunk-VJNV44KA.js";
import "./chunk-ASOPM3FN.js";
import "./chunk-QMGGJAR7.js";
import { a as p } from "./chunk-NR7G7JTR.js";
import "./chunk-TALRHGFH.js";
import "./chunk-4R5XLBLK.js";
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
function X(t) {
  let F = t.game && t.game.items,
    J = {};
  t.bus.emit("gems:m-noi", J);
  let K = J.store;
  if (!F || !K) return;
  (t.addStyle("css/m/hanh-ly.css"), t.addStyle("css/m/than-binh.css"));
  let P = F.store,
    Q = (aj) => t.bus.emit("notice", { type: 1, text: aj }),
    S = 0,
    V = 0,
    Z = 0,
    a0 = !1,
    a1 = -1,
    a2 = null,
    a3 = null,
    a4 = null,
    a5 = null,
    a6 = null,
    a7 = {};
  function a8() {
    if (S === f) {
      a9();
      return;
    }
    ((a2 = d({
      tieuDe: i["神器打孔"],
      x: 10,
      y: 168,
      w: 630,
      h: 394,
      tieuDeW: 385,
      ten: "mthb",
      onDong: () => ac(),
    })),
      a2.them(g(r("div", "mthb-nen mthb-nen-duclo"), { x: 30, y: 210, w: 590, h: 331 })),
      a2.them(g(r("div", "mthb-so-nhan", i["已打孔数："]), { x: 266, y: 227, w: 81, h: 27 })),
      (a5 = g(r("div", "mthb-so-tri"), { x: 313, y: 227, w: 70, h: 27 })),
      (a6 = g(r("div", "mthb-duc-chu"), { x: 62, y: 371, w: 534, h: 75 })),
      a2.them(a5, a6),
      (a3 = c({ x: 132.5, y: 289, co: 60, vao: a2.el, onBam: () => ab(), onGiu: () => aa("mon") })),
      (a4 = c({
        x: 452.5,
        y: 289,
        co: 60,
        vao: a2.el,
        onBam: () => aa("da"),
        onGiu: () => aa("da"),
      })),
      e({ kieu: "to", chu: i["确定"], x: 125, y: 466, w: 200, vao: a2.el, onBam: () => ag() }),
      e({
        kieu: "to",
        chu: n("#取消"),
        x: 335,
        y: 466,
        w: 200,
        vao: a2.el,
        onBam: () => a2.dong(),
      }),
      (a7.hd = { w: a2, oMon: a3, oDa: a4, giaTri: a5, chuDa: a6 }));
  }
  function a9() {
    ((a2 = d({
      tieuDe: i["神龙护身符"],
      x: 120,
      y: 130,
      w: 460,
      h: 452,
      tieuDeW: 300,
      ten: "mthb mxl-cs",
      onDong: () => ac(),
    })),
      a2.them(g(r("div", "mxl-bg mxl-i-duc-nen"), { x: 139, y: 105, w: 478, h: 457 })),
      (a5 = g(r("div", "mdq-so is-giua mxl-duc-so"), { x: 250, y: 344, w: 200, h: 26 })),
      (a6 = g(r("div", "mdq-doan is-giua mxl-duc-chu"), { x: 150, y: 382, w: 400, h: 75 })),
      a2.them(a5, a6),
      (a3 = c({ x: 246, y: 227, co: 60, vao: a2.el, onBam: () => ab(), onGiu: () => aa("mon") })),
      (a4 = c({
        x: 396,
        y: 227,
        co: 60,
        vao: a2.el,
        onBam: () => aa("da"),
        onGiu: () => aa("da"),
      })),
      e({ kieu: "to", chu: i["确定"], x: 250, y: 497, w: 200, vao: a2.el, onBam: () => ag() }),
      (a7.tl = { w: a2, oMon: a3, oDa: a4, giaTri: a5, chuDa: a6 }));
  }
  function aa(aj) {
    let ak = aj === "mon" && V !== 0 && a0 ? P.slots.get(V) : null,
      al = aj === "mon" ? (ak ? P.def(ak.id) : void 0) : P.def(S),
      am = aj === "mon" ? a3.el : a4.el;
    al &&
      F.tooltip.show(
        al.id,
        () =>
          ak && V !== 0
            ? F.actions.describe(V)
            : o(al, null, {
                level: P.level,
                sex: P.sex,
                party: P.party,
                desc: P.desc(al.id),
                where: "bag",
                nameOf: (an) => P.nameOf(an),
                iconOf: (an) => P.iconOf(an),
              }),
        0,
        0,
        { anchor: am },
      );
  }
  function ab() {
    let aj = F.moving ? F.moving() : 0;
    aj !== 0 ? (F.endMove(), af(aj)) : a0 ? ad() : S !== 0 && F.pickOnce((ak) => af(ak));
  }
  function ac() {
    (F.pickOnce(null), (V = 0), (Z = 0), (a0 = !1), (a1 = -1), F.tooltip.hide(), ai());
  }
  function ad() {
    ((V = 0), (Z = 0), (a0 = !1), (a1 = -1), F.tooltip.hide(), ai());
  }
  function ae(aj) {
    let ak = aj === f ? "tl" : "hd",
      al = a2;
    (a7[ak] || ((S = aj), a8()),
      al && al !== a7[ak].w && al.mo && al.an(),
      ({ w: a2, oMon: a3, oDa: a4, giaTri: a5, chuDa: a6 } = a7[ak]),
      (S = aj),
      ad(),
      a2.tieuDe(S === f ? i["神龙护身符"] : i["神器打孔"]),
      ah(),
      a2.hien(),
      F.bag.open());
  }
  function af(aj) {
    let ak = P.slots.get(aj);
    !a2 ||
      !a2.mo ||
      S === 0 ||
      !ak ||
      ((V = aj), (Z = ak.id), (a0 = !1), (a1 = -1), ai(), K.holeInfo(aj, S));
  }
  function ag() {
    V !== 0 && K.holeDrill(V, S);
  }
  function ah() {
    if (S === 0) {
      a6.textContent = "";
      return;
    }
    let aj =
      S === f
        ? i[
            "神龙打孔石可以用来打造神龙护身符，打孔后，玩家都将可以将任意品级的宝石镶嵌入神龙护身符内，让强大的神龙护身符如虎添翼！"
          ]
        : P.desc(S) || "";
    m(a6, "<font color='" + (S === f ? "#ffba2f" : "#f4ed8a") + "\x27>" + aj + "</font>");
  }
  function ai() {
    if (!a2) return;
    let aj = V !== 0 && a0 ? P.slots.get(V) : null,
      ak = aj ? P.def(aj.id) : void 0;
    a3.datDo({
      hinh: ak ? p(ak.icon) : "",
      pc: aj && aj.quality >= 2 ? aj.quality : "",
      khoa: !!(aj && aj.bind),
      nhan: ak ? ak.name : "",
    });
    let al = S !== 0 ? P.def(S) : void 0,
      am = al ? P.countOf(S) : 0;
    a4.datDo({ hinh: al ? p(al.icon) : "", so: am > 1 ? am : "", nhan: al ? al.name : "" });
    let an = aj && Number.isInteger(aj.holes) ? aj.holes : a1;
    a5.textContent =
      aj && an >= 0 ? (S === f ? i["已打孔数："] + "\x20" : "") + an + "\x20" + i["个"] : "";
  }
  (P.onChange((aj, ak) => {
    if (!(!a2 || !a2.mo)) {
      if (aj === "bag" || aj === "defs") {
        if (V !== 0) {
          let al = P.slots.get(V);
          if (!al || al.id !== Z) {
            ad();
            return;
          }
        }
        ai();
      } else aj === "desc" && ak === S && ah();
    }
  }),
    K.onChange((aj, ak) => {
      if (aj === "reset") {
        a2 && a2.dong();
        return;
      }
      if (aj === "panel") {
        (ak.itemId === j || ak.itemId === f || k.includes(ak.itemId)) && ae(ak.itemId);
        return;
      }
      if (!(!a2 || !a2.mo)) {
        if (aj === "holeInfo") {
          if (ak.stone !== S) {
            let al = P.def(S);
            Q(
              S === f
                ? i["请放入神龙护身符！"]
                : i["请放入跟"] + (al ? al.name : "") + i["相符合的神兵！"],
            );
            return;
          }
          if (V === 0 || ak.slot !== V) return;
          ((a0 = !0), (a1 = ak.holes), ai());
        } else {
          if (aj === "holeResult" && ak.status === 1) {
            let am = P.slots.get(ak.slot);
            if (!am) return;
            ((V = ak.slot), (Z = am.id), (a0 = !0), ai(), K.holeInfo(ak.slot, ak.stone));
          }
        }
      }
    }));
}
export { X as dung };
