// Khóa rương (bag lock): a second password that guards what can leave the bag. Wire format from the client
// (chunk-XLMYXBDA.js, main.js module "bagpass", m-khoa-ruong); docs/PROTOCOL-KHOA-RUONG.md:
//   C 2240 Set    str password, str again
//   C 2241 Change str old, str new, str again      an empty new password removes the lock
//   C 2242 Open   str password
//   C 2243 Lock   ()
//   C 2244 Forget u8 0 ask, 1 start, 2 cancel
//   S 2260 State  u8 has, u8 unlocked, u8 done     done closes the window: 1 set, 2 changed, 3 removed, 4 opened
//   S 2261 Forget i32 seconds left, -1 = not started
// "Sau 3 ngày sẽ thiết lập lại" (forgotten password) and the 4-10 characters are the client's. LOCAL: which
// actions the lock stops, locked again at every login, five wrong passwords block tries for ten minutes.
// The password is kept only as a scrypt hash (auth/accounts.cjs).
const { reader } = require('./economy-wire.cjs');
const { hashPassword, verifyPassword } = require('../auth/accounts.cjs');

const DONE = { None: 0, Set: 1, Changed: 2, Removed: 3, Opened: 4 };
const FORGET_MS = 3 * 86400000, MAX_FAILS = 5, FAIL_MS = 10 * 60000;
// Discard, sell, release a mount, put into a trade (870 ops 4 item, 6 money, 7 mount), list on the stall,
// give roses, donate to the guild.
const GUARDED = new Set([262, 268, 353, 2120, 399, 467, 1804]);
const TRADE = 870, TRADE_GIVES = new Set([4, 6, 7]);

module.exports = function createBagLock({ send, save, now = Date.now, hash = hashPassword, verify = verifyPassword }) {
  const notice = (ws, text) => send(ws, 112, w => w.u8(1).str(text));
  // The three days of a forgotten password run out while the player is away too.
  function lockOf(r) {
    if (r.bagLock?.forgetAt && r.bagLock.forgetAt <= now()) { delete r.bagLock; save(); }
    return r.bagLock;
  }
  function state(ws, done = DONE.None) {
    const lock = lockOf(ws.role);
    send(ws, 2260, w => w.u8(lock ? 1 : 0).u8(lock && ws.bagOpen ? 1 : 0).u8(done));
  }
  const forget = ws => { const lock = lockOf(ws.role);
    send(ws, 2261, w => w.i32(lock?.forgetAt ? Math.ceil((lock.forgetAt - now()) / 1000) : -1)); };
  const bad = text => ([...text].length < 4 || [...text].length > 10 ? 'Mật mã phải từ 4 đến 10 kí tự.' : null);

  // Hashing is slow on purpose, so it runs off the event loop; one request at a time per socket.
  function run(ws, job) {
    if (ws.bagLockBusy) return;
    ws.bagLockBusy = true;
    const r = ws.role;
    return Promise.resolve().then(() => job(r, () => ws.role === r && ws.readyState === 1))
      .catch(e => console.error('[bag-lock]', e.message)).finally(() => { ws.bagLockBusy = false; });
  }
  async function check(ws, r, text) {
    const lock = lockOf(r);
    if (!lock) return false;
    if ((lock.blockedUntil || 0) > now()) { notice(ws, `Nhập sai quá nhiều lần, thử lại sau ${Math.ceil((lock.blockedUntil - now()) / 60000)} phút.`); return false; }
    if (await verify(text, lock.hash)) { delete lock.fails; delete lock.blockedUntil; return true; }
    lock.fails = (lock.fails || 0) + 1;
    if (lock.fails >= MAX_FAILS) { lock.fails = 0; lock.blockedUntil = now() + FAIL_MS; }
    save();
    notice(ws, 'Mật mã không đúng.');
    return false;
  }
  function handle(ws, id, b) {
    if (id < 2240 || id > 2244) return false;
    const q = reader(b, 0, 'bag lock');
    if (id === 2240) {
      const text = q.str(), again = q.str(); q.end();
      if (!ws.ready) return true;
      const error = lockOf(ws.role) ? 'Rương đã có mật mã.' : bad(text) || (text !== again ? 'Hai lần nhập mật mã không giống nhau.' : null);
      if (error) { notice(ws, error); state(ws); return true; }
      run(ws, async (r, here) => {
        const made = await hash(text);
        if (lockOf(r)) return;
        r.bagLock = { hash: made }; save();
        if (!here()) return;
        ws.bagOpen = false; state(ws, DONE.Set); notice(ws, 'Đã khóa rương.');
      });
    } else if (id === 2241) {
      const old = q.str(), text = q.str(), again = q.str(); q.end();
      if (!ws.ready) return true;
      const error = !lockOf(ws.role) ? 'Rương chưa có mật mã.' : text === '' && again === '' ? null
        : bad(text) || (text !== again ? 'Hai lần nhập mật mã không giống nhau.' : null);
      if (error) { notice(ws, error); state(ws); return true; }
      run(ws, async (r, here) => {
        if (!await check(ws, r, old)) return;
        const lock = r.bagLock, made = text ? await hash(text) : null;
        if (!lock || r.bagLock !== lock) return;
        if (made) r.bagLock = { hash: made }; else delete r.bagLock;
        save();
        if (here()) { state(ws, made ? DONE.Changed : DONE.Removed); notice(ws, made ? 'Đã đổi mật mã rương.' : 'Đã hủy khóa rương.'); }
      });
    } else if (id === 2242) {
      const text = q.str(); q.end();
      if (!ws.ready) return true;
      if (!lockOf(ws.role)) { state(ws); return true; }
      run(ws, async (r, here) => {
        if (!await check(ws, r, text) || !here()) return;
        ws.bagOpen = true; state(ws, DONE.Opened); notice(ws, 'Đã mở khóa rương.');
      });
    } else if (id === 2243) {
      q.end();
      if (!ws.ready || !lockOf(ws.role)) return true;
      ws.bagOpen = false; state(ws); notice(ws, 'Đã khóa rương.');
    } else {
      const op = q.u8(); q.end();
      const lock = ws.ready && lockOf(ws.role);
      if (!lock) return true;
      if (op === 1 && !lock.forgetAt) { lock.forgetAt = now() + FORGET_MS; save(); notice(ws, 'Khóa rương sẽ được hủy sau 3 ngày.'); }
      else if (op === 2 && lock.forgetAt) { delete lock.forgetAt; save(); notice(ws, 'Đã dừng yêu cầu hủy khóa rương.'); }
      else if (op === 0) forget(ws);
    }
    return true;
  }
  // True (and a notice) when a packet would give something away from a locked bag.
  function stops(ws, id, b) {
    if (!GUARDED.has(id) && !(id === TRADE && TRADE_GIVES.has(b[0]))) return false;
    if (!ws.role || !lockOf(ws.role) || ws.bagOpen) return false;
    notice(ws, 'Rương đang khóa, hãy mở khóa rương trước.');
    return true;
  }
  return { handle, stops, login: ws => state(ws) };
};
module.exports.DONE = DONE;
