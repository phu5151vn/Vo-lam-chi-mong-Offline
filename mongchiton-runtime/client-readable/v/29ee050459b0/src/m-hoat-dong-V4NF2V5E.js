import { a as c, b as d, c as e, d as f } from "./chunk-JXYCFMD2.js";
import "./chunk-6W54ZZM5.js";
import {
  A as g,
  C as h,
  D as i,
  G as j,
  O as k,
  Q as l,
  R as m,
  r,
  s as n,
  t as o,
  v as p,
  w as q,
} from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import {
  a as t,
  b as u,
  c as v,
  d as x,
  e as y,
  g as z,
  h as A,
  i as C,
  j as D,
  m as E,
} from "./chunk-Y6DNHZUJ.js";
import { a as F } from "./chunk-4ADNWBYN.js";
import { a as G, g as H, j as I, l as K, m as L } from "./chunk-L3BNZUPX.js";
import "./chunk-ZSJPWQZ5.js";
import "./chunk-I2U25YQQ.js";
import "./chunk-PLARAXIY.js";
import { a as M, g as N, h as O, i as P, q as R, s as S } from "./chunk-PZ2RIQ5K.js";
import { b as T, d as V } from "./chunk-SQGTAHHV.js";
import "./chunk-PI46AC43.js";
import "./chunk-77CHULEZ.js";
import { k as W } from "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import "./chunk-QFW2SN56.js";
import "./chunk-ENOQP7AN.js";
import { n as X, o as Y } from "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-5LYL4IQS.js";
import "./chunk-WOT6VMZA.js";
var U = {
    heads: ["Tên BOSS", "Cấp", "Bản đồ", "Trạng thái", "Người tiêu diệt"],
    level: "Cấp ",
    wait: "(Chưa hiện)",
    shown: "(Đã hiện)",
    state: "Trạng thái hiện tại",
    stateWait: "Đợi xuất hiện",
    next: "Đợt sau:",
    alive: "Đã làm mới",
    hp: "SL còn lại: ",
    skill: "Võ công",
    drop: "Xác suất rơi",
  },
  gn = [
    [338, 234],
    [572, 80],
    [652, 200],
    [852, 130],
    [982, 220],
  ],
  bn = 10;
function Jn(a0) {
  let { pane: a1, now: a2 } = a0,
    a3 = null,
    a4 = 0,
    a5 = 0,
    a6 = 0,
    a7 = !1,
    a8 = new F(a2);
  c(a1, "nen-boss", 78, 130, 1124, 548);
  let a9 = c(a1, "boss-hoa", 78, 534, 250, 145);
  U.heads.forEach((au, av) => d(a1, au, "mhd-ngoc mhd-giua", gn[av][0], 134.5, gn[av][1], 27));
  let aa = r("div", "mk-abs");
  a1.append(aa);
  let ab = n(r("div", "mhd-chan-dung"), { x: 131, y: 182 }),
    ac = r("div", "mk-abs");
  (ab.append(ac), a1.append(ab));
  let ad = (au, av, aw) => {
      let ax = p(q(n(r("button", "mhd-mui " + au), { x: av, y: 639, w: 17.5, h: 35 }), 17.5, 35));
      return ((ax.type = "button"), ax.addEventListener("click", aw), a1.append(ax), ax);
    },
    ae = ad("mhd-mui--trai", 696, () => ak(-1)),
    af = ad("mhd-mui--phai", 825.5, () => ak(1));
  c(a1, "trang-o", 730.5, 641.5, 80, 30);
  let ag = d(a1, "1/1", "mhd-so mhd-vang mhd-giua", 730.5, 646, 80, 22),
    ah = e({ x: 88, y: 400, w: 235, h: 268, vao: a1 }),
    ai = null;
  function aj() {
    return a3 ? Math.max(1, Math.ceil(a3.rows.length / bn)) : 1;
  }
  function ak(au) {
    let av = a6 + au;
    av >= 0 && av < aj() && ((a6 = av), al());
  }
  function al() {
    let au = a3 ? a3.rows : [];
    ((ag.textContent = a6 + 1 + "/" + aj()),
      (ae.disabled = a6 <= 0),
      (af.disabled = a6 + 1 >= aj()),
      (aa.textContent = ""),
      au.slice(a6 * bn, (a6 + 1) * bn).forEach((av, aw) => {
        let ax = 170 + 46 * aw,
          ay = q(
            n(r("div", "mhd-boss-dong" + (av.id === a5 ? " is-chon" : "")), {
              x: 338,
              y: ax,
              w: 864,
              h: 42,
            }),
            864,
            42,
            { y: 4 },
          );
        ((ay.dataset.vlTap = "1"), (ay.dataset.id = String(av.id)));
        let az = av.percent > 0,
          aA = [av.name, U.level + av.level, av.map.trim(), az ? U.shown : U.wait, av.killer],
          aB = [
            "mhd-vang-hd",
            "mhd-vang-hd",
            "mhd-xanh",
            az ? "mhd-vang-hd" : "mhd-xam",
            av.killerOnline ? "mhd-vang-hd" : "mhd-xam",
          ];
        (aA.forEach((aC, aD) => {
          let aE = d(ay, aC, aB[aD] + " mhd-giua mhd-cat", gn[aD][0] - 338, 7.5, gn[aD][1], 27);
          if (aD === 2) {
            let aF = r("span", "mhd-ban-do", aE.textContent);
            ((aE.textContent = ""),
              aE.classList.remove("mhd-cat"),
              aE.append(aF),
              (aF.dataset.vlTap = "1"));
          }
          aD === 4 &&
            (aE.classList.add("mhd-boss-nguoi"),
            aE.addEventListener("click", (aG) =>
              D(a0.ctx, av, aG, { x: gn[4][0], y: ax, w: gn[4][1], h: 42 }),
            ));
        }),
          ay.addEventListener("click", (aC) => {
            let aD = ay.querySelector(".mhd-ban-do"),
              aE = aD && aD.getBoundingClientRect();
            if (
              aE &&
              aC.clientX >= aE.left &&
              aC.clientX <= aE.right &&
              aC.clientY >= aE.top &&
              aC.clientY <= aE.bottom
            ) {
              a0.bus.emit("travel:to", { sceneId: av.sceneId, tx: av.x, ty: av.y });
              return;
            }
            am(av.id);
          }),
          aa.append(ay));
      }));
  }
  function am(au) {
    let av = a3 && a3.rows.find((aw) => aw.id === au);
    if (av) {
      a5 = au;
      for (let aw of [...aa.children]) aw.classList.toggle("is-chon", aw.dataset.id === String(au));
      (ao(av),
        C(ac, null),
        av.model > 0 &&
          A(av.model).then((ax) => {
            a5 === au && C(ac, ax);
          }));
    }
  }
  function ao(au) {
    let av = (ay) => r("div", "mhd-boss-tieu", ay),
      aw = (ay) => r("div", "mhd-boss-gach", ay),
      ax = [av(U.state)];
    (au.percent === 0
      ? ((ai = aw("")), ax.push(aw(U.stateWait), ai))
      : ((ai = null), ax.push(aw(U.alive), aw("" + U.hp + au.percent + "%"))),
      ax.push(av(U.skill), aw("【" + au.skill + "】"), av(U.drop), aw(au.des)),
      (ah.noi.textContent = ""),
      ah.noi.append(...ax),
      as(),
      ah.capNhat());
  }
  function ap(au) {
    ((a3 = au), (a4 = a2()), a8.answered(), (a7 = !1));
    let av = au.rows;
    a9.classList.toggle("hidden", av.length > 0);
    let aw = av.find((ay) => ay.id === a5) || av[0];
    a5 = aw ? aw.id : 0;
    let ax = aw ? av.indexOf(aw) : 0;
    ((a6 = Math.min(Math.floor(ax / bn), aj() - 1)),
      al(),
      aw ? am(aw.id) : ((ah.noi.textContent = ""), ah.capNhat()));
  }
  function aq() {
    return a3 ? Math.max(0, a3.secs - Math.floor((a2() - a4) / 1000)) : 0;
  }
  function ar() {
    (a8.ask(), a0.socket.send(M.BossInfo));
  }
  function as() {
    if ((a8.due() && a0.socket.send(M.BossInfo), !a3)) return;
    let au = aq();
    (ai && (ai.textContent = "" + U.next + a3.next + "\x20(" + S(au) + ")"),
      au === 0 && a3.secs > 0 && !a7 && ((a7 = !0), ar()));
  }
  return { nap: ap, tick: as, hien: ar };
}
var an = {
    go: "Đến nhận",
    done: "Xong",
    doing: "Đang thực hiện",
    hint: "Chọn Hoạt động để xem thông tin",
    head: "Thông tin hoạt động",
    time: "Thời gian",
    type: "Hoạt động",
    cond: "Điều kiện",
  },
  nt = { 1: "r-exp", 2: "r-dong", 3: "r-chan-khi", 4: "r-chan", 5: "r-trang-bi" },
  et = [88, 369, 649],
  at = [140, 305, 470];
function tt(a0) {
  let { pane: a1, tab: a2, now: a3 } = a0,
    a4 = 1,
    a5 = 1,
    a6 = [],
    a7 = 0,
    a8 = -1,
    a9 = !1,
    aa = 1,
    ab = new F(a3),
    ac = r("div", "mk-abs");
  a1.append(ac);
  let ad = (ay, az, aA) => {
      let aB = p(q(n(r("button", "mhd-mui " + ay), { x: az, y: 639, w: 17.5, h: 35 }), 17.5, 35));
      return ((aB.type = "button"), aB.addEventListener("click", aA), a1.append(aB), aB);
    },
    ae = ad("mhd-mui--trai", 427, () => ak(-1)),
    af = ad("mhd-mui--phai", 554.5, () => ak(1));
  c(a1, "trang-o", 459.5, 641.5, 80, 30);
  let ag = d(a1, "1/1", "mhd-so mhd-vang mhd-giua", 459.5, 646, 80, 22);
  (c(a1, "goi-y", 649, 644, 263, 27),
    (d(a1, an.hint, "mhd-xanh mhd-giua mhd-nho", 649, 644, 263, 27).style.fontSize = "15px"),
    c(a1, "thong-tin", 925, 137, 274, 538),
    d(a1, an.head, "mhd-vang mhd-giua", 944, 155, 236, 27));
  let ah = d(a1, "", "mhd-vang mhd-giua mhd-cat", 944, 303, 236, 27),
    ai = [an.time, an.type, an.cond].map(
      (ay, az) => (
        d(a1, ay, "mhd-nhan", 938, 197 + 32 * az, 88, 27),
        d(a1, "", "mhd-gt", 1028, 197 + 32 * az - 2, 168, 32)
      ),
    ),
    aj = e({ x: 938, y: 342, w: 262, h: 332, vao: a1 });
  aj.noi.classList.add("mhd-mota");
  function ak(ay) {
    let az = a4 + ay;
    az >= 1 && az <= a5 && al(az);
  }
  function al(ay) {
    ((aa = ay), ab.ask(), a0.socket.send(M.List, (az) => az.u8(a2).u16(ay)));
  }
  function am(ay, az) {
    ((a4 = ay),
      (a5 = az),
      (ag.textContent = ay + "/" + az),
      (ae.disabled = ay <= 1),
      (af.disabled = ay >= az));
  }
  am(1, 1);
  function ao(ay) {
    return !ay || ay.countdown === 0
      ? 0
      : Math.max(0, Math.abs(ay.countdown) - Math.floor((a3() - a7) / 1000));
  }
  function ap(ay) {
    ah.textContent = ay ? ay.name : "";
    let az = ay ? [ay.time, ay.type, ay.cond] : ["", "", ""];
    (ai.forEach((aA, aB) => {
      aA.textContent = az[aB];
    }),
      (aj.noi.textContent = ay ? ay.text : ""),
      aj.capNhat(),
      ax());
  }
  function aq(ay) {
    ((a8 = ay),
      ar.forEach((az, aA) => az.classList.toggle("is-chon", aA === ay)),
      ap(a6[ay] || null));
  }
  let ar = [];
  function as(ay, az) {
    let aA = n(r("div", "mhd-mat"), { x: 3, y: 2, w: u, h: v }),
      aB = (aC, aD, aE) => {
        let aF = n(r("div", aC), { x: aD, y: aE });
        return (aA.append(aF), aF);
      };
    if ((X(aB("mhd-mat-hinh", 0, 0), x(ay.activeId), { id: z, w: u, h: v }), az)) {
      let aC = aB("mhd-mat-moi", 0, 0);
      (n(aC, { w: u, h: v }),
        W(aC, y, z, { mode: "tick" }).then((aD) => {
          aD && n(aC, { x: aD.box.x, y: aD.box.y, w: aD.box.w, h: aD.box.h });
        }));
    }
    return (
      ay.hot && !R(ay) && Y(aB("mhd-mat-hot", 30, 40), t.cardHot[0], t.cardHot[1]),
      ay.open || Y(aB("mhd-mat-dong", 0, 0), t.cardClosed[0], t.cardClosed[1]),
      aA
    );
  }
  function au(ay, az, aA) {
    let aB = ay.counted && ay.done === ay.max,
      aC = n(r("div", "mhd-the"), { x: et[az % 3], y: at[Math.floor(az / 3)], w: 263, h: 155 });
    return (
      c(aC, "the", 0, 0, 263, 155).classList.add("mhd-the-khung"),
      aC.append(as(ay, aA)),
      c(aC, "the-xong", 0, 0, 263, 155).classList.add("mhd-the-xong"),
      c(aC, "the-chon", 0, 0, 263, 155).classList.add("mhd-the-chon"),
      aC.classList.toggle("is-xong", aB),
      c(aC, "ngay", 4, 13, 255, 27),
      d(aC, ay.name, "mhd-vang-gd mhd-cat", 14, 13, 196, 27),
      ay.counted && d(aC, ay.done + "/" + ay.max, "mhd-so mhd-trang", 205, 15.5, 54, 22),
      ay.open &&
        ay.awards.forEach((aD, aE) => {
          nt[aD] && c(aC, nt[aD], -9, 118 - 25 * aE, 115.5, 27);
        }),
      R(ay) && d(aC, "", "mhd-giua", 0, 73, 263, 40).append(o(an.doing, "hd-doing")),
      ay.open &&
        ay.btn &&
        aC.append(
          j({
            chu: aB ? an.done : an.go,
            kieu: "nho-vang",
            x: 159,
            y: 103,
            w: 91,
            h: 40,
            tat: aB,
            onBam: () => av(ay),
          }),
        ),
      (aC.dataset.vlTap = "1"),
      aC.addEventListener("click", () => {
        ay.open && aq(az);
      }),
      aC
    );
  }
  function av(ay) {
    let az = E(ay);
    az &&
      (az.kind === "npc"
        ? a0.bus.emit("travel:to", { sceneId: az.sceneId, tx: az.tx, ty: az.ty, npcId: az.npcId })
        : a0.bus.emit("activity:panel", { panel: az.panel, handled: !1 }),
      a0.dong());
  }
  function aw(ay) {
    if (!ay || ay.tab !== a2) return;
    ((a6 = ay.rows), (a7 = a3()), ab.answered(), (a9 = !1), am(ay.page, Math.max(ay.pages, 1)));
    let az = a6.reduce((aA, aB, aC) => (aB.open && aB.isNew ? aC : aA), -1);
    ((ar = a6.map((aA, aB) => au(aA, aB, aB === az))),
      (ac.textContent = ""),
      ac.append(...ar),
      a6.length > 0 && a6[0].open ? aq(0) : ((a8 = -1), ap(null)));
  }
  function ax() {
    ab.due() && a0.socket.send(M.List, (az) => az.u8(a2).u16(aa));
    let ay = a8 >= 0 ? a6[a8] : null;
    (ay && ay.countdown !== 0 && (ai[0].textContent = ay.time + "\x20(" + S(ao(ay)) + ")"),
      !a9 && a6.some((az) => az.countdown !== 0 && ao(az) === 0) && ((a9 = !0), al(a4)));
  }
  return { nap: aw, tick: ax, hien: () => al(a4) };
}
var sn = [
    { key: "daily", chu: "Hoạt động (ngày)", tab: N },
    { key: "instance", chu: "Phó bản", tab: O },
    { key: "pk", chu: "PK nhiệt huyết", tab: P },
    { key: "active", chu: "Năng động" },
    { key: "boss", chu: "Thông tin BOSS" },
    { key: "online", chu: "Phần thưởng đăng nhập và online", dai: !0 },
  ],
  ot = {
    nd: {
      today: "Năng động hôm nay",
      check: "Nhận",
      checked: "Đã nhận",
      hint: "Mỗi ngày báo danh, nhận được Tpoint khóa!",
      name: "Tên",
      grade: "Tiến độ",
      once: "Năng động 1 lần",
      update: "Cập nhật 0h mỗi tối!",
      chestNeed: "Năng động cần",
      chest: "Nhận",
      chestDone: "Đã nhận",
      rewardTitle: "Phần thưởng báo danh mỗi ngày",
      rewardNote: [
        "Mỗi ngày báo danh, mỗi thứ Hai nhận phần thưởng",
        "Báo danh càng nhiều, phần thưởng càng lớn.",
        "Đảm bảo trong túi bạn có hơn 1 ô trống, nếu không sẽ không thể nhận thưởng được!",
      ],
      week: ["Thứ 2", "Thứ 3", "Thứ 4", "Thứ 5", "Thứ 6", "Thứ 7", "Chủ Nhật"],
    },
    ol: {
      dayTitle: "Phần thưởng online hôm nay",
      loginTitle: "Phần thưởng đăng nhập liên tiếp",
      tier: (Z) => "Hôm nay lên mạng " + Z + " phút",
      progress: "Tiến độ",
      login: (Z) => "Tuần này đăng nhập " + Z + " ngày",
      auto: "【Đã tự động phát thưởng】",
      left: (Z) => "【Thời gian còn: " + Z + " giây】",
      claim: "Nhận",
      claimed: "Đã nhận thưởng",
      weekOnline: "Tuần này đã online",
      days: (Z) => Z + " ngày",
      dayNote: [
        "Nhận thưởng online ngày:",
        "Khi online đủ thời gian quy định phần thưởng sẽ tự động đưa vào túi, hãy sắp xếp để túi còn chỗ trống.",
      ],
      weekNote: [
        "Nhận thưởng online tuần:",
        "0:00 thứ 2 mỗi tuần sẽ tính lại; Nếu có 1 ngày bị gián đoạn, tích lũy cũng sẽ được tính lại!",
      ],
      pending: "Quà chưa nhận:",
    },
  },
  it = [593, 747, 901, 1057],
  Dn = [
    [89, 189],
    [319, 189],
    [89, 434],
    [319, 434],
  ],
  In = [188, 278, 368];
function It(a0) {
  let { socket: a1, bus: a2 } = a0;
  a0.addStyle("css/m/hoat-dong.css");
  let a3 = () => performance.now(),
    a4 = (ao, ap) => a1.send(ao, ap),
    a5 = null,
    a6 = {},
    a7 = {},
    a8 = 0,
    a9 = null,
    aa = null,
    ab = 0,
    ac = -1,
    ad = [],
    ae = null,
    af = null;
  a2.on("self:info", (ao) => {
    let ap = a0.game && a0.game.self ? a0.game.self.serverTime : 0;
    ao && ap > 0 && (a8 = ap - Date.now());
  });
  function ag(ao) {
    let ap = ot.nd,
      aq = new F(a3);
    c(ao, "nen-nd", 78, 130, 1124, 548);
    let ar = f(ao, V, 88, 140);
    (ar.el.classList.add("mhd-xam-anh"),
      d(ao, ap.hint, "mhd-vang", 191, 157, 300),
      d(ao, ap.name, "mhd-ngoc mhd-giua", 98, 234.5, 200),
      d(ao, ap.grade, "mhd-ngoc mhd-giua", 310, 234.5, 96),
      d(ao, ap.once, "mhd-ngoc mhd-giua", 408, 234.5, 130),
      d(ao, ap.update, "mhd-xanh", 263, 641, 200),
      d(ao, ap.today, "mhd-vang", 610, 136, 200));
    let as = d(ao, "0", "mhd-so mhd-so-lon mhd-vang mhd-giua", 626, 163, 100, 34),
      au = l({ x: 755, y: 158, tong: 10, sang: 0, buoc: 34, vao: ao }),
      av = j({
        chu: ap.check,
        kieu: "nho-vang",
        x: 1092,
        y: 150,
        w: 100,
        h: 40,
        onBam: () => a4(I.ActiveCheck),
        vao: ao,
      }),
      aw = (aE) => 606 + 83.3 * aE,
      ax = [];
    for (let aE = 0; aE < 7; aE++) {
      let aF = c(ao, "ngay-qua", aw(aE), 233, 83.3, 36),
        aG = c(ao, "ngay-nay", aw(aE), 233, 83.3, 36),
        aH = d(ao, ap.week[aE], "mhd-ngoc mhd-giua", aw(aE) + 10, 237.5, 63.3, 27),
        aI = c(ao, "dau", aw(aE) + 41.65 - 11, 278, 22, 19),
        aJ = c(ao, "x", aw(aE) + 41.65 - 9, 278, 18, 18);
      ax.push({ qua: aF, nay: aG, nhanThu: aH, dau: aI, xx: aJ });
    }
    let ay = it.map((aK) => {
      let aL = r("div", "mhd-moc");
      (n(aL, { x: aK, y: 325, w: 144.5, h: 191 }), ao.append(aL));
      let aM = r("div", "mk-abs");
      (ao.append(aM), d(ao, ap.chestNeed, "mhd-vang mhd-giua", aK + 12, 402, 120, 27));
      let aN = d(ao, "", "mhd-so mhd-so-vua mhd-vang mhd-giua", aK + 22, 428, 100, 27),
        aO = j({
          chu: ap.chest,
          kieu: "nho-vang",
          x: aK + 10,
          y: 466,
          w: 124.5,
          h: 40,
          tat: !0,
          vao: ao,
        }),
        aP = c(ao, "tick-lon", aK + 54, 466, 36, 36);
      return { nen: aL, slot: aM, so: aN, btn: aO, dau: aP, x: aK };
    });
    (ay.forEach((aK, aL) =>
      aK.btn.addEventListener("click", () => a4(I.ChestClaim, (aM) => aM.u8(aL + 1))),
    ),
      d(ao, ap.rewardTitle, "mhd-ngoc mhd-giua", 791, 531, 213));
    let az = d(ao, "", "mhd-mota-dai", 603, 566, 589, 100);
    ap.rewardNote.forEach((aK) => az.append(G("div", "", aK)));
    let aA = e({ x: 88, y: 270, w: 485, h: 355, vao: ao });
    aA.el.classList.add("mhd-cuon-phai");
    function aB(aK) {
      ((aA.noi.textContent = ""),
        aK.forEach((aL) => {
          let aM = aL.done >= aL.max,
            aN = q(G("div", "mhd-nv" + (aM ? " is-xong" : "")), 450, 40, { y: 4 });
          (aN.append(
            G("span", "mhd-nv-ten mhd-cat", aL.name),
            G("span", "mhd-nv-so", aL.done + "/" + aL.max),
            G("span", "mhd-nv-diem", String(aL.score)),
            G("i", "mhd-nv-tick"),
          ),
            aL.tip &&
              ((aN.dataset.vlTap = "1"),
              aN.addEventListener("click", () =>
                m({ neo: aN, w: 489, dong: [{ chu: aL.tip, kieu: "mo-ta" }] }),
              )),
            aA.noi.append(aN));
        }),
        aA.capNhat());
    }
    function aC() {
      return (new Date(Date.now() + a8 + 7 * 3600000).getUTCDay() + 6) % 7;
    }
    function aD() {
      let aK = a5 && a5.active;
      if (!aK) return;
      (aq.answered(),
        ar.el.classList.toggle("mhd-xam-anh", !aK.vip),
        (as.textContent = String(aK.score)),
        au.datSang(Math.round(10 * Math.min(aK.max > 0 ? aK.score / aK.max : 0, 1))),
        av.datChu(aK.checked ? ap.checked : ap.check),
        av.datTat(aK.checked));
      let aL = aC();
      (ax.forEach((aM, aN) => {
        let aO = (aK.week & (1 << aN)) !== 0,
          aP = !aO && aN < aL;
        (aM.qua.classList.toggle("hidden", !aP),
          aM.nay.classList.toggle("hidden", aN !== aL),
          aM.nhanThu.classList.toggle("mhd-do-thu", aN === aL),
          aM.nhanThu.classList.toggle("mhd-toi", aP),
          aM.dau.classList.toggle("hidden", !aO),
          aM.xx.classList.toggle("hidden", !aP));
      }),
        aK.chests.forEach((aM, aN) => {
          let aO = ay[aN];
          aO &&
            ((aO.nen.className =
              "mhd-moc " + (aM.state === L ? "is-xong" : aM.state === K ? "is-nhan" : "is-chua")),
            (aO.slot.textContent = ""),
            f(aO.slot, aM.reward, aO.x + 42, 335),
            (aO.so.textContent = String(aM.need)),
            aO.btn.classList.toggle("hidden", aM.state === L),
            aO.btn.datTat(aM.state !== K),
            aO.dau.classList.toggle("hidden", aM.state !== L));
        }),
        aB(aK.tasks));
    }
    return {
      ve: aD,
      hien: () => {
        (aq.ask(), a4(I.ActiveInfo));
      },
      tick: () => {
        aq.due() && a4(I.ActiveInfo);
      },
    };
  }
  function ah(ao) {
    let ap = ot.ol,
      aq = new F(a3);
    (c(ao, "nen-ol", 79, 129, 1123, 549),
      d(ao, ap.dayTitle, "mhd-tieu", 198, 137, 232, 33),
      d(ao, ap.loginTitle, "mhd-tieu", 751, 137, 261, 33));
    let ar = [],
      as = Dn.map(([aK, aL]) => {
        let aM = n(r("div", "mhd-ol"), { x: aK, y: aL, w: 220, h: 235 });
        return (ao.append(aM), aM);
      }),
      au = In.map((aK) => {
        let aL = n(r("div", "mhd-dn"), { x: 569, y: aK, w: 623, h: 80 });
        return (ao.append(aL), aL);
      }),
      av = [],
      aw = Dn.map(() => r("div", "mk-abs"));
    aw.forEach((aK) => ao.append(aK));
    let ax = In.map(() => r("div", "mk-abs"));
    (ax.forEach((aK) => ao.append(aK)), d(ao, ap.weekOnline, "mhd-reu mhd-giua", 817.5, 478, 126));
    let ay = d(ao, ap.days(0), "mhd-so mhd-vang mhd-giua", 760, 521, 240, 27),
      az = (aK, aL, aM, aN) => {
        d(ao, "", "mhd-mota-dai", aK, 565, aL, 100).append(
          G("span", "mhd-cam", aM + "\x20"),
          document.createTextNode(aN),
        );
      };
    (az(569, 306.5, ap.dayNote[0], ap.dayNote[1]),
      az(885.5, 306.5, ap.weekNote[0], ap.weekNote[1]));
    let aA = n(r("div", "mhd-hop-qua hidden"), { x: 590, y: 476, w: 190, h: 76 }),
      aB = H(G("button", "dl-giftbox", "Quà tặng"), T.giftBox);
    ((aB.type = "button"), q(aB, 58, 62), aB.setAttribute("aria-label", "Hộp quà online"));
    let aC = G("div", "mhd-hop-chu mhd-vang"),
      aD = 0;
    (aB.addEventListener("click", () => {
      aB.disabled || ((aD = a3()), (aB.disabled = !0), a4(I.BoxClaim));
    }),
      aA.append(aB, aC),
      ao.append(aA));
    let aE = n(r("div", "mhd-cho-nhan hidden"), { x: 960, y: 474, w: 232, h: 80 }),
      aF = G("div", "mhd-cam", ap.pending),
      aG = r("div", "mhd-cho-o");
    (aE.append(aF, aG), ao.append(aE));
    function aH() {
      if (!a5) return;
      let aK = a5.boxLeft(a3()) >= 0;
      ((aD = 0), aA.classList.toggle("hidden", !aK));
      let aL = a5.pending;
      (aE.classList.toggle("hidden", aL.length === 0),
        (aG.textContent = ""),
        aL
          .slice(0, 3)
          .forEach((aM, aN) =>
            f(aG, aM, aN * 50, 0, () => a4(I.PendingTake, (aO) => aO.i32(aM.id)), 44),
          ),
        aJ());
    }
    function aI() {
      let aK = a5 && a5.online;
      if (!aK) return;
      aq.answered();
      let aL = Math.floor(aK.seconds / 60);
      ((ar.length = 0),
        (av.length = 0),
        aK.tiers.slice(0, 4).forEach((aM, aN) => {
          let [aO, aP] = Dn[aN],
            aQ = aK.seconds >= aM.minutes * 60;
          as[aN].className = "mhd-ol " + (aQ ? "is-xong" : "is-chua");
          let aR = aw[aN];
          ((aR.textContent = ""),
            d(aR, ap.tier(aM.minutes), "mhd-tieu-nho mhd-giua mhd-cat", aO + 10, aP + 15, 200),
            d(aR, ap.progress, "mhd-vang-gd mhd-giua", aO + 86, aP + 52, 48),
            k({
              x: aO + 10,
              y: aP + 84,
              w: 200,
              h: 8,
              giaTri: Math.min(aL, aM.minutes),
              toiDa: aM.minutes,
              mau: aQ ? "xanh" : "do",
              vao: aR,
            }),
            aM.rewards.length > 0 && f(aR, { ...aM.rewards[0], count: 0 }, aO + 80, aP + 109),
            aQ
              ? (c(aR, "muc-tu-dong", aO - 6, aP + 179, 249, 42),
                d(aR, ap.auto, "mhd-ngoc mhd-giua", aO + 34, aP + 186, 152),
                ar.push(null))
              : ar.push({ e: d(aR, "", "mhd-do-tuoi mhd-giua", aO + 10, aP + 186, 200), tr: aM }));
        }),
        aK.logins.slice(0, 3).forEach((aM, aN) => {
          let aO = In[aN],
            aP = aM.state === L,
            aQ = aK.loginDays >= aM.day;
          au[aN].className = "mhd-dn " + (aP ? "is-xong" : aQ ? "is-nhan" : "is-chua");
          let aR = ax[aN];
          ((aR.textContent = ""),
            d(aR, ap.login(aM.day), aQ && !aP ? "mhd-tieu-nho" : "mhd-vang", 589, aO + 10, 200),
            d(aR, ap.progress, aQ && !aP ? "mhd-vang-gd" : "mhd-xanh-nhat", 579, aO + 42, 48),
            k({
              x: 634,
              y: aO + 52,
              w: 165,
              h: 8,
              giaTri: Math.min(aK.loginDays, aM.day),
              toiDa: aM.day,
              chu: "so",
              mau: aQ ? "xanh" : "do",
              vao: aR,
            }),
            aM.rewards.forEach((aS, aT) => {
              let aU = f(aR, aS, 809 + 65 * aT, aO + 10);
              (aU.el.classList.add("mhd-dn-o"), aU.el.style.setProperty("--hd-k", String(aT)));
            }),
            aP
              ? (c(aR, "muc-da-nhan", 1009, aO + 21, 201, 42),
                d(aR, ap.claimed, "mhd-ngoc mhd-giua", 1051, aO + 28, 105))
              : j({
                  chu: ap.claim,
                  kieu: aQ ? "nho-vang" : "nho",
                  x: 1033,
                  y: aO + 20,
                  w: 135,
                  h: 40,
                  tat: !aQ,
                  onBam: aQ ? () => a4(I.LoginClaim, (aS) => aS.i32(aM.day)) : void 0,
                  vao: aR,
                }));
        }),
        (ay.textContent = ap.days(aK.loginDays)),
        aJ());
    }
    function aJ() {
      if ((aq.due() && a4(I.OnlineInfo), !a5)) return;
      let aK = a3(),
        aL = a5.boxLeft(aK);
      aC.textContent = aL > 0 ? Math.floor(aL / 60) + " phút " + (aL % 60) + " giây" : "";
      let aM = aD > 0 && aK - aD < 3000,
        aN = aB;
      ((aN.disabled = aL !== 0 || aM),
        aN.classList.toggle("is-ready", aL === 0),
        aN.classList.toggle("is-wait", aL > 0));
      let aO = a5.online;
      if (aO) {
        let aP = Math.max(0, Math.floor((aK - a5.onlineAt) / 1000));
        ar.forEach((aQ) => {
          aQ && (aQ.e.textContent = ap.left(Math.max(0, aQ.tr.minutes * 60 - aO.seconds - aP)));
        });
      }
    }
    return {
      ve: aI,
      veHop: aH,
      tick: aJ,
      hien: () => {
        (aq.ask(), a4(I.OnlineInfo));
      },
    };
  }
  function ai() {
    ((a9 = g({ tieuDe: "Hoạt động", x: 47, y: 39, w: 1185, h: 669, tieuDeW: 327, onDong: al })),
      i({ x: 68, y: 120, w: 1144, h: 568, vao: a9.el }),
      (aa = h({
        ds: sn.map((ao) => ao.chu),
        x: 67,
        y: 72,
        buoc: 191,
        vao: a9.el,
        onChon: (ao) => ak(ao),
      })),
      aa.nodes.forEach((ao, ap) => {
        (ao.classList.add("mhd-the-hd"),
          ao.classList.toggle("mhd-the-dai", !!sn[ap].dai),
          ao.append(r("i", "mhd-cham hidden")));
      }),
      sn.forEach((ao, ap) => {
        let aq = r("div", "mhd-pane hidden");
        (a9.el.append(aq),
          ao.tab
            ? ((ad[ap] = tt({
                tab: ao.tab,
                pane: aq,
                socket: a1,
                bus: a2,
                now: a3,
                dong: () => a9.dong(),
              })),
              a6[ao.key] && ad[ap].nap(a6[ao.key]))
            : ao.key === "boss"
              ? ((ad[ap] = Jn({ pane: aq, socket: a1, bus: a2, now: a3, ctx: a0 })),
                a6.boss && ad[ap].nap(a6.boss))
              : ao.key === "active"
                ? ((ae = ag(aq)), (ad[ap] = ae), ae.ve())
                : ((af = ah(aq)), (ad[ap] = af), af.ve(), af.veHop()),
          (ad[ap].pane = aq));
      }),
      aj());
  }
  function aj() {
    aa &&
      aa.nodes.forEach((ao, ap) =>
        ao.querySelector(".mhd-cham").classList.toggle("hidden", !a7[sn[ap].key]),
      );
  }
  function ak(ao) {
    (ac >= 0 && ad[ac] && ad[ac].pane.classList.add("hidden"),
      (ac = ao),
      aa.datChon(ao),
      ad[ao].pane.classList.remove("hidden"),
      ad[ao].hien());
  }
  function al() {
    (a0.bus.emit("daily:active-closed"), clearInterval(ab), (ab = 0));
  }
  function am(ao) {
    a9 || ai();
    let ap = Math.max(
        0,
        sn.findIndex((ar) => ar.key === ao),
      ),
      aq = a9.mo;
    (a9.hien(),
      !aq || ac !== ap ? ak(ap) : ad[ap].hien(),
      ab ||
        (ab = setInterval(() => ad.forEach((ar, as) => as === ac && ar.tick && ar.tick()), 1000)));
  }
  (a2.on("daily:open", (ao) => {
    ao && sn.some((ap) => ap.key === ao.panel) && am(ao.panel);
  }),
    a2.on("daily:data", (ao) => {
      ((a5 = ao.store),
        a9 &&
          (ao.what === "active" && ae
            ? ae.ve()
            : ao.what === "online" && af
              ? af.ve()
              : (ao.what === "box" || ao.what === "pending") && af && af.veHop()));
    }),
    a2.on("activity:data", (ao) => {
      if (!ao) return;
      let ap = ao.kind === "boss" ? "boss" : (sn.find((ar) => ar.tab === ao.data.tab) || {}).key;
      if (!ap) return;
      a6[ap] = ao.data;
      let aq = sn.findIndex((ar) => ar.key === ap);
      a9 && ad[aq] && ad[aq].nap(ao.data);
    }),
    a2.on("activity:dot", (ao) => {
      ao && ao.dots && (Object.assign(a7, ao.dots), aj());
    }),
    a2.on("daily:hint", (ao) => {
      ((a7 = { ...a7, active: !!ao.active, online: !!(ao.login || ao.pending || ao.box) }), aj());
    }),
    a2.on("net:state", (ao) => {
      ao && ao.state === "closed" && ((a7 = {}), aj());
    }));
}
export { It as dung };
