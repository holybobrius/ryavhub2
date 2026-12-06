import { SaveCommonAward, SaveUserAward } from "./models";

export const saveUserAwards: SaveUserAward[] = [
  {
    key: "miner",
    title: "Шахтер",
    description: "Больше всех добыл блоков",
    icon: "pickaxe",
  },
  {
    key: "executioner",
    title: "Палач",
    description: "Больше всех убил мобов",
    icon: "rotten_flesh",
  },
  {
    key: "unlucky",
    title: "Невезучий",
    description: "Чаще всех видел экран смерти",
    icon: "scull",
  },
  {
    key: "punchbag",
    title: "Терпила",
    description: "Больше всех получил урона",
    icon: "instant_damage",
  },
  {
    key: "breeder",
    title: "Животновод",
    description: "Больше всех развёл животных",
    icon: "wheat",
  },
  {
    key: "craftsman",
    title: "Мастеровой",
    description: "Главный по верстаку",
    icon: "crafting_table_top",
  },
  {
    key: "merchant",
    title: "Купец",
    description: "Больше всех торговал с жителями",
    icon: "emerald",
  },
  {
    key: "berserk",
    title: "Берсерк",
    description: "Больше всех нанес урона",
    icon: "strength",
  },
  {
    key: "duelist",
    title: "Дуэлянт",
    description: "Чаще всех убивал своих друзей",
    icon: "bow",
  },
  {
    key: "enchanter",
    title: "Чародей",
    description: "Больше всех зачаровал предметов",
    icon: "enchanted_book",
  },
  {
    key: "sleeper",
    title: "Соня",
    description: "Больше всех проспал ночей",
    icon: "bed",
  },
  {
    key: "fisher",
    title: "Рыбак",
    description: "Больше всех поймал рыбы",
    icon: "fishing_rod",
  },
  {
    key: "builder",
    title: "Строитель",
    description: "Больше всех поставил блоков",
    icon: "scaffolding_top",
  },
  {
    key: "achiever",
    title: "Достигатор",
    description: "Заработал больше всех достижений",
    icon: "experience_bottle",
  },
  {
    key: "nolife",
    title: "Задрот",
    description: "Больше всех наиграл часов",
    icon: "clock_06",
  },
];

export const saveCommonAwards: SaveCommonAward[] = [
  {
    key: "common_blocks_mined",
    title: "Добыто блоков",
    icon: "pickaxe",
  },
  {
    key: "common_mobs_killed",
    title: "Убито мобов",
    icon: "rotten_flesh",
  },
  {
    key: "common_items_crafted",
    title: "Скрафчено предметов",
    icon: "crafting_table_top",
  },
  {
    key: "common_nights_slept",
    title: "Проспано ночей",
    icon: "bed",
  },
];
