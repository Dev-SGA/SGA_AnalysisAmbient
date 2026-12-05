import type { Role } from "@/lib/users";

export const AUTH_COOKIE = "sga_hub_session";
export const SESSION_DURATION_MS = 1000 * 60 * 60 * 12;

export type Session = { email: string; role: Role; expiresAt: number };

const encoder = new TextEncoder();

function authSecret() {
  return process.env.SGA_AUTH_SECRET || "sga-analysis-local-prototype-secret";
}

function toHex(buffer: ArrayBuffer) {
  return Array.from(new Uint8Array(buffer))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

async function sign(value: string) {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(authSecret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(value));
  return toHex(signature);
}

const ROLES: Role[] = ["director", "coordinator", "analyst"];

export async function createSessionToken(email: string, role: Role) {
  const expiresAt = Date.now() + SESSION_DURATION_MS;
  const payload = `${expiresAt}~${encodeURIComponent(email)}~${role}`;
  return `${payload}.${await sign(payload)}`;
}

export async function readSessionToken(token?: string): Promise<Session | null> {
  if (!token) return null;
  const dot = token.lastIndexOf(".");
  if (dot < 0) return null;
  const payload = token.slice(0, dot);
  const signature = token.slice(dot + 1);
  const [exp, email, role] = payload.split("~");
  const expiresAt = Number(exp);
  if (!Number.isFinite(expiresAt) || expiresAt < Date.now()) return null;
  if (!ROLES.includes(role as Role)) return null;
  if ((await sign(payload)) !== signature) return null;
  return { email: decodeURIComponent(email ?? ""), role: role as Role, expiresAt };
}

export async function verifySessionToken(token?: string) {
  return !!(await readSessionToken(token));
}

export function sanitizeNextPath(value: string | null | undefined) {
  if (!value || !value.startsWith("/") || value.startsWith("//")) return "/";
  return value;
}
