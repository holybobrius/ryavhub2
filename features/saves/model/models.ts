export const AWARD_KEYS = [
  "miner",
  "executioner",
  "unlucky",
  "punchbag",
  "breeder",
  "craftsman",
  "merchant",
  "berserk",
  "duelist",
  "enchanter",
  "sleeper",
  "fisher",
  "builder",
  "achiever",
  "nolife",
  "animal_lover",
  "common_blocks_mined",
  "common_mobs_killed",
  "common_items_crafted",
  "common_nights_slept",
] as const;

export type AwardKey = (typeof AWARD_KEYS)[number];

export type AwardIcon =
  | "bed"
  | "bow"
  | "clock_06"
  | "crafting_table_top"
  | "emerald"
  | "enchanted_book"
  | "experience_bottle"
  | "fishing_rod"
  | "instant_damage"
  | "pickaxe"
  | "rotten_flesh"
  | "scaffolding_top"
  | "scull"
  | "strength"
  | "wheat";

export type SaveUserAward = {
  key: AwardKey;
  title: string;
  description?: string;
  icon: AwardIcon;
};

export type SaveCommonAward = {
  key: AwardKey;
  title: string;
  icon: AwardIcon;
};

export type SaveUserAwardItem = {
  awardKey: AwardKey;
  value: number;
  userId: number;
  userName: string;
  userMcUuid: string;
  saveId: number;
};

export type SaveCommonAwardItem = {
  awardKey: AwardKey;
  value: number;
  saveId: number;
};

export type SaveStatistics = {
  userAwards: SaveUserAwardItem[];
  timePlayed: {
    minutes: number;
    userId: number;
  };
  commonStatistics: {
    key: AwardKey;
    value: number;
  };
};

export interface SaveListItem {
  id: number;
  name: string;
  imageUrl: string;
  year: number;
  version?: string | null;
  size?: string | null;
  downloadUrl?: string | null;
}

export type SavePlayTimeItem = {
  minutes: number;
  userId: number;
  saveId: number;
};

export interface Save {
  id: number;
  name: string;
  images: string[];
  year: number;
  version?: string | null;
  size?: string | null;
  downloadUrl?: string | null;
  statistics: {
    userAwards: SaveUserAwardItem[];
    playTime: SavePlayTimeItem[];
    commonAwards: SaveCommonAwardItem[];
  } | null;
}
