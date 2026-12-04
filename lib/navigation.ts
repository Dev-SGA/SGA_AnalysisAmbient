export type NavItem = {
  href: string;
  label: string;
  short: string;
  description: string;
  status?: "ready" | "prototype" | "empty";
};

export const NAV_ITEMS: NavItem[] = [
  {
    href: "/",
    label: "Home",
    short: "H",
    description: "Visão geral do ambiente SGA Analysis.",
    status: "ready",
  },
  {
    href: "/sessions",
    label: "Sessions",
    short: "S",
    description: "Área reservada para sessões de análise.",
    status: "empty",
  },
  {
    href: "/dashboards",
    label: "Dashboards",
    short: "D",
    description: "Hub dos dashboards individuais dos atletas.",
    status: "prototype",
  },
  {
    href: "/player-indicators-references",
    label: "Player Indicators References",
    short: "PI",
    description: "Mapa interativo de indicadores por posição.",
    status: "ready",
  },
  {
    href: "/individual-analysis-references",
    label: "Individual Analysis References",
    short: "IA",
    description: "Referências metodológicas para análise individual.",
    status: "prototype",
  },
  {
    href: "/team-analysis-references",
    label: "Team Analysis References",
    short: "TA",
    description: "Referências metodológicas para análise coletiva.",
    status: "prototype",
  },
  {
    href: "/tactical-iq-test",
    label: "Tactical IQ Test",
    short: "IQ",
    description: "Ambiente de avaliação de leitura tática.",
    status: "prototype",
  },
  {
    href: "/sga-hub-services",
    label: "SGA Hub Services",
    short: "HS",
    description: "Central de serviços e integrações do ecossistema SGA.",
    status: "prototype",
  },
  {
    href: "/sga-player-achievements",
    label: "SGA Player Achievements",
    short: "PA",
    description: "Conquistas, marcos e evidências de evolução dos atletas.",
    status: "prototype",
  },
];
