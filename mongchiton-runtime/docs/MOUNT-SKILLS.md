# Mount skills

`server/data/mount-skills.json` is the client's table; the texts come from `resolved-data/client-data/skilltip.json`.

| ids | text | here |
|---|---|---|
| 54001-54009 | "Khi cưỡi, chủ nhân có thể tăng …" HP, MP, thể lực, attack, defence, crit, dodge, move, attack speed | only while ridden, `mount-rules.json` `ridePassives` |
| 54010-54012 | "Khi chiến đấu giúp chủ nhân: phục hồi SL / NL / TL" | while the mount is out as thú trợ chiến, every `fightRegenMs`, `fightRegen` |
| 54013-54016 | "… tăng lực công / phòng / bạo kích / né tránh" | while it is out, `fightPassives` |
| 54017-54022 | "Khi chiến đấu làm đối thủ: giảm lực công / phòng / bạo kích / né tránh / tốc độ di chuyển / tốc độ tấn công" | a debuff for 5 s, `mount-debuffs.cjs`, `fightDebuffs` |
| 54023-54027 | "… trúng độc, mất NL, mất TL, bị định thân, bị đánh lui" | damage every second, 10 % of the target's NL / TL, 1.5 s stun, two tiles back |
| 55001-55007 | active skills of the fighting mount | `mount-combat.cjs` |

The client gives no numbers, so every amount is LOCAL (`base + perGrade × mount level`).

The debuffs roll after a blow of the owner that the target survives, while the mount is out: 5 % + 0.1 % per mount
level, then 8 s (stun 20 s) before that skill rolls again. Monsters have no crit, dodge, NL or TL, so 54019, 54020,
54024 and 54025 work on players only.

Skill books (items 54001-54027): a double click teaches the skill to the ridden mount ("Khi cưỡi") or the fighting
one (the rest), else to the first mount; at most `maxSkills`, no duplicates.

Admin (`/admin/`, tab Thú cưỡi → Kỹ năng thú): action `mount-skills` with `{ mountId, skills: [ids] }` (at most
`maxSkills`; the game panel draws the first eight) or `{ mountId, preset: 'ride' | 'fight' }`. A preset also grows the
mount to the maximum and puts it to that use. Picked skills (`skillsPicked`) survive "Nuôi tối đa".

Growth steps always succeed (S1351 shows 100 %), so lucky stones and Tiến Cấp Phù are not charged.
