# Hồn Hoàn (soul ring): `gameplay/hon-hoan.cjs`

Client build `29ee050459b0` only; the default build has no panel and never sends these packets, and the server
opens the feature (S1190 id 2166) and sells the materials only with `CLIENT_BUILD=29ee050459b0`. Panel and reader:
`chunk-V25OWYHH.js`; sends: plugin `honhoan` in `main.js`. Numbers: `server/data/hon-hoan.json`.

| packet | body |
|---|---|
| C3160 Open, C3162 Up | empty |
| C3163 Break | `u8 guard` |
| C3164 Pick | `i32 skill, u8 on` |
| C3165 Move | put in: `i16 bag slot, u8 9, i16 cell`; take out: `i16 cell, u8 2, i16 0` |
| C3166 Unlock | `i16 cell` |
| S3161 State | `i32 who` (**-1** for the player's own), `u8 open, i32 lv, i32 needUp, i32 skillLv, i32 needBreak, i32 needGuard`, `f64` crit, dodge, attack, defence, `u8 n · n × (i16 cell, u8 open, i32 unlock cost, i32 level that opens it, u8 has, [item record])`, `i32 picked skill` |

- **Level**: 1 Hồn Nguyên Đơn (742025) a level up to 100. Going from x9 to the next ten is a breakthrough: 1 Đột Phá
  Hồn Lực (742026); a failure takes 1-9 levels unless Linh Phách Hộ Thể (742027) is ticked.
- **Hồn Cốt cells**: 1-4 open at level 30 / 60 / 90 / 100, 5-6 with Hồn Cốt Khải Giới (742030). A huân chương or ấn
  goes in; Hồn Cốt Tinh Phách (742029) takes it out again.
- **Hồn Vực Chi Uy**: skills 80200317-80200320, lit at 10 / 40 / 70 / 100. The first three clear bad effects on a
  timer. The fourth rides a blow: strip the target's good effects, throw it off its mount, or clear one's own bad ones.

**LOCAL**: material counts, the 60 % breakthrough rate, the stats per level, and 2 % less damage per medal. The client
says that a medal gives its resistance to skills, but no table of those resistances exists.

**Not implemented**: skill 80200320 also names a knock-out, ignoring invincibility and Thần Vực Chi Uy, without
their rules. Those outcomes do nothing.

Admin action `hon-hoan` `{ lv }` / `{ clear: true }`. Tests: `hon-hoan.test.cjs`, `newer-build.test.cjs`.
