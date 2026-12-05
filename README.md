# SGA Hub

SGA Performance internal hub: athlete dashboards, General Concepts (30-week tactical journey),
the Player Indicators bank, reference libraries, Tactical IQ, services and achievements.
Next.js App Router, deployed on Vercel (project `sga-hub`, https://sga-hub.vercel.app).

## Local development

```bash
npm install
npm run dev
```

## Sign-in and roles

Users and roles live in `lib/users.ts` (director, coordinator, analyst). Passwords are never in the code:
each user has a Vercel environment variable for the password (`passwordEnv`).

| Variable | Purpose |
|---|---|
| `SGA_DIRECTOR_PASSWORD` | Password of the Director login (developer@sgaperformance.com). Setting it turns off the shared prototype login. |
| `SGA_AUTH_SECRET` | Long random text used to sign sessions. Set it before real use. |
| `DROPBOX_APP_KEY`, `DROPBOX_APP_SECRET`, `DROPBOX_REFRESH_TOKEN` | Private video playback from Dropbox. |

Until `SGA_DIRECTOR_PASSWORD` is set, the shared prototype login `sga` / `analysis` keeps working.

## Languages

English is the default. The EN | PT | ES switch is in the top bar. Interface text: `lib/i18n.ts`.
General Concepts text: `lib/concepts.ts`. Portuguese and Spanish are drafts for SGA review.
Indicator names come in English and Portuguese from the workbook; Spanish falls back to English until translated.

## Player Indicators

The source is the interactive map `public/references/sga-profile-scouting-map.html` (exported from the
SGA Profile Map workbook). Before every build, `scripts/indicators-from-map.mjs` turns it into
`data/indicators.json`, so the map and the indicator pages always match. To update the bank, replace the map file.
(`scripts/build_indicators.py` can also build the same file straight from the workbook.)

## Videos

`data/media.json` lists videos per place in the Hub (keys such as `concept/w01`,
`indicator/<position>/<sub-moment>/<indicator>`, `differential/<position>/<n>`).
Each entry uses `dropboxPath` (private Dropbox file) or `url`.

## Backup

The version before the Hub rebuild is kept on branch `backup-before-hub-v1` and tag `backup-2026-12-05`.
