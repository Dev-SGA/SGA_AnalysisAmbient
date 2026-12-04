export type AchievementLevel = "pro" | "national";

export type AchievementPhoto = {
  src: string;
  level: AchievementLevel;
  alt: string;
};

export const LEVELS: { key: AchievementLevel; label: string }[] = [
  { key: "pro", label: "Professional team" },
  { key: "national", label: "National team" },
];

/* Add one entry per athlete who reached a professional or national team.
   Put the photo in /public/athletes and reference it here, e.g.
   { src: "/athletes/athlete-01.jpg", level: "pro", alt: "SGA athlete" } */
export const ACHIEVEMENT_PHOTOS: AchievementPhoto[] = [];
