# Vận tiêu (escort runs)

Module: `server/src/gameplay/escort.cjs`, numbers: `server/data/escort.json`, tests: `server/tests/escort.test.cjs`. Client: plugin
`partytask` in `main.js`, readers in `chunk-XNBLGO5T.js`, panel `m-van-tieu-*.js`. Both client builds use the same packets.

## Packets

`goods` is u8 n x {i32 item, i32 count, str name, i32 icon}. `npc` is {i32 id, str name, i32 scene, str scene name, i16 x, i16 y}.

| Id | Direction | Body |
| --- | --- | --- |
| 1040 Carts | C | u8 kind (1 own, 2 guild) |
| 1041 Accept | C | u8 kind, i32 cart, i32 destination scene |
| 1042 InviteAnswer | C | u8 |
| 1043 Switch | C | u8: 1 leaves the own run or dungeon for the guild's |
| 1044 Reward | C | empty; asks for 1065 |
| 1045 Deliver | C | i32 item chosen |
| 1046 Cancel | C | empty |
| 1047 UpgradeInfo | C | empty |
| 1048 Rename | C | i32 cart, str name |
| 1049 Upgrade | C | empty |
| 1060 Carts | S | u8 kind, u8 n x {u8 enable, i32 id, str name, i32 hp, i32 recover a minute, i32 speed (px/s), i32 punish, u8 m x {i32 scene, u16 level, str name}, u16 level, f64 deposit, i32 contribution needed, i32 contribution, f64 EXP, i32 chân khí, f64 copper, goods}, u8 runs left, u8 Võ Lâm Lệnh |
| 1061 Invite | S | str leader, i32 scene, f64 EXP, i32 chân khí, f64 copper, goods, u16 seconds |
| 1062 Confirm | S | u8 (1 on an own run, 2 in a dungeon) |
| 1063 State | S | u8 type, u8 status (0, 10 running, 13 failed), i32 receiving NPC, i32 scene, i32 seconds left, u8 can take own, u8 can take guild, i32 cart, u8 can hand in, u8 owner, npc receiver, npc giver |
| 1064 Teleport | S | u8 ok, u8 seconds |
| 1065 Reward | S | i32 contribution, f64 EXP, i32 chân khí, f64 copper, goods, u8 Võ Lâm Lệnh |
| 1066 Bar | S | u8 state (1 running, 2 failed); 0 (cart left behind) adds u16 minutes, u16 range, i16 x, i16 y, i32 scene, i32 seconds |
| 1067 UpgradeInfo | S | u8 n x {u8 enable, i32 id, str own name, str name, i32 hp, i32 recover, i32 speed, f64 copper, goods}; a row's price leads to the next cart |
| 1068 Cart | S | u8 1, u32 entity, i32 scene, str name, str owner, i16 x, i16 y; or u8 0 |
| 1069 Result | S | u8 op (1 accept, 2 deliver, 3 cancel, 4 rename, 5 upgrade), u8 ok |

The client ignores the whole plugin, guild flags included, until it has one 1063, so it is sent at every login. It adds the rows of
NPC 1643 (giver) and of the receiver to their S320 menus itself.

## A run

Hàn Nã Sơn (1643, Tương Dương) gives it at level 25: a cart, a destination, 30 minutes. The deposit is paid at once. The cart is an S103 record of
kind 4 with the model of cfgId 26001-26009, which the client draws with name and bar and cannot target. It follows its owner over walkable ground
with S105 at its own speed. When he walks through a portal with the cart beside him it comes along. When he is more than 25
tiles away or in another map it stays, S1066 state 0 counts down, and the run fails when he does not come back.

On the way bandits attack: ordinary monsters near the player's level, scaled up to it when the catalog has none that high. They strike the cart as
long as no player holds their attention. At zero hit points, at the end of the time or on giving up the run fails: the deposit is gone, contribution
drops by `punish`, and a guild run costs the treasury one token. In front of the receiver the player chooses one item and gets
everything in one step, with the deposit. Võ Lâm Lệnh doubles it.

Players from level 50 get carts above Đích Lô as kind 3 on maps that allow PK, unless they are in the owner's guild, and may hit
them under the ordinary PK rules, five carts a day.

A guild run is taken by the leader. Members online get 1061; whoever accepts is brought to the cart after five seconds and collects a
reward of his own at the end, also after the leader has handed in, until the time is over.

State: `role.escort = { day, self, guild, robs, run }`; the owner's run carries the cart's place and hit points, so a relog or a restart
puts it back. The guild keeps `cart` (level) and `cartNames`. `role.escorts` counts finished runs.

## LOCAL

From the client: the giver, the three maps with route pictures, the carts, level 25, 30 minutes, the penalties, the robbing rules and the choice of
one item. Everything else in `escort.json` is LOCAL: the receiving NPCs, all figures of the carts, rewards, upgrade costs, three own runs and one guild
run a day, bandits, distances and the five minutes of absence.
