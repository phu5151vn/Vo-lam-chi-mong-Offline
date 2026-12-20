# Bots

Player-like characters that make the world look lived in. Each bot is an ordinary account and
character: it registers at `/lapi/register`, logs in through the portal (`/lapi/login` → ticket →
`/api/login`) and plays over the same binary WebSocket as the browser client. The server does not
treat bots differently: walking is checked against the terrain, combat and drops are the normal
ones, and bots show up in rankings like anyone else.

## What a bot does

- Comes online on a daily rhythm (more in the evening, few at night), for 35–150 minutes at a time.
- Flies (C2041, 1 tpoint) to a map whose monster range suits its level (`world.json` `info.monst`,
  never above the map's `levelLimit`), mostly the best one and sometimes the one below.
- Walks to a monster pack along an A* path on the server's own collision grid (C10061, paced like a
  walking player), then starts the game's auto-hunt (C1120 config + C1121), which fights, drinks
  potions and picks up loot on the server side (`gameplay/auto.cjs`).
- Moves to another pack now and then, revives after a death (C801), and says a short line in scene
  chat (C4, channel 0) only when a human player is in view.
- Between sessions, while offline, gets upkeep through the admin API: free potential points spent,
  sect skills learned for its level, potions and travel money topped up.
- Plays only while a real player is online: the runner polls `GET /admin-api/online` every 30 s, logs the bots
  out a few minutes after the last player leaves, and back in (spread out) when one returns.
- Joins the guild `Bot` (`BOTS_GUILD`), so players can tell bots from people. The first bot founds it.

## Running

The runner must reach the game server as a loopback client: the admin API answers loopback only, and
the portal trusts `X-Real-IP` only from loopback (each bot sends its own value, so the per-IP
registration limit counts each bot like one player). Run it on the same host, or in the same network
namespace as the server's container.

```bash
ADMIN_TOKEN=... BOTS_COUNT=12 node bots/index.cjs
```

| Variable | Default | Meaning |
|---|---|---|
| `ADMIN_TOKEN` | (required) | The server's admin token |
| `BOTS_SERVER` | `http://127.0.0.1:3100` | Game server base URL |
| `BOTS_COUNT` | `12` | Bots to keep (new ones are created up to this number) |
| `BOTS_STATE` | `server/storage/bots.json` | Bot accounts and passwords (mode 0600; keep out of git) |
| `BOTS_GUILD` | `Bot` | Guild every bot joins; empty for none |
| `BOTS_LEVEL_MIN`, `BOTS_LEVEL_MAX` | `10`, `70` | Level range for newly created bots |
| `BOTS_HOST` | `localhost` | `Host` header sent with requests |
| `BOTS_ALWAYS_ON` | | `1`: ignore the daily rhythm (testing) |
| `BOTS_START_SPREAD_S` | `180` | Spread of the first logins, in seconds |
| `BOTS_IDLE_MIN` | `5` | Bots log out this many minutes after the last real player leaves |
| `BOTS_WITHOUT_PLAYERS` | | `1`: play even when no real player is online |
| `BOTS_DEBUG` | | `1`: log the server notices each bot receives |

Lowering `BOTS_COUNT` stops the extra bots but keeps their characters. To remove bots for good,
delete their characters in the admin page and their rows in the state file.

## Files

- `index.cjs`: creation, upkeep and the online/offline schedule.
- `bot.cjs`: one play session (enter, travel, walk, auto-hunt, revive, chat).
- `client.cjs`: HTTP portal login and the WebSocket frame codec.
- `world.cjs`: scenes, collision grids and monster spawns loaded through the server's own modules.
- `admin.cjs`: admin API calls. `data.cjs`: generated names and chat lines.

Tests: `server/tests/bots.test.cjs`.
