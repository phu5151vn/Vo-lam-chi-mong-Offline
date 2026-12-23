import { a as e, e as g, g as i } from "./chunk-UVAPVEH3.js";
import { a as j } from "./chunk-Q5AQQHQ5.js";
import { a as l, b as n } from "./chunk-TALRHGFH.js";
import { a as o } from "./chunk-KWP3NJEU.js";
import { d as p } from "./chunk-77CHULEZ.js";
import { J as r } from "./chunk-NOBUJN2N.js";
import { a as s } from "./chunk-R5MHLD4X.js";
import { f as t } from "./chunk-QFW2SN56.js";
var q = 3020,
  k = 3021,
  C = 3022,
  E = 3023,
  P = 3024,
  I = 3025,
  T = 3026;
Object.assign(r, {
  [q]: "S.PartyChangeOpen",
  [k]: "C.PartyChange",
  [C]: "S.PartyChangeResult",
  [E]: "C.PartyEquipInfo",
  [P]: "S.PartyEquipInfo",
  [I]: "C.PartyEquipChange",
  [T]: "S.PartyEquipResult",
});
var v = 62,
  y = 40826,
  m = ["", "Thiếu Lâm", "Toàn Chân", "Cổ Mộ", "Đào Hoa", "Bạch Đà", "Minh Giáo"];
function A(z) {
  let D = z.u8(),
    G = z.u8(),
    H = [];
  for (let J = 0; J < G && !z.bad; J++) H.push({ party: z.u8(), open: z.u8() === 1 });
  return z.bad ? null : { party: D, list: H };
}
function M(z) {
  let D = {
    slot: z.i16(),
    id: z.i32(),
    party: z.u8(),
    next: z.i32(),
    material: z.i32(),
    count: z.i32(),
    copper: z.u32(),
    rate: z.u16(),
  };
  return z.bad ? null : D;
}
var h = Object.freeze({
    title: "Đổi môn phái",
    pick: "Chọn môn phái cần đổi!",
    same: "Chú ý: Không thể đổi cùng 1 môn phái",
    ok: "Đồng ý đổi",
    intro: "Giới thiệu",
    introTip:
      "Sau khi đồng ý đổi sẽ trừ 1 Bùa Đổi Môn Phái để đổi sang môn phái mới.\nTrang bị có thể tìm Lôi Đại Thiết ở Tương Dương để đổi môn phái.",
    closed: "Môn phái này chưa mở",
    ask: (z) => "Bạn chắc chắn muốn đổi sang " + z + "?",
    askNote:
      "Chú ý: Sau khi đổi, toàn bộ kỹ năng hiện tại được chuyển đổi miễn phí, cấp võ học không thay đổi.",
    yes: "Đồng ý",
    no: "Để suy nghĩ",
    eqTop: "Trang bị cấp 60 trở lên có thể đổi môn phái!",
    eqGuide: "Hãy chọn trang bị môn phái muốn đổi!",
    eqPut: "Đặt trang bị",
    eqTake: "Lấy ra",
    eqStart: "Chuyển đổi",
    eqNoParty: "Hãy chọn môn phái muốn đổi",
    eqBag: "Hãy đặt vật phẩm trong hành trang",
    eqNotEquip: "Vật phẩm đặt vào không phải trang bị",
    eqCost: (z, D, G, H) =>
      "Tốn Đồng: " +
      z +
      "<br>Tốn: " +
      D +
      "\x20X" +
      G +
      "<br>Tỷ lệ thành công: " +
      H +
      "%<br><font color='" +
      e.red +
      "'>Chú ý: Thuộc tính trang bị được giữ nguyên.</font>",
  }),
  w = 2,
  _ = class extends j {
    constructor(z, D) {
      (super(z, {
        className: "pc-party",
        title: h.title,
        skin: "panel-btn",
        onClose: () => this.select(0),
      }),
        (this.deps = D),
        (this.list = []),
        (this.current = 0),
        (this.selected = 0));
      let G = this.body;
      (G.append(l("div", "pc-party-pick", h.pick)),
        (this.cols = [0, 1, 2].map((J) => {
          let K = n("pc-party-col", "", "", () => this.onCol(J));
          return ((K.style.left = 10 + 234 * J + "px"), G.append(K), K);
        })),
        G.append(l("div", "pc-party-same", h.same)),
        (this.okBtn = n("it-btn2 pc-party-ok", h.ok, "", () => this.onOk())),
        (this.okBtn.disabled = !0));
      let H = l("div", "pc-party-intro", h.intro);
      (p(H, h.introTip), G.append(this.okBtn, H));
    }
    ["show"](z) {
      ((this.current = z.party),
        (this.list = z.list.slice(0, 3)),
        this.cols.forEach((D, G) => {
          let H = this.list[G];
          ((D.className =
            "pc-party-col" +
            (H ? " pc-party-" + H.party : "") +
            (H && !H.open ? " pc-closed" : "")),
            (D.dataset.party = H ? String(H.party) : ""),
            D.setAttribute("aria-label", H ? m[H.party] : ""));
        }),
        this.select(0),
        this.open());
    }
    ["select"](z) {
      ((this.selected = z),
        this.cols.forEach((D) =>
          D.classList.toggle("is-sel", z !== 0 && D.dataset.party === String(z)),
        ),
        (this.okBtn.disabled = z === 0));
    }
    ["onCol"](z) {
      let D = this.list[z];
      if (D) {
        if (!D.open) {
          this.deps.notice(h.closed);
          return;
        }
        this.select(D.party);
      }
    }
    ["onOk"]() {
      let z = this.selected;
      if (z !== 0) {
        if (z === this.current) {
          this.deps.notice(h.same);
          return;
        }
        t({
          title: h.title,
          text: [h.ask(m[z]), h.askNote].join("\x0a"),
          cls: "pc-ask",
          buttons: [
            { label: h.yes, run: () => this.deps.send(z) },
            { label: h.no, cancel: !0 },
          ],
        });
      }
    }
  },
  N = class extends j {
    constructor(z, D) {
      (super(z, {
        className: "pc-equip",
        title: h.title,
        skin: "panel-btn",
        onClose: () => this.afterClose(),
      }),
        (this.deps = D),
        (this.items = D.items),
        (this.party = 0),
        (this.slot = 0),
        (this.itemId = 0),
        (this.info = null),
        (this.busy = !1));
      let G = this.body;
      (G.append(
        l("div", "pc-eq-top", h.eqTop),
        l("div", "pc-eq-guide", h.eqGuide),
        l("div", "pc-eq-box"),
      ),
        (this.partyName = l("div", "pc-eq-name")),
        G.append(this.partyName),
        (this.partyBtns = [1, 2, 3, 4, 5, 6].map((H, J) => {
          let K = n("it-btn2 pc-eq-party", m[H], "", () => this.onParty(H));
          return ((K.style.top = 80 + 24 * J + "px"), G.append(K), K);
        })),
        (this.putBtn = n("it-btn pc-eq-put", h.eqPut, "", () => this.onPut())),
        (this.fromFace = new i("pc-eq-from", this.items)),
        (this.toFace = new i("pc-eq-to", this.items)),
        (this.arrow = l("div", "pc-eq-arrow")),
        (this.matName = l("div", "pc-eq-mat-name")),
        (this.matFace = new i("pc-eq-mat", this.items)),
        (this.cost = l("div", "eq-rich pc-eq-cost")),
        (this.startBtn = n("it-btn2 pc-eq-start", h.eqStart, "", () => this.onStart())),
        G.append(
          this.putBtn,
          this.fromFace.root,
          this.arrow,
          this.toFace.root,
          this.matName,
          this.matFace.root,
          this.cost,
          this.startBtn,
        ),
        this.items.store.onChange((H) => {
          this.visible && (H === "bag" || H === "defs") && this.render();
        }));
    }
    ["open"]() {
      (super.open(), s() || this.items.bag.open(), this.render());
    }
    ["afterClose"]() {
      (this.takeOut(), (this.party = 0), (this.busy = !1), this.items.pickOnce(null));
    }
    ["takeOut"]() {
      ((this.slot = 0), (this.itemId = 0), (this.info = null), this.render());
    }
    ["onParty"](z) {
      ((this.party = z),
        (this.info = null),
        this.slot !== 0 && this.deps.ask(this.slot, this.itemId, z),
        this.render());
    }
    ["onPut"]() {
      if (this.slot !== 0) {
        (this.takeOut(), this.items.pickOnce(null));
        return;
      }
      this.items.pickOnce((z) => this.setEquip(z));
    }
    ["setEquip"](z) {
      let D = this.items.store.slots.get(z),
        G = D ? this.items.store.def(D.id) : void 0;
      if (!D || !G) {
        this.deps.notice(h.eqBag);
        return;
      }
      if (G.kind !== w) {
        this.deps.notice(h.eqNotEquip);
        return;
      }
      ((this.slot = z),
        (this.itemId = D.id),
        (this.info = null),
        this.party !== 0 && this.deps.ask(z, D.id, this.party),
        this.render());
    }
    ["onInfo"](z) {
      !this.visible ||
        z.slot !== this.slot ||
        z.id !== this.itemId ||
        z.party !== this.party ||
        ((this.info = z.next !== 0 ? z : null), this.render());
    }
    ["onResult"](z) {
      ((this.busy = !1), z ? this.close() : this.render());
    }
    ["onStart"]() {
      if (!this.busy) {
        if (this.party === 0) {
          this.deps.notice(h.eqNoParty);
          return;
        }
        if (this.slot === 0 || !this.info) {
          this.deps.notice(h.eqGuide);
          return;
        }
        ((this.busy = !0), this.deps.start(this.slot, this.itemId, this.party), this.render());
      }
    }
    ["render"]() {
      let z = this.items.store,
        D = this.slot !== 0 ? z.slots.get(this.slot) : null;
      (this.slot !== 0 &&
        (!D || D.id !== this.itemId) &&
        ((this.slot = 0), (this.itemId = 0), (this.info = null), (D = null)),
        this.partyBtns.forEach((J, K) => J.classList.toggle("is-sel", this.party === K + 1)),
        (this.partyName.textContent = this.party ? m[this.party] : ""),
        (this.putBtn.textContent = D ? h.eqTake : h.eqPut),
        this.fromFace.set(D ? z.def(D.id) : void 0, D));
      let G = this.info ? z.def(this.info.next) : void 0;
      this.toFace.set(G, G && D ? Object.assign({}, D, { id: this.info.next }) : null);
      let H = this.info ? this.info.count : 0;
      ((this.matName.textContent = z.nameOf(y) || ""),
        this.matFace.setMaterial(y, Math.max(H, 1)),
        g(
          this.cost,
          h.eqCost(
            this.info ? this.info.copper : 0,
            z.nameOf(y) || "",
            H,
            this.info ? Math.floor(this.info.rate / 100) : 0,
          ),
        ),
        (this.startBtn.disabled = this.busy || !this.info));
    }
  };
o({
  name: "partychange",
  init(z) {
    let D = z.game.items;
    if (!D) return;
    z.addStyle("css/partychange.css");
    let { socket: G, bus: H } = z,
      J = (W) => H.emit("notice", { type: 1, text: W }),
      K = new _(z.ui, { notice: J, send: (W) => G.send(k, (X) => X.u8(W)) }),
      L = (W, X, Y) => (Z) => Z.i16(W).i32(X).u8(Y),
      Q = new N(z.ui, {
        items: D,
        notice: J,
        ask: (W, X, Y) => G.send(E, L(W, X, Y)),
        start: (W, X, Y) => G.send(I, L(W, X, Y)),
      }),
      V = { party: K, equip: Q, items: D };
    ((z.game.partychange = V),
      H.on("partychange:m-noi", (W) => {
        W.api = V;
      }),
      G.on(q, (W) => {
        let X = A(W);
        X && K.show(X);
      }),
      G.on(C, (W) => {
        let X = W.u8() === 1,
          Y = W.u8();
        !W.bad && X && ((K.current = Y), K.close());
      }),
      G.on(P, (W) => {
        let X = M(W);
        X && Q.onInfo(X);
      }),
      G.on(T, (W) => {
        let X = W.u8() === 1;
        W.bad || Q.onResult(X);
      }),
      H.on("npc:function", (W) => {
        !W || W.handled || W.func !== v || ((W.handled = !0), Q.open());
      }),
      H.on("net:state", ({ state: W }) => {
        W === "closed" && (K.close(), Q.close());
      }),
      H.emit("partychange:ready", V));
  },
});
export { y as a, m as b, h as c };
