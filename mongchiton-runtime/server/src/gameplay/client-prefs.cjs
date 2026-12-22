// Settings, tutorial steps and bug reports of the client's settings window (main.js `Lf` / `ko`):
//   C 590 Set       u8 key, i32 value               -> S 596 u8 key, i32 value, u8 1
//   C 591 BugReport u8 kind, str title, str text    -> S 597 (), one JSON line in the file `reports`
//   C 592 GuideSave u8 type, u8 done, u8 step, u8 count
//   S 595 List      u8 n, n x (u8 key, i32 value)   once per login: the client itself keeps no settings
//   S 598 GuideList u8 n, n x (u8 type, u8 done, u8 step, u8 count)   without it the client shows no tutorial at all
// LOCAL: the tutorial runs for characters below GUIDE_LEVEL; everyone else gets every step as done.
const fs = require('node:fs');
const { reader } = require('./economy-wire.cjs');
const STEPS = new Map(require('../../../resolved-data/client-data/guide.json').steps.map(s => [s.id, s]));
const GUIDE_LEVEL = 20, MAX_TEXT = 2000, REPORT_MS = 60000, MAX_FILE = 5 * 1024 * 1024;

module.exports = function clientPrefs({ send, save, reports, now = Date.now }) {
  const notice = (ws, text) => send(ws, 112, w => w.u8(1).str(text));
  function login(ws) {
    const p = ws.role.prefs || {}, rows = Object.entries(p.settings || {});
    send(ws, 595, w => { w.u8(rows.length); for (const [k, v] of rows) w.u8(Number(k)).i32(v); });
    const all = (ws.role.level || 1) >= GUIDE_LEVEL;
    send(ws, 598, w => { w.u8(STEPS.size); for (const s of STEPS.values()) { const n = all ? s.max : Math.min(s.max, p.guide?.[s.id] || 0); w.u8(s.type).u8(n >= s.max ? 1 : 0).u8(s.id).u8(n); } });
  }
  async function report(ws, kind, title, text) {
    if (now() - (ws.bugAt || 0) < REPORT_MS) return notice(ws, 'Vui lòng chờ một phút trước khi gửi tiếp.');
    ws.bugAt = now();
    const row = { at: new Date(now()).toISOString(), role: ws.role.id, name: ws.role.name, kind, title: title.slice(0, 200), text: text.slice(0, MAX_TEXT) };
    try {
      const size = await fs.promises.stat(reports).then(s => s.size, () => 0);
      if (size > MAX_FILE) throw Error('report file is full');
      await fs.promises.appendFile(reports, JSON.stringify(row) + '\n', { mode: 0o600 });
      send(ws, 597);
    } catch (e) { console.error('[bug-report]', e.message); notice(ws, 'Chưa gửi được báo lỗi, mời thử lại sau.'); }
  }
  function handle(ws, id, b) {
    if (id < 590 || id > 592) return false;
    if (id === 591) {
      const q = reader(b, 0, 'bug report'), kind = q.u8(), title = q.str(), text = q.str(); q.end();
      if (ws.ready && reports && (title.trim() || text.trim())) ws.bugJob = report(ws, kind, title, text);
      return true;
    }
    if (b.length !== (id === 590 ? 5 : 4)) throw Error('settings length');
    if (!ws.role) return true;
    const p = ws.role.prefs ||= {};
    if (id === 590) {
      const value = b.readInt32BE(1);
      (p.settings ||= {})[b[0]] = value;                       // the key is one byte, so at most 256 rows
      save(); send(ws, 596, w => w.u8(b[0]).i32(value).u8(1));
    } else if (STEPS.has(b[2])) { (p.guide ||= {})[b[2]] = Math.min(STEPS.get(b[2]).max, b[3]); save(); }
    return true;
  }
  return { handle, login };
};
module.exports.packets = { sizes: { 590: 5, 592: 4 } };
