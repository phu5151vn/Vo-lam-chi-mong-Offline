# Thích Khách and Tiền Trang Ngầm

Client: `chunk-BL6TMPPL.js` (packets), `m-cisha-E56OCK4B.js` and `main.js` (`cisha` module). Server:
`server/src/gameplay/cisha.cjs`, numbers in `server/data/cisha.json`. Both live at Lục Tiểu Phụng (NPC 1681,
scene 20002), menu functions 56 and 57 plus the quest row of task 20001 (type 7).

## Packets

| id | dir | body | meaning |
|---|---|---|---|
| 302 / 304 / 305 | C | as in `tasks.cjs`, task 20001 | accept, claim, give up → S324 |
| 1944 | C | `u8 op` | 0 show the order, 1 new target (5 tpoint) → S1963 |
| 1945 | C | `u8 op` | 0 contract reward, 1 revenge prizes, 2 new prizes (1 tpoint), 3 introduction → S1964 |
| 1946 | C | empty | claim the Bạc lẻ |
| 1947 | C | `i32 row` | take one revenge prize |
| 1948 | C | empty | Tiền Trang Ngầm → S1965 |
| 1949 | C | `i32 row, i16 count` | exchange → S1965 |
| 1950 | C | `i32 npcId, u8 1` | one more clue → S1966 |
| 1962 | S | `u8 status, i32 left, u8 taken, u8 limit, u8 flags, i32 foeLeft, i32 target` | status 0 none, 1 hunting, 2 done, 3 late, 4 failed; flags 1 reward, 2 revenge prize, 4 foe, 128 hidden |
| 1963 | S | `str name, u16 level, str guild, u8 channel, u8 online, str map, i16 x, i16 y, i32 scene` | the target |
| 1964 | S | `u8 kind`, then 0: `i32 amount`; 1, 2: `u8 n × (i32 row, i32 item, i32 count)`; 3: the introduction | reward window |
| 1965 | S | `i32 silver, u8 n × (i32 row, i32 item, i32 price), u8 near` | bank |
| 1966 | S | `i32 npcId, u8 n × (u8 kind, str text), u8 left` | clues: 1 a letter of the name, 2 guild, 3 môn phái, 4 level |
| 1967 | S | `u8 full, u16 n × (u32 id, u8 on)` | assassins in disguise nearby; the client forgets them after 12 s, sent every 5 s |

## Rules

- Sourced from the client's text: three hours, one contract a day (two with VIP, here the Võ Lâm Lệnh buff), three
  clues, the tpoint prices, no PK rules between an assassin and the target.
- LOCAL: level 30 and up; the target is one of the ten nearest in level, online players first, never the same
  account; 10 Bạc lẻ + 1 per ten levels of the target; the exchange rows and revenge prizes; a beaten assassin
  fails the contract.
- Bạc lẻ has no item definition in this build, so it is a number on the character (`role.cisha.silver`).
- The victim has three hours to beat the assassin and then picks one of five prizes.
