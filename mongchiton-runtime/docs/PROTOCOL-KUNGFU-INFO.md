# Công pháp pages tq, nh, ct, bm, th, stp: `gameplay/kungfu/`

Client build `29ee050459b0` only. Readers and page classes: `chunk-IIAFS7UF.js`; handlers: `main.js`. One wire module
(`gameplay/kungfu/<key>.cjs`) and one data file (`data/kungfu/<key>.json`) each; rows, price, roll, blessing and the
one-time items are shared in `engine.cjs`. `str` = `u16 length` + UTF-8, `thing` = `i32 id, str name, i32 icon, i32 have`.

| page | S1190 id | level | rows |
|---|---|---|---|
| tq Thất Thương Quyền | 2067 | 20 | 8 tầng + a hidden ninth |
| nh Ngũ Hình Quyền | 2075 | 67 | 6 thức |
| ct Kim Chung Tráo | 2078 | 70 | 12 ải |
| bm Bắc Minh Thần Công | 2080 | 72 | 18 tầng |
| th Thái Huyền Thần Công | 2079 | 71 | 24 thức |
| stp Sinh Tử Phù | 2117 | 1 | 12 tầng |

Every Learn gets a Result, also when it is refused (the client's drawer waits 4 s otherwise), then the state again.
Result status: 0 failed (tq: progress), 1 learned, 2 refused; the `i32 blessing` is what this try added.
View 0 means the own page: the next row to learn.

## Client → server

| packet | body |
|---|---|
| tq C57261 View / C57263 Learn | `u8` (0 opens: Table + State, else State) / `u8 auto, u8 row` |
| nh C54301 View / C54305 Learn | `u8 row` / `u8 row, u8 auto` |
| ct C55601 View / C55605 Learn / C55609 Forge | `u8 row` / `u8 row, u8 auto` / empty |
| bm C56101 View / C56105 Learn / C56107 Skill | `u8 row` / `u8 row (255: the certain pill), u8 auto` / `u8 on` |
| th C52191 Panel / C52193 LearnInfo / C52195 Learn | `u8 row` / `i32 row` / `u8 grade` |
| stp C73501 View / C73505 Learn | `u8 row` / `u8 row, u8 auto` |

- **th Learn carries the current grade**, not the next one; at the last step it carries 24; 255 is the certain pill.
- **ct Forge** is answered with an Info: S55610 is declared by the client without a handler.

## Server → client

| packet | body |
|---|---|
| tq S57262 State | `u8 grade, u8 flags (1 tầng 9, 2 Cực, 4 fire), i32 progress, i32 its maximum, i32 attack, i32 tries today, i32 have` |
| tq S57265 Table | `i32 level, i32 item, str name, i32 icon, i32 fire count, i32 attack normal, i32 attack on fire, u8 reset hour, str intro`, tầng 9 `i32 item, str item name, str name, i32 attack, defence, hp, skill`, Cực `i32 item, str name, i32 attack, defence, hp, crit, dodge, skill`, `u8 n · n × (str name, i32 progress, i32 item count), u8 shop` |
| tq S57264 Result | `u8 status, i32 progress, i32 its maximum, i32 gain, i32 attack, i32 tries today, u8 the fire was just lit` |
| nh S54302 Info | `u8 open, u8 learned, u8 view, u8 n · n × (str name, i32 attack, defence, hp, crit, dodge, item count, đồng, u8 rate %, i32 blessing max, str intro, str description), i32 blessing, u8 flags (1 shop, 2 skill), i32 level, str learn text, str skill name, str skill text, i32 skill icon, u8 PK %, thing material, i32 đồng held` |
| ct S55602 Info | `u8 open, u8 learned, u8 view, u8 n · n × (str name, i32 hp, defence, mp, sp, tickets, u8 rate %, i32 item count, i32 blessing max), i32 tickets used, 4 × i32 bar (hp, defence, mp, sp), i32 blessing, u8 flags (1 forged, 2 shop, 4 bars full), i32 level, str intro, str skill text, i32 skill from row, thing ticket, thing material, thing forge item, i32 forge count, i32 forge attack` |
| bm S56102 Info | `u8 open, u8 learned, u8 view, u8 n · n × (str name, i32 attack, defence, hp, mp, item count, u8 rate %, i32 blessing max, i32 skill), i32 blessing, u8 flags (1 skill on, 2 shop, 4 Vô Cực, 8 last row doubled), i32 level, str intro, str skill name, str skill text, i32 skill icon, thing material, thing pill, thing Vô Cực, 6 × i32 Vô Cực (attack, defence, hp, crit, dodge, skill), u8 percent, str Vô Cực text, thing doubling pill, u8 factor, 4 × (str ring, i32 now, i32 max, str text)` |
| bm S56108 Skill | `u8 on` |
| th S52192 Panel | `i32 grade, i32 view, str name, u8 known, i32 attack, defence, hp, mp, sp, str text, u8 Đỉnh, u8 mount, u8 rows, str tooltip` |
| th S52194 LearnInfo | `i32 row, i32 blessing, i32 blessing max, i32 item, i32 count, i32 rate (1/100 %), str condition, str name, u8 condition met, i32 have, str item name, i32 item icon, i32 pill, i32 pills held, str verse, u8 shop` |
| stp S73502 Info | `u8 open, u8 learned, u8 view, u8 n · n × (str name, i32 attack, defence, hp, mp, sp, item count, u8 rate %, i32 blessing max), i32 blessing, u8 flags (1 shop, 2 skill), str intro, i32 skill, u8 skill from row, i32 cooldown ms, thing material` |
| nh S54306, ct S55606, bm S56106, th S52196, stp S73506 Result | `u8 status, i32 blessing` |

When `n` is 0 an Info ends after it. The client reads but never shows bm's row `skill` and `percent` and th's `mount`.

## Rules

- The stats of the highest learned row are the totals; the items used once add theirs on top. A failure adds a tenth of the
  blessing bar, a full bar never fails (th clears it at 6:00, the others keep it).
- **tq** never fails: 10 quyển, +1 progress and permanent attack a try, +6 for the first 100 tries of a day and +16 from
  the 101st; the day turns at 6:00 in Vietnam and the progress stays. Tầng 9 (900063) and Cực (41193) need all 8 tầng.
- **nh** also takes đồng. At 6 thức Hổ Hạc Song Hình: `pkPct(r)` % more damage to players.
- **ct**: a double-clicked Vé (900076) fills the bars of the current ải, whose stats count at once; full bars allow the
  learning with 900077. At 12 ải, Forge with one 9655: +28888 attack.
- **bm**: 900079 learns one tầng for certain. At 18: Vô Cực (900081), 900082 doubles tầng 18's attack, defence and hp (as the
  page prints it), the draining switch (`draining(r)`: share of the target's maximum mana a hit, 0 when off), and four
  rings: nodes of Kinh mạch opened, Khí Hải done, Đan Điền level, Luyện thể food eaten. A full ring adds its stats.
- **th**: 900068 learns one thức for certain; 900069 (Đỉnh) needs all 24; 40818 has no condition but the level.
- **stp**: tầng 1 teaches skill 80200301.

**ORIGINAL**: tq's try rules and the stats of 41193, 40818 and 9655 (client guide and item descriptions). **LOCAL**: all
other numbers, the ids 900060-900082 and most texts; each data file's `_comment` says which.

Not done: 40818's chance of extra damage, and the extras 42187, 42188 (th), 41838, 41964, 41965, 42478 (bm), 41581, 729xxx (nh)
and 42089, 42090, 42217 (stp).

Tests: `kungfu-info-pages.test.cjs`, `kungfu-info.test.cjs`; both read every packet with the client's own readers.
