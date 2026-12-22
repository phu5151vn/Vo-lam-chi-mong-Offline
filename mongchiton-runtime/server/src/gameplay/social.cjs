// Wire layouts follow the original team and social client readers (ids in chunk-NS4DOI7Q.js).
//   friend panel tabs (`kind`): 0 hảo hữu (r.friends), 2 sổ đen (r.blacklist), 3 gần đây (r.recent)
//   C 392 add by name {u8 kind, str} / 409 add by id {u8 kind, u32} / 393 remove {u8 kind, u32}
//   C 408 search {u16 page, str} -> S 415 {u16 page, str, u8 n, n*(u32 id, str, u16 level, u8 party)}
//   C 396 mood faces {str} / 397 mood text {str} -> S 411 {str faces, str text, i32 couple favor}
//   C 398 {u32 id} -> S 412 {u32 id, str faces, str text}
//   C 399 give roses {u32 id, u8 n, n*u16 slot} -> S 413 {u8 1=received, u32 id, str, u16 count, i32 favor, u8 spouse}
//   S 410 favor {u8 n, n*(u32 id, i32 favor)}, S 416 {str} friend made
const KIND={friend:0,black:2,recent:3},LISTS={0:'friends',2:'blacklist',3:'recent'};
// chunk-UJGHBMCD.js: a search page is full at 5 rows. The 40 kills / 20 tiles / +1 favor rule is the
// client's own text; one favor point per rose and the list caps are LOCAL.
const SEARCH_PAGE=5,FAVOR_KILLS=40,FAVOR_RANGE=20,FAVOR_PER_ROSE=1,MAX_LIST=200,MAX_RECENT=30,MAX_MOOD=60;
const isRose=id=>id>=1201&&id<=1206;
const plain=s=>String(s||'').normalize('NFD').replace(/\p{M}/gu,'').replace(/[đĐ]/g,'d').toLowerCase();
module.exports = function ({send,clients,roles,save,scenes,stats,solo=null,inventory=null,spouse=()=>0,coupleFavor=()=>0,addCoupleFavor=()=>{}}) {
  const teams=new Map(), invites=new Map(), requests=new Map();let revision=0;
  const online=id=>[...clients].find(p=>p.ready&&p.role?.id===id);
  const team=ws=>[...teams.values()].find(t=>t.members.includes(ws.role.id));
  const role=id=>roles().find(r=>r.id===id);
  function read(b){let p=0;const take=n=>{if(p+n>b.length)throw Error('social length');const a=p;p+=n;return a;};return {u8:()=>b.readUInt8(take(1)),u16:()=>b.readUInt16BE(take(2)),u32:()=>b.readUInt32BE(take(4)),i32:()=>b.readInt32BE(take(4)),str:()=>{const n=b.readUInt16BE(take(2));return b.toString('utf8',take(n),p);},end:()=>{if(p!==b.length)throw Error('social length');}};}
  function info(ws){const t=team(ws);send(ws,435,w=>{w.u32(++revision).i32(t?.id??-1).u8(flagsOf(ws.role)[0]).u8(flagsOf(ws.role)[1]).u8(flagsOf(ws.role)[2]).u8(7).str(t?.declare||'').i32(t?.leader||0).u8(t?.members.length||0);for(const id of t?.members||[]){const r=role(id),s=stats(r),on=online(id);w.i32(id).str(r.name).u8(r.party||0).u8(r.head||0).u16(r.level).i32(r.combat?.hp??s.hp).i32(s.hp).str('').i32(r.scene).str(scenes.get(r.scene)?.name||'').i16(r.x).i16(r.y).u8((r.scene===ws.role.scene?1:0)|(on?2:0));}});}
  function sync(t){for(const id of t.members){const p=online(id);if(p)info(p);}}
  // The three check boxes are the player's own, with or without a team (S435 order: auto-accept invites
  // while alone, auto-admit as leader, show the panel). Default LOCAL: ask first, panel shown.
  const flagsOf=r=>Array.isArray(r.teamFlags)?r.teamFlags:[0,0,1];
  // A team is named after its creator, who may have left it since: never reuse a live id.
  function create(ws){let t=team(ws);if(!t){let tid=ws.role.id;while(teams.has(tid))tid+=1000000;t={id:tid,leader:ws.role.id,members:[ws.role.id],declare:''};teams.set(t.id,t);}return t;}
  function leave(ws){const t=team(ws);if(!t)return;t.members=t.members.filter(id=>id!==ws.role.id);if(!t.members.length)teams.delete(t.id);else {if(t.leader===ws.role.id)t.leader=t.members[0];sync(t);}info(ws);}
  function row(w,r){w.u32(r.id).str(r.name).u16(r.level).u8(online(r.id)?1:0).str(online(r.id)?scenes.get(r.scene)?.name||'':'');}
  function add(a,b){a.friends||=[];if(!a.friends.includes(b.id))a.friends.push(b.id);const p=online(a.id);if(p)send(p,402,w=>{w.u8(0);row(w,b);});}
  const notice=(ws,text)=>send(ws,112,w=>w.u8(1).str(text));
  const mood=r=>({faces:'1000',text:'',...r.mood});
  function sendMood(ws){const m=mood(ws.role);send(ws,411,w=>w.str(m.faces).str(m.text).i32(coupleFavor(ws.role)));}
  function sendFavors(ws,rows){const list=rows.filter(a=>ws.role.favors?.[a.id]).slice(0,255);if(list.length)send(ws,410,w=>{w.u8(list.length);for(const a of list)w.u32(a.id).i32(ws.role.favors[a.id]);});}
  // Favor belongs to the pair; both characters keep a copy so either can be read alone.
  function addFavor(a,b,n){for(const [x,y]of [[a,b],[b,a]]){x.favors||={};x.favors[y.id]=Math.min(0x7fffffff,(x.favors[y.id]||0)+n);const p=online(x.id);if(p)sendFavors(p,[y]);}if(spouse(a)===b.id)addCoupleFavor(a,b,n);save();}
  function put(r,kind,other){const list=LISTS[kind],p=online(r.id);r[list]=(r[list]||[]).filter(n=>n!==other.id);if(kind===KIND.recent){r[list].unshift(other.id);r[list].length=Math.min(r[list].length,MAX_RECENT);}else r[list].push(other.id);if(p)send(p,402,w=>{w.u8(kind);row(w,other);});}
  // "Gần": people you chatted or teamed with, newest first.
  function met(a,b){if(!a||!b||a.id===b.id)return;for(const [x,y]of [[a,b],[b,a]])if(x.recent?.[0]!==y.id)put(x,KIND.recent,y);save();}
  const muted=(r,id)=>!!r?.blacklist?.includes(id);
  function befriend(ws,kind,other,name){const r=ws.role;if(kind!==KIND.friend&&kind!==KIND.black)return;
    if(!other){notice(ws,name?`Không tìm thấy người chơi ${name}.`:'Không tìm thấy người chơi này.');return;}
    if(other.id===r.id){notice(ws,'Không thể thêm chính mình.');return;}
    if((r[LISTS[kind]]||[]).includes(other.id)){notice(ws,`${other.name} đã có trong danh sách.`);return;}
    if((r[LISTS[kind]]||[]).length>=MAX_LIST){notice(ws,'Danh sách đã đầy.');return;}
    if(kind===KIND.black){put(r,kind,other);save();notice(ws,`Đã thêm ${other.name} vào sổ đen.`);return;}
    const p=online(other.id);
    if(p){notice(ws,`Đã gửi lời mời kết bạn tới ${other.name}.`);if(!muted(other,r.id)){requests.set(other.id+':'+r.id,Date.now()+60000);send(p,405,w=>w.u32(r.id).str(r.name).u16(r.level).u8(r.head||0).u8(r.party||0).str(''));}}
    // Solo play (data/solo-rules.json offlineConsent, LOCAL): an offline character that may be answered for accepts.
    else if(solo?.consent(ws,other)){add(r,other);add(other,r);save();notice(ws,`${other.name} đang ngoại tuyến, đã tự đồng ý kết bạn.`);}
    else notice(ws,`${other.name} đang ngoại tuyến, chưa thể kết bạn.`);
  }
  // The panel sends bag slots only, so each chosen stack is given whole, as its cell shows it.
  function giveRoses(ws,other,slots){const r=ws.role;if(!inventory||!other||other.id===r.id||!slots.length||slots.length>4)return;
    if(!(r.friends||[]).includes(other.id)&&spouse(r)!==other.id){notice(ws,'Chỉ có thể tặng hoa cho hảo hữu.');return;}
    const picks=[...new Set(slots)].map(slot=>r.inventory?.slots.find(it=>it.slot===slot&&slot>=100&&isRose(it.id)));
    if(picks.some(it=>!it)){notice(ws,'Đạo cụ không phải hoa hồng, không thể tặng!');return;}
    const count=picks.reduce((n,it)=>n+it.count,0);if(count>65535){notice(ws,'Mỗi lần chỉ tặng được tối đa 65535 bông.');return;}
    if(!inventory.take(r,picks.map(it=>({slot:it.slot,id:it.id,count:it.count}))))return;
    const favor=count*FAVOR_PER_ROSE,couple=spouse(r)===other.id;addFavor(r,other,favor);inventory.snapshot(ws);
    const tell=(peer,dir,who)=>send(peer,413,w=>w.u8(dir).u32(who.id).str(who.name).u16(count).i32(favor).u8(couple?1:0));
    tell(ws,0,other);const p=online(other.id);if(p)tell(p,1,r);if(couple){sendMood(ws);if(p)sendMood(p);}
  }
  // Every 40 monsters killed while a team mate who is a friend stands within 20 tiles: +1 favor.
  const hunts=new Map();
  function hunted(ws){const r=ws.role,t=team(ws);if(!t)return;for(const id of t.members){const p=id!==r.id&&r.friends?.includes(id)&&online(id);if(!p||p.role.scene!==r.scene||(p.entity?.place??p.role.scene)!==(ws.entity?.place??r.scene)||Math.max(Math.abs(p.role.x-r.x),Math.abs(p.role.y-r.y))>FAVOR_RANGE)continue;const key=Math.min(r.id,id)+':'+Math.max(r.id,id),n=(hunts.get(key)||0)+1;hunts.set(key,n%FAVOR_KILLS);if(n>=FAVOR_KILLS)addFavor(r,p.role,1);}}
  function join(own,ws){own.members.push(ws.role.id);for(const n of own.members)if(n!==ws.role.id)met(role(n),ws.role);sync(own);}
  function handle(ws,id,b){if(!ws.ready)return false;const q=read(b),r=ws.role,t=team(ws);
    if(id===420){q.end();sync(create(ws));}
    else if(id===421){const mode=q.u8(),value=mode===0?q.i32():q.str(),target=mode===0?online(value):[...clients].find(p=>p.ready&&p.role?.name===value);q.end();if(!target){notice(ws,'Người chơi không trực tuyến.');return true;}if(target===ws)return true;if(team(target)){notice(ws,`${target.role.name} đã có nhóm.`);return true;}const own=create(ws);if(own.leader!==r.id){notice(ws,'Chỉ đội trưởng mới được mời.');return true;}if(own.members.length>=7){notice(ws,'Nhóm đã đủ người.');return true;}
      if(muted(target.role,r.id))return true;if(flagsOf(target.role)[0]){join(own,target);return true;}invites.set(target.role.id+':'+r.id,{team:own.id,until:Date.now()+60000});send(target,437,w=>w.u8(1).i32(r.id).str(r.name).u16(r.level));sync(own);}
    else if(id===423){const target=q.i32();q.end();const own=teams.get(target),leader=own&&online(own.leader);if(leader&&!t&&own.members.length<7&&flagsOf(leader.role)[1]){join(own,ws);return true;}if(leader&&!t&&own.members.length<7){invites.set(own.leader+':'+r.id,{team:own.id,applicant:r.id,until:Date.now()+60000});send(leader,437,w=>w.u8(3).i32(r.id).str(r.name).u16(r.level));}}
    else if(id===422||id===427){const accept=q.u8(),from=q.i32();q.end();const key=r.id+':'+from,inv=invites.get(key);invites.delete(key);if(!accept||!inv||inv.until<Date.now())return true;const own=teams.get(inv.team);const joining=id===427?online(inv.applicant):ws;if(own&&joining&&!team(joining)&&own.members.length<7)join(own,joining);}
    else if(id===424){q.end();leave(ws);}
    else if(id===425||id===426){const target=q.i32();q.end();if(t?.leader===r.id&&target!==r.id&&t.members.includes(target)){if(id===426)t.leader=target;else {t.members=t.members.filter(n=>n!==target);const p=online(target);if(p)info(p);}sync(t);}}
    else if(id===428){const kind=q.u8(),value=q.u8();q.end();if(kind>=1&&kind<=3){const f=flagsOf(r).slice();f[kind-1]=value?1:0;r.teamFlags=f;save();info(ws);}}
    else if(id===429){const text=q.str();q.end();if(t?.leader===r.id){t.declare=text.slice(0,100);sync(t);}}
    else if(id===430){q.end();info(ws);}
    else if(id===431){const page=q.u16();q.end();const all=[...teams.values()],rows=all.slice(Math.max(0,page-1)*20,page*20);send(ws,438,w=>{w.u16(page).u16(Math.max(1,Math.ceil(all.length/20))).u8(7).u8(rows.length);for(const x of rows){const leader=role(x.leader);w.i32(x.id).i32(x.leader).str(leader.name).u16(leader.level).u8(x.members.length).str(x.declare);}});}
    else if(id===432){const page=q.u16(),name=q.str();q.end();const all=[...clients].filter(p=>p.ready&&p!==ws&&p.role.scene===r.scene&&plain(p.role.name).includes(plain(name))),rows=all.slice(Math.max(0,page-1)*20,page*20);send(ws,439,w=>{w.u16(page).u16(Math.max(1,Math.ceil(all.length/20))).u8(rows.length);for(const p of rows)w.i32(p.role.id).str(p.role.name).u16(p.role.level).u8(p.role.party||0).str('').i32(0).str('').u8(0);});}
    else if(id===433){const target=q.i32();q.end();const own=teams.get(target);send(ws,440,w=>{w.i32(target).u8(own?.members.length||0);for(const n of own?.members||[]){const a=role(n);w.i32(n).str(a.name).u16(a.level).u8(a.party||0);}});}
    else if(id===392||id===409){const kind=q.u8(),key=id===392?q.str().normalize('NFC').trim():q.u32();q.end();befriend(ws,kind,id===392?roles().find(a=>a.name===key):role(key),id===392?key:'');}
    else if(id===394){const target=q.u32(),accept=q.u8();q.end();const key=r.id+':'+target,until=requests.get(key);requests.delete(key);const other=role(target);if(accept&&until>Date.now()&&other){add(r,other);add(other,r);save();for(const [x,y]of [[r,other],[other,r]]){const p=online(x.id);if(p)send(p,416,w=>w.str(y.name));}}}
    else if(id===393){const kind=q.u8(),target=q.u32();q.end();const list=LISTS[kind];if(!list)return true;
      if(kind===KIND.friend){if(spouse(r)===target){notice(ws,'Giữa phu thê không thể xóa.');return true;}if(r.favors)delete r.favors[target];const other=role(target);if(other?.favors)delete other.favors[r.id];}
      r[list]=(r[list]||[]).filter(n=>n!==target);send(ws,403,w=>w.u8(kind).u32(target));save();}
    else if(id===396||id===397){const text=q.str().normalize('NFC');q.end();const m=mood(r);if(id===396){if(!/^[0-3]{4}$/.test(text))return true;m.faces=text;}else m.text=[...text].slice(0,MAX_MOOD).join('');r.mood=m;save();sendMood(ws);}
    else if(id===398){const target=q.u32();q.end();const other=role(target);if(other)send(ws,412,w=>{const m=mood(other);w.u32(target).str(m.faces).str(m.text);});}
    else if(id===399){const target=q.u32(),slots=[];for(let n=q.u8();n>0;n--)slots.push(q.u16());q.end();giveRoses(ws,role(target),slots);}
    else if(id===407){const kind=q.u8(),flags=q.u8(),token=q.u32(),offset=q.u16(),count=q.u8(),query=q.str();q.end();const want=plain(query),all=(r[LISTS[kind]]||[]).map(role).filter(a=>a&&plain(a.name).includes(want)),rows=all.slice(offset,offset+Math.min(count,64));send(ws,414,w=>{w.u8(kind).u32(token).u8(flags).str(query).u16(all.length).u16(offset).u8(rows.length);for(const a of rows)row(w,a);});if(kind===KIND.friend)sendFavors(ws,rows);}
    else if(id===408){const page=Math.max(1,q.u16()),query=q.str();q.end();const want=plain(query),rows=[...clients].filter(p=>p.ready&&p.role&&p!==ws&&plain(p.role.name).includes(want)).map(p=>p.role).sort((a,b)=>a.id-b.id).slice((page-1)*SEARCH_PAGE,page*SEARCH_PAGE);
      send(ws,415,w=>{w.u16(page).str(query).u8(rows.length);for(const a of rows)w.u32(a.id).str(a.name).u16(a.level).u8(a.party||0);});}
    else return false;
    return true;
  }
  function presence(ws,isOnline){for(const peer of clients)if(peer.ready&&peer!==ws&&peer.role?.friends?.includes(ws.role.id))send(peer,404,w=>w.u32(ws.role.id).u8(isOnline?1:0).u16(ws.role.level).str(isOnline?scenes.get(ws.role.scene)?.name||'':''));}
  // members(roleId) -> team member ids or []; members(ws) -> team member ids, or [own id] when not in a team.
  const members=x=>{if(typeof x==='number')return [...teams.values()].find(t=>t.members.includes(x))?.members.slice()||[];return team(x)?.members.slice()||[x.role.id];};
  return {handle,info,members,team,teams:()=>[...teams.values()],met,muted,hunted,login:ws=>{info(ws);sendMood(ws);presence(ws,true);},tick:ws=>{if(team(ws)&&Date.now()-(ws.socialUpdated||0)>2000){ws.socialUpdated=Date.now();info(ws);}},logout:ws=>{leave(ws);presence(ws,false);}};
};
