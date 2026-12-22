// Client C355 toggles sitting; S116 LOOK_SIT (7) drives its sitting animation.
// Sitting restores HP and MP (1% each per second, skill-effects.json 50002) and slowly earns EXP and chân
// khí, as the button says ("Ngồi thiền, luyện chân khí và kinh nghiệm"); those two rates are LOCAL
// (data/combat-rules.json). Moving, acting or being hit ends it (gameplay.cjs calls stop).
module.exports = function ({ send, world, auto, allowed, notice, gain = () => {}, now = Date.now }) {
  function tick(ws) {
    if (!ws?.role?.meditating || !ws.ready || !ws.entity) return;
    const t = now(), at = ws.meditatedAt ??= t, seconds = Math.floor((t - at) / 1000);
    if (seconds < 1) return;
    if (!allowed(ws)) return stop(ws);
    ws.meditatedAt = at + seconds * 1000;
    gain(ws, Math.min(seconds, 60));
  }
  function stop(ws) {
    if (!ws?.role?.meditating) return;
    delete ws.role.meditating;
    sync(ws);
  }
  function sync(ws) {
    if (!ws.entity) return;
    const peers = new Set(world.observers(ws.entity));
    peers.add(ws);
    for (const peer of peers) send(peer, 116, w => {
      w.u32(ws.role.id);
      require('./appearance.cjs').write(w, ws.role);
    });
  }
  function handle(ws, id, b) {
    if (id !== 355) return false;
    if (b.length) throw Error('meditation length');
    if (!ws.ready || !ws.entity) return true;
    if (ws.role.meditating) { stop(ws); return true; }
    if (!allowed(ws)) { notice(ws, 'Không thể ngồi thiền lúc này.'); return true; }
    auto.stop(ws);
    ws.role.meditating = true;
    ws.meditatedAt = now();
    sync(ws);
    return true;
  }
  return { handle, stop, tick };
};
