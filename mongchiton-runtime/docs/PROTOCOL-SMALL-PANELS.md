# Small panels

Requests of the client that no larger system owns. Modules: `gameplay/small-panels.cjs` (wire tables in its head
comment), `gameplay/death-report.cjs`, `gameplay/rates.cjs`. "Newer" means client build `29ee050459b0` only.

| Packets | What it is | Rules (LOCAL unless said) |
|---|---|---|
| C9 / S119 | Leave to character choice or log out. Without the answer the client waits 8 s and says the server is slow | Refused while a fight with a player is on |
| C271 / S254 | Which worn special weapon (slots 17, 18, 99, 14, 52, the client's order) the character shows | Saved as `role.weaponLook`; `appearance.cjs` draws it |
| C630 / S617 | Explains an effect: kind, what it does, how to end it, who put it | Only control effects, damage over time and effects from someone else |
| C806 / S819 | "Who auto-targeting skips or prefers" (newer) | Kept per character; the client applies it |
| C808 / S809 | "Dò thám": where an enemy is | Only someone on the enemy list, online |
| C1192 / S1191 | Head picture of a player | |
| C1661 / S1662 | An item linked in chat | The item as its owner has it now |
| C3190 / S3191 | "Công bố tỷ lệ" (newer): JSON read from the data files the systems roll with | |
| S839 | "Nguyên nhân tử trận" (newer): last blows, sources, effects | 20 s window, 8 blows, 5 sources |
| S1213, S1215, S1216 | Percentages by source, potential points by source (S1216 newer) | Looked at every 2 s, sent when changed |

The death report hears blows from the S109 each player receives (`gameplay.cjs` wraps `send`), so a new damage source
needs no extra call. The client has no source code for the newer percentages (medals, books, Hồn Hoàn): they are
reported under source 3, "thân thể".

Tests: `server/tests/small-panels.test.cjs`.
