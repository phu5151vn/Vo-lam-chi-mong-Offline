# Rèn trang bị protocol (equipment upgrades: cường hóa, khảm ngọc, tẩy luyện, thiên sinh, thăng cấp)

Read out of the original client, build `7c1bebf98598`. These systems all ride **one** packet family —
the equip family that `chunk-XO7GRDPU.js` defines — the same one the Đồ Đằng engrave (op 14) already
uses (`docs/PROTOCOL-DO-DANG.md`, `server/src/gameplay/tuteng.cjs`). `server/src/gameplay/equip-upgrade.cjs`
implements the rest of that family; `tuteng.cjs` keeps op 14. All integers are big-endian
(`network/codec.cjs`).

## Where each piece lives (all in build `7c1bebf98598`)

| piece | chunk | notes |
|---|---|---|
| packet ids `e`, op numbers `r`, material ids `x` | `chunk-XO7GRDPU.js` | integer const objects (decode confirms them byte-for-byte against `docs/PROTOCOL-DO-DANG.md`) |
| wire bodies (the store send/read methods) | `main.js` | the equip store class |
| item instance reader `I` (stars/opts/gems/…) | `chunk-LTSCT4IL.js` | see below |
| Cường hóa / Tẩy luyện / Thiên sinh / Thăng cấp panel | `m-cuong-hoa-IWGSUUYO.js` | tabs `EquipStrengthenCanvas`, `EquipAttributeResetPanel`, `EquipInnateAttributeStrengCanvas`, `升阶` |
| Khảm ngọc panel | `m-da-quy-NUSCC4GW.js` | `store.gemRemove(slot, itemId, socket)`; inlay delegates `inlay(gem)` to the equip store |
| Repair / Synth / Thần Binh panels | `m-sua-do`, `m-hop-vat-pham`, `m-than-binh` / `chunk-WPLZL73I` | out of scope here (see §Skipped) |

`decode-chunk.cjs <chunk> [count]` recovers each panel's string table (`docs/CLIENT-CHUNKS.md`). The
panels confirm the mirrored client really sends this family; the newer build's separate **m-forge**
(C `0xc26/0xc27`, S `0xc2b–0xc2d`) is a *different* system and is explicitly not ported
(`docs/BUILD-29ee050459b0.md §8`).

## The equip packet family (chunk-XO7GRDPU)

Packet ids `e` (C→S / S→C):

```
C: Info 700, Strengthen 701, Restar 702, Reroll 703, Innate 704, Rows 705, Values 706,
   Engrave 707, Agree 708, GemMerge 709, GemInlay 710, GemRemove 711, GemAdvance 712,
   Synth 713, RepairInfo 714, Repair 715, AscendInfo 716, Ascend 717, OrangeMake 1360, OrangeReset 1361
S: Info 720, Bar 721, Result 722, Confirm 723, GemMerge 724, RepairInfo 725, RepairDone 726,
   AscendInfo 727, AscendResult 728, Panel 1370, AscendTip 1371
```

op numbers `r` (the `u8 op` carried by Info/Agree):

```
Strengthen 1, Restar 2, Reroll 3, Synth 5, GemMerge 8, GemInlay 11, Rows 12, Values 13,
Engrave 14, Innate 15, GemMergeAll 16, GemAdvance 18, OrangeMake 27, OrangeReset 28
```

material item ids `x`:

```
Diamond 1001, Wash 1002, Refine 1003, Upgrade 1004, StarCharm 1005, SoulCharm 1006,
Lucky 1011, Innate 1021, Totem 9108, Mystic 9109, Jade 9119, AncientIron 9354, DivineIron 9356,
OrangeMake 9168, OrangeReset 9169
```

Bodies (from the store class in `main.js`; every member is a fixed size `codec.validate()` enforces):

- **C 700 Info**: `u8 op · i16 slot · i32 extra` (7 bytes)
- **C 701/703/711** (`start()` / `gemRemove()`): `i16 slot · i32 material|equipId · u8 extra` (7 bytes)
- **C 704 Innate** (`innate()`): `i16 slot · i32 itemId` (6 bytes)
- **C 710 GemInlay** (`gemInlay()`): `i16 slot · i32 equipItemId · i16 gemBagSlot · i32 gemItemId` (12 bytes)
- **C 717 Ascend** (`ascend()`): `i32 itemId · i16 slot · i32 material` (10 bytes; the slot comes second)

Correction 2026-12-11: an earlier version of this page (and of the server) gave 704/710/717 the 7-byte
`start()` layout, so opening Thiên sinh, Khảm ngọc or Thăng cấp closed the socket. The three writers
above were re-read from the store class in both the readable and the obfuscated `main.js` of build
7c1bebf98598 (decoded with `server/scripts/decode-chunk.cjs`).
- **C 708 Agree**: `u8 op · i16 slot · u8 yes` (4 bytes)
- **S 720 Info**: `u8 op · i16 slot · i32 itemId · i32 rate · i32 cost · i32 material · i32 count · i32 reward · i32 extra`
- **S 721 Bar**: `u8 op · i32 ms`
- **S 722 Result**: `u8 op · u8 ok · i16 slot`
- **S 723 Confirm**: `u8 op · i16 slot · old · fresh`, where each list is `u8 n · n × (u8 type · i32 val · i32 max)`

For gem removal the panel passes a socket in the `u8 extra` byte: `m-da-quy` calls
`store.gemRemove(slot, itemId, socketIndex)` over a loop of six socket cells, so **C711 GemRemove** =
`i16 slot · i32 equipItemId · u8 socket`. Inlay is `store.gemInlay(this.slot, this.itemId, bagSlot,
gem.id)` (main.js `inlay()`): the bag slot the gem was dragged from and the gem's item id.

`codec.cjs` already lists 700/707/708 (Đồ Đằng). This change adds 701/703/711 (7), 704 (6), 710 (12)
and 717 (10) as `equipUpgradeSizes` (`equip-upgrade.cjs` `module.exports.packets.sizes`).

## Item instance record — the `I` reader (chunk-LTSCT4IL)

Decoded field-for-field from `function I(am){…}`:

```
i16 slot
i32 id
i32 count
u8  quality
u8  flags            (bit 0x01 = bind; bit 0x80 = "gem slots full")
i32 dur
u8  innate
u8  nStars ; nStars × u8
u8  nOpts  ; nOpts  × (u8 type, i32 val)
i32 durMax
u8  nGems  ; nGems  × (i32 id, u8 type, i32 val)
u8  cvFlags          (cvType = cvFlags & 0x3f ; 0x80 chiến hồn, 0x40 gem lock)
u8  cvVal
u8  ascend
[flags & 0x02] amulet block (i32 skill · u8 level · u8 n · n×(…))   -- a separate system
```

`opts`/`gems` carry a 1-byte attribute `type`: 1 atk, 2 def, 3 crit, 4 dodge, 5 attack speed, 7 hp, 8 mp, 9 pp
(chunk-QG56HPWB constants, printed by chunk-JDZN5XQZ). `inventory.cjs` previously wrote the three count bytes as `0`
(so stars/opts/gems never reached the client). It now emits the variable-length blocks through the
shared helper `writeInstanceTail(w, it)`, used by `snapshot` (S241 bag), `body` (S241 worn) and
`writeItem` (trade/mail/stall/ranking). For an item with no upgrades the bytes are **identical** to
the old fixed tail, so nothing else on the wire changes. The amulet block (`flags & 0x02`) is left to
its own system.

## What is implemented here vs skipped

| system | op / packets | status | stored on the instance |
|---|---|---|---|
| **Cường hóa** (strengthen) | op 1, C701 | **implemented** | `stars` (array; its length = enhancement level) |
| **Tẩy luyện** (reroll opts) | op 3, C703 + Agree C708 | **implemented** | `opts` (array of `{type,val}`) |
| **Khảm ngọc** (gem inlay/remove) | C710 / C711 | **implemented** | `gems` (array of `{id,type,val}`) |
| **Thiên sinh** (innate) | op 15, C704 | **implemented** | `innate` (byte) |
| **Thăng cấp** (ascend) | op 17, C717 | **implemented** | `ascend` (byte) |
| **Tái tạo** (restar) | op 2, C702 | **implemented**, `equip-forge.cjs` | clears `stars`, sets `innate` |
| **Số dòng / Trị số** (rows, values) | ops 12 and 13, C705 / C706 → S723 → C708 | **implemented**, `equip-forge.cjs` | `opts` |
| **Trang bị cam** (orange) | ops 27 and 28, C1360 / C1361 → S722 | **implemented**, `equip-forge.cjs` | `orange` (`{type,val}`) |
| **Đục lỗ** (holes) | C2200 / C2201 → S2211 / S2212 | **implemented** for 9231 and 9606 | `holes` (byte) |
| **Thẻ Thuộc Tính** | op 24, C2205 / C2206 → S2215, S722 | **implemented** | `opts` (one line to its maximum) |
| Synth / GemMerge / GemAdvance | op 5/8/18, C709/712/713 | skipped | no local reward/stat tables were captured |
| Repair | C714/715 → S725/726 | answered, free | nothing wears out here (every instance ships `dur 0`, `durMax 0`) |
| Thần Binh (Hổ Dực 虎翼) wash | own packets 0x730-0x733 / 0x73a-0x73d (`m-than-binh`) | skipped | a separate packet family, not this one |
| Thần Long Hộ Thân Phù reroll (`m-tay-luyen-than-long`) | — | skipped | that panel rerolls an amulet (护身符), part of the amulet system |

All five implemented ops are driven by panels the **mirrored** client ships (`m-cuong-hoa`, `m-da-quy`),
so none of this is dormant-for-the-mirror code.

## Flows `equip-forge.cjs` implements

Packet layouts are at the top of the file; all numbers are in `server/data/equip-forge.json`, which says what
is sourced and what is LOCAL. In short:

- **Tái tạo** (Đá Tẩy Luyện 1002): 50 %, +5 % per lucky stone. Success clears the stars and gives a natural
  (thiên sinh) level of 1-10, never below the old one. A failure costs the materials only; the client's text
  allows the piece to be lost, this server never does that.
- **Số dòng** (Đá Huyền Tinh 9109): one line more, up to six, or the last line lost. **Trị số** (9109): new
  values for the same lines. Both offer the result in S723 and change nothing before C708.
- **Orange**: purple, level 60 or more, ten stars, Đá Chế Tạo-Trang Bị 9168, always succeeds. One legendary
  attribute and a sixth gem socket. 9169 rolls the attribute again.
- **Admin**: `gear-set {orange:true}` (worn gear), `gear-set {set, orange:true}` and `item-add {equip:true, orange:true}`
  give ten stars, five lines and the legendary attribute at their top values (`equip-forge.cjs` `perfect`). They skip
  the level-60 rule; anything already forged is kept.
- **Holes**: Thần Long Thạch 9231 drills 113601 / 113701, Hổ Dực Thạch 9606 drills 119201 / 119401, one hole per
  stone, five at most. These four pieces hold only as many gems as they have holes; gems set earlier count as
  holes. The other stones (9604, 9742, 9743, 9781, 40187) drill gear this build has no slot for, so using one
  only says so.
- **Thẻ Thuộc Tính** 1228: lifts one line of a purple piece to its maximum (the item's own `optMax`, or the LOCAL
  reroll range when the definition has none).

Quality colour (`inventory.qualityOf`): the client asks for purple gear but every wearable of the catalog is
white or green. LOCAL: the colour follows the number of additional attributes, 1-2 blue, 3-4 green, 5 or more
purple, and a legendary attribute is orange; never below the catalog colour.

The record carries the new fields after the hammer block: `flags & 0x08` → `u8 type, i32 val` (orange),
`flags & 0x20` → `u8 holes, u8 holeMax`.

## Flows `equip-upgrade.cjs` implements

`rate` in S720 is a whole percentage: the client prints it followed by "%". The data file keeps rates in
1/100 %, so `sendInfo` divides by 100. The same holds for the engrave op in `tuteng.cjs`.

1. **C700 Info** `u8 op · i16 slot · i32 extra` → **S720** with the op's `rate`, copper `cost`,
   `material`, `count`, `reward 0` and `extra` = the item's current level. Ops 1/3/15/17 and the gem
   op 11 are answered; op 14 belongs to `tuteng.cjs` (which runs first), every other op falls through.
2. **C701 Strengthen** `i16 slot · i32 material · u8 extra(lucky crystals)` → charge copper + Đá Thăng
   Cấp (1004), optionally spend Đá May Mắn (1011) to raise the rate, roll, then:
   - success → `stars` length +1, **S722** `ok 1`;
   - failure below `safeLevel` → level unchanged; at/above `safeLevel` → level −1 unless a Hồn Phù
     (1006) is held (then it is consumed to hold the level), **S722** `ok 0`;
   - re-send the item records + S720 so the panel refreshes.
3. **C703 Reroll** `i16 slot · i32 material · u8 extra` → charge copper + Đá Tinh Luyện (1003), roll a
   fresh `opts` set, **S723 Confirm** (old vs new). **C708 Agree** `u8 3 · i16 slot · u8 yes`: yes writes
   the new `opts`, no keeps the old (materials spent either way, exactly like Đồ Đằng engrave), then
   **S722** + S720.
4. **C704 Innate** / **C717 Ascend**: like strengthen but raise the `innate` / `ascend` byte; a failure
   keeps the level (no drop).
5. **C710 GemInlay** `i16 slot · i32 equipId · i16 gemBagSlot · i32 gemId` → consume one gem from the bag, append
   `{id,type,val}` to `gems` (next free socket), **S722** `ok 1` (free, 100%, per the captured panel
   text "Khảm/ Tách đá quý không mất đồng và Chân khí"). **C711 GemRemove** `i16 slot · i32 equipId ·
   u8 socket` → return the gem to the bag, then clear the socket. With a full bag the gem stays put.
6. **Tiến giới** (level-100 gear to its level-120 counterpart, item id + 100). **C716** `i32 itemId · i16 slot`
   → **S727** `i32 itemId · i16 slot · u8 percent · i32 reward · i32 count`. **C1362** `i16 slot · u8 kind` →
   **S1371** `i16 slot · u8 kind · item record`, the preview. **C717** with 9354 adds 25 % up to 75 %; then
   with 9356 it completes. Needs 10 stars; stars, lines and gems are kept. **S728** `i32 itemId · i16 slot ·
   u8 status`, where status 2 closes the panel. C717 with any other material is the levelled ascend above.

The stat bonuses reach combat through `equip-upgrade.cjs bonuses(role)`, which `gameplay.cjs stats()`
folds into the gear/passive sums the sheet (S380) and self-attr (S113) report, so the enhancement,
gems, opts, innate and ascend are real combat stats, not just tooltip text.

## Local balance (sampled, not captured) — `server/data/equip-upgrade.json`

None of the odds, costs or stat values were captured (the client carries only panel text and the
opcode tables). Every curve is this server's own, flagged LOCAL like the EXP, respawn and Đồ Đằng
engrave rules. Rates are per ten-thousand (the unit `weapon.json` upgrade rows use). Design intent:
**difficulty rises with level** (more material, more copper, lower success) and **the stat gain per
level rises too**.

**Cường hóa** (max +15), indexed by current level:

| level | 0 | 5 | 10 | 14 |
|---|---|---|---|---|
| success | 100% | 65% | 23% | 5% |
| đồng | 2 000 | 48 000 | 330 000 | 1 300 000 |
| Đá Thăng Cấp (1004) | 1 | 4 | 12 | 27 |
| +atk this step (weapon) | 4 | 13 | 38 | 80 |

**Stat gain of Cường hóa follows the item's base stats.** When the definition has any base stat > 0,
each positive stat gains `trunc(base × level × 0.291)`: the client tooltip's own formula (chunk-JDZN5XQZ
`$t`), so what the tooltip shows is what combat uses. The `atkInc`/`defInc`/`hpInc` rows above apply only
to a definition whose base stats are all 0 (no capture yet), by slot: weapons (1-2) attack, clothing
(3-6) defence, every piece HP. Real base stats come from the captured layer, docs/ITEM-STATS-CAPTURE.md.

Failure scheme: below `safeLevel 6` a failure keeps the level; from +6 up a failure drops one level,
unless a **Hồn Phù (1006)** is held, which is consumed to hold the level. **Đá May Mắn (1011)** raises
the rate by +300 (3 %, the figure the client shows) per crystal (C701 `extra` = how many to spend, capped at 10).

**Tẩy luyện**: Đá Tinh Luyện (1003) + 50 000 đồng; rolls 2-5 lines of random types (5 so Bùa May Mắn, which needs five lines of one type, can be reached; see luckycard.cjs) with values scaled
by the item's `limitGrade`. 100% produces a result (no destroy); the player keeps new or old via the
Confirm.

**Khảm ngọc**: free, 100%, up to 5 sockets. The stat of a gem is its own item text, the amounts are LOCAL
(loại N = N × loại 1): 6N01 Hồng Ngọc +30 atk, 6N02 Mã Não +25 def, 6N03 Lam Thủy Tinh +200 hp, 6N04 Phỉ Thúy +10 attack speed,
6N05 Trân Châu +18 dodge, 6N06 Hắc Noãn +18 crit. Loại 7 adds +100 HP each (the client's own figure). Merging:
docs/PROTOCOL-GHEP.md.

**Thiên sinh** (max 10): Đá Dưỡng Thiên (1021); gives crit/dodge/hp per level. **Thăng cấp** (max 5):
Đá Huyền Tinh (9109); a large flat atk/def/hp per level.

### Material substitutions (catalog-honest)

The server consumes only **real catalog item ids**. Two captured ids are **absent** from the local
catalog and are substituted (named in the data file):

- reroll material **Tẩy Luyện Thạch (x.Wash 1002)** → **Đá Tinh Luyện (1003)**;
- the levelled ascend uses **Đá Huyền Tinh (9109)**; the irons 9354 and 9356 drive Tiến giới (flow 6) and
  are sold in Tương Dương at a LOCAL price.

Everything else (Đá Thăng Cấp 1004, Đá May Mắn 1011, Hồn Phù 1006, Đá Dưỡng Thiên 1021, gems
6101-6706) is a real catalog id.

## Trang bị tổ hợp — S1214 Sets (`gameplay/equip-sets.cjs`)

The character panel's star badge (chunk-E7IVD3HZ) lists "[Danh sách trang bị tổ hợp tự động kích hoạt]".
The client owns the five texts and their parameters; the server sends only the counts in **S1214**
(chunk-EPVNXJQC `Sets = 0x4be`, reader `O()`: `u8 n, n × u8 count`). An effect shows "[Đã mở rộng]" at
`g = 12`, otherwise "[Chưa mở rộng  Tiến độ $0/12]" (two spaces, verbatim).

| # | client text (verbatim) | params `[$0,$1,$2]` | counted as (INFERRED) | effect once 12 |
|---|---|---|---|---|
| 0 | Hiệu quả trang bị cùng cấp | 12, 5, 5 | largest group of worn pieces sharing one `limitGrade` | Né tránh +5%, thể lực tối đa +5% |
| 1 | Hiệu quả bộ trang bị Tím | 12, 5, 5 | pieces whose instance colour byte is ≥ 4 (tooltip scale: 4 = #9933fa purple, 5/6 gold) | Bạo kích +5%, Sinh lực +5% |
| 2 | Hiệu quả trang bị đầy sao | 12, 5, 5 | Cường hóa level = strengthen `maxLevel` (15) | Tấn công +5%, Phòng thủ +5% |
| 3 | Hiệu quả trang bị khảm đầy　 | 12, 5, 5 | 5 gems named "(loại N)" with N ≥ 5 | nội lực tối đa +5% |
| 4 | Hiệu quả trang bị đầy thiên sinh | 12, 10, 5 | Thiên sinh level = innate `maxLevel` (the LOCAL top level stands for 100%) | every stat +5%, Sinh lực +10%; attack and move speed excluded |

Only pieces worn in their own slot among **positions 1-12** count (12 = the client's `g`); the original
computes the counts server-side and they were never captured, so the counting rules in the table are
inferred. The percentages apply to the final stats in `stats()`, additively when two effects raise the
same stat. S1214 is pushed at scene-ready and from `sheet()` (every equip, unequip or upgrade ends there),
only when the counts change; a character whose counts are all 0 never gets one, which keeps the pinned
login burst unchanged. Loại 5+ gems for effect 3 come from merging.

## Equip rule (C261)

`inventory.cjs` now mirrors the client's own `Ut()` (chunk-JDZN5XQZ): position 1-19 only (13 特殊, 14 神器,
15/16 玉佩, 17, 18 and 19 included; 0 and 20 are not equipment, 21-24 go through the mount panel);
`limitGrade ≤ level`, refused with notice-table 508 "Trang bị này chỉ dùng cho cấp $0 trở lên."
(volamcm-licensed, the closest original source); a sect-bound piece needs the same sect, or with no sect
the client's gender fallback (parties 1/2/6/7/8 for `sex !== 1`), refused silently (no original text).
Pieces already worn stay worn. A bow or Động Tiêu (kind 2, position 19 in the original S240) sent with
C261 goes to `weapon.use()` instead (docs/ITEM-STATS-CAPTURE.md).

## Admin

`actions.cjs` adds an **`equip-forge`** action: `{ slot, stars?, innate?, ascend?, gems?: [ids], opts?:
[{type,val}] }`. It writes through the module's pure setters (`setStars/setInnate/setAscend/setGems/
setOpts`), so an admin edit is clamped to the same LOCAL caps and can only use real gem ids. It is a
`live` action — `app.cjs refresh()` re-pushes the item records and the sheet, so the edit lands in a
running game.

## Integration notes

- **gameplay.cjs**: construct `equipUpgrade`, chain its `handle` right after `tuteng.handle` (so op 14
  stays with Đồ Đằng), fold `equipUpgrade.bonuses(r)` into `stats()`, export it.
- **codec.cjs**: `...equipUpgradeSizes` (701/703/711 = 7, 704 = 6, 710 = 12, 717 = 10) added to the per-module block.
- **inventory.cjs**: the shared `writeInstanceTail` helper (exported) emits the variable-length
  stars/opts/gems/innate/ascend record; `snapshot`, `body` and `writeItem` call it.
- Everything persists on `role.inventory.slots[]` (plain arrays/objects), so it round-trips through
  the JSON/MySQL checkpoint unchanged.
