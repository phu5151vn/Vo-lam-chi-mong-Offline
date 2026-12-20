'use strict';
// Name parts and chat lines for bots. Bot names are generated, never copied from real players.
const FIRST = ['Tiêu', 'Lãnh', 'Mộ', 'Lâm', 'Bạch', 'Hàn', 'Vân', 'Phong', 'Thiên', 'Dạ', 'Tuyết', 'Nguyệt', 'Kiếm',
  'Hồng', 'Thanh', 'Tử', 'Lăng', 'Mặc', 'Hạ', 'Thu', 'Đông', 'Xuân', 'Cô', 'Độc', 'Vô', 'Lý', 'Trương', 'Triệu',
  'Dương', 'Hoàng', 'Nam', 'Bắc', 'Tây', 'Ngọc', 'Kim', 'Long', 'Hổ', 'Phi', 'Lạc', 'Sở'];
const LAST = ['Dao', 'Phong', 'Vân', 'Tâm', 'Kiếm', 'Khách', 'Nhi', 'Hiên', 'Vũ', 'Lam', 'Tuyết', 'Ảnh', 'Hành', 'Sơn',
  'Hà', 'Minh', 'Y', 'Linh', 'Thần', 'Lang', 'Điệp', 'Nguyệt', 'Quân', 'Dung', 'Yên', 'Ca', 'Bằng', 'Hải', 'Tinh', 'Vô Tình'];

function randomName(rand = Math.random) {
  const pick = a => a[Math.floor(rand() * a.length)];
  let name = pick(FIRST) + ' ' + pick(LAST);
  if (rand() < 0.35) name += ' ' + pick(LAST);
  return name.slice(0, 24);
}

// Scene chat, said now and then while hunting (channel 0, heard by the scene only).
const CHAT = [
  'Quái map này rơi đồ ổn ghê', 'Ai tổ đội cày cùng không?', 'Lag quá trời', 'Lên cấp rồi, vui ghê',
  'Hết thuốc rồi, chút về thành mua', 'Có ai biết boss ra lúc mấy giờ không?', 'Map này đông người quá',
  'Cày tiếp thôi', 'Hôm nay rơi được món ngon', 'Đánh mãi chưa ra đồ xịn', 'Chào mọi người',
  'Có ai bán ngọc không?', 'Tối nay Hoa Sơn Luận Kiếm không mọi người?', 'Treo máy chút đi ăn cơm',
  'Phái nào đánh quái nhanh nhất vậy?', 'Quái ở đây hơi trâu', 'Còn thiếu chút EXP nữa là lên cấp',
];
module.exports = { randomName, CHAT };
