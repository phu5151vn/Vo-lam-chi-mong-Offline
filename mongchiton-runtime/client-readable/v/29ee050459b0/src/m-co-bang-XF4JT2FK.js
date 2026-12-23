import {
  b as c,
  c as e,
  d as f,
  e as g,
  f as h,
  r as i,
  s as j,
  t as k,
} from "./chunk-ANTIP6EH.js";
import { e as l, f as m } from "./chunk-6W54ZZM5.js";
import { A as n, C as o, D as p, G, H as r, r as t, s as u, t as v, w } from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { a as y } from "./chunk-4XE4HJJM.js";
import {
  $a as C,
  Ka as D,
  La as E,
  Ma as F,
  Oa as H,
  Pa as I,
  Qa as J,
  Ra as L,
  S as M,
  Sa as N,
  T as O,
  Ta as P,
  Ua as Q,
  Va as R,
  Wa as S,
  Xa as T,
  Ya as U,
  Za as Z,
  _a as a0,
  ab as a1,
  bb as a2,
  cb as a3,
  db as a4,
  fb as a5,
  gb as a6,
  ib as a7,
  kb as a8,
  lb as a9,
  ob as aa,
  sb as ab,
} from "./chunk-E2ZJSUJ3.js";
import { D as ac, X as ad } from "./chunk-W452CKSA.js";
import "./chunk-DJ2JPWI3.js";
import "./chunk-HK34K3E6.js";
import "./chunk-M7UMLH45.js";
import { d as ae, e as af } from "./chunk-F5NKVFOB.js";
import "./chunk-PI46AC43.js";
import "./chunk-77CHULEZ.js";
import { l as ag } from "./chunk-YHLXW6RY.js";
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
var Zn = [
    [445, 163],
    [608, 68],
    [676, 108],
    [784, 50],
    [834, 119],
    [953, 90],
  ],
  cn = 16,
  ot = 476.4,
  Jn = 575;
function V(ah, ai, aj, ak, al, am, ao) {
  let ap = u(t("div", "mbh-t mcb-slab " + (aj || "")), { x: ak, y: al, w: am, h: ao });
  for (let [aq, ar] of ai) ap.append(t("span", ar || "", aq));
  return (ah.append(ap), ap);
}
function et(ah, ai, aj, ak, al, am) {
  let ao = t("button", "mcb-vung");
  return (
    (ao.type = "button"),
    u(ao, { x: ai, y: aj, w: ak, h: al }),
    ao.addEventListener("click", am),
    ah.append(ao),
    ao
  );
}
function Y(ah, ai, aj, ak, al) {
  let am = t("button", "mbh-mui mbh-i " + (ak ? "mbh-i-mui-phai" : "mbh-i-mui-trai"));
  return (
    (am.type = "button"),
    u(am, { x: ai, y: aj, w: 21, h: 43.5 }),
    w(am, 21, 43.5, { x: 12 }),
    am.addEventListener("click", () => !am.disabled && al()),
    ah.append(am),
    am
  );
}
function z(ah, ai, aj, ak, al) {
  let am = t("img", "mbh-co hidden");
  return (
    u(am, { x: ai, y: aj, w: ak, h: al }),
    (am.alt = ""),
    (am.draggable = !1),
    ah.append(am),
    am
  );
}
function at(ah, ai, aj, ak, al, am, ao) {
  let ap = u(t("div", "mcb-oy " + (ao || ""), am), { x: ai, y: aj, w: ak, h: al });
  return (ah.append(ap), ap);
}
function ct(ah, ai) {
  let aj = i("nen-tg", 192, 15, 948, 701),
    ak = h({
      x: aj.x,
      y: aj.y,
      w: aj.w,
      h: aj.h,
      nen: "nen-tg",
      dong: { x: 1096, y: 5 },
      ten: "mcb-tro-giup",
      den: !0,
    }),
    al = ak.el;
  (c(al, "Đánh BOSS nhận được [Thánh Thú Lệnh]", "mcb-vang-to", 223, 45, 300, 25),
    ac.slice(1).forEach((ao, ap) => {
      let aq = u(t("div", "mcb-ico"), { x: 238.25 + 70 * ap, y: 80, w: 60, h: 60 }),
        ar = ah(),
        as = ar && ar.env ? ae(ar.env.actions.itemIconOf(ao)) : "";
      (as && (aq.style.backgroundImage = 'url("' + as + "\x22)"), al.append(aq));
    }),
    c(al, "Cống nạp vào kho bang", "mcb-vang-to", 223, 150, 300, 25),
    c(al, "Tăng lệnh bài và tiền đồng trong kho", "mcb-vang-to", 223, 175, 300, 25),
    j(al, "lui-y", 222, 225, 300, 29),
    c(al, "1. Cách thăng cấp Cờ bang?", "mbh-ngoc", 222, 264, 300, 27),
    V(
      al,
      [
        ["Vào giao diện bang hội, chọn Cờ bang và nhấp "],
        ["“Thăng Cấp”", "mbh-cam"],
        [", nếu trong kho có đủ "],
        ["Lệnh Bài", "mbh-xanh"],
        [" và "],
        ["Tiền Đồng", "mbh-xanh"],
        [" sẽ thăng cấp ngay."],
      ],
      "mcb-trang",
      222,
      296,
      300,
      75,
    ),
    c(al, "2. Cách cắm Cờ bang?", "mbh-ngoc", 222, 376, 300, 27),
    V(
      al,
      [
        ["Vào giao diện "],
        ["Bang Hội", "mbh-cam"],
        [", chọn "],
        ["Cờ Bang", "mbh-cam"],
        [" và nhấn "],
        ["“Cắm Cờ”", "mbh-cam"],
        [", chọn vị trí cắm cờ đang trống và tiêu hao 10000000 đồng trong quỹ bang."],
      ],
      "mcb-trang",
      222,
      408,
      300,
      100,
    ),
    c(al, "3. Thời gian cắm cờ và tấn công Cờ bang?", "mbh-ngoc", 222, 513, 300, 27),
    V(
      al,
      [
        [
          "Thứ 2,4, 6, 7 từ 19h-21h có thể cắm và tấn công Cờ bang, thành công cắm và bảo vệ sẽ được thêm nhiều lợi ích chân khí và kinh nghiệm. ",
        ],
        ["Lưu ý: Chỉ có thể cắm và tấn công cờ trong thời gian trên.", "mbh-cam"],
      ],
      "mcb-trang",
      222,
      545,
      300,
      150,
    ),
    c(al, "Tăng cấp Cờ bang", "mcb-pill mbh-giua", 774, 45, 135, 27),
    c(al, "Cắm Cờ bang", "mcb-pill mbh-giua", 788.5, 348, 105, 27),
    [
      ["+2% tấn công, +2% phòng thủ, +5% HP tối đa", "+60%", "5%", 50],
      ["+4% tấn công, +4% phòng thủ, +7% HP tối đa", "+90%", "10%", 100],
      ["+6% tấn công, +6% phòng thủ, +8% HP tối đa", "+120%", "15%", 150],
    ].forEach(([ao, ap, aq, ar], as) => {
      let au = as + 1;
      for (let [av, aw] of [
        [91, "tren"],
        [394, "duoi"],
      ]) {
        let ax = av + 82 * as,
          ay = u(t("img", "mcb-ico-co"), { x: 574, y: ax + 2, w: 56, h: 56 });
        ((ay.src = y(au * 10 + 1)),
          (ay.alt = ""),
          al.append(ay),
          aw === "tren"
            ? (c(
                al,
                "[Cờ bang cấp " + au + "] Tăng thuộc tính cho tất cả thành viên (mọi bản đồ)",
                "mbh-xanh-nhat",
                642,
                ax - 9,
                470,
                27,
              ),
              c(al, "Cộng thêm cho mỗi thành viên:", "mbh-trang", 642, ax + 18, 470, 27),
              c(al, ao, "mcb-slab mbh-trang", 642, ax + 45, 470, 25))
            : (c(
                al,
                "[Cờ bang cấp " + au + "] Tăng hiệu quả luyện cấp và ngồi thiền (bản đồ cắm cờ)",
                "mbh-xanh",
                642,
                ax - 9,
                480,
                27,
              ),
              V(
                al,
                [
                  ["Kinh nghiệm đánh quái " + ap, "mbh-do"],
                  [
                    ", tốc độ nhận EXP và chân khí khi ngồi tăng " +
                      aq +
                      "; mỗi giây tự hồi HP " +
                      ar,
                  ],
                ],
                "mcb-trang",
                642,
                ax + 18,
                470,
                50,
              )));
      }
    }),
    j(al, "mui-vang-dai", 540, 94, 28.5, 295));
  let am = f({
    chu: "Bỏ qua giao diện trợ giúp này",
    x: 562,
    y: 659,
    vao: al,
    onDoi: (ao) => {
      let ap = ah();
      ap && ap.actions && ap.actions.setFlagHelp(ao);
    },
  });
  return (
    G({
      kieu: "nho-vang",
      chu: a4,
      x: 897,
      y: 656,
      w: 223,
      h: 40,
      vao: al,
      onBam: () => {
        (ak.an(), ai());
      },
    }),
    {
      show() {
        let ao = ah(),
          ap = ao && ao.store ? ao.store.more.get(ao.store.self.id) : null;
        (am.datBat(!!(ap && ap.skipHelp)), ak.hien());
      },
      close: () => ak.an(),
    }
  );
}
function nt(ah, ai) {
  let aj = ah.guild ? ah.guild() : null,
    ak = aj && aj.env && aj.env.alert;
  ak && ak.tell ? ak.tell([ai]) : ah.alert([{ text: ai }]);
}
function it(ah, ai) {
  let aj = i("pop-ten", 418, 172, 444, 349),
    ak = h({
      x: aj.x,
      y: aj.y,
      w: aj.w,
      h: aj.h,
      nen: "pop-ten",
      dong: { x: 818, y: 162 },
      modal: !0,
    }),
    al = ak.el;
  c(al, N.trim().replace(/:$/, ""), "mbh-nhan mbh-giua", 490, 238, 300, 27);
  let am = t("input", "mbh-o-go mbh-giua mbh-co-ten");
  ((am.type = "text"),
    (am.maxLength = 24),
    (am.placeholder = ad("帮旗名字2-6字")),
    (am.autocomplete = "off"),
    (am.spellcheck = !1),
    am.setAttribute("aria-label", J),
    u(am, { x: 490, y: 270, w: 300, h: 30 }),
    al.append(am));
  let ao = k(al, [""], "mcb-vang-nhieu", 458, 325, 364, 81),
    ap = () => {
      let aq = am.value.normalize("NFC");
      aq === "" ? nt(ai, Q) : [...aq].length < 2 ? nt(ai, R) : (ak.an(), ah.renameFlag(aq));
    };
  return (
    am.addEventListener("keydown", (aq) => aq.key === "Enter" && ap()),
    G({ kieu: "to", chu: M, x: 435, y: 436, w: 200, h: 65, khe: { x: 10 }, vao: al, onBam: ap }),
    G({
      kieu: "to",
      chu: O,
      x: 645,
      y: 436,
      w: 200,
      h: 65,
      khe: { x: 10 },
      vao: al,
      onBam: () => ak.an(),
    }),
    {
      show() {
        am.value = "";
        let aq = ah.flagInfo;
        ao.textContent = "";
        for (let ar of P.replace(
          "10000000",
          String(aq ? Math.round(aq.renameCost) : 10000000),
        ).split("\x0a"))
          ao.append(t("div", "", ar));
        ak.hien();
      },
      close: () => ak.an(),
    }
  );
}
function ht(ah) {
  let ai = i("nen-doi", 247, 40, 786, 670),
    aj = 1,
    ak = [1, 1, 1],
    al = h({
      x: ai.x,
      y: ai.y,
      w: ai.w,
      h: ai.h,
      nen: "nen-doi",
      dong: { x: 989, y: 15 },
      modal: !0,
      den: !0,
      onDong: () => ay(),
    }),
    am = al.el;
  (c(am, "Chọn màu", "mbh-ngoc mbh-giua", 462, 76, 147, 27),
    c(am, "Xem cờ", "mbh-ngoc mbh-giua", 751, 76, 120, 27),
    ["mau-do", "mau-luc", "mau-lam"].forEach((az, aA) => j(am, az, 421, 120 + 67 * aA, 263, 39)));
  for (let [az, aA] of [
    [489, 111],
    [567, 178],
    [448, 245],
  ])
    j(am, "thumb", az, aA, 27, 57);
  let ao = z(am, 721.5, 112.5, 180, 180),
    ap = u(t("div", "mbh-t mcb-vang-dong mbh-giua"), { x: 413, y: 322, w: 465, h: 27 });
  am.append(ap);
  let aq = [267, 519, 771].map((aB, aC) => {
      let aD = j(am, "the-thuong", aB, 359, 242, 281),
        aE = u(t("div", "mcb-the-ten"), { x: aB, y: 370, w: 242, h: 33 }),
        aF = v("Cờ cấp " + (aC + 1), "the");
      (aE.append(aF), am.append(aE));
      let aG = z(am, aB + 27, 426, 187, 187);
      aG.classList.remove("hidden");
      let aH = c(am, "1/4", "mbh-so mbh-ngoc mbh-giua", aB + 90, 583, 64, 22),
        aI = Y(am, aB + 3.25, 497, !1, () => ax(aC + 1, -1)),
        aJ = Y(am, aB + 217.25, 497, !0, () => ax(aC + 1, 1));
      return (
        et(am, aB + 22, 419, 200, 200, () => aw(aC + 1)),
        { nen: aD, t: aF, img: aG, chip: aH, prev: aI, next: aJ }
      );
    }),
    ar = G({
      kieu: "vang",
      chu: a9,
      w: 200,
      h: 65,
      khe: { x: 25 },
      vao: am,
      onBam: () => {
        (aj >= 1 && aj <= 3 && ah.flagInfo && ah.setFlagImage(aj * 10 + ak[aj - 1]), al.dong());
      },
    }),
    as = G({ kieu: "to", chu: O, w: 200, h: 65, khe: { x: 25 }, vao: am, onBam: () => al.dong() });
  r(ai, [ar, as], { gap: 9, khe: 50 });
  function au(aB) {
    let aC = ak[aB - 1],
      aD = aq[aB - 1];
    (af(aD.img, aB * 10 + aC),
      (aD.prev.disabled = aC === 1),
      (aD.next.disabled = aC === 4),
      (aD.chip.textContent = aC + "/4"));
  }
  function av() {
    aq.forEach((aB, aC) => {
      let aD = aC + 1 === aj;
      (aB.nen.classList.toggle("mcb-i-the-chon", aD),
        aB.nen.classList.toggle("mcb-i-the-thuong", !aD),
        aB.prev.classList.toggle("mcb-mui-v", aD),
        aB.next.classList.toggle("mcb-mui-v", aD),
        (aB.t.className = "mk-chu mk-chu--the" + (aD ? "-chon" : "")));
    });
  }
  function aw(aB) {
    ((aj = aB), av(), af(ao, aj * 10 + ak[aj - 1]), ao.classList.remove("hidden"));
  }
  function ax(aB, aC) {
    ((ak[aB - 1] = Math.min(4, Math.max(1, ak[aB - 1] + aC))),
      au(aB),
      aB === aj && !ao.classList.contains("hidden") && af(ao, aj * 10 + ak[aj - 1]));
  }
  function ay() {
    for (let aB of [ao, ...aq.map((aC) => aC.img)]) ag(aB);
  }
  return {
    show() {
      let aB = ah.flagInfo;
      if (!aB) return;
      ((aj = Math.min(3, Math.max(1, aB.level))), ak.fill(1));
      let aC = aB.imageCost > 0 ? String(Math.round(aB.imageCost)) : "20000000";
      ((ap.textContent = ab(aa, [aj, aj])
        .split("\x0a")
        .filter((aD) => aD !== "")
        .join("\x20")
        .replace("20000000", aC)),
        ag(ao),
        ao.classList.add("hidden"),
        ao.removeAttribute("src"));
      for (let aD = 1; aD <= 3; aD++) au(aD);
      (av(), al.hien());
    },
    close: () => al.dong(),
  };
}
function st(ah) {
  let ai = i("nen-tc", 194, 132, 892, 460),
    aj = h({
      x: ai.x,
      y: ai.y,
      w: ai.w,
      h: ai.h,
      nen: "nen-tc",
      dong: { x: 1042, y: 107 },
      modal: !0,
      den: !0,
    }),
    ak = aj.el,
    al = 2,
    am = 1,
    ao = 0,
    ap = (aC, aD, aE) => {
      let aF = o({ ds: [aC], kieu: "ngang", x: aD, y: 170, vao: ak });
      return (
        (aF.nodes[0].style.width = aE + "px"),
        (aF.nodes[0].style.pointerEvents = "none"),
        p({ x: aD, y: 220, w: aE, h: 267, vao: ak }),
        aF
      );
    },
    aq = ap("Cờ cấp 2", 214, 242),
    ar = u(t("div", "mbh-i mbh-i-co-khung"), { x: 236, y: 253, w: 200, h: 200 });
  ak.append(ar);
  let as = z(ak, 242.5, 259.5, 187, 187);
  as.classList.remove("hidden");
  let au = Y(ak, 216.25, 332, !1, () => aB(am - 1)),
    av = Y(ak, 431.25, 332, !0, () => aB(am + 1)),
    aw = u(t("div", "mbh-i mbh-i-o-trang"), { x: 304, y: 414, w: 64, h: 30 });
  ak.append(aw);
  let ax = c(ak, "1/4", "mbh-so mbh-ngoc mbh-giua", 304, 418, 64, 22);
  (j(ak, "nen-mau", 482, 170, 333, 317), ap("Yêu cầu", 824, 242));
  let ay = a7
      .split("\x0a")
      .map(
        (aC, aD) => (
          c(ak, aC.replace(/:$/, ""), "mbh-nhan", 835, 229.5 + 35 * aD, 90, 27),
          at(ak, 921, 228 + 35 * aD, 135, 30, "0", "mcb-yc")
        ),
      ),
    az = k(ak, [""], "mcb-vang-nhieu mcb-deu", 835, 403, 220, 75),
    aA = (aC) => () => {
      aj.an();
      let aD = ah();
      aD && aD.actions && aD.actions.flagUp(aC());
    };
  (G({
    kieu: "vang",
    chu: a5,
    x: 276,
    y: 507,
    w: 200,
    h: 65,
    khe: { x: 25 },
    vao: ak,
    onBam: aA(() => al * 10 + am),
  }),
    G({
      kieu: "vang",
      chu: a6,
      x: 526,
      y: 507,
      w: 228,
      h: 65,
      khe: { x: 25 },
      vao: ak,
      onBam: aA(() => ao),
    }),
    G({
      kieu: "to",
      chu: O,
      x: 804,
      y: 507,
      w: 200,
      h: 65,
      khe: { x: 25 },
      vao: ak,
      onBam: () => aj.an(),
    }));
  function aB(aC) {
    ((am = Math.min(4, Math.max(1, aC))),
      af(as, al * 10 + am),
      (au.disabled = am === 1),
      (av.disabled = am === 4),
      (ax.textContent = am + "/4"));
  }
  return {
    show(aC, aD) {
      ((al = aC.level + 1),
        (ao = aC.img),
        aq.datChu(0, "Cờ cấp " + al),
        (az.textContent = ""),
        az.append(t("div", "", a8.replace("$0", String(al)))),
        [-1, 2031, 2032, 2033, 2034].forEach((aE, aF) => {
          let aG = aD.find((aH) => aH.item === aE);
          ay[aF].textContent = aG ? String(aG.count) : "0";
        }),
        aB(1),
        aj.hien());
    },
    close: () => aj.an(),
  };
}
function mt(ah, ai) {
  let aj = () => (ai.guild ? ai.guild() : null),
    ak = n({
      tieuDe: D,
      x: 175,
      y: 51,
      w: 938,
      h: 633,
      tieuDeW: 385,
      ten: "mcb-cb",
      onDong: () => aJ(),
    }),
    al = g(ak, { onClose: () => aJ() }),
    am = ak.el;
  (j(am, "nen-cb", 195, 87, 898, 579),
    j(am, "nen-the-luc", 455, 144, 618, 87),
    j(am, "nen-cot", 215, 149, 220, 450));
  let ao = c(am, "Thông tin Bang", "mcb-pill mbh-giua", 264, 107, 121, 27),
    ap = t("button", "mcb-vung");
  ((ap.type = "button"),
    u(ap, { x: 242, y: 100, w: 165, h: 42 }),
    ap.addEventListener("click", () => ai.openGuild && ai.openGuild()),
    am.append(ap),
    (ao.style.pointerEvents = "none"),
    c(am, "Danh sách cắm cờ", "mcb-pill mbh-giua", 695, 241, 137, 27),
    c(am, J + ":", "mbh-nhan", 225, 159, 195, 27));
  let aq = c(am, "", "mcb-slab mbh-xanh", 235, 193.5, 180, 25);
  c(am, L + ":", "mbh-nhan", 225, 226, 195, 27);
  let ar = c(am, "", "mcb-slab mbh-xanh", 235, 260.5, 180, 25),
    as = z(am, 235, 304, 180, 180);
  c(am, U, "mbh-nhan", 225, 498, 195, 27);
  let au = c(am, "", "mcb-slab mbh-xanh", 235, 532.5, 180, 25),
    av = c(am, "", "mbh-cam", 225, 565, 205, 27);
  c(am, "Số cờ", "mbh-nhan", 470, 158.5, 40, 27);
  let aw = c(am, "", "mcb-slab mbh-xanh", 519, 159.5, 60, 25),
    ax = [
      ["mbh-tim", 627.3],
      ["mbh-xanh", 775],
      ["mbh-lam", 922.7],
    ].map(([aM, aN]) => {
      let aO = c(am, "", "mcb-slab mcb-tl mbh-giua " + aM, aN - 24.5, 159.5, 147, 25),
        aP = t("span", "mcb-tl-ten"),
        aQ = t("span", "mcb-tl-so");
      return (aO.append(aP, aQ), { e: aO, ten: aP, so: aQ });
    });
  j(am, "thanh-khung", 475, 198, 578, 11.4);
  let ay = u(t("div", "mcb-thanh"), { x: ot, y: 199.4, w: Jn, h: 8.5 }),
    az = ["mcb-i-thanh-tim", "mcb-i-thanh-luc", "mcb-i-thanh-lam"].map((aM) => {
      let aN = t("div", "mcb-thanh-doan " + aM);
      return (ay.append(aN), aN);
    });
  am.append(ay);
  let aA = E;
  Zn.forEach(([aM, aN], aO) => c(am, aA[aO], "mbh-ngoc mbh-giua mbh-cat", aM, 282.5, aN, 27));
  let aB = 0,
    aC = m({
      x: 445,
      y: 316,
      w: 1053 + l - 445,
      rong: 598,
      thanh: { x: 608, y: 3, h: 279 },
      h: 283,
      dongCao: 43,
      khe: 5,
      vao: am,
      veDong: (aM, aN, aO) => {
        (aO.classList.add("mbh-dong"), aO.classList.toggle("mbh-chon", aM.id === aB));
        let aP = [
          [aM.sceneName, "mbh-vang"],
          [aM.x + "," + aM.y, "mbh-so mbh-vang"],
          [aM.taken ? aM.flagName : "", "mbh-vang"],
          [aM.taken ? String(aM.level) : "", "mbh-so mbh-vang"],
          [aM.taken ? aM.guildName : "", "mbh-vang"],
          [
            aM.taken
              ? Math.floor(Math.max(0, Math.min(1, aM.maxHp > 0 ? aM.hp / aM.maxHp : 0)) * 100) +
                "%"
              : "",
            "mbh-so mbh-vang",
          ],
        ];
        ((aO.textContent = ""),
          Zn.forEach(([aQ, aR], aS) => {
            let aT = u(t("div", "mcb-o " + aP[aS][1], aP[aS][0]), {
              x: aQ - 445,
              y: 0,
              w: aR,
              h: 43,
            });
            (e(aT), aO.append(aT));
          }),
          (aO.dataset.vlTap = "1"),
          (aO.onclick = () => {
            ((aB = aM.id), aK());
          }));
      },
    }),
    aD = (aM, aN, aO) =>
      G({
        kieu: "nho",
        chu: aM,
        x: 215 + 173.6 * aN,
        y: 609,
        w: 163.6,
        h: 40,
        khe: { x: 10 },
        vao: am,
        onBam: aO,
      });
  (aD(S, 0, () => aI.show()),
    aD(H, 1, () => aF.show()),
    aD(I, 2, () => aG.show()),
    aD(T, 3, () => {
      let aM = ah.flagInfo,
        aN = aj(),
        aO = aN && aN.store.info ? aN.store.info.upgrade : null;
      aM && aM.level < 3 && aO && aO.length > 0 ? aH.show(aM, aO) : ai.notice && ai.notice(a3);
    }));
  let aE = aD(F, 4, () => {
      aB > 0 && ah.putFlag(aB);
    }),
    aF = it(ah, ai),
    aG = ht(ah),
    aH = st(aj),
    aI = ct(aj, () => {
      al.visible || aL();
    });
  function aJ() {
    (aF.close(), aG.close(), aH.close());
  }
  function aK() {
    let aM = ah.flags,
      aN = ah.flagInfo;
    if (
      (as.classList.toggle("hidden", !aN),
      (aq.textContent = aN ? aN.name : ""),
      (ar.textContent = aN ? aN.level + a2 : ""),
      aN && af(as, aN.img),
      !aM)
    ) {
      aC.datDs([], !0);
      return;
    }
    let aO = aM.points.length;
    ((au.textContent = aM.mine + a0), (av.textContent = Z.replace("$0", String(aO))));
    let [aP, aQ] = aM.top,
      aR = cn - aP.count - aQ.count,
      aS = (b0, b1, b2, b3) => {
        ((b0.ten.textContent = b3 > 0 || b1 === 3 ? b2 : C),
          (b0.so.textContent = ":\x20" + b3 + a0),
          e(b0.e, b0.ten, () => b0.ten.textContent + b0.so.textContent));
      };
    (aS(ax[0], 1, aP.name, aP.count),
      aS(ax[1], 2, aQ.name, aQ.count),
      aS(ax[2], 3, a1, aR),
      (aw.textContent = cn + a0));
    let aT = (b0) => (b0 === 0 ? 0 : Math.trunc((b0 / cn) * 100) / 100),
      aU = aT(aP.count),
      aV = aT(aQ.count),
      aW = [aP.count === 0 ? 1 : 400 * aU, aQ.count === 0 ? 1 : 400 * aV, 400 * (1 - aU - aV)].map(
        (b0) => Math.max(0, Math.round(b0 * 100) / 100),
      ),
      aX = 0;
    aW.forEach((b0, b1) => {
      let b2 = (b0 / 400) * Jn,
        b3 = az[b1];
      ((b3.style.left = aX + "px"),
        (b3.style.width = b2 + "px"),
        (b3.style.backgroundSize = "100% 100%"),
        b3.classList.toggle("hidden", b2 <= 0),
        (aX += b2));
    });
    let aY = aM.points;
    (aY.some((b0) => b0.id === aB) || (aB = aY.length > 0 ? aY[0].id : 0), aC.datDs(aY, !0));
    let aZ = aY.find((b0) => b0.id === aB);
    aE.datTat(!aZ || aZ.taken);
  }
  function aL() {
    (al.open(), ah.needFlags(!0));
    let aM = aj();
    (aM && aM.store && typeof aM.store.ask == "function" && aM.store.ask("info", !0), aK());
  }
  return (
    ah.on("flags", () => al.visible && aK()),
    ah.on("flagInfo", () => al.visible && aK()),
    {
      get visible() {
        return al.visible;
      },
      open: aL,
      enter() {
        let aM = aj(),
          aN = aM && aM.store ? aM.store.more.get(aM.store.self.id) : null;
        !aM || (aN && aN.skipHelp) ? (al.visible ? al.close() : aL()) : aI.show();
      },
      close() {
        (al.close(), aI.close());
      },
      closeDialogs() {
        aJ();
      },
      render: aK,
    }
  );
}
function vt(ah) {
  let ai = ah.game && ah.game.partytask;
  !ai ||
    typeof ai.thayCo != "function" ||
    (ah.addStyle("css/m/bang-hoi.css"),
    ah.addStyle("css/m/co-bang.css"),
    (ai.mobile = !0),
    ai.thayCo(
      mt(ai.store, { ...ai.flagEnv, openGuild: () => ah.bus && ah.bus.emit("guild:open") }),
    ));
}
export { mt as createMFlagWindow, vt as dung };
