# Chat, inspect, hotbar and hunting spot (builds 7c1bebf98598 and 29ee050459b0)

Layouts were read from the client's writers and readers. Server code: `gameplay/chat.cjs`,
`gameplay/inspect.cjs`, `gameplay/gameplay.cjs`.

## Chat

| packet | body |
|---|---|
| C4 | `u8 channel, str text` (channels 0 and 1) |
| C390 | `u8 channel, str targetName, str text` (channels 2, 3, 4, 6) |
| S108 | `u8 channel, u32 fromId, str fromName, str text` |
| S400 | `u8 channel, u8 flags, u32 fromId, str fromName, u32 toId, str toName, str text` (whisper) |

Channels: 0 nearby (same place key), 1 world, 2 whisper, 3 team, 4 guild, 6 horn. A horn costs one Loa Nhỏ
(1012) and needs level 50. Players on the receiver's blacklist are not heard.

## Looking at a player

- C1500 `i32 id [, u8 rank]` -> S1510. Order: `i32 id, str name, u16 level, u8 party, str guild, str spouse,
  f64 exp, f64 expNeed, i32 qi, qiMax, hp, maxHp, mp, mpMax, pp, ppMax, atk, def, crit, dodge, u16 attackSpeed,
  u16 moveSpeed, f64 kungfu, f64 kungfuMax, u16 meridian, u16 meridianMax, i32 achieve, achieveMax, prestige,
  body, u8 n x {u8 kind, i32 avatar}, u8 n x item record, u8 n x u8 set count, u32 pages, u8 flag, u8 away,
  f64 seen`, then for a married player wearing the jade in slot 16 `str husband, str wife, f64 at`.
  `flag` is a picture id (0 none, kept 0), `away` 0 online or 1 offline, `seen` the last logout in ms (0: online or never seen).
- Client build 29ee050459b0 always reads the couple block (an empty husband means none) and then
  `u32 pagesHi, i64 hp, maxHp, atk, def, u8 lianti on, u8 lianti level, u8 lianti %, i32 ring`. The base build gets no tail.
- After S1510, because the window clears them with it: S1213 `u32 id, 4 x (i32 warpaint %, i32 other %)`, S1512
  `u32 id, u8 n x (u8 row, u8 source, u8 tier, u8 condition, i32 % x 100)` and, newer build only, S1513 `u32 id`,
  sources `u8 n x (i32 points, i32 cap)`, items `u8 n x (i32 id, used, limit, points)`, `i32 old`, per item `i32 min, max`,
  `u8 n x u8` hidden attribute on, `i32 sets, i32 sets in all`, per hidden attribute `i32 up, down, need`. The numbers are
  those of the character's own panel (small-panels.cjs `details`, `potential`). `need` is 0, which hides the ticket counts.

- C2947 `u32 id` -> S2948 `u32 id, u16 level, i32 hp, maxHp, mp, mpMax, pp, ppMax`: the target frame.
- S1210 carries the guild name, the spouse name and the achievement points of the player's own sheet.

### The extra tabs (`gameplay/inspect-pages.cjs`)

`pages` and `pagesHi` say which tabs are open: bit `page` of the pair. C1501 `u8 page, i32 id, u32 arg` asks for one, at most
every 250 ms; a tab is kept for 30 s. The answer is S1511 `u8 page, u32 id, body`, except where noted. A page that cannot be
shown gets one notice.

| page | tab | answer |
|---|---|---|
| 1 | Thú cưỡi | `i32 ride, i32 fight`, S360, `u8 has`, then S1350, S1771 and S1354 without their mount id (newer: `u8, str, u8, 4 x i32` combined skills before S1354 and `u8 has [i32 id, str name, i32 avatar, u8 quality, f64 end]` skin at the end); arg = mount |
| 2 / 3 / 4 / 5 | Kinh Mạch, Rèn Luyện, Cảnh Giới, Đan Điền | S752 / S757 / S755 / S754; arg = config version held, 0 makes S750 go first |
| 6 / 7 / 8 | Dịch Cân, Độc Cô, Giáng Long | S774, manual 2 / 3 / 1 |
| 9 / 10 / 11 | Ám Khí, Cung, Ống Tiêu | S783 / S787 / S791 |
| 12 | Chiến Hồn | asked with C2792 |
| 13 | Thần Khí | S3115 (S3117 first, once a connection) |
| 14 / 15 / 16 / 18 / 21 / 22 | Tẩy Tủy, Cửu Dương, Thần Chiếu, Cửu Âm, Lục Mạch, Phi Long | S774, manual 4 / 5 / 6 / 7 / 10 / 25 |
| 17 | Tử Hà | `u8 grade, u8 flags, i32 runs` |
| 20 | Thái Huyền | `i32 grade, str name, 5 x i32, str text, u8, u8, u8 rows, str tip` |
| 24 | Ngũ Hành | S3121 |
| 26 / 29 / 30 / 32 / 33 / 34 | Tu Hành, Bát Quái, Kim Chung Tráo, Bắc Minh, Sinh Tử Phù, Ngũ Hình | S55702 / S53902 / S55602 / S56102 / S73502 / S54302; arg = book or row (not 29) |
| 27 | Lục Long | `6 x i32` worn, S3150 (S3156 first, once) |
| 28 | Hồn Hoàn | S3161 |
| 31 | Thất Thương Quyền | `u8 grade, u8 flags, i32 exp, i32 attack` |
| 35 / 37 | Hoàng Đạo, Bàn Quay | `12 x i32` worn (S74277 first, once) |
| 36 | Thiên Phú | S58252, S58302 |
| 38 | Vương Giả | `12 x i32` worn, `u8 n x (i32 item, u8 on)` (S74277 first, once) |

Page 23 (Tinh Linh) has no system here and stays closed. The base build knows pages 1-12 only. Tabs of a level (the client
checks it) are open for everyone; 10, 11, 13, 24, 26-28 and 35-38 only for a character that has something there (LOCAL).
The bodies are written from a copy of the character without its bag, so looking changes nothing and shows no bag counts;
page 13 alone counts the Hiên Viên pieces of the bag, which are its collection.

## Hotbar and skill levels

- C1403 `i16 bagSlot, u8 barSlot` puts an item on the hotbar (bag slot 0 clears it) -> S1404 `u8 10, 10 x {u8
  kind, i32 id}` with kind 0 empty, 1 skill, 2 item. Item slots are kept in `role.quickBar`.
- C1402 `i32 skill` -> S1405 `i32 skill`.
- S1406 `u8 n, n x {i32 skill, u16 levels}`: levels other systems add on top of the learned one. Sent with S211, and
  after any stat change that alters the sums (`gameplay.cjs append`).

## Hunting spot

C1140 (empty) -> S1141 `i32 scene, i16 x, i16 y, i32 monster, u16 level, str name`: the strongest pack not
above the character's level that this server spawns. Scene 0 means "fight where you stand".

## Local rules

Crit, dodge and blindness use the LOCAL formula in `server/data/combat-rules.json`, as do the EXP and chân khí
of Ngồi Thiền. A rating of 0 gives a chance of 0. Prices under `prices` in `server/data/local-shop-items.json` are LOCAL.
