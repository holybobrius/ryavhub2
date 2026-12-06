---
name: minecraft-save-stats
description: Build the save statistics JSON (general / awards / time.players, the format the stats upload modal accepts) from a Minecraft world save: a .zip archive or an unpacked world folder. Use when the user gives a Minecraft save/world archive and wants the statistics JSON for ryavhub.
---

# Minecraft save → statistics JSON

Produces the file that `features/saves/model/saveStatisticsFileSchema.ts` validates and that the
"Добавить статистику" modal uploads. The work is done by `scripts/extract.ts`. These steps wrap it.

## Steps

1. **Unpack only what is needed.** World archives are hundreds of MB, almost all of it `region/*.mca`.
   Only the per-player stats and advancements are read. Treat the archive as untrusted: unpack into
   a new, empty folder in the scratchpad and never run anything from inside it.

   ```bash
   OUT="<scratchpad>/<save-name>-in"; mkdir -p "$OUT"
   unzip -l "<archive.zip>" | grep -E '/(stats|advancements)/' | head   # see the root folder name
   unzip -oq "<archive.zip>" '*stats/*' '*advancements/*' -d "$OUT"
   ```

   If a pattern matches nothing (old saves have no `advancements/`), `unzip` complains about that
   pattern but still extracts the rest. That is fine.

2. **Run the extractor from the repo root**, so the `@/` alias and `.env` (the DB URL) resolve:

   ```bash
   bun .claude/skills/minecraft-save-stats/scripts/extract.ts "$OUT" "C:/Users/<user>/Downloads/save-stats-<name>.json"
   ```

   It finds `stats/` recursively, maps UUID → nick through `users.mc_uuid` → `users.mc_name`
   (read-only query), validates the result with `saveStatisticsFileSchema` and writes the file.
   It does not contact Mojang or any other outside service.

3. **Relay every `WARN` line to the user.** Do not resolve them silently:
   - a UUID missing from `users`: that player is dropped from the file. Ask whether to add the user
     or leave them out.
   - a tie: the first player is taken, because the schema allows one leader per award.
   - `INT_MAX` (2147483647): the Minecraft counter overflowed and the real value is unknown.
   - a `general.*` stat absent for everyone: the entry is omitted rather than written as 0.
     Missing data is not zero.

4. Name the output `save-stats-<name>.json` (`atm10`, `yama6`, `aoe`, …) in the user's Downloads,
   unless they say otherwise.

## How each value is computed

| Field | Source (1.13+ `stats/<uuid>.json`) |
|---|---|
| `common_blocks_mined` / `miner` | sum of `minecraft:mined` |
| `common_items_crafted` / `craftsman` | sum of `minecraft:crafted` |
| `common_mobs_killed` / `executioner` | `custom:mob_kills` |
| `common_nights_slept` / `sleeper` | `custom:sleep_in_bed` |
| `unlucky` | `custom:deaths` |
| `punchbag` / `berserk` | `custom:damage_taken` / `custom:damage_dealt` |
| `breeder` | `custom:animals_bred` |
| `merchant` | `custom:traded_with_villager` |
| `duelist` | `custom:player_kills` |
| `enchanter` | `custom:enchant_item` |
| `fisher` | `custom:fish_caught` |
| `achiever` | completed advancements in `advancements/<uuid>.json`, excluding `recipes/*` |
| `nolife`, `time.players[].minutes` | `custom:play_one_minute` (ticks, despite the name) / 1200, rounded |
| `builder` | sum of `minecraft:used` minus tools, weapons, food and other non-block items (**approximation**) |

General stats are sums over **all** players in `stats/`, including UUIDs not found in the DB.
An award with no player above 0 gets `leader: null`, which the UI shows as an empty card.

## Known limits

- **`builder` is approximate.** Vanilla Minecraft has no "blocks placed" stat, only `used`, which
  counts every right-click with any item. The script filters non-block items with the `NON_BLOCK`
  regex. On Яма 6 it gives 47 121 against 47 692 in the reference file (−1.2%), with the same leader.
  The exact block list behind the reference is unknown.
- **Pre-1.13 saves** (flat `stat.mineBlock.minecraft.stone` keys, `achievement.*` instead of
  advancements) are handled by `parseLegacy`, but **that path has not been checked against a real
  old save**. On the first one, sanity-check the numbers and say that it was not verified.
- 1.17+ renamed `play_one_minute` to `play_time`. Both are read.

## Verified against

- Яма 6 (1.13.1): output matches `save-stats-yama6.json` exactly, except the `builder` value above.
