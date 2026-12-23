import { a as d } from "./chunk-JL7FCIEX.js";
import { a as f, b as g, c as h, d as i, e as n, f as o } from "./chunk-6S6PL2M7.js";
import {
  A as r,
  B as s,
  C as t,
  D as u,
  E as v,
  F as w,
  G as x,
  H as L,
  I as a0,
  J as a1,
  a as a2,
  p as a3,
  q as a4,
  r as a5,
  t as a6,
  u as a7,
  v as a8,
  w as a9,
  x as aa,
  y as ab,
  z as ac,
} from "./chunk-XED3VBF3.js";
import { a as ad } from "./chunk-R5MHLD4X.js";
var A = class {
  constructor(ae, af) {
    ((this.stand = g(
      h(t.stand.url, "lg-fig lg-fig-stand", ae),
      t.stand.x,
      t.stand.y,
      t.stand.w,
      t.stand.h,
    )),
      (this.standMc = g(
        h(x(0), "lg-fig lg-fig-standmc", ae),
        t.standMc.x,
        t.standMc.y,
        t.standMc.w,
        t.standMc.h,
      )),
      (this.body = g(
        f("img", "lg-fig lg-fig-body hidden", ae),
        t.body.x,
        t.body.y,
        t.body.w,
        t.body.h,
      )),
      (this.wenzi = f("img", "lg-fig lg-fig-wenzi hidden", af)),
      (this.effect = g(
        f("img", "lg-fig lg-fig-effect hidden", af),
        t.body.x,
        t.body.y,
        t.body.w,
        t.body.h,
      )));
    for (let ag of [this.body, this.wenzi, this.effect]) ((ag.alt = ""), (ag.draggable = !1));
    ((this.party = null), (this.timer = 0), (this.tick = 0));
  }
  ["show"](ae) {
    let af = aa(ae);
    ((this.party = af),
      (this.body.src = u(af.key)),
      (this.body.alt = af.name),
      this.body.classList.remove("hidden"),
      (this.wenzi.src = v(af.key)),
      g(this.wenzi, af.wenzi.x, af.wenzi.y, t.wenzi.w, t.wenzi.h),
      this.wenzi.classList.remove("hidden"),
      (this.tick = 0),
      (this.effect.src = w(af.key, 0)),
      this.effect.classList.remove("hidden"),
      this.play());
  }
  ["play"]() {
    this.timer ||
      typeof setInterval != "function" ||
      (this.timer = setInterval(() => this.step(), t.frameMs));
  }
  ["step"]() {
    (this.tick++,
      (this.standMc.src = x(this.tick % t.standMc.frames)),
      this.party && (this.effect.src = w(this.party.key, this.tick % this.party.effect)));
  }
  ["stop"]() {
    this.timer && (clearInterval(this.timer), (this.timer = 0));
  }
};
function et(ae) {
  return ae.full === !0 || !!(a7[ae.status] || {}).full;
}
var st = " (dành cho điện thoại)",
  vt = (ae, af = "") =>
    ae + " chỉ dành cho người chơi trên điện thoại" + (af ? "\x20(" + af + ")" : "");
function it(ae) {
  let af = a7[ae.status] || a7[1];
  return "" + ae.name + (ae.mobile ? st : "") + "（" + af.text + "）";
}
function ot(ae, af) {
  return ae.mobile === !0 && af === !1;
}
var lt = /^[a-zA-Z0-9_]{2,24}$/,
  j = class {
    constructor(ae, af, ag) {
      ((this.node = f("div", "lg-abs lg-account", ae)),
        (this.node.style.width = a5.w + "px"),
        (this.node.style.height = a5.h + "px"));
      let ah = f("div", "lg-account-title", this.node);
      ((ah.style.height = a5.title.h + "px"), i(ah, a5.title.url, a5.title.slice));
      let ai = f("div", "lg-account-canvas", this.node);
      ((ai.style.top = a5.title.h - 1 + "px"),
        (ai.style.height = a5.h - a5.title.h + "px"),
        i(ai, a5.canvas.url, a5.canvas.slice));
      let aj = f("div", "lg-account-body", this.node);
      ((aj.style.top = a5.title.h - 1 + "px"),
        (g(f("label", "lg-abs lg-account-label", aj), 30, a5.input.y + 2).textContent =
          "Tài khoản"),
        (this.input = g(
          f("input", "lg-abs lg-account-input", aj),
          a5.input.x,
          a5.input.y,
          a5.input.w,
          a5.input.h,
        )),
        (this.input.type = "text"),
        (this.input.maxLength = 24),
        (this.input.autocomplete = "username"),
        (this.input.value = af || ""),
        (g(f("div", "lg-abs lg-account-note", aj), 30, 64, 244).textContent =
          "Đăng nhập thử nghiệm (bản phát triển, chưa nối cổng đăng nhập)"),
        (this.error = g(f("div", "lg-abs lg-account-error", aj), 30, 104, 244)));
      let ak = () => {
          let am = this.input.value.trim();
          am === ""
            ? this.setError("Tên người chơi không thể để trống")
            : lt.test(am)
              ? (this.setError(""), ag(am))
              : this.setError("Tên tài khoản gồm 2 đến 24 chữ cái, chữ số hoặc gạch dưới");
        },
        al = g(f("div", "lg-abs lg-account-actions", aj), 0, a5.ok.y, a5.w);
      ((this.button = o("Đồng ý", a3, al, ak)),
        this.input.addEventListener("keydown", (am) => {
          am.key === "Enter" && ak();
        }));
    }
    ["setError"](ae) {
      this.error.textContent = ae;
    }
    ["setBusy"](ae) {
      this.button.disabled = ae;
    }
    ["focus"]() {
      this.input.focus();
    }
    ["destroy"]() {
      this.node.remove();
    }
  },
  nt = 800,
  q = class {
    constructor(ae, af, ag, ah = {}) {
      let ai = ah.phoneOK !== !1,
        aj = typeof ah.onBlocked == "function" ? ah.onBlocked : () => {};
      this.node = f("div", "lg-panel lg-channel", ae);
      let ak = a6.panel,
        al = g(f("div", "lg-abs lg-channel-frame", this.node), ak.x, ak.y, ak.w, ak.h);
      (i(al, ak.url, ak.slice),
        al.setAttribute("aria-label", "Mời Chọn Kênh"),
        g(h(a6.seal.url, "lg-abs", this.node), a6.seal.x, a6.seal.y, a6.seal.w, a6.seal.h));
      let am = a6.list;
      ((this.viewport = g(f("div", "lg-channel-list", this.node), am.x, am.y, am.w, am.h)),
        (this.list = f("div", "lg-scroll-content", this.viewport)),
        (this.rows = []),
        (this.selected = null));
      for (let ap of af) {
        let aq = f("div", "lg-channel-row", this.list);
        aq.style.height = am.rowH + "px";
        let ar = f("div", "lg-channel-row-bg", aq);
        ((ar.style.width = am.rowImgW + "px"),
          (ar.style.height = am.rowImgH + "px"),
          i(ar, a6.row.tile, am.slice));
        let as = f("div", "lg-channel-row-text", aq);
        ((as.textContent = it(ap)), (as.style.color = (a7[ap.status] || a7[1]).color));
        let at = { ch: ap, row: aq, bg: ar, hover: !1, full: et(ap), blocked: ot(ap, ai) };
        (at.full && aq.classList.add("full"),
          ap.mobile && aq.classList.add("mobile"),
          at.blocked && aq.classList.add("mobile-only"),
          this.rows.push(at),
          aq.addEventListener("mouseenter", () => {
            ((at.hover = !at.full && !at.blocked && !this.touchMouse()), this.paint(at));
          }),
          aq.addEventListener("mouseleave", () => {
            ((at.hover = !1), this.paint(at));
          }),
          aq.addEventListener("click", () => {
            if (!(at.full || this.scroll.dragged())) {
              if (at.blocked) {
                aj(at.ch);
                return;
              }
              (this.select(at), ag(at.ch));
            }
          }));
      }
      ((this.ok = n(a6.ok, "lg-abs", this.node, () => {
        this.selected && this.selected.blocked
          ? aj(this.selected.ch)
          : this.selected && !this.selected.full && ag(this.selected.ch);
      })),
        this.rows.length > 0 &&
          this.select(
            this.rows.find((au) => !au.full && !au.blocked) ||
              this.rows.find((au) => !au.blocked) ||
              this.rows[0],
          ));
      let an = a6.tip;
      ((this.tip = f("div", "lg-abs lg-channel-tip hidden", this.node)),
        i(f("div", "lg-channel-tip-bg", this.tip), an.url, an.slice));
      let ao = f("div", "lg-channel-tip-text", this.tip);
      ((ao.style.margin = an.pad + "px"), (ao.style.color = an.color));
      for (let au of an.lines) f("div", "", ao).textContent = au;
      ((this.touchAt = -1000000000),
        this.viewport.addEventListener("pointerdown", (av) => {
          av.pointerType &&
            av.pointerType !== "mouse" &&
            ((this.touchAt = Date.now()), this.tip.classList.add("hidden"));
        }),
        this.list.addEventListener("mousemove", (av) => {
          if (this.touchMouse(av)) return;
          let aw = this.node.getBoundingClientRect(),
            ax = aw.width / a2 || 1;
          (g(
            this.tip,
            ((av.clientX || 0) - aw.left) / ax + an.dx,
            ((av.clientY || 0) - aw.top) / ax + an.dy,
          ),
            this.node.lastChild !== this.tip && this.node.appendChild(this.tip),
            this.tip.classList.remove("hidden"));
        }),
        this.list.addEventListener("mouseleave", () => this.tip.classList.add("hidden")),
        (this.scroll = new d(this.node, this.viewport, this.list, {
          x: am.scrollX,
          y: am.y,
          height: am.h,
        })),
        this.scroll.update(
          this.rows.length > 0 ? (this.rows.length - 1) * am.rowH + am.rowImgH : 0,
        ),
        this.scroll.enableDrag(this.viewport));
    }
    ["touchMouse"](ae) {
      let af = ae && ae.sourceCapabilities;
      return !!(af && af.firesTouchEvents) || Date.now() - this.touchAt < nt;
    }
    ["select"](ae) {
      let af = this.selected;
      ((this.selected = ae), af && this.paint(af), this.paint(ae));
    }
    ["paint"](ae) {
      let af = ae === this.selected ? a6.row.select : ae.hover ? a6.row.over : a6.row.tile;
      ((ae.bg.style.borderImageSource = 'url("' + af + "\x22)"),
        ae.row.classList.toggle("selected", ae === this.selected));
    }
    ["destroy"]() {
      (this.scroll.destroy(), this.node.remove());
    }
  };
function _(ae, af, ag, ah, ai, aj) {
  let ak = g(f("div", "lg-role-row", ae), ai.x, ah, ai.w, ai.h),
    al = g(
      h(L.selected.url, "lg-abs lg-role-glow hidden", ak),
      L.selected.x,
      L.selected.y,
      L.selected.w,
      L.selected.h,
    ),
    am = ab(af),
    an = n({ ...am, alt: ag }, "lg-role-btn", ak, aj);
  return {
    node: ak,
    setSelected(ao) {
      (al.classList.toggle("hidden", !ao),
        an.setArt(ao ? { up: am.down, over: am.down, down: am.down } : am),
        ak.classList.toggle("selected", ao));
    },
  };
}
var J = class {
    constructor(ae, af, ag) {
      ((this.handlers = ag),
        (this.now = ag.now || (() => Date.now())),
        (this.node = f("div", "lg-panel lg-select", ae)),
        (this.node.tabIndex = -1));
      let ah = f("div", "lg-layer", this.node),
        ai = f("div", "lg-layer", this.node),
        aj = f("div", "lg-layer lg-layer-pass", this.node),
        ak = f("div", "lg-layer lg-layer-pass", this.node);
      this.figure = new A(ah, aj);
      let al = L.title;
      (g(h(al.url, "lg-abs", ai, al.alt), al.x, al.y, al.w, al.h),
        (this.rows = []),
        (this.selected = null),
        (this.lastClick = { time: 0, x: 0, y: 0 }));
      let am = L.list;
      for (let an = 0; an < am.slots; an++) {
        let ao = af[an],
          ap = am.y + an * am.rowH;
        if (!ao) {
          this.rows.push({
            role: null,
            ..._(ai, "create", "Tạo Nhân Vật", ap, am, () => ag.onCreate()),
          });
          continue;
        }
        let aq = aa(ao.party),
          ar = { role: ao, ..._(ai, aq.key, aq.name, ap, am, () => {}) },
          as = g(f("div", "lg-role-text", ar.node), am.textX, am.textY);
        ((as.textContent = "Lv" + ao.level + "   " + ao.name),
          ar.node.addEventListener("click", (at) => this.onRowClick(ar, at)),
          this.rows.push(ar));
      }
      ((this.recoverBtn = n(L.recover, "lg-abs lg-layer-hit", ak, () => ag.onRecover())),
        (this.enterBtn = n(L.enter, "lg-abs lg-layer-hit", ak, () => this.enter())),
        (this.removeBtn = n(L.remove, "lg-abs lg-layer-hit", ak, () => {
          this.selected && ag.onDelete(this.selected.role);
        })),
        this.node.addEventListener("keyup", (at) => {
          at.key === "Enter" && this.enter();
        }),
        this.select(this.rows[0]));
    }
    ["onRowClick"](ae, af) {
      let ag = af.clientX || 0,
        ah = af.clientY || 0,
        ai = this.now(),
        aj = this.lastClick;
      if (
        this.selected === ae &&
        ai - aj.time < L.doubleClickMs &&
        Math.abs(aj.x - ag) < L.doubleClickPx &&
        Math.abs(aj.y - ah) < L.doubleClickPx
      ) {
        this.enter();
        return;
      }
      ((this.lastClick = { time: ai, x: ag, y: ah }), this.select(ae));
    }
    ["select"](ae) {
      if (!(!ae || !ae.role)) {
        this.selected = ae;
        for (let af of this.rows) af.setSelected(af === ae);
        this.figure.show(ae.role.party);
      }
    }
    ["enter"]() {
      this.selected && this.handlers.onEnter(this.selected.role);
    }
    ["focus"]() {
      this.node.focus();
    }
    ["destroy"]() {
      (this.figure.stop(), this.node.remove());
    }
  },
  Q = class {
    constructor(ae, af) {
      ((this.handlers = af), (this.node = f("div", "lg-panel lg-create", ae)));
      let ag = f("div", "lg-layer", this.node),
        ah = f("div", "lg-layer", this.node),
        ai = f("div", "lg-layer lg-layer-pass", this.node);
      ((this.figure = new A(ag, ai)),
        g(
          h(a0.title.url, "lg-abs", ah, a0.title.alt),
          a0.title.x,
          a0.title.y,
          a0.title.w,
          a0.title.h,
        ),
        (this.rows = a9.map((am, an) => {
          let ao = _(ah, am.key, am.name, a0.list.y + an * a0.list.rowH, a0.list, () =>
            this.pickParty(am),
          );
          return { party: am, ...ao };
        })));
      let aj = a0.headTitle;
      (g(h(aj.url, "lg-abs", ah, aj.alt), aj.x, aj.y, aj.w, aj.h),
        (this.headBox = f("div", "lg-layer", ah)));
      let ak = a0.headFrame;
      ((this.headFrame = f("div", "lg-abs lg-head-frame", ah)),
        i(this.headFrame, ak.url, ak.slice),
        (this.headImgs = []));
      for (let am = 0; am < ac; am++) {
        let an = a0.heads,
          ao = am % an.cols,
          ap = Math.floor(am / an.cols),
          aq = g(
            f("img", "lg-abs lg-head", this.headBox),
            an.x + an.pad + ao * an.step,
            an.y + an.pad + ap * an.step,
            an.size,
            an.size,
          );
        ((aq.alt = ""),
          (aq.draggable = !1),
          aq.addEventListener("click", () => this.pickHead(am, !0)),
          this.headImgs.push(aq));
      }
      let al = a0.nameBg;
      (g(h(al.url, "lg-abs", ah, "Tên nhân vật"), al.x, al.y, al.w, al.h).classList.add(
        "lg-name-bg",
      ),
        (this.nameInput = g(
          f("input", "lg-abs lg-name-input", ah),
          a0.name.x,
          a0.name.y,
          a0.name.w,
        )),
        (this.nameInput.type = "text"),
        (this.nameInput.maxLength = a0.name.maxChars),
        (this.nameInput.autocomplete = "off"),
        (this.nameInput.spellcheck = !1),
        this.nameInput.addEventListener("keyup", (ar) => {
          ar.key === "Enter" && this.submit();
        }),
        n(a0.random, "lg-abs", ah, () => af.onRandomName()),
        n(a0.ok, "lg-abs", ah, () => this.submit()),
        (this.backBtn = n(a0.back, "lg-abs", ah, () => af.onBack())),
        this.backBtn.classList.toggle("hidden", !af.canReturn),
        (this.party = null),
        (this.headIndex = 0),
        this.pickParty(a8[0]));
    }
    ["pickParty"](ae) {
      if (this.party !== ae) {
        this.party = ae;
        for (let af of this.rows) af.setSelected(af.party === ae);
        (this.headImgs.forEach((ag, ah) => {
          ag.src = s(ae.headSet, ah);
        }),
          this.pickHead(0, !1),
          this.figure.show(ae.id));
      }
    }
    ["pickHead"](ae, af) {
      this.headIndex = ae;
      let ag = a0.heads,
        ah = a0.headFrame,
        ai = ah.startX + (ae % ag.cols) * ag.step,
        aj = ah.startY + Math.floor(ae / ag.cols) * ag.step + (af ? ah.clickDy : 0);
      (g(this.headFrame, ai, aj, ah.w, ah.h),
        this.headImgs.forEach((ak, al) => ak.classList.toggle("selected", al === ae)));
    }
    ["setName"](ae) {
      this.nameInput.value = ae;
    }
    ["submit"]() {
      let ae = this.nameInput.value.normalize("NFC").trim();
      if (ae === "") {
        this.handlers.onAlert("Hãy nhập tên nhân vật!");
        return;
      }
      this.handlers.onCreate({
        name: ae,
        party: this.party.id,
        head: r(this.party.headSet, this.headIndex),
      });
    }
    ["focus"]() {
      this.nameInput.focus();
    }
    ["destroy"]() {
      (this.figure.stop(), this.node.remove());
    }
  };
function ht(ae) {
  let af = new Date(ae);
  return af.getFullYear() + "-" + (af.getMonth() + 1) + "-" + af.getDate();
}
var tt = class {
    constructor(ae, af, ag) {
      ((this.node = f("div", "lg-recover", ae)),
        (this.node.style.width = a1.w + "px"),
        (this.node.style.height = a1.h + "px"));
      let ah = f("div", "lg-recover-title", this.node);
      (i(ah, a1.title.url, a1.title.slice),
        (f("span", "lg-recover-title-text", ah).textContent = "Phục hồi nhân vật"));
      let ai = a1.close,
        aj = n(ai, "lg-recover-close", this.node, () => ag.onClose());
      ((aj.style.width = ai.w + "px"), (aj.style.height = ai.h + "px"));
      let ak = f("div", "lg-recover-canvas", this.node);
      i(ak, a1.canvas.url, a1.canvas.slice);
      let al = f("div", "lg-recover-body", this.node);
      (i(g(f("div", "lg-abs lg-box", al), 6, 2, 228, 222), a1.box.url, a1.box.slice),
        i(g(f("div", "lg-abs lg-box", al), 6, 223, 228, 75), a1.box.url, a1.box.slice));
      for (let [ap, aq] of [
        ["Tên người chơi", 22],
        ["Cấp", 103],
        ["Xóa thời gian", 160],
      ])
        g(f("div", "lg-abs lg-recover-head", al), aq, 5).textContent = ap;
      let am = a1.list;
      ((this.viewport = g(f("div", "lg-abs lg-recover-list", al), am.x, am.y, am.w, am.h)),
        (this.list = f("div", "lg-scroll-content", this.viewport)),
        (this.rows = []),
        (this.selected = null));
      for (let ar of af) {
        let as = f("div", "lg-recover-row", this.list);
        as.style.height = a1.row.h + "px";
        let at = f("div", "lg-recover-row-bg", as);
        (i(at, a1.row.tile, a1.row.slice),
          (g(f("div", "lg-abs lg-recover-name", as), 2, 5).textContent = ar.name),
          (g(f("div", "lg-abs lg-recover-cell", as), 95, 5).textContent = String(ar.level)),
          (g(f("div", "lg-abs lg-recover-cell", as), 145, 5).textContent = ht(ar.deletedAt)));
        let au = { role: ar, row: as, bg: at, hover: !1 };
        (this.rows.push(au),
          as.addEventListener("mouseenter", () => {
            ((au.hover = !0), this.paint(au));
          }),
          as.addEventListener("mouseleave", () => {
            ((au.hover = !1), this.paint(au));
          }),
          as.addEventListener("click", () => {
            this.scroll.dragged() || this.select(au);
          }));
      }
      let an = g(f("div", "lg-abs lg-recover-note", al), 10, 225, 222);
      ((f("div", "", an).textContent = "Thông báo: "),
        (f("div", "", an).textContent =
          "Người chơi có thể khôi phục nhân vật bị xóa trong 30 ngày."));
      let ao = o("Xác định phục hồi", a4, al, () => {
        this.selected && ag.onRestore(this.selected.role);
      });
      (ao.classList.add("lg-abs", "lg-recover-ok"),
        g(ao, 82, 273),
        (this.okBtn = ao),
        (this.scroll = new d(al, this.viewport, this.list, {
          x: am.scrollX,
          y: am.y,
          height: am.h,
        })),
        this.scroll.update(this.rows.length * a1.row.h),
        this.scroll.enableDrag(this.viewport));
    }
    ["select"](ae) {
      let af = this.selected;
      ((this.selected = ae), af && this.paint(af), this.paint(ae));
    }
    ["paint"](ae) {
      let af = ae === this.selected ? a1.row.select : ae.hover ? a1.row.over : a1.row.tile;
      ((ae.bg.style.borderImageSource = 'url("' + af + "\x22)"),
        ae.row.classList.toggle("selected", ae === this.selected));
    }
    ["destroy"]() {
      (this.scroll.destroy(), this.node.remove());
    }
  },
  rt = 30000,
  M = {},
  S = [],
  yt = {
    dat(ae, af) {
      ((M[ae] = af), (S = S.filter((ag) => ag.ten !== ae || (ag.xong(), !1))));
    },
    get hoi() {
      return M.hoi || null;
    },
    lay(ae, af) {
      return M[ae] || typeof document > "u" || !document.documentElement || !ad()
        ? M[ae] || af
        : new Promise((ag) => {
            let ah = { ten: ae, xong: () => ag(M[ae] || af) };
            (S.push(ah),
              setTimeout(() => {
                ((S = S.filter((ai) => ai !== ah)), ag(M[ae] || af));
              }, rt));
          });
    },
  };
export {
  A as a,
  et as b,
  vt as c,
  ot as d,
  j as e,
  q as f,
  J as g,
  Q as h,
  ht as i,
  tt as j,
  yt as k,
};
