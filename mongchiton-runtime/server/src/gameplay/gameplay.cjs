const {selectTargets}=require('../combat/targets.cjs');
const timing=require('../combat/timing.cjs');
const { support, attackSkill, learned } = require("./skill-rules.cjs");
const { NEWER } = require("../client-build.cjs");
const newerSystems = require("./newer-systems.cjs");
const guildFlags = require('./guild-flags.cjs');
const extraSystems = require("./extra-systems.cjs");
const bookCombat = require("./kungfu/combat.cjs");
const monsterFactor = r => (NEWER ? newerSystems.MODULES.medals.monsterFactor(r) : 1);
// The Lục Long, Kim Phụng Điêu and Hồn Vực skills belong to the panels of the newer client build.
const definitions = [...require("../../data/skills.json"), ...(NEWER ? require("./luc-long.cjs").skillDefs() : [])];
const { requiredExp, reward } = require("./progression.cjs");
const itemBuffRules = require("./item-buffs.cjs");
const DUMMY_MAX_HP = 2_000_000_000;
// Some publisher items carry base stats in the trillions (113901 Phong Lôi Phù: 6.9e12 attack, 8.1e12 HP).
// Their item record is f64, but every packet with a final stat (S113, S380, S110...) uses i32: an uncapped
// total threw during login, the socket closed and the client reconnected for ever.
const STAT_CAP = 2_000_000_000;
const capStats = (s) => { for (const k of Object.keys(s)) s[k] = Math.min(STAT_CAP, s[k]); return s; };
const { hitRoll, rules: combatRules } = require("../combat/hit-roll.cjs");
const { passiveStats, drainAmount, level: skillLevel, kungfuBonus } = require("../combat/skill-stats.cjs");
const combatPower = require("./combat-power.cjs");
// S109 Attack in the client's field order (attacker, target, skill, dmg, flags, hp).
const { writeAttack, FLAG: HIT } = require("../combat/attack-packet.cjs");
const byId = new Map(definitions.map((d) => [d.id, d]));
// MP cost of the Giáng Long chưởng tiers (88001-88003, gl18.cjs), which have no skill-runtime
// rule: the original client's tooltip formula, chunk-YK442HTZ `ut` = round(10 + res.depValue *
// level / 10) (the client uses it when the server's mpCost is 0). The chưởng's level is the thức
// count, so 16..21 (88001), 106..146 (88002), 1054 (88003). S211 sends it and a cast charges it,
// so the tooltip and the deduction agree. null for every other skill.
const CHUONG = new Set(require("./gl18.cjs").rows.map((v) => v.skill).filter(Boolean));
const chuongMp = (id, level) =>
  CHUONG.has(id) ? Math.round(10 + ((byId.get(id)?.depValue || 0) * (level || 0)) / 10) : null;
module.exports = function gameplay({ send: sendRaw, clients, save, world, collision, roles = () => [...clients].map(p=>p.role).filter(Boolean), scenes = new Map(), transfer, landing = () => null, trainingDummy = !scenes.size, createRole = null, bugReports = null, landHits = false }) {
  // Every blow on a player passes here as the S109 that player gets: the death report keeps the last ones.
  const send = (ws, id, fn) => id !== 109 || !ws.role ? sendRaw(ws, id, fn)
    : sendRaw(ws, id, w => { fn(w); const a = writeAttack.last; if (a?.target === ws.role.id) deathReport.hit(ws, a); });
  const deathReport = require("./death-report.cjs")({ send: sendRaw, skill: id => byId.get(id),
    who: (id, ws) => { const p = [...clients].find(v => v.role?.id === id)?.role; if (p) return { kind: 1, name: p.name, party: p.party, level: p.level, skills: p.known };
      const d = [...(dummies.get(where(ws))?.values() || [])].find(v => v.id === id); return d ? { kind: 2, name: d.name, party: 0, level: d.level || 1 } : null; },
    effects: ws => Object.values(ws.entity ? effects.state(ws.entity) : {}), place: ws => scenes.get(ws.role.scene)?.name || '', maxHp: r => stats(r).hp });
  const dummies = new Map();
  // Monsters are kept per world place: the scene ID, or a private dungeon copy (instances.cjs).
  const where = ws => ws.place?.scene === ws.role.scene ? ws.place.key : ws.role.scene;
  const combo = require("./pve-combo.cjs").createCombo({send,changed:ws=>{
    if(ws.entity)for(const peer of world.observers(ws.entity))
      send(peer,116,w=>{w.u32(ws.role.id);require('./appearance.cjs').write(w,ws.role);});
  }});
  const { Effects, acupoint } = require("../combat/effects.cjs");
  const effects = new Effects({ send, world, onPulse: (entity,e,elapsed) => {
    if(itemBuffRules.recover(entity.peer,e,elapsed,{stats,mana})){sheet(entity.peer);self(entity.peer);jump.state(entity.peer);send(entity.peer,212,w=>w.i32(entity.peer.role.combat.mp??stats(entity.peer.role).mp).i32(stats(entity.peer.role).mp));save();return;}
    // Damage-over-time on a PLAYER victim (poison 53012, ám khí 5003-5006, etc.): the monster branch
    // below has no actor for a player, so route it through pvp.dot, which respects PK rules. (Bug fix.)
    if(entity.peer&&e.healPct){const r=entity.peer.role,max=stats(r).hp,hp=currentHp(r);if(hp>0&&hp<max){r.combat.hp=Math.min(max,hp+Math.floor(max*e.healPct/100*elapsed/1000));for(const peer of world.observers(entity))send(peer,110,w=>w.u32(r.id).i32(r.combat.hp).i32(max));self(entity.peer);save();}return;}
    if(entity.peer&&(books.immune(entity)||e.perSecond&&books.guarded(entity)))return;   // Du Long; Phần Thiên Phòng Thủ stops losses by % of HP
    if(entity.peer){if((e.perSecond||e.dps)&&pvp.dot(entity,e,elapsed)&&e.anqi){const by=online(e.sourceId);if(by)weapon.counted(by,'pvp');}return;}
    const actor=entity.actor;
    if(!actor || actor.hp<=0)return;
    // Ám khí damage-over-time (weapon.cjs buffSpec): HP per second from the shot, sent as S109 with the
    // DOT flag (the client's landDot) so the tick shows like the original's.
    if(e.dps){
      const exact=(e.fractionalDamage||0)+e.dps*elapsed/1000,damage=Math.min(actor.hp,Math.floor(exact));
      e.fractionalDamage=exact-Math.floor(exact);if(damage<=0)return;actor.hp-=damage;
      for(const peer of world.observers(entity)){send(peer,109,w=>writeAttack(w,{attacker:e.sourceId||0,target:entity.id,skill:e.id,dmg:damage,flags:HIT.DOT,hp:actor.hp}));send(peer,110,w=>w.u32(entity.id).i32(actor.hp).i32(actor.maxHp||DUMMY_MAX_HP));}
      if(actor.hp===0){const by=online(e.sourceId);if(by&&e.anqi&&actor.cfgId)weapon.counted(by,'kill');killed(actor,e.sourceId||0);}
      save();return;
    }
    const exact=(e.fractionalDamage||0)+(actor.maxHp||DUMMY_MAX_HP)*e.perSecond*elapsed/1000;
    const damage=Math.min(actor.hp,Math.floor(exact));e.fractionalDamage=exact-Math.floor(exact);
    actor.hp-=damage;
    for(const peer of world.observers(entity)) send(peer,110,w=>w.u32(entity.id).i32(actor.hp).i32(actor.maxHp||DUMMY_MAX_HP));
    if(actor.hp===0) killed(actor,e.sourceId||0);
    save();
  }, onChange: entity => {
    if(entity.peer){const ws=entity.peer;ws.role.combat.hp=Math.min(currentHp(ws.role),stats(ws.role).hp);mana(ws);jump.pp(ws);sheet(ws);self(ws);send(ws,614,w=>w.u16(movementSpeed(ws)));jump.state(ws);save();}
  } });
  const mountDebuffs = require("./mount-debuffs.cjs");
  const { SkillRuntime } = require("../combat/skill-runtime.cjs");
  const runtime = new SkillRuntime({ effects, definitions: byId, knock: (caster,target,distance) => {
    const dx=Math.sign(target.x-caster.x),dy=Math.sign(target.y-caster.y);
    const x=target.x+dx*distance,y=target.y+dy*distance;
    if((!dx&&!dy)||!collision?.canStep(target.scene,target.x,target.y,x,y))return false;
    world.move(target,x,y);
    if(target.actor){target.actor.x=x;target.actor.y=y;}
    if(target.peer){target.peer.role.x=x;target.peer.role.y=y;save();}
    for(const peer of world.observers(target))send(peer,217,w=>w.u32(target.id).i16(x).i16(y).u8(0));
    return true;
  } });
  const jump = new (require("../movement/jump.cjs").Jump)({send,world,collision,stats,effects,save,speed:movementSpeed});
  const status = (r,id) => (r.combat?.effects?.[id]?.until||0)>Date.now();
  // 53021 and the ám khí status 5001 "Ám Khí Trì" (its 0.7 is a LOCAL value, weapon.cjs) slow walking.
  // Trận pháp: C 2280/2281, docs/PROTOCOL-TRAN-PHAP.md.
  const formation = require("./formation.cjs")({send,save,clients,team:ws=>social.team(ws),teams:()=>social.teams(),
    spouse:r=>r.wedding?.spouse||0,mana:ws=>mana(ws),maxMana:r=>stats(r).mp,
    changed:ws=>{ws.role.combat.hp=Math.min(currentHp(ws.role),stats(ws.role).hp);sheet(ws);self(ws);resources(ws);send(ws,614,w=>w.u16(movementSpeed(ws)));}});
  function movementSpeed(ws) {const api=require('./mounts.cjs');return Math.floor((150+api.bonuses(ws.role)[8]+(ws.role.inventory?inventory.bonuses(ws.role).moveSpeed+lianti.extra(ws.role).moveSpeed:0))*(1+formation.extra(ws.role).movePct/100)*(status(ws.role,53021)||status(ws.role,5001)||status(ws.role,54021)?.7:1)*bookCombat.slowed(ws.role));}
  // What the fighting mount's debuffs leave of a stat (1 without one), for a player role or a monster entity.
  const weak = (r,stat) => mountDebuffs.kept(id=>status(r,id),stat)*bookCombat.kept(id=>status(r,id),stat);
  const weakened = (entity,stat) => mountDebuffs.kept(id=>effects.has(entity,id),stat)*bookCombat.kept(id=>effects.has(entity,id),stat);
  const online = id => id ? [...clients].find(p => p.ready && p.role?.id === id) : undefined;
  const monsterAI=require('./monster-ai.cjs')({world,collision,effects,send,
    alive:ws=>currentHp(ws.role)>0,
    hurt:(ws,d)=>{
      if(jump.flying(ws))return;
      const own=stats(ws.role),paint=guardPct(ws.role);
      if(hitRoll({level:d.level||1,dodge:own.dodge,foeLevel:ws.role.level}).miss){
        ws.role.combat.inCombatUntil=Date.now()+10000;
        for(const peer of world.observers(ws.entity))send(peer,109,w=>writeAttack(w,{attacker:d.id,target:ws.role.id,skill:50000,flags:HIT.MISS,hp:currentHp(ws.role)}));
        return;
      }
      if(woken(ws.entity))return;
      const damage=Math.max(1,Math.floor((12+(d.level||1)*3-own.def*.2)*weakened(d.entity,'atk')*Math.max(0,1-paint.reducePct/100)));
      if(deflect(ws,damage,d))return;
      meditation.stop(ws);
      const before=currentHp(ws.role),hp=Math.max(0,before-damage);
      ws.role.combat.hp=hp;ws.role.combat.inCombatUntil=Date.now()+10000;
      for(const peer of world.observers(ws.entity)){
        send(peer,109,w=>writeAttack(w,{attacker:d.id,target:ws.role.id,skill:50000,dmg:before-hp,hp}));
        send(peer,110,w=>w.u32(ws.role.id).i32(hp).i32(stats(ws.role).hp));
        if(hp===0)send(peer,111,w=>w.u32(ws.role.id).u32(d.id));
      }
      if(hp===0){fallen(ws,{id:d.id,name:d.name});}
      self(ws);resources(ws);save();
    },
  });
  const {dragonGuard}=require('./shenbing.cjs');
  // Whether a blow never lands. First Thần Long Kháng of a legendary amulet, which also stops ám khí (`pure`).
  // Càn Khôn Đại Nã Di (58005): now and then a blow lands on an enemy within reach instead (1%, 10 tiles).
  // Monsters only: a blow turned onto a bystander would be PK nobody chose.
  function deflect(ws,damage,by=null,pure=false) {
    if(books.immune(ws.entity))return true;   // Du Long Hộ Thể
    const guard=dragonGuard(ws.role);
    if(guard){
      if(guard==='new'){const r=ws.role,max=stats(r).hp;r.combat.hp=max;notice(ws,'Thần Long Kháng: vô địch 5 giây, sinh lực hồi đầy.');
        for(const peer of new Set([...(ws.entity?world.observers(ws.entity):[]),ws]))send(peer,110,w=>w.u32(r.id).i32(max).i32(max));self(ws);resources(ws);save();}
      return true;
    }
    if(pure)return false;
    const r=ws.role;if(!ws.entity||!skillLevel(r,58005))return false;
    const near=[...(dummies.get(where(ws))?.values()||[])].filter(a=>a.cfgId&&![2456,2457].includes(a.cfgId)&&a.hp>0&&!a.respawning)
      .map(a=>({actor:a,validEnemy:true,alive:true,distance:Math.max(Math.abs(a.x-r.x),Math.abs(a.y-r.y))}))
      .sort((a,b)=>(b.actor===by)-(a.actor===by)||a.distance-b.distance);
    const turned=runtime.redirect(r,near,damage);if(!turned)return false;
    const d=turned.target.actor,n=Math.min(d.hp,damage);d.hp-=n;monsterAI.engage(d,ws);
    broadcast(d,109,w=>writeAttack(w,{attacker:r.id,target:d.id,skill:58005,dmg:n,hp:d.hp}));
    broadcast(d,110,w=>w.u32(d.id).i32(d.hp).i32(d.maxHp||DUMMY_MAX_HP));
    if(d.hp===0)killed(d,r.id);
    return true;
  }
  function killed(d,killer) {
    if(d.respawning)return;d.respawning=true;effects.clear(d.entity);
    broadcast(d,111,w=>w.u32(d.id).u32(killer));
    if (d.exp) {
      const ws = [...clients].find(peer => peer.ready && peer.role?.id === killer && peer.role.scene === d.entity.scene);
      if (ws) {
        combo.kill(ws,d.id);
        social.hunted(ws);
        tasks.event(ws,1,d.cfgId||d.id,d.entity.scene);
        shouji.kill(ws,d.name,d.entity.scene);
        mounts.gain(ws,require("../../data/mount-rules.json").killExp*itemBuffRules.mountExpMultiplier(ws.role));
        const gainedExp = Math.floor(d.exp * (itemBuffRules.expMultiplier(ws.role) + (NEWER ? newerSystems.MODULES.conGiap.expBonus(ws.role) : 0) + extraSystems.expBonus(ws.role)));
        const levels = reward(ws.role, gainedExp, d.copper);
        if (levels && currentHp(ws.role) > 0) { ws.role.combat.hp = stats(ws.role).hp; ws.role.combat.mp = stats(ws.role).mp; state(ws); }
        sheet(ws); self(ws);
        notice(ws, `Hạ ${d.name}: +${gainedExp} EXP, +${d.copper} đồng.${levels ? ` Đạt cấp ${ws.role.level}, +${levels * 5} điểm tiềm năng!` : ""}`);
        drops.killed(ws, d);
        extra.killed(ws, d);
        save();
      }
    }
    activity.killed(d,killer);
    if(d.arenaBot){arena.botDown(d,killer);return;}
    if(d.dungeon!==undefined){instances.killed(d);return;}
    const timer=setTimeout(()=>{try{
      // The client removes monster corpses after 3 seconds. S115 only revives
      // an entity still in its cache, so respawn needs a full AOI leave/enter.
      world.remove(d.entity);
      d.hp=d.maxHp||DUMMY_MAX_HP;d.respawning=false;d.ai=null;
      d.x=d.spawnX;d.y=d.spawnY;d.entity.x=d.x;d.entity.y=d.y;
      world.add(d.entity);
    }catch(e){console.error('[respawn] failed',e);}},5000);timer.unref();
  }
  const auto = require("./auto.cjs").createAuto({
    send,
    save,
    definitions,
    targets: (ws) => {
      return [...(dummies.get(where(ws))?.values() || [])].filter(d =>
        !d.respawning && (!ws.entity?.visible || ws.entity.visible.has(d.entity)));
    },
    cast: (ws, id, b) => {const ok=handle(ws,id,b);const skill=ws.role.autoConfig?.mountSkill;if(id===200&&skill>0){const packet=Buffer.alloc(4);packet.writeInt32BE(skill);mounts.handle(ws,2080,packet);}return ok;},
    mana,
    costOf,
    comeback: ws => { if (ws.role.scene !== 20002) transfer?.(ws, 20002); },
    needsHealing: (ws) => currentHp(ws.role) < stats(ws.role).hp,
    supply,
    loot: (ws, c, a, t) => drops.autoPick(ws, c, a, t),
    prefer: (ws) => ws.autoQuest ? autoQuest.wanted(ws) : null,
  });
  const death = require("./death.cjs")({send,world,stats,save,landing,notice,
    transfer:(ws,scene)=>transfer?.(ws,scene),stay:ws=>arena.inArena(ws)||duel.inDuel(ws)||!!extra.siege?.stay(ws),
    refresh:(ws,bag)=>{self(ws);sheet(ws);resources(ws);if(bag)inventory.snapshot(ws);}});
  // A death ends auto-battle, unless its "dùng hoa hồng" box is ticked and there is a rose to spend: then
  // the player stands up where they fell after a moment and goes on (the option's own promise).
  const ROSE_REVIVE_MS = 3000;
  function fallen(ws,killer,mode=0) {
    const run=ws.auto,resume=run&&!run.paused&&mode===0&&ws.role.autoConfig?.isAutoUseFlower&&death.canRevive(ws.role);
    auto.stop(ws);meditation.stop(ws);death.died(ws,killer,mode);deathReport.died(ws,killer);
    if(!resume)return;
    const timer=setTimeout(()=>{try{
      if(ws.readyState!==1||!ws.ready||!ws.entity||!death.dead(ws)||ws.role.scene!==run.scene)return;
      if(death.revive(ws,0)){ws.auto=run;send(ws,1131,w=>w.u8(1));}
    }catch(e){console.error('[auto] rose revive failed',e);}},ROSE_REVIVE_MS);timer.unref?.();
  }
  const guild = require("./guild.cjs")({send,clients,roles,save,locked:()=>!!extra.siege?.running(),changed:ws=>{self(ws);inventory.snapshot(ws);}});
  // Solo play: offline consent, stand-ins and arena bots. Every rule is in data/solo-rules.json (LOCAL).
  const solo = require("./solo.cjs")({clients,roles,save,createRole,init:r=>init(r)});
  const social = require("./social.cjs")({send,clients,roles,save,scenes,stats,solo,
    inventory:{take:(r,picks)=>inventory.take(r,picks),snapshot:ws=>inventory.snapshot(ws)},
    spouse:r=>wedding.state(r).spouse||0,coupleFavor:r=>wedding.state(r).favor,addCoupleFavor:(a,b,n)=>wedding.addFavor(a,b,n)});
  const chat = require("./chat.cjs")({send,clients,save,
    inventory:{take:(r,picks)=>inventory.take(r,picks),snapshot:ws=>inventory.snapshot(ws)},
    team:id=>social.members(id),guild:id=>guild.memberIds(id),muted:social.muted,met:social.met,command:(ws,text)=>duel.command(ws,text)});
  // Tỷ võ (1v1 consent duel): server-driven, no real death (death-notice mode 3 then revive in place).
  const duel = require("./duel.cjs")({send,clients,world,save,notice,hp:r=>currentHp(r),maxHp:r=>stats(r).hp,
    placeKey:ws=>where(ws),revive:ws=>death.revive(ws,0,true),
    restore:ws=>{const r=ws.role;r.combat.hp=stats(r).hp;r.combat.mp=stats(r).mp;delete r.combat.inCombatUntil;
      if(ws.entity)for(const peer of world.observers(ws.entity))send(peer,110,w=>w.u32(r.id).i32(r.combat.hp).i32(stats(r).hp));self(ws);resources(ws);}});
  const pvp = require("./pvp.cjs")({send,clients,world,scenes,roles,save,notice,members:id=>social.members(id),
    hp:r=>currentHp(r),maxHp:r=>stats(r).hp,locked:ws=>arena.pkLocked(ws),def:r=>stats(r).def,flying:ws=>jump.flying(ws),
    duelOpp:(ws,id)=>duel.isOpp(ws,id),duelMatch:(ws,peer)=>duel.inMatch(ws,peer),onDuelDeath:peer=>duel.onDeath(peer),
    arenaMatch:(ws,peer)=>arena.inArena(ws)&&arena.inArena(peer),arenaSide:(ws,peer)=>arena.versus(ws,peer),
    roll:(ws,peer)=>hitRoll({crit:stats(ws.role).crit,level:ws.role.level,dodge:stats(peer.role).dodge,foeLevel:peer.role.level,blind:effects.has(ws.entity,58006)||books.blind(ws.entity)}),
    marked:(a,v)=>cisha.marked(a,v),fallen:(ws,peer,kind)=>cisha.killed(ws,peer,kind),
    woken:peer=>woken(peer.entity),paint:r=>guardPct(r),deflect,struck:peer=>meditation.stop(peer),
    died:(ws,killer,mode=0)=>{fallen(ws,killer,mode);
      const by=[...clients].find(p=>p.ready&&p.role?.id===killer.id);if(by&&!arena.kill(by,ws))huashan.kill(by,ws);},refresh:ws=>{self(ws);resources(ws);sheet(ws);}});
  const meditation = require("./meditation.cjs")({send,world,auto,notice,
    gain:(ws,seconds)=>{
      const r=ws.role,s=stats(r),p=runtime.rule(50002).parameters,x=itemBuffRules.meditationMultiplier(r),m=combatRules.meditation;
      r.combat.hp=Math.min(s.hp,currentHp(r)+Math.floor(s.hp*p.hp_regen_max_per_second*seconds));
      r.combat.mp=Math.min(s.mp,mana(ws)+Math.floor(s.mp*p.mp_regen_max_per_second*seconds));
      // Fractions carry over, so a low level still earns its share.
      const carry=ws.meditation||={exp:0,qi:0};
      const flag=1+guildFlags.bonus(r).meditation;carry.exp+=r.level*m.expPerLevel*x.exp*flag*seconds/60;carry.qi+=r.level*m.qiPerLevel*x.qi*flag*seconds/60;
      const exp=Math.floor(carry.exp),qi=Math.floor(carry.qi);carry.exp-=exp;carry.qi-=qi;
      const q=r.zhenqi||={now:1000,max:1000000};
      if(qi&&q.now<q.max){q.now=Math.min(q.max,q.now+qi);meridian.qi(ws);}
      if(exp&&reward(r,exp,0)){r.combat.hp=stats(r).hp;r.combat.mp=stats(r).mp;state(ws);sheet(ws);}
      for(const peer of world.observers(ws.entity))send(peer,110,w=>w.u32(r.id).i32(currentHp(r)).i32(stats(r).hp));
      self(ws);resources(ws);save();
    },
    allowed: ws => currentHp(ws.role)>0 && !jump.flying(ws) && !effects.blocked(ws.entity)
      && !require('./mounts.cjs').ridden(ws.role)
      && !((collision?.maps?.get(ws.role.scene)?.cells[ws.role.y*collision.maps.get(ws.role.scene).w+ws.role.x]||0)&8),
  });
  const itemBuffs = itemBuffRules.create({effects,stats,mana,save});
  function sendLook(ws) { const look = w => { w.u32(ws.role.id); require('./appearance.cjs').write(w, ws.role); }; if (ws.entity) for (const peer of world.observers(ws.entity)) send(peer, 116, look); else send(ws, 116, look); }
  const inventory = require("./inventory.cjs")({
    tax:{of:(ws,n)=>extra.siege?.taxOf(ws,n)||0,collect:n=>extra.siege?.collect(n)},   // thuế Tương Dương (siege.cjs)
    send,
    save,
    stats,
    mana,
    self,
    sheet,
    // Items that open a panel or grant a weapon, tried before the generic buff rules.
    useMount:(ws,item,count)=>newer.use(ws,item,count)||extra.use(ws,item,count)||mounts.use(ws,item)||tuteng.use(ws,item)||weapon.use(ws,item)||dck.use(ws,item)||luckycard.use(ws,item)||formation.use(ws,item)||synthesis.use(ws,item)||equipForge.use(ws,item)||shenbing.use(ws,item)||chienHon.use(ws,item)||zhenqiDoll.use(ws,item)||(NEWER&&(thienPhu.use(ws,item)||doiPhai.use(ws,item)||flying.use(ws,item)||lucLong.use(ws,item))),
    // A bow / Động Tiêu (kind 2, position 19) activated from the bag arrives as C261 equip.
    useWeapon:(ws,item)=>weapon.use(ws,item)||!!require('./ngu-hanh.cjs').lampOf(item.id)&&extra.use(ws,item,1),
    // Skill books (bí kíp): the skill window's "học" button uses the book from the bag (C260; main.js
    // `learn` -> store.use(bagSlotOf(book))). A skill whose `book` is this item is learned at level 1.
    useBook: (ws,item,notify) => learnFromBook(ws,item,notify),
    useDrug: (ws,item,d,notify) => useDrug(ws,item,d,notify),
    useBuff: (ws,item,def,desc,count,notice) => require('../movement/jump-appearance.cjs').use(ws,item,count,{notify:notice,save,changed:syncJumpAppearance}) || itemBuffs.use(ws,item,def,desc,count,notice),
    transfer,
    resources,
    // Gear with a known model changes the S116 look (appearance.cjs gearLooks).
    look: ws => sendLook(ws),
    worn: ws => lucLong.sync(ws),
    // Publisher-authoritative per-scene shop lists when the optional layer is present, plus the LOCAL
    // level 80-120 rows (server/data/local-shop-items.json; docs/PUBLISHER-DATA.md).
    publisherShops: require("../data/shops.cjs").shops,
  });
  const meridian = require("./meridian.cjs")({
    send,
    save,
    onChange: (ws) => {
      sheet(ws);
      self(ws);
      inventory.snapshot(ws);
      if(ws.entity)for(const peer of world.observers(ws.entity))send(peer,116,w=>{w.u32(ws.role.id);require("./appearance.cjs").write(w,ws.role)});
    },
  });
  // Debuffs of the fighting mount (54017-54027), after each blow of its owner.
  const mountDebuff = mountDebuffs({effects,stats,random:()=>runtime.random(),knock:(r,target)=>runtime.knock(r,target,1),
    drain:(peer,what,share)=>{const r=peer.role,max=stats(r)[what],have=what==='mp'?mana(peer):jump.pp(peer);r.combat[what]=Math.max(0,have-Math.ceil(max*share));resources(peer);self(peer);jump.state(peer);}});
  const mounts = require("./mounts.cjs")({send,save,world,speed:movementSpeed,
    inventory,combat:require("./mount-combat.cjs")({send,world,stats,
      targets:ws=>dummies.get(where(ws))?.values()||[],
      canAct:ws=>ws.ready&&!jump.flying(ws)&&!effects.blocked(ws.entity)&&currentHp(ws.role)>0,
      heal:(ws,id,n)=>{if(id===55001){if(!inventory.grant(ws.role,900025,1)){notice(ws,'Túi đầy, không thể nhận sữa ngựa.');return;}inventory.snapshot(ws);}else if(id===55006)ws.role.combat.mp=Math.min(stats(ws.role).mp,mana(ws)+n);else if(id===55007)ws.role.combat.pp=Math.min(stats(ws.role).pp,jump.pp(ws)+n);else ws.role.combat.hp=Math.min(stats(ws.role).hp,currentHp(ws.role)+n);resources(ws);self(ws);save();},
      hurt:(ws,d,id,n)=>{monsterAI.engage(d,ws);if(woken(d.entity))return;n=Math.min(Math.floor(combo.damage(ws,d,n)*(2-weakened(d.entity,'def'))),d.hp);d.hp-=n;broadcast(d,109,w=>writeAttack(w,{attacker:ws.role.id,target:d.id,skill:id,dmg:n,hp:d.hp}));broadcast(d,110,w=>w.u32(d.id).i32(d.hp).i32(d.maxHp));if(d.hp===0)killed(d,ws.role.id);else mountDebuff.land(ws,d);save();}
    }),
    wildDefinitions:(()=>{const fs=require('fs'),p=require('path').join(__dirname,'../../data/wild-mounts.json'),local=fs.existsSync(p)?JSON.parse(fs.readFileSync(p)):[];const grid=collision?.maps?.get(20030);const horses=require('./monsters.cjs').allSpawns(20030,grid).filter(row=>require('./wild-horses.cjs').horseId(20030,row.cfgId)).map(row=>({entityId:row.id,scene:20030,cfgId:row.cfgId,horseId:require('./wild-horses.cjs').horseId(20030,row.cfgId),model:row.model,x:row.x,y:row.y}));return [...local,...horses];})(),
    // Thú trợ chiến 54010-54012: gives HP / nội lực / thể lực back to a living owner who lacks some.
    onRegen:(ws,back)=>{const r=ws.role,hp=currentHp(r);if(hp<=0)return;const max=stats(r),mp=mana(ws),pp=jump.pp(ws);
      const next={hp:Math.min(max.hp,hp+back.hp),mp:Math.min(max.mp,mp+back.mp),pp:Math.min(max.pp,pp+back.pp)};
      if(next.hp<=hp&&next.mp<=mp&&next.pp<=pp)return;Object.assign(r.combat,next);
      if(ws.entity&&next.hp>hp)for(const peer of world.observers(ws.entity))send(peer,110,w=>w.u32(r.id).i32(next.hp).i32(max.hp));
      resources(ws);self(ws);save();},
    canRide:ws=>!jump.flying(ws)&&!effects.blocked(ws.entity)&&currentHp(ws.role)>0,
    onChange:ws=>{sheet(ws);self(ws);resources(ws);jump.state(ws);send(ws,614,w=>w.u16(movementSpeed(ws)));if(ws.entity)for(const peer of world.observers(ws.entity)){send(peer,116,w=>{w.u32(ws.role.id);require("./appearance.cjs").write(w,ws.role)});}}
  });
  // Side quests whose reward is a system: 508 Ám khí, 509 Cung (weapon.cjs), 510 Đan điền (dantian.cjs).
  const tasks = require("./tasks.cjs")({send,save,scenes,reward,inventory,extraRows:(r,npc)=>cisha.menu(r,npc),transfer:(ws,scene)=>extra['bird-flight'].transfer(ws,scene),onChange:ws=>{sheet(ws);self(ws);},
    onComplete:(ws,d)=>{weapon.questDone(ws,d.id);dantian.questDone(ws,d.id);}});
  const drops = require("./drops.cjs")({send,world,save,collision,notice,members:ws=>social.members(ws),grant:(r,id,n)=>inventory.grant(r,id,n),changed:ws=>{self(ws);inventory.snapshot(ws);},questDrops:[...require("../data/publisher.cjs").questDrops,...require("./lianti.cjs").foodDrops],needs:(ws,item)=>autoQuest.needs(ws,item)});
  // Systems read out of the original client; each one's protocol and provenance is in docs/PROTOCOL-*.md.
  const refreshAll = ws => { sheet(ws); self(ws); inventory.snapshot(ws); };
  const roleById = id => roles().find(r => r.id === id);
  // Showing or hiding a cung/ống tiêu changes the S116 look (appearance.weaponLooks), so its change
  // also re-broadcasts the look, the way equipping gear does.
  const refreshWeaponLook = ws => { refreshAll(ws); if(ws.entity)for(const peer of world.observers(ws.entity))send(peer,116,w=>{w.u32(ws.role.id);require("./appearance.cjs").write(w,ws.role)}); };
  const weapon = require("./weapon.cjs")({send,save,inventory,world,roleById,statsOf:r=>stats(r),onChange:refreshWeaponLook,
    random:()=>runtime.random()}); // the same roll source as every other combat proc
  // Ám khí rides every attack its owner lands (weapon.fire): S792, then one S109 + S110 per target
  // with the row's skill id (2001-2028), its status effects, and the kill counters of achievements
  // 61/62. Guards and training dummies are never picked as extra targets.
  // landHits (the server sets it; HIT_LANDING=0 turns it off): hits wait for S214's landing time.
  // Without it, as in the factory's unit tests, a cast resolves at once.
  const schedule=(fn,ms)=>{if(!landHits)return fn();const t=setTimeout(fn,ms);t.unref?.();};
  function landingMs(r,d){return Math.min(65535,Math.round(1235+Math.hypot(d.x-r.x,d.y-r.y)*25/0.714));}
  function anqiProc(ws, primary, hurt=false) {
    const r=ws.role,visible=e=>!!e?.entity&&(!ws.entity?.visible||ws.entity.visible.has(e.entity));
    const monsters=[...(dummies.get(where(ws))?.values()||[])].filter(a=>a.cfgId&&![2456,2457].includes(a.cfgId)&&!a.respawning&&visible(a));
    const main=primary?.player?pvp.victim(ws,primary.id):primary;
    const others=[...monsters,...pvp.candidates(ws)];
    const shot=weapon.fire(ws,{atk:stats(r).atk,primary:main&&visible(main)?main:null,others});
    if(shot)strike(ws,shot,()=>shot.buffs,kind=>weapon.counted(ws,kind));
    // The bow's arrows ride only an attack that hurt its target (gameplay "land" sets `hurt`).
    const aim=hurt&&(primary?.player?pvp.victim(ws,primary.id):primary);
    if(!aim||!visible(aim)||aim.respawning||(aim.player?currentHp(aim.player.role):aim.hp)<=0)return;
    for(const arrow of weapon.arrows(ws,{atk:stats(r).atk,attackSpeed:timing.attackSpeed(r),primary:aim,others}))
      strike(ws,arrow,t=>[arrow.buff(t.player?.role||null,t.entity&&effects.state(t.entity)[arrow.skill])].filter(Boolean));
  }
  // One ám khí shot or arrow on its targets: S109 + S110 each, then its status effects on the survivors.
  function strike(ws, shot, buffs, counted=()=>{}) {
    const r=ws.role;
    for(const t of shot.targets){
      if(t.player){
        const less=shot.track===undefined?1:1-weapon.arrowResist(t.player.role);
        if(!pvp.hit(ws,t.player,Math.max(1,Math.round(shot.damage*less)),shot.skill,{pure:true,track:shot.track,from:shot.track===undefined?'anqi':'arrow'}))continue;
        if(currentHp(t.player.role)===0)counted('pvp');
        else for(const b of buffs(t))effects.apply(t.entity,b);
        continue;
      }
      if(t.hp<=0||t.respawning)continue;
      monsterAI.engage(t,ws);
      if(woken(t.entity))continue;
      const n=Math.min(t.hp,shot.damage);t.hp-=n;
      broadcast(t,109,w=>writeAttack(w,{attacker:r.id,target:t.id,skill:shot.skill,dmg:n,hp:t.hp}));
      broadcast(t,110,w=>w.u32(t.id).i32(t.hp).i32(t.maxHp||DUMMY_MAX_HP));
      if(t.hp===0){if(t.cfgId)counted('kill');killed(t,r.id);}
      else for(const b of buffs(t))effects.apply(t.entity,b);
    }
  }
  // Trầm Thụy Tiễn (57006): a blow wakes the sleeper and does no damage itself.
  function woken(entity) { if(!effects.has(entity,57006))return false;effects.remove(entity,57006);return true; }
  const dugu = require("./dugu.cjs")({send,save,onChange:refreshAll,onZhenqi:ws=>meridian.qi(ws),onLook:sendLook});
  // The other two tabs of the Công pháp panel; both grant skills, so 211/1212 follow a change.
  const dck = require("./dck.cjs")({send,save,onChange:refreshAll,onSkills:ws=>state(ws)});
  const gl18 = require("./gl18.cjs")({send,save,onChange:refreshAll,onSkills:ws=>state(ws)});
  const dantian = require("./dantian.cjs")({send,save,onChange:refreshAll,
    learnSkill:(ws,id)=>{const r=ws.role;r.known[id] ||= {level:1,slot:0};state(ws);}});
  const jingjie = require("./jingjie.cjs")({send,save,onChange:refreshAll});
  const lianti = require("./lianti.cjs")({send,save,onChange:refreshAll});
  // Damage percentages from the warpaint, the drawn bow and Rèn Luyện, together.
  const guardPct = r => { const p=tuteng.bonuses(r),l=lianti.extra(r); const n=newerSystems.percent(r),x=extraSystems.percent(r); for(const key in n)n[key]+=x[key]; return {...p,ignoreDefPct:p.ignoreDefPct+weapon.bonuses(r).defScale+n.ignoreDefPct,reducePct:p.reducePct+l.reducePct+n.reducePct+require('./hon-hoan.cjs').reducePct(r),reflectPct:p.reflectPct+l.reflectPct+n.reflectPct}; };
  const tuteng = require("./tuteng.cjs")({send,save,inventory});
  const prestige = require("./prestige.cjs")({send,save,inventory,onChange:ws=>sheet(ws),
    arenaPool:{get:r=>arena.state(r).prestige,set:(r,v)=>{arena.state(r).prestige=v;}}});
  const mentor = require("./mentor.cjs")({send,clients,roles,save,stats,solo,
    writeItem:inventory.writeItem,held:inventory.held,grant:(r,id,n)=>inventory.grant(r,id,n),changed:ws=>{inventory.snapshot(ws);self(ws);state(ws);}});
  const wedding = require("./wedding.cjs")({send,clients,roles,save,scenes,stats,solo,
    grant:(r,id,n)=>inventory.grant(r,id,n),changed:ws=>{inventory.snapshot(ws);inventory.body(ws);sheet(ws);self(ws);state(ws);},
    // Never into a private copy or an activity floor: that would skip its entry rules.
    warp:(ws,scene,x,y,peer)=>{if(ws.place||peer?.place||instances.floorScenes.has(scene)||scene===20215||scene===huashan.scene)return false;return !!transfer?.(ws,scene,{x,y});}});
  const arena = require("./arena.cjs")({send,clients,roles,save,
    writeItem:inventory.writeItem,held:inventory.held,snapshot:inventory.snapshot,self,sheet,resources,
    transfer:(ws,scene)=>transfer?.(ws,scene),landing,
    // Solo play (data/solo-rules.json `arena`, LOCAL): bot opponents fought through the normal cast path.
    power:r=>power(r),bots:solo.rules.arena,isStandIn:solo.isStandIn,world,collision,stats,appearance:require('./appearance.cjs'),
    place:scene=>{if(!dummies.has(scene))dummies.set(scene,new Map());return dummies.get(scene);},
    hurt:(ws,amount,by)=>{const before=currentHp(ws.role),hp=Math.max(0,before-amount);ws.role.combat.hp=hp;ws.role.combat.inCombatUntil=Date.now()+10000;
      for(const peer of world.observers(ws.entity)){send(peer,109,w=>writeAttack(w,{attacker:by.id,target:ws.role.id,skill:50000,dmg:before-hp,hp}));
        send(peer,110,w=>w.u32(ws.role.id).i32(hp).i32(stats(ws.role).hp));if(hp===0)send(peer,111,w=>w.u32(ws.role.id).u32(by.id));}
      if(hp===0){fallen(ws,by);}self(ws);resources(ws);save();return hp===0;},
    revive:ws=>death.revive(ws,0,true)});
  const huashan = require("./huashan.cjs")({send,clients,roles,save,world,
    transfer:(ws,scene)=>transfer?.(ws,scene),
    earn:(role,gain)=>{const a=arena.state(role);a.pending.exp+=gain.exp||0;a.pending.prestige+=gain.prestige||0;},
    hurt:(by,ws,amount)=>{if(!ws.entity)return false;const max=stats(ws.role);ws.role.combat.hp=Math.max(0,currentHp(ws.role)-amount);
      for(const peer of world.observers(ws.entity))send(peer,110,w=>w.u32(ws.role.id).i32(ws.role.combat.hp).i32(max.hp));
      if(ws.role.combat.hp===0){fallen(ws,{id:by.role.id,name:by.role.name});huashan.kill(by,ws);}
      self(ws);resources(ws);save();return ws.role.combat.hp===0;},
    maxHp:ws=>stats(ws.role).hp,
    grant:(r,id,n)=>inventory.grant(r,id,n)});
  // Giao dịch, Phi Cáp Truyền Thư, bày bán: economy.cjs.
  const economy = require("./economy.cjs")({send,clients,roles,save,inventory,refresh:ws=>{self(ws);sheet(ws);}});
  const instances = require("./instances.cjs")({send,clients,save,world,scenes,collision,
    team:ws=>social.team(ws),actors:key=>dummies.get(key),alive:ws=>currentHp(ws.role)>0,
    stop:ws=>{meditation.stop(ws);auto.stop(ws);jump.stop(ws);},
    reward:(r,exp,copper)=>reward(r,exp,copper),refresh:ws=>{sheet(ws);self(ws);},cleared:(ws,run)=>extra.cleared(ws,run),
    drop:key=>{for(const d of dummies.get(key)?.values()||[]){effects.clear(d.entity);world.remove(d.entity);}dummies.delete(key);monsterAI.forget(key);}});
  const activity = require("./activity.cjs")({send,clients,collision,actors:key=>dummies.get(key)});
  // Hiệu ứng bay (newer build 29ee050459b0, fresh pair C 0xc9e / S 0xc9f). Dormant for the mirrored
  // build 7c1bebf98598, which has no such panel. See docs/BUILD-29ee050459b0.md.
  const flying = require("./flying-effects.cjs")({send,save,look:ws=>sendLook(ws)});
  // Hộ Thân Phù, Yến tiệc, Thẻ may mắn — read out of the client; see docs/PROTOCOL-HO-PHU.md,
  // docs/PROTOCOL-YEN-TIEC.md, docs/PROTOCOL-THE-MAY-MAN.md.
  const amulet = require("./amulet.cjs")({send,save,inventory,onChange:refreshAll});
  const feast = require("./feast.cjs")({send,save,roles,wedding,reward,onChange:ws=>{sheet(ws);self(ws);},onZhenqi:ws=>meridian.qi(ws)});
  // Thủ Khố item depot (NPC function 8): C 1480-1487 / S 1470-1474, docs/NPC-FUNCTIONS.md.
  // Trò Quả Thông / Thông Vàng / Chùy (function 18, items 3003-3006, 3011-3015, 3100-3300): twitchgift.cjs.
  const twitchgift = require("./twitchgift.cjs")({send,save,inventory,defs:require("./inventory.cjs").itemDefinitions});
  // Thu thập đồ cổ (function 17): C 1100 / S 1101-1102, shouji.cjs.
  const shouji = require("./shouji.cjs")({send,save,inventory,onPoints:ws=>{sheet(ws);self(ws);}});
  // Đổi tên nhân vật (Thu Hương, function 1007): C 2245 / S 2262, rename.cjs.
  const rename = require("./rename.cjs")({send,save,roles,world,inventory});
  const depot = require("./depot.cjs")({send,save,inventory,mounts,defs:new Map(require("./inventory.cjs").itemDefinitions.map(d=>[d.id,d])),onChange:ws=>{sheet(ws);self(ws);}});
  const luckycard = require("./luckycard.cjs")({send,save,inventory,onChange:ws=>inventory.snapshot(ws)});
  // Rèn trang bị: cường hóa / khảm ngọc / tẩy luyện / thiên sinh / thăng cấp on an equipped item.
  // Mutates the instance record (stars/gems/opts/innate/ascend); bonuses() reaches combat via stats().
  const equipUpgrade = require("./equip-upgrade.cjs")({send,save,inventory,self,sheet,resources});
  // Ghép (Lôi Đại Thiết and the gem panel): docs/PROTOCOL-GHEP.md.
  const synthesis = require("./synthesis.cjs")({send,save,inventory,onQi:ws=>meridian.qi(ws),changed:ws=>{inventory.snapshot(ws);self(ws);}});
  // Tái tạo, số dòng, trị số, trang bị cam, đục lỗ, Thẻ Thuộc Tính, sửa đồ: docs/PROTOCOL-REN-TRANG-BI.md.
  const equipForge = require("./equip-forge.cjs")({send,save,inventory,changed:ws=>{inventory.snapshot(ws);inventory.body(ws);self(ws);sheet(ws);resources(ws);}});
  // Thần binh Hổ Dực and washing the Thần Long Phù: docs/PROTOCOL-THAN-BINH.md.
  // Chiến Hồn: C 2790-2795, 2810-2821 and the C261 moves of its own cells, docs/PROTOCOL-CHIEN-HON.md.
  const chienHon = require("./chien-hon.cjs")({send,save,inventory,roles,defs:new Map(require("./inventory.cjs").itemDefinitions.map(d=>[d.id,d])),
    changed:ws=>{inventory.body(ws);self(ws);sheet(ws);},money:ws=>{self(ws);inventory.wallet(ws);},
    announce:text=>{for(const p of clients)if(p.ready&&p.role)notice(p,text);}});
  const shenbing = require("./shenbing.cjs")({send,save,inventory,defs:new Map(require("./inventory.cjs").itemDefinitions.map(d=>[d.id,d])),changed:ws=>{inventory.snapshot(ws);inventory.body(ws);self(ws);sheet(ws);state(ws);resources(ws);}});
  // Quán đỉnh (Búp Bê Chân Khí): docs/PROTOCOL-QUAN-DINH.md.
  const zhenqiDoll = require("./zhenqi-doll.cjs")({send,save,inventory,onQi:ws=>meridian.qi(ws)});
  // Hộp khóa (7004, 9180, 9221, 9222), settings / tutorial / bug reports, and Thích Khách with Tiền Trang Ngầm.
  const lockBoxes = require("./lock-boxes.cjs")({send,save,inventory,defs:require("./inventory.cjs").itemDefinitions});
  const clientPrefs = require("./client-prefs.cjs")({send,save,reports:bugReports});
  const cisha = require("./cisha.cjs")({send,save,clients,roles,scenes,inventory,power,setTarget:(r,id,ms)=>pvp.setCisha(r,id,ms),
    refresh:ws=>{inventory.snapshot(ws);inventory.wallet(ws);self(ws);}});
  // Khóa rương: C 2240-2244, docs/PROTOCOL-KHOA-RUONG.md.
  const bagLock = require("./bag-lock.cjs")({send,save});
  // Trang bị tổ hợp: S1214 counts for the character panel's combination list; stats() applies the effects.
  const equipSets = require("./equip-sets.cjs")({send});
  // Newer-build 29ee050459b0 ADD-SAFE modules (fresh packet ranges). Each is dormant for the mirrored
  // build 7c1bebf98598, which ships none of these panels. See docs/BUILD-29ee050459b0.md + PROTOCOL-*.md.
  const catalogDefs = new Map(require("./inventory.cjs").itemDefinitions.map(d=>[d.id,d]));
  const afterPanel = ws=>{inventory.snapshot(ws);inventory.wallet(ws);self(ws);sheet(ws);};
  const doiPhai = require("./doi-phai.cjs")({send,save,defs:catalogDefs,held:(ws,items)=>inventory.held(ws,items),onChange:ws=>{state(ws);afterPanel(ws);}});
  const honHoan = require("./hon-hoan.cjs")({send,save,effects,held:(ws,items)=>inventory.held(ws,items),onChange:afterPanel,
    isMedal:it=>{const d=catalogDefs.get(it.id);return d?.kind===2&&/huân chương|(^|\s)ấn(\s|$)/i.test(d.name);},
    writeItem:inventory.writeItem,receive:(r,items)=>inventory.receive(r,items),
    dismount:(peer,ms)=>{if(peer.role.mounts?.rideId)mounts.handle(peer,352,Buffer.alloc(0));runtime.emit(null,peer.entity,52003,{duration:ms});}});
  const lucLong = require("./luc-long.cjs")({send,save,defs:catalogDefs,onSkills:ws=>state(ws),onChange:afterPanel});
  const thienPhu = require("./thien-phu.cjs")({send,save,grant:(r,id,n)=>inventory.grant(r,id,n),held:(ws,items)=>inventory.held(ws,items),
    onChange:ws=>{afterPanel(ws);meridian.qi(ws);}});
  const newer = newerSystems({send,save,onLook:sendLook,defs:catalogDefs,grant:(r,id,n)=>inventory.grant(r,id,n),used:ws=>lucLong.used(ws),onSkills:ws=>state(ws),onZhenqi:ws=>meridian.qi(ws),onChange:ws=>{refreshAll(ws);inventory.snapshot(ws);}});
  // The fighting side of the Công pháp pages (kungfu/combat.cjs).
  const books = bookCombat.create({effects,stats,currentHp,mana,resources,notice,save,define:id=>byId.get(id),cleanse:honHoan.cleanse,isBoss:d=>drops.isBoss(d),
    changed:(ws,key)=>newer.books[key]?.state?.(ws),
    show:(ws,d,cd)=>{for(const peer of world.observers(ws.entity))send(peer,214,w=>w.u32(ws.role.id).i32(d.id).u8(1).u32(ws.role.id).u16(0));
      send(ws,213,w=>w.u8(1).i32(d.id).u32(cd).u32(cd));notice(ws,'Đã dùng '+d.name);sheet(ws);self(ws);}});
  const vanBao = require("./van-bao.cjs")({send,save});
  // The systems of extra-systems.cjs. `refresh` redraws what a reward or a spent item can change.
  const extra = extraSystems({send,save,notice,clients,roles,online,world,scenes,collision,where,dummies,transfer:(ws,scene,at)=>transfer?.(ws,scene,at),landing,
    inventory,defs:catalogDefs,grant:(r,id,n)=>inventory.grant(r,id,n),social,guild,instances,tasks,mounts,wedding,feast,effects,drops,economy,monsterAI,pvp,meditation,auto,
    stats,power,currentHp,mana,movementSpeed,killed:(d,killer)=>killed(d,killer),
    reward:(ws,exp,copper)=>{const n=reward(ws.role,exp,copper);if(n&&currentHp(ws.role)>0){ws.role.combat.hp=stats(ws.role).hp;ws.role.combat.mp=stats(ws.role).mp;}if(n)state(ws);return n;},
    look:ws=>sendLook(ws),skills:byId,
    refresh:ws=>{inventory.snapshot(ws);inventory.wallet(ws);self(ws);sheet(ws);resources(ws);},onChange:refreshAll,onSkills:ws=>state(ws),onZhenqi:ws=>meridian.qi(ws),
    cast:(ws,id,b)=>handle(ws,id,b)});
  // Bế Quan (biguan): passive seclusion cultivation (mirrored build). Shares packet 740 (system 4)
  // with the Mạch family; claimed for exp (progression.reward) + chân khí (r.zhenqi). docs/PROTOCOL-BE-QUAN.md.
  const biguan = require("./biguan.cjs")({send,save,reward,onChange:refreshAll,onZhenqi:ws=>meridian.qi(ws)});
  // Thoại trong game (voice): recorded push-to-talk clips relayed over chat channels. docs/PROTOCOL-THOAI.md.
  const voice = require("./voice.cjs")({send,clients,save,audience:chat.audience,muted:social.muted});
  // Phúc lợi (điểm danh / quà online / giftcode), read out of the client; see docs/PROTOCOL-WELFARE.md.
  const welfare = require("./welfare.cjs")({send,save,roles,grant:(r,id,n)=>inventory.grant(r,id,n),
    onChange:ws=>{sheet(ws);self(ws);inventory.snapshot(ws);inventory.wallet(ws);}});
  // Thành tựu (achievement half of the unified "Thành tựu và danh hiệu" panel). Owns the shared
  // Catalog(570->580)/Info(571->581) packets plus Claim/Search/Compare; see docs/PROTOCOL-THANH-TUU.md.
  const achievements = require("./achievements.cjs")({send,roles,clients,save,
    grant:(r,id,n)=>inventory.grant(r,id,n),notice,onGrant:ws=>inventory.snapshot(ws)});
  // Xem thông tin người chơi, theo dõi mục tiêu, bãi quái hợp cấp: C1500/1501/2947/1140.
  const guildName=r=>roles().map(v=>v.guildData).find(g=>g?.members.some(m=>m.id===r.id))?.name||"";
  // Bảng chi tiết lực chiến: docs/PROTOCOL-LUC-CHIEN.md.
  const powerDetail = require("./power-detail.cjs")({send,roles,online,guildName,notice,stats,power,
    sets:r=>require('./equip-sets.cjs').counts(r),look:r=>require('./appearance.cjs').entries(r)});
  const inspect = require("./inspect.cjs")({send,roles,online,notice,requiredExp,guildName,
    stats:r=>{init(r);return stats(r);},hp:r=>currentHp(r),mp:r=>mana({role:r}),sp:r=>jump.pp({role:r}),
    attackSpeed:r=>timing.attackSpeed(r),moveSpeed:ws=>movementSpeed(ws),writeItem:inventory.writeItem,held:inventory.held,mountBonuses:inventory.mountBonuses,
    achievements:r=>({points:r.achievements?.points||0,max:achievements.maxPoints}),prestige:r=>prestige.siege(r),
    grid:scene=>collision?.maps?.get(scene)});
  // Quái theo nhiệm vụ (server-side only, no client packet); see docs/PROTOCOL-QUEST-SPAWNS.md.
  const questSpawns = require("./quest-spawns.cjs")({send,world,collision,save,effects,
    actors:key=>dummies.get(key),placeKey:ws=>where(ws),definitions:tasks.definitions});
  // Tự làm nhiệm vụ: tells the client's quest runner where the next step of a quest is (docs/AUTO-QUEST.md).
  const autoQuest = require("./auto-quest.cjs")({send,tasks,grid:scene=>collision?.maps?.get(scene),
    spawns:(scene,grid)=>require("./monsters.cjs").spawns(scene,grid),questDrops:require("../data/publisher.cjs").questDrops,
    verify:require("./quest-spawns.cjs").DEFAULT_VERIFY,seller:inventory.sellerOf,buy:inventory.buyFrom,horse:mounts.wildFor});
  function syncJumpAppearance(ws) {
    const flags=require('../movement/jump-appearance.cjs').flags(ws.role);
    ws.lastJumpAppearance=flags;jump.state(ws);
    if(ws.entity)for(const peer of world.observers(ws.entity))send(peer,116,w=>{w.u32(ws.role.id);require('./appearance.cjs').write(w,ws.role);});
  }
  function init(r) {
    tasks.init(r);
    mounts.init(r);
    inventory.init(r);
    meridian.init(r);
    // weapon spends r.zhenqi, so it has to see the meridian state first.
    weapon.init(r);
    dugu.init(r);
    dck.init(r);
    gl18.init(r);
    dantian.init(r);
    jingjie.init(r);
    lianti.init(r);
    r.points ||= [0, 0, 0, 0];
    r.free ??= 10;
    r.copper ??= 10000;
    r.known ||= {};
    r.combat ||= { cooldowns: {}, castUntil: 0 };
    r.combat.buffs ||= {};
    const starter = definitions.find(
      (d) => d.party === r.party && d.needLevel === 1 && d.mode === 1,
    );
    r.known[50000] ||= { level: 1, slot: 2 };
    if (starter) r.known[starter.id] ||= { level: 1, slot: 1 };
  }
  function stats(r) {
    init(r);
    const gear = inventory.bonuses(r);
    if(status(r,52005))gear.atk-=gear.weaponAtk||0;
    if(status(r,52004))gear.def-=gear.armorDef||0;
    const pet=mounts.bonuses(r);
    gear.hp+=pet[0];gear.atk+=pet[3];gear.def+=pet[4];
    const passive = passiveStats(r);
    passive.mp+=pet[1];passive.pp+=pet[2];passive.crit+=pet[5];passive.dodge+=pet[6];
    const meridianAdd = status(r,58004) ? Array(7).fill(0) : meridian.add(r);
    // Công pháp (Dịch Cân Kinh, Độc Cô, Giáng Long), Đan Điền and Cảnh giới use the same
    // [atk,def,crit,dodge,hp,mp,pp] shape as meridian.add; Binh khí reports the equipped bow/flute
    // lines in its own named shape.
    const systems = [dck.add(r), dugu.add(r), gl18.add(r), dantian.add(r), jingjie.add(r), lianti.add(r), amulet.add(r), require('./shenbing.cjs').add(r), require('./chien-hon.cjs').add(r), require('./hon-hoan.cjs').add(r), require('./thien-phu.cjs').add(r), newerSystems.add(r), extraSystems.add(r), require('./luc-long.cjs').add(r)]
      .reduce((sum, add) => sum.map((v, i) => v + (add[i] || 0)), Array(7).fill(0));
    const bk = weapon.bonuses(r);
    gear.hp += bk.hp; gear.atk += bk.atk; gear.def += bk.def;
    passive.mp += bk.mp; passive.pp += bk.sp; passive.crit += bk.crit;
    const paint = tuteng.bonuses(r);
    // Rèn trang bị: enhancement (stars), gems, opts, innate and ascend on worn gear.
    const equipUp = equipUpgrade.bonuses(r);
    timing.setGearSpeed(r, (gear.attackSpeed || 0) + (bk.attackSpeed || 0) + lianti.extra(r).attackSpeed + equipUp.attackSpeed + formation.extra(r).attackSpeed);
    gear.atk += equipUp.atk; gear.def += equipUp.def; gear.hp += equipUp.hp;
    passive.crit += equipUp.crit; passive.dodge += equipUp.dodge; passive.mp += equipUp.mp; passive.pp += equipUp.pp;
    // Base crit/dodge/mp/sp of the worn pieces (real once captured stats reach the catalog).
    passive.crit += gear.crit || 0; passive.dodge += gear.dodge || 0; passive.mp += gear.mp || 0; passive.pp += gear.sp || 0;
    const talents = require('./thien-phu.cjs').percent(r);
    const active = (id) => (r.combat.buffs[id]?.until || 0) > Date.now();
    // Trang bị tổ hợp (S1214, equip-sets.cjs): the five set effects raise the final stats by a percentage.
    return capStats(itemBuffRules.modify(r, formation.apply(r, equipSets.apply(r, {
      hp: Math.floor(
        (1000 + (r.level - 1) * 40 + gear.hp + r.points[3] * 8 + passive.hp + meridianAdd[4] + systems[4]) *
          (active(58002) ? 1.25 : 1) * (1 + guildFlags.bonus(r).hpPct / 100),
      ),
      mp: Math.floor((500 + (r.level - 1) * 10 + r.points[3] * 4 + passive.mp + meridianAdd[5] + systems[5]) * talents.mp),
      pp: Math.floor((100 + r.points[3] + passive.pp + meridianAdd[6] + systems[6]) * talents.pp),
      atk: Math.floor(
        (50 + (r.level - 1) * 5 + gear.atk + r.points[0] * 2 + passive.atk + meridianAdd[0] + systems[0]) *
          (1 + (paint.attackPct + bk.atkScale + newerSystems.percent(r).attackPct + extraSystems.percent(r).attackPct) / 100) *
          (active(52008) ? 1+Math.min(1,skillLevel(r,52008)*.01) : 1) *
          (active(58001) ? 1.5 : 1) * weak(r,'atk'),
      ),
      def: Math.floor(
        (10 + (r.level - 1) * 2 + gear.def + r.points[1] * 2 + passive.def + meridianAdd[1] + systems[1]) *
          (active(52009) ? 1+Math.min(1,skillLevel(r,52009)*.01) : 1) *
          (1 - (status(r,57002) ? (r.combat.effects[57002].stacks || 1) * .1 : 0)) *   // Xuyên Thích Tiễn: 10% a hit, three at most
          (active(58001) ? 0.75 : 1) * weak(r,'def') * (1 + guildFlags.bonus(r).defPct / 100),
      ),
      crit: Math.floor((r.points[2] + passive.crit + meridianAdd[2] + systems[2])*(status(r,53025)?.8:1)*weak(r,'crit')),
      dodge: Math.floor((r.points[2] * 2 + passive.dodge + meridianAdd[3] + systems[3])*(status(r,53023)?.8:1)*(active(58002)?.75:1)*weak(r,'dodge')),
    }))));
  }
  // Lực chiến (combat power): a single rankable number from the same stats() the server computes,
  // weighted by a LOCAL formula (combat-power.cjs). Used by the ranking "Lực chiến" board so the client
  // shows the player's own power and other players' power (inspect). docs/PROTOCOL-LUC-CHIEN.md.
  function power(r) { return combatPower.compute(r, stats(r)) + newerSystems.power(r) + extraSystems.power(r); }
  function resources(ws) {
    send(ws,212,w=>w.i32(mana(ws)).i32(stats(ws.role).mp));
    send(ws,822,w=>w.i32(jump.pp(ws)).i32(stats(ws.role).pp));
  }
  const itemDefs=new Map(require('./inventory.cjs').itemDefinitions.map(d=>[d.id,d]));
  function supply(ws,c) {
    const r=ws.role,max=stats(r);
    if(currentHp(r)<=0 || effects.blocked(ws.entity))return;
    const plans=[['hp','isSupplyHP','hpCount','hpType',[[900001,300],[2014,30000]]],
      ['mp','isSupplyMP','mpCount','mpType',[[900002,150],[2015,30000]]],
      ['pp','isSupplySP','spCount','spType',[[2016,1000]]]];
    for(let [key,flag,threshold,order,choices] of plans){
      const current=key==='hp'?currentHp(r):key==='mp'?mana(ws):jump.pp(ws);
      if(!c[flag] || !c[threshold] || current*100>=max[key]*c[threshold])continue;
      if(choices.some(([id])=>itemBuffRules.active(r,id)))continue;
      // Plus the original drugs in the bag for this resource (drugType 16 HP / 17 MP / 18 PP), usable at
      // the role's level; inventory C260 applies their own amounts and cooldowns.
      const drug={hp:16,mp:17,pp:18}[key],held=new Set(r.inventory.slots.filter(it=>it.slot>=100&&it.count>0).map(it=>it.id));
      for(const id of held){const d=itemDefs.get(id);if(d&&d.kind===3&&d.drugType===drug&&d.drugValue>0&&(d.limitGrade||0)<=(r.level||1)&&!choices.some(([c])=>c===id))choices=[...choices,[id,d.drugValue]];}
      const ordered=[...choices].sort((a,b)=>c[order]===1?a[1]-b[1]:b[1]-a[1]);
      const item=ordered.map(([id])=>r.inventory.slots.find(it=>it.id===id&&it.slot>=100&&it.count>0)).find(Boolean);
      if(!item)continue;
      const b=Buffer.alloc(10);b.writeInt32BE(item.id);b.writeInt16BE(item.slot,4);b.writeInt32BE(1,6);
      inventory.handle(ws,260,b);
    }
    // The three "tự dùng" boxes: Exp x2, Chân Khí x2 and Exp thú cưỡi x2, once the last one ran out.
    for(const [flag,id] of [['isAutoUseCharExp',1101],['isAutoUseCharZhenqi',1102],['isAutoUseMountExp',1103]]){
      if(!c[flag]||itemBuffRules.active(r,id))continue;
      const item=r.inventory.slots.find(it=>it.id===id&&it.slot>=100&&it.count>0);
      if(!item)continue;
      const b=Buffer.alloc(10);b.writeInt32BE(item.id);b.writeInt16BE(item.slot,4);b.writeInt32BE(1,6);
      inventory.handle(ws,260,b);
    }
  }
  function currentHp(r) {
    return Math.min(stats(r).hp, r.combat.hp ?? stats(r).hp);
  }
  // What a cast costs: the one number S211 shows, a cast charges and auto-battle checks.
  function costOf(r,skill) {
    return skill===50000?0:(chuongMp(skill,r.known?.[skill]?.level)??(runtime.rule(skill)?.parameters.mp_cost||10));
  }
  function supportCast(ws, skill, target) {
    const r = ws.role,
      d = byId.get(skill),
      rule = support[skill],
      now = Date.now();
    if (!learned(r, d) || (target !== r.id && target !== 0)) return;
    if(skill===6003){notice(ws,"Thủ Hộ cần phối ngẫu và hệ thống hồi sinh phối ngẫu; chưa thể kích hoạt.");return;}
    const cost=costOf(r,skill);
    const p=runtime.rule(skill)?.parameters || {};
    if (
      now < r.combat.castUntil ||
      now < (r.combat.cooldowns[skill] || 0)
    )
      return;
    if(mana(ws)<cost){notice(ws,"Không đủ nội lực: kỹ năng cần "+cost+" NL.");return;}
    if (rule.kind === "heal" && currentHp(r) >= stats(r).hp) { notice(ws, "Sinh lực đã đầy."); return; }
    r.combat.mp -= cost;
    r.combat.castUntil = now + timing.actionDelay(r);
    const cd = timing.cooldown(r,d);
    r.combat.cooldowns[skill] = now + cd;
    if (rule.kind === "heal") {
      const share=Math.min(1,skillLevel(r,skill)*(p.max_hp_ratio_per_level||0)),reach=p.radius_tiles||0;
      // Từ Hàng Phổ Độ (52007) also heals team mates standing within its radius.
      const mates=reach&&ws.entity?social.members(r.id).filter(id=>id!==r.id).map(online).filter(o=>o?.entity&&where(o)===where(ws)&&currentHp(o.role)>0
        &&Math.max(Math.abs(o.role.x-r.x),Math.abs(o.role.y-r.y))<=reach).slice(0,Math.max(0,(d.maxTargets||5)-1)):[];
      for(const o of [ws,...mates]){
        const t=o.role,max=stats(t).hp;t.combat.hp=Math.min(max,currentHp(t)+Math.max(1,Math.floor(max*share)));
        if(o.entity)for(const peer of world.observers(o.entity))send(peer,110,w=>w.u32(t.id).i32(t.combat.hp).i32(max));
        if(o!==ws)self(o);
      }
    }
    else {
      if(skill===58002)r.combat.hp=currentHp(r);
      const duration=p.duration_ms || Math.min(p.max_duration_ms||120000,(p.duration_per_level_ms||1000)*(skillLevel(r,skill)||1));
      r.combat.buffs[skill] = { until: now + duration };
      if (ws.entity)
        effects.apply(ws.entity, {
          id: skill,
          icon: d.icon,
          name: d.name,
          desc: d.desc,
          duration,
          status: 0,
        });
    }
    for (const peer of world.observers(ws.entity))
      send(peer, 214, (w) => w.u32(r.id).i32(skill).u8(1).u32(r.id).u16(0));
    send(ws, 213, (w) => w.u8(1).i32(skill).u32(cd).u32(cd));
    send(ws, 212, (w) => w.i32(r.combat.mp).i32(stats(r).mp));
    send(ws, 112, (w) => w.u8(0).str("Đã dùng " + d.name));
    sheet(ws);
    self(ws);
    save();
  }
  function mana(ws) {
    const max = stats(ws.role).mp,
      now = Date.now();
    const combat = ws.role.combat;
    combat.mp ??= max;
    combat.mpAt ??= now;
    const elapsed = Math.max(0, Math.floor((now - combat.mpAt) / 1000));
    combat.mp = Math.min(max, combat.mp + elapsed * 5);
    combat.mpAt += elapsed * 1000;
    return combat.mp;
  }
  function sheet(ws) {
    const r = ws.role,
      s = stats(r);
    send(ws, 380, (w) => {
      w.u16(r.level)
        .f64(r.exp || 0)
        .f64(requiredExp(r.level))
        .i32(currentHp(r))
        .i32(s.hp)
        .i32(s.mp)
        .i32(s.pp)
        .i32(s.atk)
        .i32(s.def)
        .i32(s.crit)
        .i32(s.dodge)
        .u16(timing.attackSpeed(r))
        .u16(movementSpeed(ws))
        .i32(r.free);
      for (const p of r.points) w.i32(p);
      w.f64(r.copper);
    });
    info(ws);
    // Every worn-gear change (equip, unequip, upgrade) ends in sheet(); S1214 goes out only on a change.
    equipSets.sync(ws);
    append(ws);
  }
  function info(ws) {
    let r = ws.role,
      s = stats(r);
    send(ws, 1210, (w) =>
      w
        .u8(r.party)
        .u8(r.head)
        .str(guildName(r))
        .str(r.wedding?.spouse ? roleById(r.wedding.spouse)?.name || r.wedding.spouseName || "" : "")
        .i32(r.achievements?.points || 0)
        .i32(r.zhenqi.now)
        .i32(r.zhenqi.max)
        .i32(mana(ws))
        .i32(s.mp)
        .i32(jump.pp(ws))
        .i32(s.pp)
        // 12th field: DV Thành Chiến, the siege half of Danh vọng (the arena half rides packet 936).
        .i32(prestige.siege(r))
        .u8(0),
    );
  }
  function self(ws) {
    let r = ws.role,
      s = stats(r);
    send(ws, 113, (w) =>
      w
        .u16(r.level)
        .f64(r.exp || 0)
        .f64(requiredExp(r.level))
        .i32(currentHp(r))
        .i32(s.hp)
        .i32(s.atk)
        .i32(s.def)
        .f64(r.copper),
    );
  }
  function catalog(ws) {
    send(ws, 210, (w) => {
      w.u16(definitions.length);
      for (const d of definitions)
        w.i32(d.id)
          .str(d.name)
          .str(d.desc)
          .i32(d.icon)
          .u8(d.party)
          .u16(d.needLevel)
          .u8(d.mode)
          .u8(d.range)
          .u8(d.maxTargets)
          .i32(d.e0)
          .i32(d.e1)
          .i32(d.e2)
          .i32(d.sound)
          .u8(d.tab)
          .u8(d.showOrder)
          .u8(d.scope);
    });
    send(ws, 1400, (w) => {
      w.u16(definitions.length);
      for (const d of definitions)
        w.i32(d.id)
          .i32(d.book || 0)
          .i32(d.bookIcon || 0)
          .i32(d.iconBig || d.icon)
          .u8(d.skillType || 2)
          .u8(d.depParam || 0)
          .u16(d.depValue || 0)
          .u16(d.bangGong || 0)
          .u32(d.cdOwn || 0)
          .u8(d.flags || 0);
    });
    state(ws);
  }
  function state(ws) {
    const r = ws.role,
      s = stats(r),
      known = Object.entries(r.known);
    send(ws, 211, (w) => {
      w.u8(r.party).u8(0).i32(mana(ws)).i32(s.mp).u8(known.length);
      for (const [id, k] of known)
        w.i32(+id)
          .u16(k.level)
          .u8(k.slot)
          .u16(costOf(r,+id))
          .u32(timing.cooldown(r,byId.get(+id)||{id:+id}))
          .u32(Math.max(0, (ws.role.combat.cooldowns?.[id] || 0) - Date.now()))
          .u32(timing.cooldown(r,byId.get(+id)||{id:+id}));
    });
    append(ws,true);
    quickBar(ws);
    send(ws, 1212, (w) => {
      w.f64(known.reduce((sum, [, k]) => sum + k.level, 0)).u8(known.length);
      for (const [id, k] of known)
        w.i32(+id)
          .u16(k.level)
          .u16(k.level + 1)
          .f64(100 * k.level)
          .i32(0)
          .i32(0)
          .u8(k.level >= r.level ? 1 : 0);
    });
    if(ws.entity)for(const peer of world.observers(ws.entity))send(peer,116,w=>{w.u32(r.id);require('./appearance.cjs').write(w,r)});

  }
  // S1406: the levels other systems add on top; the client shows them as "+N". sheet() calls it too, since a
  // new Công pháp tầng, book or jewel changes the sums without changing r.known; it then goes out only on a change.
  function append(ws,always) {
    if(!ws.ready&&!always)return;
    const r=ws.role,extra=Object.keys(r.known).map(id=>[+id,kungfuBonus(r,+id)]).filter(([,n])=>n>0).slice(0,255),key=extra.join(';');
    if(always?!key&&!ws.appendKey:key===(ws.appendKey||''))return;
    ws.appendKey=key;
    send(ws,1406,w=>{w.u8(extra.length);for(const [id,n] of extra)w.i32(id).u16(Math.min(65535,n));});
  }
  // The ten hotbar slots: S1404 u8 n, n x {u8 kind, i32 id}; kind 1 skill, 2 item, 3 couple skill, 0 empty.
  // Skill slots stay on r.known; r.quickBar keeps the item ids dragged there (C1403).
  function quickBar(ws) {
    const r=ws.role,bar=r.quickBar||{};
    if(!Object.keys(bar).length&&!ws.quickBarSent)return;
    ws.quickBarSent=true;
    if(inventory.held)inventory.held(ws,Object.values(bar).map(id=>({id})));
    const skills=new Map(Object.entries(r.known).filter(([,k])=>k.slot>0).map(([id,k])=>[k.slot,+id]));
    send(ws,1404,w=>{w.u8(10);for(let i=1;i<=10;i++){if(bar[i])w.u8(2).i32(bar[i]);else if(skills.has(i))w.u8(1).i32(skills.get(i));else w.u8(0).i32(0);}});
  }
  function broadcast(d, id, fn) {
    if (!d) return;
    for (const ws of world.observers(d.entity)) send(ws, id, fn);
  }
  function dummy(ws) {
    const r = ws.role, place = where(ws);
    if (dummies.has(place)) return;
    const actors = new Map();
    dummies.set(place, actors);
    function spawn(d) {
      d.spawnX = d.x; d.spawnY = d.y; d.hp = d.maxHp;
      if (place !== r.scene) d.dungeon = place;
      d.entity = { id: d.id, actor: d, scene: r.scene, place, x: d.x, y: d.y,
        write: w => w.u32(d.id).u8(3).str(d.name).i32(d.cfgId || 0).i32(d.model || 143)
          .u8(0).u16(d.level ?? 1).i16(d.x).i16(d.y).u8(d.direction || 0)
          .i32(d.hp).i32(d.maxHp).u8(d.hp <= 0 ? 1 : 0).u8(0).u16(0) };
      actors.set(d.id, d); world.add(d.entity);
    }
    if (r.scene === 20001 && trainingDummy) spawn({ id: 500001, x: 91, y: 94, name: "Mộc Nhân Luyện Công", maxHp: DUMMY_MAX_HP });
    const scene = scenes.get(r.scene), grid = collision?.maps?.get(r.scene);
    if (!scene || !grid) return;
    // A dungeon floor without verified monsters borrows them from another floor (instances.cjs, LOCAL).
    for (const row of (place !== r.scene && instances.spawns(r.scene)) || require("./monsters.cjs").spawns(r.scene, grid)) spawn(row);
  }

  // Book -> skill (skills.json `book`; 55 books, each the id of the skill it teaches). Conditions are the
  // ones the client's skill tooltip lists: sect, character level, and for guild skills (bangGong) the
  // member's bang cống. The book is used up only when the skill is learned.
  // Original drugs other than HP/MP/PP (inventory handles those), by the client's drugType ("Mt" table in
  // chunk-JDZN5XQZ): 12 EXP (Tu Đơn 2001-2005), 14 chân khí (2010), 10 potential points (9114; the item
  // text caps what items may give at 40000 in all), 19 mount food (Cỏ Khô; LOCAL: this server has no mount
  // vigor, so it feeds mount EXP like 900020). One per use; limitGrade gates it.
  function useDrug(ws, item, d, notify) {
    const r = ws.role;
    // drugType 59: the Rèn Luyện foods 30501-30508.
    const eaten = lianti.eat(ws, item.id);
    if (eaten) { if (eaten.spent) { item.count--; save(); lianti.state(ws); sheet(ws); self(ws); } return true; }
    // 2007 Lệnh Ân Sư (drugType 12) is spent by the mentor panel; drugType 10 is also Cường Hóa Đơn-Cung
    // (9683, the bow panel), so only Đào Thực Tinh Túy gives potential points here.
    if (![10, 12, 14, 19].includes(d.drugType) || !(d.drugValue > 0) || d.id === 2007 || (d.drugType === 10 && d.id !== 9114)) return false;
    if ((r.level || 1) < (d.limitGrade || 0)) { notify(`Cần đạt cấp ${d.limitGrade} để dùng ${d.name}.`); return true; }
    if (d.drugType === 12) {
      const levels = reward(r, d.drugValue, 0);
      if (levels) { r.combat.hp = stats(r).hp; r.combat.mp = stats(r).mp; state(ws); }
      notify(`Dùng ${d.name}: +${d.drugValue} EXP.${levels ? ` Đạt cấp ${r.level}, +${levels * 5} điểm tiềm năng!` : ''}`);
    } else if (d.drugType === 14) {
      const q = r.zhenqi ||= { now: 1000, max: 1000000 };
      if (q.now >= q.max) { notify('Chân khí đã đầy.'); return true; }
      q.now = Math.min(q.max, q.now + d.drugValue); meridian.qi(ws);
      notify(`Dùng ${d.name}: +${d.drugValue} chân khí.`);
    } else if (d.drugType === 10) {
      const given = r.itemPotential || 0;
      if (given + d.drugValue > 40000) { notify('Đã đạt giới hạn điểm tiềm năng nhận từ vật phẩm.'); return true; }
      r.itemPotential = given + d.drugValue; r.free = (r.free ?? 10) + d.drugValue;
      notify(`Dùng ${d.name}: +${d.drugValue} điểm tiềm năng.`);
    } else {
      const copy = { ...item, id: 900020, count: 1 };
      if (!mounts.use(ws, copy)) return false;
      if (copy.count === 1) return true;            // refused (no mount, max grade): its notice was sent
    }
    item.count--; save(); sheet(ws); self(ws); return true;
  }
  const bookSkills = new Map(definitions.filter(d => d.book).map(d => [d.book, d]));
  function learnFromBook(ws, item, notify) {
    const d = bookSkills.get(item.id), r = ws.role;
    if (!d) return false;
    if (r.known[d.id]) { notify(`Đã học ${d.name} rồi.`); return true; }
    if (d.party && d.party !== r.party) { notify('Bí kíp này không thuộc môn phái của ngươi.'); return true; }
    if ((r.level || 1) < (d.needLevel || 1)) { notify(`Cần đạt cấp ${d.needLevel} để học ${d.name}.`); return true; }
    if (d.bangGong > 0) {
      const g = roles().map(v => v.guildData).filter(Boolean).find(g => g.members.some(m => m.id === r.id));
      const gong = g?.members.find(m => m.id === r.id)?.gong || 0;
      if (gong < d.bangGong) { notify(`Cần ${d.bangGong} bang cống để học ${d.name}.`); return true; }
    }
    r.known[d.id] = { level: 1, slot: 0 };
    item.count--;
    save(); state(ws); self(ws); sheet(ws);
    notify(`Đã học được ${d.name}.`);
    return true;
  }
  function notice(ws, text) {
    send(ws, 112, (w) => w.u8(1).str(text));
  }
  // Panels whose packets this server has no backend for (found by clicking every NPC row): the client
  // opens them and waits, so a click did nothing at all. Answer with a notice instead. 1115 and 1119 answer
  // the gift-pack and choice windows (S1307 / S1313), which this server never opens.
  const UNOPENED = new Set([1115, 1119]);
  const unopenedAt = new WeakMap();
  function handle(ws, id, b) {
    const r = ws.role;
    init(r);
    if (death.handle(ws,id,b)) return true;
    // A dead player can only choose how to revive.
    if (death.dead(ws) && [6,200,819,351,1120].includes(id)) return true;
    if (UNOPENED.has(id)) {
      const now = Date.now();
      if (now - (unopenedAt.get(ws) || 0) > 2000) { unopenedAt.set(ws, now); notice(ws, "Chức năng này chưa mở trên máy chủ, mời quay lại sau."); }
      return true;
    }
    if (bagLock.handle(ws,id,b) || bagLock.stops(ws,id,b)) return true;
    if (inspect.handle(ws,id,b)) return true;
    if (guild.handle(ws,id,b)) return true;
    if (social.handle(ws,id,b)) { if (id === 431 && ws.ready) formation.near(ws); return true; }   // S2292 follows the team list
    if (chat.handle(ws,id,b)) return true;
    if (clientPrefs.handle(ws,id,b) || cisha.handle(ws,id,b)) return true;
    if (pvp.handle(ws,id,b)) return true;
    if (meditation.handle(ws,id,b)) return true;
    if ([3,10061,10051,819,200,6,351].includes(id)) meditation.stop(ws);
    if(id===819){jump.handle(ws,b);return true;}
    if ((id === 200 || id === 6) && jump.flying(ws))return true;
    // Sinh Tử Phù clears the caster's bad effects, so it alone works under them.
    if ((id === 200 || id === 6) && !(id===200 && b.length===8 && b.readInt32BE()===bookCombat.SELF) && (effects.blocked(ws.entity) || books.silenced(ws.entity) || (id===200 && b.readInt32BE()!==50000 && status(r,52002)))) return true;
    if (instances.handle(ws, id, b) || activity.handle(ws, id, b)) return true;
    if (tasks.handle(ws, id, b)) return true;
    if (mounts.handle(ws, id, b)) return true;
    if (meridian.handle(ws, id, b)) return true;
    // Đan Điền and Cảnh giới share packet 740 and tell each other apart by its `system` byte, so
    // either order works; both return false for the other's system.
    if (dantian.handle(ws, id, b)) return true;
    if (jingjie.handle(ws, id, b)) return true;
    if (lianti.handle(ws, id, b)) return true;
    if (dugu.handle(ws, id, b) || dck.handle(ws, id, b) || gl18.handle(ws, id, b)) return true;
    if (weapon.handle(ws, id, b)) return true;
    // C700 is shared: equipForge answers ops 2, 12 and 13, synthesis 5, 8, 16 and 18.
    if (equipForge.handle(ws, id, b) || synthesis.handle(ws, id, b) || shenbing.handle(ws, id, b) || chienHon.handle(ws, id, b) || zhenqiDoll.handle(ws, id, b) || powerDetail.handle(ws, id, b) || formation.handle(ws, id, b)) return true;
    if (tuteng.handle(ws, id, b)) return true;
    if (equipUpgrade.handle(ws, id, b)) return true;
    if (prestige.handle(ws, id, b)) return true;
    if (mentor.handle(ws, id, b)) return true;
    if (wedding.handle(ws, id, b)) return true;
    if (arena.handle(ws, id, b)) return true;
    if (huashan.handle(ws, id, b)) return true;
    if (amulet.handle(ws, id, b)) return true;
    if (feast.handle(ws, id, b)) return true;
    if (luckycard.handle(ws, id, b)) return true;
    if (depot.handle(ws, id, b)) return true;
    if (rename.handle(ws, id, b)) return true;
    if (shouji.handle(ws, id, b)) return true;
    if (lockBoxes.handle(ws, id, b) || twitchgift.handle(ws, id, b)) return true;
    if (drops.handle(ws, id, b)) return true;
    if (economy.handle(ws, id, b)) return true;
    if (flying.handle(ws, id, b)) return true;
    if (doiPhai.handle(ws, id, b)) return true;
    if (honHoan.handle(ws, id, b)) return true;
    if (lucLong.handle(ws, id, b)) return true;
    if (thienPhu.handle(ws, id, b)) return true;
    if (newer.handle(ws, id, b)) return true;
    if (vanBao.handle(ws, id, b)) return true;
    if (extra.handle(ws, id, b)) return true;
    if (biguan.handle(ws, id, b)) return true;
    if (voice.handle(ws, id, b)) return true;
    if (welfare.handle(ws, id, b)) return true;
    if (achievements.handle(ws, id, b)) return true;
    if (inventory.handle(ws, id, b)) return true;
    if (auto.handle(ws, id, b)) return true;
    if (autoQuest.handle(ws, id, b)) return true;
    if (id === 370) {
      sheet(ws);
      return true;
    }
    if (id === 371 || id === 372) {
      if (b.length !== 16) throw Error("points length");
      let pts = Array.from({ length: 4 }, (_, i) => b.readInt32BE(i * 4)),
        total = pts.reduce((a, b) => a + b, 0);
      let valid =
        pts.every((n, i) => n >= 0 && (id === 371 || n <= r.points[i])) &&
        (id === 372 || total <= r.free);
      if (valid) {
        r.points = r.points.map((n, i) => n + (id === 371 ? pts[i] : -pts[i]));
        r.free += id === 371 ? -total : total;
        save();
        sheet(ws);
        self(ws);
      }
      send(ws, 381, (w) =>
        w
          .u8(id === 371 ? 1 : 2)
          .u8(valid ? 0 : 1)
          .str(valid ? "Đã cập nhật tiềm năng" : "Điểm tiềm năng không hợp lệ"),
      );
      return true;
    }
    if (id === 1200) {
      if (b.length !== 1) throw Error("head length");
      if (b[0] >= 10 && b[0] <= 39) {
        r.head = b[0];
        save();
        send(ws, 1211, (w) => w.u8(r.head));
        info(ws);
      }
      return true;
    }
    if (id === 201) {
      if (b.length !== 5) throw Error("slot length");
      let skill = b.readInt32BE(),
        slot = b[4];
      if (r.known[skill] && slot <= 10) {
        for (const k of Object.values(r.known))
          if (slot && k.slot === slot) k.slot = 0;
        r.known[skill].slot = slot;
        if (slot && r.quickBar) delete r.quickBar[slot];
        save();
        state(ws);
      }
      return true;
    }
    // C1403 QuickItem: i16 bag slot, u8 bar slot (1-10; bag slot 0 clears it). Answered by S1404.
    if (id === 1403) {
      if (b.length !== 3) throw Error("quick item length");
      const bagSlot = b.readInt16BE(0), slot = b[2], it = r.inventory.slots.find(it => it.slot === bagSlot && it.slot >= 100);
      if (slot < 1 || slot > 10 || (bagSlot > 0 && !it)) return true;
      const bar = r.quickBar ||= {};
      if (it) {
        for (const k of Object.keys(bar)) if (bar[k] === it.id) delete bar[k];
        bar[slot] = it.id;
        for (const k of Object.values(r.known)) if (k.slot === slot) k.slot = 0;
      } else delete bar[slot];
      ws.quickBarSent = true;
      save(); state(ws);
      return true;
    }
    // C1402 Mental: the tâm pháp shown as chosen; only a learned skill can be.
    if (id === 1402) {
      if (b.length !== 4) throw Error("mental length");
      const skill = b.readInt32BE(0);
      if (skill === 0 || r.known[skill]) { r.mental = skill; save(); }
      send(ws, 1405, w => w.i32(r.mental || 0));
      return true;
    }
    if (id === 1201) {
      if (b.length !== 5) throw Error("upgrade length");
      let skill = b.readInt32BE(),
        k = r.known[skill];
      // Basic attacks and the Giáng Long chưởng (88001-88003: their level is the thức count, gl18.cjs)
      // are not raised with copper; damage scales with skill level, so a paid level there was an exploit.
      // The 58001-58008 and 90001 rules do not read a level at all: raising it only took the money.
      if ([50000, 50001, 88001, 88002, 88003, 90001].includes(skill) || (skill >= 58001 && skill <= 58008)) { notice(ws, "Võ công này không nâng cấp bằng tiền đồng."); return true; }
      if (k && k.level < r.level && r.copper >= 100 * k.level) {
        r.copper -= 100 * k.level;
        k.level++;
        save();
        state(ws);
        self(ws);
      } else
        notice(ws, "Cần tăng cấp nhân vật hoặc đủ tiền đồng để nâng võ công.");
      return true;
    }
    if (id === 200 || id === 6) {
      if (!ws.ready) return true;
      // C6 Attack: main.js sends u32 target (4 B); the fallback attack in chunk-RULH24N7.js sends
      // u32 target + u16 0 (6 B). Both carry the target first; the trailing u16 is ignored.
      if (id === 200 ? b.length !== 8 : b.length !== 4 && b.length !== 6) throw Error("cast length");
      let skill = id === 200 ? b.readInt32BE() : 50000,
        target = b.readUInt32BE(id === 200 ? 4 : 0),
        k = r.known[skill],
        d = dummies.get(where(ws))?.get(target) || (target === 0 ? [...(dummies.get(where(ws))?.values() || [])].filter(actor => actor.hp > 0).sort((a,b) => Math.hypot(a.x-r.x,a.y-r.y)-Math.hypot(b.x-r.x,b.y-r.y))[0] : pvp.victim(ws,target)),
        def = byId.get(skill);
      if(d&&!d.player)ws.mountTarget=d.id;
      if(skill===90001 && learned(r,def)) {
        const stance=r.training?.dichCanKinhStance;
        const duration=runtime.rule(90001).parameters.duration_by_training_stance_ms[stance];
        if(!duration){notice(ws,"Chưa có dữ liệu thức Dịch Cân Kinh để xác minh thời gian miễn nhiễm.");return true;}
        if(Date.now()<r.combat.castUntil||Date.now()<(r.combat.cooldowns[skill]||0)||mana(ws)<10)return true;
        effects.remove(ws.entity,52003);runtime.emit(r,ws.entity,90001,{duration});r.combat.mp-=10;r.combat.cooldowns[skill]=Date.now()+timing.cooldown(r,def);r.combat.castUntil=Date.now()+timing.actionDelay(r);state(ws);save();return true;
      }
      if ([6004].includes(skill) && learned(r,def)){notice(ws,"Kỹ năng cần dữ liệu phối ngẫu đã xác minh.");return true;}
      if (NEWER && currentHp(r) > 0 && books.cast(ws, skill)) return true;
      if (support[skill]) {
        supportCast(ws, skill, target);
        return true;
      }
      if (
        !learned(r, def) ||
        !attackSkill(def) ||
        !d ||
        (d.id !== target && !(def.mode===0 && target===0)) ||
        d.hp <= 0 || d.respawning ||
        (ws.entity?.visible && !ws.entity.visible.has(d.entity))
      ) {
        notice(ws, "Chọn quái còn sống để tấn công.");
        return true;
      }
      if(d.player){const why=pvp.reason(ws,d.player);if(why){pvp.refuse(ws,d.player,why);return true;}}
      if(books.refuses(skill,d)){notice(ws,books.refuses(skill,d));return true;}
      if (Math.max(Math.abs(r.x - d.x), Math.abs(r.y - d.y)) > def.range + 1) {
        notice(ws, "Mục tiêu ở quá xa.");
        return true;
      }
      const victims=selectTargets(r,d,def,[...(dummies.get(where(ws))?.values()||[]),...pvp.candidates(ws)]);
      if(!victims.length){notice(ws,"Không có mục tiêu trong phạm vi chiêu.");return true}
      const now = Date.now();
      if (
        now < (ws.role.combat.castUntil || 0) ||
        now < (ws.role.combat.cooldowns?.[skill] || 0)
      )
        return true;
      const cost = costOf(r, skill);
      if (mana(ws) < cost) {
        notice(ws, "Không đủ nội lực.");
        return true;
      }
      ws.role.combat.mp -= cost;
      ws.role.combat.cooldowns ||= {};
      const cooldown = timing.cooldown(r,def);
      ws.role.combat.cooldowns[skill] = now + cooldown;
      ws.role.combat.castUntil = now + timing.actionDelay(r);
      ws.role.combat.inCombatUntil=now+10000;
      send(ws, 212, (w) => w.i32(ws.role.combat.mp).i32(stats(r).mp));
      info(ws);
      send(ws, 213, (w) => w.u8(1).i32(skill).u32(cooldown).u32(cooldown));
      for(const other of books.shared(r,skill)){r.combat.cooldowns[other]=now+cooldown;send(ws,213,w=>w.u8(1).i32(other).u32(cooldown).u32(cooldown));}
      const viewers=new Set([ws]);
      for(const victim of victims)for(const peer of world.observers(victim.entity))viewers.add(peer);
      // S214 carries, per target, when the blow lands (ms). The client plays the windup and flies the
      // projectile, but applies S109 the moment it arrives, so the hit itself waits for that time. The
      // original server sent 1235-1356 ms here (full-capture.json, basic attacks and skills alike): a
      // 1235 ms base plus the flight over the distance (the client's projectile speed, 25 px per tile).
      const landing=victims.map(v=>landingMs(r,v));
      for(const peer of viewers)send(peer,214,w=>{w.u32(r.id).i32(skill).u8(victims.length);victims.forEach((victim,i)=>w.u32(victim.id).u16(landing[i]))});
      // Giáng Long tổ hợp: the skills in its open slots ride a cast of the learned chưởng.
      const mix=gl18.mix(r,skill),drains=skill===52001||mix.includes(52001);
      const procDef=mix.includes(53010)?{...def,party:r.party,showOrder:2}:def;
      // The cast may outlive its caster or target by the flight time: a closed socket (detach nulls
      // ws.entity, keeps ws.role), a scene or dungeon change, a target gone, dead or respawned, a PvP
      // victim now out of reach (scene, safe map, duel over). Such a landing does nothing. It runs from a
      // timer, outside the socket's promise chain: an exception there would take the whole process down.
      const castScene=r.scene,castPlace=where(ws),castEntity=ws.entity;
      let hurt=false;                      // some blow of this cast took HP: the arrows may follow
      const land=d=>{try{
      if(!ws.ready||ws.entity!==castEntity||ws.role!==r||r.scene!==castScene||where(ws)!==castPlace)return;
      if(d.player?(!d.player.role||!d.player.entity||currentHp(d.player.role)<=0||pvp.reason(ws,d.player,{ignoreAuto:true})!==""):(d.hp<=0||d.respawning||dummies.get(where(ws))?.get(d.id)!==d))return;
      const alive=currentHp(r)>0;
      if(skill===bookCombat.SEAL){if(d.player)books.seal(ws,d);return;}
      honHoan.onHit(ws,d.player);
      const utility = runtime.direct(r,d.entity,skill);
      if(utility && ![53019,53021,53023,53025].includes(skill))return;
      const blow=d.player?{miss:false,crit:false,multiplier:1}:hitRoll({crit:stats(r).crit,level:r.level,foeLevel:d.level||1,blind:effects.has(ws.entity,58006)||books.blind(ws.entity)});
      if(blow.miss){monsterAI.engage(d,ws);broadcast(d,109,w=>writeAttack(w,{attacker:r.id,target:d.id,skill,flags:HIT.MISS,hp:d.hp}));return;}
      let damage = Math.floor(blow.multiplier*(stats(r).atk + skillLevel(r,skill) * 10)*runtime.beforeHit(r,d.entity,def)*runtime.mix(r,d.entity,mix)*books.factor(ws,d,skill)*extra.factor(ws,d,skill));
      if(d.player){const removed=pvp.hit(ws,d.player,damage,skill);if(removed)hurt=true;
        if(drains&&alive){r.combat.hp=Math.min(stats(r).hp,currentHp(r)+drainAmount(r,d.player.role,removed));self(ws);}
        if(currentHp(d.player.role)>0&&removed){if(runtime.onHit(r,d.entity,def))pvp.hit(ws,d.player,damage,skill);
          const proc=acupoint({caster:r,target:d.entity,skill:procDef,definitions:byId});
          if(proc&&currentHp(d.player.role)>0){effects.apply(d.entity,proc);broadcast(d,216,w=>w.u32(d.id).i32(53010));}
          if(currentHp(d.player.role)>0){mountDebuff.land(ws,d);books.landed(ws,d,skill);extra.landed(ws,d,skill);}}
        save();return;}
      damage = Math.floor(combo.damage(ws,d,damage)*monsterFactor(ws.role)*(2-weakened(d.entity,'def')));   // a monster has no defence to cut: it takes more
      monsterAI.engage(d,ws);
      if(woken(d.entity))return;
      hurt=true;
      const removedHp = Math.min(d.hp, damage);
      d.hp = Math.max(0, d.hp - damage);
      if (drains && alive) {
        r.combat.hp = Math.min(
          stats(r).hp,
          currentHp(r) + drainAmount(r, d.entity.peer?.role, removedHp),
        );
        self(ws);
      }
      broadcast(d, 109, (w) => writeAttack(w, { attacker: r.id, target: d.id, skill, dmg: removedHp, flags: blow.crit ? HIT.CRIT : 0, hp: d.hp }));
      broadcast(d, 110, (w) => w.u32(d.id).i32(d.hp).i32(d.maxHp));
      if (d.hp > 0) {
        const double=runtime.onHit(r,d.entity,def);
        if(double){const extra=Math.min(d.hp,damage);d.hp-=extra;broadcast(d,109,w=>writeAttack(w,{attacker:r.id,target:d.id,skill,dmg:extra,hp:d.hp}));broadcast(d,110,w=>w.u32(d.id).i32(d.hp).i32(d.maxHp));}
        const proc = acupoint({
          caster: r,
          target: d.entity,
          skill: procDef,
          definitions: byId,
        });
        if (proc && d.hp>0) {
          effects.apply(d.entity, proc);
          broadcast(d, 216, (w) => w.u32(d.id).i32(53010));
        }
      }
      if (d.hp === 0) killed(d,r.id);
      else {mountDebuff.land(ws,d);books.landed(ws,d,skill);extra.landed(ws,d,skill);}
      save();
      }catch(e){console.error('[combat] landing failed',e);}};
      victims.forEach((d,i)=>schedule(()=>land(d),landing[i]));
      // Ám khí rides the cast once, as before the hits waited for their landing, at the first one.
      const primary=d;
      schedule(()=>{try{if(ws.ready&&ws.entity===castEntity&&ws.role===r&&where(ws)===castPlace)anqiProc(ws,primary,hurt);}catch(e){console.error('[combat] ám khí failed',e);}},landing[0]);
      save();
      return true;
    }
    return false;
  }
  // S1190 feature list; see docs/FEATURE-UNLOCKS.md.
  const unlocks = require("./unlocks.cjs")({send});
  function tick(ws) {
    economy.tick(ws);
    if(ws.ready&&ws.role){jump.regen(ws);tasks.refresh(ws);mounts.tick(ws);meditation.tick(ws);mentor.tick(ws);wedding.tick(ws);arena.tick(ws);huashan.tick(ws);pvp.tick(ws);duel.tick();}
    instances.tick(ws);
    if (ws.ready && ws.role) honHoan.tick(ws);
    vanBao.tick(ws);                              // Vạn Bảo Các giám-bảo round reveal (newer build)
    if (!ws.role || !ws.ready) return;
    drops.tick();
    const actors=dummies.get(where(ws));
    if(actors)monsterAI.tick(where(ws),actors);
    social.tick(ws);
    formation.tick(ws);
    cisha.tick(ws);
    combo.tick(ws);
    welfare.tick(ws);                             // quà online: accrue online time, auto-grant tiers
    achievements.tick(ws);                        // Thành tựu: accrue online time, detect new completions
    extra.tick(ws);                                // every system of extra-systems.cjs
    questSpawns.tick(ws);                          // spawn/clean quest monsters absent from the scene
    const langba=require('../movement/jump-appearance.cjs').flags(ws.role);
    if(ws.lastJumpAppearance!==langba)syncJumpAppearance(ws);
    const buffs = ws.role.combat?.buffs;
    if (!buffs) return;
    let expired = false;
    for (const [id, buff] of Object.entries(buffs))
      if (buff.until <= Date.now()) {
        delete buffs[id];
        expired = true;
      }
    if (expired) {
      sheet(ws);
      self(ws);
      save();
    }
  }
  return {
    death, deathReport,
    combo,
    meditation,
    social,
    pvp,
    duel,
    guild,
    init,
    sheet,
    self,
    catalog,
    state,
    dummy,
    handle,
    auto,
    tick,
    effects,
    inventory,
    mounts,
    tasks,
    meridian,
    weapon, dugu, dck, gl18, dantian, jingjie, lianti, tuteng, prestige, mentor, wedding, arena, huashan, solo,
    amulet, feast, luckycard,
    economy,
    instances, activity, flying,
    doiPhai, honHoan, lucLong, thienPhu, newer, vanBao, extra,
    resources,
    power, stats,
    guildName,
    runtime, movementSpeed, jump,
    drops,
    unlocks, rename,
    equipUpgrade, equipForge, shenbing, chienHon, synthesis, formation, bagLock, lockBoxes, clientPrefs, cisha,
    equipSets,
    biguan, voice, chat,
    welfare,
    achievements,
    questSpawns,
    autoQuest,
  };
};
