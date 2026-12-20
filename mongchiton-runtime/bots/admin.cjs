'use strict';
// The admin API (src/admin/http.cjs) for upkeep between sessions: level, skills, potions, guild.
// It only answers loopback clients, so the runner must share the game server's network namespace.
class Admin {
  constructor(base, token) { this.base = base; this.token = token; }
  async call(path, body, method = body === undefined ? 'GET' : 'POST') {
    const res = await fetch(this.base + '/admin-api/' + path, {
      method,
      headers: { 'content-type': 'application/json', 'x-vlcm-admin': '1', authorization: 'Bearer ' + this.token, host: 'localhost' },
      body: method === 'GET' ? undefined : JSON.stringify(body),
      signal: AbortSignal.timeout(15000),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || json.ok === false) throw new Error(`admin ${path}: ${json.error || res.status}`);
    return json;
  }
  role(id) { return this.call(`roles/${id}`).then(j => j.role); }
  act(id, action, body) { return this.call(`roles/${id}/${action}`, body); }
  // An action that may legitimately have nothing to do ("Không có thay đổi nào.").
  async try(id, action, body) { try { return await this.act(id, action, body); } catch (e) { return { error: e.message }; } }
}
module.exports = { Admin };
