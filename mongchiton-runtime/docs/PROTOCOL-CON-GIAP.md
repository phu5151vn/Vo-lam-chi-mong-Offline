# 12 Con Giáp: `gameplay/con-giap.cjs`

Client build `29ee050459b0` only (S1190 id 2060). Reader `tY` and plugin `congiap` in `main.js`; page
`chunk-RCOOVB6R.js`. Rows: `server/data/con-giap.json`, from the original server's captured S3041.

| packet | body |
|---|---|
| C3040 Open | empty |
| C3042 Act | `u8 id` (1-12) |
| S3041 State | `u8 open, u8 hour` (1-12), `u8 highest activated`, `u8 n · n × (u8 id, str name, str branch, i32 item, i32 need, i32 have, i32 attack, defence, hp, mp, sp, i32 buff, str text, str time)`, `u8 active` |
| S3043 Result | `u8 id, u8 ok` (1 plays the activation movie) |

- The animals are activated in order, one Hổ Phách (9524-9535) each, and it never fails.
- Only the **highest** activated animal's stats count.
- In the two hours of an activated animal, by the Vietnamese clock, a kill gives 50 % more of the base EXP
  (`expBonus`, used in `gameplay.cjs`). Tý starts at 23:00.
- The Hổ Phách are sold in Tương Dương and dropped by bosses (LOCAL prices and chances).

**Not implemented**: the effects of buffs 94012-94023, which are unknown.

State: `role.congiap`, 0-12. Admin action `con-giap` `{ level }`. Tests: `medals.test.cjs`, `tu-hanh.test.cjs` (admin).
