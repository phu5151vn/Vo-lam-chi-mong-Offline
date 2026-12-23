# Nhận quà (event window)

Code: `server/src/gameplay/gift-events.cjs`, events in `server/data/gift-events.json`.
Client: plugin `gift` in `main.js`, window and readers in `chunk-L4MXJWED.js` (29ee050459b0) and `chunk-HGOYDMSI.js` (7c1bebf98598). The packets are the same.

The icon in the event bar shows while S1190 holds an open feature with an id of 1..100. NPC function 1002 opens the same window.

| Packet | Body |
| --- | --- |
| C1240 List | i32 tab |
| C1241 Info | i32 event; 9100000 is the Giftcode tab |
| C1242 Claim | i32 event, i32 choice, i32 order |
| C1243 Quote | i32 event, i32 item |
| C1244 Buy | i32 event, i32 item, i32 count |
| C1245 SkillPill | i32 skill |
| C1246 NpcClaim | i32 npc, i32 function |
| S1260 List | i32 tab, str text, u16 n {i32 event, str name, u8 new}, u16 n {i32 event, i32 npc} |
| S1261 Info | i32 event, u16 n contents, then the sections below |
| S1262 Quote | i32 event, i32 item, i32 price, u8 money, str name, i32 big icon, str effect |
| S1263 Buy | i32 item, u8 ok, u8 money (2 locked), i32 count |
| S1264 SkillPill | u8 n {i32 skill, str name, i32 icon, u16 level} |
| S1265 Dots | u16 n i32 event |

An S1261 content is i32 event, u8 view, str text, then by view:

- 3 (one prize) and 9 (choose one): awards, i32 order, str button. `choice` in C1242 is 3, or the chosen item id.
- 10 (shop): i32 item, str name, i32 big icon, str button. The button sends C1243.
- 51: text only. 62: awards only. 60 and 61: the "Đua TOP" race, not used.
- 64 (code): i32 id, str text, str how, str time text, u32 start, u32 end, u32 now, u8 claimed, str hours, awards.

Awards: u8 n {i32 item, i32 count, str name, i32 icon, u8 bound}. Items -1 and -2 are copper and TPoint.

Sections, each optional but in this order: u8 1 + u32 start, end, now (countdown); u16 n {u16 content, u8 award, i32 hours};
u16 n {u16 content, i32 function, u8 state (0 wait, 1 ready, 2 taken), i32 current, i32 need}; u16 n {u16 content, i32 shop row};
u16 n {u16 content, str code to show}; u16 n {u16 content, u32 claimed at}.

A code is redeemed by C541 in `welfare.cjs`; S556 makes the window ask C1241 9100000 again.

## Rules

State: `role.giftEvents = { day: { key, kills, gold, n }, week: { key, kills, n } }`, Vietnam days, weeks from Monday.
All events, goals and prices are LOCAL. The token 9121 Vàng Hoạt Động and its purpose are original.
