var t = Object.freeze({
  title: "Giám định bảo thạch",
  reward: "Thưởng",
  next: "Giám bảo lần sau còn",
  note: "Chú ý: Trúng 1 món bất kỳ trong nhóm bảo thạch đều có thể nhận thưởng, mỗi lần chọn cần 1 Giám Bảo Lệnh.",
  ok: "Đồng ý",
  token: "Giám Bảo Lệnh:",
  buy: "Mua Giám Bảo Lệnh",
  waiting: "Khoáng Thạch đã xuất hiện",
  none: "Đã đặt ",
  rulesTitle: "Quy tắc giám định",
  rules:
    "Bạn cần dùng «Giám Bảo Lệnh» làm bằng chứng giám định (bán ở Thương Thành), rồi ở bảng giám định chọn loại bảo thạch bạn đoán sẽ được giám định ra. Hết thời gian chờ, Vạn Bảo Các sẽ xuất hiện một khối Khoáng Thạch; đánh vỡ Khoáng Thạch để lộ bảo thạch bên trong. Bảo thạch đó nằm trong ô bạn đã chọn thì nhận thưởng TPoint khoá theo hệ số của ô: giá Giám Bảo Lệnh × số lệnh × hệ số.",
  rulesNote:
    "Chú ý: chỉ chọn được trong thời gian chờ, mỗi lần chọn cần 1 Giám Bảo Lệnh, lệnh bị trừ ngay khi chọn. Không trúng thì mất lệnh đã chọn. Bạn rời Vạn Bảo Các mà trúng thưởng thì phần thưởng gửi qua thư.",
  empty: "Khoáng thạch rỗng",
  mine: (c) => "Đã chọn " + c + " lệnh ở ô này trong lượt",
  mineShort: (c) => "Đã chọn " + c,
});
function o(c) {
  if (c < 0) return t.waiting;
  let d = Math.floor(c / 1000);
  return (Math.floor(d / 60) % 60) + " Phút " + (d % 60) + " giây";
}
export { t as a, o as b };
