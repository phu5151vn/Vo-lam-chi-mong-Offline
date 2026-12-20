'use strict';
// Wire client for one bot: the same HTTP login and binary WebSocket a browser uses (docs/ARCHITECTURE.md).
// Frame: u16 total length, i32 packet id, body. Strings: u16 byte length + UTF-8.
const { WebSocket } = require('ws');
const { EventEmitter } = require('node:events');

function frame(id, body = Buffer.alloc(0)) {
  const b = Buffer.alloc(6 + body.length);
  b.writeUInt16BE(b.length); b.writeInt32BE(id, 2); body.copy(b, 6);
  return b;
}
function str(s) {
  const t = Buffer.from(String(s), 'utf8'), b = Buffer.alloc(2 + t.length);
  b.writeUInt16BE(t.length); t.copy(b, 2);
  return b;
}
const i32 = n => { const b = Buffer.alloc(4); b.writeInt32BE(n); return b; };
const u8 = n => Buffer.from([n]);
// Host header for the requests: the portal builds absolute URLs from it (app.cjs publicOrigin).
const HOST = process.env.BOTS_HOST || 'localhost';

class HttpApi {
  constructor(base, ip) { this.base = base; this.ip = ip; }
  async call(path, body, { method = 'POST', bearer, headers = {} } = {}) {
    const res = await fetch(this.base + path, {
      method,
      headers: {
        'content-type': 'application/json', host: HOST,
        // The game server trusts X-Real-IP from loopback only (app.cjs clientIp). Each bot gets its own
        // value so the per-IP limits (5 registrations/hour) count each bot like one player.
        ...(this.ip ? { 'x-real-ip': this.ip } : {}),
        ...(bearer ? { authorization: 'Bearer ' + bearer } : {}), ...headers,
      },
      body: method === 'GET' ? undefined : JSON.stringify(body || {}),
      signal: AbortSignal.timeout(15000),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || json.ok === false) { const e = new Error(`${path}: ${json.error || res.status}`); e.status = res.status; throw e; }
    return json;
  }
}

// Portal flow: /lapi/login -> session, /lapi/ticket -> ticket, /api/login -> game token (+ roles).
async function gameLogin(api, account, password) {
  const { session } = await api.call('/lapi/login', { account, password });
  const { ticket } = await api.call('/lapi/ticket', { server: 1000 }, { bearer: session });
  return api.call('/api/login', { ticket });
}

class GameSocket extends EventEmitter {
  constructor(url) { super(); this.url = url; this.ws = null; }
  open(token, roleId) {
    return new Promise((resolve, reject) => {
      const ws = this.ws = new WebSocket(this.url, { headers: { host: HOST } });
      ws.binaryType = 'nodebuffer';
      ws.once('open', () => {
        // C1 hello: u16 3, str token, i32 role id (the client's own writer).
        this.send(1, Buffer.concat([Buffer.from([0, 3]), str(token), i32(roleId)]));
        resolve();
      });
      ws.once('error', reject);
      ws.on('error', e => this.emit('error', e));
      ws.on('close', (code, reason) => this.emit('close', code, String(reason)));
      ws.on('message', data => {
        for (let o = 0; o + 6 <= data.length;) {
          const len = data.readUInt16BE(o);
          if (len < 6 || o + len > data.length) break;
          this.emit('packet', data.readInt32BE(o + 2), data.subarray(o + 6, o + len));
          o += len;
        }
      });
    });
  }
  get alive() { return this.ws?.readyState === 1; }
  send(id, body) { if (this.alive) this.ws.send(frame(id, body)); }
  close() { try { this.ws?.close(); } catch {} }
  // Resolves with the first packet `id` whose body passes `test`, or null after `ms`.
  wait(id, test = () => true, ms = 10000) {
    return new Promise(resolve => {
      const on = (pid, b) => { if (pid === id && test(b)) done(b); };
      const done = v => { clearTimeout(timer); this.off('packet', on); this.off('close', gone); resolve(v); };
      const gone = () => done(null);
      const timer = setTimeout(() => done(null), ms);
      this.on('packet', on); this.on('close', gone);
    });
  }
}

module.exports = { HttpApi, GameSocket, gameLogin, frame, str, i32, u8 };
