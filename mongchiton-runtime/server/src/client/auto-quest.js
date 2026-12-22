// Browser code, not server code: client-patches.cjs inserts this file into the served main.js, right
// before the client's own "Tự chơi" runner (oK), which calls it (docs/AUTO-QUEST.md). Plain function
// declarations only, prefixed vlcm, because it shares main.js's module scope.
//
// The original runner knows how to walk, talk, fight and hand in. This decides what it does next with the
// server's help (C 62001 / S 62002, src/gameplay/auto-quest.cjs), does the three steps the runner cannot
// (go somewhere, buy, catch a horse), and gives up on a quest that leads nowhere.
function vlcmAutoQuest({ bus, socket, game, scene, state, notice, skip, isMain }) {
  const ASK = 62001, STEP = 62002, OP = { ask: 0, buy: 1, off: 2 };
  const ACT = { none: 0, kill: 1, go: 2, buy: 3, catch: 4, ok: 5 };
  const ABLE = 0, DOING = 1, READY = 2, TALK = 2;
  const HINT_MS = 60000, ASK_MS = 3000, STALL_MS = 480000, SKIP_MS = 600000, DEATHS = 3, FAILS = 3, TRIES = 6;
  const hints = new Map(); // taskId -> { key, at, act, sceneId, x, y, id }
  const asked = new Map(); // taskId -> { key, at } of the last question
  let watch = null; // the kill objective being worked on: { key, done, at, deaths }
  let effort = { key: "", fails: 0, tries: 0, next: 0 };

  const send = (id, op) => socket.send(ASK, (w) => w.i32(id).u8(op));
  const far = (p) => scene.info && scene.main && scene.info.id === p.sceneId
    ? Math.max(Math.abs(scene.main.tx - p.x), Math.abs(scene.main.ty - p.y)) : Infinity;
  function giveUp(goal, now, why) {
    skip.set(goal.taskId, now + SKIP_MS);
    watch = null;
    bus.emit("travel:cancel");
    if (game.auto.state.isStart) game.auto.stop();
    notice('Tự làm nhiệm vụ: tạm bỏ "' + goal.name + '" 10 phút (' + why + "), chuyển việc khác.");
  }
  // Failures belong to one goal: a new goal starts from zero.
  function effortOf(goal) {
    const key = goal.taskId + ":" + goal.act + ":" + goal.i;
    if (effort.key !== key) effort = { key, fails: 0, tries: 0, next: 0 };
    return effort;
  }
  socket.on(STEP, (p) => {
    const id = p.i32(), step = { act: p.u8(), sceneId: p.i32(), x: p.i16(), y: p.i16(), id: p.i32() };
    if (!p.bad && asked.has(id)) hints.set(id, { ...step, key: asked.get(id).key, at: game.nowMs });
  });
  bus.on("travel:ended", (e) => {
    if (state.on && e && !e.ok && e.reason !== "cancelled") effort.fails++;
  });
  bus.on("auto:selfplay", (e) => {
    hints.clear(); asked.clear(); skip.clear(); watch = null;
    effort = { key: "", fails: 0, tries: 0, next: 0 };
    if (!e.on) send(0, OP.off);
  });

  const npcGoal = (info, npc, act) => ({ kind: "npc", act, taskId: info.id, npcId: npc.id, sceneId: npc.sceneId, x: npc.x, y: npc.y, name: info.name });
  // The first quest of the tracker's own order that can be moved forward now; null = none (hunt instead).
  function pick(list, level, now) {
    for (const { info, task } of list) {
      if (!isMain(info.type) || skip.has(info.id)) continue;
      if (task.state === READY) {
        if (level >= info.endLevel && info.endNpc.sceneId > 0) return npcGoal(info, info.endNpc, "handin");
        continue;
      }
      if (task.state === ABLE && (level < info.level || (info.upLevel > 0 && level > info.upLevel) || !(info.acceptNpc.sceneId > 0))) continue;
      const i = task.state === DOING ? info.objectives.findIndex((o, n) => (task.counts[n] || 0) < o.need) : -1;
      if (task.state === DOING && i < 0) continue; // only the hand-in level is missing
      const key = task.state + ":" + i, hint = hints.get(info.id);
      if (!hint || hint.key !== key || now - hint.at > HINT_MS) {
        const last = asked.get(info.id);
        if (!last || last.key !== key || now - last.at > ASK_MS) {
          asked.set(info.id, { key, at: now });
          send(info.id, OP.ask);
        }
        if (!hint || hint.key !== key) return { kind: "vlcm", act: "wait", taskId: info.id, i, name: info.name };
      }
      if (hint.act === ACT.none) continue;
      if (task.state === ABLE) return npcGoal(info, info.acceptNpc, "accept");
      const o = info.objectives[i], at = { taskId: info.id, i, name: info.name, sceneId: hint.sceneId, x: hint.x, y: hint.y, id: hint.id };
      if (o.kind === TALK) return npcGoal(info, o, "talk");
      if (hint.act !== ACT.kill) return { ...at, kind: "vlcm", act: hint.act };
      const goal = { ...at, kind: "kill", act: "" }, done = task.counts.reduce((n, c) => n + c, 0);
      const wkey = info.id + ":" + i;
      if (!watch || watch.key !== wkey || done > watch.done) watch = { key: wkey, done, at: now, deaths: 0 };
      if (watch.deaths >= DEATHS) giveUp(goal, now, "quái quá mạnh");
      else if (now - watch.at > STALL_MS) giveUp(goal, now, "mãi không có tiến triển");
      else if (effortOf(goal).fails >= FAILS) giveUp(goal, now, "không tới được bãi quái");
      else return goal;
    }
    return null;
  }
  function died() {
    if (watch && state.goal && state.goal.kind === "kill") watch.deaths++;
  }
  // Runs a goal of kind "vlcm"; `say` sets the runner's status line.
  function run(goal, now, say) {
    if (goal.act === "wait") return say('xem bước tiếp theo của "' + goal.name + "\x22");
    if (game.auto.state.isStart) return game.auto.stop();
    const work = effortOf(goal);
    if (work.fails >= FAILS) return giveUp(goal, now, "không tới được nơi làm nhiệm vụ");
    if (work.tries >= TRIES) return giveUp(goal, now, goal.act === ACT.buy ? "không mua được vật phẩm" : goal.act === ACT.catch ? "không bắt được thú" : "đã tới nơi mà chưa xong");
    const horse = goal.act === ACT.catch ? scene.chars.get(goal.id) : null;
    const reach = goal.act === ACT.go ? 0 : goal.act === ACT.buy ? 4 : 5;
    if (far(goal) > reach) {
      say((goal.act === ACT.buy ? "tới tiệm mua đồ cho" : goal.act === ACT.catch ? "tới chỗ bắt thú cho" : "đi làm") + ' nhiệm vụ "' + goal.name + "\x22");
      if ((state.traveling && now < state.travelDeadline) || now < state.waitUntil || (scene.main && scene.main.moving)) return;
      state.waitUntil = now + 2000;
      game.tasks.goTo({ npcId: 0, sceneId: goal.sceneId, x: goal.x, y: goal.y, bay: true });
      return;
    }
    if (now < work.next) return;
    work.tries++;
    work.next = now + (goal.act === ACT.catch ? 8000 : 3000); // a catch is a 3 s cast after the walk
    if (goal.act === ACT.buy) { say('mua đồ cho nhiệm vụ "' + goal.name + "\x22"); send(goal.taskId, OP.buy); }
    else if (goal.act === ACT.catch) {
      say('bắt thú cho nhiệm vụ "' + goal.name + "\x22");
      if (horse) game.interact(horse);
      const hint = hints.get(goal.taskId);
      if (hint) hint.at = -1e9; // someone else may take this one: ask again for the next try
    }
  }
  return { pick, run, died };
}

// The switch under the quest tracker's title (desktop and mobile). The runner owns the state: it also
// stops by itself (a click on the scene, a relog), so the switch only shows what "auto:selfplay" says.
function vlcmAutoQuestSwitch(bus) {
  const el = document.createElement("button");
  el.type = "button";
  el.className = "tt-auto";
  el.setAttribute("role", "switch");
  el.dataset.vlTap = "1";
  const label = document.createElement("span"), knob = document.createElement("i");
  label.textContent = "Tự làm nhiệm vụ";
  knob.className = "tt-auto-sw";
  el.append(label, knob);
  const show = (on) => {
    el.classList.toggle("is-on", on);
    el.setAttribute("aria-checked", on ? "true" : "false");
    el.title = on ? "Đang tự làm nhiệm vụ. Bấm để tắt." : "Bấm để nhân vật tự nhận, làm và trả nhiệm vụ chính tuyến, phụ tuyến.";
  };
  show(false);
  el.addEventListener("click", () => { el.blur(); bus.emit("vlcm:autoquest"); });
  bus.on("auto:selfplay", (e) => show(!!(e && e.on)));
  return el;
}
