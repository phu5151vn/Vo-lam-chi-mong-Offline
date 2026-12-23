import { a as e } from "./chunk-VJNV44KA.js";
import {
  $ as f,
  B as h,
  C as i,
  E as n,
  F as o,
  G as s,
  H as t,
  I as a0,
  J as a1,
  K as a2,
  L as a3,
  M as a4,
  N as a5,
  Y as a6,
  a as a7,
  b as a8,
  c as a9,
  d as aa,
  e as ab,
  f as ac,
  g as ad,
  h as ae,
  j as af,
  k as ag,
  l as ah,
  m as ai,
  n as aj,
  o as ak,
  p as al,
  q as am,
  r as an,
  s as ao,
  t as ap,
  u as aq,
  v as ar,
  w as as,
  x as au,
  y as av,
} from "./chunk-QMGGJAR7.js";
import { J as aw } from "./chunk-NOBUJN2N.js";
var et = 5,
  it = 22,
  ot = 25,
  nt = 21,
  ht = 31,
  ct = 3000,
  dt = 3000;
function ut(ax) {
  let ay = {
    id: ax.i32(),
    kind: ax.u8(),
    limitGrade: ax.u16(),
    name: ax.str(),
    party: ax.u8(),
    position: ax.i32(),
    attack: ax.f64(),
    defence: ax.f64(),
    crit: ax.f64(),
    dodge: ax.f64(),
    attackSpeed: ax.i32(),
    moveSpeed: ax.i32(),
    hp: ax.f64(),
    mp: ax.f64(),
    sp: ax.i32(),
    icon: ax.i32(),
    iconBig: ax.i32(),
    model: ax.i32(),
    coolingTime: ax.i32(),
    publicType: ax.u8(),
    publicTime: ax.i32(),
    stack: ax.i32(),
    buyPrice: ax.i32(),
    salePrice: ax.i32(),
    flags: ax.u8(),
    durability: ax.i32(),
    drugType: ax.u16(),
    drugValue: ax.i32(),
    optMax: [],
  };
  for (let az = 0; az < 7; az++) ay.optMax.push(ax.i32());
  return ay;
}
function bt(ax, ay, az) {
  if (ax.left <= 0) return;
  let aA = { husband: ax.str(), wife: ax.str(), at: ax.f64() },
    aB = ay.find((aC) => aC.slot === az);
  aB && !ax.bad && aA.husband !== "" && (aB.couple = aA);
}
function A(ax, ay) {
  if (!(ax.bad || ax.left <= 0))
    for (let az = ax.u16(); az > 0 && !ax.bad; az--) {
      let aA = ax.i16(),
        aB = { husband: ax.str(), wife: ax.str(), at: ax.f64() },
        aC = ay(aA);
      aC && !ax.bad && (aC.couple = aB);
    }
}
function T(ax) {
  let ay = ax.i16(),
    az = ax.i32(),
    aA = ax.i32(),
    aB = ax.u8(),
    aC = ax.u8(),
    aD = {
      slot: ay,
      id: az,
      count: aA,
      quality: aB,
      bind: (aC & 1) !== 0,
      dur: ax.i32(),
      innate: ax.u8(),
      stars: [],
      opts: [],
    };
  aC & a3 && (aD.gemTop = !0);
  for (let aF = ax.u8(); aF > 0 && !ax.bad; aF--) aD.stars.push(ax.u8());
  for (let aG = ax.u8(); aG > 0 && !ax.bad; aG--) aD.opts.push({ type: ax.u8(), val: ax.i32() });
  ((aD.durMax = ax.i32()), (aD.gems = []));
  for (let aH = ax.u8(); aH > 0 && !ax.bad; aH--)
    aD.gems.push({ id: ax.i32(), type: ax.u8(), val: ax.i32() });
  let aE = ax.u8();
  if (
    ((aD.cvType = aE & ~(a4 | a5)),
    aE & a4 && (aD.chienhon = !0),
    aE & a5 && (aD.gemLock = !0),
    (aD.cvVal = ax.u8()),
    (aD.ascend = ax.u8()),
    aC & n)
  ) {
    aD.amulet = { skill: ax.i32(), level: ax.u8(), relics: [] };
    for (let aI = ax.u8(); aI > 0 && !ax.bad; aI--)
      aD.amulet.relics.push({ id: ax.i32(), skill: ax.i32(), level: ax.u8() });
  }
  if (
    (aC & o &&
      ((aD.hammer = ax.u8()),
      (aD.hammerMult = ax.u8()),
      (aD.hammerMax = ax.u8()),
      (aD.star11 = ax.u8() === 1)),
    aC & s && (aD.orange = { type: ax.u8(), val: ax.i32() }),
    aC & t)
  ) {
    ((aD.skillAppend = ax.u8()), (aD.hidden = []));
    for (let aJ = ax.u8(); aJ > 0 && !ax.bad; aJ--)
      aD.hidden.push({ type: ax.u8(), val: ax.i32(), on: ax.u8() === 1 });
  }
  return (
    aC & a0 && ((aD.holes = ax.u8()), (aD.holeMax = ax.u8())),
    aC & a1 && ((aD.timed = !0), (aD.expire = ax.f64())),
    aD
  );
}
var Mt = "Tháo Xá Lợi trước khi huỷ",
  St = "Tháo Xá Lợi trước khi bán",
  at = "Trang bị đã khảm Chiến Hồn,<br>hãy tháo ra rồi mới thao tác.",
  ft = "Trang bị đã khảm bảo thạch và Chiến Hồn,<br>hãy tháo ra rồi mới thao tác.";
function L(ax) {
  return !!ax.amulet && Array.isArray(ax.amulet.relics) && ax.amulet.relics.length > 0;
}
function I(ax) {
  return Array.isArray(ax.gems) && ax.gems.length > 0 && ax.gemLock !== !0;
}
function lt(ax) {
  return I(ax) || ax.chienhon === !0 || L(ax);
}
var pt = 2500;
function kt(ax) {
  return a2(ax) ? ax.chienhon === !0 || L(ax) : lt(ax);
}
function Ot(ax) {
  return a2(ax) && I(ax);
}
function At(ax, ay) {
  if (L(ax)) return ay;
  if (ax.chienhon === !0) return I(ax) ? ft : at;
}
function l(ax) {
  return (
    (ax >= ad && ax <= ae) ||
    ax === af ||
    ax === ag ||
    ax === ai ||
    ax === aj ||
    ax === ah ||
    (ax >= al && ax <= am) ||
    (ax >= an && ax <= ao) ||
    (ax >= ap && ax <= aq) ||
    (ax >= ar && ax <= as)
  );
}
function rt(ax) {
  return ax.kind === i && ax.position >= nt && ax.position <= ht;
}
var st = class {
  constructor(ax, ay) {
    ((this.socket = ax),
      (this.bus = ay),
      (this.defs = new Map()),
      (this.descs = new Map()),
      (this.descAsked = new Map()),
      (this.defAsked = new Map()),
      (this.defQueue = []),
      (this.defTimer = 0),
      (this.defSentAt = -1000000000),
      (this.slots = new Map()),
      (this.touched = new Map()),
      (this.pages = 1),
      (this.expandCosts = new Map()),
      (this.copper = 0),
      (this.level = 1),
      (this.sex = 0),
      (this.party = 0),
      (this.cooldowns = new Map()),
      (this.shop = null),
      (this.weaponLook = 0),
      (this.cross = new Map()),
      (this.crossInBag = !1),
      (this.listeners = []));
    for (let [az, aA] of Object.entries(a7)) aw[aA] = "S.Item" + az;
    for (let [aB, aC] of Object.entries(a8)) aw[aC] = "C.Item" + aB;
    (this.bindPackets(),
      ay.on("self:attr", (aD) => {
        let aE = Number(aD.copper) || 0,
          aF = aD.level || 1;
        (aE !== this.copper || aF !== this.level) &&
          ((this.copper = aE), (this.level = aF), this.emit("self"));
      }),
      ay.on("self:info", (aD) => {
        ((this.sex = aD.sex), (this.party = 0), this.emit("self"));
      }),
      ay.on("attr:info", (aD) => {
        aD && this.party !== aD.party && ((this.party = aD.party), this.emit("self"));
      }),
      ay.on("net:state", ({ state: aD }) => {
        aD === "closed" && this.shop && ((this.shop = null), this.emit("shop"));
      }));
  }
  ["onChange"](ax) {
    this.listeners.push(ax);
  }
  ["emit"](ax, ay) {
    for (let az of this.listeners) az(ax, ay);
  }
  ["resetSession"]() {
    (this.slots.clear(),
      this.cooldowns.clear(),
      this.descAsked.clear(),
      this.defAsked.clear(),
      (this.pages = 1),
      (this.weaponLook = 0),
      (this.shop = null),
      this.emit("shop"),
      this.emit("bag"),
      this.emit("body"));
  }
  ["bindPackets"]() {
    let ax = this.socket;
    (ax.on(a7.Defs, (ay) => {
      for (let az = ay.u16(); az > 0 && !ay.bad; az--) {
        let aA = ut(ay);
        ay.bad || this.defs.set(aA.id, aA);
      }
      this.emit("defs");
    }),
      ax.on(a7.List, (ay) => {
        let az = ay.u8(),
          aA = ay.u8(),
          aB = az === ab,
          aC = new Map();
        for (let aD of [...this.slots.keys()])
          l(aD) === aB && (aC.set(aD, this.slots.get(aD)), this.slots.delete(aD));
        for (let aE = ay.u16(); aE > 0 && !ay.bad; aE--) {
          let aF = T(ay);
          ay.bad || (this.noteReplaced(aC.get(aF.slot), aF), this.slots.set(aF.slot, aF));
        }
        (A(ay, (aG) => this.slots.get(aG)),
          az === ac ? ((this.pages = Math.max(1, aA)), this.emit("bag")) : this.emit("body"));
      }),
      ax.on(a7.Update, (ay) => {
        let az = !1,
          aA = !1,
          aB = [];
        for (let aC = ay.u16(); aC > 0 && !ay.bad; aC--) {
          let aD = T(ay);
          if (ay.bad) break;
          let aE = this.slots.get(aD.slot);
          if (
            (!l(aD.slot) && !this.slots.has(aD.slot) && aB.push(aD),
            this.noteReplaced(aE, aD),
            this.slots.set(aD.slot, aD),
            this.bus && aE && aE.id === aD.id && aE.dur > 0 && aD.dur === 0 && aD.durMax > 0)
          ) {
            let aF = e["Item_MsgReceivedProxy#耐久度为0"].replace("$0", () => this.nameOf(aD.id));
            (this.bus.emit("notice", { type: it, text: aF }),
              this.bus.emit("notice", { type: et, text: aF }));
          }
          l(aD.slot) ? (aA = !0) : (az = !0);
        }
        (A(ay, (aG) => this.slots.get(aG)),
          this.emitSlots(az, aA),
          aB.length > 0 && this.emit("added", aB));
      }),
      ax.on(a7.WeaponLook, (ay) => {
        let az = ay.i32();
        !ay.bad && az !== this.weaponLook && ((this.weaponLook = az), this.emit("body"));
      }),
      ax.on(a7.Remove, (ay) => {
        let az = !1,
          aA = !1,
          aB = [];
        for (let aC = ay.u16(); aC > 0 && !ay.bad; aC--) {
          let aD = ay.i16(),
            aE = this.slots.get(aD);
          (aE && aB.push(aE), this.slots.delete(aD), l(aD) ? (aA = !0) : (az = !0));
        }
        (this.emitSlots(az, aA), aB.length > 0 && this.emit("removed", aB));
      }),
      ax.on(a7.Gain, (ay) => {
        let az = { id: ay.i32(), count: ay.i32(), source: ay.u8() };
        if (
          (this.emit("gain", az),
          this.bus.emit("item:gain", {
            id: az.id,
            count: az.count,
            source: az.source,
            name: az.id === h ? "Đồng" : this.nameOf(az.id),
          }),
          az.id !== h && az.count > 0 && az.source !== f && this.bus)
        ) {
          let aA = e["Item_MsgReceivedProxy#获得新物品"]
            .replace("$0", () => String(az.count))
            .replace("$1", () => this.nameOf(az.id));
          this.bus.emit("notice", { type: et, text: aA });
        }
      }),
      ax.on(a7.Cooldown, (ay) => {
        let az = Date.now();
        for (let aA = ay.u8(); aA > 0 && !ay.bad; aA--) {
          let aB = ay.i32(),
            aC = ay.i32();
          aC > 0 && this.cooldowns.set(aB, { until: az + aC, total: aC });
        }
        this.emit("cooldown");
      }),
      ax.on(a7.ShopList, (ay) => {
        let az = { npcId: ay.i32(), shopType: ay.u8(), items: [] };
        for (let aA = ay.u16(); aA > 0 && !ay.bad; aA--)
          az.items.push({ id: ay.i32(), price: ay.i32() });
        ((this.shop = az), this.emit("shop"));
      }),
      ax.on(a7.ShopDone, (ay) => {
        let az = { op: ay.u8(), id: ay.i32(), count: ay.i32(), copper: ay.f64() };
        if (ay.bad) return;
        this.emit("shopDone", az);
        let aA =
          az.op === 1
            ? "Item_MsgReceivedProxy#购买物品"
            : az.op === 2
              ? "Item_MsgReceivedProxy#出售物品"
              : "";
        if (aA && this.bus) {
          let aB = [this.nameOf(az.id), String(az.count), String(Math.round(az.copper))],
            aC = e[aA].replace(/\$(\d)/g, (aD, aE) => aB[Number(aE)] ?? aD);
          this.bus.emit("notice", { type: ot, text: aC });
        }
      }),
      ax.on(a7.BagPages, (ay) => {
        ((this.pages = Math.max(1, ay.u8())), this.emit("bag"));
      }),
      ax.on(a7.DefMore, (ay) => {
        let az = !1,
          aA = [];
        for (let aB = ay.u16(); aB > 0 && !ay.bad; aB--) {
          let aC = ay.i32(),
            aD = ay.u16(),
            aE = this.defs.get(aC);
          (aA.push(aE), aE && !ay.bad && ((aE.grade = aD), (az = !0)));
        }
        if (!ay.bad && ay.left >= aA.length)
          for (let aF of aA) {
            let aG = ay.u8();
            aF && (aF.quality = aG);
          }
        for (let aH of aA) {
          if (ay.bad || ay.left === 0) break;
          let aI = [];
          for (let aL = ay.u8(); aL > 0 && !ay.bad; aL--) aI.push(ay.u8());
          let aJ = [];
          for (let aM = ay.u8(); aM > 0 && !ay.bad; aM--) aJ.push({ type: ay.u8(), val: ay.i32() });
          let aK = [];
          for (let aN = ay.u8(); aN > 0 && !ay.bad; aN--)
            aK.push({ type: ay.u8(), val: ay.i32(), on: !1 });
          aH && !ay.bad && ((aH.presetStars = aI), (aH.presetOpts = aJ), (aH.presetHidden = aK));
        }
        az && this.emit("defs");
      }),
      ax.on(a7.DefMenu, (ay) => {
        let az = !1;
        for (let aA = ay.u16(); aA > 0 && !ay.bad; aA--) {
          let aB = ay.i32(),
            aC = ay.u16(),
            aD = this.defs.get(aB);
          aD && !ay.bad && ((aD.menu = aC), (az = !0));
        }
        az && this.emit("defs");
      }),
      ax.on(a7.Peek, (ay) => {
        let az = ay.u32(),
          aA = ay.i16(),
          aB = ay.i32(),
          aC = ay.u8() === 1,
          aD = aC ? ay.str() : "",
          aE = aC ? T(ay) : null,
          aF = aC && ay.left > 0 && ay.u8() === 1;
        (A(ay, () => aE),
          ay.bad ||
            this.emit("peek", { role: az, slot: aA, id: aB, inst: aE, owner: aD, copied: aF }));
      }),
      ax.on(a7.ExpandCosts, (ay) => {
        let az = new Map();
        for (let aA = ay.u8(); aA > 0 && !ay.bad; aA--) {
          let aB = ay.u8();
          az.set(aB, { itemId: ay.i32(), count: ay.i32() });
        }
        ay.bad || ((this.expandCosts = az), this.emit("expand"));
      }),
      ax.on(a7.Desc, (ay) => {
        let az = ay.i32();
        (this.descs.set(az, ay.str()), this.emit("desc", az));
      }));
  }
  ["emitSlots"](ax, ay) {
    (ax && this.emit("bag"), ay && this.emit("body"));
  }
  ["def"](ax) {
    return this.defs.get(ax);
  }
  ["nameOf"](ax) {
    let ay = this.defs.get(ax);
    return ay ? ay.name : "Vật phẩm " + ax;
  }
  ["iconOf"](ax) {
    let ay = this.defs.get(ax);
    return ay ? ay.icon : 0;
  }
  ["pageStart"](ax) {
    return au + ax * av;
  }
  ["freeSlots"]() {
    let ax = 0;
    for (let ay of this.slots.keys()) l(ay) || ax++;
    return this.pages * av - ax;
  }
  ["countOf"](ax) {
    let ay = 0;
    for (let az of this.slots.values()) az.id === ax && !l(az.slot) && (ay += az.count);
    return ay;
  }
  ["setCross"](ax) {
    let ay = new Map();
    for (let aA of ax || []) ay.set(aA.id, (ay.get(aA.id) || 0) + aA.count);
    let az = ay.size === this.cross.size && [...ay].every(([aB, aC]) => this.cross.get(aB) === aC);
    ((this.cross = ay), az || this.emit("cross"));
  }
  ["setCrossInBag"](ax) {
    this.crossInBag !== !!ax && ((this.crossInBag = !!ax), this.emit("cross"));
  }
  ["quickCountOf"](ax) {
    return this.countOf(ax) + (this.crossInBag ? 0 : this.cross.get(ax) || 0);
  }
  ["cooldownLeft"](ax, ay = Date.now()) {
    let az = this.cooldowns.get(ax);
    return az ? (az.until <= ay ? (this.cooldowns.delete(ax), 0) : az.until - ay) : 0;
  }
  ["desc"](ax) {
    let ay = this.defs.get(ax);
    if (!ay || !(ay.flags & a6)) return "";
    let az = this.descs.get(ax);
    if (az !== void 0) return az;
    let aA = Date.now(),
      aB = this.descAsked.get(ax);
    return (
      (aB === void 0 || aA - aB > ct) &&
        (this.descAsked.set(ax, aA), this.socket.send(a8.Desc, (aC) => aC.i32(ax))),
      null
    );
  }
  ["activate"](ax) {
    let ay = this.slots.get(ax);
    if (!ay || l(ax)) return;
    let az = this.defs.get(ay.id);
    az && az.kind === i ? (rt(az) ? this.equipMount(ax) : this.equip(ax)) : this.use(ax, 1);
  }
  ["equipMount"](ax) {
    let ay = this.slots.get(ax),
      az = ay ? this.defs.get(ay.id) : void 0;
    if (!ay || !az) return;
    let aA = { slot: ax, inst: ay, def: az, handled: !1 };
    (this.bus && typeof this.bus.emit == "function" && this.bus.emit("item:mount-equip", aA),
      aA.handled || this.equip(ax));
  }
  ["use"](ax, ay = 1) {
    let az = this.slots.get(ax);
    az && this.socket.send(a8.Use, (aA) => aA.i32(az.id).i16(ax).i32(ay));
  }
  ["equip"](ax) {
    this.socket.send(a8.Move, (ay) => ay.i16(ax).u8(ab).i16(0));
  }
  ["unequip"](ax, ay = 0) {
    this.socket.send(a8.Move, (az) => az.i16(ax).u8(ac).i16(ay));
  }
  ["noteReplaced"](ax, ay) {
    ax && ax.id !== ay.id && !l(ay.slot) && this.touch(ay.slot);
  }
  ["touch"](ax, ay = Date.now()) {
    this.touched.set(ax, ay);
  }
  ["touchedRecently"](ax, ay = Date.now()) {
    let az = this.touched.get(ax);
    return az !== void 0 && ay - az < pt;
  }
  ["move"](ax, ay) {
    ax !== ay &&
      (this.touch(ax),
      this.touch(ay),
      this.socket.send(a8.Move, (az) => az.i16(ax).u8(ac).i16(ay)));
  }
  ["weaponLookId"]() {
    return this.weaponLook || 0;
  }
  ["weaponLookSlots"]() {
    return ak.filter((ax) => this.slots.has(ax));
  }
  ["shownWeaponSlot"]() {
    let ax = this.weaponLookSlots(),
      ay = this.weaponLookId();
    return ax.find((az) => this.slots.get(az).id === ay) || ax[0] || 0;
  }
  ["selectWeaponLook"](ax) {
    this.socket.send(a8.WeaponLook, (ay) => ay.i32(ax));
  }
  ["destroy"](ax) {
    this.socket.send(a8.Destroy, (ay) => ay.i16(ax));
  }
  ["peek"](ax, ay, az) {
    this.socket.send(a8.Peek, (aA) => aA.u32(ax).i16(ay).i32(az));
  }
  ["askDefs"](ax) {
    let ay = Date.now();
    for (let az of ax) {
      let aA = Math.trunc(Number(az));
      if (!aA || aA > 2147483647 || aA < -2147483648 || this.defs.has(aA)) continue;
      let aB = this.defAsked.get(aA);
      (aB !== void 0 && ay - aB < dt) || (this.defAsked.set(aA, ay), this.defQueue.push(aA));
    }
    this.scheduleDefAsk();
  }
  ["scheduleDefAsk"]() {
    if (this.defTimer || this.defQueue.length === 0) return;
    let ax = Math.max(0, this.defSentAt + aa - Date.now());
    this.defTimer = setTimeout(() => {
      this.defTimer = 0;
      let ay = this.defQueue.splice(0, a9).filter((az) => !this.defs.has(az));
      (ay.length > 0 &&
        ((this.defSentAt = Date.now()),
        this.socket.send(a8.DefAsk, (az) => {
          az.u8(ay.length);
          for (let aA of ay) az.i32(aA);
        })),
        this.scheduleDefAsk());
    }, ax);
  }
  ["split"](ax, ay) {
    this.socket.send(a8.Split, (az) => az.i16(ax).i32(ay));
  }
  ["sort"]() {
    this.socket.send(a8.BagSort);
  }
  ["expand"]() {
    this.socket.send(a8.BagExpand);
  }
  ["openShop"](ax) {
    this.socket.send(a8.ShopOpen, (ay) => ay.i32(ax));
  }
  ["closeShop"]() {
    this.shop && ((this.shop = null), this.emit("shop"));
  }
  ["buy"](ax, ay) {
    if (this.shop) {
      let az = this.shop.npcId;
      this.socket.send(a8.ShopBuy, (aA) => aA.i32(az).i32(ax).i32(ay));
    }
  }
  ["sell"](ax, ay) {
    let az = this.slots.get(ax);
    if (this.shop && az) {
      let aA = this.shop.npcId;
      this.socket.send(a8.ShopSell, (aB) => aB.i32(aA).i32(az.id).i32(ay).i16(ax));
    }
  }
};
export {
  bt as a,
  A as b,
  T as c,
  Mt as d,
  St as e,
  at as f,
  L as g,
  lt as h,
  kt as i,
  Ot as j,
  At as k,
  l,
  st as m,
};
