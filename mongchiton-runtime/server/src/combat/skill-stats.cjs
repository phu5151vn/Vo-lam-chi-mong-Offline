// Numeric increments are transcribed from the shipped skill descriptions.
// A learned skill's level, plus the levels Dịch Cân Kinh (+N on Cách Không Độ Khí / Từ Hàng Phổ Độ)
// and Giáng Long Thập Bát Chưởng ("Tầng võ học cộng thêm") add on top of it.
// Đan Điền and Cảnh giới add their "+N tầng" by group: skills.json tab 1 = phái, 2 = giang hồ, 3-5 = khác.
// The Hộ Thân Phù adds its Xá Lợi's võ công. Basic attack and the chưởng (level = thức count) take none.
const group=new Map(require('../../data/skills.json').map(d=>[d.id,d.tab===1?0:d.tab===2?1:d.tab>=3&&d.tab<=5?2:-1]));
const FIXED=new Set([50000,50001,88001,88002,88003]);
function tierBonus(role,id){
  const g=group.get(id);if(g===undefined||g<0||FIXED.has(id))return 0;
  let n=0;
  if(role.dantian){const t=require('../gameplay/dantian.cjs').tiers(role);n+=[t.school,t.gangster,t.others][g]||0;}
  if(role.jingjie){const t=require('../gameplay/jingjie.cjs').tiers(role);n+=[t.attPhai,t.attGiangHo,t.attOther][g]||0;}
  return n;
}
const kungfuBonus=(role,id)=>require('../gameplay/dck.cjs').skillBonus(role,id)+require('../gameplay/gl18.cjs').skillBonus(role,id)
  +tierBonus(role,id)+(FIXED.has(id)?0:require('../gameplay/amulet.cjs').skillBonus(role,id));
function level(role,id) {
  const n=role.known?.[id]?.level;
  return Number.isSafeInteger(n)&&n>0?n+kungfuBonus(role,id):0;
}
function passiveStats(role) {
  return {hp:level(role,53001)*12,mp:level(role,53002)*6,pp:level(role,53003),
    atk:level(role,53004)*4,def:level(role,53005)*2.8,dodge:level(role,53006)*4,crit:level(role,53007)*1.2};
}
function drainAmount(role,victim,damage) {
  const resistance=level(victim||{},53016)*0.015;
  return Math.floor(Math.max(0,damage)*Math.min(1,Math.max(0,level(role,52001)*0.05-resistance)));
}
function roll(chance,random=Math.random){return chance>0&&random()<Math.min(1,chance);}
module.exports={kungfuBonus,level,passiveStats,drainAmount,roll};
