# Tu Hành: `gameplay/tu-hanh.cjs`

Client build `29ee050459b0` only (S1190 id 2063). Readers `lL`, `nY` and plugin `tuhanh` in `main.js`; page
`chunk-AHDH7ZH5.js`. Numbers: `server/data/tu-hanh.json`.

| packet | body |
|---|---|
| C55701 View | `u8 book` (0 the current one) |
| C55703 Learn | `u8 book` |
| S55702 State | `u8 open, u8 learned, u8 book shown, u8 n books`, then if n > 0: `str name, str poem, str item text`, `i32` attack, defence, hp, mp, sp, `i32 item, i32 need, i32 have, i32 bar, i32 max, u8 pill, u8 top, u8 hidden` |
| S55704 Result | `u8 result, i32 bar, i32 max, i32 have, u8 kind, i32 gain`; result 0 go on, 1 book learned, other stop; kind 0, 1 Đại Ngộ, 2 Đốn Ngộ |

- **Books**: ten, in order. A try costs one Vé Thái Hư Cổ and fills the bar of the next book. A full bar ends the
  book; what is left over is lost.
- **Every try is answered**: "Tự động" sends the next one 100 ms after a result 0 and stops itself after 4 s without
  one. A refused try gets result 2, a notice and the state. The bag is redrawn at most twice a second meanwhile.
- **Stats add up** over the learned books: the page says "thuộc tính thêm" and the client's guide "thuộc tính cộng vào
  nhân vật", and Độc Cô Cửu Kiếm uses the same sentence for forms that add up.
- **Ticket**: the guide gives the price (55 TPoint), "khoá" and 100 a day. It is a row of the first mall tab, on this
  build only (`inventory.cjs`), under the mall's own daily limit; "Mua" asks C842 for it. A bought ticket is bound.

**Final bonuses** (stats from the client's texts): Tu Hành-Đỉnh 28888 / 18888 / 88888, crit and dodge 888; Tu Thành
Chánh Quả 128888 / 88888 / 888888, crit and dodge 888, every kungfu +6 levels. The client does not say what lights
them (`top`, `hidden`), so both come with the tenth book (`books` in the JSON, LOCAL).

**LOCAL**: the ticket's id 900080 and icon, book names and poems, stats per book, bars (500 to 5000), gains 10 / 50 /
200 and the chances 10 % and 2 %. That is about 1,550 tickets for all ten.

**Not implemented**: the pill behind "Tỷ lệ giác ngộ + 5%" (`pill`, always 0), and the two daily gifts of Tu Thành
Chánh Quả. The book movies `res/data/mc/xiuwei/*.swf` are not mirrored; the page hides them.

State: `role.tuhanh = { learned, bar }`. Admin action `tu-hanh` `{ learned, bar? }`. Tests: `tu-hanh.test.cjs`.
