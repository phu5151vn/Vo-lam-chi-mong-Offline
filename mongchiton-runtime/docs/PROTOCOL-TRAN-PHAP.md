# Trận pháp (team formations) — `gameplay/formation.cjs`

Build `7c1bebf98598`, chunk-JZXHKH7C and the main.js module "formation".

| packet | body |
|---|---|
| C2280 List | empty → S2290 + S2291 |
| C2281 Use | `u8 formation` |
| S2290 List | `u8 n · n × (u8 formation 1-8, u8 learned)` |
| S2291 State | `u8 formation` in effect for this player, 0 = none. The client forgets it at every scene entry, so it is resent. |
| S2292 Teams | `u8 n · n × (i32 teamId, u8 formation)`, after the team list (C431 → S438) |
| S2293 TeamMp | `u8 n · n × (i32 roleId, i32 mp, i32 maxMp)`, every 2 s in a team |

Books 56001-56008 teach the formations (`role.formations`). Fragments 56101-56108 drop from bosses (LOCAL
weights) and are merged at Lôi Đại Thiết (docs/PROTOCOL-GHEP.md).

| # | condition | effect (client text) |
|---|---|---|
| 1 Lưỡng Nghi | a team of exactly two, married to each other | nội lực, thể lực max +20 % |
| 2 Tam Tài | three members of one sect | sinh lực max +20 % |
| 3 / 4 Hổ Dực / Thái Ất | – | attack / defence +1 % per other member |
| 5 Phong Thỉ | – | crit +1 % per other member; full team: move speed +10 % |
| 6 Lưu Vân | – | dodge +1 % per other member; full team: attack speed +10 |
| 7 Thiên Canh | 7 members | attack, crit +7 %, move speed +10 % |
| 8 Phục Hi | 7 members | defence, dodge +7 %, attack speed +10 |

Members who are offline or in another area do not count (client text). LOCAL: only what the leader has learned
can be used, choosing the active formation again ends it, and it ends when the leadership changes.
