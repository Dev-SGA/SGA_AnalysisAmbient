import { NextResponse } from "next/server";
import { findMedia } from "@/lib/media";
import { dropboxConfigured, temporaryLink } from "@/lib/dropbox";
import { getSession } from "@/lib/session";

// GET /api/media/:id -> { url } : a short-lived link for one video (signed-in users only).
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await getSession())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const item = findMedia((await params).id);
  if (!item) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (item.url) return NextResponse.json({ url: item.url, external: true });
  if (!item.dropboxPath) return NextResponse.json({ error: "No file attached" }, { status: 404 });
  if (!dropboxConfigured()) return NextResponse.json({ error: "Dropbox is not connected yet." }, { status: 503 });
  try {
    return NextResponse.json({ url: await temporaryLink(item.dropboxPath) }, { headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 502 });
  }
}
