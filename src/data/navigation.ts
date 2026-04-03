export const primaryNavigation = [
  { id: "home", label: "Home" },
  { id: "courses", label: "Courses" },
  { id: "about", label: "About" },
  { id: "faq", label: "FAQ" },
  { id: "booking", label: "Book a Trial" },
] as const;

export type PrimaryNavigationItem = (typeof primaryNavigation)[number];
export type PrimaryNavigationId = PrimaryNavigationItem["id"];

export const telegramAction = {
  label: "Telegram",
  href: "https://t.me/yourusername",
} as const;
