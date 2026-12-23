# Tết: Nồi Bánh Chưng and Chúc Phúc Năm Mới

Module `server/src/gameplay/festival.cjs`, rules `server/data/festival.json`. Both client builds (plugins `tet`, `tetdinhmui`).

| Packet | Body |
| --- | --- |
| C2880 | `u8 1, i32 2014` window opened; `u8 2, i32 2014, u8 recipe, i16 count` cook; `u8 3, i32 2014` the bar is full |
| S2890 | `u8 on, u16 seconds, u8 n x i16 counts, u8 m x {i32 item, u8 k x {i32 item, i16 count}}` (3 counts and 5 ingredients fit) |
| S2891 | `u8 state, u16 seconds, i32 item, i16 count`; state 1 starts the bar, 2 done, anything else resets it |
| C2920 | `u8 act, i32 npcId`; act 1 = NPC function 1174, 2 = function 1175; `u8 3, i32 npcId, str` sends the wish |
| S2925 | `u16 longest wish`, opens the input "Chúc Phúc Năm Mới" |

NPC function 1042 opens the pot. The client always writes npc id 2014 in C2880; the server checks that the player stands near its own NPC.

LOCAL (no capture or client data exists): Lưu Đại 1652 keeps the pot, Sứ Giả Hoạt Động 1727 takes wishes (1174, once a day, gives one
Bánh Chưng, read out to everyone) and gives lucky money (1175, once a day, the copper of ten monsters of the player's level and a wish of
another player). Ingredients 900150-900153 drop from monsters within 20 levels while the event runs. Bánh Chưng 900154 pays the EXP
and Bánh Tét 900155 the copper of eight monsters of the player's level, 20 cakes a day, all year round.

The event runs from 7 days before Tết to the 7th day of the new year (Vietnam time, dates in the JSON); `mode` `on` / `off` forces it.
Ingredients are spent when the pot is done, so closing the window or leaving costs nothing.

`liveRows(npc)` gives the NPC function rows while the event runs.

Not used: the gift boxes S1307 / S1313 (plugin `twitchgift`) belong to box items, not to this event.

State: `role.tet`. Tests: `server/tests/festival.test.cjs`.
