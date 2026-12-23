# Túi Như Ý (card flip)

Code: `server/src/gameplay/tui-nhu-y.cjs`, numbers in `server/data/tui-nhu-y.json`.
Client: plugin `tuinhuy` in `main.js`, readers in `chunk-4T5OECR2.js` (29ee050459b0) and `chunk-J6NVVHPN.js` (7c1bebf98598). The packets are the same.

| Packet | Body |
| --- | --- |
| C1143 Start | i32 bag, u8 mode, u8 op (0 new game, 1 free refresh) |
| C1144 Flip | i32 bag, u8 mode, u8 card |
| C1145 Rest | i32 bag, u8 mode; sent after the fourth flip |
| C1146 Draw | i32 bag, u8 kind (1, 2 free draw, 3 super draw) |
| C1147 Claim | i32 bag, u8 mode, u8 give up |
| S1314 Select | i32 bag; the client asks for the mode |
| S1315 Board | i32 bag, u8 mode, items, u8 Hỗn Độn Khí, str best prizes (`;`), u8 refreshes, u8 resumed |
| S1316 Flip | i32 bag, u8 mode, u8 card, item, u8 Khí, u8 flips, i16 next, u8 super |
| S1317 Rest | i32 bag, u8 mode, items, u8 Khí |
| S1318 Draw | i32 bag, u8 kind, items (23), item won |
| S1319 Claimed | i32 bag, u8 mode (0 closes the window), u8 0, i8 draw |
| S1320 Unclaimed | i32 bag, u8 mode, items |

Item: i32 id, i16 count, u8 quality, u8 best, i32 0, u8 0, u8 stars, u8 n {u8 type, i32 value}. Items: u8 n, then the items.

- Mode 3 is Thường, mode 4 Càn Khôn Nhất Trịch.
- `next` in S1316 is the stone cost of the next card; -kind opens the free draw. `draw` in S1319 is -kind as well.
- S1320 with mode 0 makes the client claim with C1147 mode 0.

## Rules

- Thường: 1 stone (9150), cards 2, 3 and 4 cost 2, 3 and 4. Each card is paid at once.
- Càn Khôn: 15 stones for the game. The four prizes are paid by C1147, or given up for 5 stones.
- Every finished game gives one free draw. At 100 Hỗn Độn Khí a finished game may also give the super draw.
- State: `role.tuinhuy = { chaos, game, draws, rest }`. An open game, unclaimed prizes or an open draw come back after a login.
- Original: prizes, counts and costs (item texts). LOCAL: weights, three refreshes, 3 Khí a card, the 20% chance, the doubled super prizes.
