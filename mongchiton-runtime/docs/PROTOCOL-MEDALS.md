# Hoàng Đạo, Bàn Quay and Vương Giả: `gameplay/medals.cjs`

Three sheets of twelve worn pieces. Client build `29ee050459b0` only (S1190 ids 2161, 2162, 2248). Readers `cn`, `dn`,
`K` in `chunk-VHO53SYQ.js`; `mY`, `pY` (Vương Giả) in `main.js`. Numbers: `server/data/medals.json`.

| packet | body |
|---|---|
| C74275 Open | `i32 -1, u8 kind` (1 Hoàng Đạo, 2 Bàn Quay, 3 Vương Giả) |
| S74277 Cfg, kinds 1 and 2 | `u8 kind`, `u8 n · n × (i32 position, u8 body slot, i32 item, f64` attack, defence, crit, dodge, hp, mp, sp, attack speed, then kind 1 `i32 võ công`, kind 2 `u8 special, i32 pct)`, `u8 n · n × (u8 count, f64 value, i32 võ công)`, `i32 võ công max` |
| S74277 Cfg, kind 3 | `u8 kind`, `u8 n · n × (i32 position, u8 body slot, str name, u8 k · k × i32 item)`, `u8 n · n × (u8 star, f64 × 8, i32 võ công)`, `u8 n · n × (i32 item, str name, str text)`, `i32 võ công max` |
| S74276 State | `i32` unused, `u8 kind`, `u8 n · n × (u8 worn`, kind 3 also `i32 item)` |

Open answers with Cfg, then State.

| sheet | items | positions | body slots |
|---|---|---|---|
| Hoàng Đạo | 722229-722240 | 2551-2562 | 38-49 |
| Bàn Quay | 308353-308364 | 2571-2582 | 53-64 |
| Vương Giả | 723563-723684, every 11th | 3450-3461 | 69-80 |

- The pieces are **ordinary gear** of the item catalog, worn with C261 (`inventory.cjs bodySlot`, newer build only), so
  their own stats need no code here.
- **Sets** of 3 / 6 / 9 / 12 add defence (Hoàng Đạo) or attack (Bàn Quay) and kungfu levels. The rows are increments:
  twelve pieces get all four. Each Hoàng Đạo medal also gives every kungfu +1.
- **Special lines** of three Bàn Quay medals: 308355 ignores defence, 308357 attack %, 308362 reflects damage.
- **Hidden lines** of Vương Giả: 729147, 729765, 731319, 733726 are read once each (`role.itemUsed`, S3150). Only Lực
  Áp Quần Ma (731319) has an effect, more damage to monsters.
- **Sources**: the Hoàng Đạo and Bàn Quay medals come from the lucky wheel ([PROTOCOL-YUANPAN.md](PROTOCOL-YUANPAN.md)).
  The Vương Giả pieces are sold in Tương Dương and dropped by bosses; 731319 is sold there (LOCAL).

**LOCAL**: every set value, the special percentages (3, 3, 2) and the 20 % of Lực Áp Quần Ma.

**Not implemented**: the other three hidden lines light up but do nothing in combat.

Tests: `medals.test.cjs`.
