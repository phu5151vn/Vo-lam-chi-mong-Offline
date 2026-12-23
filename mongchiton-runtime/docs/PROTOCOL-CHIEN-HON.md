# Chiến Hồn (souls set into equipment)

Server: `gameplay/chien-hon.cjs`, data `server/data/chien-hon.json` (each block says what is sourced and what is
LOCAL). Client readers: chunk-IK26TID3 and `main.js` "chienhon" in build 7c1bebf98598; chunk-2NOMAUSP in build
29ee050459b0, which adds the Đổi tích điểm window (S2808 / C2821) and changes nothing else on the wire.

## Records

| record | fields |
|---|---|
| gem | `str name, u8 level, u8 quality, i32 id, i32 cur, i32 max, i32 devour, u8 locked, u8 bind, str "type,value"` |
| cell | `i32 (ignored), i16 slot, i16, i16, gem` |
| board | `i32 tid, i32 id, i32 (ignored), str name, u8 level, u8 quality, str desc, i32 price` |
| offer | `i32 id, str name, i32 level, i32 count, u8 quality, str desc, i32 price` |

`id` picks the art `res/data/mc/zhanhun/<id>.swf`; the client draws a default picture without it. `cur` and `max` are
the total EXP and the total the next level needs, so eating a soul gives `cur + devour`, as the client counts it.
Types: 1 công, 2 thủ, 3 bạo kích, 4 né, 5 sinh lực, 6 thể lực, 7 nội lực; in hundredths of a percent: 25 crit damage
cut, 31 ám khí resist, 32 ám khí damage cut, 33 arrow resist, 34 Đan Điền resist. Qualities: 1 xám (Ách Vận, can only
be sold), 2 trắng, 3 lam, 4 lục, 5 tím, 6 cam.

## Packets

| packet | body |
|---|---|
| C2790 DevourAll | `i16 620` |
| C2791 Lock | `i16 slot, u8 on` |
| C2792 InlayOpen | `i32 role (-1 self), u8 equip 1-12` -> S2783 |
| C2793 Inlay | `u8 equip, u8 hole (255 any), i16 bag slot` -> S2784 `u8 ok` |
| C2794 Move | `u8 equip, u8 from, u8 to` -> S2785 `u8 ok` |
| C2795 Remove | `u8 equip, u8 hole, i16 bag slot (-1 any)` -> S2786 `u8 ok` |
| C261 | the item bag's `i16 from, u8 kind, i16 to`, with cells 600-619 and the devour cell 620 |
| C2810 PanelOpen | empty -> S2800 |
| C2811 Pick, C2812 Sell | `i32 tid`; -1 = all above xám, -1 = all xám |
| C2813 Click, C2814 Auto | `u8 npc, u8 borrow`; `u8 borrow` |
| C2815 ExchangePoint, C2816 ChieuHon, C2817 OrangeCard | empty |
| C2818 ShopList | `i32 0, i32 page` or `i32 1` (4 or 8 bytes, checked in the module) -> S2805 |
| C2819 GemToStone, C2820 StoneToGem | `i32 id, i32 count` -> S2806; `i32 id` -> S2807 |
| C2821 PointBuy | `i32 row, i32 id` -> S2808 (new build) |
| S2780 / 2781 / 2782 | `u16 n, n x cell`; cell; `i16 slot` |
| S2783 InlayInfo | `u8, i32 role, u8 equip, u8 holes [, u8 n [, n x (gem, u8 hole), i32 score, 12 x i32 total]]` |
| S2800 Panel | `i32 points, u8 n x (u8 id, str name, str cost, u8 on), u8 m x board, i32 stones` |
| S2801 / 2802 | `u8 n x i32 tid`; `u8 n x (i32 tid, i32 price)` |
| S2803 NewGem | `u8 n x (u8 id, u8 on), u8, str, board` |
| S2804 PointCopper | `i32 points, f64 đồng` |
| S2805 ShopList | `i32 tab, i32 pages, i32 page, i32 n, n x offer, i32 stones` |
| S2808 PointShop | `i32 points, u8 n x (i32 row, i32 id, str name, i32 icon, i32 count, i32 cost, i32 day limit, i32 day used, i32 week limit, i32 week used, u8 bind, u8 quality, u8 g x (i32 id, str name, u8 quality, str desc))` |

The S2783 reader stops after `holes` when it is 0 and after `n` when it is 0: write nothing more. Totals are in the
order công, thủ, sinh lực, nội lực, thể lực, bạo kích, né, 25, 32, 31, 33, 34. The `count` of a tab 0 offer is shown
nowhere and comes back in C2819, so it carries the bag cell. After an ok S2806 the client asks for page 0: the first.

## Rules

- **Holes**: hole N needs a tier N piece ("Cần trang bị cấp N"); the tier is the definition's `grade` (1-7 for levels
  1-120, and 1 for a piece without one). The eighth hole has no piece yet.
- **Inlay**: one attribute once per piece (notice 2114). A soul dropped on an occupied hole and two bag souls dropped
  on each other devour: the higher quality, or on a tie the higher level, stays. A locked soul is never eaten.
- **On the item**: the souls are `it.souls = [{ hole, a, q, exp, lock? }]` on the equipment instance. They follow it
  through swaps, upgrades and the warehouse, are lost with it when it is sold or destroyed, and count only while the
  piece is worn. Bit 0x80 of the record's cvFlags byte marks it. The first inlay sets `it.bind` for good, which trade
  and stall refuse; players cannot mail items here.
- **Stats**: `add(role)` goes into `gameplay.stats()`. `extra(role)`, capped: crit damage cut and ám khí damage cut
  in `pvp.hit`, ám khí and arrow resist as a miss there, Đan Điền resist as a chance to stop Đạn Chỉ Thần Thông and
  Ám Nhiên Tiêu Hồn Chưởng in `SkillRuntime.emit`. Monsters have none of these attacks, so the five work in PvP only.
- **NPCs**: the first is always lit; each draw may light the next one, and any other goes out when clicked. 20 souls on
  the board at most. Chiêu Hồn costs 200 tpoint, gives tím or cam, and alone earns points. Mượn Lực spends an item
  instead of đồng and does not work with Tự động.
- **Shop**: one unlocked orange soul = 1 stone, 2 stones = one orange soul. The old build has no point window, so its
  button buys a random orange soul for the price of `legacyRow`.

## LOCAL

NPC names, prices, odds and light chances; sell prices; values, EXP and level 10; caps; points; the point shop rows;
Tự động for everyone (the client says VIP) with 40 draws a press; ten of the twelve attributes for stones, because the
tab has room for ten; items 900041 Thẻ Chiến Hồn Cam, 900042 Mượn Lực Phù, 900043 Chiến Hồn Thạch, which no captured
record defines. At every tier from 20 to 120 all twelve attributes at the top level on all twelve pieces add less công,
thủ, bạo kích, né, sinh lực and nội lực than a full Rèn trang bị set (checked in `chien-hon.test.cjs`). Rèn gives no
thể lực to compare with; souls add at most 120.
