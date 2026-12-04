import type { IconName } from "@/components/Icon";

export type NavItem = {
  href: string;
  label: string;
  nav: string;
  icon: IconName;
  description: string;
  cta: string;
  featured?: boolean;
};

export const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Home", nav: "Home", icon: "home", description: "Every section of the environment in one place.", cta: "Home" },
  {
    href: "/sessions",
    label: "Sessions",
    nav: "Sessions",
    icon: "sessions",
    description: "Future access to the session folders.",
    cta: "Open sessions",
  },
  {
    href: "/dashboards",
    label: "Dashboards",
    nav: "Dashboards",
    icon: "dashboards",
    description: "Athlete stats dashboards, one per player.",
    cta: "Open dashboards",
    featured: true,
  },
  {
    href: "/player-indicators-references",
    label: "Player Indicators References",
    nav: "Player Indicators",
    icon: "indicators",
    description: "Every indicator from the SGA bank by position — add or remove any stage.",
    cta: "Manage indicators",
    featured: true,
  },
  {
    href: "/individual-analysis-references",
    label: "Individual Analysis References",
    nav: "Individual Refs",
    icon: "individual",
    description: "Reference material for individual analysis, ready for sessions.",
    cta: "Open library",
  },
  {
    href: "/team-analysis-references",
    label: "Team Analysis References",
    nav: "Team Refs",
    icon: "team",
    description: "Reference material for team analysis, ready for sessions.",
    cta: "Open library",
  },
  {
    href: "/tactical-iq-test",
    label: "Tactical IQ Test",
    nav: "Tactical IQ",
    icon: "iq",
    description: "Study guide for athletes: real plays and tactical questions.",
    cta: "Start studying",
    featured: true,
  },
  {
    href: "/sga-hub-services",
    label: "SGA Hub Services",
    nav: "Hub Services",
    icon: "services",
    description: "Examples of the services SGA delivers.",
    cta: "See services",
  },
  {
    href: "/sga-player-achievements",
    label: "SGA Player Achievements",
    nav: "Achievements",
    icon: "achievements",
    description: "Athletes who reached a pro or national team.",
    cta: "See athletes",
  },
];
