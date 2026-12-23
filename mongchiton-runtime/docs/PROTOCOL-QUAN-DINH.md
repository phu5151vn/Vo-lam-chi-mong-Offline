# Quán đỉnh (Búp Bê Chân Khí)

Stores chân khí in a doll and draws it out again. Server: `server/src/gameplay/zhenqi-doll.cjs`, numbers in
`server/data/zhenqi-doll.json`. Client: `main.js` `dz-doll`, `chunk-7CPKDRQF`. Tests: `server/tests/zhenqi-doll.test.cjs`.

| Packet | Body |
|---|---|
| C 746 | `u8 1` fill; `u8 2, i16 slot` draw with Cổ Thụ Phách 9103; `u8 3, i16 slot` draw with Cổ Thụ Phách (Siêu) 9115 |
| C 1003 | empty, open the window |
| S 1012 | `u8 tab (1 fill, 2 draw, 3 super), u16 soulCount, u16 times left, u16 superSoulCount, i16 slot (-1 none)`; opens the window |
| S 751 | `i32 now, i32 max, u8 dolls left today, u16 soulCount, u8 dolls a day` (`meridian.cjs`) |

- Filling: one 9101 and 10000 chân khí give one 9102. The client reads success from the drop in S 751.
- Drawing with 9103 is allowed once a day (UTC+7); with 9115 there is no limit. Full chân khí is refused; a draw that
  would pass the maximum stops at it.
- Double-clicking a doll or a soul opens the matching tab.
- **LOCAL**: the original refuses the character who filled the doll. Most play here is solo, so it is allowed, and 9102
  stays a plain stack with no owner.
