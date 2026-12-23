var e = Object.freeze({
    上次未领取奖励: "Lần trước chưa nhận",
    无: "(không)",
    购买: "Mua",
    取消: "Hủy",
    领取奖励: "Nhận",
    退回玄黄石: "Trả lại Huyền Hoàng Thạch",
    "您可以选择领取奖励，或者放弃奖励而退回5块玄黄石。":
      "Bạn có thể chọn nhận thưởng, hoặc bỏ phần thưởng, trả lại 5 Huyền Hoàng Thạch. ",
    确定: "Đồng ý",
    开始一局普通模式:
      "Bắt đầu 1 ván thường cần dùng <font color='#ff0000'>1 Huyền Hoàng Thạch</font>, mở không?\nGiải thích: \n1. Mỗi ván gồm 4 lượt, xong hết có thể <font color='#ff0000'>miễn phí rút thưởng</font>\n2. Mỗi lần mở 1 Bát Quái Kinh sẽ được vật phẩm tương ứng",
    开始一局乾坤一掷:
      "Bắt đầu 1 ván Càn Khôn Nhất Trịch cần dùng<font color='#ff0000'>15 Huyền Hoàng Thạch</font>, mở không?\nGiải thích: \n1. Mỗi ván gồm  4 lượt, hoàn thành hết sẽ được <font color='#ff0000'>miễn phí rút thưởng</font>\n2. Mỗi ván có thể chọn hoặc bỏ phần thưở",
    普通模式: "Thường",
    乾坤一掷: "Càn Khôn Nhất Trịch",
    "请选择开启模式？普通模式\x20或\x20乾坤一掷":
      "Chọn mô hình mở? Thường hoặc Càn Khôn Nhất Trịch",
    免费抽取奖品: "Miễn phí rút thưởng",
    免费抽取超级大奖: "Miễn phí rút phần thưởng siêu cấp",
    "本局游戏有机会获得的极品有:": "Các cực phẩm có cơ hội nhận được trong trò chơi lần này: ",
    "如果对当前的物品不满意，可以点击免费刷新按钮进行刷新。":
      "Nếu không vừa ý với vật phẩm hiện tại, có thể nhấp chọn nút Mới để làm mới.",
    免费刷新: "Làm mới miễn phí",
    开始游戏: "Bắt đầu trò chơi",
    购买玄黄石: "Mua Huyền Hoàng Thạch",
    玄黄石: "Huyền Hoàng Thạch",
    再来一局: "Chơi lại",
    "关闭本界面可能给您造成不必要的损失，仍然要关闭并退出本游戏？":
      "Đóng giao diện này có thể sẽ gây tổn thất không đáng có, xác nậhn đóng và thoát game?",
    当前混沌之气: "Hỗn Độn Khí hiện tại",
    当混沌之气达到满值时将有一定几率触发免费的超级大奖:
      "Hỗn Độn Khí đầy sẽ có tỷ lệ được rút thưởng miễn phí",
    关闭: "Đóng",
    "QianKunGift_Mediator#您拥有的乾坤袋数量不足，不能开启游戏。":
      "Bạn không đủ $0SL, không thể khởi động trò chơi.",
    "QianKunGift_Mediator#继续翻转八卦镜需要使用1":
      "Lần thứ $1 quay Kính Bát Quái cần $2 Huyền Hoàng Thạch, \nxác nhận tiếp tục?",
  }),
  s = { CardPanel: null, DrawPanel: null, ask: null, alert: null, chonKieu: null },
  g = Object.freeze({ Start: 1143, Flip: 1144, Rest: 1145, Draw: 1146, Claim: 1147 }),
  r = Object.freeze({
    Select: 1314,
    Board: 1315,
    Flip: 1316,
    Rest: 1317,
    Draw: 1318,
    Claimed: 1319,
    Unclaimed: 1320,
  }),
  d = 9256,
  l = 9150,
  p = 3,
  f = 4,
  m = 1,
  x = 2,
  H = 3;
function c(i) {
  let j = { id: i.i32(), count: i.i16(), quality: i.u8(), hot: i.u8() === 1 };
  (i.i32(), i.u8(), (j.stars = i.u8()), (j.opts = []));
  for (let k = i.u8(); k > 0 && !i.bad; k--) j.opts.push({ type: i.u8(), val: i.i32() });
  return j;
}
function o(i) {
  let j = [];
  for (let k = i.u8(); k > 0 && !i.bad; k--) j.push(c(i));
  return j;
}
function y(i) {
  let j = { goods: i.i32(), mode: i.u8() },
    k = o(i);
  return { ...j, list: k, hunDun: i.u8(), hot: i.str(), refresh: i.u8(), started: i.u8() === 1 };
}
function M(i) {
  let j = { goods: i.i32(), mode: i.u8(), card: i.u8() },
    k = c(i);
  return { ...j, item: k, hunDun: i.u8(), flips: i.u8(), next: i.i16(), super: i.u8() !== 0 };
}
function T(i) {
  let j = { goods: i.i32(), mode: i.u8() },
    k = o(i);
  return { ...j, list: k, hunDun: i.u8() };
}
function D(j) {
  let k = { goods: j.i32(), kind: j.u8() },
    q = o(j),
    u = c(j);
  return { ...k, list: q, won: u };
}
function K(i) {
  let j = { goods: i.i32(), mode: i.u8() };
  i.u8();
  let k = i.u8();
  return { ...j, draw: k > 127 ? k - 256 : k };
}
function v(h) {
  return { ...{ goods: h.i32(), mode: h.u8() }, list: o(h) };
}
export {
  e as a,
  s as b,
  g as c,
  r as d,
  d as e,
  l as f,
  p as g,
  f as h,
  m as i,
  x as j,
  H as k,
  y as l,
  M as m,
  T as n,
  D as o,
  K as p,
  v as q,
};
