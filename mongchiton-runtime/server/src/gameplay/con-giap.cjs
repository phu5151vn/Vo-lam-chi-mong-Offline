// 12 Con Giáp (the zodiac tab of the character window). Client build 29ee050459b0 only.
// Reader `tY` and plugin `congiap` in main.js; page chunk-RCOOVB6R.js.
//   C 3040 Open: empty            C 3042 Act: u8 id (1-12)
//   S 3041 State: u8 open, u8 hour (1-12, the needle), u8 highest activated, u8 n x (u8 id, str name, str branch,
//                 i32 item, i32 need, i32 have, i32 atk, def, hp, mp, sp, i32 buff, str desc, str time), u8 active
//   S 3043 Result: u8 id, u8 ok (1 plays the activation movie)
// Animals are activated in order, one amber each, always with success. Only the highest one's stats count; in the
// two hours of an activated animal every kill gives 50% more base EXP. docs/PROTOCOL-CON-GIAP.md.
const rules = require('../../data/con-giap.json');
const { count, take } = require('./kungfu-common.cjs');

const C_OPEN = 3040, C_ACT = 3042, S_STATE = 3041, S_RESULT = 3043;
const packets = { C_OPEN, C_ACT, S_STATE, S_RESULT, sizes: { [C_OPEN]: 0, [C_ACT]: 1 } };
const ROWS = rules.rows;

const levelOf = r => Math.max(0, Math.min(ROWS.length, r?.congiap | 0));
// 1 (Tý, from 23:00) to 12, by the Vietnamese clock.
const hourOf = (now = Date.now()) => Math.floor(((new Date(now).getUTCHours() + rules.utcOffsetHours + 1) % 24) / 2) + 1;
const add = r => (levelOf(r) ? ROWS[levelOf(r) - 1].add : Array(7).fill(0));
const expBonus = (r, now) => (hourOf(now) <= levelOf(r) ? rules.expBonus : 0);

module.exports = function createConGiap({ send, save = () => {}, onChange = () => {}, now = Date.now }) {
  const notice = (ws, text) => send(ws, 112, w => w.u8(1).str(text));
  function state(ws) {
    const r = ws.role, hour = hourOf(now()), level = levelOf(r);
    send(ws, S_STATE, w => {
      w.u8(1).u8(hour).u8(level).u8(ROWS.length);
      for (const row of ROWS) {
        const [atk, def, , , hp, mp, pp] = row.add;
        w.u8(row.id).str(row.name).str(row.branch).i32(row.item).i32(row.need).i32(count(r, row.item))
          .i32(atk).i32(def).i32(hp).i32(mp).i32(pp).i32(row.buff).str(row.desc).str(row.time);
      }
      w.u8(hour <= level ? 1 : 0);
    });
  }
  function act(ws, id) {
    const r = ws.role, row = ROWS[id - 1], level = levelOf(r);
    if (!row) return;
    let refused = id <= level ? 'Con giáp này đã được kích hoạt.' : id > level + 1 ? `Cần kích hoạt ${ROWS[level].branch} trước.` : '';
    refused ||= count(r, row.item) < row.need ? `Không đủ Hổ Phách-${row.branch}.` : take(r, [[row.item, row.need]]) || '';
    if (refused) notice(ws, refused);
    else { r.congiap = id; save(); onChange(ws); notice(ws, `Đã kích hoạt ${row.branch}: ${row.name}.`); }
    send(ws, S_RESULT, w => w.u8(id).u8(refused ? 0 : 1));
    state(ws);
  }
  function handle(ws, id, b) {
    const size = packets.sizes[id];
    if (size === undefined) return false;
    if (b.length !== size) throw Error('con giap length');
    if (ws.ready) id === C_OPEN ? state(ws) : act(ws, b[0]);
    return true;
  }
  return { handle, login() {}, packets };
};
Object.assign(module.exports, { packets, rules, add, expBonus, hourOf, levelOf });
