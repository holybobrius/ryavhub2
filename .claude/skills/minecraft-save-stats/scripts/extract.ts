/**
 * Builds a save statistics JSON (the format the stats upload modal accepts,
 * see features/saves/model/saveStatisticsFileSchema.ts) from a Minecraft world folder.
 *
 * Usage (from the repo root, so `@/lib/db` and .env resolve):
 *   bun .claude/skills/minecraft-save-stats/scripts/extract.ts <worldDir> <out.json>
 *
 * <worldDir> is any folder that contains the world's `stats/` (and ideally
 * `advancements/`) directory, searched recursively. Nicks come from
 * users.mc_uuid -> users.mc_name in the DB (read-only).
 */
import {
  existsSync,
  readdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from "fs";
import { join } from "path";

import { db } from "@/lib/db";
import { saveStatisticsFileSchema } from "@/features/saves/model/saveStatisticsFileSchema";

type Counter = Record<string, number>;

interface PlayerStats {
  uuid: string;
  nick: string | null;
  mined: Counter;
  crafted: Counter;
  used: Counter;
  custom: Counter; // normalized to modern ids: "mob_kills", "play_one_minute", ...
  achievements: number | null;
}

// Pre-1.13 stats use camelCase "stat.*" keys; map them onto 1.13+ custom ids.
const LEGACY_CUSTOM: Record<string, string> = {
  "stat.mobKills": "mob_kills",
  "stat.deaths": "deaths",
  "stat.damageTaken": "damage_taken",
  "stat.damageDealt": "damage_dealt",
  "stat.animalsBred": "animals_bred",
  "stat.tradedWithVillager": "traded_with_villager",
  "stat.playerKills": "player_kills",
  "stat.itemEnchanted": "enchant_item",
  "stat.sleepInBed": "sleep_in_bed",
  "stat.fishCaught": "fish_caught",
  "stat.playOneMinute": "play_one_minute",
};

// "used" counts every right-click with an item. Builder only wants placed
// blocks, so tools, weapons, food and other non-block items are excluded.
// Approximation: there is no "blocks placed" stat in vanilla Minecraft.
const NON_BLOCK =
  /(pickaxe|shovel|_sword|_axe|_hoe|fishing_rod|^bow$|crossbow|trident|shield|bucket|flint_and_steel|shears|on_a_stick|ender_pearl|ender_eye|potion|bottle|book|_boat|minecart|spawn_egg|cooked_|bread|baked_potato|^potato$|^carrot$|apple|melon_slice|beef|porkchop|mutton|chicken|rabbit|^cod$|^salmon$|tropical_fish|pufferfish|rotten_flesh|spider_eye|chorus_fruit|dried_kelp$|cookie|pie|stew|soup|^egg$|snowball|firework|bone_meal|^string$|painting|item_frame|armor_stand|^wheat_seeds$|lead$|name_tag|elytra|totem)/;

// Same idea for modded items. Tested only against ids with a mod namespace
// ("create:wrench"), so vanilla worlds are counted by NON_BLOCK alone.
const MODDED_NON_BLOCK =
  /(portable_drill|jackhammer|wrench|_wand$|_tool$|toolbox|_knife$|_hatchet$|magicbane|_berry$|_berries$|_seeds$|^tconstruct:(cleaver|sword|mattock|dagger|hand_axe|broad_axe|scythe|kama|excavator|sledge_hammer|vein_hammer|longbow)$)/;

const [worldArg, outArg] = process.argv.slice(2);
if (!worldArg || !outArg) {
  console.error("usage: extract.ts <worldDir> <out.json>");
  process.exit(1);
}

const statsDir = findDir(worldArg, "stats");
if (!statsDir) {
  console.error(`no stats/ directory under ${worldArg}`);
  process.exit(1);
}
const advDir = findDir(worldArg, "advancements");

const users = await db.users.findMany({
  select: { mc_uuid: true, mc_name: true },
});
const nickByUuid = new Map(
  users
    .filter((u) => u.mc_uuid.trim())
    .map((u) => [u.mc_uuid.toLowerCase(), u.mc_name]),
);

const players: PlayerStats[] = readdirSync(statsDir)
  .filter((f) => f.endsWith(".json"))
  .map((f) => {
    const uuid = f.replace(/\.json$/, "").toLowerCase();
    const raw = JSON.parse(readFileSync(join(statsDir, f), "utf8"));
    const p = raw.stats ? parseModern(raw.stats) : parseLegacy(raw);
    if (p.achievements === null && advDir)
      p.achievements = countAdvancements(join(advDir, f));
    return { uuid, nick: nickByUuid.get(uuid) ?? null, ...p };
  });

const warnings: string[] = [];
for (const p of players.filter((p) => !p.nick)) {
  warnings.push(`UUID ${p.uuid} не найден в users.mc_uuid, игрок пропущен`);
}
const known = players.filter(
  (p): p is PlayerStats & { nick: string } => p.nick !== null,
);

const total = (fn: (p: PlayerStats) => number | undefined) => {
  const values = players.map(fn).filter((v): v is number => v !== undefined);
  return values.length ? values.reduce((a, b) => a + b, 0) : undefined;
};
const sum = (c: Counter) => Object.values(c).reduce((a, b) => a + b, 0);
const placed = (c: Counter) =>
  Object.entries(c)
    .filter(
      ([id]) =>
        !NON_BLOCK.test(id) && !(id.includes(":") && MODDED_NON_BLOCK.test(id)),
    )
    .reduce((a, [, v]) => a + v, 0);
const minutes = (p: PlayerStats) =>
  Math.round((p.custom.play_one_minute ?? 0) / 1200);

const general = (
  [
    ["common_blocks_mined", total((p) => sum(p.mined))],
    ["common_mobs_killed", total((p) => p.custom.mob_kills)],
    ["common_items_crafted", total((p) => sum(p.crafted))],
    ["common_nights_slept", total((p) => p.custom.sleep_in_bed)],
  ] as const
)
  .filter(([key, value]) => {
    if (value === undefined)
      warnings.push(
        `general.${key}: стата нет ни у одного игрока, запись пропущена`,
      );
    return value !== undefined;
  })
  .map(([key, value]) => ({ key, value: value as number }));

const AWARDS: [string, (p: PlayerStats) => number | undefined][] = [
  ["miner", (p) => sum(p.mined)],
  ["executioner", (p) => p.custom.mob_kills],
  ["unlucky", (p) => p.custom.deaths],
  ["punchbag", (p) => p.custom.damage_taken],
  ["breeder", (p) => p.custom.animals_bred],
  ["craftsman", (p) => sum(p.crafted)],
  ["merchant", (p) => p.custom.traded_with_villager],
  ["berserk", (p) => p.custom.damage_dealt],
  ["duelist", (p) => p.custom.player_kills],
  ["enchanter", (p) => p.custom.enchant_item],
  ["sleeper", (p) => p.custom.sleep_in_bed],
  ["fisher", (p) => p.custom.fish_caught],
  ["builder", (p) => placed(p.used)],
  ["achiever", (p) => p.achievements ?? undefined],
  ["nolife", minutes],
];

const awards = AWARDS.map(([key, fn]) => {
  const ranked = known
    .map((p) => ({ nick: p.nick, value: fn(p) ?? 0 }))
    .sort((a, b) => b.value - a.value);
  const top = ranked[0];
  if (!top || top.value <= 0) return { key, leader: null };
  const tied = ranked.filter((r) => r.value === top.value);
  if (tied.length > 1) {
    warnings.push(
      `${key}: ничья ${tied.map((t) => t.nick).join(", ")} (${top.value}), взят первый`,
    );
  }
  if (top.value >= 2147483647)
    warnings.push(`${key}: ${top.value} = INT_MAX, счётчик переполнен`);
  return { key, leader: { nick: top.nick, value: top.value } };
});

const time = {
  players: known
    .map((p) => ({ nick: p.nick, minutes: minutes(p) }))
    .sort((a, b) => b.minutes - a.minutes),
};

const result = { general, awards, time };
const check = saveStatisticsFileSchema.safeParse(result);
if (!check.success) {
  console.error(
    "результат не проходит saveStatisticsFileSchema:",
    check.error.issues,
  );
  process.exit(1);
}

writeFileSync(outArg, JSON.stringify(result, null, 2) + "\n");
process.stdout.write(`written ${outArg}: ${known.length} players
`);
for (const w of warnings)
  process.stdout.write(`WARN ${w}
`);
process.exit(0);

// --- helpers ---------------------------------------------------------------

function findDir(root: string, name: string): string | null {
  if (!existsSync(root)) return null;
  const queue = [root];
  while (queue.length) {
    const dir = queue.shift()!;
    for (const entry of readdirSync(dir)) {
      const full = join(dir, entry);
      if (!statSync(full).isDirectory()) continue;
      if (entry === name) return full;
      queue.push(full);
    }
  }
  return null;
}

function stripNs(id: string) {
  return id.replace(/^minecraft[:.]/, "");
}

function normalize(counter: Record<string, number> | undefined): Counter {
  const out: Counter = {};
  for (const [k, v] of Object.entries(counter ?? {})) out[stripNs(k)] = v;
  return out;
}

// 1.13+: { stats: { "minecraft:mined": {...}, "minecraft:custom": {...} } }
function parseModern(stats: Record<string, Record<string, number>>) {
  const custom = normalize(stats["minecraft:custom"]);
  // 1.17 renamed play_one_minute (which was always ticks) to play_time.
  if (custom.play_time !== undefined && custom.play_one_minute === undefined) {
    custom.play_one_minute = custom.play_time;
  }
  return {
    mined: normalize(stats["minecraft:mined"]),
    crafted: normalize(stats["minecraft:crafted"]),
    used: normalize(stats["minecraft:used"]),
    custom,
    achievements: null as number | null,
  };
}

// <=1.12: flat { "stat.mineBlock.minecraft.stone": 5, "achievement.mineWood": 1, ... }
function parseLegacy(raw: Record<string, unknown>) {
  const mined: Counter = {};
  const crafted: Counter = {};
  const used: Counter = {};
  const custom: Counter = {};
  let achievements = 0;
  let hasAchievements = false;

  for (const [key, val] of Object.entries(raw)) {
    const value =
      typeof val === "number" ? val : ((val as { value?: number })?.value ?? 0);
    const prefixed = (prefix: string, target: Counter) => {
      if (!key.startsWith(prefix)) return false;
      const id = stripNs(key.slice(prefix.length));
      target[id] = (target[id] ?? 0) + value;
      return true;
    };
    if (prefixed("stat.mineBlock.", mined)) continue;
    if (prefixed("stat.craftItem.", crafted)) continue;
    if (prefixed("stat.useItem.", used)) continue;
    if (key.startsWith("achievement.")) {
      hasAchievements = true;
      if (value > 0) achievements++;
      continue;
    }
    if (LEGACY_CUSTOM[key]) custom[LEGACY_CUSTOM[key]] = value;
  }

  return {
    mined,
    crafted,
    used,
    custom,
    achievements: hasAchievements ? achievements : null,
  };
}

// Advancements file: { "minecraft:story/mine_stone": { done: true, ... }, "DataVersion": n }.
// Recipe unlocks are advancements too; they are not achievements, so skip them.
// Mods do not always keep them under "recipes/" (Supplementaries uses "recipe/",
// Comforts uses no folder), hence the extra check for the recipe criterion.
function countAdvancements(file: string): number | null {
  if (!existsSync(file)) return null;
  const data = JSON.parse(readFileSync(file, "utf8")) as Record<
    string,
    { done?: boolean; criteria?: Record<string, string> }
  >;
  return Object.entries(data).filter(
    ([k, v]) =>
      v?.done &&
      !/recipes?\//.test(k) &&
      !("has_the_recipe" in (v.criteria ?? {})),
  ).length;
}
