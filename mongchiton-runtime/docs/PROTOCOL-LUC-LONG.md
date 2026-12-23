# Lục Long and Kim Phụng Điêu: `gameplay/luc-long.cjs`

Client build `29ee050459b0` only (S1190 ids 2158 and 2156). Panel and readers: `chunk-RNZ24AE2.js`; plugins `luclong`
and `itemused` in `main.js`. Ids: `server/data/luc-long.json`.

| packet | body |
|---|---|
| C3154 Open | empty |
| S3155 State | `u8 long, u8 dieu, i32, i32` (the last two unused); 0 shows "Chức năng chưa mở" |
| S3156 Cfg | `u8 n · n × (i32 position, u8 body slot, i32 0-star piece, i32 10-star piece, i32 skill)`, `u16 n · n × (i32 piece, u8 star, f64 attack, defence, crit, dodge, hp, i32 võ công)`, `i32 võ công max` |
| S3150 ItemUsed | `u16 n · n × (i32 item, i32 count)`: the books read, a green line each |

- The twelve pieces are **ordinary gear** of the item catalog, worn with a double click (C261). Positions 3480-3485 go
  to body slots 26-31, 3534-3539 to 32-37 (`inventory.cjs bodySlot`, newer build only).
- Wearing a 10-star piece teaches its skill (80200280-285, 80200294-299), taking it off removes it (`sync`). The
  definitions come from `resolved-data/captured/skill-defs.json`. A skill is dragged from the panel to the hotbar.
- Long Thần Phổ (730466) is read once for +10,000,000,000 HP and MP (its own text).
- The pieces keep the stats of the original catalog, which are **enormous** next to everything else on this server.
  `capStats` limits the total; the shop prices (LOCAL) are the only brake.

**Not implemented**: the passive Kim Phụng Điêu skills (mode 2) are lit in the panel but have no effect in combat.

Admin action `luc-long` `{ wear: 'long' | 'dieu' | 'none' }`. Tests: `luc-long.test.cjs`, `newer-build.test.cjs`.
