import type { IconName } from "@/components/Icon";

export type NavItem = {
  href: string;
  label: string;
  icon: IconName;
  description: string;
  status?: "ready" | "prototype" | "empty";
};

export const NAV_ITEMS: NavItem[] = [
  {
    href: "/",
    label: "Home",
    icon: "home",
    description: "Visão geral do ambiente SGA Analysis.",
    status: "ready",
  },
  {
    href: "/sessions",
    label: "Sessions",
    icon: "sessions",
    description: "Área reservada para sessões de análise.",
    status: "empty",
  },
  {
    href: "/dashboards",
    label: "Dashboards",
    icon: "dashboards",
    description: "Hub dos dashboards individuais dos atletas.",
    status: "prototype",
  },
  {
    href: "/player-indicators-references",
    label: "Player Indicators References",
    icon: "indicators",
    description: "Mapa interativo de indicadores por posição.",
    status: "ready",
  },
  {
    href: "/individual-analysis-references",
    label: "Individual Analysis References",
    icon: "individual",
    description: "Referências metodológicas para análise individual.",
    status: "prototype",
  },
  {
    href: "/team-analysis-references",
    label: "Team Analysis References",
    icon: "team",
    description: "Referências metodológicas para análise coletiva.",
    status: "prototype",
  },
  {
    href: "/tactical-iq-test",
    label: "Tactical IQ Test",
    icon: "iq",
    description: "Ambiente de avaliação de leitura tática.",
    status: "prototype",
  },
  {
    href: "/sga-hub-services",
    label: "SGA Hub Services",
    icon: "services",
    description: "Central de serviços e integrações do ecossistema SGA.",
    status: "prototype",
  },
  {
    href: "/sga-player-achievements",
    label: "SGA Player Achievements",
    icon: "achievements",
    description: "Conquistas, marcos e evidências de evolução dos atletas.",
    status: "prototype",
  },
];
