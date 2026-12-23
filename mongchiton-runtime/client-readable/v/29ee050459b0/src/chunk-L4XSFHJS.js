import { a as d, c as e } from "./chunk-APETKZ5O.js";
import {
  A as f,
  B as h,
  E,
  F as i,
  G as k,
  H as l,
  T as m,
  f as n,
  g as o,
  z as p,
} from "./chunk-2VQ6R7QO.js";
import { J as r, w as t } from "./chunk-NOBUJN2N.js";
import { c as u, s as x } from "./chunk-LJXN6APE.js";
import { a as y } from "./chunk-22EERFU2.js";
import { d as A, g as C } from "./chunk-DUIZS5LM.js";
var gt = "Mọi phím tắt",
  At = Object.freeze([52006, 52007, 52009, 52008]),
  kt = 2,
  Qt = 100,
  tn = 99,
  nn = 500,
  Y = Object.freeze([
    ["isSupplyHP", "u8"],
    ["hpCount", "u8"],
    ["hpType", "u8"],
    ["isSupplyMP", "u8"],
    ["mpCount", "u8"],
    ["mpType", "u8"],
    ["isSupplySP", "u8"],
    ["spCount", "u8"],
    ["spType", "u8"],
    ["isAutoUseCharExp", "u8"],
    ["isAutoUseCharZhenqi", "u8"],
    ["isAutoUseMountExp", "u8"],
    ["isAutoPickUpEquip", "u8"],
    ["equipMenpai", "u8"],
    ["equipLevel", "i32"],
    ["equipPinZhi", "u8"],
    ["isAutoPickUpTask", "u8"],
    ["isAutoPickUpDrug", "u8"],
    ["isAutoPickUpCaiLiao", "u8"],
    ["isAutoPickUpOther", "u8"],
    ["isAutoPickUpMoney", "u8"],
    ["charSkill", "i32"],
    ["mountSkill", "i32"],
    ["isAutoUseWuShenLinTi", "u8"],
    ["isAutoUseZhanYiJiAng", "u8"],
    ["afkRangeCount", "u8"],
    ["afkTime", "i32"],
    ["isAfkOverComeback", "u8"],
    ["isHideBoss", "u8"],
    ["isAutoUseFlower", "u8"],
    ["isAutoUseMountCaoLiao", "u8"],
    ["isAutoUseHuoLiShenDan", "u8"],
    ["isAutoUseDaMoShi", "u8"],
    ["isAutoUseGeKongDuQi", "u8"],
    ["isAutoUsePuDuCiHang", "u8"],
    ["isAutoUseFuQiShouHu", "u8"],
    ["isAutoUsePoXueKuangSha", "u8"],
    ["isAutoUseNingXueLiHun", "u8"],
    ["isAutoUseAllSKill", "u8"],
  ]);
function en() {
  let F = {};
  for (let [G] of Y) F[G] = 0;
  return ((F.charSkill = 0), F);
}
function on(F) {
  let G = {};
  for (let [H, I] of Y) G[H] = I === "i32" ? F.i32() : F.u8();
  return F.bad ? null : G;
}
function sn(F, G) {
  for (let [H, I] of Y) {
    let L = Number(G[H]) || 0;
    I === "i32" ? F.i32(L | 0) : F.u8(Math.max(0, Math.min(255, L | 0)));
  }
}
function cn(F, G) {
  let H = parseInt(String(F).replace(/[^0-9]/g, ""), 10) || 0;
  return String(H > G ? G : H);
}
function rn(F) {
  let G = [];
  for (let H of F) {
    let I = H.def;
    if (!I || At.includes(I.id)) continue;
    let L = I.mode !== kt && (I.tab === 1 || I.tab === 2 || I.tab === 4);
    (I.id === 50000 || L) && G.push({ id: I.id, name: I.name });
  }
  return (G.sort((M, S) => M.id - S.id), G.unshift({ id: 0, name: gt }), G);
}
function an() {
  let F = [0];
  for (let G = 7; G < 101; G++) F.push(G);
  return F;
}
var ut = -3,
  lt = 132;
function un(F) {
  return Math.max(0, Math.min(100, Math.trunc(((F - ut) / lt) * 100)));
}
function ln(F) {
  return (Math.max(0, Math.min(100, F)) / 100) * lt + ut;
}
function fn(F, G) {
  return String(F).replace(/\$(\d+)/g, (H, I) =>
    G[Number(I)] !== void 0 ? String(G[Number(I)]) : H,
  );
}
var J = Object.freeze({ Save: 1120, Start: 1121, Values: 1122, Spot: 1140 }),
  $ = Object.freeze({
    Config: 1130,
    State: 1131,
    Saved: 1132,
    Time: 1133,
    Target: 1134,
    Move: 1135,
    Spot: 1141,
    SelfPlay: 1142,
  });
for (let [c, s] of Object.entries(J)) r[s] = "C.Auto" + c;
for (let [c, s] of Object.entries($)) r[s] = "S.Auto" + c;
function ft(F, G, H = 0) {
  let L = (a2) => ({ sceneID: a2.sceneID, monsterID: a2.monsterID, x: a2.x | 0, y: a2.y | 0 });
  if (!F) return [];
  if (Array.isArray(F.selected) && F.selected.length) return F.selected.map(L);
  let M = Array.isArray(F.spots) ? F.spots : [],
    S = Math.max(1, Math.min(F.maxSelect | 0 || 5, 5)),
    T = M.filter((a2) => a2.isSuggested);
  T.length || (T = M.filter((a2) => a2.level <= G).sort((a2, a3) => a3.level - a2.level));
  let V = T.filter((a2) => a2.level <= G + 2),
    X = V.filter((a2) => !(a2.count < 8)),
    a0 = X.length ? X : V.length ? V : T;
  if (!a0.length) return [];
  let a1 = (Math.max(H | 0, 1) - 1) % a0.length;
  return a0.slice(a1).concat(a0.slice(0, a1)).slice(0, S).map(L);
}
var tt = Object.freeze([m]),
  bn = Object.freeze([n]),
  xn = Object.freeze([]),
  It = 500,
  yt = 8,
  vt = 30,
  Tt = 8000,
  St = 240000,
  _t = 5,
  bt = 300000,
  xt = 60000,
  Nt = 1500,
  Et = 300000,
  Ot = 12000,
  Q = 300000,
  Lt = "Đang chạy Tự chơi nhiệm vụ, hãy dừng trước",
  Mt = "Đã bật chế độ tự chơi. Bấm chuột xuống cảnh hoặc phím di chuyển để tắt.",
  Ct = "Đã tắt chế độ tự chơi.",
  Ut = "Người chơi điều khiển: đã tắt chế độ tự chơi.",
  Dt = /^\/tuchoi(?:\s+(\S+))?\s*$/i,
  Pt = ["off", "tat", "tắt", "0"],
  Rt = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "KeyZ", "KeyX", "Space"];
function B(F, G, H, I) {
  return Math.max(Math.abs(F - H), Math.abs(G - I));
}
function ht(F) {
  let G = Dt.exec(String(F || "").trim());
  return G ? !(G[1] && Pt.includes(G[1].toLowerCase())) : null;
}
function Kt(F, G, H = () => !1, I = tt) {
  for (let { info: L, task: M, loop: S } of F) {
    if (!I.includes(L.type) || H(L.id) || (S && (S.pickItem > 0 || S.pickMount > 0))) continue;
    let T = (V, X) => ({
      kind: "npc",
      act: X,
      taskId: L.id,
      npcId: V.id,
      sceneId: V.sceneId,
      x: V.x,
      y: V.y,
      name: L.name,
    });
    if (M.state === h) {
      if (G >= L.endLevel && L.endNpc.id > 0 && L.endNpc.sceneId > 0) return T(L.endNpc, "handin");
      continue;
    }
    if (M.state === p) {
      if (
        G >= L.level &&
        (L.upLevel <= 0 || G <= L.upLevel) &&
        L.acceptNpc.id > 0 &&
        L.acceptNpc.sceneId > 0
      )
        return T(L.acceptNpc, "accept");
      continue;
    }
    if (M.state === f)
      for (let V = 0; V < L.objectives.length; V++) {
        let X = L.objectives[V];
        if (!((M.counts[V] || 0) >= X.need)) {
          if (!(X.sceneId > 0)) break;
          if (X.kind === i) return T({ id: X.id, sceneId: X.sceneId, x: X.x, y: X.y }, "talk");
          if (X.kind === E || X.kind === k)
            return { kind: "kill", taskId: L.id, sceneId: X.sceneId, x: X.x, y: X.y, name: L.name };
          break;
        }
      }
  }
  return { kind: "grind" };
}
function nt(F) {
  let G = (M) => (typeof F.querySelector == "function" ? F.querySelector(M) : null),
    H = [G(".pk-revive"), G(".pb-revive")].find((M) => M && !M.classList.contains("hidden"));
  if (!H) return !1;
  let I = (...M) => {
      for (let S of M) {
        let T = H.querySelector(S);
        if (T && !T.disabled && !T.classList.contains("is-off")) return T;
      }
      return null;
    },
    L = I(".pk-rv-here", ".pb-revive-here") || I(".pk-rv-town", ".pb-revive-town");
  return (L && L.click(), !!L);
}
function et(F, G) {
  if (F.next) return (F.underEl.click(), !0);
  if (G) {
    for (let I of F.listEl.querySelectorAll(".npc-task"))
      if (String(I.textContent).includes("]" + G + "(")) return (I.click(), !0);
  }
  let H = F.listEl.querySelector(".npc-leave");
  return (H ? H.click() : F.close(), !1);
}
function Nn(X, a0) {
  let { game: a1, scene: a2, socket: a3 } = X,
    a4 = {
      on: !1,
      kinds: tt,
      goal: null,
      goalKey: "",
      tries: 0,
      waitUntil: 0,
      nextAt: 0,
      traveling: !1,
      travelDeadline: 0,
      skip: new Map(),
      spot: null,
      spotLevel: 0,
      spotAt: 0,
      spotAsked: 0,
      bai: { hoi: 0, lan: 0, ds: null, gui: 0, ta: !1, nghi: 0 },
      zhenqi: -1,
      sitting: !1,
      sitUntil: 0,
      satForZero: !1,
      diedAt: 0,
      status: "",
    },
    a5 = document.createElement("div");
  ((a5.className = "af-selfplay-status t-sys-tip hidden"), X.ui.appendChild(a5));
  function a6(ao) {
    a4.status !== ao && ((a4.status = ao), (a5.textContent = ao ? "Tự chơi: " + ao : ""));
  }
  let a7 = (ao) => y.emit("notice", { type: x, text: ao }),
    a8 = () => a1.tasks || null,
    a9 = () => (a1.attr ? a1.attr.level : 1);
  function aa(ao, ap = "") {
    if (a4.on !== ao) {
      if (ao && a0.tuLamNv && a0.tuLamNv.dangChay) {
        a7(Lt);
        return;
      }
      ((a4.on = ao),
        (a4.goal = null),
        (a4.goalKey = ""),
        (a4.tries = 0),
        (a4.waitUntil = 0),
        (a4.nextAt = 0),
        (a4.traveling = !1),
        (a4.diedAt = 0),
        a5.classList.toggle("hidden", !ao),
        a6(ao ? "bắt đầu" : ""),
        ao ||
          ((a4.kinds = tt),
          y.emit("travel:cancel"),
          a0.state.isStart && a0.stop(),
          a4.bai.ta && a3.send(d.Stop),
          (a4.bai = { hoi: 0, lan: 0, ds: null, gui: 0, ta: !1, nghi: 0 })),
        a7(ao ? Mt : ap || Ct),
        y.emit("auto:selfplay", { on: ao }));
    }
  }
  function ab(ao) {
    let ap = typeof X.ui.querySelector == "function" ? X.ui.querySelector(ao) : null;
    return !ap || ap.disabled || ap.classList.contains("is-off") || ap.classList.contains("hidden")
      ? null
      : ap;
  }
  function ac(ao) {
    (a4.diedAt === 0 && (a4.diedAt = ao),
      a6("đang chờ hồi sinh"),
      !(ao - a4.diedAt < Nt) && nt(X.ui) && (a4.diedAt = ao));
  }
  function ad(ao) {
    let ap = a4.goal,
      aq = a8(),
      ar =
        ap && ap.kind === "npc" && ao.npcId === ap.npcId && aq
          ? aq.store.infos.get(ap.taskId)
          : null;
    et(ao, ar ? ar.name : "") || (a4.waitUntil = 0);
  }
  function ae(ao) {
    if (a4.sitting) {
      if (a4.zhenqi > 0 || ao >= a4.sitUntil) {
        let aq = ab(".mount-sit");
        return (
          aq && a2.main && a2.main.sitting && aq.click(),
          (a4.sitting = !1),
          (a4.satForZero = a4.zhenqi <= 0),
          !1
        );
      }
      return (a6("ngồi đả toạ vì cạn chân khí"), !0);
    }
    if (a4.zhenqi !== 0 || a4.satForZero || a0.state.isStart || (a2.main && a2.main.moving))
      return !1;
    let ap = ab(".mount-sit");
    return ap
      ? (y.emit("travel:cancel"),
        ap.click(),
        (a4.sitting = !0),
        (a4.sitUntil = ao + xt),
        a6("ngồi đả toạ vì cạn chân khí"),
        !0)
      : !1;
  }
  function af(ao, ap) {
    let aq = a8();
    if (a0.state.isStart) {
      a0.stop();
      return;
    }
    if ((a4.traveling && ap < a4.travelDeadline) || ap < a4.waitUntil) return;
    if (a4.tries >= _t) {
      (a4.skip.set(ao.taskId, ap + bt),
        a7('Tự chơi: tạm bỏ nhiệm vụ "' + ao.name + '" (không làm được), chuyển việc khác.'));
      return;
    }
    (a4.tries++, (a4.waitUntil = ap + Tt));
    let ar = ao.act === "accept" ? "nhận" : ao.act === "handin" ? "trả" : "trò chuyện";
    (a6("tới NPC để " + ar + ' nhiệm vụ "' + ao.name + "\x22"),
      aq.goTo({ npcId: ao.npcId, sceneId: ao.sceneId, x: ao.x, y: ao.y, bay: !0 }));
  }
  function ag(ao, ap, aq) {
    let ar = a2.main,
      as = a2.info && a2.info.id === ao.sceneId ? B(ar.tx, ar.ty, ao.x, ao.y) : 1 / 0;
    if (a0.state.isStart) {
      as > vt ? a0.stop() : a6(ap);
      return;
    }
    if (as <= yt) {
      aq >= a4.waitUntil &&
        ((a4.waitUntil = aq + 2000), y.emit("travel:cancel"), a0.start(), a6(ap));
      return;
    }
    if ((a4.traveling && aq < a4.travelDeadline) || aq < a4.waitUntil) return;
    ((a4.waitUntil = aq + 2000), a6("đi tới bãi quái" + (ao.name ? "\x20" + ao.name : "")));
    let au = a8();
    au
      ? au.goTo({ npcId: 0, sceneId: ao.sceneId, x: ao.x, y: ao.y, bay: !0 })
      : y.emit("travel:to", { sceneId: ao.sceneId, tx: ao.x, ty: ao.y });
  }
  function ah(ao) {
    let ap = a4.bai;
    if (!A || ao < ap.nghi) return !1;
    let aq = a1.trochien && a1.trochien.status;
    if (aq && aq.isRunning)
      return aq.mode !== e.TRAIN ? !1 : ((ap.gui = 0), a6("Train quái bãi đã chọn"), !0);
    if (ap.gui) return ao - ap.gui < Ot ? !0 : ((ap.gui = 0), (ap.ta = !1), (ap.nghi = ao + Q), !1);
    if (ap.ds === null)
      return ap.lan >= 3
        ? ((ap.lan = 0), (ap.hoi = 0), (ap.nghi = ao + Q), !1)
        : (ao - ap.hoi >= 5000 &&
            ((ap.hoi = ao),
            ap.lan++,
            a3.send(d.TrainOpen, (as) => as.i32(0)),
            a6("tìm bãi Train quái")),
          !0);
    let ar = ap.ds;
    return (
      (ap.ds = null),
      (ap.hoi = 0),
      (ap.lan = 0),
      ar.length
        ? (a3.send(d.TrainStart, (as) => {
            as.u8(ar.length);
            for (let au of ar) as.i32(au.sceneID).i32(au.monsterID).i16(au.x).i16(au.y);
          }),
          (ap.gui = ao),
          (ap.ta = !0),
          a6("bắt đầu Train quái bãi đã chọn"),
          !0)
        : ((ap.nghi = ao + Q), !1)
    );
  }
  function ai(ao) {
    if (ah(ao)) return;
    let ap = a9();
    if (!(
      !(a4.spot !== null && a4.spotLevel === ap && ao - a4.spotAt < Et) &&
      ((ao - a4.spotAsked >= 3000 || a4.spotAsked === 0) &&
        ((a4.spotAsked = ao), a3.send(J.Spot), a6("tìm bãi quái hợp cấp")),
      a4.spot === null)
    )) {
      if (!(a4.spot.sceneId > 0)) {
        (!a0.state.isStart && ao >= a4.waitUntil && ((a4.waitUntil = ao + 5000), a0.start()),
          a6("treo máy tại chỗ"));
        return;
      }
      ag(a4.spot, "đánh quái hợp cấp (" + a4.spot.name + " cấp " + a4.spot.level + ")", ao);
    }
  }
  function aj(ao) {
    let ap = a2.main;
    if (!a1.self || a1.loading || !ap || !a2.info) return;
    if (ap.dead) {
      ac(ao);
      return;
    }
    a4.diedAt = 0;
    let aq = a8();
    if (aq && aq.dialog.isOpen) {
      ad(aq.dialog);
      return;
    }
    if (ae(ao)) return;
    for (let [au, av] of a4.skip) ao >= av && a4.skip.delete(au);
    let ar = aq ? Kt(aq.store.list(), a9(), (aw) => a4.skip.has(aw), a4.kinds) : { kind: "grind" },
      as =
        ar.kind === "grind"
          ? "grind"
          : ar.kind +
            ":" +
            (ar.act || "") +
            ":" +
            ar.taskId +
            ":" +
            ar.sceneId +
            ":" +
            ar.x +
            ":" +
            ar.y;
    (as !== a4.goalKey && ((a4.goalKey = as), (a4.tries = 0), (a4.waitUntil = 0)),
      (a4.goal = ar),
      ar.kind === "npc"
        ? af(ar, ao)
        : ar.kind === "kill"
          ? ag(ar, 'làm nhiệm vụ "' + ar.name + "\x22", ao)
          : ai(ao));
  }
  (a2.hooks.update.push((ao) => {
    a4.on && ao >= a4.nextAt && ((a4.nextAt = ao + It), aj(ao));
  }),
    a3.on($.Spot, (ao) => {
      let ap = {
        sceneId: ao.i32(),
        x: ao.i16(),
        y: ao.i16(),
        monsterId: ao.i32(),
        level: ao.u16(),
        name: ao.str(),
      };
      ao.bad || ((a4.spot = ap), (a4.spotLevel = a9()), (a4.spotAt = a1.nowMs));
    }),
    y.on("trochien:train", (ao) => {
      a4.on &&
        a4.bai.hoi &&
        a4.bai.ds === null &&
        ao &&
        Array.isArray(ao.spots) &&
        (a4.bai.ds = ft(ao, a9(), A));
    }),
    a3.on($.SelfPlay, (ao) => {
      let ap = ao.u8() === 1;
      ao.bad || aa(ap);
    }),
    y.on("zhenqi", (ao) => {
      ((a4.zhenqi = ao.now), ao.now > 0 && (a4.satForZero = !1));
    }),
    y.on("travel:started", () => {
      a4.on && ((a4.traveling = !0), (a4.travelDeadline = a1.nowMs + St));
    }),
    y.on("travel:ended", () => {
      a4.traveling = !1;
    }),
    y.on("task:result", (ao) => {
      a4.on && ao && ao.ok && ((a4.waitUntil = 0), (a4.tries = 0));
    }),
    y.on("self:info", () => {
      (a4.on && aa(!1),
        (a4.spot = null),
        (a4.bai = { hoi: 0, lan: 0, ds: null, gui: 0, ta: !1, nghi: 0 }),
        (a4.zhenqi = -1),
        a4.skip.clear());
    }));
  let ak = () => {
      a4.on && aa(!1, Ut);
    },
    al = typeof document.getElementById == "function" ? document.getElementById("game") : null;
  (al && al.addEventListener("pointerdown", ak),
    typeof window < "u" &&
      typeof window.addEventListener == "function" &&
      window.addEventListener("keydown", (ao) => {
        let ap = document.activeElement;
        !(ap && (ap.tagName === "INPUT" || ap.tagName === "TEXTAREA" || ap.isContentEditable)) &&
          !ao.ctrlKey &&
          Rt.includes(ao.code) &&
          ak();
      }),
    y.on("hud:button", (ao) => {
      ao.name === "afk-toggle" && ak();
    }));
  let am = u.onSubmit;
  return (
    am &&
      (u.onSubmit = (ao) => {
        let ap = ht(ao);
        return ap === null ? am(ao) : (aa(ap), !0);
      }),
    {
      state: a4,
      on: (ao) => {
        (ao && ao !== a4.kinds && ((a4.kinds = ao), (a4.goalKey = "")), aa(!0));
      },
      off: () => aa(!1),
      toggle: () => aa(!a4.on),
      step: aj,
      command: (ao) => {
        let ap = ht(ao);
        return (ap !== null && aa(ap), ap !== null);
      },
    }
  );
}
var qt = 1000,
  $t = 8,
  it = 90,
  dt = 8,
  ot = 5,
  Bt = 6,
  Ht = 30,
  Gt = 10,
  Vt = 10,
  Ft = 120,
  Xt = 3,
  pt = 4,
  zt = 3,
  v = Object.freeze({
    ngay: { type: n, tag: "[AutoDailyTask]", ten: "Nhiệm Vụ Ngày", ky: "hôm nay", nv: "NV ngày" },
    tuan: { type: o, tag: "[AutoWeeklyTask]", ten: "Nhiệm Vụ Tuần", ky: "tuần này", nv: "NV tuần" },
    vuotai: { va: !0, tag: "[FubenRun]", ten: "vượt ải" },
  });
function jt() {
  try {
    let F = JSON.parse(C(globalThis.localStorage).getItem("vlcm_vuotai") || "[]");
    return Array.isArray(F) ? F : [];
  } catch {
    return [];
  }
}
function Kn(F) {
  try {
    C(globalThis.localStorage).setItem("vlcm_vuotai", JSON.stringify(F));
  } catch {}
}
var Zt = (F) => F.filter((G) => G && G.bat && G.lan > 0 && G.id > 0),
  wt = "Vui lòng mở Thiết lập, chọn phó bản và bấm Xác nhận.",
  Wt = "Vui lòng chọn 1 mục trong tab 'Nhiệm vụ & hoạt động' trước khi bật tự động.";
function Yt(F) {
  let G = F.info.objectives;
  for (let H = 0; H < G.length; H++)
    if ((F.task.counts[H] || 0) < G[H].need) return { i: H, o: G[H] };
  return null;
}
var mt = (F) => F.task.counts.reduce((G, H) => G + Math.max(0, H || 0), 0);
function Jt(F, G, H, I) {
  let L = null,
    M = null,
    S = 1 / 0,
    T = 1 / 0;
  if (!H) return null;
  for (let V of F) {
    if (V.kind !== t || V.dead || !V.name || !G(V.cfgId)) continue;
    let X = (V.tx - I.tx) ** 2 + (V.ty - I.ty) ** 2;
    V.name === H
      ? X < S && ((S = X), (L = V))
      : (V.name.includes(H) || H.includes(V.name)) && X < T && ((T = X), (M = V));
  }
  return L || M;
}
function qn(X, a0) {
  let { game: a1, scene: a2 } = X,
    a3 = {
      chon: "",
      on: !1,
      muc: null,
      pha: "cho",
      nextAt: 0,
      cho: 0,
      ket: 0,
      thu: 0,
      vang: 0,
      tienDo: -1,
      san: 0,
      batId: 0,
      batCho: 0,
      chet: 0,
      tuBatTreo: !1,
    },
    a4 = (ap) => y.emit("notice", { type: x, text: ap }),
    a5 = () => a1.tasks || null;
  function a6() {
    let ap = a5();
    return (
      (ap && ap.store.list().find((aq) => aq.info.type === a3.muc.type && aq.task.state <= h)) ||
      null
    );
  }
  function a7() {
    let ap = a1.mounts,
      aq = ap ? ap.maxSlot() : 0;
    return aq > 0 && ap.list().length >= aq;
  }
  function a8(ap) {
    ap && !a0.state.isStart
      ? (y.emit("travel:cancel"), a0.start(), (a3.tuBatTreo = !0))
      : !ap && a3.tuBatTreo && (a0.state.isStart && a0.stop(), (a3.tuBatTreo = !1));
  }
  function a9() {
    let ap = a1.loopTask;
    (ap && ap.cyc && ap.cyc.isOpen && ap.cyc.close(), ap && ap.popups && ap.popups.close());
  }
  function aa(ap) {
    ((a3.pha = ap),
      (a3.cho = 0),
      (a3.ket = 0),
      (a3.thu = 0),
      (a3.san = 0),
      (a3.batId = 0),
      (a3.batCho = 0));
  }
  function ab(ap = "", aq = "") {
    if (!a3.on) return;
    let ar = a3.muc;
    ((a3.on = !1),
      (a3.muc = null),
      aa("cho"),
      a1.tasks && (a1.tasks.loop.tuNop = null),
      y.emit("travel:cancel"),
      a8(!1),
      a9(),
      ap && a4((aq || ar.tag) + " Dừng: " + ap),
      y.emit("tuchoi:state", { on: !1 }));
  }
  function ac(ap) {
    let aq = a1.trochien && a1.trochien.status;
    return aq && aq.isRunning
      ? "Trợ Chiến"
      : a0.selfPlay && a0.selfPlay.state.on
        ? "chế độ tự chơi"
        : a0.state.isStart && !ap
          ? "Tự đánh"
          : "";
  }
  function ad(ap) {
    let aq = v[ap];
    if (!aq || a3.on) return;
    ((a3.on = !0),
      (a3.muc = aq),
      (a3.vang = 0),
      (a3.chet = 0),
      (a3.tienDo = -1),
      (a3.tuBatTreo = !1),
      (a3.nextAt = 0),
      aa("cho"));
    let ar = a5();
    (ar &&
      (ar.loop.tuNop = (as) => {
        let au = a6();
        as ? as() : ab("Không đủ vật phẩm/ngựa để giao nv '" + (au ? au.info.name : "") + "\x27.");
      }),
      a9(),
      a4(aq.tag + " Bắt đầu tự động làm " + aq.ten + "."),
      y.emit("tuchoi:state", { on: !0 }));
  }
  function ae(ap) {
    if (a3.on && a3.muc.va) {
      let ar = a1.trochien;
      (ar && ar.vuotAi && ar.vuotAi.stop(), ab());
      return;
    }
    if (a3.on) {
      ab("Tắt thủ công.", v.ngay.tag);
      return;
    }
    if (!v[a3.chon]) {
      a4(Wt);
      return;
    }
    let aq = ac(ap === !0);
    if (aq) {
      a4("Đang chạy " + aq + ", hãy dừng trước");
      return;
    }
    if (v[a3.chon].va) {
      af();
      return;
    }
    ad(a3.chon);
  }
  function af() {
    let ap = a1.trochien,
      aq = Zt(jt());
    if (!aq.length) {
      a4(v.vuotai.tag + "\x20" + wt);
      return;
    }
    !ap ||
      !ap.vuotAi ||
      !ap.vuotAi.batDau(aq) ||
      ((a3.on = !0), (a3.muc = v.vuotai), y.emit("tuchoi:state", { on: !0 }));
  }
  let ag = (ap, aq) =>
    a2.info && a2.info.id === ap.sceneId && B(a2.main.tx, a2.main.ty, ap.x, ap.y) <= aq;
  function ah(ap, aq) {
    let ar = a5(),
      as = aq ? ap.info.acceptNpc : ap.info.endNpc;
    if (ar.dialog.isOpen) {
      et(ar.dialog, ar.dialog.npcId === as.id ? ap.info.name : "");
      return;
    }
    if (a2.main.moving) {
      a3.ket = 0;
      return;
    }
    if (!ag(as, Xt)) {
      if (++a3.ket >= it) {
        ab(
          aq
            ? "Mắc kẹt khi di chuyển tới Trưởng Lão."
            : "Mắc kẹt khi quay về Trưởng Lão để giao nv.",
        );
        return;
      }
      (a3.ket === 1 || a3.ket % ot === 0) &&
        ar.goTo({ npcId: as.id, sceneId: as.sceneId, x: as.x, y: as.y, bay: !0 });
      return;
    }
    if (
      ((a3.ket = 0),
      a3.cho === 0 && ar.goTo({ npcId: as.id, sceneId: as.sceneId, x: as.x, y: as.y }),
      !(++a3.cho < $t))
    ) {
      if (((a3.cho = 0), ++a3.thu > dt)) {
        ab(
          aq
            ? "Server không trả về nv sau khi nhận (có thể đã hết lượt hoặc bị từ chối)."
            : "Không giao được nv (server từ chối hoặc thiếu vật phẩm).",
        );
        return;
      }
      a4(
        a3.muc.tag +
          "\x20" +
          (aq ? "Nhận" : "Giao") +
          " nv chưa được (nghi khoảng cách quá xa) — đổi vị trí thử lại (" +
          a3.thu +
          "/" +
          dt +
          ").",
      );
    }
  }
  function ai(ap, aq) {
    if (a2.main.moving) {
      a3.ket = 0;
      return;
    }
    if (ag(aq.o, Math.max(pt, aq.o.dis || 0))) {
      (aa("danh"), (a3.tienDo = mt(ap)), aq.o.kind !== l && a8(!0));
      return;
    }
    if (++a3.ket >= it) {
      ab("Mắc kẹt khi di chuyển tới đích của nv '" + ap.info.name + "\x27.");
      return;
    }
    (a3.ket === 1 || a3.ket % ot === 0) &&
      (a8(!1), a5().goTo({ npcId: 0, sceneId: aq.o.sceneId, x: aq.o.x, y: aq.o.y, bay: !0 }));
  }
  function aj(ap, aq, ar, as) {
    let au = null,
      av = 1 / 0;
    for (let aw of a2.chars.values())
      if (aw.kind === t && !aw.dead && aw.cfgId === ap) {
        let ax = B(aw.tx, aw.ty, aq, ar);
        ax <= as && ax < av && ((av = ax), (au = aw));
      }
    return au;
  }
  function ak(ap, aq) {
    let ar = a2.main,
      as = aq.o.kind === E && aj(aq.o.id, ar.tx, ar.ty, Gt);
    if (!ag(aq.o, Math.max(pt, aq.o.dis || 0)) && !as && !ar.moving) {
      (a8(!1), aa("lam"));
      return;
    }
    let au = mt(ap);
    if (au > a3.tienDo) ((a3.tienDo = au), (a3.ket = 0));
    else {
      if (++a3.ket >= it) {
        ab(
          "Không tiến triển khi làm nv '" +
            ap.info.name +
            "' (có thể thiếu tiền/quái không spawn).",
        );
        return;
      }
    }
    if (aq.o.kind === l) {
      al(aq.o);
      return;
    }
    if (as) {
      a8(!0);
      return;
    }
    if (a3.ket > 0 && a3.ket % ot === 0 && a2.info.id === aq.o.sceneId) {
      a3.san = Math.min(Ht, a3.san + Bt);
      let av = aj(aq.o.id, aq.o.x, aq.o.y, a3.san);
      if (av) {
        (a8(!1), y.emit("travel:to", { sceneId: aq.o.sceneId, tx: av.tx, ty: av.ty }));
        return;
      }
    }
    ar.moving || a8(!0);
  }
  function al(ap) {
    if ((a8(!1), a3.batId)) {
      let as = a2.chars.get(a3.batId);
      if (!as || as.dead) ((a3.batId = 0), (a3.batCho = 0));
      else {
        if (a2.main.moving || a3.batCho-- > 0) return;
      }
    } else {
      if (a2.main.moving) return;
    }
    let aq = a1.mounts && a1.mounts.wild,
      ar = aq ? Jt(a2.chars.values(), aq, ap.name, a2.main) : null;
    ar && ((a3.batId = ar.id), (a3.batCho = Vt), a1.interact(ar));
  }
  function am() {
    if (
      (a3.chet === 0 && a4(a3.muc.tag + " Nhân vật đã chết — tự hồi sinh rồi làm tiếp."),
      ++a3.chet > Ft)
    ) {
      ab("Nhân vật đã chết quá lâu mà không hồi sinh được.");
      return;
    }
    a3.chet > 1 && nt(X.ui);
  }
  function ao() {
    if (a3.muc && a3.muc.va) return;
    let ap = a2.main,
      aq = a5();
    if (!a1.self || a1.loading || !ap || !a2.info || !aq) return;
    if (ap.dead) {
      (a8(!1), am());
      return;
    }
    a3.chet > 0 &&
      ((a3.chet = 0),
      a4(a3.muc.tag + " Đã hồi sinh — tiếp tục làm " + a3.muc.ten + "."),
      aa("cho"));
    let ar = a6();
    if (!ar) {
      ++a3.vang >= zt && ab("Đã hết " + a3.muc.ten + " có thể nhận " + a3.muc.ky + ".");
      return;
    }
    a3.vang = 0;
    let as = ar.task.state;
    if (as === h) {
      (a3.pha !== "tra" && (a8(!1), aa("tra")), ah(ar, !1));
      return;
    }
    if (as === p) {
      (a3.pha !== "nhan" && (a8(!1), aa("nhan")), ah(ar, !0));
      return;
    }
    if (as !== f) return;
    let au = Yt(ar);
    if (!au || !(au.o.sceneId > 0) || (au.o.kind !== E && au.o.kind !== l)) {
      ab("Nv '" + ar.info.name + "' không xác định được điểm đến -> bỏ qua.");
      return;
    }
    if (au.o.kind === l && a7()) {
      ab("Thú cưỡi đã đầy, hãy thả bớt rồi bấm lại.");
      return;
    }
    (a3.pha !== "lam" && a3.pha !== "danh" && (a9(), aa("lam")),
      a3.pha === "lam" ? ai(ar, au) : ak(ar, au));
  }
  return (
    a2.hooks.update.push((ap) => {
      a3.on && ap >= a3.nextAt && ((a3.nextAt = ap + qt), ao());
    }),
    y.on("tuchoi:bam", ae),
    y.on("trochien:status", ({ status: ap }) => {
      let aq = ap.isRunning && ap.mode === e.PHO_BAN;
      a3.on && a3.muc.va && !aq
        ? ab()
        : !a3.on &&
          aq &&
          ap.vuotAi &&
          ((a3.on = !0),
          (a3.chon = "vuotai"),
          (a3.muc = v.vuotai),
          y.emit("tuchoi:state", { on: !0 }));
    }),
    y.on("task:result", (ap) => {
      a3.on && ap && ap.ok && ((a3.cho = 0), setTimeout(a9, 0));
    }),
    y.on("self:info", () => ab()),
    {
      state: a3,
      get chon() {
        return a3.chon;
      },
      set chon(ap) {
        let aq = v[ap] ? ap : "";
        (aq && aq !== a3.chon && a3.on && ae(), (a3.chon = aq));
      },
      get dangChay() {
        return a3.on;
      },
      bam: ae,
      batTuTick: () => !a3.on && ae(!0),
      dungTay: () => a3.on && ae(),
      nhip: ao,
    }
  );
}
export {
  Qt as a,
  tn as b,
  nn as c,
  en as d,
  on as e,
  sn as f,
  cn as g,
  rn as h,
  an as i,
  ut as j,
  lt as k,
  un as l,
  ln as m,
  fn as n,
  J as o,
  $ as p,
  ft as q,
  tt as r,
  bn as s,
  xn as t,
  Kt as u,
  Nn as v,
  jt as w,
  Kn as x,
  qn as y,
};
