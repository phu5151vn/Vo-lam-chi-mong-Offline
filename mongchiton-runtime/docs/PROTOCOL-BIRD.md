# Thần Điêu flight

Module `server/src/gameplay/bird-flight.cjs`. Both client builds (plugin `bird`); the model mid777833 is in the mirror.

S2460 `u8 kind, i32 from, i32 to`, sent before the S102 of the scene change it belongs to.

| Kind | Scenes | Shown |
| --- | --- | --- |
| 1 | 20002 Tương Dương and 20212 Viên Nguyệt, either way | the bird carries the player off, then in |
| 2 | to 20001 | "Đang chuẩn bị Thần Điêu cho bạn chơi lần đầu", then the flight into the village |

`transfer(ws, scene)` replaces the plain transfer of NPC trips (C301 of Truyền Tống 1656 and Truyền Tống TD 1775). `first(ws)` runs once
per new character (level 1, no EXP, in 20001), before the first S102.

LOCAL: when kind 2 is shown. The client only knows the text and the path.

State: `role.birdSeen`. Tests: `server/tests/bird-flight.test.cjs`.
