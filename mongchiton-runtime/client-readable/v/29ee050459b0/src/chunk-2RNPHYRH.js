import { n as e } from "./chunk-KBIIUWAQ.js";
import { a as f } from "./chunk-VJNV44KA.js";
import {
  C as g,
  D as h,
  K as l,
  O as m,
  P as o,
  Q as p,
  R as r,
  S as s,
  T as t,
  U as u,
  W as x,
} from "./chunk-QMGGJAR7.js";
var I = ["#ffffff", "#ffffff", "#1e90ff", "#00ff00", "#9933fa", "#ffd700", "#ffd700"],
  Kt = [
    "",
    "Vũ Khí",
    "Kỳ Binh",
    "Y Phục",
    "Bao Tay",
    "Dây Lưng",
    "Giày",
    "Trang Sức",
    "Dây Chuyền",
    "Nhẫn",
    "Thủ Trạc",
    "Ngọc Bội",
    "Phi Phong",
    "Đặc Thù",
    "Thần Khí",
  ],
  Ft = ["", "Thiếu Lâm", "Toàn Chân", "Cổ Mộ", "Đào Hoa", "Bạch Đà", "Minh Giáo"],
  nt = [
    { attr: m, key: "attack", label: "Công", optIndex: 0 },
    { attr: o, key: "defence", label: "Phòng", optIndex: 1 },
    { attr: p, key: "crit", label: "Bạo", optIndex: 2 },
    { attr: r, key: "dodge", label: "Né", optIndex: 3 },
    { attr: s, key: "hp", label: "Sinh lực", optIndex: 4 },
    { attr: t, key: "mp", label: "Nội lực", optIndex: 5 },
    { attr: u, key: "sp", label: "Thể lực", optIndex: 6 },
  ],
  st = [],
  it = new Map(),
  pt = new Map(),
  ut = new Map(),
  ht = new Map(),
  J = { nameOf: null, iconOf: null },
  Tt = 5,
  ft = { [m]: "攻击", [o]: "防御", [p]: "暴击", [r]: "闪避", [s]: "生命值上限", [Tt]: "攻击速度" },
  P = [
    null,
    { name: "Thanh Long Chiến", attr: "Tăng lực tấn công", max: 5 },
    { name: "Chu Tước Chiến", attr: "Phản đòn", max: 4 },
    { name: "Bạch Hổ Chiến", attr: "Bỏ qua phòng thủ", max: 5 },
    { name: "Huyền Vũ Chiến", attr: "Giảm sát thương", max: 4 },
  ],
  mt = { 1: "攻击", 2: "防御", 5: "血量", 6: "体力", 7: "内力" },
  gt = {
    1: "攻击",
    2: "防御",
    3: "暴击",
    4: "闪避",
    5: "生命值上限",
    6: "体力值上限",
    7: "内力上限",
    8: "攻击速度",
    9: "移动速度",
  },
  Et = 100,
  xt = 5,
  At = 12,
  St = new Intl.NumberFormat("vi-VN");
function Ut(y) {
  return St.format(Math.floor(y));
}
function rt(y) {
  return y === 1 || y === 2 || y === 6 || y === 7 || y === 8;
}
function Vt(y, A, B, D = 0) {
  return y.limitGrade > A
    ? !1
    : y.party > 0
      ? D > 0
        ? y.party === D
        : rt(y.party) === (B !== 1)
      : !0;
}
function qt(y, A, B) {
  return y.flags & x ? Math.floor(B * y.salePrice * (A ? 0.5 : 1)) : 0;
}
function Nt(y) {
  let A = 0;
  for (let B of y.stars) B > 0 && A++;
  return A;
}
function _t(y, A) {
  let B = [],
    D = A ? Nt(A) + (A.star11 ? 1 : 0) : 0,
    F = A ? A.innate : 0;
  for (let H of nt) {
    let K = y[H.key];
    if (!(K > 0)) continue;
    let L = Math.trunc(K * D * 0.291),
      M = Math.ceil((K * F) / 100);
    B.push({ key: H.key, label: H.label, base: K, strengthen: L, innate: M, total: K + L + M });
  }
  return B;
}
function $t(y, A) {
  return y.map((B) => {
    let D = f[ft[B.type]];
    return D ? A(B.id) + "   " + D + "+" + Math.trunc(B.val) : A(B.id);
  });
}
function Rt(y) {
  return (y >= 1 && y <= 12) || y === 14 || (y >= 21 && y <= 24);
}
var dt = ["", "dugu_qinglong", "dugu_zhuque", "dugu_baihu", "dugu_xuanwu"];
function Dt(y) {
  return /\(loại 7\)/i.test(y);
}
function It(y) {
  let A = [],
    B = [],
    D = /<\s*(\/?)\s*([a-zA-Z]+)([^>]*)>/g,
    F = 0,
    H = (K) => {
      if (K === "") return;
      let L = K.replace(/&nbsp;/g, "\x20")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&amp;/g, "&");
      A.push({ text: L, color: B.length > 0 ? B[B.length - 1] : null });
    };
  for (let K = D.exec(y); K !== null; K = D.exec(y)) {
    (H(y.slice(F, K.index)), (F = K.index + K[0].length));
    let L = K[2].toLowerCase();
    if (L === "br") H("\x0a");
    else {
      if (L === "font") {
        if (K[1] === "/") B.pop();
        else {
          let M = /color\s*=\s*["']?\s*(#[0-9a-fA-F]{6})/i.exec(K[3]);
          B.push(M ? M[1].toLowerCase() : B.length > 0 ? B[B.length - 1] : null);
        }
      }
    }
  }
  return (H(y.slice(F)), A);
}
function Ht(y) {
  let A = new Date(y),
    B = (D) => String(D).padStart(2, "0");
  return (
    B(A.getHours()) +
    ":" +
    B(A.getMinutes()) +
    ":" +
    B(A.getSeconds()) +
    " - " +
    B(A.getDate()) +
    "/" +
    B(A.getMonth() + 1) +
    "/" +
    A.getFullYear()
  );
}
var n = Object.freeze({
    WHITE: "#ffffff",
    RED: "#ff0000",
    GREEN: "#00ff00",
    FULL: "#08ff19",
    HEAD: "#FF9A18",
    STAR: "#FF9A16",
    INNATE: "#ff9a16",
    HAMMER: "#ff9912",
    STRENGTHEN: "#3df0f7",
    BIND: "#8ea8d8",
    WORN: "#828282",
    YELLOW: "#ffff00",
    GREEN_STRONG: "#00c957",
    HOLES_NONE: "#00ffff",
    ENGRAVER: "#87ceeb",
  }),
  tt = [
    "",
    "武器",
    "骑战武器",
    "衣服",
    "护手",
    "护腰",
    "靴子",
    "头饰",
    "项链",
    "戒指",
    "手镯",
    "腰坠",
    "披风",
    "特殊",
    "神器",
    "玉佩",
    "玉佩",
    "游龙之刃",
    "轩辕剑",
    "弓",
    "",
    "鞍具",
    "缰绳",
    "蹬具",
    "蹄铁",
  ],
  Lt = ["Bội kiếm", "Thần giáp", "Giới chỉ", "Kim ấn"];
function yt(y) {
  let A = "";
  return (
    y >= 0 && y < tt.length
      ? (A = tt[y])
      : y === 50
        ? (A = "徽章")
        : y >= 51 && y <= 60
          ? (A = "神器")
          : y === 61 || (y >= 69 && y <= 99)
            ? (A = "勋章")
            : y >= 2500 && y <= 2504
              ? (A = "战旗")
              : y === 2703 && (A = "神印"),
    (A && f[A]) || ""
  );
}
var Ot = ["无", "少林派", "全真教", "古墓派", "桃花岛", "白驼山", "明教"],
  et = {
    attack: "攻击",
    defence: "防御",
    crit: "暴击",
    dodge: "闪避",
    hp: "生命值上限",
    sp: "体力值上限",
    mp: "内力上限",
  },
  Mt = {
    1: "增加攻击力",
    2: "增加防御力",
    3: "增加暴击",
    4: "增加闪避",
    5: "增加攻击速度",
    6: "增加移动速度",
    7: "增加生命上限值",
    8: "增加内力上限值",
    9: "增加体力上限值",
    10: "增加潜能点个数",
    11: "增加等级",
    12: "增加经验",
    13: "增加坐骑经验",
    14: "增加真气储量",
    15: "增加战场声望",
    16: "恢复生命值",
    17: "恢复内力值",
    18: "恢复体力值",
    19: "恢复坐骑活力",
    20: "解除全部负面状态",
    21: "双倍经验获得",
    22: "双倍真气储量获得",
    23: "双倍坐骑经验获得",
  },
  c = (y) => (y === "天生" ? bt : f["ItemTipData#" + y]),
  bt = "Thiên Sinh";
function $(y, A) {
  return String(y).replace("$0", () => String(A));
}
function Gt(y, A, B = "") {
  let D = Mt[y];
  return D ? f[D] + "       " + (A >= 0 ? String(A) : -A + "%") : B;
}
function kt(y) {
  return y.kind === g
    ? !(y.limitGrade > 0) && !(y.party > 0)
    : (y.kind === 46 || y.kind === 33) && !(y.limitGrade > 0);
}
function zt(a0, a1, a2) {
  let a3 = it.get(a0.id) || pt.get(a0.id) || ut.get(a0.id) || ht.get(a0.id);
  a3 && (a0 = { ...a0, ...a3 });
  let a4 = !!a1 && a1.durMax === void 0,
    a5 = a1 ? (a4 && !(a1.quality > 1) ? a0.quality || 1 : a1.quality) : 1,
    a6 = a4 ? (a1.typeTip ?? -1) : null,
    a7 = a4 && a6 !== 0 ? a0.presetStars || [] : [],
    a8 = a6 === 1 ? a7 : a1 ? a1.stars : [],
    a9 = a6 === 1 ? a0.presetOpts || [] : a1 ? a1.opts : [],
    aa = a6 === -1 ? a0.presetHidden || [] : (a1 && a1.hidden) || [],
    ab = [],
    ac = (aj, ak = n.WHITE, al = "") => {
      let am = { text: aj, tone: al, color: ak };
      return (ab.push(am), am);
    },
    ad = a0.kind === g,
    ae = ad && a0.position >= 65 && a0.position <= 68,
    af = kt(a0),
    ag = rt(a0.party);
  ad &&
    (ac(c("佩戴部位") + "   " + (ae ? Lt[a0.position - 65] : yt(a0.position))),
    a0.grade !== void 0 && !(ae && !(a0.grade > 0)) && ac($(c("装备阶数"), a0.grade)));
  let ah = a2.level < a0.limitGrade;
  if (
    (!(af && !(a0.limitGrade > 0)) &&
      ac($(c("使用等级"), a0.limitGrade) + "\x20" + f["级"], ah ? n.RED : n.WHITE, ah ? "bad" : ""),
    (ad || a0.kind === xt) && !(af && !(a0.party > 0)))
  ) {
    let aj = a2.party > 0 ? a2.party === a0.party : ag === (a2.sex !== 1),
      ak = a0.party > 0 && !aj;
    ac($(c("门派限制"), f[Ot[a0.party]] || ""), ak ? n.RED : n.WHITE, ak ? "bad" : "");
  }
  if ((ab.push({ text: "", tone: "desc", rule: !0 }), ad && a1)) {
    let al = a0.durability > 0 ? (a4 ? a0.durability : a1.durMax) : 0;
    if (!(al > 0)) ac(c("耐久度1"), n.FULL, "full");
    else {
      let au = a4 ? al : a1.dur,
        av = au / al <= 0.1;
      ac(
        c("耐久度2") + "   " + au + "/" + al,
        au === al ? n.FULL : av ? n.RED : n.WHITE,
        au === al ? "full" : av ? "bad" : "stat",
      );
    }
    Number.isInteger(a1.holes) &&
      a1.holes >= 0 &&
      ac(
        f["已打孔数："] + a1.holes,
        a1.holes === 0 ? n.HOLES_NONE : n.FULL,
        a1.holes === 0 ? "stat" : "full",
      );
    let am = a8.length,
      an = am > 0 && a8.every((aw) => aw > 0),
      ao = am === 0 ? n.WHITE : n.STAR;
    if (an && am === 10) {
      let aw = ac($(c("强化等级1"), am), ao, "star");
      ((aw.diamond = !0),
        a1.star11 &&
          ((aw.parts = [
            { text: aw.text, color: ao },
            { text: f["千锤百炼额外加一星"], color: n.HAMMER },
          ]),
          (aw.text += "\x20\x20" + f["千锤百炼额外加一星"])));
    } else
      a0.position !== 13 &&
        a0.position !== 18 &&
        !ae &&
        (ac($(c("强化等级2"), am), ao, "star").diamond = !1);
    am > 0 && ab.push({ text: "", tone: "stars", stars: a8.slice(), star11: !!a1.star11 });
    let ap = _t(a0, a4 ? { stars: a7, innate: 0 } : a1);
    if (ap.length > 0 || a0.attackSpeed > 0 || a0.moveSpeed > 0 || a0.voCong > 0) {
      let ax = ac(c("基本属性"), n.HEAD, "head");
      for (let ay of ap) {
        let az = [{ text: "\x20\x20" + f[et[ay.key]] + "  +" + ay.base, color: n.WHITE }];
        if (ay.innate > 0) {
          az.push({ text: "\x20\x20" + c("天生") + "  +" + ay.innate, color: n.INNATE });
          let aA = (ay.innate / ay.base) * 100;
          aA === 100
            ? (ax.text += "(" + c("满天生") + ")")
            : (aA > 0 && aA < 1 && (aA = 1),
              (ax.text += "(" + c("天生") + Math.floor(aA) + "% +" + ay.innate + ")"));
        }
        (ay.strengthen > 0 &&
          az.push({ text: "\x20\x20" + c("强化") + ay.strengthen, color: n.STRENGTHEN }),
          ab.push({ text: az.map((aB) => aB.text).join(""), tone: "stat", parts: az }));
      }
      (a0.attackSpeed > 0 &&
        ac("\x20\x20" + f["攻击速度"] + "  +" + a0.attackSpeed, n.WHITE, "stat"),
        a0.moveSpeed > 0 && ac("\x20\x20" + f["移动速度"] + "  +" + a0.moveSpeed, n.WHITE, "stat"),
        a0.voCong > 0 && ac("  Tất cả tầng võ công  +" + a0.voCong + "Tầng", n.WHITE, "stat"));
    }
    (a0.vgSao > 0 &&
      (ac("  Sao hiện tại: " + a0.vgSao + " Sao", n.WHITE, "stat"),
      ac("  Chưa mở nâng sao", n.YELLOW, "stat")),
      a0.chienLoai > 0 &&
        a0.chienPct > 0 &&
        P[a0.chienLoai] &&
        (ac("Thuộc tính đặc biệt", n.HEAD, "head"),
        ac("\x20\x20" + P[a0.chienLoai].name + "\x20+" + a0.chienPct + "%", n.YELLOW, "stat")));
    let aq = a9
      .map((aB) => ({ opt: aB, row: nt.find((aC) => aC.attr === aB.type) }))
      .filter((aB) => aB.row);
    if (aq.length > 0) {
      let aB = a1.hammer > 0 ? a1.hammer : 0,
        aC = ac(c("附加属性") + (aB > 0 ? $(c("千锤百炼额外追加"), aB) : ""), n.HEAD, "head"),
        aD = !0;
      for (let { opt: aE, row: aF } of aq) {
        let aG = a0.optMax[aF.optIndex],
          aH = !a4 && aG > 0 && aE.val >= aG;
        aD = aD && aH;
        let aI = I[a5] || I[1],
          aJ = [
            { text: "\x20\x20" + f[et[aF.key]] + "  +" + aE.val, color: aI },
            { text: "    ", color: aI },
          ],
          aK =
            aB > 0 && aE.val > 0
              ? Math.ceil((aE.val * (a1.hammerMult || 5) * aB) / (a1.hammerMax || 100))
              : 0;
        (aK > 0 &&
          ((aJ[1].text = "\x20\x20"),
          aJ.push({ text: "" + f["追+"] + aK, color: n.YELLOW }, { text: "\x20\x20", color: aI })),
          aJ.push({ text: aH ? ot(c) : "   " + c("最大可提升至") + aG, color: n.GREEN_STRONG }),
          ab.push({
            text: aJ.map((aL) => aL.text).join(""),
            tone: "option",
            parts: aJ,
            tight: !0,
          }));
      }
      aD && (aC.text += "(" + f["满附加"] + ")");
    }
    a1.orange &&
      a1.orange.val > 0 &&
      (ac(f["传说属性"], n.HEAD, "head"),
      ac(
        "\x20\x20" + (f[mt[a1.orange.type]] || "") + "  +" + Math.floor(a1.orange.val),
        I[5],
        "option",
      ));
    let ar = a1.cvType > 0 ? P[a1.cvType] : null;
    if (ar && a1.cvVal > 0) {
      let aL = String(a2.owner || "").replace(/^\[[^\]]*\]/, ""),
        aM = ac(c("图腾属性") + (aL ? "\x20" : ""), n.HEAD, "gem");
      (aL &&
        ((aM.parts = [
          { text: aM.text, color: n.HEAD },
          { text: "(" + aL + c("纹刻") + ")", color: n.ENGRAVER },
        ]),
        (aM.text += aM.parts[1].text)),
        ac(
          "\x20\x20" +
            ar.name +
            "\x20" +
            ar.attr +
            a1.cvVal +
            "%" +
            (a1.cvVal >= ar.max ? ot(c) : "\x20(" + c("最大") + ar.max + "%)"),
          n.YELLOW,
          "totem",
        ),
        ab.push({
          text: "",
          tone: "zhanwen",
          zhanwen: dt[a1.cvType],
          pct: Math.min(1, a1.cvVal / ar.max),
        }));
    }
    let as = a1.gems || [];
    if ((a1.chienhon === !0 && ac("  Đã khảm Chiến Hồn", n.HEAD, "gem"), Rt(a0.position))) {
      if (as.length > 0) {
        let aN = J.nameOf || a2.nameOf || ((aR) => "Bảo thạch " + aR),
          aO = J.iconOf || a2.iconOf,
          aP = ac(c("镶嵌属性") + (a1.gemTop ? "(" + f["满镶嵌"] + ")" : ""), n.HEAD, "gem");
        ((aP.goldDiamond = !0),
          (aP.goldOn = !!a1.gemTop),
          $t(as, aN).forEach((aR, aS) => {
            let aT = ac("           " + aR, n.HEAD, "gem");
            aT.gemIcon = aO ? aO(as[aS].id) : 0;
          }));
        let aQ = as.filter((aR) => Dt(aN(aR.id))).length;
        aQ > 0 && ac("  Tổng đá khảm: sinh lực +" + aQ * Et, n.HEAD, "gem");
      }
      ab.push({ text: "", tone: "gap", gap: !0 });
    }
    if (aa.length > 0) {
      ac(f["隐藏属性"], n.HEAD, "head");
      for (let aR of aa) {
        let aS =
          "\x20\x20" +
          (f[gt[aR.type]] || "") +
          "  +" +
          aR.val +
          "\x20\x20" +
          (aR.on ? "" : f["(未激活)"]);
        ac(aS, aR.on ? n.FULL : n.WORN, aR.on ? "full" : "dim");
      }
    }
  } else
    a0.kind === h &&
      (ac("            " + c("使用效果")), ac(Gt(a0.drugType, a0.drugValue), n.WHITE, "stat"));
  for (let aT of st)
    aT(a0, a1, a2, (aU, aV = "", aW = {}) => ab.push({ text: aU, tone: aV, ...aW }));
  if (a1 && a1.bind != null) {
    if (a2.shopOpen) {
      let aU = a1.count === 0 ? 1 : a1.count;
      ac(
        "            " +
          c("出售总价") +
          "    " +
          (a1.bind ? Math.floor(a0.salePrice * aU * 0.5) : a0.salePrice * aU),
        n.GREEN,
        "price",
      );
    }
    ac("                    [" + (a1.bind ? c("已绑定") : c("未绑定")) + "]", n.BIND, "bind");
  }
  a1 &&
    a1.expire > (a2.now ?? Date.now()) &&
    ac(c("过期失效时间") + "：" + Ht(a1.expire), n.RED, "bad");
  let ai = a0.kind === At;
  return (
    a1 && ai && a1.expire > (a2.now ?? Date.now())
      ? ac("Mở ra thú cưỡi có hạn tới lúc trên")
      : a1 && !(a1.expire > 0) && a1.hours > 0 && ac(e(a1.hours, ai), n.RED, "bad"),
    {
      name: a0.name,
      nameColor: I[a5] || I[1],
      worn: a2.where === "body",
      icon: a0.icon,
      iconBig: a0.iconBig,
      expired: l(a1, a2.now ?? Date.now()),
      stars: a8,
      lines: ab,
      foot: [],
      desc: a2.desc ? It(a2.desc) : null,
      descPending: a2.desc === null,
    }
  );
}
function ot(y) {
  return "【" + y("梦幻满值").replace(/^\s*\[(.*)\]\s*$/, "$1") + "】";
}
export {
  I as a,
  Kt as b,
  Ft as c,
  st as d,
  it as e,
  pt as f,
  ut as g,
  ht as h,
  J as i,
  Ut as j,
  Vt as k,
  qt as l,
  $t as m,
  zt as n,
};
