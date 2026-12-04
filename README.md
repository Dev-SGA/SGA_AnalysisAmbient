# SGA Analysis Environment

Next.js hub for SGA player analysis, dashboards, methodology references, tactical assessment prototypes and player achievements.

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000. The prototype login is:

- username: `sga`
- password: `analysis`

## Vercel deployment

This repository follows the same basic structure as the athlete stats apps:

- Next.js App Router
- `vercel.json` with `framework: nextjs`
- build command: `npm run build`

Import the repository in Vercel and deploy. For production authentication, configure these environment variables in Vercel:

- `SGA_LOGIN_USER`
- `SGA_LOGIN_PASSWORD`
- `SGA_AUTH_SECRET` — a long random secret used to sign session cookies

If they are not configured, the prototype credentials above are used.

## Athlete dashboard connections

The dashboard cards are registered in `lib/dashboards.ts`. The GitHub repository URLs are already connected. When the final Vercel production URL for each athlete app is known, add it to that athlete's `deploymentUrl`; the detail page will then embed the live dashboard inside the hub.

## Player Indicators References

The interactive mind map was copied from the local HTML source into:

```text
public/references/sga-indicator-mindmap.html
```

It is displayed by `/player-indicators-references` inside the application shell.
