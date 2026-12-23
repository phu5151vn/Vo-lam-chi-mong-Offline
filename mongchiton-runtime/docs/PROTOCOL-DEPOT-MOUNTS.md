# Mount depot (Thủ Khố, "Kho thú cưỡi")

Part of `server/src/gameplay/depot.cjs`; the item depot is in `NPC-FUNCTIONS.md`. Both client builds.

| Packet | Body |
| --- | --- |
| C1485 | `i32 mount id, u8 mode`: 3 stores, 2 takes back |
| C1486 | empty: one more place |
| C1487 | empty: answered with S1474 |
| S1470 | its tail `u8 places, u8 most places, i32 cost item, i32 cost count` belongs to the mount depot |
| S1474 | `u8 n x mount` in the depot, then `u8 n x {mount, u8 state}` in the stable (1 ridden, 2 fighting) |

A mount is `i32 id, i32 horseId, str name, i32 avatar, i32 icon, u8 quality, u16 grade, u16 useLevel, i16 speed, i32 attack, i32 defence,
i32 crit, i32 dodge, i32 hp`.

A stored mount keeps its growth, skills and gear. A ridden or fighting mount cannot be stored, and one is taken back only while the
stable has room. One place at first, ten at most: the client's own defaults. LOCAL: more places are free, like the pages of the item depot.

State: `role.depot.mounts`, `role.depot.mountSlots`. Tests: `server/tests/depot-mounts.test.cjs`.

## Looking at one mount

C2500 / S2511 (`gameplay/mount-view.cjs`) answer the "Xem tin" of a stored mount, and of a mount in the ranking. The
layout is in the module's head comment.
