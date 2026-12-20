// Over the wire, port 41894: a cast's damage waits for the landing time S214 announces. The client plays
// the windup and flies the projectile but applies S109 on arrival, so an immediate S109 drained the HP bar
// before the projectile got there. The original server announced 1235-1356 ms (full-capture.json).
const {test}=require('node:test');const assert=require('node:assert/strict');
const {spawn}=require('node:child_process');const {once}=require('node:events');
const fs=require('node:fs/promises'),os=require('node:os'),path=require('node:path');const {WebSocket}=require('ws');
const delay=ms=>new Promise(r=>setTimeout(r,ms));
function frame(id,body){const b=Buffer.alloc(6+body.length);b.writeUInt16BE(b.length);b.writeInt32BE(id,2);body.copy(b,6);return b;}
async function until(fn,ms=5000){const end=Date.now()+ms;for(;;){const v=fn();if(v)return v;if(Date.now()>end)throw Error('Timed out waiting for packet');await delay(10);}}
test('a cast lands its damage at the time S214 announces, not at once',{timeout:20000},async()=>{
 const dir=await fs.mkdtemp(path.join(os.tmpdir(),'mct-land-')),port=41894,state=path.join(dir,'state.json');
 const child=spawn(process.execPath,['server/index.cjs'],{env:{...process.env,OPEN_LOGIN:'1',TRAINING_DUMMY:'1',MYSQL_URL:'',REDIS_URL:'',PORT:String(port),STATE_FILE:state,CDN_MISS_LOG:path.join(dir,'miss.json')},stdio:['ignore','pipe','pipe']});
 let ws;
 try{
  await once(child.stdout,'data');
  const api=async(route,body)=>(await fetch(`http://127.0.0.1:${port}/api/${route}`,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)})).json();
  const {token}=await api('login',{account:'land'});const {role}=await api('role/create',{token,name:'land',party:1,head:10});
  ws=new WebSocket(`ws://127.0.0.1:${port}/ws`);await once(ws,'open');const msgs=[];
  ws.on('message',d=>{for(let o=0;o+6<=d.length;){const l=d.readUInt16BE(o);msgs.push({id:d.readInt32BE(o+2),b:d.subarray(o+6,o+l),at:Date.now()});o+=l;}});
  const t=Buffer.from(token),h=Buffer.alloc(8+t.length);h.writeUInt16BE(3);h.writeUInt16BE(t.length,2);t.copy(h,4);h.writeInt32BE(role.id,4+t.length);ws.send(frame(1,h));
  await until(()=>msgs.some(m=>m.id===102));const ready=Buffer.alloc(4);ready.writeInt32BE(20001);ws.send(frame(2,ready));
  await until(()=>msgs.some(m=>m.id===103));
  ws.send(frame(10061,Buffer.from([0,85,0,92,3,0x33,0x30,0])));await delay(800);   // next to the dummy, as multiplayer.test does
  msgs.length=0;const cast=Buffer.alloc(8);cast.writeInt32BE(51011);cast.writeUInt32BE(500001,4);ws.send(frame(200,cast));
  const s214=await until(()=>msgs.find(m=>m.id===214));
  const landMs=s214.b.readUInt16BE(9+4);
  assert.ok(landMs>=1235&&landMs<=1600,`landing ${landMs} ms`);
  await delay(300);
  assert.ok(!msgs.some(m=>m.id===109),'no S109 before the blow lands');
  const hit=await until(()=>msgs.find(m=>m.id===109),4000);
  assert.ok(hit.at-s214.at>=landMs-60,`S109 after ${hit.at-s214.at} ms`);
 }finally{ws?.terminate();child.kill();await once(child,'exit').catch(()=>{});await fs.rm(dir,{recursive:true,force:true});}
});
