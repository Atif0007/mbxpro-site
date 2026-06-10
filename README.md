# mbxpro.com — Marketing site (Coming Soon)

This is a **standalone, self-contained Next.js app** for the public marketing
domain **mbxpro.com**. It is **completely separate from the forex-dashboard CRM**
— it just lives in this folder for organization. You can `mv` it out to its own
location any time and nothing in the CRM breaks.

## What's live right now

A "Coming Soon" page: animated WebGL Galaxy starfield background (React Bits,
via `ogl`) + centered MBFX Global logo + tagline.

## Where it's deployed (independent of the CRM)

| | |
|---|---|
| Own GitHub repo | https://github.com/Atif0007/mbxpro-site (public) |
| Coolify app | **mbxpro-coming-soon** — UUID `u9ec7ger7c12um6vzadinud2` |
| Coolify project | forex-dashboard → production (separate app card) |
| Domains | https://mbxpro.com , https://www.mbxpro.com |
| Build | Dockerfile (Next.js `output: 'standalone'`), port 3000 |

**This folder has its own `.git`** pointing at the `mbxpro-site` repo. It is NOT
part of the forex-dashboard repo (it's in the CRM's `.gitignore` + `.dockerignore`,
so it never gets built into or committed to the CRM).

## Develop locally

```bash
cd mbxpro.com
npm install
npm run dev        # http://localhost:3000
```

## Deploy a change

```bash
cd mbxpro.com
git add -A && git commit -m "..." && git push origin main
# Coolify auto-builds from GitHub (or force a redeploy from the Coolify UI)
```

## Files

- `app/page.jsx` — the Coming Soon page (root `/`)
- `app/layout.jsx` — html shell + metadata
- `components/Galaxy.jsx` — the WebGL starfield (React Bits)
- `public/logo.webp` — MBFX Global light logo
- `Dockerfile` — multi-stage Next standalone build
- `next.config.js` — `output: 'standalone'`

## Later: turn this into the full website

This is the starting point for the real mbxpro.com site. Build it out here
(or move the folder elsewhere first), push to the `mbxpro-site` repo, and the
Coolify app rebuilds. The CRM stays on `client.mbfx.trade` (→ `client.mbxpro.com`)
and is never affected.
