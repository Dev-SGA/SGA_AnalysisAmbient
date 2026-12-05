// SGA Hub users and roles.
//
// Roles follow the SGA permission model:
//   director    — sees everything, administers the Hub
//   coordinator — manages content, sees the players in their scope
//   analyst     — views content, sees only their assigned players
//
// Passwords are never written in this file. Each user's password lives in a
// Vercel environment variable (passwordEnv), which only the account owner sets.
// To add a user: add an entry here, then add their password variable in Vercel.

export type Role = "director" | "coordinator" | "analyst";

export type HubUser = {
  email: string;
  name: string;
  role: Role;
  /** Name of the Vercel environment variable that holds this user's password. */
  passwordEnv: string;
  /** Dashboard slugs this user may open (from lib/dashboards.ts). Directors see all. */
  assignedPlayers: string[];
};

export const USERS: HubUser[] = [
  {
    email: "developer@sgaperformance.com",
    name: "SGA Developer",
    role: "director",
    passwordEnv: "SGA_DIRECTOR_PASSWORD",
    assignedPlayers: [],
  },
  // Example for later:
  // { email: "jsilva@sgaperformance.com", name: "J. Silva", role: "director", passwordEnv: "SGA_PW_JSILVA", assignedPlayers: [] },
  // { email: "analyst@sgaperformance.com", name: "Analyst", role: "analyst", passwordEnv: "SGA_PW_ANALYST1", assignedPlayers: ["blake-wilson"] },
];

/**
 * The shared prototype login (sga / analysis) keeps working until the Director
 * password is set in Vercel. Setting SGA_DIRECTOR_PASSWORD switches it off.
 */
export function legacyLoginEnabled() {
  return !process.env.SGA_DIRECTOR_PASSWORD;
}

export function findUser(email: string) {
  return USERS.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
}

export function canSeePlayer(session: { role: Role; email: string }, slug: string) {
  if (session.role === "director") return true;
  return !!findUser(session.email)?.assignedPlayers.includes(slug);
}
