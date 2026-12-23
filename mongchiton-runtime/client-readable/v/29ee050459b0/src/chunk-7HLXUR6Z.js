import { b as g, c as j } from "./chunk-NYNBJRZB.js";
var u = Object.freeze({
    随身摊位: "Bán hàng",
    看摊: "Xem hàng",
    摊位列表: "Mua hàng",
    出售中的物品: "Vật phẩm đang bán",
    查看他人摊位: "Xem hàng",
    请输入摊位名字: "Nhập tên gian hàng",
    修改: "Sửa",
    购买: "Mua",
    物品上架: "Bày bán",
    物品购买: "Mua vật phẩm",
    数量: "SL",
    总价: "Tổng giá",
    出售记录: "Nhật ký bán",
    随身摊位列表: "Danh sách cửa hàng",
    按物品名称: "Tên vật phẩm",
    按坐骑名称: "Tên thú cưỡi",
    按出售人名称: "Tên người bán",
    搜索: "Tìm",
    首页: "Đầu",
    尾页: "Cuối",
    刷新: "Mới",
    查看摊位: "Xem hàng",
    查看信息: "Xem tin",
    总数: "Tổng",
    请输入关键字: "Nhập từ khóa",
    "在售物品已经达到上限10件，请先下架部分货物!": "Bày bán đã đạt giới hạn 10 món!",
    无: "(không)",
    "PlayerShopItemCanvas#物品上架": "Bày bán",
    "PlayerShopItemCanvas#物品下架": "Cất hàng",
    "PlayerShopItemBuyPopWindow#物品名称": "Tên vật phẩm",
    "PlayerShopItemShowPopWindow#上架": "Bán",
    "PlayerShopItemShowPopWindow#请输入物品总价": "<font color='$0'>Hãy nhập tổng giá!</font>",
    "PlayerShopItemShowPopWindow#物品总价不能为":
      "<font color='$0'>Tổng giá vật phẩm không được là 0!</font>",
    "PlayerShopListPanel#摊位列表信息":
      "　  STT　       　  　Tên　　　        　Người bán　      　Cấp　　Số hàng         Số thú",
    "PlayerShopListPanel#摊位列表搜索":
      "Tìm nhanh:                                        Từ khóa: ",
    "Item_MsgReceivedProxy#挂售信息": "$0 mua [$1], nhận được $2 đồng và $3 tpoint",
  }),
  S = Object.freeze({ List: 2120, Remove: 2121, Name: 2122, View: 2123, Buy: 2124, Market: 2125 }),
  f = Object.freeze({ Mine: 2140, View: 2141, Market: 2142, Sold: 2143 }),
  r = 10,
  d = 20,
  T = 991401,
  L = 18,
  w = 12,
  b = Object.freeze({ Seller: 0, Item: 1, Soul: 2, None: 10 }),
  h = 20;
function y(k) {
  return String(Math.floor(Math.abs(Number(k) || 0))).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function I(k, m) {
  let q = 0,
    v = "";
  for (let x of String(k)) {
    if (((q += x.codePointAt(0) > 255 ? 2 : 1), q > m)) break;
    v += x;
  }
  return v;
}
function A(k) {
  let m = String(k);
  return m.charAt(0) === "[" && m.indexOf("]") !== -1 ? m.split("]")[1] || "" : m;
}
function p(k) {
  let m = [];
  for (let q = k.u8(); q > 0 && !k.bad; q--) {
    let s = j(k);
    m.push({ item: s, copper: k.i32(), gold: k.i32(), lot: k.u32() });
  }
  return m;
}
var l = class {
  constructor() {
    ((this.listeners = []), this.reset());
  }
  ["reset"]() {
    ((this.mine = { name: "", rows: [], open: r }),
      (this.shop = null),
      (this.market = { pages: 0, page: 0, rows: [], shown: 0 }),
      (this.log = []));
  }
  ["onChange"](k) {
    this.listeners.push(k);
  }
  ["emit"](k, m) {
    for (let o of this.listeners) o(k, m);
  }
  ["readMine"](k) {
    let m = k.str(),
      o = p(k),
      q = k.left > 0 ? k.u8() : r;
    return (
      g(k, (v) => (o.find((x) => x.item.slot === v) || {}).item),
      k.bad ? !1 : ((this.mine = { name: m, rows: o, open: q }), this.emit("mine"), !0)
    );
  }
  ["readShop"](k) {
    let m = { owner: k.i32(), ownerName: k.str(), level: k.u16(), name: k.str(), rows: [] };
    return (
      (m.rows = p(k)),
      g(k, (o) => (m.rows.find((q) => q.item.slot === o) || {}).item),
      k.bad ? !1 : ((this.shop = m), this.emit("shop"), !0)
    );
  }
  ["readMarket"](k) {
    let m = { pages: k.i16(), page: k.i16(), rows: [], shown: 0 };
    for (let o = k.u8(); o > 0 && !k.bad; o--)
      m.rows.push({
        id: k.i32(),
        seller: k.str(),
        level: k.i32(),
        name: k.str(),
        items: k.u8(),
        souls: k.u8(),
      });
    return ((m.shown = k.i16()), k.bad ? !1 : ((this.market = m), this.emit("market"), !0));
  }
  ["readSold"](k) {
    let m = {
      h: k.u8(),
      m: k.u8(),
      s: k.u8(),
      buyer: k.str(),
      item: k.str(),
      copper: k.i32(),
      gold: k.i32(),
    };
    return k.bad
      ? !1
      : (this.log.push(m),
        this.log.length > h && this.log.splice(0, this.log.length - h),
        this.emit("log", m),
        !0);
  }
  ["dropShop"]() {
    this.shop = null;
  }
};
export { u as a, S as b, f as c, d, T as e, L as f, w as g, b as h, y as i, I as j, A as k, l };
