import { NextResponse } from "next/server";
import { AUTH_COOKIE, SESSION_DURATION_MS, createSessionToken, sanitizeNextPath } from "@/lib/auth";
import { findUser, legacyLoginEnabled, type Role } from "@/lib/users";

function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function POST(request: Request) {
  const formData = await request.formData();
  const username = String(formData.get("username") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const next = sanitizeNextPath(String(formData.get("next") ?? "/"));

  let identity: { email: string; role: Role } | null = null;

  const user = findUser(username);
  const expected = user ? process.env[user.passwordEnv] : undefined;
  if (user && expected && safeEqual(password, expected)) {
    identity = { email: user.email, role: user.role };
  } else if (legacyLoginEnabled()) {
    // Shared prototype login, active only until the Director password is set in Vercel.
    const legacyUser = process.env.SGA_LOGIN_USER || "sga";
    const legacyPassword = process.env.SGA_LOGIN_PASSWORD || "analysis";
    if (username === legacyUser && safeEqual(password, legacyPassword)) {
      identity = { email: "prototype@sga", role: "director" };
    }
  }

  if (!identity) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("error", "1");
    loginUrl.searchParams.set("next", next);
    return NextResponse.redirect(loginUrl, 303);
  }

  const response = NextResponse.redirect(new URL(next, request.url), 303);
  response.cookies.set(AUTH_COOKIE, await createSessionToken(identity.email, identity.role), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: Math.floor(SESSION_DURATION_MS / 1000),
  });
  return response;
}
