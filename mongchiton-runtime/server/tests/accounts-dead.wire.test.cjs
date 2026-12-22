// Over the wire, port 43601: character creation limits, and a dead player who asks an NPC for a transfer.
// The transfer used to run and leave a socket with no entity, which took the whole server down later.
const { test } = require('node:test'), assert = require('node:assert/strict');
const { spawn } = require('node:child_process'), { once } = require('node:events');
const fs = require('node:fs/promises'), os = require('node:os'), path = require('node:path'), { WebSocket } = require('ws');
const delay = ms => new Promise(r => setTimeout(r, ms));
const frame = (id, b = Buffer.alloc(0)) => { const x = Buffer.alloc(6 + b.length); x.writeUInt16BE(x.length); x.writeInt32BE(id, 2); b.copy(x, 6); return x; };
const i32 = (...n) => { const b = Buffer.alloc(4 * n.length); n.forEach((v, i) => b.writeInt32BE(v, i * 4)); return b; };
async function until(fn, what) { for (let i = 0; i < 400; i++) { const v = fn(); if (v) return v; await delay(20); } throw Error('Timed out waiting for ' + what); }

test('role creation limits; a dead player cannot be transferred', { timeout: 60000 }, async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'mct-dead-')), port = 43601, state = path.join(dir, 'state.json'), socks = []; let child;
  const role = (id, account, o) => ({ id, account, name: account, party: 1, head: 10, sex: 0, body: 158, level: 60, scene: 20212, x: 24, y: 135, copper: 1e6, ...o });
  await fs.writeFile(state, JSON.stringify({ next: 100010, roles: [role(100001, 'motmot', { x: 25, pkMode: 3 }), role(100002, 'haihai', { combat: { cooldowns: {}, castUntil: 0, hp: 1 } })] }));
  try {
    child = spawn(process.execPath, ['server/index.cjs'], { env: { ...process.env, OPEN_LOGIN: '1', OFFLINE: '1', HIT_LANDING: '0', MYSQL_URL: '', REDIS_URL: '', PORT: String(port), STATE_FILE: state,
      CDN_MISS_LOG: path.join(dir, 'miss.json'), SAVE_INTERVAL_MS: '60000' }, stdio: ['ignore', 'pipe', 'pipe'] });
    await once(child.stdout, 'data');
    const post = async (p, body) => (await fetch(`http://127.0.0.1:${port}/api/${p}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })).json();
    const { token } = await post('login', { account: 'moinguoi' });
    const make = name => post('role/create', { token, name, party: 1, head: 10, sex: 0 });
    assert.equal((await make('haihai')).ok, false, 'a taken name');
    for (let i = 0; i < 4; i++) assert.notEqual((await make('TanThu' + i)).ok, false, 'character ' + i);
    assert.match((await make('TanThu9')).error, /tối đa 4/);

    async function login(account, id) {
      const { token } = await post('login', { account }), ws = new WebSocket(`ws://127.0.0.1:${port}/ws`); socks.push(ws); await once(ws, 'open'); const msgs = [];
      ws.on('message', d => { for (let o = 0; o + 6 <= d.length;) { const l = d.readUInt16BE(o); msgs.push([d.readInt32BE(o + 2), d.subarray(o + 6, o + l)]); o += l; } });
      const t = Buffer.from(token), h = Buffer.alloc(8 + t.length); h.writeUInt16BE(3); h.writeUInt16BE(t.length, 2); t.copy(h, 4); h.writeInt32BE(id, 4 + t.length); ws.send(frame(1, h));
      await until(() => msgs.some(m => m[0] === 102), 'S102'); ws.send(frame(2, i32(20212))); await delay(300); return { ws, msgs };
    }
    const a = await login('motmot', 100001), b = await login('haihai', 100002);
    a.ws.send(frame(200, i32(50000, 100002)));
    await until(() => b.msgs.some(m => m[0] === 813), 'the death notice');
    b.msgs.length = 0;
    b.ws.send(frame(301, i32(1775, 20002)));
    await delay(300);
    assert.equal(b.msgs.some(m => m[0] === 102), false, 'no scene change while dead');
    const health = await (await fetch(`http://127.0.0.1:${port}/healthz`)).json();
    assert.ok(health, 'server is up'); assert.equal(child.exitCode, null);
  } finally { for (const s of socks) s.close(); if (child) { child.kill('SIGTERM'); await once(child, 'exit').catch(() => {}); } await fs.rm(dir, { recursive: true, force: true }); }
});
