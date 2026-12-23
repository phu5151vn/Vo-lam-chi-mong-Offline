# Bàn quay may mắn (the lucky wheel): `gameplay/yuanpan.cjs`

Client build `29ee050459b0` only. Window and readers `Q`, `$`, `z`: `chunk-VHO53SYQ.js`. It gives the medals of the Bàn
Quay and Hoàng Đạo sheets ([PROTOCOL-MEDALS.md](PROTOCOL-MEDALS.md)). Numbers: `server/data/yuanpan.json`.

| packet | body |
|---|---|
| C3180 Open | `i32 -1` |
| C3182 Spin | `u8 mode` (0 spin, 1 once more) |
| C3184 Claim | empty |
| S3181 Info | `i32` unused, `u8 waiting, i32 slot` (-1 none), `i32 landed item`, `u8 n · n × (i32 item, u8 owned)`, `i32 stone, i32 have, i32 respin stone, i32 have, u8 respin cost, u8 spin cost` |
| S3183 Spin | `u8 ok, u8 mode, i32 slot, i32 landed item` |
| S3185 Claim | `u8 ok, i32 item` |

The client opens the window on **every** S3181, so nothing is sent at login.

- **Two wheels** of twelve medals: Bàn Quay Tinh Thạch (9953) for the Bàn Quay medals, Bàn Quay Hoàng Đạo (722245) for
  the Hoàng Đạo ones. A double click on a stone opens its wheel; while a medal waits, the window stays on its wheel.
- **A turn** costs one stone and leaves a medal waiting. "Once more" costs one Bàn Quay Ma Thạch (9955) and never lands on
  the medal just refused, unless it is the only one left.
- **An owned medal is never rolled**: worn, in the bag, the depot, an unclaimed mail or a Hồn Cốt. With all twelve owned
  a turn is refused and no stone is spent.
- **Claim** puts the medal in the bag. A full bag keeps it waiting.
- The three stones are sold in Tương Dương and dropped by bosses.

**LOCAL**: the weights, that 722245 turns this same window, the stones' prices and drop chances.

State: `role.yuanpan = { stone, prize }`; anything else, such as a save of the older module, starts clean. Admin action
`yuanpan` `{ stone?, prize? }` / `{ clear: true }`. Tests: `medals.test.cjs`, `yuanpan.test.cjs`,
`newbuild-modules.spawn.test.cjs`.
