const rules=require('../../data/mount-rules.json'),models=require('../../data/mount-models.json');
const samples=require('../../data/mount-stat-samples.json').samples;
function prepare(m){
 m.quality??=0;m.grade??=1;m.exp??=0;m.savvy??=0;m.pots??=[0,0,0,0];m.extra??=[0,0,0,0];m.apt??=[0,0,0,0];m.skills??=[];
 if(!m.statVersion){
  const matching=samples.filter(s=>s.horseId===m.horseId),pool=matching.length?matching:samples.filter(s=>s.horseId===12111);
  const sample=pool[Math.floor(Math.random()*pool.length)];
  const oldPots=m.pots.slice(),oldSavvy=m.savvy;
  m.statBase={horseId:sample.horseId,adds:sample.adds.slice(),dreams:sample.dreams.slice(),dream:sample.dream,pots:sample.pots.map(p=>p.now),savvy:sample.savvy,grade:sample.grade,quality:sample.quality,expMax:sample.expMax,cost:sample.cost,useLevel:sample.useLevel};
  m.pots=sample.pots.map((p,i)=>p.now+oldPots[i]);m.potMax=sample.pots.map(p=>p.max);m.savvy=sample.savvy+oldSavvy;
  m.quality=Math.max(m.quality,sample.quality);m.dream??=sample.dream;m.dreamSavvy=sample.dreamSavvy;m.dreamSkill=sample.dreamSkill;m.dreamPot=sample.dreamPot;m.icon=sample.icon;
  if(!m.skillVersion&&!m.skills.length)m.skills=sample.skills.slice();m.statVersion=1;
 }
 if(!m.statBase.dreams){const sample=samples.find(s=>s.horseId===m.statBase.horseId&&s.savvy===m.statBase.savvy)||samples.find(s=>s.horseId===m.statBase.horseId)||samples[0];m.statBase.dreams=sample.dreams.slice();m.statBase.dream=sample.dream;}
 if(!m.skillVersion){if(!m.skills.length)m.skills=[55002];m.skillVersion=1;}
 m.dream??=0;m.spirit??=0;m.made??=0;m.gear??=[];m.cooldowns??={};return m;
}
function expMax(m){prepare(m);return m.statBase.expMax*m.grade;}
function gain(m,amount){prepare(m);m.exp+=amount;while(m.grade<rules.maxGrade&&m.exp>=expMax(m)){m.exp-=expMax(m);m.grade++;}if(m.grade>=rules.maxGrade)m.exp=0;}
// Preserve observed base bonuses; incremental growth remains local balance.
function baseValues(m){prepare(m);const base=m.statBase,p=m.pots.map((v,i)=>Math.max(0,v-base.pots[i])+m.extra[i]+m.apt[i]),grade=Math.max(0,m.grade-base.grade);
 const delta=[grade*10+p[3]*2,p[3],Math.floor(p[3]/2),grade*2+p[0],grade+p[1],Math.floor(p[2]/4),Math.floor(p[2]/2),0,0];
 const factor=(1+Math.max(0,m.quality-base.quality)*.25)*(1+Math.max(0,m.savvy-base.savvy)/100)*(m.spirit===100?1.1:1)*(rules.holy.beasts.includes(m.horseId)?rules.holy.factor:1);
 // Movement comes from the current breed, never the captured fallback sample.
 // Quality/aptitude multipliers do not replace the breed's movement entry.
 return base.adds.map((v,i)=>i===8?(models[m.horseId]?.[2]??v):Math.floor((v+delta[i])*factor));
}
function dreamValues(m){const vals=baseValues(m),b=m.statBase;return vals.map((v,i)=>Math.max(0,b.dreams[i]+Math.floor((v-b.adds[i])*m.dream/100)+Math.floor(b.adds[i]*(m.dream-b.dream)/100)));}
function values(m){const base=baseValues(m),dream=dreamValues(m);return base.map((v,i)=>v+dream[i]);}
function pay(r,coins,items){const needs=new Map();for(const [id,n]of items)if(n>0)needs.set(id,(needs.get(id)||0)+n);if((r.copper||0)<coins)return 'Không đủ đồng.';const bag=r.inventory?.slots||[];for(const [id,n]of needs)if(bag.filter(i=>i.slot>=100&&i.id===id).reduce((s,i)=>s+i.count,0)<n)return 'Không đủ '+(require('./inventory.cjs').itemDefinitions.find(d=>d.id===id)?.name||'nguyên liệu')+'.';r.copper-=coins;for(const [id,n]of needs){let left=n;for(const it of bag)if(it.slot>=100&&it.id===id){const used=Math.min(left,it.count);it.count-=used;left-=used;}}if(r.inventory)r.inventory.slots=bag.filter(i=>i.count>0);return null;}
// Passives, by the client's own texts (skilltip.json): 54001-54009 "Khi cưỡi, chủ nhân có thể tăng ..." work while
// the mount is ridden, 54010-54016 "Khi chiến đấu giúp chủ nhân: ..." while it is out as thú trợ chiến. The amounts
// are LOCAL (mount-rules.json ridePassives / fightPassives / fightRegen, growing with the mount's level).
const amount=(p,m)=>Math.floor(p.base+p.perGrade*(m.grade||1));
function passives(m,fighting=false){const out=Array(9).fill(0),table=fighting?rules.fightPassives:rules.ridePassives;for(const id of m.skills||[])if(table[id])out[table[id].stat]+=amount(table[id],m);return out;}
// What the fighting mount gives back every fightRegenMs: {hp, mp, pp}, or null without such a skill.
function regen(m){let out=null;for(const id of m.skills||[]){const p=rules.fightRegen[id];if(p)(out||={hp:0,mp:0,pp:0})[p.of]+=amount(p,m);}return out;}
// 54017-54027 weaken the opponent (mount-debuffs.cjs).
const skillKind=id=>rules.ridePassives[id]?'ride':rules.fightPassives[id]||rules.fightRegen[id]?'fight':rules.fightDebuffs.skills[id]?'debuff':id>=55001&&id<=55007?'active':null;
module.exports={prepare,passives,regen,skillKind,baseValues,dreamValues,values,gain,expMax,pay,rules};
