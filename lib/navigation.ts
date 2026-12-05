import type { IconName } from "@/components/Icon";
import type { TKey } from "@/lib/i18n";

export type NavKey = "home" | "sessions" | "dashboards" | "concepts" | "indicators" | "reports" | "individual" | "team" | "iq" | "services" | "achievements";

export type NavItem = {
  key: NavKey;
  href: string;
  icon: IconName;
  featured?: boolean;
};

export const NAV_ITEMS: NavItem[] = [
  { key: "home", href: "/", icon: "home" },
  { key: "sessions", href: "/sessions", icon: "sessions" },
  { key: "dashboards", href: "/dashboards", icon: "dashboards", featured: true },
  { key: "concepts", href: "/general-concepts", icon: "concepts" },
  { key: "indicators", href: "/player-indicators-references", icon: "indicators", featured: true },
  { key: "reports", href: "/report-templates", icon: "folder" },
  { key: "individual", href: "/individual-analysis-references", icon: "individual" },
  { key: "team", href: "/team-analysis-references", icon: "team" },
  { key: "iq", href: "/tactical-iq-test", icon: "iq", featured: true },
  { key: "services", href: "/sga-hub-services", icon: "services" },
  { key: "achievements", href: "/sga-player-achievements", icon: "achievements" },
];

export const navKey = (item: NavItem, part: "nav" | "label" | "desc" | "cta") => `${part}.${item.key}` as TKey;
