import { cookies } from "next/headers";
import { AUTH_COOKIE, readSessionToken } from "@/lib/auth";

export async function getSession() {
  return readSessionToken((await cookies()).get(AUTH_COOKIE)?.value);
}
