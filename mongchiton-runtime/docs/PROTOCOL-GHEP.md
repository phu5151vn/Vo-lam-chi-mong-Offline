# Ghép (item synthesis) — `gameplay/synthesis.cjs`

The "Ghép" panel of Lôi Đại Thiết (NPC function 5), the merging tab of the gem panel (function 19) and the
Ngọc Tỉ Thuần panel. Layouts read from build `7c1bebf98598` (main.js, chunk-XO7GRDPU, chunk-72SAHSJT).

| C | body | answer |
|---|---|---|
| 700 Info | `u8 op · i16 slot · i32 itemId`, ops 5 / 8 / 16 / 18 (the other ops belong to Đồ Đằng and Rèn trang bị) | S720 `u8 op · i16 slot · i32 itemId · i32 rate% · i32 cost · i32 material · i32 count · i32 reward · i32 extra` |
| 709 GemMerge | `i16 slot · i32 itemId · u8 all` | S724 `u8 ok · i32 reward · i16 made · i32 itemId · i16 back · i16 remain · i16 slot` |
| 712 GemAdvance | `i16 slot` | S722 `u8 op · u8 ok · i16 slot` |
| 713 Synth | `i16 slot · i32 itemId · u8 starCharm · u8 soulCharm` | S722 |
| 2202 MergeInfo | `u8 op · i16 slot · i32 itemId` (6 books, 17 arrows) | S2213 `u8 op · i16 slot · i32 itemId · i32 qi · i32 rate% · u8 merge · u8 failed · i32 reward` (needs `failed + 1` pieces) |
| 2203 Merge | `i16 slot · i32 itemId · u8 lucky` | S722 |
| 2204 ExpBox | `i16 slot` | S2214 `u8 ok [· 3 × (i32 id, i16 count) · i16 slot]` |

S1370 `i32 itemId` opens the panel of a double-clicked Ngọc Tỉ Thuần (9119). S720 for a whole-bag gem merge
(op 16) goes out as op 8, which is what the panel compares it with.

**Sourced** (item texts): "Thu thập đủ N mảnh" for books and formations (result = fragment id − 100), three
arrows of one metal make one of the next, three EXP boxes make the next box, Tinh Phù (1005) keeps the stars,
Hồn Phù (1006) keeps the additional attributes, loại 6 gem + Ngọc Tỉ Thuần = loại 7.

**LOCAL**: every rate is 100 % (lucky stones are never spent), the chân khí and đồng costs, the number of Đá
Thăng Cấp (1004) per tier. Equipment goes 1 → 20 → 40 → 60 → 80 → 100 (item id + 100); 100 → 120 is Tiến giới.

`role.synthesis` = `{ weapon, armor, gem }`, the best result so far (achievements childKind 39, 40, 42).
