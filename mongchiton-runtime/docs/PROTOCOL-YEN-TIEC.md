# Yến tiệc protocol (Tiệc cưới / the wedding banquet)

Read out of the original client, builds `7c1bebf98598` and `29ee050459b0`: the `{name:"feast"}` store in `src/main.js`, the panels
(`chunk-HWS5PCAR.js` / `chunk-RAAEFEA7.js`, on phones `m-hong-bao-*.js`, `m-tiec-cuoi-*.js`) and the reply readers
(`chunk-HTKXDDLM.js` / `chunk-MOHWK6DE.js`). All integers big-endian; `str` is `u16 len` + UTF-8.

- `server/src/gameplay/feast.cjs`: every packet, the money, the records.
- `server/src/gameplay/banquet.cjs`: the tables, visitors and animals in Tương Dương, and the clock.
- `resolved-data/client-data/feast.json`: scene 20002, the three types with `minCopper`, `tableIds`, the texts. `server/data/feast-rules.json`: numbers.
- Tests: `server/tests/feast.test.cjs`, `server/tests/banquet.test.cjs`.

## Client → server

| id | hex | body | meaning |
|---|---|---|---|
| **1160** | `0x488` | `u8 type` | "Xin tổ chức": book a banquet of type 1-3 |
| **1161** | `0x489` | `u8 page` | page of the lì xì list |
| **1162** | `0x48a` | `i32 a` · `i32 b` | `(0, entityId)` a click on a table; `(banquetId, -1)` "Tặng tiền" on the list |
| **1163** | `0x48b` | `i32 banquetId` · `i32 copper` | give a lì xì (the client caps it at 900,000,000) |
| **1164** | `0x48c` | `i32 tableId` | eat a serving; the id is the one of S1177 |
| **1165** | `0x48d` | empty | collect the own share of the lì xì |
| **1166** | `0x48e` | `u8 page` | page through the banquet list (`show` sends page 1) |
| **1167** | `0x48f` | `i32 skillId` | cast a couple skill (`game.coupleSkill.ids = [6003, 6004]`) |

## Server → client

| id | hex | reader | body |
|---|---|---|---|
| **1175** | `0x497` | — | `u8 kind` · `i32 day` · `u8 type` · `u8 channel` — kind 0 "you will hold a banquet on day …, 20:00-21:00", kind 1 money is waiting |
| **1176** | `0x498` | `y` | `str name` · `i32 count` · `f64 sum` · `f64 mine` · `u8 page` · `u8 pages` · `u8 n` · n × (`i32 id`, `str name`, `u16 level`, `u8 online`, `f64 copper`) |
| **1177** | `0x499` | `v` | `i32 feastId` · `u8 type` · `i32 tableId` · `str name` · `u8 gave` · `i32 sceneId` · `i16 x` · `i16 y` · `i16 dis` · `i32 left` · `f64 exp` · `i32 zhenqi` · `i32 gifts` · `i32 minCopper` · (`29ee050459b0` only) `u8 held by the system` |
| **1178** | `0x49a` | `N` | `u8 page` · `u8 pages` · `u8 n` · n × (`i32 id`, `u8 type`, `f64 start`, `u8 state`, `str groom`, `str bride`, `u8 channel`) |
| **1179** | `0x49b` | — | `i32 skillId` · `u32 ms` — couple-skill cooldown |

The client's `1177` handler walks to `(x,y)` in `sceneId` and then shows the give panel when `!gave`, or the dine panel when
`gave && tableId > 0`; when `tableId === -1` or `sceneId` differs it shows the panel directly. In the dine panel `left` is the
food left on the table and `exp` / `zhenqi` are the totals eaten today; in the give panel `gifts` is the number given today. Both
panels close themselves when they send 1163 or 1164.

## A banquet

The button "Tổ chức tiệc cưới" of the consort page opens the panel that sends 1160. A married player whose favour allows the type
(250 / 2500 / 25000) pays 2.5, 5 or 10 million and gets the banquet hour that is running or comes next: Thursday and Saturday, 20:00-21:00
Vietnam time, one banquet a couple and hour. Both spouses get S1175 kind 0.

In that hour the tables stand in Tương Dương. A table is an S103 record of kind 3 with cfgId 21001-21003: the client knows these
ids from `tableIds`, takes no aim at them, hides the bar and sends 1162 on a click. A guest gives one lì xì a banquet, not less than the type's
least, and then eats one serving at each table he walks to. A table leaves when it is empty. The couple eats without giving. The second and third type
also bring Chuột Tiền and Sóc Báu, weak monsters that carry copper.

After the hour each spouse collects half of every lì xì with 1165, once; S1175 kind 1 reminds them then and at login. A stand-in
spouse (docs/SOLO-PLAY.md) never logs in, so the other one gets all of it.

## State

`role.feast = { day, dineExp, dineZhenqi, servings, given, gifts, hosting, cooldowns }`. `hosting` holds the banquets this role paid for, with who gave
and who ate where, so a restart in the middle changes nothing; they are dropped a day after the end. `gifts` holds
`{ id, banquet, fromName, level, online, copper, share, claimed }`, at most 200 rows. Admin action `feast` resets the daily counters and clears the lì xì.

## LOCAL rules (`server/data/feast-rules.json`)

The prices, favour levels, hours, people a table (5 / 10 / 100) and the 24 tables of the first type are the panel's own texts. LOCAL are: 60 and 100
tables instead of 120 and 300 for the other types, all food rewards (a share of the EXP the level needs), 50 servings a day, the cooldowns, what the
animals carry and how many come to the third type, and the townsfolk: every three minutes one of them gives a lì xì, together never more than 60 %
of the banquet's price, so that a banquet held with nobody else online is not empty and still costs money.
