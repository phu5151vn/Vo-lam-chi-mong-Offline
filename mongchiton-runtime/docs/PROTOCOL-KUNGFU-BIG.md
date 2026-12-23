# Tử Hà Công, Thần Chiếu Kinh, Tẩy Tủy Kinh, Bát Quái Chưởng

Client build `29ee050459b0` only. Modules `server/src/gameplay/kungfu/{tuha,ck,ttk,bq}.cjs` over `engine.cjs`, numbers in
`server/data/kungfu/<key>.json` (each `_comment` says which are original; the rest is LOCAL). State: `r.books[key]`,
`g` grade, `l` blessing, `d` its day, `x` extras used. Fields are big-endian `i32` unless a type is written; `thing` is
`id, str name, icon`. Every View is `u8 part`: 0 open (table, then state), 1 refresh (state), 2 table only.
Every Learn is answered, also when refused: status 0 failed (with the blessing gained), 1 done, 2 refused.
A failure adds a tenth of the blessing bar, a full bar never fails.

## Tử Hà Công (`tuha`, S1190 id 2433, level 50, 12 chiêu)

| packet | body |
|---|---|
| C57381 View | `u8 part` |
| C57385 Learn | `u8 chiêu`, 255 = the certain pill 900071 |
| S57382 State | `u8 learned, blessing, u8 flags (1 đỉnh, 2 cực, 4 nội công, 8 vượt ngàn dặm, 16 nham thú, 32 thần công), runs, have, have pill` |
| S57384 Table | `level, str intro, str desc, thing item, thing pill`, đỉnh `id, str, attack, defence, hp, crit, dodge`, cực the same `+ võ công`, nội công `id, str, attack, defence, hp, võ công, attack a run, runs a level, max runs`, `u8 n × (str name, str condition, attack, defence, hp, mp, sp, count, rate %, blessing max)`, `u8 shop`, vượt ngàn dặm `id, str, skill`, nham thú `id, str, i64 attack, defence, hp, võ công`, thần công `id, str` |
| S57386 Result | `u8 status, blessing` |

- The client **sums** the rows of the learned chiêu: the table carries the steps, the data file the totals.
- Tử Hà Nội Công (41968) runs at every 0:00 Vietnamese time, online or not: +20 attack a run, +1 võ công per 30, 5000 at
  most. `nc` is the day the book was read; the count is computed from it. An open character sheet shows it at its next refresh.
- 42381 Vượt Ngàn Dặm is refused and kept, its flag is never set. 42769 only sets its flag (`aura(r)`).

## Thần Chiếu Kinh (`ck`, 2068, level 30, 20 tầng × 5 mức)

| packet | body |
|---|---|
| C1562 View | `u8 part` |
| C1563 Train | `u8` 0 one pill, 1 all |
| C1564 Learn | `u8 tầng wanted, u8 certain pill` |
| S1565 State | `u8 tầng, u8 mức, exp, blessing, have 2060, 2061, 2062, chân nguyên used, bit set of the specials` |
| S1566 Table | `level, u8 mức, exp a mức, exp a pill, thing × 3, str intro, str learn text`, skill `id, str, icon, cooldown s, mp, str desc`, `u8 n × (attack, defence, crit, dodge, hp, mp, sp, count, rate %, blessing max)`, `skill from tầng, tierPct, pvpPct`, chân nguyên `item, str name, str label, str tip, max, attack, defence, võ công, power`, `u8 n × (u8 bit, item, str name, need tầng, need item, str label, str tip, attack, defence, hp, crit, dodge, võ công)` |
| S773 Result | `u8 6, u8 op (1 learn, 4 train), u8 status, blessing, 0` |

- Tầng 1 starts when a level 30 character opens the page and brings skill 99201. `g` is tầng - 1, `p` = `{ g, e }` the exp
  of that tầng, `s` the start. A tầng's stats come in fifths with its mức.
- "All" uses what the bag has, up to the end of the tầng's five mức. The breakthrough needs all five, also with 2062.
- The original extras are in the millions; `capStats` limits the total.

## Tẩy Tủy Kinh (`ttk`, 2072, level 63, 10 thức)

| packet | body |
|---|---|
| C776 View | `u8 part` |
| C777 Learn | `u8 thức` |
| C736 Tick | `u8 bit (1 Huyền Băng Loan, 2 Du Long), u8 on` |
| S778 State | `u8 learned, blessing, u8 flags (1 chân nguyên open, 2 doubled, 4 tâm pháp), chân nguyên used, have, bit set of the specials, u8 ticks, u8 rage` |
| S779 Table | `level, str intro, thing skill × 2`, chân nguyên `open item, item, max, attack, defence, võ công, power`, `doubling item`, tâm pháp `item, attack, defence, hp, crit, dodge, levels`, `u8 n × (str name, str desc, u8 rate %, blessing max, thing item, count, attack, defence, hp, mp, sp, levels of 52008, of 52009)`, `u8 n × (u8 bit, item, need item, str label, str label off, u8 red, str tip, attack, defence, hp, crit, dodge, võ công, u8 doubles the last thức)`, `u8 peak line`, `(skill, item, str name, icon) × 2`, `u8 rage max, item position 3981, u8 body slot 51, tick items × 2` |
| S773 Result | `u8 4, u8 1, u8 status, blessing, 0` |

- `have` counts 2043 and its substitute 9298; 2043 is spent first.
- A thức adds one level to Chiến Ý Kích Ngang (52008) and Võ Thần Lâm Thể (52009) only.
- 41141 needs 41139, 726583 needs 726582. 42340 teaches 200257, 42593 teaches 200316. The rage counter is
  `r.books.ttk.no`, written by the fight. Ticks are stored, their looks are not drawn.
- Doubling, tâm pháp and the peak have no known item: ids 0, shown closed.

## Bát Quái Chưởng (`bq`, 2066, level 1, 8 thức)

| packet | body |
|---|---|
| C53901 View | `u8 part` |
| C53905 Upgrade | `u8 current thức, u8 kind (0, 1 Tinh Túy 9112, 2 Thần Kỳ 9113), u8 auto` |
| C53909 Hidden | empty |
| S53902 State | `u8 thức, u8 flags (1 hidden, 2 / 4 doubling open / on, 8 chân nguyên, 16 blessing pill), 9 values, manuals used, peak, 3 peak stats, thuật, chân nguyên used, 4 hidden points, blessing, blessing of the pill, seconds to the reset, have × 6 (1315, 9112, 9113, the thức's manual, 9370, 9371)` |
| S53904 Table | 29 numbers (`Ydt` in `main.js`): `1315, 9112, 9113, kinds from thức, blessing pill, its points, reset hour, 9370, 9371, need, hidden points, chân nguyên opener, 41084, max, attack, võ công, doubling (item + 5), thuật item, max, peak (item, max, 3 stats)`, `u8 n × thing`, `u8 n × (str name, str desc, str monster levels, 9 values, thing manual, manuals needed, item, count, rate 1/100 %, blessing max)` |
| S53906 Result | `u8 thức, u8 status, blessing, str text` |

- The nine values: hp, mp, sp, attack, defence, crit, dodge, dart resistance, bow resistance (the last two 1/100 %).
- Everyone starts at thức 1; `g` is thức - 1, `p` = `{ g, n }` the manuals used in it. A manual moves the values from the
  thức before to this one's, so an upgrade never lowers them. A double click uses one, "Dùng nhiều" (C260's count) no more than still fit.
- Kind 1 replaces one 1315, kind 2 all of them (never with auto); both from thức 4 (LOCAL). The blessing falls at 6:00.
- Hidden attribute at thức 8 full: 1000 of each shard, 1000 random points, weighed like Độc Cô Cửu Kiếm's.
- A peak maximum of 0 would show the peak as reached, so 100 is sent with 0 progress.

For the fight and the drops: `ck.tier(r)`, `ttk.rage(r)`, `ttk.hoaNguyen(r)` (the worn piece's id), `ttk.used(r, item)`,
`bq.resist(r)` (`{ dart, bow }`, the chance 0-1 to resist in PvP), `bq.manualFor(monster level)`. Tests: `kungfu-big-pages.test.cjs`.
