import { b as c } from "./chunk-TLZ6FIUP.js";
import { a as d } from "./chunk-GWQED2RM.js";
import {
  P as e,
  Q as g,
  T as h,
  U as i,
  V as j,
  W as k,
  X as l,
  Y as n,
  j as p,
  k as q,
  y as s,
} from "./chunk-NS4DOI7Q.js";
import { a as t, b as u, g as v } from "./chunk-I2U25YQQ.js";
import { d as w } from "./chunk-77CHULEZ.js";
import { a as x } from "./chunk-R5MHLD4X.js";
import { f as y } from "./chunk-QFW2SN56.js";
import { g as A, i as B, v as C } from "./chunk-ENOQP7AN.js";
var xt = Object.freeze({
  1: "Thiếu Lâm",
  2: "Toàn Chân",
  3: "Cổ Mộ",
  4: "Đào Hoa",
  5: "Bạch Đà",
  6: "Minh Giáo",
});
function gt(E) {
  return xt[E] || "";
}
var at = 450,
  wt = 1050;
function Ct(S, a0 = null) {
  let a1 = v("sx-psearch", d["查询玩家"], () => aD());
  A(a1.win, a0);
  let a2 = t("div", "sx-psearch-art"),
    a3 = t("div", "sx-psearch-label sx-psearch-who", d["SearchPlayerPanel#玩家名"]),
    a4 = t("div", "sx-field sx-frame sx-psearch-field"),
    a5 = t("input", "sx-input sx-psearch-input");
  ((a5.type = "text"),
    (a5.maxLength = n),
    (a5.autocomplete = "off"),
    (a5.spellcheck = !1),
    a4.append(a5));
  let a6 = u("sx-search-btn sx-psearch-find", "", () => aA(!0));
  (w(a6, d["搜索"]), a6.setAttribute("aria-label", d["搜索"]));
  let a7 = t("div", "sx-psearch-label sx-psearch-result", d["SearchPlayerPanel#查找结果"]),
    a8 = t("div", "sx-psearch-label sx-psearch-col-name", d["名字"]),
    a9 = t("div", "sx-psearch-label sx-psearch-col-level", d["等级"]),
    aa = t("div", "sx-psearch-label sx-psearch-col-party", d["门派"]),
    ab = t("div", "sx-psearch-list"),
    ac = t("div", "sx-psearch-hint", d["SearchPlayerPanel#本处支持模糊玩家名搜索"]),
    ad = u("sx-psearch-prev", "", () => aB(-1));
  ad.setAttribute("aria-label", "Trang trước");
  let ae = t("div", "sx-psearch-count", "1/1"),
    af = u("sx-psearch-next", "", () => aB(1));
  af.setAttribute("aria-label", "Trang sau");
  let ag = u("sx-btn2 sx-frame sx-psearch-look", d["AddFriendPanel#查看资料"], () => {
      let aE = ax();
      aE && S.bus.emit("look:open", { id: aE.id });
    }),
    ah = u("sx-btn2 sx-frame sx-psearch-add", "", () => {
      let aE = ax();
      aE && S.socket.send(q, (aF) => aF.u8(aj).u32(aE.id));
    }),
    ai = u("sx-btn2 sx-frame sx-psearch-cancel", d["取消"], () => aD());
  (a1.body.append(a2, a3, a4, a6, a7, a8, a9, aa, ab, ac, ad, ae, af, ag, ah, ai),
    S.ui.append(a1.win));
  let aj = e,
    ak = "",
    al = 1,
    am = !0,
    an = [],
    ao = 0,
    ap = 0,
    aq = 0,
    ar = -1 / 0,
    as = x(),
    au = !1,
    av = () => (as ? au : !a1.win.classList.contains("hidden")),
    aw = {
      get kind() {
        return aj;
      },
      get rows() {
        return an;
      },
      get selected() {
        return ao;
      },
      get page() {
        return al;
      },
      get isEnd() {
        return am;
      },
      get query() {
        return ak;
      },
      chuThem: () => ah.textContent,
      chon(aE) {
        ((ao = aE), ay());
      },
      tim(aE, aF) {
        ((a5.value = aE), aF ? aA(!0) : (clearTimeout(ap), (ap = setTimeout(() => aA(!1), at))));
      },
      lat: (aE) => aB(aE),
      xem: () => ag.click(),
      them: () => ah.click(),
      dong: () => aD(),
    };
  function ax() {
    return an.find((aE) => aE.id === ao) || null;
  }
  function ay() {
    ab.replaceChildren(
      ...an.map((aF) => {
        let aG = u("sx-row sx-psearch-row", "", () => {
          ((ao = aF.id), ay());
        });
        return (
          aG.classList.toggle("is-selected", aF.id === ao),
          aG.append(
            t("span", "sx-psearch-c-name", aF.name),
            t("span", "sx-psearch-c-level", String(aF.level)),
            t("span", "sx-psearch-c-party", gt(aF.party)),
          ),
          aG
        );
      }),
    );
    let aE = an.length === 0;
    ((ag.disabled = ah.disabled = aE),
      ag.classList.toggle("is-disabled", aE),
      ah.classList.toggle("is-disabled", aE),
      (ae.textContent = aE && ak === "" ? "1/1" : String(al)),
      as && au && c.timNguoi && c.timNguoi.ve(aw));
  }
  function az(aE, aF) {
    clearTimeout(aq);
    let aG = ar + wt - performance.now();
    if (aG > 0) {
      aq = setTimeout(() => az(aE, aF), aG);
      return;
    }
    ((ar = performance.now()), S.socket.send(p, (aH) => aH.u16(aF).str(aE)));
  }
  function aA(aE) {
    clearTimeout(ap);
    let aF = a5.value.trim();
    if (aF === "") {
      aE && y({ root: S.ui, text: "\x20\x20" + d["SearchPlayerPanel#请输入名字"] + "\x20\x20" });
      return;
    }
    (aF !== ak && ((an = []), (ao = 0)), (ak = aF), (al = 1), ay(), az(aF, 1));
  }
  function aB(aE) {
    ak !== "" && (aE < 0 ? az(ak, Math.max(1, al - 1)) : am || az(ak, al + 1));
  }
  (a5.addEventListener("input", () => {
    (clearTimeout(ap), (ap = setTimeout(() => aA(!1), at)));
  }),
    a5.addEventListener("keydown", (aE) => {
      (aE.stopPropagation(), aE.key === "Enter" ? aA(!0) : aE.key === "Escape" && aD());
    }),
    S.socket.on(s, (aE) => {
      let aF = aE.u16(),
        aG = aE.str(),
        aH = [];
      for (let aI = aE.u8(); aI > 0; aI--)
        aH.push({ id: aE.u32(), name: aE.str(), level: aE.u16(), party: aE.u8() });
      aE.bad ||
        aG !== ak ||
        !av() ||
        ((al = aF), (am = aH.length < l), (an = aH), (ao = an.length > 0 ? an[0].id : 0), ay());
    }));
  function aC(aE) {
    if (
      ((aj = aE === g ? g : e),
      (ah.textContent = aj === g ? d["SearchPlayerPanel#添加黑名单"] : d["FriendCanvas#添加好友"]),
      as && c.timNguoi)
    ) {
      ((au = !0), c.timNguoi.mo(aw), ay());
      return;
    }
    (a1.win.classList.remove("hidden"), B(a1.win), C(a1.win), ay(), a5.focus());
  }
  function aD() {
    (clearTimeout(ap),
      clearTimeout(aq),
      a1.win.classList.add("hidden"),
      au && c.timNguoi && ((au = !1), c.timNguoi.dong()),
      (a5.value = ""),
      (ak = ""),
      (al = 1),
      (am = !0),
      (an = []),
      (ao = 0),
      ay());
  }
  return (ay(), { open: aC, close: aD, visible: av });
}
var T = 40,
  yt = 1500,
  At = 3,
  Ot = 300,
  Et = 20,
  Dt = "Người chơi bạn tìm không có hoặc không online";
function It(E) {
  return String(E || "")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[đĐ]/g, "d")
    .toLowerCase();
}
function _t(E) {
  let F = String(E || "")
    .replace(/[\u0000-\u001f\u007f]/g, "")
    .trim();
  for (F = [...F].slice(0, Et).join(""); new TextEncoder().encode(F).length > j;)
    F = [...F].slice(0, -1).join("");
  return F;
}
function Gt(E) {
  return {
    token: E.u32(),
    flags: E.u8(),
    query: E.str(),
    total: E.u16(),
    offset: E.u16(),
    count: E.u8(),
  };
}
function Ht(E, F, G, H, I, M) {
  return E.u8(F)
    .u32(G >>> 0)
    .u16(H)
    .u8(I)
    .str(M);
}
var lt = class {
  constructor(E) {
    ((this.send = E.send),
      (this.noMatch = E.noMatch || null),
      (this.warned = ""),
      (this.query = ""),
      (this.token = 0),
      (this.total = 0),
      (this.rows = []),
      (this.loaded = !1),
      (this.stale = !1),
      (this.pending = null),
      (this.timer = 0),
      (this.first = 0),
      (this.last = T - 1));
  }
  ["pageOf"](E) {
    return Math.max(0, Math.floor(E / T) * T);
  }
  ["refresh"]() {
    this.request(i, this.loaded ? this.pageOf(this.first) : 0);
  }
  ["setQuery"](E) {
    let F = _t(E);
    return F === this.query
      ? !1
      : ((this.query = F),
        this.reset(),
        (this.first = 0),
        (this.last = T - 1),
        this.request(i, 0),
        !0);
  }
  ["reset"]() {
    ((this.token = 0), (this.total = 0), (this.rows = []), (this.loaded = !1));
  }
  ["setView"](E, F) {
    ((this.first = Math.max(0, E)), (this.last = Math.max(this.first, F)), this.fill());
  }
  ["fill"]() {
    if (!this.loaded || this.pending) return;
    let E = Math.min(this.last, this.total - 1);
    for (let F = this.first; F <= E; F++)
      if (this.rows[F] === void 0) {
        this.request(h, this.pageOf(F));
        return;
      }
  }
  ["request"](E, F) {
    ((this.pending = { mode: E, offset: F, query: this.query, tries: 0 }), this.sendPending());
  }
  ["sendPending"]() {
    let E = this.pending;
    E &&
      (clearTimeout(this.timer),
      (this.timer = setTimeout(() => this.retry(), yt)),
      this.send(E.mode, this.loaded ? this.token : 0, E.offset, T, E.query));
  }
  ["retry"]() {
    let E = this.pending;
    if (E) {
      if (E.tries >= At) {
        this.pending = null;
        return;
      }
      (E.tries++, this.sendPending());
    }
  }
  ["apply"](E, F) {
    return E.query !== this.query
      ? !1
      : ((this.pending = null),
        clearTimeout(this.timer),
        (E.flags & k) !== 0 && this.loaded && E.token === this.token
          ? ((this.total = E.total), (this.stale = !1), this.fill(), !1)
          : ((!this.loaded || E.token !== this.token) && ((this.rows = []), (this.token = E.token)),
            (this.loaded = !0),
            (this.stale = !1),
            (this.total = E.total),
            this.query !== "" && this.total === 0 && this.warned !== this.query
              ? ((this.warned = this.query), this.noMatch && this.noMatch(this.query))
              : (this.query === "" || this.total > 0) && (this.warned = ""),
            F.forEach((G, H) => {
              this.rows[E.offset + H] = G;
            }),
            this.rows.length > this.total && (this.rows.length = this.total),
            this.fill(),
            !0));
  }
  ["get"](E) {
    return this.rows[E];
  }
  ["indexOf"](E) {
    return this.rows.findIndex((F) => F !== void 0 && F.id === E);
  }
  ["find"](E) {
    let F = this.indexOf(E);
    return F >= 0 ? this.rows[F] : void 0;
  }
  ["upsert"](E) {
    let F = this.indexOf(E.id);
    return (F >= 0 && (this.rows[F] = E), (this.stale = !0), F >= 0);
  }
  ["remove"](E) {
    let F = this.indexOf(E);
    return (
      F >= 0 && (this.rows.splice(F, 1), (this.total = Math.max(0, this.total - 1))),
      (this.stale = !0),
      F >= 0
    );
  }
};
export { gt as a, Ct as b, Ot as c, Et as d, Dt as e, It as f, _t as g, Gt as h, Ht as i, lt as j };
