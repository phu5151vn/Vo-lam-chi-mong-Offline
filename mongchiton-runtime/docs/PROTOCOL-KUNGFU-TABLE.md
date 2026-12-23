# Phi Long, Cửu Âm, Cửu Dương, Lục Mạch: `gameplay/kungfu/{pl,ca,jy,lm}.cjs`

Four pages of the "Công pháp" window that only client build `29ee050459b0` has. Each answers with a State and a Table
packet. Readers: `chunk-IIAFS7UF.js`; pages: the same chunk (`ca`, `lm`) and `main.js` (`pl`, `jy`). The learn engine is
`kungfu/engine.cjs`, the numbers are `server/data/kungfu/<key>.json`. Fields are `i32` unless a type is written.

| page | feature | level | manual | View | Learn | other C | State | Table |
|---|---|---|---|---|---|---|---|---|
| `pl` Phi Long Thám Vân Thủ | 2074 | 66 | 25 | 1184 | 1185 | 1186 Use `u8 on` | 1187 | 1188 |
| `ca` Cửu Âm Chân Kinh | 2073 | 64 | 7 | 1970 | 1971 | 1972 Hidden (empty) | 1973 | 1974 |
| `jy` Cửu Dương Thần Công | 2071 | 62 | 5 | 730 | 731 | 732 Hidden (empty), 733 Aura `u8 on` | 734 | 735 |
| `lm` Lục Mạch Thần Kiếm | 2076 | 69 | 10 | 1080 | 1081 | | 1082 | 1083 |

- View `u8 part`: 0 page (Table, State), 1 learn drawer (State), 2 inspect window (Table only).
- Learn `u8 row`, always the learned row + 1. **Every** Learn gets S773
  `u8 manual, u8 op (1), u8 status (0 fail, 1 ok, 2 refused), blessing gained, 0`, then State: without it the drawer waits 4 s.

## Layouts

| packet | body |
|---|---|
| S1187 | `u8 learned, blessing, u8 flags (1 use), Chân Nguyên used, have` |
| S1188 | `level, str intro, skill, str name, icon, str desc, Chân Nguyên item, max, attack, skill levels, u8 n × (str name, u8 rate %, blessing max, item, str name, icon, count, attack, defence, hp, mp, sp)` |
| S1973 | `u8 learned, blessing, u8 flags (1 hidden), have, ticket up, ticket down, 4 × hidden points` |
| S1974 | `level, str label, str intro, tickets needed, hidden points, 2 × (ticket, str name, icon), claw (id, str name, icon, str note, str desc), u8 n × (str name, str condition, str difficulty, str colour, str reward, str colour, str desc, skill, icon, attack, defence, hp, mp, sp, item, str name, icon, count, u8 rate %, blessing max), u8 shop` |
| S734 | `u8 learned, blessing, u8 flags (1 hidden, 2 aura, 4 aura allowed, 16 Cực, 32 Thiên Tôn, 64 Hộ Thể), Chân Nguyên used, have, chân khí, ticket up, ticket down` |
| S735 | `level, tickets needed, hidden points, ticket up, ticket down, 2 × (str name, icon), 4 × (item, str name, attack, defence, hp, crit, dodge, skill levels, extra, power), u8 n × (str name, effect, icon, attack, defence, hp, mp, sp, blessing max, item, str name, icon, count, chân khí, rate / 100 %, 3 × (str text, str colour), str drawer text, str desc), Thiên Tôn rate %, ms, levels per second, lowest level, cooldown ms, reflected damage cut %` |
| S1082 | `u8 steps, blessing, have, u32 specials used` (bit mask) |
| S1083 | `level, str intro, reset hour, u8 n × (str sword, str short, u8 3 × (attack, defence, hp, crit, dodge, item, str name, icon, count, rate / 100 %, blessing max)), u8 n × (skill, str name, icon, cooldown s, u8 step, str desc), u8 n × (u8 bit, item, str name, step needed, item needed, str label, str label while unused, str tip, attack, defence, hp, crit, dodge, pct, every, mul)` |

The four entries of S735 are Chân Nguyên (`extra` = the most that can be used), Cực, Thiên Tôn and Hộ Thể (`extra` = attack %
on players, 0 here). `{atk} {def} {hp} {crit} {dodge}` in a tip of S1083 are filled in by the client.

## Rules

- A learned row is the total. In `lm` it is the sum over the swords of each one's highest tầng, which the client adds up itself.
- `pl`: 9298 stands in for the material 1:1 and is counted in `have`. The Use switch needs tầng 1 and is only stored: the
  stealing skill has no known definition. Chân Nguyên 41104, 200 at most.
- `ca`: thiên 1-4 cost 2045, thiên 5-9 cost roses (1201). At 9 comes Cửu Âm Thần Trảo (`claw(r)`), stronger with 40894. 726585
  needs 726584 first.
- `ca` and `jy`: at 9, 1000 × 9496 and 1000 × 9497 buy 999 random points once, kept in `r.books[key].hidden`, worth the same as in `dugu.cjs`.
- `jy`: every try also costs chân khí (`r.zhenqi`). The aura switch needs tầng 9. `thienTon(r)` and `reflectCut(r)` tell combat what is active.
- `lm`: the blessing is lost at 6:00 (UTC+7). Tầng 3 of a sword teaches its skill (97001-97006) and allows its manual
  (41567-41572). 900074 needs all 18 steps, 900075 needs 900074, 42600 teaches 200323.

**LOCAL**: every row's stats, cost, rate and blessing, the ids 9000xx and their stats, the last names of `ca` and `jy`, icons and
texts. What is original is listed in each data file's `_comment`. Tests: `kungfu-table-pages.test.cjs`.
