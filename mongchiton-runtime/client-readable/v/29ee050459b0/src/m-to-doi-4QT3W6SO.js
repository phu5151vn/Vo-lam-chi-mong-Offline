import { c } from "./chunk-2JZK73XR.js";
import { b as d } from "./chunk-C3SWOQQJ.js";
import { g as e } from "./chunk-4SVFHYZU.js";
import "./chunk-JXYCFMD2.js";
import { c as f } from "./chunk-6W54ZZM5.js";
import {
  $ as g,
  A as h,
  G as i,
  I as j,
  M as k,
  P as l,
  R as m,
  Z as n,
  _ as q,
  aa as r,
  ba as s,
  e as t,
  g as u,
  n as v,
  r as w,
  s as x,
  v as z,
  w as A,
  z as B,
} from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { d as C, f as D, j as E, k as F, m as H, n as J } from "./chunk-HCJOOFOD.js";
import { g as K, i as L, j as M, k as N } from "./chunk-VJR4JA7L.js";
import { a as O } from "./chunk-5CGN6LVN.js";
import "./chunk-4GUBAJLP.js";
import "./chunk-MOHWK6DE.js";
import { b as Q } from "./chunk-RASGG3N6.js";
import "./chunk-WKYB46DC.js";
import "./chunk-M7UMLH45.js";
import "./chunk-MCIXRWYT.js";
import "./chunk-NYJIBZMS.js";
import "./chunk-FMDU6NXA.js";
import "./chunk-OB2HLUMW.js";
import "./chunk-Q6UOY3MJ.js";
import "./chunk-7ANFNOD6.js";
import "./chunk-WYDR25XF.js";
import "./chunk-4STKYQAT.js";
import "./chunk-FFIQRTQH.js";
import "./chunk-F5NKVFOB.js";
import "./chunk-Y4HCLIUF.js";
import { g as R } from "./chunk-XJZTMF5B.js";
import { a as S, b as T, c as U, d as V, e as W } from "./chunk-VUCO5WI4.js";
import { c as X } from "./chunk-OIG7TE4W.js";
import { a as Y } from "./chunk-7VKXULTS.js";
import "./chunk-G4B32ENP.js";
import { a as Z, e as a0 } from "./chunk-6FNWBOG3.js";
import "./chunk-U2XBSUAT.js";
import "./chunk-2RNPHYRH.js";
import "./chunk-KBIIUWAQ.js";
import "./chunk-NYNBJRZB.js";
import "./chunk-VJNV44KA.js";
import "./chunk-ASOPM3FN.js";
import "./chunk-QMGGJAR7.js";
import "./chunk-NR7G7JTR.js";
import "./chunk-TALRHGFH.js";
import "./chunk-ZSJPWQZ5.js";
import "./chunk-PZ2RIQ5K.js";
import "./chunk-SQGTAHHV.js";
import "./chunk-6XJ2E2W6.js";
import "./chunk-HROAJWRT.js";
import "./chunk-UHNAHVYH.js";
import "./chunk-KWP3NJEU.js";
import "./chunk-PI46AC43.js";
import "./chunk-77CHULEZ.js";
import "./chunk-NOBUJN2N.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import "./chunk-OHRQIGPL.js";
import "./chunk-QFW2SN56.js";
import "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import { x as a1 } from "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-5LYL4IQS.js";
import "./chunk-WOT6VMZA.js";
var yn = 1.6,
  we = (() => {
    let a2 = {};
    for (let a3 = 0; a3 < 6; a3++)
      ((a2[1 + a3] = [305.7, 100.2 + 72 * a3]), (a2[7 + a3] = [598.2, 100.2 + 72 * a3]));
    return ((a2[13] = [452.2, 460.2]), (a2[16] = [524.2, 460.2]), (a2[14] = [344.2, 532.2]), a2);
  })(),
  xe = 481,
  Le = 440,
  Me = 5,
  me = 6,
  be = 450,
  Pe = {
    purple: "hn-c-tim",
    orange: "hn-c-vang",
    green: "hn-c-xanh",
    blue: "hn-c-lam",
    yellow: "hn-c-vang",
    white: "",
    red: "hn-c-do",
  };
function de(a2, a3, a4) {
  (a2.addStyle("css/m/thuoc-tinh.css"), a2.addStyle("css/m/hon-nhan.css"));
  let a5 = a2.game.weddingM,
    a6 = a5.api,
    a7 = a6.t,
    a8 = (b5) =>
      String(b5 || "")
        .replace(/\s+/g, "\x20")
        .trim(),
    a9 = v().hit / 40,
    aa = q({ vao: a3, ten: "mtd-kd-cuon" });
  ((a3.vs = aa.vs), (a3.capNhat = () => aa.capNhat(!0)));
  let ab = g("hn-kd-luoi", "", aa.noi);
  typeof ResizeObserver == "function" && new ResizeObserver(() => aa.capNhat(!0)).observe(ab);
  let ac = (b5, b6) => g("mk-kd-tieu hn-kd-tieu", b5, b6),
    ad = w("div", "mtd-trang-pc hn-trai-pc hidden");
  (ad.append(a4), a3.append(ad));
  let af = g("hn-huong", "", ab),
    ag = (...b5) => b5.map((b6) => Pe[b6]),
    ah = (b5, b6) => {
      let b7 = g("mk-kd-cot hn-kd-cot", "", af);
      ac(b5, b7);
      let b8 = g("hn-slab", "", b7);
      return (b8.append(b6), b8);
    };
  (ah(
    "Hướng dẫn kết hôn",
    K(
      a7("MyConsort#选择一个您心仪的另一半"),
      ag("purple", "purple", "purple", "purple", "purple", "orange", "orange"),
      "",
    ),
  ),
    ah(
      "Lợi ích nhận được",
      J(
        K(
          a7("MyConsort#和合双修"),
          ag(
            "green",
            "green",
            "green",
            "green",
            "orange",
            "orange",
            "orange",
            "orange",
            "orange",
            "blue",
            "blue",
            "blue",
          ),
          "",
        ),
      ),
    ));
  let ai = g("hn-ban-doi hidden", "", ab),
    aj = g("mk-kd-cot hn-kd-cot hn-kd-phai", "", ab),
    ak = (b5) => f({ co: 46 * a9, vao: b5 });
  ac("Võ học Phu Thê", aj);
  let al = g("hn-kd-o", "", aj),
    am = [0, 1, 2, 3].map(() => ak(al)),
    ao = g("mk-kd-hang", "", aj);
  g("mk-kd-tieu hn-kd-tieu mk-kd-gian", "Lời thì thầm", ao);
  let ap = r({
      chu: a8(a7("MyConsort#新增轻语")),
      vao: ao,
      onBam: () => a6.send(891, (b5) => b5.u8(0)),
    }),
    aq = { noi: g("hn-tham-ds", "", aj) },
    ar = g("mk-kd-hang hn-kd-ngoc", "", aj),
    as = g("mk-kd-cot", "", ar);
  ac("Ngọc bội", as);
  let at = [ak(g("hn-kd-o", "", as))],
    au = g("mk-kd-cot", "", ar);
  ac("Năng lực", au);
  let av = g("hn-kd-o", "", au);
  (at.push(ak(av), ak(av), ak(av)), at[1].el.classList.add("hn-o-an"));
  let aw = g("hn-kd-nut", "", aj),
    ax = (b5, b6) => r({ chu: b5, vao: aw, onBam: b6 }),
    ay = ax(a8(a7("MyConsort#更换玉佩")), () => a5.panels.swap.show()),
    az = ax(a8(a7("MyConsort#一纸休书")), () => a5.panels.divorce.open()),
    aA = ax(a8(a7("#TA的资料")), () => {
      let b5 = a6.state.info && a6.state.info.spouse;
      b5 && a2.game.look && a2.game.look.open(b5.id);
    }),
    aB = ax(a8(a7("MyConsort#举办婚宴")), () => a2.bus.emit("feast:open")),
    aC = ax(a8(a7("MyConsort#TA的武功")), () => {}),
    aD = ax("Hồng bao", () => {
      let b5 = a2.game.feast && a2.game.feast.panels();
      b5 && b5.gifts.toggle();
    }),
    aE = { node: null, at: 0 };
  function aF(b5, b6) {
    b5.addEventListener("click", () => {
      let b7 = performance.now();
      aE.node === b5 && b7 - aE.at < be
        ? ((aE = { node: null, at: 0 }), b6())
        : (aE = { node: b5, at: b7 });
    });
  }
  function aG(b5) {
    let b6 = a2.game.skills;
    b6 && typeof b6.useSongPhi == "function" ? b6.useSongPhi(b5) : a6.send(897, (b7) => b7.i32(b5));
  }
  function aH(b5, b6, b7, b8 = null) {
    let b9 = N(b6, b7, b8);
    return (
      b9.classList.add("hn-slot"),
      b5.el.querySelectorAll(".hn-slot").forEach((ba) => ba.remove()),
      b5.datDo({}),
      b5.el.append(b9),
      b9
    );
  }
  function aI() {
    let b5 = a6.state.self.skills.filter((b6) => {
      let b7 = a6.skill(b6);
      return !b7 || b7.wugongType === Me;
    });
    am.forEach((b6, b7) => {
      b6.el.querySelectorAll(".hn-slot").forEach((bb) => bb.remove());
      let b8 = b5[b7];
      if (b8 === void 0) return;
      let b9 = a6.skill(b8),
        ba = aH(b6, b9, !1);
      b9 && b9.useway === 1 && b9.wugongType === me
        ? aF(ba, () => aG(b8))
        : a2.game.coupleSkill &&
          a2.game.coupleSkill.has(b8) &&
          aF(ba, () => a2.game.coupleSkill.cast(b8));
    });
  }
  function aJ(b5) {
    if ((at.forEach((b7) => b7.el.querySelectorAll(".hn-slot").forEach((b8) => b8.remove())), !b5))
      return;
    let b6 = a6.state.self;
    (L([b6.jade]),
      aH(at[0], a6.item(b6.jade), !0, M(b6)),
      [...b6.skills]
        .sort((b7, b8) => b8 - b7)
        .map((b7) => a6.skill(b7))
        .filter((b7) => b7 && b7.wugongType === me)
        .slice(0, 2)
        .forEach((b7, b8) => {
          let b9 = aH(at[2 + b8], b7, !1);
          b7.useway === 1 && aF(b9, () => aG(b7.id));
        }));
  }
  function aK() {
    aq.noi.textContent = "";
    for (let b5 of a6.state.whispers) {
      let b6 = w("div", "hn-tham"),
        b7 = b5.who === 1 ? a7("XinzengqingyuListRender#您说") : a7("XinzengqingyuListRender#TA说"),
        b8 = w("div", "hn-tham-dau");
      (b8.append(
        w("span", "hn-c-lam", "[" + H(b5.at) + "]\x20"),
        w("span", "hn-c-vang", a8(b7) + ":"),
      ),
        b6.append(b8, w("div", "hn-tham-chu hn-c-lam", b5.text)));
      let b9 = w("button", "hn-tham-xoa", "+");
      ((b9.type = "button"),
        b9.setAttribute("aria-label", "Xóa"),
        b9.addEventListener("click", (ba) => {
          (ba.stopPropagation(),
            R(
              a2.ui,
              [
                K(a7("WeddingTeam_Mediator#您希望删除轻语"), ["wd-c-red"]).textContent,
                b5.text.slice(0, 30),
              ],
              [
                { label: a7("#确定"), run: () => a6.send(891, (bb) => bb.u8(2).i32(b5.id)) },
                { label: a7("#取消"), run: () => {} },
              ],
            ));
        }),
        b6.append(b9),
        aq.noi.append(b6));
    }
    aa.capNhat(!0);
  }
  let aL = null,
    aM = (b5) =>
      a0(a7(b5), Z.BLUE20).lines.map((b6) =>
        b6
          .map((b7) => b7.t)
          .join("")
          .split(/\s{2,}/)
          .map((b7) => b7.trim().replace(/[:：]\s*$/, ""))
          .filter(Boolean),
      ),
    aN = aM("MyConsort#配偶详细标题"),
    aO = aM("MyConsort#武功境界").flat(),
    aP = g("hn-nv-khung", "", ai),
    aQ = g("mk-kd-cot hn-kd-cot", "", ai),
    aR = g("hn-nv-goc", "", aP);
  aR.append(x(w("div", "hn-i hn-i-pn-nv"), { x: 301, y: 97, w: 360, h: 495 }));
  let aS = x(w("div", "mnv-hinh"), { x: xe - 115 * yn, y: Le - 260 * yn, w: 0, h: 0 });
  aS.style.transform = "scale(" + yn + ")";
  let aT = x(w("div", "hn-trang-bi"), { x: 0, y: 0, w: 0, h: 0 });
  aR.append(aS, aT);
  let aU = () => {
    let b5 = Math.min(aP.clientWidth / 360, 1.15);
    b5 > 0 &&
      ((aP.style.height = 495 * b5 + "px"),
      (aR.style.transform = "scale(" + b5 + ") translate(-301px, -97px)"));
  };
  typeof ResizeObserver == "function" && new ResizeObserver(aU).observe(aP);
  let aV = e(),
    aW = l({ x: 534, y: 151, cap: 1, vao: aR });
  ((aW.el.dataset.vlTap = "1"),
    A(aW.el, 58, 57, { y: 6 }),
    aW.el.addEventListener("click", () => aL && aV.hien(aL.star.counts)));
  let aX = (b5, b6, b7, b8 = !0) => {
      let b9 = g("hn-kd-dong" + (b8 ? " mnv-dong" : ""), "", b5);
      if ((g("mk-kd-nhan mnv-ngoc hn-kd-nhan", b6, b9), !b7)) {
        let bc = g("mk-kd-so hn-kd-gt", "", b9);
        return {
          datChu: (bd) => {
            bc.textContent = bd;
          },
        };
      }
      let ba = s({ vao: b9 }),
        bb = g("mk-kd-so hn-kd-gt", "", b9);
      return {
        thanh: {
          datGiaTri: (bd, bf) => {
            (ba.datGiaTri(bd, bf), (bb.textContent = bf > 0 ? Q(bd) + "/" + Q(bf) : ""));
          },
        },
        el: ba.el,
        datChu: () => {},
      };
    },
    aY = (b5, b6) => (ac(b5, aQ).classList.add("mk-muc-chu"), b6.map(([b7, b8]) => aX(aQ, b7, b8))),
    aZ = aY("Thông tin", [
      [(aN[0] || [])[2] || "Phái"],
      [Y["帮派"]],
      [(aN[1] || [])[1] || Y["配偶"]],
      [(aN[1] || [])[2] || "Thành tựu"],
      [Y["当前经验"], 1],
      [Y["需要真气"], 1],
    ]),
    b0 = aY("Chỉ số", [
      [Y["攻　　击"]],
      [Y["防　　御"]],
      [Y["暴　　击"]],
      [Y["闪　　避"]],
      [Y["攻击速度"]],
      [Y["移动速度"]],
      [aO[0] || "Võ học", 1],
      [aO[1] || "Kinh mạch", 1],
      [aO[2] || "Cảnh giới", 1],
    ]),
    b1 = ["hn-sl", "hn-nl", "hn-tl"].map((b5, b6) => {
      let b7 = aX(aQ, ["Sinh lực", "Nội lực", "Thể lực"][b6], 1, !1);
      return (b7.el.classList.add(b5), b7.thanh);
    });
  function b2() {
    let b5 = aL && aL.info;
    (aZ[0].datChu(b5 ? aL.partyValue.textContent : "", "chu"),
      aZ[1].datChu(b5 ? b5.guild : ""),
      aZ[2].datChu(b5 ? b5.spouse : ""),
      aZ[3].datChu(b5 ? String(b5.achieve) : ""),
      b5 && b5.level > 0 && !(b5.expNeed > 0)
        ? aZ[4].thanh.datGiaTri(1, 1)
        : aZ[4].thanh.datGiaTri(b5 ? b5.exp : 0, b5 ? b5.expNeed : 0),
      aZ[5].thanh.datGiaTri(b5 ? b5.qi : 0, b5 ? b5.qiMax : 0),
      [
        b5 && b5.atk,
        b5 && b5.def,
        b5 && b5.crit,
        b5 && b5.dodge,
        b5 && b5.attackSpeed,
        b5 && b5.moveSpeed,
      ].forEach((b6, b7) => b0[b7].datChu(b5 ? Q(b6) : "")),
      b0[6].thanh.datGiaTri(b5 ? b5.kungfu : 0, b5 ? b5.kungfuMax : 0),
      b0[7].thanh.datGiaTri(b5 ? b5.meridian : 0, b5 ? b5.meridianMax : 0),
      b0[8].thanh.datGiaTri(b5 ? b5.achieve : 0, b5 ? b5.achieveMax : 0),
      [
        ["hp", "maxHp"],
        ["mp", "mpMax"],
        ["pp", "ppMax"],
      ].forEach(([b6, b7], b8) =>
        b1[b8].datGiaTri(b5 ? Math.floor(b5[b6]) : 0, b5 ? Math.floor(b5[b7]) : 0),
      ),
      aW.datCap(X(aL ? aL.star.counts : []) + 1));
  }
  function b3() {
    let b5 = a5.consort && a5.consort.sheet;
    if (!(aL || !b5)) {
      ((aL = b5), aS.append(b5.flag.node, b5.figure.node));
      for (let [b6, b7] of b5.slotViews) {
        let b8 = we[b6];
        b8 &&
          ((b7.root.style.left = b8[0] + "px"),
          (b7.root.style.top = b8[1] + "px"),
          aT.append(b7.root));
      }
      (c(b5, "setInfo", b2), c(b5, "clear", b2), c(b5.star, "set", b2));
    }
  }
  function b4() {
    let b5 = a6.state.self,
      b6 = a6.state.info,
      b7 = b5.spouseId !== 0,
      b8 = b7 && b6 && b6.tag === 2 && b6.spouse;
    (af.classList.toggle("hidden", b7), ai.classList.toggle("hidden", !b7), b3(), b2());
    for (let b9 of [ap, ay, az]) b9.datTat(!b7);
    (aA.datTat(!(b8 && a2.game.look)),
      aC.datTat(!0),
      aB.datTat(!(b7 && a2.game.feast)),
      aD.datTat(!(b7 && a2.game.feast)),
      aI(),
      aJ(b7),
      aK(),
      aa.capNhat(!0));
  }
  return ((a5.thePhoiNgau = { render: b4, renderWhispers: aK }), b4(), { render: b4 });
}
var ce = 100,
  Tn = 14,
  re = 11,
  he = 7,
  le = [2.2, 1.6, 1, 0.8, 1.4],
  ue = [2, 1, 1.2],
  ke = [1.8, 1, 1.1, 1.4, 1.3],
  Cn = (a2) => String(a2 || "").trim();
function po(a2) {
  let a3 = a2.game && a2.game.teamM;
  if (!a3) return;
  a2.addStyle("css/m/to-doi.css");
  let { state: a4, actions: a5 } = a3,
    { bus: a6 } = a2,
    a7 = (bG, bH) => a2.socket.send(bG, bH),
    a8 = {},
    a9 = {};
  function aa(bG, bH) {
    let bI = (a8[bG] || 0) + 600 - Date.now();
    (clearTimeout(a9[bG]),
      bI <= 0
        ? ((a8[bG] = Date.now()), bH())
        : (a9[bG] = setTimeout(() => {
            ((a8[bG] = Date.now()), bH());
          }, bI)));
  }
  let ab = ["my", "teams", "players"],
    ac = n({
      tieuDe: "Đồng đội và Phu thê",
      ten: "mtd-win mtd-kd",
      the: ["Nhóm", "Nhóm gần", "Người chơi gần"],
      phai: !0,
      chamLai: !0,
      onChon: (bG) => bD(bG < ab.length ? ab[bG] : (bz[bG - ab.length] || {}).key),
      onDong: () => bF(),
    }),
    ad = (bG) => {
      let bH = g("mk-kd-cot mk-kd-gian mtd-pane hidden " + (bG || ""), "", ac.than),
        bI = g("mk-kd-cot mk-kd-gian mtd-nut-phai hidden", "", ac.phai);
      return ((bH.nutPhai = bI), bH);
    };
  function af(bG, bH, bI, bJ, bK) {
    let bL = g("mtd-dong-kd" + (bJ ? " is-chon" : "") + (bK ? "\x20" + bK : ""), "");
    return (
      (bL.style.gridTemplateColumns = bH.map((bM) => "minmax(0, " + bM + "fr)").join("\x20")),
      bI.forEach((bM, bN) => {
        let bO = g("mtd-o-kd mk-kd-mot" + (bN < bH.length - 1 ? " mtd-o-ke" : ""), "", bL);
        bM instanceof Node ? bO.append(bM) : (bO.textContent = bM);
      }),
      bG.append(bL),
      bL
    );
  }
  let ag = ad("mtd-kd-nhom"),
    ah = g("mk-kd-hang mtd-kd-dau", "", ag);
  g("mk-kd-xanh mk-kd-mot mk-kd-gian", "[Thêm 1 thành viên, đánh quái +5% EXP]", ah);
  let ai = g("mk-kd-nhan mk-kd-mot", "", ah);
  ai.append(w("span", "mk-kd-cam", Cn(O["MyTteam#当前队伍阵法"]) + "\x20"));
  let aj = w("span", "mk-kd-trang", C(0));
  (ai.append(aj),
    a6.on("formation:state", ({ name: bG }) => {
      aj.textContent = bG;
    }),
    r({ chu: O["MyTteam#阵法"], kieu: "vang", vao: ah, onBam: () => a6.emit("formation:open") }));
  let ak = q({ vao: ag, ten: "mtd-kd-cuon" }),
    al = g("mtd-pane-kd mtd-kd-luoi", "", ak.noi),
    am = 0,
    ao = "",
    ap = g("mk-kd-bang mk-kd-cot mtd-kd-tick", "", ak.noi),
    aq = [
      { kind: 3, key: "showPanel", label: "Hiện danh sách thành viên trong giao diện chính" },
      { kind: 2, key: "autoJoin", label: "Khi là đội trưởng, tự động cho phép gia nhập nhóm" },
      { kind: 1, key: "autoInvite", label: "Khi không có nhóm, tự động chấp nhận lời mời nhóm" },
    ];
  aq.forEach((bG) => {
    ((bG.tick = j({
      chu: bG.label,
      x: null,
      y: null,
      vao: ap,
      onDoi: () => {
        (bG.tick.datBat(!!a4[bG.key]), a7(428, (bH) => bH.u8(bG.kind).u8(a4[bG.key] ? 0 : 1)));
      },
    })),
      bG.tick.el.classList.add("mtd-tick"),
      bG.tick.el.querySelector(".mk-tick-chu").classList.add("mtd-bam"));
  });
  let ar = g("mk-kd-hang mtd-kd-loi-nhan", "", ag);
  g("mk-kd-nhan", "Lời nhắn", ar);
  let as = k({ x: null, y: null, w: null, h: null, toiDa: ce, vao: ar, onXong: () => at() });
  (as.el.classList.add("mk-kd-gian"),
    as.el.style.removeProperty("width"),
    as.el.style.removeProperty("height"),
    as.input.addEventListener("keydown", (bG) => bG.stopPropagation()));
  function at() {
    au.disabled || (a7(429, (bG) => bG.str(as.input.value.trim().slice(0, ce))), as.input.blur());
  }
  let au = r({ chu: "Chỉnh sửa", vao: ar, onBam: () => at() }),
    av = ag.nutPhai,
    aw = r({ chu: "Tạo nhóm", kieu: "vang", rong: !0, vao: av, onBam: () => a7(420) }),
    ax = r({
      chu: "Thêm",
      kieu: "vang",
      rong: !0,
      vao: av,
      onBam: () => {
        if (a4.full) {
          a5.notice("Nhóm của bạn đã đầy");
          return;
        }
        aF();
      },
    }),
    ay = r({
      chu: "Nhường đội trưởng",
      rong: !0,
      vao: av,
      onBam: () => {
        am && am !== a5.selfId() && a7(426, (bG) => bG.i32(am));
      },
    });
  ay.classList.add("mtd-kd-nut-dai");
  let az = r({
      chu: "Xin rời nhóm",
      rong: !0,
      vao: av,
      onBam: () => {
        if (am) {
          if (am === a4.leader) {
            a5.notice("Không thể khai trừ bản thân");
            return;
          }
          a7(425, (bG) => bG.i32(am));
        }
      },
    }),
    aA = r({
      chu: O["MyTteam#查看资料"],
      rong: !0,
      vao: av,
      onBam: () => {
        am && a6.emit("look:open", { id: am });
      },
    });
  g("mk-kd-gian", "", av);
  let aB = r({ chu: "Tự rời nhóm", rong: !0, vao: av, onBam: () => a7(424) });
  function aC(bG, bH) {
    let bI = bG && bG.id === am,
      bJ = g("mtd-the mk-kd-hang" + (bI ? " is-chon" : "") + (bG ? "" : " is-trong"), "");
    if (((bJ.dataset.slot = String(bH)), !bG)) return bJ;
    ((bJ.dataset.vlTap = "1"), g("mk-o mtd-kd-o", "", bJ).append(V("mtd-dau", bG.head, !1)));
    let bK = g("mk-kd-cot mk-kd-gian mtd-kd-tv", "", bJ);
    g("mk-kd-ten mk-kd-mot mtd-ten" + (bI ? " mtd-vang" : " mtd-ngoc"), bG.name, bK);
    let bL = g("mk-kd-hang", "", bK);
    (g("mk-kd-cam mk-kd-mot", "Cấp: ", bL).append(w("span", "mk-kd-trang", String(bG.level))),
      bG.id === a4.leader && g("mk-kd-xanh mtd-kd-nhan-dt", "ĐTrưởng", bL));
    let bM = !bG.sameMap || !bG.online;
    return (
      bM &&
        bG.id !== a5.selfId() &&
        bL.append(U("mtd-xa", S.aloof, bG.online ? "Ở xa" : "Rời mạng")),
      g(
        "mk-kd-cam mk-kd-mot mtd-ten" + (bM ? " is-xa" : ""),
        "【" + bG.sceneName + "】",
        bK,
      ).append(w("span", bM ? "" : "mk-kd-trang", "\x20" + bG.x + "," + bG.y)),
      g("mtd-kd-phai-o", "", bJ).append(W("mtd-phai", bG.party)),
      bJ.addEventListener("click", () => {
        ((am = bG.id), aD());
      }),
      bJ
    );
  }
  function aD() {
    let bG = a5.selfId(),
      bH = a4.isLeader(bG);
    a4.member(am) || (am = 0);
    let bI = [];
    for (let bK = 0; bK < he; bK++) bI.push(aC(a4.members[bK], bK));
    al.replaceChildren(...bI);
    let bJ = a4.members.map((bL) => (bL ? bL.id : 0)).join(",");
    (ak.capNhat(bJ === ao), bJ !== ao && (ak.noi.parentElement.scrollTop = 0), (ao = bJ));
    for (let bL of aq) bL.tick.datBat(!!a4[bL.key]);
    (document.activeElement !== as.input && as.datGiaTri(a4.declare),
      aw.classList.toggle("hidden", a4.inTeam));
    for (let bM of [aB, ax, ay, az, aA]) bM.classList.toggle("hidden", !a4.inTeam);
    (aA.datTat(am === 0),
      au.datTat(!bH),
      ax.datTat(!bH),
      ay.datTat(!(bH && am !== 0 && am !== bG)),
      az.datTat(!(bH && am !== 0)));
  }
  let aE = null;
  function aF() {
    aE && aE.huy();
    let bG = 385,
      bH = h({
        tieuDe: "Thông báo",
        w: bG,
        h: 283,
        tieuDeW: 202,
        hoaVan: !1,
        ten: "mk-hop-hoi",
        onDong: () => bM(!1),
      });
    ((aE = bH),
      (bH.el.dataset.stack = "modal"),
      (bH.el.style.zIndex = "54"),
      bH.el.insertBefore(w("div", "mk-che"), bH.el.firstChild));
    let bI = x(w("div", "mk-bang"), { x: bH.x + 20, y: bH.y + 39, w: bG - 40, h: 149 });
    bI.append(
      x(w("div", "mtd-t mtd-vang mtd-giua", "Nhập tên người chơi muốn mời"), {
        x: 0,
        y: 25,
        w: bG - 40,
        h: 27,
      }),
    );
    let bJ = k({
      x: 20,
      y: 70,
      w: bG - 80,
      h: Math.max(46, Math.round(v().hit * 0.9)),
      toiDa: Tn,
      goiY: "Nhập tên người chơi",
      vao: bI,
      onXong: () => bM(!0),
    });
    (bJ.input.addEventListener("keydown", (bN) => bN.stopPropagation()), bH.them(bI));
    let bK = bH.y + 198;
    (bH.them(i({ kieu: "to", chu: "Mời", x: bH.x + 20.5, y: bK, w: 150, onBam: () => bM(!0) })),
      bH.them(
        i({
          kieu: "to",
          chu: "Hủy",
          x: bH.x + bG - 20.5 - 150,
          y: bK,
          w: 150,
          onBam: () => bM(!1),
        }),
      ));
    let bL = !1;
    function bM(bN) {
      if (bL) return;
      ((bL = !0), bH.huy(), (aE = null));
      let bO = bJ.input.value.trim();
      bN && bO && a5.inviteName(bO);
    }
    (bH.hien(), bJ.input.focus());
  }
  function aG(bG, bH) {
    let bI = 1,
      bJ = 1,
      bK = g("mk-kd-hang mtd-kd-trang", "", bG),
      bL = (bS) => () => bH(Math.max(1, Math.min(bS(), Math.max(bJ, 1)))),
      bM = (bS, bT, bU) => {
        let bV = z(w("button", "mk-kd-mui " + bS));
        return (
          (bV.type = "button"),
          bV.setAttribute("aria-label", bU),
          bV.addEventListener("click", bT),
          bK.append(bV),
          bV
        );
      },
      bN = r({ chu: "Đầu", vao: bK, onBam: bL(() => 1) }),
      bO = bM(
        "is-trai",
        bL(() => bI - 1),
        "Trang trước",
      ),
      bP = g("mk-kd-so mtd-kd-so-trang", "0/0", bK),
      bQ = bM(
        "is-phai",
        bL(() => bI + 1),
        "Trang sau",
      ),
      bR = r({ chu: "Cuối", vao: bK, onBam: bL(() => bJ) });
    return {
      get page() {
        return bI;
      },
      set(bS, bT) {
        ((bI = bS),
          (bJ = bT),
          (bP.textContent = (bT > 0 ? bS : 0) + "/" + bT),
          bN.datTat(!(bS > 1)),
          (bO.disabled = !(bS > 1)),
          (bQ.disabled = !(bS < bT)),
          bR.datTat(!(bS < bT)));
      },
    };
  }
  let aH = ad("mtd-kd-gan"),
    aI = q({ vao: aH, ten: "mtd-kd-cuon" });
  (g("mk-kd-tieu mtd-kd-tieu", "Danh sách nhóm cùng bản đồ", aI.noi),
    af(aI.noi, le, ["Tuyên ngôn", "Đội trưởng", "Cấp TB", "SL", "Trận pháp"], !1, "mtd-dong-dau"));
  let aJ = g("mk-kd-cot mtd-kd-ds", "", aI.noi);
  (g("mk-kd-tieu mtd-kd-tieu", "Danh sách thành viên", aI.noi),
    af(aI.noi, ue, ["Thành viên", "Cấp", "Phái"], !1, "mtd-dong-dau"));
  let aK = g("mk-kd-cot mtd-kd-ds", "", aI.noi),
    aL = aG(aH, (bG) => aR(bG));
  r({ chu: "Cập nhật", rong: !0, vao: aH.nutPhai, onBam: () => aR(aL.page) });
  let aM = r({
      chu: "Xin vào",
      kieu: "vang",
      rong: !0,
      to: !0,
      vao: aH.nutPhai,
      onBam: () => {
        aN && a7(423, (bG) => bG.i32(aN));
      },
    }),
    aN = 0,
    aO = [],
    aP = a4.maxSlot,
    aQ = new Map();
  a6.on("formation:teams", ({ teams: bG }) => {
    ((aQ = bG), aT());
  });
  function aR(bG) {
    aa("teams", () => a7(431, (bH) => bH.u16(bG)));
  }
  function aS(bG) {
    ((aN = bG), aK.replaceChildren(), aT(), bG && aa("view", () => a7(433, (bH) => bH.i32(bG))));
  }
  function aT() {
    (aJ.replaceChildren(),
      aO.slice(0, re).forEach((bG) => {
        let bH = af(
          aJ,
          le,
          [bG.declare, bG.leaderName, String(bG.level), bG.count + "/" + aP, C(aQ.get(bG.id) || 0)],
          bG.id === aN,
          "mtd-dong-nhom",
        );
        ((bH.dataset.vlTap = "1"), bH.addEventListener("click", () => aS(bG.id)));
      }),
      aM.datTat(aN === 0),
      aI.capNhat(!0));
  }
  function aU(bG) {
    ((aO = bG.teams),
      (aP = bG.maxSlot),
      (aQ = new Map()),
      aL.set(bG.page, bG.pages),
      aS(aO.length > 0 ? aO[0].id : 0));
  }
  function aV(bG) {
    bG.teamId === aN &&
      (aK.replaceChildren(),
      bG.members.slice(0, he).forEach((bH) => {
        af(aK, ue, [bH.name, String(bH.level), T(bH.party)], !1, "mtd-dong-tv");
      }),
      aI.capNhat(!0));
  }
  let aW = ad("mtd-kd-nguoi"),
    aX = g("mk-kd-hang", "", aW);
  g("mk-kd-nhan mk-kd-mot", "Tìm người chơi chưa có nhóm cùng bản đồ:", aX);
  let aY = k({ x: null, y: null, w: null, h: null, toiDa: Tn, vao: aX, onXong: () => ba(1) });
  (aY.el.classList.add("mk-kd-gian", "mtd-kd-tim"),
    aY.el.style.removeProperty("width"),
    aY.el.style.removeProperty("height"),
    aY.input.addEventListener("keydown", (bG) => bG.stopPropagation()));
  let aZ = q({ vao: aW, ten: "mtd-kd-cuon" });
  af(
    aZ.noi,
    ke,
    ["Tên người chơi", "Đẳng cấp", "Môn phái", "Bang hội", "Phối ngẫu"],
    !1,
    "mtd-dong-dau mtd-dong-ng",
  );
  let b0 = g("mk-kd-cot mtd-kd-ds", "", aZ.noi),
    b1 = aG(aW, (bG) => ba(bG)),
    b2 = r({
      chu: "Xem thông tin",
      rong: !0,
      vao: aW.nutPhai,
      onBam: () => {
        b4 && a6.emit("look:open", { id: b4 });
      },
    });
  r({ chu: "Cập nhật", rong: !0, vao: aW.nutPhai, onBam: () => ba(b1.page) });
  let b3 = r({
      chu: "Mời nhóm",
      kieu: "vang",
      rong: !0,
      to: !0,
      vao: aW.nutPhai,
      onBam: () => {
        b4 && a5.invite(b4);
      },
    }),
    b4 = 0,
    b5 = [];
  function b6(bG, bH) {
    return {
      1: () => a6.emit("social:whisper", { name: bH }),
      2: () => a6.emit("look:open", { id: bG }),
      3: () => a6.emit("social:add-friend", { id: bG, name: bH }),
      4: () => a6.emit("trade:request", { id: bG }),
      5: () => a5.invite(bG),
      6: () => a6.emit("guild:invite-player", { id: bG, name: bH }),
      7: () => a6.emit("stall:view", { id: bG }),
      8: () => a6.emit("social:send-flower", { id: bG, name: bH }),
      9: () => a6.emit("wedding:propose", { id: bG }),
    };
  }
  function b7(bG, bH) {
    let bI = b6(bG.id, bG.name),
      bJ = Object.fromEntries(
        [...E["OtherPlayer#xml数据"].matchAll(/label="([^"]*)" id="(\d+)"/g)].map(([, bL, bM]) => [
          bM,
          bL,
        ]),
      ),
      bK = [
        [2, 4, 3, 5, 1],
        [6, 8, 9, 7, 10],
      ].map((bL) =>
        bL.filter((bM) => bJ[bM]).map((bM) => ({ chu: bJ[bM], onBam: bI[bM] || (() => {}) })),
      );
    b9(bH, bK);
  }
  function b8(bG, bH) {
    let bI = b6(bG.id, bG.name),
      bJ = Object.fromEntries(F),
      bK = [
        [1, 2, 3, 4],
        [6, 7, 8],
      ].map((bL) => bL.map((bM) => ({ chu: E[bJ[bM]], onBam: bI[bM] })));
    b9({ x: bH.clientX, y: bH.clientY }, bK);
  }
  function b9(bG, bH) {
    let bI = v().hit / 40,
      bJ = 112 * bI,
      bK = 8 * bI,
      bL = 40 * bI,
      bM = 6 * bI,
      bN = 3.4,
      bO = B({ ten: "mk-lop-thuc-don", z: 58 });
    bO.dataset.stack = "none";
    let bP = () => bO.remove(),
      bQ = w("div", "mk-che");
    (bQ.addEventListener("pointerdown", (c0) => {
      (c0.preventDefault(), bP());
    }),
      bO.append(bQ));
    let bR = (c0) => 2 * bM + c0 * bL,
      bS = Math.max(...bH.map((c0) => bR(c0.length))),
      bT = v(),
      bU = bG && bG.x ? { ...t(bT, bG.x, bG.y), w: 0, h: 0 } : { x: 640, y: 360, w: 0, h: 0 },
      bV = u(bU, { w: 2 * bJ + bK + 2 * bN, h: bS + 2 * bN }, { ex: bT.ex, ey: bT.ey }),
      bW = t(bT, 0, 0),
      bX = t(bT, window.innerWidth, window.innerHeight),
      bY = (c0, c1, c2) => Math.max(c1, Math.min(c2, c0)),
      bZ = {
        x: bY(bV.x + bN, bW.x + bN, bX.x - bN - (2 * bJ + bK)),
        y: bY(bV.y + bN, bW.y + bN, bX.y - bN - bS),
      };
    bH.forEach((c0, c1) => {
      let c2 = x(w("div", "mk-hop-sang mtd-tdon"), {
        x: bZ.x + c1 * (bJ + bK),
        y: bZ.y,
        w: bJ,
        h: bR(c0.length),
      });
      (c0.forEach((c3, c4) => {
        let c5 = w("button", "mtd-tdon-muc");
        ((c5.type = "button"),
          c5.append(w("span", "", c3.chu)),
          x(c5, { x: bM, y: bM + c4 * bL, w: bJ - 2 * bM, h: bL }),
          z(c5),
          c5.addEventListener("click", () => {
            (bP(), c3.onBam());
          }),
          c2.append(c5));
      }),
        bO.append(c2));
    });
  }
  function ba(bG) {
    aa("players", () => a7(432, (bH) => bH.u16(bG).str(aY.input.value.trim().slice(0, Tn))));
  }
  function bb() {
    (b0.replaceChildren(),
      b5.slice(0, re).forEach((bG) => {
        let bH = w("span", bG.mate !== "" && !bG.mateOnline ? "mtd-roi-mang" : "", bG.mate);
        if (!bG.mate) {
          let [bJ] = a0(E["OtherPlayer#未婚"]).lines[0];
          bH.textContent = bJ.t;
        }
        let bI = af(
          b0,
          ke,
          [bG.name, String(bG.level), T(bG.party), bG.guild, bH],
          bG.id === b4,
          "mtd-dong-ng",
        );
        ((bI.dataset.vlTap = "1"),
          bI.addEventListener("click", (bK) => {
            ((b4 = bG.id),
              bb(),
              !(
                bH.contains(bK.target) ||
                (bK.target instanceof Element && bK.target === bH.parentElement)
              ) || !bG.mate
                ? b7(bG, { x: bK.clientX, y: bK.clientY })
                : bG.mateOnline &&
                  b7({ id: bG.mateId, name: bG.mate }, { x: bK.clientX, y: bK.clientY }));
          }));
      }),
      b3.datTat(b4 === 0),
      b2.datTat(b4 === 0),
      aZ.capNhat(!0));
  }
  function bc(bG) {
    ((b5 = bG.players), b5.some((bH) => bH.id === b4) || (b4 = 0), b1.set(bG.page, bG.pages), bb());
  }
  let bd = ad("mtd-kd-tp"),
    bf = g("mk-kd-hang mk-kd-gian mtd-kd-tp-hang", "", bd),
    bg = q({ vao: bf, ten: "mtd-kd-tp-ds" }),
    bh = new Set(),
    bi = D.length > 0 ? D[0].id : 0,
    bj = null,
    bk = D.map((bG) => {
      let bH = z(w("button", "mtd-tp"));
      return (
        (bH.type = "button"),
        bH.addEventListener("click", () => {
          ((bi = bG.id), bw());
        }),
        bg.noi.append(bH),
        bH
      );
    }),
    bl = q({ vao: bf, ten: "mtd-kd-tp-phai" }),
    bm = g("mk-kd-hang", "", bl.noi);
  g("mk-kd-nhan", Cn(O["CombinationSelect#阵法名称"]), bm);
  let bn = g("mk-kd-tieu mk-kd-mot mk-kd-gian", "", bm),
    bo = r({
      chu: O["CombinationSelect#开启此阵"],
      kieu: "vang",
      vao: bm,
      onBam: () => {
        bh.has(bi) && bj && bj(bi);
      },
    });
  bo.addEventListener("contextmenu", (bG) => {
    bG.preventDefault();
    let [bH] = a0(O["CombinationSelect#开启此阵1"].replace("$0", "#38ff26")).lines;
    m({
      neo: bo,
      w: 320,
      dong: [{ chu: bH.map((bI) => bI.t).join("\x20"), mau: "rgb(56, 255, 38)" }],
    });
  });
  let bp = (bG, bH) => {
      let bI = g("mtd-kd-tp-dong", "", bl.noi);
      return (g("mk-kd-cam", Cn(bG), bI), g(bH, "", bI));
    },
    bq = bp(O["CombinationSelect#阵法学习条件"], "mk-kd-nhan"),
    br = bp(O["CombinationSelect#阵法开启限制"], "mtd-vang-to"),
    bs = bp(O["CombinationSelect#阵法开启后效果"], "mk-kd-xanh"),
    bu = bp(O["CombinationSelect#其他说明"], "mk-kd-trang"),
    bv = w("img", "mtd-anh-tp mtd-kd-anh");
  ((bv.alt = ""),
    (bv.draggable = !1),
    bl.noi.append(bv),
    bv.addEventListener("load", () => bl.capNhat(!0)));
  function bw() {
    (D.forEach((bI, bJ) => {
      let bK = bh.has(bI.id);
      ((bk[bJ].textContent =
        bI.label + "(" + (bK ? O["OrderListRender#已学"] : O["OrderListRender#未学"]) + ")"),
        bk[bJ].classList.toggle("is-chon", bI.id === bi));
    }),
      bg.capNhat(!0));
    let bG = D.find((bI) => bI.id === bi);
    if (!bG) return;
    ((bn.textContent = bG.label),
      (bq.textContent = bG.study),
      (br.textContent = bG.open),
      (bs.textContent = bG.effect),
      (bu.textContent = bG.other),
      bo.datTat(!bh.has(bG.id)));
    let bH = a1("/res/ui/" + bG.id + ".jpg");
    (bv.getAttribute("src") !== bH && (bv.src = bH), bl.capNhat());
  }
  let bx = () => a2.game.formation && a2.game.formation.select;
  (a6.on("formation:m-show", ({ learned: bG, use: bH, fresh: bI }) => {
    ((bh = bG),
      (bj = bH),
      bI ? ((bi = D.length > 0 ? D[0].id : 0), ac.mo || ac.hien(), bD("fm")) : bw());
  }),
    a6.on("formation:m-close", () => {
      bC === "fm" && ac.mo && bD("my");
    }));
  let by = {},
    bz = [];
  function bA(bG, bH) {
    if (by[bG.key]) return;
    let bI = ad("mtd-kd-ngoai");
    if (bG.key === "consort" && a2.game.weddingM) de(a2, bI, bH);
    else {
      if (bG.key === "feast" && a2.game.feastM) d(a2, bI, { dongKd: af });
      else {
        let bJ = g("mtd-kd-ngoai-vung", "", bI),
          bK = g("mtd-pane mtd-kd-ngoai-goc", "", bJ);
        bK.append(x(w("div", "mtd-i mtd-i-nen-nhom"), { x: 286, y: 107, w: 890, h: 583 }));
        let bL = x(w("div", "mtd-trang-pc"), { x: 304, y: 125, w: 556, h: 370 });
        (bL.append(bH), bK.append(bL), bH.classList.remove("hidden"));
        let bM = () => {
          let bN = Math.min(bJ.clientWidth / 890, bJ.clientHeight / 583);
          bN > 0 && (bK.style.transform = "scale(" + bN + ") translate(-286px, -107px)");
        };
        typeof ResizeObserver == "function" && new ResizeObserver(bM).observe(bJ);
      }
    }
    ((by[bG.key] = bI), bz.push(bG), ac.the.them(bG.label));
  }
  let bB = { my: ag, teams: aH, players: aW, fm: bd },
    bC = "my";
  function bD(bG) {
    (!bB[bG] && !by[bG] && (bG = "my"), (bC = bG));
    for (let [bK, bL] of Object.entries({ ...bB, ...by }))
      (bL.classList.toggle("hidden", bK !== bG), bL.nutPhai.classList.toggle("hidden", bK !== bG));
    let bH = bG === "fm" ? "my" : bG,
      bI = ab.indexOf(bH);
    (ac.the.datChon(bI >= 0 ? bI : ab.length + bz.findIndex((bM) => bM.key === bH)),
      ac.phai.classList.toggle("hidden", !["my", "teams", "players"].includes(bG)));
    let bJ = bx();
    if ((bJ && (bJ.visible = bG === "fm"), bG === "my")) (aD(), aa("info", () => a7(430)));
    else {
      if (bG === "teams") aR(aL.page);
      else {
        if (bG === "players") ba(b1.page);
        else {
          if (bG === "fm") bw();
          else {
            let bM = bz.find((bN) => bN.key === bG);
            (by[bG] && by[bG].capNhat && by[bG].capNhat(), bM && bM.onShow && bM.onShow());
          }
        }
      }
    }
  }
  function bE(bG, bH) {
    bG && (am = bG);
    let bI = !ac.mo;
    (ac.hien(), bD(bG ? "my" : bH || (bI ? "my" : bC)));
  }
  function bF() {
    (ac.an(), aE && (aE.huy(), (aE = null)));
    for (let bH of Object.keys(a9)) clearTimeout(a9[bH]);
    let bG = bx();
    bG && (bG.visible = !1);
  }
  (aL.set(1, 0),
    b1.set(1, 0),
    aT(),
    bb(),
    a3.gan({
      open: bE,
      close: () => ac.mo && bF(),
      toggle: () => (ac.mo ? bF() : bE()),
      isOpen: () => ac.mo,
      render: () => {
        ac.mo && bC === "my" && aD();
      },
      setNearTeams: aU,
      setTeamView: aV,
      setNearPlayers: bc,
      addTab: bA,
      memberMenu: b8,
      currentTab: () => (bC === "fm" ? "my" : bC),
    }));
  for (let bG of a3.tabs) bA(bG.tab, bG.page);
}
export { po as dung };
