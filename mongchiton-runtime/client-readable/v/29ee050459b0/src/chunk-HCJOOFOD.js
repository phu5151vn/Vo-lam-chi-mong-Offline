import { e as c, g as d, i as e, j as f, k as h, m as j } from "./chunk-VJR4JA7L.js";
import { a as k } from "./chunk-5CGN6LVN.js";
import { a as l } from "./chunk-MCIXRWYT.js";
import { a as m } from "./chunk-NYJIBZMS.js";
import { e as n } from "./chunk-FMDU6NXA.js";
import { a as o, b as p, c as s } from "./chunk-Q6UOY3MJ.js";
import { a as u, b as v, c as z, d as A, e as B, f as E } from "./chunk-7ANFNOD6.js";
import { a as G } from "./chunk-WYDR25XF.js";
import { a as H } from "./chunk-4STKYQAT.js";
import { a as J, b as K, c as L, d as M, e as N, f as O, g as P } from "./chunk-XJZTMF5B.js";
import { a as Q, b as R, c as S, d as T, e as W, g as X } from "./chunk-VUCO5WI4.js";
import { e as Y } from "./chunk-OIG7TE4W.js";
import { a as Z } from "./chunk-7VKXULTS.js";
import { a as a0, c as a1, e as a2, f as a3 } from "./chunk-6FNWBOG3.js";
import { a as a4, b as a5, c as a6 } from "./chunk-ASOPM3FN.js";
import { J as a7 } from "./chunk-NOBUJN2N.js";
import { G as a8 } from "./chunk-LJXN6APE.js";
import { i as a9, s as aa } from "./chunk-ENOQP7AN.js";
var Pe = Object.freeze({ List: 2280, Use: 2281 }),
  Re = Object.freeze({ List: 2290, State: 2291, Teams: 2292, TeamMp: 2293 });
for (let [i, t] of Object.entries(Pe)) a7[t] = "C.Formation" + i;
for (let [i, t] of Object.entries(Re)) a7[t] = "S.Formation" + i;
var lt = 8,
  bt = [
    "无阵法",
    "两仪阵",
    "三才阵",
    "虎翼阵",
    "太乙阵",
    "锋矢阵",
    "流云阵",
    "天罡北斗阵",
    "伏羲八卦阵",
  ],
  yn = Object.freeze([
    "",
    "liangyi",
    "sancai",
    "huyi",
    "taiyi",
    "fengshi",
    "liuyun",
    "tiangang",
    "bagua",
  ]);
function yt(ab) {
  let ac = bt[ab] || bt[0];
  return k[ac];
}
function wn(ab) {
  return bt[ab] || bt[0];
}
function Ve(ab) {
  let ac = [];
  for (let ad of String(ab).matchAll(/<node\b([\s\S]*?)\/>/g)) {
    let af = {};
    for (let ah of ad[1].matchAll(/([A-Za-z]+)\s*=\s*'([^']*)'/g)) af[ah[1]] = ah[2];
    let ag = Number(af.id);
    !Number.isInteger(ag) ||
      ag < 1 ||
      ag > lt ||
      ac.push({
        id: ag,
        label: af.label || yt(ag),
        study: af.study || "",
        open: af.open || "",
        effect: af.effect || "",
        other: af.other || "",
      });
  }
  return ac;
}
var kn = Object.freeze(Ve(k["CombinationSelect#xml赋值阵法"])),
  be = class {
    constructor() {
      this.reset();
    }
    ["reset"]() {
      ((this.learned = new Set()), (this.index = 0));
    }
    ["readList"](ab) {
      let ac = new Set();
      for (let ad = ab.u8(); ad > 0 && !ab.bad; ad--) {
        let af = ab.u8();
        ab.u8() === 1 && af > 0 && af <= lt && ac.add(af);
      }
      return ab.bad ? !1 : ((this.learned = ac), !0);
    }
    ["readState"](ab) {
      let ac = ab.u8();
      return ab.bad ? !1 : ((this.index = ac > 0 && ac <= lt ? ac : 0), !0);
    }
  };
function En(ab) {
  let ac = new Map();
  for (let ad = ab.u8(); ad > 0 && !ab.bad; ad--) {
    let af = ab.i32(),
      ag = ab.u8();
    ac.set(af, ag <= lt ? ag : 0);
  }
  return ab.bad ? null : ac;
}
function Bn(ab) {
  let ac = [];
  for (let ad = ab.u8(); ad > 0 && !ab.bad; ad--)
    ac.push({ id: ab.i32(), mp: ab.i32(), maxMp: ab.i32() });
  return ab.bad ? null : ac;
}
var wt = Object.freeze({
    密聊: "Mật",
    查看: "Xem tin",
    交友: "Kết bạn",
    交易: "Giao dịch",
    帮邀: "Mời",
    看摊: "Xem hàng",
    赠花: "Tặng hoa",
    "OtherPlayer#xml数据":
      '<list>     <node label="Chat mật" id="1"/>     <node label="Xem" id="2"/>     <node label="Kết bạn" id="3"/>     <node label="Giao dịch" id="4"/>     <node label="Tổ đội" id="5"/>     <node label="Mời bang" id="6"/>     <node label="Xem hàng" id="7"/>     <node label="Tặng hoa" id="8"/>     <node label="Cầu hôn" id="9"/>     <node label="Song tu" id="10"/>    </list>',
    "OtherPlayer#未婚": "<font color='$0'>[Chưa cưới]</font>",
  }),
  ye = 100,
  Vt = 14,
  Qe = [
    [1, "密聊"],
    [2, "查看"],
    [3, "交友"],
    [4, "交易"],
    [6, "帮邀"],
    [7, "看摊"],
    [8, "赠花"],
  ],
  Ze = [
    { key: "my", label: "Nhóm" },
    { key: "teams", label: "Nhóm gần" },
    { key: "players", label: "Người chơi gần" },
  ];
function we(ab, ac) {
  let ad = 1,
    af = 1,
    ag = (an) => () => ac(Math.max(1, Math.min(an(), Math.max(af, 1)))),
    ah = L(
      "tm-small",
      "smallButton",
      "Trang đầu",
      ag(() => 1),
    ),
    ai = M(
      "tm-page-btn",
      "previousButton",
      "Trang trước",
      ag(() => ad - 1),
    ),
    aj = J("span", "tm-page-count", "0/0"),
    ak = M(
      "tm-page-btn",
      "nextButton",
      "Trang sau",
      ag(() => ad + 1),
    ),
    al = L(
      "tm-small",
      "smallButton",
      "Trang cuối",
      ag(() => af),
    ),
    am = J("div", "tm-pager " + ab);
  return (
    am.append(ah, ai, aj, ak, al),
    {
      node: am,
      get page() {
        return ad;
      },
      set(an, ao) {
        ((ad = an),
          (af = ao),
          (aj.textContent = (ao > 0 ? an : 0) + "/" + ao),
          N(ah, an > 1),
          N(ai, an > 1),
          N(ak, an < ao),
          N(al, an < ao));
      },
    }
  );
}
function Rn(ab, ac, ad) {
  let af = (br, bs) => ab.socket.send(br, bs),
    { win: ag, body: ah } = O("tm-team-win", "Đồng đội và Phu thê", () => bo());
  ab.ui.append(ag);
  let ai = {},
    aj = {};
  function ak(br, bs) {
    let bu = (ai[br] || 0) + 600 - Date.now();
    (clearTimeout(aj[br]),
      bu <= 0
        ? ((ai[br] = Date.now()), bs())
        : (aj[br] = setTimeout(() => {
            ((ai[br] = Date.now()), bs());
          }, bu)));
  }
  let al = J("div", "tm-tabs"),
    am = {},
    an = {},
    ao = "my";
  for (let br of Ze)
    ((an[br.key] = L("tm-tab", "tabBarButton", br.label, () => aq(br.key))),
      al.append(an[br.key]),
      (am[br.key] = J("div", "tm-page tm-page-" + br.key + " hidden")));
  ah.append(al, am.my, am.teams, am.players);
  let ap = [];
  function aq(bs) {
    (am[bs] || (bs = "my"), (ao = bs));
    for (let bu of Object.keys(am))
      (an[bu].classList.toggle("is-active", bu === bs),
        an[bu].classList.toggle("is-down", bu === bs),
        am[bu].classList.toggle("hidden", bu !== bs));
    if (bs === "my") (aN(), aO());
    else {
      if (bs === "teams") aZ(aS.page);
      else {
        if (bs === "players") bj(b9.page);
        else {
          let bv = ap.find((bw) => bw.key === bs);
          bv && bv.onShow && bv.onShow();
        }
      }
    }
  }
  function ar(bs) {
    return (
      am[bs.key] ||
        (ap.push(bs),
        (an[bs.key] = L("tm-tab", "tabBarButton", bs.label, () => aq(bs.key))),
        al.append(an[bs.key]),
        (am[bs.key] = J("div", "tm-page tm-page-" + bs.key + " hidden")),
        ah.append(am[bs.key])),
      am[bs.key]
    );
  }
  let as = (bs) => {
      let bu = J("div", "tm-scroll");
      return (bs.append(bu), bu);
    },
    au = as(am.my);
  (au.append(J("div", "tm-my-note", "[Thêm 1 thành viên, đánh quái +5% EXP]")),
    au.append(J("span", "tm-order-label", k["MyTteam#当前队伍阵法"])));
  let av = J("span", "tm-order-name", yt(0));
  (au.append(av),
    au.append(
      L("tm-btn tm-order-btn", "secondButton", k["MyTteam#阵法"], () =>
        ab.bus.emit("formation:open"),
      ),
    ),
    ab.bus.on("formation:state", ({ name: bs }) => {
      av.textContent = bs;
    }));
  let aw = J("div", "tm-cells");
  au.append(aw);
  let ax = 0,
    ay = [
      { kind: 1, key: "autoInvite", label: "Khi không có nhóm, tự động chấp nhận lời mời nhóm" },
      { kind: 2, key: "autoJoin", label: "Khi là đội trưởng, tự động cho phép gia nhập nhóm" },
      { kind: 3, key: "showPanel", label: "Hiện danh sách thành viên trong giao diện chính" },
    ],
    az = J("div", "tm-checks");
  for (let bs of ay)
    ((bs.node = K("tm-check", "", () => {
      af(428, (bu) => bu.u8(bs.kind).u8(ac[bs.key] ? 0 : 1));
    })),
      bs.node.append(J("span", "tm-check-box"), J("span", "tm-check-label", bs.label)),
      az.append(bs.node));
  (au.append(az), au.append(J("span", "tm-declare-label", "Lời nhắn")));
  let aA = J("div", "tm-declare-field"),
    aB = J("input", "tm-input tm-declare-input");
  ((aB.type = "text"), (aB.maxLength = ye), (aB.autocomplete = "off"), aA.append(aB));
  let aC = L("tm-small tm-modify", "smallButton", "Chỉnh sửa", () => {
    (af(429, (bu) => bu.str(aB.value.trim().slice(0, ye))), aB.blur());
  });
  (aB.addEventListener("keydown", (bu) => {
    (bu.stopPropagation(), bu.key === "Enter" ? aC.click() : bu.key === "Escape" && aB.blur());
  }),
    au.append(aA, aC));
  let aD = L("tm-btn", "secondButton", "Tạo nhóm", () => af(420)),
    aE = L("tm-btn", "secondButton", "Tự rời nhóm", () => af(424)),
    aF = L("tm-btn", "secondButton", "Thêm", () => {
      if (ac.full) {
        ad.notice("Nhóm của bạn đã đầy");
        return;
      }
      aL();
    }),
    aG = L("tm-btn", "secondButton", "Nhường đội trưởng", () => {
      ax && ax !== ad.selfId() && af(426, (bu) => bu.i32(ax));
    }),
    aH = L("tm-btn", "secondButton", "Xin rời nhóm", () => {
      if (ax) {
        if (ax === ac.leader) {
          ad.notice("Không thể khai trừ bản thân");
          return;
        }
        af(425, (bu) => bu.i32(ax));
      }
    }),
    aI = L("tm-btn", "secondButton", k["MyTteam#查看资料"], () => {
      ax && ab.bus.emit("look:open", { id: ax });
    }),
    aJ = J("div", "tm-my-buttons");
  (aJ.append(aD, aE, aF, aG, aH, aI), am.my.append(aJ));
  let aK = null;
  function aL() {
    aK && aK.close();
    let bu = X(J("div", "tm-field tm-alert-field"), "inputBg"),
      bv = J("input", "tm-input");
    ((bv.type = "text"),
      (bv.maxLength = Vt),
      (bv.placeholder = "Nhập tên người chơi"),
      (bv.autocomplete = "off"),
      bu.append(bv));
    let bw = () => {
      let bx = bv.value.trim();
      bx && ad.inviteName(bx);
    };
    ((aK = P(
      ab.ui,
      ["Nhập tên người chơi muốn mời"],
      [
        { label: "Mời", run: bw },
        { label: "Hủy", run: () => {} },
      ],
      bu,
    )),
      bv.addEventListener("keydown", (bx) => {
        (bx.stopPropagation(),
          bx.key === "Enter" ? (aK.close(), bw()) : bx.key === "Escape" && aK.close());
      }),
      bv.focus());
  }
  function aM(bu, bv) {
    let bw = J("div", "tm-cell");
    ((bw.style.left = (bv % 2) * 276 + "px"),
      (bw.style.top = Math.floor(bv / 2) * 65 + "px"),
      bw.append(
        T("tm-cell-head", bu.head, !0),
        W("tm-cell-party", bu.party),
        J("span", "tm-cell-name", bu.name),
        J("span", "tm-cell-level", "Cấp: " + bu.level),
      ),
      bu.id === ac.leader && bw.append(J("span", "tm-cell-leader", "ĐTrưởng")));
    let bx = J("span", "tm-cell-map", "【" + bu.sceneName + "】\x20" + bu.x + "," + bu.y),
      by = !bu.sameMap || !bu.online;
    return (
      bx.classList.toggle("is-far", by),
      bw.append(bx),
      by &&
        bu.id !== ad.selfId() &&
        bw.append(S("tm-cell-aloof", Q.aloof, bu.online ? "Ở xa" : "Rời mạng")),
      bw.classList.toggle("is-selected", bu.id === ax),
      bw.addEventListener("click", () => {
        ((ax = bu.id), aN());
      }),
      bw
    );
  }
  function aN() {
    let bu = ad.selfId(),
      bv = ac.isLeader(bu);
    (ac.member(ax) || (ax = 0), aw.replaceChildren(...ac.members.map(aM)));
    for (let bw of ay) bw.node.classList.toggle("is-on", !!ac[bw.key]);
    (document.activeElement !== aB && (aB.value = ac.declare),
      aD.classList.toggle("hidden", ac.inTeam));
    for (let bx of [aE, aF, aG, aH, aI]) bx.classList.toggle("hidden", !ac.inTeam);
    (N(aI, ax !== 0 && ax !== bu),
      N(aC, bv),
      N(aF, bv),
      N(aG, bv && ax !== 0 && ax !== bu),
      N(aH, bv && ax !== 0));
  }
  function aO() {
    ak("info", () => af(430));
  }
  let aP = as(am.teams);
  for (let [bu, bv] of [
    ["tm-h-declare", "Tuyên ngôn"],
    ["tm-h-leader", "Đội trưởng"],
    ["tm-h-level", "Cấp TB"],
    ["tm-h-count", "SL"],
    ["tm-h-order", "Trận pháp"],
    ["tm-h-member", "Thành viên"],
    ["tm-h-mlevel", "Cấp"],
    ["tm-h-mparty", "Phái"],
  ])
    aP.append(J("span", "tm-head " + bu, bv));
  let aQ = J("div", "tm-list tm-team-list"),
    aR = J("div", "tm-list tm-view-list"),
    aS = we("tm-team-pager", (bw) => aZ(bw)),
    aT = L("tm-btn tm-teams-refresh", "secondButton", "Cập nhật", () => aZ(aS.page)),
    aU = L("tm-btn tm-teams-apply", "secondButton", "Xin vào", () => {
      aV && af(423, (bw) => bw.i32(aV));
    });
  (aP.append(aQ, aR), am.teams.append(aS.node, aT, aU));
  let aV = 0,
    aW = [],
    aX = ac.maxSlot,
    aY = new Map();
  ab.bus.on("formation:teams", ({ teams: bw }) => {
    ((aY = bw), b1());
  });
  function aZ(bw) {
    ak("teams", () => af(431, (bx) => bx.u16(bw)));
  }
  function b0(bw) {
    ((aV = bw), aR.replaceChildren(), b1(), bw && ak("view", () => af(433, (bx) => bx.i32(bw))));
  }
  function b1() {
    (aQ.replaceChildren(
      ...aW.map((bw) => {
        let bx = J("div", "tm-row");
        return (
          bx.append(
            J("span", "tm-col tm-c-declare", bw.declare),
            J("span", "tm-col tm-c-leader", bw.leaderName),
            J("span", "tm-col tm-c-level", String(bw.level)),
            J("span", "tm-col tm-c-count", bw.count + "/" + aX),
            J("span", "tm-col tm-c-order", yt(aY.get(bw.id) || 0)),
          ),
          bx.classList.toggle("is-selected", bw.id === aV),
          bx.addEventListener("click", () => b0(bw.id)),
          bx
        );
      }),
    ),
      N(aU, aV !== 0));
  }
  function b2(bw) {
    ((aW = bw.teams),
      (aX = bw.maxSlot),
      (aY = new Map()),
      aS.set(bw.page, bw.pages),
      b0(aW.length > 0 ? aW[0].id : 0));
  }
  function b3(bw) {
    bw.teamId === aV &&
      aR.replaceChildren(
        ...bw.members.map((bx) => {
          let by = J("div", "tm-row tm-row-plain");
          return (
            by.append(
              J("span", "tm-col tm-c-mname", bx.name),
              J("span", "tm-col tm-c-mlevel", String(bx.level)),
              J("span", "tm-col tm-c-mparty", R(bx.party)),
            ),
            by
          );
        }),
      );
  }
  let b4 = as(am.players);
  b4.append(J("span", "tm-search-label", "Tìm người chơi chưa có nhóm cùng bản đồ: "));
  let b5 = J("div", "tm-search-field"),
    b6 = J("input", "tm-input");
  ((b6.type = "text"), (b6.maxLength = Vt), (b6.autocomplete = "off"), b5.append(b6));
  let b7 = M("tm-search-btn", "searchButton", "Tìm", () => bj(1));
  b6.addEventListener("keydown", (bw) => {
    (bw.stopPropagation(), bw.key === "Enter" ? bj(1) : bw.key === "Escape" && b6.blur());
  });
  for (let [bw, bx] of [
    ["tm-h-pname", "Tên người chơi"],
    ["tm-h-plevel", "Đẳng cấp"],
    ["tm-h-pparty", "Môn phái"],
    ["tm-h-pguild", "Bang hội"],
    ["tm-h-pmate", "Phối ngẫu"],
  ])
    b4.append(J("span", "tm-head " + bw, bx));
  let b8 = J("div", "tm-list tm-player-list"),
    b9 = we("tm-player-pager", (by) => bj(by)),
    ba = L("tm-btn tm-players-refresh", "secondButton", "Cập nhật", () => bj(b9.page)),
    bb = L("tm-btn tm-players-invite", "secondButton", "Mời nhóm", () => {
      bc && ad.invite(bc);
    });
  (b4.append(b5, b7, b8), am.players.append(b9.node, ba, bb));
  let bc = 0,
    bd = [],
    bf = null;
  function bg(by, bz) {
    return {
      1: () => ab.bus.emit("social:whisper", { name: bz }),
      2: () => ab.bus.emit("look:open", { id: by }),
      3: () => ab.bus.emit("social:add-friend", { id: by, name: bz }),
      4: () => ab.bus.emit("trade:request", { id: by }),
      5: () => ad.invite(by),
      6: () => ab.bus.emit("guild:invite-player", { id: by, name: bz }),
      7: () => ab.bus.emit("stall:view", { id: by }),
      8: () => ab.bus.emit("social:send-flower", { id: by, name: bz }),
      9: () => ab.bus.emit("wedding:propose", { id: by }),
    };
  }
  function bh(by, bz) {
    let bA = bg(by.id, by.name),
      bB = [...wt["OtherPlayer#xml数据"].matchAll(/label="([^"]*)" id="(\d+)"/g)].map(
        ([, bC, bD]) => ({ label: bC, action: bA[bD] || (() => {}) }),
      );
    ((bf = bf || new l(ab.ui)), bf.show(bz.clientX || 0, bz.clientY || 0, bB));
  }
  function bi(by, bz) {
    let bA = bg(by.id, by.name),
      bB = Qe.map(([bC, bD]) => ({ label: wt[bD], action: bA[bC] }));
    ((bf = bf || new l(ab.ui)), bf.show(bz.clientX || 0, bz.clientY || 0, bB));
  }
  function bj(by) {
    ak("players", () => af(432, (bz) => bz.u16(by).str(b6.value.trim().slice(0, Vt))));
  }
  function bk() {
    (b8.replaceChildren(
      ...bd.map((by) => {
        let bz = J("div", "tm-row"),
          bA = J("span", "tm-col tm-c-pmate", by.mate);
        if (!by.mate) {
          let [bB] = a2(wt["OtherPlayer#未婚"]).lines[0];
          ((bA.textContent = bB.t), (bA.style.color = bB.c));
        }
        return (
          bA.classList.toggle("is-offline", by.mate !== "" && !by.mateOnline),
          bz.append(
            J("span", "tm-col tm-c-pname", by.name),
            J("span", "tm-col tm-c-plevel", String(by.level)),
            J("span", "tm-col tm-c-pparty", R(by.party)),
            J("span", "tm-col tm-c-pguild", by.guild),
            bA,
          ),
          bz.classList.toggle("is-selected", by.id === bc),
          bz.addEventListener("click", (bC) => {
            ((bc = by.id),
              bk(),
              bC.target !== bA || !by.mate
                ? bh(by, bC)
                : by.mateOnline && bh({ id: by.mateId, name: by.mate }, bC));
          }),
          bz
        );
      }),
    ),
      N(bb, bc !== 0));
  }
  function bl(by) {
    ((bd = by.players), bd.some((bz) => bz.id === bc) || (bc = 0), b9.set(by.page, by.pages), bk());
  }
  function bm() {
    return !ag.classList.contains("hidden");
  }
  function bn(by, bz) {
    by && (ax = by);
    let bA = !bm();
    (ag.classList.remove("hidden"), a9(ag), aq(by ? "my" : bz || (bA ? "my" : ao)));
  }
  function bo() {
    (ag.classList.add("hidden"), aK && aK.close());
    for (let by of Object.keys(aj)) clearTimeout(aj[by]);
  }
  function bp() {
    bm() && aa(ag) ? a9(ag) : bm() ? bo() : bn();
  }
  function bq() {
    bm() && ao === "my" && aN();
  }
  return (
    aS.set(1, 0),
    b9.set(1, 0),
    b1(),
    bk(),
    {
      open: bn,
      close: bo,
      toggle: bp,
      isOpen: bm,
      render: bq,
      setNearTeams: b2,
      setTeamView: b3,
      setNearPlayers: bl,
      addTab: ar,
      memberMenu: bi,
      currentTab: () => ao,
    }
  );
}
var tn = (ab, ac) => ab > 0 && !(ac > 0),
  en = ["无", "少林派", "全真教", "古墓派", "桃花岛", "白驼山", "明教"];
function nn(ab) {
  return ab > 99999999 ? Math.trunc(ab / 100000000) + "TT" : String(Math.trunc(ab));
}
function q(ab, ac, ad, af) {
  let ag = j(J("div", "cp-tf " + ac), ad, af);
  return (ab.append(ag), ag);
}
var kt = class {
  constructor(ab, ac) {
    ((this.pane = ab), (this.env = ac), (this.tip = new m(ac.ui)), (this.worn = new Map()));
    let ad = ac.t;
    ((this.flag = new o(ab)),
      (this.figure = new H()),
      ab.append(this.figure.node),
      ab.append(j(J("div", "cp-fight-title"), 233, 58)),
      this.buildHeader(ab, ad),
      this.buildEquip(ab),
      this.buildBars(ab, ad),
      this.buildCombat(ab),
      this.buildProgress(ab, ad),
      this.buildPoints(ab),
      (this.star = new Y(ac.ui)),
      this.star.node.classList.add("cp-star"),
      j(this.star.node, 137, 70),
      ab.append(this.star.node),
      (this.other = new s(ab, this.tip, { onShop: () => ac.onShop() })),
      (this.otherButton = j(
        this.other.makeButton(
          "wd-sp-other-btn",
          () => p,
          (af) => ac.onNotice && ac.onNotice(af),
        ),
        305,
        58,
      )),
      ab.append(this.otherButton),
      this.other.root.querySelector(".cp-other-detail").remove(),
      j(this.other.clip, 384, 3),
      this.clear());
  }
  ["buildHeader"](ab, ac) {
    let ad = a2(ac("MyConsort#配偶详细标题"), a0.BLUE20).lines.map((ao) =>
        ao
          .map((ap) => ap.t)
          .join("")
          .split(/\s{2,}/)
          .map((ap) => ap.trim())
          .filter(Boolean),
      ),
      af = q(ab, "lk-head wd-sp-head", 3, 4),
      ag = (ao, ap) => J("span", "lk-hl " + ap, ao || ""),
      ah = (ao) => J("span", "lk-hv " + ao),
      ai = (ao) => {
        let ap = J("div", "lk-hrow"),
          aq = J("div", "lk-hab"),
          ar = J("div", "lk-hc lk-hc-a"),
          as = J("div", "lk-hc lk-hc-b"),
          at = [ah("lk-hv1"), ah("lk-hv2"), ah("lk-hv3")];
        return (
          ar.append(ag(ao[0], "lk-hl1"), at[0], ag(ao[1], "lk-hl2")),
          as.append(at[1], ag(ao[2], "lk-hl3")),
          aq.append(ar, as),
          ap.append(aq, at[2]),
          af.append(ap),
          at
        );
      },
      [aj, ak, al] = [ad[0] || [], ad[1] || [], ad[2] || []];
    (([this.nameValue, this.levelValue, this.partyValue] = ai(aj)),
      ([this.guildValue, this.spouseValue, this.achieveValue] = ai(ak)),
      this.nameValue.classList.add("cp-name"));
    let am = J("div", "lk-hrow lk-hrow-bar"),
      an = (ao) => {
        let ap = J("div", "lk-hbar");
        return (ap.append(J("div", "cp-bar-bg"), ao.root), ap);
      };
    ((this.expBar = new E(B, 99, 5, {
      percent: !0,
      curTip: ac("MyConsort#当前经验"),
      maxTip: ac("MyConsort#本级经验"),
      tip: a1(ac("MyConsort#经验获得途径"), [a0.YELLOW, a0.GREEN]),
    })),
      (this.qiBar = new E(B, 99, 5, {
        percent: !0,
        curTip: ac("MyConsort#当前真气"),
        maxTip: ac("MyConsort#修炼上限"),
        tip: a1(Z["Attribute#真气获得途径"], [a0.YELLOW, a0.GREEN]),
      })),
      this.tip.attach(this.expBar.root, "bar", () => this.expBar.tipText()),
      this.tip.attach(this.qiBar.root, "bar", () => this.qiBar.tipText()),
      am.append(
        ag(al[0], "lk-hl1 lk-hc-exp"),
        an(this.expBar),
        ag(al[1], "lk-hl3 lk-hc-qi"),
        an(this.qiBar),
      ),
      af.append(am));
  }
  ["buildEquip"](ab) {
    let ac = j(J("div", "wd-sp-equip"), 4, 62);
    this.slotViews = new Map();
    for (let af of Object.keys(G)) {
      let ag = Number(af),
        ah = a4("it-eslot wd-sp-eslot");
      ((ah.slot = ag),
        j(ah.root, G[ag][0], G[ag][1]),
        this.bindTip(ah),
        ac.append(ah.root),
        this.slotViews.set(ag, ah));
    }
    ab.append(ac);
    let ad = a4("it-eslot wd-sp-eslot wd-sp-jade");
    ((ad.slot = n),
      j(ad.root, 125, 267),
      this.bindTip(ad),
      ab.append(ad.root),
      this.slotViews.set(n, ad));
  }
  ["bindTip"](ab) {
    let ac = ab.root;
    (ac.addEventListener("pointerenter", (ad) => {
      let af = this.env.items(),
        ag = this.worn.get(ab.slot);
      af &&
        ag &&
        af.tooltip.show(
          ag.id,
          () => af.describe(this.worn.get(ab.slot) || ag, "other", this.info ? this.info.name : ""),
          ad.clientX,
          ad.clientY,
          { anchor: ac },
        );
    }),
      ac.addEventListener("pointermove", (ad) => {
        let af = this.env.items();
        af && af.tooltip.move(ad.clientX, ad.clientY);
      }),
      ac.addEventListener("pointerleave", () => {
        let ad = this.env.items();
        ad && ad.tooltip.anchor === ac && ad.tooltip.hide();
      }),
      ac.addEventListener("dragstart", (ad) => ad.preventDefault()));
  }
  ["buildBars"](ab, ac) {
    let ad = j(J("div", "cp-bars wd-sp-bars"), 40, 315);
    for (let af = 0; af < 3; af++) ad.append(J("div", "cp-bar-bg cp-bar-bg-wide cp-bar-bg" + af));
    ((this.hpBar = new E(u, 156, 7)),
      (this.mpBar = new E(v, 156, 7)),
      (this.ppBar = new E(A, 156, 7)),
      [this.hpBar, this.mpBar, this.ppBar].forEach((ag, ah) => {
        (j(ag.root, 6, 3 + 15 * ah), ad.append(ag.root));
      }),
      a3(q(ad, "cp-hp-title", -30, -5), a2(ac("MyConsort#生命"), a0.BLUE20)),
      ab.append(ad));
  }
  ["buildCombat"](ab) {
    let ac =
      "<textformat leading='5'>" +
      ["攻　　击", "防　　御", "暴　　击", "闪　　避"].map((ad) => Z[ad]).join("<br>") +
      "<br><font color='" +
      a0.GREEN +
      "\x27>" +
      Z["攻击速度"] +
      "<br>" +
      Z["移动速度"] +
      "</font></textformat>";
    (a3(q(ab, "wd-sp-skill-title", 239, 79), a2(ac, a0.ORANGE)),
      (this.skillValue = q(ab, "cp-skill-value wd-sp-skill-value", 309, 79)));
  }
  ["buildProgress"](ab, ac) {
    (a3(q(ab, "wd-sp-progress", 213, 223), a2(ac("MyConsort#武功境界"), a0.ORANGE)),
      (this.kungfuBar = new E(B, 99, 5)),
      (this.meridianBar = new E(B, 99, 5)),
      (this.achieveBar = new E(B, 99, 5)),
      [
        [this.kungfuBar, 227],
        [this.meridianBar, 249],
        [this.achieveBar, 271],
      ].forEach(([ad, af]) => {
        (j(ad.root, 273, af), ab.append(ad.root));
      }));
  }
  ["buildPoints"](ab) {
    let ac = (ad, af) => "<textformat leading='7'>" + Z[ad] + "<br>" + Z[af] + "<br></textformat>";
    (a3(q(ab, "wd-sp-point", 216, 315), a2(ac("进攻型", "防御型"), a0.ORANGE)),
      a3(q(ab, "wd-sp-point", 306, 315), a2(ac("轻身型", "健体型"), a0.ORANGE)),
      (this.point1 = q(ab, "wd-sp-point-value", 261, 315)),
      (this.point2 = q(ab, "wd-sp-point-value", 351, 315)));
  }
  ["clear"]() {
    ((this.info = null), this.worn.clear());
    for (let ab of [
      this.nameValue,
      this.guildValue,
      this.levelValue,
      this.spouseValue,
      this.partyValue,
      this.achieveValue,
      this.skillValue,
      this.point1,
      this.point2,
    ])
      ab.textContent = "";
    for (let ac of [
      this.expBar,
      this.qiBar,
      this.hpBar,
      this.mpBar,
      this.ppBar,
      this.kungfuBar,
      this.meridianBar,
      this.achieveBar,
    ])
      ac.setValue(0, 0);
    (this.expBar.setType(B),
      this.figure.clear(),
      this.flag.set(0),
      this.star.set([]),
      this.renderEquip(),
      this.other.hideNow(),
      this.other.setDetail([]),
      this.other.setValues(0),
      this.other.setFight([0, 0, 0, 0, 0, 0, 0, 0]));
  }
  ["setInfo"](ab, ac) {
    ((this.info = ab), this.worn.clear());
    for (let af of ab.items) this.worn.set(af.slot, af);
    ((this.nameValue.textContent = ab.name),
      (this.guildValue.textContent = ab.guild),
      (this.levelValue.textContent = String(ab.level)),
      (this.spouseValue.textContent = ab.spouse),
      (this.partyValue.textContent = Z[en[ab.party]] || ""),
      (this.achieveValue.textContent = String(ab.achieve)),
      this.flag.set(ab.flag),
      tn(ab.level, ab.expNeed)
        ? (this.expBar.setType(z), this.expBar.setValue(0, 0))
        : (this.expBar.setType(B), this.expBar.setValue(ab.exp, ab.expNeed)),
      this.qiBar.setValue(ab.qi, ab.qiMax),
      this.hpBar.setValue(Math.floor(ab.hp), Math.floor(ab.maxHp)),
      this.mpBar.setValue(Math.floor(ab.mp), Math.floor(ab.mpMax)),
      this.ppBar.setValue(Math.floor(ab.pp), Math.floor(ab.ppMax)));
    let ad = [ab.atk, ab.def, ab.crit, ab.dodge, ab.attackSpeed, ab.moveSpeed];
    (a3(this.skillValue, {
      lines: ad.map((ag, ah) => [{ t: nn(ag), c: ah >= 4 ? a0.GREEN : a0.WHITE }]),
      leading: 5,
    }),
      this.kungfuBar.setValue(ab.kungfu, ab.kungfuMax),
      this.meridianBar.setValue(ab.meridian, ab.meridianMax),
      this.achieveBar.setValue(ab.achieve, ab.achieveMax),
      this.setPoints(ac),
      this.other.setValues(ab.prestige),
      this.star.set(ab.sets || []),
      this.renderEquip(),
      this.figure.set("mid" + ab.body, ab.look));
  }
  ["setPoints"](ab) {
    let ac = Array.isArray(ab) ? ab : [],
      ad = (af, ag) =>
        ac.length >= 4
          ? a2("<textformat leading='7'>" + af + "<br>" + ag + "<br></textformat>")
          : { lines: [], leading: 7 };
    (a3(this.point1, ad(Math.trunc(ac[0]), Math.trunc(ac[1]))),
      a3(this.point2, ad(Math.trunc(ac[2]), Math.trunc(ac[3]))));
  }
  ["setFight"](ab) {
    this.other.setFight(ab);
  }
  ["setDetail"](ab) {
    this.other.setDetail(ab);
  }
  ["renderEquip"]() {
    let ab = this.env.items();
    for (let [ac, ad] of this.slotViews) {
      let af = this.worn.get(ac) || null,
        ag = af && ab ? ab.def(af.id) : void 0;
      (a5(ad, ag, af, { mark: !1, broken: ac !== n }),
        a6(ad, af),
        (ad.root.draggable = !1),
        ac === n && ad.root.classList.toggle("hidden", !af));
    }
  }
  ["hide"]() {
    (this.tip.hide(), this.other.hideNow());
  }
};
function Be(ab, ac, ad) {
  let af = ab.game.skills;
  af && typeof af.useSongPhi == "function" ? af.useSongPhi(ad) : ac.send(897, (ag) => ag.i32(ad));
}
var cn = 5,
  dn = 6,
  Te = [0, 63, 103];
function pn(ab) {
  let ac = new Date(ab),
    ad = ac.getMinutes() < 10 ? "0" + ac.getMinutes() : String(ac.getMinutes());
  return (
    ac.getDate() +
    "-" +
    (ac.getMonth() + 1) +
    "-" +
    ac.getFullYear() +
    "\x20\x20" +
    ac.getHours() +
    ":" +
    ad
  );
}
var mn = "❤";
function hn(ab) {
  let ac = null;
  for (let ad of [...ab.children]) {
    let af = ad.textContent || "";
    ac !== null && !af.trimStart().startsWith(mn)
      ? ((ac.textContent = ac.textContent.trimEnd() + "\x20" + af.trim()), ad.remove())
      : ((ac = ad), ad.classList.add("wd-item"));
  }
  return ab;
}
function no(ab, ac, ad, af) {
  let ag = ac.t;
  af.classList.add("wd-consort");
  let ah = J("div", "wd-pane wd-pane-single"),
    ai = j(J("div", "wd-single-view"), 0, 20),
    aj = J("div", "wd-single-inner");
  (aj.append(
    d(
      ag("MyConsort#选择一个您心仪的另一半"),
      [c.purple, c.purple, c.purple, c.purple, c.purple, c.orange, c.orange],
      c.white,
    ),
    hn(
      d(
        ag("MyConsort#和合双修"),
        [
          c.green,
          c.green,
          c.green,
          c.green,
          c.orange,
          c.orange,
          c.orange,
          c.orange,
          c.orange,
          c.blue,
          c.blue,
          c.blue,
        ],
        c.white,
      ),
    ),
  ),
    ai.append(aj),
    ah.append(ai));
  let ak = new a8({ parent: ah, viewport: ai, content: aj, x: 366, y: 20, height: 338 });
  function al() {
    ak.update(aj.offsetHeight || 0, !0);
  }
  let am = J("div", "wd-pane wd-pane-detail"),
    an = new kt(am, {
      t: ag,
      ui: ab.ui,
      items: () => ab.game.items || null,
      onNotice: (aH) => ab.bus.emit("notice", { type: 1, text: aH }),
      onShop: () => {
        let aH = { sale: 1, handled: !1 };
        ab.bus.emit("prestige:open", aH);
      },
    }),
    ao = 0;
  (ab.bus.on("attr:fight", ({ id: aH, values: aI }) => {
    ao > 0 && aH === ao && Array.isArray(aI) && an.setFight(aI);
  }),
    ab.bus.on("look:detail", ({ id: aH, lines: aI }) => {
      ao > 0 && aH === ao && an.setDetail(aI);
    }));
  let ap = J("div", "wd-pane wd-pane-side"),
    aq = j(J("div", "wd-skills"), 7, 26),
    ar = j(
      L("tm-small", "smallButton", ag("MyConsort#新增轻语"), () => {
        ac.send(891, (aH) => aH.u8(0));
      }),
      115,
      70,
    ),
    as = j(J("div", "wd-whispers"), 5, 95),
    at = j(J("div", "wd-jade-fun"), 19, 243),
    au = j(
      L("tm-btn wd-w70", "secondButton", ag("MyConsort#更换玉佩"), () => ad.swap.show()),
      10,
      290,
    ),
    av = j(
      L("tm-btn wd-w75", "secondButton", ag("MyConsort#一纸休书"), () => ad.divorce.open()),
      90,
      290,
    ),
    aw = j(
      L("tm-btn", "secondButton", ag("#TA的资料"), () => {
        let aH = ac.state.info && ac.state.info.spouse;
        aH && ab.game.look && ab.game.look.open(aH.id);
      }),
      10,
      313,
    ),
    ax = j(
      L("tm-btn", "secondButton", ag("MyConsort#举办婚宴"), () => ab.bus.emit("feast:open")),
      90,
      313,
    ),
    ay = j(
      L("tm-btn", "secondButton", ag("MyConsort#TA的武功"), () => {}),
      10,
      336,
    );
  (ap.append(aq, ar, as, at, au, av, aw, ax, ay), af.append(am, ah, ap, an.other.clip));
  let az = 0;
  function aA() {
    let aH = Date.now();
    aH - az >= 350 && ((az = aH), ac.send(889));
  }
  function aB(aH, aI) {
    let aJ = ab.game.skillBar;
    !aJ ||
      typeof aJ.beginDrag != "function" ||
      ((aH.draggable = !0),
      aH.addEventListener("dragstart", (aK) => aJ.beginDrag(aK, aI)),
      aH.addEventListener("dragend", () => aJ.endDrag && aJ.endDrag()));
  }
  function aC() {
    ((aq.textContent = ""),
      ac.state.self.skills
        .filter((aH) => {
          let aI = ac.skill(aH);
          return !aI || aI.wugongType === cn;
        })
        .forEach((aH, aI) => {
          let aJ = ac.skill(aH),
            aK = h(aJ, !1);
          ((aK.style.left = aI * 40 + "px"),
            (aK.style.top = "0px"),
            aJ && aJ.useway === 1 && aJ.wugongType === 6
              ? (aK.classList.add("is-usable"),
                aK.addEventListener("dblclick", () => Be(ab, ac, aH)),
                aB(aK, aH))
              : ab.game.coupleSkill &&
                ab.game.coupleSkill.has(aH) &&
                (aK.classList.add("is-usable"),
                aK.addEventListener("dblclick", () => ab.game.coupleSkill.cast(aH)),
                aB(aK, aH)),
            aq.append(aK));
        }));
  }
  function aD(aH) {
    if (((at.textContent = ""), !aH)) return;
    let aI = ac.state.self;
    e([aI.jade]);
    let aJ = [{ node: h(ac.item(aI.jade), !0, f(aI)) }];
    for (let aK of [...aI.skills].sort((aL, aM) => aM - aL)) {
      let aL = ac.skill(aK);
      if (aL && aL.wugongType === dn && aJ.length < Te.length) {
        let aM = h(aL, !1);
        (aL.useway === 1 &&
          (aM.classList.add("is-usable"),
          aM.addEventListener("dblclick", () => Be(ab, ac, aK)),
          aB(aM, aK)),
          aJ.push({ node: aM }));
      }
    }
    aJ.forEach(({ node: aN }, aO) => {
      ((aN.style.left = Te[aO] + "px"), at.append(aN));
    });
  }
  function aE() {
    let aH = ac.state.info,
      aI = aH && aH.tag === 2 ? aH.spouse : null;
    if (!aI) {
      ((ao = 0), an.clear());
      return;
    }
    (ao !== aI.id && an.clear(),
      (ao = aI.id),
      an.setPoints(aI.points),
      ab.game.look &&
        ab.game.look.fetch &&
        ab.game.look.fetch(aI.id, (aJ) => {
          let aK = ac.state.info;
          ao === aJ.id &&
            aK &&
            aK.spouse &&
            aK.spouse.id === aJ.id &&
            an.setInfo(aJ, aK.spouse.points);
        }));
  }
  function aF() {
    as.textContent = "";
    for (let aH of ac.state.whispers) {
      let aI = J("div", "wd-whisper"),
        aJ = aH.who === 1 ? ag("XinzengqingyuListRender#您说") : ag("XinzengqingyuListRender#TA说");
      aI.append(
        J("div", "wd-whisper-head " + (aH.who === 1 ? c.green : c.yellow), aJ + "\x20" + pn(aH.at)),
        J("div", "wd-whisper-text wd-c-white", aH.text),
      );
      let aK = (aL) => {
        (aL.preventDefault(),
          P(
            ab.ui,
            [
              d(ag("WeddingTeam_Mediator#您希望删除轻语"), [c.red]).textContent,
              aH.text.slice(0, 30),
            ],
            [
              { label: ag("#确定"), run: () => ac.send(891, (aM) => aM.u8(2).i32(aH.id)) },
              { label: ag("#取消"), run: () => {} },
            ],
          ));
      };
      (aI.addEventListener("click", aK), aI.addEventListener("contextmenu", aK), as.append(aI));
    }
    as.scrollTop = as.scrollHeight;
  }
  function aG() {
    let aH = ac.state.self,
      aI = ac.state.info,
      aJ = aH.spouseId !== 0,
      aK = aJ && aI && aI.tag === 2 && aI.spouse;
    (ah.classList.toggle("hidden", aJ),
      aJ || al(),
      am.classList.toggle("hidden", !aJ),
      aJ || an.hide());
    for (let aL of [ar, au, av]) N(aL, aJ);
    (N(aw, !!aK && !!ab.game.look), N(ay, !1), N(ax, aJ && !!ab.game.feast), aD(aJ), aC(), aF());
  }
  return { request: aA, render: aG, renderWhispers: aF, onInfo: aE, sheet: an };
}
export {
  Pe as a,
  Re as b,
  yn as c,
  yt as d,
  wn as e,
  kn as f,
  be as g,
  En as h,
  Bn as i,
  wt as j,
  Qe as k,
  Rn as l,
  pn as m,
  hn as n,
  no as o,
};
