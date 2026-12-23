// The systems added after the first full pass over the client's hidden panels, in one list that works on both client
// builds. A module is a factory `(deps) => ({ handle, use?, login?, tick?, killed?, cleared?, leave? })` with statics:
//   packets.sizes   {id: body length}; leave a variable one out and check it in the module
//   features        ids of the S1190 list the panel needs (newerFeatures: only on client build 29ee050459b0)
//   npcRows         {npc id: [{id, name, kind: 0}]}, extra function rows of the S320 menu (LOCAL)
//   add(r), skillBonus(r, id), percent(r), power(r), expBonus(r)     sums for the character, as in newer-systems.cjs
// Hooks: killed(ws, d) after a player's monster kill, cleared(ws, {id, level, seconds}) after a finished dungeon run,
// factor(ws, d, skill) multiplies the damage of a cast's blow, landed(ws, d, skill) runs after one that left its target alive,
// leave(ws) when the socket closes, tick(ws) with every gameplay tick of a player in the world.
const fs = require('node:fs'), path = require('node:path');
const { NEWER } = require('../client-build.cjs');

const FILES = ['small-panels', 'loop-task', 'gift-events', 'tui-nhu-y', 'dungeon-trust', 'ngu-hanh', 'than-khi', 'guild-flags', 'escort', 'banquet', 'assistant', 'siege', 'pair-meditation', 'rank-race', 'festival', 'name-colour', 'bird-flight', 'hints', 'mount-view'];
const MODULES = Object.fromEntries(FILES.filter(f => fs.existsSync(path.join(__dirname, f + '.cjs'))).map(f => [f, require('./' + f + '.cjs')]));
const list = Object.values(MODULES);
const sizes = Object.assign({}, ...list.map(m => m.packets?.sizes));
const newerFeatures = list.flatMap(m => m.newerFeatures || []);
const features = [...list.flatMap(m => m.features || []), ...(NEWER ? newerFeatures : [])];
const npcRows = {};
for (const m of list) for (const [npc, rows] of Object.entries(m.npcRows || {})) (npcRows[npc] ||= []).push(...rows);

// Function rows that come and go with a calendar: liveRows(npc id) of a module, asked for every menu.
const liveRows = npc => list.flatMap(m => m.liveRows?.(npc) || []);

const sum = (key, ...args) => list.reduce((n, m) => n + (m[key]?.(...args) || 0), 0);
const add = r => list.reduce((s, m) => (m.add ? m.add(r).map((v, i) => s[i] + v) : s), Array(7).fill(0));
const skillBonus = (r, id) => sum('skillBonus', r, id), power = r => sum('power', r), expBonus = r => sum('expBonus', r);
function percent(r) {
  const out = { attackPct: 0, reflectPct: 0, ignoreDefPct: 0, reducePct: 0 };
  for (const m of list) for (const [key, v] of Object.entries(m.percent?.(r) || {})) out[key] += v;
  return out;
}

module.exports = function createExtraSystems(deps) {
  const made = Object.fromEntries(Object.entries(MODULES).map(([key, make]) => [key, make(deps)])), all = Object.values(made);
  // One module's failure must not stop a kill, a tick or a logout of the others.
  const each = (hook, ...args) => { for (const m of all) if (m[hook]) try { m[hook](...args); } catch (e) { console.error(`[extra-systems] ${hook} failed`, e); } };
  for (const m of all) if (m.assist) made.assistant?.register(m.assist.mode, m.assist);   // pages of Trợ Chiến a system runs itself
  return { ...made,
    handle: (ws, id, b) => all.some(m => m.handle?.(ws, id, b)),
    use: (ws, item, count) => all.some(m => m.use?.(ws, item, count)),
    factor: (ws, d, skill) => all.reduce((n, m) => n * (m.factor?.(ws, d, skill) ?? 1), 1), landed: (ws, d, skill) => each('landed', ws, d, skill),
    login: ws => each('login', ws), tick: ws => each('tick', ws), leave: ws => each('leave', ws),
    killed: (ws, d) => each('killed', ws, d), cleared: (ws, run) => each('cleared', ws, run),
  };
};
Object.assign(module.exports, { MODULES, sizes, features, newerFeatures, npcRows, liveRows, add, skillBonus, percent, power, expBonus });
