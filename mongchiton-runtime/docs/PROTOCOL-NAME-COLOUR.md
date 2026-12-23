# Thẻ Sắc Danh (coloured chat name)

Module `server/src/gameplay/name-colour.cjs`. Both client builds (plugin `tenmau`). The card is the captured item 991402, sold in the mall.

| Packet | Body |
| --- | --- |
| C2771 | `u8 colour (1-8), u8 card` (1 spends a card for 7 more days, 0 changes the colour while it lasts) |
| S2770 | `u8 open, u8 colour, u32 seconds left, i32 buff icon, u32 cards in the bag` |

Using the card from the bag opens the panel and spends nothing. Colours: Kim Hoàng, Hồng Liên, Thanh Lam, Lục Bích, Tử Điện, Chu Sa,
Băng Tuyết, Cầu Vồng.

Other players see the colour in the chat only: S108 has an optional tail `u8 gm, u8 tint`, S400 carries the tint in bits 3-6 of `flags`.
`chat.cjs` takes it from `tint(role)`. The characters in the scene have no such field.

State: `role.nameColour {color, until}`. Tests: `server/tests/name-colour.test.cjs`.
