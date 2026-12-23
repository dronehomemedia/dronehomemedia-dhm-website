# Drone Home Media — new website (concept build)

You are building the new dronehomemedia.com, replacing a Wix site, hosted on Netlify.

**Netlify account:** this site belongs on the **Drone Home Media** Netlify account only. Before creating a site, linking, or deploying with the Netlify CLI, run `netlify status` and confirm the logged-in account/team is Drone Home Media. If it isn't, stop and ask the owner to log in to the right account. Never deploy to any other account or team.

## Read first, every session
1. `design/guidelines.md` is the source of truth. Follow it exactly: colors, type sizes, spacing, radius, the gold rule, the section patterns and the page blueprints (section 8a). Do not invent values outside it.
2. `CONTENT-TODO.md` lists content still missing. Use a visible `[TODO: ...]` marker where something is missing. Never invent prices, reviews, testimonials, client names or stats.

## Living document rule
If the owner asks for any design or functional change, make it on the site and update the guidelines doc (new rule + Change Log line, bump the version). Changes apply site-wide unless the owner says "only this page".

## Stack
- Plain static HTML, CSS and minimal vanilla JS. No framework, no jQuery, no slider libraries, no page builders.
- One shared stylesheet, `/css/site.css`, **generated** from `design/styles/` (never edit it by hand). All fonts, colors, text sizes, button sizes and spacing are tokens in `design/styles/01-tokens.css`; sizes change only at the 640px and 1024px breakpoints. Never write a color, font or size anywhere else.
- Shared header and footer: keep them identical across pages (a small build script that injects partials is fine; plain copies are fine for the concept).
- Each page lives at `/<slug>/index.html` so existing Wix URLs keep working with no redirects (URL list: guidelines section 12).
- Fonts self-hosted as WOFF2 in `/fonts/`: Libre Baskerville 400 (and 400 italic), Poppins 400 and 600. Both are SIL Open Font License; download from Google Fonts.
- Netlify Forms for the request form (honeypot field included).
- GA4 `G-N1LMWRQWHC` and the three verification meta tags (guidelines section 12) in every page `<head>`.

## Where things live
- `design/`: every UI/UX rule and style. `guidelines.md` (the rules), `styles/` (the look), `components.mjs` (the blocks guides are made from), `pdf.mjs` and `styles/pdf.css` (PDFs). See `design/README.md`.
- `guides/<guide>/`: one folder per resource guide with `content.json` (words and prices), `page.mjs` (web page) and `pdf.mjs` (PDF). `guides/hub/` is the /resources page. See `guides/README.md`.
- `node scripts/build-all.mjs` builds everything. The pages in `/resources`, `/home-preparation`, `/working-with-drone-home-media` and `/frequently-asked-questions` are generated: never edit them by hand.
- Resource guides are built only from the shared blocks in `design/components.mjs`. If a guide needs something new, add it there (and its style in `design/styles/`) so every guide can use it. No one-off styles.

## Assets
- Logos: `/assets/logo/` (Ink version on light backgrounds, White on dark). The header uses the stacked `dhm-logo-wordmark` (since guidelines v1.9); the footer keeps `dhm-logo-horizontal`.
- Favicons: `/favicon.svg`, `/favicon-32.png`, `/favicon-180.png` (Apple touch icon), `/favicon-512.png`.
- Photos and video: `/assets/photos/`. All photography is owned by Drone Home Media. If the folder is empty, use neutral grey placeholder blocks at the correct aspect ratio with a `[TODO: photo]` label. Do not use stock images.
- Package prices and inclusions: `/data/packages.json`. Render packages from this file so prices are changed in one place.

## Copy
Page copy lives in `docs/copy/`. Use it word for word, including headings, button labels, titles and meta descriptions. The owner exports the approved copy deck(s) there as Markdown. For pages with no copy file yet, stop and ask before writing copy.

## Existing content
For reference only, pull from the live site when needed (e.g. https://www.dronehomemedia.com/real-estate-photography). Keep strong facts and package inclusions, and rewrite hype to match the voice rules in guidelines section 1. Fix the problems listed in the audit (one H1 per page, no ALL CAPS headings, no "Learn More" / "Book Now").

## Build order (concept phase)
1. `design/styles/` (tokens, base type, buttons, forms, grid) and the shared header, mobile sticky booking bar and footer.
2. Home page (`/index.html`), following the Home blueprint in section 8a with the recommended option for each pattern.
3. Packages page (`/packages/index.html`) with the region price toggle and comparison table.
4. Stop and ask the owner to review in a Netlify deploy preview before building the other pages.
5. Then: one service page (`/real-estate-photography/`), one region page (`/boston-real-estate-photography/`), Portfolio, About, Contact, then the remaining URLs.

## Before calling any page done
- Check it at 375px, 768px and 1280px wide: no horizontal scroll, no stretched images, text sizes match the table in section 4.
- Count gold buttons per screen (max one) and check gold stays under 10% of the page (no minimum).
- Run Lighthouse on mobile: aim for LCP under 2.5s and Accessibility 95+.
- Unique `<title>` and meta description, canonical tag, valid structured data.
