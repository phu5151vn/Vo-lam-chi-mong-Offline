# Đổi phái (change sect): `gameplay/doi-phai.cjs`

Client build `29ee050459b0` only. Panels, ids and readers: `chunk-G3EORUUW.js`. Numbers: `server/data/party-change.json`.

| packet | body |
|---|---|
| C3021 PartyChange | `u8 party` |
| C3023 PartyEquipInfo, C3025 PartyEquipChange | `i16 slot, i32 id, u8 party` |
| S3020 PartyChangeOpen | `u8 current, u8 n · n × (u8 party, u8 open)`; opens the panel |
| S3022 PartyChangeResult | `u8 ok, u8 party`; ok closes the panel |
| S3024 PartyEquipInfo | `i16 slot, i32 id, u8 party, i32 next, i32 material, i32 count, u32 copper, u16 rate` (per 10000); `next` 0 = no conversion |
| S3026 PartyEquipResult | `u8 ok` |

Parties: 1 Thiếu Lâm, 2 Toàn Chân, 3 Cổ Mộ, 4 Đào Hoa, 5 Bạch Đà, 6 Minh Giáo. 5 and 6 stay closed: the skill catalog has
nothing for them. The client shows at most three open sects.

- **Change sect**: the client never asks for its list, so a double click on Bùa Đổi Môn Phái (900054) sends S3020. The
  change spends one, and each learned sect skill becomes the target sect's skill of the same required level and mode
  (LOCAL mapping) with its level and hotbar slot.
- **Convert gear**: function 62 of Lôi Đại Thiết (NPC 1708, `data/npc-menus.cjs`, newer build only). Sect gear from level
  60 becomes the same piece of the other sect: same position, level and place in the catalog, id + 10 per sect
  (101511 → 101521). Forge data stays. It costs 1 Chuyển Chức Huyền Thiết (40826) and 100,000 đồng.

**LOCAL**: the token id, which sects are open, cost and rate of the conversion.

Admin action `sect` `{ party }`. Tests: `doi-phai.test.cjs`, `newer-build.test.cjs`.
