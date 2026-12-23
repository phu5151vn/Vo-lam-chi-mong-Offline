# Trợ Chiến

Source: the `trochien` plugin of `main.js`, with ids and readers in `chunk-APETKZ5O.js` (`29ee050459b0`) and
`chunk-5CCUKVRP.js` (`7c1bebf98598`). Both builds use the same packets. Server: `server/src/gameplay/assistant.cjs`,
`server/data/assistant.json`, tests `server/tests/assistant.test.cjs`.

## How a run works

The server plays; the client only walks and loads scenes. A run is `ws.trochien`, a list of phases stepped four times
a second. It uses what a player has: `auto.cjs` for fighting (anchored on the current target), `S1135` to walk,
`instances.begin` / `advance` / `exit`, the ordinary transfer and `C801` to revive.

A run is never saved. A logout, a crash or a restart ends it, and the usual login rules apply (a character in a dungeon
wakes up at its way in). It also ends when the player presses Dừng, switches auto-battle off (`C1121` 0), changes map
or leaves the dungeon, after more than 5 deaths, when a target cannot be fought for 120 s, or when a step throws.
Stopping inside a dungeon leaves the player in the copy to finish it by hand.

## Tabs

| tab | mode | state |
|---|---|---|
| Phó bản | 1 | works: chosen dungeons, difficulty, number of runs; gate to gate, bonus NPC, then the next one |
| Train quái | 2 | works: up to 5 spots or own bookmarks; next spot after 60 s without monsters |
| Săn lùng | 5 | only Boss: one kill in each verified lair of the player's level; the other four say "Chưa mở" |
| Nhật Trình | 7 | works for Phó bản then Train; Thu Lộc, Vận tiêu and Nhiệm vụ show "Chưa mở" |
| Hộ Pháp | 11 | works: 1 tu vi per running minute, three daily tasks and a gift |
| Tổng quát, Hiển thị, Chiến Báo | | saved with the character; the support-skill boxes are those of the auto window |
| Vận tiêu, Nhiệm vụ | 3, 8 | closed until a module registers a runner (below) |
| Truy kích, Ân Oán, Hành Trang, Sát Trận | 4, 9, 10, 12 | closed: `enabled` 0, which the client words as "tạm đóng" |
| Gói | | never sold: `S50664` with `on` 0 hides the tab |

"Tự sửa trang bị bằng đồng", "Tự nhận thưởng Bế Quan", "Tự nâng mạch" and "Thủ Hộ" would need the server and are not
built: saving them switches them back off with a notice. "Tự nhận lời mời đội" is stored but does nothing.

## Client → server

| id | body |
|---|---|
| 50611 / 50615 / 50627 / 50643 | empty: open Phó bản / stop / settings / last report |
| 50613 | `u8 use roses, u8 accept team, u8 n × i32 dungeonId, u8 level` and, newer build only, `u8 1, n × u8 runs` |
| 50617 | `i32 hash` of the catalog the client holds |
| 50619 | `u8 n × {i32 scene, i32 monster (0 = bookmark), i16 x, i16 y}` |
| 50621, 50633, 50639, 50649, 50655, 50663, 50685, 50689, 50693, 50697 | empty: open a tab |
| 50623 | `i32 cart, i32 scene, i32 reward` |
| 50625 | `u8 section` + data: 0 `i32 flags, u8 n × i32 skill`; 1 as 50613; 2 as 50619; 3 as 50623; 4 as 50635; 14 as 50657; 5-13 and 15 one `i32` (5 săn lùng, 6 display, 7 thu lộc, 8 nhật trình, 9 nhiệm vụ, 10 ân oán, 11 hành trang, 12 pair / flower, 13 treasure notices, 15 intro seen) |
| 50629 | `u8 1` save this place, or `u8 2, i32 scene, i16 x, i16 y` remove |
| 50635 / 50637 | `u8 priority, u8 n × {i16 from, i16 to}` / `u8 1, str name` or `u8 op, i32 roleId` |
| 50641 / 50651 / 50687 | `i32 flags` |
| 50647 / 50661 | empty |
| 50657 / 50659 | `i32 flags, i16 radius, str leader` / `u8 op` + `str` (1, 2) or `i32` (3) |
| 50665 / 50691 / 50695 / 50699 | `u8, i32, i32` / `u8, i32` / `u8, i32` / `u8` task 0-2 or 3 gift |

## Server → client

`status` is `u8 running, u8 mode, u8 state, i32 target, str text, i16 done, i16 planned`.

| id | body |
|---|---|
| 50612 | `u8 enabled, u8 follower, u8 roses, u8 accept, u16 n × {i32 id, i32 map, str name, i16 level, i16 entered, i16 max, u8 open, str days, u8 order}, status, u8 level, u8 k × {str name, u16 levelMin}` |
| 50614 | `status` |
| 50618 | `u8 enabled, i32 minutes, u8 max spots, i16 switch seconds, u8 n × spot, i32 hash, u8 full` (1: `u16 n × {i32 scene, str name, i16 level}, u16 n × {i32 scene, i32 monster, str name, i16 level, i16 count, u8 suggested}`) `, u8 n × {i32 scene, i16 x, i16 y, str map}, status` |
| 50626 | `i32 flags, u8 n × i32 skill, i32 display, i32 treasure, i32 bits, u8 Hộ Pháp level, str title, u8 free, str until, str text, u8 intro seen` |
| 50640 | `u8 enabled, i32 flags, 5 × {str next, i16 alive}, status` |
| 50644 | `u8 has` (0 ends) `, u8 new, u8 mode, str mode name, str start, i32 seconds, f64 exp, i32 copper, i32 sold copper, i32 kills, i32 elites, i32 bosses, i32 players, i32 deaths, i16 runs, str reason, u8 n × {i32 item, str name, u8 quality, i32 count}, i32 assists, i16 streak, i32 sold, i32 repairs, i32 repair cost, i32 repairs unpaid` |
| 50650 | `u8 enabled, i32 flags, u8 n × {i32 flag, str name, u8 state, str note}, i32 score, i32 max, u8 n × activity, u8 n × award, i32 thu lộc flags, u8 n × source, status`; states: 0 waiting, 1 running, 2 done, 3 skipped, 4 off |
| 50664 | `u8 on, u8 tier, 4 × i32, u8 packs, u8 features, str message, u8 ok` |
| 50698 | `u8 enabled, u8 level, str title, i32 exp, i32 level start, i32 next level, i32 minutes, i32 minutes max, u8 n × {u8 level, str text, u8 open}, u8 n × {u8 type, str title, i32 progress, i32 target, i32 exp, i32 copper, u8 claimed}, u8 gift claimed, i32 gift exp, i32 item, str name, i32 count` |

The bodies of the closed tabs (50622, 50634, 50656, 50686, 50690, 50694, 50648) are written empty in `closed`.

## Connecting another system

`register(mode, runner)` opens Vận tiêu (3) or Nhiệm vụ (8), both the tab and the Nhật Trình step:

- `panel(ws, packetId, status)` sends the tab, ending with `status(w)`.
- `phase(ws, body)` returns an error text or `{flag, planned, step(ws, run), end?, killed?, died?, owns?}`. `step` returns
  `true` when the work is over. `flag` is `STEP.vanTieu` (4) or `STEP.nhiemVu` (8). `body` is the body of `C50623` /
  `C50687`, and is absent when Nhật Trình starts it. A phase that changes maps itself returns `true` from `owns()`.
- `tools` (`go`, `fight`, `walk`, `foes`, `nearest`, `say`, `stuck`, `calm`, `finish`) are what the built-in phases use.

## LOCAL rules

Everything is free, where the original sold packs for Tpoint. Moving to another map costs 1000 copper. Training lasts
240 minutes per run, 360 from Hộ Pháp level 3 and 500 from level 5; level 7 travels for free. The Hộ Pháp thresholds,
titles after the first, tasks and rewards, the death limit and the boss level limits are in `assistant.json`. From the
client: the 60 s switch, 5 spots, 1 tu vi per minute, 10 levels and the daily change at 0:00 (Vietnam time).
