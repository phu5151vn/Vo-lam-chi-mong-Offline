# Auto quest ("Tự làm nhiệm vụ")

A switch in the quest tracker that makes the character accept, do and hand in main (type 1) and side
(type 2) quests by itself. Everything here is LOCAL: the original server has no such packets.

## Where it comes from

The original client already contains a quest runner, "Tự chơi" (`main.js`, `function oK`), which only the
chat command `/tuchoi` reached. It walks, talks, fights and hands in using S321 alone, so it stopped at
quests S321 does not explain: an item to buy (4061 Mua Thuốc), a horse to catch (4172), a place to reach,
an objective without coordinates, or a target far from the printed spot. We keep that runner and replace
only its "what next" decision.

| Part | File |
|---|---|
| Next step of a quest, buying, monsters and items to prefer | `server/src/gameplay/auto-quest.cjs` |
| Decision, go/buy/catch steps, giving up, the switch (browser code) | `server/src/client/auto-quest.js` |
| Call sites in `main.js`, the Treo máy panel and `npc.css` | `aq-*` in `server/src/client-patches.cjs` |

`CLIENT_PATCHES=0` or `CLIENT_READABLE=0` removes the switch; the server part then stays idle.

## Protocol

C 62001 Ask: `i32 taskId, u8 op`

| op | meaning |
|---|---|
| 0 | what is the next step of this quest? Answered with S 62002 |
| 1 | buy the missing count of the current item. Needs the seller within the normal shop range |
| 2 | the runner is off (`taskId` ignored) |

S 62002 Step: `i32 taskId, u8 act, i32 sceneId, i16 x, i16 y, i32 id`

| act | meaning | id |
|---|---|---|
| 0 | cannot be done automatically; the client skips the quest | |
| 1 | kill: a spawn tile of the wanted monster | cfgId |
| 2 | go to the point | |
| 3 | buy: a tile near the seller | npcId |
| 4 | catch a wild horse | entity id |
| 5 | nothing to look up (talk, hand in, or acceptable) | |

The server never acts on its own: buying uses the same code as C267 (range, price, stock, bag space), and
catching uses the ordinary client action. For a quest not yet accepted, act 0 also means one of its
objectives cannot be finished, so it is not taken. Today that is 601 and 602 (no NPC sells the hammers);
`auto-quest.test.cjs` checks that every other main and side quest objective has a step.

While the runner is on (`ws.autoQuest`), auto-battle attacks quest monsters first and picks up the quest
items they drop even if "Nhặt vật phẩm nhiệm vụ" is not ticked. The saved settings do not change.

## Behaviour in the client

- The runner stops on a click on the scene, a movement key, stopping auto-battle by hand, or a relog. The switch follows it.
- A quest is left alone for 10 minutes after 3 deaths, 8 minutes without progress, 3 failed trips, or 6
  attempts at a buy/catch/go step. A notice says why.
- With no quest left for the character's level it hunts at the level-appropriate spot until one opens.
- Mobile: the same switch is in the quest card. The "Tự chơi" button starts it unless daily or weekly
  quests are chosen in the Treo máy panel, where "Làm nhiệm vụ chính tuyến & phụ tuyến" now works too.
- Quests that need a group, dungeons, guild, daily and weekly quests are not covered.
