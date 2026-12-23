# Ngũ Hành (C 3120, S 3121)

Page of the weapon window (Nhân vật → Binh khí → Ngũ Hành), client build 29ee050459b0 only. Module
`server/src/gameplay/ngu-hanh.cjs`, numbers `server/data/ngu-hanh.json`, tests `server/tests/ngu-hanh.test.cjs`.
Writers in `main.js` (`requestNguHanh` .. `nhUpgrade`), reader `$n` and page `mt` in `chunk-U43WLN4G.js`.

The page shows when all three hold: feature 2091 is open (S 1190), the fourth byte of S 795 is 1, and the role is level
70. The Binh khí tab itself opens only for a role that owns an ám khí.

## C 3120

`u8 op`, then:

| op | body | meaning |
|---|---|---|
| 1 | - | info |
| 2 | u8 row | activate the element with its Chi Nhẫn |
| 3 | u8 row | use this element (once in 60 minutes) |
| 4 | u8 0/1 | show outside; stored only, the client has no look for it |
| 5 | i32 | wear a lamp; no caller in the client, a bag slot or an item id is accepted |
| 6 | u8 row | take the lamp off |
| 7 | u8 row | one star more |

Rows follow the button art: 1 Hỏa, 2 Kim, 3 Mộc, 4 Thổ, 5 Thủy. Each counters the next, 5 counters 1. Another op or
length closes the socket; an unknown row is answered with the info. Every op is answered with S 3121, a refusal also
with S 112.

A lamp in the bag is worn by a double click, which the client sends as C 261 `i16 slot, u8 1, i16 0`.

## S 3121

```
u8 open, u8 active row (0 none), u32 seconds until the next switch, u8 show, u8 lamp slots open, str intro,
u8 n x (u8 row, str name, u8 activated, i32 ring, i32 ring icon, i32 rings held, str countered element, str text,
        i32 atk, i32 def, i32 hp, i32 võ công levels,
        i32 lamp, i32 lamp icon, u8 has record (1: item record of S 240), u8 star,
        i32 next lamp, i32 its icon, i32 material, i32 its icon, i32 needed, i32 held, u8 rate %)
```

## Items

Lamp of star s is item `first + s`, s = 0..10: Kim 723362, Mộc 723373, Thủy 723384, Hỏa 723395, Thổ 723406. 723361
Ngũ Hành Đăng opens the five lamp slots. 41674 gives the hidden attribute of the five rings. LOCAL ids: 900110-900114
the five Chi Nhẫn, 900115 Đăng Hỏa Tinh Hoa.

## Fight

`factor`: +20 % on a player whose active element is the countered one, or who has none. `landed`: with a ten-star lamp
on the active element, 5 % a blow and at most once a minute, on players only: Kim halves the current HP, Mộc blinds,
Thủy silences, Hỏa burns 10 % a second, Thổ roots, 5 seconds each.

## Original, inferred and LOCAL

Original (client strings and captured item definitions): level 70, 60 minutes, the 20 %, the countering, the row order,
723361, 41674 with its stats, the five ten-star lamps with their stats, the names of the five skills and what they do.
Inferred: the ids of the lamps of star 0-9 (eleven ids per element that end at its ten-star lamp) and the ring icons.
LOCAL: the ring and material items, the stats of a ring and of the lamps of star 0-9, star rates and costs, and the
chance, waiting time and strength of the skills. The original text gives no chance and no waiting time and lets Hỏa
burn 15 % a second for a minute.
