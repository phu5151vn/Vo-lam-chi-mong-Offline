// Trợ Chiến: the server plays for the player. Client: plugin `trochien` of main.js, ids and readers in
// chunk-APETKZ5O.js (29ee050459b0) / chunk-5CCUKVRP.js (7c1bebf98598), the same packets in both builds.
// Requests C 50611..50699 (table C below), answers S 50612..50698. Layouts: docs/PROTOCOL-ASSISTANT.md.
//
// Built here: Phó bản (instances.cjs), Train quái and Boss hunting (auto.cjs), Nhật Trình (those in a row), Hộ Pháp,
// the settings and the Chiến Báo. Closed ("tạm đóng" on their tab): Truy kích, Sát Trận, Ân Oán, Hành Trang, Thu Lộc,
// and Vận tiêu / Nhiệm vụ until another module registers a runner (register(), at the end of this file).
//
// A run is `ws.trochien` and lives on the socket only: a logout, a crash or a restart ends it and the character is an
// ordinary one. It never moves the character itself: it starts auto.cjs, asks the client to walk (S1135), and uses the
// same transfer, dungeon entry and revive calls a player has. role.troChien holds the settings, Hộ Pháp and last report.
const rules = require('../../data/assistant.json');
const fieldSpots = require('../../../resolved-data/original-monster-spots.json').spots;
const { support } = require('./skill-rules.cjs');
const C = { phoBanOpen: 50611, phoBanStart: 50613, stop: 50615, trainOpen: 50617, trainStart: 50619, vanTieuOpen: 50621, vanTieuStart: 50623,
  save: 50625, settingGet: 50627, trainMark: 50629, truyKichOpen: 50633, truyKichStart: 50635, truyKichTarget: 50637, sanLungOpen: 50639,
  sanLungStart: 50641, reportGet: 50643, thuLocClaim: 50647, nhatTrinhOpen: 50649, nhatTrinhStart: 50651, satTranOpen: 50655, satTranStart: 50657,
  satTranName: 50659, satTranConfirm: 50661, goiOpen: 50663, goiMua: 50665, nhiemVuOpen: 50685, nhiemVuStart: 50687, anOanOpen: 50689,
  anOanAction: 50691, hanhTrangOpen: 50693, hanhTrangKeep: 50695, hoPhapOpen: 50697, hoPhapClaim: 50699 };
const S = { phoBan: 50612, status: 50614, train: 50618, vanTieu: 50622, setting: 50626, truyKich: 50634, sanLung: 50640, report: 50644, thuLoc: 50648,
  nhatTrinh: 50650, satTran: 50656, goi: 50664, nhiemVu: 50686, anOan: 50690, hanhTrang: 50694, hoPhap: 50698 };
const MODE = { phoBan: 1, train: 2, vanTieu: 3, sanLung: 5, nhatTrinh: 7, nhiemVu: 8 };
const MODE_NAME = { 1: 'Phó bản', 2: 'Train quái', 3: 'Vận tiêu', 5: 'Săn lùng', 7: 'Nhật Trình', 8: 'Nhiệm vụ' };
const STEP = { thuLoc: 1, phoBan: 2, vanTieu: 4, nhiemVu: 8, train: 16 };      // Nhật Trình flags
const BOSS = 4;                                                                // Săn lùng flag
const GUARDS = new Set([2456, 2457]), ROSES = [1201, 1202, 1203, 1204, 1205, 1206];
// General flags only a server could carry out, not built: bế quan reward (11, 12), meridian (14, 15), repair (23).
const UNBUILT = (1 << 11) | (1 << 12) | (1 << 14) | (1 << 15) | (1 << 23);
const BUFFS = [52006, 52007, 52008, 52009];                                    // served by the boxes of the auto window
const LAIRS = new Set(rules.bosses.map(b => b.monster));
const ESCORTING = 10;                                                          // escort.cjs RUNNING: its cart would be left behind
const AUTO = 1121, WALK = 1135, REVIVE = 801;
const MINUTE = 60000;
const ARENAS = new Set([20215, 20222, require('../../data/huashan.json').scene]);

function reader(b) {
  let p = 0;
  const take = n => { if (p + n > b.length) throw Error('assistant length'); const at = p; p += n; return at; };
  return { u8: () => b.readUInt8(take(1)), i16: () => b.readInt16BE(take(2)), i32: () => b.readInt32BE(take(4)),
    str: () => { const n = b.readUInt16BE(take(2)); return b.toString('utf8', take(n), p); }, left: () => b.length - p,
    end: () => { if (p !== b.length) throw Error('assistant length'); } };
}
const far = (a, b) => Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y));

module.exports = function assistant({ send, save, notice, world, scenes, collision, where, dummies, transfer, inventory, defs, grant, instances, effects, drops, auto,
  currentHp, reward, refresh, cast, now = Date.now }) {
  const runners = new Map();                                                   // mode -> what another module registered
  const own = r => r.troChien ||= {};
  const real = id => scenes.has(id) && !!collision?.maps?.get(id);
  const sceneName = id => scenes.get(id)?.name || '';
  const monsterRows = scene => real(scene) ? require('./monsters.cjs').spawns(scene, collision.maps.get(scene)) : [];
  let catalog;
  // The field packs of the original game that this server really spawns.
  const spots = () => catalog ||= fieldSpots.filter(s => monsterRows(s.sceneID).some(m => m.cfgId === s.monsterID));
  const bosses = () => rules.bosses.filter(b => real(b.scene));
  const vietnam = t => new Date(t + 7 * 3600000);
  const clock = t => { const d = vietnam(t), two = n => String(n).padStart(2, '0'); return `${two(d.getUTCHours())}:${two(d.getUTCMinutes())} ${two(d.getUTCDate())}/${two(d.getUTCMonth() + 1)}`; };

  // ── Hộ Pháp ──
  const hp = rules.hoPhap;
  function guard(r) {
    const g = own(r).hoPhap ||= { exp: 0 }, day = instances.day();
    if (g.day !== day) Object.assign(g, { day, minutes: 0, kills: 0, runs: 0, claimed: 0 });
    return g;
  }
  const level = r => hp.levels.filter(n => guard(r).exp >= n).length;
  const perk = (r, key) => hp.unlocks.filter(u => u.level <= level(r) && u[key]).at(-1)?.[key];
  const taskDone = (g, i) => (g[hp.tasks[i].key] || 0) >= hp.tasks[i].target;
  function guardPanel(ws) {
    const g = guard(ws.role), lv = level(ws.role), all = hp.tasks.length;
    send(ws, S.hoPhap, w => {
      w.u8(1).u8(lv).str(hp.titles[lv - 1]).i32(g.exp).i32(hp.levels[lv - 1]).i32(hp.levels[lv] || 0).i32(g.minutes).i32(hp.minuteMax);
      w.u8(hp.unlocks.length); for (const u of hp.unlocks) w.u8(u.level).str(u.text).u8(u.level <= lv ? 1 : 0);
      w.u8(all); hp.tasks.forEach((t, i) => w.u8(i).str(t.title).i32(Math.min(t.target, g[t.key] || 0)).i32(t.target).i32(t.exp).i32(t.copper).u8(g.claimed >> i & 1));
      w.u8(g.claimed >> all & 1).i32(hp.gift.exp).i32(hp.gift.id).str(hp.gift.name).i32(hp.gift.count);
    });
  }
  function guardClaim(ws, i) {
    const r = ws.role, g = guard(r), all = hp.tasks.length;
    if (i > all) return 'Không có phần thưởng này.';
    if (g.claimed >> i & 1) return 'Phần thưởng này đã nhận hôm nay.';
    if (i < all ? !taskDone(g, i) : !hp.tasks.every((_, n) => taskDone(g, n))) return 'Nhiệm vụ của Hộ Pháp chưa hoàn thành.';
    if (i === all && !grant(r, hp.gift.id, hp.gift.count)) return 'Túi đồ đã đầy, hãy dọn bớt rồi nhận.';
    g.claimed |= 1 << i;
    g.exp += i < all ? hp.tasks[i].exp : hp.gift.exp;
    if (i < all) reward(ws, 0, hp.tasks[i].copper);
    save(); refresh(ws);
    return null;
  }

  // ── Status and report ──
  const status = (w, run) => run ? w.u8(1).u8(run.mode).u8(1).i32(run.target | 0).str(run.text).i16(Math.min(32767, run.done)).i16(Math.min(32767, run.planned))
    : w.u8(0).u8(0).u8(0).i32(0).str('').i16(0).i16(0);
  const sendStatus = ws => send(ws, S.status, w => status(w, ws.trochien));
  function say(ws, text, target = ws.trochien.target) {
    const run = ws.trochien;
    if (run.text === text && run.target === target) return;
    run.text = text; run.target = target; sendStatus(ws);
  }
  const bagOf = r => { const n = {}; for (const it of r.inventory?.slots || []) if (it.slot >= 100) n[it.id] = (n[it.id] || 0) + (it.count || 1); return n; };
  function expSince(r, from) {
    const { requiredExp } = require('./progression.cjs');
    let n = (r.exp || 0) - from.exp;
    for (let l = from.level; l < r.level; l++) n += requiredExp(l);
    return Math.max(0, n);
  }
  function makeReport(ws, run, reason) {
    const r = ws.role, bag = bagOf(r), items = Object.entries(bag).map(([id, n]) => ({ id: +id, n: n - (run.from.bag[id] || 0) })).filter(it => it.n > 0)
      .sort((a, b) => b.n - a.n).slice(0, 20);
    return { mode: run.mode, at: run.startedAt, secs: Math.round((now() - run.startedAt) / 1000), exp: expSince(r, run.from),
      copper: Math.max(0, (r.copper || 0) + run.paid - run.from.copper), kills: run.kills, bosses: run.bosses, deaths: run.deaths, runs: run.done, reason, items };
  }
  function sendReport(ws, isNew) {
    const p = own(ws.role).report;
    send(ws, S.report, w => {
      if (!p) return w.u8(0);
      w.u8(1).u8(isNew ? 1 : 0).u8(p.mode).str(MODE_NAME[p.mode] || '').str(clock(p.at)).i32(p.secs).f64(p.exp).i32(Math.min(2147483647, p.copper)).i32(0)
        .i32(p.kills).i32(0).i32(p.bosses).i32(0).i32(p.deaths).i16(p.runs).str(p.reason).u8(p.items.length);
      for (const it of p.items) w.i32(it.id).str(defs.get(it.id)?.name || String(it.id)).u8(0).i32(it.n);
      w.i32(0).i16(0).i32(0).i32(0).i32(0).i32(0);
    });
  }
  // The end of every run. The character stays where it is: in the field, or in a dungeon copy it may finish by hand
  // (instances.cjs closes it in time). A dead one keeps its ordinary revive window.
  function finish(ws, reason, quiet = false) {
    const run = ws.trochien;
    if (!run) return;
    ws.trochien = null;
    try { run.phases[run.at]?.end?.(ws, run); } catch (e) { console.error('[assistant] end failed', e); }
    own(ws.role).report = makeReport(ws, run, reason);
    if (!quiet) {
      if (ws.auto) auto.stop(ws);
      sendStatus(ws); sendReport(ws, true); notice(ws, `Trợ Chiến đã dừng: ${reason}`);
    }
    save();
  }
  function blocked(ws) {
    const r = ws.role;
    if (ws.trochien) return 'Trợ Chiến đang chạy, hãy dừng trước.';
    if (!ws.ready || !ws.entity) return 'Hãy đợi vào bản đồ xong.';
    if (currentHp(r) <= 0) return 'Hãy hồi sinh trước khi dùng Trợ Chiến.';
    if (ws.place || r.dungeon) return 'Hãy rời phó bản trước khi dùng Trợ Chiến.';
    if (ws.duel || ARENAS.has(r.scene)) return 'Không thể dùng Trợ Chiến ở đây.';
    if (ws.autoQuest) return 'Đang tự làm nhiệm vụ, hãy dừng trước.';
    if (r.escort?.run?.status === ESCORTING) return 'Đang vận tiêu, hãy giao tiêu xong đã.';
    return null;
  }
  function start(ws, mode, phases, empty) {
    const r = ws.role, no = blocked(ws) || (phases.length ? null : empty);
    if (no) { notice(ws, no); sendStatus(ws); return false; }
    ws.trochien = { mode, phases, at: 0, done: 0, planned: phases.reduce((n, p) => n + (p.planned || 0), 0), text: 'Đang chuẩn bị', target: 0, startedAt: now(),
      minuteAt: now() + MINUTE, next: 0, scene: r.scene, deaths: 0, deadAt: 0, kills: 0, bosses: 0, paid: 0, progressAt: now(),
      from: { level: r.level, exp: r.exp || 0, copper: r.copper || 0, bag: bagOf(r) } };
    sendStatus(ws);
    return true;
  }

  // ── What every phase uses ──
  const foes = (ws, want) => [...(dummies.get(where(ws))?.values() || [])].filter(d => d.cfgId && !GUARDS.has(d.cfgId) && !d.arenaBot && d.hp > 0 && !d.respawning
    && !(ws.auto?.skip?.[d.id] > now()) && (!want || want(d)));
  // The one auto-battle is on, else the nearest.
  const nearest = (ws, list) => list.find(d => d.id === ws.auto?.target) || list.reduce((a, d) => !a || far(ws.role, d) < far(ws.role, a) ? d : a, null);
  function walk(ws, to) {
    const run = ws.trochien, t = now(), key = `${to.x},${to.y}`;
    if (run.walkTo === key && t < run.walkUntil) return;
    run.walkTo = key; run.walkUntil = t + Math.min(10000, 1000 + far(ws.role, to) * 170);
    send(ws, WALK, w => w.i16(to.x).i16(to.y));
  }
  // Fights `d` through auto-battle: anchored on the target, so its radius setting cannot leave it out.
  function fight(ws, d, text) {
    const run = ws.trochien, t = now();
    if (!ws.auto) auto.handle(ws, AUTO, Buffer.from([1]));
    if (!ws.auto || ws.auto.paused) return;
    Object.assign(ws.auto, { x: d.x, y: d.y, deadline: t + 3600000 });
    const mark = `${d.id}:${d.hp}`;
    if (run.mark !== mark) { run.mark = mark; run.progressAt = t; }
    say(ws, text, d.id);
    if (!ws.entity.visible?.has(d.entity)) walk(ws, d);                        // too far to be seen: auto-battle ignores it
  }
  const stuck = run => now() - run.progressAt > rules.stuckSeconds * 1000;
  const calm = run => { run.progressAt = now(); run.mark = ''; run.walkTo = ''; };
  // True once the character stands in `scene`; otherwise pays the way and goes. `at` is where it would like to land
  // (used when the host forwards it; the character walks there either way).
  function go(ws, scene, at) {
    const run = ws.trochien, r = ws.role;
    if (r.scene === scene) return true;
    const fee = perk(r, 'freeTravel') ? 0 : rules.travelCopper;
    if ((r.copper || 0) < fee) { finish(ws, `Không đủ ${fee} đồng lộ phí`); return false; }
    if (!transfer(ws, scene, at)) {
      if ((run.refused = (run.refused || 0) + 1) > 20) finish(ws, 'Không thể đổi bản đồ lúc này');
      else run.next = now() + 1000;
      return false;
    }
    run.refused = 0; run.scene = scene; r.copper = (r.copper || 0) - fee; run.paid += fee; calm(run);
    save(); refresh(ws); say(ws, `Đang tới ${sceneName(scene)}`, 0);
    return false;
  }

  // ── Phases: step(ws, run) runs four times a second, returns true when it is over ──
  function trainPhase(ws, points) {
    const until = now() + (perk(ws.role, 'minutes') || 240) * MINUTE;
    let i = 0, empty = 0, misses = 0;
    const turn = run => { i = (i + 1) % points.length; empty = 0; calm(run); };
    return { flag: STEP.train, planned: 0, step(ws, run) {
      const t = now(), p = points[i];
      if (t >= until) return true;
      if (!go(ws, p.scene, p.monster ? monsterRows(p.scene).find(m => m.cfgId === p.monster) : p)) return false;
      const d = nearest(ws, foes(ws, p.monster ? d => d.cfgId === p.monster : d => far(p, d) <= rules.markRadius));
      if (!d) {
        empty ||= t; run.progressAt = t;
        if (!p.monster && far(ws.role, p) > 3) walk(ws, p);
        say(ws, `Chờ quái ở ${sceneName(p.scene)}`, 0);
        if (points.length > 1 && t - empty >= rules.switchSeconds * 1000) turn(run);
        return false;
      }
      empty = 0;
      if (stuck(run)) {
        if (++misses >= points.length) { finish(ws, 'Không tới được bãi quái'); return false; }
        turn(run); return false;
      }
      fight(ws, d, `Đang đánh ${d.name} ở ${sceneName(p.scene)}`);
      return false;
    }, killed() { misses = 0; } };
  }
  function bossPhase(list) {
    let i = 0, since = 0, killed = false;
    return { planned: list.length, step(ws, run) {
      const t = now(), b = list[i];
      if (!b) return true;
      since ||= t;
      const next = () => { i++; since = 0; killed = false; calm(run); };
      if (killed) { if (t - killed >= rules.lootSeconds * 1000) next(); return false; }
      if (t - since > rules.bossMinutes * MINUTE || stuck(run)) { next(); return false; }
      if (!go(ws, b.scene)) return false;
      const d = nearest(ws, foes(ws, d => d.cfgId === b.monster));
      if (d) fight(ws, d, `Đang săn ${d.name}`);
      else say(ws, `Chờ boss ở ${sceneName(b.scene)}`, 0);
      return false;
    }, killed(ws, run, d) { if (!killed && d.cfgId === list[i]?.monster) { killed = now(); run.done++; } } };
  }
  function dungeonPhase(r, cfg) {
    const used = instances.daily(r), queue = [];
    cfg.ids.forEach((id, n) => {
      const def = instances.defs.find(d => d.id === id);
      const runs = def ? Math.min(cfg.runs?.[n] || def.daily, def.daily - (used[id] || 0)) : 0;
      if (runs > 0) queue.push({ def, runs });
    });
    let inside = null;                                                         // {id, until, floor, clearedAt, atGate, doneAt, paid, died}
    const phase = { flag: STEP.phoBan, planned: queue.reduce((n, q) => n + q.runs, 0), step(ws, run) {
      const t = now(), r = ws.role, v = ws.place?.scene === r.scene ? instances.view(ws) : null;
      if (inside && v?.run.id !== inside.id) {
        const gone = inside; inside = null; calm(run); run.scene = r.scene;
        if (!gone.died && !gone.doneAt && t < gone.until) finish(ws, 'Đã rời phó bản');
        return false;
      }
      if (!inside) {
        const q = queue[0];
        if (!q) return true;
        if (effects.blocked?.(ws.entity)) return false;
        const no = instances.begin(ws, q.def.id, cfg.level);
        if (no) { notice(ws, `Trợ Chiến bỏ qua ${instances.title(q.def, cfg.level)}: ${no}`); queue.shift(); return false; }
        if (!--q.runs) queue.shift();
        inside = { id: ws.place.run, until: t + q.def.lifeMinutes * MINUTE, floor: -1 }; calm(run);
        say(ws, `Đang vào ${instances.title(q.def, cfg.level)}`, 0);
        return false;
      }
      if (!ws.placeAnnounced) return false;
      const f = v.floor, name = instances.title(v.run.def, v.run.level), where = v.run.def.floors.length > 1 ? `${name} tầng ${f.index + 1}` : name;
      if (inside.floor !== f.index) { inside.floor = f.index; inside.clearedAt = inside.atGate = 0; calm(run); }
      if (v.run.done) {
        if (!inside.doneAt) { inside.doneAt = t; run.done++; guard(r).runs++; say(ws, `Đã vượt ${name}`, 0); sendStatus(ws); }
        if (t - inside.doneAt < rules.lootSeconds * 1000) return false;
        const b = v.run.def.bonus, npc = b && !v.run.paid?.has(r.id) && scenes.get(r.scene)?.npcs?.find(n => n.id === b.npc);
        if (npc && t - inside.doneAt < 40000) {
          if (far(r, npc) > 6) walk(ws, npc); else instances.bonus(ws);
          return false;
        }
        instances.exit(ws, `Đã vượt ${name}.`);
        return false;
      }
      if (f.cleared) {
        inside.clearedAt ||= t; calm(run);
        if (t - inside.clearedAt < rules.lootSeconds * 1000) return false;
        say(ws, `${where}: qua cổng`, 0);
        // The client takes an open gate by itself when it stands on it (C654); the server goes on if it does not.
        if (v.gate && far(r, v.gate) > 1) { inside.atGate = 0; walk(ws, v.gate); } else inside.atGate ||= t;
        if ((inside.atGate && t - inside.atGate > 1500) || t - inside.clearedAt > rules.gateSeconds * 1000) instances.advance(ws);
        return false;
      }
      if (stuck(run)) { inside.doneAt = t; notice(ws, `Trợ Chiến không đánh tiếp được ${where}, bỏ qua phó bản này.`); instances.exit(ws); return false; }
      const d = nearest(ws, foes(ws));
      if (d) fight(ws, d, `${where}: đánh ${d.name}`);
      return false;
    }, died() { if (inside) inside.died = true; }, owns: () => !!inside };
    return phase;
  }

  const hasRose = r => r.level < 30 || (r.inventory?.slots || []).some(it => it.slot >= 100 && ROSES.includes(it.id) && it.count > 0);
  // Stands up where it fell when "dùng hoa" is on and there is one, else in town; the run goes on from there.
  function dead(ws, run) {
    const t = now(), r = ws.role, phase = run.phases[run.at];
    if (!run.deadAt) { run.deadAt = t; run.deaths++; say(ws, 'Tử trận, chờ hồi sinh', 0); }
    if (run.deaths > rules.maxDeaths) return finish(ws, 'Tử trận quá nhiều lần');
    if (t - run.deadAt < 4000) return;                                         // auto.cjs may use a rose first (3 s)
    if (own(r).phoBan?.flower && hasRose(r)) cast(ws, REVIVE, Buffer.from([0]));
    if (currentHp(r) <= 0) { phase.died?.(ws, run); cast(ws, REVIVE, Buffer.from([1])); run.scene = r.scene; }
    run.deadAt = 0; calm(run);
  }
  function tick(ws) {
    const run = ws.trochien, t = now();
    if (!run || t < run.next) return;
    run.next = t + 250;
    if (!ws.ready || !ws.entity) return;                                       // on the way to another map
    const r = ws.role, g = guard(r);
    if (t >= run.minuteAt) {
      run.minuteAt += MINUTE;
      if (g.minutes < hp.minuteMax) { g.minutes++; g.exp++; save(); }
    }
    try {
      if (currentHp(r) <= 0) return dead(ws, run);
      run.deadAt = 0;
      const phase = run.phases[run.at];
      if (!phase) return finish(ws, 'Đã làm xong');
      // Moved to another map by the player or by another system: this is no longer ours to steer.
      if (!phase.owns?.() && r.scene !== run.scene) return finish(ws, 'Đã sang bản đồ khác');
      if (phase.step(ws, run) === true && ws.trochien === run) { phase.over = true; run.at++; run.scene = r.scene; calm(run); if (ws.auto) auto.stop(ws); }
    } catch (e) { console.error('[assistant] step failed', e); finish(ws, 'Có lỗi, Trợ Chiến đã dừng an toàn'); }
  }
  function killed(ws, d) {
    const run = ws.trochien;
    if (!run) return;
    run.kills++; guard(ws.role).kills++; run.progressAt = now();
    if (drops.isBoss(d) || LAIRS.has(d.cfgId)) run.bosses++;
    run.phases[run.at]?.killed?.(ws, run, d);
  }

  // ── Settings ──
  const points = r => own(r).points ||= [];
  const marks = r => own(r).marks ||= [];
  const knownSpot = (r, p) => p.monster ? spots().some(s => s.sceneID === p.scene && s.monsterID === p.monster) : marks(r).some(m => m.scene === p.scene && m.x === p.x && m.y === p.y);
  const usable = (r, p) => real(p.scene) && knownSpot(r, p);
  function readPoints(q, r) {
    const list = [];
    for (let n = q.u8(); n > 0; n--) list.push({ scene: q.i32(), monster: q.i32(), x: q.i16(), y: q.i16() });
    q.end();
    return list.filter((p, i) => usable(r, p) && list.findIndex(v => v.scene === p.scene && v.monster === p.monster && v.x === p.x && v.y === p.y) === i).slice(0, rules.maxSpots);
  }
  function readDungeons(q) {
    const cfg = { flower: q.u8() === 1, accept: q.u8() === 1, ids: [], level: 0 };
    for (let n = q.u8(); n > 0; n--) cfg.ids.push(q.i32());
    cfg.level = q.u8();
    let runs = null;
    if (q.left() && q.u8() === 1) runs = cfg.ids.map(() => q.u8());            // newer build: how often each
    q.end();
    if (!instances.levels[cfg.level]) cfg.level = 0;
    const keep = cfg.ids.map((id, i) => instances.defs.some(d => d.id === id) && cfg.ids.indexOf(id) === i);
    if (runs) cfg.runs = runs.filter((_, i) => keep[i]);
    cfg.ids = cfg.ids.filter((_, i) => keep[i]);
    return cfg;
  }
  const buffs = r => BUFFS.filter(id => r.autoConfig?.[support[id].flag]);
  function setting(ws) {
    const r = ws.role, c = own(r), lv = level(r);
    send(ws, S.setting, w => {
      w.i32(c.flags | 0); const on = buffs(r); w.u8(on.length); for (const id of on) w.i32(id);
      w.i32(c.display | 0).i32(c.treasure ?? 1).i32(c.pair | 0).u8(lv).str(hp.titles[lv - 1])
        .u8(1).str('').str('Trợ Chiến miễn phí trên máy chủ này. Đổi bản đồ tốn đồng trong game.').u8(c.intro ? 1 : 0);
    });
  }
  function saveSection(ws, q) {
    const r = ws.role, c = own(r), section = q.u8(), flags = () => { const v = q.i32(); q.end(); return v; };
    switch (section) {
      case 0: {
        const v = q.i32(), want = []; for (let n = q.u8(); n > 0; n--) want.push(q.i32()); q.end();
        c.flags = v & ~UNBUILT;
        const before = buffs(r).join(), cfg = r.autoConfig ||= require('./auto.cjs').defaults();
        for (const id of BUFFS) cfg[support[id].flag] = want.includes(id) ? 1 : 0;
        if (buffs(r).join() !== before) auto.configPacket(ws);
        if (v & UNBUILT || want.some(id => !BUFFS.includes(id))) { notice(ws, 'Tự sửa đồ bằng đồng, tự nhận Bế Quan, tự nâng mạch và Thủ Hộ chưa mở.'); setting(ws); }
        break;
      }
      case 1: c.phoBan = readDungeons(q); break;
      case 2: c.points = readPoints(q, r); break;
      case 3: q.i32(); q.i32(); q.i32(); q.end(); return;
      case 4: q.u8(); for (let n = q.u8(); n > 0; n--) { q.i16(); q.i16(); } q.end(); return;
      case 5: c.sanLung = flags() & BOSS; break;
      case 6: c.display = flags(); break;
      case 7: flags(); return;
      case 8: c.nhatTrinh = flags() & 31; break;
      case 9: c.nhiemVu = flags() & 63; break;
      case 10: case 11: flags(); return;
      case 12: c.pair = flags() & 3; break;
      case 13: c.treasure = flags(); break;
      case 14: q.i32(); q.i16(); q.str(); q.end(); return;
      case 15: flags(); c.intro = true; break;
      default: throw Error('assistant length');
    }
    save();
  }
  function mark(ws, q) {
    const r = ws.role, action = q.u8(), list = marks(r);
    if (action === 2) {
      const m = { scene: q.i32(), x: q.i16(), y: q.i16() }; q.end();
      own(r).marks = list.filter(v => v.scene !== m.scene || v.x !== m.x || v.y !== m.y);
      own(r).points = points(r).filter(p => usable(r, p));
      save(); return null;
    }
    q.end();
    if (action !== 1) return 'Thao tác không hợp lệ.';
    if (!ws.ready || ws.place || ARENAS.has(r.scene) || instances.floorScenes.has(r.scene) || !real(r.scene)) return 'Không thể lưu bãi ở bản đồ này.';
    if (list.some(m => m.scene === r.scene && far(m, r) <= 3)) return 'Chỗ này đã lưu rồi.';
    if (list.length >= rules.maxMarks) return `Chỉ lưu được ${rules.maxMarks} bãi, hãy xoá bớt.`;
    if (!foes(ws, d => far(r, d) <= rules.markRadius).length) return 'Quanh đây không có quái để treo máy.';
    list.push({ scene: r.scene, x: r.x, y: r.y }); save();
    return null;
  }

  // ── Panels ──
  const dungeonCfg = r => own(r).phoBan || { flower: false, accept: false, ids: [], level: 0 };
  function phoBan(ws) {
    const r = ws.role, c = dungeonCfg(r), used = instances.daily(r), lowest = Math.min(...instances.defs.map(d => d.levelMin));
    send(ws, S.phoBan, w => {
      w.u8(1).u8(0).u8(c.flower ? 1 : 0).u8(c.accept ? 1 : 0).u16(instances.defs.length);
      for (const d of instances.defs) w.i32(d.id).i32(d.floors[0]).str(d.name).i16(d.levelMin).i16(used[d.id] || 0).i16(d.daily).u8(1).str('Cả tuần').u8(c.ids.indexOf(d.id) + 1);
      status(w, ws.trochien).u8(c.level).u8(instances.levels.length);
      for (const lv of instances.levels) w.str(lv.name).u16(lowest + lv.levelAdd);
    });
  }
  function train(ws, hash) {
    const r = ws.role, list = spots(), mine = 1000000 + r.level, best = list.filter(s => s.level <= r.level + 3).reduce((n, s) => Math.max(n, s.level), 0) || list[0]?.level;
    send(ws, S.train, w => {
      w.u8(1).i32(perk(r, 'minutes') || 240).u8(rules.maxSpots).i16(rules.switchSeconds);
      const on = points(r).filter(p => usable(r, p)); w.u8(on.length); for (const p of on) w.i32(p.scene).i32(p.monster).i16(p.x).i16(p.y);
      w.i32(mine);
      if (hash === mine) w.u8(0);
      else {
        const maps = [...new Set(list.map(s => s.sceneID))];
        w.u8(1).u16(maps.length); for (const id of maps) w.i32(id).str(sceneName(id)).i16(Math.min(...list.filter(s => s.sceneID === id).map(s => s.level)));
        w.u16(list.length); for (const s of list) w.i32(s.sceneID).i32(s.monsterID).str(s.monsterName).i16(s.level).i16(s.count).u8(s.level <= r.level + 3 && s.level >= best - 5 ? 1 : 0);
      }
      const saved = marks(r).filter(m => real(m.scene)); w.u8(saved.length); for (const m of saved) w.i32(m.scene).i16(m.x).i16(m.y).str(sceneName(m.scene));
      status(w, ws.trochien);
    });
  }
  const bossList = r => bosses().filter(b => r.level >= b.minLevel);
  function sanLung(ws) {
    const n = bossList(ws.role).length;
    send(ws, S.sanLung, w => {
      w.u8(1).i32(own(ws.role).sanLung | 0).str('Chưa mở').i16(0).str('Chưa mở').i16(0).str(n ? 'Boss hợp cấp luôn chờ sẵn' : 'Chưa có boss hợp cấp').i16(n).str('Chưa mở').i16(0).str('Chưa mở').i16(0);
      status(w, ws.trochien);
    });
  }
  // The Nhật Trình route, in the order the client describes. A step without a runner says so.
  function route(ws, flags) {
    const r = ws.role, run = ws.trochien?.mode === MODE.nhatTrinh ? ws.trochien : null;
    const made = [
      [STEP.thuLoc, 'Thu Lộc', 'Chưa mở'],
      [STEP.phoBan, 'Phó bản', dungeonCfg(r).ids.length ? null : 'Chọn phó bản ở thẻ Phó bản', () => dungeonPhase(r, dungeonCfg(r))],
      [STEP.vanTieu, 'Vận tiêu', runners.has(MODE.vanTieu) ? null : 'Chưa mở', () => runners.get(MODE.vanTieu).phase(ws)],
      [STEP.nhiemVu, 'Nhiệm vụ vòng', runners.has(MODE.nhiemVu) ? null : 'Chưa mở', () => runners.get(MODE.nhiemVu).phase(ws)],
      [STEP.train, 'Train quái', points(r).some(p => usable(r, p)) ? null : 'Chọn bãi ở thẻ Train quái', () => trainPhase(ws, points(r).filter(p => usable(r, p)))],
    ];
    return made.map(([flag, name, missing, make]) => {
      const at = run ? run.phases.findIndex(p => p.flag === flag) : -1;
      const state = !(flags & flag) ? 4 : missing ? 3 : at < 0 ? 0 : run.phases[at].over ? 2 : at === run.at ? 1 : 0;
      return { flag, name, missing, make, state, note: missing || ['Chờ tới lượt', 'Đang làm', 'Đã xong', '', 'Không chọn'][state] };
    });
  }
  function nhatTrinh(ws) {
    const flags = own(ws.role).nhatTrinh ?? (STEP.phoBan | STEP.train);
    send(ws, S.nhatTrinh, w => {
      const steps = route(ws, flags);
      w.u8(1).i32(flags).u8(steps.length); for (const s of steps) w.i32(s.flag).str(s.name).u8(s.state).str(s.note);
      w.i32(0).i32(0).u8(0).u8(0).i32(0).u8(0);
      status(w, ws.trochien);
    });
  }
  // Tabs without a backend: enabled 0, which the client words as "tạm đóng".
  const closed = {
    [C.truyKichOpen]: ws => send(ws, S.truyKich, w => status(w.u8(0).u8(0).u8(0).u8(0).u8(0).u8(0), ws.trochien)),
    [C.anOanOpen]: ws => send(ws, S.anOan, w => w.u8(0).i32(0).u8(0).u8(0)),
    [C.hanhTrangOpen]: ws => send(ws, S.hanhTrang, w => w.u8(0).i32(0).i16(0).i16(0).u8(0).u8(0).u8(0)),
    [C.satTranOpen]: ws => send(ws, S.satTran, w => status(w.u8(0).u8(0).i32(0).i16(0).i16(0).str('').u8(0).str('').u8(0).u8(0).i32(0).i32(0).i32(0).i16(0).i16(0).i32(0).i16(0).u8(0).u8(0).u8(255).str('').i16(0), ws.trochien)),
    [C.vanTieuOpen]: ws => runners.has(MODE.vanTieu) ? runners.get(MODE.vanTieu).panel(ws, S.vanTieu, w => status(w, ws.trochien))
      : send(ws, S.vanTieu, w => status(w.u8(0).u8(0).str('Vận tiêu bằng Trợ Chiến chưa mở.').i16(0).i32(0).i32(0).i32(0).i32(0).i32(0).i32(0).u8(0), ws.trochien)),
    [C.nhiemVuOpen]: ws => runners.has(MODE.nhiemVu) ? runners.get(MODE.nhiemVu).panel(ws, S.nhiemVu, w => status(w, ws.trochien))
      : send(ws, S.nhiemVu, w => status(w.u8(0).i32(own(ws.role).nhiemVu | 0).u8(0).i16(0), ws.trochien)),
  };
  const goi = (ws, message, ok) => send(ws, S.goi, w => w.u8(0).u8(0).i32(0).i32(0).i32(0).i32(0).u8(0).u8(0).str(message).u8(ok));
  const refuse = (ws, open, text) => { notice(ws, text); closed[open](ws); };

  function begin(ws, id, b) {
    const r = ws.role, q = reader(b);
    if (id === C.phoBanStart) {
      const cfg = readDungeons(q); own(r).phoBan = cfg; save();
      const low = instances.levels[cfg.level], phase = dungeonPhase(r, cfg);
      start(ws, MODE.phoBan, phase.planned ? [phase] : [], cfg.ids.length ? `Các phó bản đã chọn đã hết lượt hôm nay${cfg.level ? ` (mức ${low.name})` : ''}.` : 'Hãy chọn ít nhất một phó bản.');
      phoBan(ws);
    } else if (id === C.trainStart) {
      const list = readPoints(q, r); own(r).points = list; save();
      start(ws, MODE.train, list.length ? [trainPhase(ws, list)] : [], 'Hãy chọn ít nhất một bãi quái.');
    } else if (id === C.sanLungStart) {
      const flags = q.i32(); q.end(); own(r).sanLung = flags & BOSS; save();
      const list = flags & BOSS ? bossList(r) : [];
      start(ws, MODE.sanLung, list.length ? [bossPhase(list)] : [], flags & BOSS ? 'Chưa có boss hợp cấp.' : 'Máy chủ này mới mở săn Boss, hãy bật mục Boss.');
      sanLung(ws);
    } else if (id === C.nhatTrinhStart) {
      const flags = q.i32() & 31; q.end(); own(r).nhatTrinh = flags; save();
      const phases = blocked(ws) ? [] : route(ws, flags).filter(s => flags & s.flag && !s.missing).map(s => s.make()).filter(p => p && (p.flag !== STEP.phoBan || p.planned));
      start(ws, MODE.nhatTrinh, phases, 'Không có việc nào làm được: hãy chọn phó bản hoặc bãi quái ở thẻ của chúng.');
      nhatTrinh(ws);
    }
  }
  function handle(ws, id, b) {
    // Switching auto-battle off by hand ends the run (the client's own words); the packet itself goes on to auto.cjs.
    if (id === AUTO && ws.trochien && b.length === 1 && b[0] === 0) { const on = !!ws.auto; finish(ws, 'Đã tắt treo máy'); return on; }
    if (id < C.phoBanOpen || id > C.hoPhapClaim) return false;
    if (packets.sizes[id] !== undefined && b.length !== packets.sizes[id]) throw Error('assistant length');
    const r = ws.role, q = reader(b);
    switch (id) {
      case C.settingGet: setting(ws); return true;
      case C.goiOpen: goi(ws, '', 1); return true;
      case C.goiMua: goi(ws, 'Trợ Chiến miễn phí trên máy chủ này, không bán gói nào.', 0); return true;
      case C.save: saveSection(ws, q); return true;
      case C.stop: if (ws.trochien) finish(ws, 'Đã bấm Dừng'); else sendStatus(ws); return true;
      case C.reportGet: sendReport(ws, false); return true;
      case C.phoBanOpen: phoBan(ws); return true;
      case C.trainOpen: train(ws, q.i32()); return true;
      case C.sanLungOpen: sanLung(ws); return true;
      case C.nhatTrinhOpen: nhatTrinh(ws); return true;
      case C.hoPhapOpen: guardPanel(ws); return true;
      case C.hoPhapClaim: { const no = guardClaim(ws, b[0]); if (no) notice(ws, no); guardPanel(ws); return true; }
      case C.trainMark: { const no = mark(ws, q); if (no) notice(ws, no); train(ws, 1000000 + r.level); return true; }
      case C.phoBanStart: case C.trainStart: case C.sanLungStart: case C.nhatTrinhStart: begin(ws, id, b); return true;
      case C.thuLocClaim: notice(ws, 'Thu Lộc chưa mở. Hãy nhận quà ở bảng Phúc lợi.'); send(ws, S.thuLoc, w => w.u8(1).i32(0).u8(0).u8(0)); return true;
      case C.truyKichStart: case C.truyKichTarget: refuse(ws, C.truyKichOpen, 'Truy kích chưa mở.'); return true;
      case C.satTranStart: case C.satTranName: case C.satTranConfirm: refuse(ws, C.satTranOpen, 'Sát Trận chưa mở.'); return true;
      case C.anOanAction: refuse(ws, C.anOanOpen, 'Ân Oán chưa mở.'); return true;
      case C.hanhTrangKeep: refuse(ws, C.hanhTrangOpen, 'Hành Trang chưa mở.'); return true;
      case C.vanTieuStart: case C.nhiemVuStart: {
        const mode = id === C.vanTieuStart ? MODE.vanTieu : MODE.nhiemVu, open = id - 2, runner = runners.get(mode);
        if (!runner) { refuse(ws, open, `${MODE_NAME[mode]} bằng Trợ Chiến chưa mở.`); return true; }
        const no = blocked(ws), phase = no ? null : runner.phase(ws, b);
        start(ws, mode, phase && typeof phase === 'object' ? [phase] : [], typeof phase === 'string' ? phase : 'Chưa thể bắt đầu.');
        closed[open](ws); return true;
      }
    }
    if (closed[id]) { closed[id](ws); return true; }
    return false;
  }
  return { handle, tick, killed, stop: finish,
    leave(ws) { finish(ws, 'Đã thoát game', true); },
    // How escort.cjs (mode 3) and loop-task.cjs (mode 8) open their tab and their Nhật Trình step:
    //   panel(ws, packetId, status)   sends the tab: its fields, then status(w)
    //   phase(ws, body?)              checks and returns {flag, planned, step(ws, run) -> true when over, end?, killed?, died?, owns?}
    //                                 or an error text; `body` is the C 50623 / 50687 body, absent for Nhật Trình
    register(mode, runner) { runners.set(mode, runner); }, tools: { go, fight, walk, foes, nearest, say, stuck, calm, finish }, STEP };
};
const sizes = { [C.goiMua]: 9, [C.trainOpen]: 4, [C.vanTieuStart]: 12, [C.sanLungStart]: 4, [C.nhatTrinhStart]: 4, [C.nhiemVuStart]: 4, [C.anOanAction]: 5,
  [C.hanhTrangKeep]: 5, [C.hoPhapClaim]: 1 };
for (const key of ['phoBanOpen', 'stop', 'vanTieuOpen', 'settingGet', 'truyKichOpen', 'sanLungOpen', 'reportGet', 'thuLocClaim', 'nhatTrinhOpen', 'satTranOpen',
  'satTranConfirm', 'goiOpen', 'nhiemVuOpen', 'anOanOpen', 'hanhTrangOpen', 'hoPhapOpen']) sizes[C[key]] = 0;
const packets = module.exports.packets = { C, S, sizes };
