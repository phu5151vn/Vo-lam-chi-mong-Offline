var W = Object.freeze([
    { ma: "sanlung", ten: "Săn lùng (sự kiện đã tick ở dưới)" },
    { ma: "nhattrinh", ten: "Nhật Trình (Thu Lộc, phó bản, vận tiêu, nhiệm vụ vòng)" },
    { ma: "nhiemvu", ten: "Nhiệm vụ vòng ngày + tuần" },
    { ma: "train", ten: "Train quái bãi hợp cấp" },
  ]),
  z = 4,
  D = Object.freeze([
    {
      nhom: "chien",
      ten: "Chiến đấu",
      ds: [
        {
          ma: "train",
          loai: "tick",
          mac: !1,
          moi: !0,
          ten: "Xong việc tự làm thì Train quái Trợ Chiến ở bãi hợp cấp (thay treo máy cuối cùng)",
        },
        {
          ma: "phamVi",
          loai: "so",
          mac: 20,
          min: 1,
          max: 99,
          ten: "Phạm vi đánh quái quanh chỗ đứng (ô)",
        },
        { ma: "moiChieu", loai: "tick", mac: !0, ten: "Dùng mọi võ công trên thanh phím tắt" },
        {
          ma: "hoTro",
          loai: "tick",
          mac: !0,
          ten: "Tự dùng võ công hỗ trợ (Võ Thần, Chiến Ý, Cách Không, Từ Hàng)",
        },
        { ma: "danX2", loai: "tick", mac: !1, ten: "Tự dùng đan nhân đôi kinh nghiệm, chân khí" },
        { ma: "neBoss", loai: "tick", mac: !0, ten: "Né BOSS khi treo máy" },
      ],
    },
    {
      nhom: "hoi",
      ten: "Hồi phục",
      ds: [
        {
          ma: "mau",
          loai: "tick",
          mac: !0,
          ten: "Uống thuốc máu khi máu dưới",
          so: { ma: "mauPt", mac: 60, min: 1, max: 99, don: "%" },
        },
        {
          ma: "noiLuc",
          loai: "tick",
          mac: !0,
          ten: "Uống thuốc nội lực khi dưới",
          so: { ma: "noiLucPt", mac: 30, min: 1, max: 99, don: "%" },
        },
        {
          ma: "theLuc",
          loai: "tick",
          mac: !1,
          ten: "Uống thuốc thể lực khi dưới",
          so: { ma: "theLucPt", mac: 30, min: 1, max: 99, don: "%" },
        },
        { ma: "hoaHong", loai: "tick", mac: !1, ten: "Chết thì hồi sinh tại chỗ bằng Hoa Hồng" },
        { ma: "lenNgua", loai: "tick", mac: !1, ten: "Hồi sinh xong tự lên ngựa" },
        { ma: "daMai", loai: "tick", mac: !0, ten: "Tự sửa đồ bằng Đá Mài khi đồ hết độ bền" },
        { ma: "beQuan", loai: "tick", mac: !0, ten: "Tự nhận thưởng Bế Quan" },
      ],
    },
    {
      nhom: "nhat",
      ten: "Nhặt đồ",
      ds: [
        {
          ma: "trangBi",
          loai: "chon",
          mac: 1,
          ten: "Nhặt trang bị",
          ds: [
            { v: -1, ten: "Không nhặt" },
            { v: 0, ten: "Mọi phẩm chất" },
            { v: 1, ten: "Đồ trắng trở lên" },
            { v: 2, ten: "Đồ lam trở lên" },
            { v: 3, ten: "Đồ lục trở lên" },
            { v: 4, ten: "Đồ tím trở lên" },
          ],
        },
        { ma: "nhatNv", loai: "tick", mac: !0, ten: "Nhặt vật phẩm nhiệm vụ" },
        { ma: "nhatThuoc", loai: "tick", mac: !0, ten: "Nhặt thuốc" },
        { ma: "nhatNl", loai: "tick", mac: !0, ten: "Nhặt nguyên liệu" },
        { ma: "nhatKhac", loai: "tick", mac: !0, ten: "Nhặt đồ khác" },
        { ma: "nhatDong", loai: "tick", mac: !0, ten: "Nhặt đồng" },
        {
          ma: "donTui",
          loai: "tick",
          mac: !0,
          ten: "Túi còn ít ô thì về tiệm bán đồ phẩm thấp, rồi quay lại (khi Trợ Chiến chạy)",
          so: { ma: "donTuiO", mac: 3, min: 1, max: 20, don: "ô" },
        },
        {
          ma: "donPham",
          loai: "chon",
          mac: 2,
          ten: "Bán tới phẩm",
          ds: [
            { v: 1, ten: "Trắng" },
            { v: 2, ten: "Lục" },
            { v: 3, ten: "Lam" },
          ],
        },
      ],
    },
    {
      nhom: "gio",
      ten: "Hoạt động theo giờ",
      ds: [
        {
          ma: "lich",
          loai: "lich",
          moi: !0,
          ten: "Lịch: giờ nào làm việc gì (ngoài giờ trong lịch thì làm việc tự làm như thường)",
        },
        { ma: "slSocTd", loai: "tick", mac: !0, ten: "Săn: Sóc báu Tương Dương" },
        { ma: "slSocBd", loai: "tick", mac: !0, ten: "Săn: Sóc báu bản đồ" },
        { ma: "slBoss", loai: "tick", mac: !0, ten: "Săn: BOSS" },
        { ma: "slMongCo", loai: "tick", mac: !1, ten: "Săn: Mông Cổ" },
        { ma: "slTuLinh", loai: "tick", mac: !1, ten: "Săn: Tứ linh thú" },
        {
          ma: "slChen",
          loai: "tick",
          mac: !0,
          ten: "Đang Train mà sự kiện săn xuất hiện thì đi săn rồi quay lại",
        },
        {
          ma: "thuLoc",
          loai: "tick",
          mac: !0,
          ten: "Tự nhận quà Thu Lộc mỗi phút (điểm danh, đăng nhập, hộp quà, năng động)",
        },
      ],
    },
    {
      nhom: "an",
      ten: "An toàn",
      ds: [
        {
          ma: "biDanh",
          loai: "chon",
          mac: 0,
          ten: "Bị người chơi đánh",
          ds: [
            { v: 0, ten: "Mặc kệ" },
            { v: 1, ten: "Đánh trả" },
            { v: 2, ten: "Đổi bãi (khi Train)" },
            { v: 3, ten: "Về thành rồi nghỉ" },
          ],
        },
        {
          ma: "nghiPhut",
          loai: "so",
          mac: 10,
          min: 1,
          max: 120,
          moi: !0,
          ten: "Về thành vì bị đánh thì nghỉ (phút) rồi làm tiếp",
        },
        {
          ma: "tuiDay",
          loai: "tick",
          mac: !1,
          moi: !0,
          ten: "Túi đầy: về thành (Hồi Thành Phù) và dừng",
        },
        { ma: "hetThuoc", loai: "tick", mac: !1, moi: !0, ten: "Hết thuốc máu: về thành và dừng" },
        {
          ma: "datCap",
          loai: "tick",
          mac: !1,
          moi: !0,
          ten: "Đạt cấp thì dừng",
          so: { ma: "datCapSo", mac: 60, min: 2, max: 200, don: "" },
        },
        { ma: "baoVat", loai: "tick", mac: !0, moi: !0, ten: "Báo lên dòng ô khi nhặt Bảo Vật" },
        {
          ma: "chanMoi",
          loai: "tick",
          mac: !0,
          ten: "Chặn lời mời tổ đội, song tu, sư đồ liên tục",
        },
      ],
    },
  ]),
  Z = D.flatMap((d) => d.ds.flatMap((e) => (e.so ? [e, { ...e.so, loai: "so" }] : [e]))).filter(
    (d) => d.loai !== "lich",
  );
function it() {
  let d = {};
  for (let e of Z) d[e.ma] = e.mac;
  return { bat: !1, v: d, lich: [] };
}
var ct = /^([01]\d|2[0-3]):([0-5]\d)$/;
function R(d) {
  let e = ct.exec(typeof d == "string" ? d : "");
  return e ? Number(e[1]) * 60 + Number(e[2]) : -1;
}
function U(d) {
  let f = d && typeof d == "object" ? d : {},
    g = f.v && typeof f.v == "object" ? f.v : {},
    l = it();
  l.bat = f.bat === !0;
  for (let m of Z) {
    let p = g[m.ma];
    m.loai === "tick"
      ? (l.v[m.ma] = typeof p == "boolean" ? p : m.mac)
      : m.loai === "so"
        ? (l.v[m.ma] = Number.isInteger(p) ? Math.min(m.max, Math.max(m.min, p)) : m.mac)
        : m.loai === "chon" && (l.v[m.ma] = m.ds.some((r) => r.v === p) ? p : m.mac);
  }
  for (let r of Array.isArray(f.lich) ? f.lich.slice(0, 16) : [])
    l.lich.length < z &&
      r &&
      R(r.tu) >= 0 &&
      R(r.den) >= 0 &&
      r.tu !== r.den &&
      W.some((s) => s.ma === r.viec) &&
      l.lich.push({ tu: r.tu, den: r.den, viec: r.viec });
  return l;
}
function xt(d, f) {
  let g = Math.floor(f / 60000 + 420) % 1440;
  for (let l of d || []) {
    let m = R(l.tu),
      p = R(l.den);
    if (!(m < 0 || p < 0) && (m < p ? g >= m && g < p : g >= m || g < p)) return l;
  }
  return null;
}
function at(d) {
  let f = d.lich.length;
  for (let g of D)
    for (let i of g.ds)
      ((i.loai === "tick" && d.v[i.ma]) || (i.loai === "chon" && d.v[i.ma] > 0)) && f++;
  return f;
}
function Tt(A) {
  let { h: E, hopTick: I } = A,
    T = U(A.tc),
    Y = E("details", "ab-dk-viec ab-tc", A.parent),
    a0 = E("summary", "", Y),
    a1 = () => {
      ((T = U(T)), A.doi(T), a2());
    },
    a2 = () => {
      ((a0.textContent =
        "Trợ chiến: " +
        (T.bat ? "đang bật, " + at(T) + " chức năng" : "tắt") +
        " (theo gói Trợ Chiến)"),
        Y.classList.toggle("ab-tc-tat", !T.bat));
    },
    a3 = E("div", "ab-tc-dau", Y);
  I(
    a3,
    "Bật Trợ chiến cho ô này (vào game thì áp các thiết lập dưới; đổi lúc đang chạy thì áp ở nhịp sau)",
    T.bat,
    (a8) => {
      ((T.bat = a8), a1());
    },
  );
  let a4 = E("div", "ab-tc-luoi", Y),
    a5 = new Map();
  for (let a8 of D) {
    let a9 = E("fieldset", "ab-tc-nhom", a4);
    E("legend", "ab-tc-nhom-ten", a9, a8.ten);
    for (let aa of a8.ds) {
      let ab = E("div", "ab-tc-hang" + (aa.loai === "lich" ? " ab-tc-hang-lich" : ""), a9);
      if (aa.loai === "tick")
        (a5.set(
          aa.ma,
          I(ab, aa.ten, !!T.v[aa.ma], (ac) => {
            ((T.v[aa.ma] = ac), a1());
          }),
        ),
          aa.so && a6(ab, aa.so));
      else {
        if (aa.loai === "so") (E("span", "ab-dk-nhan ab-tc-nhan", ab, aa.ten), a6(ab, aa));
        else {
          if (aa.loai === "chon") {
            E("span", "ab-dk-nhan ab-tc-nhan", ab, aa.ten);
            let ac = E("select", "ab-dk-select ab-tc-chon", ab);
            ac.setAttribute("aria-label", aa.ten);
            for (let ad of aa.ds) E("option", "", ac, ad.ten).value = String(ad.v);
            ((ac.value = String(T.v[aa.ma])),
              ac.addEventListener("change", () => {
                ((T.v[aa.ma] = Number(ac.value)), a1());
              }));
          } else {
            if (aa.loai === "lich") {
              E("span", "ab-dk-nhan ab-tc-nhan", ab, aa.ten);
              let ae = E("div", "ab-tc-lich", ab);
              a7(ae);
            }
          }
        }
      }
      aa.moi && E("span", "ab-tc-moi", ab, "Mới");
    }
  }
  E("button", "ab-btn", Y, "Áp trợ chiến này cho tất cả ô").addEventListener("click", () =>
    A.apHet(),
  );
  function a6(af, ag) {
    let ah = E("input", "ab-dk-select ab-tc-so", af);
    ((ah.type = "number"),
      (ah.min = String(ag.min)),
      (ah.max = String(ag.max)),
      (ah.step = "1"),
      (ah.inputMode = "numeric"),
      (ah.value = String(T.v[ag.ma])),
      ah.setAttribute(
        "aria-label",
        ag.don ? (ag.ten || "") + "\x20(" + ag.don + ")" : ag.ten || "Số",
      ),
      ah.addEventListener("change", () => {
        let ai = parseInt(ah.value, 10);
        ((T.v[ag.ma] = Number.isInteger(ai) ? ai : ag.mac), a1(), (ah.value = String(T.v[ag.ma])));
      }),
      ag.don && E("span", "ab-dk-nhan", af, ag.don));
  }
  function a7(af) {
    af.textContent = "";
    let ag = T.lich.slice();
    for (let ah = 0; ah < z; ah++) {
      let ai = ag[ah] || { tu: "", den: "", viec: "" },
        aj = E("div", "ab-tc-lich-dong", af),
        ak = E("input", "ab-dk-select ab-tc-gio", aj);
      ((ak.type = "time"),
        (ak.value = ai.tu),
        ak.setAttribute("aria-label", "Dòng lịch " + (ah + 1) + ": từ giờ"),
        E("span", "ab-dk-nhan", aj, "đến"));
      let al = E("input", "ab-dk-select ab-tc-gio", aj);
      ((al.type = "time"),
        (al.value = ai.den),
        al.setAttribute("aria-label", "Dòng lịch " + (ah + 1) + ": đến giờ"));
      let am = E("select", "ab-dk-select ab-tc-chon", aj);
      (am.setAttribute("aria-label", "Dòng lịch " + (ah + 1) + ": việc"),
        (E("option", "", am, "Không dùng dòng này").value = ""));
      for (let ao of W) E("option", "", am, ao.ten).value = ao.ma;
      am.value = ai.viec;
      let an = () => {
        let ap = [];
        for (let aq of af.children) {
          let [ar, , as, au] = [...aq.children];
          ap.push({ tu: ar.value, den: as.value, viec: au.value });
        }
        ((T.lich = ap), a1());
      };
      for (let ap of [ak, al, am]) ap.addEventListener("change", an);
    }
  }
  return (
    a2(),
    {
      goc: Y,
      tom: a0,
      datTick: (af, ag) => {
        let ah = a5.get(af);
        ah && T.v[af] !== ag && ((T.v[af] = ag), (ah.checked = ag), a1());
      },
    }
  );
}
var rt = 12;
function st(d) {
  let f = /[?&]o=(\d{1,2})(?:&|$)/.exec(typeof d == "string" ? d : ""),
    g = f ? Number(f[1]) : 0;
  return g >= 1 && g <= rt ? g : 0;
}
var S = st(typeof location < "u" ? location.search : "");
function q(d, e = S) {
  return e ? d + "@o" + e : d;
}
function Lt(d, e = S) {
  return e ? d + "_o" + e : d;
}
function St(d, e = S) {
  return !d || !e
    ? d
    : {
        getItem: (f) => d.getItem(q(f, e)),
        setItem: (f, g) => d.setItem(q(f, e), g),
        removeItem: (f) => d.removeItem(q(f, e)),
      };
}
function wt(d, f = S) {
  if (!f || typeof d != "string" || d === "") return d;
  let g = d.indexOf("#"),
    l = g < 0 ? d : d.slice(0, g),
    m = g < 0 ? "" : d.slice(g),
    p = l.replace(/([?&])o=\d*(&|$)/, (r, u, v) => (v ? u : "")).replace(/[?&]$/, "");
  return p + (p.includes("?") ? "&" : "?") + "o=" + f + m;
}
var lt = "vlcm-o";
function Q(d, f) {
  let g = d ? [d] : [];
  for (let i of Array.isArray(f) ? f : [])
    typeof i == "string" &&
      /^https?:\/\/[A-Za-z0-9.-]+(:\d{1,5})?$/.test(i) &&
      !g.includes(i) &&
      g.push(i);
  return g.slice(0, 9);
}
function At(d, f, g) {
  if (!d) return;
  let l = { vlcm: lt, khe: S, ...g };
  for (let m of f)
    try {
      d.postMessage(l, m);
    } catch {}
}
function It(d = typeof window < "u" ? window : null, e = S) {
  try {
    return !!(e && d && d.parent && d.parent !== d);
  } catch {
    return !1;
  }
}
var ht = Object.freeze([
    { ma: "diem-danh", ten: "Điểm danh tháng, nhận quà mốc" },
    { ma: "nang-dong", ten: "Báo danh năng động, mở rương" },
    { ma: "qua-dang-nhap", ten: "Quà đăng nhập tuần, quà chưa nhận" },
    { ma: "hop-online", ten: "Hộp quà online (tới giờ thì nhận)", nen: !0 },
    { ma: "nv-chinh", ten: "Nhiệm vụ chính" },
    { ma: "nv-ngay", ten: "Nhiệm vụ ngày" },
    { ma: "treo-may", ten: "Cuối cùng treo máy bãi quái hợp cấp" },
  ]),
  ut = "vlcm_o_chon",
  F = -1;
function Nt(d, f) {
  if (d === f) return !0;
  let g = (r) => /^(https?):\/\/([A-Za-z0-9.-]+)(?::\d{1,5})?$/.exec(String(r || "")),
    l = g(d),
    m = g(f);
  if (!l || !m || l[1] !== m[1] || /^[0-9.]+$/.test(l[2]) || /^[0-9.]+$/.test(m[2])) return !1;
  let p = (r) => r.toLowerCase().split(".").slice(-2).join(".");
  return l[2].includes(".") && m[2].includes(".") && p(l[2]) === p(m[2]);
}
function G(d) {
  let f = d && typeof d == "object" ? d : {},
    g = (l, m) => (Number.isInteger(l) && l >= 0 && l <= m ? l : 0),
    i = Array.isArray(f.viec) ? ht.map((l) => l.ma).filter((l) => f.viec.includes(l)) : [];
  return {
    kenh: f.kenh === F ? F : g(f.kenh, 255),
    kenhKhac: f.kenhKhac === !0,
    nv: g(f.nv, 2147483647),
    viec: i,
    sv: g(f.sv, 99999),
    nvTen: typeof f.nvTen == "string" ? f.nvTen.slice(0, 32) : "",
    tc: U(f.tc),
  };
}
function Mt(d) {
  try {
    return G(JSON.parse((d && d.getItem(ut)) || "null"));
  } catch {
    return G(null);
  }
}
var ft = "vlcm.client.json",
  h = {
    api: "",
    game: "",
    ws: "",
    assets: "",
    version: "",
    tenMay: "",
    portal: "",
    devKeep: !1,
    blockMobile: !1,
    frameOrigins: [],
  };
function k(d, f = !1) {
  if (typeof d != "string") return "";
  let g = d.trim().replace(/\/+$/, "");
  return (f ? /^(wss?|https?):\/\/[^\s/?#]+/i : /^https?:\/\/[^\s/?#]+/i).test(g) ? g : "";
}
function N(d) {
  return typeof d == "string" && /^\/[A-Za-z0-9_-]+(\/[A-Za-z0-9_-]+)*\/?$/.test(d.trim())
    ? d.trim().replace(/\/+$/, "")
    : k(d);
}
function mt(d) {
  if (typeof d != "string") return "";
  let e = d.trim();
  return /^https?:\/\/[^\s/?#]+(\/[^\s?#]*)?$/i.test(e) ||
    (/^(\.\/)?[A-Za-z0-9_-]+(\/[A-Za-z0-9_-]+)*(\.html)?\/?$/.test(e) && !e.includes(".."))
    ? e
    : "";
}
function X(d) {
  return d === "localhost" || d === "127.0.0.1" || d === "[::1]" || /\.localhost$/.test(d);
}
function pt(d, f = {}) {
  let g = d && typeof d == "object" ? d : {},
    l = {
      api: N(g.api),
      game: k(g.game),
      assets: k(g.assets),
      version: typeof g.version == "string" ? g.version.slice(0, 40) : "",
      portal: mt(g.portal),
      server: Number.isInteger(g.server) && g.server >= 0 ? g.server : -1,
      servers: Array.isArray(g.servers)
        ? g.servers.filter((m) => Number.isInteger(m) && m >= 0).slice(0, 64)
        : [],
      devLogin: g.devLogin === !0,
      devKeep: g.devLogin === !0 && g.devKeep === !0,
      blockMobile: g.blockMobile === !0,
      discord: typeof g.discord == "string" ? g.discord.trim() : "",
      frameOrigins: Array.isArray(g.frameOrigins) ? Q("", g.frameOrigins).slice(0, 8) : [],
    };
  if (
    (l.portal &&
      l.devLogin &&
      typeof f.search == "string" &&
      /[?&]api=off(&|#|$)/.test(f.search) &&
      ((l.portal = ""), (l.api = "")),
    l.api.startsWith("/") &&
      typeof f.search == "string" &&
      /[?&]api=off(&|#|$)/.test(f.search) &&
      (l.api = ""),
    X(f.hostname || "") && typeof f.search == "string")
  ) {
    let m = /[?&]api=([^&#]*)/.exec(f.search);
    if (m) {
      let p = "";
      try {
        p = decodeURIComponent(m[1]);
      } catch {
        p = "";
      }
      l.api = p === "off" ? "" : N(p) || l.api;
    }
  }
  return l;
}
async function Et(d = {}) {
  let f = d.fetch || (typeof fetch == "function" ? fetch : null),
    g = d.location || (typeof location < "u" ? location : {}),
    l = null;
  if (f)
    try {
      let p = await f(ft, { cache: "no-store" });
      l = p && p.ok ? await p.json() : null;
    } catch {
      l = null;
    }
  let m = pt(l, g);
  return (
    (m.failed = l === null && !X(g.hostname || "")),
    (h.api = m.api),
    (h.game = m.game),
    (h.assets = m.assets),
    (h.version = m.version),
    (h.portal = m.portal),
    (h.devKeep = m.devKeep),
    (h.blockMobile = m.blockMobile),
    (h.frameOrigins = m.frameOrigins),
    (h.ws = ""),
    m
  );
}
function Rt() {
  return h.ws
    ? h.ws
    : h.game
      ? h.game.replace(/^http/i, "ws") + "/ws"
      : typeof location > "u"
        ? ""
        : (location.protocol === "https:" ? "wss://" : "ws://") + location.host + "/ws";
}
var O = { names: { "boot.json": "2780df8cf61327e1638e077c.vdat" }, dataEnc: !0 },
  L = globalThis,
  C = L.VLCM_BOOT && typeof L.VLCM_BOOT == "object" ? L.VLCM_BOOT : null,
  y = C && C.config && typeof C.config == "object" ? C.config : {},
  b = C !== null,
  gt = C ? String(C.build || y.version || "") : "",
  j = new URL("../", import.meta.url).href,
  dt = b ? new URL("../../", j).href : "",
  V = b ? (k(y.assets) !== "" ? k(y.assets) + "/" : dt) : "",
  M = b ? V + "art/" : "/art/",
  $ = b ? V + "res/" : "/res/",
  vt = b ? j + "data/" : "/data/";
function bt(l) {
  let p = l.indexOf("?");
  if (p < 0) return M + l;
  let r = l.slice(0, p),
    u = 0,
    v = "",
    w = -1,
    x = [];
  for (let A of l.slice(p + 1).split("&")) {
    let E = A.indexOf("="),
      I = E < 0 ? A : A.slice(0, E),
      T = E < 0 ? "" : A.slice(E + 1);
    I === "frame"
      ? (u = parseInt(T, 10) || 0)
      : I === "tick"
        ? (w = Math.max(0, parseInt(T, 10) || 0))
        : I === "state"
          ? (v = decodeURIComponent(T))
          : A !== "" && x.push(A);
  }
  if (r.endsWith(".png")) {
    let Y = "";
    (u > 1 && (Y += "@" + u),
      v !== "" && v !== "up" && (Y += "@" + encodeURIComponent(v)),
      w >= 0 && (Y += "@t" + w),
      (r = r.slice(0, -4) + Y + ".png"));
  }
  return M + r + (x.length > 0 ? "?" + x.join("&") : "");
}
function qt(d) {
  return !b || typeof d != "string"
    ? d
    : d.startsWith("/art/")
      ? bt(d.slice(5))
      : d.startsWith("/res/")
        ? $ + d.slice(5)
        : d.startsWith("/rese/")
          ? V + d.slice(1)
          : d.startsWith("/data/")
            ? vt + d.slice(6)
            : d;
}
var K = null;
function kt() {
  if (K === null) {
    let d = [$];
    try {
      let e = new URL($, typeof location < "u" ? location.href : "http://localhost/").href;
      e !== $ && d.push(e);
    } catch {}
    K = d;
  }
  return K;
}
function Kt(d) {
  if (typeof d != "string") return "";
  for (let f of kt())
    if (d.startsWith(f)) {
      let g = d.slice(f.length),
        i = g.search(/[?#]/);
      i >= 0 && (g = g.slice(0, i));
      try {
        g = decodeURIComponent(g);
      } catch {
        return "";
      }
      return g;
    }
  return "";
}
var H = null;
function yt() {
  if (H === null) {
    let d = [M];
    try {
      let e = new URL(M, typeof location < "u" ? location.href : "http://localhost/").href;
      e !== M && d.push(e);
    } catch {}
    H = d;
  }
  return H;
}
function Ht(p) {
  if (typeof p != "string") return null;
  let x = null;
  for (let a4 of yt())
    if (p.startsWith(a4)) {
      x = p.slice(a4.length);
      break;
    }
  if (x === null) return null;
  let E = x.indexOf("#");
  E >= 0 && (x = x.slice(0, E));
  let I = "",
    T = x.indexOf("?");
  T >= 0 && ((I = x.slice(T + 1)), (x = x.slice(0, T)));
  let Y;
  try {
    Y = x.split("/").map(decodeURIComponent);
  } catch {
    return null;
  }
  if (Y.length === 1 && Y[0] === "skin.json") return { skin: !0 };
  let a0 = -1;
  for (let a5 = 0; a5 < Y.length - 1; a5++) {
    let a6 = Y[a5].toLowerCase();
    if (a6.endsWith(".swf") || a6.endsWith(".tse")) {
      a0 = a5;
      break;
    }
  }
  if (a0 < 0) return null;
  let a1 = Y.slice(0, a0 + 1).join("/"),
    a2 = Y.slice(a0 + 1),
    a3 = a2.pop();
  if (I !== "" && a3.endsWith(".png")) {
    let a7 = 0,
      a8 = "",
      a9 = -1;
    for (let ab of I.split("&")) {
      let ac = ab.indexOf("="),
        ad = ac < 0 ? ab : ab.slice(0, ac),
        ae = ac < 0 ? "" : ab.slice(ac + 1);
      if (ad === "frame") a7 = parseInt(ae, 10) || 0;
      else {
        if (ad === "state")
          try {
            a8 = decodeURIComponent(ae);
          } catch {
            a8 = ae;
          }
        else ad === "tick" && (a9 = Math.max(0, parseInt(ae, 10) || 0));
      }
    }
    let aa = "";
    (a7 > 1 && (aa += "@" + a7),
      a8 !== "" && a8 !== "up" && (aa += "@" + a8),
      a9 >= 0 && (aa += "@t" + a9),
      (a3 = a3.slice(0, -4) + aa + ".png"));
  }
  return { file: a1, leaf: a2.length > 0 ? a2.join("/") + "/" + a3 : a3 };
}
function Pt(d) {
  return b ? j + String(d).replace(/^\/+/, "") : d;
}
var _ = "";
function B() {
  return h.game || (b ? k(y.game) : "");
}
function Vt(d) {
  _ = typeof d == "string" ? d : "";
}
function Wt() {
  return _;
}
function zt(d) {
  return B() + d;
}
function P(d) {
  return _ === "" ? d : d + (d.includes("?") ? "&" : "?") + "dv=" + encodeURIComponent(_);
}
function Zt() {
  if (h.ws) return P(h.ws);
  let d = B();
  if (d !== "") return P(d.replace(/^http/i, "ws") + "/ws");
  let e = L.location;
  return P((e.protocol === "https:" ? "wss://" : "ws://") + e.host + "/ws");
}
function Ft() {
  let d = h.ws || B();
  if (d === "") return L.location;
  let e = new URL(d);
  return {
    protocol: e.protocol === "wss:" || e.protocol === "https:" ? "https:" : "http:",
    host: e.host,
    hostname: e.hostname,
  };
}
function Gt(d) {
  if (!b) return h.game ? h.game + d : d;
  let f = typeof y.log == "string" && y.log !== "" ? y.log : "game";
  if (f === "off") return "";
  if (f === "game") {
    let l = B();
    if (l === "" && d === "/debug/client-error") {
      let m = N(y.api) || N(h.api);
      return m === "" ? "" : m + d;
    }
    return l === "" ? "" : l + d;
  }
  let g = k(f);
  return g === "" ? "" : g + d;
}
function Qt(d) {
  let f = String(d),
    g = !0;
  try {
    g = !L.location || !/^https?:/.test(f) || new URL(f).origin === L.location.origin;
  } catch {
    g = !0;
  }
  if (g) return new Worker(d, { type: "module" });
  let i = new Blob(["import " + JSON.stringify(f) + ";"], { type: "text/javascript" });
  return new Worker(URL.createObjectURL(i), { type: "module" });
}
function Xt() {
  return { build: gt, dataVersion: _, server: B(), split: b };
}
var J = O && O.names && typeof O.names == "object" ? O.names : {};
function Jt(d) {
  return "/data/" + (Object.prototype.hasOwnProperty.call(J, d) ? J[d] : d);
}
var Yt = !!(O && O.dataEnc);
function tn(d) {
  return b ? j + d : "/" + d;
}
export {
  U as a,
  xt as b,
  Tt as c,
  S as d,
  q as e,
  Lt as f,
  St as g,
  wt as h,
  lt as i,
  Q as j,
  At as k,
  It as l,
  ht as m,
  ut as n,
  F as o,
  Nt as p,
  G as q,
  Mt as r,
  h as s,
  Et as t,
  Rt as u,
  b as v,
  gt as w,
  qt as x,
  Kt as y,
  Ht as z,
  Pt as A,
  B,
  Vt as C,
  Wt as D,
  zt as E,
  Zt as F,
  Ft as G,
  Gt as H,
  Qt as I,
  Xt as J,
  Jt as K,
  Yt as L,
  tn as M,
};
