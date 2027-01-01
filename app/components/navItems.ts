export interface NavItem {
  href: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Главная" },
  { href: "/quotes", label: "Цитаты" },
  { href: "/timeline", label: "Таймлайн" },
  { href: "/saves", label: "Сейвы" },
  { href: "/videos", label: "Видео" },
  { href: "/cringepg", label: "КринжПГ" },
];
