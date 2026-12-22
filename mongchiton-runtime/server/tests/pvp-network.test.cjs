const { test } = require("node:test"); const assert = require("node:assert/strict");
const { spawn } = require("node:child_process"); const { once } = require("node:events");
const fs = require("node:fs/promises"), os = require("node:os"), path = require("node:path"); const { WebSocket } = require("ws");
const delay = ms => new Promise(r => setTimeout(r, ms));
function frame(id, body) { const b = Buffer.alloc(6 + body.length); b.writeUInt16BE(b.length); b.writeInt32BE(id, 2); body.copy(b, 6); return b; }
async function until(fn) { for (let i = 0; i < 200; i++) { if (fn()) return; await delay(10); } throw Error("Timed out waiting for packet"); }
const role = (id, account, scene, x, y) => ({ id, account, name: account.toUpperCase(), party: 1, head: 10, sex: 0, body: 158, level: 40, scene, x, y });
const of = (list, id) => list.filter(p => p.readInt32BE(2) === id);

// Scene 20003 (Đại Thắng Quan) has permitPvp true; 20001 (Chung Nam Sơn 2) has permitPvp false.
// In 20003 the tile north of (122,11) is solid and (122..126, 11) is open.
test("PvP over the wire: mode packet, hits in a PvP scene, refusal in a safe scene, walking never repositioned", { timeout: 20000 }, async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), "mct-pvp-")), port = 41100, state = path.join(dir, "state.json");
  await fs.writeFile(state, JSON.stringify({ next: 5, roles: [
    role(1, "a", 20003, 122, 11), role(2, "b", 20003, 124, 11), role(3, "c", 20001, 85, 92), role(4, "d", 20001, 86, 92)] }));
  const child = spawn(process.execPath, ["server/index.cjs"], { env: { ...process.env, OPEN_LOGIN: "1", HIT_LANDING: "0", MYSQL_URL: "", REDIS_URL: "",
    PORT: String(port), STATE_FILE: state, SAVE_INTERVAL_MS: "60000" }, stdio: ["ignore", "pipe", "pipe"] });
  const sockets = [];
  try {
    await once(child.stdout, "data");
    const api = async (route, body) => (await fetch(`http://127.0.0.1:${port}/api/${route}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) })).json();
    const peers = {};
    for (const [account, id, scene] of [["a", 1, 20003], ["b", 2, 20003], ["c", 3, 20001], ["d", 4, 20001]]) {
      const { token } = await api("login", { account });
      const ws = new WebSocket(`ws://127.0.0.1:${port}/ws`); sockets.push(ws); await once(ws, "open");
      const messages = []; ws.on("message", b => messages.push(b));
      const hello = Buffer.alloc(8 + Buffer.byteLength(token)); hello.writeUInt16BE(3); hello.writeUInt16BE(Buffer.byteLength(token), 2); hello.write(token, 4); hello.writeInt32BE(id, 4 + Buffer.byteLength(token));
      ws.send(frame(1, hello));
      await until(() => of(messages, 102).length);
      const ready = Buffer.alloc(4); ready.writeInt32BE(scene); ws.send(frame(2, ready));
      await until(() => of(messages, 0x32a).length);
      peers[account] = { ws, messages };
    }
    const { a, b, c, d } = peers;
    await until(() => of(a.messages, 103).some(p => p.readUInt32BE(8) === 2));
    await until(() => of(c.messages, 103).some(p => p.readUInt32BE(8) === 4));
    // Players enter AOI with their real HP (level 40: 1000 + 39 × 40).
    const enter = of(a.messages, 103).find(p => p.readUInt32BE(8) === 2);
    assert.ok(enter.includes(Buffer.from([0, 0, 0x0a, 0x00, 0, 0, 0x0a, 0x00, 0])), "hp/maxHp 2560 and alive");
    assert.deepEqual([...of(a.messages, 0x32a)[0].subarray(6)], [0, 0], "S810 peace, unlocked at login");

    // Peace mode cannot hit anyone.
    const cast = target => { const x = Buffer.alloc(8); x.writeInt32BE(50000); x.writeUInt32BE(target, 4); return x; };
    a.ws.send(frame(200, cast(2)));
    await until(() => of(a.messages, 0x32c).length);
    assert.equal(of(b.messages, 109).length, 0);

    // Toàn thể in a permitPvp scene: the hit lands, both sides get the fight notice.
    a.ws.send(frame(0x320, Buffer.from([3])));
    await until(() => of(a.messages, 0x32a).some(p => p[6] === 3));
    // The refused try above started no cooldown, so this one goes straight through.
    a.ws.send(frame(200, cast(2)));
    await until(() => of(b.messages, 109).length && of(b.messages, 0x32b).length);
    const hit = of(b.messages, 109)[0];
    assert.equal(hit.readUInt32BE(6), 1); assert.equal(hit.readUInt32BE(10), 2);
    // S109 body (after the 6-byte header): skill at 8, dmg at 12, flags at 16, hp at 17.
    assert.ok(hit.readInt32BE(23) < 2560 && hit.readInt32BE(18) > 0);
    assert.equal(of(b.messages, 0x32b)[0][6], 2, "B: Bạn bị [A] tấn công");
    assert.equal(of(a.messages, 0x32b)[0][6], 1, "A: Bạn tấn công [B]");

    // Same mode in a safe scene: refused with S812 and the client's own reason, no damage.
    c.ws.send(frame(0x320, Buffer.from([3])));
    await until(() => of(c.messages, 0x32a).some(p => p[6] === 3));
    c.ws.send(frame(200, cast(4)));
    await until(() => of(c.messages, 0x32c).length);
    assert.equal(of(c.messages, 0x32c)[0].readUInt32BE(6), 4);
    assert.ok(of(c.messages, 112).some(p => p.subarray(6).toString().includes("Bản đồ này cấm PK")));
    assert.equal(of(d.messages, 109).length, 0);

    // Walls are checked (terrain guard, on by default): a route the client's own pathing would not make
    // (north into the wall) is cut to nothing: one S107 to the walker, the observer sees it stand there.
    b.messages.length = 0;
    a.ws.send(frame(10061, Buffer.from([0, 122, 0, 11, 1, 0x10, 0])));
    await until(() => of(b.messages, 106).length === 1 && of(a.messages, 107).length === 1);
    assert.deepEqual([of(a.messages, 107)[0].readInt16BE(10), of(a.messages, 107)[0].readInt16BE(12)], [122, 11]);
    a.messages.length = 0;
    // Rapid re-clicks along open tiles, each from a tile of the previous route (the client's pattern):
    // every one reaches the observer and none is repositioned.
    for (let i = 0; i < 8; i++) {
      a.ws.send(frame(10061, Buffer.from([0, 122 + (i % 2), 0, 11, 2, 0x33, 0])));
      await delay(20);
    }
    // S105 also carries monsters on the move, so only the walker's own count.
    const walked = () => of(b.messages, 105).filter(p => p.readUInt32BE(6) === 1);
    await until(() => walked().length === 8);
    // A route starting outside the scene is dropped silently.
    a.ws.send(frame(10061, Buffer.from([0x7f, 0, 0, 11, 1, 0x30, 0])));
    await delay(80);
    assert.equal(walked().length, 8);
    assert.equal(of(a.messages, 107).length, 0, "no S107 for walking");
    assert.equal(a.ws.readyState, WebSocket.OPEN);
  } finally {
    for (const ws of sockets) ws.terminate();
    if (child.exitCode === null) { const exit = once(child, "exit"); child.kill("SIGKILL"); await exit; }
    await fs.rm(dir, { recursive: true, force: true });
  }
});
