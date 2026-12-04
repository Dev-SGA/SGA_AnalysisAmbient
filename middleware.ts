import { NextResponse, type NextRequest } from "next/server";
import { AUTH_COOKIE, sanitizeNextPath, verifySessionToken } from "@/lib/auth";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/api/login") return NextResponse.next();

  const authenticated = await verifySessionToken(request.cookies.get(AUTH_COOKIE)?.value);

  if (pathname === "/login") {
    if (!authenticated) return NextResponse.next();
    const target = sanitizeNextPath(request.nextUrl.searchParams.get("next"));
    return NextResponse.redirect(new URL(target, request.url));
  }

  if (authenticated) return NextResponse.next();

  if (pathname.startsWith("/api/")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const loginUrl = new URL("/login", request.url);
  loginUrl.searchParams.set("next", pathname);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|brand/).*)"],
};
