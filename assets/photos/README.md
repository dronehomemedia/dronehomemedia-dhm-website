Drone Home Media's own photos and video (all owned by DHM; no stock images).

## Portfolio photos — `portfolio/`
Every photo used on the site (portfolio grid, Home featured work, package cards, page photos)
lives here and is listed in `data/portfolio.json`.

To add a photo:
1. Export four files from a 1600px-long-edge master, named after a short id
   (e.g. `lakefront-colonial`): `{id}-640.webp`, `{id}-800.webp`, `{id}-1024.webp`
   (WebP, quality ~78) and `{id}-1024.jpg` (fallback).
2. Add an entry to `data/portfolio.json`: id, w/h of the 1600 master, alt text (describe the
   photo), tags (interiors, exteriors, drone, twilight, waterfront, staging, brand), caption
   ("Category · Town"), and `featured: 1-3` to put it in Home's Recent work.
3. Run `node scripts/build.mjs`. Order in the file = order on the page.
Replacing a photo: use a new id. Files under /assets are cached for a year.

## Hero video
`hero-home-2025-{1080,720}.mp4` plus `hero-home-2025-poster-*` stills (see guidelines section 8).
