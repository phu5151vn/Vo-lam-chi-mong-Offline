# Chat, inspect, hotbar and hunting spot (build 7c1bebf98598)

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
  `pages` is a bit mask of extra tabs; it is 0, so C1501 is never needed and only gets a notice.
- C2947 `u32 id` -> S2948 `u32 id, u16 level, i32 hp, maxHp, mp, mpMax, pp, ppMax`: the target frame.
- S1210 carries the guild name, the spouse name and the achievement points of the player's own sheet.

## Hotbar and skill levels

- C1403 `i16 bagSlot, u8 barSlot` puts an item on the hotbar (bag slot 0 clears it) -> S1404 `u8 10, 10 x {u8
  kind, i32 id}` with kind 0 empty, 1 skill, 2 item. Item slots are kept in `role.quickBar`.
- C1402 `i32 skill` -> S1405 `i32 skill`.
- S1406 `u8 n, n x {i32 skill, u16 levels}`: levels other systems add on top of the learned one.

## Hunting spot

C1140 (empty) -> S1141 `i32 scene, i16 x, i16 y, i32 monster, u16 level, str name`: the strongest pack not
above the character's level that this server spawns. Scene 0 means "fight where you stand".

## Local rules

Crit, dodge and blindness use the LOCAL formula in `server/data/combat-rules.json`, as do the EXP and chân khí
of Ngồi Thiền. A rating of 0 gives a chance of 0. Prices under `prices` in `server/data/local-shop-items.json` are LOCAL.
