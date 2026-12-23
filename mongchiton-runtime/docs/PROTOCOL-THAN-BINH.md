# Thần Binh Hổ Dực and Thần Long Phù washing

Server: `server/src/gameplay/shenbing.cjs`, numbers in `server/data/shenbing.json`. Client: `chunk-YONW573M` (item
menu), `chunk-WPLZL73I` (Hổ Dực panel), `main.js` `eq-wash` (amulet panel). Tests: `server/tests/shenbing.test.cjs`.

## Packets

| Packet | Body | Answer |
|---|---|---|
| C 1840 Info | `u8 op, i16 slot` | S 1850 `u8 op, i16 slot, u8 n, n x (i32 id, i16 count), i32 itemId, u8 kind, i32 value` |
| C 1841 Start | same | S 1851 `u8 op, u8 status, i16 slot`; status 1 closes the panel, 2 leaves it open |
| C 1842 WashInfo | `i16 slot, u8 panel` (0 levels, 2 legendary) | S 1852 `u8 ok [, u8, i32 material, i16 count, i32 level], u8 panel` |
| C 1843 Wash | `i16 slot, u8 act` (1 wash, 2 restore, 5 legendary) | S 1853 `u8 ok [, i16 slot, u8 result, i32 material], u8 panel` |

## Hổ Dực

Six different pieces 9195-9200 make a 119201: double-click any of them.

| Op | Step | Cost | Result |
|---|---|---|---|
| 29 | Khai quang | 1 x 9247, 100 x 9248 | 119401, every võ công +2 levels |
| 30 | Linh hóa | 100 x 9304 | six attack lines starting at 1 |
| 31 | Tẩy luyện | 5 x 9306 (LOCAL) | every line +1-10, up to 2888 (the Vietnamese panel text; its Chinese key says 600) |
| 33 | Kích hoạt | 10 x 9580 (LOCAL) | attack +5000 |
| 32 | Sử thi | 10 x 9657 (LOCAL) | attack +8888 |

- State is on the item: `spirit` (its lines are ordinary `opts`), `expand`, `legend`. The two flat bonuses travel in item
  record flag 16: `u8 skillAppend, u8 n, n x (u8 type, i32 value, u8 active)`.
- Linh hóa keeps attack lines and replaces any other kind, so it asks for a second click when some would be lost. A
  spirited piece is refused by the ordinary reroll and by the line-moving forge steps.
- **Not implemented**: "-50% bị đánh rớt / bắn rơi thú cưỡi" of the item text. This server never knocks a rider off.

## Thần Long Phù

Works on 113601. The washed level is `it.amulet.level` (15 when made).

- 1 x 9609: one level up or down between 10 and 20 (even odds, LOCAL).
- 1 x 9610: back to 15 from below.
- 18 x 40864: becomes 113701 (levels +20), keeping holes and Xá Lợi.
- 113701 and 113801 carry Thần Long Kháng: when hit, 5% to be invulnerable for 5 s with full HP, once in 90 s.

## Sources (LOCAL)

Bosses of level 30 and 40 and up (`drop-tables.json`, last boss pool) and the Tương Dương shop
(`local-shop-items.json`). `server/tests/material-sources.test.cjs` checks every material has both.
