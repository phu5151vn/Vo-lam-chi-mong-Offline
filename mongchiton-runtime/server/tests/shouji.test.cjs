// Thu thập đồ cổ (shouji.cjs): goods drop only while needed, handing in fills the set, the claim adds the
// set's potential points spread over the four attributes, and S1101 carries the progress.
const {test}=require('node:test');const assert=require('node:assert/strict');
const create=require('../src/gameplay/shouji.cjs');

function harness(level=45){
  const sent=[],r={level,points:[0,0,0,0],inventory:{pages:1,slots:[]}};
  const inventory={
    grant(role,id,n){const it=role.inventory.slots.find(it=>it.id===id);if(it)it.count+=n;else role.inventory.slots.push({slot:100+role.inventory.slots.length,id,count:n});return true;},
    take(role,picks){for(const p of picks){const it=role.inventory.slots.find(it=>it.slot===p.slot&&it.id===p.id&&it.count>=p.count);if(!it)return null;it.count-=p.count;}role.inventory.slots=role.inventory.slots.filter(it=>it.count>0);return picks;},
    snapshot(){},
  };
  const send=(ws,id,fn)=>{const out=[];const w=new Proxy({},{get:(_,k)=>v=>{out.push([k,v]);return w;}});fn(w);sent.push({id,out});};
  const ws={ready:true,role:r};
  const m=create({send,save(){},inventory,random:()=>0});
  const pkt=(op,set)=>{const b=Buffer.alloc(op===1?1:5);b[0]=op;if(op!==1)b.writeInt32BE(set,1);return m.handle(ws,1100,b);};
  return {sent,r,ws,m,pkt};
}

test('goods drop while needed, hand in, claim points',()=>{
  const {sent,r,ws,m,pkt}=harness();
  const set=create.SETS.get(1),total=create.pointsOf(set);
  assert.equal(total,10);
  // Bộ Đường Tam: each good from its monster in 20009 until the bag holds enough.
  for(const g of set.goods)for(let i=0;i<g.count+3;i++)m.kill(ws,g.monster,g.scene);
  for(const g of set.goods)assert.equal(r.inventory.slots.find(it=>it.id===g.id).count,g.count,g.name);
  m.kill(ws,set.goods[0].monster,20001); // wrong scene: nothing
  sent.length=0;pkt(2,1);
  assert.equal(r.shouji.sets[1].state,3);
  assert.equal(r.inventory.slots.filter(it=>set.goods.some(g=>g.id===it.id)).length,0,'goods handed in');
  const list=sent.find(p=>p.id===1101).out;
  assert.deepEqual(list.slice(0,3),[['u8',1],['i32',1],['u8',3]]);
  pkt(3,1);
  assert.deepEqual(r.points,[3,3,2,2]);
  assert.equal(r.shouji.points,10);
  assert.equal(r.shouji.sets[1].state,2);
  assert.ok(sent.some(p=>p.id===1102));
  pkt(3,1); assert.deepEqual(r.points,[3,3,2,2],'claimed once');
  // A finished set drops nothing more.
  const mine=()=>r.inventory.slots.filter(it=>set.goods.some(g=>g.id===it.id)).length;
  m.kill(ws,set.goods[0].monster,set.goods[0].scene);
  assert.equal(mine(),0);
});

test('a set above the player level neither drops nor accepts goods',()=>{
  const {r,ws,m,pkt}=harness(30);
  const set=create.SETS.get(1),g=set.goods[0];
  m.kill(ws,g.monster,g.scene);
  assert.equal(r.inventory.slots.length,0);
  r.inventory.slots.push({slot:100,id:g.id,count:2});
  pkt(2,1);
  assert.equal(r.inventory.slots[0].count,2);
  assert.equal(r.shouji?.sets?.[1],undefined);
});
