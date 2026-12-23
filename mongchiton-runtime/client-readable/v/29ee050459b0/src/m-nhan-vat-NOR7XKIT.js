import "./chunk-6W54ZZM5.js";
import {
  A as e,
  G as f,
  Y as g,
  r as h,
  s as i,
  v as m,
  w as n,
  z as o,
} from "./chunk-UM5DAVOV.js";
import "./chunk-D3OASEAN.js";
import { a as s, i as t, k as u } from "./chunk-IWQNA37Y.js";
import "./chunk-YHLXW6RY.js";
import "./chunk-LJXN6APE.js";
import "./chunk-JL7FCIEX.js";
import "./chunk-6S6PL2M7.js";
import {
  A as a0,
  B as a1,
  C as a2,
  F as a3,
  G as a4,
  H as a5,
  I as a6,
  v as a7,
  x as a8,
  z as a9,
} from "./chunk-XED3VBF3.js";
import "./chunk-OHRQIGPL.js";
import "./chunk-R5MHLD4X.js";
import "./chunk-QFW2SN56.js";
import "./chunk-ENOQP7AN.js";
import "./chunk-CHBC6OTK.js";
import "./chunk-7B2T4ORR.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import { A as aa } from "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
var Z = ["shaolin", "quanzhen", "taohua", "gumu"],
  tt = 500,
  Q = 5,
  G = "#ff3a3a",
  D = 0;
function nt(ab) {
  return new Promise((ac) => {
    let ad = document.createElement("link");
    ((ad.rel = "stylesheet"),
      (ad.href = aa(ab)),
      (ad.onload = () => ac(!0)),
      (ad.onerror = () => ac(!1)),
      document.head.appendChild(ad));
  });
}
function W(ab) {
  let ac = ab && ab.parentNode;
  return ac && ac.classList && ac.classList.contains("lg-screen")
    ? ac
    : document.querySelector(".lg-screen");
}
function X(ab, ac) {
  ab.insertBefore(ac, ab.querySelector(":scope > .lg-alerts"));
}
function V(ab) {
  ((D = Math.max(0, D + (ab ? 1 : -1))),
    document.documentElement.classList.toggle("mv-bat", D > 0));
}
var P = { x: 410, y: 164, w: 460 };
function l(ab, ac, ad, ae, af, ag) {
  let ah = i(h("div", "mv-o " + ab), { x: ac, y: ad, w: ae, h: af });
  return (ag && ag.append(ah), ah);
}
function S(ab, ac, ad, ae, af, ag) {
  let ah = l("mv-chu " + ab, ad, ae, af, 27, ag);
  return ((ah.textContent = ac), ah);
}
var k = null;
function Y(ab) {
  return ((!k || !k.isConnected) && ((k = h("div", "mv-noi")), X(ab, k)), k);
}
var b = class {
  constructor(ab, ac, ad) {
    ((this.screen = W(ab)),
      (this.node = h("div", "mv-nen")),
      (this.khung = o({ ten: "mv-khung " + ac })),
      (this.khung.style.zIndex = "0"),
      this.node.append(this.khung),
      X(this.screen, this.node),
      V(!0));
    let ae = this.khung;
    (l("mv-18", 415, 4, 229, 62, ae), l("mv-be", 461, 515, 358, 178, ae));
    let af = P.w / a2.body.w;
    ((this.cho = i(h("div", "mv-fig"), {
      x: P.x - a2.body.x * af,
      y: P.y - a2.body.y * af,
      w: 1000,
      h: 580,
    })),
      (this.cho.style.transform = "scale(" + af + ")"),
      (this.hinh = new s(this.cho, this.cho)),
      this.hinh.stand.remove(),
      ae.append(this.cho),
      ad &&
        ae.append(
          f({
            chu: "Quay lại",
            kieu: "nho",
            x: 30,
            y: 30,
            w: 130,
            h: 40,
            onBam: ad,
            nhan: "Quay lại",
          }),
        ));
  }
  ["hienPhai"](ab) {
    this.hinh.show(ab);
    for (let ad = 0; ad < a2.standMc.frames; ad++) new Image().src = a4(ad);
    let ac = a8(ab);
    for (let ae = 0; ae < ac.effect; ae++) new Image().src = a3(ac.key, ae);
  }
  ["focus"]() {}
  ["destroy"]() {
    this.xong || ((this.xong = !0), this.hinh.stop(), this.node.remove(), V(!1));
  }
};
function R(ab, ac, ad, ae, af) {
  let ag = l("mv-phai mv-phai--" + ab, ac, ad, 260, 66, ae);
  return (ag.classList.toggle("is-chon", !!af), n(ag, 260, 66));
}
function J(ab, ac, ad) {
  let ae = a5.selected,
    af = i(h("img", "mv-vang hidden"), { x: ab + ae.x, y: ac + ae.y, w: ae.w, h: ae.h });
  return ((af.src = ae.url), (af.alt = ""), (af.draggable = !1), ad.append(af), af);
}
function K(ab, ac, ad, ae) {
  let af = l("mv-thanh", ac, ad, 256, 27, ae),
    ag = h("span", "mv-cap");
  ag.append("Cấp ", Object.assign(h("span", "mv-so"), { textContent: String(ab.level) }));
  let ah = h("span", "mv-ten");
  return ((ah.textContent = ab.name), af.append(ag, ah), af);
}
var B = class extends b {
    constructor(ab, ac, ad) {
      (super(ab, "mv-chon", ad.onBack),
        (this.h = ad),
        (this.now = ad.now || (() => Date.now())),
        (this.rows = []),
        (this.selected = null),
        (this.lastClick = { time: 0, x: 0, y: 0 }));
      let ae = this.khung;
      l("mv-tieu-nv", 928.5, 77, 251, 40, ae);
      let af = 127;
      for (let ag = 0; ag < 4; ag++) {
        let ah = ac[ag];
        if (!ah) {
          let am = n(l("mv-tao", 924, af, 260, 66, ae), 260, 66);
          (am.setAttribute("role", "button"),
            am.setAttribute("aria-label", "Tạo Nhân Vật"),
            am.addEventListener("click", () => ad.onCreate()),
            (af += 76));
          continue;
        }
        let ai = a8(ah.party).key,
          aj = J(924, af, ae),
          ak = R(ai, 924, af, ae, !1),
          al = { role: ah, e: ak, g: aj, thanh: K(ah, 924, af + 62, ae), key: ai };
        (ak.addEventListener("click", (an) => this.bamDong(al, an)),
          this.rows.push(al),
          (af += 104));
      }
      (ae.append(
        f({
          chu: "Phục hồi nhân vật",
          kieu: "nho",
          x: 290,
          y: 640,
          w: 200,
          h: 40,
          onBam: () => ad.onRecover(),
          khe: { x: 20 },
        }),
        f({
          chu: "Xuất chiến giang hồ",
          kieu: "vang",
          x: 510,
          y: 627,
          w: 260,
          h: 65,
          onBam: () => this.enter(),
          khe: { x: 20 },
        }),
        f({
          chu: "Xóa bỏ nhân vật",
          kieu: "nho",
          x: 790,
          y: 640,
          w: 200,
          h: 40,
          onBam: () => this.selected && ad.onDelete(this.selected.role),
          khe: { x: 20 },
        }),
      ),
        this.select(this.rows[0]));
    }
    ["bamDong"](ab, ac) {
      let ad = ac.clientX || 0,
        ae = ac.clientY || 0,
        af = this.now(),
        ag = this.lastClick;
      if (
        this.selected === ab &&
        af - ag.time < tt &&
        Math.abs(ag.x - ad) < Q &&
        Math.abs(ag.y - ae) < Q
      ) {
        this.enter();
        return;
      }
      ((this.lastClick = { time: af, x: ad, y: ae }), this.select(ab));
    }
    ["select"](ab) {
      if (ab) {
        this.selected = ab;
        for (let ac of this.rows)
          (ac.e.classList.toggle("is-chon", ac === ab), ac.g.classList.toggle("hidden", ac !== ab));
        this.hienPhai(ab.role.party);
      }
    }
    ["enter"]() {
      this.selected && this.h.onEnter(this.selected.role);
    }
  },
  I = class extends b {
    constructor(ab, ac) {
      (super(ab, "mv-tao-man", ac.canReturn ? ac.onBack : ac.onLeave), (this.h = ac));
      let ad = this.khung;
      (l("mv-tieu-phai", 928.5, 77, 251, 40, ad),
        (this.dong = Z.map((ag, ah) => {
          let ai = a7.find((al) => al.key === ag),
            aj = J(924, 127 + ah * 76, ad),
            ak = R(ag, 924, 127 + ah * 76, ad, !1);
          return (
            ak.setAttribute("role", "button"),
            ak.setAttribute("aria-label", ai.name),
            ak.addEventListener("click", () => this.chonPhai(ai)),
            { phai: ai, e: ak, g: aj }
          );
        })),
        l("mv-tieu-anh", 868, 442, 372, 40, ad),
        (this.khungAnh = l("mv-anh-chon", 884, 492, 48, 48, ad)),
        (this.anh = []));
      for (let ag = 0; ag < a9; ag++) {
        let ah = i(h("img", "mv-anh"), {
          x: 884 + (ag % 7) * 53,
          y: 492 + Math.floor(ag / 7) * 53,
          w: 48,
          h: 48,
        });
        ((ah.alt = ""),
          (ah.draggable = !1),
          n(ah, 48, 48, { x: 5, y: 5 }),
          ah.addEventListener("click", () => this.chonAnh(ag)),
          ad.append(ah),
          this.anh.push(ah));
      }
      l("mv-o-ten", 399, 588, 365, 30, ad);
      let ae = i(h("input", "mv-nhap"), { x: 520, y: 588, w: 244, h: 30 });
      ((ae.type = "text"),
        (ae.maxLength = a6.name.maxChars),
        (ae.placeholder = "Nhập tên"),
        (ae.autocomplete = "off"),
        (ae.spellcheck = !1),
        ae.addEventListener("keyup", (ai) => {
          ai.key === "Enter" && this.submit();
        }),
        ad.append(ae),
        (this.input = ae));
      let af = i(h("button", "mv-xuc-xac"), { x: 770, y: 587, w: 43, h: 33 });
      ((af.type = "button"),
        af.setAttribute("aria-label", "Tên ngẫu nhiên"),
        (af.style.backgroundImage = 'url("' + a6.random.up + "\x22)"),
        n(m(af), 43, 33),
        af.addEventListener("click", () => ac.onRandomName()),
        ad.append(
          af,
          f({
            chu: "Chấp nhận",
            kieu: "vang",
            x: 540,
            y: 638,
            w: 200,
            h: 65,
            onBam: () => this.submit(),
          }),
        ),
        (this.phai = null),
        (this.anhChon = 0),
        this.chonPhai(a7[0]));
    }
    ["chonPhai"](ab) {
      if (this.phai !== ab) {
        this.phai = ab;
        for (let ac of this.dong)
          (ac.e.classList.toggle("is-chon", ac.phai === ab),
            ac.g.classList.toggle("hidden", ac.phai !== ab));
        (this.anh.forEach((ad, ae) => {
          ad.src = a1(ab.headSet, ae);
        }),
          this.chonAnh(0),
          this.hienPhai(ab.id));
      }
    }
    ["chonAnh"](ab) {
      ((this.anhChon = ab),
        i(this.khungAnh, { x: 884 + (ab % 7) * 53, y: 492 + Math.floor(ab / 7) * 53 }),
        this.anh.forEach((ac, ad) => ac.classList.toggle("is-chon", ad === ab)));
    }
    ["setName"](ab) {
      this.input.value = ab;
    }
    ["submit"]() {
      let ab = this.input.value.normalize("NFC").trim();
      if (ab === "") {
        this.h.onAlert("Hãy nhập tên nhân vật!");
        return;
      }
      this.h.onCreate({ name: ab, party: this.phai.id, head: a0(this.phai.headSet, this.anhChon) });
    }
  },
  N = class {
    constructor(ab, ac, ad) {
      let ae = W(ab);
      ((this.w = e({
        tieuDe: "Phục hồi nhân vật",
        x: 380,
        y: 94,
        w: 510,
        h: 503,
        tieuDeW: 385,
        hoaVan: !1,
        onDong: () => ad.onClose(),
      })),
        Y(ae).append(this.w.el));
      let af = this.w.el;
      l("mv-bang", 398, 137, 474, 358, af);
      for (let [ag, ah, ai] of [
        ["Tên người chơi", 410, 200],
        ["Cấp", 610, 100],
        ["Xóa thời gian", 710, 150],
      ])
        S("mv-dau", ag, ah, 153.5, ai, af);
      ((this.ds = i(h("div", "mv-ds"), { x: 410, y: 187, w: 450, h: 240 })),
        af.append(this.ds),
        (this.rows = []),
        (this.selected = null),
        ac.forEach((aj, ak) => {
          let al = i(h("div", "mv-dong"), { y: ak * 48, w: 450, h: 43 }),
            am = i(h("span", "mv-d-ten"), { x: 0, w: 200 });
          am.textContent = aj.name;
          let an = i(h("span", "mv-d-cap"), { x: 200, w: 100 });
          an.textContent = String(aj.level);
          let ao = i(h("span", "mv-d-ngay"), { x: 300, w: 150 });
          ((ao.textContent = t(aj.deletedAt)),
            al.append(am, an, ao),
            al.addEventListener("click", () => this.chon(al, aj)),
            this.ds.append(al),
            this.rows.push(al));
        }),
        S(
          "mv-ghi-chu",
          "Người chơi có thể khôi phục nhân vật bị xóa trong 30 ngày.",
          400,
          455,
          470,
          af,
        ).setAttribute("role", "note"),
        af.append(
          f({
            chu: "Xác định phục hồi",
            kieu: "to",
            x: 540,
            y: 512,
            w: 200,
            h: 65,
            onBam: () => this.selected && ad.onRestore(this.selected),
          }),
        ),
        this.w.hien());
    }
    ["chon"](ab, ac) {
      this.selected = ac;
      for (let ad of this.rows) ad.classList.toggle("is-chon", ad === ab);
    }
    ["destroy"]() {
      this.w.huy();
    }
  };
function et(ab, ac) {
  let ad = document.querySelector(".lg-screen"),
    ae = o({ ten: "mv-hop" });
  ((ae.dataset.stack = "none"), Y(ad).append(ae), ae.append(h("div", "mk-che")));
  let af = (aj) => {
    (ae.remove(), ac.onClose && ac.onClose(aj));
  };
  l("mv-hop-nen", 427.25, 201, 457.5, 278, ae);
  let ag = ac.role,
    ah = S("mv-hoi", ab, 491, ag ? 227 : 299, 331, ae);
  (ac.color && (ah.style.color = G),
    ag && (R(a8(ag.party).key, 526, 274, ae, !0), K(ag, 526, 336, ae)),
    ae.append(
      f({
        chu: "Xác nhận",
        kieu: "to",
        x: 451,
        y: 388,
        w: 200,
        h: 65,
        onBam: () => af(!0),
        khe: { x: 10 },
      }),
      f({
        chu: "Hủy",
        kieu: "to",
        x: 661,
        y: 388,
        w: 200,
        h: 65,
        onBam: () => af(!1),
        khe: { x: 10 },
      }),
    ));
  let ai = m(n(h("button", "mk-close"), 80, 80));
  ((ai.type = "button"),
    ai.setAttribute("aria-label", "Đóng"),
    (ai.style.right = "auto"),
    i(ai, { x: 841, y: 177 }),
    ai.addEventListener("click", () => af(!1)),
    ae.append(ai));
}
function st(ab, ac = {}) {
  let ad = Array.isArray(ab) ? ab : [ab];
  if (ac.confirm) {
    et(ad[0], ac);
    return;
  }
  let ae = g(ad.join("\x20"), { mau: ac.color ? G : void 0, giu: !0 });
  ((ae.style.zIndex = "1"),
    X(document.querySelector(".lg-screen"), ae),
    ac.onClose && ac.onClose(!0));
}
async function lt() {
  (await nt("css/m/nhan-vat.css"),
    u.dat("chon", B),
    u.dat("tao", I),
    u.dat("phucHoi", N),
    u.dat("hoi", st));
}
export { lt as dung };
