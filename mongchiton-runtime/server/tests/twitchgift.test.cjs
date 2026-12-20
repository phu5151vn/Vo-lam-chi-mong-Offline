// twitchgift.cjs: using a nut opens the squirrel panel, a round spends one nut and offers 16 prizes with
// the server's hit among them, taking it fills the bag, friendship unlocks gold nuts, and hammers forge
// stars (+1 on success, -1 on a failure below 10 stars) and attributes.
const {test}=require('node:test');const assert=require('node:assert/strict');
const create=require('../src/gameplay/twitchgift.cjs');
const defs=require('../src/gameplay/inventory.cjs').itemDefinitions;
const equipUpgrade=require('../src/gameplay/equip-upgrade.cjs');

function harness({level=60,slots=[],rand=()=>0}={}){
  const r={level,party:1,inventory:{pages:2,slots}},sent=[];
  const inventory={
    take(role,picks){for(const p of picks){const it=role.inventory.slots.find(it=>it.slot===p.slot&&it.id===p.id&&it.count>=p.count);if(!it)return null;it.count-=p.count;}role.inventory.slots=role.inventory.slots.filter(it=>it.count>0);return picks;},
    receive(role,list){for(const it of list){let s=100;while(role.inventory.slots.some(v=>v.slot===s))s++;role.inventory.slots.push({...it,slot:s});}return true;},
    snapshot(){},
  };
  const send=(ws,id,fn)=>{const out=[];const w=new Proxy({},{get:(_,k)=>v=>{out.push(v);return w;}});fn(w);sent.push({id,out});};
  let t=new Date(2026,11,20,10).getTime();
  const m=create({send,save(){},inventory,defs,now:()=>t,random:rand});
  const ws={ready:true,role:r};
  const pkt=(id,...parts)=>m.handle(ws,id,Buffer.concat(parts));
  const i32=n=>{const b=Buffer.alloc(4);b.writeInt32BE(n);return b;},i16=n=>{const b=Buffer.alloc(2);b.writeInt16BE(n);return b;},u8=n=>Buffer.from([n]);
  return {r,sent,ws,m,pkt,i32,i16,u8,later:ms=>{t+=ms;}};
}

test('a squirrel round: open, 16 prizes, take, friendship and gold nuts',()=>{
  const h=harness({slots:[{slot:100,id:3300,count:40}]});
  const use=Buffer.alloc(10);use.writeInt32BE(3300);use.writeInt16BE(100,4);use.writeInt32BE(1,6);
  assert.equal(h.m.handle(h.ws,260,use),true);
  assert.deepEqual(h.sent.at(-1),{id:1308,out:[3300]});
  h.sent.length=0;h.pkt(1108,h.i32(3300));
  const round=h.sent.find(p=>p.id===1300).out;
  assert.equal(round[2],16,'16 prizes');
  const hitId=round[3+16*8],hitPos=round[3+16*8+1];
  assert.ok(hitPos>=1&&hitPos<=16);
  assert.equal(round.at(-1),3300);
  assert.equal(h.r.inventory.slots.find(it=>it.id===3300).count,39,'one nut spent');
  assert.equal(h.r.squirrel.points,3,'purple nut: +3 friendship');
  // Another open before taking shows the same prize (flag 1) and spends nothing.
  h.sent.length=0;h.pkt(1108,h.i32(3300));
  assert.deepEqual(h.sent[0].out.slice(0,4),[1,1,0,hitId]);
  assert.equal(h.r.inventory.slots.find(it=>it.id===3300).count,39);
  h.sent.length=0;h.pkt(1112);assert.deepEqual(h.sent[0],{id:1306,out:[3300]});
  h.sent.length=0;h.pkt(1110,h.i32(3300),h.u8(0));
  assert.ok(h.r.inventory.slots.some(it=>it.id===hitId),'prize in the bag');
  assert.deepEqual(h.sent.filter(p=>p.id===1302||p.id===1303).map(p=>p.id),[1302,1303]);
  assert.equal(h.r.squirrelPrize,undefined);
  // 34 purple nuts reach 102 friendship: the first gold nut.
  for(let i=0;i<33;i++){h.pkt(1108,h.i32(3300));h.pkt(1110,h.i32(3300),h.u8(0));}
  assert.equal(h.r.squirrel.points,102);
  h.sent.length=0;h.pkt(1113);assert.deepEqual(h.sent[0].out,[102,5,1,0,0,0,0]);
  h.pkt(1114);assert.ok(h.r.inventory.slots.some(it=>it.id===3011));
  h.sent.length=0;h.pkt(1113);assert.deepEqual(h.sent[0].out.slice(2),[0,0,0,0,0],'claimed once');
  // Friendship resets the next day.
  h.later(86400000);h.sent.length=0;h.pkt(1113);assert.equal(h.sent[0].out[0],0);
  // Gold nut: S1305 on use, then a round of its own pool.
  const gold=h.r.inventory.slots.find(it=>it.id===3011);
  const g=Buffer.alloc(10);g.writeInt32BE(3011);g.writeInt16BE(gold.slot,4);g.writeInt32BE(1,6);
  h.sent.length=0;h.m.handle(h.ws,260,g);assert.deepEqual(h.sent[0],{id:1305,out:[3011]});
  h.sent.length=0;h.pkt(1108,h.i32(3011));assert.equal(h.sent.find(p=>p.id===1300).out[2],16);
});

test('a nut round with no nut in the bag is refused',()=>{
  const h=harness();
  h.pkt(1108,h.i32(3100));
  assert.ok(h.sent.some(p=>p.id===112));
  assert.equal(h.r.squirrelPrize,undefined);
});

test('hammers forge stars and attributes',()=>{
  const weapon=defs.find(d=>d.kind===2&&d.position===1&&equipUpgrade.wearable({id:d.id})&&d.optMax?.[0]>0);
  let roll=0;
  const h=harness({rand:()=>roll,slots:[{slot:100,id:3006,count:10},{slot:101,id:weapon.id,count:1,stars:[1,1,1],opts:[{type:1,val:10}]}]});
  const body=(op)=>[h.i16(101),h.i32(weapon.id),h.u8(op),h.i32(3006)];
  h.pkt(1116,h.i32(3006));assert.deepEqual(h.sent.at(-1),{id:1310,out:[1]});
  h.pkt(1117,...body(0));assert.deepEqual(h.sent.at(-1),{id:1311,out:[70,'']},'85% - 3 stars x 5');
  const eq=()=>h.r.inventory.slots.find(it=>it.slot===101);
  roll=0;h.pkt(1118,...body(0));assert.equal(equipUpgrade.starLevel(eq()),4);assert.deepEqual(h.sent.at(-1).out,[1,1,101]);
  roll=0.99;h.pkt(1118,...body(0));assert.equal(equipUpgrade.starLevel(eq()),3,'failure below 10 stars loses one');
  assert.deepEqual(h.sent.at(-1).out,[1,0]);
  eq().stars=Array(12).fill(1);h.pkt(1118,...body(0));assert.equal(equipUpgrade.starLevel(eq()),12,'no loss from 10 stars');
  roll=0;h.pkt(1118,...body(1));assert.equal(eq().opts[0].val,11);
  roll=0.99;h.pkt(1118,...body(1));assert.equal(eq().opts[0].val,11,'attributes never drop');
  assert.equal(h.r.inventory.slots.find(it=>it.id===3006).count,5,'one hammer per forge');
});
