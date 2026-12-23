# Song tu and trị thương (two players sitting together)

Modules `server/src/gameplay/pair-meditation.cjs` and `meditation.cjs`, numbers `server/data/pair-meditation.json`. Both client
builds; readers in `chunk-7CPKDRQF`, texts in `client-data/dazuo.json`. `kind` is 1 (song tu) or 2 (trị thương).

| Packet | Body |
| --- | --- |
| C1000 Search | `u8 kind, i16 page, str name` |
| S1010 | `u8 kind, i16 page, u8 n x {u32 id, str name, u16 level, u8 party}`; the client ignores an empty first page |
| C1001 Ask | `u8 kind, u32 id` |
| S1011 Asked | `u8 kind, u32 id, str name, u16 level, str guild, u8 party, u8 head` |
| C1002 Answer | `u8 kind, u32 id, u8 yes`, and one more `u8 1` when the client's own filter refused |
| S1013 Treated | `u32 patient, i32 branch, i32 exp` |

The pair is drawn from S116: next to look 7 (sitting), look 20 (song tu), 21 (healer) or 22 (patient) with the partner's role id.

Original rules (the client's texts): both within 5 tiles; a player who already sits is not asked; song tu gives 20 % more;
only the wounded are treated; the healer earns EXP.

LOCAL: "wounded" is meridian damage (effect 58004) or HP at or below 60 %, since 58004 lasts only seconds here; treatment takes
10 seconds, restores HP in full and pays level x 100 EXP, ten times a day; an invitation lasts 30 seconds. The 20 % also speeds up the
HP and MP that sitting restores.

Whatever ends a sitting (moving, acting, a blow, a scene change, logout, distance) ends the pair; the partner stays seated alone.
State: `role.healed {day, n}`. The pair looks stand in `role.look` only while the pair sits, and login removes stale ones.
Tests: `server/tests/pair-meditation.test.cjs`.
