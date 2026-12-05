
// Private video playback (architecture doc, page 05): the Hub asks Dropbox for a temporary
// link and the browser plays the file directly from Dropbox. Large files never pass through
// Vercel. Credentials live in Vercel environment variables only.

let cached: { token: string; expiresAt: number } | null = null;

export function dropboxConfigured() {
  return !!(process.env.DROPBOX_APP_KEY && process.env.DROPBOX_APP_SECRET && process.env.DROPBOX_REFRESH_TOKEN);
}

async function accessToken() {
  if (cached && cached.expiresAt > Date.now() + 60_000) return cached.token;
  const basic = btoa(`${process.env.DROPBOX_APP_KEY}:${process.env.DROPBOX_APP_SECRET}`);
  const res = await fetch("https://api.dropboxapi.com/oauth2/token", {
    method: "POST",
    headers: { Authorization: `Basic ${basic}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "refresh_token", refresh_token: process.env.DROPBOX_REFRESH_TOKEN! }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Dropbox sign-in failed (${res.status})`);
  const data = (await res.json()) as { access_token: string; expires_in: number };
  cached = { token: data.access_token, expiresAt: Date.now() + data.expires_in * 1000 };
  return data.access_token;
}

export async function temporaryLink(path: string) {
  const res = await fetch("https://api.dropboxapi.com/2/files/get_temporary_link", {
    method: "POST",
    headers: { Authorization: `Bearer ${await accessToken()}`, "Content-Type": "application/json" },
    body: JSON.stringify({ path }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Dropbox could not open "${path}" (${res.status})`);
  return ((await res.json()) as { link: string }).link;
}
