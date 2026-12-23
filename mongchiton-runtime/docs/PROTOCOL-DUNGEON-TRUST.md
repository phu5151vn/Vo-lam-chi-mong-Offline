# Ủy thác phó bản and best times

Source: `main.js` of build `29ee050459b0`: window `_y`, readers `wV` (S688) and `kV` (S695). `C664` exists only in
that build; `S695` is read by both. Server: `server/src/gameplay/dungeon-trust.cjs`, `server/data/dungeon-trust.json`,
tests `server/tests/dungeon-trust.test.cjs`. Big-endian, `str` is `u16 length` + UTF-8.

| id | body |
|---|---|
| C 664 | `u8 op`: 0 ask, 2 cancel, 3 claim (1 byte). Op 1 order, 12 bytes: `i32 npcId, i32 dungeonId, u8 runs, u8 lenh, u8 level` |
| S 688 | `u8 ok, str note, u16 minutes per run, u16 % of the clear reward, u8 max runs per order, u8 must have cleared, u8 n × {i32 dungeonId, u8 best level cleared + 1}, i32 dungeonId of the order` (0: none, body ends) `, str name, u8 level, u8 runs, u8 lenh, i32 seconds left, i32 seconds in all, u8 m × {i32 itemId, i32 lo, i32 hi, str name}` |
| S 695 | `i32 dungeonId, i32 own best seconds, u16 own rank, str holder, i32 record seconds`; the client shows it while the id is that of the current `S675` |

A non-empty `note` disables the order button, so it stays empty and a refusal is a notice (`S112`) with `ok` 0.
After an order, cancel or claim the client asks `C650` again by itself.

## Rules

- Only a dungeon and level the character has beaten itself (`role.dungeonBest`, written on every clear) can be sent off.
- An order spends the day's entries at once, so played and trusted runs share one limit. One order at a time.
- The timer is wall-clock (`role.dungeonTrust.at`), so it goes on after a logout or a restart.
- Claiming deletes the order and sends one mail with items and copper: no EXP and no monster drops, as the client's
  text says. A fraction (0~1) is drawn at the claim.
- Cancelling pays nothing. On the day of the order (Vietnam time) the entries come back. A finished order can only be claimed.
- Phó Bản Lệnh is refused: no dungeon here takes one.

LOCAL: 30 minutes per run, 50 % of the clear reward, at most 5 runs per order, and the item rewards themselves
(`reward.items` in `instances.json`). A clear made before this feature existed was not recorded and does not count.
