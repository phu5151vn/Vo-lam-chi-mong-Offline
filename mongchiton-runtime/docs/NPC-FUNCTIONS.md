# NPC function rows and the Thủ Khố depot

## Why function NPCs did nothing

When you click an NPC, the client asks with C300 and draws whatever S320 returns. S320 carries three lists: function rows, quest rows and transfer rows. Before this change the server always sent an empty function list, so NPCs such as Thủ Khố, Cường Hóa, Ghép and Đá Quý showed only their greeting and "Rời khỏi". The shop NPCs were never affected: the merchant handler answers them with its own shop menu.

## S320 layout (chunk-2VQ6R7QO `pe()`)

```
i32 npcId, i32 bigIcon, i32 shopType
u8 n   funcs  { i32 id, str name, u8 kind }   kind 1 = shop, 2 = transfer, 0 = plain function
u8 n   tasks  { i32 id, u8 state }
u8 n   trans  { ... }
u8 face, u8 shopNeed
```

Clicking a function row emits the client event `npc:function` with the row id. The client opens the matching panel itself.

## Where the rows come from (`server/src/data/npc-menus.cjs`)

1. `resolved-data/captured/npc-menus.json` holds menus captured from the original server. A captured NPC gets its real rows, and if the real menu had none, it gets none.
   - Only plain function rows (kind 0) are sent.
   - Shop rows (kind 1) and transfer rows (kind 2) stay in the file but are not sent, because those flows are answered elsewhere.
2. `server/data/npc-functions.json` is the hand-built LOCAL fallback, used only for NPCs that have not been captured yet.

### Capturing the real menus

There is no static file to download: the CDN carries no NPC data. The original server sends the menu only in its S320 reply to C300, which the client sends when a logged-in character clicks an NPC. The capture follows the same pattern as the item-definition capture (docs/ITEM-STATS-CAPTURE.md).

1. Build the paste file:

   ```
   node server/scripts/import-npc-menus.cjs bundle --out npc-capture-paste.js
   ```

   This fills in the NPC ids of every captured scene.
2. Log in to the original game in your own tab and stand in a city.
3. Press F12 to open DevTools, go to the Console, paste the whole file and press Enter.
   - From then on, every NPC you click is recorded.
   - `__npcMenuCapture.start()` sends C300, the same request a click sends, to every NPC of the current scene, one per 1.5 s. It sends nothing else.
4. NPCs the server ignores, probably because they are too far away, are listed as `silent`. Walk closer, or go to another city, and run `start()` again; results add up.
5. Call `__npcMenuCapture.download()`.
6. Import the downloaded file:

   ```
   node server/scripts/import-npc-menus.cjs import npc-menu-capture-<date>.json
   ```

   The raw frames are re-parsed strictly. Quest rows are dropped, and nothing about the server, account or character is written.
7. Run `node server/scripts/import-npc-menus.cjs report` to see what was captured. Then restart the server and commit `resolved-data/captured/npc-menus.json`.

The paste file and the downloaded captures are gitignored.

## The local table (`server/data/npc-functions.json`, LOCAL fallback)

The original server's table that maps NPCs to functions was never captured. Each row pairs a captured NPC, as it appears in `resolved-data/scene`, with the client's own function id for the panel that its nickname names:

| NPC | Scene | Function |
| --- | --- | --- |
| 1080 Lý Thủ Tài (Thủ Khố) | 20002 | 8 depot |
| 1732 Thủ Khố | 20002 | 8 depot |
| 1709 Phạm Xảo Tượng (Cường Hóa) | 20002 | 6 forge |
| 1708 Lôi Đại Thiết (Ghép) | 20002 | 5 synth |
| 1731 Hòa Trác (Đá Quý) | 20002 | 19 gem |

The function ids come from the client: 8 from chunk-E7EFUOWM `a`, and 5, 6, 19 and 23 from chunk-XO7GRDPU `N`. `npc-functions.test.cjs` checks every row against the scene data and that id set.

Coverage on the server:

- Forge: strengthen, reroll, innate, gem inlay/remove and ascend are handled by `equip-upgrade.cjs`.
- Ghép (C713) and gem merge (C709): `synthesis.cjs`, [PROTOCOL-GHEP.md](PROTOCOL-GHEP.md).
- Lôi Đại Thiết also has 62 "Đổi môn phái trang bị" with client build `29ee050459b0` only (`npc-menus.cjs`,
  [PROTOCOL-DOI-PHAI.md](PROTOCOL-DOI-PHAI.md)).

These NPCs have no row yet:

- Thần Y Tẩy Điểm (function 15, attribute reset; the server has no in-game reset);
- the pet trainer, Xá Lợi Phù, Tiêu Đầu and the activity envoys.

## Thủ Khố depot (`server/src/gameplay/depot.cjs`)

The wire format was read from the client's depot store, `main.js` `sy` and chunk-E7EFUOWM.

| Packet | Body | Meaning |
| --- | --- | --- |
| C1480 Open | — | answered with S1470, S1471 (flag 1 = replace) and S1474 |
| C1481 Move | `i16 from, u8 mode, i16 to` | mode 3 stores from the bag, or arranges between depot slots; mode 2 fetches to the bag; `to` 0 means any free slot |
| C1482 Sort | — | merges plain stacks and packs slots from 1000 |
| C1483 Expand | — | adds one page of 30, up to 20 pages |
| C1484 Copper | `u8 mode, f64 amount` | 1 saves, 2 takes |
| C1485–C1487 | | mount depot: not implemented. The client gets its own text "Hệ thống chưa hỗ trợ tính năng này!", and C1487 gets empty lists |
| S1470 State | `u8 pages, u8 maxPages, f64 copper, i32 costId, i32 costCount, u8 mountSlots, u8 mountMax, i32 mountCostId, i32 mountCostCount` | |
| S1471 List | `u8 flags, u16 n, n × item record` | same record as the bag's S241 |
| S1474 Mounts | `u8 n, u8 n` | |

Depot slots are numbered 1000 + page × 30 + i. The depot is stored on the role as `role.depot = { pages, copper, slots }`.

In the client:

- to store an item, use "Chọn nhanh" and then click a bag item, or move a bag item onto a depot slot;
- to fetch an item, use "Chọn nhanh" and click a depot item, or use the item menu.

LOCAL rules:

- expansion is free (State cost is item 900013 × 0);
- only plain stacks merge; an item with forge state stays one instance;
- moving onto an occupied slot swaps the two items;
- a move that cannot fit leaves the item where it was.

## Stamina (thể lực) regeneration (`movement/jump.cjs`, LOCAL)

A Khinh công jump (Shift + left click) costs 20 PP. PP never refilled, so after a few jumps the client refused with "Thể lực không đủ, không thể nhảy". PP now refills on the ground by 1% of max per second, and at least 5 per second. S822 is sent only when the value changes.

## Tương Dương function rows with a backend

Each module's header comment holds the packet layouts and lists which rules are sourced and which are LOCAL.

| NPC (function) | Packets | Module | LOCAL parts |
|---|---|---|---|
| Thu Hương (1007 Đổi tên) | C2245 → S2262 | `gameplay/rename.cjs` | one Thẻ Đổi Tên per rename, 2–12 characters, unique names, kept old name reserved |
| Thu thập đồ cổ (17) | C1100 → S1101/S1102 | `gameplay/shouji.cjs` | 25 % drop of a needed good from its named monster, set grade = level needed, points split evenly |
| Trò Quả Thông (18), items 3003–3006, 3011–3015, 3100–3300 | C260 → S1308/S1305, C1108–C1118 → S1300–S1312 | `gameplay/twitchgift.cjs` | prize pools and weights, hammer success rates, +10 % attribute step capped at 5× |
| Ngự Sứ (22 Tàng Long Đàm) | C1592 → transfer to 20037 | `gameplay/tasks.cjs` | open at any time; the siege itself is docs/PROTOCOL-CONG-THANH.md |
| Lục Tiểu Phụng (56 Thích Khách, 57 Tiền Trang Ngầm) | C1944–C1950 → S1962–S1967 | `gameplay/cisha.cjs` | [PROTOCOL-THICH-KHACH.md](PROTOCOL-THICH-KHACH.md) |
| Sứ Giả Mê Cung 1740 (24 Nhận thưởng) | C658 → notice | `gameplay/instances.cjs` `bonus` | stands on the last floor of Mê Cung; 30 000 EXP once per won run |
| Lock boxes 7004, 9180, 9221, 9222 | C260 → S1300, C1109–C1112 → S1301/S1302/S1306 | `gameplay/lock-boxes.cjs` | prize pools and weights (`data/lock-boxes.json`) |
| Settings, tutorial, bug report | C590–C592 → S595–S598 | `gameplay/client-prefs.cjs` | tutorial below level 20 only; reports go to `bug-reports.jsonl` next to `STATE_FILE` |
| Thời hạn đổi thưởng (1002) | C1240 → S1260 | `gameplay/gameplay.cjs` | empty list: the only captured events are over |

Still refused with a "chưa mở" notice: C1115 and C1119, the answers of two windows (S1307 / S1313) that this server never opens.

Items: Bó Hoa Hồng 7003 opens into 10 of each rose 1201–1206. Loa Nhỏ 1012 is spent by chat channel 6 (the client's "Loa"), heard by the whole server, level 50. The 1-hour Chân Khí x2 (1102, doubles Bế Quan chân khí) and Exp Thú Cưỡi x2 (1103), Liên Trảm Đơn 1111 (the kill-chain window lasts the 30-minute buff), Võ Lâm Lệnh 80000 (7 days: doubled Bế Quan EXP and chân khí, free world travel) and Ảo Ảnh Phù 990501 (3 days, a trail the client draws for buff 990501) are buffs in `gameplay/item-buffs.cjs`. Võ Lâm Lệnh's other perks (extra dungeon entries, doubled escort and dungeon rewards) are not applied.
