# Hints with an event behind them

Module `server/src/gameplay/hints.cjs`. Both client builds.

| Packet | Body | Sent |
| --- | --- | --- |
| S593 | `i16 bag slot` | a piece of gear (positions 1-12) came into the bag that the character can wear and that is worth more combat power than the worn one, stars, lines and gems counted; the button wears it |
| S594 | empty | a new character's first ground drop |
| S601 | empty | at login, while arena rewards or arena items wait |
| S815 | `u32 character id` | a character stands up again; to all who see it (effect eid2475) |
| S972 | `u8 kind, str name` | kind 4 when Hoa Sơn Luận Kiếm opens (its own schedule, level 60 and up), also at a login during it |

LOCAL: the pick-up tip stops at level 20; the worth of a piece uses the weights of `combat-power.cjs`.

Not sent, because nothing here causes them: S599 (the client keeps its own guide), S899 (which effect belongs to which flower is
unknown), S973 (the daily, dungeon and PK lists are empty and the bosses always stand), S974 (no double EXP hours), S2381 / S2382
(mutated monsters do not exist here).

State: `role.pickTip`. Tests: `server/tests/hints.test.cjs`.
