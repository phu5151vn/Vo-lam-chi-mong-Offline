# Đua top (Bảng Xếp Hạng)

Module `server/src/gameplay/rank-race.cjs`, rules `server/data/rank-race.json`. Both client builds; feature 2099 shows the icon.

| Packet | Body |
| --- | --- |
| C2700 | `u8 board, u16 page` |
| S2705 | `u8 board, u8 state, u16 days, u32 start, u32 end, u16 page, u16 pages, u8 n x {u16 rank, u32 id, str name, f64 value}, u16 own rank` |

Boards (fixed by the client): 1 Lực chiến, 2 Cấp, 3 Thành Tựu, 4 Cảnh Giới. Ten rows a page. The client shows neither `state`,
`start` nor `end`. An unknown board is answered with board 1, a page out of range with the nearest one.

LOCAL: the season is a week from Monday 00:00 Vietnam time. Only characters of level 30 and up that were in the game that week
are listed; stand-in characters never are. The first player seen after the week ended triggers the prizes, which go by mail to
the first ten of every board. "Ngày mở Máy Chủ" counts from `opened`. Rankings are cached for 30 seconds.

State: `role.rankRace`, the season last played (a day number). Tests: `server/tests/rank-race.test.cjs`.
