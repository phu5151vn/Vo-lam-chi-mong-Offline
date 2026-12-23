import { f as c } from "./chunk-6W54ZZM5.js";
import {
  A as e,
  C as f,
  D as g,
  G as h,
  I as i,
  N as j,
  V as k,
  Y as m,
  e as n,
  n as o,
  r as p,
  s as r,
} from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { a as t, b as u, c as v, d as w, g as x, h as y } from "./chunk-RLBVTCQ4.js";
import "./chunk-NOBUJN2N.js";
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
var cn = 1095,
  mn = "Mục tiêu PK",
  rn = { x: 120, y: 75, w: 1040, h: 610 },
  s = 74,
  l = 206,
  fn = { y: s - 32 },
  D = (B, E) => "{link# color:" + B + ", type:a}" + E + "{/link}",
  q = () => document.documentElement.classList.contains("mk-on"),
  en = (B) => {
    let E = document.querySelector(B);
    return E && E.getClientRects().length > 0 ? E : null;
  },
  G = [
    {
      key: "mo",
      anchor: { sel: ".mkh-pk-chip", side: "bottom", dx: "mid", at: 30, gap: 46 },
      text: () =>
        [
          "Chạm " +
            D("ffcc00", "GIỮ") +
            " vào nút chế độ PK (góc trên, cạnh ảnh nhân vật) khoảng nửa giây thì bảng «Mục tiêu PK» hiện ra.",
          "Chạm nhanh vẫn mở hộp đổi chế độ PK như cũ.",
        ].join("\x0a"),
    },
    {
      key: "the",
      bang: 0,
      anchor: { sel: ".mmt-vung-the", side: "bottom", dx: "mid", at: 30, gap: 46 },
      text: () =>
        [
          D("ffba2f", "Trừ ra") + ": những người bạn KHÔNG muốn nút PK tự đánh.",
          D("ffba2f", "Ưu tiên") + ": những người bạn muốn đánh trước.",
        ].join("\x0a"),
    },
    {
      key: "tick",
      bang: 0,
      anchor: { sel: ".mmt-vung-tick", side: "right" },
      text: () =>
        [
          "Ô nào được tick thì người thuộc nhóm đó bị bỏ qua khi nút PK tự tìm người:",
          "cùng tổ đội, cùng bang, bạn bè, phu thê, sư đồ; người thấp hơn mình từ số cấp tuỳ chọn; người đang để chế độ Hòa bình.",
        ].join("\x0a"),
    },
    {
      key: "ten",
      bang: 0,
      anchor: { sel: ".mmt-vung-ds-khongDanh", side: "left" },
      text: () =>
        [
          "Thêm một người riêng: ngoài cảnh, " +
            D("ffba2f", "chạm giữ tên") +
            " người chơi rồi chọn «Thêm vào loại trừ» (hoặc «Thêm vào ưu tiên»).",
          "Bấm " + D("ffba2f", "X") + " để xoá từng tên.",
        ].join("\x0a"),
    },
    {
      key: "luu",
      bang: 0,
      last: !0,
      anchor: { sel: ".mmt-luu", side: "top" },
      text: () =>
        [
          "Bấm " +
            D("ffba2f", "Lưu") +
            " (lưu riêng cho từng nhân vật trên máy chủ: đổi máy vẫn giữ).",
          "Khi bật nút PK, bảng này lọc trước, rồi tới chế độ PK (Toàn thể / Tổ đội / Bang hội). Người bạn tự chạm chọn vẫn đánh như thường.",
          "Xem lại: nút «? Hướng dẫn» trên bảng.",
        ].join("\x0a"),
    },
  ];
function vn(a0) {
  let { bus: a1, game: a2 } = a0;
  a0.addStyle("css/m/muc-tieu-pk.css");
  let a3 = () => a2.pkMucTieu || null,
    a4 = null,
    a5 = null,
    a6 = 0,
    a7 = w(),
    a8 = [],
    a9 = [],
    aa = (at, au, av, aw, ax, ay) => {
      let az = r(p("div", "mmt-t " + (av || ""), au), { x: aw, y: ax, w: ay });
      return (at.append(az), az);
    },
    ab = (at, au, av, aw, ax, ay) =>
      at.append(r(p("div", "mmt-vung " + au), { x: av, y: aw, w: ax, h: ay })),
    ac = (at) =>
      [480, 830].forEach((au) => at.append(r(p("i", "mmt-vach"), { x: au, y: 181, w: 1, h: 404 })));
  function ad(at, au, av, aw, ax, ay) {
    let az = i({
      chu: av,
      x: aw,
      y: ax + (s - 32) / 2 - (ay ? 10 : 0),
      khe: fn,
      vao: at,
      onDoi: (aA) => {
        ((a7[au] = aA ? 1 : 0), ah());
      },
    });
    return (
      (az.el.dataset.k = au),
      ay && aa(at, ay, "mmt-phu", aw + 40, ax + 46, 280),
      a9.push(() => az.datBat(!!a7[au])),
      az
    );
  }
  function ae(at, au, av, aw) {
    let ax = aa(at, "", "mmt-nhan", 850, 168, 290),
      ay = c({
        x: 850,
        y: l,
        w: 290,
        h: 376 - s,
        dongCao: 66,
        khe: 4,
        kieu: "bang",
        vao: at,
        veDong: (aA, aB, aC) => {
          aC.classList.add("mmt-dong");
          let aD = p("div", "mmt-ten", aA.ten || "#" + aA.id);
          (aD.append(p("span", "mmt-cap", aA.cap ? "Cấp " + aA.cap : "")),
            aC.append(aD),
            h({
              kieu: "x",
              x: 218,
              y: 20,
              nhan: "Xoá khỏi danh sách",
              khe: { y: 40 },
              vao: aC,
              onBam: () => {
                ((a7[au] = a7[au].filter((aE, aF) => aF !== aB)), ah());
              },
            }));
        },
      });
    ay.el.classList.add("mmt-ds-" + au);
    let az = aa(at, "Danh sách trống.", "mmt-trong", 856, l + 12, 250);
    (aa(at, aw, "mmt-phu mmt-xuong", 850, l + 376 - s + 6, 290),
      ab(at, "mmt-vung-ds-" + au, 842, 164, 306, 424),
      a9.push(() => {
        ((ax.textContent = av + "\x20(" + a7[au].length + "/" + t + ")"),
          ay.datDs(a7[au], !0),
          az.classList.toggle("hidden", a7[au].length > 0));
      }));
  }
  function af(at) {
    (aa(at, "Quan hệ", "mmt-nhan", 150, 175, 320),
      [
        ["doi", "Cùng tổ đội"],
        ["bang", "Cùng bang"],
        ["banbe", "Bạn bè"],
        ["phuthe", "Phu thê"],
        ["sudo", "Sư đồ"],
      ].forEach(([aw, ax], ay) => ad(at, aw, ax, 150, l + ay * s)),
      aa(at, "Theo cấp", "mmt-nhan", 505, 175, 320),
      ad(at, "cap", "Trừ người thấp hơn mình", 505, l));
    let au = j({
      x: 505,
      y: l + s + (s - 39) / 2,
      w: 110,
      min: u,
      max: v,
      kheY: s - 39,
      vao: at,
      onDoi: (aw) => {
        a7.capX = aw;
      },
    });
    au.el.classList.add("mmt-cap-so");
    let av = aa(at, "cấp trở lên", "mmt-phu", 722, l + s + 24, 100);
    (a9.push(() => {
      (au.datGiaTri(a7.capX), au.datTat(!a7.cap), av.classList.toggle("mmt-mo", !a7.cap));
    }),
      aa(at, "Theo trạng thái", "mmt-nhan", 505, l + 2 * s + 12, 320),
      ad(
        at,
        "hoabinh",
        "Trừ người đang hòa bình",
        505,
        l + 2 * s + 36,
        "Người đang để chế độ PK Hòa bình",
      ),
      aa(
        at,
        "Người bạn tự chạm chọn vẫn đánh như thường: bảng chỉ lọc người mà nút PK tự tìm.",
        "mmt-phu mmt-xuong",
        505,
        l + 3 * s + 60,
        310,
      ),
      ab(at, "mmt-vung-tick", 142, 168, 686, 420),
      ae(
        at,
        "khongDanh",
        "Không đánh",
        "Chạm giữ tên người chơi ngoài cảnh, chọn «Thêm vào loại trừ».",
      ));
  }
  function ag(at) {
    (aa(at, "Nhóm ưu tiên", "mmt-nhan", 150, 175, 320),
      ad(at, "kethu", "Kẻ thù", 150, l, "Người trong danh sách kẻ thù của bạn"),
      ad(at, "bangdich", "Bang địch", 150, l + s, "Cùng bang với kẻ thù đang online của bạn"),
      aa(at, "Thêm tên riêng ở danh sách bên phải.", "mmt-phu mmt-xuong", 150, l + 2 * s + 14, 310),
      aa(at, "Thứ tự nhắm", "mmt-nhan", 505, 175, 320));
    let au = (av, aw, ax, ay) => {
      let az = r(p("div", "mmt-buoc"), { x: 505, y: ay, w: 310 }),
        aA = p("div", "", aw);
      (aA.append(p("small", "", ax)), az.append(p("b", "", av), aA), at.append(az));
    };
    (au(
      "1",
      "Người trong nhóm ưu tiên",
      "Kẻ thù, bang địch, tên riêng; trong nhóm thì người gần nhất trước.",
      214,
    ),
      au("2", "Người gần nhất còn lại", "Khi không còn ai thuộc nhóm ưu tiên trong màn hình.", 324),
      aa(at, "Mục «Trừ ra» luôn được lọc trước thứ tự này.", "mmt-phu mmt-xuong", 505, 434, 310),
      ae(
        at,
        "uuTien",
        "Tên riêng ưu tiên",
        "Chạm giữ tên người chơi ngoài cảnh, chọn «Thêm vào ưu tiên».",
      ));
  }
  function ah() {
    a9.forEach((at) => at());
  }
  function ai(at) {
    ((a6 = at), a5.datChon(at), a8.forEach((au, av) => au.classList.toggle("hidden", av !== at)));
  }
  function aj() {
    ((a4 = e({ tieuDe: mn, ...rn, tieuDeW: 385, onDong: () => aq() })),
      a4.el.classList.add("mmt-cs"),
      g({ x: 130, y: 162, w: 1020, h: 513, vao: a4.el }),
      (a5 = f({
        ds: ["Trừ ra", "Ưu tiên"],
        x: 131,
        y: 117,
        kieu: "ngang",
        vao: a4.el,
        onChon: (at) => ai(at),
      })),
      ab(a4.el, "mmt-vung-the", 126, 110, 372, 66),
      h({
        kieu: "nho",
        chu: "? Hướng dẫn",
        x: 1005,
        y: 119,
        w: 140,
        khe: { x: 6, y: 10 },
        nhan: "Xem lại hướng dẫn",
        vao: a4.el,
        onBam: () => as(1),
      }).classList.add("mmt-hd"),
      [af, ag].forEach((at) => {
        let au = p("div", "mmt-pane hidden");
        (a4.el.append(au), a8.push(au), ac(au), at(au));
      }),
      aa(
        a4.el,
        "Bảng này lọc trước, rồi tới chế độ PK (Toàn thể / Tổ đội / Bang hội). Bảng chỉ thu hẹp người nút PK tự tìm, không mở thêm người mà máy chủ cấm.",
        "mmt-phu mmt-xuong",
        150,
        603,
        610,
      ),
      h({
        kieu: "nho",
        chu: "Đặt lại",
        x: 790,
        y: 614,
        w: 120,
        khe: { x: 20, y: 30 },
        vao: a4.el,
        onBam: () => {
          let at = { khongDanh: a7.khongDanh, uuTien: a7.uuTien, hd: a7.hd };
          ((a7 = Object.assign(w(), at)), ah());
        },
      }).classList.add("mmt-dat-lai"),
      h({
        kieu: "vang",
        chu: "Lưu",
        x: 940,
        y: 598,
        w: 200,
        vao: a4.el,
        onBam: () => {
          let at = a3(),
            au = !!at && at.luu(a7);
          (m(au ? "Đã lưu mục tiêu PK cho nhân vật này." : "Không lưu được, thử lại sau."),
            au && (a7 = x(at.cfg())));
        },
      }).classList.add("mmt-luu"));
  }
  function ak(at = a6) {
    let au = a3();
    if (!au || !q()) return;
    (a4 || aj(), (a7 = x(au.cfg())));
    let av = a4.mo;
    (a4.hien(), ai(at), ah(), !av && !a7.hd && am < 0 && (ar(), as(1)));
  }
  let al = null;
  a1.on("pkmt:giu", ({ c: at, x: au, y: av }) => {
    let aw = a3();
    if (!aw || !q() || !at) return;
    al && al.an();
    let ax = o(),
      ay = n(ax, au, av),
      az = (aA) => {
        let aB = x(aw.cfg()),
          aC = y(aB, aA, at),
          aD = aA === "khongDanh" ? "danh sách Không đánh" : "danh sách Ưu tiên";
        aC === "ok" && aw.luu(aB)
          ? (m("Đã thêm «" + at.name + "» vào " + aD + "."),
            a4 &&
              a4.mo &&
              ((a7[aA] = aB[aA]),
              (a7[aA === "khongDanh" ? "uuTien" : "khongDanh"] =
                aB[aA === "khongDanh" ? "uuTien" : "khongDanh"]),
              ah()))
          : m(
              aC === "co"
                ? "«" + at.name + "» đã có trong " + aD + "."
                : aC === "day"
                  ? aD + " đã đủ " + t + " tên."
                  : "Không lưu được.",
            );
      };
    ((al = k({
      neo: { x: ay.x - 30, y: ay.y - 30, w: 60, h: 60 },
      w: 300,
      to: !0,
      ds: [
        { chu: "" + at.name + (at.level ? " · Cấp " + at.level : ""), tat: !0, onBam: () => {} },
        { chu: "Thêm vào loại trừ", onBam: () => az("khongDanh") },
        { chu: "Thêm vào ưu tiên", onBam: () => az("uuTien") },
      ],
      onAn: () => {
        al = null;
      },
    })),
      al.el.classList.add("mmt-menu"));
  });
  let am = -1,
    ao = 0,
    ap = () => a2.guide && a2.guide.view;
  function aq() {
    am < 0 || ((am = -1), ap() && ap().hide(cn));
  }
  function ar() {
    let at = a3();
    at && !at.cfg().hd && (at.luu(Object.assign(x(at.cfg()), { hd: 1 })), (a7.hd = 1));
  }
  function as(at) {
    if (!ap()) return;
    if (at >= G.length) {
      aq();
      return;
    }
    let au = G[at];
    if (
      (au.bang !== void 0 &&
        (!a4 || !a4.mo ? ((am = at), ak(au.bang)) : a6 !== au.bang && ai(au.bang)),
      !en(au.anchor.sel))
    ) {
      aq();
      return;
    }
    ((am = at),
      ap().show(cn, au.text(), {
        anchor: au.anchor,
        title: mn,
        no: at + 1,
        total: G.length,
        glow: !0,
        xuyen: at === 0,
        buttons: au.last
          ? [{ label: "Xong", run: aq }]
          : [
              { label: "Tiếp", run: () => as(am + 1) },
              { label: "Bỏ qua", run: aq },
            ],
        onClose: aq,
        onLost: aq,
      }));
  }
  (a1.on("pkfull:state", (at) => {
    let au = a3();
    if (!at || !at.on || !au || !q() || au.cfg().hd || ao || am >= 0) return;
    let av = 0;
    ao = setInterval(() => {
      let aw =
        !document.querySelector("#ui > .lead-tip, .tci-wrap, .vl-alert") &&
        en(".mkh-pk-chip") &&
        !(a4 && a4.mo);
      (++av > 60 || a3().cfg().hd || aw) &&
        (clearInterval(ao), (ao = 0), aw && !a3().cfg().hd && (ar(), as(0)));
    }, 1000);
  }),
    a1.on("pkmt:open", () => {
      if (am === 0) {
        (aq(), ak(0), as(1));
        return;
      }
      ak();
    }),
    (a2.pkMucTieuM = {
      mo: ak,
      get buoc() {
        return am;
      },
      get nhap() {
        return a7;
      },
      huongDan: (at = 0) => as(at),
    }));
}
export { G as STEPS, vn as dung };
