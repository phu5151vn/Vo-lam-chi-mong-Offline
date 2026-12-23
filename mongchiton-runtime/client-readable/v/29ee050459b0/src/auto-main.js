import { a as d, b as e } from "./chunk-SLW7BGUE.js";
import { h as f } from "./chunk-ZLX4FFQG.js";
import { c as g, d as h, g as j } from "./chunk-26ITAE6M.js";
import "./chunk-6SHQUPYJ.js";
import "./chunk-22EERFU2.js";
import {
  A as k,
  a as l,
  c as m,
  e as n,
  f as o,
  g as p,
  i as r,
  m as s,
  n as u,
  o as v,
  p as w,
  q as y,
  t as z,
} from "./chunk-DUIZS5LM.js";
import "./chunk-MHXCYSWN.js";
import "./chunk-WOT6VMZA.js";
var se = "vlcm_ban_nen3d",
  ia = 1000 / 30,
  ue = 4,
  re = (A) => new URL(k(A), document.baseURI).href,
  sa =
    "attribute vec3 aSeed; uniform float uTime; uniform float uSize; varying float vA;\nvoid main() {\nvec3 p = position;\np.y = mod(p.y + uTime * (0.12 + 0.2 * aSeed.x) + 4.5, 9.0) - 4.5;\np.x += sin(uTime * 0.4 + aSeed.y * 6.2832) * 0.25;\nvec4 mv = modelViewMatrix * vec4(p, 1.0);\ngl_Position = projectionMatrix * mv;\ngl_PointSize = uSize * (0.5 + aSeed.z) * (10.0 / -mv.z);\nvA = (0.35 + 0.65 * aSeed.z) * (0.6 + 0.4 * sin(uTime * 1.3 + aSeed.x * 9.0));\n}",
  ra =
    "precision mediump float; varying float vA;\nvoid main() {\nfloat d = length(gl_PointCoord - 0.5);\ngl_FragColor = vec4(1.0, 0.82, 0.45, smoothstep(0.5, 0.0, d) * vA);\n}";
function ua(A) {
  try {
    let C = A.createElement("canvas").getContext("webgl"),
      D = C && C.getExtension("WEBGL_lose_context");
    return (D && D.loseContext(), !!C);
  } catch {
    return !1;
  }
}
function ce(A) {
  let C = window,
    D = document,
    E = !1;
  try {
    E = C.localStorage.getItem(se) === "0";
  } catch {
    E = !1;
  }
  let G = { banDung: !1, raf: 0, last: 0, t0: 0, khung: 0, ve: null, canvas: null, loi: "" },
    H = C.matchMedia && C.matchMedia("(prefers-reduced-motion: reduce)").matches,
    J = () => !!G.ve && !D.hidden && !G.banDung && !E && !H;
  function K(Q) {
    ((G.raf = 0),
      J() &&
        ((G.raf = C.requestAnimationFrame(K)),
        !(Q - G.last < ia - 1) && ((G.last = Q), G.khung++, G.ve(Q))));
  }
  function M() {
    (G.canvas && G.canvas.classList.toggle("ab-hidden", E),
      J() && !G.raf && (G.raf = C.requestAnimationFrame(K)));
  }
  (D.addEventListener("visibilitychange", M),
    ua(D)
      ? import(re("vendor/three/three.module.min.js"))
          .then((Q) => O(Q))
          .catch((Q) => {
            G.loi = String((Q && Q.message) || Q);
          })
      : (G.loi = "không có WebGL"));
  async function N(Q, S) {
    let U = await new Q.TextureLoader().loadAsync(re(S));
    return ((U.minFilter = Q.LinearFilter), (U.generateMipmaps = !1), U);
  }
  async function O(Q) {
    let U = D.createElement("canvas");
    U.className = "ab-nen-3d";
    let a0;
    try {
      a0 = new Q.WebGLRenderer({
        canvas: U,
        antialias: !1,
        alpha: !1,
        powerPreference: "low-power",
      });
    } catch {
      G.loi = "không có WebGL";
      return;
    }
    (a0.setPixelRatio(1),
      "outputColorSpace" in a0 &&
        Q.LinearSRGBColorSpace &&
        (a0.outputColorSpace = Q.LinearSRGBColorSpace));
    let a1 = C.innerWidth < C.innerHeight,
      [a2, a3] = await Promise.all([
        N(Q, "img/brand/web-bg-" + (a1 ? "mobile" : "pc") + ".webp"),
        N(Q, "img/brand/web-cloud.webp"),
      ]),
      a4 = new Q.Scene(),
      a5 = new Q.PerspectiveCamera(40, 1, 0.1, 50),
      a6 = new Q.Mesh(
        new Q.PlaneGeometry(1, 1),
        new Q.MeshBasicMaterial({ map: a2, color: new Q.Color(0.5, 0.55, 0.5) }),
      );
    a4.add(a6);
    let a7 = [
        [2.5, 0.42, 0.01, -1.6],
        [5.2, 0.28, 0.018, -1.9],
      ].map(([ah, ai, aj, ak]) => {
        let al = a3.clone();
        ((al.wrapS = Q.RepeatWrapping), (al.needsUpdate = !0));
        let am = new Q.Mesh(
          new Q.PlaneGeometry(1, 1),
          new Q.MeshBasicMaterial({
            map: al,
            transparent: !0,
            opacity: ai,
            depthWrite: !1,
            color: new Q.Color(1, 0.93, 0.8),
          }),
        );
        return (am.position.set(0, ak, ah), (am.userData = { toc: aj, y: ak }), a4.add(am), am);
      }),
      a8 = 110,
      a9 = new Float32Array(a8 * 3),
      ab = new Float32Array(a8 * 3);
    for (let ah = 0; ah < a8; ah++)
      (a9.set(
        [(Math.random() - 0.5) * 12, (Math.random() - 0.5) * 9, 0.5 + Math.random() * 6.5],
        ah * 3,
      ),
        ab.set([Math.random(), Math.random(), Math.random()], ah * 3));
    let ac = new Q.BufferGeometry();
    (ac.setAttribute("position", new Q.BufferAttribute(a9, 3)),
      ac.setAttribute("aSeed", new Q.BufferAttribute(ab, 3)));
    let ad = new Q.ShaderMaterial({
      vertexShader: sa,
      fragmentShader: ra,
      transparent: !0,
      depthWrite: !1,
      blending: Q.AdditiveBlending,
      uniforms: { uTime: { value: 0 }, uSize: { value: 7 } },
    });
    a4.add(new Q.Points(ac, ad));
    let af = { x: 0, y: 0, tx: 0, ty: 0 };
    C.addEventListener(
      "pointermove",
      (ai) => {
        ((af.tx = (ai.clientX / C.innerWidth - 0.5) * 2),
          (af.ty = (ai.clientY / C.innerHeight - 0.5) * 2));
      },
      { passive: !0 },
    );
    function ag() {
      let ai = C.innerWidth,
        aj = C.innerHeight;
      (a0.setSize(ai, aj, !1), (a5.aspect = ai / aj), a5.updateProjectionMatrix());
      let ak = 20 * Math.tan((a5.fov * Math.PI) / 360) * 1.15,
        al = ak * a5.aspect,
        am = a2.image.width / a2.image.height;
      a6.scale.set(Math.max(al, ak * am), Math.max(al, ak * am) / am, 1);
      for (let ao of a7) {
        let ap = (10 - ao.position.z) / 10;
        ao.scale.set(al * ap * 1.1, al * ap * 0.45, 1);
      }
    }
    (ag(),
      C.addEventListener("resize", () => {
        (ag(), !J() && G.ve && G.ve(performance.now()));
      }),
      (G.t0 = performance.now()),
      (G.ve = (ai) => {
        let aj = (ai - G.t0) / 1000;
        ((af.x += (af.tx - af.x) * 0.05), (af.y += (af.ty - af.y) * 0.05));
        let ak = 1 - (1 - Math.min(1, aj / 2.2)) ** 3;
        (a5.position.set(
          Math.sin(aj * 0.05) * 0.35 + af.x * 0.3,
          Math.cos(aj * 0.04) * 0.18 - af.y * 0.18,
          7.6 + 2.4 * ak,
        ),
          a5.lookAt(0, 0, 0));
        for (let al of a7)
          ((al.material.map.offset.x = (aj * al.userData.toc) % 1),
            (al.position.y = al.userData.y + Math.sin(aj * 0.2 + al.position.z) * 0.06));
        ((ad.uniforms.uTime.value = aj), a0.render(a4, a5));
      }),
      G.ve(performance.now()),
      (G.canvas = U),
      A.appendChild(U),
      C.requestAnimationFrame(() => U.classList.add("on")),
      M());
  }
  return {
    dat(Q) {
      ((G.banDung = !!Q), M());
    },
    tat(Q) {
      E = !!Q;
      try {
        C.localStorage.setItem(se, E ? "0" : "1");
      } catch {}
      M();
    },
    get khongHoTro() {
      return !!G.loi;
    },
    get tatHieuUng() {
      return E;
    },
    get dangChay() {
      return J();
    },
    stats: () => ({
      coWebGL: !!G.ve,
      dangChay: J(),
      banDung: G.banDung,
      tatHieuUng: E,
      khung: G.khung,
      loi: G.loi,
    }),
  };
}
function i(A, C, D, E) {
  let G = document.createElement(A);
  return (C && (G.className = C), E !== void 0 && (G.textContent = E), D && D.appendChild(G), G);
}
function X(A, C, D, E) {
  let G = i("button", "ab-dk-tick", A);
  ((G.type = "button"),
    G.setAttribute("role", "checkbox"),
    i("span", "ab-dk-tick-o", G).setAttribute("aria-hidden", "true"),
    i("span", "ab-dk-tick-chu", G, C));
  let H = {
    nut: G,
    get checked() {
      return G.getAttribute("aria-checked") === "true";
    },
    set checked(J) {
      (G.setAttribute("aria-checked", J ? "true" : "false"), G.classList.toggle("on", !!J));
    },
  };
  return (
    (H.checked = D),
    G.addEventListener("click", () => {
      ((H.checked = !H.checked), E(H.checked));
    }),
    H
  );
}
var he = 6,
  Z = 6,
  Tt = 8,
  vn = 4000,
  ca = 90000,
  kt = "vlcm_ban_da_tab",
  la = 20000,
  ha = 5 * 60000,
  me = [
    "vlcm_saved_login",
    "vlcm_portal_session",
    "vlcm_remember",
    "vlcm_last_account",
    "vlcm_last_play",
  ];
function St(A) {
  let C = y(A);
  return {
    khe: Number(A.khe) | 0,
    taiKhoan: B(A.taiKhoan, 64),
    mayChu: Number(A.mayChu) | 0,
    ten: B(A.ten, 32),
    bat: A.bat !== !1,
    goi: B(A.goi, 32),
    sv: C.sv,
    nvTen: C.nvTen,
    kenh: C.kenh,
    kenhKhac: C.kenhKhac,
    nv: C.nv,
    viec: C.viec,
    dsKenh: le(A.dsKenh, 20, !1),
    dsNv: le(A.dsNv, 12, !0),
    tc: C.tc,
    nhoMk: A.nhoMk === !0,
    dnLoi: B(A.dnLoi, 100),
    tuVaoLai: A.tuVaoLai !== !1,
    toiDaLan: It.includes(A.toiDaLan) ? A.toiDaLan : yn,
    rev: pn(A.rev),
  };
}
function pn(A) {
  let C = Number(A);
  return Number.isFinite(C) && C > 0 ? C : 0;
}
var It = [10, 5, 3, 0],
  yn = 10;
function le(A, C, D) {
  let E = [];
  for (let G of Array.isArray(A) ? A : []) {
    let H = G && Number(G.id);
    if (
      Number.isInteger(H) &&
      H > 0 &&
      H <= 2147483647 &&
      !E.some((J) => J.id === H) &&
      E.length < C
    ) {
      if (D) {
        E.push({ id: H, ten: B(G.ten, 32), cap: Number(G.cap) | 0 });
        continue;
      }
      let J = Number(G.so),
        K = Number(G.tt);
      E.push({
        id: H,
        ten: B(G.ten, 40),
        so: Number.isInteger(J) && J >= 0 ? J : -1,
        tt: Number.isInteger(K) && K >= 0 && K <= 9 ? K : 0,
        day: G.day === !0,
      });
    }
  }
  return E;
}
function de(A) {
  let C = A.day ? "Đầy" : ["", "Nhanh", "Khá", "Đông", "Đầy"][A.tt] || "";
  return [A.ten || "Kênh " + A.id, C, !A.day && A.so >= 0 ? A.so + " người" : ""]
    .filter(Boolean)
    .join(" · ");
}
function fe(A) {
  return { "chon-kenh": 2, "chon-nv": 3, "tu-choi": 3, "trong-game": 4 }[A] || 1;
}
function Xt(A) {
  let C = null;
  try {
    C = JSON.parse((A && A.getItem(kt)) || "null");
  } catch {
    C = null;
  }
  let D = [];
  for (let H of C && Array.isArray(C.cells) ? C.cells : []) {
    let J = H && Number(H.khe);
    Number.isInteger(J) &&
      J >= 1 &&
      J <= Tt &&
      !D.some((K) => K.khe === J) &&
      D.length < Tt &&
      D.push(St(H));
  }
  let E = 0;
  for (let K of D) K.bat && ++E > Z && (K.bat = !1);
  let G = C && D.some((M) => M.khe === C.xem) ? C.xem : D[0] ? D[0].khe : 0;
  return { cells: D, xem: G, chuong: !(C && C.chuong === !1), xoa: xn(C && C.xoa) };
}
function xn(A) {
  let C = {};
  for (let [D, E] of Object.entries(A && typeof A == "object" ? A : {}))
    Number(D) >= 1 && Number(D) <= Tt && pn(E) && (C[Number(D)] = pn(E));
  return C;
}
function ge(A) {
  let C = xn(A.xoa);
  return JSON.stringify({
    cells: A.cells.map(St),
    xem: A.xem,
    chuong: A.chuong,
    ...(Object.keys(C).length ? { xoa: C } : {}),
  });
}
function ma(A, C) {
  try {
    A.setItem(kt, ge(C));
  } catch {}
}
function Ln(A, C, D, E = !1) {
  let G = Xt(A),
    H = { ...G.xoa };
  for (let [V, W] of Object.entries(xn(C.xoa))) H[V] = Math.max(H[V] || 0, W);
  let J =
      Math.max(Date.now(), ...[...G.cells, ...C.cells].map((a0) => a0.rev), ...Object.values(H)) +
      1,
    K = new Set(C.cells.map((a0) => a0.khe));
  if (!E) {
    for (let a0 of D.keys()) K.has(a0) || (H[a0] = J);
  }
  let M = new Map();
  for (let a1 of C.cells)
    M.set(a1.khe, !E && D.get(a1.khe) !== JSON.stringify(a1) ? { ...a1, rev: J } : a1);
  for (let a2 of G.cells) {
    let a3 = M.get(a2.khe);
    (!a3 || a2.rev >= a3.rev) && M.set(a2.khe, a2);
  }
  let N = [];
  for (let a4 of [...C.cells, ...G.cells].map((a5) => a5.khe)) {
    let a5 = M.get(a4);
    a5 && !N.includes(a5) && !(H[a4] >= a5.rev) && (N.push(a5), delete H[a4]);
  }
  N.splice(Tt);
  let O = C.xem === void 0 ? G.xem : C.xem,
    Q = N.some((a6) => a6.khe === O) ? O : N[0] ? N[0].khe : 0,
    S = { cells: N, xem: Q, chuong: C.chuong === void 0 ? G.chuong : C.chuong, xoa: H },
    U = null;
  try {
    U = A.getItem(kt);
  } catch {
    U = null;
  }
  return (
    U !== ge(S) && ma(A, S),
    { ...S, goc: new Map(N.map((a6) => [a6.khe, JSON.stringify(a6)])) }
  );
}
function be(A, C) {
  try {
    A.setItem(n(u, C.khe), JSON.stringify(y(C)));
  } catch {}
}
function B(A, C) {
  return typeof A == "string" ? A.slice(0, C) : "";
}
function Zt(A) {
  for (let C = 1; C <= Z; C++) if (!A.some((D) => D.khe === C)) return C;
  return 0;
}
function tn(A, C, D = !1) {
  let E = !1;
  try {
    E = !!(C && C.getItem(n("vlcm_last_play", A)));
  } catch {
    E = !1;
  }
  return E ? "/choi/?o=" + A : "/?o=" + A + (D ? "&tu=1" : "");
}
function ke(A, C, D) {
  if (!A || !w(A.origin, C) || !A.data || A.data.vlcm !== r || typeof A.data.lenh != "string")
    return null;
  let E = D.find((G) => G.win() === A.source);
  return E ? E.cell : null;
}
function pe(A) {
  switch (A && A.loai) {
    case "chet":
      return "Nhân vật đã chết";
    case "bi-danh":
      return "Bị đánh" + (A.ten ? " bởi " + B(A.ten, 32) : "");
    case "mat-ket-noi":
      return A.ketNoi === "bi-da"
        ? ye(A.lyDo)
        : A.ketNoi === "noi-lai"
          ? "Mất kết nối, đang nối lại"
          : "Mất kết nối";
    case "tui-day":
      return "Túi đầy";
    case "tin-rieng":
      return (
        "Tin riêng" +
        (A.tu ? " từ " + B(A.tu, 32) : "") +
        (A.noiDung ? ":\x20" + B(A.noiDung, 120) : "")
      );
    case "do-quy":
      return (
        (A.cach === "nhat" ? "Nhặt được đồ quý" : "Đồ quý rơi gần") +
        (A.ten ? ":\x20" + B(A.ten, 40) : "")
      );
    case "bao-vat":
      return "Nhặt được Bảo Vật" + (A.ten ? ":\x20" + B(A.ten, 40) : "");
    case "tro-chien":
      return B(A.chu, 100) ? "Trợ chiến: " + B(A.chu, 100) : "";
    default:
      return "";
  }
}
var ve = "đăng nhập ở nơi khác";
function ye(A) {
  let C = String(A || "");
  return C.toLowerCase().includes(ve)
    ? "Bị đăng nhập ở nơi khác"
    : C
      ? B(C, 60)
      : "Bị ngắt khỏi máy chủ";
}
function pt(A, C) {
  let D = String(C || "").toLowerCase();
  return A === "bi-da" && !D.includes(ve) && !h(D) ? "mat" : A;
}
var da = ["chon-kenh", "chon-nv", "tu-choi"];
function xe(A, C, D, E, G = !0, H = 0) {
  if (C === "mo" || D === "web-login" || C === "bi-da")
    return ((A.matTu = 0), (A.dangVao = !1), C === "mo" && ((A.lan = 0), (A.het = !1)), !1);
  if (A.het) return !1;
  if ((da.includes(D) && (A.dangVao = !1), C === "noi-lai" || (C !== "mat" && !A.dangVao)))
    return ((A.matTu = 0), !1);
  if (!A.matTu) return ((A.matTu = E), !1);
  let J = Math.min(la * 2 ** A.lan, ha);
  return !G || E - A.matTu < J
    ? !1
    : H > 0 && A.lan >= H
      ? ((A.het = !0), (A.dangVao = !1), (A.matTu = 0), !1)
      : ((A.matTu = 0), A.lan++, (A.dangVao = !0), !0);
}
function Le(A, C) {
  (C === "mat" || A.dangVao) && (A.matTu = -1 / 0);
}
function we(A, C) {
  let D = C || {};
  if (!A.bat) return { ma: "tat", chu: "Tắt" };
  if (A.dnLoi) return { ma: "loi", chu: B(A.dnLoi, 100) };
  if (A.hetLan) return { ma: "loi", chu: "Rớt: đã thử " + A.hetLan + " lần" };
  if (A.cho) return { ma: "dang-vao", chu: "Chờ tới lượt vào" };
  let E = pt(D.ketNoi, D.lyDo);
  if (E === "bi-da")
    return {
      ma: "loi",
      chu:
        h(D.lyDo) && /^\s*nhân vật/i.test(String(D.lyDo))
          ? "Nhân vật bị khoá: bấm Sửa, chọn nhân vật khác"
          : ye(D.lyDo),
    };
  if (D.man === "tu-choi") return { ma: "loi", chu: B(D.lyDo, 60) || "Máy chủ từ chối vào game" };
  if (D.man === "trong-game" && E === "mo")
    return { ma: "trong-game", chu: D.nhac ? "Trong game (" + B(D.nhac, 80) + ")" : "Trong game" };
  if (
    A.dangVaoLai ||
    D.man === "loi-mang" ||
    (D.man === "trong-game" && (E === "mat" || E === "noi-lai"))
  ) {
    let G =
      A.dangVaoLai && A.lan > 0 ? " (lần " + A.lan + (A.toiDa ? "/" + A.toiDa : "") + ")" : "";
    return {
      ma: "mat-ket-noi",
      chu: A.dangVaoLai ? "Rớt, đang vào lại" + G : E === "noi-lai" ? "Rớt, đang nối lại" : "Rớt",
    };
  }
  return D.nhac && (D.man === "chon-kenh" || D.man === "chon-nv")
    ? { ma: "loi", chu: B(D.nhac, 80) }
    : A.quaHan && (!D.man || D.man === "dang-nhap")
      ? { ma: "loi", chu: "Trang game của ô không tải được: bấm Tắt rồi Bật để thử lại" }
      : {
          ma: "dang-vao",
          chu:
            {
              "web-login": "Chờ đăng nhập",
              "chon-kenh": "Ở bảng chọn kênh",
              "chon-nv": "Ở bảng chọn nhân vật",
            }[D.man] || "Đang vào",
        };
}
function Ce(A, C, D) {
  return (!A || A === "dang-nhap") && C > 0 && D - C > ca;
}
function Me(A, C, D) {
  let E = D || {},
    G = C.kenh > 0 && C.kenh !== (A.kenh | 0) && C.kenh !== (E.kenh | 0),
    H = !!C.nvTen && C.nvTen !== (A.nvTen || "") && !(C.nv > 0 && C.nv === (E.nvId | 0));
  return G || H;
}
function De(A, C) {
  let D = A || {};
  if (D.man !== "trong-game" || !(D.kenh > 0)) return "-";
  let E = (Array.isArray(C) ? C : []).find((G) => G && G.id === D.kenh);
  return (E && E.ten) || "Kênh " + D.kenh;
}
function nn(A) {
  let C = A && Array.isArray(A.viec) ? A.viec : [],
    D = C.find((G) => G && G.tt === "dang" && !G.nen) || C.find((G) => G && G.tt === "dang");
  if (!D) return C.length && C.every((G) => G && G.tt !== "cho") ? "Đã xong các việc đã chọn" : "";
  let E = s.find((G) => G.ma === D.ma);
  return B((E ? E.ten + ":\x20" : "") + String(D.chu || ""), 100);
}
function wn(A, C, D) {
  let E = i("label", "ab-dk-chon " + D, C);
  return (i("span", "ab-dk-nhan", E, A), i("select", "ab-dk-select", E));
}
function Ne(A, C, D, E, G = !1, H = () => !1) {
  let J = JSON.stringify([C, D]);
  if (A.dataset.khoa === J || document.activeElement === A) return;
  ((A.dataset.khoa = J), (A.textContent = ""));
  let K = i("option", "", A, "Theo lần chơi trước");
  ((K.value = "0"), G && (i("option", "", A, "Tự chọn kênh ít người").value = String(v)));
  for (let M of C) {
    let N = i("option", "", A, E(M));
    ((N.value = String(M.id)), (N.disabled = H(M) && M.id !== D));
  }
  (D > 0 && !C.some((O) => O.id === D) && (i("option", "", A, "Mã " + D).value = String(D)),
    (A.value = String(D)));
}
function Te(J, K, N) {
  let U = i("div", "ab-dk-dong", N);
  U.dataset.khe = String(K.khe);
  let a0 = i("div", "ab-dk-o", U);
  i("span", "ab-key", a0, "Ô\x20" + K.khe);
  let a1 = i("strong", "ab-dk-ten", a0),
    a2 = i("span", "ab-dk-tt", a0),
    a3 = i("button", "ab-btn", a0);
  (a3.addEventListener("click", () => (K.luu.bat ? J.tatO(K.khe) : J.batO(K.khe))),
    i("button", "ab-btn ab-dk-nut-xem", a0, "Vào xem").addEventListener("click", () =>
      J.vaoXem(K.khe),
    ));
  let a4 = i("button", "ab-btn ab-dk-nut-sua", a0);
  (a4.addEventListener("click", () => J.moBieuMau(K.khe)),
    i("button", "ab-btn ab-dk-nut-quen", a0, "Quên ô này").addEventListener("click", () =>
      J.quen(K.khe),
    ));
  let a5 = i("button", "ab-dk-bao ab-hidden", U);
  ((a5.type = "button"),
    (a5.title = "Vào xem ô này"),
    a5.addEventListener("click", () => J.vaoXem(K.khe)));
  let a6 = i("div", "ab-dk-tin", U),
    a7 = i("span", "ab-dk-muc", a6),
    a8 = i("span", "ab-dk-muc", a6),
    a9 = i("span", "ab-dk-muc ab-dk-kenh-dang", a6),
    ab = i("span", "ab-dk-muc ab-dk-nv-dang", a6),
    ac = i("span", "ab-dk-muc", a6),
    ad = i("span", "ab-dk-muc ab-dk-dang", a6),
    af = i("div", "ab-dk-tu-dn", U),
    ag = i("div", "ab-dk-muc-tieu", af, "Tự đăng nhập"),
    ah = i("button", "ab-btn ab-sm ab-dk-ap", ag, "Áp cho mọi ô"),
    ai = i("div", "ab-dk-acct", af),
    aj = X(af, "Mở bàn là tự vào game", K.luu.bat, (aB) => (aB ? J.batO(K.khe) : J.tatO(K.khe))),
    ak = X(af, "Rớt thì tự vào lại", K.luu.tuVaoLai !== !1, (aB) => {
      ((K.luu.tuVaoLai = aB), J.luu());
    });
  (aj.nut.classList.add("ab-dk-sw"), ak.nut.classList.add("ab-dk-sw"));
  let al = wn("Số lần tối đa", af, "ab-dk-lan");
  for (let aB of It) i("option", "", al, aB ? aB + " lần" : "Thử mãi").value = String(aB);
  (al.addEventListener("change", () => {
    ((K.luu.toiDaLan = Number(al.value) | 0), J.luu());
  }),
    i(
      "p",
      "ab-dk-goi-y-nho",
      af,
      "Chờ 20 giây, gấp đôi mỗi lần, tối đa 5 phút. Quá số lần thì dừng, ô ghi «Rớt: đã thử n lần» kèm nút Thử lại.",
    ),
    ah.addEventListener("click", () => {
      for (let aC of J.cells.values())
        ((aC.luu.tuVaoLai = K.luu.tuVaoLai !== !1), (aC.luu.toiDaLan = K.luu.toiDaLan));
      (J.luu(), J.lamMoi());
    }));
  let am = i("div", "ab-dk-chon-hang", U),
    ao = i("div", "ab-dk-muc-tieu", am, "Vào game");
  i("button", "ab-btn ab-sm ab-dk-ap", ao, "Áp cho mọi ô").addEventListener("click", () => {
    for (let aC of J.cells.values())
      ((aC.luu.kenh = K.luu.kenh), (aC.luu.kenhKhac = K.luu.kenhKhac === !0));
    (J.luu(), J.lamMoi());
  });
  let ap = wn("Kênh", am, "ab-dk-kenh");
  ap.addEventListener("change", () => {
    ((K.luu.kenh = Number(ap.value) | 0), J.luu());
  });
  let aq = X(am, "Kênh đầy / tạm đóng thì vào kênh khác", K.luu.kenhKhac === !0, (aC) => {
      ((K.luu.kenhKhac = aC), J.luu());
    }),
    ar = wn("Nhân vật", am, "ab-dk-nv");
  ar.addEventListener("change", () => {
    ((K.luu.nv = Number(ar.value) | 0), J.luu());
  });
  let as = i("details", "ab-dk-viec", U),
    at = i("summary", "", as),
    au = i("div", "ab-dk-viec-ds", as),
    av = new Map();
  for (let aC of s) {
    let aD = X(au, aC.ten, (K.luu.viec || []).includes(aC.ma), (aE) => {
      let aF = new Set(K.luu.viec || []);
      (aE ? aF.add(aC.ma) : aF.delete(aC.ma),
        (K.luu.viec = s.map((aG) => aG.ma).filter((aG) => aF.has(aG))),
        J.luu(),
        Cn(aA, K));
    });
    ((aD.tienDo = i("em", "ab-dk-tick-tien-do", aD.nut)), av.set(aC.ma, aD));
  }
  let aw = i("ol", "ab-dk-tien-do", as),
    ax = i("button", "ab-btn", as, "Áp việc này cho tất cả ô"),
    ay = m({
      h: i,
      hopTick: X,
      parent: U,
      tc: K.luu.tc,
      doi: (aE) => {
        ((K.luu.tc = aE), J.luu());
      },
      apHet: () => {
        for (let aE of J.cells.values()) aE.luu.tc = l(K.luu.tc);
        (J.luu(), J.lamMoi());
      },
    }),
    az = i("span", "ab-dk-muc ab-dk-dang ab-tc-dang", a6);
  ax.addEventListener("click", () => {
    for (let aE of J.cells.values()) aE.luu.viec = [...(K.luu.viec || [])];
    (J.luu(), J.lamMoi());
  });
  let aA = {
    node: U,
    ten: a1,
    tt: a2,
    nut: a3,
    sua: a4,
    bao: a5,
    tk: a7,
    sv: a8,
    kenhDang: a9,
    nvDang: ab,
    cap: ac,
    dang: ad,
    kenh: ap,
    nv: ar,
    viec: as,
    tom: at,
    ticks: av,
    tienDo: aw,
    tcDang: az,
    menu: ay,
    coTk: !1,
    o: J,
    acct: ai,
    swBat: aj,
    swVl: ak,
    lan: al,
    kenhKhac: aq,
  };
  return aA;
}
function Cn(A, E, G = A.coTk) {
  let H = E.st || {},
    J = A.o.ttO(E);
  A.node.dataset.tt = J.ma;
  let K = H.taiKhoan || E.luu.taiKhoan || "";
  ((A.ten.textContent =
    E.luu.goi || H.ten || E.luu.ten || K || "Ô\x20" + E.khe + ": chưa có tài khoản"),
    (A.tt.textContent = J.chu),
    (A.tt.className = "ab-dk-tt ab-dk-tt-" + J.ma),
    (A.nut.textContent = E.luu.bat ? "Tắt" : "Bật"),
    A.nut.classList.toggle("ab-btn-main", !E.luu.bat),
    (A.coTk = G));
  let N = !!(K || G);
  ((A.sua.textContent = N ? (A.o.dt() ? "Sửa" : "Sửa tài khoản") : "Nhập tài khoản"),
    A.sua.classList.toggle("ab-btn-main", !N),
    A.node.classList.toggle("ab-dk-co-bao", !!E.baoCuoi),
    A.bao.classList.toggle("ab-hidden", !E.baoCuoi),
    (A.bao.textContent = E.baoCuoi ? "Báo động " + E.baoCuoi.gio + ":\x20" + E.baoCuoi.chu : ""),
    (A.tk.textContent = "Tài khoản: " + (K || "chưa đăng nhập")));
  let O = H.mayChu || E.luu.mayChu;
  A.sv.textContent = "Máy chủ: " + (O ? "S" + (O > 999 ? O - 999 : O) : "chưa chọn");
  let Q =
      E.luu.kenh > 0
        ? ((E.luu.dsKenh || []).find((a3) => a3.id === E.luu.kenh) || {}).ten ||
          "Kênh " + E.luu.kenh
        : E.luu.kenh === v
          ? "tự chọn kênh ít người"
          : "theo lần chơi trước",
    S = O ? "S" + (O > 999 ? O - 999 : O) + " · " : "";
  A.kenhDang.textContent =
    E.frame && H.man === "trong-game" ? "Đang ở: " + S + De(H, E.luu.dsKenh) : "Kênh: " + Q;
  let U =
    E.luu.nvTen ||
    (E.luu.nv > 0 ? ((E.luu.dsNv || []).find((a3) => a3.id === E.luu.nv) || {}).ten : "") ||
    "";
  ((A.nvDang.textContent =
    "Nhân vật: " +
    ((E.frame && H.man === "trong-game" && H.ten) || U || E.luu.ten || "theo lần chơi trước")),
    (A.cap.textContent = "Cấp: " + (H.cap ? H.cap : "-")),
    (A.dang.textContent =
      "Đang làm: " + (E.frame ? nn(H) || (H.treoMay ? "Treo máy" : "Không") : "Không")));
  let V = E.frame && typeof H.tcChu == "string" ? H.tcChu.slice(0, 100) : "";
  ((A.tcDang.textContent = V ? "Trợ chiến: " + V : ""),
    (A.tcDang.hidden = !V),
    Ne(A.kenh, E.luu.dsKenh || [], E.luu.kenh | 0, de, !0, (a3) => a3.day),
    (A.swBat.checked = E.luu.bat),
    (A.swVl.checked = E.luu.tuVaoLai !== !1),
    (A.kenhKhac.checked = E.luu.kenhKhac === !0),
    document.activeElement !== A.lan && (A.lan.value = String(E.luu.toiDaLan)));
  let W = A.o.maCuaO(E.khe),
    a0 = W && W.expires > 0 ? Math.ceil((W.expires * 1000 - Date.now()) / 86400000) : 0;
  ((A.acct.textContent = ""),
    i("b", "", A.acct, K || "Chưa có tài khoản"),
    i(
      "span",
      "",
      A.acct,
      [
        W ? (a0 > 0 ? "đăng nhập đã lưu, còn " + a0 + " ngày" : "đăng nhập đã lưu") : "",
        E.luu.nhoMk ? "mật khẩu đã lưu (mã hoá)" : "",
      ]
        .filter(Boolean)
        .join(" · ") || "chưa lưu đăng nhập",
    ),
    Ne(
      A.nv,
      E.luu.dsNv || [],
      E.luu.nv | 0,
      (a3) => (a3.ten || "Nhân vật") + (a3.cap ? " (cấp " + a3.cap + ")" : ""),
    ));
  let a1 = E.luu.viec || [];
  A.tom.textContent = "Việc tự làm: " + (a1.length ? a1.length + " việc" : "chưa chọn");
  let a2 = E.frame && Array.isArray(H.viec) ? H.viec : [];
  for (let [a3, a4] of A.ticks) {
    a4.checked = a1.includes(a3);
    let a5 = a2.find((a6) => a6 && a6.ma === a3);
    ((a4.tienDo.textContent = a5 ? String(a5.chu || "") : ""),
      (a4.tienDo.className = "ab-dk-tick-tien-do" + (a5 ? " ab-dk-buoc-" + a5.tt : "")));
  }
  A.tienDo.textContent = "";
  for (let a6 of a2) {
    let a7 = (s.find((a9) => a9.ma === a6.ma) || {}).ten || a6.ma,
      a8 = i("li", "ab-dk-buoc ab-dk-buoc-" + a6.tt, A.tienDo);
    (i("span", "ab-dk-buoc-ten", a8, a7), i("span", "ab-dk-buoc-chu", a8, String(a6.chu || "")));
  }
}
function Mn(A, C, D) {
  let E = p(A, C);
  return (
    E.setItem("vlcm_remember", "1"),
    E.setItem("vlcm_last_account", D.acc),
    D.token &&
      E.setItem(
        "vlcm_saved_login",
        JSON.stringify({ account: D.acc, token: D.token, expires: D.expires }),
      ),
    f(E, { session: D.session, account: D.acc }, D.keep),
    E
  );
}
function Se(A) {
  let C = null,
    D = { maintenance: "bảo trì", full: "đầy", down: "đang tắt", soon: "sắp mở" };
  function E() {
    let M = C;
    M &&
      ((C = null),
      (M.pw = ""),
      M.lop.remove(),
      window.removeEventListener("keydown", M.esc, !0),
      window.visualViewport && window.visualViewport.removeEventListener("resize", M.vv),
      M.dn &&
        M.dn.moi &&
        !M.daLuu &&
        (M.dn.pa.logout(M.dn.session), M.dn.token && M.dn.pa.forget(M.dn.token)));
  }
  function G(M, N, O, Q) {
    let S = i("label", "ab-bm-o", M);
    i("span", "ab-bm-nhan", S, N);
    let U = i("input", "ab-bm-nhap", S);
    return ((U.type = O), (U.name = Q), U);
  }
  function H(M, N) {
    let O = i("label", "ab-bm-o", M);
    return (i("span", "ab-bm-nhan", O, N), i("select", "ab-bm-chon", O));
  }
  function J(M, N, O, Q) {
    let S = i("option", "", M, O);
    ((S.value = String(N)), (S.disabled = !!Q));
  }
  function K(N) {
    E();
    let U = A.cells.has(N) ? N : 0;
    if (!U) {
      let ay = [...A.cells.values()]
        .sort((az, aA) => az.khe - aA.khe)
        .find((az) => !az.luu.taiKhoan && !az.st.taiKhoan && !A.maCuaO(az.khe));
      U = ay ? ay.khe : Zt([...A.cells.values()]);
    }
    let a0 = A.cells.get(U) || null,
      a1 = U ? A.maCuaO(U) : null,
      a2 = (a0 && (a0.st.taiKhoan || a0.luu.taiKhoan || (a1 && a1.account))) || "",
      a3 = i("div", "ab-bm", document.body),
      a4 = i("form", "ab-bm-hop", a3);
    ((a4.noValidate = !0),
      a4.setAttribute("role", "dialog"),
      a4.setAttribute("aria-modal", "true"),
      a4.setAttribute("aria-labelledby", "ab-bm-tieu-de"),
      (i(
        "h2",
        "ab-bm-tieu-de",
        a4,
        (a2 ? "Sửa tài khoản" : "Thêm tài khoản") + (U ? " (ô " + U + ")" : ""),
      ).id = "ab-bm-tieu-de"));
    let a5 = { lop: a3, k: U, dn: null, daLuu: !1, dang: !1, esc: null, vv: null, pw: "" };
    C = a5;
    let a6 = i("div", "ab-bm-buoc", a4),
      a7 = i("div", "ab-bm-buoc", a4),
      a8 = i("div", "ab-bm-buoc ab-hidden", a4),
      a9 = i("p", "ab-bm-loi", a4);
    a9.setAttribute("role", "alert");
    let ab = i("div", "ab-bm-nut", a4),
      ac = i("button", "ab-btn ab-btn-main ab-bm-gui", ab, "Đăng nhập");
    ac.type = "submit";
    let ad = i("button", "ab-btn ab-bm-huy", ab, "Huỷ");
    if (
      ((ad.type = "button"),
      ad.addEventListener("click", E),
      (a5.esc = (az) => {
        az.key === "Escape" && (az.preventDefault(), az.stopPropagation(), E());
      }),
      window.addEventListener("keydown", a5.esc, !0),
      (a5.vv = () => {
        let az = window.visualViewport;
        ((a3.style.top = az.offsetTop + "px"), (a3.style.height = az.height + "px"));
        let aA = document.activeElement;
        aA && a4.contains(aA) && aA.scrollIntoView && aA.scrollIntoView({ block: "center" });
      }),
      window.visualViewport && (window.visualViewport.addEventListener("resize", a5.vv), a5.vv()),
      a4.addEventListener("focusin", (az) => {
        let aA = az.target;
        setTimeout(() => {
          C === a5 &&
            document.activeElement === aA &&
            aA.scrollIntoView &&
            aA.scrollIntoView({ block: "center" });
        }, 300);
      }),
      !U)
    ) {
      (a6.remove(),
        a7.remove(),
        (a9.textContent =
          "Bàn đa tab tối đa " +
          Z +
          ' ô. Bấm "Sửa" ở một dòng để đổi tài khoản của ô đó, hoặc quên bớt một ô.'),
        ac.remove(),
        (ad.textContent = "Đóng"));
      return;
    }
    if (a2) {
      let az = i("button", "ab-btn ab-bm-quen", ab, "Quên ô này");
      ((az.type = "button"),
        az.addEventListener("click", () => {
          (E(), A.quen(U));
        }));
    }
    if (!a2 && A.moTrong && !A.dt()) {
      let aA = i("button", "ab-btn ab-bm-trong", ab, a0 ? "Đăng nhập trong ô " + U : "Mở ô trống");
      ((aA.type = "button"),
        aA.addEventListener("click", () => {
          (E(), A.moTrong(a0 ? U : 0));
        }));
    }
    let af = G(a6, "Tên gợi nhớ (không bắt buộc)", "text", "goi");
    ((af.maxLength = 32), (af.autocomplete = "off"), (af.value = (a0 && a0.luu.goi) || ""));
    let ag = G(a7, "Tài khoản", "text", "username");
    ((ag.maxLength = 64),
      (ag.autocomplete = "username"),
      (ag.spellcheck = !1),
      ag.setAttribute("autocapitalize", "none"),
      ag.setAttribute("autocorrect", "off"),
      (ag.value = a2));
    let ah = G(a7, "Mật khẩu", "password", "password");
    ((ah.maxLength = 128), (ah.autocomplete = "current-password"));
    let ai = () => !!a1 && a1.account.toLowerCase() === ag.value.trim().toLowerCase(),
      aj = () => {
        ah.placeholder = ai() ? "Để trống: dùng đăng nhập đã lưu của ô" : "";
      };
    (ag.addEventListener("input", aj), aj());
    let ak = X(
      a7,
      "Ghi nhớ trên máy này: lưu cả tài khoản lẫn mật khẩu (mã hoá), tự đăng nhập mãi",
      !(a0 && a0.luu.taiKhoan && a0.luu.nhoMk === !1 && a1),
      () => {},
    );
    (ak.nut.classList.add("ab-bm-nho"),
      i(
        "p",
        "ab-bm-goi-y",
        a7,
        "Mở bàn là vào game, không hỏi lại. Mật khẩu nằm trên máy này (mã hoá), chỉ bật ở máy của riêng bạn.",
      ));
    let al = i("p", "ab-bm-da-dn", a8),
      am = H(a8, "Máy chủ"),
      ao = H(a8, "Kênh"),
      ap = H(a8, "Nhân vật"),
      aq = X(
        a8,
        "Kênh đầy / tạm đóng thì vào kênh khác",
        !!(a0 && a0.luu.kenhKhac === !0),
        () => {},
      ),
      ar = i("div", "ab-bm-viec", a8);
    i("span", "ab-bm-nhan", ar, "Việc tự làm (làm lần lượt sau khi vào game)");
    let as = new Map();
    for (let aB of s)
      as.set(
        aB.ma,
        X(ar, aB.ten, ((a0 && a0.luu.viec) || []).includes(aB.ma), () => {}),
      );
    let at = () => !!a2 && !!a5.dn && a2.toLowerCase() !== a5.dn.acc.toLowerCase(),
      au = () => {
        if (!a0 || at()) return 0;
        if (a0.luu.sv) return a0.luu.sv;
        let aC = a0.st.mayChu || a0.luu.mayChu || 0,
          aD =
            a5.dn &&
            (a5.dn.servers.find((aE) => aE.id === aC) || a5.dn.servers.find((aE) => aE.no === aC));
        return aD ? aD.id : aC;
      };
    function av() {
      let aC = a5.dn.servers.find((aI) => String(aI.id) === am.value) || null,
        aD = !!(a0 && aC && au() === aC.id);
      ((ao.textContent = ""), J(ao, v, "Tự chọn kênh ít người"), J(ao, 0, "Theo lần chơi trước"));
      let aE =
        aD && (a0.luu.dsKenh || []).length
          ? a0.luu.dsKenh
          : Array.from(
              { length: Math.min(20, Math.max(0, Number(aC && aC.channels) | 0)) },
              (aI, aJ) => ({ id: aJ + 1, ten: "Kênh " + (aJ + 1) }),
            );
      for (let aI of aE) J(ao, aI.id, aI.ten || "Kênh " + aI.id);
      let aF = a0 ? a0.luu.kenh | 0 : v;
      ((ao.value = aD && (aF <= 0 || aE.some((aJ) => aJ.id === aF)) ? String(aF) : String(v)),
        (ap.textContent = ""));
      let aG = aC && Array.isArray(aC.roles) ? aC.roles : [];
      J(
        ap,
        "",
        aG.length ? "Theo lần chơi trước (hoặc nhân vật đầu)" : "Chưa có nhân vật: vào xem để tạo",
      );
      for (let aJ of aG) J(ap, aJ.name, aJ.name + (aJ.level ? " (cấp " + aJ.level + ")" : ""));
      let aH =
        (aD &&
          (a0.luu.nvTen || ((a0.luu.dsNv || []).find((aK) => aK.id === a0.luu.nv) || {}).ten)) ||
        "";
      ap.value = aG.some((aK) => aK.name === aH) ? aH : "";
    }
    am.addEventListener("change", av);
    async function aw() {
      let aC = ag.value.trim(),
        aD = ah.value,
        aE = !aD && ai();
      if (!aC) {
        ((a9.textContent = "Nhập tài khoản."), ag.focus());
        return;
      }
      if (!aD && !aE) {
        ((a9.textContent = "Nhập mật khẩu."), ah.focus());
        return;
      }
      ((a5.dang = !0), (ac.disabled = !0), (ac.textContent = "Đang đăng nhập…"));
      try {
        let aF = j(await A.apiGoc(), U),
          aG = aE ? await aF.loginSaved(a1.account, a1.token) : await aF.login(aC, aD, !0);
        if (((ah.value = ""), (a5.pw = aG && aG.ok && !aE ? aD : ""), C !== a5)) {
          ((a5.pw = ""), aG && aG.ok && !aE && aF.logout(aG.session));
          return;
        }
        if (!aG || !aG.ok) {
          ((a9.textContent = (aG && aG.error) || "Đăng nhập không được, thử lại."),
            (aE ? ag : ah).focus());
          return;
        }
        let aH = aG.remember || {};
        a5.dn = {
          pa: aF,
          moi: !aE,
          acc: (aG.account && aG.account.name) || aC,
          session: aG.session,
          keep: aG.keep === !0,
          token: aE
            ? a1.token
            : typeof aH.token == "string" && /^[0-9a-f]{64}$/.test(aH.token)
              ? aH.token
              : "",
          expires: aE ? a1.expires : Number(aH.expires) || 0,
          servers: [],
        };
        let aI = await aF.servers(aG.session);
        if (C !== a5) return;
        ((a5.dn.servers = aI && aI.ok && Array.isArray(aI.servers) ? aI.servers : []),
          (al.textContent = "Đã đăng nhập: " + a5.dn.acc),
          (am.textContent = ""),
          a5.dn.servers.length ||
            (J(am, 0, "Máy chủ chơi lần trước"),
            (a9.textContent =
              (aI && aI.error) ||
              "Chưa lấy được danh sách máy chủ: ô sẽ vào máy chủ chơi lần trước.")));
        for (let aL of a5.dn.servers) {
          let aM = aL.state && aL.state !== "open";
          J(
            am,
            aL.id,
            ((aL.label || "S" + aL.no) + "\x20" + (aL.name || "")).trim() +
              (aM ? "\x20(" + (D[aL.state] || "đóng") + ")" : ""),
            aM,
          );
        }
        let aJ = a5.dn.servers.filter((aN) => !aN.state || aN.state === "open"),
          aK =
            aJ.find((aN) => aN.id === au()) ||
            aJ.find((aN) => aN.id === (Number(aI && aI.last) | 0)) ||
            aJ[0];
        (aK && (am.value = String(aK.id)),
          av(),
          a7.classList.add("ab-hidden"),
          a8.classList.remove("ab-hidden"),
          A.dt() || am.focus());
      } catch {
        a9.textContent = "Không kết nối được máy đăng nhập, thử lại.";
      } finally {
        ((a5.dang = !1),
          (ac.disabled = !1),
          (ac.textContent = a5.dn ? "Lưu và vào game" : "Đăng nhập"));
      }
    }
    function ax() {
      let aC = a5.dn,
        aD = Number(am.value) | 0,
        aE = at(),
        aF = au();
      aE ? A.xoaKhoaO(U) : aC.moi && a1 && a1.token !== aC.token && aC.pa.forget(a1.token);
      let aG = Mn(A.ls, U, aC),
        aH = !aE && !!aD && aD === aF;
      aD && !aH && (aG.removeItem("vlcm_last_play"), aG.removeItem("vlcm_last_game_server"));
      let aI = ap.value,
        aJ = aI && aH ? ((a0.luu.dsNv || []).find((aL) => aL.ten === aI) || {}).id | 0 : 0,
        aK = {
          goi: af.value.trim().slice(0, 32),
          taiKhoan: aC.acc,
          mayChu: aD || aF,
          sv: aD,
          kenh: Number(ao.value) | 0,
          kenhKhac: aq.checked,
          nvTen: aI,
          nv: aJ,
          viec: s.map((aL) => aL.ma).filter((aL) => as.get(aL).checked),
        };
      if (
        ((aK.dnLoi = ""),
        (!ak.checked || aE) && (A.khoMk.xoa(U), (aK.nhoMk = !1)),
        ak.checked && a5.pw)
      ) {
        let aL = a5.pw;
        ((a5.pw = ""),
          (aK.nhoMk = A.khoMk.coDuoc),
          A.khoMk.ghi(U, aC.acc, aL).then((aM) => {
            let aN = A.cells.get(U);
            !aM && aN && ((aN.luu.nhoMk = !1), A.xong());
          }));
      }
      if (((a5.daLuu = !0), E(), !a0)) A.moO({ khe: U, ten: aI, bat: !0, ...aK }, !0);
      else {
        let aM = aE || !aH || !a0.frame || a0.st.man !== "trong-game" || Me(a0.luu, aK, a0.st);
        (Object.assign(a0.luu, aK, { bat: !0 }),
          aH || ((a0.luu.dsKenh = []), (a0.luu.dsNv = [])),
          (aI || !aH) && (a0.luu.ten = aI),
          aM && (a0.frame && (a0.frame.remove(), (a0.frame = null)), (a0.st = {}), A.xepHang(a0)));
      }
      A.xong();
    }
    (a4.addEventListener("submit", (aC) => {
      (aC.preventDefault(), !(a5.dang || C !== a5) && ((a9.textContent = ""), a5.dn ? ax() : aw()));
    }),
      A.dt() || (a2 ? ah : ag).focus());
  }
  return { mo: K, dong: E };
}
var fa = "vlcm-ban-da-tab",
  Ae = "khoa",
  en = (A) => "mk@o" + A;
function ga() {
  if (typeof indexedDB > "u") return null;
  let A = null,
    C = () => (
      (A =
        A ||
        new Promise((E, G) => {
          let H = indexedDB.open(fa, 1);
          ((H.onupgradeneeded = () => H.result.createObjectStore("kho")),
            (H.onsuccess = () => E(H.result)),
            (H.onerror = () => G(H.error)));
        })),
      A
    ),
    D = (E, G) =>
      C().then(
        (H) =>
          new Promise((J, K) => {
            let M = H.transaction("kho", E),
              N = G(M.objectStore("kho"));
            ((M.oncomplete = () => J(N.result)),
              (M.onerror = () => K(M.error)),
              (M.onabort = () => K(M.error)));
          }),
      );
  return {
    get: (E) => D("readonly", (G) => G.get(E)),
    put: (E, G) => D("readwrite", (H) => H.put(G, E)),
    del: (E) => D("readwrite", (G) => G.delete(E)),
  };
}
async function ba(A, C, D) {
  let E = globalThis.crypto.getRandomValues(new Uint8Array(12)),
    G = new Uint8Array(await A.encrypt({ name: "AES-GCM", iv: E }, C, new TextEncoder().encode(D)));
  return { iv: E, ct: G };
}
async function ka(A, C, D) {
  return new TextDecoder().decode(await A.decrypt({ name: "AES-GCM", iv: D.iv }, C, D.ct));
}
function _e(A = ga()) {
  let C = globalThis.crypto && globalThis.crypto.subtle,
    D = !!(A && C),
    E = null,
    G = () => (
      E ||
        ((E = (async () => {
          let H = await A.get(Ae);
          return (
            H ||
              ((H = await C.generateKey({ name: "AES-GCM", length: 256 }, !1, [
                "encrypt",
                "decrypt",
              ])),
              await A.put(Ae, H)),
            H
          );
        })()),
        E.catch(() => {
          E = null;
        })),
      E
    );
  return {
    coDuoc: D,
    async ghi(H, J, K) {
      if (!D || !J || !K) return !1;
      try {
        let { iv: M, ct: N } = await ba(C, await G(), K);
        return (await A.put(en(H), { acc: String(J), iv: M, ct: N, luc: Date.now() }), !0);
      } catch {
        return !1;
      }
    },
    async doc(H) {
      if (!D) return null;
      try {
        let J = await A.get(en(H));
        return !J || !J.ct ? null : { acc: J.acc, pw: await ka(C, await G(), J) };
      } catch {
        return null;
      }
    },
    async co(H) {
      if (!D) return !1;
      try {
        return !!(await A.get(en(H)));
      } catch {
        return !1;
      }
    },
    async xoa(H) {
      if (D)
        try {
          await A.del(en(H));
        } catch {}
    },
  };
}
function Dn(A) {
  return A.dnLoi
    ? "dung"
    : A.nhoMk &&
        (!A.ma ||
          (Number(A.ma.expires) > 0 &&
            Number(A.ma.expires) * (Number(A.ma.expires) < 1000000000000 ? 1000 : 1) <= A.now) ||
          A.maHet)
      ? "mk"
      : "khung";
}
var R = document,
  I = window.localStorage,
  yt =
    d(window) === "ok"
      ? new e({ nav: navigator, visible: () => R.visibilityState !== "hidden" })
      : null;
yt &&
  (R.addEventListener("visibilitychange", () => yt.onVisible()),
  window.addEventListener("pageshow", () => yt.onVisible()),
  R.addEventListener("pointerup", () => yt.onTap(), { capture: !0, passive: !0 }));
var L = Xt(I),
  ht = new Map(L.cells.map((A) => [A.khe, JSON.stringify(A)])),
  sn = L.xoa,
  xt = ce(i("div", "ab-nen", R.body)),
  qt = i("aside", "ab-cot", R.body),
  Kn = i("div", "ab-brand", qt),
  Ee = i("img", "ab-logo", Kn);
((Ee.src = k("img/brand/logo-vlcm-origin-400.webp")),
  (Ee.alt = "Võ Lâm Chân Mệnh"),
  i("h1", "ab-title", Kn, "Bàn đa tab"));
var pa = i("span", "ab-count", Kn),
  Tn = i("div", "ab-ds", qt);
Tn.setAttribute("role", "list");
var On = i("button", "ab-them", qt);
((On.type = "button"), i("span", "ab-them-chu", On, "＋ Thêm ô"));
var En = i("div", "ab-cot-chan", qt),
  va = i("button", "ab-btn ab-btn-main ab-sm", En, "Bật tất cả"),
  ya = i("button", "ab-btn ab-sm", En, "Tắt tất cả"),
  Ot = i("button", "ab-ic ab-nut-menu", En, "⚙");
((Ot.title = "Cài đặt chung"),
  Ot.setAttribute("aria-label", "Cài đặt chung"),
  Ot.setAttribute("aria-expanded", "false"));
var F = i("div", "ab-menu ab-hidden", qt);
F.setAttribute("role", "menu");
var rn = i("button", "ab-mi ab-btn-chuong", F),
  un = i("button", "ab-mi ab-btn-nen", F),
  cn = i("button", "ab-mi ab-hidden", F, "Cài thành ứng dụng"),
  Be = i(
    "p",
    "ab-hint",
    F,
    "Gợi ý: cài trang này thành ứng dụng (menu trình duyệt → Ứng dụng → Cài đặt trang này) để chạy cửa sổ riêng, trình duyệt không cho trang ngủ khi bạn làm việc khác. Alt+1…9: đổi ô lớn.",
  );
i("p", "ab-mi ab-mi-phim", F, "Phím tắt: Alt+1…9 đổi ô đang xem");
var Bn = i("main", "ab-main", R.body),
  vt = i("div", "ab-thanh", Bn),
  Lt = i("section", "ab-stage", Bn),
  At = i("div", "ab-trong ab-hidden", Lt),
  tt = i("div", "ab-toast ab-hidden", Lt);
tt.setAttribute("role", "alert");
var Ve = i("aside", "ab-alarms", Bn),
  xa = i("h2", "ab-alarms-title", Ve, "Báo động");
i("span", "ab-alarms-goi-y", xa, "bấm để về ô đó");
var an = i("ol", "ab-alarm-list", Ve),
  b = new Map(),
  ln = window.matchMedia ? window.matchMedia("(max-width: 1000px), (pointer: coarse)") : null,
  x = !1,
  P = 0,
  wt = !1,
  Vn = i("div", "ab-noi ab-hidden", R.body),
  Hn = i("button", "ab-btn ab-btn-main ab-noi-ql", Vn, "Quản lý"),
  He = i("button", "ab-btn ab-noi-ke", Vn, "Ô kế ›");
((Hn.title = "Về bảng quản lý tài khoản"), (He.title = "Xem ô đang bật kế tiếp"));
function $t(A) {
  return (x ? A.khe === P : A.khe === L.xem) ? "xem" : "nen";
}
function Sn(A) {
  return St({
    ...A.luu,
    khe: A.khe,
    taiKhoan: A.st.taiKhoan || A.luu.taiKhoan,
    mayChu: A.st.mayChu || A.luu.mayChu,
    ten: A.st.ten || A.luu.ten,
  });
}
function Ie() {
  return [...b.values()].map(Sn);
}
function q() {
  let A = Ie(),
    C = Ln(I, { cells: A, xem: L.xem, chuong: L.chuong, xoa: sn }, ht);
  ((ht = C.goc), (sn = C.xoa), (L.cells = C.cells));
  for (let D of A) be(I, D);
  for (let E of b.values()) Kt(E, "chon");
  $e(C.cells);
}
function $e(A) {
  let C = !1,
    D = new Set(A.map((E) => E.khe));
  for (let E of A) {
    let G = b.get(E.khe);
    if (G)
      JSON.stringify({ ...E, bat: 0 }) !== JSON.stringify({ ...Sn(G), bat: 0 })
        ? ((G.luu = { ...E, bat: G.luu.bat }),
          ht.set(E.khe, JSON.stringify(St({ ...G.luu, khe: G.khe }))),
          (C = !0))
        : ht.set(E.khe, JSON.stringify(Sn(G)));
    else {
      if (b.size < Tt) {
        let H = mn({ ...E, bat: !1 }, !1);
        (ht.set(E.khe, JSON.stringify(St(H.luu))), (C = !0));
      }
    }
  }
  for (let J of [...b.keys()]) D.has(J) || (Je(J), ht.delete(J), (C = !0));
  C && T();
}
window.addEventListener("storage", (A) => {
  if (A.storageArea === I && (A.key === kt || A.key === null)) {
    let C;
    if (I.getItem(kt) === null) C = [];
    else {
      let D = Ln(I, { cells: Ie(), xoa: sn }, ht, !0);
      ((ht = D.goc), (sn = D.xoa), (C = D.cells));
    }
    ((L.chuong = Xt(I).chuong), $e(C));
  }
});
function Kt(A, C) {
  if (A.frame)
    try {
      A.frame.contentWindow.postMessage(
        { vlcm: "o", lenh: C, chon: y(A.luu) },
        A.nguon || location.origin,
      );
    } catch {}
}
function mn(A, C) {
  let D = A.khe;
  C && I.setItem(n("vlcm_remember", D), "1");
  let E = i("div", "ab-row", null);
  (E.setAttribute("role", "listitem"), (E.tabIndex = 0));
  let G = [...Tn.children].find((J) => Number(J.dataset.khe) > D);
  (Tn.insertBefore(E, G || null), (E.dataset.khe = String(D)));
  let H = {
    khe: D,
    frame: null,
    card: E,
    luu: {
      ...A,
      bat: A.bat !== !1,
      tuVaoLai: A.tuVaoLai !== !1,
      toiDaLan: It.includes(A.toiDaLan) ? A.toiDaLan : yn,
    },
    st: {},
    vaoLai: { matTu: 0, lan: 0 },
    baoDen: 0,
    cho: !1,
  };
  return (
    E.addEventListener("click", (J) => {
      J.target.closest("button") || rt(D);
    }),
    E.addEventListener("keydown", (J) => {
      (J.key === "Enter" || J.key === "\x20") && J.target === E && (J.preventDefault(), rt(D));
    }),
    b.set(D, H),
    H.luu.bat && dn(H),
    H
  );
}
function In(A) {
  if (A.frame || A.dangMk) return;
  let C = A.khe,
    D = Dn({ ma: Mt(C), nhoMk: A.luu.nhoMk, dnLoi: A.luu.dnLoi, now: Date.now() });
  if (D === "dung") return;
  if (D === "mk" && !A.quaMk) {
    Ge(A).then((G) => {
      (G !== "sai" && A.luu.bat && !A.frame && ((A.quaMk = !0), In(A), (A.quaMk = !1)), T());
    });
    return;
  }
  let E = i("iframe", "ab-frame", Lt);
  ((E.title = "Ô\x20" + C),
    (E.allow = "autoplay; fullscreen 'none'"),
    (E.src = tn(C, I, !0)),
    E.addEventListener("load", () => {
      try {
        E.contentWindow.addEventListener("keydown", oa, !0);
      } catch {}
      Kt(A, $t(A));
    }),
    (A.frame = E),
    (A.st = {}),
    (A.manLuc = Date.now()),
    (A.vaoLai = { matTu: 0, lan: 0 }));
}
var Pt = _e();
async function Ge(A) {
  let C = Date.now();
  if (A.dangMk || C - (A.mkLuc || 0) < 120000) return "tam";
  ((A.dangMk = !0), (A.mkLuc = C), zn(A));
  try {
    let D = await Pt.doc(A.khe);
    if (!D) return ((A.luu.nhoMk = !1), q(), "khong");
    let E = j(await $n(), A.khe),
      G = await E.login(D.acc, D.pw, !0);
    if (G && G.ok) {
      let H = G.remember || {},
        J = Mt(A.khe),
        K = typeof H.token == "string" && /^[0-9a-f]{64}$/.test(H.token) ? H.token : "";
      return (
        Mn(I, A.khe, {
          acc: (G.account && G.account.name) || D.acc,
          session: G.session,
          keep: G.keep === !0,
          token: K,
          expires: Number(H.expires) || 0,
        }),
        J && K && J.token !== K && E.forget(J.token),
        "ok"
      );
    }
    return g(G)
      ? "tam"
      : ((A.luu.dnLoi = (G && G.error) || "Đăng nhập bằng mật khẩu đã lưu không được"), q(), "sai");
  } catch {
    return "tam";
  } finally {
    A.dangMk = !1;
  }
}
function qe(A) {
  !A.frame ||
    Dn({ ma: null, nhoMk: A.luu.nhoMk, dnLoi: A.luu.dnLoi, now: Date.now(), maHet: !0 }) !== "mk" ||
    Ge(A).then((C) => {
      (C === "ok" && A.frame
        ? ((A.frame.src = "/?o=" + A.khe + "&tu=1"), (A.manLuc = Date.now()))
        : C === "sai" && A.frame && (A.frame.remove(), (A.frame = null), (A.st = {})),
        T());
    });
}
function Pe(A) {
  if (((A.luu.dnLoi = ""), (A.mkLuc = 0), (A.luu.bat = !0), q(), A.frame)) {
    Qe(A);
    return;
  }
  (dn(A), T());
}
var st = [],
  An = 0;
function dn(A) {
  ze(A) || (!A.frame && !st.includes(A.khe) && (st.push(A.khe), (A.cho = !0)), Re());
}
function Re() {
  let A = Date.now();
  for (; st.length && A >= An;) {
    let C = b.get(st.shift());
    !C || !C.luu.bat || C.frame || ((C.cho = !1), In(C), (An = A + vn), T());
  }
}
setInterval(Re, 500);
function ze(A) {
  return [...b.values()].filter((C) => C !== A && C.luu.bat).length < Z
    ? !1
    : ((A.luu.bat = !1),
      q(),
      We(
        "Bàn đa tab tối đa " + Z + "\x20ô",
        "Đang bật đủ " + Z + " ô. Tắt bớt một ô rồi bật ô " + A.khe + ".",
        null,
      ),
      !0);
}
function mt(A) {
  let C = b.get(A);
  !C || C.luu.bat || ((C.luu.bat = !0), q(), dn(C), T());
}
function Rt(A) {
  let C = b.get(A);
  if (!C || !C.luu.bat) return;
  ((C.luu.bat = !1), (C.cho = !1));
  let D = st.indexOf(A);
  (D >= 0 && st.splice(D, 1),
    C.frame && (C.frame.remove(), (C.frame = null)),
    (C.st = {}),
    P === A && zt(),
    q(),
    T());
}
function fn(A) {
  let C = b.get(A);
  if (!(!C || (!C.luu.bat && ze(C)))) {
    if (((C.luu.bat = !0), !C.frame)) {
      let D = st.indexOf(A);
      (D >= 0 && st.splice(D, 1), (C.cho = !1), In(C), (An = Date.now() + vn));
    }
    ((C.baoCuoi = null), (C.baoDen = 0), (L.xem = A), x ? (P = A) : (wt = !1), Wt(), q(), T());
  }
}
function zt() {
  ((P = 0), (Ct = ""), Wt(), T());
}
function La() {
  let A = [...b.values()]
    .filter((C) => C.frame)
    .map((C) => C.khe)
    .sort((C, D) => C - D);
  A.length && fn(A[(A.indexOf(P) + 1) % A.length]);
}
(Hn.addEventListener("click", zt), He.addEventListener("click", La));
function Wt() {
  ((x = !!(ln && ln.matches)), (!x || !b.has(P)) && (P = 0));
  let A = R.documentElement;
  (A.classList.toggle("ab-dt", x),
    A.classList.toggle("ab-dt-xem", !!P),
    A.classList.toggle("ab-dk-mo", !x && wt),
    Vn.classList.toggle("ab-hidden", !P),
    dt.classList.toggle("ab-hidden", x ? !!P : !wt));
  for (let C of [rn, un, cn])
    (C.parentNode !== (x ? ft : F) && (x ? ft : F).insertBefore(C, x ? null : Be),
      C.classList.toggle("ab-btn", x),
      C.classList.toggle("ab-mi", !x));
  x && Jt(!1);
}
function rt(A) {
  if (!b.has(A)) return;
  if (x && P) {
    fn(A);
    return;
  }
  ((b.get(A).baoCuoi = null), (L.xem = A));
  let C = b.get(A);
  ((C.baoDen = 0), tt.dataset.khe === String(A) && _n(), q(), T());
}
function We(A, C, D) {
  R.querySelector(".ab-hoi")?.remove();
  let E = i("div", "ab-hoi", R.body),
    G = i("div", "ab-hoi-hop", E);
  (G.setAttribute("role", "dialog"),
    G.setAttribute("aria-modal", "true"),
    G.setAttribute("aria-labelledby", "ab-hoi-tieu-de"),
    (i("h2", "ab-hoi-tieu-de", G, A).id = "ab-hoi-tieu-de"),
    i("p", "ab-hoi-loi", G, C));
  let H = i("div", "ab-hoi-nut", G),
    J = D ? i("button", "ab-btn ab-btn-main", H, "Đồng ý") : null,
    K = i("button", "ab-btn", H, D ? "Huỷ" : "Đóng"),
    M = () => {
      (window.removeEventListener("keydown", N, !0), E.remove());
    };
  function N(O) {
    O.key === "Escape" && (O.preventDefault(), O.stopPropagation(), M());
  }
  (window.addEventListener("keydown", N, !0),
    E.addEventListener("click", (O) => {
      O.target === E && M();
    }),
    K.addEventListener("click", M),
    J?.addEventListener("click", () => {
      (M(), D());
    }),
    K.focus());
}
function gn(A) {
  b.has(A) &&
    We(
      "Quên ô " + A + "?",
      "Ô sẽ đóng; mã ghi nhớ đăng nhập của ô bị thu hồi, mật khẩu đã lưu của ô bị xoá; lần sau phải gõ lại mật khẩu. Tài khoản, nhân vật, đồ trên máy chủ và các ô khác không bị đụng.",
      () => Ca(A),
    );
}
var wa = z(),
  $n = async () => (await wa).api || "/lapi";
function Mt(A) {
  try {
    let C = JSON.parse(I.getItem(n("vlcm_saved_login", A)) || "null");
    return C && typeof C.token == "string" && typeof C.account == "string" ? C : null;
  } catch {
    return null;
  }
}
function Ca(A) {
  b.get(A) && (Ue(A), Je(A), q(), T());
}
function Je(A) {
  let C = b.get(A);
  C &&
    (C.frame && C.frame.remove(),
    C.card.remove(),
    b.delete(A),
    L.xem === A && (L.xem = b.size ? [...b.keys()][0] : 0),
    P === A && zt());
}
async function Ue(A) {
  Pt.xoa(A);
  let C = Mt(A),
    D = null;
  try {
    D = JSON.parse(I.getItem(n("vlcm_portal_session", A)) || "null");
  } catch {}
  for (let G of me) I.removeItem(n(G, A));
  for (let H of [I, window.sessionStorage])
    for (let J = H.length - 1; J >= 0; J--) {
      let K = H.key(J);
      K && K.endsWith("@o" + A) && H.removeItem(K);
    }
  R.cookie = o("vlcm_wl_acct", A) + "=; path=/; max-age=0; SameSite=Lax";
  let E = j(await $n(), A);
  (C && E.forget(C.token), D && typeof D.session == "string" && E.logout(D.session));
}
function Gn() {
  let A = Zt([...b.values()]);
  A &&
    (mn({ khe: A, taiKhoan: "", mayChu: 0, ten: "", bat: !0, kenh: v }, !0), (L.xem = A), q(), T());
}
function Ke(A, C, D, E) {
  let G = i("span", "ab-bar " + A, E),
    H = i("span", "ab-bar-fill", G);
  return (
    (H.style.width = D > 0 ? Math.max(0, Math.min(100, (C / D) * 100)) + "%" : "0%"),
    (G.title = D > 0 ? C + " / " + D : ""),
    G
  );
}
function qn(A) {
  let C = A.st || {};
  return we(
    {
      bat: A.luu.bat,
      cho: A.cho || !!A.dangMk,
      dangVaoLai: !!A.vaoLai.dangVao,
      quaHan: !!A.frame && Ce(C.man, A.manLuc, Date.now()),
      dnLoi: A.luu.dnLoi,
      hetLan: A.vaoLai.het ? A.luu.toiDaLan : 0,
      lan: A.vaoLai.lan,
      toiDa: A.luu.toiDaLan,
    },
    A.frame ? C : {},
  );
}
function Pn(A) {
  let C = A.st;
  return (
    A.luu.goi ||
    C.ten ||
    A.luu.ten ||
    C.taiKhoan ||
    A.luu.taiKhoan ||
    { "web-login": "Đăng nhập", "chon-kenh": "Chọn kênh", "chon-nv": "Chọn nhân vật" }[C.man] ||
    "Ô\x20" + A.khe
  );
}
function je(A) {
  let C = A.st,
    D = C.mayChu || A.luu.mayChu,
    E =
      A.frame && C.man === "trong-game" && C.kenh > 0
        ? ((A.luu.dsKenh || []).find((G) => G && G.id === C.kenh) || {}).ten || "Kênh " + C.kenh
        : "";
  return [C.cap && A.frame ? "Cấp " + C.cap : "", D ? "S" + (D > 999 ? D - 999 : D) : "", E]
    .filter(Boolean)
    .join(" · ");
}
function Fe(A) {
  let C = A.st;
  return (
    nn(C) || (C.treoMay ? "Treo máy" : C.troChien ? "Trợ Chiến đang chạy" : "Chưa làm việc gì")
  );
}
function Y(A, C, D, E) {
  let G = i("button", C, A, D);
  return (
    (G.type = "button"),
    G.addEventListener("click", (H) => {
      (H.stopPropagation(), E());
    }),
    G
  );
}
function Qe(A) {
  ((A.st = { ...A.st, ketNoi: "chua", lyDo: "" }),
    (A.vaoLai = { matTu: 0, lan: 0, dangVao: A.luu.tuVaoLai !== !1 }),
    (A.frame.src = tn(A.khe, I, !0)),
    T());
}
function Ye(A, C, D) {
  D.ma === "loi" &&
  (A.luu.dnLoi || A.vaoLai.het || !A.frame || pt(A.st.ketNoi, A.st.lyDo) !== "bi-da")
    ? (Y(C, "ab-relogin", "Thử lại", () => Pe(A)),
      Y(C, "ab-relogin ab-relogin-phu", "Sửa tài khoản", () => Bt.mo(A.khe)))
    : A.frame
      ? (pt(A.st.ketNoi, A.st.lyDo) === "bi-da" ||
          (A.luu.tuVaoLai === !1 && D.ma === "mat-ket-noi")) &&
        Y(C, "ab-relogin", "Vào lại", () => Qe(A))
      : Y(C, "ab-relogin", A.luu.bat ? "Đang chờ" : "Bật", () => mt(A.khe));
}
function Ma(A, C, D) {
  let E = A.luu.dnLoi || !A.frame ? 1 : fe(A.st.man),
    G = i("div", "ab-buoc", D);
  G.title = ["Đang đăng nhập", "Đang chọn kênh", "Đang vào game", "Trong game"][E - 1];
  for (let H = 1; H <= 4; H++)
    i(
      "i",
      H < E
        ? "xong"
        : H > E
          ? ""
          : C.ma === "loi"
            ? "loi"
            : C.ma === "trong-game"
              ? "xong"
              : "dang",
      G,
    );
}
function Xe(A) {
  let C = A.st,
    D = A.card,
    E = qn(A);
  ((D.textContent = ""),
    (D.dataset.tt = E.ma),
    D.classList.toggle("ab-sel", A.khe === L.xem),
    D.classList.toggle("ab-alarm", A.baoDen > Date.now() && A.khe !== L.xem),
    D.classList.toggle("ab-row-bao", !!A.baoCuoi),
    D.classList.toggle("ab-row-warn", E.ma === "mat-ket-noi" || E.ma === "loi"),
    D.setAttribute("aria-current", A.khe === L.xem ? "true" : "false"));
  let G = i("div", "ab-r1", D);
  if (
    ((i("span", "ab-dot ab-dot-" + E.ma, G).title = E.chu),
    i("b", "ab-name", G, Pn(A)),
    A.frame && C.man === "trong-game")
  ) {
    let M = i("span", "ab-tc-cham" + (C.troChien ? " on" : ""), G, "TC");
    M.title = C.troChien ? "Trợ Chiến: chạy" : "Trợ Chiến: dừng";
  }
  i("span", "ab-key", G, A.khe <= 9 ? "Alt+" + A.khe : "Ô\x20" + A.khe);
  let H = Y(G, "ab-row-menu", "⋮", () => Et(A.khe, H));
  ((H.title = "Menu ô " + A.khe), H.setAttribute("aria-label", "Menu ô " + A.khe));
  let J = je(A);
  if (
    (i("div", "ab-r2", D, J || (A.luu.taiKhoan ? "Chưa vào game" : "Chưa có tài khoản")),
    A.frame && C.man === "trong-game" && E.ma === "trong-game")
  ) {
    let N = i("div", "ab-r3", D);
    (Ke("ab-hp", Math.trunc(C.mau) || 0, Math.trunc(C.mauMax) || 0, N),
      Ke("ab-mp", C.noiLuc | 0, C.noiLucMax | 0, N));
  } else E.ma !== "tat" && Ma(A, E, D);
  let K = i("div", "ab-r4", D);
  (A.baoCuoi && E.ma === "trong-game"
    ? (K.classList.add("ab-r4-bao"),
      i("span", "ab-r4-chu", K, "!\x20" + A.baoCuoi.chu),
      (K.title = "Báo động " + A.baoCuoi.gio + ":\x20" + A.baoCuoi.chu))
    : E.ma !== "trong-game"
      ? (K.classList.add("ab-r4-tt", "ab-r4-" + E.ma),
        (i("span", "ab-r4-chu", K, E.chu).title = E.chu))
      : (K.textContent = Fe(A)),
    E.ma !== "trong-game" && Ye(A, i("div", "ab-rb", D), E));
}
function Rn() {
  let A = b.get(L.xem);
  if (((vt.textContent = ""), (At.textContent = ""), !A)) {
    (i("div", "ab-cur", vt).appendChild(i("b", "ab-cur-ten", null, "Chưa có ô nào")),
      At.classList.remove("ab-hidden"),
      i("p", "", At, "Chưa có ô nào. Bấm «＋ Thêm ô» để thêm tài khoản."));
    return;
  }
  let C = A.st,
    D = qn(A),
    E = i("div", "ab-cur", vt);
  (i("b", "ab-cur-ten", E, Pn(A)),
    i(
      "span",
      "ab-cur-meta",
      E,
      [je(A), A.frame && C.man === "trong-game" ? C.banDo : ""].filter(Boolean).join(" · ") ||
        "Ô\x20" + A.khe,
    ));
  let G = i("div", "ab-cur-viec", vt);
  (D.ma === "trong-game"
    ? (i("span", "ab-mute", G, "Đang làm: "), i("b", "", G, Fe(A)))
    : (i("span", "ab-dk-tt ab-dk-tt-" + D.ma, G, D.chu), Ye(A, G, D)),
    A.frame &&
      C.man === "trong-game" &&
      i(
        "span",
        "ab-tcchip" + (C.troChien ? " on" : ""),
        vt,
        C.troChien ? "Trợ Chiến: chạy" : "Trợ Chiến: dừng",
      ),
    Y(vt, "ab-btn ab-sm ab-thanh-bat", A.luu.bat ? "Tắt ô" : "Bật ô", () =>
      A.luu.bat ? Rt(A.khe) : mt(A.khe),
    ),
    Y(vt, "ab-btn ab-btn-main ab-sm ab-thanh-cai", "Cài đặt ô ›", () => Ut(!wt)).setAttribute(
      "aria-expanded",
      wt ? "true" : "false",
    ),
    At.classList.toggle("ab-hidden", !!A.frame),
    A.frame ||
      (i(
        "p",
        "",
        At,
        A.luu.bat ? "Ô\x20" + A.khe + " đang chờ tới lượt vào." : "Ô\x20" + A.khe + " đang tắt.",
      ),
      A.luu.bat || Y(At, "ab-btn ab-btn-main", "Bật ô", () => mt(A.khe))));
}
function zn(A) {
  (Xe(A), A.khe === L.xem && Rn());
}
function T() {
  let A = b.size;
  ((pa.textContent = A + "/" + Z + "\x20ô"),
    (rn.textContent = x
      ? L.chuong
        ? "Chuông: bật"
        : "Chuông: tắt"
      : L.chuong
        ? "Chuông báo động: bật"
        : "Chuông báo động: tắt"));
  let C = xt.khongHoTro ? "không hỗ trợ" : xt.tatHieuUng ? "tắt" : "bật";
  if (
    ((un.textContent = (x ? "Hiệu ứng: " : "Hiệu ứng nền 3D: ") + C),
    rn.setAttribute("aria-pressed", L.chuong ? "true" : "false"),
    (un.disabled = xt.khongHoTro),
    Ze(),
    x)
  ) {
    let G = Lt.getBoundingClientRect();
    for (let H of b.values()) {
      H.card.classList.add("ab-hidden");
      let J = H.frame;
      J &&
        ((J.style.transform = ""),
        (J.style.left = -G.left + "px"),
        (J.style.top = -G.top + "px"),
        (J.style.width = R.documentElement.clientWidth + "px"),
        (J.style.height = window.innerHeight + "px"),
        J.classList.remove("ab-frame-small"),
        J.classList.toggle("ab-frame-xem", H.khe === P),
        Kt(H, $t(H)));
    }
    (Hn.classList.toggle(
      "ab-co-bao",
      [...b.values()].some((K) => K.khe !== P && K.baoCuoi),
    ),
      hn());
    return;
  }
  let D = Math.max(320, Lt.clientWidth),
    E = Math.max(180, Lt.clientHeight);
  for (let K of b.values()) {
    (K.card.classList.remove("ab-hidden"), Xe(K));
    let M = K.frame;
    if (!M) continue;
    let N = K.khe === L.xem;
    ((M.style.transform = ""),
      (M.style.left = "0px"),
      (M.style.top = "0px"),
      (M.style.width = D + "px"),
      (M.style.height = E + "px"),
      M.classList.toggle("ab-frame-small", !N),
      M.classList.toggle("ab-frame-xem", N),
      Kt(K, N ? "xem" : "nen"));
  }
  (Rn(), hn());
}
function Ze() {
  xt.dat(x || [...b.values()].filter((C) => C.st.man === "trong-game").length >= ue);
  let A = x && [...b.values()].some((C) => C.st.man === "trong-game");
  yt && yt.inGame !== A && yt.setInGame(A);
}
function Jt(A) {
  (F.classList.toggle("ab-hidden", !A),
    Ot.setAttribute("aria-expanded", A ? "true" : "false"),
    A && Et(0));
}
var lt = i("div", "ab-menu ab-menu-o ab-hidden", R.body);
lt.setAttribute("role", "menu");
function Et(A, C) {
  if (((lt.textContent = ""), lt.classList.toggle("ab-hidden", !A), !A || !b.has(A))) return;
  F.classList.add("ab-hidden");
  let D = b.get(A),
    E = (H, J, K = "") =>
      Y(lt, "ab-mi " + K, H, () => {
        (Et(0), J());
      });
  (E(D.luu.bat ? "Tắt ô" : "Bật ô", () => (D.luu.bat ? Rt(A) : mt(A))),
    E("Cài đặt ô", () => {
      (rt(A), Ut(!0));
    }),
    E(D.luu.taiKhoan || D.st.taiKhoan || Mt(A) ? "Sửa tài khoản" : "Nhập tài khoản", () =>
      Bt.mo(A),
    ),
    E("Quên ô này", () => gn(A), "ab-mi-do"));
  let G = C.getBoundingClientRect();
  ((lt.style.left = Math.round(G.right + 6) + "px"),
    (lt.style.top = Math.round(Math.min(G.top, window.innerHeight - lt.offsetHeight - 8)) + "px"));
}
(R.addEventListener(
  "click",
  (A) => {
    let C = A.target;
    (!F.contains(C) && C !== Ot && Jt(!1), !lt.contains(C) && !C.closest(".ab-row-menu") && Et(0));
  },
  !0,
),
  window.addEventListener("keydown", (A) => {
    A.key === "Escape" && (Jt(!1), Et(0));
  }));
var Oe = 0;
function _n() {
  (tt.classList.add("ab-hidden"), delete tt.dataset.khe);
}
function Da(A, C, D) {
  ((tt.textContent = ""), (tt.dataset.khe = String(A.khe)));
  let E = i("div", "ab-toast-chu", tt);
  (i("b", "", E, Pn(A)),
    E.append(" (ô " + A.khe + ") · "),
    i("em", "", E, C),
    i("br", "", E),
    E.append(D),
    Y(tt, "ab-btn ab-btn-main ab-sm", "Xem ô " + A.khe, () => rt(A.khe)),
    Y(tt, "ab-toast-x", "✕", _n).setAttribute("aria-label", "Đóng"),
    tt.classList.remove("ab-hidden"),
    clearTimeout(Oe),
    (Oe = setTimeout(_n, 10000)));
}
var dt = i("section", "ab-dk ab-hidden", R.body);
(dt.setAttribute("role", "dialog"), dt.setAttribute("aria-label", "Cài đặt ô"));
var Wn = i("div", "ab-dk-hop", dt),
  ft = i("div", "ab-dk-dau", Wn),
  Na = i("h2", "ab-dk-tieu-de", ft, "Cài đặt ô"),
  Ta = i("span", "ab-dk-dem", ft),
  Sa = i("button", "ab-btn ab-btn-main ab-dk-nut-them", ft, "Thêm tài khoản"),
  Aa = i("button", "ab-btn ab-btn-main", ft, "Bật tất cả"),
  _a = i("button", "ab-btn", ft, "Tắt tất cả"),
  ta = i("button", "ab-btn ab-dk-nut-dong", ft, "Đóng");
((ta.title = "Đóng Cài đặt ô"),
  i(
    "p",
    "ab-dk-goi-y",
    Wn,
    'Bật ô: tự đăng nhập bằng mã ghi nhớ của ô (không lưu mật khẩu; ô chưa có tài khoản thì bấm "Thêm tài khoản" hoặc "Nhập tài khoản"), vào máy chủ đã chọn, kênh và nhân vật đã chọn, rồi làm các việc đã tick theo thứ tự. Nhiều ô bật một lúc thì vào lần lượt. Đổi kênh / nhân vật có hiệu lực ở lần bật sau.',
  ));
var Nn = i("div", "ab-dk-ds", Wn),
  Gt = new Map(),
  Ct = "";
function Ut(A) {
  if (x) {
    A && zt();
    return;
  }
  ((wt = A), (Ct = ""), Wt(), hn(), Rn());
}
(ta.addEventListener("click", () => Ut(!1)),
  dt.addEventListener("click", (A) => {
    A.target === dt && Ut(!1);
  }));
var na = () => [...b.keys()].sort((A, C) => A - C).forEach(mt),
  ea = () => [...b.keys()].forEach(Rt);
(Sa.addEventListener("click", () => Bt.mo(0)),
  Aa.addEventListener("click", na),
  _a.addEventListener("click", ea),
  va.addEventListener("click", na),
  ya.addEventListener("click", ea));
var Ka = {
  cells: b,
  luu: q,
  batO: mt,
  tatO: Rt,
  vaoXem: fn,
  quen: gn,
  ttO: qn,
  maCuaO: Mt,
  khoMk: Pt,
  moBieuMau: (A) => Bt.mo(A),
  lamMoi: () => {
    ((Ct = ""), hn());
  },
  dt: () => x,
};
function Jn(A) {
  let C = Gt.get(A.khe);
  !C || dt.classList.contains("ab-hidden") || Cn(C, A, !!Mt(A.khe));
}
function hn() {
  if (dt.classList.contains("ab-hidden")) return;
  let A = [...b.values()].filter((D) => D.luu.bat).length;
  ((Ta.textContent = A + "/" + b.size + " ô đang bật (tối đa " + Z + " ô)"),
    (Na.textContent = x ? "Quản lý tài khoản" : "Cài đặt ô " + L.xem));
  let C = [...b.keys()].sort((D, E) => D - E).join() + (x ? ":dt" : ":pc");
  if (C !== Ct) {
    ((Ct = C), (Nn.textContent = ""), Gt.clear());
    for (let D of [...b.keys()].sort((E, G) => E - G)) {
      let E = Te(Ka, b.get(D), Nn);
      ((E.viec.open = !x), Gt.set(D, E));
    }
    b.size ||
      i(
        "p",
        "ab-dk-goi-y",
        Nn,
        'Chưa có tài khoản nào. Bấm "Thêm tài khoản" để nhập tài khoản cho một ô.',
      );
  }
  for (let [G, H] of Gt) H.node.classList.toggle("ab-dk-sel", G === L.xem);
  for (let J of b.values()) Jn(J);
}
var Bt = Se({
    cells: b,
    ls: I,
    dt: () => x,
    maCuaO: Mt,
    apiGoc: $n,
    xoaKhoaO: Ue,
    quen: gn,
    moO: mn,
    xepHang: dn,
    khoMk: Pt,
    xong: () => {
      (q(), (Ct = ""), T());
    },
    moTrong: (A) => {
      if (!A) {
        Gn();
        return;
      }
      (mt(A), rt(A));
    },
  }),
  _t = null;
function Oa() {
  if (L.chuong)
    try {
      _t = _t || new AudioContext();
      let A = _t.currentTime;
      for (let [C, D] of [880, 660].entries()) {
        let E = _t.createOscillator(),
          G = _t.createGain();
        ((E.frequency.value = D),
          G.gain.setValueAtTime(0.0001, A + C * 0.18),
          G.gain.exponentialRampToValueAtTime(0.25, A + C * 0.18 + 0.02),
          G.gain.exponentialRampToValueAtTime(0.0001, A + C * 0.18 + 0.16),
          E.connect(G).connect(_t.destination),
          E.start(A + C * 0.18),
          E.stop(A + C * 0.18 + 0.17));
      }
    } catch {}
}
function Ea(A, C) {
  let D = pe(C);
  if (!D) return;
  let E = i("li", "ab-alarm-item", null);
  ((E.dataset.loai = String(C.loai)), i("span", "ab-alarm-ic", E));
  let G = new Date();
  for (
    i(
      "span",
      "ab-alarm-time",
      E,
      String(G.getHours()).padStart(2, "0") + ":" + String(G.getMinutes()).padStart(2, "0"),
    ),
      i(
        "span",
        "ab-alarm-cell",
        E,
        (A.st.ten || A.luu.ten || "Ô\x20" + A.khe) + (" (ô " + A.khe + ")"),
      ),
      i("span", "ab-alarm-text", E, D),
      E.setAttribute("role", "button"),
      E.tabIndex = 0,
      E.dataset.khe = String(A.khe),
      E.addEventListener("click", () => rt(A.khe)),
      an.insertBefore(E, an.firstChild);
    an.children.length > 50;
  )
    an.lastChild.remove();
  ((A.baoDen = Date.now() + 10000),
    (A.baoCuoi = {
      loai: C.loai,
      gio: String(G.getHours()).padStart(2, "0") + ":" + String(G.getMinutes()).padStart(2, "0"),
      chu: D,
    }),
    !x && A.khe !== L.xem && Da(A, A.baoCuoi.gio, D),
    Oa(),
    T(),
    setTimeout(T, 10050));
}
window.addEventListener("message", (A) => {
  let C = [...b.values()]
      .filter((G) => G.frame)
      .map((G) => ({ win: () => G.frame.contentWindow, cell: G })),
    D = ke(A, location.origin, C);
  if (!D) return;
  D.nguon = A.origin;
  let E = A.data;
  if (E.lenh === "san-sang") Kt(D, $t(D));
  else {
    if (E.lenh === "trang-thai") {
      let G = JSON.stringify([D.st.ten, D.st.taiKhoan, D.st.mayChu]);
      (E.man !== D.st.man && (D.manLuc = Date.now()),
        (D.st = E),
        D.baoCuoi &&
          D.baoCuoi.loai === "mat-ket-noi" &&
          E.man === "trong-game" &&
          pt(E.ketNoi, E.lyDo) === "mo" &&
          ((D.baoCuoi = null), (D.baoDen = 0)),
        E.maHet && qe(D),
        E.che && E.che !== $t(D) && Kt(D, $t(D)));
      let H = G !== JSON.stringify([E.ten, E.taiKhoan, E.mayChu]) && E.man === "trong-game";
      for (let [J, K] of [
        ["dsKenh", "dsKenh"],
        ["dsNv", "dsNv"],
      ])
        Array.isArray(E[J]) &&
          E[J].length &&
          JSON.stringify(E[J]) !== JSON.stringify(D.luu[K]) &&
          ((D.luu[K] = E[J]), (H = !0));
      for (let M of ["taiKhoan", "mayChu", "ten"])
        E[M] && D.luu[M] !== E[M] && ((D.luu[M] = E[M]), (H = !0));
      (H && q(), x || zn(D), Ze(), Jn(D));
    } else {
      if (E.lenh === "doi-tk")
        ((D.luu.taiKhoan = ""), (D.luu.mayChu = 0), (D.luu.ten = ""), (D.st = {}), q(), T());
      else {
        if (E.lenh === "bao-dong") Ea(D, E);
        else {
          if (E.lenh === "doi-tc" && E.v && typeof E.v.moiChieu == "boolean") {
            let N = Gt.get(D.khe);
            N && N.menu && N.menu.datTick
              ? N.menu.datTick("moiChieu", E.v.moiChieu)
              : ((D.luu.tc = y({
                  tc: { ...D.luu.tc, v: { ...D.luu.tc.v, moiChieu: E.v.moiChieu } },
                }).tc),
                q());
          }
        }
      }
    }
  }
});
function aa() {
  let A = Date.now();
  for (let C of b.values()) {
    if (
      (Jn(C),
      !C.frame ||
        !C.st.man ||
        (C.st.man === "web-login" && A - (C.manLuc || A) > 8000 && qe(C), C.luu.tuVaoLai === !1))
    )
      continue;
    let D = C.vaoLai.dangVao,
      E = !!C.vaoLai.het,
      G = xe(C.vaoLai, pt(C.st.ketNoi, C.st.lyDo), C.st.man, A, navigator.onLine, C.luu.toiDaLan);
    (G && ((C.frame.src = tn(C.khe, I, !0)), (C.manLuc = A)),
      (G || D !== C.vaoLai.dangVao || E !== !!C.vaoLai.het) && (x || zn(C)));
  }
}
(setInterval(aa, 2000),
  window.addEventListener("online", () => {
    for (let A of b.values()) Le(A.vaoLai, pt(A.st.ketNoi, A.st.lyDo));
    aa();
  }));
function oa(A) {
  if (A.altKey && !A.ctrlKey && !A.metaKey && /^Digit[1-9]$/.test(A.code)) {
    let C = [...b.keys()].sort((E, G) => E - G),
      D = Number(A.code.slice(5));
    (b.has(D) || C[D - 1]) &&
      (A.preventDefault(), A.stopPropagation(), rt(b.has(D) ? D : C[D - 1]));
  }
}
(window.addEventListener("keydown", oa, !0),
  On.addEventListener("click", () => Bt.mo(0)),
  Ot.addEventListener("click", () => Jt(F.classList.contains("ab-hidden"))),
  un.addEventListener("click", () => {
    (xt.tat(!xt.tatHieuUng), T());
  }),
  rn.addEventListener("click", () => {
    ((L.chuong = !L.chuong), q(), T());
  }));
var on = null;
(window.addEventListener("beforeinstallprompt", (A) => {
  (A.preventDefault(), (on = A), cn.classList.remove("ab-hidden"));
}),
  cn.addEventListener("click", async () => {
    on && (on.prompt(), (on = null), cn.classList.add("ab-hidden"));
  }),
  window.matchMedia &&
    window.matchMedia("(display-mode: standalone)").matches &&
    Be.classList.add("ab-hidden"),
  Wt(),
  ln &&
    ln.addEventListener("change", () => {
      ((Ct = ""), Wt(), T());
    }));
for (let t of L.cells) mn(t, !1);
window.addEventListener("resize", T);
if (window.ResizeObserver) {
  let t = 0;
  new ResizeObserver(() => {
    t ||
      (t = requestAnimationFrame(() => {
        ((t = 0), T());
      }));
  }).observe(Lt);
}
if (I.getItem(kt) === null) {
  for (let t = 0; t < he; t++) Gn();
  rt(1);
}
(T(),
  (window.__banDaTab = {
    cells: b,
    bo: L,
    chon: rt,
    them: Gn,
    quen: gn,
    veLai: T,
    nen: xt,
    batO: mt,
    tatO: Rt,
    moDk: Ut,
    hang: st,
    vaoXem: fn,
    quanLy: zt,
    moBieuMau: Bt.mo,
    moMenu: Jt,
    moMenuO: Et,
    khoMk: Pt,
    thuLai: Pe,
    get dt() {
      return x;
    },
    get xemDt() {
      return P;
    },
    get dkPc() {
      return wt;
    },
  }));
