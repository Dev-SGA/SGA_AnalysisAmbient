export type AthleteDashboard = {
  slug: string;
  athlete: string;
  club: string;
  matches: number;
  repository: string;
  repositoryUrl: string;
  deploymentUrl?: string;
  accent: string;
};

export const ATHLETE_DASHBOARDS: AthleteDashboard[] = [
  {
    slug: "ben-dezalovski",
    athlete: "Ben Dezalovski",
    club: "Club Ohio",
    matches: 2,
    repository: "BenDezalovski_Stats001",
    repositoryUrl: "https://github.com/Dev-SGA/BenDezalovski_Stats001",
    accent: "#1be7ff",
  },
  {
    slug: "blake-wilson",
    athlete: "Blake Wilson",
    club: "St. Louis City SC",
    matches: 2,
    repository: "BlakeWilson_Stats001",
    repositoryUrl: "https://github.com/Dev-SGA/BlakeWilson_Stats001",
    accent: "#8980f5",
  },
  {
    slug: "danilo-reis",
    athlete: "Danilo Reis",
    club: "Players Development Academy (PDA)",
    matches: 2,
    repository: "DaniloReis_Stats001",
    repositoryUrl: "https://github.com/Dev-SGA/DaniloReis_Stats001",
    accent: "#31e981",
  },
  {
    slug: "hudson-cicala",
    athlete: "Hudson Cicala",
    club: "FC Cincinnati",
    matches: 15,
    repository: "HudsonCicala_Stats002",
    repositoryUrl: "https://github.com/Dev-SGA/HudsonCicala_Stats002",
    accent: "#fed766",
  },
  {
    slug: "joel-barson",
    athlete: "Joel Barson",
    club: "FC Cincinnati",
    matches: 3,
    repository: "JoelBarson_Stats001",
    repositoryUrl: "https://github.com/Dev-SGA/JoelBarson_Stats001",
    accent: "#5aa2e0",
  },
  {
    slug: "kai-vadivelu",
    athlete: "Kai Vadivelu",
    club: "Cincinnati United Soccer Club",
    matches: 3,
    repository: "KaiVadivelu_Stats001",
    repositoryUrl: "https://github.com/Dev-SGA/KaiVadivelu_Stats001",
    accent: "#fe4a49",
  },
  {
    slug: "lincoln-cicala",
    athlete: "Lincoln Cicala",
    club: "FC Cincinnati",
    matches: 7,
    repository: "LincolnCicala_Stats001",
    repositoryUrl: "https://github.com/Dev-SGA/LincolnCicala_Stats001",
    accent: "#6cc39a",
  },
  {
    slug: "maddox-choate",
    athlete: "Maddox Choate",
    club: "Houston Dynamo",
    matches: 3,
    repository: "MaddoxChoate_Stats001",
    repositoryUrl: "https://github.com/Dev-SGA/MaddoxChoate_Stats001",
    accent: "#e0a82e",
  },
];

export function getAthleteDashboard(slug: string) {
  return ATHLETE_DASHBOARDS.find((dashboard) => dashboard.slug === slug);
}
