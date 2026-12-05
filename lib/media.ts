import media from "@/data/media.json";

export type MediaItem = {
  id: string;
  title: string;
  /** Path inside the SGA Dropbox, e.g. "/SGA Hub/04 Player Indicators/Centre-back/depth-01.mp4" */
  dropboxPath?: string;
  /** Any direct link (YouTube, Vimeo, Drive…) — opened in a new tab */
  url?: string;
  kind?: "video" | "document";
};

const ITEMS = (media as { items: Record<string, MediaItem[]> }).items;

/** Videos attached exactly at this key or anywhere below it. */
export function mediaFor(key: string): MediaItem[] {
  return Object.entries(ITEMS)
    .filter(([k]) => k === key || k.startsWith(key + "/"))
    .flatMap(([, list]) => list);
}

export function mediaCountMap(): Record<string, number> {
  return Object.fromEntries(Object.entries(ITEMS).map(([k, v]) => [k, v.length]));
}

export function findMedia(id: string): MediaItem | undefined {
  return Object.values(ITEMS).flat().find((m) => m.id === id);
}

/** What the browser may see: titles and ids only, never Dropbox paths. */
export function mediaIndex(): Record<string, { id: string; title: string; kind?: "video" | "document" }[]> {
  return Object.fromEntries(
    Object.entries(ITEMS).map(([k, list]) => [k, list.map((m) => ({ id: m.id, title: m.title, kind: m.kind }))]),
  );
}
