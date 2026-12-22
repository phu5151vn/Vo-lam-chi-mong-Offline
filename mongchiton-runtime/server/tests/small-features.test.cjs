// Over the wire, port 41895: Bó Hoa Hồng opens into 60 roses, the x2 / Võ Lâm Lệnh / Ảo Ảnh Phù buffs
// apply, Loa Nhỏ (C390 channel 6, as the client sends it) spends a horn and reaches the whole server, and Thu Hương's rename
// (C2245) spends a Thẻ Đổi Tên, renames for observers, and refuses taken names and a second rename.
const {test}=require('node:test');const assert=require('node:assert/strict');
const {spawn}=require('node:child_process');const {once}=require('node:events');
const fs=require('node:fs/promises'),os=require('node:os'),path=require('node:path');const {WebSocket}=require('ws');
const delay=ms=>new Promise(r=>setTimeout(r,ms));
const frame=(id,b=Buffer.alloc(0))=>{const x=Buffer.alloc(6+b.length);x.writeUInt16BE(x.length);x.writeInt32BE(id,2);b.copy(x,6);return x;};
const i32=n=>{const b=Buffer.alloc(4);b.writeInt32BE(n);return b;};
const str=s=>{const t=Buffer.from(s);const b=Buffer.alloc(2+t.length);b.writeUInt16BE(t.length);t.copy(b,2);return b;};
async function until(fn,ms=8000,what='packet'){for(let i=0;i<ms/20;i++){const v=fn();if(v)return v;await delay(20);}throw Error('Timed out waiting for '+what);}

test('rose bouquet, item buffs, horn chat and rename',{timeout:60000},async()=>{
 const dir=await fs.mkdtemp(path.join(os.tmpdir(),'mct-small-')),port=41895,state=path.join(dir,'state.json');let child;const socks=[];
 const bag=[{slot:100,id:7003,count:1},{slot:101,id:1102,count:2},{slot:102,id:80000,count:1},{slot:103,id:990501,count:1},
  {slot:104,id:1012,count:1},{slot:105,id:722151,count:2}];
 const base={party:1,head:10,sex:0,body:158,copper:5000,scene:20002,x:108,y:20};
 await fs.writeFile(state,JSON.stringify({roles:[
  {...base,id:100001,name:'Mot',account:'mot',level:60,inventory:{pages:1,slots:bag,originalCatalogVersion:2}},
  {...base,id:100002,name:'Hai',account:'hai',level:10,x:110,scene:20002},
  {...base,id:100003,name:'Ba',account:'ba',level:10,scene:20001,x:64,y:58}],next:100004}));
 try{
  child=spawn(process.execPath,['server/index.cjs'],{env:{...process.env,OPEN_LOGIN:'1',MYSQL_URL:'',REDIS_URL:'',PORT:String(port),STATE_FILE:state,
   CDN_MISS_LOG:path.join(dir,'miss.json'),OFFLINE:'1',SAVE_INTERVAL_MS:'60000'},stdio:['ignore','pipe','pipe']});
  await once(child.stdout,'data');
  async function login(account,id,scene){
   const {token}=await (await fetch(`http://127.0.0.1:${port}/api/login`,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({account})})).json();
   const ws=new WebSocket(`ws://127.0.0.1:${port}/ws`);socks.push(ws);await once(ws,'open');const msgs=[];
   ws.on('message',d=>{for(let o=0;o+6<=d.length;){const l=d.readUInt16BE(o);msgs.push([d.readInt32BE(o+2),d.subarray(o+6,o+l)]);o+=l;}});
   const t=Buffer.from(token),h=Buffer.alloc(8+t.length);h.writeUInt16BE(3);h.writeUInt16BE(t.length,2);t.copy(h,4);h.writeInt32BE(id,4+t.length);ws.send(frame(1,h));
   await until(()=>msgs.some(m=>m[0]===102),8000,'S102');ws.send(frame(2,i32(scene)));await delay(400);return {ws,msgs};
  }
  const a=await login('mot',100001,20002),b=await login('hai',100002,20002),c=await login('ba',100003,20001);
  const notice=m=>m[1].toString('utf8',3);
  const use=async(id,slot)=>{a.msgs.length=0;const x=Buffer.alloc(10);x.writeInt32BE(id);x.writeInt16BE(slot,4);x.writeInt32BE(1,6);a.ws.send(frame(260,x));await delay(300);return a.msgs;};

  assert.ok((await use(7003,100)).some(m=>m[0]===112&&/60 hoa hồng/.test(notice(m))),'bouquet opened');
  for(const [id,slot] of [[1102,101],[80000,102],[990501,103]])
   assert.ok((await use(id,slot)).some(m=>m[0]===611&&m[1].readInt32BE(4)===id),'buff '+id+' applied');
  assert.ok((await use(1102,101)).some(m=>m[0]===112&&/vẫn còn/.test(notice(m))),'x2 does not stack');

  // Horn: channel 6 reaches a player in another scene; a second message has no horn left.
  c.msgs.length=0;a.ws.send(frame(390,Buffer.concat([Buffer.from([6]),str(''),str('xin chao')])));
  const heard=await until(()=>c.msgs.find(m=>m[0]===108),8000,'horn S108');
  assert.equal(heard[1][0],6);
  a.msgs.length=0;a.ws.send(frame(390,Buffer.concat([Buffer.from([6]),str(''),str('lan nua')])));
  assert.match(notice(await until(()=>a.msgs.find(m=>m[0]===112),8000,'no horn')),/không có Loa Nhỏ/);

  // Rename: a taken name is refused, a good one renames for self and the observer, a second waits 24h.
  a.msgs.length=0;a.ws.send(frame(2245,Buffer.concat([str('Hai'),Buffer.from([0])])));
  assert.match(notice(await until(()=>a.msgs.find(m=>m[0]===112),8000,'taken')),/đã có người/);
  a.msgs.length=0;b.msgs.length=0;a.ws.send(frame(2245,Buffer.concat([str('Tan Danh'),Buffer.from([1])])));
  for(const s of [a,b]){const p=await until(()=>s.msgs.find(m=>m[0]===2262),8000,'S2262');assert.equal(p[1].readUInt32BE(0),100001);assert.equal(p[1].toString('utf8',6),'Tan Danh');}
  a.msgs.length=0;a.ws.send(frame(2245,Buffer.concat([str('Ten Khac'),Buffer.from([0])])));
  assert.match(notice(await until(()=>a.msgs.find(m=>m[0]===112),8000,'cooldown')),/đợi thêm/);
  // Hai cannot take Mot's kept old name.
  b.msgs.length=0;b.ws.send(frame(2245,Buffer.concat([str('Mot'),Buffer.from([0])])));
  assert.match(notice(await until(()=>b.msgs.find(m=>m[0]===112),8000,'reserved')),/đã có người/);
 }finally{for(const s of socks)s.close();if(child){child.kill('SIGTERM');await once(child,'exit').catch(()=>{});}await fs.rm(dir,{recursive:true,force:true});}
});
