// The player's text of a stat vector [atk, def, crit, dodge, hp, mp, pp], for tooltips the client shows as sent.
const LABELS = ['Tấn công', 'Phòng thủ', 'Bạo kích', 'Né tránh', 'Sinh lực', 'Nội lực', 'Thể lực'];
const dots = n => String(n).replace(/\B(?=(\d{3})+$)/g, '.');
module.exports = (add, skill = 0) => [...add.flatMap((v, i) => (v ? [`${LABELS[i]} +${dots(v)}`] : [])),
  ...(skill ? [`Tất cả võ công +${skill} tầng`] : [])].join(', ');
