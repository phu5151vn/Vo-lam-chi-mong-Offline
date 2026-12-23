# Nhiệm Vụ Ngày / Nhiệm Vụ Tuần (looping quests)

Quests 3002 (day, 20 rings) and 3001 (week, 200 rings) of Trưởng Lão, NPC 1724 in Tương Dương (20002).
Code: `server/src/gameplay/loop-task.cjs`, the provider hooks in `gameplay/tasks.cjs`, numbers in `server/data/loop-task.json`.
Client: plugin `looptask` in `main.js`, opcodes and readers in `chunk-2VQ6R7QO.js` (build 29ee050459b0). The packets are the same on 7c1bebf98598.

## Packets

| Packet | Body | Answer |
| --- | --- | --- |
| C1940 Complete | i32 npc, i32 task, i16 slot, i32 mount, u8 quick | S324 (act 3) |
| C1941 Easier | i32 task | S321, S1960, S322 |
| C1942 Richer | i32 task | S321, S1960, S322 |
| C1943 Today | empty | S1961 |
| S1960 State | i32 task, u8 type, u16 done, u16 max, u8 flags, u8 difficulty, u8 bonus, i32 zhenqi, i32 milestone exp, i32 milestone zhenqi, i32 item, i32 horse | |
| S1961 Today | u8 n {i32 task, str name, u16 done, u16 max}, u8 n {str dungeon, u16 used, u16 max, i32 npc}, str next boss time, u8 n {str boss} | |

- C1940 is the hand-in of every quest of type 3, 5 and 6. The client never sends C304 for these, so the "Tuần hoàn" quests 2100-2119 need it as well.
- `quick` = 1 hands in an unfinished ring from anywhere (`npc` 0) for 5 Thưởng Phạt Lệnh. Only the two loops accept it.
- `slot` and `mount` carry what the player picked for a collect or catch ring.
- S1960 flags: 1 taken, 2 the horse must not be in use. It must arrive before S322 and S324: the pop-up reads it.
- The target itself is an ordinary S321 definition (objective kind 1 kill, 3 collect, 8 catch).

## Rules

- Accept, progress and give-up are C302, S322 and C305, as for any quest. A new ring picks a monster pack on a field map that can be walked to from Tương Dương, at most 2 levels above the player.
- State: `role.tasks.loops[id] = { key, done, quit, last }` and `role.tasks.active[id].ring`. The key is the Vietnam day or the Monday week.
- Rings 10 and 20 (day) and 100 and 200 (week) add a milestone reward. The last one is lost when a ring was given up.
- Original: the limits, the milestone rings, the token 1014, its costs, the difficulty and reward degrees. LOCAL: targets, counts, reward sizes.
