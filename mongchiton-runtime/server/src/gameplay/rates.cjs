// "Công bố tỷ lệ" (C3190 empty -> S3191 str json; client build 29ee050459b0, feature 9142, chunk-P25YD67K.js): the odds this
// server really uses, written from the same data files the systems roll with, so the page cannot disagree with them.
//   { ghi?, the: [{ ten, ghi?, nhom: [{ ten, bang: [{ tieu?, cot: [str], dong: [{ o: [str], icon? }], ghi? }] }] }] }
const pct = v => `${+(v * 100).toFixed(2)}%`.replace('.', ',');
const num = v => String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
let text = null;

function build() {
  const up = require('../../data/equip-upgrade.json'), forge = require('../../data/equip-forge.json'), amulet = require('../../data/amulet-rules.json');
  const drops = require('../../data/drop-rules.json'), tables = require('../../data/drop-tables.json'), wheel = require('../../data/yuanpan.json');
  const tu = require('../../data/tu-hanh.json'), realm = require('../../data/jingjie.json'), vb = require('../../data/van-bao.json'), fight = require('../../data/combat-rules.json');
  const defs = new Map(require('./inventory.cjs').itemDefinitions.map(d => [d.id, d]));
  const name = id => defs.get(id)?.name || `Vật phẩm ${id}`, icon = id => defs.get(id)?.icon || 0;
  const steps = (title, s, note) => ({ tieu: title, cot: ['Lên cấp', 'Tỷ lệ', s.materialName, 'Đồng'],
    dong: s.rate.map((r, i) => ({ o: [`+${i + 1}`, pct(r / 10000), num(s.materialCount[i]), num(s.copper[i])] })), ghi: note });
  const grades = (title, s, rate = s.rate) => ({ tieu: title, cot: ['Từ bậc', 'Tỷ lệ', 'Nguyên liệu', 'Đồng'],
    dong: Object.keys(rate).map(g => ({ o: [g, `${rate[g]}%`, num(s.need[g]), num(s.copper[g])] })) });
  const pool = (title, p, chance) => { const all = p.items.reduce((n, it) => n + it.weight, 0);
    return { tieu: `${title}: ${pct(chance)}`, cot: ['Vật phẩm', 'Phần trong nhóm', 'Quái cấp'],
      dong: p.items.map(it => ({ icon: icon(it.id), o: [it.name || name(it.id), pct(it.weight / all), it.minLevel || it.maxLevel ? `${it.minLevel || 1}-${it.maxLevel || 200}` : 'mọi cấp'] })) }; };
  const POOL = { drug: 'Thuốc', material: 'Nguyên liệu', equip: 'Trang bị', task: 'Nhiệm vụ', kungfu: 'Bí kíp', other: 'Khác' };
  const of = p => POOL[p.category] || 'Khác';
  const wheelTable = ([stone, w]) => { const all = w.weights.reduce((a, b) => a + b, 0);
    return { tieu: name(+stone), cot: ['Huân chương', 'Tỷ lệ'], dong: w.prizes.map((id, i) => ({ icon: icon(id), o: [name(id), pct(w.weights[i] / all)] })),
      ghi: 'Huân chương đã có không ra nữa: tỷ lệ của nó chia cho các ô còn lại.' }; };
  const gems = vb.groups.flatMap(g => g.cells.flatMap(c => c.gems)), kinds = new Set(gems).size;
  const boss = [...drops.pools.map(p => pool(of(p), p, p.bossChance)), ...tables.newer.pools.map(p => pool(of(p), p, p.bossChance))];
  return {
    ghi: 'Số liệu lấy thẳng từ bảng mà máy chủ này dùng để tính.',
    the: [
      { ten: 'Cường hóa', nhom: [
        { ten: 'Tăng sao', bang: [steps('Cường hóa', up.strengthen, `Mỗi ${up.strengthen.luckyName} thêm ${pct(up.strengthen.luckyBoost / 10000)}, tối đa ${up.strengthen.luckyMax} viên. Từ +${up.strengthen.safeLevel} trở lên, hỏng có thể tụt sao nếu không có ${up.strengthen.protectName}.`)] },
        { ten: 'Thiên sinh, thăng cấp', bang: [steps('Thiên sinh', up.innate), steps('Thăng cấp', up.ascend)] },
        { ten: 'Tẩy luyện', bang: [{ cot: ['Thao tác', 'Tỷ lệ', 'Nguyên liệu'], dong: [['Tái tạo sao', forge.restar], ['Thiết lập dòng', forge.rows], ['Tinh luyện dòng', forge.values]]
          .map(([ten, s]) => ({ icon: icon(s.material), o: [ten, pct(s.rate / 10000), `${s.count} ${s.materialName}`] })) }] },
        { ten: 'Hộ Thân Phù', bang: [grades('Tiến cấp Hộ Thân Phù', amulet.amuletAdvance), grades('Tiến cấp Xá Lợi', amulet.relicAdvance)] }] },
      { ten: 'Quái rơi', ghi: 'Tỷ lệ một nhóm rơi khi hạ một quái, rồi chọn một món trong nhóm.', nhom: [
        { ten: 'Quái thường', bang: [...drops.pools, ...tables.newer.pools].filter(p => p.chance > 0).map(p => pool(of(p), p, p.chance)) },
        { ten: 'Boss', bang: boss }] },
      { ten: 'Vòng quay', nhom: [{ ten: 'Bàn quay may mắn', bang: Object.entries(wheel.wheels).map(wheelTable) },
        { ten: 'Vạn Bảo Các', bang: [{ cot: ['Nhóm', 'Thưởng', 'Tỷ lệ trúng một ô'], dong: vb.groups.map((g, i) => ({ o: [`Cột ${i + 1}`, `×${g.mult}`.replace('.', ','), pct(g.cells[0].gems.length / kinds)] })) }] }] },
      { ten: 'Tu luyện', nhom: [
        { ten: 'Cảnh giới', bang: [{ cot: ['Cảnh giới', 'Tỷ lệ', 'Tàng Kinh Quyển'], dong: realm.levels.map(l => ({ o: [l.name, pct(l.prob / 10000), num(l.itemCount)] })), ghi: 'Mỗi lần hỏng cộng chúc phúc; đầy chúc phúc thì chắc chắn thành công.' }] },
        { ten: 'Tu hành', bang: [{ cot: ['Kết quả', 'Tỷ lệ', 'Tu vi'], dong: [['Lĩnh ngộ', 1 - tu.chance.great - tu.chance.sudden, tu.gain.normal], ['Đại Ngộ', tu.chance.great, tu.gain.great], ['Đốn Ngộ', tu.chance.sudden, tu.gain.sudden]].map(([ten, c, n]) => ({ o: [ten, pct(c), num(n)] })) }] }] },
      { ten: 'Chiến đấu', nhom: [{ ten: 'Bạo kích, né', bang: [{ cot: ['Mục', 'Cách tính'], dong: [
        { o: ['Bạo kích', `điểm / (điểm + ${fight.crit.base} + ${fight.crit.perLevel} × cấp đối thủ), tối đa ${pct(fight.crit.max)}`] },
        { o: ['Né', `điểm / (điểm + ${fight.dodge.base} + ${fight.dodge.perLevel} × cấp đối thủ), tối đa ${pct(fight.dodge.max)}`] },
        { o: ['Sát thương bạo kích', `×${fight.crit.multiplier}`.replace('.', ',')] }] }] }] },
    ],
  };
}
module.exports = { text: () => text ??= JSON.stringify(build()), build };
