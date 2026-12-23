import { c } from "./chunk-JXYCFMD2.js";
import { c as d } from "./chunk-6W54ZZM5.js";
import { A as e, D as g, G as h, r as i, s as j, t as k } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { g as n, i as o, k as s } from "./chunk-VJR4JA7L.js";
import { g as t } from "./chunk-XJZTMF5B.js";
import { b as u, d as w } from "./chunk-VUCO5WI4.js";
import "./chunk-PZ2RIQ5K.js";
import "./chunk-SQGTAHHV.js";
import "./chunk-PI46AC43.js";
import "./chunk-77CHULEZ.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import "./chunk-OHRQIGPL.js";
import "./chunk-QFW2SN56.js";
import "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
var p = (y) =>
  String(y || "")
    .replace(/<br\s*\/?>/gi, "\x20")
    .replace(/\s+/g, "\x20")
    .trim();
function m(z, A, C, D, E, F, G) {
  let H = j(i("div", "hn-t " + (C || ""), A), { x: D, y: E, w: F, h: G });
  return (z.append(H), H);
}
function V(y, z, A, C, D, E) {
  let F = j(i("div", "hn-i hn-i-" + z), { x: A, y: C, w: D, h: E });
  return (y.append(F), F);
}
function v(y, z, A, B, C) {
  let D = j(i("div", "hn-t hn-giua hn-chu-18"), { x: A, y: B, w: C, h: 27 });
  return (D.append(k(z, "the-chon")), y.append(D), D);
}
function qn(y) {
  let z = y.game && y.game.weddingM;
  if (!z) return;
  (y.addStyle("css/m/hon-nhan.css"), z.gan({ noi: A }));
  function A(K) {
    let a0 = z.api,
      a1 = a0.t,
      a2 = { closeAll: K.closeAll, anyOpen: K.anyOpen },
      a3 = [],
      a4 = (aD) => {
        aD.hien();
      };
    function a5(aD, aE, aF, aG = !1) {
      let aH = aE.map((aI) => {
        let aJ = aG
          ? d({ x: aI, y: aF, khe: 5, vao: aD }).el
          : j(i("div", "hn-o"), { x: aI, y: aF, w: 60, h: 60 });
        return (aG ? aJ.classList.add("hn-o") : aD.append(aJ), aJ);
      });
      return {
        dat(aI) {
          (aH.forEach((aJ) => {
            aJ.querySelectorAll(".wd-slot").forEach((aK) => aK.remove());
          }),
            aI &&
              [aI.jade, aI.skill1, aI.skill2, aI.good1, aI.good2].forEach((aJ, aK) => {
                aH[aK].append(s(aJ, aK === 0 || aK >= 3));
              }));
        },
      };
    }
    function a6(aD) {
      let aE = j(i("div", "hn-dau"), { x: 77, y: 104, w: 52, h: 52 });
      aD.append(aE);
      let aF = [
          ["Tên", 159, 100],
          ["Bang", 159, 127],
          ["Cấp", 359, 100],
          ["Phái", 359, 127],
        ],
        aG = [a1("#昵称"), a1("#帮派"), a1("#等级"), a1("#门派")];
      aF.forEach(([aI, aJ, aK], aL) => m(aD, p(aG[aL]) || aI, "hn-nhan-nho", aJ, aK, 46, 27));
      let aH = [
        m(aD, "", "hn-gtri hn-cat", 205, 100, 150, 27),
        m(aD, "", "hn-gtri hn-cat", 205, 127, 150, 27),
        m(aD, "", "hn-gtri hn-so", 405, 100, 150, 27),
        m(aD, "", "hn-gtri hn-cat", 405, 127, 150, 27),
      ];
      return (aI) => {
        ((aE.textContent = ""),
          aE.append(w("hn-dau-hinh", aI.head, !1)),
          (aH[0].textContent = ":\x20" + aI.name),
          (aH[1].textContent = ":\x20" + (aI.guild || "")),
          (aH[2].textContent = ":\x20" + aI.level),
          (aH[3].textContent = ":\x20" + u(aI.party)));
      };
    }
    function a7(aD, aE, aF) {
      let aG = c({
        x: 62,
        y: 373,
        w: 535,
        h: 202,
        thanh: { x: 510, y: -5, w: 25, h: 210 },
        vao: aD,
      });
      aG.noi.classList.add("hn-slab");
      let aH = i("div", "hn-doan hn-vang", aE);
      aG.noi.append(aH);
      for (let [aI, aJ] of aF) aG.noi.append(i("div", "hn-doan " + aJ, aI));
      return aG;
    }
    let a8 = null,
      a9 = 0,
      aa = e({
        tieuDe: a1("#发起求婚"),
        x: 22,
        y: 38,
        w: 610,
        h: 650,
        tieuDeW: 300,
        ten: "hn-win",
      });
    a3.push(aa);
    {
      let aD = aa.el;
      (g({ x: 42, y: 77, w: 570, h: 516, vao: aD }), V(aD, "cb-nen", 52, 90, 550, 493));
      let aE = a6(aD),
        aF = a5(aD, [63, 148, 218, 303, 373], 284);
      (m(
        aD,
        p(a1("#请问您是希望向TA发出求婚请求吗？")),
        "hn-vang hn-giua hn-nhieu",
        178,
        187,
        298,
        27,
      ),
        m(
          aD,
          p(a1("#您需要先拥有一个定情玉佩以明心意")),
          "hn-xanh hn-giua hn-nhieu",
          153,
          214,
          348,
          27,
        ),
        v(aD, "Ngọc bội", 63, 251, 58),
        v(aD, "Năng lực", 85.5, 251, 253),
        v(aD, "Hiệu quả", 240.5, 251, 253),
        h({
          chu: a1("#放入定情佩"),
          kieu: "nho",
          x: 452,
          y: 253,
          w: 140,
          h: 40,
          khe: { y: 10 },
          vao: aD,
          onBam: () =>
            K.pickJade((aK) => {
              ((a9 = aK), aF.dat(a0.jadeParts(aK)));
            }),
        }),
        h({
          chu: a1("#购买定情佩"),
          kieu: "nho",
          x: 452,
          y: 303,
          w: 140,
          h: 40,
          khe: { y: 10 },
          vao: aD,
          onBam: () => K.openShop(),
        }));
      let aG = ["和合双修", "风雨同舟", "守护", "红颜", "比翼双飞", "并蒂连枝", "定情玉佩"],
        aH = ["hn-xanh", "hn-xanh", "hn-cam", "hn-cam", "hn-lam", "hn-lam", "hn-lam"],
        aI = a7(
          aD,
          a1("#婚后的你们可以") + ":",
          aG.map((aK, aL) => [p(a1("LaunchProposalPanel#" + aK)), aH[aL]]),
        ),
        aJ = h({
          chu: a1("#查看资料"),
          kieu: "to",
          x: 62,
          y: 603,
          w: 150,
          h: 65,
          vao: aD,
          khe: { x: 40 },
          onBam: () => {
            a8 && y.game.look && y.game.look.open(a8.id);
          },
        });
      (h({
        chu: a1("#求婚"),
        kieu: "vang",
        x: 252,
        y: 603,
        w: 150,
        h: 65,
        vao: aD,
        khe: { x: 40 },
        onBam: () => {
          if (!a9) {
            a0.notice(a1("WeddingLaunchProposal_Mediator#请先放入玉佩"));
            return;
          }
          (a0.send(885, (aK) => aK.i32(a8.id).i32(a9)), aa.an());
        },
      }),
        h({
          chu: a1("#关闭"),
          kieu: "to",
          x: 442,
          y: 603,
          w: 150,
          h: 65,
          vao: aD,
          khe: { x: 40 },
          onBam: () => aa.an(),
        }),
        (K.propose.show = (aK) => {
          ((a8 = aK),
            (a9 = 0),
            aF.dat(null),
            aE(aK),
            aJ.datTat(!y.game.look),
            a4(aa),
            aI.capNhat(!0));
        }),
        (K.propose.close = () => aa.an()),
        (K.propose.isOpen = () => aa.mo));
    }
    let ab = null,
      ac = e({
        tieuDe: a1("#求婚确认"),
        x: 22,
        y: 38,
        w: 610,
        h: 650,
        tieuDeW: 300,
        ten: "hn-win",
      });
    a3.push(ac);
    {
      let aK = ac.el;
      (g({ x: 42, y: 77, w: 570, h: 516, vao: aK }), V(aK, "xn-nen", 52, 90, 550, 493));
      let aL = a6(aK),
        aM = a5(aK, [112, 227, 297, 412, 482], 284);
      (m(aK, p(a1("ProposalAffirmPanel#4")), "hn-vang hn-giua hn-nhieu", 153, 187, 348, 27),
        m(aK, p(a1("ProposalAffirmPanel#5")), "hn-xanh hn-giua hn-nhieu", 153, 214, 348, 27),
        v(aK, "Ngọc bội", 113, 251, 58),
        v(aK, "Năng lực", 165.5, 251, 253),
        v(aK, "Hiệu quả", 350.5, 251, 253));
      let aN = (...aR) => aR.map((aS) => p(a1("ProposalAffirmPanel#" + aS))).join("\x20"),
        aO = a7(aK, p(a1("ProposalAffirmPanel#6")), [
          [aN(7, 8), "hn-xanh"],
          [aN(9, 10), "hn-xanh"],
          [aN(11, 12, 13), "hn-cam"],
          [aN(14, 15), "hn-cam"],
          [aN(16), "hn-lam"],
          [aN(17), "hn-lam"],
          [aN(18), "hn-lam"],
        ]),
        aP = h({
          chu: a1("#查看资料"),
          kieu: "to",
          x: 62,
          y: 603,
          w: 150,
          h: 65,
          vao: aK,
          khe: { x: 40 },
          onBam: () => {
            ab && y.game.look && y.game.look.open(ab.id);
          },
        }),
        aQ = (aR) => () => {
          (ab && a0.send(887, (aS) => aS.i32(ab.id).i32(ab.jade.id).u8(aR)), (ab = null), ac.an());
        };
      (h({
        chu: a1("ProposalAffirmPanel#同意求婚"),
        kieu: "vang",
        x: 252,
        y: 603,
        w: 150,
        h: 65,
        vao: aK,
        khe: { x: 40 },
        onBam: aQ(1),
      }),
        h({
          chu: a1("#拒绝"),
          kieu: "to",
          x: 442,
          y: 603,
          w: 150,
          h: 65,
          vao: aK,
          khe: { x: 40 },
          onBam: aQ(0),
        }),
        (K.affirm.show = (aR) => {
          ((ab = aR),
            aL(aR),
            aM.dat(a0.jadeParts(aR.jade.id)),
            aP.datTat(!y.game.look),
            a4(ac),
            aO.capNhat(!0));
        }),
        (K.affirm.close = () => ac.an()),
        (K.affirm.isOpen = () => ac.mo));
    }
    let ad = e({
      tieuDe: a1("#结婚成功"),
      x: 22,
      y: 38,
      w: 610,
      h: 650,
      tieuDeW: 300,
      ten: "hn-win",
    });
    a3.push(ad);
    {
      let aR = ad.el;
      (g({ x: 42, y: 77, w: 570, h: 591, vao: aR }), V(aR, "kd-nen", 52, 87, 550, 571));
      let aS = m(aR, "", "hn-ngoc hn-giua hn-cat", 181.5, 97, 96),
        aT = m(aR, "", "hn-ngoc hn-giua hn-cat", 376.5, 97, 96),
        aU = j(i("div", "hn-dau"), { x: 203.5, y: 120, w: 54, h: 54 }),
        aV = j(i("div", "hn-dau"), { x: 398.5, y: 120, w: 54, h: 54 });
      aR.append(aU, aV);
      let aW = m(aR, "", "hn-vang hn-giua hn-nhieu", 186, 193, 283, 54);
      ((aW.style.whiteSpace = "pre-line"),
        m(
          aR,
          p(a1("#请在【组队】界面【我的配偶】面板中查询更多信息")) +
            "\x20" +
            p(a1("#在【组队】界面【我的配偶】面板中可以进行婚宴举办")),
          "hn-slab hn-ngoc hn-giua hn-nhieu",
          62,
          277,
          530,
          50,
        ));
      let aX = [
        [
          "Tiệc thường",
          333,
          366,
          50,
          a1("MarriageSuccePanel#普通婚宴", 250),
          ["襄阳城流水席每份酒菜均可以令人增加大量经验与真气"],
        ],
        [
          "Tiệc phú quý",
          422,
          455,
          75,
          a1("MarriageSuccePanel#富贵婚宴", 2500),
          ["襄阳城流水席每份酒菜均可以令人增加海量经验与真气", "席间会有【金钱鼠】前来助兴"],
        ],
        [
          "Tiệc quyền thế",
          536,
          569,
          75,
          a1("MarriageSuccePanel#豪门婚宴", 25000),
          [
            "襄阳城流水席每份酒菜均可以令人增加巨量经验与真气",
            "席间会有【金钱鼠】与【寻宝鼠】前来助兴",
          ],
        ],
      ];
      for (let [aY, aZ, b0, b1, b2, b3] of aX) {
        m(aR, aY, "hn-pill hn-giua", 62, aZ, 530);
        let b4 = m(aR, "", "hn-slab hn-nhieu", 62, b0, 530, b1),
          b5 = document.createElement("span");
        ((b5.className = "hn-cam"),
          (b5.textContent = p(b2).replace(/^[^:]*:\s*/, "") + "\x20"),
          b4.append(b5, b3.map((b6) => p(a1("#" + b6))).join("\x20")));
      }
      ((ad.fill = (b6, b7, b8, b9) => {
        ((aS.textContent = b6),
          (aT.textContent = b8),
          (aU.textContent = ""),
          (aV.textContent = ""),
          aU.append(w("hn-dau-hinh", b7, !1)),
          aV.append(w("hn-dau-hinh", b9, !1)),
          (aW.textContent =
            p(a1("#在天愿作比翼鸟 在地愿为连理枝")) +
            "\x0a" +
            p(a1("MarriageSuccePanel#结婚成功", b8))));
      }),
        (K.success.show = (b6, b7, b8, b9) => {
          (ad.fill(b6, b7, b8, b9), a4(ad));
        }),
        (K.success.close = () => ad.an()),
        (K.success.isOpen = () => ad.mo));
    }
    let ae = 0,
      af = e({
        tieuDe: a1("BuyGoodsPanel#购买道具"),
        x: 421,
        y: 188,
        w: 444,
        h: 355,
        tieuDeW: 268,
        ten: "hn-win",
      });
    a3.push(af);
    let ag = () => {
        ((ae = 0), af.an());
      },
      ah = null,
      ai = null,
      aj = null;
    {
      let b6 = af.el;
      (V(b6, "mh-nen", 441, 228, 408, 210),
        (ah = j(i("div", "hn-o"), { x: 451, y: 238, w: 60, h: 60 })),
        b6.append(ah),
        (ai = m(b6, "", "hn-vang hn-cat", 565, 238, 270, 27)),
        v(b6, "Đồng", 565, 273, 45).classList.add("hn-trai"),
        b6.append(j(i("div", "hn-xu"), { x: 615, y: 279.5, w: 20.1, h: 14 })),
        (aj = m(b6, "", "hn-vang hn-so", 640, 275.5, 150, 22)));
      let b7 = c({
        x: 454.5,
        y: 320,
        w: 405,
        h: 108,
        thanh: { x: 381, y: 0, w: 25, h: 108 },
        vao: b6,
      });
      b7.noi.classList.add("hn-slab", "hn-giua");
      let b8 = [
        [a1("BuyGoodsPanel#1"), "hn-do"],
        [a1("BuyGoodsPanel#2"), "hn-xanh"],
        [a1("BuyGoodsPanel#3"), "hn-vang"],
        [a1("BuyGoodsPanel#4"), "hn-vang"],
        [a1("BuyGoodsPanel#5"), "hn-vang"],
      ];
      for (let [b9, ba] of b8) b7.noi.append(i("div", "hn-doan " + ba, p(b9)));
      ((af.ds = b7),
        h({
          chu: a1("#购买"),
          kieu: "to",
          x: 437,
          y: 458,
          vao: b6,
          khe: { x: 10 },
          onBam: () => {
            (ae && a0.send(884, (bb) => bb.i32(ae)), ag());
          },
        }),
        h({ chu: a1("#取消"), kieu: "to", x: 647, y: 458, vao: b6, khe: { x: 10 }, onBam: ag }),
        (af.onDongKit = ag));
    }
    function ak(bb) {
      let bc = a0.item(bb.id);
      ((ae = bb.id),
        (ah.textContent = ""),
        ah.append(s(bc, !0)),
        (ai.textContent = bc ? bc.name : String(bb.id)),
        (aj.textContent = String(bb.price)),
        a4(af),
        af.ds.capNhat(!0));
    }
    let al = e({
      tieuDe: a1("#玉佩商店"),
      x: 132,
      y: 34,
      w: 1018,
      h: 646,
      tieuDeW: 385,
      ten: "hn-win",
    });
    a3.push(al);
    let am = null;
    {
      let bb = al.el;
      (g({ x: 152, y: 72, w: 978, h: 551, vao: bb }),
        m(
          bb,
          p(a1("#倾城之恋，定情暖玉，一佩两瓣，三世情缘")),
          "hn-vang hn-giua hn-nhe",
          512,
          82,
          267,
        ),
        V(bb, "cs-bar", 381, 633, 529, 27),
        m(bb, p(a1("#定情玉佩仅需购买一件即可")), "hn-xanh hn-giua hn-nhe", 391, 633, 509),
        (am = c({
          x: 161,
          y: 119,
          w: 958,
          h: 494,
          thanh: { x: 933, y: 0, w: 25, h: 494 },
          vao: bb,
        })),
        am.noi.classList.add("hn-luoi"));
    }
    function ao(bc, bd, be) {
      let bf = a0.item(bc.id),
        bg = j(i("div", "hn-the"), { x: bd, y: be, w: 301, h: 242 }),
        bh = (bi, bj, bk, bl) => {
          let bm = j(i("div", "hn-o"), { x: bk, y: bl, w: 60, h: 60 });
          (bi && bm.append(s(bi, bj)), bg.append(bm));
        };
      return (
        bh(bf, !0, 10, 10),
        bg.append(j(i("div", "hn-ten"), { x: 80, y: 10, w: 211, h: 27 })),
        m(bg, bf ? bf.name : String(bc.id), "hn-vang hn-cat", 90, 10, 195, 27),
        bg.append(j(i("div", "hn-gia"), { x: 80, y: 47, w: 211, h: 23 })),
        v(bg, "Đồng", 90, 45, 45).classList.add("hn-trai"),
        bg.append(j(i("div", "hn-xu"), { x: 140, y: 51.5, w: 20.1, h: 14 })),
        m(bg, String(bc.price), "hn-vang hn-so", 165, 47.5, 120, 22),
        bg.append(j(i("div", "hn-ke"), { x: 10, y: 79.5, w: 281, h: 1 })),
        v(bg, "Năng lực", 10, 90, 130),
        v(bg, "Hiệu quả", 160, 90, 130),
        bh(a0.skill(bc.skill1), !1, 10, 122),
        bh(a0.skill(bc.skill2), !1, 80, 122),
        bh(a0.item(bc.good1), !0, 160, 122),
        bh(a0.item(bc.good2), !0, 230, 122),
        h({
          chu: a1("#购买"),
          kieu: "nho",
          x: 10,
          y: 192,
          w: 281,
          h: 40,
          vao: bg,
          khe: { y: 10 },
          onBam: () => ak(bc),
        }),
        bg
      );
    }
    ((K.setShop = (bc) => {
      let bd = [...bc].sort((be, bf) => be.id - bf.id);
      (o(bd.flatMap((be) => [be.id, be.good1, be.good2])),
        (am.noi.textContent = ""),
        (am.noi.style.height = Math.max(494, Math.ceil(bd.length / 3) * 252 - 10) + "px"),
        bd.forEach((be, bf) => am.noi.append(ao(be, 311 * (bf % 3), 252 * Math.floor(bf / 3)))),
        am.capNhat(!0));
    }),
      (K.openShop = () => {
        (a4(al), a0.send(882));
      }));
    let ap = null,
      aq = 0,
      ar = e({
        tieuDe: a1("#放入定情佩"),
        x: 421,
        y: 98,
        w: 444,
        h: 520,
        tieuDeW: 268,
        ten: "hn-win",
      });
    a3.push(ar);
    let as = c({
      x: 441,
      y: 138,
      w: 404,
      h: 330,
      thanh: { x: 379, y: 0, w: 25, h: 330 },
      vao: ar.el,
    });
    as.noi.classList.add("hn-luoi");
    let at = m(ar.el, "", "hn-do hn-giua hn-nhieu", 441, 470, 404, 27),
      au = (bc) => {
        let bd = y.game.items;
        return bd && bd.store && typeof bd.store.countOf == "function" ? bd.store.countOf(bc) : 0;
      };
    function av() {
      as.noi.textContent = "";
      let bc = [...a0.data.jades].sort((be, bf) => be.id - bf.id);
      (o(bc.map((be) => be.id)), (as.noi.style.height = Math.max(330, bc.length * 62) + "px"));
      let bd = 0;
      (bc.forEach((be, bf) => {
        let bg = au(be.id);
        bd += bg > 0 ? 1 : 0;
        let bh = a0.item(be.id),
          bi = j(
            i("div", "hn-dong" + (bg > 0 ? "" : " is-tat") + (be.id === aq ? " is-chon" : "")),
            { x: 0, y: 62 * bf, w: 370, h: 56 },
          ),
          bj = j(i("div", "hn-o"), { x: 8, y: 0, w: 56, h: 56 });
        (bj.append(s(bh, !0)),
          bi.append(bj),
          bi.append(
            j(i("div", "hn-t hn-vang hn-cat", bh ? bh.name : String(be.id)), {
              x: 76,
              y: 2,
              w: 200,
              h: 27,
            }),
          ),
          bi.append(
            j(i("div", "hn-t hn-cam hn-so", String(be.price)), { x: 76, y: 28, w: 200, h: 22 }),
          ),
          bi.append(j(i("div", "hn-t hn-ngoc hn-phai", "x" + bg), { x: 270, y: 14, w: 90, h: 27 })),
          bg > 0 &&
            ((bi.dataset.vlTap = "1"),
            bi.addEventListener("click", () => {
              ((aq = be.id), av());
            })),
          as.noi.append(bi));
      }),
        (at.textContent = bd > 0 ? "" : p(a1("#您需要先拥有一个定情玉佩以明心意"))),
        as.capNhat(!0));
    }
    (h({
      chu: a1("#确定"),
      kieu: "nho-vang",
      x: 441,
      y: 553,
      w: 190,
      h: 40,
      vao: ar.el,
      khe: { x: 10 },
      onBam: () => {
        if (!aq) {
          a0.notice(a1("WeddingLaunchProposal_Mediator#请先放入玉佩"));
          return;
        }
        let bc = ap,
          bd = aq;
        (ar.an(), bc && bc(bd));
      },
    }),
      h({
        chu: a1("#取消"),
        kieu: "nho",
        x: 655,
        y: 553,
        w: 190,
        h: 40,
        vao: ar.el,
        khe: { x: 10 },
        onBam: () => ar.an(),
      }),
      (K.pickJade = (bc) => {
        ((ap = bc), (aq = 0), av(), a4(ar));
      }));
    {
      let bc = y.game.items;
      bc &&
        typeof bc.onChange == "function" &&
        bc.onChange((bd) => {
          bd !== "defs" && ar.mo && av();
        });
    }
    let aw = e({
      tieuDe: a1("#离婚休书"),
      x: 321,
      y: 98,
      w: 644,
      h: 520,
      tieuDeW: 300,
      ten: "hn-win",
    });
    a3.push(aw);
    {
      let bd = aw.el;
      g({ x: 341, y: 136, w: 604, h: 380, vao: bd });
      let be = c({
        x: 361,
        y: 150,
        w: 584,
        h: 250,
        thanh: { x: 559, y: 0, w: 25, h: 250 },
        vao: bd,
      });
      (be.noi.classList.add("hn-slab"),
        be.noi.append(
          n(
            a1("LihunxiushuPanel#您希望解除当前的夫妻关系吗协议休书会向对方发出一纸休书需对方"),
            ["hn-c-do", "hn-c-vang", "", "", "", "hn-c-vang", "", "", "hn-c-vang", "", ""],
            "",
          ),
        ));
      let bf = (bg, bh) =>
        t(
          y.ui,
          [n(a1(bg), ["wd-c-red"]).textContent],
          [
            { label: a1("#确定"), run: bh },
            { label: a1("#取消"), run: () => {} },
          ],
        );
      (h({
        chu: a1("LihunxiushuPanel#发送协议休书"),
        kieu: "to",
        x: 351,
        y: 432,
        w: 190,
        h: 65,
        vao: bd,
        khe: { x: 10 },
        onBam: () =>
          bf("WeddingTeam_Mediator#您希望向对方发送休书", () => {
            (a0.send(895, (bg) => bg.u8(0)), aw.an());
          }),
      }),
        h({
          chu: a1("LihunxiushuPanel#立即强制离婚"),
          kieu: "vang",
          x: 551,
          y: 432,
          w: 190,
          h: 65,
          vao: bd,
          khe: { x: 10 },
          onBam: () =>
            bf("WeddingTeam_Mediator#您希望花费200万铜币与对方立即离婚", () => {
              (a0.send(895, (bg) => bg.u8(1)), aw.an());
            }),
        }),
        h({
          chu: a1("#取消"),
          kieu: "to",
          x: 751,
          y: 432,
          w: 190,
          h: 65,
          vao: bd,
          khe: { x: 10 },
          onBam: () => aw.an(),
        }),
        (K.divorce.open = () => {
          (a4(aw), be.capNhat(!0));
        }),
        (K.divorce.close = () => aw.an()),
        (K.divorce.isOpen = () => aw.mo));
    }
    let ax = e({
      tieuDe: a1("#新增轻语"),
      x: 381,
      y: 148,
      w: 524,
      h: 400,
      tieuDeW: 300,
      ten: "hn-win",
    });
    a3.push(ax);
    {
      let bg = ax.el;
      m(bg, p(a1("XinzengxinyuPanel#您要对TA说")), "hn-cam", 411, 215, 464, 27);
      let bh = i("textarea", "hn-nhap");
      (j(bh, { x: 411, y: 250, w: 464, h: 150 }),
        (bh.maxLength = 200),
        bh.addEventListener("keydown", (bi) => bi.stopPropagation()),
        bg.append(bh),
        h({
          chu: a1("XinzengxinyuPanel#新增"),
          kieu: "vang",
          x: 441,
          y: 460,
          w: 150,
          h: 65,
          vao: bg,
          khe: { x: 20 },
          onBam: () => {
            let bi = bh.value.trim().slice(0, 200);
            (bi && a0.send(891, (bj) => bj.u8(1).str(bi)), (bh.value = ""), ax.an());
          },
        }),
        h({
          chu: a1("#取消"),
          kieu: "to",
          x: 691,
          y: 460,
          w: 150,
          h: 65,
          vao: bg,
          khe: { x: 20 },
          onBam: () => ax.an(),
        }),
        (K.whisper.show = () => {
          ((bh.value = ""), a4(ax));
        }),
        (K.whisper.close = () => ax.an()),
        (K.whisper.isOpen = () => ax.mo));
    }
    let ay = 0,
      az = e({
        tieuDe: a1("#定情玉佩更换"),
        x: 321,
        y: 58,
        w: 644,
        h: 600,
        tieuDeW: 327,
        ten: "hn-win",
      });
    a3.push(az);
    let aA = [361, 446, 516, 616, 686],
      aB = null,
      aC = null;
    {
      let bi = az.el;
      (g({ x: 341, y: 96, w: 604, h: 460, vao: bi }),
        m(bi, p(a1("YupeiSwapPanel#当前玉佩的定情佩为")), "hn-vang", 361, 112, 584, 27),
        (aB = a5(bi, aA, 148, !0)),
        m(bi, p(a1("YupeiSwapPanel#您希望将定情佩更换为")), "hn-vang", 361, 232, 584, 27),
        (aC = a5(bi, aA, 268, !0)),
        m(
          bi,
          p(a1("YupeiSwapPanel#原玉佩将一分为二由双方各执一份留作纪念")),
          "hn-slab hn-xanh hn-nhieu",
          361,
          354,
          584,
          100,
        ));
      let bj = (bk, bl, bm) =>
        h({
          chu: bk,
          kieu: "nho",
          x: bl,
          y: 500,
          w: 140,
          h: 40,
          vao: bi,
          khe: { x: 8 },
          onBam: bm,
        });
      (bj(a1("YupeiSwapPanel#放入定情佩"), 361, () =>
        K.pickJade((bk) => a0.send(893, (bl) => bl.u8(1).i32(bk))),
      ),
        bj(a1("YupeiSwapPanel#购买定情佩"), 513, () => K.openShop()),
        bj(a1("YupeiSwapPanel#开始更换"), 665, () => {
          if (!ay) {
            a0.notice(a1("WeddingTeam_Mediator#请先放入高级玉佩"));
            return;
          }
          a0.send(893, (bk) => bk.u8(2).i32(ay));
        }),
        bj(a1("YupeiSwapPanel#取回原配"), 817, () => a0.send(893, (bk) => bk.u8(3).i32(0))),
        (K.swap.show = () => {
          ((ay = 0), aC.dat(null), a4(az), a0.send(893, (bk) => bk.u8(0).i32(0)));
        }),
        (K.swap.close = () => az.an()),
        (K.swap.isOpen = () => az.mo));
    }
    ((K.setSwap = (bk, bl) => {
      bk === 0
        ? aB.dat(a0.jadeParts(bl))
        : bk === 1
          ? ((ay = bl), aC.dat(a0.jadeParts(bl)))
          : bk === 2 && ((ay = 0), aC.dat(null), az.mo && a0.send(893, (bm) => bm.u8(0).i32(0)));
    }),
      (K.closeAll = () => {
        a2.closeAll();
        for (let bk of a3) bk.an();
        ae = 0;
      }),
      (K.anyOpen = () => a2.anyOpen() || a3.some((bk) => bk.mo)));
  }
}
export { qn as dung };
