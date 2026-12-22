# Khóa rương (bag lock) — `gameplay/bag-lock.cjs`

Build `7c1bebf98598`, chunk-XLMYXBDA and the main.js module "bagpass".

| packet | body |
|---|---|
| C2240 Set | `str password · str again` |
| C2241 Change | `str old · str new · str again`; an empty new password removes the lock |
| C2242 Open | `str password` |
| C2243 Lock | empty |
| C2244 Forget | `u8` 0 ask, 1 start, 2 cancel |
| S2260 State | `u8 has · u8 unlocked · u8 done` (1 set, 2 changed, 3 removed, 4 opened, 0 nothing) |
| S2261 Forget | `i32 seconds left`, −1 = not started |

The client fixes 4-10 characters and the three-day reset. LOCAL: the lock closes again at every login; five wrong
passwords block tries for ten minutes; while locked it refuses discard (262), sell (268), release mount (353),
stall listing (2120), roses (399), guild donation (467, 1804) and putting items, money or mounts into a trade
(870 ops 4, 6, 7). `role.bagLock` holds a scrypt hash, never the password.
