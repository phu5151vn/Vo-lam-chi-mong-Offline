import { n as c } from "./chunk-KSZHFDRR.js";
import { a as e } from "./chunk-R5MHLD4X.js";
import { i as f } from "./chunk-ENOQP7AN.js";
var l = Object.freeze({
    xem: "Xem hướng dẫn",
    goi: "Rê chuột / chạm vào một ô để xem mô tả.",
    moi: "Mới",
    moiChu: "chưa xem",
    daXem: "đã xem",
    khoa: "Khoá",
    sapCo: "sắp có",
    sapCoHoa: "SẮP CÓ",
    huongDan: "hướng dẫn",
  }),
  d = Object.freeze({
    W: 508,
    H: 680,
    back: "left:25px;right:25px;top:80px;bottom:23px",
    body: "left:38px;right:38px;top:93px;bottom:35px",
    tit: "top:28px",
    titF: 22,
    x: "right:20px;top:33px",
    cw: 155,
    cg: 7,
    ch: 37,
    cf: 12,
    cp: 13,
    ci: 30,
    co: 5,
    hh: 30,
    hf: 14,
    hi: 23,
    th: 100,
    cols: 1,
    gap: 6,
    lp: "7px 5px 5px 0",
    kh: 62,
    nf: 12,
    df: 11,
    tf: 11,
    bf: 11,
    ef: 9,
  }),
  D = Object.freeze({
    W: 1240,
    H: 600,
    back: "left:32px;right:32px;top:65px;bottom:32px",
    body: "left:50px;right:50px;top:78px;bottom:46px",
    tit: "top:16px",
    titF: 30,
    x: "",
    cw: 262,
    cg: 6,
    ch: 50,
    cf: 18,
    cp: 18,
    ci: 40,
    co: 9,
    hh: 40,
    hf: 22,
    hi: 34,
    th: 84,
    cols: 2,
    gap: 8,
    lp: "8px 10px 6px 0",
    kh: 104,
    nf: 21,
    df: 17,
    tf: 18,
    bf: 18,
    ef: 15,
  }),
  n = (h, i) => {
    let m = document.createElement("div");
    return ((m.className = h), i !== void 0 && (m.textContent = i), m);
  };
function A(i, q, r, s) {
  let v = n("cnang-body");
  v.style.cssText = q.body;
  let w = n("cnang-cats");
  w.style.cssText = "width:" + q.cw + "px;gap:" + q.cg + "px";
  let y = n("cnang-main"),
    z = n("cnang-hd");
  ((z.style.height = q.hh + "px"), (z.style.fontSize = q.hf + "px"));
  let B = n("cnang-list"),
    C = n("cnang-tray");
  ((C.style.height = q.th + "px"),
    (C.style.fontSize = q.tf + "px"),
    y.append(z, B, C),
    v.append(w, y),
    i.append(v));
  let F = "",
    G = "",
    I = (L) => {
      for (let M of r.cats()) {
        let P = M.items.find((Q) => Q.key === L);
        if (P) return P;
      }
      return null;
    };
  function J(P) {
    if (((C.textContent = ""), !P)) {
      let S = n("cnang-tray-goi", l.goi),
        V = n("cnang-lg"),
        Y = n("cnang-lg-hang"),
        Z = n("cnang-lg-moi", l.moi);
      Y.append(Z, document.createTextNode(l.moiChu));
      let a0 = n("cnang-lg-hang");
      a0.append(n("cnang-lg-tk"), document.createTextNode(l.daXem));
      let a1 = n("cnang-lg-hang");
      (a1.append(n("cnang-lg-khoa", l.khoa), document.createTextNode(l.sapCo)),
        V.append(Y, a0, a1),
        C.append(S, V));
      return;
    }
    let Q = n("cnang-tray-tx");
    Q.append(n("cnang-tray-ten", P.title), n("cnang-tray-info", P.info));
    let R = document.createElement("button");
    ((R.type = "button"),
      (R.className = "cnang-go"),
      (R.style.fontSize = q.bf + "px"),
      (R.textContent = P.state === "sap" ? l.sapCo[0].toUpperCase() + l.sapCo.slice(1) : l.xem),
      P.state === "sap" ? (R.disabled = !0) : R.addEventListener("click", () => s.xem(P)),
      C.append(Q, R));
  }
  function K() {
    let P = r.cats();
    if (((w.textContent = ""), (B.textContent = ""), P.length === 0)) {
      ((z.textContent = ""), J(null));
      return;
    }
    P.some((a1) => a1.key === F) || ((F = P[0].key), (G = ""));
    for (let a1 of P) {
      let a2 = n("cnang-cat" + (a1.key === F ? " on" : ""));
      ((a2.style.cssText = "height:" + q.ch + "px;padding-left:" + q.cp + "px"),
        (a2.style.fontSize = q.cf + "px"));
      let a3 = n("cnang-ico cnang-i" + a1.icon);
      a3.style.cssText =
        "width:" +
        q.ci +
        "px;height:" +
        q.ci +
        "px;margin-left:-" +
        q.co +
        "px;margin-right:" +
        Math.round(q.ci / 6) +
        "px";
      let a4 = document.createElement("span");
      ((a4.textContent = a1.title), a2.append(a3, a4));
      let a5 = a1.items.filter((a6) => a6.state === "moi").length;
      if (a5 > 0) {
        let a6 = document.createElement("em");
        ((a6.style.fontSize = q.ef + "px"), (a6.textContent = String(a5)), a2.append(a6));
      }
      (a2.addEventListener("click", () => {
        ((F = a1.key), (G = ""), K());
      }),
        w.append(a2));
    }
    let Q = P.find((a7) => a7.key === F);
    z.textContent = "";
    let R = n("cnang-ico cnang-i" + Q.icon);
    R.style.cssText = "width:" + q.hi + "px;height:" + q.hi + "px";
    let V = document.createElement("span");
    V.textContent = Q.title;
    let Y = document.createElement("small"),
      Z = Q.items.filter((a7) => a7.state === "sap").length;
    ((Y.textContent =
      "" + (Q.items.length - Z) + (Z > 0 ? " + " + Z + "\x20" + l.sapCo : "\x20" + l.huongDan)),
      z.append(R, V, Y),
      (B.style.cssText =
        "grid-template-columns:repeat(" + q.cols + ",1fr);gap:" + q.gap + "px;padding:" + q.lp));
    let a0 = Math.round(q.kh * 0.6);
    for (let a7 of Q.items) {
      let a8 = n("cnang-card " + a7.state + (G === a7.key ? " sel" : ""));
      a8.style.height = q.kh + "px";
      let a9 = n("cnang-ico cnang-card-ic cnang-i" + Q.icon);
      a9.style.cssText =
        "left:" +
        Math.round(q.kh * 0.065) +
        "px;top:" +
        Math.round((q.kh - a0) / 2) +
        "px;width:" +
        a0 +
        "px;height:" +
        a0 +
        "px";
      let aa = n("cnang-card-tx");
      aa.style.cssText =
        "left:" +
        Math.round(q.kh * 0.2 + a0) +
        "px;top:" +
        Math.round(q.kh * 0.12) +
        "px;bottom:" +
        Math.round(q.kh * 0.14) +
        "px;right:" +
        Math.round(q.kh * 0.6) +
        "px";
      let ab = n("cnang-card-ten", a7.title);
      ab.style.fontSize = q.nf + "px";
      let ac = n("cnang-card-mo", a7.desc);
      if (
        ((ac.style.fontSize = q.df + "px"),
        aa.append(ab, ac),
        a8.append(a9, aa),
        a7.state === "moi")
      ) {
        let ad = n("cnang-card-moi", l.moi);
        ((ad.style.cssText =
          "right:" +
          Math.round(q.kh * 0.17) +
          "px;top:" +
          Math.round(q.kh * 0.09) +
          "px;width:" +
          Math.round(q.kh * 0.36) +
          "px"),
          (ad.style.fontSize = q.ef + "px"),
          a8.append(ad));
      } else {
        if (a7.state === "sap") {
          let ae = n("cnang-card-sap", l.sapCoHoa);
          ((ae.style.cssText =
            "right:" + Math.round(q.kh * 0.55) + "px;top:" + Math.round(q.kh * 0.08) + "px"),
            (ae.style.fontSize = q.ef + 1 + "px"),
            a8.append(ae));
        } else {
          let af = n("cnang-card-tk");
          ((af.style.cssText =
            "right:" +
            Math.round(q.kh * 0.14) +
            "px;top:" +
            Math.round(q.kh * 0.3) +
            "px;width:" +
            Math.round(q.kh * 0.34) +
            "px;height:" +
            Math.round(q.kh * 0.34) +
            "px"),
            a8.append(af));
        }
      }
      (a8.addEventListener("mouseenter", () => {
        matchMedia("(hover: hover)").matches && J(a7);
      }),
        a8.addEventListener("click", () => {
          ((G = a7.key),
            B.querySelectorAll(".cnang-card").forEach((ag) => ag.classList.remove("sel")),
            a7.state !== "sap" && a8.classList.add("sel"),
            J(a7));
        }),
        B.append(a8));
    }
    J(G ? I(G) : null);
  }
  return {
    draw: K,
    root: v,
    select(L) {
      ((F = L), (G = ""), K());
    },
  };
}
var O = "Cẩm nang",
  j = () => document.documentElement.classList.contains("mk-on");
function U(i, p) {
  let q = i.ui,
    { bus: r } = i;
  i.addStyle("css/cam-nang.css");
  let s = null,
    v = null,
    w = { cats: p.cats },
    y = (J, K, L) => {
      let M = document.createElement(J);
      return ((M.className = K), L && (M.style.cssText = L), M);
    },
    z = () => s && s.classList.add("hidden");
  function B() {
    s = y(
      "div",
      "cnang-win hidden",
      "width:" +
        d.W +
        "px;height:" +
        d.H +
        "px;left:calc(50% - " +
        d.W / 2 +
        "px);top:calc(50% - " +
        d.H / 2 +
        "px)",
    );
    let J = y("div", "cnang-tit", d.tit);
    ((J.style.fontSize = d.titF + "px"), (J.textContent = O));
    let K = y("button", "cnang-close", d.x);
    ((K.type = "button"),
      K.setAttribute("aria-label", "Đóng"),
      K.addEventListener("click", z),
      s.append(y("div", "cnang-back", d.back), y("div", "cnang-fr"), J, K),
      (v = A(s, d, w, {
        xem: (L) => {
          (z(), p.xem(L));
        },
      })),
      q.appendChild(s));
  }
  function C() {
    let J = q.clientHeight || window.innerHeight || 0,
      K = q.clientWidth || window.innerWidth || 0,
      L = J > 0 && J < d.H + 8,
      M = K > 0 && K < d.W + 8;
    (L || M || s.classList.contains("cnang-thap") || s.classList.contains("cnang-hep")) &&
      (s.classList.toggle("cnang-thap", L),
      s.classList.toggle("cnang-hep", M),
      (s.style.height = (L ? J - 8 : d.H) + "px"),
      (s.style.top = L ? "4px" : "calc(50% - " + d.H / 2 + "px)"),
      (s.style.left = M ? K - d.W - 4 + "px" : "calc(50% - " + d.W / 2 + "px)"));
  }
  function F() {
    j() || (s || B(), C(), v.draw(), s.classList.remove("hidden"), f(s));
  }
  let G = c({
      key: "cam-nang",
      order: 1002,
      className: "ev-cam-nang",
      label: O,
      cross: !0,
      tip: () => "Xem lại các hướng dẫn",
      onClick: () => F(),
    }),
    I = () => G.show(!e() && !j());
  return (
    r.on("scene:enter", I),
    I(),
    r.on("cam-nang:open", F),
    window.addEventListener("resize", () => s && !s.classList.contains("hidden") && C()),
    r.on("cam-nang:m-data", (J) => {
      ((J.model = w), (J.xem = p.xem));
    }),
    { open: F, close: z, btn: G }
  );
}
export { D as a, A as b, O as c, U as d };
