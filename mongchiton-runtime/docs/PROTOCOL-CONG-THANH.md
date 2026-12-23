# Công Thành Chiến (siege of Tương Dương)

Module `server/src/gameplay/siege.cjs`, numbers `server/data/siege.json`. Both client builds; readers in `chunk-7OQ5SQ62`, plugin
`siege` in `main.js`. The battle is in scene 20037 (Tàng Long Đàm), entered through Ngự Sứ (C1592, `tasks.cjs`).

| Client | Body | Answer |
| --- | --- | --- |
| 1580 Lord | - | 1600 `i32 guild, str leader, str guild name, u8 n x {u8 office 1-5, i32 id, str name}, i32 0` |
| 1581 Gift | - (the client never sends it) | 1601 `u8 1` |
| 1582 List | - | 1602 `u8 n x {f64 start, f64 end, u8 defended [i32 id, str name], u16 m x {i32 id, str name}}` |
| 1583 Date | - | 1603 `f64 start, u8 auto, u8 may change auto` |
| 1584 Register | - | 1604, empty, on success |
| 1585 TaxInfo | - | 1605 `i32 rate / 10000, f64 yesterday, f64 left, u8 take %, u8 min %, u8 max %` |
| 1586 TaxSet | `i32 rate / 10000` | 1606, empty, on success; then 1605 |
| 1587 TaxTake | - | 1607, empty, on success |
| 1588 CannonInfo | `i32 npc, i32 ammo` | 1608 `i32 npc, i32 ammo, i32 % of max HP, i16 miss, i16 scope, i32 count, i32 price` |
| 1589 CannonBuy | `i32 npc, i32 ammo, i32 count` | 1609, empty, on success |
| 1590 CannonFire | `i32 npc, i32 ammo, i16 x, i16 y` | 1610 `u8 seconds`, then 1611 `u8 1, i32 ammo, i16 x, i16 y, i16 scope, names hurt, names dead` or `u8 0, str why` |
| 1591 TakeSword | `u32 entity` | 1612 `u8 seconds`, then 1613 `u8 1` or `u8 0, str why` |
| 1593 Auto | `u8 on` | 1603 |

Refusals without a failure form are S112 notices. Pushed: 1614 state of the battle (held: `u8 1, i16 x, i16 y, str leader, u8
minutes held, str guild, u8 minutes stayed, u8 minutes left`; on the pedestal: `u8 0, i16 x, i16 y, u8 idle minutes, u8 stayed, u8 left`),
1615 `i32 guild, i32 leader, str guild name`, 1616 `i32 rate`, 1617 cannon effect, 1618 invitation window, 1620 end.
S1615 names the owner of the city, but during a battle the guild that holds the sword: the client words S1614 by it.

## Battle

Sunday 20:00-21:00 Vietnam time, if at least one guild is registered (one Bang Chủ Lệnh from the guild fund, or automatic mode).
A registered leader draws Du Long Đao; 20 minutes without losing it, or holding it at the end, wins the city. The sword returns when its
holder dies, leaves the map, logs out or stops being the leader. 20 idle minutes end the battle with no winner, and the defenders lose
the city if an attacking guild came. Nobody registered: the lord keeps it.

LOCAL, for a small server: while no rival guild is in the map, real Mongol soldier records guard the pedestal (they must fall before the
sword can be drawn) and attack its holder every minute. The defending guild may register too, so that a lone guild can fight every week. The
sword's place, the 5 seconds of drawing it, cannon numbers, tax limits and EXP amounts are LOCAL as well; see `siege.json`.

Rewards: danh vọng +10 (+20 for the holding guild) every 10 minutes, and at the end EXP and danh vọng for level 60 and 20 minutes in the map, also
for players who have logged out since. The city's guild has +20 % EXP, +5 % chân khí while sitting, daily Thông Tím for five offices, and its
leader Du Long Đao (item 115101, bound; taken back when the city or the leader changes, and during a battle).

## State and restart

`guildData.siege` = `{reg, auto, done, lord: {at, rate, left, today, yesterday, day, took, gifts}}`, `role.siege` = `{id, stay, ticks, paid,
ammo}`, `role.siegeGift`. The battle is only in memory: after a restart within the hour it starts again with the sword on its
pedestal, minutes stayed are kept, and a paid registration whose battle never ran counts for the next one. `done` keeps a decided battle
from starting again.

For other modules: `extra.siege.running()`, `stay(ws)` (free revive in the map), `taxOf(ws, price)` and `collect(n)` (shop tax),
`open(minutes)` (a battle outside the schedule). Tests: `server/tests/siege.test.cjs`.
