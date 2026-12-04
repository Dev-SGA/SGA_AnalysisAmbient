export type AthleteDashboard = {
  slug: string;
  athlete: string;
  club: string;
  matches: number;
  repository: string;
  repositoryUrl: string;
  deploymentUrl: string;
  photo: string;
};

export const ATHLETE_DASHBOARDS: AthleteDashboard[] = [
  {
    slug: "ben-dezalovski",
    athlete: "Ben Dezalovski",
    club: "Club Ohio",
    matches: 2,
    repository: "BenDezalovski_Stats001",
    repositoryUrl: "https://github.com/Dev-SGA/BenDezalovski_Stats001",
    deploymentUrl: "https://ben-dezalovski-stats001.vercel.app",
    photo: "/players/ben-dezalovski.jpg",
  },
  {
    slug: "blake-wilson",
    athlete: "Blake Wilson",
    club: "St. Louis City SC",
    matches: 2,
    repository: "BlakeWilson_Stats001",
    repositoryUrl: "https://github.com/Dev-SGA/BlakeWilson_Stats001",
    deploymentUrl: "https://blake-wilson-stats001.vercel.app",
    photo: "/players/blake-wilson.jpg",
  },
  {
    slug: "danilo-reis",
    athlete: "Danilo Reis",
    club: "Players Development Academy (PDA)",
    matches: 2,
    repository: "DaniloReis_Stats001",
    repositoryUrl: "https://github.com/Dev-SGA/DaniloReis_Stats001",
    deploymentUrl: "https://danilo-reis-stats001.vercel.app",
    photo: "/players/danilo-reis.jpg",
  },
  {
    slug: "hudson-cicala",
    athlete: "Hudson Cicala",
    club: "FC Cincinnati",
    matches: 15,
    repository: "HudsonCicala_Stats002",
    repositoryUrl: "https://github.com/Dev-SGA/HudsonCicala_Stats002",
    deploymentUrl: "https://hudson-cicala-stats002.vercel.app",
    photo: "/players/hudson-cicala.jpg",
  },
  {
    slug: "joel-barson",
    athlete: "Joel Barson",
    club: "FC Cincinnati",
    matches: 3,
    repository: "JoelBarson_Stats001",
    repositoryUrl: "https://github.com/Dev-SGA/JoelBarson_Stats001",
    deploymentUrl: "https://joel-barson-stats001.vercel.app",
    photo: "/players/joel-barson.jpg",
  },
  {
    slug: "kai-vadivelu",
    athlete: "Kai Vadivelu",
    club: "Cincinnati United Soccer Club",
    matches: 3,
    repository: "KaiVadivelu_Stats001",
    repositoryUrl: "https://github.com/Dev-SGA/KaiVadivelu_Stats001",
    deploymentUrl: "https://kai-vadivelu-stats001.vercel.app",
    photo: "/players/kai-vadivelu.jpg",
  },
  {
    slug: "lincoln-cicala",
    athlete: "Lincoln Cicala",
    club: "FC Cincinnati",
    matches: 7,
    repository: "LincolnCicala_Stats001",
    repositoryUrl: "https://github.com/Dev-SGA/LincolnCicala_Stats001",
    deploymentUrl: "https://lincoln-cicala-stats001.vercel.app",
    photo: "/players/lincoln-cicala.jpg",
  },
  {
    slug: "maddox-choate",
    athlete: "Maddox Choate",
    club: "Houston Dynamo",
    matches: 3,
    repository: "MaddoxChoate_Stats001",
    repositoryUrl: "https://github.com/Dev-SGA/MaddoxChoate_Stats001",
    deploymentUrl: "https://maddox-choate-stats001.vercel.app",
    photo: "/players/maddox-choate.jpg",
  },
];

export function getAthleteDashboard(slug: string) {
  return ATHLETE_DASHBOARDS.find((dashboard) => dashboard.slug === slug);
}
