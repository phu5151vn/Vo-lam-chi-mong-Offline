# Cờ Bang and guild level

Module: `server/src/gameplay/guild-flags.cjs`, numbers: `server/data/guild-flags.json`, guild state: `server/src/gameplay/guild.cjs`,
tests: `server/tests/guild-flags.test.cjs`. Client: plugin `partytask` in `main.js`, readers in `chunk-XNBLGO5T.js`, panel
`m-co-bang-*.js` / `chunk-4XE4HJJM.js`, guild panel `chunk-W452CKSA.js`. Both client builds use the same packets.

## Packets

| Id | Direction | Body |
| --- | --- | --- |
| 1050 FlagList | C | empty; answered with 1070 and 1071 (the panel never asks for 1071 itself) |
| 1051 FlagPut | C | i32 point id |
| 1052 FlagRename | C | str name |
| 1053 FlagImage | C | u8 image = level * 10 + 1..4 |
| 1069 Result | S | u8 op (6 put, 7 rename, 8 image), u8 ok |
| 1070 FlagList | S | u8 open, i32 seconds left of the hour, u16 n x {i32 id, i32 scene, str scene name, i16 x, i16 y, u8 taken, if taken: u8 level, str flag name, u8 image, str guild, i32 hp, i32 max hp, u8 own}, i32 flags of the own guild, 2 x {str guild, i32 count} |
| 1071 FlagInfo | S | u8 level, str name, u8 image, f64 put cost, f64 rename cost, f64 image cost, u8 leader |
| 1072 FlagTags | S | u16 n x {u32 entity, str guild ('' takes the tag away), u8 level} |
| 1073 FlagFight | S | i32 seconds |
| 1074 FlagHour | S | u8 open |
| 1802 FlagUp | C | u8 image: one of the next level, or the one in use to keep it; S481 op 18 |
| 1807 Charm | C | empty; S481 op 20 |
| 1808 Rename | C | str name; S481 op 22. The dialog opens on S481 op 23 |

S478 (guild info) carries the cost lists of 1802 (`upgrade`) and 1807 (`expand`) as u8 n x {i32 item, f64 count}. Copper is item -1,
there and in the stock list. Guild level (S475, S477, S478) is the flag level.

## In the world

A flag is an S103 record of kind 3 with cfgId 20000 + image. S1072 follows it to each viewer: the client writes the guild over it, marks it on
the minimap and leaves it out of automatic targeting. It leaves with S104 and an empty tag. A blow is an ordinary C200 or C6 aimed at
the entity; the module answers with S214, S109, S110 and, at zero, S111, then S104 after three seconds.

State is `flags: [{ point, hp, at }]`, `flagLevel`, `flagImg`, `extraMembers` on the guild. The entities are rebuilt from it once a second,
so flags return after a restart and go when the guild is dissolved.

## Rules

From the client's texts: +2/4/6 % attack, +2/4/6 % defence and +5/7/8 % maximum HP for every member on every map; on the map of an own flag
+60/90/120 % monster EXP, +5/10/15 % meditation gain and 50/100/150 HP a second. Planting and attacking only Monday, Wednesday, Friday and
Saturday from 19h to 21h (Vietnam). Planting 10,000,000 and renaming 10,000,000, a new picture 20,000,000 from the treasury. The charm costs 18
Bang Chủ Lệnh, 268 of each of the four tokens and 8,888,888; each adds one seat to the first 100, 500 at most.

LOCAL: the sixteen maps and tiles, the cost of levels 2 and 3, one hit point per blow (100 per level) at one blow a second, mending after the
hour, seven days of standing, five tokens for the breaker, and the rename card's item id.
