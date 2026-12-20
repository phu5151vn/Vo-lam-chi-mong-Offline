// Over the wire, port 41893: a merchant that also gives a quest keeps its shop row (also one the original
// server made a merchant without type 3), the shop sends the
// defs of its goods before the list (the client hides goods it has no def for), and skill books are
// learned from the bag (C260), with the sect / level checks, and the original HP / MP drugs work.
const {test}=require('node:test');const assert=require('node:assert/strict');
const {spawn}=require('node:child_process');const {once}=require('node:events');
const fs=require('node:fs/promises'),os=require('node:os'),path=require('node:path');const {WebSocket}=require('ws');
const {parseDefs}=require('../src/data/item-def-wire.cjs');
const delay=ms=>new Promise(r=>setTimeout(r,ms));
const frame=(id,b=Buffer.alloc(0))=>{const x=Buffer.alloc(6+b.length);x.writeUInt16BE(x.length);x.writeInt32BE(id,2);b.copy(x,6);return x;};
const i32=n=>{const b=Buffer.alloc(4);b.writeInt32BE(n);return b;};
async function until(fn,ms=8000,what='packet'){for(let i=0;i<ms/20;i++){const v=fn();if(v)return v;await delay(20);}throw Error('Timed out waiting for '+what);}

test('merchant quest menu keeps the shop, shop sends its defs, skill books teach their skill',{timeout:60000},async()=>{
 const dir=await fs.mkdtemp(path.join(os.tmpdir(),'mct-shopbook-')),port=41893,state=path.join(dir,'state.json');let child,ws;
 const bag=[51011,51012,51022,52001].map((id,i)=>({slot:100+i,id,count:1}));
 bag.push({slot:104,id:30101,count:2},{slot:105,id:30201,count:1}); // Quy Đơn (HP 250), Ninh Hoàn (MP 100)
 bag.push({slot:106,id:2001,count:1},{slot:107,id:2010,count:1},{slot:108,id:2007,count:1}); // Sơ Tu Đơn (lv 50), Chân Khí Đơn, Lệnh Ân Sư
 // Level 10 Thiếu Lâm next to Lưu Thủ Nghĩa (drug merchant, 20001), on quest 4061 Mua Thuốc.
 await fs.writeFile(state,JSON.stringify({roles:[{id:100001,name:'Mot',account:'mot',party:1,head:10,sex:0,body:158,level:10,copper:5000,scene:20001,x:64,y:58,combat:{hp:5,mp:1,cooldowns:{},castUntil:0},
  inventory:{pages:1,slots:bag,originalCatalogVersion:2},tasks:{active:{4061:{counts:[0]}},completed:{4060:1,4050:1}}},
  {id:100002,name:'Hai',account:'mot',party:1,head:10,sex:0,body:158,level:10,copper:5000,scene:20002,x:108,y:20,tasks:{active:{5400:{counts:[0]}},completed:{5300:1}}}],next:100003}));
 try{
  child=spawn(process.execPath,['server/index.cjs'],{env:{...process.env,OPEN_LOGIN:'1',MYSQL_URL:'',REDIS_URL:'',PORT:String(port),STATE_FILE:state,
   CDN_MISS_LOG:path.join(dir,'miss.json'),OFFLINE:'1',SAVE_INTERVAL_MS:'60000'},stdio:['ignore','pipe','pipe']});
  await once(child.stdout,'data');
  const {token}=await (await fetch(`http://127.0.0.1:${port}/api/login`,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({account:'mot'})})).json();
  ws=new WebSocket(`ws://127.0.0.1:${port}/ws`);await once(ws,'open');const msgs=[];
  ws.on('message',d=>{for(let o=0;o+6<=d.length;){const l=d.readUInt16BE(o);msgs.push([d.readInt32BE(o+2),d.subarray(o+6,o+l)]);o+=l;}});
  const t=Buffer.from(token),h=Buffer.alloc(8+t.length);h.writeUInt16BE(3);h.writeUInt16BE(t.length,2);t.copy(h,4);h.writeInt32BE(100001,4+t.length);ws.send(frame(1,h));
  await until(()=>msgs.some(m=>m[0]===102),8000,'S102');ws.send(frame(2,i32(20001)));await delay(500);

  // S320: npcId, icon, shopType, funcs, tasks. The shop row (kind 1) sits next to the quest row.
  msgs.length=0;ws.send(frame(300,i32(1030)));
  const menu=(await until(()=>msgs.find(m=>m[0]===320),8000,'S320'))[1];
  assert.equal(menu.readInt32BE(8),4,'drug shopType');
  let o=13;const funcs=[];for(let i=0;i<menu[12];i++){const id=menu.readInt32BE(o);o+=4;const n=menu.readUInt16BE(o);funcs.push({id,name:menu.toString('utf8',o+2,o+2+n),kind:menu[o+2+n]});o+=3+n;}
  assert.ok(funcs.some(f=>f.kind===1),'shop row present');
  const tasks=[];for(let i=0,c=menu[o++];i<c;i++){tasks.push(menu.readInt32BE(o));o+=5;}
  assert.ok(tasks.includes(4061),'quest row present');

  // C266 open: S240 defs (with 30301 Linh Lộ) arrive before the S246 goods list.
  msgs.length=0;ws.send(frame(266,i32(1030)));
  await until(()=>msgs.some(m=>m[0]===246),8000,'S246');
  const ids=msgs.map(m=>m[0]),defs=new Set(msgs.filter(m=>m[0]===240).flatMap(m=>parseDefs(m[1]).map(d=>d.id)));
  assert.ok(ids.indexOf(240)>=0&&ids.indexOf(240)<ids.indexOf(246),'defs before goods');
  assert.ok(defs.has(30301),'Linh Lộ def sent');

  // C260 use: i32 id, i16 slot, i32 count.
  const use=async it=>{msgs.length=0;const b=Buffer.alloc(10);b.writeInt32BE(it.id);b.writeInt16BE(it.slot,4);b.writeInt32BE(1,6);ws.send(frame(260,b));
   const n=await until(()=>msgs.find(m=>m[0]===112),8000,'notice '+it.id);return n[1].toString('utf8',3);};
  assert.match(await use(bag[1]),/Đã học được Canh Phong Tảo Diệp/);
  assert.ok(msgs.some(m=>m[0]===211||m[0]===1212),'skill list pushed');
  assert.match(await use(bag[0]),/Đã học Vi Đà Côn Pháp rồi/);
  assert.match(await use(bag[2]),/không thuộc môn phái/);
  assert.match(await use(bag[3]),/Cần đạt cấp 21/);
  // Original drugs: one per use with their own amount, then the shared cooldown (S245) blocks a second.
  const useQuiet=async it=>{msgs.length=0;const b=Buffer.alloc(10);b.writeInt32BE(it.id);b.writeInt16BE(it.slot,4);b.writeInt32BE(1,6);ws.send(frame(260,b));await delay(300);return msgs;};
  assert.ok((await useQuiet(bag[4])).some(m=>m[0]===245),'HP pill cooldown pushed');
  await useQuiet(bag[4]);                          // inside the cooldown: not used
  await useQuiet(bag[5]);
  assert.match(await use(bag[6]),/Cần đạt cấp 50/);          // Sơ Tu Đơn needs level 50: kept
  assert.match(await use(bag[7]),/\+500 chân khí/);
  await useQuiet(bag[8]);                                     // Lệnh Ân Sư: the mentor panel spends it
  ws.close();await delay(200);

  // A merchant that is not type 3: Giả Ý Bính (Tiểu Nhị, Tương Dương) sells Đùi Gà for quest 5400. The
  // original server gave him a shop row; his menu keeps it next to the quest, and his shop has the food.
  ws=new WebSocket(`ws://127.0.0.1:${port}/ws`);await once(ws,'open');msgs.length=0;
  ws.on('message',d=>{for(let o=0;o+6<=d.length;){const l=d.readUInt16BE(o);msgs.push([d.readInt32BE(o+2),d.subarray(o+6,o+l)]);o+=l;}});
  const h2=Buffer.from(h);h2.writeInt32BE(100002,4+t.length);ws.send(frame(1,h2));
  await until(()=>msgs.some(m=>m[0]===102),8000,'S102 Tương Dương');ws.send(frame(2,i32(20002)));await delay(500);
  msgs.length=0;ws.send(frame(300,i32(1090)));
  const menu2=(await until(()=>msgs.find(m=>m[0]===320),8000,'S320 Tiểu Nhị'))[1];
  assert.ok(menu2[12]>=1&&menu2[13+4+2+menu2.readUInt16BE(17)]===1,'Tiểu Nhị shop row');
  msgs.length=0;ws.send(frame(266,i32(1090)));
  const list=(await until(()=>msgs.find(m=>m[0]===246),8000,'S246 Tiểu Nhị'))[1];
  const goods=[];for(let i=0;i<list.readUInt16BE(5);i++)goods.push(list.readInt32BE(7+i*8));
  assert.ok(goods.includes(20005),'Đùi Gà Thơm Phức on sale');
  // SIGTERM flushes the state: the HP pill was used once (cooldown), the MP pill once, both restored.
  ws.terminate();const exit=once(child,'exit');child.kill();await exit;
  const saved=JSON.parse(await fs.readFile(state,'utf8')).roles.find(r=>r.id===100001);
  const left=id=>saved.inventory.slots.filter(it=>it.id===id).reduce((n,it)=>n+it.count,0);
  assert.equal(left(30101),1,'one Quy Đơn left');
  assert.equal(left(30201),0,'Ninh Hoàn used');
  assert.equal(left(2001),1,'Sơ Tu Đơn kept below level 50');assert.equal(left(2010),0,'Chân Khí Đơn used');assert.equal(left(2007),1,'Lệnh Ân Sư not spent by a double-click');
  assert.ok(saved.combat.hp>=250,'HP restored by Quy Đơn');
  assert.ok(saved.combat.mp>=100,'MP restored by Ninh Hoàn');
 }finally{ws?.terminate();if(child&&child.exitCode===null){const exit=once(child,'exit');child.kill();await exit;}await fs.rm(dir,{recursive:true,force:true});}
});
