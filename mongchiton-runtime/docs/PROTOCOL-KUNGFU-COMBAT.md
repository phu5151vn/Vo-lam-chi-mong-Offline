# The Công pháp pages in a fight

Client build `29ee050459b0` only. Code: `server/src/gameplay/kungfu/combat.cjs`; numbers: `server/data/kungfu/combat.json`
(its `_comment` says which are original). There is no packet of its own: casts are C200, cooldowns S213, the drawn cast S214,
damage S109. The skills' definitions come from `resolved-data/captured/skill-defs.json`, through `luc-long.cjs skillDefs()`.

## Skills cast by the player

| skill | from | does |
|---|---|---|
| 99201 Thần Chiếu Kinh | page `ck` | ten targets in 5 tiles; × (1.5 + 0.1 a tầng), LOCAL |
| 97001-97006, the six swords | page `lm`, each at its tầng 3 | × 3 (97004 × 6), LOCAL. All six share one 60 s cooldown |
| 200323 Kiếm Thể Ấn | item 42600 | players only, no damage: 3 s unable to act |
| 200316 Phật Quang Phổ Chiếu | item 42593 | removes up to ten bad effects |
| 80200301 Sinh Tử Phù | page `stp` | removes every bad effect, and works while stunned |

The swords for 2 s: 97001 blind, 97002 bleeding 3 % of current HP a second, 97003 unable to attack, 97004 none (double damage),
97005 half attack, defence, crit and dodge, 97006 half attack and movement speed. A monster is stunned instead by 97001, 97003
and 97006, weakened by 97005, and does not bleed (LOCAL).

## What happens by itself, on a blow that lands

| source | does |
|---|---|
| `ca`, nine thiên | Cửu Âm Thần Trảo: a chance of a multiplied blow on a player |
| `nh`, last hình | + 10 % damage on players |
| `bm`, switched on | drains 2 % of maximum mana a blow; bosses give none |
| `jy`, item 41597 | Cửu Dương Thiên Tôn: the target loses levels of every võ công each second |
| `jy`, item 900065 | cuts reflected damage by 20 % |
| `ttk`, item 42340 | Phần Thiên Nộ Khí: rage 0-4; one blinds a player for 5 s, four guard for 5 s |
| `ttk`, item 42950 | Du Long: 10 s immune, 5 % HP a second, once in 180 s |
| `ttk`, worn 728599-728603 | Hóa Nguyên Kình: 20 to 100 levels fewer for the target |
| `bq` | a chance to resist darts and arrows, next to that of Chiến Hồn |

A lowered võ công never goes under level 1 (`skill-stats.cjs level()`), and comes back when the effect ends.

## Not implemented

Vượt Ngàn Dặm (200259), the stealing skill of Phi Long (no definition anywhere), the area slow of Huyền Băng Loan (42791), and
the extra damage in the trillions that some item texts promise.
