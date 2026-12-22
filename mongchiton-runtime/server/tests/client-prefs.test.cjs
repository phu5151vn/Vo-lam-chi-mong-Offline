const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs'), os = require('node:os'), path = require('node:path');
const { boot } = require('./fixtures/game.cjs');

test('settings are kept, answered and listed at login', () => {
  const g = boot(); g.clear();
  g.pkt(g.ws, 590, w => w.u8(7).i32(42));
  assert.deepEqual([...g.got(596)[0]], [7, 0, 0, 0, 42, 1]);
  g.game.clientPrefs.login(g.ws);
  assert.deepEqual([...g.got(595)[0]], [1, 7, 0, 0, 0, 42]);
});

test('the tutorial runs for a new character only and remembers its steps', () => {
  const young = boot({ role: { level: 1 } }); young.clear();
  young.pkt(young.ws, 592, w => w.u8(0).u8(0).u8(1).u8(2)); young.pkt(young.ws, 592, w => w.u8(0).u8(0).u8(250).u8(2));
  assert.deepEqual(young.ws.role.prefs.guide, { 1: 2 });
  young.game.clientPrefs.login(young.ws);
  assert.deepEqual([...young.got(598)[0].subarray(1, 5)], [0, 0, 1, 2]);
  const old = boot(); old.clear(); old.game.clientPrefs.login(old.ws);
  const b = old.got(598)[0]; for (let i = 0; i < b[0]; i++) assert.equal(b[2 + i * 4], 1);
});

test('a bug report becomes one line in the report file, one a minute', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mct-bug-')), file = path.join(dir, 'bug-reports.jsonl');
  try {
    const g = boot({ opts: { bugReports: file } }); g.clear();
    const send = () => g.pkt(g.ws, 591, w => w.u8(1).str('Lỗi').str('dòng 1\ndòng 2'));
    send(); await g.ws.bugJob; send(); await g.ws.bugJob;
    const rows = fs.readFileSync(file, 'utf8').trim().split('\n').map(JSON.parse);
    assert.equal(rows.length, 1); assert.equal(rows[0].text, 'dòng 1\ndòng 2'); assert.equal(g.got(597).length, 1);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});
