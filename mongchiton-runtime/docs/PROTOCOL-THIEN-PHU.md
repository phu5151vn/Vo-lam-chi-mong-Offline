# Thiên Phú (talents): `gameplay/thien-phu.cjs`

Client build `29ee050459b0` only (S1190 id 2093). Panel and readers: `chunk-ETJ6J24R.js`; sends: plugin `thienphu` in
`main.js`. Numbers: `server/data/thien-phu.json`. The `i64` fields are 64-bit big-endian.

| packet | body |
|---|---|
| C58251 View, C58253 Refresh, C58255 Guess, C58259 Claim, C58301 InlayView | empty |
| C58303 Forget | `u8 cell` |
| C58305 Wake | `u8 cell, u8 pay` (1 Hoán Tinh, 0 đồng + chân khí) |
| C58307 Inlay | `u8 0, i32 item, i16 bag slot, u8 cell` or `u8 1, u8 from, u8 to` |
| C58325 Fuse | `u8 n · n × i32 item` |
| S58252 Info | `u8 flags` (1 open, 4 a talent waits), `i32 free guesses, i32 Nghịch Lân held, i32 free refreshes, i32 refresh price, i32 waiting talent, u8 its wheel cell, u8 n · n × (i32 id, u8 hot)`, `i64` hp, mp, pp, atk, crit, def, dodge, `i32 mp %, i32 pp %, i32 Võ Thần count, i64 võ công tiers` |
| S58256 Guess | `u8 wheel cell, i32 unused` |
| S58302 Inlay | `i32 Hoán Tinh id, i32 held, u8 40 × (u8 hệ, i32 id, u8 state, i64 value, u32 seconds left, i32 wake đồng, i32 wake chân khí, i32 tiers)`; state 0 empty, 1 active, 2 sunk |
| S58328 Fuse | `u8 ok, i32 unused` |

58260 and 58304 are declared by the client without a handler, so they are never sent.

- A talent is a **bag item**: permanent 9811-9880, limited 9881-9950 (7 hệ in the order `1,2,5,3,4,7,6` × 10 loại), and
  the seven Võ Thần ones 41458-41464 of the item catalog. Claim puts it in the bag, Inlay takes it out, Forget destroys it.
- Ngưng Tụ Đơn (900051) opens the system. One free guess and one free refresh a day (UTC+7), then 1 Nghịch Lân
  (900052) a guess and TPoint a refresh. A guessed talent must be claimed before the next guess.
- A limited talent sinks after 7 days and gives nothing until it is woken with Hoán Tinh (900053) or đồng + chân khí.
- Three talents of one hệ and loại fuse into one of the next loại, permanent when all three are.
- The stats and percentages go into `gameplay.stats()`, the Võ Thần tiers into the kungfu bonus (`skill-stats.cjs`).

**LOCAL**: the hệ of the 40 cells, the odds, the values, the prices and the ids 900051-900053 (the client names those
items without an id).

Admin action `thien-phu` `{ grant }` / `{ free }` / `{ clear: true }`. Tests: `thien-phu.test.cjs`, `newer-build.test.cjs`.
