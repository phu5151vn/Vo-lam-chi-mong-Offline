# Rèn Luyện (Lianti): system 5 of the character window's tab group (build 7c1bebf98598)

Server: `gameplay/lianti.cjs`, data `server/data/lianti.json` (its `_source` says what is sourced and what is
LOCAL). Client readers: chunk-R36NKMCD `D` (config), `B` (state), `r` (result); panel m-ren-luyen-D4O5S5ZC.

| packet | body |
|---|---|
| C740 | `u8 system=5, u32 version` -> S750 and S757 |
| C745 | `u8 act, i32 value`; act 1 feed, 2 upgrade, 3 upgrade with Bồ Đề Đơn thần kỳ |
| S750 | `u8 5, u32 version, u8 n`, n x level, `i32 luckyGoal, i32 itemMagic, u8 magicMinRealm, i32 itemAdvanced, u8 n x {i32 id, str name, i32 icon}` |
| level | `u8 id, str name, str desc, str descTupo, 10 x i32 value, i32 itemId, i32 itemCount, i32 luckyMin, i32 foodId, str foodName, i32 foodCount, str foodMap, str foodMonster, str "scene,x,y", i32 prob (1/10000)` |
| S757 | `u8 realm, i32 used, i32 lucky, 10 x i32 value` |
| S758 | `u8 5, u8 act, u8 status (0 fail, 1 ok, 2 refused), i32 realm, i32 lucky` |

The ten values: sinh lực, nội lực, thể lực, công, phòng, tốc đánh, chạy, phản đòn %, giảm đòn %, tỷ lệ ám khí. The
last is 0 in every realm, which hides its bar.

Flow: eat `foodCount` of the realm's food (panel button or double click in the bag), then spend Bồ Đề Đơn (1222) to
try for the next realm. A failure adds blessing; 900 points guarantee the rise. From realm 4 one Bồ Đề Đơn thần kỳ
(9113) replaces the whole cost. Realm names, foods, monsters and maps are the original ones (texts of items
30501-30508). The amounts, rates, drop chance and the Tương Dương prices of 1222 and 9113 are LOCAL.
